// Talk to Home Assistant's Assist from the top bar: the microphone button.
//
// In Home Assistant's phone app the button opens the app's own Assist screen, which hears through the phone even on a
// plain-http address. In a browser SmartNest records the microphone itself and streams it to an Assist pipeline over
// the websocket (the same protocol as Home Assistant's own voice dialog): speech to text and the conversation agent in
// one run, then a second run for the spoken answer, so sound-effect tags like "[ضحكة]" are not read out loud.
// Browsers only open the microphone on https (or localhost); elsewhere the sheet offers a text box instead.
import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { mdiMicrophone, mdiSend, mdiStop } from "@mdi/js";
import type { Ctx } from "../ctx";
import { shared } from "../styles";
import { icon } from "./icon";

type External = { config?: { hasAssist?: boolean }; fireMessage(msg: Record<string, unknown>): void };
type Turn = { who: "me" | "home"; text: string; error?: boolean };
type Phase = "idle" | "listening" | "thinking" | "speaking";
type PipelineEvent = { type: string; data?: any };

const say = (c: Ctx, ar: string, en: string) => (c.rtl ? ar : en);

/** Home Assistant's companion app, when it has its own Assist screen. */
const external = (c: Ctx): External | undefined => {
  const ext = (c.hass as unknown as { auth?: { external?: External } }).auth?.external;
  return ext?.config?.hasAssist ? ext : undefined;
};

/** Off until switched on in settings. Never in child mode or for guests and restricted accounts: the assistant can
 * control every exposed device, past SmartNest's own limits. */
export const voiceButtonShown = (c: Ctx) => c.config.settings.voice_button === true && !c.childMode && !c.restricted;

/** Long numbers someone said or typed (a door code) are not left readable on a shared screen. */
const masked = (text: string) => text.replace(/[0-9٠-٩]{4,}/g, (m) => "•".repeat(m.length));

const micPossible = () => window.isSecureContext && !!navigator.mediaDevices?.getUserMedia;

/** Short sound-effect tags some assistant prompts use for Alexa, e.g. "[ضحكة]": shown and spoken without them. */
export const withoutTags = (text: string) =>
  text.replace(/\[[^\]\n\d]{1,16}\]/g, "").replace(/\s+([!؟?.،,])/g, "$1").replace(/\s{2,}/g, " ").trim();

export function openVoice(c: Ctx) {
  const ext = external(c);
  if (ext) {
    ext.fireMessage({ type: "assist/show", payload: { pipeline_id: c.config.settings.voice_pipeline || "last_used", start_listening: true } });
    return;
  }
  c.showSheet({ title: say(c, "احكي مع البيت", "Talk to your home"), icon: mdiMicrophone, render: (cc) => html`<sn-voice .ctx=${cc}></sn-voice>` });
}

// Collects about 40 ms of audio per message and turns it into 16-bit PCM, as Home Assistant's own recorder does.
const WORKLET = `
class SnRecorder extends AudioWorkletProcessor {
  constructor() { super(); this.buf = new Int16Array(2048); this.n = 0; }
  process(inputs) {
    const ch = inputs[0] && inputs[0][0];
    if (!ch) return true;
    for (let i = 0; i < ch.length; i++) {
      const s = Math.max(-1, Math.min(1, ch[i]));
      this.buf[this.n++] = s < 0 ? s * 0x8000 : s * 0x7fff;
      if (this.n === this.buf.length) { this.port.postMessage(this.buf); this.buf = new Int16Array(2048); this.n = 0; }
    }
    return true;
  }
}
registerProcessor("sn-recorder", SnRecorder);
`;
let workletUrl: string | undefined;

