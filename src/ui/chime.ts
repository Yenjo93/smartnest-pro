// Door sounds for the wall tablet, made with Web Audio so there's no sound file to load. Browsers only let a page
// play sound after someone has touched it, so the audio is unlocked on the first touch and woken up again on each
// touch after (an iPad can suspend it after hours idle).

let audio: AudioContext | undefined;

function unlock() {
  try {
    audio ??= new AudioContext();
    if (audio.state === "suspended") void audio.resume();
  } catch {
    /* no Web Audio: the door popup still opens, just silently */
  }
}

let armed = false;
/** Listens for touches so the sound is allowed when the bell rings later. Call once. */
export function armChime() {
  if (armed) return;
  armed = true;
  for (const ev of ["pointerdown", "keydown"]) window.addEventListener(ev, unlock, { capture: true, passive: true });
}

function tone(freq: number, start: number, length: number, volume: number) {
  const ctx = audio!;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = freq;
  // A soft bell: quick attack, long fade.
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + length + 0.05);
}

/** "ding-dong" for the doorbell; one soft "ding" when someone is seen at the door. */
export function playChime(kind: "bell" | "person") {
  unlock();
  if (!audio || audio.state !== "running") return;
  const now = audio.currentTime + 0.05;
  if (kind === "bell") {
    tone(988, now, 1.1, 0.35); // B5
    tone(784, now + 0.55, 1.6, 0.35); // G5
  } else {
    tone(1175, now, 0.8, 0.18); // D6, quieter
  }
}