@customElement("sn-voice")
export class SnVoice extends LitElement {
  @property({ attribute: false }) ctx!: Ctx;
  @state() private phase: Phase = "idle";
  @state() private turns: Turn[] = [];
  @state() private level = 0;
  @state() private note = "";
  private conversationId?: string;
  private autoTurns = 0;
  private stream?: MediaStream;
  private audioCtx?: AudioContext;
  private handlerId: number | null = null;
  private pending: Int16Array[] = [];
  private audioEnded = false;
  private stopTimer?: number;
  private unsubs: (() => void)[] = [];
  private player?: HTMLAudioElement;
  private run = 0;

  firstUpdated() {
    if (micPossible()) this.listen();
    else this.note = say(this.ctx, "المايك بيشتغل بس من تطبيق Home Assistant أو على عنوان https. هون بتقدر تكتب.", "The microphone works in the Home Assistant app or on an https address. You can type here.");
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.run++;
    this.stopMic();
    this.stopPlayer();
    this.unsubs.splice(0).forEach((u) => u());
  }

  private get pipeline() {
    return this.ctx.config.settings.voice_pipeline || undefined;
  }

  private socket(): WebSocket | undefined {
    return (this.ctx.hass.connection as unknown as { socket?: WebSocket }).socket;
  }

  /** One pipeline run. Home Assistant ends a run by itself; an unfinished one is cancelled when the sheet closes. */
  private async subscribe(msg: Record<string, unknown>, onEvent: (e: PipelineEvent) => void) {
    let finished = false;
    const unsub = await this.ctx.hass.connection.subscribeMessage<PipelineEvent>(
      (e) => {
        if (e.type === "run-end" || e.type === "error") finished = true;
        onEvent(e);
      },
      { type: "assist_pipeline/run", ...(this.pipeline ? { pipeline: this.pipeline } : {}), ...msg },
    );
    this.unsubs.push(() => {
      if (!finished) Promise.resolve(unsub()).catch(() => undefined);
    });
  }

  private async listen() {
    const c = this.ctx;
    if (!micPossible()) return;
    const run = ++this.run;
    this.stopPlayer();
    this.note = "";
    this.phase = "listening";
    this.level = 0;
    this.handlerId = null;
    this.pending = [];
    this.audioEnded = false;
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      this.audioCtx = new AudioContext();
      if (this.audioCtx.state === "suspended") await this.audioCtx.resume().catch(() => undefined);
      if (this.audioCtx.state !== "running") {
        // Some browsers start audio only from a tap: wait for one on the button.
        this.stopMic();
        this.phase = "idle";
        return;
      }
      workletUrl ??= URL.createObjectURL(new Blob([WORKLET], { type: "application/javascript" }));
      await this.audioCtx.audioWorklet.addModule(workletUrl);
      if (run !== this.run) return this.stopMic();
      const node = new AudioWorkletNode(this.audioCtx, "sn-recorder");
      this.audioCtx.createMediaStreamSource(this.stream).connect(node);
      node.port.onmessage = (e: MessageEvent<Int16Array>) => this.chunk(e.data);
    } catch {
      this.stopMic();
      this.phase = "idle";
      this.note = say(c, "ما قدرت أفتح المايك. اسمح للصفحة تستعمل المايك وجرّب كمان مرة.", "Could not open the microphone. Allow it for this page and try again.");
      return;
    }
    // Stop listening after 15 seconds even if Home Assistant never hears the end of the sentence.
    this.stopTimer = window.setTimeout(() => this.endAudio(), 15000);
    try {
      await this.subscribe(
        { start_stage: "stt", end_stage: "intent", input: { sample_rate: this.audioCtx.sampleRate }, conversation_id: this.conversationId },
        (e) => run === this.run && this.onEvent(e, true),
      );
    } catch {
      this.stopMic();
      this.fail(say(c, "المساعد مش جاهز. اختار مساعد صوتي بالإعدادات.", "No voice assistant is ready. Pick one in settings."));
    }
  }

  private chunk(pcm: Int16Array) {
    let sum = 0;
    for (let i = 0; i < pcm.length; i += 8) sum += (pcm[i] / 32768) ** 2;
    this.level = this.level * 0.6 + Math.min(1, Math.sqrt(sum / (pcm.length / 8)) * 5) * 0.4;
    if (this.audioEnded) return;
    if (this.handlerId === null) this.pending.push(pcm);
    else this.send(pcm);
  }

  private send(pcm: Int16Array) {
    const data = new Uint8Array(1 + pcm.byteLength);
    data[0] = this.handlerId!;
    data.set(new Uint8Array(pcm.buffer, pcm.byteOffset, pcm.byteLength), 1);
    this.socket()?.send(data);
  }

  /** Tells Home Assistant the speech is over (a tap on the button, or the 15-second limit). */
  private endAudio() {
    if (!this.audioEnded && this.handlerId !== null) this.socket()?.send(new Uint8Array([this.handlerId]));
    this.audioEnded = true;
    this.stopMic();
    if (this.phase === "listening") this.phase = "thinking";
  }

  private stopMic() {
    window.clearTimeout(this.stopTimer);
    this.stream?.getTracks().forEach((t) => t.stop());
    this.stream = undefined;
    this.audioCtx?.close().catch(() => undefined);
    this.audioCtx = undefined;
    this.level = 0;
  }

  private stopPlayer() {
    if (!this.player) return;
    this.player.onended = null;
    this.player.pause();
    this.player = undefined;
  }

  private onEvent(e: PipelineEvent, spoken: boolean) {
    const c = this.ctx;
    const d = e.data ?? {};
    switch (e.type) {
      case "run-start":
        this.handlerId = d.runner_data?.stt_binary_handler_id ?? null;
        if (this.handlerId !== null) {
          this.pending.splice(0).forEach((p) => this.send(p));
          // Tapped "done" before Home Assistant was ready: the speech is already over.
          if (this.audioEnded) this.socket()?.send(new Uint8Array([this.handlerId]));
        }
        break;
      case "stt-vad-end":
        this.audioEnded = true;
        this.stopMic();
        this.phase = "thinking";
        break;
      case "stt-end": {
        this.audioEnded = true;
        this.stopMic();
        this.phase = "thinking";
        const text = String(d.stt_output?.text ?? "").trim();
        if (text) this.turns = [...this.turns, { who: "me", text: masked(text) }];
        break;
      }
      case "intent-end": {
        const out = d.intent_output ?? {};
        if (out.conversation_id) this.conversationId = out.conversation_id;
        const reply = withoutTags(String(out.response?.speech?.plain?.speech ?? ""));
        if (!reply) {
          this.phase = "idle";
          break;
        }
        this.turns = [...this.turns, { who: "home", text: reply }];
        this.speak(reply, spoken && (out.continue_conversation === true || /[؟?]\s*$/.test(reply)));
        break;
      }
      case "error": {
        this.stopMic();
        const code = String(d.code ?? "");
        this.fail(
          code.startsWith("stt-no-text") || code === "stt-stream-failed"
            ? say(c, "ما سمعت إشي. اضغط على المايك واحكي.", "I didn't hear anything. Tap the microphone and speak.")
            : say(c, "صار خطأ: ", "Something went wrong: ") + String(d.message ?? code),
        );
        break;
      }
    }
  }

  private fail(text: string) {
    this.phase = "idle";
    this.turns = [...this.turns, { who: "home", text, error: true }];
  }

  /** The spoken answer, in a second run so the text that is read out is the cleaned one. */
  private async speak(text: string, listenAfter: boolean) {
    const run = this.run;
    this.phase = "speaking";
    const done = () => {
      if (run !== this.run) return;
      this.player = undefined;
      this.phase = "idle";
      if (listenAfter && this.autoTurns < 3) {
        this.autoTurns++;
        this.listen();
      } else this.autoTurns = 0;
    };
    try {
      await this.subscribe({ start_stage: "tts", end_stage: "tts", input: { text } }, (e) => {
        if (run !== this.run) return;
        if (e.type === "tts-end" && e.data?.tts_output?.url) {
          const player = new Audio(e.data.tts_output.url);
          this.player = player;
          player.onended = done;
          player.onerror = done;
          player.play().catch(done);
        } else if (e.type === "error" || (e.type === "run-end" && !this.player)) done();
      });
    } catch {
      done();
    }
  }

  private tap() {
    if (this.phase === "listening") this.endAudio();
    else if (this.phase === "thinking") return;
    else {
      this.autoTurns = 0;
      this.listen();
    }
  }

  private async typed(e: Event) {
    e.preventDefault();
    const input = (e.target as HTMLFormElement).querySelector("input")!;
    const text = input.value.trim();
    if (!text || this.phase === "thinking") return;
    input.value = "";
    this.note = "";
    if (this.phase === "listening") this.endAudio();
    this.run++;
    this.stopMic();
    this.stopPlayer();
    this.autoTurns = 0;
    const run = this.run;
    this.turns = [...this.turns, { who: "me", text: masked(text) }];
    this.phase = "thinking";
    try {
      await this.subscribe({ start_stage: "intent", end_stage: "intent", input: { text }, conversation_id: this.conversationId }, (ev) => run === this.run && this.onEvent(ev, false));
    } catch {
      this.fail(say(this.ctx, "المساعد مش جاهز. اختار مساعد صوتي بالإعدادات.", "No voice assistant is ready. Pick one in settings."));
    }
  }

  updated() {
    const log = this.renderRoot.querySelector(".log");
    if (log) log.scrollTop = log.scrollHeight;
  }

  render() {
    const c = this.ctx;
    const status = {
      idle: micPossible() ? say(c, "اضغط على المايك واحكي", "Tap the microphone and speak") : "",
      listening: say(c, "بسمعك…", "Listening…"),
      thinking: say(c, "لحظة…", "One moment…"),
      speaking: "",
    }[this.phase];
    return html`<div class="wrap">
      ${this.turns.length
        ? html`<div class="log" aria-live="polite">${this.turns.map((t) => html`<p class="turn ${t.who} ${t.error ? "error" : ""}" dir="auto">${t.text}</p>`)}</div>`
        : nothing}
      ${micPossible()
        ? html`<button
            class="mic ${this.phase}"
            style="--lvl:${this.level.toFixed(2)}"
            aria-label=${this.phase === "listening" ? say(c, "خلصت", "Done") : say(c, "احكي", "Speak")}
            @click=${this.tap}
          >
            ${icon(this.phase === "listening" ? mdiStop : mdiMicrophone, 34)}
          </button>`
        : nothing}
      ${status ? html`<p class="status" role="status">${status}</p>` : nothing}
      ${this.note ? html`<p class="note">${this.note}</p>` : nothing}
      <form class="type" @submit=${this.typed}>
        <input type="text" dir="auto" enterkeyhint="send" autocomplete="off" placeholder=${say(c, "أو اكتب هون…", "Or type here…")} />
        <button type="submit" class="round" aria-label=${say(c, "ابعت", "Send")}>${icon(mdiSend, 18)}</button>
      </form>
    </div>`;
  }

  static styles = [
    shared,
    css`
      .wrap {
        display: grid;
        justify-items: center;
        gap: 14px;
        padding: 4px 0 8px;
        min-width: min(420px, 100%);
      }
      .log {
        width: 100%;
        max-height: 42vh;
        overflow: auto;
        display: grid;
        gap: 8px;
      }
      .turn {
        margin: 0;
        padding: 10px 14px;
        border-radius: 18px;
        max-width: 85%;
        line-height: 1.6;
        font-size: 15px;
        white-space: pre-wrap;
      }
      .turn.me {
        justify-self: end;
        background: var(--sn-accent);
        color: #1d1b19;
      }
      .turn.home {
        justify-self: start;
        background: var(--sn-chip);
        border: 1px solid var(--sn-glass-border);
      }
      .turn.error {
        color: var(--sn-text-dim);
      }
      .mic {
        all: unset;
        cursor: pointer;
        display: grid;
        place-items: center;
        width: 88px;
        height: 88px;
        border-radius: 50%;
        background: var(--sn-accent);
        color: #1d1b19;
        box-shadow: 0 0 0 calc(4px + var(--lvl, 0) * 26px) var(--sn-accent-glow);
        transition: box-shadow 0.08s linear, transform 0.15s ease, opacity 0.2s;
      }
      .mic:active {
        transform: scale(0.96);
      }
      .mic.thinking {
        opacity: 0.55;
        animation: breathe 1.4s ease-in-out infinite;
      }
      .mic.speaking {
        animation: breathe 2s ease-in-out infinite;
      }
      @keyframes breathe {
        50% {
          box-shadow: 0 0 0 14px var(--sn-accent-glow);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .mic.thinking,
        .mic.speaking {
          animation: none;
        }
      }
      .status,
      .note {
        margin: 0;
        font-size: 14px;
        color: var(--sn-text-dim);
        text-align: center;
      }
      .type {
        display: flex;
        gap: 8px;
        width: 100%;
      }
      .type input {
        flex: 1;
        min-width: 0;
        height: 44px;
        padding: 0 14px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(0, 0, 0, 0.18);
        color: var(--sn-text);
        font: inherit;
        font-size: 15px;
      }
    `,
  ];
}

/** The settings rows: show the button, and which Assist pipeline answers. */
@customElement("sn-voice-settings")
export class SnVoiceSettings extends LitElement {
  @property({ attribute: false }) ctx!: Ctx;
  @state() private pipelines: { id: string; name: string }[] = [];
  @state() private preferred = "";

  // Rendered in the settings sheet's own DOM so its field styles apply.
  createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.ctx.hass
      .callWS<{ pipelines: { id: string; name: string }[]; preferred_pipeline?: string }>({ type: "assist_pipeline/pipeline/list" })
      .then((r) => {
        this.pipelines = r.pipelines ?? [];
        this.preferred = r.preferred_pipeline ?? "";
      })
      .catch(() => undefined);
  }

  render() {
    const c = this.ctx;
    const s = c.config.settings;
    const preferredName = this.pipelines.find((p) => p.id === this.preferred)?.name;
    return html`<label class="check">
        <input type="checkbox" .checked=${s.voice_button === true} @change=${(e: Event) =>
          c.update((d) => (d.settings.voice_button = (e.target as HTMLInputElement).checked ? true : undefined))} />
        ${say(c, "زر المايك بالشريط الفوقاني", "Microphone button in the top bar")}
      </label>
      <label class="field">
        <span>${say(c, "المساعد اللي بجاوب", "Assistant that answers")}</span>
        <select @change=${(e: Event) => c.update((d) => (d.settings.voice_pipeline = (e.target as HTMLSelectElement).value || undefined))}>
          <option value="" ?selected=${!s.voice_pipeline}>${say(c, "المفضّل بـ Home Assistant", "Home Assistant's preferred")}${preferredName ? ` (${preferredName})` : ""}</option>
          ${s.voice_pipeline && !this.pipelines.some((p) => p.id === s.voice_pipeline)
            ? html`<option value=${s.voice_pipeline} selected>${s.voice_pipeline}</option>`
            : nothing}
          ${this.pipelines.map((p) => html`<option value=${p.id} ?selected=${p.id === s.voice_pipeline}>${p.name}</option>`)}
        </select>
      </label>
      <p style="margin:0;font-size:13px;color:var(--sn-text-dim)">
        ${say(
          c,
          "بتطبيق Home Assistant بيفتح شاشة الصوت تبعت التطبيق. بالمتصفح المايك بدّه عنوان https.",
          "In the Home Assistant app it opens the app's voice screen. In a browser the microphone needs an https address.",
        )}
      </p>`;
  }
}
