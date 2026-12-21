import{_ as t}from"./loader-CNK6QNRK.js";const e=globalThis,s=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),o=new WeakMap;let a=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(s&&void 0===t){const s=void 0!==e&&1===e.length;s&&(t=o.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&o.set(e,t))}return t}toString(){return this.cssText}};const n=t=>new a("string"==typeof t?t:t+"",void 0,i),r=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,s,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[i+1],t[0]);return new a(s,t,i)},l=s?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return n(e)})(t):t,{is:c,defineProperty:d,getOwnPropertyDescriptor:p,getOwnPropertyNames:h,getOwnPropertySymbols:u,getPrototypeOf:g}=Object,m=globalThis,f=m.trustedTypes,b=f?f.emptyScript:"",x=m.reactiveElementPolyfillSupport,v=(t,e)=>t,y={toAttribute(t,e){switch(e){case Boolean:t=t?b:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=null!==t;break;case Number:s=null===t?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch(i){s=null}}return s}},$=(t,e)=>!c(t,e),w={attribute:!0,type:String,converter:y,reflect:!1,useDefault:!1,hasChanged:$};Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let _=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=w){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const s=Symbol(),i=this.getPropertyDescriptor(t,s,e);void 0!==i&&d(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){const{get:i,set:o}=p(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const a=i?.call(this);o?.call(this,e),this.requestUpdate(t,a,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??w}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const t=g(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const t=this.properties,e=[...h(t),...u(t)];for(const s of e)this.createProperty(s,t[s])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(const[e,s]of this.elementProperties){const t=this._$Eu(e,s);void 0!==t&&this._$Eh.set(t,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const t of s)e.unshift(l(t))}else void 0!==t&&e.push(l(t));return e}static _$Eu(t,e){const s=e.attribute;return!1===s?void 0:"string"==typeof s?s:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,i)=>{if(s)t.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const s of i){const i=document.createElement("style"),o=e.litNonce;void 0!==o&&i.setAttribute("nonce",o),i.textContent=s.cssText,t.appendChild(i)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){const s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(void 0!==i&&!0===s.reflect){const o=(void 0!==s.converter?.toAttribute?s.converter:y).toAttribute(e,s.type);this._$Em=t,null==o?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(t,e){const s=this.constructor,i=s._$Eh.get(t);if(void 0!==i&&this._$Em!==i){const t=s.getPropertyOptions(i),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:y;this._$Em=i;const a=o.fromAttribute(e,t.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(t,e,s,i=!1,o){if(void 0!==t){const a=this.constructor;if(!1===i&&(o=this[t]),s??=a.getPropertyOptions(t),!((s.hasChanged??$)(o,e)||s.useDefault&&s.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,s))))return;this.C(t,e,s)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:o},a){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),!0!==o||void 0!==a)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,s]of t){const{wrapped:t}=s,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,s,i)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};_.elementStyles=[],_.shadowRootOptions={mode:"open"},_[v("elementProperties")]=new Map,_[v("finalized")]=new Map,x?.({ReactiveElement:_}),(m.reactiveElementVersions??=[]).push("2.1.2");const k=globalThis,C=t=>t,H=k.trustedTypes,V=H?H.createPolicy("lit-html",{createHTML:t=>t}):void 0,M="$lit$",L=`lit$${Math.random().toFixed(9).slice(2)}$`,A="?"+L,S=`<${A}>`,z=document,P=()=>z.createComment(""),O=t=>null===t||"object"!=typeof t&&"function"!=typeof t,E=Array.isArray,j="[ \t\n\f\r]",T=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,F=/-->/g,Z=/>/g,D=RegExp(`>|${j}(?:([^\\s"'>=/]+)(${j}*=${j}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),R=/'/g,I=/"/g,N=/^(?:script|style|textarea|title)$/i,W=t=>(e,...s)=>({_$litType$:t,strings:e,values:s}),B=W(1),U=W(2),q=Symbol.for("lit-noChange"),K=Symbol.for("lit-nothing"),Y=new WeakMap,G=z.createTreeWalker(z,129);function X(t,e){if(!E(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==V?V.createHTML(e):e}class Q{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let o=0,a=0;const n=t.length-1,r=this.parts,[l,c]=((t,e)=>{const s=t.length-1,i=[];let o,a=2===e?"<svg>":3===e?"<math>":"",n=T;for(let r=0;r<s;r++){const e=t[r];let s,l,c=-1,d=0;for(;d<e.length&&(n.lastIndex=d,l=n.exec(e),null!==l);)d=n.lastIndex,n===T?"!--"===l[1]?n=F:void 0!==l[1]?n=Z:void 0!==l[2]?(N.test(l[2])&&(o=RegExp("</"+l[2],"g")),n=D):void 0!==l[3]&&(n=D):n===D?">"===l[0]?(n=o??T,c=-1):void 0===l[1]?c=-2:(c=n.lastIndex-l[2].length,s=l[1],n=void 0===l[3]?D:'"'===l[3]?I:R):n===I||n===R?n=D:n===F||n===Z?n=T:(n=D,o=void 0);const p=n===D&&t[r+1].startsWith("/>")?" ":"";a+=n===T?e+S:c>=0?(i.push(s),e.slice(0,c)+M+e.slice(c)+L+p):e+L+(-2===c?r:p)}return[X(t,a+(t[s]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]})(t,e);if(this.el=Q.createElement(l,s),G.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=G.nextNode())&&r.length<n;){if(1===i.nodeType){if(i.hasAttributes())for(const t of i.getAttributeNames())if(t.endsWith(M)){const e=c[a++],s=i.getAttribute(t).split(L),n=/([.?@])?(.*)/.exec(e);r.push({type:1,index:o,name:n[2],strings:s,ctor:"."===n[1]?it:"?"===n[1]?ot:"@"===n[1]?at:st}),i.removeAttribute(t)}else t.startsWith(L)&&(r.push({type:6,index:o}),i.removeAttribute(t));if(N.test(i.tagName)){const t=i.textContent.split(L),e=t.length-1;if(e>0){i.textContent=H?H.emptyScript:"";for(let s=0;s<e;s++)i.append(t[s],P()),G.nextNode(),r.push({type:2,index:++o});i.append(t[e],P())}}}else if(8===i.nodeType)if(i.data===A)r.push({type:2,index:o});else{let t=-1;for(;-1!==(t=i.data.indexOf(L,t+1));)r.push({type:7,index:o}),t+=L.length-1}o++}}static createElement(t,e){const s=z.createElement("template");return s.innerHTML=t,s}}function J(t,e,s=t,i){if(e===q)return e;let o=void 0!==i?s._$Co?.[i]:s._$Cl;const a=O(e)?void 0:e._$litDirective$;return o?.constructor!==a&&(o?._$AO?.(!1),void 0===a?o=void 0:(o=new a(t),o._$AT(t,s,i)),void 0!==i?(s._$Co??=[])[i]=o:s._$Cl=o),void 0!==o&&(e=J(t,o._$AS(t,e.values),o,i)),e}let tt=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??z).importNode(e,!0);G.currentNode=i;let o=G.nextNode(),a=0,n=0,r=s[0];for(;void 0!==r;){if(a===r.index){let e;2===r.type?e=new et(o,o.nextSibling,this,t):1===r.type?e=new r.ctor(o,r.name,r.strings,this,t):6===r.type&&(e=new nt(o,this,t)),this._$AV.push(e),r=s[++n]}a!==r?.index&&(o=G.nextNode(),a++)}return G.currentNode=z,i}p(t){let e=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}};class et{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=K,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=J(this,t,e),O(t)?t===K||null==t||""===t?(this._$AH!==K&&this._$AR(),this._$AH=K):t!==this._$AH&&t!==q&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>E(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==K&&O(this._$AH)?this._$AA.nextSibling.data=t:this.T(z.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:s}=t,i="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=Q.createElement(X(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{const t=new tt(i,this),s=t.u(this.options);t.p(e),this.T(s),this._$AH=t}}_$AC(t){let e=Y.get(t.strings);return void 0===e&&Y.set(t.strings,e=new Q(t)),e}k(t){E(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let s,i=0;for(const o of t)i===e.length?e.push(s=new et(this.O(P()),this.O(P()),this,this.options)):s=e[i],s._$AI(o),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=C(t).nextSibling;C(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class st{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,o){this.type=1,this._$AH=K,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=o,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=K}_$AI(t,e=this,s,i){const o=this.strings;let a=!1;if(void 0===o)t=J(this,t,e,0),a=!O(t)||t!==this._$AH&&t!==q,a&&(this._$AH=t);else{const i=t;let n,r;for(t=o[0],n=0;n<o.length-1;n++)r=J(this,i[s+n],e,n),r===q&&(r=this._$AH[n]),a||=!O(r)||r!==this._$AH[n],r===K?t=K:t!==K&&(t+=(r??"")+o[n+1]),this._$AH[n]=r}a&&!i&&this.j(t)}j(t){t===K?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class it extends st{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===K?void 0:t}}let ot=class extends st{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==K)}};class at extends st{constructor(t,e,s,i,o){super(t,e,s,i,o),this.type=5}_$AI(t,e=this){if((t=J(this,t,e,0)??K)===q)return;const s=this._$AH,i=t===K&&s!==K||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,o=t!==K&&(s===K||i);i&&this.element.removeEventListener(this.name,this,s),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class nt{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){J(this,t)}}const rt={I:et},lt=k.litHtmlPolyfillSupport;lt?.(Q,et),(k.litHtmlVersions??=[]).push("3.3.3");const ct=globalThis;let dt=class extends _{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,s)=>{const i=s?.renderBefore??e;let o=i._$litPart$;if(void 0===o){const t=s?.renderBefore??null;i._$litPart$=o=new et(e.insertBefore(P(),t),t,void 0,s??{})}return o._$AI(t),o})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}};dt._$litElement$=!0,dt.finalized=!0,ct.litElementHydrateSupport?.({LitElement:dt});const pt=ct.litElementPolyfillSupport;pt?.({LitElement:dt}),(ct.litElementVersions??=[]).push("4.2.2");const ht=t=>(e,s)=>{void 0!==s?s.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},ut={attribute:!0,type:String,converter:y,reflect:!1,hasChanged:$},gt=(t=ut,e,s)=>{const{kind:i,metadata:o}=s;let a=globalThis.litPropertyMetadata.get(o);if(void 0===a&&globalThis.litPropertyMetadata.set(o,a=new Map),"setter"===i&&((t=Object.create(t)).wrapped=!0),a.set(s.name,t),"accessor"===i){const{name:i}=s;return{set(s){const o=e.get.call(this);e.set.call(this,s),this.requestUpdate(i,o,t,!0,s)},init(e){return void 0!==e&&this.C(i,void 0,t,e),e}}}if("setter"===i){const{name:i}=s;return function(s){const o=this[i];e.call(this,s),this.requestUpdate(i,o,t,!0,s)}}throw Error("Unsupported decorator location: "+i)};function mt(t){return(e,s)=>"object"==typeof s?gt(t,e,s):((t,e,s)=>{const i=e.hasOwnProperty(s);return e.constructor.createProperty(s,t),i?Object.getOwnPropertyDescriptor(e,s):void 0})(t,e,s)}function ft(t){return mt({...t,state:!0,attribute:!1})}const bt=2,xt=t=>(...e)=>({_$litDirective$:t,values:e});let vt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,s){this._$Ct=t,this._$AM=e,this._$Ci=s}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};const{I:yt}=rt,$t=t=>t,wt=()=>document.createComment(""),_t=(t,e,s)=>{const i=t._$AA.parentNode,o=void 0===e?t._$AB:e._$AA;if(void 0===s){const e=i.insertBefore(wt(),o),a=i.insertBefore(wt(),o);s=new yt(e,a,t,t.options)}else{const e=s._$AB.nextSibling,a=s._$AM,n=a!==t;if(n){let e;s._$AQ?.(t),s._$AM=t,void 0!==s._$AP&&(e=t._$AU)!==a._$AU&&s._$AP(e)}if(e!==o||n){let t=s._$AA;for(;t!==e;){const e=$t(t).nextSibling;$t(i).insertBefore(t,o),t=e}}}return s},kt=(t,e,s=t)=>(t._$AI(e,s),t),Ct={},Ht=(t,e=Ct)=>t._$AH=e,Vt=t=>{t._$AR(),t._$AA.remove()},Mt=xt(class extends vt{constructor(){super(...arguments),this.key=K}render(t,e){return this.key=t,e}update(t,[e,s]){return e!==this.key&&(Ht(t),this.key=e),s}});var Lt="M12,5A3.5,3.5 0 0,0 8.5,8.5A3.5,3.5 0 0,0 12,12A3.5,3.5 0 0,0 15.5,8.5A3.5,3.5 0 0,0 12,5M12,7A1.5,1.5 0 0,1 13.5,8.5A1.5,1.5 0 0,1 12,10A1.5,1.5 0 0,1 10.5,8.5A1.5,1.5 0 0,1 12,7M5.5,8A2.5,2.5 0 0,0 3,10.5C3,11.44 3.53,12.25 4.29,12.68C4.65,12.88 5.06,13 5.5,13C5.94,13 6.35,12.88 6.71,12.68C7.08,12.47 7.39,12.17 7.62,11.81C6.89,10.86 6.5,9.7 6.5,8.5C6.5,8.41 6.5,8.31 6.5,8.22C6.2,8.08 5.86,8 5.5,8M18.5,8C18.14,8 17.8,8.08 17.5,8.22C17.5,8.31 17.5,8.41 17.5,8.5C17.5,9.7 17.11,10.86 16.38,11.81C16.5,12 16.63,12.15 16.78,12.3C16.94,12.45 17.1,12.58 17.29,12.68C17.65,12.88 18.06,13 18.5,13C18.94,13 19.35,12.88 19.71,12.68C20.47,12.25 21,11.44 21,10.5A2.5,2.5 0 0,0 18.5,8M12,14C9.66,14 5,15.17 5,17.5V19H19V17.5C19,15.17 14.34,14 12,14M4.71,14.55C2.78,14.78 0,15.76 0,17.5V19H3V17.07C3,16.06 3.69,15.22 4.71,14.55M19.29,14.55C20.31,15.22 21,16.06 21,17.07V19H24V17.5C24,15.76 21.22,14.78 19.29,14.55M12,16C13.53,16 15.24,16.5 16.23,17H7.77C8.76,16.5 10.47,16 12,16Z",At="M6.59,0.66C8.93,-1.15 11.47,1.06 12.04,4.5C12.47,4.5 12.89,4.62 13.27,4.84C13.79,4.24 14.25,3.42 14.07,2.5C13.65,0.35 16.06,-1.39 18.35,1.58C20.16,3.92 17.95,6.46 14.5,7.03C14.5,7.46 14.39,7.89 14.16,8.27C14.76,8.78 15.58,9.24 16.5,9.06C18.63,8.64 20.38,11.04 17.41,13.34C15.07,15.15 12.53,12.94 11.96,9.5C11.53,9.5 11.11,9.37 10.74,9.15C10.22,9.75 9.75,10.58 9.93,11.5C10.35,13.64 7.94,15.39 5.65,12.42C3.83,10.07 6.05,7.53 9.5,6.97C9.5,6.54 9.63,6.12 9.85,5.74C9.25,5.23 8.43,4.76 7.5,4.94C5.37,5.36 3.62,2.96 6.59,0.66M5,16H7A2,2 0 0,1 9,18V24H7V22H5V24H3V18A2,2 0 0,1 5,16M5,18V20H7V18H5M12.93,16H15L12.07,24H10L12.93,16M18,16H21V18H18V22H21V24H18A2,2 0 0,1 16,22V18A2,2 0 0,1 18,16Z",St="M16,20H20V16H16M16,14H20V10H16M10,8H14V4H10M16,8H20V4H16M10,14H14V10H10M4,14H8V10H4M4,20H8V16H4M10,20H14V16H10M4,8H8V4H4V8Z",zt="M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z",Pt="M20 13.5C20 17.09 17.09 20 13.5 20H6V18H13.5C16 18 18 16 18 13.5S16 9 13.5 9H7.83L10.91 12.09L9.5 13.5L4 8L9.5 2.5L10.92 3.91L7.83 7H13.5C17.09 7 20 9.91 20 13.5Z",Ot="M13,20H11V8L5.5,13.5L4.08,12.08L12,4.16L19.92,12.08L18.5,13.5L13,8V20Z",Et="M13,2V10H21A8,8 0 0,0 13,2M19.32,15.89C20.37,14.54 21,12.84 21,11H6.44L5.5,9H2V11H4.22C4.22,11 6.11,15.07 6.34,15.42C5.24,16 4.5,17.17 4.5,18.5A3.5,3.5 0 0,0 8,22C9.76,22 11.22,20.7 11.46,19H13.54C13.78,20.7 15.24,22 17,22A3.5,3.5 0 0,0 20.5,18.5C20.5,17.46 20.04,16.53 19.32,15.89M8,20A1.5,1.5 0 0,1 6.5,18.5A1.5,1.5 0 0,1 8,17A1.5,1.5 0 0,1 9.5,18.5A1.5,1.5 0 0,1 8,20M17,20A1.5,1.5 0 0,1 15.5,18.5A1.5,1.5 0 0,1 17,17A1.5,1.5 0 0,1 18.5,18.5A1.5,1.5 0 0,1 17,20Z",jt="M19,15.59L17.59,17L14,13.41L10.41,17L9,15.59L12.59,12L9,8.41L10.41,7L14,10.59L17.59,7L19,8.41L15.41,12L19,15.59M22,3A2,2 0 0,1 24,5V19A2,2 0 0,1 22,21H7C6.31,21 5.77,20.64 5.41,20.11L0,12L5.41,3.88C5.77,3.35 6.31,3 7,3H22M22,5H7L2.28,12L7,19H22V5Z",Tt="M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z",Ft="M8 5C7.5 5 7 5.21 6.61 5.6S6 6.45 6 7V10C5.47 10 5 10.19 4.59 10.59S4 11.47 4 12V17H5.34L6 19H7L7.69 17H16.36L17 19H18L18.66 17H20V12C20 11.47 19.81 11 19.41 10.59S18.53 10 18 10V7C18 6.45 17.8 6 17.39 5.6S16.5 5 16 5M8 7H11V10H8M13 7H16V10H13M6 12H18V15H6Z",Zt="M17 10V7C17 5.9 16.11 5 15 5H9C7.9 5 7 5.9 7 7V10C5.9 10 5 10.9 5 12V17H6.33L7 19H8L8.67 17H15.33L16 19H17L17.67 17H19V12C19 10.9 18.11 10 17 10M9 7H15V10H9M17 15H7V12H17Z",Dt="M23 13H1V15H3V19H5V15H19V19H21V15H23V13Z",Rt="M20 19V3H4V19H2V21H22V19H20M16 9H18V11H16V9M14 11H6V9H14V11M18 7H16V5H18V7M14 5V7H6V5H14M6 19V13H14V14.82C13.55 15.14 13.25 15.66 13.25 16.25C13.25 17.22 14.03 18 15 18S16.75 17.22 16.75 16.25C16.75 15.66 16.45 15.13 16 14.82V13H18V19H6Z",It="M9 3V18H12V3H9M12 5L16 18L19 17L15 4L12 5M5 5V18H8V5H5M3 19V21H21V19H3Z",Nt="M15,13H16.5V15.82L18.94,17.23L18.19,18.53L15,16.69V13M19,8H5V19H9.67C9.24,18.09 9,17.07 9,16A7,7 0 0,1 16,9C17.07,9 18.09,9.24 19,9.67V8M5,21C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3H6V1H8V3H16V1H18V3H19A2,2 0 0,1 21,5V11.1C22.24,12.36 23,14.09 23,16A7,7 0 0,1 16,23C14.09,23 12.36,22.24 11.1,21H5M16,11.15A4.85,4.85 0 0,0 11.15,16C11.15,18.68 13.32,20.85 16,20.85A4.85,4.85 0 0,0 20.85,16C20.85,13.32 18.68,11.15 16,11.15Z",Wt="M6.03 12.03L8.03 15.5L5.5 18.68L2 12.62L6.03 12.03M17 18V15.29C17.88 14.9 18.5 14.03 18.5 13C18.5 12.43 18.3 11.9 17.97 11.5L19.94 10.35C20.95 9.76 21.3 8.47 20.71 7.46L19.33 5.06C18.74 4.05 17.45 3.7 16.44 4.28L8.31 9C7.36 9.53 7.03 10.75 7.58 11.71L9.08 14.31C9.63 15.26 10.86 15.59 11.81 15.04L13.69 13.96C13.94 14.55 14.41 15.03 15 15.29V18C15 19.1 15.9 20 17 20H22V18H17Z",Bt="M8,9H11V4H13V9H16L20,17H4L8,9M14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18H14Z",Ut="M22 10V13H19V10H22M2 13H5V10H2V13M17 5C17 3.9 16.1 3 15 3H9C7.9 3 7 3.9 7 5V13H17V5M7 15H6V17H11V18L7 22H9.8L12 19.8L14.2 22H17L13 18V17H18V15H7Z",qt="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z",Kt="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z",Yt="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z",Gt="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z",Xt="M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z",Qt="M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z",Jt="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",te="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z",ee="M17.5,7A5.5,5.5 0 0,1 23,12.5A5.5,5.5 0 0,1 17.5,18C15.79,18 14.27,17.22 13.26,16H10.74C9.73,17.22 8.21,18 6.5,18A5.5,5.5 0 0,1 1,12.5A5.5,5.5 0 0,1 6.5,7H17.5M6.5,9A3.5,3.5 0 0,0 3,12.5A3.5,3.5 0 0,0 6.5,16C7.9,16 9.1,15.18 9.66,14H14.34C14.9,15.18 16.1,16 17.5,16A3.5,3.5 0 0,0 21,12.5A3.5,3.5 0 0,0 17.5,9H6.5M5.75,10.25H7.25V11.75H8.75V13.25H7.25V14.75H5.75V13.25H4.25V11.75H5.75V10.25M16.75,12.5A1,1 0 0,1 17.75,13.5A1,1 0 0,1 16.75,14.5A1,1 0 0,1 15.75,13.5A1,1 0 0,1 16.75,12.5M18.75,10.5A1,1 0 0,1 19.75,11.5A1,1 0 0,1 18.75,12.5A1,1 0 0,1 17.75,11.5A1,1 0 0,1 18.75,10.5Z",se="M18 10V7C18 5.34 16.66 4 15 4S12 5.34 12 7H14C14 6.45 14.45 6 15 6S16 6.45 16 7V10H8C9.1 10 10 9.1 10 8V4H4V8C4 9.1 4.9 10 6 10H2V12H4V20H20V12H22V10H18M13 18H11V12H13V18Z",ie="M22 10H18V7C18 5.34 16.66 4 15 4S12 5.34 12 7H14C14 6.45 14.45 6 15 6S16 6.45 16 7V10H8C9.1 10 10 9.1 10 8V4H4V8C4 9.1 4.9 10 6 10H2V12H4V20H20V12H22V10M6 6H8V8H6V6M6 18V12H11V18H6M18 18H13V12H18V18Z",oe="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z",ae="M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z",ne="M3 6H21C21.55 6 22 6.45 22 7C22 7.55 21.55 8 21 8V19H19V17H15V19H13V8H5V19H3V8C2.45 8 2 7.55 2 7C2 6.45 2.45 6 3 6M16 10.5V11H18V10.5C18 10.22 17.78 10 17.5 10H16.5C16.22 10 16 10.22 16 10.5M16 14.5V15H18V14.5C18 14.22 17.78 14 17.5 14H16.5C16.22 14 16 14.22 16 14.5Z",re="M18,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V4A2,2 0 0,0 18,2M10,4A1,1 0 0,1 11,5A1,1 0 0,1 10,6A1,1 0 0,1 9,5A1,1 0 0,1 10,4M7,4A1,1 0 0,1 8,5A1,1 0 0,1 7,6A1,1 0 0,1 6,5A1,1 0 0,1 7,4M18,20H6V8H18V20M14.67,15.33C14.69,16.03 14.41,16.71 13.91,17.21C12.86,18.26 11.15,18.27 10.09,17.21C9.59,16.71 9.31,16.03 9.33,15.33C9.4,14.62 9.63,13.94 10,13.33C10.37,12.5 10.81,11.73 11.33,11L12,10C13.79,12.59 14.67,14.36 14.67,15.33",le="M19,3L15,7L18,10L19,9L20,10L22,8L19,5V3M3,7L2,8L5,11V14L4,15V21H6V18L8,15H15V21H17V11L14,8L13,9H5L3,7Z",ce="M12,3C10.89,3 10,3.89 10,5H3V19H2V21H22V19H21V5C21,3.89 20.11,3 19,3H12M12,5H19V19H12V5M5,11H7V13H5V11Z",de="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z",pe="M4 3C2.9 3 2 3.9 2 5V18C2 19.11 2.9 20 4 20V21H6V20H18V21H20V20C21.11 20 22 19.11 22 18V5C22 3.9 21.11 3 20 3H4M4 5H20V8H4V5M10 6V7H14V6H10M4 10H20V13H4V10M10 11V12H14V11H10M4 15H20V18H4V15M10 16V17H14V16H10Z",he="M19,3H5C3.89,3 3,3.89 3,5V9H5V5H19V19H5V15H3V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M10.08,15.58L11.5,17L16.5,12L11.5,7L10.08,8.41L12.67,11H3V13H12.67L10.08,15.58Z",ue="M2,5.27L3.28,4L20,20.72L18.73,22L15.65,18.92C14.5,19.3 13.28,19.5 12,19.5C7,19.5 2.73,16.39 1,12C1.69,10.24 2.79,8.69 4.19,7.46L2,5.27M12,9A3,3 0 0,1 15,12C15,12.35 14.94,12.69 14.83,13L11,9.17C11.31,9.06 11.65,9 12,9M12,4.5C17,4.5 21.27,7.61 23,12C22.18,14.08 20.79,15.88 19,17.19L17.58,15.76C18.94,14.82 20.06,13.54 20.82,12C19.17,8.64 15.76,6.5 12,6.5C10.91,6.5 9.84,6.68 8.84,7L7.3,5.47C8.74,4.85 10.33,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C12.69,17.5 13.37,17.43 14,17.29L11.72,15C10.29,14.85 9.15,13.71 9,12.28L5.6,8.87C4.61,9.72 3.78,10.78 3.18,12Z",ge="M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z",me="M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z",fe="M19 14V16H16V14.28L19 14M19 13C19 11.9 18 11 16.8 11H10V10H5V21H10V13.91L19 13M5 9H10V7L15.36 5.21C15.74 5.09 16 4.73 16 4.33C16 3.68 15.36 3.23 14.75 3.45L5 7V9Z",be="M9 9V11H7V9H5V11H3V9H1V21H3V19H5V21H7V19H9V21H11V19H13V21H15V19H17V21H19V19H21V21H23V9H21V11H19V9H17V11H15V9H13V11H11V9H9M3 13H5V17H3V13M7 13H9V17H7V13M11 13H13V17H11V13M15 13H17V17H15V13M19 13H21V17H19V13Z",xe="M14,8H10V6H14V8M20,4V20C20,21.11 19.11,22 18,22H6C4.89,22 4,21.11 4,20V4A2,2 0 0,1 6,2H18C19.11,2 20,2.9 20,4M18,13H6V20H18V13M18,4H6V11H18V4M14,15H10V17H14V15Z",ve="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z",ye="M7,2V13H10V22L17,10H13L17,2H7Z",$e="M15,2L17,9H7L9,2M11,10H13V20H16V22H8V20H11V10Z",we="M10,5V10H9V5H5V13H9V12H10V17H9V14H5V19H12V17H13V19H19V17H21V21H3V3H21V15H19V10H13V15H12V9H19V5H10Z",_e="M8.66,13.07C6.92,13.07 5.5,11.66 5.5,9.93C5.5,9.22 5.76,8.54 6.19,8C5.77,7.46 5.5,6.78 5.5,6.07C5.5,4.34 6.93,2.93 8.66,2.93L9.09,2.96C9.56,1.81 10.69,1 12,1C13.31,1 14.44,1.81 14.91,2.96L15.34,2.93C17.07,2.93 18.5,4.34 18.5,6.07C18.5,6.78 18.24,7.46 17.81,8C18.23,8.54 18.5,9.22 18.5,9.93C18.5,11.66 17.07,13.07 15.34,13.07L14.91,13.04C14.44,14.19 13.31,15 12,15C10.69,15 9.56,14.19 9.09,13.04L8.66,13.07M12,13C12.62,13 13.12,12.5 13.14,11.9L13.03,10.81C12.71,10.93 12.36,11 12,11C11.64,11 11.3,10.93 11,10.81L10.86,11.9C10.88,12.5 11.38,13 12,13M15.34,11.07C15.97,11.07 16.5,10.56 16.5,9.92C16.5,9.5 16.23,9.08 15.83,8.89L14.95,8.47C14.83,9.21 14.44,9.85 13.89,10.3L14.7,10.87C14.88,11 15.1,11.07 15.34,11.07M14.69,5.13L13.87,5.69C14.43,6.14 14.82,6.78 14.94,7.5L15.82,7.1C16.23,6.9 16.5,6.5 16.5,6.07C16.5,5.44 15.97,4.93 15.34,4.93C15.11,4.93 14.89,5 14.69,5.13M12,3C11.38,3 10.88,3.5 10.86,4.1L11,5.19C11.3,5.07 11.64,5 12,5C12.36,5 12.71,5.07 13.03,5.19L13.14,4.1C13.12,3.5 12.62,3 12,3M8.66,4.93C8.03,4.93 7.5,5.44 7.5,6.07C7.5,6.5 7.77,6.9 8.17,7.1L9.05,7.5C9.17,6.78 9.56,6.14 10.11,5.69L9.3,5.13C9.12,5 8.9,4.93 8.66,4.93M8.17,8.9C7.77,9.1 7.5,9.5 7.5,9.92C7.5,10.55 8.03,11.06 8.66,11.06C8.89,11.06 9.11,11 9.31,10.86L10.12,10.31C9.56,9.86 9.17,9.22 9.05,8.5L8.17,8.9M12,22A9,9 0 0,1 3,13A9,9 0 0,1 12,22A9,9 0 0,1 21,13A9,9 0 0,1 12,22M14.44,19.56C16.34,18.85 17.85,17.34 18.56,15.44C16.66,16.14 15.15,17.66 14.44,19.56M5.44,15.44C6.15,17.34 7.66,18.85 9.56,19.56C8.86,17.66 7.34,16.15 5.44,15.44Z",ke="M7,5H21V7H7V5M7,13V11H21V13H7M4,4.5A1.5,1.5 0 0,1 5.5,6A1.5,1.5 0 0,1 4,7.5A1.5,1.5 0 0,1 2.5,6A1.5,1.5 0 0,1 4,4.5M4,10.5A1.5,1.5 0 0,1 5.5,12A1.5,1.5 0 0,1 4,13.5A1.5,1.5 0 0,1 2.5,12A1.5,1.5 0 0,1 4,10.5M7,19V17H21V19H7M4,16.5A1.5,1.5 0 0,1 5.5,18A1.5,1.5 0 0,1 4,19.5A1.5,1.5 0 0,1 2.5,18A1.5,1.5 0 0,1 4,16.5Z",Ce="M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z",He="M15.5,21.27L14.66,21.18C13.9,21.11 13.25,20.6 13,19.87C12.47,17.91 12.47,15.83 13,13.87C15.32,13.4 17,11.37 17,9C17,7 15,2 15,2H9C9,2 7,7 7,9C7,11.38 8.67,13.42 11,13.9C11.53,15.86 11.53,17.94 11,19.9C10.76,20.62 10.12,21.13 9.37,21.21L8.5,21.3C8.5,21.3 8,21.28 8,22H16C16,21.28 15.5,21.27 15.5,21.27M9.44,7L10.44,4H13.56L14.56,7H9.44Z",Ve="M12 4A3.5 3.5 0 0 0 8.5 7.5H10.5A1.5 1.5 0 0 1 12 6A1.5 1.5 0 0 1 13.5 7.5A1.5 1.5 0 0 1 12 9C11.45 9 11 9.45 11 10V11.75L2.4 18.2A1 1 0 0 0 3 20H21A1 1 0 0 0 21.6 18.2L13 11.75V10.85A3.5 3.5 0 0 0 15.5 7.5A3.5 3.5 0 0 0 12 4M12 13.5L18 18H6Z",Me="M19 17C20.21 17 22 16.2 22 14S20.21 11 19 11H17V9H19C21.2 9 22 7.21 22 6C22 3.8 20.21 3 19 3H17V2H16V3H8V2H7V3H2V5H7V7H5C3.79 7 2 7.8 2 10S3.79 13 5 13H7V15H5C3.79 15 2 15.8 2 18S3.79 21 5 21H7V22H8V21H16V22H17V21H22V19H17V17H19M19 13C19.45 13 20 13.19 20 14S19.45 15 19 15H17V13H19M16 11H8V9H16V11M19 5C19.45 5 20 5.2 20 6C20 6.45 19.81 7 19 7H17V5H19M8 5H16V7H8V5M5 11C4.55 11 4 10.81 4 10S4.55 9 5 9H7V11H5M8 13H16V15H8V13M5 19C4.55 19 4 18.81 4 18S4.55 17 5 17H7V19H5M16 19H8V17H16V19Z",Le="M9.37 4L10.78 6.5L9.37 9H6.63L5.23 6.5L6.63 4H9.37M10.25 2H5.75C5.56 2 5.39 2.11 5.31 2.26L3.09 6.22L3 6.5L3.09 6.78L5.31 10.74C5.39 10.89 5.56 11 5.75 11H10.25C10.44 11 10.61 10.89 10.69 10.74L12.91 6.78L13 6.5L12.91 6.22L10.69 2.26C10.61 2.11 10.44 2 10.25 2M18.62 9.5L20 12L18.62 14.5H15.88L14.5 12L15.88 9.5H18.62M19.5 7.5H15C14.81 7.5 14.64 7.61 14.56 7.76L12.34 11.72L12.25 12L12.34 12.28L14.56 16.24C14.64 16.39 14.81 16.5 15 16.5H19.5C19.69 16.5 19.86 16.39 19.94 16.24L22.16 12.28L22.25 12L22.16 11.72L19.94 7.76C19.86 7.61 19.69 7.5 19.5 7.5M9.37 15L10.78 17.5L9.37 20H6.63L5.23 17.5L6.63 15H9.37M10.25 13H5.75C5.56 13 5.39 13.11 5.31 13.26L3.09 17.22L3 17.5L3.09 17.78L5.31 21.74C5.39 21.89 5.56 22 5.75 22H10.25C10.44 22 10.61 21.89 10.69 21.74L12.91 17.78L13 17.5L12.91 17.22L10.69 13.26C10.61 13.11 10.44 13 10.25 13Z",Ae="M15 13L11 17V14H2V12H11V9L15 13M5 20V16H7V18H17V10.19L12 5.69L7.21 10H4.22L12 3L22 12H19V20H5Z",Se="M12 5.69L17 10.19V18H15V12H9V18H7V10.19L12 5.69M12 3L2 12H5V20H11V14H13V20H19V12H22",ze="M9,13H15V19H18V10L12,5.5L6,10V19H9V13M4,21V9L12,3L20,9V21H4Z",Pe="M12,2A2,2 0 0,1 14,4A2,2 0 0,1 12,6A2,2 0 0,1 10,4A2,2 0 0,1 12,2M10.5,7H13.5A2,2 0 0,1 15.5,9V14.5H14V22H10V14.5H8.5V9A2,2 0 0,1 10.5,7Z",Oe="M19,19H5V5H19M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M13.96,12.29L11.21,15.83L9.25,13.47L6.5,17H17.5L13.96,12.29Z",Ee="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z",je="M12.5,3C7.81,3 4,5.69 4,9V9C4,10.19 4.5,11.34 5.44,12.33C4.53,13.5 4,14.96 4,16.5C4,17.64 4,18.83 4,20C4,21.11 4.89,22 6,22H19C20.11,22 21,21.11 21,20C21,18.85 21,17.61 21,16.5C21,15.28 20.66,14.07 20,13L22,11L19,8L16.9,10.1C15.58,9.38 14.05,9 12.5,9C10.65,9 8.95,9.53 7.55,10.41C7.19,9.97 7,9.5 7,9C7,7.21 9.46,5.75 12.5,5.75V5.75C13.93,5.75 15.3,6.08 16.33,6.67L18.35,4.65C16.77,3.59 14.68,3 12.5,3M12.5,11C12.84,11 13.17,11.04 13.5,11.09C10.39,11.57 8,14.25 8,17.5V20H6V17.5A6.5,6.5 0 0,1 12.5,11Z",Te="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z",Fe="M2.95 3L2 6.91L19.34 11.25L20.29 7.34L2.95 3M6.09 6.89L4.16 6.41L4.64 4.46L6.57 4.94L6.09 6.89M9.94 7.86L8 7.38L8.5 5.42L10.42 5.91L9.94 7.86M13.8 8.82L11.87 8.34L12.35 6.39L14.27 6.87L13.8 8.82M17.65 9.79L15.72 9.31L16.2 7.35L18.13 7.84L17.65 9.79M4.66 12.75L3.71 16.66L21.05 21L22 17.1L4.66 12.75M7.8 16.65L5.88 16.16L6.35 14.21L8.28 14.69L7.8 16.65M11.65 17.61L9.73 17.13L10.2 15.18L12.13 15.66L11.65 17.61M15.5 18.58L13.58 18.09L14.06 16.14L16 16.62L15.5 18.58M19.36 19.54L17.43 19.06L17.91 17.11L19.84 17.59L19.36 19.54M6.25 12.11L11 10.2L17.75 11.89L13 13.8L6.25 12.11Z",Ze="M7 19A2.93 2.93 0 0 0 7.17 20H6A1 1 0 0 1 5 19V18H7M10 19A1 1 0 0 0 11 20H13A1 1 0 0 0 14 19V18H10M4 16A1 1 0 0 0 5 17H7V14.88A6.92 6.92 0 0 1 5 10A6.79 6.79 0 0 1 5.68 7A4 4 0 0 0 4 14.45M17 19A2.93 2.93 0 0 1 16.83 20H18A1 1 0 0 0 19 19V18H17M17 10A5 5 0 0 1 15 14V16A1 1 0 0 1 14 17H10A1 1 0 0 1 9 16V14A5 5 0 1 1 17 10M15 10A3 3 0 1 0 11 12.82V15H13V12.82A3 3 0 0 0 15 10M18.32 7A6.79 6.79 0 0 1 19 10A6.92 6.92 0 0 1 17 14.88V17H19A1 1 0 0 0 20 16V14.45A4 4 0 0 0 18.32 7Z",De="M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M11,18H13V15.87C14.73,15.43 16,13.86 16,12A4,4 0 0,0 12,8A4,4 0 0,0 8,12C8,13.86 9.27,15.43 11,15.87V18Z",Re="M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,11.05 8.23,12.81 10,13.58V16H14V13.58C15.77,12.81 17,11.05 17,9A5,5 0 0,0 12,4Z",Ie="M11 15H6L13 1V9H18L11 23V15Z",Ne="M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z",We="M18 1C15.24 1 13 3.24 13 6V8H4C2.9 8 2 8.89 2 10V20C2 21.11 2.9 22 4 22H16C17.11 22 18 21.11 18 20V10C18 8.9 17.11 8 16 8H15V6C15 4.34 16.34 3 18 3C19.66 3 21 4.34 21 6V8H23V6C23 3.24 20.76 1 18 1M10 13C11.1 13 12 13.89 12 15C12 16.11 11.11 17 10 17C8.9 17 8 16.11 8 15C8 13.9 8.9 13 10 13Z",Be="M12,17C10.89,17 10,16.1 10,15C10,13.89 10.89,13 12,13A2,2 0 0,1 14,15A2,2 0 0,1 12,17M18,20V10H6V20H18M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V10C4,8.89 4.89,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z",Ue="M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z",qe="M12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5M12,2A7,7 0 0,1 19,9C19,14.25 12,22 12,22C12,22 5,14.25 5,9A7,7 0 0,1 12,2M12,4A5,5 0 0,0 7,9C7,10 7,12 12,18.71C17,12 17,10 17,9A5,5 0 0,0 12,4Z",Ke="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z",Ye="M12,2A3,3 0 0,1 15,5V11A3,3 0 0,1 12,14A3,3 0 0,1 9,11V5A3,3 0 0,1 12,2M19,11C19,14.53 16.39,17.44 13,17.93V21H11V17.93C7.61,17.44 5,14.53 5,11H7A5,5 0 0,0 12,16A5,5 0 0,0 17,11H19Z",Ge="M19,13H5V11H19V13Z",Xe="M12 1C16.69 1 20.5 5.93 20.5 12C20.5 18.08 16.69 23 12 23C7.31 23 3.5 18.08 3.5 12C3.5 5.93 7.31 1 12 1M12 3C8.41 3 5.5 7.03 5.5 12C5.5 16.97 8.41 21 12 21C15.59 21 18.5 16.97 18.5 12C18.5 7.03 15.59 3 12 3M8.29 10.28L11.53 7.03L12.59 8.09L9.35 11.34L8.29 10.28M8.7 14.61L14.36 8.95L15.42 10L9.76 15.67L8.7 14.61Z",Qe="M8.29 10.28L11.53 7.03L12.59 8.09L9.35 11.34L8.29 10.28M8.7 14.61L14.36 8.95L15.42 10L9.76 15.67L8.7 14.61M18 3V21H6V3H18M20 1H4V23H20V1Z",Je="M14,19H18V5H14M6,19H10V5H6V19Z",ts="M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z",es="M3 17.25V21H6.75L17.81 9.93L14.06 6.18L3 17.25M22.61 18.36L18.36 22.61L13.16 17.41L14.93 15.64L15.93 16.64L18.4 14.16L19.82 15.58L18.36 17L19.42 18L20.84 16.6L22.61 18.36M6.61 10.83L1.39 5.64L5.64 1.39L7.4 3.16L4.93 5.64L6 6.7L8.46 4.22L9.88 5.64L8.46 7.05L9.46 8.05L6.61 10.83M20.71 7C21.1 6.61 21.1 6 20.71 5.59L18.37 3.29C18 2.9 17.35 2.9 16.96 3.29L15.12 5.12L18.87 8.87L20.71 7Z",ss="M8,5.14V19.14L19,12.14L8,5.14Z",is="M3,5V19L11,12M13,19H16V5H13M18,5V19H21V5",os="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z",as="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13",ns="M16,6C14.87,6 13.77,6.35 12.84,7H4C2.89,7 2,7.89 2,9V15C2,16.11 2.89,17 4,17H5V18A1,1 0 0,0 6,19H8A1,1 0 0,0 9,18V17H15V18A1,1 0 0,0 16,19H18A1,1 0 0,0 19,18V17H20C21.11,17 22,16.11 22,15V9C22,7.89 21.11,7 20,7H19.15C18.23,6.35 17.13,6 16,6M16,7.5A3.5,3.5 0 0,1 19.5,11A3.5,3.5 0 0,1 16,14.5A3.5,3.5 0 0,1 12.5,11A3.5,3.5 0 0,1 16,7.5M4,9H8V10H4V9M16,9A2,2 0 0,0 14,11A2,2 0 0,0 16,13A2,2 0 0,0 18,11A2,2 0 0,0 16,9M4,11H8V12H4V11M4,13H8V14H4V13Z",rs="M19,12C19,15.86 15.86,19 12,19C8.14,19 5,15.86 5,12C5,8.14 8.14,5 12,5C15.86,5 19,8.14 19,12Z",ls="M9,2C7.89,2 7,2.89 7,4V20C7,21.11 7.89,22 9,22H15C16.11,22 17,21.11 17,20V4C17,2.89 16.11,2 15,2H13V4H11V2H9M11,6H13V8H15V10H13V12H11V10H9V8H11V6M9,14H11V16H9V14M13,14H15V16H13V14M9,18H11V20H9V18M13,18H15V20H13V18Z",cs="M13,3A9,9 0 0,0 4,12H1L4.89,15.89L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3Z",ds="M1 14V5H13C18.5 5 23 9.5 23 15V17H20.83C20.42 18.17 19.31 19 18 19C16.69 19 15.58 18.17 15.17 17H10C9.09 18.21 7.64 19 6 19C3.24 19 1 16.76 1 14M6 11C4.34 11 3 12.34 3 14C3 15.66 4.34 17 6 17C7.66 17 9 15.66 9 14C9 12.34 7.66 11 6 11M15 10V12H20.25C19.92 11.27 19.5 10.6 19 10H15Z",ps="M12,2C14.65,2 17.19,3.06 19.07,4.93L17.65,6.35C16.15,4.85 14.12,4 12,4C9.88,4 7.84,4.84 6.35,6.35L4.93,4.93C6.81,3.06 9.35,2 12,2M3.66,6.5L5.11,7.94C4.39,9.17 4,10.57 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,10.57 19.61,9.17 18.88,7.94L20.34,6.5C21.42,8.12 22,10.04 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12C2,10.04 2.58,8.12 3.66,6.5M12,6A6,6 0 0,1 18,12C18,13.59 17.37,15.12 16.24,16.24L14.83,14.83C14.08,15.58 13.06,16 12,16C10.94,16 9.92,15.58 9.17,14.83L7.76,16.24C6.63,15.12 6,13.59 6,12A6,6 0 0,1 12,6M12,8A1,1 0 0,0 11,9A1,1 0 0,0 12,10A1,1 0 0,0 13,9A1,1 0 0,0 12,8Z",hs="M13,4.07V1L8.45,5.55L13,10V6.09C15.84,6.57 18,9.03 18,12C18,14.97 15.84,17.43 13,17.91V19.93C16.95,19.44 20,16.08 20,12C20,7.92 16.95,4.56 13,4.07M7.1,18.32C8.26,19.22 9.61,19.76 11,19.93V17.9C10.13,17.75 9.29,17.41 8.54,16.87L7.1,18.32M6.09,13H4.07C4.24,14.39 4.79,15.73 5.69,16.89L7.1,15.47C6.58,14.72 6.23,13.88 6.09,13M7.11,8.53L5.7,7.11C4.8,8.27 4.24,9.61 4.07,11H6.09C6.23,10.13 6.58,9.28 7.11,8.53Z",us="M16.89,15.5L18.31,16.89C19.21,15.73 19.76,14.39 19.93,13H17.91C17.77,13.87 17.43,14.72 16.89,15.5M13,17.9V19.92C14.39,19.75 15.74,19.21 16.9,18.31L15.46,16.87C14.71,17.41 13.87,17.76 13,17.9M19.93,11C19.76,9.61 19.21,8.27 18.31,7.11L16.89,8.53C17.43,9.28 17.77,10.13 17.91,11M15.55,5.55L11,1V4.07C7.06,4.56 4,7.92 4,12C4,16.08 7.05,19.44 11,19.93V17.91C8.16,17.43 6,14.97 6,12C6,9.03 8.16,6.57 11,6.09V10L15.55,5.55Z",gs="M12 14C10.9 14 10 13.11 10 12S10.9 10 12 10 14 10.9 14 12 13.11 14 12 14M23 19H1V17H4V15H1V13H4V11H1V9H4V7H1V5H23V7H20V9H23V11H20V13H23V15H20V17H23V19M12 15.92C12.62 16.62 13.66 16.81 14.5 16.33C15.34 15.85 15.69 14.84 15.4 13.96C16.31 13.78 17 12.97 17 12S16.31 10.22 15.4 10.04C15.69 9.16 15.34 8.15 14.5 7.67C13.66 7.19 12.62 7.38 12 8.08C11.38 7.38 10.34 7.19 9.5 7.67C8.66 8.15 8.31 9.16 8.61 10.04C7.69 10.22 7 11.03 7 12S7.69 13.78 8.61 13.96C8.31 14.84 8.66 15.85 9.5 16.33C10.34 16.82 11.38 16.62 12 15.92Z",ms="M4,18V21H7V18H17V21H20V15H4V18M19,10H22V13H19V10M2,10H5V13H2V10M17,13H7V5A2,2 0 0,1 9,3H15A2,2 0 0,1 17,5V13Z",fs="M15,5V12H9V5H15M15,3H9A2,2 0 0,0 7,5V14H17V5A2,2 0 0,0 15,3M22,10H19V13H22V10M5,10H2V13H5V10M20,15H4V21H6V17H18V21H20V15Z",bs="M7.59,5.41C6.81,4.63 6.81,3.36 7.59,2.58C8.37,1.8 9.64,1.8 10.42,2.58C11.2,3.36 11.2,4.63 10.42,5.41C9.63,6.2 8.37,6.2 7.59,5.41M6,16V7H4V16A5,5 0 0,0 9,21H15V19H9A3,3 0 0,1 6,16M20,20.07L14.93,15H11.5V11.32C12.9,12.47 15.1,13.5 17,13.5V11.32C15.34,11.34 13.39,10.45 12.33,9.28L10.93,7.73C10.74,7.5 10.5,7.35 10.24,7.23C9.95,7.09 9.62,7 9.28,7H9.25C8,7 7,8 7,9.25V15A3,3 0 0,0 10,18H15.07L18.57,21.5",xs="M4,1H20A1,1 0 0,1 21,2V6A1,1 0 0,1 20,7H4A1,1 0 0,1 3,6V2A1,1 0 0,1 4,1M4,9H20A1,1 0 0,1 21,10V14A1,1 0 0,1 20,15H4A1,1 0 0,1 3,14V10A1,1 0 0,1 4,9M4,17H20A1,1 0 0,1 21,18V22A1,1 0 0,1 20,23H4A1,1 0 0,1 3,22V18A1,1 0 0,1 4,17M9,5H10V3H9V5M9,13H10V11H9V13M9,21H10V19H9V21M5,3V5H7V3H5M5,11V13H7V11H5M5,19V21H7V19H5Z",vs="M11,13H13V16H16V11H18L12,6L6,11H8V16H11V13M12,1L21,5V11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1Z",ys="M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M11,14H13V17H16V12H18L12,7L6,12H8V17H11V14",$s="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,7C13.4,7 14.8,8.1 14.8,9.5V11C15.4,11 16,11.6 16,12.3V15.8C16,16.4 15.4,17 14.7,17H9.2C8.6,17 8,16.4 8,15.7V12.2C8,11.6 8.6,11 9.2,11V9.5C9.2,8.1 10.6,7 12,7M12,8.2C11.2,8.2 10.5,8.7 10.5,9.5V11H13.5V9.5C13.5,8.7 12.8,8.2 12,8.2Z",ws="M1,4.27L2.28,3L20.5,21.22L19.23,22.5L17,20.25C15.57,21.57 13.87,22.54 12,23C6.84,21.74 3,16.55 3,11V6.27L1,4.27M12,1L21,5V11C21,13.28 20.35,15.5 19.23,17.41L5.65,3.82L12,1Z",_s="M21,14V15C21,16.91 19.93,18.57 18.35,19.41L19,22H17L16.5,20C16.33,20 16.17,20 16,20H8C7.83,20 7.67,20 7.5,20L7,22H5L5.65,19.41C4.07,18.57 3,16.91 3,15V14H2V12H20V5A1,1 0 0,0 19,4C18.5,4 18.12,4.34 18,4.79C18.63,5.33 19,6.13 19,7H13A3,3 0 0,1 16,4C16.06,4 16.11,4 16.17,4C16.58,2.84 17.69,2 19,2A3,3 0 0,1 22,5V14H21V14M19,14H5V15A3,3 0 0,0 8,18H16A3,3 0 0,0 19,15V14Z",ks="M16,18H18V6H16M6,18L14.5,12L6,6V18Z",Cs="M6,18V6H8V18H6M9.5,12L18,6V18L9.5,12Z",Hs="M20.79,13.95L18.46,14.57L16.46,13.44V10.56L18.46,9.43L20.79,10.05L21.31,8.12L19.54,7.65L20,5.88L18.07,5.36L17.45,7.69L15.45,8.82L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L15.5,15.17L17.5,16.3L18.12,18.63L20,18.12L19.53,16.35L21.3,15.88L20.79,13.95M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44V10.56Z",Vs="M21 9V7C21 5.35 19.65 4 18 4H14C13.23 4 12.53 4.3 12 4.78C11.47 4.3 10.77 4 10 4H6C4.35 4 3 5.35 3 7V9C1.35 9 0 10.35 0 12V17C0 18.65 1.35 20 3 20V22H5V20H19V22H21V20C22.65 20 24 18.65 24 17V12C24 10.35 22.65 9 21 9M14 6H18C18.55 6 19 6.45 19 7V9.78C18.39 10.33 18 11.12 18 12V14H13V7C13 6.45 13.45 6 14 6M5 7C5 6.45 5.45 6 6 6H10C10.55 6 11 6.45 11 7V14H6V12C6 11.12 5.61 10.33 5 9.78V7M22 17C22 17.55 21.55 18 21 18H3C2.45 18 2 17.55 2 17V12C2 11.45 2.45 11 3 11S4 11.45 4 12V16H20V12C20 11.45 20.45 11 21 11S22 11.45 22 12V17Z",Ms="M5 9.15V7C5 5.9 5.9 5 7 5H17C18.1 5 19 5.9 19 7V9.16C17.84 9.57 17 10.67 17 11.97V14H7V11.96C7 10.67 6.16 9.56 5 9.15M20 10C18.9 10 18 10.9 18 12V15H6V12C6 10.9 5.11 10 4 10S2 10.9 2 12V17C2 18.1 2.9 19 4 19V21H6V19H18V21H20V19C21.1 19 22 18.1 22 17V12C22 10.9 21.1 10 20 10Z",Ls="M19 9V7C19 5.35 17.65 4 16 4H8C6.35 4 5 5.35 5 7V9C3.35 9 2 10.35 2 12V17C2 18.65 3.35 20 5 20V22H7V20H17V22H19V20C20.65 20 22 18.65 22 17V12C22 10.35 20.65 9 19 9M7 7C7 6.45 7.45 6 8 6H16C16.55 6 17 6.45 17 7V9.78C16.39 10.33 16 11.12 16 12V14H8V12C8 11.12 7.61 10.33 7 9.78V7M20 17C20 17.55 19.55 18 19 18H5C4.45 18 4 17.55 4 17V12C4 11.45 4.45 11 5 11S6 11.45 6 12V16H18V12C18 11.45 18.45 11 19 11S20 11.45 20 12V17Z",As="M11.45,2V5.55L15,3.77L11.45,2M10.45,8L8,10.46L11.75,11.71L10.45,8M2,11.45L3.77,15L5.55,11.45H2M10,2H2V10C2.57,10.17 3.17,10.25 3.77,10.25C7.35,10.26 10.26,7.35 10.27,3.75C10.26,3.16 10.17,2.57 10,2M17,22V16H14L19,7V13H22L17,22Z",Ss="M12,12A3,3 0 0,0 9,15A3,3 0 0,0 12,18A3,3 0 0,0 15,15A3,3 0 0,0 12,12M12,20A5,5 0 0,1 7,15A5,5 0 0,1 12,10A5,5 0 0,1 17,15A5,5 0 0,1 12,20M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8C10.89,8 10,7.1 10,6C10,4.89 10.89,4 12,4M17,2H7C5.89,2 5,2.89 5,4V20A2,2 0 0,0 7,22H17A2,2 0 0,0 19,20V4C19,2.89 18.1,2 17,2Z",zs="M3,3H21V21H3V3M5,5V19H19V5H5Z",Ps="M15,5V9H11V13H7V17H3V20H10V16H14V12H18V8H22V5H15Z",Os="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z",Es="M18,18H6V6H18V18Z",js="M6,14H8L11,17H9L6,14M4,4H5V3A1,1 0 0,1 6,2H10A1,1 0 0,1 11,3V4H13V3A1,1 0 0,1 14,2H18A1,1 0 0,1 19,3V4H20A2,2 0 0,1 22,6V19A2,2 0 0,1 20,21V22H17V21H7V22H4V21A2,2 0 0,1 2,19V6A2,2 0 0,1 4,4M18,7A1,1 0 0,1 19,8A1,1 0 0,1 18,9A1,1 0 0,1 17,8A1,1 0 0,1 18,7M14,7A1,1 0 0,1 15,8A1,1 0 0,1 14,9A1,1 0 0,1 13,8A1,1 0 0,1 14,7M20,6H4V10H20V6M4,19H20V12H4V19M6,7A1,1 0 0,1 7,8A1,1 0 0,1 6,9A1,1 0 0,1 5,8A1,1 0 0,1 6,7M13,14H15L18,17H16L13,14Z",Ts="M12 22H6A2 2 0 0 1 8 20V8H2V5H16V8H10V20A2 2 0 0 1 12 22M22 2V22H20V15H15V22H13V14A2 2 0 0 1 15 12H20V2Z",Fs="M2 7H22V10H20L21 19H18.5L17.94 14H6.06L5.5 19H3L4 10H2V7M17.5 10H6.5L6.29 12H17.71L17.5 10Z",Zs="M21,17H3V5H21M21,3H3A2,2 0 0,0 1,5V17A2,2 0 0,0 3,19H8V21H16V19H21A2,2 0 0,0 23,17V5A2,2 0 0,0 21,3Z",Ds="M3 11H0V9H3V11M3 14H0V16H3V14M5 5.12L2.88 3L1.46 4.41L3.59 6.54L5 5.12M10 5V2H8V5H10M24 9H21V11H24V9M16 5V2H14V5H16M20.41 6.54L22.54 4.42L21.12 3L19 5.12L20.41 6.54M24 14H21V16H24V14M19 9V16C19 17.1 18.1 18 17 18H15V20H9V18H7C5.9 18 5 17.1 5 16V9C5 7.9 5.9 7 7 7H17C18.1 7 19 7.9 19 9M17 9H7V16H17V9M19 19.88L21.12 22L22.54 20.59L20.41 18.47L19 19.88M3.59 18.46L1.47 20.59L2.88 22L5 19.88L3.59 18.46Z",Rs="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z",Is="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z",Ns="M12,20A7,7 0 0,1 5,13A7,7 0 0,1 12,6A7,7 0 0,1 19,13A7,7 0 0,1 12,20M19.03,7.39L20.45,5.97C20,5.46 19.55,5 19.04,4.56L17.62,6C16.07,4.74 14.12,4 12,4A9,9 0 0,0 3,13A9,9 0 0,0 12,22C17,22 21,17.97 21,13C21,10.88 20.26,8.93 19.03,7.39M11,14H13V8H11M15,1H9V3H15V1Z",Ws="M17 6H7C3.69 6 1 8.69 1 12S3.69 18 7 18H17C20.31 18 23 15.31 23 12S20.31 6 17 6M17 16H7C4.79 16 3 14.21 3 12S4.79 8 7 8H17C19.21 8 21 9.79 21 12S19.21 16 17 16M17 9C15.34 9 14 10.34 14 12S15.34 15 17 15 20 13.66 20 12 18.66 9 17 9Z",Bs="M9,22H17V19.5C19.41,17.87 21,15.12 21,12V4A2,2 0 0,0 19,2H15C13.89,2 13,2.9 13,4V12H3C3,15.09 5,18 9,19.5V22M5.29,14H18.71C18.14,15.91 16.77,17.5 15,18.33V20H11V18.33C9,18 5.86,15.91 5.29,14M15,4H19V12H15V4M16,5V8H18V5H16Z",Us="M18 2C17.1 2 16 3 16 4H8C8 3 6.9 2 6 2H2V11C2 12 3 13 4 13H6.2C6.6 15 7.9 16.7 11 17V19.08C8 19.54 8 22 8 22H16C16 22 16 19.54 13 19.08V17C16.1 16.7 17.4 15 17.8 13H20C21 13 22 12 22 11V2H18M6 11H4V4H6V11M20 11H18V4H20V11Z",qs="M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M10,4A1,1 0 0,0 9,5A1,1 0 0,0 10,6A1,1 0 0,0 11,5A1,1 0 0,0 10,4M12,8A6,6 0 0,0 6,14A6,6 0 0,0 12,20A6,6 0 0,0 18,14A6,6 0 0,0 12,8M8.11,10.5H10C9.76,11.88 10,12.67 10.58,13.29C11.68,14.36 12.16,15.71 11.89,17.5H10C10.24,16.12 10,15.33 9.42,14.71C8.32,13.64 7.85,12.29 8.11,10.5M12.11,10.5H14C13.76,11.88 14,12.67 14.58,13.29C15.68,14.36 16.16,15.71 15.89,17.5H14C14.24,16.12 14,15.33 13.42,14.71C12.32,13.64 11.85,12.29 12.11,10.5Z",Ks="M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z",Ys="M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z",Gs="M3,9H7L12,4V20L7,15H3V9M14,11H22V13H14V11Z",Xs="M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z",Qs="M3,9H7L12,4V20L7,15H3V9M14,11H17V8H19V11H22V13H19V16H17V13H14V11Z",Js="M3,16H12V21H3V16M2,10H8V15H2V10M9,10H15V15H9V10M16,10H22V15H16V10M13,16H21V21H13V16M3,4H11V9H3V4M12,4H21V9H12V4Z",ti="M4 4V19C4 20.1 4.9 21 6 21V22H8V21H11.5V2H6C4.9 2 4 2.9 4 4M8 10H10V13H8V10M18 2H12.5V21H16V22H18V21C19.1 21 20 20.1 20 19V4C20 2.9 19.1 2 18 2M16 13H14V10H16V13Z",ei="M6 2C4.89 2 4 2.9 4 4V19C4 20.11 4.89 21 6 21V22H8V21H16V22H18V21C19.11 21 20 20.11 20 19V4C20 2.9 19.11 2 18 2H6M6 4H11V19H6V4M13 4H18V19H13V4M8 10V13H10V10H8M14 10V13H16V10H14Z",si="M14.83,11.17C16.39,12.73 16.39,15.27 14.83,16.83C13.27,18.39 10.73,18.39 9.17,16.83L14.83,11.17M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M10,4A1,1 0 0,0 9,5A1,1 0 0,0 10,6A1,1 0 0,0 11,5A1,1 0 0,0 10,4M12,8A6,6 0 0,0 6,14A6,6 0 0,0 12,20A6,6 0 0,0 18,14A6,6 0 0,0 12,8Z",ii="M12,3.77L11.25,4.61C11.25,4.61 9.97,6.06 8.68,7.94C7.39,9.82 6,12.07 6,14.23A6,6 0 0,0 12,20.23A6,6 0 0,0 18,14.23C18,12.07 16.61,9.82 15.32,7.94C14.03,6.06 12.75,4.61 12.75,4.61L12,3.77M12,6.9C12.44,7.42 12.84,7.85 13.68,9.07C14.89,10.83 16,13.07 16,14.23C16,16.45 14.22,18.23 12,18.23C9.78,18.23 8,16.45 8,14.23C8,13.07 9.11,10.83 10.32,9.07C11.16,7.85 11.56,7.42 12,6.9Z",oi="M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z",ai="M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z",ni="M12.74,5.47C15.1,6.5 16.35,9.03 15.92,11.46C17.19,12.56 18,14.19 18,16V16.17C18.31,16.06 18.65,16 19,16A3,3 0 0,1 22,19A3,3 0 0,1 19,22H6A4,4 0 0,1 2,18A4,4 0 0,1 6,14H6.27C5,12.45 4.6,10.24 5.5,8.26C6.72,5.5 9.97,4.24 12.74,5.47M11.93,7.3C10.16,6.5 8.09,7.31 7.31,9.07C6.85,10.09 6.93,11.22 7.41,12.13C8.5,10.83 10.16,10 12,10C12.7,10 13.38,10.12 14,10.34C13.94,9.06 13.18,7.86 11.93,7.3M13.55,3.64C13,3.4 12.45,3.23 11.88,3.12L14.37,1.82L15.27,4.71C14.76,4.29 14.19,3.93 13.55,3.64M6.09,4.44C5.6,4.79 5.17,5.19 4.8,5.63L4.91,2.82L7.87,3.5C7.25,3.71 6.65,4.03 6.09,4.44M18,9.71C17.91,9.12 17.78,8.55 17.59,8L19.97,9.5L17.92,11.73C18.03,11.08 18.05,10.4 18,9.71M3.04,11.3C3.11,11.9 3.24,12.47 3.43,13L1.06,11.5L3.1,9.28C3,9.93 2.97,10.61 3.04,11.3M19,18H16V16A4,4 0 0,0 12,12A4,4 0 0,0 8,16H6A2,2 0 0,0 4,18A2,2 0 0,0 6,20H19A1,1 0 0,0 20,19A1,1 0 0,0 19,18Z",ri="M4,10A1,1 0 0,1 3,9A1,1 0 0,1 4,8H12A2,2 0 0,0 14,6A2,2 0 0,0 12,4C11.45,4 10.95,4.22 10.59,4.59C10.2,5 9.56,5 9.17,4.59C8.78,4.2 8.78,3.56 9.17,3.17C9.9,2.45 10.9,2 12,2A4,4 0 0,1 16,6A4,4 0 0,1 12,10H4M19,12A1,1 0 0,0 20,11A1,1 0 0,0 19,10C18.72,10 18.47,10.11 18.29,10.29C17.9,10.68 17.27,10.68 16.88,10.29C16.5,9.9 16.5,9.27 16.88,8.88C17.42,8.34 18.17,8 19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14H5A1,1 0 0,1 4,13A1,1 0 0,1 5,12H19M18,18H4A1,1 0 0,1 3,17A1,1 0 0,1 4,16H18A3,3 0 0,1 21,19A3,3 0 0,1 18,22C17.17,22 16.42,21.66 15.88,21.12C15.5,20.73 15.5,20.1 15.88,19.71C16.27,19.32 16.9,19.32 17.29,19.71C17.47,19.89 17.72,20 18,20A1,1 0 0,0 19,19A1,1 0 0,0 18,18Z",li="M21 20V2H3V20H1V23H23V20M19 4V11H13V4M5 4H11V11H5M5 20V13H11V20M13 20V13H19V20Z",ci="M21 20V2H3V20H1V23H23V20M19 4V11H17V4M5 4H7V11H5M5 20V13H7V20M9 20V4H15V20M17 20V13H19V20Z";function di(t){const e={version:1,settings:{home_name:"",language:"auto",theme:"auto",reduce_effects:!1},hero:{pins:[]},home:{devices:[],scenes:[]},rooms:{},pages:{},plan:{floors:[],devices:{},hidden:[]}};if(!t||"object"!=typeof t)return e;const s=t;return{version:1,experience:s.experience&&"object"==typeof s.experience?{...s.experience,critical_entities:Array.isArray(s.experience.critical_entities)?s.experience.critical_entities.filter(t=>"string"==typeof t).slice(0,1e3):[]}:{},access:s.access&&"object"==typeof s.access?s.access:void 0,settings:{...e.settings,...s.settings??{}},hero:{image:s.hero?.image,pins:Array.isArray(s.hero?.pins)?s.hero.pins.filter(t=>t&&"number"==typeof t.x&&"number"==typeof t.y):[]},home:{...e.home,...s.home??{},devices:Array.isArray(s.home?.devices)?s.home.devices:[],scenes:Array.isArray(s.home?.scenes)?s.home.scenes:[]},rooms:s.rooms&&"object"==typeof s.rooms?s.rooms:{},pages:s.pages&&"object"==typeof s.pages?s.pages:{},door:s.door&&"object"==typeof s.door?{...s.door}:void 0,names:s.names&&"object"==typeof s.names?s.names:{},aliases:s.aliases&&"object"==typeof s.aliases&&!Array.isArray(s.aliases)?Object.fromEntries(Object.entries(s.aliases).filter(([t,e])=>/^[a-z_]+\.[a-z0-9_]+$/.test(t)&&Array.isArray(e)).slice(0,1e3).map(([t,e])=>[t,e.filter(t=>"string"==typeof t).slice(0,8).map(t=>t.trim().slice(0,60)).filter(Boolean)])):{},robots:s.robots&&"object"==typeof s.robots?s.robots:{},plan:{floors:Array.isArray(s.plan?.floors)?s.plan.floors.map(t=>({...t,rooms:Array.isArray(t.rooms)?t.rooms:[],doors:Array.isArray(t.doors)?t.doors:[],furniture:Array.isArray(t.furniture)?t.furniture:[],walls:Array.isArray(t.walls)?t.walls:[]})):[],devices:s.plan?.devices&&"object"==typeof s.plan.devices?s.plan.devices:{},hidden:Array.isArray(s.plan?.hidden)?s.plan.hidden:[]}}}const pi=t=>JSON.parse(JSON.stringify(t)),hi=()=>Math.random().toString(36).slice(2,10),ui=t=>`smartnest.preferences.v1.${t.user?.id??"guest"}`;function gi(t){try{const e=JSON.parse(localStorage.getItem(ui(t))??"{}");return{favorites:[],start_page:"home",page_order:[],simple_mode:!1,font_scale:1,high_contrast:!1,...e,favorites:Array.isArray(e.favorites)?e.favorites.filter(t=>"string"==typeof t):[],screen_favorites:Array.isArray(e.screen_favorites)?e.screen_favorites.filter(t=>"string"==typeof t):void 0,page_order:Array.isArray(e.page_order)?e.page_order.filter(t=>"string"==typeof t):[],font_scale:Math.min(1.5,Math.max(.9,Number(e.font_scale)||1))}}catch{return{favorites:[],start_page:"home",page_order:[],simple_mode:!1,font_scale:1,high_contrast:!1}}}function mi(t,e,s=!0){try{const i={...gi(t),...e,...Object.prototype.hasOwnProperty.call(e,"favorites")?{favorites_configured:!0}:{}};if(localStorage.setItem(ui(t),JSON.stringify(i)),window.dispatchEvent(new CustomEvent("sn-preferences-change")),s){const{favorites_configured:s,screen_start_page:i,screen_favorites:o,wall_display:a,...n}=e;t.callWS({type:"smartnest_pro/preferences/save",preferences:n}).catch(()=>{})}return!0}catch{return!1}}function fi(t){if("light"===t.settings.performance)return!0;if("high"===t.settings.performance)return!1;const e=navigator;return!!t.settings.reduce_effects||!!e.connection?.saveData||void 0!==e.deviceMemory&&e.deviceMemory<=4||navigator.hardwareConcurrency<=4}function bi(t){return t.normalize("NFKD").replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").toLocaleLowerCase().trim()}function xi(t,e,s,i){const o=bi(i).split(/\s+/).filter(Boolean),a=bi([s,e.names?.[s],t.states[s]?.attributes.friendly_name,...Array.isArray(e.aliases?.[s])?e.aliases[s]:[]].filter(Boolean).join(" "));return o.every(t=>a.includes(t))}function vi(t){return t.screen_favorites??t.favorites}const yi=t=>t.split(".")[0];let $i={};const wi=(t,e)=>{if($i[e])return $i[e];const s=t.states[e];return s?.attributes.friendly_name||e.split(".")[1]?.replace(/_/g," ")||e},_i=t=>!!t&&!["off","unavailable","unknown","idle","standby","docked","closed","locked","paused"].includes(t.state),ki=t=>!t||"unavailable"===t.state||"unknown"===t.state,Ci=t=>{if(!t)return;const e=parseFloat(t.state);return Number.isFinite(e)?e:void 0},Hi=t=>{const e=Ci(t);if(void 0===e)return;const s=String(t.attributes.unit_of_measurement??"W");return"kW"===s?e:"MW"===s?1e3*e:e/1e3},Vi=t=>Object.values(t.areas??{}).sort((t,e)=>t.name.localeCompare(e.name)),Mi=(t,e)=>{const s=t.entities?.[e];if(s)return s.area_id?s.area_id:s.device_id?t.devices?.[s.device_id]?.area_id??void 0:void 0},Li=(t,e,s=[])=>Object.values(t.entities??{}).filter(e=>!e.hidden&&!e.entity_category&&!s.includes(e.entity_id)&&t.states[e.entity_id]).filter(s=>Mi(t,s.entity_id)===e).map(t=>t.entity_id),Ai=["light","switch","fan","media_player","vacuum","cover","lock","humidifier"],Si=(t,e,s)=>e.find(e=>"sensor"===yi(e)&&t.states[e]?.attributes.device_class===s);function zi(t,e,s={}){const i=t.areas?.[e],o=Li(t,e,s.hidden),a=s.climate??o.find(t=>"climate"===yi(t)),n=a?t.states[a]:void 0,r=Ci(t.states[s.temperature??Si(t,o,"temperature")??""])??n?.attributes.current_temperature,l=Ci(t.states[s.humidity??Si(t,o,"humidity")??""])??n?.attributes.current_humidity,c=s.occupancy??o.find(e=>"binary_sensor"===yi(e)&&["occupancy","presence","motion"].includes(t.states[e]?.attributes.device_class)),d=c?t.states[c]:void 0;let p,h;if(d){const t=Ci(d);void 0!==t&&"binary_sensor"!==yi(c)?(p=t,h=t>0):h="on"===d.state}const u=o.filter(t=>Ai.includes(yi(t)));return{id:e,name:i?.name??e,size:s.size_m2,climate:a,temperature:r,humidity:l,people:p,occupied:h,nodes:u,activeNodes:u.filter(e=>_i(t.states[e])).length}}function Pi(t,e){const s=yi(e),i=t.states[e];return"lock"===s?t.callService("lock","locked"===i?.state?"unlock":"lock",{entity_id:e}):"cover"===s?t.callService("cover","toggle",{entity_id:e}):"vacuum"===s?t.callService("vacuum","cleaning"===i?.state?"return_to_base":"start",{entity_id:e}):"media_player"===s?t.callService("media_player",_i(i)?"turn_off":"turn_on",{entity_id:e}):"scene"===s||"script"===s?t.callService(s,"turn_on",{entity_id:e}):t.callService("homeassistant","toggle",{entity_id:e})}function Oi(t){const e=t?.attributes??{};return{target:"number"==typeof e.temperature?e.temperature:void 0,current:"number"==typeof e.current_temperature?e.current_temperature:void 0,min:"number"==typeof e.min_temp?e.min_temp:16,max:"number"==typeof e.max_temp?e.max_temp:30,step:"number"==typeof e.target_temp_step?e.target_temp_step:.5}}const Ei=(t,e,s)=>t.callService("climate","set_temperature",{entity_id:e,temperature:s}),ji=(t,e)=>Object.keys(t.states).filter(t=>yi(t)===e).filter(e=>{const s=t.entities?.[e];return!s||!s.hidden&&!s.entity_category}).sort((e,s)=>wi(t,e).localeCompare(wi(t,s))),Ti=(t,e)=>{const s=Mi(t,e);return s?t.areas?.[s]?.name:void 0},Fi=(t,e)=>{const s=t.entities?.[e]?.device_id;return s?Object.values(t.entities??{}).filter(i=>i.device_id===s&&i.entity_id!==e&&t.states[i.entity_id]).map(t=>t.entity_id):[]},Zi=(t,e)=>{const s=Math.max(0,(Date.now()-Date.parse(t))/1e3),i=new Intl.RelativeTimeFormat(e,{numeric:"auto",style:"short"});return s<60?i.format(0,"second"):s<3600?i.format(-Math.round(s/60),"minute"):s<86400?i.format(-Math.round(s/3600),"hour"):i.format(-Math.round(s/86400),"day")};var Di=Object.defineProperty,Ri=Object.getOwnPropertyDescriptor,Ii=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?Ri(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&Di(e,s,a),a};let Ni=class extends dt{constructor(){super(...arguments),this.step=0,this.template="keep",this.search="",this.busy=!1,this.error=""}willUpdate(){!this.draft&&this.ctx&&(this.draft=pi(this.ctx.config))}set(t){const e=pi(this.draft);t(e),this.draft=e}async finish(){if(!this.busy){this.busy=!0,this.error="";try{const t=pi(this.draft);"keep"!==this.template&&(t.plan=function(t,e,s){if("empty"===t)return{floors:[],devices:{},hidden:[]};const i=Object.values(e.areas??{}),o="two_floors"===t?2:"auto"===t?Math.max(1,Math.ceil(i.length/6)):1,a=["wall_tablet","studio"].includes(t)?1:"auto"===t?Math.min(6,Math.max(1,i.length)):3,n="ar"===s;return{floors:Array.from({length:o},(e,s)=>({id:crypto.randomUUID(),name:n?s?"الطابق العلوي":"الطابق الأرضي":s?"Upper floor":"Ground floor",rooms:Array.from({length:"auto"===t?Math.max(0,Math.min(a,i.length-s*a)):a},(e,o)=>({id:crypto.randomUUID(),x:o%2*5,y:4*Math.floor(o/2),w:"wall_tablet"===t?8:5,h:"wall_tablet"===t?6:4,area:i[s*a+o]?.area_id})),doors:[],walls:[],furniture:[],wallHeight:1.05})),devices:{},hidden:[]}}(this.template,this.ctx.hass,this.ctx.lang)),"wall_tablet"===this.template&&(t.settings.performance="light",t.settings.plan_view="2d"),t.experience={...t.experience,setup_completed:!0},await this.complete(t)}catch{this.error=this.ctx.rtl?"تعذّر حفظ الإعدادات. إعداداتك موجودة؛ حاول مرة أخرى.":"Could not save. Your selections are preserved; retry."}finally{this.busy=!1}}}render(){if(!this.draft)return K;const t=this.draft,e="ar"===t.settings.language||"auto"===t.settings.language&&this.ctx.rtl,s=(t,s)=>e?t:s,i=["أهلا وسهلا فيك",s("خلّينا نتعرّف على بيتك","Make yourself at home"),s("اختار نقطة البداية","Choose a starting point"),s("أجهزتك المهمة","Your everyday devices"),s("كل شي جاهز","Ready when you are")],o=Object.keys(this.ctx.hass.states).filter(t=>/^(light|switch|climate|cover|vacuum|media_player)\./.test(t)).filter(t=>wi(this.ctx.hass,t).toLowerCase().includes(this.search.toLowerCase())).slice(0,60),a=(t,e)=>Object.values(this.ctx.hass.states).filter(s=>s.entity_id.startsWith(t+".")&&(!e||s.attributes.device_class===e));return B`<main dir=${e?"rtl":"ltr"}><header><span class="wordmark">Smart<span>Nest</span></span><small>${s("بيتك، أقرب إلك","A little closer to home")}</small></header>
      <section class="card ${0===this.step?"welcome":""}">
      <div class="progress" aria-label=${s("تقدم الإعداد","Setup progress")}>${i.map((t,e)=>B`<span class=${e<=this.step?"active":""}></span>`)}</div>
      ${0===this.step?B`<div class="logo-wrap"><div class="halo"></div><img class="logo" src=${this.ctx.assetBase+"smartnest-logo.png"} alt="SmartNest" width="320" height="320" /></div>`:B`<div class="eyebrow">SMARTNEST · ${this.step+1} / 5</div>`}
      <h1>${i[this.step]}</h1>
      ${0===this.step?B`<p class="intro">${s("بيت أذكى، حياة أريح. خلّينا نجهّز مساحتك على ذوقك، خطوة بخطوة.","A smarter home. A calmer day. Let’s set up your space, one simple step at a time.")}</p><div class="chips"><span>${s("تصميم إلك","Made for you")}</span><span>${s("تحكم أسهل","Effortless control")}</span><span>${s("كل بيتك بمكان واحد","One place for home")}</span></div>`:K}
      ${1===this.step?B`<p>${s("اختار الاسم والمظهر المناسبين. بتقدر تغيّرهم بأي وقت.","Choose your home name and appearance. You can change these anytime.")}</p><label>${s("اسم البيت","Home name")}<input maxlength="80" autocomplete="organization" .value=${t.settings.home_name} @input=${t=>this.set(e=>e.settings.home_name=t.target.value)} placeholder=${s("بيتنا الحلو","Our home")} /></label><div class="grid"><label>${s("اللغة","Language")}<select .value=${t.settings.language} @change=${t=>this.set(e=>e.settings.language=t.target.value)}><option value="auto">${s("لغة الجهاز","Device language")}</option><option value="ar">العربية</option><option value="en">English</option></select></label><label>${s("المظهر","Appearance")}<select .value=${t.settings.theme} @change=${t=>this.set(e=>e.settings.theme=t.target.value)}><option value="auto">${s("تلقائي","Automatic")}</option><option value="light">${s("فاتح دافئ","Warm light")}</option><option value="dark">${s("داكن","Dark")}</option><option value="purple">${s("ليلي بنفسجي","Night purple")}</option></select></label></div><label>${s("أداء الشاشة","Display performance")}<select .value=${t.settings.performance??"auto"} @change=${t=>this.set(e=>e.settings.performance=t.target.value)}><option value="auto">${s("تلقائي حسب الجهاز","Automatic for this device")}</option><option value="light">${s("خفيف للتابلت","Light for tablets")}</option><option value="high">${s("جودة عالية","High quality")}</option></select></label>`:K}
      ${2===this.step?B`<p>${s("قالب قابل للتعديل. ربط الغرف بيستخدم المناطق الموجودة عندك في Home Assistant.","A starting layout you can edit. Rooms link to your existing Home Assistant areas.")}</p><div class="templates">${[["keep",s("احتفظ بتصميمي","Keep my layout")],["auto",s("حسب غرف Home Assistant","All Home Assistant areas")],["studio",s("استوديو","Studio")],["empty",s("ابدأ من الصفر","Start fresh")],["apartment",s("شقة مريحة","Cozy apartment")],["two_floors",s("بيت بطابقين","Two-floor home")],["wall_tablet",s("شاشة حائط","Wall display")]].map(([t,e])=>B`<button class="template ${this.template===t?"selected":""}" @click=${()=>this.template=t} aria-pressed=${this.template===t}><span class="mini" aria-hidden="true"><i></i><i></i><i></i></span>${e}</button>`)}</div>${"keep"!==this.template&&t.plan.floors.length?B`<p class="notice">${s("حفظ القالب سيستبدل المخطط الحالي؛ خذ نسخة احتياطية إذا بدك تحتفظ فيه.","Saving a template replaces your current plan. Back it up first if you want to keep it.")}</p>`:K}`:K}
      ${3===this.step?B`<button class="template" type="button" @click=${()=>{const t=function(t){const e=Object.values(t.states).filter(e=>!t.entities?.[e.entity_id]?.hidden&&!t.entities?.[e.entity_id]?.entity_category),s=t=>e.find(t)?.entity_id,i=e=>{const s=t.entities?.[e];return s?.area_id??(s?.device_id?t.devices?.[s.device_id]?.area_id:void 0)},o={};for(const a of Object.values(t.areas??{})){const t=e.filter(t=>i(t.entity_id)===a.area_id),s=(e,s)=>t.find(t=>t.entity_id.startsWith(e+".")&&(!s||t.attributes.device_class===s))?.entity_id;o[a.area_id]={climate:s("climate"),temperature:s("sensor","temperature"),humidity:s("sensor","humidity"),occupancy:t.find(t=>t.entity_id.startsWith("binary_sensor.")&&["occupancy","motion","presence"].includes(t.attributes.device_class))?.entity_id}}return{home:{devices:e.filter(t=>/^(light|switch|climate|cover|vacuum|media_player)\./.test(t.entity_id)).slice(0,6).map(t=>t.entity_id),scenes:e.filter(t=>t.entity_id.startsWith("scene.")).slice(0,4).map(t=>t.entity_id),weather:s(t=>t.entity_id.startsWith("weather.")),energy:s(t=>"energy"===t.attributes.device_class&&"total_increasing"===t.attributes.state_class&&"kWh"===t.attributes.unit_of_measurement),climate:s(t=>t.entity_id.startsWith("climate."))},rooms:o}}(this.ctx.hass);this.set(e=>{e.home={...e.home,...t.home},e.rooms={...t.rooms,...e.rooms}})}}>${s("اقترح الأجهزة والحساسات من بيتي","Suggest devices and sensors from my home")}</button><p class="notice">${s("الاقتراح لا يشغّل أجهزة. راجع الاختيارات قبل الحفظ؛ ربط الغرف يعتمد على Areas في Home Assistant.","Suggestions do not operate devices. Review selections before saving; room links use Home Assistant Areas.")}</p><p>${s("اختار المفضلة واربط الحساسات. ما رح نشغّل أي جهاز خلال الإعداد.","Choose favorites and sensors. Setup will not operate any devices.")}</p><label>${s("ابحث عن جهاز","Find a device")}<input type="search" .value=${this.search} @input=${t=>this.search=t.target.value} /></label><div class="devices">${o.length?o.map(e=>B`<label class="check"><input type="checkbox" .checked=${t.home.devices.includes(e)} @change=${t=>this.set(s=>s.home.devices=t.target.checked?[...new Set([...s.home.devices,e])]:s.home.devices.filter(t=>t!==e))} />${wi(this.ctx.hass,e)}</label>`):B`<p>${s("ما في أجهزة مطابقة حاليًا. بتقدر تضيفها لاحقًا.","No matching devices. You can add them later.")}</p>`}</div>${[["weather","weather",void 0,s("الطقس","Weather")],["energy","sensor","energy",s("عداد الطاقة","Energy meter")],["climate","climate",void 0,s("التكييف","Climate")]].map(([e,i,o,n])=>B`<label>${n}<select .value=${t.home[e]??""} @change=${t=>this.set(s=>s.home[e]=t.target.value||void 0)}><option value="">${s("اختار لاحقًا","Choose later")}</option>${a(i,o).map(t=>B`<option value=${t.entity_id}>${wi(this.ctx.hass,t.entity_id)}</option>`)}</select></label>`)}`:K}
      ${4===this.step?B`<p>${s("راجع اختياراتك، وبعدها افتح بيتك الجديد.","Review your choices and open your new home.")}</p><div class="summary"><span>${s("البيت","Home")}<b>${t.settings.home_name||"SmartNest"}</b></span><span>${s("المفضلة","Favorites")}<b>${t.home.devices.length}</b></span><span>${s("الغرف المتاحة","Available rooms")}<b>${Object.keys(this.ctx.hass.areas??{}).length}</b></span></div><div class="tip">${s("من مركز البيت بتلاقي البحث والنسخ الاحتياطي والتنبيهات والمساعدة. ومن «تعديل المخطط» بتصمّم كل زاوية ببيتك.","The Home Center brings together search, backups, alerts and help. Edit the floor plan to make every corner yours.")}</div>`:K}
      ${this.error?B`<p class="notice" role="alert">${this.error}</p>`:K}
      <footer>${this.step?B`<button class="back" ?disabled=${this.busy} @click=${()=>this.step--}>${s("رجوع","Back")}</button>`:this.cancel?B`<button class="back" @click=${this.cancel}>${s("لاحقًا","Later")}</button>`:B`<span></span>`}<button class="next" ?disabled=${this.busy} @click=${()=>this.step<4?this.step++:this.finish()}>${this.busy?s("عم نحفظ…","Saving…"):0===this.step?s("خلّينا نبلّش","Let’s begin"):4===this.step?s("افتح بيتي","Open my home"):s("كمّل","Continue")}<span aria-hidden="true">${e?"←":"→"}</span></button></footer>
      </section><small class="privacy">${s("التحكم بالبيت بيضل داخل Home Assistant. خدمة الترخيص بتتحقق من التفعيل فقط.","Home control stays with Home Assistant. The license service only checks activation.")}</small></main>`}};Ni.styles=r`
    :host{display:block;height:100%;min-height:0;overflow-y:auto;overscroll-behavior-y:contain;-webkit-overflow-scrolling:touch;font-family:var(--sn-font,Arial,sans-serif);color:#24312e;background:radial-gradient(ellipse at 50% 0,#fff6de,transparent 60%),#f6f4ef}*{box-sizing:border-box}main{max-width:900px;margin:auto;padding:28px 24px 40px}header{display:flex;align-items:center;justify-content:space-between;margin-bottom:28px;color:#777e75}.wordmark{font-size:23px;font-weight:750;color:#24312e}.wordmark span{color:#c48b24}.card{max-width:660px;margin:auto;padding:30px 42px;background:#fffcf7;border:1px solid #e9e3d5;border-radius:30px;box-shadow:0 20px 80px #584b2810}.welcome{text-align:center}.progress{display:flex;gap:8px;justify-content:center;margin-bottom:26px}.progress span{width:30px;height:4px;border-radius:4px;background:#e8e6de}.progress .active{background:#b98832}.logo-wrap{position:relative;display:grid;place-items:center;margin:-25px auto -10px;width:min(100%,330px);aspect-ratio:1}.logo{position:relative;width:100%;height:100%;object-fit:contain;animation:reveal 800ms cubic-bezier(.23,1,.32,1) both}.halo{position:absolute;width:72%;height:72%;border-radius:50%;background:radial-gradient(circle,#f6c65a35,transparent 70%);animation:glow 1100ms ease-out both}h1{font-size:clamp(25px,5vw,38px);line-height:1.5;margin:0 0 14px;letter-spacing:-.7px}p{line-height:1.9;font-size:14px;color:#6f776d}.intro{max-width:430px;margin:0 auto 23px}.chips{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;margin-bottom:24px}.chips span{border:1px solid #e8e3d7;border-radius:99px;padding:7px 12px;color:#7c7f72;font-size:11px}.eyebrow{color:#a8792d;font-size:11px;letter-spacing:2px;margin:24px 0 12px}label{display:grid;gap:9px;font-size:12px;margin-bottom:17px}input,select{width:100%;padding:13px 14px;border:1px solid #dfdfd5;border-radius:12px;background:white;color:inherit;font:inherit;min-height:44px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:15px}button{font:inherit;cursor:pointer;border:0;border-radius:13px;min-height:46px;padding:12px 19px}button:disabled{opacity:.6;cursor:wait}button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #d8a543;outline-offset:3px}.templates{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin:24px 0}.template{border:1px solid #e4dfd3;background:white;text-align:start;font-size:13px;color:#53604f}.template.selected{border-color:#a77b32;background:#fbf5e5;box-shadow:0 0 0 1px #a77b32}.mini{display:grid;grid-template-columns:1fr 1fr;gap:3px;width:46px;height:35px;margin-bottom:12px}.mini i{border:1px solid #b4bbab;background:#e9eddf}.mini i:last-child{grid-column:1/-1}.devices{max-height:205px;overflow:auto;border:1px solid #e8e5dc;border-radius:13px;padding:12px;margin-bottom:20px}.check{display:flex;align-items:center;gap:10px;margin:0;padding:9px 2px}.check input{width:17px;min-height:17px;accent-color:#315d45}.summary{display:grid;gap:12px;background:#f2f3eb;padding:20px;border-radius:16px;margin:25px 0}.summary span{display:flex;justify-content:space-between;font-size:13px}.tip{padding:18px;border-inline-start:3px solid #c29a43;background:#fbf4e3;font-size:13px;line-height:1.9}.notice{color:#9c4230;background:#fff0e9;padding:12px;border-radius:12px}footer{display:flex;align-items:center;justify-content:space-between;margin-top:30px;gap:12px}.next{display:flex;align-items:center;justify-content:center;gap:25px;background:#284c3b;color:#fff;min-width:165px}.back{color:#6d786b;background:#eeefe8}.privacy{display:block;max-width:600px;margin:25px auto;text-align:center;line-height:1.8;color:#8a8c7f;font-size:10px}@keyframes reveal{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}@keyframes glow{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:none}}@media(prefers-reduced-motion:reduce){.logo,.halo{animation:none}}@media(max-width:550px){main{padding:20px 14px}.card{padding:23px;border-radius:24px}header small{font-size:10px}.logo-wrap{width:260px}footer{margin-top:25px}.grid{grid-template-columns:1fr}.next{min-width:145px}.templates{gap:9px}}`,Ii([mt({attribute:!1})],Ni.prototype,"ctx",2),Ii([mt({attribute:!1})],Ni.prototype,"complete",2),Ii([mt({attribute:!1})],Ni.prototype,"cancel",2),Ii([ft()],Ni.prototype,"step",2),Ii([ft()],Ni.prototype,"draft",2),Ii([ft()],Ni.prototype,"template",2),Ii([ft()],Ni.prototype,"search",2),Ii([ft()],Ni.prototype,"busy",2),Ii([ft()],Ni.prototype,"error",2),Ni=Ii([ht("sn-onboarding")],Ni);const Wi={good_morning:"Good morning,",good_afternoon:"Good afternoon,",good_evening:"Good evening,",home:"Home",rooms:"Rooms",search:"Search for a room or device…",eco_solar:"Solar {kw} kW",eco_share:"Solar covers {pct}% today",energy_usage:"Energy Usage",vs_yesterday:"{pct}% vs yesterday",no_energy:"Pick an energy meter in edit mode",climate_comfort:"Climate & Comfort",target:"Target {t}°",mode_auto:"Auto",mode_cool:"Cold",mode_heat:"Warm",mode_eco:"Eco",mode_off:"Off",smart_devices:"Smart Devices",intensity:"Intensity",low:"Low",medium:"Medium",high:"High",volume:"Volume",customize_color:"Customize color",scenes:"Scenes",zonal_climate:"Zonal climate control",nodes_in_room:"Nodes connected in a room",taken_people:"Taken ({n} people)",taken:"Taken",free:"Free",humidity:"{h}% Humidity",devices_count:"{n} devices",devices_on:"{n} on",no_climate:"No thermostat in this room",no_nodes:"No devices in this room",not_configured:"Not set up yet",pick_in_edit:"Choose devices in edit mode",no_rooms:"No areas yet. Create them in Settings → Areas.",edit:"Edit",save:"Save",cancel:"Cancel",done:"Done",settings:"Settings",add_pin:"Add pin",change_image:"Change image",reset_image:"Remove image",upload_house:"Add a picture of your house",upload_house_hint:"Press Edit, then Change image",uploading:"Uploading…",upload_failed:"Upload failed",saved:"Saved",save_failed:"Couldn't save",pin:"Pin",pin_room:"Room",pin_device:"Device",label:"Label",delete:"Delete",none:"None",choose:"Choose…",search_entities:"Search…",home_name:"Home name",language:"Language",lang_auto:"Same as Home Assistant",theme:"Theme",theme_auto:"Follow Home Assistant",theme_light:"Light",theme_dark:"Dark",theme_purple:"Night purple",theme_glass:"Liquid glass",reduce_effects:"Reduce effects (no blur)",default_room:"Default room",energy_meter:"Energy meter (kWh)",solar_power:"Solar power now (W/kW)",solar_energy:"Solar energy meter (kWh)",climate_entity:"Thermostat",humidity_sensor:"Humidity sensor",favorite_devices:"Favorite devices",scene_buttons:"Scene buttons",room_settings:"Room settings",size_m2:"Size (m²)",occupancy_sensor:"Occupancy sensor",temperature_sensor:"Temperature sensor",hidden_devices:"Hidden devices",plan_open:"Open view: leave out the front walls",edit_on_bigger:"Editing works on a tablet or computer",locked:"Locked",unlocked:"Unlocked",on:"On",off:"Off",open_menu:"Menu",brightness:"Brightness",position:"Position",opened:"Open",closed:"Closed",open:"Open",close:"Close",stop:"Stop",more:"More",my_page:"My page",page_title:"Page name",section_title:"Section name",section_kind:"Shows",section_items:"Items",kind_tiles:"Devices and readings",kind_list:"To-do lists",add_section:"Add a section",move_up:"Move up",move_down:"Move down",nothing_waiting:"Nothing waiting",custom_hint:"In edit mode, open Settings on this page and add sections with your own devices, readings, buttons and lists.",remotes:"Remotes",remotes_hint:"In edit mode, open Settings on this page and add your remotes: an Apple TV, or the commands learned on an IR or RF remote in Home Assistant (Broadlink, Tuya Local).",add_remote:"Add a remote",remote_all_added:"Every learned device already has a card.",remote_name:"Name",remote_kind:"Icon",remote_buttons:"Buttons ({n})",remote_buttons_hint:"Untick a button to leave it off the card. Type a name to show instead of the usual one.",remote_no_buttons:"No learned buttons found for this device.",remote_none_found:"No Apple TV and no learned remote buttons yet. Learn buttons in Home Assistant with remote.learn_command, then open this again.",remote_list_failed:"Couldn't read the remotes' buttons.",remote_offline:"The remote is offline",remote_inputs:"Inputs",remote_more:"More buttons",remote_vol:"VOL",remote_ch:"CH",kind_remote:"Remote",kind_speaker:"Speakers",kind_tv:"TV",kind_ac:"Air conditioner",kind_fan:"Fan",kind_light:"Light",kind_projector:"Projector",rc_power:"Power",rc_power_on:"On",rc_power_off:"Off",rc_mute:"Mute",rc_volume_up:"Volume up",rc_volume_down:"Volume down",rc_channel_up:"Channel up",rc_channel_down:"Channel down",rc_input:"Input",rc_input_n:"Input {n}",rc_hdmi_n:"HDMI {n}",rc_tv_input:"TV input",rc_aux:"AUX",rc_level:"Level",rc_effect:"Effect",rc_test:"Test",rc_up:"Up",rc_down:"Down",rc_left:"Left",rc_right:"Right",rc_ok:"OK",rc_back:"Back",rc_home:"Home",rc_menu:"Menu",rc_info:"Info",rc_guide:"Guide",rc_exit:"Exit",rc_settings:"Settings",rc_play:"Play",rc_pause:"Pause",rc_play_pause:"Play / pause",rc_stop:"Stop",rc_rewind:"Rewind",rc_fast_forward:"Fast forward",rc_next:"Next",rc_previous:"Previous",rc_record:"Record",atv_home:"TV / Home",atv_home_hold:"Hold for Control Center",atv_select:"Select",atv_skip_back:"Skip back",atv_skip_forward:"Skip forward",atv_apps:"Apps",atv_apps_search:"Search apps…",atv_no_apps:"No app by that name.",atv_sleep:"Sleep",atv_wake:"Wake up",atv_connect:"Connect",atv_asleep:"Asleep",atv_disconnected:"Not connected: tap power",atv_pad:"Clickpad: tap an edge or swipe",remote_volume_via:"Volume through",remote_volume_own:"Its own volume",remote_volume_hint:"Pick the card of the speakers the sound comes out of: their volume and mute buttons are used here.",climate:"Climate",n_running:"{n} running",fans:"Fans",all_ac_off:"All off",robot:"Robot",battery:"Battery {n}%",start:"Start",pause:"Pause",dock:"Dock",locate:"Locate",fan_speed:"Suction",st_cleaning:"Cleaning",st_docked:"Docked",st_unavailable:"Not connected",st_charging:"Charging",st_returning:"Returning",st_idle:"Idle",st_paused:"Paused",st_error:"Error",st_mowing:"Mowing",map:"Map",family:"Family",at_home:"{n} at home",home_state:"Home",away:"Away",energy:"Energy",today:"Today",yesterday:"Yesterday",this_month:"This month",last_7_days:"Last 7 days",top_consumers:"Using power now",solar_today:"Solar today",now_using:"Using now",security:"Security",locks:"Locks",doors_windows:"Doors & windows",cameras:"Cameras",alarm:"Alarm",all_locked:"All locked",all_closed:"All closed",n_open:"{n} open",n_unlocked:"{n} unlocked",arm_home:"Arm home",arm_away:"Arm away",disarm:"Disarm",lock_all:"Lock all",confirm_unlock:"Hold to unlock",st_open:"Open",st_closed:"Closed",lights:"Lights",n_lights_on:"{n} on",all_off:"All off",other:"Other",media:"Media",nothing_playing:"Nothing playing",n_playing:"{n} playing",hide:"Hide",hidden_items:"Hidden",show:"Show",nothing_hidden:"Nothing is hidden",open_in_ha:"More in Home Assistant",live:"Live",fullscreen:"Full screen",last_24h:"Last 24 hours",changed:"Changed {t}",places_today:"Today",route_today:"Route today",lock:"Lock",unlock:"Unlock",hold_unlock:"Hold to unlock",run:"Run",enter_code:"Enter code",no_location:"No location yet",timer:"Timer",expand:"Expand",rename:"Rename",kiosk_mode:"Kiosk mode",kiosk_pin:"PIN (numbers)",kiosk_on_device:"Kiosk mode on this screen",kiosk_hint:"Hides Home Assistant's sidebar on this screen only. Editing, renaming and leaving kiosk mode need the PIN (tap 🔒 at the top). Tip: add ?kiosk to the address to turn it on from a non-admin tablet.",kiosk_need_pin:"Set a PIN first, then turn kiosk mode on.",enter_pin:"Enter PIN",wrong_pin:"Wrong PIN",exit_kiosk:"Leave kiosk mode",display:"Display",picture_source:"Picture (camera)",person_seen:"Person",someone_at_door:"Someone's at the door",console_awake:"On",console_rest:"In rest mode",console_off:"Off",console_wake:"Turn on",console_sleep:"Rest mode",console_play:"Let's play",console_now:"Now playing",console_trophies:"Trophies",console_level:"Level {n}",console_next:"{pct}% to the next level",console_platinum:"Platinum",console_gold:"Gold",console_silver:"Silver",console_bronze:"Bronze",console_playtime:"Play time",console_today:"Today",console_week:"This week",console_hours:"{n} h",console_minutes:"{n} min",console_play_script:"Let's-play script",console_today_sensor:"Hours played today",console_week_sensor:"Hours played this week",hold_to_open:"Hold to open",door_opened:"Opening…",front_door:"Front door",doorbell:"Doorbell",door_camera:"Door camera",door_open:"Opens the door",door_hint:"When the doorbell rings, kiosk screens show the door camera live, with Open (hold) if you pick what opens the door.",door_test:"Try the popup",weather:"Weather",w_sunny:"Sunny","w_clear-night":"Clear night",w_cloudy:"Cloudy",w_partlycloudy:"Partly cloudy",w_fog:"Fog",w_hail:"Hail",w_lightning:"Thunder","w_lightning-rainy":"Thunderstorm",w_pouring:"Heavy rain",w_rainy:"Rain",w_snowy:"Snow","w_snowy-rainy":"Sleet",w_windy:"Windy","w_windy-variant":"Windy and cloudy",w_exceptional:"Dusty",nobody_home:"Nobody home",grid_power:"Grid",home_panel:"Home page",home_panel_on:"Open Home Assistant on SmartNest",home_panel_off:"Stop opening on SmartNest",home_panel_hint:"For the account signed in on this screen. Home Assistant's Dashboards list only shows its own dashboards, so this is set from here.",names_on_top:"Names at the top",greeting_name:"Name in the greeting",dashboard_title:"Dashboard title",names_on_top_hint:'Leave empty to use your Home Assistant name and "SmartNest".',room_name:"Room name on the dashboard",hide_room:"Hide this room",view:"View",view_top:"Top",view_high:"High",view_normal:"Normal",view_low:"Low",view_eye:"Eye level",robot_map:"Robot's map",clean_rooms:"Clean rooms",clear:"Clear",all:"All",robot_setup:"Robot rooms",robot_rooms_hint:"Press ⚙ to link your floor plan's rooms to the robot's rooms.",passes:"Passes",general:"General",speed:"Speed",play:"Play",turn_on:"Turn on",turn_off:"Turn off",more_controls:"More controls",schedule:"Schedule",add_schedule:"Add",new_schedule:"New schedule",schedule_hint:"Pick rooms on the plan (or none for the whole house), then Add.",schedule_rooms:"Cleans: {rooms}. Pick other rooms on the plan first to change this.",whole_house:"Whole house",every_day:"Every day",at_a_time:"At a time",when_all_leave:"When everyone leaves",away_hint:"Once a day, when the last of the family leaves home (see Settings → Family).",door_log:"Door history",door_rang:"The doorbell rang",door_opened_by:"{name} opened it ({what})",someone:"Someone",alert_phones:"Phone alerts to",alert_cameras:"When a person is seen on",alert_hint:"Sent by Home Assistant even with every screen closed: a picture, and a button that opens the door view (opening still needs a hold there). At most once every 3 minutes per camera.",family_who:"Who counts as the family",family_hint:'For "everyone left": robot cleaning and indoor camera alerts. Leave out tablets and phones that are always home.',door_chime:"Ding-dong on kiosk screens when the bell rings",door_person_chime:"Soft tone when someone is seen at the door (Frigate)",drag_to_move:"Drag to move",favorite_first:"Favourite: show first",night_check:"Night check",night_all_set:"All set: nothing on or open.",lights_on:"Lights on",shades_open:"Shades open",locks_open:"Unlocked",still_open:"Still open (close by hand)",night_run:"Turn off and close {n}",night_done:"Done, good night",clean_whole_house:"Clean whole house",water_amount:"Water",mop_route:"Mop route",cleaning_mode:"Cleaning mode",clean_selected:"Clean {n} rooms",pick_rooms:"Pick rooms to clean",cleaning_n:"Cleaning {n} rooms",robot_setup_hint:"Link each room of your floor plan to the same room in the robot's app. Roborock rooms can be read from the robot and matched by name.",robot_floor:"Floor the robot cleans",read_robot_rooms:"Read rooms from the robot",robot_rooms_failed:"Couldn't read rooms from the robot. Enter each room's number from the Roborock app instead.",loading:"Loading…",color:"Color",temperature:"Temperature",warm:"Warm",cool:"Cool",neutral:"Neutral",reset_name:"Use Home Assistant's name",ha_name:"In Home Assistant: {name}",tap_zoom:"Zoom to device on tap",tap_zoom_on:"Tap a device to zoom to it",tap_zoom_off:"Tap a device to switch it",rotate_left:"Rotate left",rotate_right:"Rotate right",floor_plan:"Floor plan",timer_set:"Turns off in {n} min",draw_plan:"Draw your floor plan",draw_plan_hint:"Press Edit, then Edit plan",edit_plan:"Edit plan",plan_failed:"The 3D view couldn't start on this device",floor_n:"Floor {n}",add_floor:"Add floor",floor_name:"Floor name",delete_floor:"Delete floor",tool_room:"Rooms",tool_door:"Doors",tool_photo:"Photo",tool_furniture:"Furniture",hint_furniture:"Pick a piece below, then tap the plan to place it. Drag a piece to move it; tap it to rotate, link a device or delete.",hint_place:"Tap the plan where it should go.",link_device:"Linked device",tool_shape:"Shape",tool_wall:"Walls",tool_open:"Open",hint_shape:"Tap each corner of the room in order. Tap the first corner again (or Finish) to close it. Corners snap to the grid and to other rooms.",hint_wall:"Tap where a wall starts, then where it ends. It keeps going from there; tap the last point again or Done to stop. Tap a drawn wall to delete it.",hint_open:"Tap a wall to take it out, e.g. between the kitchen and living room. Tap the dashed line to put it back.",points_n:"{n} corners",undo_point:"Undo",finish_room:"Finish room",delete_point:"Delete corner",wall:"Wall",height_above_floor:"Height above floor",hang_down:"Hang below ceiling",size:"Size",length:"Length",reset:"Reset",wall_height:"Wall height",search_furniture:"Search furniture…",hint_room:"Drag on the grid to draw a rectangle room. Tap a room to select it: drag it to move, drag its corners to reshape it, tap + on an edge to add a corner.",hint_door:"Tap a wall to cut a doorway. Tap a doorway again to close it.",hint_photo:"Upload a photo of your floor plan, set its width in metres, and drag it under your rooms to trace.",unlinked:"Not linked",upload_plan_photo:"Upload plan photo",photo_width:"Photo width (m)",photo_opacity:"Opacity",back:"Back"},Bi={good_morning:"صباح الخير،",good_afternoon:"مساء الخير،",good_evening:"مساء الخير،",home:"الرئيسية",rooms:"الغرف",search:"دوّر على غرفة أو جهاز…",eco_solar:"الطاقة الشمسية {kw} ك.واط",eco_share:"الشمس غطّت {pct}% اليوم",energy_usage:"استهلاك الكهرباء",vs_yesterday:"{pct}% عن مبارح",no_energy:"اختار عداد الكهرباء بوضع التعديل",climate_comfort:"المناخ والراحة",target:"الهدف {t}°",mode_auto:"تلقائي",mode_cool:"تبريد",mode_heat:"تدفئة",mode_eco:"توفير",mode_off:"إطفاء",smart_devices:"الأجهزة الذكية",intensity:"الإضاءة",low:"منخفض",medium:"متوسط",high:"عالي",volume:"الصوت",customize_color:"اختار اللون",scenes:"المشاهد",zonal_climate:"تحكم بحرارة الغرفة",nodes_in_room:"الأجهزة بالغرفة",taken_people:"فيها {n} أشخاص",taken:"فيها حدا",free:"فاضية",humidity:"رطوبة {h}%",devices_count:"{n} أجهزة",devices_on:"{n} شغّالين",no_climate:"ما في مكيف بهالغرفة",no_nodes:"ما في أجهزة بهالغرفة",not_configured:"لسا مش مضبوط",pick_in_edit:"اختار الأجهزة بوضع التعديل",no_rooms:"ما في مناطق لسا. اعملها من الإعدادات ← المناطق.",edit:"تعديل",save:"حفظ",cancel:"إلغاء",done:"تم",settings:"الإعدادات",add_pin:"زيد علامة",change_image:"غيّر الصورة",reset_image:"شيل الصورة",upload_house:"حط صورة لبيتك",upload_house_hint:"اضغط تعديل، بعدين غيّر الصورة",uploading:"عم يرفع…",upload_failed:"ما زبط الرفع",saved:"انحفظ",save_failed:"ما انحفظ",pin:"علامة",pin_room:"غرفة",pin_device:"جهاز",label:"الاسم",delete:"احذف",none:"ولا شي",choose:"اختار…",search_entities:"دوّر…",home_name:"اسم البيت",language:"اللغة",lang_auto:"متل Home Assistant",theme:"الشكل",theme_auto:"متل Home Assistant",theme_light:"فاتح",theme_dark:"غامق",theme_purple:"بنفسجي ليلي",theme_glass:"زجاج سائل",reduce_effects:"خفّف المؤثرات (بدون ضباب)",default_room:"الغرفة الأساسية",energy_meter:"عداد الكهرباء (ك.واط.س)",solar_power:"إنتاج الشمس هلأ (واط)",solar_energy:"عداد الطاقة الشمسية (ك.واط.س)",climate_entity:"المكيف",humidity_sensor:"حساس الرطوبة",favorite_devices:"الأجهزة المفضلة",scene_buttons:"أزرار المشاهد",room_settings:"إعدادات الغرفة",size_m2:"المساحة (م²)",occupancy_sensor:"حساس التواجد",temperature_sensor:"حساس الحرارة",hidden_devices:"أجهزة مخفية",plan_open:"عرض مفتوح: بدون الحيطان الأمامية",edit_on_bigger:"التعديل بيصير من التابلت أو الكمبيوتر",locked:"مسكّر",unlocked:"مفتوح",on:"شغّال",off:"طافي",open_menu:"القائمة",brightness:"الإضاءة",position:"الفتحة",opened:"مفتوحة",closed:"مسكّرة",open:"افتح",close:"سكّر",stop:"وقّف",more:"المزيد",my_page:"صفحتي",page_title:"اسم الصفحة",section_title:"اسم القسم",section_kind:"شو بيعرض",section_items:"العناصر",kind_tiles:"أجهزة وقراءات",kind_list:"قوائم مهام",add_section:"زيد قسم",move_up:"لفوق",move_down:"لتحت",nothing_waiting:"ما في إشي مستني",custom_hint:"من وضع التعديل افتح الإعدادات بهالصفحة وزيد أقسام فيها أجهزتك وقراءاتك وأزرارك وقوائمك.",remotes:"الريموتات",remotes_hint:"من وضع التعديل افتح الإعدادات بهالصفحة وزيد ريموتاتك: Apple TV، أو الأوامر اللي تعلّمها ريموت الأشعة بـHome Assistant (Broadlink أو Tuya Local).",add_remote:"زيد ريموت",remote_all_added:"كل الأجهزة المتعلّمة إلها كرت.",remote_name:"الاسم",remote_kind:"الأيقونة",remote_buttons:"الأزرار ({n})",remote_buttons_hint:"شيل الصح عن الزر اللي ما بدك ياه عالكرت. واكتب اسم إذا بدك يبين بداله.",remote_no_buttons:"ما لقينا أزرار متعلّمة لهالجهاز.",remote_none_found:"لسا ما في Apple TV ولا أزرار متعلّمة. علّم الأزرار بـHome Assistant من remote.learn_command وبعدين ارجع افتح هون.",remote_list_failed:"ما قدرنا نقرأ أزرار الريموتات.",remote_offline:"الريموت مش متصل",remote_inputs:"المداخل",remote_more:"أزرار ثانية",remote_vol:"صوت",remote_ch:"قناة",kind_remote:"ريموت",kind_speaker:"سماعات",kind_tv:"تلفزيون",kind_ac:"مكيّف",kind_fan:"مروحة",kind_light:"ضو",kind_projector:"بروجكتور",rc_power:"تشغيل/إطفاء",rc_power_on:"تشغيل",rc_power_off:"إطفاء",rc_mute:"كتم الصوت",rc_volume_up:"علّي الصوت",rc_volume_down:"وطّي الصوت",rc_channel_up:"القناة الجاية",rc_channel_down:"القناة اللي قبل",rc_input:"المدخل",rc_input_n:"مدخل {n}",rc_hdmi_n:"HDMI {n}",rc_tv_input:"مدخل التلفزيون",rc_aux:"AUX",rc_level:"المستوى",rc_effect:"المؤثرات",rc_test:"فحص",rc_up:"فوق",rc_down:"تحت",rc_left:"يسار",rc_right:"يمين",rc_ok:"موافق",rc_back:"رجوع",rc_home:"الرئيسية",rc_menu:"القائمة",rc_info:"معلومات",rc_guide:"دليل القنوات",rc_exit:"خروج",rc_settings:"الإعدادات",rc_play:"شغّل",rc_pause:"وقّف مؤقت",rc_play_pause:"شغّل/وقّف",rc_stop:"وقّف",rc_rewind:"ترجيع",rc_fast_forward:"تقديم",rc_next:"التالي",rc_previous:"السابق",rc_record:"سجّل",atv_home:"التلفزيون / الرئيسية",atv_home_hold:"اضغط مطوّل لمركز التحكم",atv_select:"اختيار",atv_skip_back:"رجّع شوي",atv_skip_forward:"قدّم شوي",atv_apps:"التطبيقات",atv_apps_search:"دوّر عالتطبيقات…",atv_no_apps:"ما في تطبيق بهالاسم.",atv_sleep:"نيّمه",atv_wake:"صحّيه",atv_connect:"وصّله",atv_asleep:"نايم",atv_disconnected:"مش موصول: اضغط زر التشغيل",atv_pad:"لوحة اللمس: اضغط عالأطراف أو اسحب",remote_volume_via:"الصوت من خلال",remote_volume_own:"صوته هو",remote_volume_hint:"اختار كرت السماعات اللي بطلع منها الصوت: بنستعمل أزرار الصوت والكتم تبعونها هون.",climate:"المكيفات",n_running:"{n} شغّالين",fans:"المراوح",all_ac_off:"طفّي الكل",robot:"الروبوت",battery:"البطارية {n}%",start:"ابدأ",pause:"وقّف مؤقت",dock:"ارجع للقاعدة",locate:"وينك؟",fan_speed:"قوة الشفط",st_cleaning:"عم ينظّف",st_docked:"بالقاعدة",st_unavailable:"مش متصل",st_charging:"عم يشحن",st_returning:"راجع",st_idle:"واقف",st_paused:"موقّف",st_error:"في مشكلة",st_mowing:"عم يقص",map:"الخريطة",family:"العيلة",at_home:"{n} بالبيت",home_state:"بالبيت",away:"برّا",energy:"الكهرباء",today:"اليوم",yesterday:"مبارح",this_month:"هالشهر",last_7_days:"آخر 7 أيام",top_consumers:"شو عم يصرف هلأ",solar_today:"الشمس اليوم",now_using:"الاستهلاك هلأ",security:"الأمان",locks:"الأقفال",doors_windows:"الأبواب والشبابيك",cameras:"الكاميرات",alarm:"الإنذار",all_locked:"كلهم مسكّرين",all_closed:"كلهم مسكّرين",n_open:"{n} مفتوحين",n_unlocked:"{n} مش مقفولين",arm_home:"تفعيل بالبيت",arm_away:"تفعيل برّا",disarm:"إلغاء",lock_all:"اقفل الكل",confirm_unlock:"اضغط مطوّل لتفتح",st_open:"مفتوح",st_closed:"مسكّر",lights:"الإضاءة",n_lights_on:"{n} شغّالين",all_off:"طفّي الكل",other:"غير",media:"الميديا",nothing_playing:"ما في شي شغّال",n_playing:"{n} شغّالين",hide:"خبّي",hidden_items:"المخفي",show:"رجّعه",nothing_hidden:"ما في شي مخفي",open_in_ha:"تفاصيل أكتر بـ Home Assistant",live:"مباشر",fullscreen:"شاشة كاملة",last_24h:"آخر 24 ساعة",changed:"تغيّر {t}",places_today:"اليوم",route_today:"طريق اليوم",lock:"اقفل",unlock:"افتح",hold_unlock:"اضغط مطوّل لتفتح",run:"شغّل",enter_code:"دخّل الرمز",no_location:"ما في موقع لسا",timer:"مؤقت",expand:"كبّر",rename:"غيّر الاسم",kiosk_mode:"وضع الكشك",kiosk_pin:"الرمز (أرقام)",kiosk_on_device:"وضع الكشك على هالشاشة",kiosk_hint:"بيخبّي قائمة Home Assistant الجانبية على هالشاشة بس. التعديل وتغيير الأسامي والطلوع من الوضع بدهن الرمز (اكبس 🔒 فوق). نصيحة: زيد ?kiosk على العنوان لتشغّله من تابلت مش أدمن.",kiosk_need_pin:"حط رمز أول، وبعدين شغّل وضع الكشك.",enter_pin:"دخّل الرمز",wrong_pin:"الرمز غلط",exit_kiosk:"اطلع من وضع الكشك",display:"العرض",picture_source:"الصورة (كاميرا)",person_seen:"في شخص",someone_at_door:"في حدا عالباب",console_awake:"شغّال",console_rest:"بوضع الراحة",console_off:"مطفي",console_wake:"شغّله",console_sleep:"وضع الراحة",console_play:"يلا نلعب",console_now:"عم تلعب هلأ",console_trophies:"التروفيات",console_level:"المستوى {n}",console_next:"{pct}% للمستوى الجاي",console_platinum:"بلاتيني",console_gold:"ذهبي",console_silver:"فضي",console_bronze:"برونزي",console_playtime:"وقت اللعب",console_today:"اليوم",console_week:"هالأسبوع",console_hours:"{n} ساعة",console_minutes:"{n} دقيقة",console_play_script:"سكربت يلا نلعب",console_today_sensor:"ساعات اللعب اليوم",console_week_sensor:"ساعات اللعب هالأسبوع",hold_to_open:"اضغط مطوّل لتفتح",door_opened:"عم يفتح…",front_door:"الباب",doorbell:"الجرس",door_camera:"كاميرا الباب",door_open:"شو بيفتح الباب",door_hint:"لما حدا يدق الجرس، شاشات الكشك بتفرجيك كاميرا الباب لايف، مع زر فتح (ضغط مطوّل) إذا اخترت شو بيفتح الباب.",door_test:"جرّب النافذة",weather:"الطقس",w_sunny:"مشمس","w_clear-night":"صافي",w_cloudy:"غايم",w_partlycloudy:"غيم خفيف",w_fog:"ضباب",w_hail:"برَد",w_lightning:"رعد","w_lightning-rainy":"عاصفة رعدية",w_pouring:"مطر قوي",w_rainy:"مطر",w_snowy:"تلج","w_snowy-rainy":"تلج ومطر",w_windy:"هوا","w_windy-variant":"هوا وغيم",w_exceptional:"غبرة",nobody_home:"ما في حدا بالبيت",grid_power:"الكهربا",home_panel:"الصفحة الرئيسية",home_panel_on:"خلي Home Assistant يفتح على SmartNest",home_panel_off:"وقّف الفتح على SmartNest",home_panel_hint:"للحساب الداخل على هالشاشة. قائمة Dashboards بـ Home Assistant بتعرض داشبورداتها بس، فبينضبط من هون.",names_on_top:"الأسماء يلي فوق",greeting_name:"الاسم بالترحيب",dashboard_title:"اسم الداشبورد",names_on_top_hint:'إذا تركتهن فاضيين، بيبيّن اسمك بـ Home Assistant و"SmartNest".',room_name:"اسم الغرفة بالداشبورد",hide_room:"خبّي هالغرفة",view:"عرض",view_top:"من فوق",view_high:"عالي",view_normal:"عادي",view_low:"منخفض",view_eye:"مستوى العين",robot_map:"خريطة الروبوت",clean_rooms:"نظّف غرف",clear:"امسح",all:"الكل",robot_setup:"غرف الروبوت",robot_rooms_hint:"اضغط ⚙ لتربط غرف المخطط بغرف الروبوت.",passes:"عدد المرات",general:"عام",speed:"السرعة",play:"شغّل",turn_on:"شغّل",turn_off:"طفّي",more_controls:"تحكم أكتر",schedule:"الجدول",add_schedule:"أضف موعد",new_schedule:"موعد جديد",schedule_hint:"اختار الغرف عالمخطط (أو ولا وحدة لكل البيت)، وبعدين أضف موعد.",schedule_rooms:"بينظّف: {rooms}. لتغيّرها، اختار غرف تانية عالمخطط أول.",whole_house:"كل البيت",every_day:"كل يوم",at_a_time:"بوقت",when_all_leave:"لما الكل يطلع",away_hint:"مرة باليوم، لما آخر واحد من العيلة يطلع من البيت (شوف الإعدادات ← العيلة).",door_log:"سجل الباب",door_rang:"حدا دق الجرس",door_opened_by:"{name} فتح ({what})",someone:"حدا",alert_phones:"إشعار للتلفونات",alert_cameras:"لما تشوف حدا هالكاميرات",alert_hint:"بيبعته Home Assistant حتى لو كل الشاشات مسكّرة: صورة، وزر بيفتح نافذة الباب (الفتح هناك لسا بالضغط المطوّل). مرة كل 3 دقايق لكل كاميرا بالكتير.",family_who:"مين بينحسب من العيلة",family_hint:'لـ "لما الكل يطلع": تنظيف الروبوت وتنبيهات الكاميرات جوّا البيت. لا تحط التابلت والتلفونات اللي دايماً بالبيت.',door_chime:"دينغ دونغ على شاشات الكشك لما حدا يدق الجرس",door_person_chime:"نغمة خفيفة لما Frigate يشوف حدا عالباب",drag_to_move:"اسحب لتغيّر مكانها",favorite_first:"مفضّلة: بتطلع أول وحدة",night_check:"فحص الليل",night_all_set:"كلّو تمام: ما في شي شغّال أو مفتوح.",lights_on:"أضواء شغّالة",shades_open:"ستاير مفتوحة",locks_open:"أقفال مفتوحة",still_open:"لسا مفتوح (سكّرو بإيدك)",night_run:"طفّي وسكّر {n}",night_done:"خلص، تصبح على خير",clean_whole_house:"نظّف كل البيت",water_amount:"كمية المي",mop_route:"طريقة المسح",cleaning_mode:"طريقة التنظيف",clean_selected:"نظّف {n} غرف",pick_rooms:"اختار الغرف يلي بدك تنظفها",cleaning_n:"عم ينظّف {n} غرف",robot_setup_hint:"اربط كل غرفة بالمخطط بنفس الغرفة بتطبيق الروبوت. غرف Roborock بتنقرى من الروبوت وبتنربط حسب الاسم.",robot_floor:"الطابق يلي بينظفه الروبوت",read_robot_rooms:"اقرا الغرف من الروبوت",robot_rooms_failed:"ما قدرت اقرا الغرف من الروبوت. دخّل رقم كل غرفة من تطبيق Roborock.",loading:"عم يحمّل…",color:"لون",temperature:"حرارة",warm:"دافي",cool:"بارد",neutral:"عادي",reset_name:"رجّع اسم Home Assistant",ha_name:"بـ Home Assistant: {name}",tap_zoom:"قرّب عالجهاز لما تضغط",tap_zoom_on:"اضغط على جهاز لتقرّب عليه",tap_zoom_off:"اضغط على جهاز لتشغّله أو تطفيه",rotate_left:"لفّ لليسار",rotate_right:"لفّ لليمين",floor_plan:"مخطط البيت",timer_set:"بينطفي بعد {n} دقيقة",draw_plan:"ارسم مخطط بيتك",draw_plan_hint:"اضغط تعديل، بعدين عدّل المخطط",edit_plan:"عدّل المخطط",plan_failed:"العرض الثلاثي الأبعاد ما اشتغل على هالجهاز",floor_n:"طابق {n}",add_floor:"زيد طابق",floor_name:"اسم الطابق",delete_floor:"احذف الطابق",tool_room:"غرف",tool_door:"أبواب",tool_photo:"صورة",tool_furniture:"أثاث",hint_furniture:"اختار قطعة من تحت، بعدين اضغط عالمخطط لتحطها. اسحب القطعة لتحركها، واضغط عليها لتلفها أو تربطها بجهاز أو تحذفها.",hint_place:"اضغط عالمخطط وين بدك تحطها.",link_device:"الجهاز المربوط",tool_shape:"شكل",tool_wall:"حيطان",tool_open:"فتح",hint_shape:"اضغط على كل زاوية من الغرفة بالترتيب. اضغط على أول زاوية مرة تانية (أو خلّص) لتسكّرها. الزوايا بتلزق بالشبكة وبالغرف التانية.",hint_wall:"اضغط وين بيبلّش الحيط، بعدين وين بيخلص. بيكمّل من هونيك؛ اضغط على آخر نقطة مرة تانية أو تم لتوقف. اضغط على حيط مرسوم لتحذفه.",hint_open:"اضغط على حيط لتشيله، مثلاً بين المطبخ والصالة. اضغط على الخط المقطّع لترجّعه.",points_n:"{n} زوايا",undo_point:"تراجع",finish_room:"خلّص الغرفة",delete_point:"احذف الزاوية",wall:"حيط",height_above_floor:"الارتفاع عن الأرض",hang_down:"النزول عن السقف",size:"الحجم",length:"الطول",reset:"رجّع",wall_height:"ارتفاع الحيطان",search_furniture:"دوّر عالأثاث…",hint_room:"اسحب على الشبكة لترسم غرفة مستطيلة. اضغط على غرفة لتختارها: اسحبها لتحركها، اسحب زواياها لتغيّر شكلها، واضغط + على الضلع لتزيد زاوية.",hint_door:"اضغط على حيط لتفتح باب. اضغط عالباب مرة تانية لتسكّره.",hint_photo:"حط صورة لمخطط بيتك، اكتب عرضها بالمتر، واسحبها تحت الغرف لترسم فوقها.",unlinked:"مش مربوطة",upload_plan_photo:"حط صورة المخطط",photo_width:"عرض الصورة (م)",photo_opacity:"الشفافية",back:"رجوع"};function Ui(t){const e="ar"===t?Bi:Wi;return(t,s)=>{let i=e[t]??Wi[t]??t;if(s)for(const[e,o]of Object.entries(s))i=i.replace(`{${e}}`,String(o));return i}}const qi=(t,e)=>"auto"===t?e.startsWith("ar")?"ar":"en":t,Ki=(t,e=20)=>B`<svg class="icon" width=${e} height=${e} viewBox="0 0 24 24" aria-hidden="true" style="display:block;flex:none">
    ${U`<path fill="currentColor" d=${t}></path>`}
  </svg>`;function Yi(t,e){const s=yi(t),i=e?.attributes.device_class;return"person"===s?"M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z":"camera"===s?Wt:"alarm_control_panel"===s?ys:"image"===s?Oe:"light"===s?t.includes("ceiling")?Bt:Re:"media_player"===s?"tv"===i||/tv|oled/i.test(t)?Zs:Ss:"vacuum"===s?ps:"fan"===s?me:"climate"===s?At:"lock"===s?Be:"cover"===s?Rt:"humidifier"===s?oi:"sensor"===s&&"power"===i?/solar|pv/i.test(t)?As:ye:"sensor"===s&&"temperature"===i?Rs:"sensor"===s?"M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12C20,14.4 19,16.5 17.3,18C15.9,16.7 14,16 12,16C10,16 8.2,16.7 6.7,18C5,16.5 4,14.4 4,12A8,8 0 0,1 12,4M14,5.89C13.62,5.9 13.26,6.15 13.1,6.54L11.81,9.77L11.71,10C11,10.13 10.41,10.6 10.14,11.26C9.73,12.29 10.23,13.45 11.26,13.86C12.29,14.27 13.45,13.77 13.86,12.74C14.12,12.08 14,11.32 13.57,10.76L13.67,10.5L14.96,7.29L14.97,7.26C15.17,6.75 14.92,6.17 14.41,5.96C14.28,5.91 14.15,5.89 14,5.89M10,6A1,1 0 0,0 9,7A1,1 0 0,0 10,8A1,1 0 0,0 11,7A1,1 0 0,0 10,6M7,9A1,1 0 0,0 6,10A1,1 0 0,0 7,11A1,1 0 0,0 8,10A1,1 0 0,0 7,9M17,9A1,1 0 0,0 16,10A1,1 0 0,0 17,11A1,1 0 0,0 18,10A1,1 0 0,0 17,9Z":"switch"===s?"outlet"===i?"M16 7V3H14V7H10V3H8V7C7 7 6 8 6 9V14.5L9.5 18V21H14.5V18L18 14.5V9C18 8 17 7 16 7M16 13.67L13.09 16.59L12.67 17H11.33L10.92 16.59L8 13.67V9.09C8 9.06 8.06 9 8.09 9H15.92C15.95 9 16 9.06 16 9.09V13.67Z":Ws:Se}const Gi=(t,e)=>t.config.pages[e]?.hidden??[],Xi=(t,e,s)=>{const i=Gi(t,e);return i.length?s.filter(t=>!i.includes(t)):s},Qi=(t,e,s)=>{const i=t.config.pages[e]?.order??[];if(!i.length)return s;const o=t=>{const e=i.indexOf(t);return e<0?i.length+s.indexOf(t):e};return[...s].sort((t,e)=>o(t)-o(e))},Ji=(t,e,s)=>t.update(t=>{(t.pages[e]??={}).order=s}),to=(t,e,s)=>t.update(t=>{const i=t.pages[e]??={};i.hidden=s(i.hidden??[])});function eo(t,e,s,i){return t.editing?B`<div class="hideable">
    ${i}
    <button
      class="hide-x"
      aria-label=${t.t("hide")}
      title=${t.t("hide")}
      @click=${i=>{i.stopPropagation(),to(t,e,t=>[...t,s])}}
    >
      ${Ki(Jt,16)}
    </button>
  </div>`:i}function so(t,e,s=e=>wi(t.hass,e)){if(!t.editing)return K;const i=Gi(t,e).length;return B`<button
    class="action"
    @click=${()=>t.showSheet({title:t.t("hidden_items"),icon:ue,render:t=>{const i=Gi(t,e);return i.length?B`<div class="restore-list">
                ${i.map(i=>B`<div class="restore">
                    <span>${s(i)}</span>
                    <button @click=${()=>to(t,e,t=>t.filter(t=>t!==i))}>${Ki(ge,18)}${t.t("show")}</button>
                  </div>`)}
              </div>`:B`<div class="empty">${t.t("nothing_hidden")}</div>`}})}
  >
    ${Ki(ue,18)}${t.t("hidden_items")} · ${i}
  </button>`}const io=r`
  .hideable {
    position: relative;
    display: grid;
    min-width: 0;
  }
  .hideable > :first-child {
    animation: wiggle 0.5s ease-in-out infinite alternate;
  }
  @keyframes wiggle {
    from {
      transform: rotate(-0.4deg);
    }
    to {
      transform: rotate(0.4deg);
    }
  }
  .hide-x {
    position: absolute;
    top: -8px;
    inset-inline-end: -8px;
    z-index: 3;
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    padding: 0;
    border-radius: 50%;
    border: 2px solid rgba(255, 255, 255, 0.85);
    background: #b5442f;
    color: #fff;
    cursor: pointer;
    box-shadow: 0 6px 14px -4px rgba(0, 0, 0, 0.5);
  }
  .restore-list {
    display: grid;
    gap: 8px;
  }
  .restore {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 10px 10px 16px;
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.06);
  }
  .restore span {
    flex: 1;
  }
  .restore button {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 38px;
    padding: 0 14px;
    border-radius: 999px;
    border: 0;
    background: var(--sn-accent);
    color: #1d2a12;
    cursor: pointer;
    font-size: 13px;
  }
`;const oo=r`
  :host {
    --sn-font: "SN Outfit", "SN Alexandria", system-ui, -apple-system, "Segoe UI", sans-serif;
    --sn-accent: #b5dc8f;
    --sn-accent-strong: #9ccf6c;
    --sn-accent-glow: rgba(181, 220, 143, 0.55);
    --sn-bg: radial-gradient(120% 90% at 70% 10%, #d8d0c6 0%, #b8afa5 45%, #8e867e 100%);
    --sn-text-on-bg: #fbf8f4;
    --sn-text-on-bg-dim: rgba(251, 248, 244, 0.62);
    --sn-glass: rgba(74, 68, 62, 0.46);
    --sn-glass-strong: rgba(58, 53, 48, 0.62);
    --sn-glass-light: rgba(255, 255, 255, 0.16);
    --sn-glass-border: rgba(255, 255, 255, 0.16);
    --sn-glass-hi: rgba(255, 255, 255, 0.28);
    --sn-text: #f6f2ed;
    --sn-text-dim: rgba(246, 242, 237, 0.62);
    --sn-text-faint: rgba(246, 242, 237, 0.38);
    --sn-ink: #0b0b0b;
    --sn-chip: rgba(255, 255, 255, 0.1);
    --sn-shadow: 0 18px 40px -18px rgba(40, 32, 24, 0.45);
    --sn-blur: blur(22px) saturate(140%);
    --sn-radius: 28px;
    --sn-radius-sm: 18px;
    --sn-hero-filter: none;
    --sn-hero-fade: 72%;
    color-scheme: light;
  }
  :host([dark]) {
    --sn-bg: radial-gradient(120% 90% at 70% 10%, #34302c 0%, #1f1d1b 50%, #121110 100%);
    --sn-text-on-bg: #f3efe9;
    --sn-text-on-bg-dim: rgba(243, 239, 233, 0.55);
    --sn-glass: rgba(255, 255, 255, 0.06);
    --sn-glass-strong: rgba(255, 255, 255, 0.09);
    --sn-glass-light: rgba(255, 255, 255, 0.08);
    --sn-glass-border: rgba(255, 255, 255, 0.09);
    --sn-glass-hi: rgba(255, 255, 255, 0.16);
    --sn-shadow: 0 18px 40px -18px rgba(0, 0, 0, 0.7);
    --sn-hero-filter: brightness(0.78) contrast(1.06) saturate(0.9);
    --sn-hero-fade: 55%;
    color-scheme: dark;
  }
  :host([lowfx]) {
    --sn-blur: none;
    --sn-glass: rgba(74, 68, 62, 0.9);
    --sn-glass-strong: rgba(58, 53, 48, 0.95);
  }
  :host([dark][lowfx]) {
    --sn-glass: #2a2724;
    --sn-glass-strong: #322e2b;
  }
  /* Night purple: deep indigo with lavender glass, a blue accent and an orange "warm" accent. */
  :host([palette="purple"]) {
    --sn-bg: radial-gradient(70% 55% at 15% 100%, rgba(214, 120, 220, 0.38) 0%, rgba(214, 120, 220, 0) 70%),
      radial-gradient(120% 90% at 70% 0%, #4d43a6 0%, #29235f 45%, #15122f 100%);
    --sn-text-on-bg: #f4f2ff;
    --sn-text-on-bg-dim: rgba(226, 222, 255, 0.6);
    --sn-glass: rgba(118, 106, 214, 0.2);
    --sn-glass-strong: rgba(64, 54, 150, 0.62);
    --sn-glass-light: rgba(150, 140, 240, 0.14);
    --sn-glass-border: rgba(200, 190, 255, 0.16);
    --sn-glass-hi: rgba(220, 214, 255, 0.24);
    --sn-text: #f4f2ff;
    --sn-text-dim: rgba(226, 222, 255, 0.62);
    --sn-text-faint: rgba(226, 222, 255, 0.38);
    --sn-ink: #110e29;
    --sn-chip: rgba(160, 150, 255, 0.12);
    --sn-accent: #9fb0ff;
    --sn-accent-strong: #7d90ff;
    --sn-accent-glow: rgba(140, 160, 255, 0.55);
    --sn-warm: #ff8a3d;
    --sn-shadow: 0 18px 40px -18px rgba(8, 4, 30, 0.8);
    --sn-hero-filter: none;
    --sn-hero-fade: 72%;
  }
  /* Liquid glass: clear glass over a deep sky with slow colour behind it. Sits on the dark palette. */
  :host([glass]) {
    --sn-bg: radial-gradient(120% 90% at 50% 0%, #1b2440 0%, #0d1224 48%, #05070f 100%);
    --sn-accent: #9af0d0;
    --sn-accent-strong: #5fe0b4;
    --sn-accent-glow: rgba(110, 235, 195, 0.5);
    --sn-warm: #ffc27a;
    --sn-text-on-bg: #f5f8ff;
    --sn-text-on-bg-dim: rgba(225, 233, 255, 0.62);
    --sn-text: #f5f8ff;
    --sn-text-dim: rgba(225, 233, 255, 0.66);
    --sn-text-faint: rgba(225, 233, 255, 0.4);
    --sn-glass: rgba(255, 255, 255, 0.075);
    --sn-glass-strong: rgba(255, 255, 255, 0.12);
    --sn-glass-light: rgba(255, 255, 255, 0.1);
    --sn-glass-border: rgba(255, 255, 255, 0.2);
    --sn-glass-hi: rgba(255, 255, 255, 0.42);
    --sn-chip: rgba(255, 255, 255, 0.09);
    --sn-glass-fill: linear-gradient(155deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.07) 34%, rgba(255, 255, 255, 0.04) 62%, rgba(255, 255, 255, 0.1) 100%);
    --sn-glass-inner: inset 0 -1px 0 rgba(255, 255, 255, 0.08), inset 1px 0 0 rgba(255, 255, 255, 0.08), inset -1px 0 0 rgba(255, 255, 255, 0.05);
    --sn-shadow: 0 24px 60px -22px rgba(0, 0, 0, 0.75), 0 2px 10px -2px rgba(0, 0, 0, 0.35);
    --sn-blur: blur(30px) saturate(185%);
    --sn-radius: 30px;
    --sn-radius-sm: 20px;
  }
  :host([glass][lowfx]) {
    --sn-blur: none;
    --sn-glass: rgba(34, 42, 66, 0.92);
    --sn-glass-strong: rgba(42, 52, 80, 0.96);
    --sn-glass-fill: linear-gradient(155deg, rgba(62, 74, 108, 0.96), rgba(30, 38, 62, 0.96));
  }
  :host([palette="purple"][lowfx]) {
    --sn-glass: #2c2670;
    --sn-glass-strong: #352e85;
  }
`,ao=[r`
  :host {
    font-family: var(--sn-font);
    -webkit-tap-highlight-color: transparent;
  }
  * {
    box-sizing: border-box;
  }
  .glass {
    position: relative;
    background: var(--sn-glass-fill, var(--sn-glass));
    backdrop-filter: var(--sn-blur);
    -webkit-backdrop-filter: var(--sn-blur);
    border: 1px solid var(--sn-glass-border);
    border-radius: var(--sn-radius);
    box-shadow: var(--sn-shadow), inset 0 1px 0 var(--sn-glass-hi), var(--sn-glass-inner, 0 0 0 transparent);
    color: var(--sn-text);
  }
  .card-head {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;
  }
  .card-head h3 {
    flex: 1;
    margin: 0;
    font-size: 19px;
    font-weight: 400;
    letter-spacing: -0.01em;
  }
  .round {
    display: grid;
    place-items: center;
    flex: none;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 1px solid var(--sn-glass-border);
    background: var(--sn-chip);
    color: inherit;
    cursor: pointer;
    padding: 0;
    font: inherit;
    transition: transform 0.15s ease, background 0.2s ease;
  }
  .round:active {
    transform: scale(0.94);
  }
  .round.light {
    background: #fff;
    color: #1d1b19;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 34px;
    padding: 0 14px 0 6px;
    border-radius: 999px;
    background: var(--sn-chip);
    border: 1px solid var(--sn-glass-border);
    font-size: 13px;
    white-space: nowrap;
  }
  .chip .ic {
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
  }
  .empty {
    display: grid;
    place-items: center;
    min-height: 90px;
    padding: 12px;
    color: var(--sn-text-faint);
    font-size: 13px;
    text-align: center;
  }
  .gear {
    width: 38px;
    height: 38px;
  }
  :host-context([wall-display]) button:not(.switch){min-height:var(--sn-target-size,52px);}
  button {
    font-family: inherit;
  }
  .switch {
    position: relative;
    width: 52px;
    height: 30px;
    border-radius: 999px;
    border: 1px solid var(--sn-glass-border);
    background: rgba(255, 255, 255, 0.12);
    cursor: pointer;
    padding: 0;
    transition: background 0.25s ease, box-shadow 0.25s ease;
  }
  .switch::after {
    content: "";
    position: absolute;
    top: 3px;
    inset-inline-start: 3px;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: #fff;
    transition: inset-inline-start 0.25s cubic-bezier(0.3, 1.4, 0.5, 1);
  }
  .switch[on] {
    background: var(--sn-accent);
    box-shadow: 0 0 16px var(--sn-accent-glow);
  }
  .switch[on]::after {
    inset-inline-start: 25px;
  }
  @media (prefers-reduced-motion: reduce) {
    * {
      transition: none !important;
      animation: none !important;
    }
  }
`,io];var no=Object.defineProperty,ro=Object.getOwnPropertyDescriptor,lo=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?ro(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&no(e,s,a),a};let co=class extends dt{constructor(){super(...arguments),this.choices=[],this.placeholder="Search…",this.none="None",this.multi=!1,this.open=!1,this.query=""}pick(t){this.dispatchEvent(new CustomEvent("pick",{detail:t,bubbles:!0,composed:!0})),this.query="",this.multi||(this.open=!1)}toggle(){this.open=!this.open,this.query="",this.open&&this.updateComplete.then(()=>this.renderRoot.querySelector("input")?.focus())}render(){const t=this.choices.find(t=>t.id===this.value),e=this.query.trim().toLowerCase(),s=(e?this.choices.filter(t=>`${t.name} ${t.id}`.toLowerCase().includes(e)):this.choices).slice(0,60);return B`
      <button type="button" class="current ${this.open?"open":""}" @click=${this.toggle}>
        <span class="label">${this.multi?this.placeholder:t?t.name:this.value??this.none}</span>
        ${t&&!this.multi?B`<small>${t.id}</small>`:K}
        ${Ki(Ue,16)}
      </button>
      ${this.open?B`<div class="drop">
            <div class="search">
              <input
                type="search"
                .value=${this.query}
                placeholder=${this.placeholder}
                @input=${t=>this.query=t.target.value}
                @keydown=${t=>{"Escape"===t.key&&(this.open=!1),"Enter"===t.key&&s[0]&&this.pick(s[0].id)}}
              />
              <button type="button" class="x" @click=${()=>this.open=!1}>${Ki(Jt,16)}</button>
            </div>
            <div class="list">
              ${!this.multi&&this.value?B`<button type="button" class="none" @click=${()=>this.pick(void 0)}>${this.none}</button>`:K}
              ${s.map(t=>B`<button type="button" class=${t.id===this.value?"on":""} @click=${()=>this.pick(t.id)}>
                  <b>${t.name}</b><small>${t.id}</small>
                </button>`)}
              ${s.length?K:B`<p>—</p>`}
            </div>
          </div>`:K}
    `}};co.styles=r`
    :host {
      display: block;
      min-width: 0;
    }
    button {
      font: inherit;
      color: var(--sn-text);
      cursor: pointer;
    }
    .current {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 40px;
      padding: 6px 12px;
      border-radius: 12px;
      border: 1px solid var(--sn-glass-border);
      background: color-mix(in srgb, var(--sn-text) 6%, transparent);
      text-align: start;
    }
    .current.open {
      border-color: var(--sn-accent);
    }
    .current .label {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 14px;
    }
    small {
      font-size: 11px;
      color: var(--sn-text-dim);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      max-width: 45%;
    }
    .drop {
      margin-top: 6px;
      border-radius: 14px;
      border: 1px solid var(--sn-glass-border);
      background: color-mix(in srgb, var(--sn-text) 4%, transparent);
      padding: 8px;
    }
    .search {
      display: flex;
      gap: 6px;
      align-items: center;
    }
    input {
      flex: 1;
      min-width: 0;
      height: 38px;
      padding: 0 12px;
      border-radius: 10px;
      border: 1px solid var(--sn-glass-border);
      background: transparent;
      color: var(--sn-text);
      font: inherit;
      font-size: 14px;
      outline: none;
    }
    input:focus {
      border-color: var(--sn-accent);
    }
    .x {
      border: none;
      background: transparent;
      padding: 6px;
    }
    .list {
      display: flex;
      flex-direction: column;
      gap: 2px;
      max-height: 240px;
      overflow-y: auto;
      margin-top: 6px;
    }
    .list button {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 1px;
      padding: 7px 10px;
      border-radius: 10px;
      border: none;
      background: transparent;
      text-align: start;
    }
    .list button:hover,
    .list button.on {
      background: color-mix(in srgb, var(--sn-accent) 16%, transparent);
    }
    .list b {
      font-weight: 500;
      font-size: 13px;
    }
    .list small {
      max-width: 100%;
    }
    .list .none {
      color: #e0645a;
      font-size: 13px;
    }
    p {
      margin: 8px;
      text-align: center;
      color: var(--sn-text-dim);
    }
  `,lo([mt({attribute:!1})],co.prototype,"choices",2),lo([mt()],co.prototype,"value",2),lo([mt()],co.prototype,"placeholder",2),lo([mt()],co.prototype,"none",2),lo([mt({type:Boolean})],co.prototype,"multi",2),lo([ft()],co.prototype,"open",2),lo([ft()],co.prototype,"query",2),co=lo([ht("sn-entity-search")],co);const po=(t,e)=>e.map(e=>({id:e,name:wi(t.hass,e)})),ho=t=>"ar"===t.lang?"دوّر بالاسم…":"Search by name…",uo=r`
  .field-hint { font-size: 11px; line-height: 1.7; color: var(--sn-text-dim); }
  .field {
    display: grid;
    gap: 6px;
    margin-bottom: 16px;
  }
  .field > span {
    font-size: 13px;
    color: var(--sn-text-dim);
  }
  select,
  input[type="text"],
  input[type="number"],
  input[type="password"] {
    width: 100%;
    height: 44px;
    padding: 0 12px;
    border-radius: 14px;
    border: 1px solid var(--sn-glass-border);
    background: rgba(0, 0, 0, 0.18);
    color: var(--sn-text);
    font: inherit;
    font-size: 15px;
  }
  select option {
    color: #1d1b19;
    background: #fff;
  }
  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .tag {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    height: 32px;
    padding: 0 6px 0 12px;
    border-radius: 999px;
    background: var(--sn-chip);
    border: 1px solid var(--sn-glass-border);
    font-size: 13px;
  }
  .tag button {
    all: unset;
    cursor: pointer;
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border-radius: 50%;
  }
  .check {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 16px;
    font-size: 15px;
  }
  .check input {
    width: 20px;
    height: 20px;
    accent-color: var(--sn-accent-strong);
  }
  h4 {
    margin: 22px 0 10px;
    font-weight: 500;
    font-size: 15px;
  }
`;function go(t,e,s){return Object.keys(t.hass.states).filter(t=>e.includes(yi(t))).filter(e=>!s||s.includes(t.hass.states[e].attributes.device_class)).sort((e,s)=>wi(t.hass,e).localeCompare(wi(t.hass,s)))}function mo(t,e,s,i,o){return B`<div class="field">
    <span>${e}</span>
    <sn-entity-search
      .choices=${po(t,i)}
      .value=${s}
      .placeholder=${ho(t)}
      .none=${t.t("none")}
      @pick=${t=>o(t.detail)}
    ></sn-entity-search>
  </div>`}function fo(t,e,s,i,o){return B`<div class="field">
    <span>${e}</span>
    ${s.length?B`<div class="tags">
          ${s.map(e=>B`<span class="tag"
              >${wi(t.hass,e)}
              <button aria-label=${t.t("delete")} @click=${()=>o(s.filter(t=>t!==e))}>
                ${Ki(Jt,16)}
              </button></span
            >`)}
        </div>`:K}
    <sn-entity-search
      multi
      .choices=${po(t,i.filter(t=>!s.includes(t)))}
      .placeholder=${`${t.t("choose")} · ${ho(t)}`}
      @pick=${t=>t.detail&&o([...s,t.detail])}
    ></sn-entity-search>
  </div>`}function bo(t){const e=/[\u0600-\u06ff]/.test(t),s=(t,s)=>e?t:s;return/تعرفة|tariff/i.test(t)?s("تكلفة كيلوواط ساعة واحدة حسب مزود الكهرباء.","Your electricity price for one kilowatt-hour."):/ميزانية|budget/i.test(t)?s("الحد الشهري حسب العملة والتعرفة اللي اخترتها.","Your monthly target in the selected currency."):/طقس|weather/i.test(t)?s("اختار كيان الطقس الموجود في Home Assistant.","Choose an existing Home Assistant weather entity."):/رطوبة|humidity/i.test(t)?s("حساس الرطوبة اللي بدك تعرضه لهذه الغرفة.","The humidity sensor to display for this room."):/حرارة|temperature/i.test(t)?s("اختار الحساس المناسب؛ تأكد من وحدة القياس.","Choose the matching sensor and check its measurement unit."):/طاقة|energy|meter/i.test(t)?s("للاستهلاك اختار عداد الطاقة التراكمي بوحدة kWh.","For consumption, use a cumulative energy meter measured in kWh."):/قدرة|power/i.test(t)?s("حساس القدرة اللحظية بوحدة W أو kW.","An instantaneous power sensor measured in W or kW."):/رمز|pin/i.test(t)?s("لقفل أدوات الشاشة؛ مش بديل عن تسجيل دخول Home Assistant.","Locks screen controls; it does not replace Home Assistant sign-in."):/غرف|غرفة|room/i.test(t)?s("الغرف مرتبطة بمناطق Home Assistant. راجع الأجهزة بعد تغيير الربط.","Rooms correspond to Home Assistant areas. Review devices after changing links."):/لغة|language/i.test(t)?s("تلقائي يستعمل لغة حسابك في Home Assistant.","Automatic follows your Home Assistant language."):/مظهر|theme/i.test(t)?s("تلقائي يتبع الوضع الفاتح أو الداكن لجهازك.","Automatic follows the light or dark appearance of your device."):s("بتقدر ترجع تغيّر هالاختيار من الإعدادات بأي وقت.","You can change this choice again in Settings.")}function xo(t,e,s,i){return B`<label class="field">
    <span>${t}</span>
    <small class="field-hint">${bo(t)}</small>
    <select @change=${t=>i(t.target.value)}>
      ${s.map(([t,s])=>B`<option value=${t} ?selected=${t===e}>${s}</option>`)}
    </select>
  </label>`}function vo(t,e,s,i="text"){return B`<label class="field">
    <span>${t}</span>
    <small class="field-hint">${bo(t)}</small>
    <input type=${i} .value=${e} @change=${t=>s(t.target.value)} />
  </label>`}function yo(t,e){if(0!==t.button)return;const s=t.currentTarget,i=t.clientX,o=t.clientY,a=window.setTimeout(()=>{r(),s.addEventListener("click",$o,{capture:!0,once:!0}),navigator.vibrate?.(10),e()},450),n=t=>{Math.hypot(t.clientX-i,t.clientY-o)>8&&r()},r=()=>{clearTimeout(a),s.removeEventListener("pointermove",n),s.removeEventListener("pointerup",r),s.removeEventListener("pointercancel",r),s.removeEventListener("pointerleave",r)};s.addEventListener("pointermove",n),s.addEventListener("pointerup",r),s.addEventListener("pointercancel",r),s.addEventListener("pointerleave",r)}function $o(t){t.stopPropagation(),t.preventDefault()}const wo=t=>t.preventDefault();function _o(t,e){if(!e)return!1;const s=yi(t);return"light"===s?(e.attributes.supported_color_modes??[]).some(t=>"onoff"!==t):"cover"===s&&(!!(4&(e.attributes.supported_features??0))||"number"==typeof e.attributes.current_position)}const ko=new Map;function Co(t,e){let s=ko.get(e);return s||(s=t.callWS({type:"camera/capabilities",entity_id:e}).then(t=>t.frontend_stream_types??[]).catch(()=>[]),ko.set(e,s)),s}function Ho(t,e){const s=t.states[e]?.attributes.entity_picture;return s?.includes("/api/camera_proxy/")?s.replace("/api/camera_proxy/","/api/camera_proxy_stream/"):void 0}function Vo(t,e,s){const i=t.states[e]?.attributes.entity_picture;return i&&`${i}${i.includes("?")?"&":"?"}t=${s}`}async function Mo(t,e,s,i){const o=await t.callWS({type:"camera/webrtc/get_client_config",entity_id:e}).catch(()=>({})),a=new RTCPeerConnection(o.configuration??{});o.dataChannel&&a.createDataChannel(o.dataChannel),a.addTransceiver("video",{direction:"recvonly"}),a.addTransceiver("audio",{direction:"recvonly"});const n=new MediaStream;let r;a.ontrack=t=>{n.addTrack(t.track),s.srcObject=n,s.play().catch(()=>{})};const l=[],c=s=>t.callWS({type:"camera/webrtc/candidate",entity_id:e,session_id:r,candidate:s}).catch(()=>{});let d;a.onicecandidate=t=>{if(!t.candidate)return;const e=t.candidate.toJSON();r?c(e):l.push(e)};const p=new Promise((t,e)=>d=e);p.catch(()=>{});let h=!1;const u=await a.createOffer();let g;await a.setLocalDescription(u);const m=()=>{g?.(),g=void 0,a.close(),s.srcObject===n&&(s.srcObject=null)};try{g=await t.connection.subscribeMessage(async t=>{try{"session"===t.type?(r=t.session_id,l.splice(0).forEach(c)):"answer"===t.type?await a.setRemoteDescription({type:"answer",sdp:t.answer}):"candidate"===t.type?await a.addIceCandidate("string"==typeof t.candidate?{candidate:t.candidate,sdpMLineIndex:0}:t.candidate).catch(()=>{}):"error"===t.type&&d(new Error(t.message??"webrtc"))}catch(e){d(e)}},{type:"camera/webrtc/offer",entity_id:e,offer:u.sdp}),a.onconnectionstatechange=()=>{"failed"===a.connectionState&&(h?(m(),i?.()):d(new Error("webrtc failed")))},await Promise.race([new Promise(t=>s.addEventListener("loadeddata",()=>t(),{once:!0})),p,new Promise((t,e)=>setTimeout(()=>e(new Error("webrtc timeout")),1e4))])}catch(f){throw m(),f}return h=!0,m}var Lo=Object.defineProperty,Ao=Object.getOwnPropertyDescriptor,So=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?Ao(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&Lo(e,s,a),a};let zo=class extends dt{constructor(){super(...arguments),this.fit="contain",this.tick=0,this.seen=!1,this.run=0,this.io=new IntersectionObserver(([t])=>{this.seen=t.isIntersecting,this.sync()}),this.vis=()=>this.sync()}connectedCallback(){super.connectedCallback(),this.io.observe(this),document.addEventListener("visibilitychange",this.vis)}disconnectedCallback(){super.disconnectedCallback(),this.io.disconnect(),document.removeEventListener("visibilitychange",this.vis),this.stop()}updated(t){t.has("entity")&&this.sync()}sync(){const t=this.seen&&"visible"===document.visibilityState&&this.entity?this.entity:void 0;t!==this.playing&&(this.stop(),t&&this.start(t))}stop(){this.run++,this.stopRtc?.(),this.stopRtc=void 0,clearInterval(this.timer),this.timer=void 0,this.playing=void 0,this.mode=void 0}async start(t){const e=++this.run;this.playing=t;const s=await Co(this.hass,t);if(e===this.run){if(s.includes("web_rtc")){this.mode="webrtc",await this.updateComplete;try{const s=await Mo(this.hass,t,this.video,()=>{e===this.run&&(this.stopRtc=void 0,this.playing=void 0,this.sync())});return void(e!==this.run?s():this.stopRtc=s)}catch{if(e!==this.run)return}}this.mjpeg=Ho(this.hass,t),this.mode=this.mjpeg?"mjpeg":"snapshot","snapshot"===this.mode&&(this.timer=window.setInterval(()=>this.tick++,2e3))}}enterFullscreen(){const t=this.video;t?.webkitEnterFullscreen?t.webkitEnterFullscreen():(t??this).requestFullscreen?.().catch(()=>{})}render(){const t=this.playing;if(!t||!this.mode)return B`<div class="wait"></div>`;if("webrtc"===this.mode)return B`<video autoplay muted playsinline disablepictureinpicture></video>`;const e="mjpeg"===this.mode?this.mjpeg:Vo(this.hass,t,this.tick);return e?B`<img
          src=${e}
          alt=""
          @error=${()=>{"mjpeg"===this.mode&&(this.mode="snapshot",this.timer=window.setInterval(()=>this.tick++,2e3))}}
        />`:K}};var Po;zo.styles=r`
    :host {
      display: block;
      position: relative;
      background: #0b0b0b;
      overflow: hidden;
    }
    video,
    img,
    .wait {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
    :host([fit="cover"]) video,
    :host([fit="cover"]) img {
      object-fit: cover;
    }
  `,So([mt({attribute:!1})],zo.prototype,"hass",2),So([mt()],zo.prototype,"entity",2),So([mt({reflect:!0})],zo.prototype,"fit",2),So([ft()],zo.prototype,"mode",2),So([ft()],zo.prototype,"tick",2),So([(Po="video",(t,e,s)=>((t,e,s)=>(s.configurable=!0,s.enumerable=!0,Reflect.decorate&&"object"!=typeof e&&Object.defineProperty(t,e,s),s))(t,e,{get(){return t=this,t.renderRoot?.querySelector(Po)??null;var t}}))],zo.prototype,"video",2),zo=So([ht("sn-live-video")],zo);var Oo=Object.defineProperty,Eo=Object.getOwnPropertyDescriptor,jo=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?Eo(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&Oo(e,s,a),a};function To(t){const e=t.config.door??{};return[...new Set([...e.opens??[],...e.open?[e.open]:[]])].filter(e=>t.hass.states[e])}const Fo=t=>!(!t.config.door?.camera||!t.hass.states[t.config.door.camera])||To(t).length>0;function Zo(t){return{title:t.t("someone_at_door"),icon:"M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M14,21A2,2 0 0,1 12,23A2,2 0 0,1 10,21M19.75,3.19L18.33,4.61C20.04,6.3 21,8.6 21,11H23C23,8.07 21.84,5.25 19.75,3.19M1,11H3C3,8.6 3.96,6.3 5.67,4.61L4.25,3.19C2.16,5.25 1,8.07 1,11Z",wide:!0,render:t=>B`<sn-door-view closable .ctx=${t}></sn-door-view>`}}let Do=class extends dt{constructor(){super(...arguments),this.closable=!1,this.opened=new Set}connectedCallback(){super.connectedCallback(),this.loadLog(),this.logTimer=window.setInterval(()=>{this.loadLog()},3e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.logTimer)}async loadLog(){try{const t=await this.ctx.hass.callWS({type:"smartnest_pro/door/log"});this.log=t.events}catch{this.log=void 0}}history(){const{t:t,lang:e,hass:s}=this.ctx;return this.log?.length?B`<details class="log">
      <summary>${Ki("M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3",16)}${t("door_log")}</summary>
      ${this.log.slice(0,10).map(i=>B`<div class="row">
          ${Ki("ring"===i.kind?"M10,21H14A2,2 0 0,1 12,23A2,2 0 0,1 10,21M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M17,11A5,5 0 0,0 12,6A5,5 0 0,0 7,11V18H17V11M19.75,3.19L18.33,4.61C20.04,6.3 21,8.6 21,11H23C23,8.07 21.84,5.25 19.75,3.19M1,11H3C3,8.6 3.96,6.3 5.67,4.61L4.25,3.19C2.16,5.25 1,8.07 1,11Z":ce,16)}
          <span>${"ring"===i.kind?t("door_rang"):t("door_opened_by",{name:i.name??t("someone"),what:wi(s,i.entity)})}</span>
          <small>${Zi(new Date(1e3*i.at).toISOString(),e)}</small>
        </div>`)}
    </details>`:K}render(){const{hass:t,t:e,config:s}=this.ctx,i=s.door??{},o=To(this.ctx);return B`
      <div class="stage">
        ${i.camera&&t.states[i.camera]?B`<sn-live-video .hass=${t} .entity=${i.camera}></sn-live-video>`:B`<div class="empty">${e("not_configured")}</div>`}
      </div>
      <div class="actions">
        ${o.map(s=>{const i=this.opened.has(s);return B`<button
            class="open ${i?"done":""}"
            @pointerdown=${t=>yo(t,()=>{!function(t,e){const s=yi(e);"lock"===s?t.hass.callService("lock","unlock",{entity_id:e}):"button"===s||"input_button"===s?t.hass.callService(s,"press",{entity_id:e}):t.hass.callService("script"===s?"script":"homeassistant","turn_on",{entity_id:e})}(this.ctx,s),this.opened=new Set([...this.opened,s]),window.setTimeout(()=>{const t=new Set(this.opened);t.delete(s),this.opened=t},4e3)})}
            @click=${()=>!i&&this.ctx.toast(e("hold_to_open"))}
            @contextmenu=${wo}
          >
            ${Ki(ce,22)}
            <span class="txt">
              ${i?e("door_opened"):o.length>1?wi(t,s):e("hold_to_open")}
              ${o.length>1&&!i?B`<small>${e("hold_to_open")}</small>`:K}
            </span>
          </button>`})}
        ${this.closable?B`<button class="close" @click=${()=>this.ctx.closeSheet()}>${Ki(Jt,20)}${e("close")}</button>`:K}
      </div>
      ${this.history()}
    `}};async function Ro(t,e){const s=new FormData;s.append("file",e);const i=await t.fetchWithAuth("/api/smartnest_pro/upload",{method:"POST",body:s});if(!i.ok)throw new Error(String(i.status));const{url:o}=await i.json();return o}Do.styles=[ao,r`
      :host {
        display: grid;
        gap: 16px;
      }
      .stage {
        aspect-ratio: 16 / 9;
        border-radius: 22px;
        overflow: hidden;
        background: #0b0b0b;
        box-shadow: 0 24px 50px -20px rgba(0, 0, 0, 0.6);
      }
      .stage sn-live-video {
        width: 100%;
        height: 100%;
      }
      .empty {
        display: grid;
        place-items: center;
        height: 100%;
        color: var(--sn-text-dim);
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        justify-content: center;
      }
      .log {
        border-radius: 14px;
        background: rgba(255, 255, 255, 0.05);
        padding: 4px 12px;
      }
      .log summary {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 40px;
        font-size: 13px;
        color: var(--sn-text-dim);
        cursor: pointer;
      }
      .log .row {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 34px;
        font-size: 13px;
        border-top: 1px solid var(--sn-glass-border);
      }
      .log .row span {
        flex: 1;
      }
      .log .row small {
        color: var(--sn-text-dim);
        white-space: nowrap;
      }
      .txt {
        display: grid;
        text-align: start;
        line-height: 1.2;
      }
      .txt small {
        font-size: 11px;
        opacity: 0.7;
      }
      /* Phones: big full-width buttons, easy to hold with a thumb. */
      @media (max-width: 760px) {
        .actions {
          display: grid;
          grid-template-columns: 1fr;
        }
        .actions button {
          justify-content: center;
          width: 100%;
        }
        .stage {
          border-radius: 16px;
        }
      }
      .actions button {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        height: 56px;
        padding: 0 26px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(255, 255, 255, 0.08);
        color: var(--sn-text);
        font: inherit;
        font-size: 15px;
        cursor: pointer;
        -webkit-user-select: none;
        user-select: none;
      }
      .actions .open {
        background: var(--sn-accent);
        border-color: transparent;
        color: #1d2a12;
      }
      .actions .open.done {
        background: rgba(181, 220, 143, 0.25);
        color: var(--sn-text);
      }
    `],jo([mt({attribute:!1})],Do.prototype,"ctx",2),jo([mt({type:Boolean})],Do.prototype,"closable",2),jo([ft()],Do.prototype,"log",2),jo([ft()],Do.prototype,"opened",2),Do=jo([ht("sn-door-view")],Do);var Io=Object.defineProperty,No=Object.getOwnPropertyDescriptor,Wo=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?No(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&Io(e,s,a),a};const Bo=(t,e,s)=>t.rtl?e:s,Uo=t=>!0===t.config.settings.voice_button&&!t.childMode&&!t.restricted,qo=t=>t.replace(/[0-9٠-٩]{4,}/g,t=>"•".repeat(t.length)),Ko=()=>window.isSecureContext&&!!navigator.mediaDevices?.getUserMedia;let Yo,Go=class extends dt{constructor(){super(...arguments),this.phase="idle",this.turns=[],this.level=0,this.note="",this.autoTurns=0,this.handlerId=null,this.pending=[],this.audioEnded=!1,this.unsubs=[],this.run=0}firstUpdated(){Ko()?this.listen():this.note=Bo(this.ctx,"المايك بيشتغل بس من تطبيق Home Assistant أو على عنوان https. هون بتقدر تكتب.","The microphone works in the Home Assistant app or on an https address. You can type here.")}disconnectedCallback(){super.disconnectedCallback(),this.run++,this.stopMic(),this.stopPlayer(),this.unsubs.splice(0).forEach(t=>t())}get pipeline(){return this.ctx.config.settings.voice_pipeline||void 0}socket(){return this.ctx.hass.connection.socket}async subscribe(t,e){let s=!1;const i=await this.ctx.hass.connection.subscribeMessage(t=>{"run-end"!==t.type&&"error"!==t.type||(s=!0),e(t)},{type:"assist_pipeline/run",...this.pipeline?{pipeline:this.pipeline}:{},...t});this.unsubs.push(()=>{s||Promise.resolve(i()).catch(()=>{})})}async listen(){const t=this.ctx;if(!Ko())return;const e=++this.run;this.stopPlayer(),this.note="",this.phase="listening",this.level=0,this.handlerId=null,this.pending=[],this.audioEnded=!1;try{if(this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),this.audioCtx=new AudioContext,"suspended"===this.audioCtx.state&&await this.audioCtx.resume().catch(()=>{}),"running"!==this.audioCtx.state)return this.stopMic(),void(this.phase="idle");if(Yo??=URL.createObjectURL(new Blob(['\nclass SnRecorder extends AudioWorkletProcessor {\n  constructor() { super(); this.buf = new Int16Array(2048); this.n = 0; }\n  process(inputs) {\n    const ch = inputs[0] && inputs[0][0];\n    if (!ch) return true;\n    for (let i = 0; i < ch.length; i++) {\n      const s = Math.max(-1, Math.min(1, ch[i]));\n      this.buf[this.n++] = s < 0 ? s * 0x8000 : s * 0x7fff;\n      if (this.n === this.buf.length) { this.port.postMessage(this.buf); this.buf = new Int16Array(2048); this.n = 0; }\n    }\n    return true;\n  }\n}\nregisterProcessor("sn-recorder", SnRecorder);\n'],{type:"application/javascript"})),await this.audioCtx.audioWorklet.addModule(Yo),e!==this.run)return this.stopMic();const t=new AudioWorkletNode(this.audioCtx,"sn-recorder");this.audioCtx.createMediaStreamSource(this.stream).connect(t),t.port.onmessage=t=>this.chunk(t.data)}catch{return this.stopMic(),this.phase="idle",void(this.note=Bo(t,"ما قدرت أفتح المايك. اسمح للصفحة تستعمل المايك وجرّب كمان مرة.","Could not open the microphone. Allow it for this page and try again."))}this.stopTimer=window.setTimeout(()=>this.endAudio(),15e3);try{await this.subscribe({start_stage:"stt",end_stage:"intent",input:{sample_rate:this.audioCtx.sampleRate},conversation_id:this.conversationId},t=>e===this.run&&this.onEvent(t,!0))}catch{this.stopMic(),this.fail(Bo(t,"المساعد مش جاهز. اختار مساعد صوتي بالإعدادات.","No voice assistant is ready. Pick one in settings."))}}chunk(t){let e=0;for(let s=0;s<t.length;s+=8)e+=(t[s]/32768)**2;this.level=.6*this.level+.4*Math.min(1,5*Math.sqrt(e/(t.length/8))),this.audioEnded||(null===this.handlerId?this.pending.push(t):this.send(t))}send(t){const e=new Uint8Array(1+t.byteLength);e[0]=this.handlerId,e.set(new Uint8Array(t.buffer,t.byteOffset,t.byteLength),1),this.socket()?.send(e)}endAudio(){this.audioEnded||null===this.handlerId||this.socket()?.send(new Uint8Array([this.handlerId])),this.audioEnded=!0,this.stopMic(),"listening"===this.phase&&(this.phase="thinking")}stopMic(){window.clearTimeout(this.stopTimer),this.stream?.getTracks().forEach(t=>t.stop()),this.stream=void 0,this.audioCtx?.close().catch(()=>{}),this.audioCtx=void 0,this.level=0}stopPlayer(){this.player&&(this.player.onended=null,this.player.pause(),this.player=void 0)}onEvent(t,e){const s=this.ctx,i=t.data??{};switch(t.type){case"run-start":this.handlerId=i.runner_data?.stt_binary_handler_id??null,null!==this.handlerId&&(this.pending.splice(0).forEach(t=>this.send(t)),this.audioEnded&&this.socket()?.send(new Uint8Array([this.handlerId])));break;case"stt-vad-end":this.audioEnded=!0,this.stopMic(),this.phase="thinking";break;case"stt-end":{this.audioEnded=!0,this.stopMic(),this.phase="thinking";const t=String(i.stt_output?.text??"").trim();t&&(this.turns=[...this.turns,{who:"me",text:qo(t)}]);break}case"intent-end":{const t=i.intent_output??{};t.conversation_id&&(this.conversationId=t.conversation_id);const s=String(t.response?.speech?.plain?.speech??"").replace(/\[[^\]\n\d]{1,16}\]/g,"").replace(/\s+([!؟?.،,])/g,"$1").replace(/\s{2,}/g," ").trim();if(!s){this.phase="idle";break}this.turns=[...this.turns,{who:"home",text:s}],this.speak(s,e&&(!0===t.continue_conversation||/[؟?]\s*$/.test(s)));break}case"error":{this.stopMic();const t=String(i.code??"");this.fail(t.startsWith("stt-no-text")||"stt-stream-failed"===t?Bo(s,"ما سمعت إشي. اضغط على المايك واحكي.","I didn't hear anything. Tap the microphone and speak."):Bo(s,"صار خطأ: ","Something went wrong: ")+String(i.message??t));break}}}fail(t){this.phase="idle",this.turns=[...this.turns,{who:"home",text:t,error:!0}]}async speak(t,e){const s=this.run;this.phase="speaking";const i=()=>{s===this.run&&(this.player=void 0,this.phase="idle",e&&this.autoTurns<3?(this.autoTurns++,this.listen()):this.autoTurns=0)};try{await this.subscribe({start_stage:"tts",end_stage:"tts",input:{text:t}},t=>{if(s===this.run)if("tts-end"===t.type&&t.data?.tts_output?.url){const e=new Audio(t.data.tts_output.url);this.player=e,e.onended=i,e.onerror=i,e.play().catch(i)}else("error"===t.type||"run-end"===t.type&&!this.player)&&i()})}catch{i()}}tap(){if("listening"===this.phase)this.endAudio();else{if("thinking"===this.phase)return;this.autoTurns=0,this.listen()}}async typed(t){t.preventDefault();const e=t.target.querySelector("input"),s=e.value.trim();if(!s||"thinking"===this.phase)return;e.value="",this.note="","listening"===this.phase&&this.endAudio(),this.run++,this.stopMic(),this.stopPlayer(),this.autoTurns=0;const i=this.run;this.turns=[...this.turns,{who:"me",text:qo(s)}],this.phase="thinking";try{await this.subscribe({start_stage:"intent",end_stage:"intent",input:{text:s},conversation_id:this.conversationId},t=>i===this.run&&this.onEvent(t,!1))}catch{this.fail(Bo(this.ctx,"المساعد مش جاهز. اختار مساعد صوتي بالإعدادات.","No voice assistant is ready. Pick one in settings."))}}updated(){const t=this.renderRoot.querySelector(".log");t&&(t.scrollTop=t.scrollHeight)}render(){const t=this.ctx,e={idle:Ko()?Bo(t,"اضغط على المايك واحكي","Tap the microphone and speak"):"",listening:Bo(t,"بسمعك…","Listening…"),thinking:Bo(t,"لحظة…","One moment…"),speaking:""}[this.phase];return B`<div class="wrap">
      ${this.turns.length?B`<div class="log" aria-live="polite">${this.turns.map(t=>B`<p class="turn ${t.who} ${t.error?"error":""}" dir="auto">${t.text}</p>`)}</div>`:K}
      ${Ko()?B`<button
            class="mic ${this.phase}"
            style="--lvl:${this.level.toFixed(2)}"
            aria-label=${"listening"===this.phase?Bo(t,"خلصت","Done"):Bo(t,"احكي","Speak")}
            @click=${this.tap}
          >
            ${Ki("listening"===this.phase?Es:Ye,34)}
          </button>`:K}
      ${e?B`<p class="status" role="status">${e}</p>`:K}
      ${this.note?B`<p class="note">${this.note}</p>`:K}
      <form class="type" @submit=${this.typed}>
        <input type="text" dir="auto" enterkeyhint="send" autocomplete="off" placeholder=${Bo(t,"أو اكتب هون…","Or type here…")} />
        <button type="submit" class="round" aria-label=${Bo(t,"ابعت","Send")}>${Ki("M2,21L23,12L2,3V10L17,12L2,14V21Z",18)}</button>
      </form>
    </div>`}};Go.styles=[ao,r`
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
    `],Wo([mt({attribute:!1})],Go.prototype,"ctx",2),Wo([ft()],Go.prototype,"phase",2),Wo([ft()],Go.prototype,"turns",2),Wo([ft()],Go.prototype,"level",2),Wo([ft()],Go.prototype,"note",2),Go=Wo([ht("sn-voice")],Go);let Xo=class extends dt{constructor(){super(...arguments),this.pipelines=[],this.preferred=""}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.ctx.hass.callWS({type:"assist_pipeline/pipeline/list"}).then(t=>{this.pipelines=t.pipelines??[],this.preferred=t.preferred_pipeline??""}).catch(()=>{})}render(){const t=this.ctx,e=t.config.settings,s=this.pipelines.find(t=>t.id===this.preferred)?.name;return B`<label class="check">
        <input type="checkbox" .checked=${!0===e.voice_button} @change=${e=>t.update(t=>t.settings.voice_button=!!e.target.checked||void 0)} />
        ${Bo(t,"زر المايك بالشريط الفوقاني","Microphone button in the top bar")}
      </label>
      <label class="field">
        <span>${Bo(t,"المساعد اللي بجاوب","Assistant that answers")}</span>
        <select @change=${e=>t.update(t=>t.settings.voice_pipeline=e.target.value||void 0)}>
          <option value="" ?selected=${!e.voice_pipeline}>${Bo(t,"المفضّل بـ Home Assistant","Home Assistant's preferred")}${s?` (${s})`:""}</option>
          ${e.voice_pipeline&&!this.pipelines.some(t=>t.id===e.voice_pipeline)?B`<option value=${e.voice_pipeline} selected>${e.voice_pipeline}</option>`:K}
          ${this.pipelines.map(t=>B`<option value=${t.id} ?selected=${t.id===e.voice_pipeline}>${t.name}</option>`)}
        </select>
      </label>
      <p style="margin:0;font-size:13px;color:var(--sn-text-dim)">
        ${Bo(t,"بتطبيق Home Assistant بيفتح شاشة الصوت تبعت التطبيق. بالمتصفح المايك بدّه عنوان https.","In the Home Assistant app it opens the app's voice screen. In a browser the microphone needs an https address.")}
      </p>`}};Wo([mt({attribute:!1})],Xo.prototype,"ctx",2),Wo([ft()],Xo.prototype,"pipelines",2),Wo([ft()],Xo.prototype,"preferred",2),Xo=Wo([ht("sn-voice-settings")],Xo);const Qo="smartnest-pro",Jo=t=>t.hass.userData?.default_panel===Qo;async function ta(t){try{const{value:e}=await t.hass.callWS({type:"frontend/get_user_data",key:"core"}),s={...e??{}};Jo(t)?delete s.default_panel:s.default_panel=Qo,await t.hass.callWS({type:"frontend/set_user_data",key:"core",value:s}),t.toast(t.t("saved"))}catch{t.toast(t.t("save_failed"))}}function ea(t){t.showSheet({title:t.t("energy_usage"),render:t=>{const e=e=>t.editing?t.update(e):t.saveLayout(e),s=t.config.home,i=go(t,["sensor"],["energy"]),o="ar"===t.lang,a=t.config.experience??{},n=(t,s)=>e(e=>{Object.assign(e.experience??={},{[t]:s})}),r=(t,e)=>B`<label class="field"><span>${e}</span><input type="number" min="0" max="100000000" step="0.01" .value=${String(a[t]??"")} @change=${e=>{const s=e.target.value,i=Number(s);s?Number.isFinite(i)&&i>=0&&i<=1e8&&n(t,i):n(t,void 0)}}></label>`;return B`
        ${mo(t,t.t("energy_meter"),s.energy,i,t=>e(e=>e.home.energy=t))}
        ${mo(t,t.t("solar_power"),s.solar_power,go(t,["sensor"],["power"]),t=>e(e=>e.home.solar_power=t))}
        ${mo(t,t.t("solar_energy"),s.solar_energy,i,t=>e(e=>e.home.solar_energy=t))}
        ${mo(t,o?"حساس القدرة اللحظية للبيت (W أو kW)":"Home live power sensor (W or kW)",a.power_entity,go(t,["sensor"],["power"]),t=>n("power_entity",t))}
        ${r("tariff",o?"تعرفة كل kWh":"Price per kWh")}
        ${vo(o?"العملة (مثل ₪ أو $)":"Currency (for example ₪ or $)",a.currency??"",t=>n("currency",t.trim().slice(0,12)||void 0))}
        ${r("monthly_budget",o?"ميزانية الكهرباء الشهرية بالعملة المدخلة":"Monthly electricity budget in your currency")}
        ${r("power_alert_kw",o?"تنبيه عند تجاوز القدرة (kW)":"Power alert threshold (kW)")}
        <p>${o?"التكلفة تقديرية حسب التعرفة المدخلة، بدون الرسوم الثابتة والضرائب. التنبيه يستخدم حساس القدرة المختار فقط.":"Costs are estimates from your entered tariff, excluding fixed fees and taxes. Alerts use only your selected power sensor."}</p>
      `}})}function sa(t){t.showSheet({title:t.t("smart_devices"),render:t=>fo(t,t.t("favorite_devices"),t.config.home.devices,go(t,Ai),e=>t.update(t=>t.home.devices=e))})}function ia(t,e){t.showSheet({title:`${t.t("room_settings")} · ${t.hass.areas?.[e]?.name??e}`,render:t=>{const s=t.config.rooms[e]??{},i=s=>t.update(t=>{const i=t.rooms[e]??={};s(i)}),o=Li(t.hass,e),a=(t.config.pages.rooms?.hidden??[]).includes(e);return B`
        ${vo(t.t("room_name"),s.name??"",t=>i(e=>e.name=t.trim()||void 0))}
        <label class="check">
          <input type="checkbox" .checked=${a} @change=${s=>{const i=s.target.checked;t.update(t=>{const s=t.pages.rooms??={},o=(s.hidden??[]).filter(t=>t!==e);s.hidden=i?[...o,e]:o})}} />
          ${t.t("hide_room")}
        </label>
        ${vo(t.t("size_m2"),s.size_m2?.toString()??"",t=>i(e=>e.size_m2=t?Number(t):void 0),"number")}
        ${mo(t,t.t("climate_entity"),s.climate,go(t,["climate"]),t=>i(e=>e.climate=t))}
        ${mo(t,t.t("temperature_sensor"),s.temperature,go(t,["sensor"],["temperature"]),t=>i(e=>e.temperature=t))}
        ${mo(t,t.t("humidity_sensor"),s.humidity,go(t,["sensor"],["humidity"]),t=>i(e=>e.humidity=t))}
        ${mo(t,t.t("occupancy_sensor"),s.occupancy,go(t,["binary_sensor","sensor"]).filter(e=>!e.startsWith("sensor.")||!t.hass.states[e].attributes.device_class),t=>i(e=>e.occupancy=t))}
        ${fo(t,t.t("hidden_devices"),s.hidden??[],o,t=>i(e=>e.hidden=t))}
      `}})}function oa(t){t.showSheet({title:t.t("settings"),render:t=>{const e=t.config.settings;return B`
        <details class="sec" open>
          <summary>${t.t("general")}</summary>
          ${vo(t.t("home_name"),e.home_name,e=>t.update(t=>t.settings.home_name=e))}
          ${xo(t.t("language"),e.language,[["auto",t.t("lang_auto")],["en","English"],["ar","العربية"]],e=>t.update(t=>t.settings.language=e))}
          ${xo(t.t("theme"),e.theme,[["auto",t.t("theme_auto")],["light",t.t("theme_light")],["dark",t.t("theme_dark")],["purple",t.t("theme_purple")],["glass",t.t("theme_glass")]],e=>t.update(t=>t.settings.theme=e))}
          ${xo(t.t("default_room"),e.default_room??"",[["",t.t("none")],...Vi(t.hass).map(t=>[t.area_id,t.name])],e=>t.update(t=>t.settings.default_room=e||void 0))}
          ${mo(t,t.t("weather"),t.config.home.weather,go(t,["weather"]),e=>t.update(t=>t.home.weather=e))}
        </details>
        <details class="sec">
          <summary>${t.t("energy_usage")}</summary>
          ${mo(t,t.t("energy_meter"),t.config.home.energy,go(t,["sensor"],["energy"]),e=>t.update(t=>t.home.energy=e))}
          ${mo(t,t.t("solar_power"),t.config.home.solar_power,go(t,["sensor"],["power"]),e=>t.update(t=>t.home.solar_power=e))}
          ${mo(t,t.t("solar_energy"),t.config.home.solar_energy,go(t,["sensor"],["energy"]),e=>t.update(t=>t.home.solar_energy=e))}
        </details>
        <details class="sec">
          <summary>${t.t("floor_plan")}</summary>
          <label class="field"><span>${t.t("plan_open")}</span><input type="checkbox" .checked=${!!t.config.settings.plan_open}
            @change=${e=>{const s=e.target.checked;t.update(t=>t.settings.plan_open=s||void 0)}} /></label>
          ${t.config.plan.floors.length?(()=>{const e="ar"===t.lang,s=t.config.plan.floors[0].photo??{},i=(i,o)=>{const a=s[i];return B`<div class="photo-slot">
                    <span class="photo-lbl">${o}</span>
                    ${a?B`<img class="photo-thumb" src=${a} alt="" />`:K}
                    <label class="photo-btn">
                      ${a?e?"تبديل":"Replace":e?"رفع صورة":"Upload"}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        hidden
                        @change=${async e=>{const s=e.target.files?.[0];if(s)try{const e=await Ro(t.hass,s);t.update(t=>{const s=t.plan.floors[0];s&&(s.photo={...s.photo??{},[i]:e,enabled:!0})}),t.toast(t.t("saved"))}catch{t.toast(t.t("save_failed"))}}}
                      />
                    </label>
                    ${a?B`<button class="photo-btn del" @click=${()=>t.update(t=>{const e=t.plan.floors[0];e?.photo&&(delete e.photo[i],e.photo.day||e.photo.night_off||e.photo.night_on||delete e.photo)})}>×</button>`:K}
                  </div>`};return B`<div class="photo-box">
                  <strong>${e?"العرض الواقعي (صور البيت)":"Photorealistic floor renders"}</strong>
                  <p style="margin:0;font-size:12.5px;color:var(--sn-text-dim)">${e?"ارفع 3 صور بنفس الزاوية (نهار، ليل مطفي، ليل مضوي) عشان بيتك يضوي لايف.":"Upload 3 aligned renders (day, night off, night on) for live room lighting."}</p>
                  ${i("day",e?"صورة النهار":"Day render")}
                  ${i("night_off",e?"ليل (مطفي)":"Night (lights off)")}
                  ${i("night_on",e?"ليل (مضوي)":"Night (lights on)")}
                </div>`})():K}
          ${fo(t,t.t("hidden_devices"),t.config.plan.hidden,[],e=>t.update(t=>t.plan.hidden=e))}
        </details>
        <details class="sec">
          <summary>${t.t("front_door")}</summary>
          ${mo(t,t.t("doorbell"),t.config.door?.doorbell,go(t,["binary_sensor","event"]),e=>t.update(t=>t.door={...t.door,doorbell:e}))}
          ${mo(t,t.t("door_camera"),t.config.door?.camera,go(t,["camera"]),e=>t.update(t=>t.door={...t.door,camera:e}))}
          ${fo(t,t.t("door_open"),To(t),go(t,["lock","script","button","input_button","switch"]),e=>t.update(t=>t.door={...t.door,opens:e,open:void 0}))}
          <label class="check">
            <input type="checkbox" .checked=${!1!==t.config.door?.chime} @change=${e=>t.update(t=>t.door={...t.door,chime:e.target.checked})} />
            ${t.t("door_chime")}
          </label>
          <label class="check">
            <input type="checkbox" .checked=${!1!==t.config.door?.person_chime} @change=${e=>t.update(t=>t.door={...t.door,person_chime:e.target.checked})} />
            ${t.t("door_person_chime")}
          </label>
          <p style="margin:0;font-size:13px;color:var(--sn-text-dim)">${t.t("door_hint")}</p>
          ${fo(t,t.t("alert_phones"),t.config.door?.notify?.targets??[],(t=>Object.keys(t.hass.services?.notify??{}).filter(t=>t.startsWith("mobile_app_")).map(t=>`notify.${t}`))(t),e=>t.update(t=>t.door={...t.door,notify:{...t.door?.notify,targets:e}}))}
          ${fo(t,t.t("alert_cameras"),t.config.door?.notify?.cameras??[],go(t,["camera"]),e=>t.update(t=>t.door={...t.door,notify:{...t.door?.notify,cameras:e}}))}
          <p style="margin:0;font-size:13px;color:var(--sn-text-dim)">${t.t("alert_hint")}</p>
        </details>
        <details class="sec">
          <summary>${t.t("family")}</summary>
          ${fo(t,t.t("family_who"),t.config.settings.family??[],go(t,["person"]),e=>t.update(t=>t.settings.family=e.length?e:void 0))}
          <p style="margin:0;font-size:13px;color:var(--sn-text-dim)">${t.t("family_hint")}</p>
          <button style="justify-self:start;height:40px;padding:0 18px;border-radius:999px;border:1px solid var(--sn-glass-border);background:rgba(255,255,255,0.08);color:var(--sn-text);font:inherit;font-size:14px;cursor:pointer" @click=${()=>t.showSheet({...Zo(t),back:void 0})}>${t.t("door_test")}</button>
        </details>
        <details class="sec">
          <summary>${t.rtl?"المساعد الصوتي":"Voice assistant"}</summary>
          <sn-voice-settings .ctx=${t}></sn-voice-settings>
        </details>
        <details class="sec">
          <summary>${t.t("kiosk_mode")}</summary>
          <label class="field">
            <span>${t.t("kiosk_pin")}</span>
            <input
              type="password"
              inputmode="numeric"
              autocomplete="off"
              maxlength="8"
              .value=${e.kiosk_pin??""}
              @input=${t=>{const e=t.target;e.value=e.value.replace(/\D/g,"")}}
              @change=${e=>t.update(t=>t.settings.kiosk_pin=e.target.value||void 0)}
            />
          </label>
          <label class="check">
            <input type="checkbox" .checked=${t.kiosk} ?disabled=${!e.kiosk_pin&&!t.kiosk} @change=${e=>t.setKiosk(e.target.checked)} />
            ${t.t("kiosk_on_device")}
          </label>
          <p style="margin:0;font-size:13px;color:var(--sn-text-dim)">${t.t(e.kiosk_pin?"kiosk_hint":"kiosk_need_pin")}</p>
        </details>
        <details class="sec">
          <summary>${t.t("home_panel")}</summary>
          <button style="justify-self:start;height:40px;padding:0 18px;border-radius:999px;border:1px solid var(--sn-glass-border);background:rgba(255,255,255,0.08);color:var(--sn-text);font:inherit;font-size:14px;cursor:pointer" @click=${()=>ta(t)}>${t.t(Jo(t)?"home_panel_off":"home_panel_on")}</button>
          <p style="margin:0;font-size:13px;color:var(--sn-text-dim)">${t.t("home_panel_hint")}</p>
        </details>
        <details class="sec">
          <summary>${t.t("display")}</summary>
          <label class="check">
            <input type="checkbox" .checked=${e.reduce_effects} @change=${e=>t.update(t=>t.settings.reduce_effects=e.target.checked)} />
            ${t.t("reduce_effects")}
          </label>

        </details>
        <style>
          details.sec { border-radius: 16px; background: rgba(255, 255, 255, 0.05); padding: 0 14px; margin-bottom: 10px; }
          details.sec > summary { display: flex; align-items: center; min-height: 52px; font-size: 15px; cursor: pointer; list-style: none; }
          details.sec > summary::after { content: "›"; margin-inline-start: auto; transition: transform 0.2s ease; opacity: 0.6; }
          details.sec[open] > summary::after { transform: rotate(90deg); }
          details.sec[open] { padding-bottom: 14px; }
          details.sec > :not(summary) + * { margin-top: 10px; }
          .photo-box { display: grid; gap: 8px; padding: 10px 12px; border-radius: 14px; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.08); }
          .photo-slot { display: flex; align-items: center; gap: 8px; }
          .photo-lbl { flex: 1; font-size: 13.5px; }
          .photo-thumb { width: 42px; height: 28px; object-fit: cover; border-radius: 6px; border: 1px solid rgba(255, 255, 255, 0.2); }
          .photo-btn { display: inline-flex; align-items: center; justify-content: center; height: 32px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--sn-glass-border); background: rgba(255, 255, 255, 0.08); color: var(--sn-text); font: inherit; font-size: 12.5px; cursor: pointer; }
          .photo-btn.del { width: 32px; padding: 0; }
        </style>
      `}})}var aa=Object.defineProperty,na=Object.getOwnPropertyDescriptor,ra=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?na(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&aa(e,s,a),a};const la=["hs","rgb","rgbw","rgbww","xy"];function ca(t,e,s,i){const o=t.currentTarget,a=o.getBoundingClientRect(),n=t=>{const s=Math.min(1,Math.max(0,(t.clientX-a.left)/a.width));return e?1-s:s};o.setPointerCapture(t.pointerId);let r=n(t);s(r);const l=t=>s(r=n(t)),c=()=>{o.removeEventListener("pointermove",l),o.removeEventListener("pointerup",c),o.removeEventListener("pointercancel",c),i(r)};o.addEventListener("pointermove",l),o.addEventListener("pointerup",c),o.addEventListener("pointercancel",c)}let da=class extends dt{constructor(){super(...arguments),this.live={}}setLive(t,e){const s={...this.live};void 0===e?delete s[t]:s[t]=e,this.live=s}head(t,e){return B`<div class="tile-head">
      <button class="name" @click=${()=>Pi(this.ctx.hass,t)}>${wi(this.ctx.hass,t)}</button>
      <button class="round gear" aria-label=${this.ctx.t("settings")} @click=${()=>this.ctx.openEntity(t)}>${Ki(Ks,18)}</button>
    </div>`}lamp(t,e){const{t:s,hass:i,rtl:o}=this.ctx,a=this.live[t],n=`clip-${t.replace(/\W/g,"_")}`,r=void 0!==a?Math.round(100*a):_i(e)?Math.round((e.attributes.brightness??255)/255*100):0;return B`<div class="tile ${_i(e)?"on":""}">
      ${this.head(t,e)}
      <div class="pct">${r}<small>%</small></div>
      <div class="sub">${s("intensity")}</div>
      <div
        class="ramp"
        @pointerdown=${e=>ca(e,o,e=>this.setLive(t,e),e=>{i.callService("light","turn_on",{entity_id:t,brightness_pct:Math.max(1,Math.round(100*e))}),setTimeout(()=>this.setLive(t),1200)})}
      >
        <svg viewBox="0 0 100 60" preserveAspectRatio="none">
          <defs>
            <linearGradient id="rg" x1="0" x2="1">
              <stop offset="0" stop-color="#b5dc8f" stop-opacity="0.9"></stop>
              <stop offset="1" stop-color="#e5f4d6"></stop>
            </linearGradient>
            <clipPath id=${n}><rect width=${r} height="60"></rect></clipPath>
          </defs>
          <polygon points="0,60 100,0 100,60" fill="rgba(255,255,255,0.08)"></polygon>
          <polygon points="0,60 100,0 100,60" fill="url(#rg)" clip-path="url(#${n})"></polygon>
        </svg>
        <div class="cols"><span></span><span></span><span></span></div>
      </div>
      <div class="labels"><span>${s("low")}</span><span>${s("medium")}</span><span>${s("high")}</span></div>
    </div>`}strip(t,e){const{t:s,hass:i,rtl:o}=this.ctx,a=this.live[t],n=void 0!==a?360*a:e.attributes.hs_color?.[0]??45,r=_i(e);return B`<div class="tile ${r?"on":""}">
      ${this.head(t,e)}
      <div class="swatch" style="--c: hsl(${n} 80% 55%); opacity:${r?1:.45}"></div>
      <div
        class="hue"
        @pointerdown=${e=>ca(e,o,e=>this.setLive(t,e),e=>{i.callService("light","turn_on",{entity_id:t,hs_color:[Math.round(360*e),85]}),setTimeout(()=>this.setLive(t),1200)})}
      >
        <span class="knob" style="inset-inline-start: calc(${n/360} * (100% - 26px))"></span>
      </div>
      <div class="sub center">${s("customize_color")}</div>
    </div>`}speaker(t,e){const{hass:s,rtl:i}=this.ctx,o=this.live[t]??("number"==typeof e.attributes.volume_level?e.attributes.volume_level:0);return B`<div class="tile ${_i(e)?"on":""}">
      ${this.head(t,e)}
      <div
        class="vol"
        @pointerdown=${e=>ca(e,i,e=>this.setLive(t,e),e=>{s.callService("media_player","volume_set",{entity_id:t,volume_level:Math.round(100*e)/100}),setTimeout(()=>this.setLive(t),1200)})}
      >
        <div class="fill" style="width:${100*o}%"></div>
        <div class="cols"><span></span><span></span><span></span><span></span></div>
      </div>
      <div class="labels four"><span>20%</span><span>40%</span><span>60%</span><span>100%</span></div>
    </div>`}plain(t,e){const s=_i(e);return B`<div class="tile ${s?"on":""}">
      ${this.head(t,e)}
      <div class="plain">
        <span class="big-ic">${Ki(Yi(t,e),34)}</span>
        <button class="switch" ?on=${s} aria-pressed=${s} @click=${()=>Pi(this.ctx.hass,t)}></button>
      </div>
    </div>`}hold(t,e){t.target.closest(".ramp, .hue, .vol, .switch, .gear")||_o(e,this.ctx.hass.states[e])&&yo(t,()=>this.ctx.openLevel(e))}tile(t){return B`<div class="hold" @pointerdown=${e=>this.hold(e,t)} @contextmenu=${wo}>${this.inner(t)}</div>`}inner(t){const e=this.ctx.hass.states[t];if(ki(e))return B`<div class="tile off"><div class="tile-head"><span class="name">${wi(this.ctx.hass,t)}</span></div><div class="empty">${this.ctx.t("not_configured")}</div></div>`;const s=yi(t);return"light"===s&&(t=>(t.attributes.supported_color_modes??[]).some(t=>la.includes(t)))(e)?this.strip(t,e):"light"===s&&(t=>(t.attributes.supported_color_modes??[]).some(t=>"onoff"!==t))(e)?this.lamp(t,e):"media_player"===s&&void 0!==e.attributes.volume_level?this.speaker(t,e):this.plain(t,e)}render(){const{t:t,config:e,editing:s}=this.ctx,i=e.home.devices;return B`<div class="glass card">
      <div class="card-head">
        <span class="round">${Ki("M3 6H21V4H3C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H7V18H3V6M13 12H9V13.78C8.39 14.33 8 15.11 8 16C8 16.89 8.39 17.67 9 18.22V20H13V18.22C13.61 17.67 14 16.88 14 16S13.61 14.33 13 13.78V12M11 17.5C10.17 17.5 9.5 16.83 9.5 16S10.17 14.5 11 14.5 12.5 15.17 12.5 16 11.83 17.5 11 17.5M22 8H16C15.5 8 15 8.5 15 9V19C15 19.5 15.5 20 16 20H22C22.5 20 23 19.5 23 19V9C23 8.5 22.5 8 22 8M21 18H17V10H21V18Z",20)}</span>
        <h3>${t("smart_devices")}</h3>
        ${s?B`<button class="round gear" aria-label=${t("settings")} @click=${()=>sa(this.ctx)}>${Ki(te,18)}</button>`:K}
      </div>
      ${i.length?B`<div class="row">${i.map(t=>this.tile(t))}</div>`:B`<div class="empty">${t("pick_in_edit")}</div>`}
    </div>`}};async function pa(t,e,s=24,i=!1){return((await t.callWS({type:"history/history_during_period",start_time:new Date(Date.now()-36e5*s).toISOString(),end_time:(new Date).toISOString(),entity_ids:[e],minimal_response:!i,no_attributes:!i,significant_changes_only:!1}))[e]??[]).map(t=>({t:"number"==typeof t.lu?1e3*t.lu:Date.parse(t.last_updated??t.last_changed),s:t.s??t.state,a:t.a??t.attributes}))}da.styles=[ao,r`
      :host {
        display: block;
        min-width: 0;
      }
      .card {
        height: 100%;
        padding: 20px 22px 22px;
      }
      .row {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: minmax(200px, 1fr);
        gap: 14px;
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        scrollbar-width: none;
        margin: 0 -4px;
        padding: 0 4px 2px;
      }
      .row::-webkit-scrollbar {
        display: none;
      }
      .hold {
        display: flex;
        scroll-snap-align: start;
        -webkit-touch-callout: none;
        user-select: none;
      }
      .tile {
        flex: 1;
        display: flex;
        flex-direction: column;
        min-height: var(--tile-min-h, 230px);
        padding: 16px;
        border-radius: 22px;
        background: rgba(255, 255, 255, 0.07);
        border: 1px solid var(--sn-glass-border);
      }
      .tile-head {
        display: flex;
        align-items: flex-start;
        gap: 8px;
      }
      .name {
        all: unset;
        flex: 1;
        cursor: pointer;
        font-size: 14px;
        line-height: 1.3;
      }
      .gear {
        width: 38px;
        height: 38px;
        background: rgba(0, 0, 0, 0.25);
      }
      .pct {
        margin-top: 10px;
        font-size: 34px;
        font-weight: 300;
        line-height: 1;
      }
      .pct small {
        font-size: 18px;
      }
      .sub {
        font-size: 11px;
        color: var(--sn-text-faint);
        margin-top: 4px;
      }
      .sub.center {
        text-align: center;
        margin-top: 10px;
      }
      .ramp,
      .vol {
        position: relative;
        margin-top: auto;
        height: 74px;
        border-radius: 10px;
        overflow: hidden;
        touch-action: none;
        cursor: ew-resize;
      }
      .ramp svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      .ramp svg:dir(rtl) {
        transform: scaleX(-1);
      }
      .cols {
        position: absolute;
        inset: 0;
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 1fr;
        gap: 4px;
        pointer-events: none;
      }
      .cols span {
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.08);
        background: rgba(255, 255, 255, 0.03);
      }
      .vol {
        height: 110px;
        margin-top: 14px;
      }
      .vol .fill {
        position: absolute;
        inset-block: 0;
        inset-inline-start: 0;
        background: linear-gradient(90deg, rgba(181, 220, 143, 0.85), rgba(181, 220, 143, 0.25));
        border-radius: 10px;
      }
      .labels {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        margin-top: 8px;
        font-size: 10px;
        color: var(--sn-text-faint);
        text-align: center;
      }
      .labels.four {
        grid-template-columns: repeat(4, 1fr);
      }
      .swatch {
        margin-top: 14px;
        height: 84px;
        border-radius: 16px;
        background: linear-gradient(110deg, #f1efe9 0%, var(--c) 100%);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5);
      }
      .hue {
        position: relative;
        margin-top: 14px;
        height: 26px;
        border-radius: 999px;
        background: linear-gradient(90deg, #f33, #fd3, #3f6, #3df, #36f, #d3f, #f33);
        touch-action: none;
        cursor: ew-resize;
      }
      .hue:dir(rtl) {
        background: linear-gradient(-90deg, #f33, #fd3, #3f6, #3df, #36f, #d3f, #f33);
      }
      .knob {
        position: absolute;
        top: 0;
        width: 26px;
        height: 26px;
        border-radius: 50%;
        background: #fff;
        border: 3px solid rgba(0, 0, 0, 0.25);
      }
      .plain {
        margin-top: auto;
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
      }
      .big-ic {
        color: var(--sn-text-dim);
      }
      .tile.on .big-ic {
        color: var(--sn-accent);
      }
    `],ra([mt({attribute:!1})],da.prototype,"ctx",2),ra([ft()],da.prototype,"live",2),da=ra([ht("sn-devices-card")],da);var ha=Object.defineProperty,ua=Object.getOwnPropertyDescriptor,ga=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?ua(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&ha(e,s,a),a};const ma=r`
  :host {
    display: block;
  }
  .center {
    display: grid;
    justify-items: center;
    gap: 14px;
    padding: 8px 0 4px;
    text-align: center;
  }
  .big {
    display: grid;
    place-items: center;
    width: 150px;
    height: 150px;
    border-radius: 50%;
    border: 1px solid var(--sn-glass-border);
    background: rgba(255, 255, 255, 0.08);
    color: var(--sn-text-dim);
    cursor: pointer;
    -webkit-touch-callout: none;
    user-select: none;
    transition: transform 0.15s ease, background 0.3s ease, box-shadow 0.3s ease;
  }
  .big:active {
    transform: scale(0.95);
  }
  .big.on {
    background: radial-gradient(circle at 50% 40%, #e3f3d2, var(--sn-accent-strong));
    color: #1d2a12;
    box-shadow: 0 0 50px var(--sn-accent-glow);
  }
  .big.warn {
    background: radial-gradient(circle at 50% 40%, #ffd9c9, #e48a6b);
    color: #3a160b;
    box-shadow: 0 0 50px rgba(228, 138, 107, 0.45);
  }
  .state {
    font-size: 22px;
    text-transform: capitalize;
  }
  .hint {
    font-size: 13px;
    color: var(--sn-text-dim);
  }
`;let fa=class extends dt{render(){const{hass:t,t:e,lang:s}=this.ctx,i=t.states[this.entity];if(!i)return B`<div class="empty">${e("not_configured")}</div>`;const o=_i(i),a=yi(this.entity),n="scene"===a||"script"===a||"button"===a;return B`<div class="center">
      <button
        class="big ${o&&!n?"on":""}"
        aria-pressed=${o}
        @click=${()=>"button"===a?t.callService("button","press",{entity_id:this.entity}):Pi(t,this.entity)}
      >
        ${Ki(n?ss:"switch"===a||"input_boolean"===a?as:Yi(this.entity,i),58)}
      </button>
      <span class="state">${e(n?"run":o?"on":"off")}</span>
      <span class="hint">${e("changed",{t:Zi(i.last_changed,s)})}</span>
    </div>`}};fa.styles=[ao,ma],ga([mt({attribute:!1})],fa.prototype,"ctx",2),ga([mt()],fa.prototype,"entity",2),fa=ga([ht("sn-toggle-view")],fa);let ba=class extends dt{render(){const{hass:t,t:e,lang:s}=this.ctx,i=t.states[this.entity];if(!i)return B`<div class="empty">${e("not_configured")}</div>`;const o="locked"===i.state,a=this.entity;return B`<div class="center">
      <button
        class="big ${o?"on":"warn"}"
        @click=${()=>o?this.ctx.toast(e("hold_unlock")):t.callService("lock","lock",{entity_id:a})}
        @pointerdown=${e=>o&&yo(e,()=>t.callService("lock","unlock",{entity_id:a}))}
        @contextmenu=${wo}
      >
        ${Ki(o?Ne:We,58)}
      </button>
      <span class="state">${e(o?"locked":"unlocked")}</span>
      <span class="hint">${e(o?"hold_unlock":"lock")} · ${Zi(i.last_changed,s)}</span>
    </div>`}};ba.styles=[ao,ma],ga([mt({attribute:!1})],ba.prototype,"ctx",2),ga([mt()],ba.prototype,"entity",2),ba=ga([ht("sn-lock-view")],ba);let xa=class extends dt{constructor(){super(...arguments),this.code=""}run(t){const e=this.ctx.hass.states[this.entity],s={entity_id:this.entity};e.attributes.code_format&&this.code&&(s.code=this.code),this.ctx.hass.callService("alarm_control_panel",t,s),this.code=""}render(){const{hass:t,t:e}=this.ctx,s=t.states[this.entity];if(!s)return B`<div class="empty">${e("not_configured")}</div>`;const i=s.state.startsWith("armed"),o=!!s.attributes.code_format;return B`<div class="center">
      <span class="big ${i?"on":"triggered"===s.state?"warn":""}">${Ki(i?$s:ws,58)}</span>
      <span class="state">${s.state.replace(/_/g," ")}</span>
      ${o?B`<div class="dots" aria-label=${e("enter_code")}>
              ${Array.from({length:Math.max(4,this.code.length)},(t,e)=>B`<span class=${e<this.code.length?"f":""}></span>`)}
            </div>
            <div class="pad">
              ${["1","2","3","4","5","6","7","8","9","","0","⌫"].map(t=>""===t?B`<span></span>`:B`<button
                      @click=${()=>this.code="⌫"===t?this.code.slice(0,-1):(this.code+t).slice(0,10)}
                      aria-label=${"⌫"===t?"backspace":t}
                    >
                      ${"⌫"===t?Ki(jt,22):t}
                    </button>`)}
            </div>`:K}
      <div class="modes">
        <button class=${"armed_home"===s.state?"on":""} @click=${()=>this.run("alarm_arm_home")}>${Ki(vs,18)}${e("arm_home")}</button>
        <button class=${"armed_away"===s.state?"on":""} @click=${()=>this.run("alarm_arm_away")}>${Ki($s,18)}${e("arm_away")}</button>
        <button class=${"disarmed"===s.state?"on":""} @click=${()=>this.run("alarm_disarm")}>${Ki(ws,18)}${e("disarm")}</button>
      </div>
    </div>`}};xa.styles=[ao,ma,r`
      .big {
        cursor: default;
      }
      .dots {
        display: flex;
        gap: 10px;
        height: 14px;
      }
      .dots span {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        border: 1.5px solid var(--sn-text-dim);
      }
      .dots span.f {
        background: var(--sn-text);
        border-color: var(--sn-text);
      }
      .pad {
        display: grid;
        grid-template-columns: repeat(3, 72px);
        gap: 12px;
      }
      .pad button {
        display: grid;
        place-items: center;
        height: 72px;
        border-radius: 50%;
        border: 1px solid var(--sn-glass-border);
        background: rgba(255, 255, 255, 0.08);
        color: var(--sn-text);
        font-size: 26px;
        font-weight: 300;
        cursor: pointer;
      }
      .pad button:active {
        background: rgba(255, 255, 255, 0.2);
      }
      .modes {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 8px;
      }
      .modes button {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 46px;
        padding: 0 18px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: var(--sn-chip);
        color: var(--sn-text);
        font-size: 14px;
        cursor: pointer;
      }
      .modes button.on {
        background: var(--sn-accent);
        color: #1d2a12;
        border-color: transparent;
      }
    `],ga([mt({attribute:!1})],xa.prototype,"ctx",2),ga([mt()],xa.prototype,"entity",2),ga([ft()],xa.prototype,"code",2),xa=ga([ht("sn-alarm-view")],xa);let va=class extends dt{firstUpdated(){pa(this.ctx.hass,this.entity).then(t=>this.points=t).catch(()=>this.points=[])}line(t){const e=t.map(t=>({t:t.t,v:parseFloat(t.s)})).filter(t=>Number.isFinite(t.v));if(e.length<2)return K;const s=600,i=180,o=Date.now()-864e5,a=Math.min(...e.map(t=>t.v)),n=Math.max(...e.map(t=>t.v)),r=n-a||1,l=t=>(Math.max(t,o)-o)/864e5*s,c=t=>164-(t-a)/r*144;let d=`M${l(e[0].t)},${c(e[0].v)}`;for(const p of e.slice(1))d+=` L${l(p.t)},${c(p.v)}`;return d+=` L600,${c(e[e.length-1].v)}`,B`<svg class="chart" viewBox="0 0 ${s} ${i}" preserveAspectRatio="none">
      <defs>
        <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#b5dc8f" stop-opacity="0.45"></stop>
          <stop offset="1" stop-color="#b5dc8f" stop-opacity="0"></stop>
        </linearGradient>
      </defs>
      ${U`<path d="${d} L${s},${i} L${l(e[0].t)},${i} Z" fill="url(#fill)"></path>
        <path d=${d} fill="none" stroke="#b5dc8f" stroke-width="2.5" vector-effect="non-scaling-stroke"></path>`}
    </svg>
    <div class="range"><span>${a.toFixed(1)}</span><span>${n.toFixed(1)}</span></div>`}timeline(t){const e=Date.now()-864e5,s=t.map((s,i)=>{const o=Math.max(s.t,e),a=t[i+1]?.t??Date.now();return{on:"on"===s.s,left:(o-e)/864e5*100,width:(a-o)/864e5*100}});return B`<div class="timeline">${s.map(t=>B`<span class=${t.on?"on":""} style="inset-inline-start:${t.left}%;width:${t.width}%"></span>`)}</div>`}render(){const{hass:t,t:e,lang:s}=this.ctx,i=t.states[this.entity];if(!i)return B`<div class="empty">${e("not_configured")}</div>`;const o="binary_sensor"===yi(this.entity),a=i.attributes.unit_of_measurement??"",n=o?"on"===i.state?e("on"):e("off"):i.state;return B`
      <div class="value">${n}<small>${a}</small></div>
      <div class="hint">${e("changed",{t:Zi(i.last_changed,s)})}</div>
      <div class="box">
        <div class="label">${e("last_24h")}</div>
        ${void 0===this.points?B`<div class="empty">…</div>`:o?this.timeline(this.points):this.line(this.points)}
        <div class="axis"><span>-24h</span><span>-12h</span><span>${(new Date).toLocaleTimeString(s,{hour:"2-digit",minute:"2-digit"})}</span></div>
      </div>
    `}};va.styles=[ao,ma,r`
      .value {
        font-size: 56px;
        font-weight: 300;
        letter-spacing: -0.03em;
        text-transform: capitalize;
      }
      .value small {
        font-size: 20px;
        margin-inline-start: 4px;
      }
      .box {
        margin-top: 18px;
        padding: 16px;
        border-radius: 22px;
        background: rgba(0, 0, 0, 0.16);
        border: 1px solid var(--sn-glass-border);
      }
      .label {
        font-size: 13px;
        color: var(--sn-text-dim);
        margin-bottom: 10px;
      }
      .chart {
        display: block;
        width: 100%;
        height: 180px;
        direction: ltr;
      }
      .range,
      .axis {
        display: flex;
        justify-content: space-between;
        font-size: 11px;
        color: var(--sn-text-faint);
        direction: ltr;
      }
      .axis {
        margin-top: 8px;
      }
      .timeline {
        position: relative;
        height: 40px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.06);
        overflow: hidden;
      }
      .timeline span {
        position: absolute;
        inset-block: 0;
      }
      .timeline span.on {
        background: var(--sn-accent);
      }
    `],ga([mt({attribute:!1})],va.prototype,"ctx",2),ga([mt()],va.prototype,"entity",2),ga([ft()],va.prototype,"points",2),va=ga([ht("sn-sensor-view")],va);let ya=class extends dt{render(){const t=this.ctx.hass.states[this.entity]?.attributes.entity_picture;return t?B`<img src=${t} alt=${wi(this.ctx.hass,this.entity)} />`:B`<div class="empty">${this.ctx.t("not_configured")}</div>`}};ya.styles=[ao,r`
      img {
        display: block;
        width: 100%;
        max-height: 70vh;
        object-fit: contain;
        border-radius: 22px;
        background: rgba(0, 0, 0, 0.2);
      }
    `],ga([mt({attribute:!1})],ya.prototype,"ctx",2),ga([mt()],ya.prototype,"entity",2),ya=ga([ht("sn-image-view")],ya);var $a=Object.defineProperty,wa=Object.getOwnPropertyDescriptor,_a=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?wa(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&$a(e,s,a),a};let ka=class extends dt{constructor(){super(...arguments),this.tick=0,this.clock=new Date}connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>{this.clock=new Date,this.tick++},2e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer)}get cam(){return this.current??this.entity}thumb(t){return Vo(this.ctx.hass,t,Math.floor(this.tick/5))}select(t){this.current=t}fullscreen(){const t=this.renderRoot.querySelector(".stage");t?.requestFullscreen&&document.fullscreenEnabled?t.requestFullscreen().catch(()=>{}):t?.webkitRequestFullscreen?t.webkitRequestFullscreen():this.renderRoot.querySelector("sn-live-video")?.enterFullscreen?.()}render(){const{hass:t,t:e,lang:s}=this.ctx,i=this.cam,o=Qi(this.ctx,"security",Xi(this.ctx,"security",ji(t,"camera"))),a=Ti(t,i);return B`
      <div class="stage">
        ${t.states[i]?.attributes.entity_picture?B`<sn-live-video .hass=${t} .entity=${i}></sn-live-video>`:B`<div class="empty">${e("not_configured")}</div>`}
        <span class="live"><span class="dot"></span>${e("live")}</span>
        <button class="round fs" aria-label=${e("fullscreen")} @click=${this.fullscreen}>${Ki("M5,5H10V7H7V10H5V5M14,5H19V10H17V7H14V5M17,14H19V19H14V17H17V14M10,17V19H5V14H7V17H10Z",22)}</button>
        <span class="label">
          <b>${wi(t,i)}</b>
          <small>${a?`${a} · `:""}${this.clock.toLocaleTimeString(s,{hour:"2-digit",minute:"2-digit",second:"2-digit"})}</small>
        </span>
      </div>
      <div class="caption">
        <b>${wi(t,i)}</b>
        <small>${a?`${a} · `:""}${this.clock.toLocaleTimeString(s,{hour:"2-digit",minute:"2-digit"})}</small>
      </div>
      ${o.length>1?B`<div class="thumbs">
            ${o.map(e=>B`<button class="thumb ${e===i?"on":""}" @click=${()=>this.select(e)}>
                ${this.thumb(e)?B`<img src=${this.thumb(e)} alt="" loading="lazy" />`:K}
                <span>${wi(t,e)}</span>
              </button>`)}
          </div>`:K}
    `}};ka.styles=[ao,r`
      :host {
        display: block;
      }
      .stage {
        position: relative;
        aspect-ratio: 16 / 9;
        border-radius: 24px;
        overflow: hidden;
        background: #0b0b0b;
        box-shadow: 0 24px 50px -20px rgba(0, 0, 0, 0.6);
      }
      .stage:fullscreen {
        border-radius: 0;
      }
      .stage sn-live-video {
        width: 100%;
        height: 100%;
      }
      .live {
        position: absolute;
        top: 14px;
        inset-inline-start: 14px;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: 32px;
        padding: 0 14px;
        border-radius: 999px;
        background: rgba(20, 18, 16, 0.55);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        color: #fff;
        font-size: 12px;
        letter-spacing: 0.04em;
        text-transform: uppercase;
      }
      .dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #ff5a4a;
        box-shadow: 0 0 10px #ff5a4a;
        animation: blink 1.4s ease-in-out infinite;
      }
      @keyframes blink {
        50% {
          opacity: 0.35;
        }
      }
      .fs {
        position: absolute;
        top: 10px;
        inset-inline-end: 10px;
        background: rgba(20, 18, 16, 0.55);
        border-color: rgba(255, 255, 255, 0.2);
        color: #fff;
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
      }
      .label {
        position: absolute;
        bottom: 14px;
        inset-inline-start: 14px;
        display: grid;
        gap: 2px;
        padding: 10px 16px;
        border-radius: 16px;
        background: rgba(20, 18, 16, 0.55);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        color: #fff;
      }
      .label b {
        font-weight: 500;
        font-size: 15px;
      }
      .label small {
        font-size: 12px;
        opacity: 0.75;
        font-variant-numeric: tabular-nums;
      }
      .thumbs {
        display: flex;
        gap: 12px;
        margin-top: 16px;
        overflow-x: auto;
        scrollbar-width: none;
      }
      .caption {
        display: none;
      }
      /* Phones: nothing covers the picture. Name and time sit under it, the chips shrink, thumbnails get smaller. */
      @media (max-width: 760px) {
        .stage {
          border-radius: 16px;
        }
        .stage .label {
          display: none;
        }
        .caption {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 10px;
          margin-top: 10px;
          padding: 0 4px;
        }
        .caption b {
          font-weight: 500;
          font-size: 15px;
        }
        .caption small {
          color: var(--sn-text-dim);
          font-size: 12px;
          font-variant-numeric: tabular-nums;
        }
        .live {
          top: 8px;
          inset-inline-start: 8px;
          height: 24px;
          padding: 0 10px;
          font-size: 10px;
        }
        .fs {
          top: 6px;
          inset-inline-end: 6px;
          width: 36px;
          height: 36px;
        }
        .thumbs {
          gap: 8px;
          margin-top: 12px;
        }
        .thumbs .thumb {
          width: 120px;
          border-radius: 12px;
        }
      }
      .thumb {
        position: relative;
        flex: none;
        width: 170px;
        aspect-ratio: 16 / 10;
        padding: 0;
        border-radius: 16px;
        overflow: hidden;
        border: 2px solid transparent;
        background: #111;
        cursor: pointer;
        opacity: 0.7;
        transition: opacity 0.2s ease, border-color 0.2s ease;
      }
      .thumb.on {
        border-color: var(--sn-accent);
        opacity: 1;
      }
      .thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .thumb span {
        position: absolute;
        inset-inline-start: 8px;
        bottom: 6px;
        color: #fff;
        font-size: 11px;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);
      }
    `],_a([mt({attribute:!1})],ka.prototype,"ctx",2),_a([mt()],ka.prototype,"entity",2),_a([ft()],ka.prototype,"current",2),_a([ft()],ka.prototype,"tick",2),_a([ft()],ka.prototype,"clock",2),ka=_a([ht("sn-camera-view")],ka);var Ca=Object.defineProperty,Ha=Object.getOwnPropertyDescriptor,Va=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?Ha(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&Ca(e,s,a),a};const Ma=`<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="${ze}"/></svg>`;let La=class extends dt{battery(){const{hass:t}=this.ctx,e=t.states[this.entity],s=[].concat(e?.attributes.source??[],e?.attributes.device_trackers??[]);for(const i of s){const e=t.states[i]?.attributes.battery_level;if("number"==typeof e)return e;const s=Fi(t,i).find(e=>e.startsWith("sensor.")&&"battery"===t.states[e]?.attributes.device_class),o=s?Ci(t.states[s]):void 0;if(void 0!==o)return o}}async firstUpdated(){try{this.points=await pa(this.ctx.hass,this.entity,24,!0)}catch{this.points=[]}await this.drawMap()}disconnectedCallback(){super.disconnectedCallback(),this.map?.remove(),this.map=void 0}async drawMap(){const{hass:e,dark:s}=this.ctx,i=e.states[this.entity],o=this.renderRoot.querySelector(".map"),a=i?.attributes.latitude,n=i?.attributes.longitude;if(!o||"number"!=typeof a||"number"!=typeof n)return;const r=await t(()=>import("./leaflet-src-CTtes9Cr.js").then(t=>t.l),[]),l=r.map(o,{zoomControl:!1,attributionControl:!0}).setView([a,n],14);this.map=l;const c=s?"Dark_Gray_Base":"Light_Gray_Base";r.tileLayer(`https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_${c}/MapServer/tile/{z}/{y}/{x}`,{maxZoom:16,attribution:"Tiles © Esri, HERE, Garmin, © OpenStreetMap contributors"}).addTo(l),r.control.zoom({position:"bottomright"}).addTo(l);const d=(this.points??[]).map(t=>t.a).filter(t=>!!t&&"number"==typeof t.latitude&&"number"==typeof t.longitude).map(t=>[t.latitude,t.longitude]);d.length>1&&(r.polyline(d,{color:"#9ccf6c",weight:5,opacity:.9,lineCap:"round",lineJoin:"round"}).addTo(l),r.circleMarker(d[0],{radius:6,color:"#fff",weight:2,fillColor:"#9ccf6c",fillOpacity:1}).addTo(l));const p=e.states["zone.home"]?.attributes,h=r.latLngBounds([[a,n],...d]);"number"==typeof p?.latitude&&(r.marker([p.latitude,p.longitude],{icon:r.divIcon({className:"",html:`<div class="pin-home">${Ma}</div>`,iconSize:[36,36],iconAnchor:[18,18]})}).addTo(l),h.extend([p.latitude,p.longitude]));const u=i.attributes.entity_picture,g=u?`<img src="${u}" alt="">`:`<span>${wi(e,this.entity).slice(0,1).toUpperCase()}</span>`;r.marker([a,n],{icon:r.divIcon({className:"",html:`<div class="pin-me">${g}</div>`,iconSize:[54,54],iconAnchor:[27,27]}),zIndexOffset:1e3}).addTo(l),h.isValid()&&!h.getNorthEast().equals(h.getSouthWest())&&l.fitBounds(h,{padding:[48,48],maxZoom:16}),setTimeout(()=>l.invalidateSize(),350)}places(){const{t:t}=this.ctx,e=new Date;e.setHours(0,0,0,0);const s=[];for(const i of this.points??[]){i.t<e.getTime()&&s.length&&(s.length=0);const o="home"===i.s?t("home_state"):"not_home"===i.s?t("away"):i.s;s[s.length-1]?.label!==o&&s.push({at:Math.max(i.t,e.getTime()),label:o,home:"home"===i.s})}return s.reverse()}render(){const{hass:t,t:e,lang:s}=this.ctx,i=t.states[this.entity];if(!i)return B`<div class="empty">${e("not_configured")}</div>`;const o="home"===i.state,a=o?e("home_state"):"not_home"===i.state?e("away"):i.state,n=i.attributes.entity_picture,r=this.battery(),l="number"==typeof i.attributes.latitude;return B`<div class="layout">
      <div class="map-wrap">${l?B`<div class="map"></div>`:B`<div class="empty">${e("no_location")}</div>`}</div>
      <aside>
        <div class="who">
          <span class="avatar ${o?"home":""}">
            ${n?B`<img src=${n} alt="" />`:B`<span>${wi(t,this.entity).slice(0,1).toUpperCase()}</span>`}
          </span>
          <div>
            <span class="where ${o?"home":""}">${Ki(o?ze:qe,16)}${a}</span>
            <span class="since">${Zi(i.last_changed,s)}</span>
          </div>
        </div>
        ${void 0!==r?B`<div class="batt ${r<20?"low":""}">
              ${Ki(Tt,18)}<span class="bar"><span style="width:${r}%"></span></span><b>${Math.round(r)}%</b>
            </div>`:K}
        <div class="today">
          <h4>${e("places_today")}</h4>
          ${void 0===this.points?B`<div class="empty">…</div>`:B`<ol>
                ${this.places().map(t=>B`<li class=${t.home?"home":""}>
                    <span class="time">${new Date(t.at).toLocaleTimeString(s,{hour:"2-digit",minute:"2-digit"})}</span>
                    <span class="place">${t.label}</span>
                  </li>`)}
              </ol>`}
        </div>
      </aside>
    </div>`}};La.styles=[n('.leaflet-pane,.leaflet-tile,.leaflet-marker-icon,.leaflet-marker-shadow,.leaflet-tile-container,.leaflet-pane>svg,.leaflet-pane>canvas,.leaflet-zoom-box,.leaflet-image-layer,.leaflet-layer{position:absolute;left:0;top:0}.leaflet-container{overflow:hidden}.leaflet-tile,.leaflet-marker-icon,.leaflet-marker-shadow{-webkit-user-select:none;-moz-user-select:none;user-select:none;-webkit-user-drag:none}.leaflet-tile::selection{background:transparent}.leaflet-safari .leaflet-tile{image-rendering:-webkit-optimize-contrast}.leaflet-safari .leaflet-tile-container{width:1600px;height:1600px;-webkit-transform-origin:0 0}.leaflet-marker-icon,.leaflet-marker-shadow{display:block}.leaflet-container .leaflet-overlay-pane svg{max-width:none!important;max-height:none!important}.leaflet-container .leaflet-marker-pane img,.leaflet-container .leaflet-shadow-pane img,.leaflet-container .leaflet-tile-pane img,.leaflet-container img.leaflet-image-layer,.leaflet-container .leaflet-tile{max-width:none!important;max-height:none!important;width:auto;padding:0}.leaflet-container img.leaflet-tile{mix-blend-mode:plus-lighter}.leaflet-container.leaflet-touch-zoom{-ms-touch-action:pan-x pan-y;touch-action:pan-x pan-y}.leaflet-container.leaflet-touch-drag{-ms-touch-action:pinch-zoom;touch-action:none;touch-action:pinch-zoom}.leaflet-container.leaflet-touch-drag.leaflet-touch-zoom{-ms-touch-action:none;touch-action:none}.leaflet-container{-webkit-tap-highlight-color:transparent}.leaflet-container a{-webkit-tap-highlight-color:rgba(51,181,229,.4)}.leaflet-tile{filter:inherit;visibility:hidden}.leaflet-tile-loaded{visibility:inherit}.leaflet-zoom-box{width:0;height:0;-moz-box-sizing:border-box;box-sizing:border-box;z-index:800}.leaflet-overlay-pane svg{-moz-user-select:none}.leaflet-pane{z-index:400}.leaflet-tile-pane{z-index:200}.leaflet-overlay-pane{z-index:400}.leaflet-shadow-pane{z-index:500}.leaflet-marker-pane{z-index:600}.leaflet-tooltip-pane{z-index:650}.leaflet-popup-pane{z-index:700}.leaflet-map-pane canvas{z-index:100}.leaflet-map-pane svg{z-index:200}.leaflet-vml-shape{width:1px;height:1px}.lvml{behavior:url(#default#VML);display:inline-block;position:absolute}.leaflet-control{position:relative;z-index:800;pointer-events:visiblePainted;pointer-events:auto}.leaflet-top,.leaflet-bottom{position:absolute;z-index:1000;pointer-events:none}.leaflet-top{top:0}.leaflet-right{right:0}.leaflet-bottom{bottom:0}.leaflet-left{left:0}.leaflet-control{float:left;clear:both}.leaflet-right .leaflet-control{float:right}.leaflet-top .leaflet-control{margin-top:10px}.leaflet-bottom .leaflet-control{margin-bottom:10px}.leaflet-left .leaflet-control{margin-left:10px}.leaflet-right .leaflet-control{margin-right:10px}.leaflet-fade-anim .leaflet-popup{opacity:0;-webkit-transition:opacity .2s linear;-moz-transition:opacity .2s linear;transition:opacity .2s linear}.leaflet-fade-anim .leaflet-map-pane .leaflet-popup{opacity:1}.leaflet-zoom-animated{-webkit-transform-origin:0 0;-ms-transform-origin:0 0;transform-origin:0 0}svg.leaflet-zoom-animated{will-change:transform}.leaflet-zoom-anim .leaflet-zoom-animated{-webkit-transition:-webkit-transform .25s cubic-bezier(0,0,.25,1);-moz-transition:-moz-transform .25s cubic-bezier(0,0,.25,1);transition:transform .25s cubic-bezier(0,0,.25,1)}.leaflet-zoom-anim .leaflet-tile,.leaflet-pan-anim .leaflet-tile{-webkit-transition:none;-moz-transition:none;transition:none}.leaflet-zoom-anim .leaflet-zoom-hide{visibility:hidden}.leaflet-interactive{cursor:pointer}.leaflet-grab{cursor:-webkit-grab;cursor:-moz-grab;cursor:grab}.leaflet-crosshair,.leaflet-crosshair .leaflet-interactive{cursor:crosshair}.leaflet-popup-pane,.leaflet-control{cursor:auto}.leaflet-dragging .leaflet-grab,.leaflet-dragging .leaflet-grab .leaflet-interactive,.leaflet-dragging .leaflet-marker-draggable{cursor:move;cursor:-webkit-grabbing;cursor:-moz-grabbing;cursor:grabbing}.leaflet-marker-icon,.leaflet-marker-shadow,.leaflet-image-layer,.leaflet-pane>svg path,.leaflet-tile-container{pointer-events:none}.leaflet-marker-icon.leaflet-interactive,.leaflet-image-layer.leaflet-interactive,.leaflet-pane>svg path.leaflet-interactive,svg.leaflet-image-layer.leaflet-interactive path{pointer-events:visiblePainted;pointer-events:auto}.leaflet-container{background:#ddd;outline-offset:1px}.leaflet-container a{color:#0078a8}.leaflet-zoom-box{border:2px dotted #38f;background:#ffffff80}.leaflet-container{font-family:Helvetica Neue,Arial,Helvetica,sans-serif;font-size:12px;font-size:.75rem;line-height:1.5}.leaflet-bar{box-shadow:0 1px 5px #000000a6;border-radius:4px}.leaflet-bar a{background-color:#fff;border-bottom:1px solid #ccc;width:26px;height:26px;line-height:26px;display:block;text-align:center;text-decoration:none;color:#000}.leaflet-bar a,.leaflet-control-layers-toggle{background-position:50% 50%;background-repeat:no-repeat;display:block}.leaflet-bar a:hover,.leaflet-bar a:focus{background-color:#f4f4f4}.leaflet-bar a:first-child{border-top-left-radius:4px;border-top-right-radius:4px}.leaflet-bar a:last-child{border-bottom-left-radius:4px;border-bottom-right-radius:4px;border-bottom:none}.leaflet-bar a.leaflet-disabled{cursor:default;background-color:#f4f4f4;color:#bbb}.leaflet-touch .leaflet-bar a{width:30px;height:30px;line-height:30px}.leaflet-touch .leaflet-bar a:first-child{border-top-left-radius:2px;border-top-right-radius:2px}.leaflet-touch .leaflet-bar a:last-child{border-bottom-left-radius:2px;border-bottom-right-radius:2px}.leaflet-control-zoom-in,.leaflet-control-zoom-out{font:700 18px Lucida Console,Monaco,monospace;text-indent:1px}.leaflet-touch .leaflet-control-zoom-in,.leaflet-touch .leaflet-control-zoom-out{font-size:22px}.leaflet-control-layers{box-shadow:0 1px 5px #0006;background:#fff;border-radius:5px}.leaflet-control-layers-toggle{background-image:url(/smartnest_pro_static/assets/layers-BWBAp2CZ.png);width:36px;height:36px}.leaflet-retina .leaflet-control-layers-toggle{background-image:url(/smartnest_pro_static/assets/layers-2x-Bpkbi35X.png);background-size:26px 26px}.leaflet-touch .leaflet-control-layers-toggle{width:44px;height:44px}.leaflet-control-layers .leaflet-control-layers-list,.leaflet-control-layers-expanded .leaflet-control-layers-toggle{display:none}.leaflet-control-layers-expanded .leaflet-control-layers-list{display:block;position:relative}.leaflet-control-layers-expanded{padding:6px 10px 6px 6px;color:#333;background:#fff}.leaflet-control-layers-scrollbar{overflow-y:scroll;overflow-x:hidden;padding-right:5px}.leaflet-control-layers-selector{margin-top:2px;position:relative;top:1px}.leaflet-control-layers label{display:block;font-size:13px;font-size:1.08333em}.leaflet-control-layers-separator{height:0;border-top:1px solid #ddd;margin:5px -10px 5px -6px}.leaflet-default-icon-path{background-image:url(/smartnest_pro_static/assets/marker-icon-hN30_KVU.png)}.leaflet-container .leaflet-control-attribution{background:#fff;background:#fffc;margin:0}.leaflet-control-attribution,.leaflet-control-scale-line{padding:0 5px;color:#333;line-height:1.4}.leaflet-control-attribution a{text-decoration:none}.leaflet-control-attribution a:hover,.leaflet-control-attribution a:focus{text-decoration:underline}.leaflet-attribution-flag{display:inline!important;vertical-align:baseline!important;width:1em;height:.6669em}.leaflet-left .leaflet-control-scale{margin-left:5px}.leaflet-bottom .leaflet-control-scale{margin-bottom:5px}.leaflet-control-scale-line{border:2px solid #777;border-top:none;line-height:1.1;padding:2px 5px 1px;white-space:nowrap;-moz-box-sizing:border-box;box-sizing:border-box;background:#fffc;text-shadow:1px 1px #fff}.leaflet-control-scale-line:not(:first-child){border-top:2px solid #777;border-bottom:none;margin-top:-2px}.leaflet-control-scale-line:not(:first-child):not(:last-child){border-bottom:2px solid #777}.leaflet-touch .leaflet-control-attribution,.leaflet-touch .leaflet-control-layers,.leaflet-touch .leaflet-bar{box-shadow:none}.leaflet-touch .leaflet-control-layers,.leaflet-touch .leaflet-bar{border:2px solid rgba(0,0,0,.2);background-clip:padding-box}.leaflet-popup{position:absolute;text-align:center;margin-bottom:20px}.leaflet-popup-content-wrapper{padding:1px;text-align:left;border-radius:12px}.leaflet-popup-content{margin:13px 24px 13px 20px;line-height:1.3;font-size:13px;font-size:1.08333em;min-height:1px}.leaflet-popup-content p{margin:1.3em 0}.leaflet-popup-tip-container{width:40px;height:20px;position:absolute;left:50%;margin-top:-1px;margin-left:-20px;overflow:hidden;pointer-events:none}.leaflet-popup-tip{width:17px;height:17px;padding:1px;margin:-10px auto 0;pointer-events:auto;-webkit-transform:rotate(45deg);-moz-transform:rotate(45deg);-ms-transform:rotate(45deg);transform:rotate(45deg)}.leaflet-popup-content-wrapper,.leaflet-popup-tip{background:#fff;color:#333;box-shadow:0 3px 14px #0006}.leaflet-container a.leaflet-popup-close-button{position:absolute;top:0;right:0;border:none;text-align:center;width:24px;height:24px;font:16px/24px Tahoma,Verdana,sans-serif;color:#757575;text-decoration:none;background:transparent}.leaflet-container a.leaflet-popup-close-button:hover,.leaflet-container a.leaflet-popup-close-button:focus{color:#585858}.leaflet-popup-scrolled{overflow:auto}.leaflet-oldie .leaflet-popup-content-wrapper{-ms-zoom:1}.leaflet-oldie .leaflet-popup-tip{width:24px;margin:0 auto;-ms-filter:"progid:DXImageTransform.Microsoft.Matrix(M11=0.70710678, M12=0.70710678, M21=-0.70710678, M22=0.70710678)";filter:progid:DXImageTransform.Microsoft.Matrix(M11=.70710678,M12=.70710678,M21=-.70710678,M22=.70710678)}.leaflet-oldie .leaflet-control-zoom,.leaflet-oldie .leaflet-control-layers,.leaflet-oldie .leaflet-popup-content-wrapper,.leaflet-oldie .leaflet-popup-tip{border:1px solid #999}.leaflet-div-icon{background:#fff;border:1px solid #666}.leaflet-tooltip{position:absolute;padding:6px;background-color:#fff;border:1px solid #fff;border-radius:3px;color:#222;white-space:nowrap;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;pointer-events:none;box-shadow:0 1px 3px #0006}.leaflet-tooltip.leaflet-interactive{cursor:pointer;pointer-events:auto}.leaflet-tooltip-top:before,.leaflet-tooltip-bottom:before,.leaflet-tooltip-left:before,.leaflet-tooltip-right:before{position:absolute;pointer-events:none;border:6px solid transparent;background:transparent;content:""}.leaflet-tooltip-bottom{margin-top:6px}.leaflet-tooltip-top{margin-top:-6px}.leaflet-tooltip-bottom:before,.leaflet-tooltip-top:before{left:50%;margin-left:-6px}.leaflet-tooltip-top:before{bottom:0;margin-bottom:-12px;border-top-color:#fff}.leaflet-tooltip-bottom:before{top:0;margin-top:-12px;margin-left:-6px;border-bottom-color:#fff}.leaflet-tooltip-left{margin-left:-6px}.leaflet-tooltip-right{margin-left:6px}.leaflet-tooltip-left:before,.leaflet-tooltip-right:before{top:50%;margin-top:-6px}.leaflet-tooltip-left:before{right:0;margin-right:-12px;border-left-color:#fff}.leaflet-tooltip-right:before{left:0;margin-left:-12px;border-right-color:#fff}@media print{.leaflet-control{-webkit-print-color-adjust:exact;print-color-adjust:exact}}'),ao,r`
      :host {
        display: block;
      }
      .layout {
        display: grid;
        grid-template-columns: minmax(0, 1.7fr) minmax(240px, 1fr);
        gap: 18px;
      }
      @media (max-width: 760px) {
        .layout {
          grid-template-columns: 1fr;
        }
      }
      .map-wrap {
        min-height: 420px;
        border-radius: 24px;
        overflow: hidden;
        background: rgba(0, 0, 0, 0.18);
        border: 1px solid var(--sn-glass-border);
        display: grid;
      }
      @media (max-width: 760px) {
        .map-wrap {
          min-height: 300px;
        }
      }
      .map {
        width: 100%;
        height: 100%;
        min-height: inherit;
        background: transparent;
        font-family: var(--sn-font);
      }
      .leaflet-control-attribution {
        font-size: 9px;
        background: rgba(255, 255, 255, 0.55) !important;
      }
      .leaflet-bar a {
        background: var(--sn-glass-strong);
        color: var(--sn-text);
        border-color: var(--sn-glass-border);
        backdrop-filter: blur(10px);
      }
      .pin-me {
        width: 54px;
        height: 54px;
        border-radius: 50%;
        border: 3px solid #b5dc8f;
        box-shadow: 0 0 0 6px rgba(181, 220, 143, 0.35), 0 10px 20px rgba(0, 0, 0, 0.35);
        background: #3a3530;
        color: #fff;
        overflow: hidden;
        display: grid;
        place-items: center;
        font: 300 22px var(--sn-font);
      }
      .pin-me img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .pin-home {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        background: #fff;
        color: #1d1b19;
        display: grid;
        place-items: center;
        box-shadow: 0 6px 14px rgba(0, 0, 0, 0.3);
      }
      aside {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .who {
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .who > div {
        display: grid;
        gap: 4px;
      }
      .avatar {
        display: grid;
        place-items: center;
        width: 76px;
        height: 76px;
        border-radius: 50%;
        overflow: hidden;
        background: rgba(255, 255, 255, 0.1);
        border: 2px solid rgba(255, 255, 255, 0.2);
        font-size: 30px;
        font-weight: 300;
      }
      .avatar.home {
        border-color: var(--sn-accent);
        box-shadow: 0 0 22px var(--sn-accent-glow);
      }
      .avatar img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .where {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 20px;
        text-transform: capitalize;
      }
      .where.home {
        color: var(--sn-accent);
      }
      .since {
        font-size: 13px;
        color: var(--sn-text-dim);
      }
      .batt {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 12px 14px;
        border-radius: 16px;
        background: rgba(255, 255, 255, 0.06);
      }
      .batt .bar {
        position: relative;
        flex: 1;
        height: 8px;
        border-radius: 99px;
        background: rgba(255, 255, 255, 0.1);
        overflow: hidden;
      }
      .batt .bar span {
        position: absolute;
        inset-block: 0;
        inset-inline-start: 0;
        background: var(--sn-accent);
        border-radius: 99px;
      }
      .batt.low .bar span {
        background: #e48a6b;
      }
      .today {
        flex: 1;
        padding: 14px 16px;
        border-radius: 20px;
        background: rgba(0, 0, 0, 0.14);
        border: 1px solid var(--sn-glass-border);
        overflow: auto;
        max-height: 300px;
      }
      h4 {
        margin: 0 0 10px;
        font-weight: 500;
        font-size: 14px;
        color: var(--sn-text-dim);
      }
      ol {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
      }
      li {
        position: relative;
        display: flex;
        gap: 14px;
        padding: 8px 0;
        padding-inline-start: 22px;
        font-size: 14px;
      }
      li::before {
        content: "";
        position: absolute;
        inset-inline-start: 4px;
        top: 14px;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: var(--sn-text-faint);
      }
      li::after {
        content: "";
        position: absolute;
        inset-inline-start: 8px;
        top: 26px;
        bottom: -10px;
        width: 1px;
        background: var(--sn-glass-border);
      }
      li:last-child::after {
        display: none;
      }
      li.home::before {
        background: var(--sn-accent);
      }
      .time {
        min-width: 48px;
        color: var(--sn-text-dim);
        font-variant-numeric: tabular-nums;
      }
      .place {
        text-transform: capitalize;
      }
    `],Va([mt({attribute:!1})],La.prototype,"ctx",2),Va([mt()],La.prototype,"entity",2),Va([ft()],La.prototype,"points",2),La=Va([ht("sn-person-view")],La);var Aa=Object.defineProperty,Sa=Object.getOwnPropertyDescriptor,za=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?Sa(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&Aa(e,s,a),a};let Pa=class extends dt{constructor(){super(...arguments),this.editing=!1,this.value=""}start(){this.value=wi(this.ctx.hass,this.entity),this.editing=!0,this.updateComplete.then(()=>{const t=this.renderRoot.querySelector("input");t?.focus(),t?.select()})}save(){const t=this.value.trim(),e=this.ctx.hass.states[this.entity]?.attributes.friendly_name;this.ctx.rename(this.entity,t&&t!==e?t:void 0),this.editing=!1}render(){const{t:t,config:e,hass:s}=this.ctx,i=!!e.names?.[this.entity],o=s.states[this.entity]?.attributes.friendly_name??this.entity;return this.editing?B`<div class="row edit">
      <input
        .value=${this.value}
        maxlength="60"
        placeholder=${o}
        @input=${t=>this.value=t.target.value}
        @keydown=${t=>{"Enter"===t.key&&this.save(),"Escape"===t.key&&(this.editing=!1)}}
      />
      <button class="ok" aria-label=${t("save")} @click=${()=>this.save()}>${Ki(qt,18)}</button>
      ${i?B`<button class="soft" aria-label=${t("reset_name")} title=${t("reset_name")} @click=${()=>{this.ctx.rename(this.entity,void 0),this.editing=!1}}>${Ki(cs,18)}</button>`:K}
      <button class="soft" aria-label=${t("cancel")} @click=${()=>this.editing=!1}>${Ki(Jt,18)}</button>
    </div>`:B`<div class="row">
        <button class="pen" @click=${()=>this.start()}>${Ki(ts,16)}${t("rename")}</button>
        ${i?B`<span class="orig">${t("ha_name",{name:o})}</span>`:K}
      </div>`}};Pa.styles=[ao,r`
      :host {
        display: block;
        margin: -4px 0 14px;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-wrap: wrap;
      }
      .pen {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 32px;
        padding: 0 12px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(255, 255, 255, 0.06);
        color: var(--sn-text-dim);
        font-size: 12px;
        cursor: pointer;
      }
      .orig {
        font-size: 12px;
        color: var(--sn-text-faint);
      }
      input {
        flex: 1;
        min-width: 160px;
        height: 42px;
        padding: 0 14px;
        border-radius: 14px;
        border: 1px solid var(--sn-accent);
        background: rgba(0, 0, 0, 0.2);
        color: var(--sn-text);
        font: inherit;
        font-size: 15px;
        outline: none;
      }
      .ok,
      .soft {
        display: grid;
        place-items: center;
        width: 42px;
        height: 42px;
        border-radius: 14px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(255, 255, 255, 0.08);
        color: var(--sn-text);
        cursor: pointer;
      }
      .ok {
        background: var(--sn-accent);
        color: #1d1b30;
        border-color: transparent;
      }
    `],za([mt({attribute:!1})],Pa.prototype,"ctx",2),za([mt()],Pa.prototype,"entity",2),za([ft()],Pa.prototype,"editing",2),za([ft()],Pa.prototype,"value",2),Pa=za([ht("sn-rename")],Pa);var Oa=Object.defineProperty,Ea=Object.getOwnPropertyDescriptor,ja=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?Ea(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&Oa(e,s,a),a};const Ta=["hs","rgb","rgbw","rgbww","xy"];function Fa(t){const e=t?.supported_color_modes??[];return{color:e.some(t=>Ta.includes(t)),temp:e.includes("color_temp")}}const Za=[[30,70],[0,85],[330,70],[275,70],[220,85],[190,75],[130,70],[50,90]];let Da=class extends dt{send(t){this.ctx.hass.callService("light","turn_on",{entity_id:this.entity,...t})}wheel(t){const e=t.currentTarget,s=e.getBoundingClientRect(),i=t=>{const e=t.clientX-(s.left+s.width/2),i=t.clientY-(s.top+s.height/2),o=s.width/2,a=(180*Math.atan2(e,-i)/Math.PI+360)%360,n=Math.min(100,Math.hypot(e,i)/o*100);return{h:Math.round(a),s:Math.round(n)}};e.setPointerCapture(t.pointerId),this.live=i(t);const o=t=>this.live=i(t),a=()=>{e.removeEventListener("pointermove",o),e.removeEventListener("pointerup",a),e.removeEventListener("pointercancel",a),this.live&&this.send({hs_color:[this.live.h,this.live.s]}),setTimeout(()=>this.live=void 0,1200)};e.addEventListener("pointermove",o),e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a)}render(){const t=this.ctx.hass.states[this.entity];if(!t)return K;const{t:e}=this.ctx,s=Fa(t.attributes);if(!s.color&&!s.temp)return K;const i=this.tab??(s.color&&"color_temp"!==t.attributes.color_mode?"color":s.temp?"white":"color"),o=this.live??(t.attributes.hs_color?{h:t.attributes.hs_color[0],s:t.attributes.hs_color[1]}:{h:30,s:0}),a=t.attributes.min_color_temp_kelvin??2200,n=t.attributes.max_color_temp_kelvin??6500,r=this.liveK??t.attributes.color_temp_kelvin??Math.round((a+n)/2),l=o.h*Math.PI/180,c=o.s/100;return B`
      ${s.color&&s.temp?B`<div class="tabs" role="tablist">
            <button role="tab" aria-selected=${"color"===i} class=${"color"===i?"on":""} @click=${()=>this.tab="color"}>${e("color")}</button>
            <button role="tab" aria-selected=${"white"===i} class=${"white"===i?"on":""} @click=${()=>this.tab="white"}>${e("temperature")}</button>
          </div>`:K}
      ${"color"===i?B`<div class="wheel" @pointerdown=${t=>this.wheel(t)}>
              <span class="knob" style="left:${50+Math.sin(l)*c*50}%; top:${50-Math.cos(l)*c*50}%; background:hsl(${o.h} ${Math.max(20,o.s)}% ${100-o.s/2}%)"></span>
            </div>
            <div class="swatches">
              ${Za.map(([t,e])=>B`<button
                  class="sw ${Math.abs(t-o.h)<6&&Math.abs(e-o.s)<8?"on":""}"
                  style="background:hsl(${t} ${e}% 60%)"
                  aria-label="hue ${t}"
                  @click=${()=>this.send({hs_color:[t,e]})}
                ></button>`)}
            </div>`:B`<div class="temp">
            <div class="kelvin"><b>${r}</b> K · ${e(r<3200?"warm":r>5e3?"cool":"neutral")}</div>
            <input
              type="range"
              min=${a}
              max=${n}
              step="50"
              .value=${String(r)}
              aria-label=${e("temperature")}
              @input=${t=>this.liveK=Number(t.target.value)}
              @change=${t=>{this.send({color_temp_kelvin:Number(t.target.value)}),setTimeout(()=>this.liveK=void 0,1200)}}
            />
            <div class="swatches">
              ${[a,50*Math.round((2*a+n)/3/50),50*Math.round((a+2*n)/3/50),n].map(t=>B`<button
                  class="sw ${Math.abs(t-r)<150?"on":""}"
                  style="background:${t<3200?"#ffcf8a":t<4200?"#ffe7c2":t<5300?"#fff6ea":"#dfeaff"}"
                  aria-label="${t} K"
                  @click=${()=>this.send({color_temp_kelvin:t})}
                ></button>`)}
            </div>
          </div>`}
    `}};Da.styles=[ao,r`
      :host {
        display: grid;
        justify-items: center;
        gap: 16px;
      }
      .tabs {
        display: flex;
        gap: 6px;
        padding: 5px;
        border-radius: 14px;
        background: rgba(0, 0, 0, 0.18);
        width: min(320px, 100%);
      }
      .tabs button {
        flex: 1;
        height: 38px;
        border-radius: 10px;
        border: 0;
        background: none;
        color: var(--sn-text-dim);
        font-size: 14px;
        cursor: pointer;
      }
      .tabs button.on {
        background: rgba(255, 255, 255, 0.14);
        color: var(--sn-text);
      }
      .wheel {
        position: relative;
        width: min(240px, 70vw);
        aspect-ratio: 1;
        border-radius: 50%;
        background: radial-gradient(circle, #fff 0%, rgba(255, 255, 255, 0) 70%),
          conic-gradient(from 0deg, #ff3b30, #ffcc00, #4cd964, #34c2ff, #3a5bff, #c644fc, #ff3b30);
        box-shadow: 0 18px 40px -16px rgba(0, 0, 0, 0.5), inset 0 0 0 1px rgba(255, 255, 255, 0.3);
        touch-action: none;
        cursor: crosshair;
      }
      .knob {
        position: absolute;
        width: 30px;
        height: 30px;
        margin: -15px 0 0 -15px;
        border-radius: 50%;
        border: 3px solid #fff;
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45);
        pointer-events: none;
      }
      .swatches {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
        justify-content: center;
      }
      .sw {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        border: 2px solid rgba(255, 255, 255, 0.35);
        cursor: pointer;
        transition: transform 0.15s ease;
      }
      .sw.on {
        border-color: #fff;
        transform: scale(1.15);
        box-shadow: 0 0 0 3px var(--sn-accent-glow);
      }
      .temp {
        display: grid;
        gap: 14px;
        width: min(320px, 100%);
        justify-items: center;
      }
      .kelvin {
        font-size: 14px;
        color: var(--sn-text-dim);
      }
      .kelvin b {
        color: var(--sn-text);
        font-size: 22px;
        font-weight: 400;
      }
      .temp input {
        width: 100%;
        height: 34px;
        -webkit-appearance: none;
        appearance: none;
        border-radius: 999px;
        background: linear-gradient(90deg, #ffb46b, #fff3e0 50%, #cfe0ff);
        outline: none;
      }
      .temp input::-webkit-slider-thumb {
        -webkit-appearance: none;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background: #fff;
        border: 3px solid rgba(0, 0, 0, 0.25);
      }
      .temp input::-moz-range-thumb {
        width: 26px;
        height: 26px;
        border-radius: 50%;
        background: #fff;
        border: 3px solid rgba(0, 0, 0, 0.25);
      }
    `],ja([mt({attribute:!1})],Da.prototype,"ctx",2),ja([mt()],Da.prototype,"entity",2),ja([ft()],Da.prototype,"tab",2),ja([ft()],Da.prototype,"live",2),ja([ft()],Da.prototype,"liveK",2),Da=ja([ht("sn-light-color")],Da);var Ra=Object.defineProperty,Ia=Object.getOwnPropertyDescriptor,Na=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?Ia(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&Ra(e,s,a),a};const Wa=[0,25,50,75,100];let Ba=class extends dt{current(){const t=this.ctx.hass.states[this.entity];return t?"cover"===yi(this.entity)?"number"==typeof t.attributes.current_position?t.attributes.current_position:"open"===t.state?100:0:_i(t)?Math.round((t.attributes.brightness??255)/255*100):0:0}send(t){const{hass:e}=this.ctx,s=this.entity;this.live=t,"cover"===yi(s)?e.callService("cover","set_cover_position",{entity_id:s,position:t}):0===t?e.callService("light","turn_off",{entity_id:s}):e.callService("light","turn_on",{entity_id:s,brightness_pct:t}),clearTimeout(this.clearTimer),this.clearTimer=window.setTimeout(()=>this.live=void 0,1500)}drag(t){const e=t.currentTarget,s=e.getBoundingClientRect(),i=t=>Math.round(100*Math.min(1,Math.max(0,(s.bottom-t.clientY)/s.height)));e.setPointerCapture(t.pointerId),clearTimeout(this.clearTimer),this.live=i(t);const o=t=>this.live=i(t),a=()=>{e.removeEventListener("pointermove",o),e.removeEventListener("pointerup",a),e.removeEventListener("pointercancel",a),this.send(this.live??0)};e.addEventListener("pointermove",o),e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a)}key(t){const e=this.live??this.current();if("ArrowUp"===t.key||"ArrowRight"===t.key)this.send(Math.min(100,e+5));else{if("ArrowDown"!==t.key&&"ArrowLeft"!==t.key)return;this.send(Math.max(0,e-5))}t.preventDefault()}render(){const{t:t,hass:e}=this.ctx,s=this.entity,i=e.states[s];if(!i)return B`<div class="empty">${t("not_configured")}</div>`;const o="cover"===yi(s),a=this.live??this.current(),n=t=>()=>e.callService("cover",t,{entity_id:s}),r=o?void 0:Fa(i.attributes),l=!!r&&(r.color||r.temp);return B`
      <div class="cols ${l?"two":""}">
      <div class="wrap">
        <div class="value">${a}<small>%</small></div>
        <div class="sub">${t(o?0===a?"closed":100===a?"opened":"position":0===a?"off":"brightness")}</div>
        <div
          class="track ${o?"cover":""}"
          role="slider"
          tabindex="0"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow=${a}
          aria-label=${t(o?"position":"brightness")}
          @pointerdown=${this.drag}
          @keydown=${this.key}
        >
          <div class="fill" style="height:${a}%"></div>
          <span class="ic">${Ki(Yi(s,i),30)}</span>
        </div>
        <div class="presets">
          ${Wa.map(t=>B`<button class=${t===a?"on":""} @click=${()=>this.send(t)}>${t}%</button>`)}
        </div>
        ${o?B`<div class="actions">
              <button class="round" aria-label=${t("open")} @click=${n("open_cover")}>${Ki("M4.08,11.92L12,4L19.92,11.92L18.5,13.33L13,7.83V22H11V7.83L5.5,13.33L4.08,11.92M12,4H22V2H2V4H12Z")}</button>
              <button class="round" aria-label=${t("stop")} @click=${n("stop_cover")}>${Ki(Es)}</button>
              <button class="round" aria-label=${t("close")} @click=${n("close_cover")}>${Ki("M19.92,12.08L12,20L4.08,12.08L5.5,10.67L11,16.17V2H13V16.17L18.5,10.66L19.92,12.08M12,20H2V22H22V20H12Z")}</button>
            </div>`:B`<div class="actions">
              <button class="round ${_i(i)?"lit":""}" aria-label=${t("on")} @click=${()=>e.callService("light","toggle",{entity_id:s})}>${Ki(as)}</button>
            </div>`}
      </div>
      ${l?B`<sn-light-color class="colour" .ctx=${this.ctx} .entity=${s}></sn-light-color>`:""}
      </div>
    `}};Ba.styles=[ao,r`
      .cols {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        gap: 22px 40px;
      }
      .cols.two .track {
        height: min(300px, 40vh);
      }
      .colour {
        flex: 1;
        min-width: 260px;
      }
      .wrap {
        display: grid;
        justify-items: center;
        gap: 14px;
        padding: 4px 0 8px;
      }
      .value {
        font-size: 56px;
        font-weight: 300;
        line-height: 1;
        letter-spacing: -0.03em;
        direction: ltr;
      }
      .value small {
        font-size: 22px;
      }
      .sub {
        margin-top: -8px;
        font-size: 13px;
        color: var(--sn-text-dim);
      }
      .track {
        position: relative;
        width: 120px;
        height: min(320px, 42vh);
        border-radius: 34px;
        overflow: hidden;
        background: rgba(255, 255, 255, 0.1);
        border: 1px solid var(--sn-glass-border);
        touch-action: none;
        cursor: ns-resize;
        outline: none;
      }
      .track:focus-visible {
        box-shadow: 0 0 0 3px var(--sn-accent-glow);
      }
      .fill {
        position: absolute;
        inset: auto 0 0 0;
        background: linear-gradient(0deg, #9ccf6c, #e3f3d2);
        box-shadow: 0 0 24px var(--sn-accent-glow);
        transition: height 0.12s ease-out;
      }
      .track.cover .fill {
        background: repeating-linear-gradient(0deg, #d8d2ca 0 14px, #c7c0b7 14px 16px);
        box-shadow: none;
      }
      .ic {
        position: absolute;
        left: 50%;
        bottom: 18px;
        transform: translateX(-50%);
        color: #1d1b19;
        mix-blend-mode: normal;
      }
      .presets {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
        justify-content: center;
      }
      .presets button {
        height: 36px;
        min-width: 54px;
        padding: 0 10px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: var(--sn-chip);
        color: var(--sn-text);
        font-size: 13px;
        cursor: pointer;
      }
      .presets button.on {
        background: var(--sn-accent);
        color: #1d2a12;
        border-color: transparent;
      }
      .actions {
        display: flex;
        gap: 12px;
      }
      .round.lit {
        background: var(--sn-accent);
        color: #1d2a12;
      }
    `],Na([mt({attribute:!1})],Ba.prototype,"ctx",2),Na([mt()],Ba.prototype,"entity",2),Na([ft()],Ba.prototype,"live",2),Ba=Na([ht("sn-level")],Ba);var Ua=Object.defineProperty,qa=Object.getOwnPropertyDescriptor,Ka=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?qa(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&Ua(e,s,a),a};const Ya=300,Ga=120,Xa=(t,e=82)=>{const s=t*Math.PI/180;return[100+e*Math.cos(s),100+e*Math.sin(s)]},Qa=(t,e)=>{const[s,i]=Xa(t),[o,a]=Xa(e);return`M${s},${i} A82,82 0 ${e-t>180?1:0} 1 ${o},${a}`};let Ja=class extends dt{constructor(){super(...arguments),this.bare=!1}angleToTemp(t,e,s,i){const o=this.renderRoot.querySelector("svg.ring").getBoundingClientRect();let a=(180*Math.atan2(t.clientY-(o.top+o.height/2),t.clientX-(o.left+o.width/2))/Math.PI-Ga+720)%360;a>Ya&&(a=a-Ya<30?Ya:0);const n=e+a/Ya*(s-e);return Math.round(n/i)*i}down(t,e){const{min:s,max:i,step:o}=Oi(this.ctx.hass.states[e]),a=t.currentTarget;a.setPointerCapture(t.pointerId),this.dragTarget=this.angleToTemp(t,s,i,o);const n=t=>{this.dragTarget=this.angleToTemp(t,s,i,o)},r=()=>{a.removeEventListener("pointermove",n),a.removeEventListener("pointerup",r),a.removeEventListener("pointercancel",r),void 0!==this.dragTarget&&Ei(this.ctx.hass,e,this.dragTarget),setTimeout(()=>this.dragTarget=void 0,1500)};a.addEventListener("pointermove",n),a.addEventListener("pointerup",r),a.addEventListener("pointercancel",r)}modes(t){const e=this.ctx.hass.states[t],s=e.attributes.hvac_modes??[],i=e.attributes.preset_modes??[],o=this.ctx.t,a=[],n=e=>()=>this.ctx.hass.callService("climate","set_hvac_mode",{entity_id:t,hvac_mode:e}),r=s.includes("auto")?"auto":s.includes("heat_cool")?"heat_cool":void 0,l="eco"===e.attributes.preset_mode;return r&&a.push({key:"auto",label:o("mode_auto"),icon:"M12,6V9L16,5L12,1V4A8,8 0 0,0 4,12C4,13.57 4.46,15.03 5.24,16.26L6.7,14.8C6.25,13.97 6,13 6,12A6,6 0 0,1 12,6M18.76,7.74L17.3,9.2C17.74,10.04 18,11 18,12A6,6 0 0,1 12,18V15L8,19L12,23V20A8,8 0 0,0 20,12C20,10.43 19.54,8.97 18.76,7.74Z",active:e.state===r&&!l,run:n(r)}),s.includes("cool")&&a.push({key:"cool",label:o("mode_cool"),icon:Hs,active:"cool"===e.state&&!l,run:n("cool")}),s.includes("heat")&&a.push({key:"heat",label:o("mode_heat"),icon:ve,active:"heat"===e.state&&!l,run:n("heat")}),i.includes("eco")&&a.push({key:"eco",label:o("mode_eco"),icon:Te,active:l,run:()=>this.ctx.hass.callService("climate","set_preset_mode",{entity_id:t,preset_mode:"eco"})}),s.includes("off")&&a.push({key:"off",label:o("mode_off"),icon:as,active:"off"===e.state,run:n("off")}),a}render(){const{t:t,config:e,editing:s,hass:i}=this.ctx,o=this.entity??e.home.climate,a=o?i.states[o]:void 0,n=s&&!this.entity?B`<button class="round gear" aria-label=${t("settings")} @click=${()=>{var t;(t=this.ctx).showSheet({title:t.t("climate_comfort"),render:t=>B`
      ${mo(t,t.t("climate_entity"),t.config.home.climate,go(t,["climate"]),e=>t.update(t=>t.home.climate=e))}
      ${mo(t,t.t("humidity_sensor"),t.config.home.humidity,go(t,["sensor"],["humidity"]),e=>t.update(t=>t.home.humidity=e))}
    `})}}>${Ki(te,18)}</button>`:K,r=B`<div class="card-head">
      <span class="round">${Ki(ri,20)}</span>
      <h3>${this.entity?wi(i,this.entity):t("climate_comfort")}</h3>
      ${n}
    </div>`;if(!o||ki(a))return B`<div class="card ${this.bare?"":"glass"}">${r}<div class="empty">${t("not_configured")}</div></div>`;const{target:l,current:c,min:d,max:p}=Oi(a),h=this.dragTarget??l,u=(this.entity?void 0:Ci(i.states[e.home.humidity??""]))??a.attributes.current_humidity,g=void 0!==h?Math.min(1,Math.max(0,(h-d)/(p-d))):0,m=Ga+g*Ya,[f,b]=Xa(m),x=Array.from({length:31},(t,e)=>Ga+e/30*Ya),v="off"===a.state;return B`<div class="card ${this.bare?"":"glass"}">
      ${this.bare?K:r}
      <div class="body">
        <div class="dial">
          <svg class="ring" viewBox="0 0 200 200" @pointerdown=${t=>this.down(t,o)}>
            <defs>
              <linearGradient id="g" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" stop-color="#e3f3d2"></stop>
                <stop offset="1" stop-color="#9ccf6c"></stop>
              </linearGradient>
              <filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"></feGaussianBlur></filter>
            </defs>
            <circle cx="100" cy="100" r="64" fill="rgba(255,255,255,0.06)"></circle>
            <path d=${Qa(Ga,420)} stroke="rgba(255,255,255,0.12)" stroke-width="20" fill="none" stroke-linecap="round"></path>
            ${x.map(t=>{const[e,s]=Xa(t,79),[i,o]=Xa(t,85);return U`<line x1=${e} y1=${s} x2=${i} y2=${o} stroke="rgba(255,255,255,0.25)" stroke-width="1"></line>`})}
            ${!v&&g>0?U`<path d=${Qa(Ga,m)} stroke="url(#g)" stroke-width="20" fill="none" stroke-linecap="round" opacity="0.35" filter="url(#glow)"></path>
                 <path d=${Qa(Ga,m)} stroke="url(#g)" stroke-width="16" fill="none" stroke-linecap="round"></path>`:K}
            <circle cx=${f} cy=${b} r="13" fill="#d9eec4" stroke="rgba(255,255,255,0.8)" stroke-width="2"></circle>
          </svg>
          <div class="center">
            <div class="now">${void 0!==c?c.toFixed(1):"–"}°</div>
            ${void 0!==h?B`<div class="target">${t("target",{t:h})}</div>`:K}
          </div>
          ${void 0!==u?B`<span class="chip hum"><span class="ic">${Ki("M20 14H22V16H20C18.62 16 17.26 15.65 16 15C13.5 16.3 10.5 16.3 8 15C6.74 15.65 5.37 16 4 16H2V14H4C5.39 14 6.78 13.53 8 12.67C10.44 14.38 13.56 14.38 16 12.67C17.22 13.53 18.61 14 20 14M20 20H22V22H20C18.62 22 17.26 21.65 16 21C13.5 22.3 10.5 22.3 8 21C6.74 21.65 5.37 22 4 22H2V20H4C5.39 20 6.78 19.53 8 18.67C10.44 20.38 13.56 20.38 16 18.67C17.22 19.53 18.61 20 20 20M22 6L18 2V5H13V7H18V10",14)}</span>${Math.round(u)}% HR</span>`:K}
        </div>
        <div class="modes">
          ${this.modes(o).map(t=>B`<button class="mode ${t.active?"on":""}" @click=${t.run}>${Ki(t.icon,16)}<span>${t.label}</span></button>`)}
        </div>
      </div>
    </div>`}};Ja.styles=[ao,r`
      :host {
        display: block;
      }
      .card {
        height: 100%;
        padding: 20px 22px 22px;
      }
      :host([bare]) .card {
        padding: 0;
      }
      :host([bare]) .dial {
        max-width: 280px;
      }
      .body {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .dial {
        position: relative;
        flex: 1;
        min-width: 0;
        max-width: 230px;
        aspect-ratio: 1;
      }
      .ring {
        width: 100%;
        height: 100%;
        touch-action: none;
        cursor: grab;
        direction: ltr;
      }
      .center {
        position: absolute;
        inset: 0;
        display: grid;
        place-content: center;
        text-align: center;
        pointer-events: none;
      }
      .now {
        font-size: 44px;
        font-weight: 300;
        letter-spacing: -0.03em;
        line-height: 1;
      }
      .target {
        margin-top: 4px;
        font-size: 11px;
        color: var(--sn-text-dim);
      }
      .hum {
        position: absolute;
        top: -4%;
        inset-inline-end: -6%;
        height: 30px;
        font-size: 12px;
        background: var(--sn-glass-strong);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
      }
      .modes {
        display: grid;
        gap: 6px;
        padding: 6px;
        border-radius: 20px;
        background: rgba(255, 255, 255, 0.05);
        min-width: 96px;
      }
      .mode {
        display: flex;
        align-items: center;
        gap: 10px;
        height: 38px;
        padding: 0 12px;
        border: 0;
        border-radius: 14px;
        background: transparent;
        color: var(--sn-text-dim);
        font-size: 13px;
        cursor: pointer;
        transition: background 0.2s ease, color 0.2s ease;
      }
      .mode.on {
        background: rgba(255, 255, 255, 0.14);
        color: var(--sn-text);
      }
      .mode.on .icon {
        color: var(--sn-accent);
      }
    `],Ka([mt({attribute:!1})],Ja.prototype,"ctx",2),Ka([mt()],Ja.prototype,"entity",2),Ka([mt({type:Boolean,reflect:!0})],Ja.prototype,"bare",2),Ka([ft()],Ja.prototype,"dragTarget",2),Ja=Ka([ht("sn-climate-card")],Ja);var tn=Object.defineProperty,en=Object.getOwnPropertyDescriptor,sn=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?en(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&tn(e,s,a),a};let on=class extends dt{constructor(){super(...arguments),this.bare=!1,this.liveVol={}}volDrag(t,e){const s=t.currentTarget,i=s.getBoundingClientRect(),o=this.ctx.rtl,a=t=>{const e=Math.min(1,Math.max(0,(t.clientX-i.left)/i.width));return o?1-e:e};s.setPointerCapture(t.pointerId),this.liveVol={...this.liveVol,[e]:a(t)};const n=t=>this.liveVol={...this.liveVol,[e]:a(t)},r=()=>{s.removeEventListener("pointermove",n),s.removeEventListener("pointerup",r),s.removeEventListener("pointercancel",r),this.ctx.hass.callService("media_player","volume_set",{entity_id:e,volume_level:Math.round(100*this.liveVol[e])/100}),setTimeout(()=>{const{[e]:t,...s}=this.liveVol;this.liveVol=s},1500)};s.addEventListener("pointermove",n),s.addEventListener("pointerup",r),s.addEventListener("pointercancel",r)}render(){const t=this.entity,{hass:e,t:s}=this.ctx,i=e.states[t];if(!i)return B`<div class="empty">${s("not_configured")}</div>`;const o=i.attributes,a=o.supported_features??0,n=_i(i),r="playing"===i.state,l=o.entity_picture,c=o.media_title,d=[o.media_artist,o.app_name??o.source].filter(Boolean).join(" · "),p=this.liveVol[t]??("number"==typeof o.volume_level?o.volume_level:void 0),h=s=>()=>e.callService("media_player",s,{entity_id:t});return B`<div class="player ${this.bare?"":"glass"} ${r?"playing":""}">
      <div class="art" style=${l&&n?`--art: url("${l}")`:""}>
        ${l&&n?B`<img src=${l} alt="" loading="lazy" />`:Ki(Yi(t,i),46)}
      </div>
      <div class="body">
        <div class="head">
          <div class="titles">
            <span class="dev">${wi(e,t)}${Ti(e,t)?B` · ${Ti(e,t)}`:K}</span>
            <span class="title">${n?c??i.state:s("off")}</span>
            ${n&&d?B`<span class="sub">${d}</span>`:K}
          </div>
          ${128&a||n?B`<button class="round small ${n?"lit":""}" aria-label=${s("on")} @click=${h(n?"turn_off":"turn_on")}>${Ki(as,18)}</button>`:K}
        </div>
        ${n?B`<div class="transport">
              ${16&a?B`<button class="round" aria-label="previous" @click=${h("media_previous_track")}>${Ki(Cs)}</button>`:K}
              ${16385&a?B`<button class="round big" aria-label=${r?"pause":"play"} @click=${h("media_play_pause")}>${Ki(r?Je:ss,26)}</button>`:K}
              ${32&a?B`<button class="round" aria-label="next" @click=${h("media_next_track")}>${Ki(ks)}</button>`:K}
            </div>
            ${4&a&&void 0!==p?B`<div class="vol">
                  ${Ki("M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z",18)}
                  <div class="vtrack" @pointerdown=${e=>this.volDrag(e,t)}>
                    <span style="width:${100*p}%"></span>
                  </div>
                  <span class="vnum">${Math.round(100*p)}</span>
                </div>`:K}`:K}
      </div>
    </div>`}};on.styles=[ao,r`
      :host {
        display: block;
      }
      :host([bare]) .player {
        padding: 0;
        flex-wrap: wrap;
      }
      :host([bare]) .art {
        width: 200px;
        height: 200px;
        border-radius: 28px;
      }
      .player {
        display: flex;
        gap: 16px;
        padding: 16px;
        overflow: hidden;
      }
      .art {
        position: relative;
        flex: none;
        display: grid;
        place-items: center;
        width: 120px;
        height: 120px;
        border-radius: 22px;
        background: rgba(255, 255, 255, 0.08);
        color: var(--sn-text-dim);
        overflow: hidden;
      }
      .art img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .playing .art {
        box-shadow: 0 10px 30px -8px rgba(0, 0, 0, 0.5);
      }
      .body {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .head {
        display: flex;
        gap: 8px;
      }
      .titles {
        flex: 1;
        min-width: 0;
        display: grid;
        gap: 2px;
      }
      .dev {
        font-size: 12px;
        color: var(--sn-text-faint);
      }
      .title {
        font-size: 17px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        text-transform: capitalize;
      }
      .sub {
        font-size: 13px;
        color: var(--sn-text-dim);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .round.small {
        width: 36px;
        height: 36px;
      }
      .round.lit {
        background: var(--sn-accent);
        color: #1d2a12;
      }
      .transport {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .round.big {
        width: 54px;
        height: 54px;
        background: #fff;
        color: #1d1b19;
      }
      .vol {
        display: flex;
        align-items: center;
        gap: 10px;
        color: var(--sn-text-dim);
      }
      .vtrack {
        position: relative;
        flex: 1;
        height: 26px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.1);
        overflow: hidden;
        touch-action: none;
        cursor: ew-resize;
      }
      .vtrack span {
        position: absolute;
        inset-block: 0;
        inset-inline-start: 0;
        background: linear-gradient(90deg, rgba(181, 220, 143, 0.5), var(--sn-accent));
      }
      .vnum {
        min-width: 26px;
        font-size: 12px;
        text-align: end;
      }
    `],sn([mt({attribute:!1})],on.prototype,"ctx",2),sn([mt()],on.prototype,"entity",2),sn([mt({type:Boolean,reflect:!0})],on.prototype,"bare",2),sn([ft()],on.prototype,"liveVol",2),on=sn([ht("sn-media-player")],on);const an=["light","switch"],nn=["switch","input_boolean"],rn=["media_player"],ln=(t,e,s,i,o,a,n,r={})=>({type:t,category:e,name:{en:s,ar:i},icon:o,w:a,d:n,...r}),cn=[ln("ac","smart","AC (wall unit)","مكيف حيط",At,.95,.26,{domains:["climate"],z:.72}),ln("ac_floor","smart","AC (standing)","مكيف واقف",At,.45,.35,{domains:["climate"]}),ln("ceiling_fan","smart","Ceiling fan","مروحة سقف","M8 3V5H11V10.27C10.38 10.63 10 11.29 10 12V13H14V12C14 11.29 13.62 10.63 13 10.27V5H16V3H8M6 12C3.79 12 2 12.67 2 13.5S3.79 15 6 15 10 14.33 10 13.5 8.21 12 6 12M18 12C15.79 12 14 12.67 14 13.5S15.79 15 18 15 22 14.33 22 13.5 20.21 12 18 12M10 14V15C10 15.72 10.38 16.38 11 16.73C11.62 17.09 12.38 17.09 13 16.73C13.62 16.38 14 15.71 14 15V14H10Z",1.2,1.2,{domains:["fan",...nn],mount:"ceiling"}),ln("floor_fan","smart","Standing fan","مروحة أرضية",me,.45,.45,{domains:["fan",...nn]}),ln("air_purifier","smart","Air purifier","منقّي هوا","M11,9A4,4 0 0,1 15,13A4,4 0 0,1 11,17A4,4 0 0,1 7,13A4,4 0 0,1 11,9M11,11A2,2 0 0,0 9,13A2,2 0 0,0 11,15A2,2 0 0,0 13,13A2,2 0 0,0 11,11M7,4H14A4,4 0 0,1 18,8V9H16V8A2,2 0 0,0 14,6H7A2,2 0 0,0 5,8V20H16V18H18V22H3V8A4,4 0 0,1 7,4M16,11C18.5,11 18.5,9 21,9V11C18.5,11 18.5,13 16,13V11M16,15C18.5,15 18.5,13 21,13V15C18.5,15 18.5,17 16,17V15Z",.35,.35,{domains:["fan",...nn]}),ln("humidifier","smart","Humidifier","مرطّب","M11 9C8.79 9 7 10.79 7 13S8.79 17 11 17 15 15.21 15 13 13.21 9 11 9M11 15C9.9 15 9 14.11 9 13S9.9 11 11 11 13 11.9 13 13 12.11 15 11 15M7 4H14C16.21 4 18 5.79 18 8V9H16V8C16 6.9 15.11 6 14 6H7C5.9 6 5 6.9 5 8V20H16V18H18V22H3V8C3 5.79 4.79 4 7 4M19 10.5C19 10.5 21 12.67 21 14C21 15.1 20.1 16 19 16S17 15.1 17 14C17 12.67 19 10.5 19 10.5",.3,.3,{domains:["humidifier",...nn]}),ln("radiator","smart","Radiator / heater","دفاية","M7.95,3L6.53,5.19L7.95,7.4H7.94L5.95,10.5L4.22,9.6L5.64,7.39L4.22,5.19L6.22,2.09L7.95,3M13.95,2.89L12.53,5.1L13.95,7.3L13.94,7.31L11.95,10.4L10.22,9.5L11.64,7.3L10.22,5.1L12.22,2L13.95,2.89M20,2.89L18.56,5.1L20,7.3V7.31L18,10.4L16.25,9.5L17.67,7.3L16.25,5.1L18.25,2L20,2.89M2,22V14A2,2 0 0,1 4,12H20A2,2 0 0,1 22,14V22H20V20H4V22H2M6,14A1,1 0 0,0 5,15V17A1,1 0 0,0 6,18A1,1 0 0,0 7,17V15A1,1 0 0,0 6,14M10,14A1,1 0 0,0 9,15V17A1,1 0 0,0 10,18A1,1 0 0,0 11,17V15A1,1 0 0,0 10,14M14,14A1,1 0 0,0 13,15V17A1,1 0 0,0 14,18A1,1 0 0,0 15,17V15A1,1 0 0,0 14,14M18,14A1,1 0 0,0 17,15V17A1,1 0 0,0 18,18A1,1 0 0,0 19,17V15A1,1 0 0,0 18,14Z",1,.12,{domains:["climate",...nn]}),ln("water_heater","smart","Boiler / water heater","بويلر / سخان","M8 2C6.89 2 6 2.89 6 4V16C6 17.11 6.89 18 8 18H9V20H6V22H9C10.11 22 11 21.11 11 20V18H13V20C13 21.11 13.89 22 15 22H18V20H15V18H16C17.11 18 18 17.11 18 16V4C18 2.89 17.11 2 16 2H8M12 4.97A2 2 0 0 1 14 6.97A2 2 0 0 1 12 8.97A2 2 0 0 1 10 6.97A2 2 0 0 1 12 4.97M10 14.5H14V16H10V14.5Z",.5,.5,{domains:[...nn,"climate","water_heater"]}),ln("floor_lamp","smart","Floor lamp","لمبادير",$e,.42,.42,{domains:an}),ln("table_lamp","smart","Table lamp","أباجورة","M14.56 4L17.23 12H6.78L9.44 4H14.56M16 2H8L4 14H20L16 2M11 15H13V20H18V22H6V20H11V15Z",.32,.32,{domains:an,z:.37}),ln("desk_lamp","smart","Desk lamp","ضو مكتب","M10.85,2L9.18,4.5L10.32,5.25L7.14,10C7.1,10 7.05,10 7,10A2,2 0 0,0 5,12C5,12.94 5.66,13.75 6.58,13.95L10.62,20H7V22H17V20H13L8.53,13.28C8.83,12.92 9,12.47 9,12C9,11.7 8.93,11.4 8.8,11.13L12,6.37C11.78,8.05 12.75,9.89 14.45,11L18.89,4.37C17.2,3.24 15.12,3.04 13.65,3.87L10.85,2M18.33,7L16.67,9.5C17.35,9.95 18.29,9.77 18.75,9.08C19.21,8.39 19,7.46 18.33,7Z",.25,.25,{domains:an,z:.54}),ln("ceiling_light","smart","Ceiling light","ضو سقف",Bt,.55,.55,{domains:an,mount:"ceiling"}),ln("kitchen_light","smart","Pendant light","ضو معلّق","M12 2C8.13 2 5 5.13 5 9C5 11.38 6.19 13.47 8 14.74V17C8 17.55 8.45 18 9 18H15C15.55 18 16 17.55 16 17V14.74C17.81 13.47 19 11.38 19 9C19 5.13 15.87 2 12 2M14 13.58V16H13V11.41L14.71 9.71C15.1 9.32 15.1 8.68 14.71 8.29C14.32 7.9 13.68 7.9 13.29 8.29L12 9.59L10.71 8.29C10.32 7.9 9.68 7.9 9.29 8.29C8.9 8.68 8.9 9.32 9.29 9.71L11 11.41V16H10V13.58C8.23 12.81 7 11.05 7 9C7 6.24 9.24 4 12 4S17 6.24 17 9C17 11.05 15.77 12.81 14 13.58M9 20H15V21C15 21.55 14.55 22 14 22H10C9.45 22 9 21.55 9 21V20Z",.5,.5,{domains:an,mount:"ceiling"}),ln("chandelier","smart","Chandelier","ثريا","M15 13.1C15 14.76 13.66 16.1 12 16.1S9 14.76 9 13.1 10.34 10.1 12 10.1 15 11.44 15 13.1M9 2V3C9 4.11 9.9 5 11 5V9.1C11.32 9.04 11.66 9 12 9S12.68 9.04 13 9.1V5C14.11 5 15 4.11 15 3V2H9M4 11.1C2.34 11.1 1 12.44 1 14.1S2.34 17.1 4 17.1 7 15.76 7 14.1 5.66 11.1 4 11.1M20 11.1C18.34 11.1 17 12.44 17 14.1S18.34 17.1 20 17.1 23 15.76 23 14.1 21.66 11.1 20 11.1M20 18.1C19.32 18.1 18.67 17.96 18.08 17.71C17.6 17.95 17.07 18.1 16.5 18.1C15.39 18.1 14.41 17.57 13.77 16.77C13.22 17 12.63 17.1 12 17.1S10.78 17 10.23 16.77C9.59 17.57 8.61 18.1 7.5 18.1C6.93 18.1 6.4 17.95 5.92 17.71C5.33 17.96 4.68 18.1 4 18.1C3.73 18.1 3.46 18.06 3.2 18C4.21 19.29 5.76 20.1 7.5 20.1C8.83 20.1 10.05 19.63 11 18.84V21.1C11 21.65 11.45 22.1 12 22.1C12.55 22.1 13 21.65 13 21.1V18.84C13.95 19.63 15.17 20.1 16.5 20.1C18.24 20.1 19.79 19.29 20.8 18C20.54 18.06 20.27 18.1 20 18.1Z",.9,.9,{domains:an,mount:"ceiling"}),ln("spotlight","smart","Spotlight","سبوت","M2,6L7.09,8.55C6.4,9.5 6,10.71 6,12C6,13.29 6.4,14.5 7.09,15.45L2,18V6M6,3H18L15.45,7.09C14.5,6.4 13.29,6 12,6C10.71,6 9.5,6.4 8.55,7.09L6,3M22,6V18L16.91,15.45C17.6,14.5 18,13.29 18,12C18,10.71 17.6,9.5 16.91,8.55L22,6M18,21H6L8.55,16.91C9.5,17.6 10.71,18 12,18C13.29,18 14.5,17.6 15.45,16.91L18,21M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10Z",.2,.2,{domains:an,mount:"ceiling"}),ln("led_strip","smart","LED strip","شريط LED",Fe,2,.04,{domains:an,z:.95}),ln("tv_unit","smart","TV + unit","تلفزيون مع طاولة",Zs,1.8,.45,{domains:rn}),ln("tv_wall","smart","Wall TV","تلفزيون حيط",Ds,1.4,.08,{domains:rn,z:.42}),ln("projector","smart","Projector","بروجكتر",ns,.35,.3,{domains:rn,mount:"ceiling"}),ln("projector_screen","smart","Projector screen","شاشة عرض","M4,2A1,1 0 0,0 3,3V4A1,1 0 0,0 4,5H5V14H11V16.59L6.79,20.79L8.21,22.21L11,19.41V22H13V19.41L15.79,22.21L17.21,20.79L13,16.59V14H19V5H20A1,1 0 0,0 21,4V3A1,1 0 0,0 20,2H4Z",2,.1,{domains:[...rn,"cover"],z:.25}),ln("soundbar","smart","Soundbar","ساوندبار","M4 8C2.9 8 2 8.9 2 10V14C2 15.11 2.9 16 4 16H20C21.11 16 22 15.11 22 14V10C22 8.9 21.11 8 20 8M9 10C10.11 10 11 10.9 11 12C11 13.11 10.11 14 9 14C7.9 14 7 13.11 7 12C7 10.9 7.9 10 9 10M15 10C16.11 10 17 10.9 17 12C17 13.11 16.11 14 15 14C13.9 14 13 13.11 13 12C13 10.9 13.9 10 15 10M5 11C5.55 11 6 11.45 6 12C6 12.55 5.55 13 5 13C4.45 13 4 12.55 4 12C4 11.45 4.45 11 5 11M9 11C8.45 11 8 11.45 8 12C8 12.55 8.45 13 9 13C9.55 13 10 12.55 10 12C10 11.45 9.55 11 9 11M15 11C14.45 11 14 11.45 14 12C14 12.55 14.45 13 15 13C15.55 13 16 12.55 16 12C16 11.45 15.55 11 15 11M19 11C19.55 11 20 11.45 20 12C20 12.55 19.55 13 19 13C18.45 13 18 12.55 18 12C18 11.45 18.45 11 19 11Z",.9,.12,{domains:rn,z:.3}),ln("speaker","smart","Speaker","سماعة",Ss,.3,.3,{domains:rn}),ln("speaker_round","smart","Smart speaker","سماعة ذكية","M20.07,19.07L18.66,17.66C20.11,16.22 21,14.21 21,12C21,9.78 20.11,7.78 18.66,6.34L20.07,4.93C21.88,6.74 23,9.24 23,12C23,14.76 21.88,17.26 20.07,19.07M17.24,16.24L15.83,14.83C16.55,14.11 17,13.11 17,12C17,10.89 16.55,9.89 15.83,9.17L17.24,7.76C18.33,8.85 19,10.35 19,12C19,13.65 18.33,15.15 17.24,16.24M4,3H12A2,2 0 0,1 14,5V19A2,2 0 0,1 12,21H4A2,2 0 0,1 2,19V5A2,2 0 0,1 4,3M8,5A2,2 0 0,0 6,7A2,2 0 0,0 8,9A2,2 0 0,0 10,7A2,2 0 0,0 8,5M8,11A4,4 0 0,0 4,15A4,4 0 0,0 8,19A4,4 0 0,0 12,15A4,4 0 0,0 8,11M8,13A2,2 0 0,1 10,15A2,2 0 0,1 8,17A2,2 0 0,1 6,15A2,2 0 0,1 8,13Z",.18,.18,{domains:rn,z:.37}),ln("curtain","smart","Curtain","برداية","M23 3H1V1H23V3M2 22H6C6 19 4 17 4 17C10 13 11 4 11 4H2V22M22 4H13C13 4 14 13 20 17C20 17 18 19 18 22H22V4Z",2,.14,{domains:["cover"]}),ln("blinds","smart","Blinds","ستارة شرائح",Rt,1.6,.08,{domains:["cover"],z:.2}),ln("roller_shade","smart","Roller shade","ستارة رول","M20 19V3H4V19H2V21H22V19H20M6 19V13H11V14.8C10.6 15.1 10.2 15.6 10.2 16.2C10.2 17.2 11 18 12 18S13.8 17.2 13.8 16.2C13.8 15.6 13.5 15.1 13 14.8V13H18V19H6Z",1.6,.08,{domains:["cover"],z:.2}),ln("window","smart","Window","شباك",ci,1.4,.12,{domains:["binary_sensor","cover"],z:.3}),ln("door_smart","smart","Door","باب","M8,3C6.89,3 6,3.89 6,5V21H18V5C18,3.89 17.11,3 16,3H8M8,5H16V19H8V5M13,11V13H15V11H13Z",.95,.12,{domains:["lock","binary_sensor"]}),ln("garage_door","smart","Garage door","باب كراج","M22 9V20H20V11H4V20H2V9L12 5L22 9M19 12H5V14H19V12M19 18H5V20H19V18M19 15H5V17H19V15Z",2.6,.12,{domains:["cover"]}),ln("camera","smart","Security camera","كاميرا مراقبة",Wt,.18,.18,{domains:["camera","binary_sensor"],z:.85}),ln("electric_panel","smart","Electric panel","لوحة كهربا","M11.5,20L16.36,10.27H13V4L8,13.73H11.5V20M12,2C14.75,2 17.1,3 19.05,4.95C21,6.9 22,9.25 22,12C22,14.75 21,17.1 19.05,19.05C17.1,21 14.75,22 12,22C9.25,22 6.9,21 4.95,19.05C3,17.1 2,14.75 2,12C2,9.25 3,6.9 4.95,4.95C6.9,3 9.25,2 12,2Z",.4,.12,{domains:["sensor"],z:.45}),ln("doorbell","smart","Video doorbell","جرس بكاميرا","M14 15C14 16.11 13.11 17 12 17S10 16.11 10 15 10.9 13 12 13 14 13.9 14 15M18 4V20C18 21.1 17.11 22 16 22H8C6.9 22 6 21.11 6 20V4C6 2.9 6.9 2 8 2H16C17.11 2 18 2.9 18 4M10.5 7C10.5 7.83 11.17 8.5 12 8.5S13.5 7.83 13.5 7 12.83 5.5 12 5.5 10.5 6.17 10.5 7M16 10H8V20H16V10Z",.1,.05,{domains:["binary_sensor","camera","event"],z:.45}),ln("thermostat","smart","Thermostat","ترموستات",Is,.14,.04,{domains:["climate"],z:.5}),ln("smoke_detector","smart","Smoke detector","حساس دخان","M12,18A6,6 0 0,0 18,12C18,8.68 15.31,6 12,6C8.68,6 6,8.68 6,12A6,6 0 0,0 12,18M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3H19M8,12A4,4 0 0,1 12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12Z",.16,.16,{domains:["binary_sensor"],mount:"ceiling"}),ln("robot","smart","Robot vacuum","روبوت تنظيف",ps,.36,.36,{domains:["vacuum"]}),ln("robot_mower","smart","Robot mower","روبوت عشب",ds,.6,.45,{domains:["lawn_mower","vacuum"]}),ln("washer","smart","Washing machine","غسالة",si,.6,.6,{domains:[...nn,"sensor","binary_sensor"]}),ln("dryer","smart","Dryer","نشافة",qs,.6,.6,{domains:[...nn,"sensor","binary_sensor"]}),ln("dishwasher","smart","Dishwasher","جلاية",re,.6,.6,{domains:[...nn,"sensor","binary_sensor"]}),ln("coffee_machine","smart","Coffee machine","ماكينة قهوة","M18 6V4H20V2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H20V20H15.97C17.2 19.09 18 17.64 18 16V11H8V16C8 17.64 8.81 19.09 10.03 20H6V4H8V6C8 6.55 8.45 7 9 7H17C17.55 7 18 6.55 18 6M13 8C13.55 8 14 8.45 14 9S13.55 10 13 10 12 9.55 12 9 12.45 8 13 8Z",.3,.35,{domains:nn,z:.62}),ln("kettle","smart","Kettle","غلاية",je,.2,.2,{domains:nn,z:.62}),ln("ev_charger","smart","EV charger","شاحن سيارة","M19.77,7.23L19.78,7.22L16.06,3.5L15,4.56L17.11,6.67C16.17,7.03 15.5,7.93 15.5,9A2.5,2.5 0 0,0 18,11.5C18.36,11.5 18.69,11.42 19,11.29V18.5A1,1 0 0,1 18,19.5A1,1 0 0,1 17,18.5V14A2,2 0 0,0 15,12H14V5A2,2 0 0,0 12,3H6A2,2 0 0,0 4,5V21H14V13.5H15.5V18.5A2.5,2.5 0 0,0 18,21A2.5,2.5 0 0,0 20.5,18.5V9C20.5,8.31 20.22,7.68 19.77,7.23M18,10A1,1 0 0,1 17,9A1,1 0 0,1 18,8A1,1 0 0,1 19,9A1,1 0 0,1 18,10M8,18V13.5H6L10,6V11H12L8,18Z",.3,.2,{domains:[...nn,"sensor","binary_sensor"],z:.35}),ln("router","smart","Wi-Fi router","راوتر","M20.2,5.9L21,5.1C19.6,3.7 17.8,3 16,3C14.2,3 12.4,3.7 11,5.1L11.8,5.9C13,4.8 14.5,4.2 16,4.2C17.5,4.2 19,4.8 20.2,5.9M19.3,6.7C18.4,5.8 17.2,5.3 16,5.3C14.8,5.3 13.6,5.8 12.7,6.7L13.5,7.5C14.2,6.8 15.1,6.5 16,6.5C16.9,6.5 17.8,6.8 18.5,7.5L19.3,6.7M19,13H17V9H15V13H5A2,2 0 0,0 3,15V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V15A2,2 0 0,0 19,13M8,18H6V16H8V18M11.5,18H9.5V16H11.5V18M15,18H13V16H15V18Z",.25,.15,{domains:[...nn,"binary_sensor","device_tracker"],z:.37}),ln("pet_feeder","smart","Pet feeder","أكل الحيوان",le,.3,.3,{domains:nn}),ln("aquarium","smart","Aquarium","حوض سمك","M19.11,5H21V3H3V5H4.89C3.11,6.8 2,9.27 2,12C2,15.97 4.31,19.39 7.66,21H16.34C19.69,19.39 22,15.97 22,12C22,9.27 20.89,6.8 19.11,5M6.32,6.41L7.7,5H16.3L17.68,6.41C18.23,6.96 18.69,7.58 19.05,8.25C18,8.09 16.94,7.66 16,7C13.56,8.71 10.44,8.71 8,7C7.06,7.66 6,8.09 4.95,8.25C5.31,7.58 5.77,6.96 6.32,6.41M15.85,19H8.15C5.58,17.59 4,14.95 4,12C4,11.43 4.07,10.86 4.19,10.32C5.5,10.29 6.8,9.95 8,9.33C10.5,10.63 13.5,10.63 16,9.33C17.2,9.95 18.5,10.29 19.81,10.32C19.93,10.86 20,11.43 20,12C20,14.95 18.42,17.59 15.85,19M17,14.5C17,15.88 15.32,17 13.25,17C12.09,17 11.06,16.64 10.33,16.16C9.67,17 8.33,17 7,17C8.1,17 8.5,15.88 8.5,14.5C8.5,13.12 8.1,12 7,12C8.33,12 9.67,12 10.37,12.91C11.06,12.36 12.09,12 13.25,12C15.32,12 17,13.12 17,14.5Z",1.2,.45,{domains:an}),ln("wall_sconce","smart","Wall light","ضو حيط","M11 5V8H13V5H11M4.91 7.5L3.5 8.91L5.27 10.68L6.68 9.27L4.91 7.5M19.09 7.5L17.32 9.27L18.73 10.68L20.5 8.91L19.09 7.5M4 12C4 14.86 5.5 17.5 8 18.93S13.5 20.36 16 18.93 20 14.86 20 12H4Z",.16,.1,{domains:an,z:.65}),ln("pendant_cluster","smart","Pendant cluster","ثلاث ضوايات معلّقة","M10 11H13V6H15V11H18L22 19H6L10 11M16 20C16 21.11 15.11 22 14 22S12 21.11 12 20H16M8.21 10.11L8.76 9H11V2H9V7H6L2 15H5.76L8.21 10.11Z",.6,.2,{domains:an,mount:"ceiling"}),ln("track_light","smart","Track lights","سبوتات على سكة","M6,1V3H9V6.4L4.11,4.38L1.43,10.84L6.97,13.14L11.94,16.82L13.79,17.59L17.62,8.35L15.77,7.58L11,6.87V3H14V1H6M21.81,6.29L19.5,7.25L20.26,9.1L22.57,8.14L21.81,6.29M19.78,13.57L19,15.42L21.79,16.57L22.55,14.72L19.78,13.57M16.19,18.93L14.34,19.69L15.3,22L17.15,21.23L16.19,18.93Z",1.2,.12,{domains:an,mount:"ceiling"}),ln("led_panel","smart","LED panel","بانل LED",Bt,.6,.6,{domains:an,mount:"ceiling"}),ln("arc_lamp","smart","Arc floor lamp","لمبادير قوس",$e,.4,.9,{domains:an}),ln("globe_lamp","smart","Globe lamp","أباجورة كرة",De,.26,.26,{domains:an,z:.37}),ln("light_bars","smart","Light bars","بارات إضاءة",Ze,.55,.1,{domains:an,z:.3}),ln("hex_panels","smart","Light panels (hex)","بانلات إضاءة سداسية",Le,.7,.05,{domains:an,z:.6}),ln("neon_sign","smart","Neon sign","لوحة نيون","M22.56 11.39C22.36 10.59 21.82 9.85 21.05 9.44L20.63 7.74C21.11 7.58 21.57 7.41 22 7.23V5C20 6.07 16.53 7.03 12 7.03S4 6.07 2 5V7.23C2.43 7.41 2.89 7.58 3.37 7.74L2.95 9.44C2.18 9.85 1.64 10.59 1.44 11.39C.905 13.57 .385 17.31 2.92 17.93C4 18.2 6 17.89 7.27 12.82C7.46 12 7.33 11.12 6.84 10.39L7.26 8.67C8.14 8.81 9.05 8.9 10 8.96V10.74C9.35 11.33 9 12.17 9 13C9 15.24 9.39 19 12 19C13.12 19 15 18.22 15 13C15 12.17 14.65 11.33 14 10.74V8.96C14.95 8.9 15.86 8.81 16.74 8.67L17.16 10.39C16.67 11.12 16.54 12 16.73 12.82C18 17.89 20 18.2 21.08 17.93C23.61 17.31 23.09 13.57 22.56 11.39M5.81 12.47C5.81 12.47 4.74 16.84 3.28 16.5C1.82 16.12 2.9 11.75 2.9 11.75S3.26 10.29 4.71 10.65 5.81 12.47 5.81 12.47M12 17.5C10.5 17.5 10.5 13 10.5 13S10.5 11.5 12 11.5 13.5 13 13.5 13 13.5 17.5 12 17.5M20.72 16.5C19.27 16.84 18.19 12.47 18.19 12.47S17.83 11 19.29 10.65 21.1 11.75 21.1 11.75 22.18 16.12 20.72 16.5Z",.8,.05,{domains:an,z:.6}),ln("smart_mirror","smart","Lit mirror","مراية بضو",Qe,.62,.04,{domains:an,z:.55}),ln("game_controller","smart","Game controller","يد تحكم","M8.75,15.75C6.75,15.75 6,18 4,19C2,19 0.5,16 4.5,7.5H4.75L5.19,6.67C5.19,6.67 8,5 9.33,6.23H14.67C16,5 18.81,6.67 18.81,6.67L19.25,7.5H19.5C23.5,16 22,19 20,19C18,18 17.25,15.75 15.25,15.75H8.75M12,7A1,1 0 0,0 11,8A1,1 0 0,0 12,9A1,1 0 0,0 13,8A1,1 0 0,0 12,7Z",.16,.1,{domains:[...nn,...rn],z:.25}),ln("gaming_pc","smart","Gaming PC","كمبيوتر ألعاب","M8,2H16A2,2 0 0,1 18,4V20A2,2 0 0,1 16,22H8A2,2 0 0,1 6,20V4A2,2 0 0,1 8,2M8,4V6H16V4H8M16,8H8V10H16V8M16,18H14V20H16V18Z",.22,.45,{domains:[...nn,"sensor","binary_sensor"]}),ln("streaming_box","smart","Streaming box","جهاز ستريم","M6,22H18L12,16M21,3H3A2,2 0 0,0 1,5V17A2,2 0 0,0 3,19H7V17H3V5H21V17H17V19H21A2,2 0 0,0 23,17V5A2,2 0 0,0 21,3Z",.1,.1,{domains:rn,z:.3}),ln("smart_display","smart","Smart display","شاشة ذكية","M19,18H5V6H19M21,4H3C1.89,4 1,4.89 1,6V18A2,2 0 0,0 3,20H21A2,2 0 0,0 23,18V6C23,4.89 22.1,4 21,4M7,8H13V13H7V8M14,8H17V10H14V8M17,11V16H14V11H17M7,14H13V16H7V14Z",.22,.12,{domains:rn,z:.37}),ln("motion_sensor","smart","Motion sensor","حسّاس حركة","M10,0.2C9,0.2 8.2,1 8.2,2C8.2,3 9,3.8 10,3.8C11,3.8 11.8,3 11.8,2C11.8,1 11,0.2 10,0.2M15.67,1A7.33,7.33 0 0,0 23,8.33V7A6,6 0 0,1 17,1H15.67M18.33,1C18.33,3.58 20.42,5.67 23,5.67V4.33C21.16,4.33 19.67,2.84 19.67,1H18.33M21,1A2,2 0 0,0 23,3V1H21M7.92,4.03C7.75,4.03 7.58,4.06 7.42,4.11L2,5.8V11H3.8V7.33L5.91,6.67L2,22H3.8L6.67,13.89L9,17V22H10.8V15.59L8.31,11.05L9.04,8.18L10.12,10H15V8.2H11.38L9.38,4.87C9.08,4.37 8.54,4.03 7.92,4.03Z",.07,.04,{domains:["binary_sensor"],z:.75}),ln("door_sensor","smart","Door / window sensor","حسّاس باب",ce,.07,.03,{domains:["binary_sensor"],z:.5}),ln("mesh_node","smart","Wi-Fi mesh node","راوتر ميش","M4.93,3.93C3.12,5.74 2,8.24 2,11C2,13.76 3.12,16.26 4.93,18.07L6.34,16.66C4.89,15.22 4,13.22 4,11C4,8.79 4.89,6.78 6.34,5.34L4.93,3.93M19.07,3.93L17.66,5.34C19.11,6.78 20,8.79 20,11C20,13.22 19.11,15.22 17.66,16.66L19.07,18.07C20.88,16.26 22,13.76 22,11C22,8.24 20.88,5.74 19.07,3.93M7.76,6.76C6.67,7.85 6,9.35 6,11C6,12.65 6.67,14.15 7.76,15.24L9.17,13.83C8.45,13.11 8,12.11 8,11C8,9.89 8.45,8.89 9.17,8.17L7.76,6.76M16.24,6.76L14.83,8.17C15.55,8.89 16,9.89 16,11C16,12.11 15.55,13.11 14.83,13.83L16.24,15.24C17.33,14.15 18,12.65 18,11C18,9.35 17.33,7.85 16.24,6.76M12,9A2,2 0 0,0 10,11A2,2 0 0,0 12,13A2,2 0 0,0 14,11A2,2 0 0,0 12,9M11,15V19H10A1,1 0 0,0 9,20H2V22H9A1,1 0 0,0 10,23H14A1,1 0 0,0 15,22H22V20H15A1,1 0 0,0 14,19H13V15H11Z",.12,.12,{domains:["device_tracker","sensor","binary_sensor",...nn]}),ln("air_fryer","smart","Air fryer","قلّاية هوائية","M8 1.5C6.15 1.5 4.65 3 4.65 4.85C4.65 6.7 6.15 8.2 8 8.2H9.53C9.92 8.2 10.29 8.3 10.61 8.5H12.63C12.05 7.45 10.86 6.75 9.53 6.75H8C7 6.75 6.15 5.77 6.15 4.75C6.15 3.73 7 3 8 3V1.5M12.85 2C12.85 3 12 3.85 11 3.85V5.35C12.92 5.35 14.5 6.7 14.89 8.5H16.42C16.12 6.67 14.96 5.15 13.35 4.38C13.97 3.77 14.35 2.93 14.35 2H12.85M3 10V12H5V19C5 20.11 5.9 21 7 21H17C18.11 21 19 20.11 19 19V12H21V10H3M7 12H17V19H7V12Z",.3,.3,{domains:nn,z:.47}),ln("dehumidifier","smart","Dehumidifier","مزيل رطوبة","M22.1 21.5L2.4 1.7L1.1 3L3.8 5.7C3.3 6.3 3 7.1 3 8V22H18V19.9L20.8 22.7L22.1 21.5M9.6 11.5L12.4 14.3C12.1 14.7 11.6 15 11 15C9.9 15 9 14.1 9 13C9 12.4 9.3 11.9 9.6 11.5M16 17.9V20H5V8C5 7.7 5.1 7.4 5.2 7.1L8.2 10.1C7.5 10.8 7 11.9 7 13C7 15.2 8.8 17 11 17C12.1 17 13.2 16.5 13.9 15.8L16 17.9M17 13.8C17.1 12.5 19 10.5 19 10.5S21 12.7 21 14C21 15 20.2 15.9 19.2 16L17 13.8M9.2 6L7.2 4H14C16.2 4 18 5.8 18 8V9H16V8C16 6.9 15.1 6 14 6H9.2Z",.32,.22,{domains:["humidifier",...nn]}),ln("sofa","living","Sofa","كنباية",Vs,2.1,.9),ln("loveseat","living","Loveseat","كنباية صغيرة",Vs,1.5,.85),ln("sofa_l","living","Corner sofa","كنباية زاوية",Vs,2.5,1.7),ln("sofa_u","living","U-shaped sofa","كنباية حرف U","M12.5 7C12.5 5.89 13.39 5 14.5 5H18C19.1 5 20 5.9 20 7V9.16C18.84 9.57 18 10.67 18 11.97V14H12.5V7M6 11.96V14H11.5V7C11.5 5.89 10.61 5 9.5 5H6C4.9 5 4 5.9 4 7V9.15C5.16 9.56 6 10.67 6 11.96M20.66 10.03C19.68 10.19 19 11.12 19 12.12V15H5V12C5 10.9 4.11 10 3 10S1 10.9 1 12V17C1 18.1 1.9 19 3 19V21H5V19H19V21H21V19C22.1 19 23 18.1 23 17V12C23 10.79 21.91 9.82 20.66 10.03Z",3,2.2),ln("armchair","living","Armchair","كرسي مريح",Ls,.85,.85),ln("bean_bag","living","Bean bag","بين باغ",fs,.8,.8),ln("pouf","living","Pouf","بوف",fs,.5,.5),ln("coffee_table","living","Coffee table","طاولة وسط",Fs,1.1,.6),ln("coffee_round","living","Round coffee table","طاولة وسط مدورة",Fs,.8,.8),ln("side_table","living","Side table","طاولة جانبية",Fs,.45,.45),ln("console_table","living","Console table","كونسول","M4,3H20A2,2 0 0,1 22,5V20A2,2 0 0,1 20,22H4A2,2 0 0,1 2,20V5A2,2 0 0,1 4,3M4,7V10H8V7H4M10,7V10H14V7H10M20,10V7H16V10H20M4,12V15H8V12H4M4,20H8V17H4V20M10,12V15H14V12H10M10,20H14V17H10V20M20,20V17H16V20H20M20,12H16V15H20V12Z",1.2,.35),ln("sideboard","living","Sideboard","بوفيه",pe,1.8,.45),ln("tv_stand","living","TV stand (no TV)","طاولة تلفزيون",pe,1.8,.45),ln("bookshelf","living","Bookshelf","مكتبة",It,1,.35),ln("shelf_wall","living","Wall shelf","رف حيط","M12 21.5C10.65 20.65 8.2 20 6.5 20C4.85 20 3.15 20.3 1.75 21.05C1.65 21.1 1.6 21.1 1.5 21.1C1.25 21.1 1 20.85 1 20.6V6C1.6 5.55 2.25 5.25 3 5C4.11 4.65 5.33 4.5 6.5 4.5C8.45 4.5 10.55 4.9 12 6C13.45 4.9 15.55 4.5 17.5 4.5C18.67 4.5 19.89 4.65 21 5C21.75 5.25 22.4 5.55 23 6V20.6C23 20.85 22.75 21.1 22.5 21.1C22.4 21.1 22.35 21.1 22.25 21.05C20.85 20.3 19.15 20 17.5 20C15.8 20 13.35 20.65 12 21.5M12 8V19.5C13.35 18.65 15.8 18 17.5 18C18.7 18 19.9 18.15 21 18.5V7C19.9 6.65 18.7 6.5 17.5 6.5C15.8 6.5 13.35 7.15 12 8M13 11.5C14.11 10.82 15.6 10.5 17.5 10.5C18.41 10.5 19.26 10.59 20 10.78V9.23C19.13 9.08 18.29 9 17.5 9C15.73 9 14.23 9.28 13 9.84V11.5M17.5 11.67C15.79 11.67 14.29 11.93 13 12.46V14.15C14.11 13.5 15.6 13.16 17.5 13.16C18.54 13.16 19.38 13.24 20 13.4V11.9C19.13 11.74 18.29 11.67 17.5 11.67M20 14.57C19.13 14.41 18.29 14.33 17.5 14.33C15.67 14.33 14.17 14.6 13 15.13V16.82C14.11 16.16 15.6 15.83 17.5 15.83C18.54 15.83 19.38 15.91 20 16.07V14.57Z",1,.25,{z:.55}),ln("fireplace","living","Fireplace","موقدة","M22,22H2V20H22V22M22,6H2V3H22V6M20,7V19H17V11C17,11 14.5,10 12,10C9.5,10 7,11 7,11V19H4V7H20M14.5,14.67H14.47L14.81,15.22L14.87,15.34C15.29,16.35 15,17.5 14.21,18.24C13.5,18.9 12.5,19.07 11.58,18.95C10.71,18.84 9.9,18.29 9.45,17.53C9.3,17.3 9.19,17.03 9.13,16.77L9,16.11C8.96,15.15 9.34,14.14 10.06,13.54C9.73,14.26 9.81,15.16 10.3,15.79L10.36,15.87C10.44,15.94 10.55,15.97 10.64,15.92C10.73,15.89 10.8,15.8 10.8,15.7L10.76,15.56C10.23,14.17 10.68,12.55 11.79,11.63C12.1,11.38 12.5,11.15 12.87,11.05C12.46,11.87 12.61,12.93 13.25,13.57L14.14,14.3L14.5,14.67M13.11,17.44V17.44C13.37,17.2 13.53,16.8 13.5,16.44V16.25C13.38,15.65 12.85,15.46 12.5,15L12.26,14.55C12.13,14.85 12.12,15.13 12.17,15.46C12.23,15.8 12.37,16.09 12.29,16.44C12.2,16.83 11.9,17.22 11.37,17.35C11.67,17.64 12.15,17.87 12.64,17.71L13.11,17.44Z",1.4,.4,{domains:an}),ln("piano","living","Piano","بيانو","M20 2H4C2.9 2 2 2.9 2 4V20C2 21.11 2.9 22 4 22H20C21.11 22 22 21.11 22 20V4C22 2.9 21.11 2 20 2M14.74 14H15V20H9V14H9.31C9.86 14 10.3 13.56 10.3 13V4H13.75V13C13.75 13.56 14.19 14 14.74 14M4 4H6.8V13C6.8 13.56 7.24 14 7.79 14H8V20H4V4M20 20H16V14H16.26C16.81 14 17.25 13.56 17.25 13V4H20V20Z",1.5,.6),ln("mirror_floor","living","Floor mirror","مراية",Xe,.6,.06),ln("wall_art","living","Wall art","لوحة","M10,14.29L6.5,19H17.46L14.75,15.46L12.78,17.8L10,14.29M5,21V7H18.96V21H5M12,2.4L14.61,5.03H9.37L12,2.4M5,5.03C4.5,5.03 4,5.22 3.61,5.61C3.2,6 3,6.46 3,7V21C3,21.5 3.2,22 3.61,22.39C4,22.8 4.5,23 5,23H18.96C19.5,23 19.96,22.8 20.37,22.39C20.77,22 21,21.5 21,21V7C21,6.46 20.77,6 20.37,5.61C19.96,5.22 19.5,5.03 18.96,5.03H16L12,1L7.96,5.03H5Z",1,.04,{z:.45}),ln("clock_wall","living","Wall clock","ساعة حيط","M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z",.4,.04,{z:.6}),ln("rug","living","Rug","سجادة",gs,2.2,1.5),ln("rug_round","living","Round rug","سجادة مدورة",gs,1.8,1.8),ln("plant","living","Plant","نبتة",_e,.5,.5),ln("plant_tall","living","Tall plant","نبتة طويلة","M3,13A9,9 0 0,0 12,22A9,9 0 0,0 3,13M5.44,15.44C7.35,16.15 8.85,17.65 9.56,19.56C7.65,18.85 6.15,17.35 5.44,15.44M12,22A9,9 0 0,0 21,13A9,9 0 0,0 12,22M14.42,19.57C15.11,17.64 16.64,16.11 18.57,15.42C17.86,17.34 16.34,18.86 14.42,19.57M12,14A6,6 0 0,0 18,8V3C17.26,3 16.53,3.12 15.84,3.39C15.29,3.62 14.8,3.96 14.39,4.39L12,2L9.61,4.39C9.2,3.96 8.71,3.62 8.16,3.39C7.47,3.12 6.74,3 6,3V8A6,6 0 0,0 12,14M8,5.61L9.57,7.26L12,4.83L14.43,7.26L16,5.61V8A4,4 0 0,1 12,12A4,4 0 0,1 8,8V5.61Z",.55,.55),ln("cactus","living","Cactus","صبّار","M14,16V21H10V18H9A3,3 0 0,1 6,15V12A1,1 0 0,1 7,11A1,1 0 0,1 8,12V15C8,15.56 8.45,16 9,16H10V6A2,2 0 0,1 12,4A2,2 0 0,1 14,6V14H15A1,1 0 0,0 16,13V11A1,1 0 0,1 17,10A1,1 0 0,1 18,11V13A3,3 0 0,1 15,16H14Z",.3,.3),ln("candle","living","Candles","شموع","M12.5,2C10.84,2 9.5,5.34 9.5,7A3,3 0 0,0 12.5,10A3,3 0 0,0 15.5,7C15.5,5.34 14.16,2 12.5,2M12.5,6.5A1,1 0 0,1 13.5,7.5A1,1 0 0,1 12.5,8.5A1,1 0 0,1 11.5,7.5A1,1 0 0,1 12.5,6.5M10,11A1,1 0 0,0 9,12V20H7A1,1 0 0,1 6,19V18A1,1 0 0,0 5,17A1,1 0 0,0 4,18V19A3,3 0 0,0 7,22H19A1,1 0 0,0 20,21A1,1 0 0,0 19,20H16V12A1,1 0 0,0 15,11H10Z",.25,.25,{domains:an,z:.3}),ln("pillar","structure","Column","عامود","M6,5H18A1,1 0 0,1 19,6A1,1 0 0,1 18,7H6A1,1 0 0,1 5,6A1,1 0 0,1 6,5M21,2V4H3V2H21M15,8H17V22H15V8M7,8H9V22H7V8M11,8H13V22H11V8Z",.4,.4),ln("stairs","structure","Stairs","درج",Ps,1,2.6),ln("bed_king","bedroom","King bed","تخت كبير","M20 10V7A2 2 0 0 0 18 5H6A2 2 0 0 0 4 7V10A2 2 0 0 0 2 12V17H3.33L4 19H5L5.67 17H18.33L19 19H20L20.67 17H22V12A2 2 0 0 0 20 10M13 7H18V10H13M6 7H11V10H6M20 15H4V12H20Z",2,2.2),ln("bed_double","bedroom","Double bed","تخت مزدوج",Ft,1.7,2.1),ln("bed_single","bedroom","Single bed","تخت مفرد",Zt,1,2),ln("bunk_bed","bedroom","Bunk bed","تخت طابقين","M1 2V23H3V21H21V23H23V7C23 4.79 21.21 3 19 3H10V8H3V2M6.5 2A2.5 2.5 0 0 0 4 4.5A2.5 2.5 0 0 0 6.5 7A2.5 2.5 0 0 0 9 4.5A2.5 2.5 0 0 0 6.5 2M3 11H21V13.56C20.41 13.21 19.73 13 19 13H10V18H3M6.5 12A2.5 2.5 0 0 0 4 14.5A2.5 2.5 0 0 0 6.5 17A2.5 2.5 0 0 0 9 14.5A2.5 2.5 0 0 0 6.5 12Z",1,2),ln("crib","bedroom","Crib","سرير بيبي",Et,.7,1.3),ln("nightstand","bedroom","Nightstand","كومودينا",pe,.45,.4),ln("dresser","bedroom","Dresser","تسريحة أدراج",pe,1.2,.5),ln("vanity","bedroom","Dressing table","تسريحة",Qe,1.1,.5),ln("wardrobe","bedroom","Wardrobe","خزانة",ei,1.4,.6),ln("wardrobe_big","bedroom","Big wardrobe","خزانة كبيرة",ti,2.4,.6),ln("clothes_rack","bedroom","Clothes rack","علّاقة تياب",Ve,1.2,.45),ln("shoe_rack","bedroom","Shoe rack","جزامة","M21.5,9V8H20.5L19.5,9H15L14,8H13L7,12H4A2,2 0 0,0 2,14V16H10L13,15H15V16H21.5V14C21.5,14 22,13 22,11.5C22,10 21.5,9 21.5,9Z",.9,.3),ln("bench","bedroom","Bench","مقعد",Dt,1.2,.4),ln("counter","kitchen","Kitchen counter","مطبخ",ie,2.4,.62),ln("counter_sink","kitchen","Counter with sink","مجلى",se,1.2,.62),ln("counter_corner","kitchen","Corner counter","زاوية مطبخ",ie,1.2,1.2),ln("wall_cabinets","kitchen","Wall cabinets","خزاين علوية",pe,2.4,.35,{z:.65}),ln("island","kitchen","Kitchen island","جزيرة مطبخ",ie,1.6,.9),ln("stove","kitchen","Stove","غاز",js,.75,.65,{domains:nn}),ln("oven_tall","kitchen","Oven tower","فرن عامودي",js,.65,.62,{domains:nn}),ln("microwave","kitchen","Microwave","ميكرويف","M4,5A2,2 0 0,0 2,7V17A2,2 0 0,0 4,19H20A2,2 0 0,0 22,17V7A2,2 0 0,0 20,5H4M4,7H16V17H4V7M19,7A1,1 0 0,1 20,8A1,1 0 0,1 19,9A1,1 0 0,1 18,8A1,1 0 0,1 19,7M13,9V15H15V9H13M19,11A1,1 0 0,1 20,12A1,1 0 0,1 19,13A1,1 0 0,1 18,12A1,1 0 0,1 19,11Z",.5,.4,{domains:nn,z:.62}),ln("toaster","kitchen","Toaster","توستر","M21 11A2 2 0 0 0 19 9H5A2 2 0 0 0 3 11H2V13H3V20H21V13H22V11M17 15A2 2 0 1 1 19 13A2 2 0 0 1 17 15M18 8H6C6.33 5.75 8.88 4 12 4S17.63 5.75 18 8Z",.28,.18,{domains:nn,z:.62}),ln("fridge","kitchen","Fridge","براد","M9,21V22H7V21A2,2 0 0,1 5,19V4A2,2 0 0,1 7,2H17A2,2 0 0,1 19,4V19A2,2 0 0,1 17,21V22H15V21H9M7,4V9H17V4H7M7,19H17V11H7V19M8,12H10V15H8V12M8,6H10V8H8V6Z",.75,.7),ln("fridge_double","kitchen","Double fridge","براد بابين","M17 2H7C5.9 2 5 2.9 5 4V19C5 20.11 5.9 21 7 21V22H9V21H15V22H17V21C18.11 21 19 20.11 19 19V4C19 2.9 18.11 2 17 2M17 19H7V4H17V19M10 15H8V10H10V15Z",.95,.75),ln("wine_fridge","kitchen","Wine fridge","براد نبيذ",He,.6,.6,{domains:nn}),ln("pantry","kitchen","Pantry cabinet","خزانة مونة",pe,.9,.6),ln("trash","kitchen","Trash bin","زبالة","M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z",.35,.35),ln("dining","kitchen","Dining table (6)","طاولة سفرة 6",Ts,1.8,1.6),ln("dining_4","kitchen","Dining table (4)","طاولة سفرة 4",Ts,1.3,1.4),ln("dining_table","kitchen","Dining table (no chairs)","طاولة سفرة بلا كراسي",Fs,1.6,.9),ln("table_round","kitchen","Round table","طاولة مدورة",Ts,1.4,1.4),ln("bar_counter","kitchen","Bar counter","بار",se,1.8,.5),ln("stool","kitchen","Bar stool","كرسي بار","M20 6C20 3.79 18.21 2 16 2H8C5.78 2 4 3.79 4 6V8H7L4 22H6L7.5 15H11V22H13V15H16.5L18 22H20L17 8H20V6M7.93 13L9 8H11V13H7.93M16.07 13H13V8H15L16.07 13Z",.4,.4),ln("chair","kitchen","Chair","كرسي",Ut,.5,.5),ln("toilet","bath","Toilet","تواليت",Bs,.42,.68),ln("basin","bath","Wash basin","مغسلة",fe,.7,.45),ln("vanity_double","bath","Double basin","مغسلة مزدوجة",fe,1.4,.5),ln("bathtub","bath","Bathtub","بانيو","M7 5C8.11 5 9 5.9 9 7S8.11 9 7 9 5 8.11 5 7 5.9 5 7 5M20 13V4.83C20 3.27 18.73 2 17.17 2C16.42 2 15.7 2.3 15.17 2.83L13.92 4.08C13.76 4.03 13.59 4 13.41 4C13 4 12.64 4.12 12.33 4.32L15.09 7.08C15.29 6.77 15.41 6.4 15.41 6C15.41 5.82 15.38 5.66 15.34 5.5L16.59 4.24C16.74 4.09 16.95 4 17.17 4C17.63 4 18 4.37 18 4.83V13H11.15C10.85 12.79 10.58 12.55 10.33 12.28L8.93 10.73C8.74 10.5 8.5 10.35 8.24 10.23C7.93 10.08 7.59 10 7.24 10C6 10 5 11 5 12.25V13H2V19C2 20.1 2.9 21 4 21C4 21.55 4.45 22 5 22H19C19.55 22 20 21.55 20 21C21.1 21 22 20.1 22 19V13H20M20 19H4V15H20V19Z",1.7,.78),ln("jacuzzi","bath","Jacuzzi","جاكوزي","M7 5C8.11 5 9 5.9 9 7S8.11 9 7 9 5 8.11 5 7 5.9 5 7 5M20 13V4.83C20 3.27 18.73 2 17.17 2C16.42 2 15.7 2.3 15.17 2.83L13.92 4.08C13.76 4.03 13.59 4 13.41 4C13 4 12.64 4.12 12.33 4.32L15.09 7.08C15.29 6.77 15.41 6.4 15.41 6C15.41 5.82 15.38 5.66 15.34 5.5L16.59 4.24C16.74 4.09 16.95 4 17.17 4C17.63 4 18 4.37 18 4.83V13H11.15C10.85 12.79 10.58 12.55 10.33 12.28L8.93 10.73C8.74 10.5 8.5 10.35 8.24 10.23C7.93 10.08 7.59 10 7.24 10C6 10 5 11 5 12.25V13H2V19C2 20.1 2.9 21 4 21C4 21.55 4.45 22 5 22H19C19.55 22 20 21.55 20 21C21.1 21 22 20.1 22 19V13H20Z",1.6,1.6,{domains:nn}),ln("shower","bath","Shower","دوش",_s,.95,.95),ln("mirror_wall","bath","Wall mirror","مراية حيط",Qe,.8,.04,{z:.45,domains:an}),ln("towel_rail","bath","Heated towel rail","منشفة مدفّاة",Me,.6,.1,{z:.3,domains:nn}),ln("laundry_basket","bath","Laundry basket","سلة غسيل","M22 9H17.21L12.83 2.44C12.64 2.16 12.32 2 12 2S11.36 2.16 11.17 2.45L6.79 9H2C1.45 9 1 9.45 1 10C1 10.09 1 10.18 1.04 10.27L3.58 19.54C3.81 20.38 4.58 21 5.5 21H18.5C19.42 21 20.19 20.38 20.43 19.54L22.97 10.27L23 10C23 9.45 22.55 9 22 9M12 4.8L14.8 9H9.2L12 4.8M18.5 19L5.5 19L3.31 11H20.7L18.5 19M12 13C10.9 13 10 13.9 10 15S10.9 17 12 17 14 16.1 14 15 13.1 13 12 13Z",.4,.4),ln("bath_mat","bath","Bath mat","دعّاسة",gs,.8,.5),ln("desk","office","Desk","مكتب",ne,1.3,.65),ln("desk_l","office","Corner desk","مكتب زاوية",ne,1.6,1.6),ln("office_chair","office","Office chair","كرسي مكتب",Ut,.6,.6),ln("monitor","office","Monitor","شاشة","M21,16H3V4H21M21,2H3C1.89,2 1,2.89 1,4V16A2,2 0 0,0 3,18H10V20H8V22H16V20H14V18H21A2,2 0 0,0 23,16V4C23,2.89 22.1,2 21,2Z",.6,.22,{domains:[...nn,...rn],z:.54}),ln("laptop","office","Laptop","لابتوب","M4,6H20V16H4M20,18A2,2 0 0,0 22,16V6C22,4.89 21.1,4 20,4H4C2.89,4 2,4.89 2,6V16A2,2 0 0,0 4,18H0V20H24V18H20Z",.35,.25,{domains:[...nn,"binary_sensor"],z:.54}),ln("printer","office","Printer","طابعة","M18,3H6V7H18M19,12A1,1 0 0,1 18,11A1,1 0 0,1 19,10A1,1 0 0,1 20,11A1,1 0 0,1 19,12M16,19H8V14H16M19,8H5A3,3 0 0,0 2,11V17H6V21H18V17H22V11A3,3 0 0,0 19,8Z",.45,.4,{domains:[...nn,"sensor"],z:.37}),ln("server_rack","office","Server rack","سيرفر",xs,.6,.8,{domains:nn}),ln("game_console","office","Game console","بلايستيشن","M6,9H8V11H10V13H8V15H6V13H4V11H6V9M18.5,9A1.5,1.5 0 0,1 20,10.5A1.5,1.5 0 0,1 18.5,12A1.5,1.5 0 0,1 17,10.5A1.5,1.5 0 0,1 18.5,9M15.5,12A1.5,1.5 0 0,1 17,13.5A1.5,1.5 0 0,1 15.5,15A1.5,1.5 0 0,1 14,13.5A1.5,1.5 0 0,1 15.5,12M17,5A7,7 0 0,1 24,12A7,7 0 0,1 17,19C15.04,19 13.27,18.2 12,16.9C10.73,18.2 8.96,19 7,19A7,7 0 0,1 0,12A7,7 0 0,1 7,5H17M7,7A5,5 0 0,0 2,12A5,5 0 0,0 7,17C8.64,17 10.09,16.21 11,15H13C13.91,16.21 15.36,17 17,17A5,5 0 0,0 22,12A5,5 0 0,0 17,7H7Z",.14,.26,{domains:[...nn,...rn],z:.3}),ln("filing_cabinet","office","Filing cabinet","خزانة ملفات",xe,.45,.6),ln("outdoor_sofa","outdoor","Outdoor sofa","كنباية برّا",Vs,2,.85),ln("lounger","outdoor","Sun lounger","شيزلونج",ms,.7,1.9),ln("outdoor_table","outdoor","Patio table","طاولة برّا",Ts,1.4,1.4),ln("parasol","outdoor","Parasol","شمسية","M21 19.57L19.57 21L13.13 14.56L14.56 13.13L21 19.57M13.12 3C10.54 3 7.96 4 6 5.95L5.97 5.96C2 9.91 2 16.32 5.97 20.27L20.27 5.96C18.3 4 15.71 3 13.12 3M6.14 17.27C5.4 16.03 5 14.61 5 13.12C5 12.19 5.16 11.3 5.46 10.45C5.65 12.36 6.35 14.24 7.53 15.89L6.14 17.27M9 14.43C7.63 12.38 7.12 9.93 7.6 7.6C8.18 7.5 8.76 7.42 9.35 7.42C11.15 7.42 12.9 7.97 14.43 9L9 14.43M10.45 5.46C11.3 5.16 12.19 5 13.12 5C14.61 5 16.03 5.4 17.27 6.14L15.88 7.53C14.23 6.35 12.36 5.65 10.45 5.46Z",2.2,2.2),ln("bbq","outdoor","Grill","شوّاية","M8.06,2C7.88,3.17 8.17,4.16 8.95,4.97C9.45,5.47 9.61,6.14 9.42,7H10.41C10.53,6.45 10.55,6 10.45,5.55C10.36,5.13 10.05,4.63 9.5,4.03C9.05,3.47 8.89,2.8 9.05,2H8.06M10.55,2C10.36,3.17 10.66,4.16 11.44,4.97C11.94,5.47 12.09,6.14 11.91,7H12.89C13,6.45 13.03,6 12.94,5.55C12.84,5.13 12.53,4.63 12,4.03C11.53,3.47 11.38,2.8 11.53,2H10.55M13.08,2C12.89,3.17 13.19,4.16 13.97,4.97C14.47,5.47 14.61,6.14 14.39,7H15.42C15.55,6.45 15.56,6 15.47,5.55C15.38,5.13 15.06,4.63 14.53,4.03C14.06,3.47 13.91,2.8 14.06,2H13.08M5,8C5,9.42 5.39,10.7 6.14,11.84C6.87,12.96 7.91,13.85 9.14,14.39L5.16,20.44C5.06,20.56 5,20.75 5,21C5,21.41 5.16,21.69 5.44,21.84C5.56,21.94 5.75,22 6,22C6.41,22 6.69,21.84 6.84,21.56L7.83,19.97H14.2C14.41,20.55 14.79,21.05 15.28,21.42C15.78,21.8 16.36,22 17,22C17.83,22 18.53,21.69 19.13,21.09C19.72,20.5 20,19.8 20,19C20,18.17 19.72,17.47 19.13,16.88C18.53,16.28 17.83,16 17,16C16.36,16 15.78,16.17 15.28,16.55C14.78,16.92 14.42,17.41 14.2,18H9.14L11.11,14.95C11.27,15 11.56,15 12,15C12.44,15 12.73,15 12.89,14.95L13.88,16.5C14.29,15.96 14.84,15.54 15.47,15.28L14.91,14.39C16.03,13.89 17,13 17.79,11.77C18.59,10.5 19,9.27 19,8H5M17,18C17.3,18 17.53,18.09 17.72,18.28C17.91,18.47 18,18.72 18,19C18,19.27 17.91,19.5 17.72,19.71C17.54,19.91 17.28,20 17,20C16.74,20 16.5,19.91 16.29,19.71C16.09,19.5 16,19.26 16,19C16,18.7 16.09,18.47 16.29,18.28C16.5,18.09 16.73,18 17,18Z",1,.6,{domains:nn}),ln("pool","outdoor","Pool","مسبح","M2,15C3.67,14.25 5.33,13.5 7,13.17V5A3,3 0 0,1 10,2C11.31,2 12.42,2.83 12.83,4H10A1,1 0 0,0 9,5V6H14V5A3,3 0 0,1 17,2C18.31,2 19.42,2.83 19.83,4H17A1,1 0 0,0 16,5V14.94C18,14.62 20,13 22,13V15C19.78,15 17.56,17 15.33,17C13.11,17 10.89,15 8.67,15C6.44,15 4.22,16 2,17V15M14,8H9V10H14V8M14,12H9V13C10.67,13.16 12.33,14.31 14,14.79V12M2,19C4.22,18 6.44,17 8.67,17C10.89,17 13.11,19 15.33,19C17.56,19 19.78,17 22,17V19C19.78,19 17.56,21 15.33,21C13.11,21 10.89,19 8.67,19C6.44,19 4.22,20 2,21V19Z",4,2.2,{domains:nn}),ln("tree","outdoor","Tree","شجرة","M11,21V16.74C10.53,16.91 10.03,17 9.5,17C7,17 5,15 5,12.5C5,11.23 5.5,10.09 6.36,9.27C6.13,8.73 6,8.13 6,7.5C6,5 8,3 10.5,3C12.06,3 13.44,3.8 14.25,5C14.33,5 14.41,5 14.5,5A5.5,5.5 0 0,1 20,10.5A5.5,5.5 0 0,1 14.5,16C14,16 13.5,15.93 13,15.79V21H11Z",1.6,1.6),ln("pine","outdoor","Pine tree","صنوبرة","M10,21V18H3L8,13H5L10,8H7L12,3L17,8H14L19,13H16L21,18H14V21H10Z",1.2,1.2),ln("hedge","outdoor","Hedge","سياج نبات","M10.5,3C8,3 6,5 6,7.5C6,8.11 6.13,8.71 6.37,9.27C5.5,10.12 5,11.28 5,12.5C5,15 7,17 9.5,17C10,17 10.5,16.89 11,16.72V21H13V15.77C13.5,15.91 14,16 14.5,16A5.5,5.5 0 0,0 20,10.5A5.5,5.5 0 0,0 14.5,5C14.41,5 14.33,5 14.24,5C13.41,3.76 12,3 10.5,3M10.5,5C11.82,5 12.91,6.03 13,7.35C13.46,7.12 14,7 14.5,7A3.5,3.5 0 0,1 18,10.5A3.5,3.5 0 0,1 14.5,14C13.54,14 12.63,13.61 11.96,12.91C11.76,14.12 10.72,15 9.5,15A2.5,2.5 0 0,1 7,12.5C7,11.12 7.8,10.54 9,9.79C8.2,8.76 8,8.16 8,7.5A2.5,2.5 0 0,1 10.5,5Z",2,.6),ln("flower_bed","outdoor","Flower bed","حوض ورد","M18.5,12A3.5,3.5 0 0,0 22,8.5A6.5,6.5 0 0,0 15.5,2A3.5,3.5 0 0,0 12,5.5A3.5,3.5 0 0,0 8.5,2A6.5,6.5 0 0,0 2,8.5A3.5,3.5 0 0,0 5.5,12A3.5,3.5 0 0,0 2,15.5A6.5,6.5 0 0,0 8.5,22A3.5,3.5 0 0,0 12,18.5A3.5,3.5 0 0,0 15.5,22A6.5,6.5 0 0,0 22,15.5A3.5,3.5 0 0,0 18.5,12M12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16M14.5,12A2.5,2.5 0 0,1 12,14.5A2.5,2.5 0 0,1 9.5,12A2.5,2.5 0 0,1 12,9.5A2.5,2.5 0 0,1 14.5,12Z",1.5,.6,{domains:["switch","valve"]}),ln("fence","outdoor","Fence","سور",be,2,.08),ln("car","outdoor","Car","سيارة","M5,11L6.5,6.5H17.5L19,11M17.5,16A1.5,1.5 0 0,1 16,14.5A1.5,1.5 0 0,1 17.5,13A1.5,1.5 0 0,1 19,14.5A1.5,1.5 0 0,1 17.5,16M6.5,16A1.5,1.5 0 0,1 5,14.5A1.5,1.5 0 0,1 6.5,13A1.5,1.5 0 0,1 8,14.5A1.5,1.5 0 0,1 6.5,16M18.92,6C18.72,5.42 18.16,5 17.5,5H6.5C5.84,5 5.28,5.42 5.08,6L3,12V20A1,1 0 0,0 4,21H5A1,1 0 0,0 6,20V19H18V20A1,1 0 0,0 19,21H20A1,1 0 0,0 21,20V12L18.92,6Z",1.9,4.4,{domains:["device_tracker","binary_sensor","sensor"]}),ln("bicycle","outdoor","Bicycle","بسكليت","M19 10C18.44 10 17.91 10.11 17.41 10.28L14.46 4.5H11V6H13.54L14.42 7.72L12 13.13L10.23 8.95C10.5 8.85 10.74 8.58 10.74 8.25C10.74 7.84 10.41 7.5 10 7.5H8C7.58 7.5 7.24 7.84 7.24 8.25S7.58 9 8 9H8.61L10.86 14.25H9.92C9.56 11.85 7.5 10 5 10C2.24 10 0 12.24 0 15S2.24 20 5 20C7.5 20 9.56 18.15 9.92 15.75H12.5L15.29 9.43L16.08 10.96C14.82 11.87 14 13.34 14 15C14 17.76 16.24 20 19 20S24 17.76 24 15 21.76 10 19 10M5 18.5C3.07 18.5 1.5 16.93 1.5 15S3.07 11.5 5 11.5C6.67 11.5 8.07 12.68 8.41 14.25H4V15.75H8.41C8.07 17.32 6.67 18.5 5 18.5M19 18.5C17.07 18.5 15.5 16.93 15.5 15C15.5 13.92 16 12.97 16.77 12.33L18.57 15.85L19.89 15.13L18.1 11.63C18.39 11.56 18.69 11.5 19 11.5C20.93 11.5 22.5 13.07 22.5 15S20.93 18.5 19 18.5Z",.6,1.7),ln("counter_plain","kitchen","Counter (plain)","مطبخ فاضي",ie,2.4,.62),ln("base_cabinet","kitchen","Base cabinet","خزانة سفلية",pe,.6,.62),ln("upper_cabinet","kitchen","Upper cabinet","خزانة علوية",pe,.8,.35,{z:.65}),ln("range_hood","kitchen","Range hood","شفاط",me,.9,.5,{domains:[...an,"fan"],z:.72}),ln("island_seats","kitchen","Island with stools","جزيرة مع كراسي",se,1.7,1.4),ln("breakfast_table","kitchen","Breakfast table (2)","طاولة فطور",Ts,.8,1.5),ln("bar_table","kitchen","Bar table","طاولة بار",Fs,.7,.7),ln("dining_bench","kitchen","Dining bench","مقعد سفرة",Dt,1.4,.4),ln("water_dispenser","kitchen","Water dispenser","براد مي","M12,20A6,6 0 0,1 6,14C6,10 12,3.25 12,3.25C12,3.25 18,10 18,14A6,6 0 0,1 12,20Z",.35,.35,{domains:nn}),ln("fruit_bowl","kitchen","Fruit bowl","صحن فواكه","M20,10C22,13 17,22 15,22C13,22 13,21 12,21C11,21 11,22 9,22C7,22 2,13 4,10C6,7 9,7 11,8V5C5.38,8.07 4.11,3.78 4.11,3.78C4.11,3.78 6.77,0.19 11,5V3H13V8C15,7 18,7 20,10Z",.3,.3,{z:.62}),ln("recliner","living","Recliner","كرسي استرخاء",Ms,.9,1.3),ln("chaise","living","Chaise longue","شيزلونج داخلي",ms,.7,1.6),ln("ottoman_round","living","Round ottoman","بوف مدور",fs,.6,.6),ln("floor_cushion","living","Floor cushion","مخدة أرضية","M8 3H16C18.76 3 21 5.24 21 8V16C21 18.76 18.76 21 16 21H8C5.24 21 3 18.76 3 16V8C3 5.24 5.24 3 8 3Z",.6,.6),ln("bookcase_tall","living","Tall bookcase","مكتبة طويلة",It,.9,.35),ln("vitrine","living","Glass cabinet","فترينة",pe,.9,.45,{domains:an}),ln("room_divider","living","Room divider","فاصل","M19,13H5V11H19V13M12,5A2,2 0 0,1 14,7A2,2 0 0,1 12,9A2,2 0 0,1 10,7A2,2 0 0,1 12,5M12,15A2,2 0 0,1 14,17A2,2 0 0,1 12,19A2,2 0 0,1 10,17A2,2 0 0,1 12,15Z",1.4,.2),ln("floor_vase","living","Floor vase","مزهرية",_e,.3,.3),ln("bar_cart","living","Bar cart","عربة بار",He,.7,.45),ln("massage_chair","living","Massage chair","كرسي مساج",Ms,.8,1.2),ln("rocking_chair","living","Rocking chair","كرسي هزاز",Ut,.7,.9),ln("mirror_round","living","Round mirror","مراية مدورة",Xe,.6,.04,{z:.45}),ln("rug_runner","living","Runner rug","سجادة طويلة",gs,2.5,.8),ln("record_player","living","Record player","جرامافون","M5,17.5A0.5,0.5 0 0,1 4.5,18H3.5A0.5,0.5 0 0,1 3,17.5V17H2A1,1 0 0,1 1,16V13A1,1 0 0,1 2,12H19V10H7L6,11V9A1,1 0 0,1 7,8H19V7H21V8A1,1 0 0,1 22,9V10H21V12H22A1,1 0 0,1 23,13V16A1,1 0 0,1 22,17H21V17.5A0.5,0.5 0 0,1 20.5,18H19.5A0.5,0.5 0 0,1 19,17.5V17H5V17.5M3,14V15H5V14H3M6,14V15H8V14H6M20.5,13.5A1,1 0 0,0 19.5,14.5A1,1 0 0,0 20.5,15.5A1,1 0 0,0 21.5,14.5A1,1 0 0,0 20.5,13.5Z",.45,.35,{domains:rn,z:.37}),ln("plant_hanging","living","Hanging plant","نبتة معلّقة",_e,.35,.35,{mount:"ceiling"}),ln("wardrobe_sliding","bedroom","Sliding wardrobe","خزانة سحّاب",ti,2,.65),ln("chest","bedroom","Chest / trunk","صندوق","M5,4H19A3,3 0 0,1 22,7V11H15V10H9V11H2V7A3,3 0 0,1 5,4M11,11H13V13H11V11M2,12H9V13L11,15H13L15,13V12H22V20H2V12Z",.9,.45),ln("toy_box","bedroom","Toy box","صندوق ألعاب","M19 6V5A2 2 0 0 0 17 3H15A2 2 0 0 0 13 5V6H11V5A2 2 0 0 0 9 3H7A2 2 0 0 0 5 5V6H3V20H21V6M19 18H5V8H19Z",.7,.4),ln("changing_table","bedroom","Changing table","طاولة غيار",Et,.9,.55),ln("kids_bed","bedroom","Kids bed","تخت ولاد",Zt,.9,1.7),ln("nightstand_round","bedroom","Round side table","كومودينا مدورة",Fs,.45,.45),ln("washer_dryer","bath","Washer-dryer stack","غسالة ونشافة",si,.6,.62,{domains:[...nn,"sensor","binary_sensor"]}),ln("bidet","bath","Bidet","شطّاف",Bs,.38,.55),ln("bath_cabinet","bath","Tall bath cabinet","خزانة حمام",pe,.4,.35),ln("standing_desk","office","Standing desk","مكتب واقف",ne,1.4,.7),ln("whiteboard","office","Whiteboard","لوح أبيض","M9.75 20.85C11.53 20.15 11.14 18.22 10.24 17C9.35 15.75 8.12 14.89 6.88 14.06C6 13.5 5.19 12.8 4.54 12C4.26 11.67 3.69 11.06 4.27 10.94C4.86 10.82 5.88 11.4 6.4 11.62C7.31 12 8.21 12.44 9.05 12.96L10.06 11.26C8.5 10.23 6.5 9.32 4.64 9.05C3.58 8.89 2.46 9.11 2.1 10.26C1.78 11.25 2.29 12.25 2.87 13.03C4.24 14.86 6.37 15.74 7.96 17.32C8.3 17.65 8.71 18.04 8.91 18.5C9.12 18.94 9.07 18.97 8.6 18.97C7.36 18.97 5.81 18 4.8 17.36L3.79 19.06C5.32 20 7.88 21.47 9.75 20.85M20.84 5.25C21.06 5.03 21.06 4.67 20.84 4.46L19.54 3.16C19.33 2.95 18.97 2.95 18.76 3.16L17.74 4.18L19.82 6.26M11 10.92V13H13.08L19.23 6.85L17.15 4.77L11 10.92Z",1.2,.05,{z:.35}),ln("meeting_table","office","Meeting table","طاولة اجتماعات",Ts,2.2,2.4),ln("office_cabinet","office","Office cabinet","خزانة مكتب",xe,.8,.45),ln("bookshelf_ladder","office","Ladder shelf","رف سلّم",It,.8,.45),ln("garden_bench","outdoor","Garden bench","مقعد حديقة",Dt,1.4,.55),ln("fire_pit","outdoor","Fire pit","موقد نار",ve,1,1,{domains:[...nn,...an]}),ln("outdoor_heater","outdoor","Patio heater","دفاية برّا",Me,.5,.5,{domains:nn}),ln("lamp_post","outdoor","Lamp post","عامود ضو","M14 3L13 1H11L10 3L5 6H7L8 14L10 16L10.5 17H9V23H15V17H13.5L14 16L16 14L17 6H19L14 3M14.16 13H9.84L9 6H15L14.16 13Z",.3,.3,{domains:an}),ln("wall_light_out","outdoor","Outdoor wall light","ضو حيط برّا","M11,4L7,13H19L15,4H11M4,14V22H6V19H14V14H12V17H6V14H4Z",.15,.12,{domains:an,z:.6}),ln("gate","outdoor","Gate","بوابة","M9 6V11H7V7H5V11H3V9H1V21H3V19H5V21H7V19H9V21H11V19H13V21H15V19H17V21H19V19H21V21H23V9H21V11H19V7H17V11H15V6H13V11H11V6H9M3 13H5V17H3V13M7 13H9V17H7V13M11 13H13V17H11V13M15 13H17V17H15V13M19 13H21V17H19V13Z",2.2,.15,{domains:["cover","switch","lock"]}),ln("trampoline","outdoor","Trampoline","ترامبولين",Qt,2.4,2.4),ln("garden_swing","outdoor","Garden swing","مرجوحة",ms,1.9,1.2),ln("kids_slide","outdoor","Kids slide","زحليطة","M14.83 15.45C14.47 14.9 14.18 14.39 13.91 13.92C12.74 11.91 11.79 10.55 9 10.13V5.5C9 3.57 7.43 2 5.5 2S2 3.57 2 5.5V22H4V20H7V22H9V12.16C10.76 12.5 11.29 13.39 12.17 14.92C12.46 15.43 12.78 15.97 13.17 16.56C15.41 19.92 17.67 22 22 22V20C18.53 20 16.8 18.4 14.83 15.45M5.5 4C6.33 4 7 4.67 7 5.5V10H4V5.5C4 4.67 4.67 4 5.5 4M4 18V16H7V18H4M7 14H4V12H7V14Z",.6,2.2),ln("sunbed_double","outdoor","Double sunbed","سرير شمس",Ft,1.6,2),ln("planter","outdoor","Planter box","حوض زرع",_e,1,.4),ln("shed","outdoor","Garden shed","مخزن حديقة",Se,2,1.6),ln("dog_house","outdoor","Dog house","بيت كلب",le,.8,1),ln("mailbox","outdoor","Mailbox","صندوق بريد","M17,4H7A5,5 0 0,0 2,9V20H20A2,2 0 0,0 22,18V9A5,5 0 0,0 17,4M10,18H4V9A3,3 0 0,1 7,6A3,3 0 0,1 10,9V18M20,18H12V9C12,7.92 11.65,6.86 11,6H17A3,3 0 0,1 20,9V18M13,11V13H17V15H19V11H13M9,11H5V9H9V11Z",.3,.45),ln("motorcycle","outdoor","Motorcycle","موتور","M17.42,10L13.41,6H9V8H12.59L14.59,10H6.5C4,10 2,12 2,14.5C2,17 4,19 6.5,19C8.72,19 10.56,17.38 10.92,15.27L13.04,14C13,14.17 13,14.33 13,14.5C13,17 15,19 17.5,19C20,19 22,17 22,14.5C22,12 20,10 17.5,10M8.84,15.26C8.5,16.27 7.58,17 6.47,17C5.09,17 3.97,15.88 3.97,14.5C3.97,13.12 5.09,12 6.47,12C7.59,12 8.5,12.74 8.84,13.75H6V15.25L8.84,15.26M17.47,17C16.09,17 14.97,15.88 14.97,14.5C14.97,13.12 16.09,12 17.47,12A2.5,2.5 0 0,1 19.97,14.5A2.5,2.5 0 0,1 17.47,17Z",.6,2),ln("spiral_stairs","structure","Spiral stairs","درج حلزوني",Ps,1.6,1.6),ln("railing","structure","Railing","درابزين",be,2,.06),ln("glass_wall","structure","Glass partition","حيط زجاج",li,2,.05),ln("column_square","structure","Square column","عامود مربع",zs,.4,.4),ln("built_in_shelves","structure","Built-in shelves","رفوف بالحيط",It,1.6,.35),ln("dishwasher","kitchen","Dishwasher","جلاية",re,.6,.58,{domains:[...nn,"binary_sensor","sensor"]}),ln("kettle","kitchen","Kettle","غلاية",je,.18,.18,{domains:nn,z:.9}),ln("open_shelves","kitchen","Open shelves","رفوف مفتوحة",It,1.2,.26,{z:.9}),ln("spice_rack","kitchen","Spice rack","رف بهارات","M7 16C7 16.55 6.55 17 6 17S5 16.55 5 16C5 15.45 5.45 15 6 15S7 15.45 7 16M9 16C8.45 16 8 16.45 8 17S8.45 18 9 18 10 17.55 10 17 9.55 16 9 16M4 18C3.45 18 3 18.45 3 19S3.45 20 4 20 5 19.55 5 19 4.55 18 4 18M7 19C6.45 19 6 19.45 6 20S6.45 21 7 21 8 20.55 8 20 7.55 19 7 19M15.33 2.72L9.8 9.65L13.34 13.19L20.28 7.67C21.18 6.91 21.25 5.54 20.41 4.7L18.3 2.59C17.46 1.75 16.09 1.82 15.33 2.72M8.39 12.5L10.5 14.6C10.9 15 11.54 15 11.93 14.6L12.63 13.9L9.1 10.36L8.39 11.07C8 11.46 8 12.09 8.39 12.5Z",.5,.1,{z:1}),ln("kitchen_cart","kitchen","Kitchen cart","عرباية مطبخ","M17,18C15.89,18 15,18.89 15,20A2,2 0 0,0 17,22A2,2 0 0,0 19,20C19,18.89 18.1,18 17,18M1,2V4H3L6.6,11.59L5.24,14.04C5.09,14.32 5,14.65 5,15A2,2 0 0,0 7,17H19V15H7.42A0.25,0.25 0 0,1 7.17,14.75C7.17,14.7 7.18,14.66 7.2,14.63L8.1,13H15.55C16.3,13 16.96,12.58 17.3,11.97L20.88,5.5C20.95,5.34 21,5.17 21,5A1,1 0 0,0 20,4H5.21L4.27,2M7,18C5.89,18 5,18.89 5,20A2,2 0 0,0 7,22A2,2 0 0,0 9,20C9,18.89 8.1,18 7,18Z",.6,.4),ln("dish_rack","kitchen","Dish rack","ناشفة صحون","M15 0L14.38 1.37L13 2L14.38 2.63L15 4L15.63 2.63L17 2L15.63 1.37L15 0M10.5 2L9.41 4.41L7 5.5L9.41 6.59L10.5 9L11.6 6.59L14 5.5L11.6 4.41L10.5 2M18.89 5.14C17.56 5.06 16.04 5.65 14.84 6.84C13.25 8.43 12.75 10.58 13.46 12.11L3.7 21.87L5.11 23.28L12 16.41L18.88 23.29L20.29 21.88L13.41 15L14.88 13.53C16.41 14.24 18.56 13.74 20.15 12.15C22.06 10.24 22.43 7.5 20.96 6.03C20.41 5.5 19.68 5.19 18.89 5.14M3.91 5.5C2.35 7.06 2.35 9.59 3.91 11.16L8.1 15.34L10.93 12.5L3.91 5.5Z",.45,.32,{z:.9}),ln("shower_glass","bath","Glass shower","دوش زجاج",_s,1,1),ln("toilet_wall","bath","Wall-hung toilet","تواليت معلّق",Bs,.5,.6),ln("towel_shelf","bath","Towel shelf","رف مناشف",Ve,.5,.3),ln("dryer","bath","Tumble dryer","نشّافة غسيل",qs,.6,.6,{domains:[...nn,"sensor"]}),ln("kids_desk","bedroom","Kids' desk","طاولة دراسة صغيرة",ne,.9,.85),ln("play_tent","bedroom","Play tent","خيمة لعب","M4,6C4,7.19 4.39,8.27 5,9A3,3 0 0,1 2,6A3,3 0 0,1 5,3C4.39,3.73 4,4.81 4,6M2,21V19H4.76L12,4.78L19.24,19H22V21H2M12,9.19L7,19H17L12,9.19Z",1,1),ln("bean_bag","bedroom","Bean bag","بين باغ",Ls,.8,.8),ln("floor_mirror","bedroom","Floor mirror","مراية واقفة",Xe,.5,.3),ln("kids_bookshelf","bedroom","Kids' bookshelf","مكتبة ولاد",It,.9,.3),ln("rocking_horse","bedroom","Rocking horse","حصان هزاز","M20 8V16L17 17L13.91 11.5C13.65 11.04 12.92 11.27 13 11.81L14 21L4 17L5.15 8.94C5.64 5.53 8.56 3 12 3H20L18.42 5.37C19.36 5.88 20 6.86 20 8Z",.9,.35),ln("nursing_chair","bedroom","Nursing chair","كرسي رضاعة",bs,.75,.75),ln("pouf","bedroom","Pouf","بوف",Qt,.6,.6),ln("tv_77","gaming",'TV 77"',"تلفزيون 77 إنش",Zs,1.72,.1,{domains:[...rn,...nn]}),ln("tv_backlight","gaming",'Light behind a 77" TV',"ضو ورا تلفزيون 77",Ds,1.72,.04,{domains:an}),ln("tv_bench","gaming","TV bench","طاولة تلفزيون",pe,1.7,.4),ln("triangle_panels","gaming","Triangle light panels","مثلثات إضاءة","M12,2L1,21H23M12,6L19.53,19H4.47",1.15,.04,{domains:an}),ln("hexagon_panels","gaming","Hexagon light panels","سداسيات إضاءة",Le,.95,.04,{domains:an}),ln("controller_wall","gaming","Controller wall on wood","حيط كنترولرات عالخشب",ee,1.05,.1,{domains:an}),ln("figure_shelf","gaming","Figure shelf with light","رف مجسّمات مضوّي",Pe,1.9,.26,{domains:an}),ln("figure_corner","gaming","Corner figure shelves","رفوف مجسّمات بالزاوية",Pe,.64,.64,{domains:an}),ln("figure_cabinet","gaming","Figure cabinet","فترينة مجسّمات",ei,.43,.37,{domains:an}),ln("gaming_desk_l","gaming","Gaming desk for two (L)","مكتب ألعاب لشخصين (L)",ne,2.46,3.1,{domains:an}),ln("gaming_chair","gaming","Gaming chair","كرسي ألعاب",bs,.68,.68),ln("sofa_lounge","gaming","Lounge sofa (L)","كنبة استرخاء (L)",Vs,2.3,1.6),ln("sliding_glass","gaming","Sliding glass entrance","مدخل زجاج سحّاب","M10 13H8V11H10V13M16 11H14V13H16V11M21 19V21H3V19H4V5C4 3.9 4.9 3 6 3H18C19.1 3 20 3.9 20 5V19H21M11 5H6V19H11V5M18 5H13V19H18V5Z",3.64,.12,{domains:["binary_sensor","cover"]}),ln("ceiling_line_l","gaming","Ceiling light line (L)","خط ضو بالسقف (L)",Fe,4,2,{domains:an,mount:"ceiling"}),ln("assistant_screen","gaming","Voice assistant screen","شاشة مساعد صوتي","M7.5,4A5.5,5.5 0 0,0 2,9.5C2,10 2.09,10.5 2.22,11H6.3L7.57,7.63C7.87,6.83 9.05,6.75 9.43,7.63L11.5,13L12.09,11.58C12.22,11.25 12.57,11 13,11H21.78C21.91,10.5 22,10 22,9.5A5.5,5.5 0 0,0 16.5,4C14.64,4 13,4.93 12,6.34C11,4.93 9.36,4 7.5,4V4M3,12.5A1,1 0 0,0 2,13.5A1,1 0 0,0 3,14.5H5.44L11,20C12,20.9 12,20.9 13,20L18.56,14.5H21A1,1 0 0,0 22,13.5A1,1 0 0,0 21,12.5H13.4L12.47,14.8C12.07,15.81 10.92,15.67 10.55,14.83L8.5,9.5L7.54,11.83C7.39,12.21 7.05,12.5 6.6,12.5H3Z",.13,.1,{domains:[...rn,"assist_satellite"],z:.5})],dn=[{key:"smart",name:{en:"Smart",ar:"ذكية"}},{key:"living",name:{en:"Living",ar:"صالة"}},{key:"bedroom",name:{en:"Bedroom",ar:"نوم"}},{key:"kitchen",name:{en:"Kitchen",ar:"مطبخ"}},{key:"bath",name:{en:"Bath",ar:"حمام"}},{key:"office",name:{en:"Office",ar:"مكتب"}},{key:"gaming",name:{en:"Gaming",ar:"ألعاب"}},{key:"outdoor",name:{en:"Outdoor",ar:"برّا"}},{key:"structure",name:{en:"Structure",ar:"بناء"}}],pn=t=>cn.find(e=>e.type===t),hn=(t,e)=>e??pn(t)?.z??0,un=["tv_unit","tv_wall","monitor"],gn=[{id:"oak",name:{en:"Oak",ar:"سنديان"},pattern:"planks",metres:2.4,color:"#c9a37b",roughness:.75},{id:"oak_light",name:{en:"Light oak",ar:"خشب فاتح"},pattern:"planks",metres:2.4,color:"#dfc7a6",roughness:.75},{id:"walnut",name:{en:"Walnut",ar:"جوز غامق"},pattern:"planks",metres:2.4,color:"#7b583b",roughness:.7},{id:"herringbone",name:{en:"Herringbone",ar:"باركيه سمكة"},pattern:"herringbone",metres:1.6,color:"#bf9670",roughness:.7},{id:"tile",name:{en:"Stone tiles",ar:"بلاط حجر"},pattern:"tiles",metres:1.2,color:"#e4e0d9",roughness:.55},{id:"marble",name:{en:"Marble",ar:"رخام"},pattern:"marble",metres:2.4,color:"#efece8",roughness:.22},{id:"concrete",name:{en:"Polished concrete",ar:"باطون مصقول"},pattern:"concrete",metres:3,color:"#a8a5a0",roughness:.6},{id:"carpet",name:{en:"Carpet",ar:"موكيت"},pattern:"carpet",metres:1,color:"#b4aa9d",roughness:.98}],mn=/kitchen|bath|wc|toilet|laundry|shower|hall|entrance|corridor|balcony|terrace|garage|مطبخ|حمام|تواليت|ممر|مدخل|هول|بلكون|تراس|كراج/i;function fn(t,e=""){const s="wood"===t?"oak":t;return gn.find(t=>t.id===s)??gn.find(t=>t.id===(mn.test(e)?"tile":"oak"))}function bn(t){const e=t.find(t=>!t.sprite);return e?.linked?e:t[0]}function xn(t){const e=Math.min(1,Math.max(0,(t-16)/14));return`hsl(${Math.round(215*(1-e))}, 75%, 62%)`}function vn(t,e,s){const i=t.pts??[{x:t.x,y:t.y},{x:t.x+t.w,y:t.y},{x:t.x+t.w,y:t.y+t.h},{x:t.x,y:t.y+t.h}];let o=!1;for(let a=0,n=i.length-1;a<i.length;n=a++){const t=i[n],r=i[a],l=(e-t.x)*(r.y-t.y)-(s-t.y)*(r.x-t.x);if(Math.abs(l)<1e-7&&e>=Math.min(t.x,r.x)-1e-7&&e<=Math.max(t.x,r.x)+1e-7&&s>=Math.min(t.y,r.y)-1e-7&&s<=Math.max(t.y,r.y)+1e-7)return!0;t.y>s!=r.y>s&&e<(r.x-t.x)*(s-t.y)/(r.y-t.y)+t.x&&(o=!o)}return o}function yn(t){if(!t||"object"!=typeof t)return!1;const e=t;return[e.x,e.y,e.zoom,e.azimuth,e.elevation].every(Number.isFinite)&&Math.abs(e.x)<1e5&&Math.abs(e.y)<1e5&&e.zoom>=.6&&e.zoom<=5&&e.elevation>=0&&e.elevation<=90}const $n=.25,wn=.12,_n=1.05,kn=.9,Cn=(t,e=.25)=>Math.round(t/e)*e,Hn=t=>t.pts&&t.pts.length>=3?t.pts:[{x:t.x,y:t.y},{x:t.x+t.w,y:t.y},{x:t.x+t.w,y:t.y+t.h},{x:t.x,y:t.y+t.h}];function Vn(t){const e=t.map(t=>t.x),s=t.map(t=>t.y),i=Math.min(...e),o=Math.min(...s);return{x:i,y:o,w:Math.max(...e)-i,h:Math.max(...s)-o}}const Mn=(t,e)=>({...t,pts:e,...Vn(e)});function Ln(t,e,s){let i=!1;for(let o=0,a=t.length-1;o<t.length;a=o++){const n=t[o],r=t[a];n.y>s!=r.y>s&&e<(r.x-n.x)*(s-n.y)/(r.y-n.y)+n.x&&(i=!i)}return i}function An(t){const e=Hn(t),s=function(t){let e=0,s=0,i=0;for(let o=0,a=t.length-1;o<t.length;a=o++){const n=t[a].x*t[o].y-t[o].x*t[a].y;e+=n,s+=(t[a].x+t[o].x)*n,i+=(t[a].y+t[o].y)*n}return Math.abs(e)<1e-9?{x:t[0].x,y:t[0].y}:{x:s/(3*e),y:i/(3*e)}}(e);if(Ln(e,s.x,s.y))return s;let i=s,o=1/0;for(let a=t.x+.25;a<t.x+t.w;a+=.25)for(let n=t.y+.25;n<t.y+t.h;n+=.25){if(!Ln(e,a,n))continue;const t=(a-s.x)**2+(n-s.y)**2;t<o&&(o=t,i={x:a,y:n})}return i}const Sn=(t,e,s)=>[...t.rooms].reverse().find(t=>Ln(Hn(t),e,s));function zn(t){const e=[...t.rooms.flatMap(Hn),...(t.walls??[]).flatMap(t=>[{x:t.x1,y:t.y1},{x:t.x2,y:t.y2}])];return e.length?Vn(e):{x:0,y:0,w:10,h:8}}const Pn=1e-6;const On=(t,e,s)=>t.dx*e+t.dy*s,En=(t,e,s)=>-t.dy*e+t.dx*s-t.c,jn=(t,e)=>({x:t.dx*e-t.dy*t.c,y:t.dy*e+t.dx*t.c});function Tn(t){const e=[...t].sort((t,e)=>t[0]-e[0]),s=[];for(const[i,o]of e){const t=s[s.length-1];t&&i<=t[1]+Pn?t[1]=Math.max(t[1],o):s.push([i,o])}return s}function Fn(t,e){let s=t;for(const[i,o]of e){const t=[];for(const[e,a]of s)o<=e||i>=a?t.push([e,a]):(i>e+Pn&&t.push([e,i]),o<a-Pn&&t.push([o,a]));s=t}return s.filter(([t,e])=>e-t>.05)}function Zn(t){return void 0!==t.x&&void 0!==t.y?{x:t.x,y:t.y,angle:(t.angle??0)*Math.PI/180}:"v"===t.axis?{x:t.line??0,y:t.at??0,angle:Math.PI/2}:{x:t.at??0,y:t.line??0,angle:0}}function Dn(t){const e=new Map,s=(t,s,i,o)=>{if(Math.hypot(i-t,o-s)<.01)return;const a=function(t,e,s,i){let o=Math.atan2(i-e,s-t);o<0&&(o+=Math.PI),o>=Math.PI-1e-4&&(o-=Math.PI);const a=Math.cos(o),n=Math.sin(o),r=-n*t+a*e;return{a:o,dx:a,dy:n,c:r,key:`${Math.round(2e3*o)}:${Math.round(100*r)}`}}(t,s,i,o),n=e.get(a.key)??{line:a,parts:[],breaks:[]},r=On(a,t,s),l=On(a,i,o);n.parts.push([Math.min(r,l),Math.max(r,l)]),e.set(a.key,n)};for(const o of t.rooms){const t=Hn(o);t.forEach((e,i)=>{const o=t[(i+1)%t.length];s(e.x,e.y,o.x,o.y)})}for(const o of t.walls??[])s(o.x1,o.y1,o.x2,o.y2);const i=[...t.rooms.flatMap(Hn),...(t.walls??[]).flatMap(t=>[{x:t.x1,y:t.y1},{x:t.x2,y:t.y2}])];for(const o of e.values()){const t=i.filter(t=>Math.abs(En(o.line,t.x,t.y))<.02).map(t=>On(o.line,t.x,t.y));o.breaks=[...new Set(t.map(t=>Math.round(1e3*t)/1e3))].sort((t,e)=>t-e)}return e}function Rn(t,e,s=!1){const i=[];for(const o of t.doors){if(s&&!o.open)continue;const t=Zn(o);let a=t.angle%Math.PI;a<0&&(a+=Math.PI);if(Math.min(Math.abs(a-e.a),Math.PI-Math.abs(a-e.a))>.01||Math.abs(En(e,t.x,t.y))>.03)continue;const n=On(e,t.x,t.y);i.push([n-o.width/2,n+o.width/2])}if(!s)for(const o of t.furniture??[]){const t=In[o.type];if(!t)continue;let s=(o.rot??0)*Math.PI/180%Math.PI;s<0&&(s+=Math.PI);if(Math.min(Math.abs(s-e.a),Math.PI-Math.abs(s-e.a))>.17||Math.abs(En(e,o.x,o.y))>.2)continue;const a=t*(o.scale??1)*(o.stretch??1)/2,n=On(e,o.x,o.y);i.push([n-a,n+a])}return i}const In={door_smart:.95,garage_door:2.6};function Nn(t){const e=[];for(const{line:s,parts:i}of Dn(t).values())for(const[o,a]of Fn(Tn(i),Rn(t,s))){const t=jn(s,o),i=jn(s,a);e.push({x1:t.x,y1:t.y,x2:i.x,y2:i.y,angle:s.a})}return e}function Wn(t,e,s,i=.4){let o;for(const{line:r,parts:l,breaks:c}of Dn(t).values()){const t=Math.abs(En(r,e,s));if(t>i||o&&t>=o.d)continue;const a=On(r,e,s),n=Tn(l).find(([t,e])=>a>=t-.05&&a<=e+.05);if(!n)continue;const d=Math.max(n[0],...c.filter(t=>t<=a+1e-6)),p=Math.min(n[1],...c.filter(t=>t>=a-1e-6)),h=jn(r,(d+p)/2),u=jn(r,Math.min(Math.max(a,d),p));let g;if(p-d>=1){const t=Math.min(p-.45,Math.max(d+.45,Cn(a,.05)));g=jn(r,t)}o={x:u.x,y:u.y,angle:180*r.a/Math.PI,piece:{x:h.x,y:h.y,width:p-d},door:g,d:t}}if(!o)return;const{d:a,...n}=o;return n}function Bn(t,e){const s=Zn(t),i=Hn(e);return i.some((t,e)=>{const o=i[(e+1)%i.length],a=Math.hypot(o.x-t.x,o.y-t.y);if(a<.01)return!1;const n=((s.x-t.x)*(o.x-t.x)+(s.y-t.y)*(o.y-t.y))/(a*a);if(n<-.05||n>1.05)return!1;const r=t.x+n*(o.x-t.x),l=t.y+n*(o.y-t.y);return Math.hypot(s.x-r,s.y-l)<.05})}function Un(t,e,s=.3){const i=e.flatMap(Hn),o=i.map(t=>t.x),a=i.map(t=>t.y),n=(t,e)=>{let i=Cn(t),o=s;for(const s of e){const e=Math.abs(s-t);e<o&&(o=e,i=s)}return i},r=n(t.x,o),l=n(t.y,a),c=n(t.x+t.w,o),d=n(t.y+t.h,a);return{...t,x:r,y:l,w:Math.max(1,c-r),h:Math.max(1,d-l)}}function qn(t,e,s,i=.3,o=.05){let a={x:Cn(e,o),y:Cn(s,o)},n=i;const r=[...t.rooms.flatMap(Hn),...(t.walls??[]).flatMap(t=>[{x:t.x1,y:t.y1},{x:t.x2,y:t.y2}])];for(const l of r){const t=Math.hypot(l.x-e,l.y-s);t<n&&(n=t,a={x:l.x,y:l.y})}return a}function Kn(t,e,s=0){if(!e)return[];const i=Hn(t),o={x:t.x,y:t.y+s,w:t.w,h:t.h-s};for(let n=1;n<6;n++){const t=Math.max(1,Math.round(Math.sqrt(e*o.w/Math.max(.1,o.h))*n)),s=Math.max(1,Math.ceil(e*n*n/t)),a=[];for(let e=0;e<s;e++)for(let n=0;n<t;n++){const r=o.x+(n+.5)/t*o.w,l=o.y+(e+.5)/s*o.h;Ln(i,r,l)&&a.push({x:r,y:l})}if(a.length>=e){const t=a.length/e;return Array.from({length:e},(e,s)=>a[Math.floor(s*t)])}}const a=An(t);return Array.from({length:e},()=>a)}const Yn=["door","window","garage_door","opening"],Gn=["light","switch","fan","media_player","vacuum","cover","lock","climate","humidifier"];function Xn(t){if(Array.isArray(t.rgb_color))return t.rgb_color;const e=t.color_temp_kelvin;if(e){const t=Math.min(1,Math.max(0,(e-2200)/4300));return[255,Math.round(196+50*t),Math.round(140+110*t)]}return[255,214,160]}function Qn(t,e,s,i){if(!i||!t.areas?.[i])return{roomId:s,occupied:!1,open:!1};const o=Li(t,i,e.rooms[i]?.hidden),a=zi(t,i,e.rooms[i]);let n;for(const f of o.filter(t=>"light"===yi(t))){const e=t.states[f];if(!_i(e))continue;const s="number"==typeof e.attributes.brightness?e.attributes.brightness/255:1;(!n||s>n.level)&&(n={rgb:Xn(e.attributes),level:s})}const r=a.climate?t.states[a.climate]:void 0,l=r?.attributes.hvac_action,c=r?.state,d="cooling"===l||!l&&"cool"===c?"cool":"heating"===l||!l&&"heat"===c?"heat":void 0,p=o.some(e=>"binary_sensor"===yi(e)&&Yn.includes(t.states[e]?.attributes.device_class)&&"on"===t.states[e].state),h=e.rooms[i]?.temperature??o.find(e=>"sensor"===yi(e)&&"temperature"===t.states[e]?.attributes.device_class),u=h?t.states[h]:void 0,g=(void 0!==Ci(u)?u?.attributes.unit_of_measurement:r?.attributes.temperature_unit)??t.config?.unit_system?.temperature,m="number"==typeof a.temperature&&Number.isFinite(a.temperature)?"°C"===g||"C"===g?a.temperature:"°F"===g||"F"===g?5*(a.temperature-32)/9:void 0:void 0;return{roomId:s,light:n,climate:d,temperature:a.temperature,temperatureC:m,occupied:!!a.occupied,people:a.people,open:p}}function Jn(t,e,s){const i=[],o=e.plan.hidden;for(const a of s.rooms){if(!a.area||!t.areas?.[a.area])continue;const n=Li(t,a.area,e.rooms[a.area]?.hidden).filter(t=>Gn.includes(yi(t))&&!o.includes(t)),r=n.filter(t=>e.plan.devices[t]?.floor!==s.id),l=Math.min(.8,.25*a.h),c=Kn(a,r.length,l);r.forEach((t,e)=>i.push({id:t,...c[e],roomId:a.id}));for(const t of n){const o=e.plan.devices[t];o?.floor===s.id&&i.push({id:t,x:o.x,y:o.y,roomId:a.id})}}return i}function tr(t,e,s,i){const o=e.split(".")[1],a=`${s}.${o}${i}`;if(t.states[a])return a;const n=t.entities?.[e]?.device_id;return n?Object.values(t.entities??{}).find(t=>t.device_id===n&&t.entity_id.startsWith(`${s}.`)&&t.entity_id.endsWith(i))?.entity_id:void 0}function er(t,e,s){const i=function(t,e){return(e.settings.family?.length?e.settings.family:Object.keys(t.states).filter(t=>t.startsWith("person."))).some(e=>"home"===t.states[e]?.state)}(t,s),o=[];for(const a of e.furniture??[]){if("camera"!==a.type||!a.entity)continue;const s="camera"===yi(a.entity)?a.entity:void 0,n=s?tr(t,s,"binary_sensor","_person_occupancy"):a.entity,r=n?t.states[n]:void 0;if("on"!==r?.state)continue;const l=e.rooms.find(t=>Ln(Hn(t),a.x,a.y));if(l&&i)continue;const c=s?tr(t,s,"image","_person"):void 0;o.push({id:a.id,camera:s,roomId:l?.id,x:a.x,y:a.y,image:c?t.states[c]?.attributes.entity_picture:void 0,since:r.last_changed})}return o}var sr=Object.defineProperty,ir=Object.getOwnPropertyDescriptor,or=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?ir(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&sr(e,s,a),a};function ar(t){t.showSheet({title:t.t("edit_plan"),icon:es,wide:!0,render:t=>B`<sn-plan-editor .ctx=${t}></sn-plan-editor>`})}const nr=t=>!!t?.locked,rr=t=>t?.label,lr=t=>t.map(t=>`${t.x},${t.y}`).join(" ");let cr=class extends dt{constructor(){super(...arguments),this.tool="room",this.uploading=!1,this.photoBusy=!1,this.category="smart",this.search="",this.shapePts=[],this.live={},this.selectedFurnIds=[],this.multiSelect=!1,this.gridSnap=!0,this.measurePoints=[],this.undoStack=[],this.redoStack=[],this.historyKey=t=>{this.isConnected&&(t.ctrlKey||t.metaKey)&&(t.composedPath().some(t=>t instanceof HTMLElement&&(t.matches("input,textarea,select")||t.isContentEditable))||"z"!==t.key.toLowerCase()&&"y"!==t.key.toLowerCase()||(t.preventDefault(),this.restoreHistory(t.shiftKey||"y"===t.key.toLowerCase())))},this.down=t=>{const e=this.point(t),s=this.floorOrEmpty;t.currentTarget.setPointerCapture(t.pointerId);const i=t.target;switch(this.tool){case"measure":{const t=this.snapToFloor(s,e.x,e.y);return void(this.measurePoints=1===this.measurePoints.length?[...this.measurePoints,t]:[t])}case"door":{const t=Wn(s,e.x,e.y),i=s.doors.find(t=>!t.open&&Math.hypot(Zn(t).x-e.x,Zn(t).y-e.y)<.54);if(i)this.edit(t=>t.doors=t.doors.filter(t=>t.id!==i.id));else if(t?.door){const e=t.door;this.edit(s=>s.doors.push({id:hi(),x:e.x,y:e.y,angle:t.angle,width:kn}))}return}case"open":{const t=i.closest("[data-open]");if(t)return void this.edit(e=>e.doors=e.doors.filter(e=>e.id!==t.dataset.open));const o=Wn(s,e.x,e.y);return void(o&&o.piece.width>.1&&this.edit(t=>t.doors.push({id:hi(),x:o.piece.x,y:o.piece.y,angle:o.angle,width:o.piece.width,open:!0})))}case"wall":{const t=i.closest("[data-wall]");if(t&&!this.wallStart)return void(this.selWall=t.dataset.wall);this.selWall=void 0;const o=this.snapToFloor(s,e.x,e.y);if(!this.wallStart)return void(this.wallStart=o);const a=this.wallStart;return Math.hypot(o.x-a.x,o.y-a.y)<.1?void(this.wallStart=void 0):(this.edit(t=>t.walls=[...t.walls??[],{id:hi(),x1:a.x,y1:a.y,x2:o.x,y2:o.y}]),void(this.wallStart=o))}case"shape":{const t=this.snapToFloor(s,e.x,e.y),i=this.shapePts;if(i.length>=3&&Math.hypot(t.x-i[0].x,t.y-i[0].y)<.3)return void this.finishShape();if(i.length&&Math.hypot(t.x-i[i.length-1].x,t.y-i[i.length-1].y)<.05)return;return void(this.shapePts=[...i,t])}case"furniture":{const o=i.closest("[data-furn]"),a=o?s.furniture?.find(t=>t.id===o.dataset.furn):void 0;if(a){if(this.selFurn=a.id,t.shiftKey||this.multiSelect)return this.selectedFurnIds=this.selectedFurnIds.includes(a.id)?this.selectedFurnIds.filter(t=>t!==a.id):[...this.selectedFurnIds,a.id],void(this.selFurn=this.selectedFurnIds[this.selectedFurnIds.length-1]);if(this.selectedFurnIds.includes(a.id)||(this.selectedFurnIds=[a.id]),nr(a))return;const i=(s.furniture??[]).filter(t=>this.selectedFurnIds.includes(t.id)&&!nr(t)).map(t=>({id:t.id,x:t.x,y:t.y}));return void(this.drag={kind:"fmove",id:a.id,dx:e.x-a.x,dy:e.y-a.y,x:a.x,y:a.y,members:i})}if(this.placing){const t=hi(),i=this.placing,o=this.snapValue(e.x,.05),a=this.snapValue(e.y,.05),n=this.suggestions(s,i,o,a),r=1===n.length?n[0]:void 0;return this.edit(e=>e.furniture=[...e.furniture??[],{id:t,type:i,x:o,y:a,rot:0,...r?{entity:r}:{}}]),r&&this.ctx.toast(this.text(`ربطتها بـ ${wi(this.ctx.hass,r)}`,`Linked to ${wi(this.ctx.hass,r)}`)),this.selFurn=t,this.selectedFurnIds=[t],void(this.placing=void 0)}return this.selFurn=void 0,void(this.selectedFurnIds=[])}case"photo":{const t=s.underlay;return void(t&&(this.drag={kind:"photo",dx:e.x-t.x,dy:e.y-t.y,x:t.x,y:t.y}))}}const o=s.rooms.find(t=>t.id===this.selected),a=i.closest("[data-vertex]"),n=i.closest("[data-mid]");if(o&&!nr(o)&&a)return this.selVertex=Number(a.dataset.vertex),void(this.drag={kind:"vertex",index:this.selVertex,room:Mn(o,Hn(o).map(t=>({...t})))});if(o&&!nr(o)&&n){const t=Number(n.dataset.mid),e=Hn(o).map(t=>({...t})),s=e[t],i=e[(t+1)%e.length];return e.splice(t+1,0,{x:(s.x+i.x)/2,y:(s.y+i.y)/2}),this.selVertex=t+1,void(this.drag={kind:"vertex",index:t+1,room:Mn(o,e)})}const r=i.closest("[data-room]"),l=r?s.rooms.find(t=>t.id===r.dataset.room):void 0;if(l)return this.selected=l.id,this.selVertex=void 0,void(nr(l)||(this.drag={kind:"move",start:e,orig:l,room:l}));const c=this.snapValue(e.x,$n),d=this.snapValue(e.y,$n);this.selected=void 0,this.selVertex=void 0,this.drag={kind:"draw",x0:c,y0:d,rect:{id:hi(),x:c,y:d,w:0,h:0}}},this.move=t=>{const e=this.point(t);"shape"!==this.tool&&"wall"!==this.tool&&"measure"!==this.tool||(this.cursor=this.snapToFloor(this.floorOrEmpty,e.x,e.y));const s=this.drag;if(s)switch(s.kind){case"draw":{const t=this.snapValue(e.x,$n),i=this.snapValue(e.y,$n);return void(this.drag={...s,rect:{...s.rect,x:Math.min(s.x0,t),y:Math.min(s.y0,i),w:Math.abs(t-s.x0),h:Math.abs(i-s.y0)}})}case"move":{const t=this.snapValue(e.x-s.start.x,.05),i=this.snapValue(e.y-s.start.y,.05),o=s.orig;return void(this.drag={...s,room:{...o,x:o.x+t,y:o.y+i,pts:o.pts?.map(e=>({x:e.x+t,y:e.y+i}))}})}case"vertex":{const t=this.snapToFloor(this.without(s.room.id),e.x,e.y),i=Hn(s.room).map((e,i)=>i===s.index?t:e);return void(this.drag={...s,room:Mn(s.room,i)})}case"photo":case"fmove":return void(this.drag={...s,x:this.snapValue(e.x-s.dx,.05),y:this.snapValue(e.y-s.dy,.05)})}},this.up=()=>{const t=this.drag;if(this.drag=void 0,t)switch(t.kind){case"draw":{if(t.rect.w<1||t.rect.h<1)return;const e=this.gridSnap?Un(t.rect,this.floorOrEmpty.rooms):t.rect;return this.selected=e.id,void this.edit(t=>t.rooms.push(e))}case"move":{const e=this.without(t.room.id);if(!this.gridSnap)return void this.setRoom(t.room);if(!t.room.pts)return void this.setRoom(Un(t.room,e.rooms));let s={x:0,y:0};for(const i of t.room.pts){const t=qn(e,i.x,i.y,.3,.05);if(t.x!==Cn(i.x,.05)||t.y!==Cn(i.y,.05)){s={x:t.x-i.x,y:t.y-i.y};break}}return void this.setRoom(Mn(t.room,t.room.pts.map(t=>({x:t.x+s.x,y:t.y+s.y}))))}case"vertex":return void this.setRoom(t.room);case"photo":return void this.edit(e=>e.underlay&&(e.underlay.x=t.x,e.underlay.y=t.y));case"fmove":{const e=t.members.find(e=>e.id===t.id);if(!e)return;return void this.edit(s=>{s.furniture=(s.furniture??[]).map(s=>{const i=t.members.find(t=>t.id===s.id);return i&&!nr(s)?{...s,x:i.x+t.x-e.x,y:i.y+t.y-e.y}:s})})}}}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.historyKey)}disconnectedCallback(){window.removeEventListener("keydown",this.historyKey),super.disconnectedCallback()}text(t,e){return"ar"===this.ctx.lang?t:e}snapValue(t,e=.05){return this.gridSnap?Cn(t,e):t}snapToFloor(t,e,s){return this.gridSnap?qn(t,e,s):{x:e,y:s}}mutate(t){this.ctx.update(e=>{const s=JSON.stringify(e.plan);t(e),s!==JSON.stringify(e.plan)&&(this.undoStack=[...this.undoStack.slice(-59),s],this.redoStack=[])})}restoreHistory(t=!1){const e=t?this.redoStack:this.undoStack,s=e[e.length-1];s&&(this.ctx.update(e=>{const i=JSON.stringify(e.plan);e.plan=JSON.parse(s),t?(this.redoStack=this.redoStack.slice(0,-1),this.undoStack=[...this.undoStack,i]):(this.undoStack=this.undoStack.slice(0,-1),this.redoStack=[...this.redoStack,i])}),this.drag=void 0,this.live={},this.setTool(this.tool))}rotateFurniture(t){const e=new Set(this.selectedFurnIds.length?this.selectedFurnIds:this.selFurn?[this.selFurn]:[]),s=(this.floor?.furniture??[]).filter(t=>e.has(t.id)&&!nr(t));if(!s.length)return;const i=s.reduce((t,e)=>t+e.x,0)/s.length,o=s.reduce((t,e)=>t+e.y,0)/s.length,a=t*Math.PI/180;this.edit(e=>{e.furniture=(e.furniture??[]).map(e=>{if(!s.some(t=>t.id===e.id))return e;const n=e.x-i,r=e.y-o;return{...e,x:i+n*Math.cos(a)-r*Math.sin(a),y:o+n*Math.sin(a)+r*Math.cos(a),rot:((e.rot||0)+t+360)%360}})})}get floor(){const t=this.ctx.config.plan.floors;return t.find(t=>t.id===this.floorId)??t[0]}get floorOrEmpty(){return this.floor??{id:"",name:"",rooms:[],doors:[]}}edit(t){const e=this.floor?.id;this.mutate(s=>{let i=s.plan.floors.find(t=>t.id===e)??s.plan.floors[0];i||(i={id:hi(),name:this.ctx.t("floor_n",{n:1}),rooms:[],doors:[],walls:[],furniture:[]},s.plan.floors.push(i)),t(i)})}setRoom(t){nr(this.floor?.rooms.find(e=>e.id===t.id))||this.edit(e=>e.rooms=e.rooms.map(e=>e.id===t.id?{...t,area:e.area}:e))}setTool(t){this.tool=t,this.selected=void 0,this.selVertex=void 0,this.selFurn=void 0,this.selectedFurnIds=[],this.measurePoints=[],this.selWall=void 0,this.shapePts=[],this.wallStart=void 0}point(t){const e=this.renderRoot.querySelector("svg.board"),s=e.createSVGPoint();s.x=t.clientX,s.y=t.clientY;const i=s.matrixTransform(e.getScreenCTM().inverse());return{x:i.x,y:i.y}}view(){const t=this.floor,e=t&&(t.rooms.length||t.walls?.length)?zn(t):{x:0,y:0,w:0,h:0},s=Math.min(0,e.x)-2,i=Math.min(0,e.y)-2;return{x:s,y:i,w:Math.max(16,e.x+e.w)+2-s,h:Math.max(10,e.y+e.h)+2-i}}without(t){const e=this.floorOrEmpty;return{...e,rooms:e.rooms.filter(e=>e.id!==t)}}finishShape(){const t=this.shapePts;if(t.length<3)return;const e=Mn({id:hi(),x:0,y:0,w:0,h:0},t);this.edit(t=>t.rooms.push(e)),this.shapePts=[],this.tool="room",this.selected=e.id}deleteVertex(){const t=this.floorOrEmpty.rooms.find(t=>t.id===this.selected);if(!t||nr(t)||void 0===this.selVertex)return;const e=Hn(t).filter((t,e)=>e!==this.selVertex);e.length<3||(this.setRoom(Mn(t,e)),this.selVertex=void 0)}setFurn(t,e){this.edit(s=>s.furniture=(s.furniture??[]).map(s=>(s.id!==t||nr(s)||e(s),s)))}suggestions(t,e,s,i,o){const a=pn(e)?.domains;if(!t||!a?.length)return[];const n=t.rooms.find(t=>Ln(Hn(t),s,i));if(!n?.area)return[];const r=new Set((t.furniture??[]).filter(t=>t.id!==o&&t.entity).map(t=>t.entity));return Li(this.ctx.hass,n.area).filter(t=>a.includes(t.split(".")[0])&&!r.has(t))}furniturePanel(){const{t:t,lang:e,hass:s}=this.ctx,i=this.floor?.furniture?.find(t=>t.id===this.selFurn),o=i?pn(i.type):void 0;if(i){const a=o?.domains?go(this.ctx,o.domains):[],n="ceiling"===o?.mount,r=this.live.z??hn(i.type,i.z),l=this.live.scale??i.scale??1,c=t=>Math.min(2.5,Math.max(0,Math.round(100*t)/100)),d=t=>Math.min(2.5,Math.max(.4,Math.round(100*t)/100)),p=t=>this.setFurn(i.id,e=>e.z=c(t)),h=t=>this.setFurn(i.id,e=>e.scale=d(t)),u=t=>this.setFurn(i.id,e=>e.z=c(hn(e.type,e.z)+t)),g=t=>this.setFurn(i.id,e=>e.scale=d((e.scale??1)+t)),m=this.live.stretch??i.stretch??1,f=t=>Math.min(4,Math.max(.25,Math.round(100*t)/100)),b=t=>this.setFurn(i.id,e=>e.stretch=f(t)),x=t=>this.setFurn(i.id,e=>e.stretch=f((e.stretch??1)+t)),v=(o?.w??.5)*l*m;return B`<div class="panel">
        <span class="fname">${((t,e)=>pn(t)?.name[e]??t)(i.type,e)} ${this.selectedFurnIds.length>1?`· ${this.selectedFurnIds.length}`:""}</span>
        <button class="soft" aria-pressed=${nr(i)} @click=${()=>this.edit(t=>{t.furniture=(t.furniture??[]).map(t=>t.id===i.id?{...t,locked:!nr(t)}:t)})}>${Ki(Be,18)}${this.text(nr(i)?"فتح القفل":"قفل القطعة",nr(i)?"Unlock":"Lock piece")}</button>
        <label class="field inline"><span>${this.text("اسم القطعة","Piece label")}</span><input maxlength="80" ?disabled=${nr(i)} .value=${rr(i)??""} @change=${t=>this.setFurn(i.id,e=>Object.assign(e,{label:t.target.value.trim().slice(0,80)}))}></label>
        <div class="piece-photo">
          ${i.image?B`<img src=${i.image} alt="" />`:K}
          <label class="upload">
            ${Ki(Oe,18)}${this.photoBusy?t("uploading"):i.image?this.text("غيّر الصورة","Change picture"):this.text("صورة للقطعة","Picture for this piece")}
            <input type="file" accept="image/png,image/jpeg,image/webp" hidden @change=${t=>this.piecePhoto(i.id,t)} />
          </label>
          ${i.image?B`<button class="soft" @click=${()=>this.setFurn(i.id,t=>delete t.image)}>${this.text("شيل الصورة","Remove picture")}</button>`:K}
        </div>
        <div class="rot">
          <button aria-label="-15°" @click=${()=>this.rotateFurniture(-15)}>${Ki(hs,18)}</button>
          <button aria-label="90°" @click=${()=>this.rotateFurniture(90)}>${Ki("M12,5C16.97,5 21,7.69 21,11C21,12.68 19.96,14.2 18.29,15.29C19.36,14.42 20,13.32 20,12.13C20,9.29 16.42,7 12,7V10L8,6L12,2V5M12,19C7.03,19 3,16.31 3,13C3,11.32 4.04,9.8 5.71,8.71C4.64,9.58 4,10.68 4,11.88C4,14.71 7.58,17 12,17V14L16,18L12,22V19Z",18)}90°</button>
          <button aria-label="+15°" @click=${()=>this.rotateFurniture(15)}>${Ki(us,18)}</button>
        </div>
        ${o?.domains?B`<div class="field inline grow">
              <span>${t("link_device")}</span>
              <sn-entity-search
                .choices=${a.map(t=>({id:t,name:wi(s,t)}))}
                .value=${i.entity}
                .placeholder=${this.text("دوّر على جهاز بالاسم…","Search devices by name…")}
                .none=${t("none")}
                @pick=${t=>this.setFurn(i.id,e=>e.entity=t.detail)}
              ></sn-entity-search>
            </div>`:K}
        ${o?.domains&&!i.entity?(()=>{const t=this.suggestions(this.floor,i.type,i.x,i.y,i.id).slice(0,4);return t.length?B`<div class="suggest">
                    <span>${this.text("مقترح بهالغرفة:","In this room:")}</span>
                    ${t.map(t=>B`<button @click=${()=>this.setFurn(i.id,e=>e.entity=t)}>${wi(s,t)}</button>`)}
                  </div>`:K})():K}
        ${i.entity&&!s.states[i.entity]?B`<p class="missing-link" role="status">${this.text("الجهاز المرتبط مش موجود. اختار جهاز بديل من القائمة؛ مكان القطعة وإعداداتها رح تضل محفوظة.","The linked device is missing. Pick a replacement above; its position and settings stay intact.")}</p>`:K}
        ${un.includes(i.type)?B`<label class="field inline grow">
              <span>${t("picture_source")}</span>
              <select @change=${t=>{const e=t.target.value||void 0;this.setFurn(i.id,t=>t.source=e)}}>
                <option value="" ?selected=${!i.source}>${t("none")}</option>
                ${go(this.ctx,["camera"]).map(t=>B`<option value=${t} ?selected=${t===i.source}>${wi(s,t)} · ${t}</option>`)}
              </select>
            </label>`:K}
        ${"game_console"===i.type?[["play","console_play_script",["script"]],["today","console_today_sensor",["sensor"]],["week","console_week_sensor",["sensor"]]].map(([e,o,a])=>B`<label class="field inline grow">
                <span>${t(o)}</span>
                <select @change=${t=>{const s=t.target.value||void 0;this.setFurn(i.id,t=>{const i={...t.game??{},[e]:s};s||delete i[e],t.game=Object.keys(i).length?i:void 0})}}>
                  <option value="" ?selected=${!i.game?.[e]}>${t("none")}</option>
                  ${go(this.ctx,[...a]).map(t=>B`<option value=${t} ?selected=${t===i.game?.[e]}>${wi(s,t)} · ${t}</option>`)}
                </select>
              </label>`):K}
        <div class="exact-fields">
          <label class="field inline"><span>${this.text("العرض الدقيق (m)","Exact width (m)")}</span><input type="number" min=${(o?.w??.5)*l*.25} max=${(o?.w??.5)*l*4} step="0.01" ?disabled=${nr(i)} .value=${v.toFixed(2)} @change=${t=>{const e=Number(t.target.value);Number.isFinite(e)&&e>0&&b(e/((o?.w??.5)*l))}}></label>
          ${["x","y","rot"].map(t=>B`<label class="field inline"><span>${"rot"===t?this.text("الزاوية °","Angle °"):t.toUpperCase()+" (m)"}</span><input type="number" step=${"rot"===t?"1":"0.05"} ?disabled=${nr(i)} .value=${String(i[t]??0)} @change=${e=>{const s=Number(e.target.value);Number.isFinite(s)&&Math.abs(s)<=1e4&&this.setFurn(i.id,e=>{e[t]="rot"===t?(s%360+360)%360:s})}}></label>`)}
        </div>
        <button class="danger" ?disabled=${nr(i)} @click=${()=>{const t=new Set(this.selectedFurnIds.length?this.selectedFurnIds:[i.id]);this.edit(e=>e.furniture=(e.furniture??[]).filter(e=>!t.has(e.id)||nr(e))),this.selFurn=void 0}}>${Ki(oe,18)}</button>
        <div class="sliders">
          ${this.stepper(t(n?"hang_down":"height_above_floor"),`${r.toFixed(2)} m`,r,0,2.5,.01,.05,"z",p,u)}
          ${this.stepper(t("size"),`${Math.round(100*l)}%`,l,.4,2.5,.05,.1,"scale",h,g)}
          ${this.stepper(t("length"),`${v.toFixed(2)} m`,m,.25,4,.05,.1,"stretch",b,x)}
          <button class="reset" @click=${()=>this.setFurn(i.id,t=>(t.z=void 0,t.scale=void 0,t.stretch=void 0))}>${t("reset")}</button>
        </div>
      </div>`}return B`<div class="catalog">
      <div class="cats">
        <input
          class="search"
          type="search"
          placeholder=${t("search_furniture")}
          .value=${this.search}
          @input=${t=>this.search=t.target.value}
        />
        ${dn.map(t=>B`<button class=${t.key!==this.category||this.search?"":"on"} @click=${()=>(this.category=t.key,this.search="")}>${t.name[e]}</button>`)}
      </div>
      <div class="items">
        ${cn.filter(t=>{const e=this.search.trim().toLowerCase();return e?t.name.en.toLowerCase().includes(e)||t.name.ar.includes(e)||t.type.includes(e):t.category===this.category}).map(t=>B`<button class="item ${this.placing===t.type?"on":""}" @click=${()=>this.placing=this.placing===t.type?void 0:t.type}>
            ${Ki(t.icon,26)}<span>${t.name[e]}</span>
          </button>`)}
      </div>
    </div>`}async piecePhoto(t,e){const s=e.target,i=s.files?.[0];if(s.value="",i){this.photoBusy=!0;try{const e=await Ro(this.ctx.hass,i);this.setFurn(t,t=>t.image=e)}catch{this.ctx.toast(this.ctx.t("upload_failed"))}finally{this.photoBusy=!1}}}async upload(t){const e=t.target,s=e.files?.[0];if(e.value="",s){this.uploading=!0;try{const t=new FormData;t.append("file",s);const e=await this.ctx.hass.fetchWithAuth("/api/smartnest_pro/upload",{method:"POST",body:t});if(!e.ok)throw new Error(String(e.status));const{url:i}=await e.json(),o=this.view();this.edit(t=>t.underlay={url:i,x:o.x+2,y:o.y+2,width:12,opacity:.5}),this.tool="photo"}catch{this.ctx.toast(this.ctx.t("upload_failed"))}finally{this.uploading=!1}}}addFloor(){const t=hi();this.mutate(e=>e.plan.floors.push({id:t,name:this.ctx.t("floor_n",{n:e.plan.floors.length+1}),rooms:[],doors:[],walls:[],furniture:[]})),this.floorId=t,this.setTool(this.tool)}async importScan(e){const s=e.target,i=s.files?.[0];if(s.value="",!i)return;const o="ar"===this.ctx.lang;try{const{readScan:e,scanToFloor:s}=await t(async()=>{const{readScan:t,scanToFloor:e}=await(import("./scan-import-DpU4338s.js"));return{readScan:t,scanToFloor:e}},[]),a=s(e(await i.arrayBuffer()),t=>pn(t)),n=t=>t.toLowerCase().replace(/[^a-z0-9\u0600-\u06ff]+/g,""),r=new Map(Vi(this.ctx.hass).map(t=>[n(t.name),t.area_id])),l=new Map,c=a.floor;c.id=hi(),c.name=i.name.replace(/\.glb$/i,"")||(o?"مسح":"Scan");for(const t of c.rooms){const e=hi();l.set(t.id,e);const s=r.get(n(a.roomNames[t.id]??""));t.id=e,s&&(t.area=s)}for(const t of c.doors)t.id=hi();for(const t of c.furniture??[])t.id=hi();c.walls=[],this.mutate(t=>t.plan.floors.push(c)),this.floorId=c.id,this.setTool(this.tool);const d=c.rooms.filter(t=>t.area).length;this.ctx.toast(o?`انضاف المسح: ${c.rooms.length} غرف (${d} مربوطة)، ${c.doors.length} أبواب، ${c.furniture?.length??0} قطعة. احفظ لتثبيته.`:`Scan added: ${c.rooms.length} rooms (${d} linked), ${c.doors.length} doors, ${c.furniture?.length??0} pieces. Save to keep it.`)}catch(a){this.ctx.toast((o?"ما قدرت أقرأ المسح: ":"Couldn't read the scan: ")+(a.message??""))}}removeFloor(t){this.mutate(e=>e.plan.floors=e.plan.floors.filter(e=>e.id!==t)),this.floorId=void 0,this.setTool(this.tool)}stepper(t,e,s,i,o,a,n,r,l,c){return B`<div class="slider ${"wall"===r?"wall":""}">
      <span>${t} <b>${e}</b></span>
      <input class="precise" aria-label=${"stretch"===r?this.text("عامل تمديد الطول","Length multiplier"):t} title=${"stretch"===r?this.text("عامل التمديد؛ لتحديد العرض بالمتر استعمل خانة العرض الدقيق","Multiplier; use Exact width for dimensions in metres"):t} type="number" min=${"scale"===r?100*i:i} max=${"scale"===r?100*o:o} step=${"scale"===r?100*a:a} .value=${String("scale"===r?Math.round(100*s):s)} @change=${t=>{const e=Number(t.target.value)/("scale"===r?100:1);Number.isFinite(e)&&l(Math.min(o,Math.max(i,e)))}}>
      <div class="step-row">
        <button class="nudge" aria-label="−" @click=${()=>c(-n)}>−</button>
        <input
          type="range"
          min=${i}
          max=${o}
          step=${a}
          .value=${String(s)}
          @input=${t=>this.live={...this.live,[r]:Number(t.target.value)}}
          @change=${t=>{l(Number(t.target.value)),this.live={...this.live,[r]:void 0}}}
        />
        <button class="nudge" aria-label="+" @click=${()=>c(n)}>+</button>
      </div>
    </div>`}toolPanel(){const{t:t,hass:e}=this.ctx,s=this.floorOrEmpty;switch(this.tool){case"measure":{const t=this.measurePoints,e=2===t.length?Math.hypot(t[1].x-t[0].x,t[1].y-t[0].y):void 0;return B`<div class="panel"><span>${void 0===e?this.text("اضغط على نقطتين لقياس المسافة بالمتر","Tap two points to measure in metres"):`${e.toFixed(2)} m`}</span><button class="soft" @click=${()=>this.measurePoints=[]}>${this.text("قياس جديد","New measurement")}</button></div>`}case"shape":return B`<div class="panel">
          <span class="fname">${t("points_n",{n:this.shapePts.length})}</span>
          <button class="soft" ?disabled=${!this.shapePts.length} @click=${()=>this.shapePts=this.shapePts.slice(0,-1)}>${Ki(Ys,18)}${t("undo_point")}</button>
          <button class="soft" ?disabled=${!this.shapePts.length} @click=${()=>this.shapePts=[]}>${Ki(Jt,18)}${t("cancel")}</button>
          <button class="ok" ?disabled=${this.shapePts.length<3} @click=${()=>this.finishShape()}>${Ki(qt,18)}${t("finish_room")}</button>
        </div>`;case"wall":return this.selWall?B`<div class="panel">
              <span class="fname">${t("wall")}</span>
              ${(()=>{const t=s.walls?.find(t=>t.id===this.selWall);return t?B`
                <button class="soft" @click=${()=>this.edit(e=>{e.walls=(e.walls??[]).map(e=>e.id===t.id?{...e,locked:!nr(e)}:e)})}>${Ki(Be,18)}${this.text(nr(t)?"فتح القفل":"قفل الجدار",nr(t)?"Unlock wall":"Lock wall")}</button>
                ${["x1","y1","x2","y2"].map(e=>B`<label class="field inline"><span>${e} (m)</span><input type="number" step="0.05" ?disabled=${nr(t)} .value=${String(t[e])} @change=${s=>{const i=Number(s.target.value);Number.isFinite(i)&&Math.abs(i)<1e4&&this.edit(s=>{s.walls=(s.walls??[]).map(s=>s.id!==t.id||nr(s)?s:{...s,[e]:i})})}}></label>`)}
              `:K})()}
              <button class="danger" ?disabled=${nr(s.walls?.find(t=>t.id===this.selWall))} @click=${()=>{const t=this.selWall;this.edit(e=>e.walls=(e.walls??[]).filter(e=>e.id!==t)),this.selWall=void 0}}>${Ki(oe,18)}${t("delete")}</button>
            </div>`:this.wallStart?B`<div class="panel">
                <button class="ok" @click=${()=>this.wallStart=void 0}>${Ki(qt,18)}${t("done")}</button>
              </div>`:K;case"photo":{const e=s.underlay;return B`<div class="panel">
          <label class="upload">
            ${Ki(Oe,18)}${this.uploading?t("uploading"):t(e?"change_image":"upload_plan_photo")}
            <input type="file" accept="image/png,image/jpeg,image/webp" hidden @change=${this.upload} />
          </label>
          ${e?B`<label class="field inline"
                  ><span>${t("photo_width")}</span>
                  <input type="number" min="2" max="80" step="0.1" .value=${String(e.width)} @change=${t=>this.edit(s=>s.underlay&&(s.underlay.width=Math.max(1,Number(t.target.value)||e.width)))} />
                </label>
                <label class="field inline"
                  ><span>${t("photo_opacity")}</span>
                  <input type="range" min="0.1" max="1" step="0.05" .value=${String(e.opacity)} @input=${t=>this.edit(e=>e.underlay&&(e.underlay.opacity=Number(t.target.value)))} />
                </label>
                <button class="danger" @click=${()=>this.edit(t=>t.underlay=void 0)}>${Ki(oe,18)}</button>`:K}
        </div>`}case"furniture":return this.furniturePanel();case"room":{const i=s.rooms.find(t=>t.id===this.selected);if(!i)return K;const o=Hn(i);return B`<div class="panel">
          <button class="soft" @click=${()=>this.edit(t=>{t.rooms=t.rooms.map(t=>t.id===i.id?{...t,locked:!nr(t)}:t)})}>${Ki(Be,18)}${this.text(nr(i)?"فتح القفل":"قفل الغرفة",nr(i)?"Unlock room":"Lock room")}</button>
          <button class="soft" @click=${()=>{const t=function(t,e,s=()=>crypto.randomUUID()){const i=t.rooms.find(t=>t.id===e);if(!i)return;const o=i.w+1,a={...i,id:s(),x:i.x+o,y:i.y+0,area:void 0,locked:!1,...i.pts?{pts:i.pts.map(t=>({x:t.x+o,y:t.y+0}))}:{}},n=(t.furniture??[]).filter(t=>vn(i,t.x,t.y)).map(t=>({...t,id:s(),x:t.x+o,y:t.y+0,entity:void 0,source:void 0,game:void 0,locked:!1})),r=(t.walls??[]).filter(t=>vn(i,t.x1,t.y1)&&vn(i,t.x2,t.y2)).map(t=>({...t,id:s(),x1:t.x1+o,x2:t.x2+o,y1:t.y1+0,y2:t.y2+0})),l=t.doors.filter(t=>{const e=t.x??("h"===t.axis?t.at:t.line),s=t.y??("h"===t.axis?t.line:t.at);return"number"==typeof e&&"number"==typeof s&&vn(i,e,s)}).map(t=>({...t,id:s(),...void 0!==t.x?{x:t.x+o}:{},...void 0!==t.y?{y:t.y+0}:{},...void 0!==t.line?{line:t.line+("h"===t.axis?0:o)}:{},...void 0!==t.at?{at:t.at+("h"===t.axis?o:0)}:{}}));return{floor:{...t,rooms:[...t.rooms,a],furniture:[...t.furniture??[],...n],walls:[...t.walls??[],...r],doors:[...t.doors,...l]},roomId:a.id}}(s,i.id);t&&(this.edit(e=>Object.assign(e,t.floor)),this.selected=t.roomId,this.ctx.toast(this.text("تم نسخ الغرفة والأثاث بدون روابط الأجهزة. راجع موضع النسخة واربطها بمنطقة جديدة.","Room and furniture copied without device links. Review its position and assign a new area.")))}}>${this.text("نسخ الغرفة مع الأثاث","Duplicate room and furniture")}</button>
          ${i.pts?K:["x","y","w","h"].map(t=>B`<label class="field inline"><span>${{x:"X",y:"Y",w:this.text("العرض","Width"),h:this.text("الطول","Depth")}[t]} (m)</span><input type="number" step="0.05" ?disabled=${nr(i)} .value=${String(i[t])} @change=${e=>{const s=Number(e.target.value);Number.isFinite(s)&&Math.abs(s)<1e4&&("w"!==t&&"h"!==t||s>=.25)&&this.setRoom({...i,[t]:s})}}></label>`)}
          <label class="field inline grow">
            <span>${t("pin_room")}</span>
            <select @change=${t=>{const e=t.target.value||void 0;this.edit(t=>t.rooms=t.rooms.map(t=>t.id===i.id?{...t,area:e}:t))}}>
              <option value="" ?selected=${!i.area}>${t("unlinked")}</option>
              ${Vi(e).map(t=>B`<option value=${t.area_id} ?selected=${t.area_id===i.area}>${t.name}</option>`)}
            </select>
          </label>
          ${void 0!==this.selVertex&&o.length>3?B`<button class="soft" @click=${()=>this.deleteVertex()}>${Ki(Jt,18)}${t("delete_point")}</button>`:K}
          <button class="danger" ?disabled=${nr(i)} @click=${()=>{this.edit(t=>t.rooms=t.rooms.filter(t=>t.id!==i.id)),this.selected=void 0}}>${Ki(oe,18)}${t("delete")}</button>
        </div>`}default:return K}}render(){const{t:t,hass:e,config:s}=this.ctx,i=this.floorOrEmpty,o=this.view(),a=this.drag,n=i.rooms.map(t=>a&&"room"in a&&a.room.id===t.id?a.room:t);"draw"===a?.kind&&a.rect.w>0&&a.rect.h>0&&n.push(a.rect);const r={...i,rooms:n},l=n.find(t=>t.id===this.selected),c=i.underlay,d="photo"===a?.kind?a.x:c?.x,p="photo"===a?.kind?a.y:c?.y,h={room:t("hint_room"),shape:t("hint_shape"),wall:t("hint_wall"),door:t("hint_door"),open:t("hint_open"),furniture:this.placing?t("hint_place"):t("hint_furniture"),photo:t("hint_photo"),measure:this.text("اضغط على نقطتين؛ القياس لا يغيّر التصميم","Tap two points; measuring does not change the layout")},u=(i.furniture??[]).map(t=>{if("fmove"!==a?.kind)return t;const e=a.members.find(t=>t.id===a.id),s=a.members.find(e=>e.id===t.id);return s&&e?{...t,x:s.x+a.x-e.x,y:s.y+a.y-e.y}:t}),g=[["room",zs,t("tool_room")],["shape","M2,2V8H4.28L5.57,16H4V22H10V20.06L15,20.05V22H21V16H19.17L20,9H22V3H16V6.53L14.8,8H9.59L8,5.82V2M4,4H6V6H4M18,5H20V7H18M6.31,8H7.11L9,10.59V14H15V10.91L16.57,9H18L17.16,16H15V18.06H10V16H7.6M11,10H13V12H11M6,18H8V20H6M17,18H19V20H17",t("tool_shape")],["wall",Js,t("tool_wall")],["door",ce,t("tool_door")],["open","M5 5V11H19V5H5M17 9H7V7H17V9M5.27 13.32L3.5 15.09L4.91 16.5L6.68 14.73L5.27 13.32M18.73 13.32L17.32 14.73L19.09 16.5L20.5 15.09L18.73 13.32M11 16V19H13V16H11Z",t("tool_open")],["furniture",Vs,t("tool_furniture")],["photo",Oe,t("tool_photo")],["measure","M1.39,18.36L3.16,16.6L4.58,18L5.64,16.95L4.22,15.54L5.64,14.12L8.11,16.6L9.17,15.54L6.7,13.06L8.11,11.65L9.53,13.06L10.59,12L9.17,10.59L10.59,9.17L13.06,11.65L14.12,10.59L11.65,8.11L13.06,6.7L14.47,8.11L15.54,7.05L14.12,5.64L15.54,4.22L18,6.7L19.07,5.64L16.6,3.16L18.36,1.39L22.61,5.64L5.64,22.61L1.39,18.36Z",this.text("قياس","Measure")]],m=l?Hn(l):[];return B`
      <div class="bar">
        <div class="floors">
          ${s.plan.floors.map(t=>B`<button class=${t.id===this.floor?.id?"on":""} @click=${()=>(this.floorId=t.id,this.setTool(this.tool))}>${t.name}</button>`)}
          <button class="add" aria-label=${t("add_floor")} title=${t("add_floor")} @click=${this.addFloor}>${Ki(os,18)}</button>
          <label class="add scan" title=${"ar"===this.ctx.lang?"استيراد مسح LiDAR (.glb من Polycam)":"Import a LiDAR scan (.glb from Polycam)"}>
            ${Ki("M17,22V20H20V17H22V20.5C22,20.89 21.84,21.24 21.54,21.54C21.24,21.84 20.89,22 20.5,22H17M7,22H3.5C3.11,22 2.76,21.84 2.46,21.54C2.16,21.24 2,20.89 2,20.5V17H4V20H7V22M17,2H20.5C20.89,2 21.24,2.16 21.54,2.46C21.84,2.76 22,3.11 22,3.5V7H20V4H17V2M7,2V4H4V7H2V3.5C2,3.11 2.16,2.76 2.46,2.46C2.76,2.16 3.11,2 3.5,2H7M13,17.25L17,14.95V10.36L13,12.66V17.25M12,10.92L16,8.63L12,6.28L8,8.63L12,10.92M7,14.95L11,17.25V12.66L7,10.36V14.95M18.23,7.59C18.73,7.91 19,8.34 19,8.91V15.23C19,15.8 18.73,16.23 18.23,16.55L12.75,19.73C12.25,20.05 11.75,20.05 11.25,19.73L5.77,16.55C5.27,16.23 5,15.8 5,15.23V8.91C5,8.34 5.27,7.91 5.77,7.59L11.25,4.41C11.5,4.28 11.75,4.22 12,4.22C12.25,4.22 12.5,4.28 12.75,4.41L18.23,7.59Z",18)}<input type="file" accept=".glb,model/gltf-binary" hidden @change=${this.importScan} />
          </label>
        </div>
        <div class="tools" role="group">
          ${g.map(([t,e,s])=>B`<button class=${this.tool===t?"on":""} @click=${()=>this.setTool(t)}>${Ki(e,18)}${s}</button>`)}
        </div>
      </div>
      <div class="history-tools">
        <button class="soft" ?disabled=${!this.undoStack.length} title="Ctrl/Cmd+Z" @click=${()=>this.restoreHistory()}>${Ki(Ys,18)}${this.text("تراجع","Undo")}</button>
        <button class="soft" ?disabled=${!this.redoStack.length} title="Ctrl/Cmd+Shift+Z" @click=${()=>this.restoreHistory(!0)}>${Ki("M18.4,10.6C16.55,9 14.15,8 11.5,8C6.85,8 2.92,11.03 1.54,15.22L3.9,16C4.95,12.81 7.95,10.5 11.5,10.5C13.45,10.5 15.23,11.22 16.62,12.38L13,16H22V7L18.4,10.6Z",18)}${this.text("إعادة","Redo")}</button>
        <button class="soft" aria-pressed=${this.gridSnap} @click=${()=>this.gridSnap=!this.gridSnap}>${this.text("محاذاة الشبكة","Grid snap")}: ${this.gridSnap?this.text("مفعّلة","On"):this.text("متوقفة","Off")}</button>
        ${"furniture"===this.tool?B`<button class="soft" aria-pressed=${this.multiSelect} @click=${()=>this.multiSelect=!this.multiSelect}>${this.text("تحديد متعدد","Multi-select")}: ${this.multiSelect?this.text("مفعّل","On"):this.text("متوقف","Off")}</button>`:K}
      </div>
      <p class="hint">${h[this.tool]}</p>

      <svg
        class="board tool-${this.tool}"
        viewBox="${o.x} ${o.y} ${o.w} ${o.h}"
        @pointerdown=${this.down}
        @pointermove=${this.move}
        @pointerup=${this.up}
        @pointercancel=${this.up}
        @pointerleave=${()=>this.cursor=void 0}
      >
        <defs>
          <pattern id="minor" width=${.5} height=${.5} patternUnits="userSpaceOnUse">
            <path d="M ${.5} 0 L 0 0 0 ${.5}" fill="none" class="g1"></path>
          </pattern>
          <pattern id="major" width="1" height="1" patternUnits="userSpaceOnUse">
            <rect width="1" height="1" fill="url(#minor)"></rect>
            <path d="M 1 0 L 0 0 0 1" fill="none" class="g2"></path>
          </pattern>
        </defs>
        <rect x=${o.x} y=${o.y} width=${o.w} height=${o.h} fill="url(#major)"></rect>
        ${c?U`<image href=${c.url} x=${d} y=${p} width=${c.width} opacity=${c.opacity} preserveAspectRatio="xMinYMin meet" class="underlay"></image>`:K}
        ${n.map(s=>{const i=s.area?e.areas?.[s.area]?.name??s.area:t("unlinked"),o=Hn(s),a=An(s),n=s.pts?`${(t=>Math.abs(t.reduce((e,s,i)=>e+s.x*t[(i+1)%t.length].y-t[(i+1)%t.length].x*s.y,0))/2)(o).toFixed(1)} m²`:`${s.w.toFixed(2)} × ${s.h.toFixed(2)} m`;return U`<g data-room=${s.id} class="room ${s.id===this.selected?"sel":""} ${s.area?"":"loose"} ${nr(s)?"locked":""}">
            <polygon points=${lr(o)}></polygon>
            <text x=${a.x} y=${a.y} font-size=${Math.min(.5,s.w/6)}>${i}</text>
            <text class="dim" x=${a.x} y=${a.y+.5} font-size="0.32">${n}</text>
          </g>`})}
        ${Nn(r).map(t=>U`<line class="wall" x1=${t.x1} y1=${t.y1} x2=${t.x2} y2=${t.y2}></line>`)}
        ${(i.walls??[]).map(t=>U`<line data-wall=${t.id} class="wall-hit ${t.id===this.selWall?"sel":""}" x1=${t.x1} y1=${t.y1} x2=${t.x2} y2=${t.y2}></line>`)}
        ${function(t){return t.doors.filter(t=>t.open).map(t=>{const e=Zn(t),s=Math.cos(e.angle)*(t.width/2),i=Math.sin(e.angle)*(t.width/2);return{id:t.id,x1:e.x-s,y1:e.y-i,x2:e.x+s,y2:e.y+i,angle:e.angle}})}(i).map(t=>U`<line data-open=${t.id} class="open-line" x1=${t.x1} y1=${t.y1} x2=${t.x2} y2=${t.y2}></line>`)}
        ${function(t){return t.doors.filter(t=>!t.open).map(t=>{const e=Zn(t),s=Math.cos(e.angle)*(t.width/2),i=Math.sin(e.angle)*(t.width/2);return{id:t.id,x1:e.x-s,y1:e.y-i,x2:e.x+s,y2:e.y+i,angle:e.angle}})}(i).map(t=>U`<line class="door" x1=${t.x1} y1=${t.y1} x2=${t.x2} y2=${t.y2}></line>`)}
        ${u.map(t=>{const e=pn(t.type),s=e?.w??.5,i=e?.d??.5,o=.7*Math.min(s,i)/24;return U`<g data-furn=${t.id} class="furn ${this.selectedFurnIds.includes(t.id)||t.id===this.selFurn?"sel":""} ${nr(t)?"locked":""} ${t.entity?"linked":""}" transform="translate(${t.x} ${t.y}) rotate(${t.rot||0}) scale(${(t.scale??1)*(t.stretch??1)} ${(t.scale??1)*(t.depth??1)})">
            <rect x=${-s/2} y=${-i/2} width=${s} height=${i} rx="0.05"></rect>
            ${e?U`<path d=${e.icon} transform="translate(${-12*o} ${-12*o}) scale(${o})"></path>`:K}
          </g>${rr(t)?U`<text class="furn-label" x=${t.x} y=${t.y+i*(t.scale??1)/2+.3}>${rr(t)}</text>`:K}`})}
        ${this.measurePoints.length?U`${this.measurePoints.map(t=>U`<circle class="ptdot" cx=${t.x} cy=${t.y} r="0.16"></circle>`)}${2===this.measurePoints.length?U`<line class="measurement" x1=${this.measurePoints[0].x} y1=${this.measurePoints[0].y} x2=${this.measurePoints[1].x} y2=${this.measurePoints[1].y}></line><text class="furn-label" x=${(this.measurePoints[0].x+this.measurePoints[1].x)/2} y=${(this.measurePoints[0].y+this.measurePoints[1].y)/2-.25}>${Math.hypot(this.measurePoints[1].x-this.measurePoints[0].x,this.measurePoints[1].y-this.measurePoints[0].y).toFixed(2)} m</text>`:K}`:K}
        ${l&&!nr(l)&&"room"===this.tool?U`${m.map((t,e)=>{const s=m[(e+1)%m.length];return U`<g data-mid=${e} class="mid"><circle cx=${(t.x+s.x)/2} cy=${(t.y+s.y)/2} r="0.2"></circle>
                <path d="M ${(t.x+s.x)/2-.1} ${(t.y+s.y)/2} h 0.2 M ${(t.x+s.x)/2} ${(t.y+s.y)/2-.1} v 0.2"></path></g>`})}
            ${m.map((t,e)=>U`<circle data-vertex=${e} class="vertex ${e===this.selVertex?"on":""}" cx=${t.x} cy=${t.y} r="0.26"></circle>`)}`:K}
        ${"shape"===this.tool&&this.shapePts.length?U`<polyline class="draft" points=${lr(this.cursor?[...this.shapePts,this.cursor]:this.shapePts)}></polyline>
            ${this.shapePts.map((t,e)=>U`<circle class="ptdot ${0===e&&this.shapePts.length>=3?"close":""}" cx=${t.x} cy=${t.y} r=${0===e?.24:.15}></circle>`)}`:K}
        ${"wall"===this.tool&&this.wallStart?U`<circle class="ptdot" cx=${this.wallStart.x} cy=${this.wallStart.y} r="0.18"></circle>
            ${this.cursor?U`<line class="draft-wall" x1=${this.wallStart.x} y1=${this.wallStart.y} x2=${this.cursor.x} y2=${this.cursor.y}></line>`:K}`:K}
        ${"shape"!==this.tool&&"wall"!==this.tool||!this.cursor?K:U`<circle class="cursor" cx=${this.cursor.x} cy=${this.cursor.y} r="0.1"></circle>`}
      </svg>

      ${this.toolPanel()}

      ${this.floor?B`<div class="panel floor">
            <label class="field inline grow">
              <span>${t("floor_name")}</span>
              <input type="text" .value=${this.floor.name} @change=${t=>this.edit(e=>e.name=t.target.value||e.name)} />
            </label>
            ${(()=>{const e=this.live.wall??this.floor.wallHeight??_n,s=t=>Math.min(3,Math.max(.5,Math.round(100*t)/100));return this.stepper(t("wall_height"),`${e.toFixed(2)} m`,e,.5,3,.05,.05,"wall",t=>this.edit(e=>e.wallHeight=s(t)),t=>this.edit(e=>e.wallHeight=s((e.wallHeight??_n)+t)))})()}
            <button class="danger" @click=${()=>this.removeFloor(this.floor.id)}>${Ki(oe,18)}${t("delete_floor")}</button>
          </div>`:K}
    `}};cr.styles=[ao,uo,r`
      :host {
        display: grid;
        gap: 12px;
      }
      .history-tools, .exact-fields { display: flex; flex-wrap: wrap; gap: 8px; }
      .history-tools .soft[aria-pressed="true"] { border-color: var(--sn-accent); color: var(--sn-accent); }
      .precise { max-width: 120px; padding: 6px; border-radius: 8px; color: var(--sn-text); background: transparent; border: 1px solid var(--sn-glass-border); }
      .furn-label { fill: var(--sn-text); font-size: 0.28px; text-anchor: middle; pointer-events: none; }
      .locked { opacity: .65; }
      .missing-link { flex-basis: 100%; color: var(--sn-warm, #ffad75); margin: 0; font-size: 12px; }
      .suggest { flex-basis: 100%; display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: 12px; color: var(--sn-text-dim); }
      .suggest button { height: 32px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--sn-accent); background: rgba(181, 220, 143, 0.15); color: var(--sn-text); font: inherit; font-size: 12px; cursor: pointer; }
      .measurement { stroke: var(--sn-accent); stroke-width: .06; stroke-dasharray: .15 .08; pointer-events: none; }
      .soft:disabled, .danger:disabled { opacity: .4; cursor: default; }
      .tool-measure .room, .tool-measure .furn { pointer-events: none; }
      .bar {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        justify-content: space-between;
      }
      .floors,
      .tools {
        display: flex;
        gap: 6px;
        padding: 5px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid var(--sn-glass-border);
      }
      .floors button,
      .tools button {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 36px;
        padding: 0 14px;
        border-radius: 999px;
        border: 0;
        background: none;
        color: var(--sn-text);
        font-size: 13px;
        cursor: pointer;
      }
      .floors button.on,
      .tools button.on {
        background: var(--sn-accent);
        color: #1d1b30;
      }
      .floors .add {
        padding: 0 10px;
      }
      .floors label.scan {
        display: inline-flex;
        align-items: center;
        height: 36px;
        border-radius: 999px;
        color: var(--sn-text);
        cursor: pointer;
      }
      .hint {
        margin: 0;
        font-size: 13px;
        color: var(--sn-text-dim);
      }
      .board {
        width: 100%;
        height: min(56vh, 560px);
        border-radius: 20px;
        background: rgba(0, 0, 0, 0.18);
        border: 1px solid var(--sn-glass-border);
        touch-action: none;
        cursor: crosshair;
        direction: ltr;
        user-select: none;
        -webkit-user-select: none;
      }
      .board.tool-photo {
        cursor: move;
      }
      .g1 {
        stroke: rgba(255, 255, 255, 0.06);
        stroke-width: 0.02;
      }
      .g2 {
        stroke: rgba(255, 255, 255, 0.14);
        stroke-width: 0.03;
      }
      .underlay {
        pointer-events: none;
      }
      .room polygon {
        fill: rgba(255, 255, 255, 0.1);
        stroke: rgba(255, 255, 255, 0.25);
        stroke-width: 0.03;
        cursor: move;
      }
      .room.loose polygon {
        fill: rgba(255, 180, 120, 0.1);
      }
      .room.sel polygon {
        fill: color-mix(in srgb, var(--sn-accent) 28%, transparent);
        stroke: var(--sn-accent);
        stroke-width: 0.06;
      }
      .room text {
        fill: var(--sn-text);
        text-anchor: middle;
        dominant-baseline: middle;
        pointer-events: none;
      }
      .room text.dim {
        fill: var(--sn-text-dim);
      }
      .wall {
        stroke: var(--sn-text);
        stroke-width: 0.12;
        stroke-linecap: square;
        pointer-events: none;
      }
      .door {
        stroke: var(--sn-warm, #ff8a3d);
        stroke-width: 0.12;
        stroke-dasharray: 0.12 0.1;
        pointer-events: none;
      }
      .furn {
        pointer-events: none;
      }
      .tool-furniture .furn {
        pointer-events: auto;
        cursor: move;
      }
      .furn rect {
        fill: rgba(255, 255, 255, 0.16);
        stroke: rgba(255, 255, 255, 0.45);
        stroke-width: 0.025;
      }
      .furn.linked rect {
        stroke: var(--sn-accent);
      }
      .furn.sel rect {
        fill: color-mix(in srgb, var(--sn-accent) 35%, transparent);
        stroke: var(--sn-accent);
        stroke-width: 0.05;
      }
      .furn path {
        fill: var(--sn-text);
        opacity: 0.85;
      }
      .sliders {
        flex-basis: 100%;
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        gap: 18px;
      }
      .slider {
        display: grid;
        gap: 6px;
        flex: 1;
        min-width: 180px;
        font-size: 13px;
        color: var(--sn-text-dim);
      }
      .slider b {
        color: var(--sn-text);
        font-weight: 500;
        margin-inline-start: 6px;
      }
      .slider input {
        width: 100%;
        accent-color: var(--sn-accent-strong);
      }
      .slider.wall {
        max-width: 340px;
      }
      .step-row {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .nudge {
        flex: none;
        width: 36px;
        height: 36px;
        border-radius: 50%;
        border: 1px solid var(--sn-glass-border);
        background: rgba(255, 255, 255, 0.08);
        color: var(--sn-text);
        font-size: 18px;
        cursor: pointer;
      }
      .reset {
        height: 38px;
        padding: 0 14px;
        border-radius: 12px;
        border: 1px solid var(--sn-glass-border);
        background: none;
        color: var(--sn-text-dim);
        cursor: pointer;
      }
      .search {
        flex: none;
        width: 170px;
        height: 34px;
        padding: 0 12px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(0, 0, 0, 0.18);
        color: var(--sn-text);
        font: inherit;
        font-size: 13px;
      }
      .catalog {
        display: grid;
        gap: 10px;
        padding: 12px;
        border-radius: 18px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid var(--sn-glass-border);
      }
      .cats {
        display: flex;
        gap: 6px;
        overflow-x: auto;
      }
      .cats button {
        height: 34px;
        padding: 0 14px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: none;
        color: var(--sn-text);
        font-size: 13px;
        cursor: pointer;
        white-space: nowrap;
      }
      .cats button.on {
        background: var(--sn-accent);
        color: #1d1b30;
        border-color: transparent;
      }
      .items {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
        gap: 8px;
        max-height: 260px;
        overflow-y: auto;
      }
      .item {
        display: grid;
        justify-items: center;
        gap: 6px;
        padding: 12px 6px;
        border-radius: 16px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(255, 255, 255, 0.06);
        color: var(--sn-text);
        font-size: 12px;
        text-align: center;
        cursor: pointer;
      }
      .item.on {
        background: color-mix(in srgb, var(--sn-accent) 30%, transparent);
        border-color: var(--sn-accent);
      }
      .fname {
        font-size: 15px;
        align-self: center;
      }
      .rot {
        display: flex;
        gap: 6px;
      }
      .rot button {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        height: 44px;
        padding: 0 12px;
        border-radius: 14px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(255, 255, 255, 0.08);
        color: var(--sn-text);
        cursor: pointer;
      }
      .handle {
        fill: #fff;
        stroke: var(--sn-accent-strong);
        stroke-width: 0.06;
        cursor: nwse-resize;
      }
      .panel {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        gap: 12px;
        padding: 12px 14px;
        border-radius: 18px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid var(--sn-glass-border);
      }
      .field.inline {
        margin: 0;
        min-width: 140px;
      }
      .field.grow {
        flex: 1;
      }
      .piece-photo {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
      }
      .piece-photo img {
        width: 44px;
        height: 44px;
        object-fit: contain;
        border-radius: 10px;
        background: color-mix(in srgb, var(--sn-text) 6%, transparent);
      }
      .upload,
      .danger {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: 44px;
        padding: 0 16px;
        border-radius: 14px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(255, 255, 255, 0.08);
        color: var(--sn-text);
        font-size: 14px;
        cursor: pointer;
      }
      .danger {
        background: #8a3b2e;
        border-color: transparent;
        color: #fff;
      }
      input[type="range"] {
        width: 160px;
        accent-color: var(--sn-accent-strong);
      }
      .wall-hit {
        stroke: transparent;
        stroke-width: 0.35;
        pointer-events: none;
      }
      .tool-wall .wall-hit {
        pointer-events: stroke;
        cursor: pointer;
      }
      .wall-hit.sel {
        stroke: color-mix(in srgb, var(--sn-accent) 55%, transparent);
      }
      .open-line {
        stroke: var(--sn-accent);
        stroke-width: 0.08;
        stroke-dasharray: 0.18 0.14;
        pointer-events: none;
      }
      .tool-open .open-line {
        pointer-events: stroke;
        stroke-width: 0.3;
        stroke-opacity: 0.6;
        cursor: pointer;
      }
      .vertex {
        fill: #fff;
        stroke: var(--sn-accent-strong);
        stroke-width: 0.06;
        cursor: move;
      }
      .vertex.on {
        fill: var(--sn-accent);
      }
      .mid circle {
        fill: rgba(255, 255, 255, 0.25);
        stroke: #fff;
        stroke-width: 0.03;
        cursor: copy;
      }
      .mid path {
        stroke: #fff;
        stroke-width: 0.04;
        pointer-events: none;
      }
      .draft,
      .draft-wall {
        fill: color-mix(in srgb, var(--sn-accent) 18%, transparent);
        stroke: var(--sn-accent);
        stroke-width: 0.08;
        stroke-dasharray: 0.2 0.12;
        pointer-events: none;
      }
      .draft-wall {
        stroke-width: 0.12;
        stroke-dasharray: none;
      }
      .ptdot {
        fill: var(--sn-accent);
        stroke: #fff;
        stroke-width: 0.04;
        pointer-events: none;
      }
      .ptdot.close {
        fill: #fff;
        stroke: var(--sn-accent-strong);
        stroke-width: 0.08;
      }
      .cursor {
        fill: #fff;
        pointer-events: none;
      }
      .tool-shape,
      .tool-wall,
      .tool-door,
      .tool-open {
        cursor: crosshair;
      }
      .tool-shape .room,
      .tool-wall .room,
      .tool-door .room,
      .tool-open .room,
      .tool-furniture .room {
        pointer-events: none;
      }
      .soft,
      .ok {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: 44px;
        padding: 0 16px;
        border-radius: 14px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(255, 255, 255, 0.08);
        color: var(--sn-text);
        font-size: 14px;
        cursor: pointer;
      }
      .ok {
        background: var(--sn-accent);
        color: #1d1b30;
        border-color: transparent;
      }
      .soft:disabled,
      .ok:disabled {
        opacity: 0.4;
        cursor: default;
      }
      .tools {
        flex-wrap: wrap;
      }
    `],or([mt({attribute:!1})],cr.prototype,"ctx",2),or([ft()],cr.prototype,"floorId",2),or([ft()],cr.prototype,"tool",2),or([ft()],cr.prototype,"selected",2),or([ft()],cr.prototype,"selVertex",2),or([ft()],cr.prototype,"drag",2),or([ft()],cr.prototype,"uploading",2),or([ft()],cr.prototype,"photoBusy",2),or([ft()],cr.prototype,"placing",2),or([ft()],cr.prototype,"category",2),or([ft()],cr.prototype,"selFurn",2),or([ft()],cr.prototype,"search",2),or([ft()],cr.prototype,"shapePts",2),or([ft()],cr.prototype,"wallStart",2),or([ft()],cr.prototype,"selWall",2),or([ft()],cr.prototype,"cursor",2),or([ft()],cr.prototype,"live",2),or([ft()],cr.prototype,"selectedFurnIds",2),or([ft()],cr.prototype,"multiSelect",2),or([ft()],cr.prototype,"gridSnap",2),or([ft()],cr.prototype,"measurePoints",2),or([ft()],cr.prototype,"undoStack",2),or([ft()],cr.prototype,"redoStack",2),cr=or([ht("sn-plan-editor")],cr);const dr=/^sensor\.(.+)_trophy_level$/;const pr=(t,e)=>{const s=e?t.states[e]?.state:void 0;return void 0!==s&&""!==s&&"unknown"!==s&&"unavailable"!==s&&"None"!==s};var hr=Object.defineProperty,ur=Object.getOwnPropertyDescriptor,gr=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?ur(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&hr(e,s,a),a};const mr=[["platinum","#c9d6e3"],["gold","#e8b931"],["silver","#b9bec4"],["bronze","#c07a45"]];let fr=class extends dt{power(t){const e=this.piece.entity;if(!e)return;const s=yi(e);this.ctx.hass.callService(["switch","input_boolean","media_player"].includes(s)?s:"homeassistant",t?"turn_on":"turn_off",{entity_id:e})}play(t){this.ctx.hass.callService("script","turn_on",{entity_id:t,variables:{action:"on"}})}hours(t,e){const{hass:s,t:i}=this.ctx;if(!t||!pr(s,t))return K;const o=(a=parseFloat(s.states[t].state),!Number.isFinite(a)||a<0?{n:"0",unit:"min"}:a<1?{n:String(Math.round(60*a)),unit:"min"}:{n:(Math.round(10*a)/10).toString(),unit:"h"});var a;return B`<div class="time">
      <small>${e}</small>
      <b>${i("h"===o.unit?"console_hours":"console_minutes",{n:o.n})}</b>
    </div>`}render(){const{hass:t,t:e}=this.ctx,s=function(t,e){const s=e.game??{},i=e.entity??"",o=/^switch\.(.+)_power$/.exec(i)?.[1],a=Object.keys(t.states).map(t=>dr.exec(t)?.[1]).find(t=>!!t),n=(t,e)=>a?`${t}.${a}_${e}`:void 0,r={activity:o?`sensor.${o}_activity`:void 0,title:n("sensor","now_playing"),art:n("image","now_playing"),level:n("sensor","trophy_level"),next:n("sensor","next_level"),platinum:n("sensor","platinum_trophies"),gold:n("sensor","gold_trophies"),silver:n("sensor","silver_trophies"),bronze:n("sensor","bronze_trophies")},l={},c=["activity","play","title","art","level","next","platinum","gold","silver","bronze","today","week"];for(const d of c){const e=s[d]??r[d];e&&t.states[e]&&(l[d]=e)}return l}(t,this.piece),i=function(t,e,s){const i=s?String(t.states[s]?.attributes.power??"").toUpperCase():"";if("AWAKE"===i)return"awake";if("STANDBY"===i)return"rest";const o=e?t.states[e]?.state:void 0;return"on"===o||"playing"===o||"idle"===o||"paused"===o?"awake":"off"}(t,this.piece.entity,s.activity),o="awake"===i,a=pr(t,s.title)?t.states[s.title].state:void 0,n=a&&s.art?t.states[s.art]?.attributes.entity_picture:void 0,r=mr.filter(([e])=>pr(t,s[e])),l=pr(t,s.level)?t.states[s.level].state:void 0,c=pr(t,s.next)?Math.max(0,Math.min(100,parseFloat(t.states[s.next].state))):void 0,d=s.today&&pr(t,s.today)||s.week&&pr(t,s.week);return B`
      <div class="status ${i}">
        <span class="dot"></span>
        ${e("awake"===i?"console_awake":"rest"===i?"console_rest":"console_off")}
      </div>
      ${a?B`<div class="now">
            ${n?B`<img src=${n} alt="" />`:K}
            <div class="txt"><small>${e("console_now")}</small><b>${a}</b></div>
          </div>`:K}
      <div class="actions">
        <button class=${o?"":"on"} @click=${()=>this.power(!o)}>
          ${Ki(o?"M18.73,18C15.4,21.69 9.71,22 6,18.64C2.33,15.31 2.04,9.62 5.37,5.93C6.9,4.25 9,3.2 11.27,3C7.96,6.7 8.27,12.39 12,15.71C13.63,17.19 15.78,18 18,18C18.25,18 18.5,18 18.73,18Z":as,22)}${e(o?"console_sleep":"console_wake")}
        </button>
        ${s.play?B`<button class="play" @click=${()=>this.play(s.play)}>${Ki(ss,22)}${e("console_play")}</button>`:K}
      </div>
      ${void 0!==l||r.length?B`<section>
            <h4>${Ki(Us,16)}${e("console_trophies")}</h4>
            ${void 0!==l?B`<div class="level">
                  <b>${e("console_level",{n:l})}</b>
                  ${void 0!==c&&Number.isFinite(c)?B`<div class="bar"><span style="width:${c}%"></span></div><small>${e("console_next",{pct:Math.round(c)})}</small>`:K}
                </div>`:K}
            ${r.length?B`<div class="cups">
                  ${r.map(([i,o])=>B`<div class="cup" title=${e(`console_${i}`)}>
                      <span style="color:${o}">${Ki(Us,22)}</span>
                      <b>${t.states[s[i]].state}</b>
                      <small>${e(`console_${i}`)}</small>
                    </div>`)}
                </div>`:K}
          </section>`:K}
      ${d?B`<section>
            <h4>${Ki(Ns,16)}${e("console_playtime")}</h4>
            <div class="times">${this.hours(s.today,e("console_today"))}${this.hours(s.week,e("console_week"))}</div>
          </section>`:K}
    `}};fr.styles=[ao,r`
      :host {
        display: grid;
        gap: 14px;
      }
      .status {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
        color: var(--sn-text-dim);
      }
      .dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.25);
      }
      .awake .dot {
        background: #3d7bff;
        box-shadow: 0 0 10px #3d7bff;
      }
      .rest .dot {
        background: #ff9d3d;
      }
      .now {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px;
        border-radius: 16px;
        background: rgba(255, 255, 255, 0.06);
      }
      .now img {
        width: 64px;
        height: 64px;
        border-radius: 12px;
        object-fit: cover;
      }
      .txt {
        display: grid;
        line-height: 1.25;
      }
      .txt small,
      .time small,
      .cup small,
      .level small {
        font-size: 12px;
        color: var(--sn-text-dim);
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }
      .actions button {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        height: 52px;
        padding: 0 22px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(255, 255, 255, 0.08);
        color: var(--sn-text);
        font: inherit;
        font-size: 15px;
        cursor: pointer;
      }
      .actions .on,
      .actions .play {
        background: var(--sn-accent);
        border-color: transparent;
        color: #1d2a12;
      }
      section {
        display: grid;
        gap: 10px;
        padding: 12px;
        border-radius: 16px;
        background: rgba(255, 255, 255, 0.05);
      }
      h4 {
        display: flex;
        align-items: center;
        gap: 6px;
        margin: 0;
        font-size: 13px;
        font-weight: 500;
        color: var(--sn-text-dim);
      }
      .level {
        display: grid;
        gap: 6px;
      }
      .bar {
        height: 8px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.1);
        overflow: hidden;
      }
      .bar span {
        display: block;
        height: 100%;
        background: var(--sn-accent);
      }
      .cups {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 8px;
      }
      .cup {
        display: grid;
        justify-items: center;
        gap: 2px;
        text-align: center;
      }
      .times {
        display: flex;
        gap: 24px;
      }
      .time {
        display: grid;
      }
      .time b {
        font-size: 20px;
      }
      @media (max-width: 760px) {
        .actions {
          display: grid;
          grid-template-columns: 1fr;
        }
        .actions button {
          justify-content: center;
          width: 100%;
        }
      }
    `],gr([mt({attribute:!1})],fr.prototype,"ctx",2),gr([mt({attribute:!1})],fr.prototype,"piece",2),fr=gr([ht("sn-console-view")],fr);const br=.28,xr=(t,e,s)=>({x:t.x+(e.x-t.x)*s,y:t.y+(e.y-t.y)*s}),vr=(t,e)=>Math.hypot(e.x-t.x,e.y-t.y);function yr(t,e,s){const i=Hn(t),o=Math.max(1,Math.ceil(vr(e,s)/.08));for(let a=0;a<=o;a++){const t=xr(e,s,a/o);if(!Ln(i,t.x,t.y))return!1}return!0}function $r(t){const e=Hn(t),s=e.map(t=>t.y),i=[];let o=!1;for(let a=Math.min(...s)+br;a<=Math.max(...s)-br+1e-6;a+=.45){const s=[];for(let t=0;t<e.length;t++){const i=e[t],o=e[(t+1)%e.length];(i.y<=a&&o.y>a||o.y<=a&&i.y>a)&&s.push(i.x+(a-i.y)/(o.y-i.y)*(o.x-i.x))}s.sort((t,e)=>t-e);for(let e=0;e+1<s.length;e+=2){const n=s[e]+br,r=s[e+1]-br;if(r-n<.15)continue;const l=[{x:n,y:a},{x:r,y:a}];yr(t,l[0],l[1])&&i.push(o?l.reverse():l)}o=!o}return i}function wr(t,e,s){if(yr(t,e,s))return[s];const i=Hn(t),o=[];for(let d=0;d<i.length;d++){const t=i[(d+i.length-1)%i.length],e=i[d],s=i[(d+1)%i.length],a=(Math.atan2(t.y-e.y,t.x-e.x)+Math.atan2(s.y-e.y,s.x-e.x))/2;for(const n of[a,a+Math.PI]){const t={x:e.x+Math.cos(n)*br*1.6,y:e.y+Math.sin(n)*br*1.6};if(Ln(i,t.x,t.y)){o.push(t);break}}}const a=[e,...o,s],n=a.map(()=>1/0),r=a.map(()=>-1),l=a.map(()=>!1);for(n[0]=0;;){let e=-1;for(let t=0;t<a.length;t++)!l[t]&&n[t]<1/0&&(e<0||n[t]<n[e])&&(e=t);if(e<0||e===a.length-1)break;l[e]=!0;for(let s=0;s<a.length;s++){if(l[s]||s===e)continue;const i=n[e]+vr(a[e],a[s]);i<n[s]&&yr(t,a[e],a[s])&&(n[s]=i,r[s]=e)}}if(n[a.length-1]===1/0)return;const c=[];for(let d=a.length-1;d>0;d=r[d])c.unshift(a[d]);return c}function _r(t,e,s){const i=new Map(t.rooms.map(t=>[t.id,t])),o=t.rooms.find(t=>Ln(Hn(t),e.x,e.y));if(!o)return[];const a=function(t){const e=[];for(const s of t.doors){const i=Zn(s),o=-Math.sin(i.angle),a=Math.cos(i.angle),n=.35,r={x:i.x+o*n,y:i.y+a*n},l={x:i.x-o*n,y:i.y-a*n},c=t.rooms.find(t=>Ln(Hn(t),r.x,r.y)),d=t.rooms.find(t=>Ln(Hn(t),l.x,l.y));c&&d&&c.id!==d.id&&(e.push({a:c.id,b:d.id,inA:r,mid:{x:i.x,y:i.y},inB:l}),e.push({a:d.id,b:c.id,inA:l,mid:{x:i.x,y:i.y},inB:r}))}return e}(t),n=s.filter(t=>i.has(t)),r=[e];let l=o.id,c=e;const d=t=>{const e=function(t,e,s){if(t===e)return[];const i=new Map,o=[t],a=new Set([t]);for(;o.length;){const n=o.shift();for(const r of s.filter(t=>t.a===n&&!a.has(t.b))){if(a.add(r.b),i.set(r.b,r),r.b===e){const s=[];for(let o=e;o!==t;o=i.get(o).a)s.unshift(i.get(o));return s}o.push(r.b)}}}(l,t,a);if(!e)return!1;const s=[];let o=c,n=l;for(const a of e){const t=wr(i.get(n),o,a.inA);if(!t)return!1;s.push(...t,a.mid,a.inB),o=a.inB,n=a.b}return r.push(...s),c=o,l=t,!0},p=[...n];for(;p.length;){p.sort((t,e)=>vr(c,An(i.get(t)))-vr(c,An(i.get(e))));const t=p.shift();if(!d(t))continue;const e=i.get(t);for(const s of $r(e)){const t=wr(e,c,s[0]);t&&(r.push(...t,s[1]),c=s[1])}}if(d(o.id)){const t=wr(o,c,e);t&&r.push(...t)}return r}function kr(t,e){if(t.length<2)return{x:t[0]?.x??0,y:t[0]?.y??0,heading:0};let s=0;for(let o=1;o<t.length;o++)s+=vr(t[o-1],t[o]);let i=s>0?(e%s+s)%s:0;for(let o=1;o<t.length;o++){const e=vr(t[o-1],t[o]);if(i<=e||o===t.length-1){const s=e>0?Math.min(1,i/e):0;return{...xr(t[o-1],t[o],s),heading:Math.atan2(t[o].y-t[o-1].y,t[o].x-t[o-1].x)}}i-=e}return{...t[t.length-1],heading:0}}const Cr=38*Math.PI/180,Hr=52*Math.PI/180,Vr=Math.cos(Cr),Mr=-Math.sin(Cr),Lr=Math.sin(Cr),Ar=Math.cos(Cr),Sr=Math.sin(Hr),zr=Math.cos(Hr),Pr=1280,Or=800;function Er(t){const e=t?.photo;return!(!e||!1===e.enabled||!(e.day||e.night_off||e.night_on))}function jr(t,e,s,i,o){const a=t-i,n=e-o;return{vx:a*Ar-n*Lr,vy:-a*Lr*Sr+s*zr-n*Ar*Sr}}function Tr(t){const e=zn(t),s=e.x+e.w/2,i=e.y+e.h/2,o=t.wallHeight??_n,a=t.photo?.aspect&&t.photo.aspect>0?t.photo.aspect:1.6;if("number"==typeof t.photo?.u0&&"number"==typeof t.photo?.v0&&"number"==typeof t.photo?.scaleV&&t.photo.scaleV>0)return{aspect:a,u0:t.photo.u0,v0:t.photo.v0,scaleV:t.photo.scaleV,cx:s,cz:i};const n=[[e.x,e.y,0],[e.x+e.w,e.y,0],[e.x,e.y+e.h,0],[e.x+e.w,e.y+e.h,0],[e.x,e.y,o],[e.x+e.w,e.y+e.h,o]].map(([t,e,o])=>jr(t,e,o,s,i)),r=Math.max(...n.map(t=>t.vx))-Math.min(...n.map(t=>t.vx)),l=Math.max(...n.map(t=>t.vy))-Math.min(...n.map(t=>t.vy));return{aspect:a,u0:.5,v0:.5,scaleV:1/(1.04*Math.max(l,r/a)||10),cx:s,cz:i}}function Fr(t,e,s,i=0,o=Tr(t)){const{u:a,v:n}=function(t,e,s,i=0,o=Tr(t)){const{vx:a,vy:n}=jr(e,s,i,o.cx,o.cz);return{u:o.u0+a*o.scaleV/o.aspect,v:o.v0-n*o.scaleV}}(t,e,s,i,o);return{x:a*Pr,y:n*Or}}function Zr(t,e,s=!0,i=Tr(t)){const o=Hn(e),a=.78*(t.wallHeight??_n),n=o.map(e=>Fr(t,e.x,e.y,0,i));if(!s)return n;if(o.length<=4){const e=o.map(e=>Fr(t,e.x,e.y,a,i));return function(t){if(t.length<=3)return t;const e=[...t].sort((t,e)=>t.x-e.x||t.y-e.y),s=(t,e,s)=>(e.x-t.x)*(s.y-t.y)-(e.y-t.y)*(s.x-t.x),i=[];for(const a of e){for(;i.length>=2&&s(i[i.length-2],i[i.length-1],a)<=0;)i.pop();i.push(a)}const o=[];for(let a=e.length-1;a>=0;a--){const t=e[a];for(;o.length>=2&&s(o[o.length-2],o[o.length-1],t)<=0;)o.pop();o.push(t)}return i.pop(),o.pop(),i.concat(o)}([...n,...e])}return o.map(e=>Fr(t,e.x,e.y,.45*a,i))}function Dr(t,e){if("always"===e)return{night:1,twilight:0};if("off"===e)return{night:0,twilight:0};const s=t.states["sun.sun"],i="number"==typeof s?.attributes.elevation?s.attributes.elevation:void 0;let o,a;if(void 0!==i){const t=Math.min(1,Math.max(0,(12-i)/18));o=t*t*(3-2*t),a=Math.max(0,1-Math.abs(i-1)/11)}else{const t=new Date,e=t.getHours()+t.getMinutes()/60;if(e>=8&&e<=16.5)o=0,a=0;else if(e>16.5&&e<19.5){const t=(e-16.5)/3;o=t*t*(3-2*t),a=Math.sin(t*Math.PI)}else if(e>5&&e<8){const t=(8-e)/3;o=t*t*(3-2*t),a=Math.sin(t*Math.PI)}else o=1,a=0}return{night:o,twilight:a}}var Rr=Object.defineProperty,Ir=Object.getOwnPropertyDescriptor,Nr=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?Ir(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&Rr(e,s,a),a};function Wr(t){const e=t*Math.PI/180;return{fx:-Math.sin(e),fy:Math.cos(e),tx:Math.cos(e),ty:Math.sin(e)}}function Br(t){if(!t||["unavailable","unknown"].includes(t.state))return;const e=t.attributes.current_position;return"number"==typeof e&&Number.isFinite(e)?Math.min(1,Math.max(0,e/100)):"closed"===t.state?0:"open"===t.state?1:.5}function Ur(t,e,s){const{hass:i}=t,o=s?.area;let a;for(const[l,c]of Object.entries(i.states)){if("light"!==yi(l)||!_i(c))continue;const t=c.attributes.rgb_color;if(t&&3===t.length){if(/hyperion|ambilight|tv.*led|wled/i.test(l))return[t[0],t[1],t[2]];o&&i.entities?.[l]?.area_id===o&&/led|strip|ambient|backlight/i.test(l)&&(a=[t[0],t[1],t[2]])}}if(a)return a;const n=e.entity?i.states[e.entity]:void 0,r=String(n?.attributes.app_name??"").toLowerCase();return/netflix|youtube/.test(r)?[220,72,92]:/spotify|music/.test(r)?[78,212,134]:/disney|apple|prime|plex/.test(r)?[94,168,255]:[108,164,255]}let qr=class extends dt{constructor(){super(...arguments),this.lives=[],this.lowfx=!1,this.focused=!1,this.animSec=0,this.raf=0,this.lastTs=0,this.pathCache=new Map,this.entered=!1}connectedCallback(){super.connectedCallback(),this.syncAnim()}disconnectedCallback(){super.disconnectedCallback(),cancelAnimationFrame(this.raf),this.raf=0}updated(){this.syncAnim(),this.entered||(this.entered=!0)}hasActiveRobot(){if(this.lowfx||!this.floor||!this.ctx)return!1;for(const t of this.floor.furniture??[]){if(!/^robot/.test(t.type)||!t.entity)continue;const e=this.ctx.hass.states[t.entity]?.state;if("cleaning"===e||"returning"===e)return!0}return!1}syncAnim(){const t=this.hasActiveRobot();if(t&&!this.raf){this.lastTs=performance.now();const t=e=>{const s=Math.min(.1,(e-this.lastTs)/1e3);this.lastTs=e,this.animSec+=s,this.hasActiveRobot()?this.raf=requestAnimationFrame(t):this.raf=0};this.raf=requestAnimationFrame(t)}else!t&&this.raf&&(cancelAnimationFrame(this.raf),this.raf=0)}getRobotRoute(t){const e=t.entity,s=this.robotTargets?.get(e),i=s?.length?s:this.floor.rooms.map(t=>t.id),o=`${this.floor.id}:${t.x.toFixed(2)},${t.y.toFixed(2)}:${i.join(",")}`,a=this.pathCache.get(e);if(a&&a.key===o)return a.pts;const n=_r(this.floor,{x:t.x,y:t.y},i);return this.pathCache.set(e,{key:o,pts:n}),n}pickEntity(t,e,s,i){t.stopPropagation(),this.dispatchEvent(new CustomEvent("photo-entity",{detail:{entity:e,x:s,y:i},bubbles:!0,composed:!0}))}render(){const{floor:t,ctx:e,rect:s}=this;if(!t?.photo||!e||!s||s.width<10||s.height<10)return K;const i=t.photo,o=Tr(t),{hass:a,config:n}=e,{night:r,twilight:l}=Dr(a,n.settings.plan_dark),c=new Map(this.lives.map(t=>[t.roomId,t])),d=i.day||i.night_off||i.night_on||"",p=i.night_off||i.day||"",h=i.night_on||i.day||"",u=n.home.weather??Object.keys(a.states).find(t=>t.startsWith("weather.")),g=u?a.states[u]?.state??"":"",m=r<.45&&!/rain|pouring|cloud|fog|snow|lightning|hail/.test(g),f=new Map,b=new Map,x=new Map,v=(t.furniture??[]).filter(t=>"window"===t.type&&t.entity&&a.states[t.entity]);for(const A of t.rooms)f.set(A.id,Zr(t,A,!0,o));for(const A of v){const e=Br(a.states[A.entity]);if(void 0===e)continue;const s=a.entities?.[A.entity]?.area_id,i=(s?t.rooms.find(t=>t.area===s):void 0)??t.rooms.find(t=>{const e=t.x-.35,s=t.y-.35,i=t.w+.7,o=t.h+.7;return A.x>=e&&A.x<=e+i&&A.y>=s&&A.y<=s+o});i&&(b.set(i.id,(b.get(i.id)??0)+e),x.set(i.id,(x.get(i.id)??0)+1))}const y=t.rooms.map(t=>({room:t,live:c.get(t.id),poly:f.get(t.id)})).filter(t=>!!t.live?.light),$=t.rooms.map(t=>{const e=x.get(t.id)??0;if(!e||c.get(t.id)?.light)return;const s=(b.get(t.id)??1)/e,i=(1-r)*Math.max(0,1-s)*.42;return i>.04?{room:t,dim:i,poly:f.get(t.id)}:void 0}).filter(t=>!!t),w=(t.furniture??[]).filter(t=>/^(tv|tv_wall|tv_stand|monitor)/.test(t.type)&&t.entity&&a.states[t.entity]).map(s=>{const i=a.states[s.entity];if(!!["off","standby","unavailable","unknown"].includes(i.state))return;const o=t.rooms.find(t=>Ln(Hn(t),s.x,s.y));return{f:s,st:i,playing:"playing"===i.state,rgb:Ur(e,s,o)}}).filter(t=>!!t),_=(t.furniture??[]).filter(t=>["ac","ac_floor"].includes(t.type)&&t.entity&&a.states[t.entity]).map(t=>{const e=a.states[t.entity];if(["off","unavailable","unknown"].includes(e.state))return;const s=String(e.attributes.hvac_action??e.state),i=/heat/.test(s)?"heat":/cool/.test(s)?"cool":void 0;return i?{f:t,kind:i}:void 0}).filter(t=>!!t),k=(t.furniture??[]).filter(t=>/^robot/.test(t.type)&&t.entity&&a.states[t.entity]).map(t=>{const e=a.states[t.entity],s="cleaning"===e.state||"returning"===e.state,i=s?this.getRobotRoute(t):[];return{f:t,st:e,active:s,route:i,pos:s&&i.length>=2?kr(i,.75*this.animSec):{x:t.x,y:t.y,heading:0}}}),C=`sn-lit-mask-${t.id}`,H=`sn-lit-blur-${t.id}`,V=`sn-glow-blur-${t.id}`,M=t=>t.map(t=>`${t.x.toFixed(1)},${t.y.toFixed(1)}`).join(" "),L=.28+.72*r;return B`
      <div
        class="stage ${this.lowfx?"lowfx":"intro"} ${this.focused?"focused":""}"
        style="left:${s.left.toFixed(1)}px; top:${s.top.toFixed(1)}px; width:${s.width.toFixed(1)}px; height:${s.height.toFixed(1)}px"
      >
        <!-- Layer 1: Daytime architectural render -->
        ${d?B`<img class="layer base" src=${d} alt="" draggable="false" />`:K}

        <!-- Layer 2: Nighttime lights-OFF render, smoothly crossfading with sun elevation -->
        ${p&&p!==d?B`<img class="layer night-off" src=${p} alt="" draggable="false" style="opacity:${r.toFixed(3)}" />`:K}

        <!-- Layer 3: Per-room warm 2700K Night-ON render revealed through soft feathered room masks -->
        <svg class="fx" viewBox="0 0 ${Pr} ${Or}" preserveAspectRatio="none">
          <defs>
            ${this.lowfx?K:U`
                <filter id=${H} x="-15%" y="-15%" width="130%" height="130%">
                  <feGaussianBlur stdDeviation="11" />
                </filter>
                <filter id=${V} x="-35%" y="-35%" width="170%" height="170%">
                  <feGaussianBlur stdDeviation="16" />
                </filter>
              `}
            <mask id=${C}>
              <rect x="0" y="0" width=${Pr} height=${Or} fill="black" />
              <g filter=${this.lowfx?K:`url(#${H})`}>
                ${y.map(({room:t,live:e,poly:s})=>{const i=Math.min(1,(.38+.62*e.light.level)*L);return U`<polygon
                    class="room-lit-poly"
                    data-room=${t.id}
                    points=${M(s)}
                    fill="white"
                    fill-opacity=${i.toFixed(3)}
                  />`})}
              </g>
            </mask>
          </defs>

          <!-- Warm 2700K lit interior layer masked cleanly per lit room -->
          ${h&&y.length?U`<image
                href=${h}
                x="0"
                y="0"
                width=${Pr}
                height=${Or}
                preserveAspectRatio="none"
                mask="url(#${C})"
              />`:K}

          <!-- Golden sunset/sunrise ambient glaze -->
          ${l>.06?U`<rect
                x="0"
                y="0"
                width=${Pr}
                height=${Or}
                fill="rgba(255, 146, 72, ${(.14*l).toFixed(3)})"
                style="mix-blend-mode: soft-light"
              />`:K}

          <!-- Daytime room darkening when blinds are closed -->
          ${$.map(({poly:t,dim:e})=>U`<polygon
              points=${M(t)}
              fill="rgba(8, 12, 24, ${e.toFixed(3)})"
              filter=${this.lowfx?K:`url(#${H})`}
            />`)}

          <!-- Vibrant live RGB colour glow for coloured smart lights -->
          ${y.map(({live:t,poly:e})=>{const s=t.light.rgb,i=function([t,e,s]){const i=Math.max(t,e,s),o=Math.min(t,e,s);return i>0?(i-o)/i:0}(s);if(i<.28)return K;const o=Math.min(.46,i*(.22+.34*r)*t.light.level);return U`<polygon
              points=${M(e)}
              fill="rgb(${s[0]}, ${s[1]}, ${s[2]})"
              fill-opacity=${o.toFixed(3)}
              filter=${this.lowfx?K:`url(#${V})`}
              style="mix-blend-mode: screen"
            />`})}

          <!-- Subtle daytime sunbeams entering through open windows -->
          ${m?v.map(e=>{const s=Br(a.states[e.entity]);if(void 0===s||s<.55)return K;const{fx:i,fy:n,tx:l,ty:c}=Wr(e.rot),d={x:e.x+.4*i,y:e.y+.4*n},p=t.rooms.some(t=>Ln(Hn(t),d.x,d.y))?1:-1,h=i*p,u=n*p,g=Fr(t,e.x-.45*l,e.y-.45*c,.45,o),m=Fr(t,e.x+.45*l,e.y+.45*c,.45,o),f=Fr(t,e.x+.6*l+1.45*h,e.y+.6*c+1.45*u,.02,o),b=Fr(t,e.x-.6*l+1.45*h,e.y-.6*c+1.45*u,.02,o),x=(.24*(s-.5)*(1-r)).toFixed(3);return U`<polygon
                  points="${g.x.toFixed(1)},${g.y.toFixed(1)} ${m.x.toFixed(1)},${m.y.toFixed(1)} ${f.x.toFixed(1)},${f.y.toFixed(1)} ${b.x.toFixed(1)},${b.y.toFixed(1)}"
                  fill="rgba(255, 240, 198, ${x})"
                  filter=${this.lowfx?K:`url(#${V})`}
                  style="mix-blend-mode: screen"
                />`}):K}

          <!-- Live TV screen + Hyperion / ambient wall & floor light spill -->
          ${w.map(({f:e,playing:s,rgb:i})=>{const{fx:a,fy:n,tx:l,ty:c}=Wr(e.rot),d=`rgb(${i[0]}, ${i[1]}, ${i[2]})`,p=Fr(t,e.x-.68*l,e.y-.68*c,.68,o),h=Fr(t,e.x+.68*l,e.y+.68*c,.68,o),u=Fr(t,e.x-.95*l+1.65*a,e.y-.95*c+1.65*n,.04,o),g=Fr(t,e.x+.95*l+1.65*a,e.y+.95*c+1.65*n,.04,o),m=(.28+.34*r).toFixed(3);return U`<g class="tv-live ${s&&!this.lowfx?"playing":""}">
              <polygon
                points="${p.x.toFixed(1)},${p.y.toFixed(1)} ${h.x.toFixed(1)},${h.y.toFixed(1)} ${g.x.toFixed(1)},${g.y.toFixed(1)} ${u.x.toFixed(1)},${u.y.toFixed(1)}"
                fill=${d}
                fill-opacity=${m}
                filter=${this.lowfx?K:`url(#${V})`}
                style="mix-blend-mode: screen"
              />
              <line
                x1=${p.x.toFixed(1)} y1=${p.y.toFixed(1)}
                x2=${h.x.toFixed(1)} y2=${h.y.toFixed(1)}
                stroke=${d}
                stroke-width="8"
                stroke-linecap="round"
                stroke-opacity="0.95"
                filter=${this.lowfx?K:`url(#${H})`}
              />
              <line
                x1=${p.x.toFixed(1)} y1=${p.y.toFixed(1)}
                x2=${h.x.toFixed(1)} y2=${h.y.toFixed(1)}
                stroke="#ffffff"
                stroke-width="3"
                stroke-linecap="round"
                stroke-opacity="0.88"
              />
            </g>`})}

          <!-- Live AC airflow waves (blue cooling / warm orange heating) -->
          ${_.map(({f:e,kind:s})=>{const{fx:i,fy:a,tx:n,ty:r}=Wr(e.rot),l="cool"===s?"#6cd6ff":"#ff9d52";return U`<g class="ac-flow ${s} ${this.lowfx?"still":""}">
              ${[-.24,0,.24].map((s,c)=>{const d=Fr(t,e.x+n*s+.12*i,e.y+r*s+.12*a,.72,o),p=Fr(t,e.x+n*(1.45*s)+.9*i,e.y+r*(1.45*s)+.9*a,.42,o),h=Fr(t,e.x+n*(2*s)+1.85*i,e.y+r*(2*s)+1.85*a,.14,o);return U`<path
                  class="air-line"
                  style="animation-delay:${.28*c}s"
                  d="M ${d.x.toFixed(1)} ${d.y.toFixed(1)} Q ${p.x.toFixed(1)} ${p.y.toFixed(1)} ${h.x.toFixed(1)} ${h.y.toFixed(1)}"
                  fill="none"
                  stroke=${l}
                  stroke-width="3.2"
                  stroke-linecap="round"
                  stroke-opacity="0.85"
                />`})}
            </g>`})}

          <!-- Live Robot Vacuum path & gliding puck -->
          ${k.map(({f:e,active:s,route:i,pos:a})=>{const n=Fr(t,a.x,a.y,.08,o),r=s&&i.length>=2?i.map(e=>Fr(t,e.x,e.y,.04,o)):[];return U`<g class="robot-live ${s?"active":""}">
              ${r.length>=2?U`<polyline
                    points=${M(r)}
                    fill="none"
                    stroke="#6fe7ff"
                    stroke-width="2"
                    stroke-opacity="0.18"
                    stroke-dasharray="5 7"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />`:K}
              ${s&&!this.lowfx?U`<circle class="robot-ring" cx=${n.x.toFixed(1)} cy=${n.y.toFixed(1)} r="16" fill="none" stroke="#6fe7ff" stroke-width="2" />`:K}
              <circle
                cx=${n.x.toFixed(1)}
                cy=${n.y.toFixed(1)}
                r=${s?"10.5":"8"}
                fill=${s?"#182433":"rgba(24,30,42,0.85)"}
                stroke=${s?"#6fe7ff":"rgba(255,255,255,0.55)"}
                stroke-width="2.2"
                class="hit-el"
                @pointerdown=${t=>t.stopPropagation()}
                @click=${t=>this.pickEntity(t,e.entity,a.x,a.y)}
              />
              <circle cx=${n.x.toFixed(1)} cy=${n.y.toFixed(1)} r="3.2" fill=${s?"#7ff0ff":"#a8b4c8"} />
            </g>`})}
        </svg>

        <!-- Interactive miniature shade status pills right at each linked window -->
        <div class="shades">
          ${v.map(e=>{const s=a.states[e.entity],i=Br(s);if(void 0===i)return K;const n=Fr(t,e.x,e.y,.56,o),r=Math.round(100*i),l=100-r;return B`<button
              class="shade-pill ${r<25?"closed":""}"
              style="left:${(n.x/Pr*100).toFixed(2)}%; top:${(n.y/Or*100).toFixed(2)}%"
              title="${s.attributes.friendly_name??e.entity} · ${r}%"
              @pointerdown=${t=>t.stopPropagation()}
              @click=${t=>this.pickEntity(t,e.entity,e.x,e.y)}
            >
              <span class="bar"><i style="height:${l}%"></i></span>
              <span>${r}%</span>
            </button>`})}
        </div>
      </div>
    `}};qr.styles=r`
    :host {
      position: absolute;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
      z-index: 0;
    }
    .stage {
      position: absolute;
      transform-origin: center center;
      filter: drop-shadow(0 26px 40px rgba(0, 0, 0, 0.44));
      will-change: left, top, width, height;
    }
    .stage.lowfx {
      filter: drop-shadow(0 10px 18px rgba(0, 0, 0, 0.3));
    }
    .stage.intro {
      animation: cinema-in 0.9s cubic-bezier(0.16, 1, 0.3, 1) both;
    }
    @keyframes cinema-in {
      from {
        opacity: 0;
        transform: translateY(20px) scale(0.92);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }
    .layer {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: fill;
      user-select: none;
      pointer-events: none;
      transition: opacity 0.8s ease;
    }
    .fx {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      overflow: visible;
    }
    .room-lit-poly {
      transition: fill-opacity 0.55s ease;
    }
    .tv-live.playing {
      animation: tv-pulse 3.6s ease-in-out infinite;
    }
    @keyframes tv-pulse {
      0%, 100% { opacity: 0.92; }
      50% { opacity: 1; }
    }
    .ac-flow:not(.still) .air-line {
      stroke-dasharray: 18 14;
      animation: air-drift 1.45s linear infinite;
    }
    @keyframes air-drift {
      from { stroke-dashoffset: 32; }
      to { stroke-dashoffset: 0; }
    }
    .robot-ring {
      transform-box: fill-box;
      transform-origin: center;
      animation: robot-ping 2.1s ease-out infinite;
    }
    @keyframes robot-ping {
      0% { transform: scale(0.7); opacity: 0.85; }
      100% { transform: scale(1.65); opacity: 0; }
    }
    .hit-el {
      pointer-events: auto;
      cursor: pointer;
    }
    .shades {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .shade-pill {
      position: absolute;
      transform: translate(-50%, -50%);
      pointer-events: auto;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      height: 22px;
      padding: 0 7px 0 5px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.28);
      background: rgba(14, 18, 30, 0.68);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: rgba(255, 255, 255, 0.92);
      font-size: 10.5px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
      transition: transform 0.15s ease, background 0.2s ease, border-color 0.2s ease;
    }
    .stage.lowfx .shade-pill {
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
      background: rgba(14, 18, 30, 0.88);
    }
    .shade-pill:hover {
      transform: translate(-50%, -50%) scale(1.08);
      background: rgba(24, 30, 48, 0.86);
    }
    .shade-pill.closed {
      border-color: rgba(132, 184, 255, 0.55);
      background: rgba(20, 32, 56, 0.82);
    }
    .shade-pill .bar {
      position: relative;
      width: 8px;
      height: 11px;
      border-radius: 2px;
      border: 1px solid rgba(255, 255, 255, 0.55);
      overflow: hidden;
      background: rgba(255, 255, 255, 0.1);
    }
    .shade-pill .bar i {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      display: block;
      background: linear-gradient(180deg, #9ec8ff, #dcebff);
      transition: height 0.35s ease;
    }
    @media (prefers-reduced-motion: reduce) {
      .stage.intro,
      .tv-live.playing,
      .ac-flow .air-line,
      .robot-ring {
        animation: none !important;
      }
    }
  `,Nr([mt({attribute:!1})],qr.prototype,"ctx",2),Nr([mt({attribute:!1})],qr.prototype,"floor",2),Nr([mt({attribute:!1})],qr.prototype,"lives",2),Nr([mt({attribute:!1})],qr.prototype,"rect",2),Nr([mt({attribute:!1})],qr.prototype,"robotTargets",2),Nr([mt({type:Boolean})],qr.prototype,"lowfx",2),Nr([mt({type:Boolean})],qr.prototype,"focused",2),Nr([ft()],qr.prototype,"animSec",2),qr=Nr([ht("sn-photo-plan")],qr);var Kr=Object.defineProperty,Yr=Object.getOwnPropertyDescriptor,Gr=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?Yr(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&Kr(e,s,a),a};const Xr={top:88,high:66,normal:52,low:32,eye:12},Qr=[[120,160,255],[255,255,255],[255,214,170],[255,138,61]],Jr=[15,30,60,90,120],tl=t=>{try{return localStorage.getItem(t)}catch{return null}},el=(t,e)=>{try{return localStorage.setItem(t,e),!0}catch{return!1}},sl={light:"light lamp ضو ضوء اضاءة إضاءة لمبة",media_player:"tv media screen تلفزيون شاشة ميديا",climate:"ac air مكيف تكييف",fan:"fan مروحة",binary_sensor:"sensor حساس حسّاس",cover:"cover blind ستارة برداية"};let il=class extends dt{constructor(){super(...arguments),this.big=!1,this.pick=!1,this.timerMenu=!1,this.timers={},this.failed=!1,this.builtKey="",this.effectsKey="",this.alertsKey="",this.palette="",this.resize=new ResizeObserver(([t])=>this.scene?.resize(t.contentRect.width,t.contentRect.height)),this.pointers=new Map,this.addMenu=!1,this.addCat="living",this.addQuery="",this.linkMenu=!1,this.linkQuery="",this.photoBusy=!1,this.tapZoom="1"===tl("sn-plan-tapzoom"),this.view=tl("sn-plan-view")in Xr?tl("sn-plan-view"):"normal",this.viewMenu=!1,this.flat=null===tl("sn-plan-flat")?void 0:"1"===tl("sn-plan-flat"),this.hideFrontWalls=null===tl("sn-plan-hide-front-walls")?void 0:"1"===tl("sn-plan-hide-front-walls"),this.heatmap="1"===tl("sn-plan-heatmap"),this.statusMarks="0"!==tl("sn-plan-status-marks"),this.barePref=null===tl("sn-plan-bare")?void 0:"1"===tl("sn-plan-bare"),this.sceneMoving=!1,this.powerLabels="1"===tl("sn-plan-power-labels"),this.photoMode=null===tl("sn-plan-photo")?void 0:"1"===tl("sn-plan-photo"),this.robotTargets=new Map,this.telemetryCache=new Map,this.timerReadAt=Date.now(),this.timerPollAt=0,this.timerLoading=!1,this.timerFetched=!1,this.focusRequest=0,this.externalFocus=async t=>{if(this.pick||this.big||!this.ctx?.hass)return;const e=t.detail?.entityId;if(!e||!this.ctx.hass.states[e])return;const s=++this.focusRequest,i=this.ctx.config.plan.floors.find(t=>(t.furniture??[]).some(t=>t.entity===e)||Jn(this.ctx.hass,this.ctx.config,t).some(t=>t.id===e));if(!i)return void this.ctx.toast(this.text("الجهاز غير مربوط بمكان على المخطط.","This device has no location on the plan."));if(this.floorId=i.id,this.ring=void 0,await this.updateComplete,await this.ensureScene(),s!==this.focusRequest||!this.isConnected)return;this.sync();const o=i.furniture?.find(t=>t.entity===e),a=o??Jn(this.ctx.hass,this.ctx.config,i).find(t=>t.id===e);a&&this.focusDevice(e,a)},this.summaryCache=new Map,this.bakedMode=null===tl("sn-plan-baked")?void 0:"1"===tl("sn-plan-baked"),this.robotAsked=new Set,this.down=t=>{if(!t.target.closest(".dev, .ring, .bubble, .ui")){if(t.currentTarget.setPointerCapture(t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),1===this.pointers.size){if(this.gesture={moved:!1,rotate:2===t.button||t.shiftKey},this.arranging&&this.arrangePiece){const e=this.pickAt(t),s=this.scene.piecePos(this.arrangePiece);if(e?.id===this.arrangePiece&&s){const i=this.planPoint(t);this.gesture.piece={id:e.id,dx:s.x-i.x,dy:s.y-i.y,x:s.x,y:s.y}}}const e=this.ctx.editing||this.pick?void 0:this.bakedTarget(t),s=e||this.ctx.editing||this.pick||!this.scene?void 0:this.pickAt(t);if(e){const s=this.gesture;s.hold=window.setTimeout(()=>{s.moved||(s.held=!0,navigator.vibrate?.(10),this.showPulse(t),this.ringAt={x:e.x,y:e.y},this.openRing(e.hold??e.entity))},450)}if(s?.entity){const t=this.gesture;t.hold=window.setTimeout(()=>{t.moved||(t.held=!0,navigator.vibrate?.(10),this.ringAt=this.scene.piecePos(s.id),this.openRing(s.entity))},450)}}if(2===this.pointers.size){const[t,e]=[...this.pointers.values()];this.gesture={moved:!0,pinch:Math.hypot(t.x-e.x,t.y-e.y),twist:Math.atan2(e.y-t.y,e.x-t.x)}}}},this.move=t=>{const e=this.pointers.get(t.pointerId);if(!e||!this.scene)return;const s={x:t.clientX,y:t.clientY};if(this.pointers.set(t.pointerId,s),2===this.pointers.size&&this.gesture?.pinch){const[t,i]=[...this.pointers.values()],o=Math.hypot(t.x-i.x,t.y-i.y);this.scene.zoomBy(o/this.gesture.pinch),this.gesture.pinch=o;const a=Math.atan2(i.y-t.y,i.x-t.x);let n=a-(this.gesture.twist??a);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),this.gesture.twist=a,Math.abs(n)>.002&&this.scene.rotateBy(180*-n/Math.PI,!1),void(this.bakedActive&&this.scene.pan((s.x-e.x)/2,(s.y-e.y)/2))}const i=s.x-e.x,o=s.y-e.y;if(this.gesture&&!this.gesture.moved&&Math.hypot(i,o)<3)return;this.gesture&&(this.gesture.moved=!0,clearTimeout(this.gesture.hold));const a=this.gesture?.piece;if(a){const e=this.planPoint(t);return a.x=Math.round(20*(e.x+a.dx))/20,a.y=Math.round(20*(e.y+a.dy))/20,void this.scene.movePiece(a.id,a.x,a.y)}(this.bakedActive?!this.gesture?.rotate:!!this.gesture?.rotate)?(this.scene.rotateBy(i*(this.bakedActive?.3:.4),!1),this.bakedActive&&this.scene.tiltBy(.18*o)):this.scene.pan(i,o)},this.pulseOff=0,this.up=t=>{const e=this.gesture;if(e&&clearTimeout(e.hold),e?.piece&&e.moved){const{id:s,x:i,y:o}=e.piece;return this.pointers.delete(t.pointerId),this.gesture=void 0,void this.setPiece(s,t=>(t.x=i,t.y=o))}(e?.rotate||void 0!==e?.twist)&&this.saveAngle();const s=1===this.pointers.size&&e&&!e.moved&&!e.held;if(this.pointers.delete(t.pointerId),!s||!this.scene||!this.floor)return;if(this.ring)return void(this.ring=void 0);if(this.arranging&&this.placing){const e=this.planPoint(t);return void this.addPiece(this.placing,e)}if(this.arranging){const e=this.pickAt(t);if(this.addMenu=!1,this.linkMenu=!1,e)this.arrangePiece=e.id,this.arrangeRoom=void 0;else{const e=this.planPoint(t),s=Sn(this.floor,e.x,e.y);this.arrangePiece=void 0,this.arrangeRoom=s&&s.id!==this.arrangeRoom?s.id:void 0}return void this.scene.select(this.arrangePiece)}if(this.pick){const e=this.renderRoot.querySelector(".canvas").getBoundingClientRect(),s=this.scene.unproject(t.clientX-e.left,t.clientY-e.top),i=Sn(this.floor,s.x,s.y);return void(!i||this.pickable&&!this.pickable.has(i.id)||this.dispatchEvent(new CustomEvent("room-pick",{detail:i.id,bubbles:!0,composed:!0})))}const i=this.ctx.editing?void 0:this.bakedTarget(t);if(i)return this.showPulse(t),void(i.open?(this.ringAt={x:i.x,y:i.y},this.openRing(i.entity)):Pi(this.ctx.hass,i.entity));const o=this.ctx.editing?void 0:this.pickAt(t);if(o&&"doorbell"===this.floor?.furniture?.find(t=>t.id===o.id)?.type&&Fo(this.ctx))return void this.ctx.showSheet(Zo(this.ctx));const a=o?this.floor?.furniture?.find(t=>t.id===o.id&&"game_console"===t.type):void 0;if(a?.entity&&this.ctx.hass.states[a.entity])return void this.ctx.showSheet(function(t,e){const s=e.entity;return{title:wi(t.hass,s),titleFor:t=>wi(t.hass,s),icon:"M7,6H17A6,6 0 0,1 23,12A6,6 0 0,1 17,18C15.22,18 13.63,17.23 12.53,16H11.47C10.37,17.23 8.78,18 7,18A6,6 0 0,1 1,12A6,6 0 0,1 7,6M6,9V11H4V13H6V15H8V13H10V11H8V9H6M15.5,12A1.5,1.5 0 0,0 14,13.5A1.5,1.5 0 0,0 15.5,15A1.5,1.5 0 0,0 17,13.5A1.5,1.5 0 0,0 15.5,12M18.5,9A1.5,1.5 0 0,0 17,10.5A1.5,1.5 0 0,0 18.5,12A1.5,1.5 0 0,0 20,10.5A1.5,1.5 0 0,0 18.5,9Z",render:t=>B`<sn-console-view .ctx=${t} .piece=${e}></sn-console-view>`}}(this.ctx,a));if(o?.entity&&this.ctx.hass.states[o.entity])return["camera","sensor"].includes(yi(o.entity))?void this.ctx.openEntity(o.entity):void(this.tapZoom?this.focusDevice(o.entity,this.scene.piecePos(o.id)):(this.ringAt=this.scene.piecePos(o.id),this.openRing(o.entity)));const n=this.renderRoot.querySelector(".canvas").getBoundingClientRect(),r=this.scene.unproject(t.clientX-n.left,t.clientY-n.top),l=Sn(this.floor,r.x,r.y);if(l&&l.id!==this.focusRoom){this.focusRoom=l.id;const t=this.ctx.phone||this.big?0:Math.min(380,.42*this.clientWidth)/2+8;this.scene.flyTo(l,this.floor,this.ctx.rtl?-t:t),l.area&&this.ctx.selectRoom(l.area)}else this.unfocus()},this.wheel=t=>{t.preventDefault(),this.scene?.zoomBy(t.deltaY<0?1.1:1/1.1)}}get bare(){return this.barePref??!1===this.ctx.config.settings.plan_icons}connectedCallback(){super.connectedCallback(),window.addEventListener("sn-focus-entity",this.externalFocus),this.timerTick=window.setInterval(()=>{if(document.hidden||!this.isConnected||this.pick)return;const t=Object.entries(this.timers).map(([t])=>[t,this.remaining(t)]);t.some(([,t])=>t<=0)&&(this.timers=Object.fromEntries(t.filter(([,t])=>t>0)),this.timerReadAt=Date.now()),t.some(([,t])=>t>0)&&this.requestUpdate(),Date.now()-this.timerPollAt>3e4&&this.refreshTimers()},1e3)}telemetry(t){return this.telemetryHass!==this.ctx.hass&&(this.telemetryHass=this.ctx.hass,this.telemetryCache.clear()),this.telemetryCache.has(t)||this.telemetryCache.set(t,function(t,e){const s=t.states[e],i={unavailable:!s||["unavailable","unknown"].includes(s.state)},o=t.entities?.[e]?.device_id,a=o?Object.values(t.entities??{}).filter(t=>t.device_id===o).map(e=>t.states[e.entity_id]).filter(Boolean):[];s&&a.unshift(s);for(const n of a){if(["unavailable","unknown",""].includes(n.state))continue;const t=Number(n.state),e=n.attributes.unit_of_measurement;Number.isFinite(t)&&(void 0===i.battery&&"battery"===n.attributes.device_class&&"%"===e&&t>=0&&t<=100&&(i.battery=t),void 0===i.watts&&"power"===n.attributes.device_class&&["W","kW"].includes(e)&&(i.watts=t*("kW"===e?1e3:1)))}return i}(this.ctx.hass,t)),this.telemetryCache.get(t)}remaining(t){return Math.max(0,(this.timers[t]??0)-(Date.now()-this.timerReadAt)/1e3)}countdown(t){const e=Math.ceil(this.remaining(t));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}async refreshTimers(){if(!this.timerLoading&&!this.pick&&this.ctx?.hass){this.timerLoading=!0,this.timerPollAt=Date.now();try{const t=await this.ctx.hass.callWS({type:"smartnest_pro/timer/list"});this.isConnected&&(this.timers=Object.fromEntries(Object.entries(t).filter(([,t])=>"number"==typeof t&&Number.isFinite(t)&&t>0)),this.timerReadAt=Date.now())}catch{}finally{this.timerLoading=!1}}}cameraKey(){return`sn-plan-camera.${this.ctx.hass.user?.id??"guest"}.${this.floor?.id??""}.${this.focusRoom??"floor"}`}saveCamera(){if(!this.scene)return;const t=el(this.cameraKey(),JSON.stringify(this.scene.cameraSnapshot()));this.ctx.toast(t?this.text("تم حفظ زاوية الغرفة أو الطابق لهذه الشاشة.","Camera view saved for this room or floor on this screen."):this.text("تعذّر حفظ الزاوية؛ تخزين المتصفح غير متاح.","Could not save the view; browser storage is unavailable.")),this.viewMenu=!1}restoreCamera(){try{const t=JSON.parse(tl(this.cameraKey())??"null");if(!yn(t)||!this.scene)return void this.ctx.toast(this.text("ما في زاوية محفوظة لهذا المكان.","No saved camera view for this location."));this.flat=!1,el("sn-plan-flat","0"),this.scene.setFlatView(!1),this.scene.restoreCamera(t),this.viewMenu=!1}catch{this.ctx.toast(this.text("تعذّر قراءة الزاوية المحفوظة.","Saved camera view could not be read."))}}get isFlat(){return this.flat??"2d"===this.ctx.config.settings.plan_view}get lightQuality(){const t=this.ctx.config.settings;if(t.reduce_effects||"light"===t.performance)return!0;if("high"===t.performance)return!1;const e=navigator.deviceMemory;return"number"==typeof e&&e<=4||navigator.hardwareConcurrency>0&&navigator.hardwareConcurrency<=4}text(t,e){return"ar"===this.ctx.lang?t:e}floorSummary(t){this.summaryHass===this.ctx.hass&&this.summaryConfig===this.ctx.config||(this.summaryHass=this.ctx.hass,this.summaryConfig=this.ctx.config,this.summaryCache.clear());const e=this.summaryCache.get(t.id);if(void 0!==e)return e;const s=this.lives(t).filter(t=>t.occupied).length,i=[...new Set(t.rooms.flatMap(t=>t.area?Li(this.ctx.hass,t.area,this.ctx.config.rooms[t.area]?.hidden):[]))].filter(t=>"light"===yi(t)&&_i(this.ctx.hass.states[t])).length,o=this.text(`${s} غرف مشغولة · ${i} أضواء`,`${s} occupied · ${i} lights`);return this.summaryCache.set(t.id,o),o}get floor(){const t=this.ctx.config.plan.floors;return t.find(t=>t.id===(this.fixedFloor??this.floorId))??t[0]}get bakedActive(){const t=this.floor?.model;return!(!t?.glb||!1===t.enabled||!1===this.bakedMode)&&((!fi(this.ctx.config)||!0===this.bakedMode)&&(!this.ctx.editing&&!this.arranging&&!this.pick))}get photoActive(){const t=this.floor;return!this.bakedActive&&(!(!t||!Er(t)||!1===this.photoMode)&&(!(this.ctx.editing||this.arranging||this.pick||this.isFlat||this.heatmap)&&(!!this.scene&&(Math.abs(this.scene.azimuthDeg-38)<1.5&&Math.abs(this.scene.elevationDeg-52)<1.5))))}togglePhotoMode(){const t=!this.photoActive;this.photoMode=t,el("sn-plan-photo",t?"1":"0"),t&&this.scene&&(this.flat=!1,el("sn-plan-flat","0"),this.view="normal",this.scene.resetPhotoAngle())}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect(),this.focusRequest++,clearInterval(this.timerTick),window.removeEventListener("sn-focus-entity",this.externalFocus),this.scene?.dispose(),this.scene=void 0,this.loading=void 0,this.builtKey=""}async ensureScene(){if(this.scene||this.loading)return this.loading;const e=this.renderRoot.querySelector(".canvas");return e?(this.loading=Promise.all([t(()=>import("./scene-C5NyFJRL.js"),[]),t(()=>import("./models-CttsqgOt.js").then(t=>t.ad),[])]).then(([{PlanScene:t},{setModelBase:s}])=>{if(!this.isConnected)return;s(this.ctx.assetBase.replace(/static\/?$/,"models"));const i=new t(e,this.ctx.palette,!0);i.onRender=()=>{this.sceneMoving&&this.bakedActive||this.requestUpdate()},i.onMotion=t=>{this.sceneMoving=t,this.requestUpdate()},this.pick||(i.hass=()=>this.ctx.hass),this.scene=i;if(!(Er(this.floor)&&!1!==this.photoMode&&!this.pick)){const t=Number(tl("sn-plan-azimuth"));Number.isFinite(t)&&null!==tl("sn-plan-azimuth")&&i.setAzimuth(t),"normal"!==this.view&&i.setElevation(Xr[this.view],!1)}this.palette=this.ctx.palette,this.resize.observe(e);const o=e.getBoundingClientRect();i.resize(o.width,o.height),this.sync()}).catch(()=>{this.failed=!0}),this.loading):void 0}updated(){!this.ctx.editing&&(this.arrangePiece||this.arrangeRoom||this.addMenu||this.placing||this.linkMenu)&&(this.arrangePiece=this.arrangeRoom=this.placing=void 0,this.addMenu=this.linkMenu=!1,this.scene?.select(void 0)),this.timerFetched||!this.ctx?.hass||this.pick||(this.timerFetched=!0,this.refreshTimers()),this.floor?.rooms.length&&this.ensureScene(),this.sync()}sync(){const t=this.scene,e=this.floor;if(!t||!e)return;t.setQuality(this.lightQuality&&!this.bakedActive);const s="glass"===this.ctx.config.settings.theme;this.toggleAttribute("glass",s),t.setGlassLook(s&&!this.pick)&&(this.builtKey=""),t.setRealistic("realistic"===this.ctx.config.settings.plan_style&&!this.pick)&&(this.builtKey="");const i=this.ctx.config.settings.plan_dark??"off",o="below_horizon"===this.ctx.hass.states["sun.sun"]?.state;t.setDark(!this.pick&&("always"===i||"night"===i&&o))&&(this.builtKey=""),t.setFlatView(this.isFlat,!1),this.palette!==this.ctx.palette&&(this.palette=this.ctx.palette,t.setPalette(this.ctx.palette),this.builtKey="");const a=JSON.stringify([e.id,e.rooms,e.doors,e.furniture,e.walls,e.wallHeight]);a!==this.builtKey&&(this.builtKey=a,this.effectsKey="",this.alertsKey="",this.lastHass=void 0,t.build(e));const n=!!this.ctx.config.settings.plan_open&&!this.pick;t.setTopInset(n&&!this.isFlat?76:0),t.setFrontWallsHidden(this.hideFrontWalls??n),t.setHeatmap(this.heatmap&&!this.pick),t.setBaked(this.bakedActive?e.model:void 0),t.setPhotoOnly(this.photoActive);const r=this.lives(e),l=this.pick?[]:er(this.ctx.hass,e,this.ctx.config),c={};for(const h of l)h.roomId&&(c[h.roomId]="alert");if(this.pick)for(const h of e.rooms)this.picked?.has(h.id)?c[h.id]="on":this.pickable&&!this.pickable.has(h.id)&&(c[h.id]="dim");const d=JSON.stringify([r,c]);d!==this.effectsKey&&(this.effectsKey=d,t.setMarks(c),t.setEffects(r));const p=l.map(t=>t.id).join();p!==this.alertsKey&&(this.alertsKey=p,t.setAlerts(new Set(l.map(t=>t.id)))),this.lastHass!==this.ctx.hass&&(this.lastHass=this.ctx.hass,t.setStates(this.ctx.hass.states)),this.pick||this.askRobotRooms(e)}askRobotRooms(t){const{hass:e,config:s}=this.ctx;for(const i of t.furniture??[]){if(!/^robot/.test(i.type)||!i.entity)continue;if(!["cleaning","mowing"].includes(e.states[i.entity]?.state??"")){this.robotAsked.delete(i.entity);continue}if(this.robotAsked.has(i.entity))continue;this.robotAsked.add(i.entity);const t=i.entity;e.callWS({type:"smartnest_pro/robot/runs"}).then(({runs:e})=>{const i=e[t],o=s.robots?.[t]?.segments??{},a=i&&Date.now()/1e3-i.at<14400&&i.segments?Object.keys(o).filter(t=>i.segments.includes(o[t])):[],n=a.length?a:void 0;this.robotTargets.set(t,n),this.scene?.setRobotRooms(t,n),this.requestUpdate()}).catch(()=>{this.robotTargets.set(t,void 0),this.scene?.setRobotRooms(t,void 0)})}}lives(t){return t.rooms.map(t=>Qn(this.ctx.hass,this.ctx.config,t.id,t.area))}get arranging(){return!(!this.ctx.editing||!this.ctx.isAdmin||this.pick||!this.scene)}planPoint(t){const e=this.renderRoot.querySelector(".canvas").getBoundingClientRect();return this.scene.unproject(t.clientX-e.left,t.clientY-e.top)}editFloor(t){const e=this.floor?.id;this.ctx.update(s=>{const i=s.plan.floors.find(t=>t.id===e);i&&t(i)})}setPiece(t,e){this.editFloor(s=>{const i=s.furniture?.find(e=>e.id===t);i&&e(i)})}setRoomFloor(t,e){this.editFloor(s=>{for(const i of s.rooms)t&&i.id!==t||(i.finish=e)})}turnPiece(t,e){this.setPiece(t,t=>t.rot=(45*Math.round(((t.rot||0)+e)/45)%360+360)%360)}duplicatePiece(t){const e=hi();this.editFloor(s=>{const i=s.furniture?.find(e=>e.id===t);i&&s.furniture.push({...i,id:e,x:i.x+.3,y:i.y+.3,entity:void 0})}),this.arrangePiece=e,this.scene?.select(e)}deletePiece(t){this.editFloor(e=>e.furniture=(e.furniture??[]).filter(e=>e.id!==t)),this.arrangePiece=void 0,this.scene?.select(void 0)}swapPiece(t,e){this.setPiece(t,t=>{const s=pn(t.type),i=pn(e);if(s&&i){const e=s.w*(t.stretch??1),o=s.d*(t.depth??1);t.stretch=Math.round(e/i.w*100)/100,t.depth=Math.round(o/i.d*100)/100,Math.abs(t.stretch-1)<.05&&(t.stretch=void 0),Math.abs(t.depth-1)<.05&&(t.depth=void 0)}t.type=e,t.z=void 0,t.entity=i?.domains?t.entity:void 0})}addPiece(t,e){const s=this.scene,i=this.floor;if(!s||!i)return;this.placing=void 0;const o=hi();this.editFloor(s=>(s.furniture??=[]).push({id:o,type:t,x:Math.round(20*e.x)/20,y:Math.round(20*e.y)/20,rot:0})),this.addMenu=!1,this.arrangePiece=o,this.arrangeRoom=void 0,requestAnimationFrame(()=>this.scene?.select(o))}pieceBar(t){const e=this.scene,s=t.furniture?.find(t=>t.id===this.arrangePiece);if(!e||!s)return K;const i=pn(s.type),o=e.project(s.x,s.y,.9),a=this.ctx.lang,n=cn.filter(t=>t.category===i?.category);return B`<div class="ui arrange-bar" style="left:${o.left}px; top:${o.top}px" @pointerdown=${t=>t.stopPropagation()}>
      <b>${i?.name[a]??s.type}</b>
      <button title=${this.text("لف لليسار","Turn left")} @click=${()=>this.turnPiece(s.id,-45)}>${Ki(hs,18)}</button>
      <button title=${this.text("لف لليمين","Turn right")} @click=${()=>this.turnPiece(s.id,45)}>${Ki(us,18)}</button>
      <label class="swap" title=${this.text("غيّر القطعة","Swap piece")}>${Ki(Ls,18)}
        <select @change=${t=>this.swapPiece(s.id,t.target.value)}>
          ${n.map(t=>B`<option value=${t.type} ?selected=${t.type===s.type}>${t.name[a]}</option>`)}
        </select>
      </label>
      ${i?.domains?B`<button class=${s.entity?"linked":""} title=${s.entity?wi(this.ctx.hass,s.entity):this.text("اربط جهاز","Link a device")} @click=${()=>(this.linkMenu=!this.linkMenu,this.linkQuery="")}>${Ki("M10.59,13.41C11,13.8 11,14.44 10.59,14.83C10.2,15.22 9.56,15.22 9.17,14.83C7.22,12.88 7.22,9.71 9.17,7.76V7.76L12.71,4.22C14.66,2.27 17.83,2.27 19.78,4.22C21.73,6.17 21.73,9.34 19.78,11.29L18.29,12.78C18.3,11.96 18.17,11.14 17.89,10.36L18.36,9.88C19.54,8.71 19.54,6.81 18.36,5.64C17.19,4.46 15.29,4.46 14.12,5.64L10.59,9.17C9.41,10.34 9.41,12.24 10.59,13.41M13.41,9.17C13.8,8.78 14.44,8.78 14.83,9.17C16.78,11.12 16.78,14.29 14.83,16.24V16.24L11.29,19.78C9.34,21.73 6.17,21.73 4.22,19.78C2.27,17.83 2.27,14.66 4.22,12.71L5.71,11.22C5.7,12.04 5.83,12.86 6.11,13.65L5.64,14.12C4.46,15.29 4.46,17.19 5.64,18.36C6.81,19.54 8.71,19.54 9.88,18.36L13.41,14.83C14.59,13.66 14.59,11.76 13.41,10.59C13,10.2 13,9.56 13.41,9.17Z",18)}</button>`:K}
      <label class="photo ${s.image?"linked":""}" title=${this.text("صورة للقطعة","Picture for this piece")}>
        ${Ki(this.photoBusy?"M13,2.03C17.73,2.5 21.5,6.25 21.95,11C22.5,16.5 18.5,21.38 13,21.93V19.93C16.64,19.5 19.5,16.61 19.96,12.97C20.5,8.58 17.39,4.59 13,4.05V2.05L13,2.03M11,2.06V4.06C9.57,4.26 8.22,4.84 7.1,5.74L5.67,4.26C7.19,3 9.05,2.25 11,2.06M4.26,5.67L5.69,7.1C4.8,8.23 4.24,9.58 4.05,11H2.05C2.25,9.04 3,7.19 4.26,5.67M2.06,13H4.06C4.24,14.42 4.81,15.77 5.69,16.9L4.27,18.33C3.03,16.81 2.26,14.96 2.06,13M7.1,18.37C8.23,19.25 9.58,19.82 11,20V22C9.04,21.79 7.18,21 5.67,19.74L7.1,18.37M12,7.5L7.5,12H11V16H13V12H16.5L12,7.5Z":Oe,18)}
        <input type="file" accept="image/png,image/jpeg,image/webp" hidden @change=${t=>this.pickPhoto(s.id,t)} />
      </label>
      ${s.image?B`<button title=${this.text("شيل الصورة","Remove picture")} @click=${()=>this.setPiece(s.id,t=>delete t.image)}>${Ki("M13 19C13 19.7 13.13 20.37 13.35 21H5C3.9 21 3 20.11 3 19V5C3 3.9 3.9 3 5 3H19C20.11 3 21 3.9 21 5V13.35C20.37 13.13 19.7 13 19 13V5H5V19H13M11.21 15.83L9.25 13.47L6.5 17H13.35C13.75 15.88 14.47 14.91 15.4 14.21L13.96 12.29L11.21 15.83M22.54 16.88L21.12 15.47L19 17.59L16.88 15.47L15.47 16.88L17.59 19L15.47 21.12L16.88 22.54L19 20.41L21.12 22.54L22.54 21.12L20.41 19L22.54 16.88Z",18)}</button>`:K}
      <button title=${this.text("نسخة","Duplicate")} @click=${()=>this.duplicatePiece(s.id)}>${Ki("M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z",18)}</button>
      <button class="danger" title=${this.text("احذف","Delete")} @click=${()=>this.deletePiece(s.id)}>${Ki(ae,18)}</button>
      <button title=${this.text("إعدادات أكثر","More settings")} @click=${()=>ar(this.ctx)}>${Ki(de,18)}</button>
      <button title=${this.text("تم","Done")} @click=${()=>(this.arrangePiece=void 0,this.scene?.select(void 0))}>${Ki(qt,18)}</button>
    </div>`}async pickPhoto(t,e){const s=e.target,i=s.files?.[0];if(s.value="",i){this.photoBusy=!0;try{const e=await Ro(this.ctx.hass,i);this.setPiece(t,t=>t.image=e)}catch{this.ctx.toast(this.ctx.t("upload_failed"))}finally{this.photoBusy=!1}}}floorBar(t){const e=t.rooms.find(t=>t.id===this.arrangeRoom);if(!e)return K;const s=fn(e.finish,e.area).id,i=this.ctx.lang,o=e.area?this.ctx.hass.areas?.[e.area]?.name??e.area:this.text("هالغرفة","This room");return B`<div class="ui floor-bar" @pointerdown=${t=>t.stopPropagation()}>
      <div class="fb-head"><b>${this.text("أرضية","Floor")} · ${o}</b>
        <button class="fb-close" @click=${()=>this.arrangeRoom=void 0}>${Ki(Jt,16)}</button></div>
      <div class="fl-swatches">
        ${gn.map(t=>B`<button class="fl-swatch ${t.id===s?"on":""}" @click=${()=>this.setRoomFloor(e.id,t.id)}>
            <span class="fchip ${t.pattern}" style="--c:${t.color}"></span>${t.name[i]}
          </button>`)}
      </div>
      <button class="fb-all" @click=${()=>this.setRoomFloor(void 0,s)}>${this.text("نفس الأرضية لكل الغرف","Use this floor in every room")}</button>
    </div>`}addPanel(){if(this.placing){const t=pn(this.placing);return B`<div class="ui arrange-hint placing" @pointerdown=${t=>t.stopPropagation()}>
        ${t?Ki(t.icon,18):K}${this.text(`اكبس على المخطط وين بدك تحط ${t?.name.ar??""}`,`Tap the plan where the ${t?.name.en??"piece"} goes`)}
        <button class="fb-close" @click=${()=>this.placing=void 0}>${Ki(Jt,16)}</button>
      </div>`}if(!this.addMenu)return K;const t=this.ctx.lang,e=this.addQuery.trim().toLowerCase(),s=e?cn.filter(t=>function(t){return`${t.name.en} ${t.name.ar} ${t.type.replace(/_/g," ")} ${(t.domains??[]).map(t=>sl[t]??"").join(" ")}`.toLowerCase()}(t).includes(e)):cn.filter(t=>t.category===this.addCat);return B`<div class="ui add-panel" @pointerdown=${t=>t.stopPropagation()}>
      <div class="search-row">
        <input type="search" .value=${this.addQuery} placeholder=${this.text("دوّر على قطعة… (كنباية، ضو، بلايستيشن)","Search pieces… (sofa, light, console)")}
          @input=${t=>this.addQuery=t.target.value} />
        <button class="fb-close" @click=${()=>(this.addMenu=!1,this.addQuery="")}>${Ki(Jt,16)}</button>
      </div>
      ${e?K:B`<div class="cats">
            ${dn.map(e=>B`<button class=${e.key===this.addCat?"on":""} @click=${()=>this.addCat=e.key}>${e.name[t]}</button>`)}
          </div>`}
      <div class="items">
        ${s.length?s.map(e=>B`<button @click=${()=>(this.placing=e.type,this.addMenu=!1,this.addQuery="",this.arrangePiece=void 0,this.scene?.select(void 0))}>
                ${Ki(e.icon,22)}<span>${e.name[t]}</span>
              </button>`):B`<p class="none">${this.text("ما في نتائج","Nothing found")}</p>`}
      </div>
    </div>`}linkPanel(t){const e=t.furniture?.find(t=>t.id===this.arrangePiece);if(!this.linkMenu||!e)return K;const s=pn(e.type)?.domains??[],i=this.linkQuery.trim().toLowerCase(),o=this.ctx.hass.states,a=Object.keys(o).filter(t=>s.includes(yi(t))).map(t=>({id:t,name:wi(this.ctx.hass,t)})).filter(t=>!i||`${t.name} ${t.id}`.toLowerCase().includes(i)).sort((t,e)=>t.name.localeCompare(e.name)).slice(0,80);return B`<div class="ui add-panel" @pointerdown=${t=>t.stopPropagation()}>
      <div class="search-row">
        <input type="search" autofocus .value=${this.linkQuery} placeholder=${this.text("دوّر على جهاز بالاسم…","Search devices by name…")}
          @input=${t=>this.linkQuery=t.target.value} />
        <button class="fb-close" @click=${()=>(this.linkMenu=!1,this.linkQuery="")}>${Ki(Jt,16)}</button>
      </div>
      <div class="entities">
        ${e.entity?B`<button class="unlink" @click=${()=>(this.setPiece(e.id,t=>t.entity=void 0),this.linkMenu=!1)}>${this.text("فك الربط","Unlink")} · ${wi(this.ctx.hass,e.entity)}</button>`:K}
        ${a.length?a.map(t=>B`<button class=${t.id===e.entity?"on":""} @click=${()=>(this.setPiece(e.id,e=>e.entity=t.id),this.linkMenu=!1,this.linkQuery="")}>
                ${Ki(Yi(t.id,o[t.id]),18)}<span><b>${t.name}</b><small>${t.id}</small></span>
              </button>`):B`<p class="none">${s.length?this.text("ما في أجهزة مناسبة","No matching devices"):this.text("هالقطعة ما بتنربط بجهاز","This piece doesn't link to a device")}</p>`}
      </div>
    </div>`}bakedTarget(t){const e=this.floor?.model;if(!this.bakedActive||!this.scene||!e)return;const s=this.renderRoot.querySelector(".canvas").getBoundingClientRect(),i=this.scene.pickBaked(t.clientX-s.left,t.clientY-s.top);if(!i)return;const o=this.ctx.hass.states,a={x:i.x,y:i.y},n=t=>t.toLowerCase().replace(/[^a-z0-9]/g,""),r=n(i.name),l=(e.objects??[]).filter(t=>n(t.mesh)&&r.startsWith(n(t.mesh))&&o[t.entity]).sort((t,e)=>n(e.mesh).length-n(t.mesh).length)[0];if(l)return{entity:l.entity,...a,open:l.tap?"open"===l.tap:!["light","switch"].includes(yi(l.entity)),hold:l.hold&&o[l.hold]?l.hold:void 0};for(const d of e.windows){const t="h"===d.axis?i.x:i.y,e="h"===d.axis?i.y:i.x;if(o[d.entity]&&t>d.a-.1&&t<d.b+.1&&Math.abs(e-d.at)<.5&&i.z>d.z0-.2&&i.z<d.z1+.3)return{entity:d.entity,...a,open:!0}}let c;for(const d of e.channels){if(!d.pos||!o[d.entity])continue;const t=Math.hypot(d.pos[0]-i.x,d.pos[1]-i.y,d.pos[2]-i.z);t<.6&&(!c||t<c.d)&&(c={entity:d.entity,d:t})}return c&&{entity:c.entity,...a,open:!1}}showPulse(t){const e=this.renderRoot.querySelector(".canvas").getBoundingClientRect();this.pulse={x:t.clientX-e.left,y:t.clientY-e.top,n:(this.pulse?.n??0)+1},clearTimeout(this.pulseOff),this.pulseOff=window.setTimeout(()=>this.pulse=void 0,520)}pickAt(t){const e=this.renderRoot.querySelector(".canvas").getBoundingClientRect();return this.scene.pickFurniture(t.clientX-e.left,t.clientY-e.top)}saveAngle(){window.setTimeout(()=>this.scene&&el("sn-plan-azimuth",String(Math.round(10*this.scene.azimuthDeg)/10)),600)}rotate(t){this.scene?.rotateBy(t),this.saveAngle()}focusDevice(t,e){const s=this.floor;if(!s||!e||!this.scene)return;const i=Sn(s,e.x,e.y);this.focusRoom=i?.id;const o=this.ctx.phone||this.big?0:Math.min(380,.42*this.clientWidth)/2+8;this.scene.flyTo(i,s,this.ctx.rtl?-o:o,e),i?.area&&!this.ctx.phone&&this.ctx.selectRoom(i.area),this.ringAt=e,this.openRing(t)}bumpWalls(t,e){this.ctx.update(s=>{const i=s.plan.floors.find(e=>e.id===t);i&&(i.wallHeight=Math.min(3,Math.max(.5,Math.round(100*((i.wallHeight??_n)+e))/100)))})}unfocus(){this.focusRoom=void 0,this.scene&&this.floor&&this.scene.flyTo(void 0,this.floor),this.dispatchEvent(new CustomEvent("unfocus"))}devDown(t,e){if(t.stopPropagation(),!this.ctx.editing)return void yo(t,()=>{this.ringAt=void 0,this.openRing(e)});const s=t.currentTarget;s.setPointerCapture(t.pointerId);const i=this.renderRoot.querySelector(".canvas").getBoundingClientRect(),o=t=>{const s=this.scene.unproject(t.clientX-i.left,t.clientY-i.top);this.drag={id:e,x:s.x,y:s.y}},a=()=>{s.removeEventListener("pointermove",o),s.removeEventListener("pointerup",a),s.removeEventListener("pointercancel",a);const t=this.drag;if(this.drag=void 0,t&&this.floor){const e=this.floor.id;this.ctx.update(s=>s.plan.devices[t.id]={floor:e,x:Math.round(100*t.x)/100,y:Math.round(100*t.y)/100})}};s.addEventListener("pointermove",o),s.addEventListener("pointerup",a),s.addEventListener("pointercancel",a)}async openRing(t){this.ring=t,this.timerMenu=!1,await this.refreshTimers()}async setTimer(t,e){try{const s=await this.ctx.hass.callWS(e?{type:"smartnest_pro/timer/set",entity_id:t,minutes:e}:{type:"smartnest_pro/timer/cancel",entity_id:t});if(s?.preview)return;const i=Object.fromEntries(Object.keys(this.timers).map(t=>[t,this.remaining(t)]));e?i[t]=60*e:delete i[t],this.timers=i,this.timerReadAt=Date.now(),this.timerMenu=!1,e&&this.ctx.toast(this.ctx.t("timer_set",{n:e}))}catch{this.ctx.toast(this.ctx.t("save_failed"))}}ringView(t,e,s){const{hass:i,t:o,lang:a}=this.ctx,n=i.states[t];if(!n)return K;const r=yi(t),l=_i(n),c=n.attributes,d=this.remaining(t),p=(e,s,o={})=>i.callService(e,s,{entity_id:t,...o}),h=this.renderRoot.querySelector(".canvas"),u=h?.clientWidth??600,g=Math.min(Math.max(e,142),u-134-8),m=s<250,f=(t,e,s,i,o,a)=>B`<label class="b-slider">
        <span>${o}</span>
        <input type="range" min=${e} max=${s} step=${i} .value=${String(t)}
          @change=${t=>a(Number(t.target.value))} />
      </label>`;let b=K;if("light"===r&&l&&_o(t,n)){const t=Math.round((c.brightness??255)/255*100),e=(c.supported_color_modes??[]).some(t=>["hs","rgb","rgbw","rgbww","xy"].includes(t));b=B`${f(t,1,100,1,`${o("brightness")} ${t}%`,t=>p("light","turn_on",{brightness_pct:t}))}
        ${e?B`<div class="b-swatches">${Qr.map(t=>B`<button style="--swatch: rgb(${t.join(",")})" aria-label=${`rgb(${t})`} @click=${()=>p("light","turn_on",{rgb_color:t})}></button>`)}</div>`:K}`}else if("cover"===r){const t="number"==typeof c.current_position?c.current_position:"open"===n.state?100:0;b=B`${"number"==typeof c.current_position?f(t,0,100,5,`${o("position")} ${t}%`,t=>p("cover","set_cover_position",{position:t})):K}
        <div class="b-row">
          <button @click=${()=>p("cover","open_cover")}>${o("open")}</button>
          <button @click=${()=>p("cover","stop_cover")}>${o("stop")}</button>
          <button @click=${()=>p("cover","close_cover")}>${o("close")}</button>
        </div>`}else if("climate"===r){const t="number"==typeof c.temperature?c.temperature:void 0,e=c.target_temp_step??.5;b=void 0!==t?B`<div class="b-temp">
            <button aria-label="−" @click=${()=>p("climate","set_temperature",{temperature:t-e})}>−</button>
            <b>${t.toFixed(e<1?1:0)}°</b>
            <button aria-label="+" @click=${()=>p("climate","set_temperature",{temperature:t+e})}>+</button>
          </div>`:K}else if("fan"===r&&l&&"number"==typeof c.percentage)b=f(c.percentage,0,100,c.percentage_step??10,`${o("speed")} ${c.percentage}%`,t=>p("fan","set_percentage",{percentage:t}));else if("media_player"===r&&l){const t=Math.round(100*(c.volume_level??0));b=B`<div class="b-row"><button @click=${()=>p("media_player","media_play_pause")}>${"playing"===n.state?o("pause"):o("play")}</button></div>
        ${void 0!==c.volume_level?f(t,0,100,2,`${o("volume")} ${t}%`,t=>p("media_player","volume_set",{volume_level:t/100})):K}`}const x=!["lock","vacuum","camera","sensor","climate","cover"].includes(r),v="climate"===r&&"number"==typeof c.current_temperature?`${o(l?"on":"off")} · ${c.current_temperature}°`:o(l?"on":"off");return B`<div class="bubble ${m?"below":""}" style="left:${g}px; top:${s}px; --arrow:${e-g}px" @pointerdown=${t=>t.stopPropagation()}>
      <div class="b-head">
        <span class="b-icon ${l?"on":""}">${Ki(Yi(t,n),20)}</span>
        <div class="b-title"><b>${wi(i,t)}</b><small>${v}${d?B` · ◷ ${this.countdown(t)}`:K}</small></div>
        <button class="b-x" aria-label=${o("close")} @click=${()=>(this.ring=void 0,this.ringAt=void 0)}>${Ki(Jt,16)}</button>
      </div>
      ${"lock"===r||"vacuum"===r||"camera"===r||"sensor"===r?K:B`<button class="b-power ${l?"on":""}" @click=${()=>Pi(i,t)}>${Ki(as,20)}${o(l?"turn_off":"turn_on")}</button>`}
      ${b}
      ${x&&(l||d)?B`<div class="b-timers">
            ${Ki(Ns,15)}
            ${Jr.map(e=>B`<button @click=${()=>this.setTimer(t,e)}>${e<60?`${e}${"ar"===a?"د":"m"}`:`${e/60}${"ar"===a?"س":"h"}`}</button>`)}
            ${d?B`<button class="off" aria-label=${this.text("إلغاء المؤقت","Cancel timer")} @click=${()=>this.setTimer(t)}>${Ki(Jt,13)}</button>`:K}
          </div>`:K}
      <button class="b-more" @click=${()=>(this.ring=void 0,this.ctx.openEntity(t))}>${Ki(Ee,15)}${o("more_controls")}</button>
    </div>`}placeholder(){const{t:t,isAdmin:e,phone:s,editing:i}=this.ctx;return B`<div class="placeholder glass">
      ${Ki(we,54)}
      <span>${t("draw_plan")}</span>
      ${e&&!s?i?B`<button class="pill" @click=${()=>ar(this.ctx)}>${Ki(es,18)}${t("edit_plan")}</button>`:B`<small>${t("draw_plan_hint")}</small>`:K}
    </div>`}render(){const{config:t,hass:e,t:s,editing:i,room:o}=this.ctx,a=this.floor;if(!a||!a.rooms.length)return this.placeholder();const n=this.scene,r=new Set((a.furniture??[]).map(t=>t.entity).filter(Boolean)),l=n&&!this.pick?Jn(e,t,a).filter(t=>!r.has(t.id)):[],c=this.lives(a),d=new Map(c.map(t=>[t.roomId,t])),p=zn(a),h=n?.viewRect(),u=t.plan.floors,g=this.ring?.split("|")[0],m=new Map(Jn(e,t,a).map(t=>[t.id,{x:t.x,y:t.y}]));for(const x of a.furniture??[])x.entity&&e.states[x.entity]&&m.set(x.entity,{x:x.x,y:x.y});const f=this.photoActive;n?.setPhotoOnly(f);const b=f&&n?function(t,e,s=Tr(t)){const i=e(s.cx,s.cz,0),o=e(s.cx+Vr,s.cz+Mr,0),a=(Math.hypot(o.left-i.left,o.top-i.top)||1)/s.scaleV,n=a*s.aspect;return{left:i.left-s.u0*n,top:i.top-s.v0*a,width:n,height:a}}(a,(t,e,s)=>n.project(t,e,s)):void 0;return B`
      <div class="canvas" @contextmenu=${t=>t.preventDefault()} @pointerdown=${this.down} @pointermove=${this.move} @pointerup=${this.up} @pointercancel=${this.up} @wheel=${this.wheel}>
        ${this.failed?B`<div class="empty">${s("plan_failed")}</div>`:n?K:B`<div class="plan-loading" role="status"><svg viewBox="${p.x-1} ${p.y-1} ${p.w+2} ${p.h+2}" aria-hidden="true">${a.rooms.map(t=>U`<polygon points=${Hn(t).map(t=>`${t.x},${t.y}`).join(" ")}></polygon>`)}</svg><span>${this.text("عم نجهّز مخطط بيتك…","Preparing your home plan…")}</span></div>`}
        ${f&&b?B`<sn-photo-plan
              .ctx=${this.ctx}
              .floor=${a}
              .lives=${c}
              .rect=${b}
              .robotTargets=${this.robotTargets}
              ?lowfx=${fi(t)}
              ?focused=${!!this.focusRoom}
              @photo-entity=${t=>{this.ringAt={x:t.detail.x,y:t.detail.y},this.openRing(t.detail.entity)}}
            ></sn-photo-plan>`:K}
      </div>
      ${n&&this.pulse?B`<div class="tap-pulse" style="left:${this.pulse.x}px; top:${this.pulse.y}px"></div>`:K}
      ${n?B`<div class="overlay ${this.sceneMoving&&this.bakedActive?"moving":""} ${!this.bare||this.ctx.editing||this.arranging||this.pick?"":"bare"}">
            ${a.rooms.map(s=>{const i=d.get(s.id);if(!s.area||(t.pages.rooms?.hidden??[]).includes(s.area))return K;const a=s.pts?An(s):{x:s.x+s.w/2,y:s.y+.35},r=n.project(a.x,a.y,.02),l=e.areas?.[s.area]?.name??s.area;return B`<div class="label ${s.area===o?"sel":""}" style="left:${r.left}px; top:${r.top}px">
                <b>${l}</b>
                ${void 0===i?.temperature||this.ctx.phone&&s.area!==o?K:B`<span>${i.temperature.toFixed(1)}°</span>`}
              </div>`})}
            ${(a.furniture??[]).filter(t=>t.label).map(t=>{const e=n.project(t.x,t.y,(t.z??0)+.1);return B`<span class="piece-label" style="left:${e.left}px;top:${e.top}px">${t.label}</span>`})}
            ${a.rooms.map(t=>{const e=d.get(t.id);if(!e?.occupied||this.pick)return K;const s=An(t),i=n.project(s.x,s.y,.02);return B`<div class="presence" style="left:${i.left}px; top:${i.top}px">
                <span class="pulse"></span>
                ${e.people?B`<span class="count">${Ki(Lt,13)}${e.people}</span>`:K}
              </div>`})}
            ${(this.pick?[]:(a.furniture??[]).filter(t=>["ac","ac_floor"].includes(t.type)&&t.entity&&e.states[t.entity])).map(t=>{const s=e.states[t.entity];if(["off","unavailable","unknown"].includes(s.state)||"number"!=typeof s.attributes.temperature)return K;const i=String(s.attributes.hvac_action??s.state),o=n.project(t.x,t.y,(t.z??("ac"===t.type?.75:0))+("ac"===t.type?.32:1.05));return B`<button class="ac-temp ${/heat/.test(i)?"heat":/cool/.test(i)?"cool":""}" style="left:${o.left}px; top:${o.top}px"
                @click=${()=>(this.ringAt={x:t.x,y:t.y},void this.openRing(t.entity))}>
                ${s.attributes.temperature}°
              </button>`})}
            ${(this.pick?[]:(a.furniture??[]).filter(t=>"electric_panel"===t.type&&t.entity&&e.states[t.entity])).map(t=>{const s=Number(e.states[t.entity].state)*("kW"===e.states[t.entity].attributes.unit_of_measurement?1e3:1);if(!Number.isFinite(s))return K;const i=n.project(t.x,t.y,.75);return B`<button class="power" style="left:${i.left}px; top:${i.top}px" @click=${()=>this.ctx.openEntity(t.entity)}>
                ${Ki(Ie,13)}${s>=1e3?`${(s/1e3).toFixed(1)} kW`:`${Math.round(s)} W`}
              </button>`})}
            ${(this.pick?[]:er(e,a,t)).map(t=>{const i=n.project(t.x,t.y,.9),o=Math.min(Math.max(i.left,86),this.clientWidth-86),a=Math.min(Math.max(i.top,150),this.clientHeight-10);return B`<button
                class="alert"
                style="left:${o}px; top:${a}px"
                @click=${()=>t.camera&&this.ctx.openEntity(t.camera)}
              >
                ${t.image?B`<img src=${t.image} alt="" />`:K}
                <span><b>${s("person_seen")}</b>${t.camera?wi(e,t.camera):""}${t.since?` · ${Zi(t.since,this.ctx.lang)}`:""}</span>
              </button>`})}
            ${l.map(t=>{const o=this.drag?.id===t.id?this.drag:t,a=n.project(o.x,o.y,.25),r=e.states[t.id],l=_i(r),c=r?.attributes.rgb_color;return B`<button
                class="dev ${l?"on":""} ${i?"editing":""} ${g===t.id?"ringed":""}"
                style="left:${a.left}px; top:${a.top}px; ${l&&c?`--glow: rgb(${c.join(",")})`:""}"
                aria-label=${wi(e,t.id)}
                title=${wi(e,t.id)}
                @pointerdown=${e=>this.devDown(e,t.id)}
                @click=${()=>!i&&(this.tapZoom?this.focusDevice(t.id,t):(this.ringAt=void 0,void this.openRing(t.id)))}
                @contextmenu=${wo}
              >
                ${Ki(Yi(t.id,r),15)}
                ${this.timers[t.id]?B`<span class="tdot"></span>`:K}
              </button>
              ${i?B`<button
                    class="dev-x"
                    style="left:${a.left+14}px; top:${a.top-14}px"
                    aria-label=${s("hide")}
                    @click=${()=>this.ctx.update(e=>e.plan.hidden.push(t.id))}
                  >
                    ${Ki(Jt,11)}
                  </button>`:K}`})}
            ${this.bakedActive?(a.model?.channels??[]).filter(t=>t.pos&&e.states[t.entity]&&!r.has(t.entity)&&!l.some(e=>e.id===t.entity)).map(t=>{const s=n.project(t.pos[0],t.pos[1],t.pos[2]),i=e.states[t.entity],o=_i(i),a=i?.attributes.rgb_color;return B`<button
                      class="dev lamp ${o?"on":""} ${g===t.entity?"ringed":""}"
                      style="left:${s.left}px; top:${s.top}px; ${o&&a?`--glow: rgb(${a.join(",")})`:""}"
                      aria-label=${wi(e,t.entity)}
                      title=${wi(e,t.entity)}
                      @pointerdown=${e=>yo(e,()=>{this.ringAt={x:t.pos[0],y:t.pos[1]},this.openRing(t.entity)})}
                      @click=${()=>{Pi(e,t.entity)}}
                      @contextmenu=${wo}
                    >
                      ${Ki(Yi(t.entity,i),13)}
                    </button>`}):K}
            ${(this.pick?[]:[...m]).map(([t,s])=>{const i=this.telemetry(t),o=n.project(s.x,s.y,.42),a=this.remaining(t),r=this.statusMarks&&void 0!==i.battery&&i.battery<=20,l=this.statusMarks&&i.unavailable,c=this.powerLabels&&void 0!==i.watts;if(!(r||l||c||a))return K;const d=[l?this.text("غير متصل","Unavailable"):void 0,r?`🔋 ${Math.round(i.battery)}%`:void 0,c?`${Math.round(i.watts)} W`:void 0].filter(Boolean).join(" · ");return B`<div class="telemetry-label" style="left:${o.left}px;top:${o.top}px">${d?B`<button @click=${()=>this.ctx.openEntity(t)} aria-label=${wi(e,t)+" "+d}>${d}</button>`:K}${a?B`<button class="timer-countdown" aria-label=${this.text("المؤقت المتبقي للجهاز ","Remaining timer for ")+wi(e,t)+" "+this.countdown(t)} @click=${()=>{this.ringAt=s,this.openRing(t)}}>◷ ${this.countdown(t)}</button>`:K}</div>`})}
            ${g&&(l.some(t=>t.id===g)||this.ringAt)?(()=>{const t=l.find(t=>t.id===g)??this.ringAt,e=n.project(t.x,t.y,.45);return this.ringView(g,e.left,e.top)})():K}
          </div>`:K}

      ${u.length>1&&!this.fixedFloor?B`<div class="ui floors ${this.ctx.phone?"top":""}">
            ${u.map(t=>B`<button class=${t.id===a.id?"on":""} title=${this.floorSummary(t)} @click=${()=>(this.floorId=t.id,this.ring=void 0)}><span>${t.name}</span><small>${this.floorSummary(t)}</small></button>`)}
          </div>`:K}

      ${this.heatmap&&!this.pick?B`<div class="heatmap-legend">${this.text("حرارة الغرف: أزرق بارد ≤16°C · أحمر دافئ ≥30°C. بلا لون عند غياب قراءة بوحدة معروفة.","Room temperature: blue cool ≤16°C · red warm ≥30°C. No color without a known-unit reading.")}</div>`:K}
      ${this.arranging&&a?B`${this.pieceBar(a)}${this.floorBar(a)}${this.addPanel()}${this.linkPanel(a)}
          ${this.arrangePiece||this.arrangeRoom||this.addMenu||this.placing?K:B`<div class="ui arrange-hint">${this.text("اضغط على قطعة لتحرّكها أو تغيّرها، أو على غرفة لتختار أرضيتها","Tap a piece to move or change it, or a room to pick its floor")}</div>`}`:K}
      <div class="ui tools">
        ${!a.model?.glb||!1===a.model.enabled||this.pick||i?K:B`<button class="tool wide ${this.bakedActive?"on":""}" aria-pressed=${this.bakedActive} title=${this.text("المجسّم الواقعي أو المخطط البسيط","Lifelike model or simple plan")} @click=${()=>{this.bakedMode=!this.bakedActive,el("sn-plan-baked",this.bakedMode?"1":"0")}}>
              ${Ki(Oe,17)}${this.bakedActive?this.text("واقعي","Lifelike"):this.text("بسيط","Simple")}
            </button>`}
        ${!Er(a)||this.bakedActive||this.pick||i?K:B`<button class="tool wide ${f?"on":""}" aria-pressed=${f} title=${this.text("تبديل العرض الواقعي / ثلاثي الأبعاد","Toggle photorealistic / 3D view")} @click=${()=>this.togglePhotoMode()}>
              ${Ki(Oe,17)}${f?this.text("واقعي","Photo"):"3D"}
            </button>`}
        ${this.pick||i||this.arranging?K:B`<button class="tool ${this.bare?"on":""}" aria-pressed=${this.bare} aria-label=${this.text("إخفاء الأيقونات","Hide the icons")} title=${this.bare?this.text("إظهار الأيقونات على المخطط","Show the icons on the plan"):this.text("إخفاء الأيقونات عن المخطط","Hide the icons on the plan")} @click=${()=>{this.barePref=!this.bare,this.ring=void 0,el("sn-plan-bare",this.barePref?"1":"0")}}>
              ${Ki(this.bare?"M20 19.7L3.3 3L2 4.3L5.2 7.5C5.1 8 5 8.5 5 9C5 14.2 12 22 12 22S13.7 20.1 15.4 17.6L18.8 21L20 19.7M12 18.7C7.4 12.5 7 10.4 7 9.3L13.8 16.1C13.3 16.9 12.7 17.7 12 18.7M8.4 5.6L7 4.2C8.2 2.8 10 2 12 2C15.9 2 19 5.1 19 9C19 10.7 18.3 12.6 17.3 14.5L15.8 13C17 10.6 17 9.6 17 9C17 6.2 14.8 4 12 4C10.6 4 9.3 4.6 8.4 5.6M12 6.5C13.4 6.5 14.5 7.6 14.5 9C14.5 9.7 14.2 10.4 13.7 10.9L10.2 7.4C10.6 6.8 11.3 6.5 12 6.5Z":qe,20)}
            </button>`}
        <button class="tool" aria-pressed=${this.isFlat} title=${this.text("تبديل عرض المخطط","Switch plan view")} @click=${()=>{this.flat=!this.isFlat,el("sn-plan-flat",this.flat?"1":"0"),this.scene?.setFlatView(this.flat)}}>${this.isFlat?"2D":"3D"}</button>
        ${i&&!this.pick?B`<div class="walls" title=${s("wall_height")}>
                <button aria-label="−" @click=${()=>this.bumpWalls(a.id,-.1)}>−</button>
                <span>${Ki(Js,16)}${(a.wallHeight??_n).toFixed(2)} m</span>
                <button aria-label="+" @click=${()=>this.bumpWalls(a.id,.1)}>+</button>
              </div>
              <button class="tool wide ${this.addMenu?"on":""}" @click=${()=>this.addMenu=!this.addMenu}>${Ki(Ls,18)}${this.text("أضف أثاث","Add furniture")}</button>
              <button class="tool wide" @click=${()=>ar(this.ctx)}>${Ki(es,18)}${s("edit_plan")}</button>`:K}
        ${this.pick?K:B`<button
          class="tool ${this.tapZoom?"on":""}"
          aria-pressed=${this.tapZoom}
          aria-label=${s("tap_zoom")}
          title=${this.tapZoom?s("tap_zoom_on"):s("tap_zoom_off")}
          @click=${()=>{this.tapZoom=!this.tapZoom,el("sn-plan-tapzoom",this.tapZoom?"1":"0"),this.ctx.toast(this.tapZoom?s("tap_zoom_on"):s("tap_zoom_off"))}}
        >
          ${Ki("M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M3.05,13H1V11H3.05C3.5,6.83 6.83,3.5 11,3.05V1H13V3.05C17.17,3.5 20.5,6.83 20.95,11H23V13H20.95C20.5,17.17 17.17,20.5 13,20.95V23H11V20.95C6.83,20.5 3.5,17.17 3.05,13M12,5A7,7 0 0,0 5,12A7,7 0 0,0 12,19A7,7 0 0,0 19,12A7,7 0 0,0 12,5Z",20)}
        </button>`}
        <div class="view-wrap" ?hidden=${this.isFlat}>
          <button class="tool ${this.viewMenu?"on":""}" aria-label=${s("view")} title=${s("view")} @click=${()=>this.viewMenu=!this.viewMenu}>
            ${Ki(ge,20)}
          </button>
          ${this.viewMenu?B`<div class="view-menu">
                ${Object.keys(Xr).map(t=>B`<button
                    class=${t===this.view?"on":""}
                    @click=${()=>{this.view=t,this.viewMenu=!1,el("sn-plan-view",t),this.scene?.setElevation(Xr[t],!this.ctx.config.settings.reduce_effects)}}
                  >
                    <span class="angle" style="--a:${Xr[t]}deg"></span>${s(`view_${t}`)}
                  </button>`)}
                ${this.pick?K:B`<button @click=${()=>this.saveCamera()}>${this.text("حفظ زاوية هذا المكان","Save camera for this location")}</button><button @click=${()=>this.restoreCamera()}>${this.text("استرجاع الزاوية","Restore saved camera")}</button><button aria-pressed=${this.hideFrontWalls} @click=${()=>{this.hideFrontWalls=!(this.hideFrontWalls??this.ctx.config.settings.plan_open),el("sn-plan-hide-front-walls",this.hideFrontWalls?"1":"0")}}>${this.text("إخفاء الجدران الأمامية","Hide front walls")} ${this.hideFrontWalls??this.ctx.config.settings.plan_open?"✓":""}</button><button aria-pressed=${this.heatmap} @click=${()=>{this.heatmap=!this.heatmap,el("sn-plan-heatmap",this.heatmap?"1":"0")}}>${this.text("ألوان حرارة الغرف","Room temperature colors")} ${this.heatmap?"✓":""}</button><button aria-pressed=${this.statusMarks} @click=${()=>{this.statusMarks=!this.statusMarks,el("sn-plan-status-marks",this.statusMarks?"1":"0")}}>${this.text("الاتصال والبطاريات","Connectivity and batteries")} ${this.statusMarks?"✓":""}</button><button aria-pressed=${this.powerLabels} @click=${()=>{this.powerLabels=!this.powerLabels,el("sn-plan-power-labels",this.powerLabels?"1":"0")}}>${this.text("قدرة الأجهزة","Device power")} ${this.powerLabels?"✓":""}</button>`}
              </div>`:K}
        </div>
        <button class="tool" ?hidden=${this.isFlat} aria-label=${s("rotate_left")} title=${s("rotate_left")} @click=${()=>this.rotate(-45)}>${Ki(hs,20)}</button>
        <button class="tool" ?hidden=${this.isFlat} aria-label=${s("rotate_right")} title=${s("rotate_right")} @click=${()=>this.rotate(45)}>${Ki(us,20)}</button>
        <button class="tool" aria-label="zoom in" @click=${()=>n?.zoomBy(1.25)}>${Ki("M15.5,14L20.5,19L19,20.5L14,15.5V14.71L13.73,14.43C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.43,13.73L14.71,14H15.5M9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14M12,10H10V12H9V10H7V9H9V7H10V9H12V10Z",20)}</button>
        <button class="tool" aria-label="zoom out" @click=${()=>n?.zoomBy(.8)}>${Ki("M15.5,14H14.71L14.43,13.73C15.41,12.59 16,11.11 16,9.5A6.5,6.5 0 0,0 9.5,3A6.5,6.5 0 0,0 3,9.5A6.5,6.5 0 0,0 9.5,16C11.11,16 12.59,15.41 13.73,14.43L14,14.71V15.5L19,20.5L20.5,19L15.5,14M9.5,14C7,14 5,12 5,9.5C5,7 7,5 9.5,5C12,5 14,7 14,9.5C14,12 12,14 9.5,14M7,9H12V10H7V9Z",20)}</button>
        <button class="tool" aria-label="fit" @click=${()=>n?.reset(a)}>${Ki("M17 4H20C21.1 4 22 4.9 22 6V8H20V6H17V4M4 8V6H7V4H4C2.9 4 2 4.9 2 6V8H4M20 16V18H17V20H20C21.1 20 22 19.1 22 18V16H20M7 18H4V16H2V18C2 19.1 2.9 20 4 20H7V18M16 10V14H8V10H16M18 8H6V16H18V8Z",20)}</button>
        ${this.big||this.pick?K:B`<button
              class="tool"
              aria-label=${s("expand")}
              title=${s("expand")}
              @click=${()=>this.ctx.showSheet({title:s("floor_plan"),icon:we,wide:!0,render:t=>B`<sn-floorplan big .ctx=${t}></sn-floorplan>`})}
            >
              ${Ki("M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z",20)}
            </button>`}
      </div>

      ${!h||this.ctx.phone||this.pick?K:B`<svg class="ui mini" viewBox="${p.x-.5} ${p.y-.5} ${p.w+1} ${p.h+1}" preserveAspectRatio="xMidYMid meet">
            ${a.rooms.map(t=>U`<polygon points=${Hn(t).map(t=>`${t.x},${t.y}`).join(" ")} class=${t.area&&t.area===o?"sel":""}></polygon>`)}
            <rect class="view" x=${h.x} y=${h.y} width=${h.w} height=${h.h}></rect>
          </svg>`}
    `}};il.styles=[ao,r`
      :host {
        position: relative;
        display: block;
        min-height: 0;
      }
      :host([big]) {
        height: min(74vh, 760px);
      }
      :host([pick]) {
        height: 300px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(0, 0, 0, 0.1);
      }
      :host([pick]) .tools {
        bottom: 8px;
        inset-inline-end: 8px;
        gap: 6px;
      }
      :host([pick]) .tool {
        min-width: 36px;
        height: 36px;
      }
      :host {
        overflow: hidden;
        border-radius: var(--sn-radius);
        -webkit-touch-callout: none;
        user-select: none;
      }
      .canvas {
        position: absolute;
        inset: 0;
        touch-action: none;
        cursor: grab;
      }
      .canvas:active {
        cursor: grabbing;
      }
      .overlay {
        position: absolute;
        inset: 0;
        pointer-events: none;
        transition: opacity 0.16s ease;
      }
      .overlay.moving {
        opacity: 0;
        transition: none;
      }
      .overlay.moving > * {
        pointer-events: none;
      }
      /* No icons: only an open device bubble is left over the plan. */
      .overlay.bare > :not(.bubble) {
        display: none;
      }
      .tap-pulse {
        position: absolute;
        width: 56px;
        height: 56px;
        margin: -28px 0 0 -28px;
        border-radius: 50%;
        border: 2px solid rgba(255, 255, 255, 0.85);
        box-shadow: 0 0 18px rgba(255, 255, 255, 0.45);
        pointer-events: none;
        animation: tap-pulse 0.5s ease-out forwards;
      }
      @keyframes tap-pulse {
        from { transform: scale(0.35); opacity: 0.95; }
        to { transform: scale(1.25); opacity: 0; }
      }
      @media (prefers-reduced-motion: reduce) {
        .tap-pulse { animation-duration: 0.01s; }
      }
      .overlay > * {
        pointer-events: auto;
      }
      .label {
        position: absolute;
        transform: translate(-50%, -50%);
        display: flex;
        align-items: baseline;
        gap: 6px;
        padding: 3px 10px;
        border-radius: 999px;
        background: rgba(20, 16, 40, 0.28);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        color: #fff;
        font-size: 11px;
        white-space: nowrap;
        pointer-events: none;
      }
      .label b {
        font-weight: 500;
      }
      .label span {
        opacity: 0.8;
      }
      .label.sel {
        background: var(--sn-accent);
        color: #1d1b30;
      }
      .ac-temp {
        position: absolute;
        transform: translate(-50%, -100%);
        height: 24px;
        padding: 0 9px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.35);
        background: rgba(20, 18, 16, 0.7);
        color: #fff;
        font: inherit;
        font-size: 12px;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        pointer-events: auto;
      }
      .ac-temp.cool {
        border-color: rgba(120, 180, 255, 0.7);
        color: #bcdcff;
      }
      .ac-temp.heat {
        border-color: rgba(255, 150, 90, 0.7);
        color: #ffc7a0;
      }
      .power {
        position: absolute;
        transform: translate(-50%, -100%);
        display: inline-flex;
        align-items: center;
        gap: 4px;
        height: 24px;
        padding: 0 10px;
        border-radius: 999px;
        border: 1px solid rgba(255, 210, 120, 0.5);
        background: rgba(20, 18, 16, 0.7);
        color: #ffd27a;
        font: inherit;
        font-size: 11px;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        pointer-events: auto;
      }
      .alert {
        position: absolute;
        transform: translate(-50%, calc(-100% - 10px));
        display: grid;
        width: 150px;
        padding: 0;
        border: 2px solid #ff4a3d;
        border-radius: 14px;
        overflow: hidden;
        background: rgba(20, 16, 15, 0.82);
        color: #fff;
        font: inherit;
        font-size: 11px;
        text-align: start;
        cursor: pointer;
        pointer-events: auto;
        box-shadow: 0 0 0 0 rgba(255, 74, 61, 0.6);
        animation: alert-ring 1.6s ease-out infinite;
        z-index: 3;
      }
      .alert img {
        width: 100%;
        aspect-ratio: 16 / 10;
        object-fit: cover;
        display: block;
      }
      .alert span {
        display: grid;
        gap: 1px;
        padding: 6px 9px;
        opacity: 0.85;
      }
      .alert b {
        color: #ff8a80;
        font-weight: 500;
        font-size: 12px;
      }
      @keyframes alert-ring {
        70% {
          box-shadow: 0 0 0 12px rgba(255, 74, 61, 0);
        }
        100% {
          box-shadow: 0 0 0 0 rgba(255, 74, 61, 0);
        }
      }
      .presence {
        position: absolute;
        width: 0;
        height: 0;
        pointer-events: none;
      }
      .pulse {
        position: absolute;
        left: -26px;
        top: -16px;
        width: 52px;
        height: 32px;
        border-radius: 50%;
        border: 2px solid var(--sn-accent);
        animation: pulse 2.4s ease-out infinite;
      }
      @keyframes pulse {
        from {
          transform: scale(0.4);
          opacity: 0.9;
        }
        to {
          transform: scale(1.8);
          opacity: 0;
        }
      }
      .count {
        position: absolute;
        left: -18px;
        top: 14px;
        display: inline-flex;
        align-items: center;
        gap: 3px;
        padding: 2px 7px;
        border-radius: 999px;
        background: var(--sn-accent);
        color: #1d1b30;
        font-size: 11px;
        font-weight: 600;
      }
      .dev {
        position: absolute;
        transform: translate(-50%, -50%);
        display: grid;
        place-items: center;
        width: 30px;
        height: 30px;
        padding: 0;
        border-radius: 50%;
        border: 1.5px solid rgba(255, 255, 255, 0.85);
        background: rgba(30, 26, 60, 0.35);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        color: #fff;
        cursor: pointer;
        touch-action: none;
        transition: transform 0.2s ease, background 0.25s ease, box-shadow 0.25s ease;
      }
      .dev.lamp {
        width: 26px;
        height: 26px;
        border-width: 1px;
      }
      .dev:active {
        transform: translate(-50%, -50%) scale(0.9);
      }
      .dev.on {
        background: var(--glow, #fff3d6);
        color: #2a2416;
        box-shadow: 0 0 18px var(--glow, rgba(255, 230, 170, 0.8));
      }
      .dev.editing {
        cursor: move;
        outline: 1.5px dashed rgba(255, 255, 255, 0.7);
        outline-offset: 3px;
      }
      .dev.ringed {
        opacity: 0;
      }
      .tdot {
        position: absolute;
        top: -2px;
        right: -2px;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--sn-warm, #ff8a3d);
        border: 2px solid #fff;
      }
      .dev-x {
        position: absolute;
        transform: translate(-50%, -50%);
        display: grid;
        place-items: center;
        width: 20px;
        height: 20px;
        padding: 0;
        border-radius: 50%;
        border: 1.5px solid #fff;
        background: #b5442f;
        color: #fff;
        cursor: pointer;
      }
      .bubble {
        position: absolute;
        width: 268px;
        transform: translate(-50%, calc(-100% - 22px));
        display: grid;
        gap: 10px;
        padding: 12px;
        border-radius: 20px;
        background: rgba(28, 25, 22, 0.86);
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
        border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: 0 18px 40px -14px rgba(0, 0, 0, 0.55);
        color: #f5f1ea;
        z-index: 6;
        pointer-events: auto;
        transform-origin: calc(50% + var(--arrow, 0px)) 100%;
        animation: b-pop 0.22s cubic-bezier(0.2, 0.9, 0.3, 1.15);
      }
      .bubble.below {
        transform: translate(-50%, 22px);
        transform-origin: calc(50% + var(--arrow, 0px)) 0;
      }
      .bubble::after {
        content: "";
        position: absolute;
        left: calc(50% + var(--arrow, 0px) - 8px);
        bottom: -8px;
        width: 16px;
        height: 16px;
        background: inherit;
        border-right: 1px solid rgba(255, 255, 255, 0.14);
        border-bottom: 1px solid rgba(255, 255, 255, 0.14);
        transform: rotate(45deg);
      }
      .bubble.below::after {
        bottom: auto;
        top: -8px;
        transform: rotate(225deg);
      }
      @keyframes b-pop {
        from {
          opacity: 0;
          scale: 0.92;
        }
      }
      .b-head {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .b-icon {
        display: grid;
        place-items: center;
        width: 36px;
        height: 36px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.08);
      }
      .b-icon.on {
        background: var(--sn-accent);
        color: #1d2a12;
      }
      .b-title {
        flex: 1;
        display: grid;
        min-width: 0;
      }
      .b-title b {
        font-weight: 500;
        font-size: 14px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .b-title small {
        font-size: 12px;
        opacity: 0.7;
      }
      .bubble button {
        font: inherit;
        color: inherit;
        cursor: pointer;
      }
      .b-x {
        display: grid;
        place-items: center;
        width: 30px;
        height: 30px;
        border: 0;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.08);
      }
      .b-power {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        height: 48px;
        border: 0;
        border-radius: 14px;
        background: rgba(255, 255, 255, 0.1);
        font-size: 15px;
      }
      .b-power.on {
        background: var(--sn-accent);
        color: #1d2a12 !important;
      }
      .b-slider {
        display: grid;
        gap: 4px;
        font-size: 12px;
        opacity: 0.9;
      }
      .b-slider input {
        width: 100%;
        accent-color: var(--sn-accent);
      }
      .b-row {
        display: flex;
        gap: 6px;
      }
      .b-row button,
      .b-timers button {
        flex: 1;
        height: 36px;
        border: 0;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.08);
        font-size: 13px;
      }
      .b-timers {
        display: flex;
        align-items: center;
        gap: 4px;
        opacity: 0.95;
      }
      .b-timers button {
        height: 32px;
        font-size: 12px;
      }
      .b-timers .off {
        flex: 0 0 32px;
        display: grid;
        place-items: center;
      }
      .b-temp {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .b-temp button {
        width: 52px;
        height: 44px;
        border: 0;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.1);
        font-size: 22px;
      }
      .b-temp b {
        font-size: 28px;
        font-weight: 300;
      }
      .b-swatches {
        display: flex;
        gap: 8px;
        justify-content: center;
      }
      .b-swatches button {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        border: 2px solid rgba(255, 255, 255, 0.4);
        background: var(--swatch);
      }
      .b-more {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        height: 34px;
        border: 0;
        border-radius: 10px;
        background: none;
        font-size: 12px;
        opacity: 0.75;
      }
      .ring {
        position: absolute;
        width: 0;
        height: 0;
        z-index: 5;
      }
      .halo {
        position: absolute;
        left: -82px;
        top: -82px;
        width: 164px;
        height: 164px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.35);
        background: radial-gradient(circle, rgba(140, 160, 255, 0.28), rgba(140, 160, 255, 0) 70%);
        animation: grow 0.35s cubic-bezier(0.2, 0.9, 0.3, 1.2);
      }
      .core {
        position: absolute;
        left: -32px;
        top: -32px;
        width: 64px;
        height: 64px;
        display: grid;
        place-items: center;
        padding: 0;
        border-radius: 50%;
        border: 2px solid rgba(255, 255, 255, 0.9);
        background: rgba(40, 34, 90, 0.65);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        color: #fff;
        cursor: pointer;
        box-shadow: 0 12px 30px -10px rgba(0, 0, 0, 0.6);
        animation: grow 0.3s cubic-bezier(0.2, 0.9, 0.3, 1.3);
      }
      .core.on {
        background: var(--sn-warm, #ff8a3d);
        border-color: #fff;
        box-shadow: 0 0 30px var(--sn-warm, #ff8a3d);
      }
      .orb {
        position: absolute;
        left: -19px;
        top: -19px;
        width: 38px;
        height: 38px;
        display: grid;
        place-items: center;
        padding: 0;
        border-radius: 50%;
        border: 1.5px solid rgba(255, 255, 255, 0.85);
        background: rgba(255, 255, 255, 0.92);
        color: #2a2650;
        cursor: pointer;
        animation: pop 0.35s cubic-bezier(0.2, 0.9, 0.3, 1.4) both;
      }
      .orb.active {
        background: var(--sn-warm, #ff8a3d);
        color: #fff;
      }
      .swatch {
        width: 22px;
        height: 22px;
        border-radius: 50%;
        background: var(--swatch);
        box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.15);
      }
      @keyframes grow {
        from {
          transform: scale(0.3);
          opacity: 0;
        }
      }
      @keyframes pop {
        from {
          opacity: 0;
          scale: 0.2;
        }
      }
      .timer-menu {
        position: absolute;
        left: 0;
        top: 74px;
        transform: translateX(-50%);
        display: flex;
        gap: 6px;
        padding: 6px;
        border-radius: 999px;
        background: var(--sn-glass-strong);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        border: 1px solid var(--sn-glass-border);
        animation: grow 0.25s ease;
      }
      .timer-menu button {
        height: 32px;
        min-width: 42px;
        padding: 0 10px;
        border-radius: 999px;
        border: 0;
        background: rgba(255, 255, 255, 0.12);
        color: var(--sn-text);
        font-size: 12px;
        cursor: pointer;
      }
      .timer-menu .off {
        display: grid;
        place-items: center;
        min-width: 32px;
        background: #b5442f;
      }
      .ring-name {
        position: absolute;
        left: 0;
        top: -62px;
        transform: translateX(-50%);
        padding: 4px 12px;
        border-radius: 999px;
        background: rgba(20, 16, 40, 0.55);
        color: #fff;
        font-size: 12px;
        white-space: nowrap;
      }
      .ui {
        position: absolute;
        z-index: 4;
      }
      .arrange-bar {
        transform: translate(-50%, calc(-100% - 10px));
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 6px;
        border-radius: 18px;
        background: var(--sn-glass-strong);
        border: 1px solid var(--sn-glass-border);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.18);
        white-space: nowrap;
        z-index: 6;
      }
      .arrange-bar b {
        padding: 0 8px;
        font-size: 13px;
        color: var(--sn-text);
      }
      .arrange-bar button,
      .arrange-bar .swap,
      .arrange-bar .photo {
        position: relative;
        display: inline-grid;
        place-items: center;
        width: 38px;
        height: 38px;
        border-radius: 12px;
        border: 0;
        background: transparent;
        color: var(--sn-text);
        cursor: pointer;
      }
      .arrange-bar button:hover,
      .arrange-bar .swap:hover,
      .arrange-bar .photo:hover {
        background: color-mix(in srgb, var(--sn-accent) 18%, transparent);
      }
      .arrange-bar .danger {
        color: #e0645a;
      }
      .arrange-bar .swap select {
        position: absolute;
        inset: 0;
        opacity: 0;
        cursor: pointer;
      }
      .arrange-hint {
        bottom: 66px;
        left: 50%;
        transform: translateX(-50%);
        padding: 9px 16px;
        border-radius: 999px;
        background: var(--sn-glass-strong);
        border: 1px solid var(--sn-glass-border);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        color: var(--sn-text);
        font-size: 13px;
        pointer-events: none;
        white-space: nowrap;
      }
      .floor-bar,
      .add-panel {
        left: 50%;
        bottom: 66px;
        transform: translateX(-50%);
        width: min(620px, calc(100% - 24px));
        padding: 14px;
        border-radius: 22px;
        background: var(--sn-glass-strong);
        border: 1px solid var(--sn-glass-border);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        box-shadow: 0 14px 40px rgba(0, 0, 0, 0.2);
        color: var(--sn-text);
        z-index: 7;
      }
      .fb-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 10px;
        font-size: 14px;
      }
      .fb-close {
        border: 0;
        background: transparent;
        color: var(--sn-text-dim);
        cursor: pointer;
        display: inline-grid;
        place-items: center;
      }
      .fl-swatches {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 8px;
      }
      .fl-swatch {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        padding: 8px 4px;
        border-radius: 14px;
        border: 1px solid transparent;
        background: transparent;
        color: var(--sn-text);
        font-size: 12px;
        cursor: pointer;
      }
      .fl-swatch.on {
        border-color: var(--sn-accent);
        background: color-mix(in srgb, var(--sn-accent) 14%, transparent);
      }
      .fchip {
        width: 100%;
        height: 38px;
        border-radius: 10px;
        background-color: var(--c);
        box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08);
      }
      .fchip.planks {
        background-image: repeating-linear-gradient(0deg, transparent 0 8px, rgba(0, 0, 0, 0.12) 8px 9px);
      }
      .fchip.herringbone {
        background-image: repeating-linear-gradient(45deg, transparent 0 6px, rgba(0, 0, 0, 0.12) 6px 7px),
          repeating-linear-gradient(-45deg, transparent 0 12px, rgba(0, 0, 0, 0.1) 12px 13px);
      }
      .fchip.tiles {
        background-image: linear-gradient(rgba(0, 0, 0, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 0, 0, 0.1) 1px, transparent 1px);
        background-size: 19px 19px;
      }
      .fchip.marble {
        background-image: linear-gradient(120deg, transparent 40%, rgba(0, 0, 0, 0.16) 45%, transparent 50%, transparent 70%, rgba(0, 0, 0, 0.1) 73%, transparent 76%);
      }
      .fchip.concrete {
        background-image: radial-gradient(circle at 30% 40%, rgba(255, 255, 255, 0.2), transparent 50%);
      }
      .fchip.carpet {
        background-image: radial-gradient(rgba(0, 0, 0, 0.08) 1px, transparent 1px);
        background-size: 3px 3px;
      }
      .fb-all {
        margin-top: 10px;
        width: 100%;
        height: 38px;
        border-radius: 12px;
        border: 1px solid var(--sn-glass-border);
        background: transparent;
        color: var(--sn-text);
        cursor: pointer;
        font: inherit;
        font-size: 13px;
      }
      .search-row {
        display: flex;
        gap: 8px;
        align-items: center;
        margin-bottom: 10px;
      }
      .search-row input {
        flex: 1;
        height: 40px;
        padding: 0 14px;
        border-radius: 12px;
        border: 1px solid var(--sn-glass-border);
        background: color-mix(in srgb, var(--sn-text) 6%, transparent);
        color: var(--sn-text);
        font: inherit;
        font-size: 14px;
        outline: none;
      }
      .search-row input:focus {
        border-color: var(--sn-accent);
      }
      .add-panel .none {
        margin: 12px 0;
        text-align: center;
        color: var(--sn-text-dim);
        font-size: 13px;
        grid-column: 1 / -1;
      }
      .entities {
        display: flex;
        flex-direction: column;
        gap: 4px;
        max-height: 280px;
        overflow-y: auto;
      }
      .entities button {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 10px;
        border-radius: 12px;
        border: 1px solid transparent;
        background: transparent;
        color: var(--sn-text);
        cursor: pointer;
        font: inherit;
        text-align: start;
      }
      .entities button:hover,
      .entities button.on {
        background: color-mix(in srgb, var(--sn-accent) 14%, transparent);
        border-color: color-mix(in srgb, var(--sn-accent) 40%, transparent);
      }
      .entities span {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .entities b {
        font-size: 13px;
        font-weight: 500;
      }
      .entities small {
        font-size: 11px;
        color: var(--sn-text-dim);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .entities .unlink {
        color: #e0645a;
      }
      .arrange-bar button.linked,
      .arrange-bar .photo.linked {
        color: var(--sn-accent);
      }
      .arrange-hint.placing {
        display: flex;
        align-items: center;
        gap: 8px;
        pointer-events: auto;
        border-color: var(--sn-accent);
      }
      .add-panel .cats {
        display: flex;
        gap: 6px;
        overflow-x: auto;
        margin-bottom: 10px;
      }
      .add-panel .cats button {
        flex: none;
        height: 32px;
        padding: 0 12px;
        border-radius: 999px;
        border: 0;
        background: transparent;
        color: var(--sn-text);
        cursor: pointer;
        font: inherit;
        font-size: 13px;
      }
      .add-panel .cats button.on {
        background: var(--sn-accent);
        color: #1d1b30;
      }
      .add-panel .cats .fb-close {
        margin-inline-start: auto;
      }
      .add-panel .items {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
        gap: 6px;
        max-height: 230px;
        overflow-y: auto;
      }
      .add-panel .items button {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        padding: 10px 4px;
        border-radius: 14px;
        border: 1px solid var(--sn-glass-border);
        background: transparent;
        color: var(--sn-text);
        cursor: pointer;
        font: inherit;
        font-size: 11px;
        text-align: center;
      }
      .add-panel .items button:hover {
        background: color-mix(in srgb, var(--sn-accent) 14%, transparent);
      }
      /* Beside the minimap, leaving the bottom-right for the (longer, in edit mode) toolbar. */
      .telemetry-label{position:absolute;transform:translate(-50%,-28px);display:flex;gap:3px;white-space:nowrap;pointer-events:auto;z-index:3}.telemetry-label button{border:1px solid var(--sn-glass-border);background:var(--sn-glass-strong);color:var(--sn-text);font:inherit;font-size:10px;padding:4px 6px;border-radius:7px;cursor:pointer}.heatmap-legend{position:absolute;bottom:65px;inset-inline:18px;max-width:560px;pointer-events:none;font-size:10px;line-height:1.7;color:var(--sn-text);padding:7px 10px;border-radius:9px;background:var(--sn-glass-strong)}.view-menu{max-height:min(65vh,520px);overflow:auto;z-index:30}
      .piece-label { position: absolute; transform: translate(-50%, 12px); color: var(--sn-text); background: var(--sn-bg, #26232c); border: 1px solid var(--sn-glass-border); border-radius: 7px; padding: 3px 6px; font-size: 10px; pointer-events: none; white-space: nowrap; }
      .plan-loading { position: absolute; inset: 0; display: grid; place-items: center; padding: 36px; color: var(--sn-text-dim); font-size: 12px; pointer-events: none; }
      .plan-loading svg { width: 100%; height: 80%; fill: color-mix(in srgb, var(--sn-accent) 12%, transparent); stroke: var(--sn-text-dim); stroke-width: .05; }
      .floors small { display: block; font-size: 9px; font-weight: 400; opacity: .75; margin-top: 3px; }
      [hidden] { display: none !important; }
      .floors {
        bottom: 12px;
        inset-inline-start: 136px;
        display: flex;
        gap: 6px;
        padding: 5px;
        border-radius: 999px;
        background: var(--sn-glass);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        border: 1px solid var(--sn-glass-border);
      }
      .floors.top {
        top: 12px;
        bottom: auto;
        left: 12px;
        transform: none;
      }
      .floors button {
        height: 34px;
        padding: 0 14px;
        border-radius: 999px;
        border: 0;
        background: none;
        color: var(--sn-text);
        font-size: 13px;
        cursor: pointer;
      }
      .floors button.on {
        background: #fff;
        color: #1d1b30;
      }
      .tools {
        bottom: 12px;
        inset-inline-end: 12px;
        display: flex;
        gap: 8px;
      }
      /* Liquid glass look: the plan's buttons stand in a column on the left, clear of the favourites row. */
      :host([glass]:not([pick])) .tools {
        flex-direction: column;
        flex-wrap: wrap-reverse;
        top: 50%;
        bottom: auto;
        inset-inline-end: auto;
        left: 12px;
        right: auto;
        align-items: center;
        transform: translateY(-50%);
        max-height: calc(100% - 150px);
      }
      .tool {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        min-width: 40px;
        height: 40px;
        padding: 0 10px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: var(--sn-glass);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        color: var(--sn-text-on-bg);
        cursor: pointer;
        font-size: 13px;
      }
      .view-wrap {
        position: relative;
      }
      .view-menu {
        position: absolute;
        bottom: 50px;
        inset-inline-end: 0;
        display: grid;
        gap: 4px;
        min-width: 170px;
        padding: 6px;
        border-radius: 18px;
        background: var(--sn-glass-strong);
        border: 1px solid var(--sn-glass-border);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        box-shadow: var(--sn-shadow);
        animation: grow 0.2s ease;
        transform-origin: bottom right;
      }
      .view-menu button {
        display: flex;
        align-items: center;
        gap: 10px;
        height: 40px;
        padding: 0 12px;
        border-radius: 12px;
        border: 0;
        background: none;
        color: var(--sn-text);
        font-size: 14px;
        text-align: start;
        cursor: pointer;
      }
      .view-menu button.on {
        background: var(--sn-accent);
        color: #1d1b30;
      }
      /* A little line tilted at the view's angle, as a hint of what it looks like. */
      .angle {
        width: 18px;
        height: 2px;
        border-radius: 1px;
        background: currentColor;
        transform: rotate(calc(-1 * var(--a)));
      }
      .walls {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        height: 40px;
        padding: 0 4px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: var(--sn-glass);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        color: var(--sn-text-on-bg);
        font-size: 13px;
      }
      .walls span {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 0 6px;
        white-space: nowrap;
      }
      .walls button {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: 0;
        background: rgba(255, 255, 255, 0.12);
        color: inherit;
        font-size: 18px;
        cursor: pointer;
      }
      .tool.on {
        background: var(--sn-accent);
        color: #1d1b30;
        border-color: transparent;
        box-shadow: 0 0 14px var(--sn-accent-glow);
      }
      .tool.wide {
        padding: 0 16px;
        background: var(--sn-accent);
        color: #1d1b30;
        border-color: transparent;
      }
      .mini {
        bottom: 12px;
        inset-inline-start: 12px;
        width: 110px;
        height: 84px;
        padding: 6px;
        border-radius: 14px;
        background: var(--sn-glass);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        border: 1px solid var(--sn-glass-border);
        pointer-events: none;
      }
      .mini rect,
      .mini polygon {
        fill: none;
        stroke: var(--sn-text-on-bg);
        stroke-opacity: 0.7;
        stroke-width: 0.12;
      }
      .mini polygon.sel {
        fill: var(--sn-accent);
        fill-opacity: 0.35;
      }
      .mini rect.view {
        fill: rgba(255, 255, 255, 0.08);
        stroke: var(--sn-accent);
        stroke-width: 0.18;
        stroke-dasharray: 0.4 0.3;
      }
      .placeholder {
        position: absolute;
        inset: 0;
        margin: auto;
        width: min(340px, 90%);
        height: max-content;
        display: grid;
        justify-items: center;
        gap: 12px;
        padding: 32px 26px;
        text-align: center;
        color: var(--sn-text-dim);
      }
      .placeholder small {
        font-size: 12px;
        color: var(--sn-text-faint);
      }
      .pill {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: 42px;
        padding: 0 18px;
        border-radius: 999px;
        border: 0;
        background: var(--sn-accent);
        color: #1d1b30;
        font-size: 14px;
        cursor: pointer;
      }
    `],Gr([mt({attribute:!1})],il.prototype,"ctx",2),Gr([mt({type:Boolean,reflect:!0})],il.prototype,"big",2),Gr([mt({type:Boolean,reflect:!0})],il.prototype,"pick",2),Gr([mt({attribute:!1})],il.prototype,"picked",2),Gr([mt({attribute:!1})],il.prototype,"pickable",2),Gr([mt()],il.prototype,"fixedFloor",2),Gr([ft()],il.prototype,"floorId",2),Gr([ft()],il.prototype,"ring",2),Gr([ft()],il.prototype,"timerMenu",2),Gr([ft()],il.prototype,"timers",2),Gr([ft()],il.prototype,"drag",2),Gr([ft()],il.prototype,"failed",2),Gr([ft()],il.prototype,"arrangePiece",2),Gr([ft()],il.prototype,"arrangeRoom",2),Gr([ft()],il.prototype,"addMenu",2),Gr([ft()],il.prototype,"addCat",2),Gr([ft()],il.prototype,"addQuery",2),Gr([ft()],il.prototype,"placing",2),Gr([ft()],il.prototype,"linkMenu",2),Gr([ft()],il.prototype,"linkQuery",2),Gr([ft()],il.prototype,"photoBusy",2),Gr([ft()],il.prototype,"tapZoom",2),Gr([ft()],il.prototype,"view",2),Gr([ft()],il.prototype,"viewMenu",2),Gr([ft()],il.prototype,"flat",2),Gr([ft()],il.prototype,"hideFrontWalls",2),Gr([ft()],il.prototype,"heatmap",2),Gr([ft()],il.prototype,"statusMarks",2),Gr([ft()],il.prototype,"barePref",2),Gr([ft()],il.prototype,"powerLabels",2),Gr([ft()],il.prototype,"photoMode",2),Gr([ft()],il.prototype,"bakedMode",2),Gr([ft()],il.prototype,"pulse",2),il=Gr([ht("sn-floorplan")],il);const ol={off:"إيقاف",quiet:"هادي",silent:"صامت",gentle:"لطيف",low:"خفيف",mild:"خفيف",balanced:"متوازن",standard:"عادي",medium:"متوسط",moderate:"متوسط",normal:"عادي",high:"عالي",strong:"قوي",turbo:"قوي",intense:"مكثّف",max:"أقصى",max_plus:"أقصى +",extreme:"أقصى",deep:"عميق",deep_plus:"عميق +",fast:"سريع",smart_mode:"ذكي",smart:"ذكي",auto:"تلقائي",custom:"مخصّص",custom_water_flow:"مي مخصّصة",vacuum:"شفط",sweep:"شفط",vac_and_mop:"شفط ومسح",vacuum_and_mop:"شفط ومسح",sweep_and_mop:"شفط ومسح",mop:"مسح",mop_only:"مسح",mop_after_vacuum:"شفط وبعدين مسح"},al={vac_and_mop:"Vacuum & mop",vacuum_and_mop:"Vacuum & mop",sweep_and_mop:"Vacuum & mop",max_plus:"Max+",deep_plus:"Deep+",smart_mode:"Smart",custom_water_flow:"Custom water"};function nl(t,e){const s=(t=>t.trim().toLowerCase().replace(/[\s-]+/g,"_"))(t),i="ar"===e?ol[s]:al[s];if(i)return i;const o=t.replace(/_/g," ").trim();return o.charAt(0).toUpperCase()+o.slice(1)}function rl(t,e=""){const s=`${t} ${e}`.toLowerCase();return/clean(ing)?_?\s?mode|clean_type|work_mode/.test(s)?"cleaning_mode":/mop_?\s?intensity|water|scrub_intensity|mop_level/.test(s)?"water":/mop_?\s?mode|mop_route|route/.test(s)?"mop_mode":"other"}var ll=Object.defineProperty,cl=Object.getOwnPropertyDescriptor,dl=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?cl(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&ll(e,s,a),a};const pl=(t,e,s="short")=>new Date(2026,11,7+e).toLocaleDateString(t,{weekday:s}),hl=(t,e,s=[])=>s.length?s.map(s=>{const i=e?.rooms.find(t=>t.id===s)?.area;return i&&t.hass.areas?.[i]?.name||"?"}).join("، "):t.t("whole_house");let ul=class extends dt{constructor(){super(...arguments),this.rooms=[],this.repeat=1}save(t){const e=this.entity;this.ctx.saveLayout(s=>{const i={...s.robots??{}},o=i[e]??{segments:{}};i[e]={...o,schedules:t([...o.schedules??[]])},s.robots=i})}add(){const t=[...this.rooms],e=this.repeat;this.ctx.showSheet({title:this.ctx.t("new_schedule"),icon:Nt,render:s=>B`<sn-robot-schedule-form
          .ctx=${s}
          .summary=${hl(s,this.floor,t)}
          @save=${i=>{this.save(s=>[...s,{id:Math.random().toString(36).slice(2,10),rooms:t,repeat:e,enabled:!0,...i.detail}]),s.closeSheet()}}
        ></sn-robot-schedule-form>`})}render(){const{t:t,isAdmin:e,config:s}=this.ctx,i=s.robots?.[this.entity]?.schedules??[];return i.length||e?B`<div class="sched">
      <div class="head">${Ki(Nt,16)}<span>${t("schedule")}</span>
        ${e?B`<button class="mini" @click=${()=>this.add()}>${Ki(os,16)}${t("add_schedule")}</button>`:K}
      </div>
      ${i.length?i.map(s=>B`<div class="row ${!1===s.enabled?"off":""}">
              <span>${function(t,e,s){const{t:i,lang:o}=t;return`${"away"===s.trigger?i("when_all_leave"):`${s.days?.length&&s.days.length<7?s.days.map(t=>pl(o,t)).join(" "):i("every_day")} · ${s.time}`} · ${hl(t,e,s.rooms)}${s.repeat&&s.repeat>1?` · ${s.repeat}×`:""}`}(this.ctx,this.floor,s)}</span>
              ${e?B`<input
                      type="checkbox"
                      role="switch"
                      aria-label=${t("schedule")}
                      .checked=${!1!==s.enabled}
                      @change=${t=>this.save(e=>e.map(e=>e.id===s.id?{...e,enabled:t.target.checked}:e))}
                    />
                    <button class="del" aria-label=${t("delete")} @click=${()=>this.save(t=>t.filter(t=>t.id!==s.id))}>
                      ${Ki(ae,18)}
                    </button>`:K}
            </div>`):B`<small class="hint">${t("schedule_hint")}</small>`}
    </div>`:K}};ul.styles=[ao,r`
      .sched {
        display: grid;
        gap: 8px;
      }
      .head {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        color: var(--sn-text-dim);
      }
      .head span {
        flex: 1;
      }
      .mini {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        height: 32px;
        padding: 0 12px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(255, 255, 255, 0.06);
        color: var(--sn-text);
        font: inherit;
        font-size: 12px;
        cursor: pointer;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 46px;
        padding: 0 12px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.06);
        font-size: 13px;
      }
      .row span {
        flex: 1;
      }
      .row.off span {
        opacity: 0.5;
      }
      .row input {
        width: 20px;
        height: 20px;
        accent-color: var(--sn-accent);
      }
      .del {
        display: grid;
        place-items: center;
        width: 34px;
        height: 34px;
        border: 0;
        border-radius: 50%;
        background: none;
        color: var(--sn-text-dim);
        cursor: pointer;
      }
      .hint {
        color: var(--sn-text-dim);
        font-size: 12px;
      }
    `],dl([mt({attribute:!1})],ul.prototype,"ctx",2),dl([mt()],ul.prototype,"entity",2),dl([mt({attribute:!1})],ul.prototype,"floor",2),dl([mt({attribute:!1})],ul.prototype,"rooms",2),dl([mt({type:Number})],ul.prototype,"repeat",2),ul=dl([ht("sn-robot-schedule")],ul);let gl=class extends dt{constructor(){super(...arguments),this.summary="",this.trigger="time",this.time="10:00",this.days=new Set([0,1,2,3,4,5,6])}toggleDay(t){const e=new Set(this.days);e.has(t)?e.delete(t):e.add(t),this.days=e}render(){const{t:t,lang:e}=this.ctx,s="away"===this.trigger||/^\d\d:\d\d$/.test(this.time)&&this.days.size>0;return B`
      <div class="seg">
        <button class=${"time"===this.trigger?"on":""} @click=${()=>this.trigger="time"}>${t("at_a_time")}</button>
        <button class=${"away"===this.trigger?"on":""} @click=${()=>this.trigger="away"}>${t("when_all_leave")}</button>
      </div>
      ${"time"===this.trigger?B`<input class="time" type="time" .value=${this.time} @input=${t=>this.time=t.target.value} />
            <div class="days">
              ${[0,1,2,3,4,5,6].map(t=>B`<button class=${this.days.has(t)?"on":""} @click=${()=>this.toggleDay(t)}>${pl(e,t)}</button>`)}
            </div>`:B`<p class="hint">${t("away_hint")}</p>`}
      <p class="hint">${t("schedule_rooms",{rooms:this.summary})}</p>
      <button
        class="save"
        ?disabled=${!s}
        @click=${()=>this.dispatchEvent(new CustomEvent("save",{detail:"away"===this.trigger?{trigger:"away"}:{trigger:"time",time:this.time,days:7===this.days.size?[]:[...this.days].sort()}}))}
      >
        ${t("save")}
      </button>
    `}};gl.styles=[ao,r`
      :host {
        display: grid;
        gap: 14px;
      }
      .seg {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 1fr;
        gap: 4px;
        padding: 4px;
        border-radius: 16px;
        background: rgba(0, 0, 0, 0.16);
      }
      .seg button,
      .days button {
        height: 42px;
        border: 0;
        border-radius: 12px;
        background: none;
        color: var(--sn-text-dim);
        font: inherit;
        font-size: 14px;
        cursor: pointer;
      }
      .seg button.on,
      .days button.on {
        background: var(--sn-accent);
        color: #1d1b30;
      }
      .time {
        height: 56px;
        border-radius: 14px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(255, 255, 255, 0.07);
        color: var(--sn-text);
        font: inherit;
        font-size: 24px;
        text-align: center;
      }
      .days {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 4px;
      }
      .days button {
        height: 40px;
        font-size: 12px;
        background: rgba(255, 255, 255, 0.06);
      }
      .hint {
        margin: 0;
        font-size: 13px;
        color: var(--sn-text-dim);
      }
      .save {
        height: 50px;
        border: 0;
        border-radius: 16px;
        background: var(--sn-accent);
        color: #1d2a12;
        font: inherit;
        font-size: 15px;
        cursor: pointer;
      }
      .save:disabled {
        opacity: 0.45;
      }
    `],dl([mt({attribute:!1})],gl.prototype,"ctx",2),dl([mt()],gl.prototype,"summary",2),dl([ft()],gl.prototype,"trigger",2),dl([ft()],gl.prototype,"time",2),dl([ft()],gl.prototype,"days",2),gl=dl([ht("sn-robot-schedule-form")],gl);var ml=Object.defineProperty,fl=Object.getOwnPropertyDescriptor,bl=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?fl(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&ml(e,s,a),a};async function xl(t,e){const s=await t.hass.callWS({type:"call_service",domain:"roborock",service:"get_maps",target:{entity_id:e},return_response:!0});return(s.response?.[e]?.maps??[]).flatMap(t=>Object.entries(t.rooms??{}).map(([e,s])=>({id:Number(e),name:s,map:t.name})))}function vl(t,e){const s=t.config.plan.floors,i=t.config.robots?.[e]?.floor;return s.find(t=>t.id===i)??s.find(t=>(t.furniture??[]).some(t=>t.entity===e))??s.find(t=>t.rooms.length)}const yl=(t,e,s)=>{const i=e.rooms.find(t=>t.id===s);return i?.area&&t.hass.areas?.[i.area]?.name||t.t("unlinked")};let $l=class extends dt{constructor(){super(...arguments),this.picked=new Set,this.repeat=1,this.triedDirect=!1}toggle(t){const e=new Set(this.picked);e.has(t)?e.delete(t):e.add(t),this.picked=e}segments(t){const e=this.ctx.config.robots?.[this.entity]?.segments??{};return t&&Object.keys(e).length?[...this.picked].map(t=>e[t]).filter(t=>Number.isFinite(t)):[...this.picked].map(Number).filter(t=>Number.isFinite(t))}clean(t){const e=this.segments(t);e.length&&(this.ctx.hass.callService("vacuum","send_command",{entity_id:this.entity,command:"app_segment_clean",params:[{segments:e,repeat:this.repeat}]}),this.ctx.toast(this.ctx.t("cleaning_n",{n:e.length})))}updated(){Object.keys(this.ctx.config.robots?.[this.entity]?.segments??{}).length||this.triedDirect||(this.triedDirect=!0,xl(this.ctx,this.entity).then(t=>this.direct=t).catch(()=>this.direct=[]))}selects(){const{hass:t}=this.ctx;return Fi(t,this.entity).filter(e=>"select"===yi(e)&&Array.isArray(t.states[e]?.attributes.options)&&!/map|floor/i.test(e)).slice(0,4)}settings(t){const{t:e,hass:s,lang:i}=this.ctx,o=s.states[this.entity],a=this.selects().map(t=>({id:t,kind:rl(t,String(s.states[t].attributes.friendly_name??""))})),n=a.find(t=>"cleaning_mode"===t.kind),r=n?String(s.states[n.id].state).toLowerCase():"",l=/^(vacuum|sweep)$/.test(r),c=/^mop(_only)?$/.test(r),d=(t,e)=>s.callService("select","select_option",{entity_id:t,option:e}),p=(t,e,s,o)=>B`<label class="set">
        <span>${t}</span>
        <select @change=${t=>o(t.target.value)}>
          ${s.map(t=>B`<option value=${t} ?selected=${t===e}>${nl(t,i)}</option>`)}
        </select>
      </label>`,h=(t,i)=>"water"===t?e("water_amount"):"mop_mode"===t?e("mop_route"):wi(s,i).replace(wi(s,this.entity),"").trim()||wi(s,i);return B`
      ${n?B`<div class="seg" role="radiogroup" aria-label=${e("cleaning_mode")}>
            ${s.states[n.id].attributes.options.filter(t=>!/custom|smart/i.test(t)||t===s.states[n.id].state).map(t=>B`<button role="radio" aria-checked=${t===s.states[n.id].state} class=${t===s.states[n.id].state?"on":""} @click=${()=>d(n.id,t)}>
                  ${nl(t,i)}
                </button>`)}
          </div>`:K}
      <div class="settings">
        ${t.length&&!c?p(e("fan_speed"),o.attributes.fan_speed??"",t,t=>s.callService("vacuum","set_fan_speed",{entity_id:this.entity,fan_speed:t})):K}
        ${a.filter(t=>"cleaning_mode"!==t.kind&&!(l&&("water"===t.kind||"mop_mode"===t.kind))).map(t=>p(h(t.kind,t.id),s.states[t.id].state,s.states[t.id].attributes.options,e=>d(t.id,e)))}
        <div class="set">
          <span>${e("passes")}</span>
          <div class="seg small">
            ${[1,2,3].map(t=>B`<button class=${t===this.repeat?"on":""} @click=${()=>this.repeat=t}>${t}×</button>`)}
          </div>
        </div>
      </div>
    `}render(){const{t:t,hass:e,isAdmin:s}=this.ctx,i=e.states[this.entity];if(!i)return K;const o=vl(this.ctx,this.entity),a=this.ctx.config.robots?.[this.entity]?.segments??{},n=o?o.rooms.filter(t=>Number.isFinite(a[t.id])):[],r=!!o&&n.length>0,l=i.attributes.fan_speed_list??[],c=this.segments(o).length;return B`<div class="box">
      <div class="side-plan">
      <div class="head">
        <h4>${t("clean_rooms")}</h4>
        ${r?B`<button class="mini" @click=${()=>this.picked=this.picked.size?new Set:new Set(n.map(t=>t.id))}>
              ${Ki("M9,9H15V15H9M7,17H17V7H7M15,5H17V3H15M15,21H17V19H15M19,17H21V15H19M19,9H21V7H19M19,21A2,2 0 0,0 21,19H19M19,13H21V11H19M11,21H13V19H11M9,3H7V5H9M3,17H5V15H3M5,21V19H3A2,2 0 0,0 5,21M19,3V5H21A2,2 0 0,0 19,3M13,3H11V5H13M3,9H5V7H3M7,21H9V19H7M3,13H5V11H3M3,5H5V3A2,2 0 0,0 3,5Z",16)}${this.picked.size?t("clear"):t("all")}
            </button>`:K}
        ${s?B`<button class="mini" aria-label=${t("robot_setup")} title=${t("robot_setup")} @click=${()=>this.ctx.showSheet({title:t("robot_setup"),icon:te,render:t=>B`<sn-robot-setup .ctx=${t} .entity=${this.entity}></sn-robot-setup>`})}>${Ki(te,16)}</button>`:K}
      </div>

      ${r?B`<sn-floorplan
            pick
            .ctx=${this.ctx}
            .fixedFloor=${o.id}
            .picked=${this.picked}
            .pickable=${new Set(n.map(t=>t.id))}
            @room-pick=${t=>this.toggle(t.detail)}
          ></sn-floorplan>`:this.direct?.length?B`<div class="chips">
              ${this.direct.map(t=>B`<button class=${this.picked.has(String(t.id))?"on":""} @click=${()=>this.toggle(String(t.id))}>${t.name}</button>`)}
            </div>`:B`<div class="hint">${t(s?"robot_rooms_hint":"not_configured")}</div>`}
      </div>

      <div class="side-ctl">
        ${this.settings(l)}
        <button class="go" ?disabled=${!c} @click=${()=>this.clean(o)}>
          ${Ki(ss,18)}${c?t("clean_selected",{n:c}):t("pick_rooms")}
        </button>
        <sn-robot-schedule
          .ctx=${this.ctx}
          .entity=${this.entity}
          .floor=${o}
          .rooms=${r?[...this.picked]:[]}
          .repeat=${this.repeat}
        ></sn-robot-schedule>
      </div>
    </div>`}};$l.styles=[ao,r`
      :host {
        display: block;
        container-type: inline-size;
      }
      .box {
        display: grid;
        gap: 12px;
        padding: 14px;
        border-radius: 20px;
        background: rgba(0, 0, 0, 0.12);
        border: 1px solid var(--sn-glass-border);
      }
      .side-plan,
      .side-ctl {
        display: grid;
        gap: 12px;
        align-content: start;
      }
      /* The whole page is the robot's on a tablet or computer: a big plan to pick rooms on one side, the
         settings and the Clean button on the other. On a phone they stack. */
      @container (min-width: 820px) {
        .box {
          grid-template-columns: minmax(0, 1fr) 340px;
          gap: 20px;
          padding: 20px;
        }
        /* Fills what's left of the screen under the page title and the robot's top row, buttons included. */
        .side-plan sn-floorplan {
          height: max(360px, calc(100dvh - 440px));
        }
        .side-ctl .go {
          height: 58px;
          font-size: 16px;
        }
      }
      .head {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      h4 {
        flex: 1;
        margin: 0;
        font-size: 15px;
        font-weight: 500;
      }
      .mini {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        height: 32px;
        padding: 0 10px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(255, 255, 255, 0.06);
        color: var(--sn-text-dim);
        font-size: 12px;
        cursor: pointer;
      }
      .plan {
        width: 100%;
        max-height: 260px;
        direction: ltr;
      }
      .r polygon {
        fill: rgba(255, 255, 255, 0.08);
        stroke: rgba(255, 255, 255, 0.45);
        stroke-width: 0.06;
        cursor: pointer;
        transition: fill 0.2s ease;
      }
      .r.on polygon {
        fill: color-mix(in srgb, var(--sn-accent) 45%, transparent);
        stroke: var(--sn-accent);
      }
      .r.off polygon {
        fill: rgba(0, 0, 0, 0.15);
        stroke-dasharray: 0.15 0.12;
        cursor: default;
      }
      .r text {
        fill: var(--sn-text);
        text-anchor: middle;
        dominant-baseline: middle;
        pointer-events: none;
      }
      .r.off text {
        fill: var(--sn-text-faint);
      }
      .chips,
      .row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
      }
      .row span {
        min-width: 70px;
        margin-inline-end: 4px;
        font-size: 13px;
        color: var(--sn-text-dim);
      }
      .chips button,
      .row button {
        height: 34px;
        padding: 0 14px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: var(--sn-chip);
        color: var(--sn-text);
        font-size: 13px;
        text-transform: capitalize;
        cursor: pointer;
      }
      .chips button.on,
      .row button.on {
        background: var(--sn-accent);
        color: #1d1b30;
        border-color: transparent;
      }
      .seg {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 1fr;
        gap: 4px;
        padding: 4px;
        border-radius: 16px;
        background: rgba(0, 0, 0, 0.16);
      }
      .seg button {
        height: 42px;
        border: 0;
        border-radius: 12px;
        background: none;
        color: var(--sn-text-dim);
        font: inherit;
        font-size: 14px;
        white-space: nowrap;
        padding: 0 6px;
        cursor: pointer;
        transition: background 0.2s ease, color 0.2s ease;
      }
      @media (max-width: 760px) {
        .seg button {
          font-size: 13px;
        }
      }
      .seg button.on {
        background: var(--sn-accent);
        color: #1d1b30;
      }
      .seg.small button {
        height: 36px;
      }
      .settings {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(128px, 1fr));
        gap: 10px;
      }
      .set {
        display: grid;
        gap: 6px;
      }
      .set > span {
        font-size: 12px;
        color: var(--sn-text-dim);
      }
      .set select {
        height: 44px;
        padding: 0 12px;
        border-radius: 12px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(255, 255, 255, 0.07);
        color: var(--sn-text);
        font: inherit;
        font-size: 14px;
      }
      .hint {
        font-size: 13px;
        color: var(--sn-text-dim);
      }
      .go {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        height: 50px;
        border-radius: 18px;
        border: 0;
        background: var(--sn-accent);
        color: #1d1b30;
        font-size: 15px;
        cursor: pointer;
      }
      .go:disabled {
        opacity: 0.45;
        cursor: default;
      }
    `],bl([mt({attribute:!1})],$l.prototype,"ctx",2),bl([mt()],$l.prototype,"entity",2),bl([ft()],$l.prototype,"picked",2),bl([ft()],$l.prototype,"repeat",2),bl([ft()],$l.prototype,"direct",2),$l=bl([ht("sn-robot-rooms")],$l);let wl=class extends dt{constructor(){super(...arguments),this.loading=!1,this.failed=!1}save(t){const e=this.entity;this.ctx.saveLayout(s=>{const i={...s.robots??{}},o={floor:i[e]?.floor,segments:{...i[e]?.segments??{}}};t(o),i[e]=o,s.robots=i})}async fetch(t){this.loading=!0,this.failed=!1;try{if(this.rooms=await xl(this.ctx,this.entity),t&&this.rooms.length){const e=this.ctx.config.robots?.[this.entity]?.segments??{},s={};for(const i of t.rooms){if(Number.isFinite(e[i.id]))continue;const o=yl(this.ctx,t,i.id).toLowerCase(),a=this.rooms.find(t=>t.name.toLowerCase()===o||o.includes(t.name.toLowerCase())||t.name.toLowerCase().includes(o));a&&(s[i.id]=a.id)}Object.keys(s).length&&this.save(t=>Object.assign(t.segments,s))}}catch{this.failed=!0}finally{this.loading=!1}}render(){const{t:t,config:e}=this.ctx,s=vl(this.ctx,this.entity),i=e.robots?.[this.entity]?.segments??{};return B`
      <p class="lead">${t("robot_setup_hint")}</p>
      ${e.plan.floors.length>1?B`<label class="field">
            <span>${t("robot_floor")}</span>
            <select @change=${t=>{const e=t.target.value;this.save(t=>t.floor=e)}}>
              ${e.plan.floors.map(t=>B`<option value=${t.id} ?selected=${t.id===s?.id}>${t.name}</option>`)}
            </select>
          </label>`:K}
      <button class="fetch" ?disabled=${this.loading} @click=${()=>this.fetch(s)}>
        ${Ki(Ue,18)}${this.loading?t("loading"):t("read_robot_rooms")}
      </button>
      ${this.failed?B`<p class="warn">${t("robot_rooms_failed")}</p>`:K}
      ${s?B`<div class="list">
            ${s.rooms.map(e=>{const o=i[e.id];return B`<label class="line">
                <span>${yl(this.ctx,s,e.id)}</span>
                ${this.rooms?.length?B`<select @change=${t=>{const s=t.target.value;this.save(t=>s?t.segments[e.id]=Number(s):delete t.segments[e.id])}}>
                      <option value="" ?selected=${!Number.isFinite(o)}>${t("none")}</option>
                      ${this.rooms.map(t=>B`<option value=${t.id} ?selected=${t.id===o}>${t.name} · ${t.id}${t.map?` (${t.map})`:""}</option>`)}
                    </select>`:B`<input
                      type="number"
                      min="1"
                      placeholder="#"
                      .value=${Number.isFinite(o)?String(o):""}
                      @change=${t=>{const s=t.target.value;this.save(t=>s?t.segments[e.id]=Number(s):delete t.segments[e.id])}}
                    />`}
              </label>`})}
          </div>`:B`<p class="warn">${t("draw_plan")}</p>`}
    `}};wl.styles=[ao,uo,r`
      :host {
        display: grid;
        gap: 14px;
      }
      .lead,
      .warn {
        margin: 0;
        font-size: 13px;
        color: var(--sn-text-dim);
        line-height: 1.5;
      }
      .warn {
        color: #f6b49b;
      }
      .fetch {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        height: 46px;
        border-radius: 14px;
        border: 0;
        background: var(--sn-accent);
        color: #1d1b30;
        font-size: 14px;
        cursor: pointer;
      }
      .list {
        display: grid;
        gap: 8px;
      }
      .line {
        display: grid;
        grid-template-columns: 1fr 1.4fr;
        align-items: center;
        gap: 12px;
        font-size: 14px;
      }
    `],bl([mt({attribute:!1})],wl.prototype,"ctx",2),bl([mt()],wl.prototype,"entity",2),bl([ft()],wl.prototype,"rooms",2),bl([ft()],wl.prototype,"loading",2),bl([ft()],wl.prototype,"failed",2),wl=bl([ht("sn-robot-setup")],wl);var _l=Object.defineProperty,kl=Object.getOwnPropertyDescriptor,Cl=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?kl(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&_l(e,s,a),a};let Hl=class extends dt{constructor(){super(...arguments),this.bare=!1}render(){const t=this.entity;if(!this.ctx.hass.states[t])return B`<div class="empty">${this.ctx.t("not_configured")}</div>`;const{hass:e,t:s}=this.ctx,i=e.states[t],o="lawn_mower"===yi(t),a=Fi(e,t),n=a.find(t=>"image"===yi(t)||"camera"===yi(t)),r=n?e.states[n].attributes.entity_picture:void 0,l=("number"==typeof i.attributes.battery_level?i.attributes.battery_level:void 0)??Ci(e.states[a.find(t=>"battery"===e.states[t]?.attributes.device_class)??""]);i.attributes.fan_speed_list;const c=["cleaning","mowing","returning"].includes(i.state),d="unavailable"===i.state,p=`st_${i.state}`,h=["cleaning","docked","returning","idle","paused","error","mowing","unavailable","charging"].includes(i.state)?s(p):i.state,u=s=>()=>e.callService(o?"lawn_mower":"vacuum",s,{entity_id:t});return B`<div class="robot ${this.bare?"":"glass"}">
      <div class="top">
        <span class="avatar ${c?"busy":""}">${Ki(o?ds:ps,44)}</span>
        <div class="info">
          <h2>${wi(e,t)}</h2>
          <span class="state ${i.state}">${h}</span>
        </div>
        ${void 0!==l?B`<span class="batt">${Ki(Tt,16)}${s("battery",{n:Math.round(l)})}
              <span class="bar"><span style="width:${l}%"></span></span></span>`:K}
      </div>
      <div class="controls">
        ${c?B`<button class="ctl primary" @click=${u("pause")}>${Ki(Je)}${s("pause")}</button>`:B`<button class="ctl primary" ?disabled=${d} @click=${u(o?"start_mowing":"start")}>${Ki(ss)}${s(o?"start":"clean_whole_house")}</button>`}
        <button class="ctl" ?disabled=${d} @click=${u(o?"dock":"return_to_base")}>${Ki(Ae)}${s("dock")}</button>
        ${o?K:B`<button class="ctl" ?disabled=${d} @click=${u("locate")}>${Ki("M12,1C7.59,1 4,4.59 4,9C4,14.57 10.96,22.34 11.26,22.67L12,23.5L12.74,22.67C13.04,22.34 20,14.57 20,9C20,4.59 16.41,1 12,1M12,20.47C9.82,17.86 6,12.54 6,9A6,6 0 0,1 12,3A6,6 0 0,1 18,9C18,12.83 13.75,18.36 12,20.47M11.13,14H12.88V15.75H11.13M12,5A3.5,3.5 0 0,0 8.5,8.5H10.25A1.75,1.75 0 0,1 12,6.75A1.75,1.75 0 0,1 13.75,8.5C13.75,10.26 11.13,10.04 11.13,12.88H12.88C12.88,10.91 15.5,10.69 15.5,8.5A3.5,3.5 0 0,0 12,5Z")}${s("locate")}</button>`}
      </div>
      ${r&&this.ctx.config.plan.floors.some(t=>t.rooms.length)&&!o?B`<button class="map-link" @click=${()=>this.ctx.openEntity(n)}>${Ki("M20.5,3L20.34,3.03L15,5.1L9,3L3.36,4.9C3.15,4.97 3,5.15 3,5.38V20.5A0.5,0.5 0 0,0 3.5,21L3.66,20.97L9,18.9L15,21L20.64,19.1C20.85,19.03 21,18.85 21,18.62V3.5A0.5,0.5 0 0,0 20.5,3M10,5.47L14,6.87V18.53L10,17.13V5.47M5,6.46L8,5.45V17.15L5,18.31V6.46M19,17.54L16,18.55V6.86L19,5.7V17.54Z",16)}${s("robot_map")}</button>`:r?B`<button class="map" @click=${()=>this.ctx.openEntity(n)}><img src=${r} alt=${s("map")} loading="lazy" /></button>`:K}
      ${o?K:B`<sn-robot-rooms .ctx=${this.ctx} .entity=${t}></sn-robot-rooms>`}
    </div>`}};function Vl(t,e){for(const s of t.config.plan.floors)for(const i of s.furniture??[])if(i.entity===e&&i.source&&t.hass.states[i.source])return i.source}Hl.styles=[ao,r`
      :host {
        display: block;
      }
      :host([bare]) .robot {
        padding: 0;
      }
      .bar {
        position: relative;
        height: 8px;
        border-radius: 99px;
        background: rgba(255, 255, 255, 0.1);
        overflow: hidden;
      }
      .bar > span {
        position: absolute;
        inset-block: 0;
        inset-inline-start: 0;
        border-radius: 99px;
        background: var(--sn-accent);
      }
      :host {
        container-type: inline-size;
      }
      .robot {
        display: grid;
        gap: 18px;
        padding: 22px;
      }
      /* Full page on a tablet or computer: name, battery and the main buttons share the top row. */
      @container (min-width: 820px) {
        .robot {
          grid-template-columns: minmax(0, 1fr) auto;
          align-items: center;
          column-gap: 24px;
        }
        .robot > :not(.top):not(.controls) {
          grid-column: 1 / -1;
        }
        .controls {
          flex-wrap: nowrap;
        }
        .ctl {
          min-width: 150px;
          flex: 0 0 auto;
          padding: 0 20px;
          white-space: nowrap;
        }
      }
      .top {
        display: flex;
        align-items: center;
        gap: 16px;
        flex-wrap: wrap;
      }
      .avatar {
        display: grid;
        place-items: center;
        width: 76px;
        height: 76px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.08);
        color: var(--sn-text-dim);
      }
      .avatar.busy {
        background: rgba(181, 220, 143, 0.2);
        color: var(--sn-accent);
        box-shadow: 0 0 26px var(--sn-accent-glow);
        animation: pulse 2s ease-in-out infinite;
      }
      @keyframes pulse {
        50% {
          box-shadow: 0 0 6px var(--sn-accent-glow);
        }
      }
      .info {
        flex: 1;
        display: grid;
        gap: 4px;
      }
      h2 {
        margin: 0;
        font-size: 20px;
        font-weight: 400;
      }
      .state {
        font-size: 13px;
        color: var(--sn-text-dim);
      }
      .state.cleaning,
      .state.mowing {
        color: var(--sn-accent);
      }
      .state.error {
        color: #f2a487;
      }
      .batt {
        display: grid;
        grid-template-columns: auto auto;
        align-items: center;
        gap: 4px 6px;
        font-size: 12px;
        color: var(--sn-text-dim);
      }
      .batt .bar {
        grid-column: 1 / -1;
        width: 110px;
      }
      .map-link {
        justify-self: start;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 32px;
        padding: 0 12px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(255, 255, 255, 0.06);
        color: var(--sn-text-dim);
        font-size: 12px;
        cursor: pointer;
      }
      .map {
        all: unset;
        cursor: zoom-in;
        border-radius: 20px;
        overflow: hidden;
        background: rgba(0, 0, 0, 0.2);
      }
      .map img {
        display: block;
        width: 100%;
        max-height: 320px;
        object-fit: contain;
      }
      .speeds {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        color: var(--sn-text-dim);
      }
      .speeds span {
        margin-inline-end: 6px;
      }
      .speeds button {
        height: 34px;
        padding: 0 14px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: var(--sn-chip);
        color: var(--sn-text);
        font-size: 13px;
        text-transform: capitalize;
        cursor: pointer;
      }
      .speeds button.on {
        background: var(--sn-accent);
        color: #1d2a12;
        border-color: transparent;
      }
      .controls {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
      }
      .ctl {
        flex: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        min-width: 110px;
        height: 50px;
        border-radius: 18px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(255, 255, 255, 0.08);
        color: var(--sn-text);
        font-size: 14px;
        cursor: pointer;
      }
      .ctl.primary {
        background: var(--sn-accent);
        color: #1d2a12;
        border-color: transparent;
      }
      .ctl:disabled {
        opacity: 0.4;
        cursor: default;
      }
      /* Phones: the main action gets its own row, home and "where are you" share the next. */
      @media (max-width: 760px) {
        .ctl {
          min-width: 0;
        }
        .ctl.primary {
          flex-basis: 100%;
        }
      }
    `],Cl([mt({attribute:!1})],Hl.prototype,"ctx",2),Cl([mt()],Hl.prototype,"entity",2),Cl([mt({type:Boolean,reflect:!0})],Hl.prototype,"bare",2),Hl=Cl([ht("sn-robot-card")],Hl);const Ml=["switch","fan","input_boolean","light","cover","humidifier","siren","scene","script","button","automation"];function Ll(t,e){const s=yi(e);return{title:wi(t.hass,e),titleFor:t=>wi(t.hass,e),subtitle:Ti(t.hass,e),icon:Yi(e,t.hass.states[e]),wide:"camera"===s||"person"===s||"media_player"===s&&!!Vl(t,e),medium:"light"===s&&(Fa(t.hass.states[e]?.attributes).color||Fa(t.hass.states[e]?.attributes).temp),render:t=>B`
      ${t.isAdmin?B`<sn-rename .ctx=${t} .entity=${e}></sn-rename>`:K}
      ${function(t,e){const s=yi(e),i=t.hass.states[e];if(("light"===s||"cover"===s)&&_o(e,i))return B`<sn-level .ctx=${t} .entity=${e}></sn-level>`;switch(s){case"camera":return B`<sn-camera-view .ctx=${t} .entity=${e}></sn-camera-view>`;case"person":return B`<sn-person-view .ctx=${t} .entity=${e}></sn-person-view>`;case"climate":return B`<sn-climate-card bare .ctx=${t} .entity=${e}></sn-climate-card>`;case"media_player":{const s=Vl(t,e),o=i&&!["off","standby","unavailable","unknown"].includes(i.state);return B`${s&&o?B`<sn-live-video .hass=${t.hass} .entity=${s}
              style="aspect-ratio:16/9;border-radius:20px;margin-bottom:16px;box-shadow:0 24px 50px -20px rgba(0,0,0,.6)"></sn-live-video>`:K}
        <sn-media-player bare .ctx=${t} .entity=${e}></sn-media-player>`}case"vacuum":case"lawn_mower":return B`<sn-robot-card bare .ctx=${t} .entity=${e}></sn-robot-card>`;case"lock":return B`<sn-lock-view .ctx=${t} .entity=${e}></sn-lock-view>`;case"alarm_control_panel":return B`<sn-alarm-view .ctx=${t} .entity=${e}></sn-alarm-view>`;case"image":return B`<sn-image-view .ctx=${t} .entity=${e}></sn-image-view>`;case"sensor":case"binary_sensor":case"number":case"input_number":return B`<sn-sensor-view .ctx=${t} .entity=${e}></sn-sensor-view>`}return Ml.includes(s)?B`<sn-toggle-view .ctx=${t} .entity=${e}></sn-toggle-view>`:B`<sn-sensor-view .ctx=${t} .entity=${e}></sn-sensor-view>`}(t,e)}
      ${t.isAdmin||"person"!==s?B`<div style="display:flex;justify-content:center;margin-top:18px">
            <button
              style="display:inline-flex;align-items:center;gap:8px;height:38px;padding:0 16px;border-radius:999px;border:1px solid var(--sn-glass-border);background:transparent;color:var(--sn-text-dim);font:inherit;font-size:13px;cursor:pointer"
              @click=${s=>{var i,o;i=s.currentTarget,o=e,i.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:o},bubbles:!0,composed:!0})),t.closeSheet()}}
            >
              ${Ki("M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z",16)}${t.t("open_in_ha")}
            </button>
          </div>`:K}
    `}}let Al;function Sl(){try{Al??=new AudioContext,"suspended"===Al.state&&Al.resume()}catch{}}let zl=!1;function Pl(t,e,s,i){const o=Al,a=o.createOscillator(),n=o.createGain();a.type="sine",a.frequency.value=t,n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(i,e+.02),n.gain.exponentialRampToValueAtTime(1e-4,e+s),a.connect(n).connect(o.destination),a.start(e),a.stop(e+s+.05)}function Ol(t){if(Sl(),!Al||"running"!==Al.state)return;const e=Al.currentTime+.05;"bell"===t?(Pl(988,e,1.1,.35),Pl(784,e+.55,1.6,.35)):Pl(1175,e,.8,.18)}var El=Object.defineProperty,jl=Object.getOwnPropertyDescriptor,Tl=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?jl(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&El(e,s,a),a};const Fl={"clear-night":ai,cloudy:"M6,19A5,5 0 0,1 1,14A5,5 0 0,1 6,9C7,6.65 9.3,5 12,5C15.43,5 18.24,7.66 18.5,11.03L19,11A4,4 0 0,1 23,15A4,4 0 0,1 19,19H6M19,13H17V12A5,5 0 0,0 12,7C9.5,7 7.45,8.82 7.06,11.19C6.73,11.07 6.37,11 6,11A3,3 0 0,0 3,14A3,3 0 0,0 6,17H19A2,2 0 0,0 21,15A2,2 0 0,0 19,13Z",exceptional:"M3 5C3 4.4 3.4 4 4 4H5C5.6 4 6 4.4 6 5S5.6 6 5 6H4C3.4 6 3 5.6 3 5M4 13C4 12.4 4.4 12 5 12H6C6.6 12 7 12.4 7 13S6.6 14 6 14H5C4.4 14 4 13.6 4 13M4 16C3.4 16 3 16.4 3 17S3.4 18 4 18H9C9.6 18 10 17.6 10 17S9.6 16 9 16H4M18 5C18 4.4 18.4 4 19 4H21C21.6 4 22 4.4 22 5S21.6 6 21 6H19C18.4 6 18 5.6 18 5M7 20C6.4 20 6 20.4 6 21S6.4 22 7 22H11C11.6 22 12 21.6 12 21S11.6 20 11 20H7M3 10C2.4 10 2 9.6 2 9S2.4 8 3 8H12C13.1 8 14 7.1 14 6S13.1 4 12 4C11.4 4 10.9 4.2 10.6 4.6C10.2 5 9.6 5 9.2 4.6C8.8 4.2 8.8 3.6 9.2 3.2C9.9 2.5 10.9 2 12 2C14.2 2 16 3.8 16 6S14.2 10 12 10H3M19 12C19.6 12 20 11.6 20 11S19.6 10 19 10C18.7 10 18.5 10.1 18.3 10.3C17.9 10.7 17.3 10.7 16.9 10.3C16.5 9.9 16.5 9.3 16.9 8.9C17.4 8.3 18.2 8 19 8C20.7 8 22 9.3 22 11S20.7 14 19 14H10C9.4 14 9 13.6 9 13S9.4 12 10 12H19M18 18H13C12.4 18 12 17.6 12 17S12.4 16 13 16H18C19.7 16 21 17.3 21 19S19.7 22 18 22C17.2 22 16.4 21.7 15.9 21.1C15.5 20.7 15.5 20.1 15.9 19.7C16.3 19.3 16.9 19.3 17.3 19.7C17.5 19.9 17.7 20 18 20C18.6 20 19 19.6 19 19S18.6 18 18 18Z",fog:"M3,15H13A1,1 0 0,1 14,16A1,1 0 0,1 13,17H3A1,1 0 0,1 2,16A1,1 0 0,1 3,15M16,15H21A1,1 0 0,1 22,16A1,1 0 0,1 21,17H16A1,1 0 0,1 15,16A1,1 0 0,1 16,15M1,12A5,5 0 0,1 6,7C7,4.65 9.3,3 12,3C15.43,3 18.24,5.66 18.5,9.03L19,9C21.19,9 22.97,10.76 23,13H21A2,2 0 0,0 19,11H17V10A5,5 0 0,0 12,5C9.5,5 7.45,6.82 7.06,9.19C6.73,9.07 6.37,9 6,9A3,3 0 0,0 3,12C3,12.35 3.06,12.69 3.17,13H1.1L1,12M3,19H5A1,1 0 0,1 6,20A1,1 0 0,1 5,21H3A1,1 0 0,1 2,20A1,1 0 0,1 3,19M8,19H21A1,1 0 0,1 22,20A1,1 0 0,1 21,21H8A1,1 0 0,1 7,20A1,1 0 0,1 8,19Z",hail:"M6,14A1,1 0 0,1 7,15A1,1 0 0,1 6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14M10,18A2,2 0 0,1 12,20A2,2 0 0,1 10,22A2,2 0 0,1 8,20A2,2 0 0,1 10,18M14.5,16A1.5,1.5 0 0,1 16,17.5A1.5,1.5 0 0,1 14.5,19A1.5,1.5 0 0,1 13,17.5A1.5,1.5 0 0,1 14.5,16M10.5,12A1.5,1.5 0 0,1 12,13.5A1.5,1.5 0 0,1 10.5,15A1.5,1.5 0 0,1 9,13.5A1.5,1.5 0 0,1 10.5,12Z",lightning:"M6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14H7A1,1 0 0,1 8,15A1,1 0 0,1 7,16H6M12,11H15L13,15H15L11.25,22L12,17H9.5L12,11Z","lightning-rainy":"M4.5,13.59C5,13.87 5.14,14.5 4.87,14.96C4.59,15.44 4,15.6 3.5,15.33V15.33C2,14.47 1,12.85 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16A1,1 0 0,1 18,15A1,1 0 0,1 19,14A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,12.11 3.6,13.08 4.5,13.6V13.59M9.5,11H12.5L10.5,15H12.5L8.75,22L9.5,17H7L9.5,11M17.5,18.67C17.5,19.96 16.5,21 15.25,21C14,21 13,19.96 13,18.67C13,17.12 15.25,14.5 15.25,14.5C15.25,14.5 17.5,17.12 17.5,18.67Z",partlycloudy:ni,pouring:"M9,12C9.53,12.14 9.85,12.69 9.71,13.22L8.41,18.05C8.27,18.59 7.72,18.9 7.19,18.76C6.65,18.62 6.34,18.07 6.5,17.54L7.78,12.71C7.92,12.17 8.47,11.86 9,12M13,12C13.53,12.14 13.85,12.69 13.71,13.22L11.64,20.95C11.5,21.5 10.95,21.8 10.41,21.66C9.88,21.5 9.56,20.97 9.7,20.43L11.78,12.71C11.92,12.17 12.47,11.86 13,12M17,12C17.53,12.14 17.85,12.69 17.71,13.22L16.41,18.05C16.27,18.59 15.72,18.9 15.19,18.76C14.65,18.62 14.34,18.07 14.5,17.54L15.78,12.71C15.92,12.17 16.47,11.86 17,12M17,10V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,12.11 3.6,13.08 4.5,13.6V13.59C5,13.87 5.14,14.5 4.87,14.96C4.59,15.43 4,15.6 3.5,15.32V15.33C2,14.47 1,12.85 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12C23,13.5 22.2,14.77 21,15.46V15.46C20.5,15.73 19.91,15.57 19.63,15.09C19.36,14.61 19.5,14 20,13.72V13.73C20.6,13.39 21,12.74 21,12A2,2 0 0,0 19,10H17Z",rainy:"M6,14.03A1,1 0 0,1 7,15.03C7,15.58 6.55,16.03 6,16.03C3.24,16.03 1,13.79 1,11.03C1,8.27 3.24,6.03 6,6.03C7,3.68 9.3,2.03 12,2.03C15.43,2.03 18.24,4.69 18.5,8.06L19,8.03A4,4 0 0,1 23,12.03C23,14.23 21.21,16.03 19,16.03H18C17.45,16.03 17,15.58 17,15.03C17,14.47 17.45,14.03 18,14.03H19A2,2 0 0,0 21,12.03A2,2 0 0,0 19,10.03H17V9.03C17,6.27 14.76,4.03 12,4.03C9.5,4.03 7.45,5.84 7.06,8.21C6.73,8.09 6.37,8.03 6,8.03A3,3 0 0,0 3,11.03A3,3 0 0,0 6,14.03M12,14.15C12.18,14.39 12.37,14.66 12.56,14.94C13,15.56 14,17.03 14,18C14,19.11 13.1,20 12,20A2,2 0 0,1 10,18C10,17.03 11,15.56 11.44,14.94C11.63,14.66 11.82,14.4 12,14.15M12,11.03L11.5,11.59C11.5,11.59 10.65,12.55 9.79,13.81C8.93,15.06 8,16.56 8,18A4,4 0 0,0 12,22A4,4 0 0,0 16,18C16,16.56 15.07,15.06 14.21,13.81C13.35,12.55 12.5,11.59 12.5,11.59",snowy:"M6,14A1,1 0 0,1 7,15A1,1 0 0,1 6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14M7.88,18.07L10.07,17.5L8.46,15.88C8.07,15.5 8.07,14.86 8.46,14.46C8.85,14.07 9.5,14.07 9.88,14.46L11.5,16.07L12.07,13.88C12.21,13.34 12.76,13.03 13.29,13.17C13.83,13.31 14.14,13.86 14,14.4L13.41,16.59L15.6,16C16.14,15.86 16.69,16.17 16.83,16.71C16.97,17.24 16.66,17.79 16.12,17.93L13.93,18.5L15.54,20.12C15.93,20.5 15.93,21.15 15.54,21.54C15.15,21.93 14.5,21.93 14.12,21.54L12.5,19.93L11.93,22.12C11.79,22.66 11.24,22.97 10.71,22.83C10.17,22.69 9.86,22.14 10,21.6L10.59,19.41L8.4,20C7.86,20.14 7.31,19.83 7.17,19.29C7.03,18.76 7.34,18.21 7.88,18.07Z","snowy-rainy":"M18.5,18.67C18.5,19.96 17.5,21 16.25,21C15,21 14,19.96 14,18.67C14,17.12 16.25,14.5 16.25,14.5C16.25,14.5 18.5,17.12 18.5,18.67M4,17.36C3.86,16.82 4.18,16.25 4.73,16.11L7,15.5L5.33,13.86C4.93,13.46 4.93,12.81 5.33,12.4C5.73,12 6.4,12 6.79,12.4L8.45,14.05L9.04,11.8C9.18,11.24 9.75,10.92 10.29,11.07C10.85,11.21 11.17,11.78 11,12.33L10.42,14.58L12.67,14C13.22,13.83 13.79,14.15 13.93,14.71C14.08,15.25 13.76,15.82 13.2,15.96L10.95,16.55L12.6,18.21C13,18.6 13,19.27 12.6,19.67C12.2,20.07 11.54,20.07 11.15,19.67L9.5,18L8.89,20.27C8.75,20.83 8.18,21.14 7.64,21C7.08,20.86 6.77,20.29 6.91,19.74L7.5,17.5L5.26,18.09C4.71,18.23 4.14,17.92 4,17.36M1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16A1,1 0 0,1 18,15A1,1 0 0,1 19,14A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,11.85 3.35,12.61 3.91,13.16C4.27,13.55 4.26,14.16 3.88,14.54C3.5,14.93 2.85,14.93 2.47,14.54C1.56,13.63 1,12.38 1,11Z",sunny:"M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M3.36,17L5.12,13.23C5.26,14 5.53,14.78 5.95,15.5C6.37,16.24 6.91,16.86 7.5,17.37L3.36,17M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7M20.64,17L16.5,17.36C17.09,16.85 17.62,16.22 18.04,15.5C18.46,14.77 18.73,14 18.87,13.21L20.64,17M12,22L9.59,18.56C10.33,18.83 11.14,19 12,19C12.82,19 13.63,18.83 14.37,18.56L12,22Z",windy:ri,"windy-variant":"M6,6L6.69,6.06C7.32,3.72 9.46,2 12,2A5.5,5.5 0 0,1 17.5,7.5L17.42,8.45C17.88,8.16 18.42,8 19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14H6A4,4 0 0,1 2,10A4,4 0 0,1 6,6M6,8A2,2 0 0,0 4,10A2,2 0 0,0 6,12H19A1,1 0 0,0 20,11A1,1 0 0,0 19,10H15.5V7.5A3.5,3.5 0 0,0 12,4A3.5,3.5 0 0,0 8.5,7.5V8H6M18,18H4A1,1 0 0,1 3,17A1,1 0 0,1 4,16H18A3,3 0 0,1 21,19A3,3 0 0,1 18,22C17.17,22 16.42,21.66 15.88,21.12C15.5,20.73 15.5,20.1 15.88,19.71C16.27,19.32 16.9,19.32 17.29,19.71C17.47,19.89 17.72,20 18,20A1,1 0 0,0 19,19A1,1 0 0,0 18,18Z"};function Zl(t,e=!1){return e&&"partlycloudy"===t?"M22,10.28C21.74,10.3 21.5,10.31 21.26,10.31C19.32,10.31 17.39,9.57 15.91,8.09C14.25,6.44 13.5,4.19 13.72,2C13.77,1.53 13.22,1 12.71,1C12.57,1 12.44,1.04 12.32,1.12C12,1.36 11.66,1.64 11.36,1.94C9.05,4.24 8.55,7.66 9.84,10.46C8.31,11.11 7.13,12.43 6.69,14.06L6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22H19A3,3 0 0,0 22,19A3,3 0 0,0 19,16C18.42,16 17.88,16.16 17.42,16.45L17.5,15.5C17.5,15.28 17.5,15.05 17.46,14.83C19.14,14.67 20.77,13.94 22.06,12.64C22.38,12.34 22.64,12 22.88,11.68C23.27,11.13 22.65,10.28 22.04,10.28M19,18A1,1 0 0,1 20,19A1,1 0 0,1 19,20H6A2,2 0 0,1 4,18A2,2 0 0,1 6,16H8.5V15.5C8.5,13.94 9.53,12.64 10.94,12.18C11.1,12.13 11.26,12.09 11.43,12.06C11.61,12.03 11.8,12 12,12C12.23,12 12.45,12.03 12.66,12.07C12.73,12.08 12.8,12.1 12.87,12.13C13,12.16 13.15,12.2 13.28,12.25C13.36,12.28 13.44,12.32 13.5,12.36C13.63,12.41 13.74,12.47 13.84,12.54C13.92,12.59 14,12.64 14.07,12.7C14.17,12.77 14.25,12.84 14.34,12.92C14.41,13 14.5,13.05 14.55,13.12C14.63,13.2 14.69,13.29 14.76,13.37C14.82,13.45 14.89,13.53 14.94,13.62C15,13.71 15.04,13.8 15.09,13.9C15.14,14 15.2,14.08 15.24,14.18C15.41,14.59 15.5,15.03 15.5,15.5V18M16.83,12.86C15.9,11.16 14.08,10 12,10H11.87C11.41,9.19 11.14,8.26 11.14,7.29C11.14,6.31 11.39,5.37 11.86,4.55C12.21,6.41 13.12,8.14 14.5,9.5C15.86,10.88 17.58,11.79 19.45,12.14C18.66,12.6 17.76,12.84 16.83,12.86Z":e&&"sunny"===t?ai:Fl[t??""]??ni}function Dl(t){const e=t.config.home.weather;return e&&t.hass.states[e]?e:Object.keys(t.hass.states).find(e=>e.startsWith("weather.")&&"unavailable"!==t.hass.states[e].state)}const Rl=t=>"below_horizon"===t.states["sun.sun"]?.state;let Il=class extends dt{constructor(){super(...arguments),this.days=[]}connectedCallback(){super.connectedCallback(),this.unsub=this.ctx.hass.connection.subscribeMessage(t=>this.days=(t.forecast??[]).slice(0,5),{type:"weather/subscribe_forecast",entity_id:this.entity,forecast_type:"daily"}).catch(()=>()=>{})}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.then(t=>t()),this.unsub=void 0}render(){const{hass:t,t:e,lang:s}=this.ctx,i=t.states[this.entity];if(!i)return K;const o=i.attributes,a=o.temperature_unit??"°";return B`
      <div class="now">
        <span class="big-icon">${Ki(Zl(i.state,Rl(t)),64)}</span>
        <div>
          <div class="temp">${Math.round(o.temperature)}<small>${a.replace(/[CF]$/,"")}</small></div>
          <div class="cond">${e(`w_${i.state}`)}</div>
        </div>
        <div class="extra">
          ${void 0!==o.humidity?B`<span>${Ki(oi,16)}${Math.round(o.humidity)}%</span>`:K}
          ${void 0!==o.wind_speed?B`<span>${Ki(ri,16)}${Math.round(o.wind_speed)} ${o.wind_speed_unit??""}</span>`:K}
        </div>
      </div>
      <div class="days">
        ${this.days.map(t=>B`<div class="day">
            <span class="dname">${new Date(t.datetime).toLocaleDateString(s,{weekday:"short"})}</span>
            ${Ki(Zl(t.condition),30)}
            <b>${void 0!==t.temperature?Math.round(t.temperature):"–"}°</b>
            <span class="low">${void 0!==t.templow?`${Math.round(t.templow)}°`:""}</span>
            ${t.precipitation_probability?B`<span class="rain">${t.precipitation_probability}%</span>`:K}
          </div>`)}
      </div>
    `}};Il.styles=[ao,r`
      :host {
        display: grid;
        gap: 22px;
      }
      .now {
        display: flex;
        align-items: center;
        gap: 18px;
        flex-wrap: wrap;
      }
      .big-icon {
        color: #ffd27a;
        filter: drop-shadow(0 0 18px rgba(255, 200, 100, 0.4));
      }
      .temp {
        font-size: 56px;
        font-weight: 300;
        line-height: 1;
      }
      .temp small {
        font-size: 24px;
        vertical-align: top;
      }
      .cond {
        color: var(--sn-text-dim);
        font-size: 15px;
      }
      .extra {
        display: grid;
        gap: 6px;
        margin-inline-start: auto;
        color: var(--sn-text-dim);
        font-size: 14px;
      }
      .extra span {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .days {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 10px;
      }
      .day {
        display: grid;
        justify-items: center;
        gap: 6px;
        padding: 14px 6px;
        border-radius: 18px;
        background: rgba(255, 255, 255, 0.07);
        border: 1px solid var(--sn-glass-border);
        font-size: 13px;
      }
      .dname {
        color: var(--sn-text-dim);
      }
      .day b {
        font-size: 18px;
        font-weight: 500;
      }
      .low {
        color: var(--sn-text-dim);
      }
      .rain {
        color: #8fc4ff;
        font-size: 12px;
      }
    `],Tl([mt({attribute:!1})],Il.prototype,"ctx",2),Tl([mt()],Il.prototype,"entity",2),Tl([ft()],Il.prototype,"days",2),Il=Tl([ht("sn-weather-view")],Il);var Nl=Object.defineProperty,Wl=Object.getOwnPropertyDescriptor,Bl=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?Wl(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&Nl(e,s,a),a};let Ul=class extends dt{constructor(){super(...arguments),this.phone=!1,this.full=!1,this.dragY=0,this.down=t=>{this.phone&&(this.startY=t.clientY,t.currentTarget.setPointerCapture(t.pointerId))},this.move=t=>{void 0!==this.startY&&(this.dragY=t.clientY-this.startY)},this.up=()=>{if(void 0===this.startY)return;const t=this.dragY;this.startY=void 0,this.dragY=0,t<-60?this.full=!0:t>80&&(this.full&&this.spec?.half?this.full=!1:this.close())}}willUpdate(t){t.has("spec")&&(this.full=!1)}close(){this.dispatchEvent(new CustomEvent("close"))}render(){const t=this.spec;if(!t)return K;const e=this.phone&&t.half&&!this.full;return B`
      <div class="scrim" @click=${this.close}></div>
      <section
        class="panel glass ${e?"half":""} ${t.wide?"wide":""} ${t.medium?"medium":""}"
        role="dialog"
        aria-label=${t.title}
        style=${this.dragY?`transform: translateY(${Math.max(this.dragY,-80)}px); transition: none`:""}
      >
        <header @pointerdown=${this.down} @pointermove=${this.move} @pointerup=${this.up} @pointercancel=${this.up}>
          ${this.phone?B`<div class="grab"></div>`:K}
          ${t.icon?B`<span class="hicon">${Ki(t.icon,22)}</span>`:K}
          <div class="titles">
            <h2>${t.titleFor?.(this.ctx)??t.title}</h2>
            ${t.subtitle?B`<span class="subtitle">${t.subtitle}</span>`:K}
          </div>
          <button class="round" aria-label="close" @click=${this.close}>${Ki(Jt)}</button>
        </header>
        <div class="body">${t.render(this.ctx)}</div>
      </section>
    `}};Ul.styles=[ao,uo,r`
      :host {
        position: fixed;
        inset: 0;
        z-index: 50;
        display: grid;
        place-items: center;
        pointer-events: none;
      }
      .scrim {
        position: absolute;
        inset: 0;
        background: rgba(20, 16, 12, 0.42);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        pointer-events: auto;
        animation: fade 0.2s ease;
      }
      .panel {
        position: relative;
        width: min(560px, calc(100vw - 32px));
        max-height: min(80vh, 760px);
        display: flex;
        flex-direction: column;
        pointer-events: auto;
        background: var(--sn-glass-strong);
        animation: pop 0.28s cubic-bezier(0.2, 0.9, 0.3, 1.1);
      }
      :host([phone]) {
        place-items: end stretch;
      }
      :host([phone]) .panel {
        width: 100%;
        max-width: 100vw;
        max-height: calc(100vh - 40px - env(safe-area-inset-top));
        height: calc(100vh - 40px - env(safe-area-inset-top));
        /* dvh: the height left by the phone's address bar, so the bottom of the sheet isn't hidden behind it. */
        max-height: calc(100dvh - 40px - env(safe-area-inset-top));
        height: calc(100dvh - 40px - env(safe-area-inset-top));
        border-radius: 28px 28px 0 0;
        padding-bottom: env(safe-area-inset-bottom);
        transition: height 0.3s cubic-bezier(0.2, 0.9, 0.3, 1), transform 0.25s ease;
        animation: rise 0.32s cubic-bezier(0.2, 0.9, 0.3, 1);
      }
      :host([phone]) .panel:not(.half) {
        height: auto;
      }
      :host([phone]) .panel.half {
        height: 55vh;
      }
      header {
        position: relative;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 18px 18px 8px 22px;
        touch-action: none;
      }
      .grab {
        position: absolute;
        top: 7px;
        left: 50%;
        width: 40px;
        height: 5px;
        margin-left: -20px;
        border-radius: 3px;
        background: var(--sn-text-faint);
      }
      .titles {
        flex: 1;
        min-width: 0;
        display: grid;
        gap: 2px;
      }
      h2 {
        margin: 0;
        font-size: 20px;
        font-weight: 400;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .subtitle {
        font-size: 13px;
        color: var(--sn-text-dim);
      }
      .hicon {
        display: grid;
        place-items: center;
        flex: none;
        width: 46px;
        height: 46px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.1);
        border: 1px solid var(--sn-glass-border);
        color: var(--sn-accent);
      }
      .panel.medium {
        width: min(760px, calc(100vw - 48px));
      }
      .panel.wide {
        width: min(980px, calc(100vw - 48px));
        max-height: min(90vh, 900px);
      }
      /* On a phone every sheet is the screen's width, wide (cameras) and medium (colour lights) too. */
      :host([phone]) .panel.wide,
      :host([phone]) .panel.medium {
        width: 100%;
      }
      .more-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
      }
      .more-grid button {
        display: grid;
        justify-items: center;
        gap: 8px;
        padding: 16px 6px;
        border-radius: 20px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(255, 255, 255, 0.07);
        color: var(--sn-text);
        font-size: 13px;
        cursor: pointer;
      }
      .more-grid button.on {
        background: rgba(181, 220, 143, 0.22);
        border-color: rgba(181, 220, 143, 0.6);
      }
      .body {
        /* Never wider than the sheet: a long row of camera thumbnails scrolls inside it instead. */
        min-width: 0;
        overflow: auto;
        padding: 8px 22px 22px;
        overscroll-behavior: contain;
      }
      @keyframes fade {
        from {
          opacity: 0;
        }
      }
      @keyframes pop {
        from {
          opacity: 0;
          transform: scale(0.96) translateY(8px);
        }
      }
      @keyframes rise {
        from {
          transform: translateY(100%);
        }
      }
    `],Bl([mt({attribute:!1})],Ul.prototype,"spec",2),Bl([mt({type:Boolean,reflect:!0})],Ul.prototype,"phone",2),Bl([ft()],Ul.prototype,"full",2),Bl([ft()],Ul.prototype,"dragY",2),Bl([mt({attribute:!1})],Ul.prototype,"ctx",2),Ul=Bl([ht("sn-sheet")],Ul);var ql=Object.defineProperty,Kl=Object.getOwnPropertyDescriptor,Yl=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?Kl(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&ql(e,s,a),a};let Gl=class extends dt{constructor(){super(...arguments),this.pin="",this.wrongLabel="",this.typed="",this.wrong=!1,this.key=t=>{/^[0-9]$/.test(t.key)?this.press(t.key):"Backspace"===t.key?this.press("del"):"Enter"===t.key&&this.press("ok")}}press(t){this.wrong=!1,"del"===t?this.typed=this.typed.slice(0,-1):"ok"===t?this.check():this.typed.length<8&&(this.typed+=t,this.typed===this.pin&&this.check())}check(){this.typed!==this.pin?(this.wrong=!0,this.typed=""):this.dispatchEvent(new CustomEvent("ok"))}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.key)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this.key)}render(){const t=Math.max(4,this.pin.length,this.typed.length);return B`
      <div class="dots ${this.wrong?"shake":""}">
        ${Array.from({length:t},(t,e)=>B`<span class=${e<this.typed.length?"on":""}></span>`)}
      </div>
      <div class="msg">${this.wrong?this.wrongLabel:""}</div>
      <div class="pad" dir="ltr">
        ${["1","2","3","4","5","6","7","8","9"].map(t=>B`<button @click=${()=>this.press(t)}>${t}</button>`)}
        <button class="fn" aria-label="⌫" @click=${()=>this.press("del")}>${Ki(jt,22)}</button>
        <button @click=${()=>this.press("0")}>0</button>
        <button class="fn" aria-label="OK" @click=${()=>this.press("ok")}>${Ki(qt,22)}</button>
      </div>
    `}};Gl.styles=[ao,r`
      :host {
        display: grid;
        justify-items: center;
        gap: 10px;
        padding: 6px 0 4px;
      }
      .dots {
        display: flex;
        gap: 14px;
        height: 18px;
        align-items: center;
      }
      .dots span {
        width: 14px;
        height: 14px;
        border-radius: 50%;
        border: 2px solid var(--sn-text-dim);
        transition: background 0.15s ease, transform 0.15s ease;
      }
      .dots span.on {
        background: var(--sn-text);
        border-color: var(--sn-text);
        transform: scale(1.1);
      }
      .shake {
        animation: shake 0.4s ease;
      }
      @keyframes shake {
        20%,
        60% {
          transform: translateX(-8px);
        }
        40%,
        80% {
          transform: translateX(8px);
        }
      }
      .msg {
        min-height: 18px;
        font-size: 13px;
        color: #ff8a80;
      }
      .pad {
        display: grid;
        grid-template-columns: repeat(3, 72px);
        gap: 14px;
      }
      .pad button {
        width: 72px;
        height: 72px;
        border-radius: 50%;
        border: 0;
        background: rgba(255, 255, 255, 0.1);
        color: var(--sn-text);
        font-size: 26px;
        font-weight: 300;
        cursor: pointer;
        display: grid;
        place-items: center;
        transition: background 0.12s ease, transform 0.12s ease;
        -webkit-tap-highlight-color: transparent;
      }
      .pad button:active {
        background: rgba(255, 255, 255, 0.28);
        transform: scale(0.94);
      }
      .pad button.fn {
        background: none;
      }
    `],Yl([mt()],Gl.prototype,"pin",2),Yl([mt()],Gl.prototype,"wrongLabel",2),Yl([ft()],Gl.prototype,"typed",2),Yl([ft()],Gl.prototype,"wrong",2),Gl=Yl([ht("sn-pin-pad")],Gl);var Xl=Object.defineProperty,Ql=Object.getOwnPropertyDescriptor,Jl=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?Ql(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&Xl(e,s,a),a};let tc=class extends dt{constructor(){super(...arguments),this.still=!1,this.now=new Date,this.drift={x:0,y:0},this.wake=t=>{t.preventDefault(),t.stopPropagation(),this.dispatchEvent(new CustomEvent("wake"))}}connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>{this.now=new Date,this.now.getSeconds()<2&&(this.drift={x:16*(Math.random()-.5),y:14*(Math.random()-.5)})},1e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer)}render(){const{hass:t,lang:e,t:s}=this.ctx,i=Dl(this.ctx),o=i?t.states[i]:void 0,a=Object.keys(t.states).filter(e=>e.startsWith("person.")&&"home"===t.states[e].state),n=this.now.getHours(),r=n>=22||n<6,l="glass"===this.ctx.config.settings.theme,c=l?Object.keys(t.states).filter(e=>e.startsWith("light.")&&"on"===t.states[e].state&&!Array.isArray(t.states[e].attributes.entity_id)).length:0;return B`<div
      class="saver ${r?"night":""} ${l?"glass":""}"
      @click=${this.wake}
    >
      <div class="content" style="transform: translate(${this.drift.x}vw, ${this.drift.y}vh)">
        <div class="clock">${this.now.toLocaleTimeString(e,{hour:"2-digit",minute:"2-digit"})}</div>
        <div class="date">${this.now.toLocaleDateString(e,{weekday:"long",day:"numeric",month:"long"})}</div>
        ${o&&"number"==typeof o.attributes.temperature?B`<div class="weather">
              ${Ki(Zl(o.state,Rl(t)),34)}
              <b>${Math.round(o.attributes.temperature)}°</b>
              <span>${s(`w_${o.state}`)}</span>
            </div>`:K}
        ${l&&c?B`<div class="lit">${"ar"===e?`${c} ضو شغّال`:`${c} light${c>1?"s":""} on`}</div>`:K}
        <div class="people">
          ${a.length?a.map(e=>{const s=t.states[e].attributes.entity_picture,i=wi(t,e);return B`<div class="person">
                  ${s?B`<img src=${s} alt="" />`:B`<span class="initial">${i.slice(0,1)}</span>`}
                  <small>${i.split(" ")[0]}</small>
                </div>`}):B`<small class="nobody">${s("nobody_home")}</small>`}
        </div>
      </div>
    </div>`}};tc.styles=r`
    :host {
      position: fixed;
      inset: 0;
      z-index: 50;
      animation: fade 0.8s ease;
    }
    @keyframes fade {
      from {
        opacity: 0;
      }
    }
    .saver {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      background: radial-gradient(circle at 50% 40%, #1d1a17, #050404 70%);
      color: #f4efe8;
      cursor: pointer;
      -webkit-user-select: none;
      user-select: none;
      transition: opacity 1s ease;
    }
    .saver.night .content {
      opacity: 0.45;
    }
    .content {
      display: grid;
      justify-items: center;
      gap: 14px;
      transition: transform 3s ease, opacity 1s ease;
    }
    .clock {
      font-size: clamp(90px, 18vw, 220px);
      font-weight: 200;
      letter-spacing: -0.02em;
      line-height: 1;
      font-variant-numeric: tabular-nums;
    }
    .date {
      font-size: clamp(18px, 2.4vw, 28px);
      opacity: 0.7;
    }
    .weather {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      margin-top: 10px;
      font-size: 20px;
      color: #ffd27a;
    }
    .weather b {
      color: #f4efe8;
      font-weight: 400;
      font-size: 30px;
    }
    .weather span {
      color: #f4efe8;
      opacity: 0.7;
    }
    .people {
      display: flex;
      gap: 18px;
      margin-top: 22px;
    }
    .person {
      display: grid;
      justify-items: center;
      gap: 6px;
      font-size: 13px;
      opacity: 0.85;
    }
    .person img,
    .initial {
      width: 54px;
      height: 54px;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid rgba(181, 220, 143, 0.7);
      box-shadow: 0 0 18px rgba(181, 220, 143, 0.25);
    }
    .initial {
      display: grid;
      place-items: center;
      background: #2a2622;
      font-size: 22px;
    }
    .nobody {
      opacity: 0.6;
    }
    /* Liquid glass look: the same resting screen over a deep sky with two slow colours, the weather in glass. */
    .saver.glass {
      background: radial-gradient(120% 90% at 50% 0%, #1b2440 0%, #0a0e1e 55%, #03040a 100%);
      color: #f5f8ff;
      overflow: hidden;
    }
    .saver.glass::before,
    .saver.glass::after {
      content: "";
      position: absolute;
      width: 60vw;
      height: 60vw;
      border-radius: 50%;
      filter: blur(100px);
      opacity: 0.42;
    }
    .saver.glass::before {
      top: -25vw;
      left: -15vw;
      background: radial-gradient(circle, #3f7bff, #6a4bff 45%, transparent 70%);
      animation: sv-a 50s ease-in-out infinite alternate;
    }
    .saver.glass::after {
      bottom: -28vw;
      right: -15vw;
      background: radial-gradient(circle, #19c8a6, #1f7fd6 48%, transparent 70%);
      animation: sv-b 62s ease-in-out infinite alternate;
    }
    :host([still]) .saver.glass::before,
    :host([still]) .saver.glass::after {
      animation: none;
    }
    .saver.glass.night::before,
    .saver.glass.night::after {
      opacity: 0.2;
    }
    .saver.glass .content {
      position: relative;
      z-index: 1;
    }
    .saver.glass .clock {
      font-weight: 100;
      letter-spacing: -0.04em;
      background: linear-gradient(180deg, #fff 20%, #a9c4ff 100%);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
    .saver.glass .weather,
    .saver.glass .lit {
      padding: 10px 20px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      background: linear-gradient(155deg, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.05));
      backdrop-filter: blur(24px) saturate(180%);
      -webkit-backdrop-filter: blur(24px) saturate(180%);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.4);
    }
    .lit {
      font-size: 15px;
      color: #ffd9a0;
    }
    .saver.glass .person img,
    .saver.glass .initial {
      border-color: rgba(154, 240, 208, 0.75);
      box-shadow: 0 0 22px rgba(110, 235, 195, 0.35);
    }
    @keyframes sv-a {
      to {
        transform: translate(16vw, 12vh) scale(1.15);
      }
    }
    @keyframes sv-b {
      to {
        transform: translate(-14vw, -12vh) scale(1.2);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .saver.glass::before,
      .saver.glass::after {
        animation: none;
      }
    }
  `,Jl([mt({attribute:!1})],tc.prototype,"ctx",2),Jl([mt({type:Boolean,reflect:!0})],tc.prototype,"still",2),Jl([ft()],tc.prototype,"now",2),Jl([ft()],tc.prototype,"drift",2),tc=Jl([ht("sn-screensaver")],tc);var ec=Object.defineProperty,sc=Object.getOwnPropertyDescriptor,ic=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?sc(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&ec(e,s,a),a};let oc=class extends dt{render(){const{config:t,hass:e,editing:s,t:i,rtl:o}=this.ctx,a=t.home.devices.filter(t=>e.states[t]).slice(0,6);return a.length||s?B`<div class="dock ${o?"rtl":""}">
      ${a.map((t,s)=>{const i=e.states[t],o=_i(i)&&!ki(i);return B`<button
          class="fav ${o?"on":""}"
          style="--i:${s};--glow:${o?function(t){const e=t.attributes.rgb_color;return e&&3===e.length?`rgb(${e[0]}, ${e[1]}, ${e[2]})`:"#ffc46b"}(i):"transparent"}"
          title=${wi(e,t)}
          @click=${()=>Pi(e,t)}
          @pointerdown=${e=>yo(e,()=>this.ctx.openEntity(t))}
          @contextmenu=${wo}
        >
          <span class="orb">${Ki(Yi(t,i),22)}</span>
          <span class="txt"><b>${wi(e,t)}</b><small>${function(t,e,s){const i=yi(e),o=s.attributes;return ki(s)?t.rtl?"مش متصل":"Offline":"light"===i?_i(s)?"number"==typeof o.brightness?`${Math.round(o.brightness/255*100)}%`:t.rtl?"شغّال":"On":t.rtl?"طافي":"Off":"climate"===i?"off"===s.state?t.rtl?"طافي":"Off":"number"==typeof o.temperature?`${o.temperature}°`:t.rtl?"شغّال":"On":"cover"===i?"number"==typeof o.current_position?`${o.current_position}%`:"closed"===s.state?t.rtl?"مسكّر":"Closed":t.rtl?"مفتوح":"Open":"lock"===i?"locked"===s.state?t.rtl?"مقفول":"Locked":t.rtl?"مفتوح":"Unlocked":_i(s)?t.rtl?"شغّال":"On":t.rtl?"طافي":"Off"}(this.ctx,t,i)}</small></span>
        </button>`})}
      ${s?B`<button class="fav add" aria-label=${i("favorite_devices")} title=${i("favorite_devices")} @click=${()=>sa(this.ctx)}>
            <span class="orb">${Ki(os,22)}</span>
          </button>`:K}
    </div>`:K}};oc.styles=[ao,r`
      :host {
        display: block;
        min-width: 0;
        max-width: 100%;
      }
      .dock {
        display: flex;
        gap: 6px;
        padding: 8px;
        max-width: 100%;
        overflow-x: auto;
        scrollbar-width: none;
        border-radius: 30px;
        background: var(--sn-glass-fill, var(--sn-glass));
        border: 1px solid var(--sn-glass-border);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        box-shadow: var(--sn-shadow), inset 0 1px 0 var(--sn-glass-hi), var(--sn-glass-inner, 0 0 0 transparent);
      }
      .dock::-webkit-scrollbar {
        display: none;
      }
      .fav {
        flex: none;
        display: inline-flex;
        align-items: center;
        gap: 10px;
        height: 56px;
        padding: 0 16px 0 7px;
        border: 0;
        border-radius: 22px;
        background: transparent;
        color: var(--sn-text);
        cursor: pointer;
        text-align: start;
        -webkit-user-select: none;
        user-select: none;
        -webkit-touch-callout: none;
        transition: background 0.2s ease, transform 0.15s ease;
        animation: rise 0.5s cubic-bezier(0.2, 1.3, 0.4, 1) both;
        animation-delay: calc(var(--i, 0) * 45ms);
      }
      .dock.rtl .fav {
        padding: 0 7px 0 16px;
      }
      .fav:hover {
        background: rgba(255, 255, 255, 0.08);
      }
      .fav:active {
        transform: scale(0.95);
      }
      .fav.on {
        background: rgba(255, 255, 255, 0.1);
      }
      .orb {
        display: grid;
        place-items: center;
        flex: none;
        width: 42px;
        height: 42px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.12);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3);
        transition: background 0.35s ease, box-shadow 0.35s ease, color 0.35s ease, transform 0.35s cubic-bezier(0.3, 1.6, 0.5, 1);
      }
      .fav.on .orb {
        color: #1a1408;
        background: radial-gradient(circle at 30% 25%, #fff 0%, var(--glow) 55%, color-mix(in srgb, var(--glow) 75%, #000) 100%);
        box-shadow: 0 0 22px -2px var(--glow), inset 0 1px 0 rgba(255, 255, 255, 0.85);
        transform: scale(1.04);
      }
      .txt {
        display: grid;
        gap: 1px;
        min-width: 0;
      }
      .txt b {
        max-width: 120px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 13.5px;
        font-weight: 500;
      }
      .txt small {
        font-size: 12px;
        color: var(--sn-text-dim);
        font-variant-numeric: tabular-nums;
      }
      .dock .fav.add {
        padding: 0 7px;
      }
      @keyframes rise {
        from {
          opacity: 0;
          transform: translateY(14px) scale(0.92);
        }
      }
    `],ic([mt({attribute:!1})],oc.prototype,"ctx",2),oc=ic([ht("sn-glass-dock")],oc);let ac=class extends dt{render(){const{hass:t}=this.ctx,e=Object.keys(t.states).find(e=>e.startsWith("media_player.")&&"playing"===t.states[e].state&&t.states[e].attributes.media_title);if(!e)return K;const s=t.states[e],i=s.attributes,o=i.supported_features??0,a=i.entity_picture,n=[i.media_artist,i.app_name??wi(t,e)].filter(Boolean).join(" · "),r=s=>i=>{i.stopPropagation(),t.callService("media_player",s,{entity_id:e})};return B`<div class="np" @click=${()=>this.ctx.openEntity(e)}>
      <span class="art">${a?B`<img src=${a} alt="" loading="lazy" />`:Ki(Yi(e,s),22)}</span>
      <span class="txt"><b>${i.media_title}</b><small>${n}</small></span>
      <span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>
      ${16&o?B`<button class="ctl" aria-label="previous" @click=${r("media_previous_track")}>${Ki(Cs,18)}</button>`:K}
      <button class="ctl main" aria-label="pause" @click=${r("media_play_pause")}>${Ki("playing"===s.state?Je:ss,18)}</button>
      ${32&o?B`<button class="ctl" aria-label="next" @click=${r("media_next_track")}>${Ki(ks,18)}</button>`:K}
    </div>`}};ac.styles=[ao,r`
      :host {
        display: block;
        max-width: 340px;
      }
      .np {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 7px 10px 7px 7px;
        border-radius: 24px;
        background: var(--sn-glass-fill, var(--sn-glass));
        border: 1px solid var(--sn-glass-border);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        box-shadow: var(--sn-shadow), inset 0 1px 0 var(--sn-glass-hi);
        color: var(--sn-text);
        cursor: pointer;
        animation: rise 0.5s cubic-bezier(0.2, 1.3, 0.4, 1) both;
      }
      .art {
        display: grid;
        place-items: center;
        flex: none;
        width: 46px;
        height: 46px;
        border-radius: 16px;
        overflow: hidden;
        background: rgba(255, 255, 255, 0.12);
        box-shadow: 0 6px 16px -6px rgba(0, 0, 0, 0.7);
      }
      .art img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .txt {
        flex: 1;
        display: grid;
        gap: 1px;
        min-width: 0;
      }
      .txt b,
      .txt small {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .txt b {
        font-size: 13.5px;
        font-weight: 500;
      }
      .txt small {
        font-size: 12px;
        color: var(--sn-text-dim);
      }
      .eq {
        display: inline-flex;
        align-items: flex-end;
        gap: 2px;
        height: 14px;
        flex: none;
      }
      .eq i {
        width: 3px;
        height: 100%;
        border-radius: 2px;
        background: var(--sn-accent);
        transform-origin: bottom;
        animation: eq 0.9s ease-in-out infinite alternate;
      }
      .eq i:nth-child(2) {
        animation-duration: 0.6s;
      }
      .eq i:nth-child(3) {
        animation-duration: 1.1s;
      }
      .ctl {
        display: grid;
        place-items: center;
        flex: none;
        width: 34px;
        height: 34px;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.1);
        color: inherit;
        cursor: pointer;
        transition: transform 0.15s ease;
      }
      .ctl:active {
        transform: scale(0.9);
      }
      .ctl.main {
        background: #fff;
        color: #10131c;
      }
      @keyframes eq {
        from {
          transform: scaleY(0.25);
        }
      }
      @keyframes rise {
        from {
          opacity: 0;
          transform: translateY(10px) scale(0.96);
        }
      }
    `],ic([mt({attribute:!1})],ac.prototype,"ctx",2),ac=ic([ht("sn-now-playing")],ac);const nc=new Set;let rc=class extends dt{find(){const{hass:t,config:e}=this.ctx;for(const s of Vi(t)){if(nc.has(s.area_id))continue;const i=e.rooms[s.area_id]??{},o=Li(t,s.area_id,i.hidden),a=i.occupancy??o.find(e=>"binary_sensor"===yi(e)&&["occupancy","presence"].includes(t.states[e]?.attributes.device_class)),n=a?t.states[a]:void 0;if(!n||"off"!==n.state||Date.now()-new Date(n.last_changed).getTime()<6e5)continue;if(zi(t,s.area_id,i).occupied)continue;const r=o.filter(e=>"light"===yi(e)&&"on"===t.states[e]?.state);if(r.length)return{area:s.area_id,name:i.name??s.name,lights:r}}}render(){const t=this.find();if(!t)return K;const{rtl:e,hass:s}=this.ctx,i=t.lights.length,o=e?`${1===i?"ضو شغّال":`${i} أضوية شغّالة`} في ${t.name} ومحدا فيها`:`${i} light${i>1?"s":""} on in ${t.name}, nobody there`;return B`<div class="nudge" role="status">
      <span class="ic">${Ki("M12,2C9.76,2 7.78,3.05 6.5,4.68L7.93,6.11C8.84,4.84 10.32,4 12,4A5,5 0 0,1 17,9C17,10.68 16.16,12.16 14.89,13.06L16.31,14.5C17.94,13.21 19,11.24 19,9A7,7 0 0,0 12,2M3.28,4L2,5.27L5.04,8.3C5,8.53 5,8.76 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H14.73L18.73,22L20,20.72L3.28,4M7.23,10.5L12.73,16H10V13.58C8.68,13 7.66,11.88 7.23,10.5M9,20V21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9Z",18)}</span>
      <span class="msg">${o}</span>
      <button class="do" @click=${()=>{s.callService("light","turn_off",{entity_id:t.lights}),nc.add(t.area),this.requestUpdate()}}>${e?1===i?"طفّيه":"طفّيهم":"Turn off"}</button>
      <button class="x" aria-label=${e?"إغلاق":"Dismiss"} @click=${()=>{nc.add(t.area),this.requestUpdate()}}>${Ki(Jt,14)}</button>
    </div>`}};rc.styles=[ao,r`
      :host {
        display: block;
        max-width: 360px;
      }
      .nudge {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 8px 8px 10px;
        border-radius: 22px;
        background: linear-gradient(155deg, rgba(255, 196, 107, 0.28), rgba(255, 196, 107, 0.1));
        border: 1px solid rgba(255, 210, 140, 0.4);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        box-shadow: var(--sn-shadow), inset 0 1px 0 rgba(255, 235, 200, 0.5);
        color: var(--sn-text);
        font-size: 13px;
        animation: rise 0.5s cubic-bezier(0.2, 1.3, 0.4, 1) both;
      }
      .ic {
        display: grid;
        place-items: center;
        flex: none;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background: linear-gradient(145deg, #ffe2a8, #ffb347);
        color: #3a2400;
      }
      .msg {
        flex: 1;
        min-width: 0;
        line-height: 1.35;
      }
      .do {
        flex: none;
        height: 34px;
        padding: 0 14px;
        border: 0;
        border-radius: 999px;
        background: #fff;
        color: #2a1c00;
        font-size: 13px;
        font-weight: 500;
        cursor: pointer;
      }
      .x {
        display: grid;
        place-items: center;
        flex: none;
        width: 30px;
        height: 30px;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.12);
        color: inherit;
        cursor: pointer;
      }
      @keyframes rise {
        from {
          opacity: 0;
          transform: translateY(10px) scale(0.96);
        }
      }
    `],ic([mt({attribute:!1})],rc.prototype,"ctx",2),rc=ic([ht("sn-glass-nudge")],rc);var lc=Object.defineProperty,cc=Object.getOwnPropertyDescriptor,dc=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?cc(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&lc(e,s,a),a};function pc(t){const e=t.attributes.current_position;return"number"==typeof e&&Number.isFinite(e)?Math.round(e):"closed"===t.state?0:100}let hc=class extends dt{toggleRoomLights(t){const{hass:e}=this.ctx,s=t.some(t=>_i(e.states[t]))?"turn_off":"turn_on";e.callService("light",s,{entity_id:t})}setRoomBrightness(t,e){const s=Math.max(1,Math.round(e/100*255));this.ctx.hass.callService("light","turn_on",{entity_id:t,brightness:s})}toggleRoomCovers(t){const{hass:e}=this.ctx,s=t.reduce((t,s)=>t+pc(e.states[s]),0)/t.length>20?"close_cover":"open_cover";e.callService("cover",s,{entity_id:t})}render(){const{hass:t,config:e,rtl:s}=this.ctx,i=e.pages.rooms?.hidden??[],o=e.pages.rooms?.order??[],a=Vi(t).filter(t=>!i.includes(t.area_id)).sort((t,e)=>{const s=o.indexOf(t.area_id),i=o.indexOf(e.area_id);return s>=0&&i>=0?s-i:s>=0?-1:i>=0?1:0});if(!a.length)return K;const{night:n}=Dr(t,e.settings.plan_dark);return B`<div class="grid">
      ${a.map((i,o)=>{const a=e.rooms[i.area_id],r=zi(t,i.area_id,a),l=Li(t,i.area_id,a?.hidden),c=l.filter(e=>"light"===yi(e)&&!ki(t.states[e])),d=c.filter(e=>_i(t.states[e])),p=d.length>0,h=d.filter(e=>{const s=t.states[e]?.attributes.supported_color_modes??[];return"number"==typeof t.states[e]?.attributes.brightness||s.some(t=>"onoff"!==t)}),u=d.length?Math.round(d.reduce((e,s)=>{const i=t.states[s]?.attributes.brightness;return e+("number"==typeof i?i/255:1)},0)/d.length*100):0,g=l.filter(e=>"cover"===yi(e)&&!ki(t.states[e])),m=g.length?Math.round(g.reduce((e,s)=>e+pc(t.states[s]),0)/g.length):void 0,f=r.climate&&t.states[r.climate]&&!ki(t.states[r.climate])?r.climate:void 0,b=f?t.states[f]:void 0,x=b&&!["off","unavailable","unknown"].includes(b.state),v=x?String(b.attributes.hvac_action??b.state):"",y=/heat/.test(v)?"heat":/cool/.test(v)?"cool":x?"on":"",$=l.find(e=>"media_player"===yi(e)&&!["off","standby","unavailable","unknown"].includes(t.states[e]?.state??"")),w=$?t.states[$]:void 0,_=Qn(t,e,i.area_id,i.area_id),k=_.light?.rgb,C=k?`rgb(${k[0]}, ${k[1]}, ${k[2]})`:"#ffc76e",H=function(t,e){for(const s of t){const t=s.rooms.find(t=>t.area===e);if(t)return{floor:s,room:t}}}(e.plan.floors,i.area_id),V=H&&Er(H.floor)?H.floor:void 0,M=V?.photo,L=V&&H?function(t,e,s=Tr(t)){const i=Zr(t,e,!0,s),o=i.map(t=>t.x/Pr),a=i.map(t=>t.y/Or),n=Math.min(...o),r=Math.max(...o),l=Math.min(...a),c=Math.max(...a),d=Math.max(.08,r-n),p=Math.max(.08,c-l);return{cx:(n+r)/2,cy:(l+c)/2,scale:Math.min(4.2,Math.max(1.75,.78/Math.max(d,1.15*p)))}}(V,H.room,Tr(V)):void 0,A=M?.day||M?.night_off||M?.night_on,S=M?.night_off||A,z=M?.night_on||A,P=L?`transform: translate(-50%, -50%) scale(${L.scale.toFixed(2)}) translate(${(100*(.5-L.cx)).toFixed(2)}%, ${(100*(.5-L.cy)).toFixed(2)}%);`:"",O=p?Math.min(1,(.4+.6*(u/100||1))*(.35+.65*n)):0,E=a?.name||i.name;return B`<article
          class="card ${p?"lit":""} ${y}"
          style="--i:${o}; --glow:${C}"
        >
          <div class="hero ${M&&L?"":"plain"}" @click=${()=>this.ctx.selectRoom(i.area_id)}>
            ${M&&L?B`<div class="photo-wrap">
                  ${A?B`<img class="img" src=${A} alt="" draggable="false" style=${P} />`:K}
                  ${S&&S!==A?B`<img class="img" src=${S} alt="" draggable="false" style="${P} opacity:${n.toFixed(3)}" />`:K}
                  ${z&&p?B`<img class="img" src=${z} alt="" draggable="false" style="${P} opacity:${O.toFixed(3)}" />`:K}
                </div>`:B`<div class="fallback-bg"></div>`}
            <div class="scrim"></div>
            <div class="hero-top">
              <div class="title-col">
                <h3>${E}</h3>
                <div class="meta">
                  ${r.occupied?B`<span class="occ"><i class="dot"></i>${r.people?`${r.people}`:s?"في حدا":"Occupied"}</span>`:K}
                  ${p?B`<span class="lit-tag">${1===d.length?s?"ضو شغّال":"1 light":s?`${d.length} أضوية`:`${d.length} lights`}</span>`:B`<span class="dim-tag">${s?"الأضوية مطفية":"Lights off"}</span>`}
                </div>
              </div>
              <div class="chips">
                ${void 0!==r.temperature?B`<span class="stat">${r.temperature.toFixed(1)}°</span>`:K}
                ${void 0!==r.humidity?B`<span class="stat sub">${Ki(oi,13)}${Math.round(r.humidity)}%</span>`:K}
                <span class="chev">${Ki(s?Yt:Gt,18)}</span>
              </div>
            </div>
          </div>

          <div class="controls">
            ${c.length?B`<button
                  class="act light ${p?"on":""}"
                  @click=${()=>this.toggleRoomLights(c)}
                  @pointerdown=${t=>yo(t,()=>this.ctx.openEntity(c[0]))}
                  @contextmenu=${wo}
                >
                  <span class="orb">${Ki(p?"M12,2A7,7 0 0,0 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H15A1,1 0 0,0 16,17V14.74C17.81,13.47 19,11.38 19,9A7,7 0 0,0 12,2M9,21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9V21Z":Re,19)}</span>
                  <span class="lbl">
                    <b>${s?"الضو":"Lights"}</b>
                    <small>${p?`${u}%`:s?"طافي":"Off"}</small>
                  </span>
                </button>`:K}

            ${f&&b?B`<button
                  class="act climate ${y}"
                  @click=${()=>this.ctx.openEntity(f)}
                >
                  <span class="orb">${Ki("cool"===y?Hs:"heat"===y?ve:Is,19)}</span>
                  <span class="lbl">
                    <b>${s?"المكيف":"AC"}</b>
                    <small>${x&&"number"==typeof b.attributes.temperature?`${b.attributes.temperature}°`:s?"طافي":"Off"}</small>
                  </span>
                </button>`:K}

            ${g.length&&void 0!==m?B`<button
                  class="act cover ${m<25?"closed":""}"
                  @click=${()=>this.toggleRoomCovers(g)}
                  @pointerdown=${t=>yo(t,()=>this.ctx.openEntity(g[0]))}
                  @contextmenu=${wo}
                >
                  <span class="orb">${Ki(m<25?"M20 19V3H4V19H2V21H13.25C13.25 21.97 14.03 22.75 15 22.75S16.75 21.97 16.75 21H22V19H20M18 11H16V9H18V11M14 11H6V9H14V11M14 13V15H6V13H14M16 13H18V15H16V13M18 7H16V5H18V7M14 5V7H6V5H14M6 19V17H14V19H6M16 19V17H18V19H16Z":Rt,19)}</span>
                  <span class="lbl">
                    <b>${g.length>1?s?"الستائر":"Shades":s?"الستارة":"Shade"}</b>
                    <small>${m}%</small>
                  </span>
                </button>`:K}

            ${$&&w?B`<button class="act media on" @click=${()=>this.ctx.openEntity($)}>
                  <span class="orb">${Ki(Zs,18)}</span>
                  <span class="lbl">
                    <b>${w.attributes.app_name||(s?"تلفزيون":"TV")}</b>
                    <small>${s?"شغّال":"On"}</small>
                  </span>
                </button>`:K}
          </div>

          ${p&&h.length?B`<div class="dimmer">
                <input
                  type="range"
                  min="5"
                  max="100"
                  step="5"
                  .value=${String(u||100)}
                  aria-label=${s?"سطوع الإضاءة":"Light brightness"}
                  @change=${t=>this.setRoomBrightness(h,Number(t.target.value))}
                />
              </div>`:K}
        </article>`})}
    </div>`}};hc.styles=[ao,r`
      :host {
        display: block;
      }
      .grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 14px;
      }
      @media (min-width: 540px) {
        .grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      .card {
        position: relative;
        overflow: hidden;
        border-radius: 26px;
        background: var(--sn-glass-fill, rgba(20, 24, 38, 0.56));
        border: 1px solid var(--sn-glass-border, rgba(255, 255, 255, 0.16));
        backdrop-filter: var(--sn-blur, blur(22px));
        -webkit-backdrop-filter: var(--sn-blur, blur(22px));
        box-shadow: var(--sn-shadow), inset 0 1px 0 var(--sn-glass-hi, rgba(255, 255, 255, 0.25));
        transition: border-color 0.3s ease, box-shadow 0.3s ease;
        animation: card-rise 0.45s cubic-bezier(0.2, 1.15, 0.4, 1) both;
        animation-delay: calc(var(--i, 0) * 45ms);
      }
      .card.lit {
        border-color: color-mix(in srgb, var(--glow) 40%, rgba(255, 255, 255, 0.22));
        box-shadow: var(--sn-shadow), 0 0 28px -14px var(--glow), inset 0 1px 0 var(--sn-glass-hi, rgba(255, 255, 255, 0.32));
      }
      @keyframes card-rise {
        from {
          opacity: 0;
          transform: translateY(12px) scale(0.98);
        }
        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }
      .hero {
        position: relative;
        height: 152px;
        overflow: hidden;
        cursor: pointer;
        background: radial-gradient(circle at 70% 25%, rgba(65, 92, 155, 0.32), rgba(10, 14, 24, 0.85));
      }
      /* A home with no room pictures: the card keeps its name and readings, without the empty picture space. */
      .hero.plain {
        height: 64px;
      }
      .photo-wrap {
        position: absolute;
        inset: 0;
        overflow: hidden;
      }
      .photo-wrap .img {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 100%;
        height: auto;
        transform-origin: center center;
        pointer-events: none;
        user-select: none;
        transition: opacity 0.6s ease;
      }
      .fallback-bg {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at 25% 20%, color-mix(in srgb, var(--glow) 28%, transparent), transparent 65%),
          linear-gradient(135deg, rgba(28, 36, 58, 0.8), rgba(12, 16, 28, 0.92));
      }
      .scrim {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(8, 12, 22, 0.62) 0%, rgba(8, 12, 22, 0.14) 52%, rgba(8, 12, 22, 0.78) 100%);
        pointer-events: none;
      }
      .hero-top {
        position: relative;
        z-index: 1;
        height: 100%;
        padding: 14px 16px;
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 10px;
      }
      .title-col {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        height: 100%;
        min-width: 0;
      }
      .title-col h3 {
        margin: 0;
        font-size: 18px;
        font-weight: 600;
        letter-spacing: -0.01em;
        color: #fff;
        text-shadow: 0 2px 10px rgba(0, 0, 0, 0.55);
      }
      .meta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
      }
      .meta span {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 3px 9px;
        border-radius: 999px;
        font-size: 11.5px;
        font-weight: 500;
        background: rgba(12, 16, 28, 0.55);
        border: 1px solid rgba(255, 255, 255, 0.16);
        color: rgba(255, 255, 255, 0.9);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
      }
      .meta .lit-tag {
        background: color-mix(in srgb, var(--glow) 28%, rgba(16, 18, 28, 0.62));
        border-color: color-mix(in srgb, var(--glow) 55%, rgba(255, 255, 255, 0.25));
      }
      .meta .dim-tag {
        color: rgba(255, 255, 255, 0.68);
      }
      .dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #5ee69c;
        box-shadow: 0 0 8px #5ee69c;
      }
      .chips {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        flex: none;
      }
      .stat {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        padding: 4px 9px;
        border-radius: 999px;
        font-size: 12.5px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        background: rgba(12, 16, 28, 0.58);
        border: 1px solid rgba(255, 255, 255, 0.18);
        color: #fff;
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
      }
      .stat.sub {
        font-size: 11.5px;
        color: rgba(255, 255, 255, 0.82);
      }
      .chev {
        display: grid;
        place-items: center;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.14);
        color: #fff;
      }
      .controls {
        display: flex;
        flex-wrap: nowrap;
        gap: 8px;
        padding: 11px 12px 12px;
        overflow-x: auto;
        scrollbar-width: none;
      }
      .controls::-webkit-scrollbar {
        display: none;
      }
      .act {
        flex: 1 0 auto;
        min-width: 96px;
        display: inline-flex;
        align-items: center;
        gap: 9px;
        height: 48px;
        padding: 0 12px 0 7px;
        border-radius: 18px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(255, 255, 255, 0.06);
        color: var(--sn-text);
        cursor: pointer;
        text-align: start;
        transition: transform 0.14s ease, background 0.2s ease, border-color 0.2s ease;
        -webkit-user-select: none;
        user-select: none;
      }
      :host-context([dir="rtl"]) .act {
        padding: 0 7px 0 12px;
      }
      .act:active {
        transform: scale(0.96);
      }
      .act .orb {
        display: grid;
        place-items: center;
        flex: none;
        width: 34px;
        height: 34px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.1);
        color: rgba(255, 255, 255, 0.85);
        transition: background 0.25s ease, box-shadow 0.25s ease, color 0.25s ease;
      }
      .act.light.on {
        background: color-mix(in srgb, var(--glow) 18%, rgba(255, 255, 255, 0.08));
        border-color: color-mix(in srgb, var(--glow) 45%, rgba(255, 255, 255, 0.18));
      }
      .act.light.on .orb {
        color: #1a1408;
        background: radial-gradient(circle at 30% 25%, #fff 0%, var(--glow) 60%, color-mix(in srgb, var(--glow) 75%, #000) 100%);
        box-shadow: 0 0 16px -2px var(--glow);
      }
      .act.climate.cool {
        background: rgba(92, 188, 255, 0.16);
        border-color: rgba(110, 206, 255, 0.42);
      }
      .act.climate.cool .orb {
        background: rgba(102, 204, 255, 0.28);
        color: #9ce2ff;
      }
      .act.climate.heat {
        background: rgba(255, 148, 76, 0.18);
        border-color: rgba(255, 166, 98, 0.45);
      }
      .act.climate.heat .orb {
        background: rgba(255, 152, 82, 0.28);
        color: #ffc596;
      }
      .act.cover.closed {
        background: rgba(130, 174, 255, 0.14);
        border-color: rgba(145, 188, 255, 0.36);
      }
      .act.media.on {
        background: rgba(138, 122, 255, 0.18);
        border-color: rgba(154, 142, 255, 0.42);
      }
      .act.media.on .orb {
        background: rgba(148, 134, 255, 0.32);
        color: #d6d0ff;
      }
      .lbl {
        display: grid;
        gap: 1px;
        min-width: 0;
      }
      .lbl b {
        font-size: 13px;
        font-weight: 600;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .lbl small {
        font-size: 11.5px;
        color: var(--sn-text-dim);
        font-variant-numeric: tabular-nums;
      }
      .dimmer {
        padding: 0 14px 13px;
      }
      .dimmer input[type="range"] {
        width: 100%;
        height: 6px;
        border-radius: 999px;
        appearance: none;
        -webkit-appearance: none;
        background: linear-gradient(90deg, rgba(255, 255, 255, 0.15), var(--glow));
        outline: none;
        cursor: pointer;
      }
      .dimmer input[type="range"]::-webkit-slider-thumb {
        appearance: none;
        -webkit-appearance: none;
        width: 22px;
        height: 22px;
        border-radius: 50%;
        background: #fff;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4), 0 0 12px var(--glow);
        border: 2px solid color-mix(in srgb, var(--glow) 70%, #fff);
      }
      @media (prefers-reduced-motion: reduce) {
        .card {
          animation: none;
        }
      }
    `],dc([mt({attribute:!1})],hc.prototype,"ctx",2),hc=dc([ht("sn-glass-rooms")],hc);var uc=Object.defineProperty,gc=Object.getOwnPropertyDescriptor,mc=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?gc(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&uc(e,s,a),a};let fc=class extends dt{constructor(){super(...arguments),this.requestVersion=0}connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>this.refresh(!0),6e5)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer),this.requestVersion++}updated(){this.refresh(!1)}async refresh(t){const e=this.ctx?.config.home.energy,s=e+(new Date).toDateString();if(!e)return this.hours=void 0,void(this.loadedFor=void 0);if(!t&&this.loadedFor===s)return;this.loadedFor=s;const i=++this.requestVersion;try{const t=await async function(t,e){const s=new Date;s.setHours(0,0,0,0),s.setDate(s.getDate()-1);const i=await t.hass.callWS({type:"recorder/statistics_during_period",start_time:s.toISOString(),end_time:(new Date).toISOString(),statistic_ids:[e],period:"hour",types:["change"],units:{energy:"kWh"}}),o=new Array(24).fill(null),a=new Array(24).fill(null),n=new Date;n.setHours(0,0,0,0);const r=n.getTime();for(const l of i[e]??[]){const t="number"==typeof l.start?l.start:Date.parse(l.start);if(!Number.isFinite(t)||"number"!=typeof l.change||!Number.isFinite(l.change))continue;const e=new Date(t).getHours(),s=t>=r?o:a;s[e]=(s[e]??0)+l.change}return{today:o,yesterday:a}}(this.ctx,e);i===this.requestVersion&&this.isConnected&&(this.hours=t)}catch{i===this.requestVersion&&this.isConnected&&(this.hours=void 0)}}chart(t,e){const s=(new Date).getHours(),i=110,o=Math.max(.1,...t.filter(t=>null!==t),...e.filter(t=>null!==t)),a=t=>t/24*300,n=t=>96-t/o*80,r=(t,e)=>{let s="",i=!1;for(let o=0;o<=e&&o<24;o++){const e=t[o];null!==e?(s+=`${i?"L":"M"}${a(o)},${n(e)} L${a(o+1)},${n(e)} `,i=!0):i=!1}return s},l=t.map((t,e)=>[t,e]).filter(t=>null!==t[0]&&t[1]<=s).sort((t,e)=>e[0]-t[0]).slice(0,2).filter(([t])=>t>0).map(([,t])=>t);return U`
      <defs>
        <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <rect width="6" height="6" fill="rgba(181,220,143,0.12)"></rect>
          <line x1="0" y1="0" x2="0" y2="6" stroke="#b5dc8f" stroke-width="2.4"></line>
        </pattern>
        <linearGradient id="fadeHatch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff" stop-opacity="1"></stop>
          <stop offset="1" stop-color="#fff" stop-opacity="0.15"></stop>
        </linearGradient>
        <mask id="m"><rect width="${300}" height="${i}" fill="url(#fadeHatch)"></rect></mask>
      </defs>
      ${l.map(e=>U`<g mask="url(#m)"><rect x=${a(e)} y=${n(t[e])} width=${12.5} height=${96-n(t[e])} fill="url(#hatch)"></rect></g>
          <circle cx=${a(e)} cy=${n(t[e])} r="2.4" fill="#d9f2bf"></circle>
          <circle cx=${a(e+1)} cy=${n(t[e])} r="2.4" fill="#d9f2bf"></circle>`)}
      <path d=${r(e,23)} fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1.2"></path>
      <path d=${r(t,s)} fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="1.4" stroke-dasharray="2.5 3"></path>
      ${t.slice(0,s+1).map((t,e)=>e%3==0&&null!==t?U`<circle cx=${a(e)} cy=${n(t)} r="2" fill="#e8e8e8"></circle>`:K)}
    `}render(){const{t:t,config:e,editing:s}=this.ctx,i=e.home.energy,o=this.hours,a=(new Date).getHours(),n=o?.today.filter(t=>null!==t),r=n?.length?n.reduce((t,e)=>t+e,0):void 0,l=o?.today.slice(0,a),c=o?.yesterday.slice(0,a),d=a>0&&l?.every(t=>null!==t)&&c?.every(t=>null!==t),p=l?.reduce((t,e)=>t+(e??0),0),h=c?.reduce((t,e)=>t+(e??0),0),u=d&&h&&void 0!==p?Math.round((p-h)/h*100):void 0,g=e.experience,m="number"==typeof g?.tariff&&Number.isFinite(g.tariff)&&g.tariff>=0?g.tariff:void 0,f=g?.power_entity,b=f?Hi(this.ctx.hass.states[f]):void 0,x=void 0!==b&&void 0!==m?Math.max(0,b)*m:void 0,v="ar"===this.ctx.lang;return B`
      <div class="card">
        <div class="head">
          <span class="badge">${Ki(xs,22)}</span>
          <div>
            <h3>${t("energy_usage")}</h3>
            ${void 0!==u?B`<span class="delta ${u>0?"up":""}"
                  ><span class="dot">${Ki(u>0?Ot:zt,14)}</span>${t("vs_yesterday",{pct:u>0?`+${u}`:u})}</span
                >`:K}
          </div>
          ${s?B`<button class="round gear" aria-label=${t("settings")} @click=${()=>ea(this.ctx)}>${Ki(te,18)}</button>`:K}
        </div>
        ${i?B`
              <div class="value">${void 0!==r?r.toFixed(1):"–"}<small>kWh</small></div>
              ${o&&void 0!==r?B`<svg class="chart" viewBox="0 0 300 110" preserveAspectRatio="none">${this.chart(o.today,o.yesterday)}</svg>
                    <div class="axis"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>`:B`<div class="empty">${v?"ما في بيانات إحصائية متاحة. تأكد من إعداد عداد الطاقة وRecorder.":"No recorded statistics are available. Check your energy meter and Recorder."}</div>`}
              ${void 0!==u?B`<p class="cost-note">${v?"المقارنة للساعات المكتملة نفسها من اليومين.":"Comparison uses matching completed hours in both days."}</p>`:K}
              ${void 0!==x?B`<p class="cost-note">${v?"التكلفة التقديرية بالمعدل الحالي":"Estimated cost at the current rate"}: <b>${x.toFixed(2)} ${g?.currency||(v?"عملة":"currency")}/${v?"ساعة":"hour"}</b></p>`:K}
            `:B`<div class="empty">${t("no_energy")}</div>`}
      </div>
    `}};fc.styles=[ao,r`
      :host {
        display: block;
      }
      .card {
        height: 100%;
        padding: 22px 22px 18px;
        border-radius: 34px;
        background: var(--sn-ink);
        color: #f5f5f5;
        box-shadow: 0 24px 50px -20px rgba(0, 0, 0, 0.6);
      }
      .head {
        display: flex;
        gap: 14px;
        align-items: flex-start;
      }
      .head > div {
        flex: 1;
        display: grid;
        gap: 6px;
      }
      .badge {
        display: grid;
        place-items: center;
        width: 52px;
        height: 52px;
        border-radius: 50%;
        background: #1e1e1e;
      }
      h3 {
        margin: 4px 0 0;
        font-weight: 400;
        font-size: 21px;
      }
      .delta {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        width: max-content;
        padding: 3px 12px 3px 3px;
        border-radius: 999px;
        background: #1c1c1c;
        font-size: 12px;
        color: #cfcfcf;
      }
      .delta .dot {
        display: grid;
        place-items: center;
        width: 22px;
        height: 22px;
        border-radius: 50%;
        background: #34452a;
        color: var(--sn-accent);
      }
      .delta.up .dot {
        background: #4a2f26;
        color: #f2a487;
      }
      .value {
        margin: 18px 0 8px;
        font-size: 52px;
        font-weight: 300;
        letter-spacing: -0.03em;
        line-height: 1;
      }
      .value small {
        font-size: 15px;
        letter-spacing: 0;
        margin-inline-start: 2px;
      }
      .chart {
        display: block;
        width: 100%;
        height: 110px;
        direction: ltr;
      }
      .axis {
        display: flex;
        justify-content: space-between;
        direction: ltr;
        font-size: 11px;
        color: #8c8c8c;
      }
      .cost-note { font-size: 11px; line-height: 1.8; color: #bdbdbd; margin: 9px 0 0; }
      .empty {
        color: #7d7d7d;
      }
      .round {
        border-color: #2a2a2a;
        background: #1c1c1c;
        color: #eee;
      }
    `],mc([mt({attribute:!1})],fc.prototype,"ctx",2),mc([ft()],fc.prototype,"hours",2),fc=mc([ht("sn-energy-card")],fc);var bc=Object.defineProperty,xc=Object.getOwnPropertyDescriptor,vc=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?xc(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&bc(e,s,a),a};let yc=class extends dt{constructor(){super(...arguments),this.bare=!1}nudge(t,e){const s=this.ctx.hass.states[t],{target:i,min:o,max:a,step:n}=Oi(s),r=this.pending??i??22;this.pending=Math.min(a,Math.max(o,Math.round(10*(r+e*n))/10)),this.requestUpdate(),clearTimeout(this.sendTimer),this.sendTimer=window.setTimeout(()=>{void 0!==this.pending&&Ei(this.ctx.hass,t,this.pending),setTimeout(()=>{this.pending=void 0,this.requestUpdate()},1500)},600)}zonal(t){const{t:e,hass:s,editing:i}=this.ctx,o=s.states[t],{target:a,min:n,max:r}=Oi(o),l=this.pending??a,c=void 0!==l?(l-n)/(r-n):0,d="off"===o?.state,p=Array.from({length:65},(t,e)=>{const s=Math.PI+e/64*Math.PI,i=160+140*Math.cos(s),o=120+90*Math.sin(s),a=160+128*Math.cos(s),n=120+80*Math.sin(s),r=e/64,l=!d&&Math.abs(r-c)<.18;return U`<line x1=${i} y1=${o} x2=${a} y2=${n} stroke=${l?"#e9f6dc":"rgba(255,255,255,0.35)"} stroke-width=${l?1.6:1} stroke-linecap="round"></line>`}),h=160+134*Math.cos(Math.PI+c*Math.PI);return B`<div class="zone">
      <div class="zone-head">
        <span>${e("zonal_climate")}</span>
        <button
          class="round light"
          aria-label=${e("settings")}
          @click=${()=>i&&this.area?ia(this.ctx,this.area):this.ctx.openEntity(t)}
        >
          ${Ki(i?te:Ks,18)}
        </button>
      </div>
      <div class="arc">
        <svg viewBox="0 0 320 150">
          <defs>
            <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"></feGaussianBlur></filter>
          </defs>
          ${d?K:U`<ellipse cx=${h} cy="44" rx="58" ry="16" fill="#b5dc8f" opacity="0.75" filter="url(#blur)"></ellipse>`}
          ${p}
        </svg>
        <button class="round pm minus" aria-label="-" @click=${()=>this.nudge(t,-1)}>${Ki(Ge)}</button>
        <button class="round pm plus" aria-label="+" @click=${()=>this.nudge(t,1)}>${Ki(os)}</button>
        <div class="temp">${void 0!==l?l.toFixed(1):"–"}<small>°C</small></div>
      </div>
    </div>`}node(t){const e=this.ctx.hass.states[t],s=_i(e),i=e?.attributes.entity_picture,o=_o(t,e),a=this.area,n=B`<div class="node ${s?"on":""}">
      <button
        class="pic"
        @click=${()=>this.ctx.openEntity(t)}
        @pointerdown=${e=>o&&yo(e,()=>this.ctx.openLevel(t))}
        @contextmenu=${wo}
      >
        ${i?B`<img src=${i} alt="" loading="lazy" />`:Ki(Yi(t,e),40)}
      </button>
      <span class="nname">${wi(this.ctx.hass,t)}</span>
      <button class="switch" ?on=${s} ?disabled=${ki(e)} aria-pressed=${s} @click=${()=>Pi(this.ctx.hass,t)}></button>
    </div>`;return this.ctx.editing?B`<div class="hideable">
      ${n}
      <button
        class="hide-x"
        aria-label=${this.ctx.t("hide")}
        @click=${()=>this.ctx.update(e=>{const s=e.rooms[a]??={};s.hidden=[...s.hidden??[],t]})}
      >
        ${Ki(Jt,16)}
      </button>
    </div>`:n}renameRoom(t){const e=this.ctx;e.showSheet({title:e.t("room_settings"),render:e=>{const s=(e.config.pages.rooms?.hidden??[]).includes(t);return B`
          ${vo(e.t("room_name"),e.config.rooms[t]?.name??"",s=>e.saveLayout(e=>{(e.rooms[t]??={}).name=s.trim()||void 0}))}
          <label class="check">
            <input type="checkbox" .checked=${s} @change=${s=>{const i=s.target.checked;e.saveLayout(e=>{const s=e.pages.rooms??={},o=(s.hidden??[]).filter(e=>e!==t);s.hidden=i?[...o,t]:o}),i&&e.closeSheet()}} />
            ${e.t("hide_room")}
          </label>
        `}})}render(){const{t:t,hass:e,config:s,editing:i}=this.ctx,o=this.area;if(!o||!e.areas?.[o])return B`<div class="wrap glass"><div class="empty">${t("no_rooms")}</div></div>`;const a=zi(e,o,s.rooms[o]),n=void 0!==a.people?a.people>0?t("taken_people",{n:a.people}):t("free"):void 0!==a.occupied?a.occupied?t("taken"):t("free"):void 0;return B`<div class="wrap ${this.bare?"":"glass"}">
      <div class="top">
        ${this.bare?B`<span class="spacer"></span>`:B`<span class="round">${Ki(ce,20)}</span>${this.ctx.isAdmin?B`<h2><button class="name-btn" title=${t("rename")} @click=${()=>this.renameRoom(o)}>${a.name}</button></h2>`:B`<h2>${a.name}</h2>`}`}
        <div class="meta">
          <span class="chip small">ID: ${o}</span>
          ${a.size?B`<span class="chip small">${a.size} m²</span>`:K}
        </div>
        ${i&&!this.bare?B`<button class="round gear" aria-label=${t("room_settings")} @click=${()=>ia(this.ctx,o)}>${Ki(te,18)}</button>`:K}
      </div>
      <div class="chips">
        ${void 0!==a.temperature?B`<span class="chip"><span class="ic">${Ki(Rs,14)}</span>${a.temperature.toFixed(1)} °C</span>`:K}
        ${n?B`<span class="chip"><span class="ic">${Ki(Lt,14)}</span>${n}</span>`:K}
        ${void 0!==a.humidity?B`<span class="chip"><span class="ic">${Ki(ii,14)}</span>${t("humidity",{h:Math.round(a.humidity)})}</span>`:K}
      </div>
      <div class="scroll">
        ${a.climate?this.zonal(a.climate):B`<div class="zone"><div class="empty">${t("no_climate")}</div></div>`}
        <div class="nodes">
          <div class="nodes-head">${t("nodes_in_room")}</div>
          ${a.nodes.length?B`<div class="grid">${a.nodes.map(t=>this.node(t))}</div>`:B`<div class="empty">${t("no_nodes")}</div>`}
        </div>
      </div>
    </div>`}};yc.styles=[ao,r`
      :host {
        display: block;
        min-width: 0;
        min-height: 0;
      }
      /*
       * The glass card is the fixed frame; only .scroll moves inside it. Scrolling the glass card itself cut its
       * rounded top off and showed a scrollbar, which looked like a loose layer over the AC and devices.
       */
      .wrap {
        height: 100%;
        max-height: 100%;
        padding: 18px;
        display: flex;
        flex-direction: column;
        gap: 14px;
        background: var(--sn-glass-light);
        overflow: hidden;
      }
      .scroll {
        flex: 1;
        min-height: 0;
        display: flex;
        flex-direction: column;
        gap: 14px;
        margin: 0 -18px -18px;
        padding: 0 18px 18px;
        overflow-y: auto;
        overscroll-behavior: contain;
        scrollbar-width: none;
        -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 10px, #000 calc(100% - 28px), transparent 100%);
        mask-image: linear-gradient(to bottom, transparent 0, #000 10px, #000 calc(100% - 28px), transparent 100%);
      }
      .scroll::-webkit-scrollbar {
        display: none;
      }
      :host([bare]) .scroll {
        margin: 0;
        padding: 0;
        overflow: visible;
        -webkit-mask-image: none;
        mask-image: none;
      }
      :host([bare]) .wrap {
        overflow: visible;
      }
      :host([bare]) .wrap {
        padding: 0;
        background: none;
      }
      .top {
        display: flex;
        align-items: center;
        gap: 12px;
        flex-wrap: wrap;
      }
      .name-btn {
        all: unset;
        cursor: pointer;
        border-bottom: 1px dashed transparent;
      }
      .name-btn:hover {
        border-bottom-color: currentColor;
      }
      h2 {
        flex: 1;
        margin: 0;
        font-size: 22px;
        font-weight: 400;
        white-space: nowrap;
      }
      .spacer {
        flex: 1;
      }
      .meta {
        display: flex;
        gap: 6px;
        order: 3;
      }
      .chip.small {
        height: 28px;
        padding: 0 10px;
        font-size: 11px;
        color: var(--sn-text-dim);
      }
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .zone {
        padding: 16px;
        border-radius: 24px;
        background: linear-gradient(160deg, rgba(255, 255, 255, 0.1), rgba(0, 0, 0, 0.12));
        border: 1px solid var(--sn-glass-border);
      }
      .zone-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 14px;
        color: var(--sn-text-dim);
      }
      .arc {
        position: relative;
        margin-top: 4px;
      }
      .arc svg {
        display: block;
        width: 100%;
        direction: ltr;
      }
      .pm {
        position: absolute;
        top: 46%;
        width: 48px;
        height: 48px;
        background: rgba(40, 36, 32, 0.75);
        color: #fff;
      }
      .plus {
        left: 0;
      }
      .minus {
        right: 0;
      }
      .temp {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 4%;
        text-align: center;
        font-size: 50px;
        font-weight: 300;
        letter-spacing: -0.03em;
        direction: ltr;
        /* Sits over the + and − buttons' row; taps must reach them. */
        pointer-events: none;
      }
      .temp small {
        font-size: 20px;
      }
      .nodes {
        padding: 16px;
        border-radius: 24px;
        background: rgba(0, 0, 0, 0.12);
        border: 1px solid var(--sn-glass-border);
      }
      .nodes-head {
        font-size: 14px;
        color: var(--sn-text-dim);
        margin-bottom: 12px;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
        gap: 10px;
      }
      .node {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        padding: 10px 8px 12px;
        border-radius: 20px;
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid var(--sn-glass-border);
        text-align: center;
      }
      .node.on {
        background: rgba(255, 255, 255, 0.12);
      }
      .pic {
        all: unset;
        -webkit-touch-callout: none;
        user-select: none;
        cursor: pointer;
        display: grid;
        place-items: center;
        width: 100%;
        height: 72px;
        color: var(--sn-text-dim);
      }
      .node.on .pic {
        color: var(--sn-accent);
      }
      .pic img {
        max-width: 100%;
        max-height: 72px;
        object-fit: contain;
        border-radius: 10px;
      }
      .nname {
        font-size: 12px;
        line-height: 1.25;
        min-height: 2.5em;
      }
    `],vc([mt({attribute:!1})],yc.prototype,"ctx",2),vc([mt()],yc.prototype,"area",2),vc([mt({type:Boolean,reflect:!0})],yc.prototype,"bare",2),yc=vc([ht("sn-room-panel")],yc);var $c=Object.defineProperty,wc=Object.getOwnPropertyDescriptor,_c=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?wc(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&$c(e,s,a),a};const kc=[[/morning|sabah/,"M3,12H7A5,5 0 0,1 12,7A5,5 0 0,1 17,12H21A1,1 0 0,1 22,13A1,1 0 0,1 21,14H3A1,1 0 0,1 2,13A1,1 0 0,1 3,12M15,12A3,3 0 0,0 12,9A3,3 0 0,0 9,12H15M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7M12.71,16.3L15.82,19.41C16.21,19.8 16.21,20.43 15.82,20.82C15.43,21.21 14.8,21.21 14.41,20.82L12,18.41L9.59,20.82C9.2,21.21 8.57,21.21 8.18,20.82C7.79,20.43 7.79,19.8 8.18,19.41L11.29,16.3C11.5,16.1 11.74,16 12,16C12.26,16 12.5,16.1 12.71,16.3Z","#ffc46b"],[/movie|cinema|film/,"M20.84 2.18L16.91 2.96L19.65 6.5L21.62 6.1L20.84 2.18M13.97 3.54L12 3.93L14.75 7.46L16.71 7.07L13.97 3.54M9.07 4.5L7.1 4.91L9.85 8.44L11.81 8.05L9.07 4.5M4.16 5.5L3.18 5.69C2.1 5.9 1.39 6.96 1.61 8.04L2 10L6.9 9.03L4.16 5.5M20 12V20H4V12H20M22 10H2V20C2 21.11 2.9 22 4 22H20C21.11 22 22 21.11 22 20V10Z","#b48bff"],[/game|play|ps5/,ee,"#6aa8ff"],[/guest/,Lt,"#7fe3d0"],[/romantic|love/,"M12.1,18.55L12,18.65L11.89,18.55C7.14,14.24 4,11.39 4,8.5C4,6.5 5.5,5 7.5,5C9.04,5 10.54,6 11.07,7.36H12.93C13.46,6 14.96,5 16.5,5C18.5,5 20,6.5 20,8.5C20,11.39 16.86,14.24 12.1,18.55M16.5,3C14.76,3 13.09,3.81 12,5.08C10.91,3.81 9.24,3 7.5,3C4.42,3 2,5.41 2,8.5C2,12.27 5.4,15.36 10.55,20.03L12,21.35L13.45,20.03C18.6,15.36 22,12.27 22,8.5C22,5.41 19.58,3 16.5,3Z","#ff7f9f"],[/party/,"M14.53 1.45L13.45 2.53L15.05 4.13C15.27 4.38 15.38 4.67 15.38 5S15.27 5.64 15.05 5.86L11.5 9.47L12.5 10.55L16.13 6.94C16.66 6.35 16.92 5.7 16.92 5C16.92 4.3 16.66 3.64 16.13 3.05L14.53 1.45M10.55 3.47L9.47 4.55L10.08 5.11C10.3 5.33 10.41 5.63 10.41 6S10.3 6.67 10.08 6.89L9.47 7.45L10.55 8.53L11.11 7.92C11.64 7.33 11.91 6.69 11.91 6C11.91 5.28 11.64 4.63 11.11 4.03L10.55 3.47M21 5.06C20.31 5.06 19.67 5.33 19.08 5.86L13.45 11.5L14.53 12.5L20.11 6.94C20.36 6.69 20.66 6.56 21 6.56S21.64 6.69 21.89 6.94L22.5 7.55L23.53 6.47L22.97 5.86C22.38 5.33 21.72 5.06 21 5.06M7 8L2 22L16 17L7 8M19 11.06C18.3 11.06 17.66 11.33 17.06 11.86L15.47 13.45L16.55 14.53L18.14 12.94C18.39 12.69 18.67 12.56 19 12.56C19.33 12.56 19.63 12.69 19.88 12.94L21.5 14.53L22.55 13.5L20.95 11.86C20.36 11.33 19.7 11.06 19 11.06Z","#ff9a5c"],[/prayer|salah/,"M11.43 9.67C11.47 9.78 11.5 9.88 11.5 10V15.22C11.5 15.72 11.31 16.2 10.97 16.57L8.18 19.62L4.78 16.22L6 15L8.8 2.86C8.92 2.36 9.37 2 9.89 2C10.5 2 11 2.5 11 3.11V8.07C10.84 8.03 10.67 8 10.5 8C9.4 8 8.5 8.9 8.5 10V13C8.5 13.28 8.72 13.5 9 13.5S9.5 13.28 9.5 13V10C9.5 9.45 9.95 9 10.5 9C10.69 9 10.85 9.07 11 9.16C11.12 9.23 11.21 9.32 11.3 9.42C11.33 9.46 11.36 9.5 11.38 9.55C11.4 9.59 11.42 9.63 11.43 9.67M2 19L6 22L7.17 20.73L3.72 17.28L2 19M18 15L15.2 2.86C15.08 2.36 14.63 2 14.11 2C13.5 2 13 2.5 13 3.11V8.07C13.16 8.03 13.33 8 13.5 8C14.6 8 15.5 8.9 15.5 10V13C15.5 13.28 15.28 13.5 15 13.5S14.5 13.28 14.5 13V10C14.5 9.45 14.05 9 13.5 9C13.31 9 13.15 9.07 13 9.16C12.88 9.23 12.79 9.32 12.71 9.42C12.68 9.46 12.64 9.5 12.62 9.55C12.6 9.59 12.58 9.63 12.57 9.67C12.53 9.78 12.5 9.88 12.5 10V15.22C12.5 15.72 12.69 16.2 13.03 16.57L15.82 19.62L19.22 16.22L18 15M20.28 17.28L16.83 20.73L18 22L22 19L20.28 17.28Z","#8fd3a0"],[/breath|air|vent/,ri,"#8fd8ff"],[/shade|blind|curtain|cover/,"M3,2H21A1,1 0 0,1 22,3V5A1,1 0 0,1 21,6H20V13A1,1 0 0,1 19,14H13V16.17C14.17,16.58 15,17.69 15,19A3,3 0 0,1 12,22A3,3 0 0,1 9,19C9,17.69 9.83,16.58 11,16.17V14H5A1,1 0 0,1 4,13V6H3A1,1 0 0,1 2,5V3A1,1 0 0,1 3,2M12,18A1,1 0 0,0 11,19A1,1 0 0,0 12,20A1,1 0 0,0 13,19A1,1 0 0,0 12,18Z","#c9d2e6"],[/leav|away|exit/,"M13.34,8.17C12.41,8.17 11.65,7.4 11.65,6.47A1.69,1.69 0 0,1 13.34,4.78C14.28,4.78 15.04,5.54 15.04,6.47C15.04,7.4 14.28,8.17 13.34,8.17M10.3,19.93L4.37,18.75L4.71,17.05L8.86,17.9L10.21,11.04L8.69,11.64V14.5H7V10.54L11.4,8.67L12.07,8.59C12.67,8.59 13.17,8.93 13.5,9.44L14.36,10.79C15.04,12 16.39,12.82 18,12.82V14.5C16.14,14.5 14.44,13.67 13.34,12.4L12.84,14.94L14.61,16.63V23H12.92V17.9L11.14,16.21L10.3,19.93M21,23H19V3H6V16.11L4,15.69V1H21V23M6,23H4V19.78L6,20.2V23Z","#ffb07a"],[/night|sleep|bed/,ai,"#93a4ff"],[/normal|reset|restore/,cs,"#d5dbe8"]];let Cc=class extends dt{run(t){Pi(this.ctx.hass,t),this.fired=t,setTimeout(()=>this.fired=void 0,1400)}render(){const{config:t,hass:e,editing:s,t:i}=this.ctx,o=t.home.scenes.filter(t=>e.states[t]);if(!o.length&&!s)return K;const a="glass"===t.settings.theme;return this.toggleAttribute("glass",a),B`<div class="bar">
      ${o.map(t=>{e.states[t].attributes.icon;return B`<button class="scene ${this.fired===t?"fired":""}" @click=${()=>this.run(t)} title=${wi(e,t)}>
          ${(()=>{const e=a?(t=>kc.find(([e])=>e.test(t)))(t):void 0;return e?B`<span class="dot" style="--orb:${e[2]}">${Ki(e[1],18)}</span>`:B`<span class="dot">${Ki(ss,14)}</span>`})()}
          <span class="name">${wi(e,t)}</span>
          ${yi(t),K}
        </button>`})}
      ${s?B`<button class="gear" aria-label=${i("scene_buttons")} title=${i("scene_buttons")} @click=${()=>{var t;(t=this.ctx).showSheet({title:t.t("scenes"),render:t=>fo(t,t.t("scene_buttons"),t.config.home.scenes,go(t,["scene","script"]),e=>t.update(t=>t.home.scenes=e))})}}>
            ${Ki(o.length?te:os,18)}${o.length?K:B`<span class="name">${i("scene_buttons")}</span>`}
          </button>`:K}
    </div>`}};Cc.styles=[ao,r`
      :host {
        display: block;
        min-width: 0;
      }
      .bar {
        display: flex;
        gap: 6px;
        padding: 6px;
        max-width: 100%;
        overflow-x: auto;
        scrollbar-width: none;
        border-radius: 999px;
        background: var(--sn-glass);
        border: 1px solid var(--sn-glass-border);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        box-shadow: var(--sn-shadow), inset 0 1px 0 var(--sn-glass-hi);
      }
      .bar::-webkit-scrollbar {
        display: none;
      }
      .scene,
      .gear {
        flex: none;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: 42px;
        padding: 0 16px 0 5px;
        border-radius: 999px;
        border: 0;
        background: transparent;
        color: var(--sn-text);
        font-size: 14px;
        cursor: pointer;
        transition: background 0.2s ease, transform 0.15s ease;
      }
      .scene:hover {
        background: rgba(255, 255, 255, 0.1);
      }
      .scene:active {
        transform: scale(0.96);
      }
      .dot {
        display: grid;
        place-items: center;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.14);
        transition: background 0.3s ease, box-shadow 0.3s ease;
      }
      .scene.fired {
        background: color-mix(in srgb, var(--sn-accent) 25%, transparent);
      }
      .scene.fired .dot {
        background: var(--sn-accent);
        color: #1d1b30;
        box-shadow: 0 0 16px var(--sn-accent-glow);
      }
      :host([glass]) .bar {
        background: var(--sn-glass-fill);
        gap: 4px;
        padding: 7px;
      }
      :host([glass]) .scene {
        height: 48px;
        padding: 0 16px 0 6px;
        font-size: 14.5px;
      }
      :host([glass]) .dot {
        width: 36px;
        height: 36px;
        color: #10131c;
        background: radial-gradient(circle at 30% 25%, #fff 0%, var(--orb, #dfe6f5) 45%, color-mix(in srgb, var(--orb, #dfe6f5) 70%, #000) 100%);
        box-shadow: 0 6px 16px -6px var(--orb, rgba(255, 255, 255, 0.5)), inset 0 1px 0 rgba(255, 255, 255, 0.85), inset 0 -3px 6px rgba(0, 0, 0, 0.18);
      }
      :host([glass]) .scene.fired .dot {
        transform: scale(1.12);
        box-shadow: 0 0 22px var(--orb, var(--sn-accent-glow)), inset 0 1px 0 rgba(255, 255, 255, 0.9);
        background: radial-gradient(circle at 30% 25%, #fff 0%, var(--orb, #dfe6f5) 60%);
        color: #10131c;
      }
      :host([glass]) .dot {
        transition: transform 0.35s cubic-bezier(0.3, 1.6, 0.5, 1), box-shadow 0.3s ease;
      }
      .gear {
        padding: 0 12px;
        background: rgba(255, 255, 255, 0.08);
      }
      .name {
        white-space: nowrap;
      }
    `],_c([mt({attribute:!1})],Cc.prototype,"ctx",2),_c([ft()],Cc.prototype,"fired",2),Cc=_c([ht("sn-scene-bar")],Cc);const Hc=(t,e=[],s)=>B`<header class="page-head">
    <h1>${t}</h1>
    <div class="page-chips">${e.filter(Boolean).map(t=>B`<span class="page-chip">${t}</span>`)}</div>
    <div class="page-actions">${s??K}</div>
  </header>`,Vc=r`
  :host {
    display: block;
  }
  .page-head {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px 16px;
    margin-bottom: 20px;
    color: var(--sn-text-on-bg);
  }
  h1 {
    margin: 0;
    font-size: 34px;
    font-weight: 400;
    letter-spacing: -0.02em;
  }
  .page-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .page-chips {
    flex: 1;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .page-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 34px;
    padding: 0 14px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.16);
    border: 1px solid rgba(255, 255, 255, 0.25);
    backdrop-filter: var(--sn-blur);
    -webkit-backdrop-filter: var(--sn-blur);
    font-size: 13px;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(var(--min, 300px), 1fr));
    gap: 16px;
    align-items: start;
  }
  .section {
    margin: 26px 0 12px;
    font-size: 15px;
    font-weight: 500;
    color: var(--sn-text-on-bg-dim);
  }
  .card {
    padding: 18px 20px;
  }
  .action {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 42px;
    padding: 0 16px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.25);
    background: rgba(255, 255, 255, 0.16);
    color: var(--sn-text-on-bg);
    font-size: 14px;
    cursor: pointer;
    backdrop-filter: var(--sn-blur);
    -webkit-backdrop-filter: var(--sn-blur);
  }
  .action.primary {
    background: var(--sn-accent);
    color: #1d2a12;
    border-color: transparent;
  }
  .bar {
    position: relative;
    height: 8px;
    border-radius: 99px;
    background: rgba(255, 255, 255, 0.1);
    overflow: hidden;
  }
  .bar > span {
    position: absolute;
    inset-block: 0;
    inset-inline-start: 0;
    border-radius: 99px;
    background: var(--sn-accent);
  }
  @container (max-width: 600px) {
    h1 {
      font-size: 26px;
    }
  }
`;var Mc=Object.defineProperty,Lc=Object.getOwnPropertyDescriptor,Ac=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?Lc(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&Mc(e,s,a),a};let Sc=class extends dt{render(){const{hass:t,config:e,t:s,room:i,phone:o}=this.ctx,a=Xi(this.ctx,"rooms",Vi(t).map(t=>t.area_id)),n=Vi(t).filter(t=>a.includes(t.area_id)),r=Hc(s("rooms"),[],so(this.ctx,"rooms",e=>t.areas?.[e]?.name??e));return n.length?B`${r}<div class="layout ${o?"phone":""}">
      <div class="grid">
        ${n.map(a=>{const n=zi(t,a.area_id,e.rooms[a.area_id]);return eo(this.ctx,"rooms",a.area_id,B`<button class="glass room ${a.area_id!==i||o?"":"sel"}" @click=${()=>this.ctx.selectRoom(a.area_id)}>
            <span class="name">${n.name}</span>
            <span class="stats">
              ${void 0!==n.temperature?B`<span>${Ki(Rs,14)}${n.temperature.toFixed(1)}°</span>`:K}
              ${void 0!==n.humidity?B`<span>${Ki(ii,14)}${Math.round(n.humidity)}%</span>`:K}
              ${void 0!==n.occupied?B`<span class=${n.occupied?"occ":""}>${Ki(Lt,14)}${n.people??(n.occupied?"•":"0")}</span>`:K}
            </span>
            <span class="foot">
              <span>${s("devices_count",{n:n.nodes.length})}</span>
              ${n.activeNodes?B`<span class="on">${s("devices_on",{n:n.activeNodes})}</span>`:K}
            </span>
          </button>`)})}
      </div>
      ${o?K:B`<sn-room-panel .ctx=${this.ctx} .area=${i}></sn-room-panel>`}
    </div>`:B`${r}<div class="glass"><div class="empty">${s("no_rooms")}</div></div>`}};Sc.styles=[ao,Vc,r`
      :host {
        display: flex;
        flex-direction: column;
        height: 100%;
      }
      .layout {
        flex: 1;
        display: grid;
        grid-template-columns: 1fr minmax(340px, 400px);
        gap: 20px;
        height: 100%;
        min-height: 0;
      }
      .layout.phone {
        display: block;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
        gap: 16px;
        align-content: start;
        overflow: auto;
        padding: 2px;
      }
      .phone .grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 12px;
      }
      sn-room-panel {
        min-height: 0;
      }
      .room {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-height: 150px;
        padding: 18px;
        text-align: start;
        cursor: pointer;
        font: inherit;
        transition: transform 0.15s ease, background 0.2s ease;
      }
      .room:active {
        transform: scale(0.98);
      }
      .room.sel {
        background: var(--sn-glass-strong);
        border-color: rgba(181, 220, 143, 0.6);
      }
      .name {
        font-size: 18px;
      }
      .stats {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        font-size: 13px;
        color: var(--sn-text-dim);
      }
      .stats span {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .stats .occ {
        color: var(--sn-accent);
      }
      .foot {
        margin-top: auto;
        display: flex;
        justify-content: space-between;
        font-size: 12px;
        color: var(--sn-text-faint);
      }
      .foot .on {
        color: var(--sn-accent);
      }
    `],Ac([mt({attribute:!1})],Sc.prototype,"ctx",2),Sc=Ac([ht("sn-rooms-page")],Sc);var zc=Object.defineProperty,Pc=Object.getOwnPropertyDescriptor,Oc=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?Pc(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&zc(e,s,a),a};let Ec=class extends dt{render(){const{hass:t,t:e}=this.ctx,s=Xi(this.ctx,"climate",ji(t,"climate")),i=Xi(this.ctx,"climate",ji(t,"fan")),o=s.filter(e=>"off"!==t.states[e].state);return B`
      ${Hc(e("climate"),[e("n_running",{n:o.length})],B`${o.length?B`<button class="action" @click=${()=>t.callService("climate","turn_off",{entity_id:o})}>
            ${Ki(as,18)}${e("all_ac_off")}
          </button>`:K}${so(this.ctx,"climate")}`)}
      ${s.length?B`<div class="grid" style="--min: 340px">
            ${s.map(e=>eo(this.ctx,"climate",e,B`<div class="wrap">
                ${Ti(t,e)?B`<span class="area">${Ti(t,e)}</span>`:K}
                <sn-climate-card .ctx=${this.ctx} .entity=${e}></sn-climate-card>
              </div>`))}
          </div>`:B`<div class="glass"><div class="empty">${e("not_configured")}</div></div>`}
      ${i.length?B`<div class="section">${e("fans")}</div>
            <div class="grid" style="--min: 200px">
              ${i.map(s=>{const i=t.states[s],o=_i(i);return eo(this.ctx,"climate",s,B`<div class="glass card fan ${o?"on":""}">
                  <span class="spin">${Ki(me,30)}</span>
                  <span class="name">${wi(t,s)}<small>${"number"==typeof i.attributes.percentage&&o?`${i.attributes.percentage}%`:e(o?"on":"off")}</small></span>
                  <button class="switch" ?on=${o} aria-pressed=${o} @click=${()=>Pi(t,s)}></button>
                </div>`)})}
            </div>`:K}
    `}};Ec.styles=[ao,Vc,r`
      .wrap {
        position: relative;
      }
      .area {
        position: absolute;
        top: 24px;
        inset-inline-end: 22px;
        z-index: 1;
        font-size: 12px;
        color: var(--sn-text-dim);
      }
      .fan {
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .fan .name {
        flex: 1;
        display: grid;
        font-size: 14px;
      }
      .fan small {
        color: var(--sn-text-dim);
        font-size: 12px;
      }
      .fan .spin {
        color: var(--sn-text-dim);
      }
      .fan.on .spin {
        color: var(--sn-accent);
        animation: spin 1.6s linear infinite;
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
    `],Oc([mt({attribute:!1})],Ec.prototype,"ctx",2),Ec=Oc([ht("sn-climate-page")],Ec);var jc=Object.defineProperty,Tc=Object.getOwnPropertyDescriptor,Fc=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?Tc(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&jc(e,s,a),a};let Zc=class extends dt{tile(t){const{hass:e}=this.ctx,s=e.states[t],i=_i(s),o=i&&"number"==typeof s.attributes.brightness?Math.round(s.attributes.brightness/255*100):i?100:0,a=s.attributes.rgb_color;return B`<button
      class="glass light ${i?"on":""}"
      style=${i&&a?`--glow: rgb(${a.join(",")})`:""}
      @click=${()=>Pi(e,t)}
      @pointerdown=${e=>_o(t,s)&&yo(e,()=>this.ctx.openLevel(t))}
      @contextmenu=${wo}
    >
      <span class="bulb">${Ki(Yi(t,s),26)}</span>
      <span class="name">${wi(e,t)}</span>
      <span class="pct">${i?`${o}%`:this.ctx.t("off")}</span>
      <span class="bar"><span style="width:${o}%"></span></span>
    </button>`}render(){const{hass:t,t:e}=this.ctx,s=Xi(this.ctx,"lights",ji(t,"light")),i=s.filter(e=>_i(t.states[e])),o=Vi(t).map(e=>({name:e.name,ids:s.filter(s=>Mi(t,s)===e.area_id)})).filter(t=>t.ids.length),a=s.filter(e=>!Mi(t,e));return a.length&&o.push({name:e("other"),ids:a}),B`
      ${Hc(e("lights"),[e("n_lights_on",{n:i.length})],B`${i.length?B`<button class="action" @click=${()=>t.callService("light","turn_off",{entity_id:i})}>
            ${Ki("M20.84 22.73L18.09 20C18.06 20 18.03 20 18 20H16.83C16.94 19.68 17 19.34 17 19V18.89L14.75 16.64C14.57 16.86 14.31 17 14 17H10C9.45 17 9 16.55 9 16V14C7.4 12.8 6.74 10.84 7.12 9L5.5 7.4C5.18 8.23 5 9.11 5 10C5 11.83 5.72 13.58 7 14.88V17H5C4.45 17 4 16.55 4 16V14.45C2.86 13.79 2.12 12.62 2 11.31C1.85 9.27 3.25 7.5 5.2 7.09L1.11 3L2.39 1.73L22.11 21.46L20.84 22.73M15 6C13.22 4.67 10.86 4.72 9.13 5.93L16.08 12.88C17.63 10.67 17.17 7.63 15 6M19.79 16.59C19.91 16.42 20 16.22 20 16V14.45C21.91 13.34 22.57 10.9 21.46 9C20.8 7.85 19.63 7.11 18.32 7C18.77 7.94 19 8.96 19 10C19 11.57 18.47 13.09 17.5 14.31L19.79 16.59M10 19C10 19.55 10.45 20 11 20H13C13.55 20 14 19.55 14 19V18H10V19M7 18H5V19C5 19.55 5.45 20 6 20H7.17C7.06 19.68 7 19.34 7 19V18Z",18)}${e("all_off")}
          </button>`:K}${so(this.ctx,"lights")}`)}
      ${s.length?o.map(t=>B`<div class="section">${t.name}</div><div class="grid" style="--min: 150px">${t.ids.map(t=>eo(this.ctx,"lights",t,this.tile(t)))}</div>`):B`<div class="glass"><div class="empty">${e("not_configured")}</div></div>`}
    `}};Zc.styles=[ao,Vc,r`
      .section:first-of-type {
        margin-top: 0;
      }
      .light {
        display: grid;
        gap: 8px;
        padding: 16px;
        text-align: start;
        font: inherit;
        cursor: pointer;
        -webkit-touch-callout: none;
        user-select: none;
        transition: transform 0.15s ease, background 0.2s ease;
      }
      .light:active {
        transform: scale(0.97);
      }
      .bulb {
        display: grid;
        place-items: center;
        width: 46px;
        height: 46px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.08);
        color: var(--sn-text-dim);
      }
      .light.on {
        background: var(--sn-glass-strong);
      }
      .light.on .bulb {
        background: var(--glow, #f6e7b8);
        color: #2a2416;
        box-shadow: 0 0 22px var(--glow, rgba(246, 231, 184, 0.7));
      }
      .name {
        font-size: 14px;
        margin-top: 4px;
      }
      .pct {
        font-size: 12px;
        color: var(--sn-text-dim);
      }
    `],Fc([mt({attribute:!1})],Zc.prototype,"ctx",2),Zc=Fc([ht("sn-lights-page")],Zc);var Dc=Object.defineProperty,Rc=Object.getOwnPropertyDescriptor,Ic=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?Rc(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&Dc(e,s,a),a};let Nc=class extends dt{render(){const{hass:t,t:e}=this.ctx,s=Xi(this.ctx,"robot",[...ji(t,"vacuum"),...ji(t,"lawn_mower")]);return B`
      ${Hc(e("robot"),[],so(this.ctx,"robot"))}
      ${s.length?B`<div class="grid" style="grid-template-columns: minmax(0, 1fr)">
            ${s.map(t=>eo(this.ctx,"robot",t,B`<sn-robot-card .ctx=${this.ctx} .entity=${t}></sn-robot-card>`))}
          </div>`:B`<div class="glass"><div class="empty">${e("not_configured")}</div></div>`}
    `}};Nc.styles=[ao,Vc,r``],Ic([mt({attribute:!1})],Nc.prototype,"ctx",2),Nc=Ic([ht("sn-robot-page")],Nc);var Wc=Object.defineProperty,Bc=Object.getOwnPropertyDescriptor,Uc=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?Bc(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&Wc(e,s,a),a};let qc=class extends dt{battery(t){const{hass:e}=this.ctx,s=e.states[t],i=[].concat(s.attributes.source??[],s.attributes.device_trackers??[]);for(const o of i){const t=e.states[o]?.attributes.battery_level;if("number"==typeof t)return t;const s=Fi(e,o).find(t=>"battery"===e.states[t]?.attributes.device_class&&t.startsWith("sensor.")),i=s?Ci(e.states[s]):void 0;if(void 0!==i)return i}}person(t){const{hass:e,t:s,lang:i}=this.ctx,o=e.states[t],a="home"===o.state,n=a?s("home_state"):"not_home"===o.state?s("away"):o.state,r=o.attributes.entity_picture,l=wi(e,t),c=this.battery(t);return B`<button class="glass person ${a?"home":""}" @click=${()=>this.ctx.openEntity(t)}>
      <span class="avatar">
        ${r?B`<img src=${r} alt="" />`:B`<span class="initials">${l.slice(0,1).toUpperCase()}</span>`}
        <span class="dot"></span>
      </span>
      <span class="name">${l}</span>
      <span class="where">${Ki(a?ze:qe,15)}${n}</span>
      <span class="meta">
        <span>${Zi(o.last_changed,i)}</span>
        ${void 0!==c?B`<span class=${c<20?"low":""}>${Ki(Tt,14)}${Math.round(c)}%</span>`:K}
      </span>
    </button>`}render(){const{hass:t,t:e}=this.ctx,s=Xi(this.ctx,"family",ji(t,"person")),i=s.filter(e=>"home"===t.states[e].state).length;return B`
      ${Hc(e("family"),[e("at_home",{n:i})],so(this.ctx,"family"))}
      ${s.length?B`<div class="grid" style="--min: 150px">${s.map(t=>eo(this.ctx,"family",t,this.person(t)))}</div>`:B`<div class="glass"><div class="empty">${e("not_configured")}</div></div>`}
    `}};qc.styles=[ao,Vc,r`
      .person {
        display: grid;
        justify-items: center;
        gap: 8px;
        padding: 24px 16px 18px;
        font: inherit;
        cursor: pointer;
        text-align: center;
      }
      .avatar {
        position: relative;
        width: 92px;
        height: 92px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.1);
        border: 2px solid rgba(255, 255, 255, 0.2);
      }
      .person.home .avatar {
        border-color: var(--sn-accent);
        box-shadow: 0 0 22px var(--sn-accent-glow);
      }
      .avatar img {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        object-fit: cover;
      }
      .initials {
        display: grid;
        place-items: center;
        height: 100%;
        font-size: 34px;
        font-weight: 300;
      }
      .dot {
        position: absolute;
        bottom: 4px;
        inset-inline-end: 4px;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: #8d867f;
        border: 3px solid var(--sn-glass-strong);
      }
      .person.home .dot {
        background: var(--sn-accent);
      }
      .name {
        margin-top: 6px;
        font-size: 18px;
      }
      .where {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-size: 13px;
        color: var(--sn-text-dim);
        text-transform: capitalize;
      }
      .person.home .where {
        color: var(--sn-accent);
      }
      .meta {
        display: flex;
        gap: 12px;
        font-size: 12px;
        color: var(--sn-text-faint);
      }
      .meta span {
        display: inline-flex;
        align-items: center;
        gap: 3px;
      }
      .meta .low {
        color: #f2a487;
      }
    `],Uc([mt({attribute:!1})],qc.prototype,"ctx",2),qc=Uc([ht("sn-family-page")],qc);const Kc=t=>/^(?:[01]\d|2[0-3]):00$/.test(t)?Number(t.slice(0,2)):"24:00"===t?24:NaN;function Yc(t){if(!Array.isArray(t)||t.length>24)return!1;const e=new Set;for(const s of t){if(!s||"string"!=typeof s.start||"string"!=typeof s.end||"number"!=typeof s.rate||!Number.isFinite(s.rate)||s.rate<0)return!1;const t=Kc(s.start),i=Kc(s.end);if(!Number.isFinite(t)||!Number.isFinite(i)||24===t||t===i)return!1;const o=(i-t+24)%24||24;for(let s=0;s<o;s++){const i=(t+s)%24;if(e.has(i))return!1;e.add(i)}}return!0}function Gc(t,e,s=[]){if(!Yc(s))return;const i=t.getHours(),o=s.find(t=>{const e=Kc(t.start),s=Kc(t.end);return e<s?i>=e&&i<s:i>=e||i<s}),a=o?.rate??e;return"number"==typeof a&&Number.isFinite(a)&&a>=0?a:void 0}function Xc(t){return"number"==typeof t?t<1e12?1e3*t:t:Date.parse(t)}function Qc(t,e,s=[]){const i=new Set;let o=0,a=0,n=0,r=!1;for(const l of t){const t=Xc(l.start),c=l.change;if(!Number.isFinite(t)||i.has(t)||"number"!=typeof c||!Number.isFinite(c)||c<0)continue;i.add(t),o+=c,n++;const d=Gc(new Date(t),e,s);void 0===d?r=!0:a+=c*d}return{energy:n?o:void 0,cost:n&&!r?a:void 0,points:n,missingRate:r}}function Jc(t,e){const s=t.entities?.[e];return s?.area_id??(s?.device_id?t.devices?.[s.device_id]?.area_id:void 0)??void 0}function td(t,e=[]){const s=new Set,i=new Set(e.map(e=>t.entities?.[e]?.device_id).filter(Boolean));return Object.values(t.states).filter(o=>{if(e.includes(o.entity_id)||"energy"!==o.attributes.device_class||!["total","total_increasing"].includes(o.attributes.state_class)||!["kWh","Wh"].includes(o.attributes.unit_of_measurement))return!1;const a=t.entities?.[o.entity_id]?.device_id;return!(!a||i.has(a)||s.has(a))&&(s.add(a),!0)}).map(t=>t.entity_id).slice(0,40)}function ed(t,e,s=Date.now()){const i=(s-Date.parse(t))/6e4;return Number.isFinite(i)&&i>=Math.max(1,e)?Math.floor(i):void 0}function sd(t,e){if(!t.usage_entity||!("number"==typeof t.usage_interval&&t.usage_interval>0))return;const s=e.states[t.usage_entity];if(!s||["unknown","unavailable",""].includes(s.state))return;const i=Number(s.state),o=t.usage_baseline;return!Number.isFinite(i)||"number"!=typeof o||!Number.isFinite(o)||i<o?void 0:{current:i,used:i-o,due:i-o>=t.usage_interval,unit:String(s.attributes.unit_of_measurement??"")}}const id=t=>!!t&&"object"==typeof t&&!Array.isArray(t);function od(t){const e=[];if(!id(t)||1!==t.version)return["version"];for(const o of["settings","hero","rooms","home","plan"])id(t[o])||e.push(o);if(id(t.settings)&&(void 0===t.settings.language||["auto","ar","en"].includes(t.settings.language)||e.push("language"),void 0===t.settings.theme||["auto","light","dark","purple"].includes(t.settings.theme)||e.push("theme")),!id(t.plan)||!Array.isArray(t.plan.floors)||t.plan.floors.length>50)return[...e,"floors"];const s=t=>"number"==typeof t&&Number.isFinite(t)&&Math.abs(t)<=1e5;if(void 0===t.plan.devices||id(t.plan.devices))for(const o of Object.values(t.plan.devices??{}))id(o)&&"string"==typeof o.floor&&s(o.x)&&s(o.y)||e.push("device_position");else e.push("devices");const i=new Set;for(const o of t.plan.floors)if(id(o)&&"string"==typeof o.id&&Array.isArray(o.rooms)){i.has(o.id)&&e.push("duplicate_floor"),i.add(o.id);for(const t of["rooms","furniture","walls","doors"]){void 0!==o[t]&&(!Array.isArray(o[t])||o[t].length>2e3)&&e.push(t);const s=new Set;for(const i of Array.isArray(o[t])?o[t]:[])id(i)&&"string"==typeof i.id&&i.id&&!s.has(i.id)?s.add(i.id):e.push("duplicate_item")}for(const t of o.rooms)(!id(t)||"string"!=typeof t.id||!["x","y","w","h"].every(e=>s(t[e]))||t.w<=0||t.h<=0||void 0!==t.pts&&(!Array.isArray(t.pts)||t.pts.length<3||t.pts.some(t=>!id(t)||!s(t.x)||!s(t.y))))&&e.push("room");for(const t of Array.isArray(o.furniture)?o.furniture:[])id(t)&&"string"==typeof t.id&&"string"==typeof t.type&&s(t.x)&&s(t.y)&&(void 0===t.rot||s(t.rot))||e.push("furniture");for(const t of Array.isArray(o.walls)?o.walls:[])id(t)&&"string"==typeof t.id&&["x1","y1","x2","y2"].every(e=>s(t[e]))||e.push("wall");for(const t of Array.isArray(o.doors)?o.doors:[])id(t)&&"string"==typeof t.id&&s(t.width)&&!(t.width<=0)&&(void 0!==t.x?s(t.x)&&s(t.y):["h","v"].includes(t.axis)&&s(t.line)&&s(t.at))||e.push("door")}else e.push("floor");return[...new Set(e)]}function ad(t){return{floors:t.plan.floors.length,rooms:t.plan.floors.reduce((t,e)=>t+e.rooms.length,0),furniture:t.plan.floors.reduce((t,e)=>t+(e.furniture?.length??0),0),favorites:t.home.devices.length}}function nd(t,e){const s=new Set,i=t=>{"string"==typeof t&&/^[a-z_]+\.[a-z0-9_]+$/.test(t)&&!Object.prototype.hasOwnProperty.call(e,t)&&s.add(t)},o=t=>t?.forEach(i),a=t.home;[a?.energy,a?.solar_power,a?.solar_energy,a?.weather,a?.climate,a?.humidity].forEach(i),o(a?.devices),o(a?.scenes),t.hero?.pins?.forEach(t=>i(t.entity)),Object.values(t.rooms??{}).forEach(t=>{[t.occupancy,t.climate,t.temperature,t.humidity].forEach(i),o(t.hidden)}),Object.keys(t.plan?.devices??{}).forEach(i),o(t.plan?.hidden),t.plan?.floors?.forEach(t=>t.furniture?.forEach(t=>{i(t.entity),i(t.source)})),[t.door?.doorbell,t.door?.camera,t.door?.open].forEach(i);const n=t.experience;return i(n?.power_entity),o(n?.critical_entities),n?.maintenance?.forEach(t=>{i(t.entity),i(t.usage_entity)}),[n?.quick_scenes?.leave,n?.quick_scenes?.sleep].forEach(i),Object.keys(t.names??{}).forEach(i),Object.keys(t.aliases??{}).forEach(i),Object.keys(t.robots??{}).forEach(i),Object.values(t.pages??{}).forEach(t=>o(t.hidden)),Object.values(t.access?.users??{}).forEach(t=>o(t.entities)),[...s].sort()}var rd=Object.defineProperty,ld=Object.getOwnPropertyDescriptor,cd=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?ld(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&rd(e,s,a),a};const dd=t=>`${t.getFullYear()}-${t.getMonth()}-${t.getDate()}`;let pd=class extends dt{constructor(){super(...arguments),this.requestVersion=0,this.loading=!1,this.statisticsError=!1,this.hourlyError=!1}connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>this.refresh(!0),6e5)}disconnectedCallback(){clearInterval(this.timer),this.requestVersion++,super.disconnectedCallback()}updated(){this.refresh(!1)}async refresh(t){const{energy:e,solar_energy:s}=this.ctx.config.home,i=td(this.ctx.hass,[e,s].filter(Boolean)),o=[...new Set([e,s,...i].filter(Boolean))],a=o.join()+dd(new Date);if(!o.length)return this.days=void 0,this.hours=void 0,void(this.loadedFor=void 0);if(!t&&a===this.loadedFor)return;this.loadedFor=a;const n=++this.requestVersion;this.loading=!0,this.statisticsError=!1,this.hourlyError=!1;const r=new Date,l=new Date(r.getFullYear(),r.getMonth()-1,1);try{const t=await async function(t,e,s){const i=await t.hass.callWS({type:"recorder/statistics_during_period",start_time:s.toISOString(),end_time:(new Date).toISOString(),statistic_ids:e,period:"day",types:["change"],units:{energy:"kWh"}}),o={};for(const a of e){const t=new Map;for(const e of i[a]??[]){const s=Xc(e.start);if(!Number.isFinite(s)||"number"!=typeof e.change||!Number.isFinite(e.change))continue;const i=dd(new Date(s));t.set(i,(t.get(i)??0)+e.change)}o[a]=t}return o}(this.ctx,o,l);n===this.requestVersion&&this.isConnected&&(this.days=t);const s=new Date(r.getFullYear(),r.getMonth(),1),a=new Date(r);a.setDate(r.getDate()-7),a.setHours(0,0,0,0);try{const t=await this.ctx.hass.callWS({type:"recorder/statistics_during_period",start_time:new Date(Math.min(s.getTime(),a.getTime())).toISOString(),end_time:r.toISOString(),statistic_ids:[...new Set([e,...i].filter(Boolean))],period:"hour",types:["change"],units:{energy:"kWh"}});n===this.requestVersion&&this.isConnected&&(this.hours=t)}catch{n===this.requestVersion&&this.isConnected&&(this.hours=void 0,this.hourlyError=!0)}}catch{n===this.requestVersion&&this.isConnected&&(this.days=void 0,this.hours=void 0,this.statisticsError=!0)}finally{n===this.requestVersion&&this.isConnected&&(this.loading=!1)}}text(t,e){return"ar"===this.ctx.lang?t:e}render(){const{hass:t,t:e,config:s,lang:i}=this.ctx,{energy:o,solar_energy:a,solar_power:n}=s.home,r=o?this.days?.[o]:void 0,l=a?this.days?.[a]:void 0,c=new Date,d=t=>{const e=new Date(c);return e.setDate(e.getDate()-t),e},p=(t,e)=>t?.get(dd(e)),h=Array.from({length:c.getDate()},(t,e)=>new Date(c.getFullYear(),c.getMonth(),e+1)),u=h.map(t=>p(r,t)).filter(t=>void 0!==t),g=u.length?u.reduce((t,e)=>t+e,0):void 0,m=u.length===h.length,f=new Date(c.getFullYear(),c.getMonth(),0).getDate(),b=Math.min(c.getDate()-1,f),x=Array.from({length:b},(t,e)=>p(r,new Date(c.getFullYear(),c.getMonth(),e+1))),v=Array.from({length:b},(t,e)=>p(r,new Date(c.getFullYear(),c.getMonth()-1,e+1))),y=b>0&&x.every(t=>void 0!==t)&&v.every(t=>void 0!==t),$=x.reduce((t,e)=>t+(e??0),0),w=v.reduce((t,e)=>t+(e??0),0),_=y&&w>0?($-w)/w*100:void 0,k=s.experience??{},C="number"==typeof k.tariff&&Number.isFinite(k.tariff)&&k.tariff>=0?k.tariff:void 0,H=k.currency?.trim()||this.text("عملة","currency"),V=k.power_entity,M=V?Hi(t.states[V]):void 0,L="number"==typeof k.monthly_budget&&k.monthly_budget>0?k.monthly_budget:void 0,A=new Date(c.getFullYear(),c.getMonth(),1).getTime(),S=t=>t.filter(t=>Xc(t.start)>=A),z=o&&this.hours?.[o]?Qc(S(this.hours[o]),C,k.tariff_schedule):void 0,P=Gc(c,C,k.tariff_schedule),O=k.tariff_schedule?.length?z?.cost:z?.cost??(void 0!==g&&void 0!==C?g*C:void 0),E=function(t,e=new Date){const s=new Map,i=new Set,o=new Set;for(const n of t){const t=Xc(n.start),a=new Date(t),r=n.change;if(!Number.isFinite(t)||a.getHours()>=6||0!==a.getMinutes()||t+36e5>e.getTime()||"number"!=typeof r||!Number.isFinite(r)||r<0)continue;const l=`${a.getFullYear()}-${a.getMonth()}-${a.getDate()}`;if(o.has(t))continue;o.add(t);const c=s.get(l)??new Map;c.has(a.getHours())&&i.add(l),c.set(a.getHours(),r),s.set(l,c)}const a=[...s.entries()].filter(([t,e])=>!i.has(t)&&6===e.size&&[0,1,2,3,4,5].every(t=>e.has(t))).map(([,t])=>t);return{nights:a.length,averageKw:a.length?a.reduce((t,e)=>t+[...e.values()].reduce((t,e)=>t+e,0),0)/(6*a.length):void 0}}(o?this.hours?.[o]??[]:[],c),j=td(t,[o,a].filter(Boolean)).map(e=>({id:e,area:Jc(t,e),...Qc(S(this.hours?.[e]??[]),C,k.tariff_schedule)})).filter(t=>void 0!==t.energy).sort((t,e)=>(e.cost??e.energy??0)-(t.cost??t.energy??0)),T=new Map;for(const B of j){const t=B.area||"",e=T.get(t);T.set(t,{energy:(e?.energy??0)+B.energy,cost:void 0===B.cost||e&&void 0===e.cost?void 0:(e?.cost??0)+B.cost,devices:(e?.devices??0)+1})}const F=void 0!==O&&L?O/L*100:void 0,Z="number"==typeof k.power_alert_kw&&k.power_alert_kw>0?k.power_alert_kw:void 0,D=void 0!==M&&void 0!==Z&&M>Z,R=Array.from({length:7},(t,e)=>d(6-e)),I=Math.max(.1,...R.map(t=>(p(r,t)??0)+(p(l,t)??0))),N=t=>void 0===t?"–":t.toFixed(1),W=Xi(this.ctx,"energy",ji(t,"sensor")).filter(e=>"power"===t.states[e].attributes.device_class&&e!==n).map(e=>({id:e,kw:Hi(t.states[e])??0})).filter(t=>t.kw>.001).sort((t,e)=>e.kw-t.kw).slice(0,8),U=W[0]?.kw??1,q=n?Hi(t.states[n]):void 0;return o?B`
      ${Hc(e("energy"),[void 0!==q?B`${Ki(As,16)}${e("eco_solar",{kw:q.toFixed(1)})}`:void 0],so(this.ctx,"energy"))}
      ${this.loading?B`<p class="status-note" role="status">${this.text("عم نقرأ إحصائيات الطاقة المسجلة…","Loading recorded energy statistics…")}</p>`:K}
      ${this.statisticsError?B`<div class="glass energy-note" role="status">${this.text("تعذّر قراءة إحصائيات Home Assistant. تأكد من تفعيل Recorder وإحصائيات عداد الطاقة.","Home Assistant statistics could not be read. Check Recorder and the energy meter statistics.")}<button class="pill" @click=${()=>this.refresh(!0)}>${this.text("إعادة المحاولة","Retry")}</button></div>`:K}
      ${D?B`<div class="glass energy-alert" role="alert">${this.text("الاستهلاك اللحظي أعلى من الحد المحدد","Current power exceeds your configured limit")}: ${M.toFixed(2)} kW / ${Z.toFixed(2)} kW</div>`:K}
      <div class="stats">
        <div class="glass stat"><span>${e("today")}</span><b>${N(p(r,c))}<small>kWh</small></b></div>
        <div class="glass stat"><span>${e("yesterday")}</span><b>${N(p(r,d(1)))}<small>kWh</small></b></div>
        <div class="glass stat"><span>${e("this_month")}</span><b>${N(g)}<small>kWh</small></b></div>
        <div class="glass stat"><span>${this.text("القدرة الآن","Power now")}</span><b>${N(M)}<small>kW</small></b>${V?void 0===M?B`<small>${this.text("حساس القدرة غير متاح","Power sensor unavailable")}</small>`:K:B`<small>${this.text("اختار حساس القدرة من الإعدادات","Choose a power sensor in settings")}</small>`}</div>
        <div class="glass stat"><span>${this.text("تكلفة تقديرية حسب الاستهلاك الحالي","Estimated cost at the current rate")}</span><b>${void 0!==M&&void 0!==P?(Math.max(0,M)*P).toFixed(2):"–"}<small>${H}/${this.text("ساعة","hour")}</small></b>${void 0===P?B`<small>${this.text("أدخل تعرفة kWh في الإعدادات","Set your kWh tariff in settings")}</small>`:K}</div>
        <div class="glass stat"><span>${this.text("تكلفة الاستهلاك المسجل هذا الشهر","Recorded month-to-date cost")}</span><b>${void 0===O?"–":O.toFixed(2)}<small>${H}</small></b>${m||void 0===g?K:B`<small>${this.text("بعض الأيام بدون بيانات؛ الإجمالي غير مكتمل","Some days have no data; this total is incomplete")}</small>`}</div>
        ${a?B`<div class="glass stat sun"><span>${e("solar_today")}</span><b>${N(p(l,c))}<small>kWh</small></b></div>`:K}
      </div>
      <div class="energy-insights">
        <div class="glass card"><h3>${this.text("مقارنة الشهر الماضي","Previous-month comparison")}</h3>${void 0===_?B`<p>${this.text("نحتاج بيانات كاملة للأيام المقابلة حتى نعرض مقارنة دقيقة.","Complete data for matching days is needed for an accurate comparison.")}</p>`:B`<b class="comparison">${_>0?"+":""}${_.toFixed(1)}%</b><p>${this.text(`مقارنة أول ${b} أيام مكتملة من الشهرين؛ اليوم الحالي مستثنى.`,`Comparing the first ${b} completed days in each month; today is excluded.`)}</p>`}</div>
        <div class="glass card"><h3>${this.text("ميزانية الطاقة الشهرية","Monthly energy budget")}</h3>${void 0===F?B`<p>${this.text("حدد التعرفة والميزانية وعدّاد الطاقة من الإعدادات لعرض التقدم.","Set your tariff, budget and energy meter in settings to track progress.")}</p>`:B`<div class="budget-head"><b>${O.toFixed(2)} / ${L.toFixed(2)} ${H}</b><span>${F.toFixed(0)}%</span></div><progress max="100" .value=${Math.min(100,Math.max(0,F))} aria-label=${this.text("نسبة استهلاك الميزانية","Budget used")}></progress><p>${m?F>100?this.text("تجاوزت الميزانية المحددة.","Your configured budget has been exceeded."):this.text("تقدير حسب التعرفة المدخلة؛ لا يشمل الرسوم والضرائب.","Estimate from your entered tariff; excludes fixed fees and taxes."):this.text("التقدم مبني على الأيام المتاحة فقط.","Progress is based only on days with data.")}</p>`}</div>
      </div>
      ${this.ctx.isAdmin?B`<button class="pill configure" @click=${()=>ea(this.ctx)}>${Ki(te,16)}${this.text("إعدادات الطاقة والتكلفة","Energy and cost settings")}</button>`:K}
      ${void 0!==F&&F>100?B`<div class="glass energy-alert" role="alert">${this.text("تجاوزت تكلفة الاستهلاك المسجل الميزانية.","Recorded consumption cost exceeds your budget.")} <a href="#recorded-device-costs">${this.text("راجع الأجهزة والغرف الأعلى استهلاكًا","Review device and room consumers")}</a></div>`:K}
      <div class="glass card" id="recorded-device-costs"><h3>${this.text("تكلفة الأجهزة والغرف المسجلة","Recorded device and room costs")}</h3><p class="status-note">${this.text("تقدير للقراءات المتاحة فقط، حتى ٤٠ عداد جهاز مسجّل. لا نجمع حساسات متعددة لنفس الجهاز، ولا تمثل هذه القائمة مجموع عداد البيت. حدود التسجيل والأجهزة غير المزودة بعدادات تجعل البيانات جزئية.","Estimate for available readings only, up to 40 registered device meters. Multiple meters on one device are not added together. This list is not the whole-home total; recorder gaps and devices without meters make it partial.")}</p>${j.length?B`<div class="cost-grid"><div><h4>${this.text("حسب الجهاز","By device")}</h4>${j.map(e=>B`<div class="cost-row"><button class="pill" @click=${()=>this.ctx.openEntity(e.id)}>${wi(t,e.id)}</button><span>${e.energy.toFixed(2)} kWh · ${void 0===e.cost?"–":e.cost.toFixed(2)} ${H}</span></div>`)}</div><div><h4>${this.text("حسب الغرفة","By room")}</h4>${[...T].map(([e,i])=>B`<div class="cost-row"><span>${e?s.rooms[e]?.name||t.areas?.[e]?.name||e:this.text("بدون غرفة","No area")} · ${i.devices}</span><span>${i.energy.toFixed(2)} kWh · ${void 0===i.cost?"–":i.cost.toFixed(2)} ${H}</span></div>`)}</div></div>`:B`<p>${this.text("لا توجد إحصائيات ساعة مسجلة لعدادات أجهزة مرتبطة. أضف عدادات طاقة للأجهزة وفعّل Recorder؛ لا نستنتج استهلاك الشهر من القدرة الحالية.","No hourly statistics for registered device meters. Add device energy meters and enable Recorder; monthly consumption is never inferred from current power.")}</p>`}</div>
      <div class="glass card"><h3>${this.text("الاستهلاك الأساسي ليلًا","Overnight baseline")}</h3>${void 0===E.averageKw?B`<p>${this.text("نحتاج ليلة كاملة مسجلة بين 00:00 و06:00. ما زالت البيانات غير كافية.","A complete recorded 00:00–06:00 night is required; there is not enough data yet.")}</p>`:B`<b class="comparison">${(1e3*E.averageKw).toFixed(0)} W</b><p>${this.text(`متوسط القدرة خلال ${E.nights} ليالٍ مكتملة حسب توقيت الشاشة. هذا خط أساس تقديري وليس إثبات هدر أو استهلاك جهاز محدد.`,`Average demand over ${E.nights} complete nights in this screen’s time zone. This is an estimated baseline, not proof of waste or a specific device’s usage.`)}</p>`}${this.hourlyError?B`<p class="status-note">${this.text("تعذّر تحميل إحصائيات الساعة. جرّب إعادة التحميل وتحقق من Recorder.","Hourly statistics could not be loaded. Retry and check Recorder.")}</p>`:K}</div>
      <div class="cols">
        <sn-energy-card .ctx=${this.ctx}></sn-energy-card>
        <div class="glass card week">
          <h3>${e("last_7_days")}</h3>
          <div class="bars">
            ${R.map(t=>{const e=p(r,t),s=p(l,t),o=e??0,a=s??0;return B`<div class="col">
                <span class="v">${void 0!==e||void 0!==s?(o+a).toFixed(0):"–"}</span>
                <div class="stack" style="height:${(o+a)/I*100}%">
                  ${a?B`<span class="s" style="flex:${a}"></span>`:K}
                  <span class="g" style="flex:${o||1e-4}"></span>
                </div>
                <span class="d">${t.toLocaleDateString(i,{weekday:"short"})}</span>
              </div>`})}
          </div>
        </div>
      </div>
      ${W.length?B`<div class="section">${e("top_consumers")}</div>
            <div class="glass card list">
              ${W.map(e=>eo(this.ctx,"energy",e.id,B`<div class="row" @click=${()=>this.ctx.openEntity(e.id)}>
                  <span class="ic">${Ki(ye,16)}</span>
                  <span class="name">${wi(t,e.id)}</span>
                  <span class="bar"><span style="width:${e.kw/U*100}%"></span></span>
                  <span class="kw">${e.kw>=1?`${e.kw.toFixed(2)} kW`:`${Math.round(1e3*e.kw)} W`}</span>
                </div>`))}
            </div>`:K}
    `:B`${Hc(e("energy"))}<div class="glass"><div class="empty">${e("no_energy")}<p>${this.text("اختار عداد طاقة تراكمي من إعدادات الطاقة لعرض الاستهلاك والتكلفة الفعلية.","Choose a cumulative energy meter in energy settings to show recorded consumption and estimated cost.")}</p>${this.ctx.isAdmin?B`<button class="pill" @click=${()=>ea(this.ctx)}>${Ki(te,16)}${e("settings")}</button>`:K}</div></div>`}};pd.styles=[ao,Vc,r`
      .cost-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px}.cost-row{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--sn-glass-border);font-size:12px}.cost-row span{overflow-wrap:anywhere}.cost-row .pill{max-width:65%;white-space:normal}#recorded-device-costs{margin-bottom:16px}h4{font-size:14px;font-weight:500}@media(max-width:650px){.cost-grid{grid-template-columns:1fr}}
      .energy-insights { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 14px; margin-bottom: 16px; }
      .energy-insights p, .status-note { color: var(--sn-text-dim); font-size: 12px; line-height: 1.8; }
      .energy-note, .energy-alert { padding: 16px; margin-bottom: 14px; font-size: 13px; line-height: 1.8; }
      .energy-alert { border-color: #d49351; color: var(--sn-warm, #ffad75); }
      .energy-note .pill { margin-inline-start: 12px; }
      .configure { margin-bottom: 16px; }
      .comparison { font-size: 32px; font-weight: 400; }
      .budget-head { display: flex; justify-content: space-between; gap: 10px; font-size: 13px; }
      progress { display: block; width: 100%; height: 10px; margin-top: 14px; accent-color: var(--sn-accent); }
      .stats {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
        gap: 14px;
        margin-bottom: 16px;
      }
      .stat {
        display: grid;
        gap: 6px;
        padding: 16px 18px;
      }
      .stat span {
        font-size: 13px;
        color: var(--sn-text-dim);
      }
      .stat b {
        font-size: 30px;
        font-weight: 300;
      }
      .stat small {
        font-size: 13px;
        margin-inline-start: 3px;
      }
      .stat.sun b {
        color: var(--sn-accent);
      }
      .cols {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
        gap: 16px;
      }
      h3 {
        margin: 0 0 14px;
        font-size: 19px;
        font-weight: 400;
      }
      .bars {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 10px;
        height: 220px;
      }
      .col {
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        align-items: center;
        gap: 6px;
        min-height: 0;
      }
      .stack {
        display: flex;
        flex-direction: column;
        width: 100%;
        max-width: 38px;
        min-height: 4px;
        border-radius: 10px;
        overflow: hidden;
      }
      .stack .g {
        background: rgba(255, 255, 255, 0.55);
      }
      .stack .s {
        background: var(--sn-accent);
      }
      .v,
      .d {
        font-size: 11px;
        color: var(--sn-text-dim);
      }
      .list {
        display: grid;
        gap: 12px;
      }
      .row {
        cursor: pointer;
        display: grid;
        grid-template-columns: auto minmax(90px, 1fr) 2fr auto;
        align-items: center;
        gap: 12px;
        font-size: 14px;
      }
      .ic {
        color: var(--sn-accent);
      }
      .kw {
        font-size: 13px;
        color: var(--sn-text-dim);
        min-width: 64px;
        text-align: end;
      }
    `],cd([mt({attribute:!1})],pd.prototype,"ctx",2),cd([ft()],pd.prototype,"days",2),cd([ft()],pd.prototype,"loading",2),cd([ft()],pd.prototype,"statisticsError",2),cd([ft()],pd.prototype,"hours",2),cd([ft()],pd.prototype,"hourlyError",2),pd=cd([ht("sn-energy-page")],pd);const hd=(t,e,s)=>{const i=new Map;for(let o=e;o<=s;o++)i.set(t[o],o);return i},ud=xt(class extends vt{constructor(t){if(super(t),t.type!==bt)throw Error("repeat() can only be used in text expressions")}dt(t,e,s){let i;void 0===s?s=e:void 0!==e&&(i=e);const o=[],a=[];let n=0;for(const r of t)o[n]=i?i(r,n):n,a[n]=s(r,n),n++;return{values:a,keys:o}}render(t,e,s){return this.dt(t,e,s).values}update(t,[e,s,i]){const o=t._$AH,{values:a,keys:n}=this.dt(e,s,i);if(!Array.isArray(o))return this.ut=n,a;const r=this.ut??=[],l=[];let c,d,p=0,h=o.length-1,u=0,g=a.length-1;for(;p<=h&&u<=g;)if(null===o[p])p++;else if(null===o[h])h--;else if(r[p]===n[u])l[u]=kt(o[p],a[u]),p++,u++;else if(r[h]===n[g])l[g]=kt(o[h],a[g]),h--,g--;else if(r[p]===n[g])l[g]=kt(o[p],a[g]),_t(t,l[g+1],o[p]),p++,g--;else if(r[h]===n[u])l[u]=kt(o[h],a[u]),_t(t,o[p],o[h]),h--,u++;else if(void 0===c&&(c=hd(n,u,g),d=hd(r,p,h)),c.has(r[p]))if(c.has(r[h])){const e=d.get(n[u]),s=void 0!==e?o[e]:null;if(null===s){const e=_t(t,o[p]);kt(e,a[u]),l[u]=e}else l[u]=kt(s,a[u]),_t(t,o[p],s),o[e]=null;u++}else Vt(o[h]),h--;else Vt(o[p]),p++;for(;u<=g;){const e=_t(t,l[g+1]);kt(e,a[u]),l[u++]=e}for(;p<=h;){const t=o[p++];null!==t&&Vt(t)}return this.ut=n,Ht(t,l),q}});var gd=Object.defineProperty,md=Object.getOwnPropertyDescriptor,fd=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?md(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&gd(e,s,a),a};const bd="sn-night-keep",xd=["door","window","garage_door","opening"],vd=["garage","gate","door"];let yd=class extends dt{constructor(){super(...arguments),this.keep=(()=>{try{return new Set(JSON.parse(localStorage.getItem(bd)??"[]"))}catch{return new Set}})(),this.busy=!1,this.done=!1}items(){const{hass:t}=this.ctx,e=e=>t.states[e]&&"unavailable"!==t.states[e].state;return{lights:ji(t,"light").filter(s=>e(s)&&"on"===t.states[s].state),covers:ji(t,"cover").filter(s=>e(s)&&["open","opening"].includes(t.states[s].state)),locks:ji(t,"lock").filter(s=>e(s)&&"unlocked"===t.states[s].state),open:ji(t,"binary_sensor").filter(s=>e(s)&&xd.includes(t.states[s].attributes.device_class)&&"on"===t.states[s].state)}}risky(t){return t.startsWith("cover.")&&vd.includes(String(this.ctx.hass.states[t]?.attributes.device_class??""))}ticked(t){return!this.keep.has(t)&&(!this.risky(t)||this.keep.has(`+${t}`))}toggle(t){const e=new Set(this.keep),s=this.ticked(t);e.delete(t),e.delete(`+${t}`),s?e.add(t):this.risky(t)&&e.add(`+${t}`),this.keep=e,(t=>{try{localStorage.setItem(bd,JSON.stringify([...t]))}catch{}})(e)}async run(){const{lights:t,covers:e,locks:s}=this.items(),i=t=>t.filter(t=>this.ticked(t)),{hass:o}=this.ctx;this.busy=!0;try{const a=[];i(t).length&&a.push(o.callService("light","turn_off",{entity_id:i(t)})),i(e).length&&a.push(o.callService("cover","close_cover",{entity_id:i(e)})),i(s).length&&a.push(o.callService("lock","lock",{entity_id:i(s)})),await Promise.allSettled(a),this.done=!0}finally{this.busy=!1}}group(t,e,s,i=!0){if(!s.length)return K;const{hass:o}=this.ctx;return B`<div class="group">
      <div class="gh">${Ki(e,16)}${t}<span>${s.length}</span></div>
      ${s.map(t=>i?B`<label class="item"><input type="checkbox" .checked=${this.ticked(t)} @change=${()=>this.toggle(t)} />${wi(o,t)}</label>`:B`<div class="item warn">${wi(o,t)}</div>`)}
    </div>`}render(){const{t:t}=this.ctx,{lights:e,covers:s,locks:i,open:o}=this.items(),a=[...e,...s,...i].filter(t=>this.ticked(t)).length;return e.length||s.length||i.length||o.length?B`
      ${this.group(t("lights_on"),Re,e)}
      ${this.group(t("shades_open"),Rt,s)}
      ${this.group(t("locks_open"),"M10 13C11.1 13 12 13.89 12 15C12 16.11 11.11 17 10 17S8 16.11 8 15 8.9 13 10 13M18 1C15.24 1 13 3.24 13 6V8H4C2.9 8 2 8.9 2 10V20C2 21.1 2.9 22 4 22H16C17.1 22 18 21.1 18 20V10C18 8.9 17.1 8 16 8H15V6C15 4.34 16.34 3 18 3S21 4.34 21 6V8H23V6C23 3.24 20.76 1 18 1M16 10V20H4V10H16Z",i)}
      ${this.group(t("still_open"),ce,o,!1)}
      <button class="go" ?disabled=${!a||this.busy} @click=${()=>this.run()}>
        ${this.done&&!a?t("night_done"):t("night_run",{n:a})}
      </button>
    `:B`<div class="calm">${Ki("M0.41,13.41L6,19L7.41,17.58L1.83,12M22.24,5.58L11.66,16.17L7.5,12L6.07,13.41L11.66,19L23.66,7M18,7L16.59,5.58L10.24,11.93L11.66,13.34L18,7Z",22)}${t("night_all_set")}</div>`}};yd.styles=[ao,r`
      :host {
        display: grid;
        gap: 12px;
      }
      .group {
        display: grid;
        gap: 6px;
      }
      .gh {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        color: var(--sn-text-dim);
      }
      .gh span {
        margin-inline-start: auto;
        font-variant-numeric: tabular-nums;
      }
      .item {
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 40px;
        padding: 0 12px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.06);
        font-size: 14px;
        cursor: pointer;
      }
      .item input {
        width: 18px;
        height: 18px;
        accent-color: var(--sn-accent);
      }
      .item.warn {
        cursor: default;
        color: #ffb37a;
      }
      .go {
        height: 50px;
        border: 0;
        border-radius: 16px;
        background: var(--sn-accent);
        color: #1d2a12;
        font: inherit;
        font-size: 15px;
        cursor: pointer;
      }
      .go:disabled {
        opacity: 0.45;
        cursor: default;
      }
      .calm {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 14px;
        border-radius: 14px;
        background: rgba(181, 220, 143, 0.18);
        font-size: 14px;
      }
    `],fd([mt({attribute:!1})],yd.prototype,"ctx",2),fd([ft()],yd.prototype,"keep",2),fd([ft()],yd.prototype,"busy",2),fd([ft()],yd.prototype,"done",2),yd=fd([ht("sn-night-check")],yd);var $d=Object.defineProperty,wd=Object.getOwnPropertyDescriptor,_d=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?wd(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&$d(e,s,a),a};const kd=["door","window","garage_door","opening"];let Cd=class extends dt{lock(t){const{hass:e,t:s}=this.ctx,i="locked"===e.states[t].state;return B`<button
      class="glass tile lock ${i?"ok":"warn"}"
      @click=${()=>i?this.ctx.toast(s("confirm_unlock")):e.callService("lock","lock",{entity_id:t})}
      @pointerdown=${s=>i&&yo(s,()=>e.callService("lock","unlock",{entity_id:t}))}
      @contextmenu=${wo}
    >
      <span class="ic">${Ki(i?Ne:We,24)}</span>
      <span class="name">${wi(e,t)}</span>
      <span class="st">${s(i?"locked":"unlocked")}</span>
    </button>`}opening(t){const{hass:e,t:s,lang:i}=this.ctx,o=e.states[t],a="on"===o.state,n=o.attributes.device_class;return B`<button class="glass tile ${a?"warn":"ok"}" @click=${()=>this.ctx.openEntity(t)}>
      <span class="ic">${Ki("window"===n?a?ci:li:"garage_door"===n?a?"M19,20H17V11H7V20H5V9L12,5L19,9V20M8,12H16V14H8V12Z":"M19,20H17V11H7V20H5V9L12,5L19,9V20M8,12H16V14H8V12M8,15H16V17H8V15M16,18V20H8V18H16Z":a?ce:"M16,11H18V13H16V11M12,3H19C20.11,3 21,3.89 21,5V19H22V21H2V19H10V5C10,3.89 10.89,3 12,3M12,5V19H19V5H12Z",24)}</span>
      <span class="name">${wi(e,t)}</span>
      <span class="st">${s(a?"st_open":"st_closed")} · ${Zi(o.last_changed,i)}</span>
    </button>`}alarm(t){const{hass:e,t:s}=this.ctx,i=e.states[t],o=i.state.startsWith("armed"),a=!!i.attributes.code_format&&!1!==i.attributes.code_arm_required,n=s=>()=>a||"alarm_disarm"===s&&i.attributes.code_format?this.ctx.openEntity(t):e.callService("alarm_control_panel",s,{entity_id:t});return B`<div class="glass alarm ${o?"armed":""} ${"triggered"===i.state?"triggered":""}">
      <span class="shield">${Ki(o?$s:ws,34)}</span>
      <div class="ainfo">
        <span class="name">${wi(e,t)}</span>
        <span class="st">${i.state.replace(/_/g," ")}</span>
      </div>
      <div class="abtns">
        <button class=${"armed_home"===i.state?"on":""} @click=${n("alarm_arm_home")}>${Ki(vs,18)}${s("arm_home")}</button>
        <button class=${"armed_away"===i.state?"on":""} @click=${n("alarm_arm_away")}>${Ki($s,18)}${s("arm_away")}</button>
        <button class=${"disarmed"===i.state?"on":""} @click=${n("alarm_disarm")}>${Ki(ws,18)}${s("disarm")}</button>
      </div>
    </div>`}startDrag(t,e,s){t.preventDefault(),t.stopPropagation();const i=window;this.dragOrder=[...s];const o=s=>{if(s.pointerId!==t.pointerId)return;const i=this.renderRoot.elementFromPoint(s.clientX,s.clientY)?.closest("[data-cam]"),o=i?.dataset.cam;if(!o||o===e||!this.dragOrder)return;const a=this.dragOrder.filter(t=>t!==e);a.splice(a.indexOf(o)+(this.dragOrder.indexOf(o)>this.dragOrder.indexOf(e)?1:0),0,e),this.dragOrder=a},a=e=>{e.pointerId===t.pointerId&&(i.removeEventListener("pointermove",o),i.removeEventListener("pointerup",a),i.removeEventListener("pointercancel",a),this.dragOrder&&Ji(this.ctx,"security",this.dragOrder),this.dragOrder=void 0)};i.addEventListener("pointermove",o),i.addEventListener("pointerup",a),i.addEventListener("pointercancel",a)}camera(t,e){const{hass:s,editing:i,t:o}=this.ctx,a=s.states[t].attributes.entity_picture,n=Ti(s,t),r=e[0]===t;return B`<div class="cam-box ${this.dragOrder?"dragging":""}" data-cam=${t}>
      <button class="glass cam" @click=${()=>this.ctx.openEntity(t)}>
        ${a?B`<sn-live-video fit="cover" .hass=${s} .entity=${function(t,e){const s=/fluent|_sub|sub_|substream|_low|_ext/i;if(s.test(e))return e;const i=t.entities?.[e]?.device_id;if(!i)return e;const o=Object.values(t.entities??{}).find(o=>o.device_id===i&&o.entity_id!==e&&o.entity_id.startsWith("camera.")&&s.test(o.entity_id)&&"unavailable"!==t.states[o.entity_id]?.state);return o?.entity_id??e}(s,t)}></sn-live-video>`:K}
        <span class="cam-label">${r&&!i?B`${Ki(Os,12)} `:K}${wi(s,t)}${n?B`<small>${n}</small>`:K}</span>
      </button>
      ${i?B`<button class="cam-tool drag" aria-label=${o("drag_to_move")} title=${o("drag_to_move")} @pointerdown=${s=>this.startDrag(s,t,e)}>
              ${Ki("M9,3H11V5H9V3M13,3H15V5H13V3M9,7H11V9H9V7M13,7H15V9H13V7M9,11H11V13H9V11M13,11H15V13H13V11M9,15H11V17H9V15M13,15H15V17H13V15M9,19H11V21H9V19M13,19H15V21H13V19Z",18)}
            </button>
            <button class="cam-tool star ${r?"on":""}" aria-label=${o("favorite_first")} title=${o("favorite_first")}
              @click=${()=>Ji(this.ctx,"security",[t,...e.filter(e=>e!==t)])}>
              ${Ki(r?Os:"M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z",18)}
            </button>`:K}
    </div>`}render(){const{hass:t,t:e}=this.ctx,s=t=>Xi(this.ctx,"security",t),i=s(ji(t,"alarm_control_panel")),o=s(ji(t,"lock")),a=s(ji(t,"binary_sensor").filter(e=>kd.includes(t.states[e].attributes.device_class))),n=this.dragOrder??Qi(this.ctx,"security",s(ji(t,"camera"))),r=o.filter(e=>"locked"!==t.states[e].state),l=a.filter(e=>"on"===t.states[e].state),c=i.length+o.length+a.length+n.length+(Fo(this.ctx)?1:0);return B`
      ${Hc(e("security"),[o.length?r.length?e("n_unlocked",{n:r.length}):e("all_locked"):void 0,a.length?l.length?e("n_open",{n:l.length}):e("all_closed"):void 0],B`${r.length?B`<button class="action" @click=${()=>t.callService("lock","lock",{entity_id:r})}>${Ki(Ne,18)}${e("lock_all")}</button>`:K}<button class="action" @click=${()=>this.ctx.showSheet({title:e("night_check"),icon:ai,render:t=>B`<sn-night-check .ctx=${t}></sn-night-check>`})}>${Ki(ai,18)}${e("night_check")}</button>${so(this.ctx,"security")}`)}
      ${c?K:B`<div class="glass"><div class="empty">${e("not_configured")}</div></div>`}
      ${Fo(this.ctx)?B`<div class="section">${e("front_door")}</div>
            <div class="glass door-card"><sn-door-view .ctx=${this.ctx}></sn-door-view></div>`:K}
      ${i.map(t=>eo(this.ctx,"security",t,this.alarm(t)))}
      ${o.length?B`<div class="section">${e("locks")}</div><div class="grid" style="--min: 180px">${o.map(t=>eo(this.ctx,"security",t,this.lock(t)))}</div>`:K}
      ${a.length?B`<div class="section">${e("doors_windows")}</div>
            <div class="grid" style="--min: 180px">${[...l,...a.filter(t=>!l.includes(t))].map(t=>eo(this.ctx,"security",t,this.opening(t)))}</div>`:K}
      ${n.length?B`<div class="section">${e("cameras")}</div><div class="grid" style="--min: 280px">${ud(n,t=>t,t=>eo(this.ctx,"security",t,this.camera(t,n)))}</div>`:K}
    `}};Cd.styles=[ao,Vc,r`
      .tile {
        display: grid;
        gap: 6px;
        padding: 16px;
        text-align: start;
        font: inherit;
        cursor: pointer;
        -webkit-touch-callout: none;
        user-select: none;
      }
      .tile .ic {
        display: grid;
        place-items: center;
        width: 46px;
        height: 46px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.08);
      }
      .tile.ok .ic {
        color: var(--sn-accent);
      }
      .tile.warn .ic {
        background: rgba(242, 164, 135, 0.22);
        color: #f6b49b;
      }
      .name {
        font-size: 15px;
      }
      .st {
        font-size: 12px;
        color: var(--sn-text-dim);
      }
      .alarm {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 16px;
        padding: 18px 20px;
        margin-bottom: 8px;
      }
      .shield {
        display: grid;
        place-items: center;
        width: 64px;
        height: 64px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.08);
      }
      .alarm.armed .shield {
        background: rgba(181, 220, 143, 0.25);
        color: var(--sn-accent);
        box-shadow: 0 0 24px var(--sn-accent-glow);
      }
      .alarm.triggered .shield {
        background: #b5442f;
        color: #fff;
      }
      .ainfo {
        flex: 1;
        display: grid;
        gap: 4px;
        min-width: 140px;
      }
      .ainfo .st {
        text-transform: capitalize;
      }
      .abtns {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .abtns button {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 44px;
        padding: 0 16px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: var(--sn-chip);
        color: var(--sn-text);
        font-size: 13px;
        cursor: pointer;
      }
      .abtns button.on {
        background: var(--sn-accent);
        color: #1d2a12;
        border-color: transparent;
      }
      .cam {
        position: relative;
        padding: 0;
        overflow: hidden;
        aspect-ratio: 16 / 10;
        cursor: pointer;
        font: inherit;
      }
      .cam sn-live-video {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }
      .cam-label {
        position: absolute;
        inset-inline-start: 12px;
        bottom: 12px;
        display: grid;
        padding: 8px 14px;
        border-radius: 14px;
        background: rgba(20, 18, 16, 0.55);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        color: #fff;
        font-size: 13px;
        text-align: start;
      }
      .cam-label small {
        opacity: 0.7;
        font-size: 11px;
      }
      .cam-box {
        position: relative;
      }
      .cam-box .cam {
        width: 100%;
      }
      .cam-tool {
        position: absolute;
        top: 8px;
        width: 36px;
        height: 36px;
        display: grid;
        place-items: center;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.3);
        background: rgba(20, 18, 16, 0.6);
        color: #fff;
        cursor: pointer;
        z-index: 2;
      }
      .cam-tool.drag {
        inset-inline-start: 8px;
        cursor: grab;
        touch-action: none;
      }
      .cam-tool.star {
        inset-inline-start: 50px;
      }
      .cam-tool.star.on {
        color: #ffd27a;
      }
      .cam-box.dragging .cam {
        transition: transform 0.2s ease;
      }
      .door-card {
        padding: 16px;
        max-width: 620px;
      }
      /* Phones: two small tiles a row instead of one screen-wide card each. */
      @media (max-width: 760px) {
        .grid {
          grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          gap: 10px;
        }
        .tile {
          padding: 12px;
        }
        .cam {
          border-radius: 16px;
        }
        .cam-label {
          inset-inline-start: 6px;
          bottom: 6px;
          max-width: calc(100% - 12px);
          padding: 4px 8px;
          border-radius: 10px;
          font-size: 11px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .cam-label small {
          display: none;
        }
        .door-card {
          padding: 10px;
        }
      }
    `],_d([mt({attribute:!1})],Cd.prototype,"ctx",2),_d([ft()],Cd.prototype,"dragOrder",2),Cd=_d([ht("sn-security-page")],Cd);var Hd=Object.defineProperty,Vd=Object.getOwnPropertyDescriptor,Md=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?Vd(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&Hd(e,s,a),a};let Ld=class extends dt{render(){const{hass:t,t:e}=this.ctx,s=Xi(this.ctx,"media",ji(t,"media_player")),i=e=>"playing"===t.states[e].state?0:_i(t.states[e])?1:2,o=[...s].sort((t,e)=>i(t)-i(e)),a=s.filter(e=>"playing"===t.states[e].state).length;return B`
      ${Hc(e("media"),[a?e("n_playing",{n:a}):e("nothing_playing")],so(this.ctx,"media"))}
      ${o.length?B`<div class="grid" style="--min: 340px">
            ${o.map(t=>eo(this.ctx,"media",t,B`<sn-media-player .ctx=${this.ctx} .entity=${t}></sn-media-player>`))}
          </div>`:B`<div class="glass"><div class="empty">${e("not_configured")}</div></div>`}
    `}};Ld.styles=[ao,Vc,r``],Md([mt({attribute:!1})],Ld.prototype,"ctx",2),Ld=Md([ht("sn-media-page")],Ld);var Ad=Object.defineProperty,Sd=Object.getOwnPropertyDescriptor,zd=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?Sd(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&Ad(e,s,a),a};const Pd="custom",Od=["input_boolean","switch","light","fan","automation","siren","humidifier"],Ed=["script","scene","button","input_button"],jd=["input_select","select"],Td=["lock","alarm_control_panel"],Fd=["tiles","list","night_check"];function Zd(t){const e=t.pages[Pd]?.sections;return Array.isArray(e)?e.filter(t=>t&&"object"==typeof t).map(t=>({id:"string"==typeof t.id?t.id:hi(),title:"string"==typeof t.title?t.title.slice(0,80):"",kind:Fd.includes(t.kind)?t.kind:"tiles",entities:Array.isArray(t.entities)?t.entities.filter(t=>"string"==typeof t).slice(0,60):[]})):[]}const Dd=t=>{const e=t.config.pages[Pd]?.title;return"string"==typeof e&&e.trim()?e.trim().slice(0,40):t.t("my_page")};function Rd(t,e,s){if("input_text"===yi(e)&&"password"===s.attributes.mode)return"••••";try{if(t.formatEntityState)return t.formatEntityState(s)}catch{}const i=s.attributes.unit_of_measurement;return i?`${s.state} ${i}`:s.state}const Id=(t,e)=>{if("string"!=typeof t||!t)return"";const s=new Date(t.includes("T")||t.includes(" ")?t.replace(" ","T"):`${t}T00:00:00`);if(Number.isNaN(s.getTime()))return"";const i=s.toDateString()===(new Date).toDateString();return s.toLocaleString("ar"===e?"ar":void 0,i?{hour:"2-digit",minute:"2-digit"}:{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})};let Nd=class extends dt{constructor(){super(...arguments),this.lists={},this.listSeen={}}updated(){const{hass:t}=this.ctx;for(const e of Zd(this.ctx.config))if("list"===e.kind)for(const s of e.entities){const e=t.states[s];if(!e||"todo"!==yi(s))continue;const i=`${e.state}|${e.last_updated}`;this.listSeen[s]!==i&&(this.listSeen[s]=i,t.callWS({type:"todo/item/list",entity_id:s}).then(t=>this.lists={...this.lists,[s]:(t?.items??[]).filter(t=>"needs_action"===t.status)}).catch(()=>this.lists={...this.lists,[s]:"error"}))}}async act(t){const{hass:e}=this.ctx,s=yi(t),i="button"===s||"input_button"===s?e.callService(s,"press",{entity_id:t}):Pi(e,t);await i.catch(()=>{})&&Ed.includes(s)&&this.ctx.toast(`${wi(e,t)} ✓`)}choose(t){const e=this.ctx.hass.states[t],s=Array.isArray(e?.attributes.options)?e.attributes.options:[];this.ctx.showSheet({title:wi(this.ctx.hass,t),icon:Yi(t,e),render:e=>B`<div class="more-grid">
        ${s.map(s=>B`<button
            class=${e.hass.states[t]?.state===s?"on":""}
            @click=${()=>{e.hass.callService(yi(t),"select_option",{entity_id:t,option:s}),e.closeSheet()}}
          >
            <span>${Ki(e.hass.states[t]?.state===s?"M3,5H9V11H3V5M5,7V9H7V7H5M11,7H21V9H11V7M11,15H21V17H11V15M5,20L1.5,16.5L2.91,15.09L5,17.17L9.59,12.59L11,14L5,20Z":ke,22)}</span>${s}
          </button>`)}
      </div>`})}tile(t){const{hass:e}=this.ctx,s=e.states[t],i=wi(e,t);if(ki(s))return B`<div class="glass tile dim"><span class="ic">${Ki(Yi(t,s),22)}</span><span class="name">${i}</span><span class="val">${s?Rd(e,t,s):this.ctx.t("not_configured")}</span></div>`;const o=yi(t),a=_i(s);if(Od.includes(o))return B`<button class="glass tile ${a?"on":""}" @click=${()=>this.act(t)}>
        <span class="ic">${Ki("input_boolean"===o?Ws:Yi(t,s),22)}</span>
        <span class="name">${i}</span>
        <span class="val">${a?this.ctx.t("on"):this.ctx.t("off")}</span>
        <span class="switch" ?on=${a}></span>
      </button>`;if(Ed.includes(o))return B`<button class="glass tile action-tile ${"script"===o&&"on"===s.state?"on":""}" @click=${()=>this.act(t)}>
        <span class="ic">${Ki("scene"===o?ss:Ce,22)}</span>
        <span class="name">${i}</span>
        <span class="val">${this.ctx.t("run")}</span>
      </button>`;if(jd.includes(o))return B`<button class="glass tile" @click=${()=>this.choose(t)}>
        <span class="ic">${Ki(ke,22)}</span>
        <span class="name">${i}</span>
        <span class="val strong">${Rd(e,t,s)}</span>
      </button>`;if(Td.includes(o))return B`<div class="glass tile"><span class="ic">${Ki(Yi(t,s),22)}</span><span class="name">${i}</span><span class="val strong">${Rd(e,t,s)}</span></div>`;if("camera"===o){const e=s.attributes.entity_picture;return B`<button class="glass tile cam" @click=${()=>this.ctx.openEntity(t)}>
        ${e?B`<img src=${e} alt="" loading="lazy" />`:B`<span class="ic">${Ki(Yi(t,s),22)}</span>`}
        <span class="name">${i}</span>
      </button>`}if("calendar"===o){const e=s.attributes.message;return B`<button class="glass tile wide-text" @click=${()=>this.ctx.openEntity(t)}>
        <span class="ic">${Ki("M12 12H17V17H12V12M19 3H18V1H16V3H8V1H6V3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M19 5V7H5V5H19M5 19V9H19V19H5Z",22)}</span>
        <span class="name">${i}</span>
        <span class="val strong">${e||"—"}</span>
        ${e?B`<span class="val">${Id(s.attributes.start_time,this.ctx.lang)}</span>`:K}
      </button>`}return"input_text"===o&&"password"===s.attributes.mode?B`<div class="glass tile"><span class="ic">${Ki(Yi(t,s),22)}</span><span class="name">${i}</span><span class="val strong">${Rd(e,t,s)}</span></div>`:B`<button class="glass tile" @click=${()=>this.ctx.openEntity(t)}>
      <span class="ic">${Ki(Yi(t,s),22)}</span>
      <span class="name">${i}</span>
      <span class="val strong">${Rd(e,t,s)}</span>
    </button>`}list(t){const{hass:e,t:s,lang:i}=this.ctx,o=this.lists[t];return B`<div class="glass card list">
      <div class="list-head"><span>${wi(e,t)}</span><span class="count">${Array.isArray(o)?o.length:""}</span></div>
      ${void 0===o?B`<div class="empty">${s("loading")}</div>`:"error"===o?B`<div class="empty">${s("not_configured")}</div>`:o.length?B`<ul>
                ${o.map(t=>B`<li>${Ki("M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z",16)}<span class="sum">${t.summary}</span>${t.due?B`<span class="due">${Id(t.due,i)}</span>`:K}</li>`)}
              </ul>`:B`<div class="empty">${s("nothing_waiting")}</div>`}
    </div>`}section(t){const e=t.entities.filter(t=>this.ctx.hass.states[t]||this.ctx.editing);let s;return s="night_check"===t.kind?B`<div class="glass card"><sn-night-check .ctx=${this.ctx}></sn-night-check></div>`:"list"===t.kind?B`<div class="grid" style="--min: 280px">${e.filter(t=>"todo"===yi(t)).map(t=>this.list(t))}</div>`:B`<div class="grid" style="--min: 160px">${e.map(t=>this.tile(t))}</div>`,B`${t.title?B`<div class="section">${t.title}</div>`:K}${s}`}render(){const t=this.ctx,e=Zd(t.config),s=t.editing&&t.isAdmin?B`<button class="action" @click=${()=>function(t){const e=(t,e)=>t.update(t=>{(t.pages[Pd]??={}).sections=e(Zd(t))}),s=(t,e)=>Object.keys(t.hass.states).filter(t=>"list"!==e||"todo"===yi(t)).sort((e,s)=>wi(t.hass,e).localeCompare(wi(t.hass,s)));t.showSheet({title:t.t("my_page"),render:t=>{const i=Zd(t.config);return B`
        ${vo(t.t("page_title"),t.config.pages[Pd]?.title??"",e=>t.update(t=>{(t.pages[Pd]??={}).title=e.trim().slice(0,40)||void 0}))}
        ${i.map((o,a)=>B`<fieldset class="field" style="border:1px solid rgba(255,255,255,.18);border-radius:14px;padding:10px 12px;margin:12px 0">
            ${vo(t.t("section_title"),o.title??"",s=>e(t,t=>t.map(t=>t.id===o.id?{...t,title:s.slice(0,80)}:t)))}
            ${xo(t.t("section_kind"),o.kind,[["tiles",t.t("kind_tiles")],["list",t.t("kind_list")],["night_check",t.t("night_check")]],s=>e(t,t=>t.map(t=>t.id===o.id?{...t,kind:s}:t)))}
            ${"night_check"===o.kind?K:fo(t,t.t("section_items"),o.entities,s(t,o.kind),s=>e(t,t=>t.map(t=>t.id===o.id?{...t,entities:s}:t)))}
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="round" aria-label=${t.t("move_up")} ?disabled=${0===a} @click=${()=>e(t,t=>Wd(t,a,a-1))}>${Ki(Ot,18)}</button>
              <button class="round" aria-label=${t.t("move_down")} ?disabled=${a===i.length-1} @click=${()=>e(t,t=>Wd(t,a,a+1))}>${Ki(zt,18)}</button>
              <button class="round" aria-label=${t.t("delete")} @click=${()=>e(t,t=>t.filter(t=>t.id!==o.id))}>${Ki(oe,18)}</button>
            </div>
          </fieldset>`)}
        <button class="chip" style="cursor:pointer" @click=${()=>e(t,t=>[...t,{id:hi(),title:"",kind:"tiles",entities:[]}])}>
          ${Ki(os,18)}${t.t("add_section")}
        </button>
      `}})}(t)}>${Ki(te,18)}${t.t("settings")}</button>`:K;return B`
      ${Hc(Dd(t),[],s)}
      ${e.length?e.map(t=>this.section(t)):B`<div class="glass card"><div class="empty">${t.t("custom_hint")}</div></div>`}
    `}};Nd.styles=[ao,Vc,r`
      .section:first-of-type {
        margin-top: 0;
      }
      .tile {
        display: grid;
        grid-template-columns: auto 1fr;
        grid-template-areas: "ic ic" "name name" "val sw";
        align-items: center;
        gap: 6px 8px;
        min-height: 112px;
        padding: 14px 16px;
        text-align: start;
        font: inherit;
        cursor: pointer;
        -webkit-touch-callout: none;
        user-select: none;
        transition: transform 0.15s ease, background 0.2s ease;
      }
      div.tile {
        cursor: default;
      }
      button.tile:active {
        transform: scale(0.97);
      }
      .tile.dim {
        opacity: 0.55;
      }
      .ic {
        grid-area: ic;
        display: grid;
        place-items: center;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.08);
        color: var(--sn-text-dim);
      }
      .tile.on {
        background: var(--sn-glass-strong);
      }
      .tile.on .ic {
        background: var(--sn-accent);
        color: #22301a;
        box-shadow: 0 0 18px var(--sn-accent-glow);
      }
      .name {
        grid-area: name;
        font-size: 14px;
        line-height: 1.3;
      }
      .val {
        grid-area: val;
        font-size: 12px;
        color: var(--sn-text-dim);
        overflow-wrap: anywhere;
      }
      .val.strong {
        font-size: 15px;
        color: var(--sn-text);
      }
      .wide-text .val + .val {
        grid-row: 4;
      }
      .tile .switch {
        grid-area: sw;
        justify-self: end;
        pointer-events: none;
      }
      .cam {
        grid-template-areas: "img img" "name name";
        padding: 0 0 12px;
        overflow: hidden;
      }
      .cam img {
        grid-area: img;
        width: 100%;
        aspect-ratio: 16 / 9;
        object-fit: cover;
        border-radius: var(--sn-radius) var(--sn-radius) 0 0;
      }
      .cam .name,
      .cam .ic {
        margin-inline: 16px;
      }
      .list .list-head {
        display: flex;
        justify-content: space-between;
        font-size: 15px;
        margin-bottom: 8px;
      }
      .count {
        color: var(--sn-text-dim);
      }
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 8px;
      }
      li {
        display: grid;
        grid-template-columns: auto 1fr auto;
        align-items: center;
        gap: 8px;
        font-size: 14px;
        color: var(--sn-text);
      }
      li svg {
        color: var(--sn-text-dim);
      }
      .due {
        font-size: 12px;
        color: var(--sn-text-dim);
        white-space: nowrap;
      }
      .empty {
        color: var(--sn-text-dim);
        font-size: 14px;
      }
    `],zd([mt({attribute:!1})],Nd.prototype,"ctx",2),zd([ft()],Nd.prototype,"lists",2),Nd=zd([ht("sn-custom-page")],Nd);const Wd=(t,e,s)=>{if(s<0||s>=t.length)return t;const i=[...t];return[i[e],i[s]]=[i[s],i[e]],i};var Bd=Object.defineProperty,Ud=Object.getOwnPropertyDescriptor,qd=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?Ud(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&Bd(e,s,a),a};const Kd="remotes",Yd=["remote","speaker","tv","ac","fan","light","projector"],Gd={remote:ls,speaker:Ss,tv:Zs,ac:At,fan:me,light:Re,projector:ns},Xd={apple_tv:{name:"Apple TV"}},Qd=t=>"string"==typeof t&&Object.prototype.hasOwnProperty.call(Xd,t);function Jd(t){const e=t.pages[Kd]?.remotes;return Array.isArray(e)?e.filter(t=>t&&"object"==typeof t&&"string"==typeof t.entity&&t.entity.startsWith("remote.")&&(Qd(t.preset)||"string"==typeof t.device&&!!t.device)).slice(0,40).map(t=>{const e={name:"string"==typeof t.name?t.name.slice(0,80):"",entity:t.entity,labels:t.labels&&"object"==typeof t.labels&&!Array.isArray(t.labels)?Object.fromEntries(Object.entries(t.labels).filter(t=>"string"==typeof t[1]&&!!t[1].trim())):{},hidden:Array.isArray(t.hidden)?t.hidden.filter(t=>"string"==typeof t):[]};return Qd(t.preset)?{id:"string"==typeof t.id&&t.id?t.id:`${t.entity}:${t.preset}`,...e,preset:t.preset,kind:Yd.includes(t.kind)?t.kind:"tv",..."string"==typeof t.volume&&t.volume?{volume:t.volume}:{}}:{id:"string"==typeof t.id&&t.id?t.id:`${t.entity}:${t.device}`,...e,device:t.device,kind:Yd.includes(t.kind)?t.kind:"remote"}}):[]}const tp=t=>{const e=t.replace(/[_-]+/g," ").trim();return e?e[0].toLocaleUpperCase()+e.slice(1):t},ep=t=>t.name.trim()||(t.preset?Xd[t.preset].name:tp(t.device)),sp=t=>/speak|sound|audio|amp|z906|سماع/i.test(t)?"speaker":/proj/i.test(t)?"projector":/\btv\b|tele|تلفز/i.test(t.replace(/_/g," "))?"tv":/\bac\b|air|aircon|مكي/i.test(t.replace(/_/g," "))?"ac":/fan|مروح/i.test(t)?"fan":/light|lamp|ضو/i.test(t)?"light":"remote",ip={vol_up:"volume_up",vol_down:"volume_down",volume_plus:"volume_up",volume_minus:"volume_down",ch_up:"channel_up",ch_down:"channel_down",channel_plus:"channel_up",channel_minus:"channel_down",power_toggle:"power",on:"power_on",off:"power_off",turn_on:"power_on",turn_off:"power_off",source:"input",enter:"ok",select:"ok",return:"back",prev:"previous",skip_previous:"previous",skip_next:"next",ff:"fast_forward",forward:"fast_forward",rew:"rewind",playpause:"play_pause",mute_toggle:"mute"},op={power:{key:"rc_power",icon:as,group:"top"},power_on:{key:"rc_power_on",icon:"M11,3H13V21H11V3Z",group:"top"},power_off:{key:"rc_power_off",icon:"M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A9,9 0 0,0 21,12A9,9 0 0,0 12,3M12,19A7,7 0 0,1 5,12A7,7 0 0,1 12,5A7,7 0 0,1 19,12A7,7 0 0,1 12,19Z",group:"top"},input:{key:"rc_input",icon:"M14,12L10,8V11H2V13H10V16M20,18V6C20,4.89 19.1,4 18,4H6A2,2 0 0,0 4,6V9H6V6H18V18H6V15H4V18A2,2 0 0,0 6,20H18A2,2 0 0,0 20,18Z",group:"top"},mute:{key:"rc_mute",icon:Xs,group:"top"},volume_up:{key:"rc_volume_up",icon:Qs,group:"volume"},volume_down:{key:"rc_volume_down",icon:Gs,group:"volume"},channel_up:{key:"rc_channel_up",icon:Xt,group:"channel"},channel_down:{key:"rc_channel_down",icon:Kt,group:"channel"},up:{key:"rc_up",icon:Xt,group:"dpad"},down:{key:"rc_down",icon:Kt,group:"dpad"},left:{key:"rc_left",icon:Yt,group:"dpad"},right:{key:"rc_right",icon:Gt,group:"dpad"},ok:{key:"rc_ok",group:"dpad"},back:{key:"rc_back",icon:Pt,group:"nav"},home:{key:"rc_home",icon:Se,group:"nav"},menu:{key:"rc_menu",icon:Ke,group:"nav"},info:{key:"rc_info",icon:Ee,group:"nav"},guide:{key:"rc_guide",icon:"M21,17V5H3V17H21M21,3A2,2 0 0,1 23,5V17A2,2 0 0,1 21,19H16V21H8V19H3A2,2 0 0,1 1,17V5A2,2 0 0,1 3,3H21M5,7H11V11H5V7M5,13H11V15H5V13M13,7H19V9H13V7M13,11H19V15H13V11Z",group:"nav"},exit:{key:"rc_exit",icon:he,group:"nav"},settings:{key:"rc_settings",icon:"M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z",group:"nav"},previous:{key:"rc_previous",icon:Cs,group:"media"},rewind:{key:"rc_rewind",icon:"M11.5,12L20,18V6M11,18V6L2.5,12L11,18Z",group:"media"},play:{key:"rc_play",icon:ss,group:"media"},pause:{key:"rc_pause",icon:Je,group:"media"},play_pause:{key:"rc_play_pause",icon:is,group:"media"},stop:{key:"rc_stop",icon:Es,group:"media"},record:{key:"rc_record",icon:rs,group:"media"},fast_forward:{key:"rc_fast_forward",icon:"M13,6V18L21.5,12M4,18L12.5,12L4,6V18Z",group:"media"},next:{key:"rc_next",icon:ks,group:"media"},aux:{key:"rc_aux",icon:"M11 4V3C11 2.45 11.45 2 12 2S13 2.45 13 3V4H11M13 9V5H11V9H9V15C9 16.3 9.84 17.4 11 17.82V22H13V17.82C14.16 17.4 15 16.3 15 15V9H13Z",group:"inputs"},tv_input:{key:"rc_tv_input",icon:Zs,group:"inputs"},level:{key:"rc_level",icon:"M7 3H5V9H7V3M19 3H17V13H19V3M3 13H5V21H7V13H9V11H3V13M15 7H13V3H11V7H9V9H15V7M11 21H13V11H11V21M15 15V17H17V21H19V17H21V15H15Z",group:"more"},effect:{key:"rc_effect",icon:"M20,4H4A2,2 0 0,0 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6A2,2 0 0,0 20,4M7.76,16.24L6.35,17.65C4.78,16.1 4,14.05 4,12C4,9.95 4.78,7.9 6.34,6.34L7.75,7.75C6.59,8.93 6,10.46 6,12C6,13.54 6.59,15.07 7.76,16.24M12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16M17.66,17.66L16.25,16.25C17.41,15.07 18,13.54 18,12C18,10.46 17.41,8.93 16.24,7.76L17.65,6.35C19.22,7.9 20,9.95 20,12C20,14.05 19.22,16.1 17.66,17.66M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10Z",group:"more"},test:{key:"rc_test",icon:"M22 12L20 13L19 14L18 13L17 16L16 13L15 21L14 13L13 15L12 13L11 17L10 13L9 22L8 13L7 19L6 13L5 14L4 13L2 12L4 11L5 10L6 11L7 5L8 11L9 2L10 11L11 7L12 11L13 9L14 11L15 3L16 11L17 8L18 11L19 10L20 11L22 12Z",group:"more"}},ap=["M19,19H5V5H19M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M12,17H14V7H10V9H12","M15,15H11V13H13A2,2 0 0,0 15,11V9C15,7.89 14.1,7 13,7H9V9H13V11H11A2,2 0 0,0 9,13V17H15M19,19H5V5H19M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3Z","M15,15V13.5A1.5,1.5 0 0,0 13.5,12A1.5,1.5 0 0,0 15,10.5V9C15,7.89 14.1,7 13,7H9V9H13V11H11V13H13V15H9V17H13A2,2 0 0,0 15,15M19,19H5V5H19M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3Z","M19,19H5V5H19M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M13,17H15V7H13V11H11V7H9V13H13","M15,15V13C15,11.89 14.1,11 13,11H11V9H15V7H9V13H13V15H9V17H13A2,2 0 0,0 15,15M19,19H5V5H19M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3Z","M11,13H13V15H11M11,17H13A2,2 0 0,0 15,15V13C15,11.89 14.1,11 13,11H11V9H15V7H11A2,2 0 0,0 9,9V15C9,16.11 9.9,17 11,17M19,19H5V5H19M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3Z","M11,17L15,9V7H9V9H13L9,17M19,19H5V5H19M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3Z","M11,13H13V15H11M11,9H13V11H11M11,17H13A2,2 0 0,0 15,15V13.5A1.5,1.5 0 0,0 13.5,12A1.5,1.5 0 0,0 15,10.5V9C15,7.89 14.1,7 13,7H11A2,2 0 0,0 9,9V10.5A1.5,1.5 0 0,0 10.5,12A1.5,1.5 0 0,0 9,13.5V15C9,16.11 9.9,17 11,17M19,19H5V5H19M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3Z","M13,11H11V9H13M13,7H11A2,2 0 0,0 9,9V11C9,12.11 9.9,13 11,13H13V15H9V17H13A2,2 0 0,0 15,15V9C15,7.89 14.1,7 13,7M19,19H5V5H19M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3Z"],np=["previous","rewind","play","play_pause","pause","stop","record","fast_forward","next"];function rp(t,e,s={}){const i=(t=>{const e=t.trim().replace(/([a-z0-9])([A-Z])/g,"$1_$2").toLowerCase().replace(/\+$/,"_up").replace(/([a-z])-$/,"$1_down").replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"");return ip[e]??e})(e),o=s[e]?.trim(),a=op[i];if(a)return{command:e,norm:i,label:o||t.t(a.key),icon:a.icon,group:a.group};const n=i.match(/^input_?(\d{1,2})$/);if(n){const s=Number(n[1]);return{command:e,norm:i,label:o||t.t("rc_input_n",{n:s}),icon:s>=1&&s<=9?ap[s-1]:"M19,11H17V9H15V11H13V13H15V15H17V13H19V19H5V5H19M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M9,11V10H10V11M12,14V10C12,8.89 11.1,8 10,8H9A2,2 0 0,0 7,10V11C7,12.11 7.9,13 9,13H10V14H7V16H10A2,2 0 0,0 12,14Z",group:"inputs"}}const r=i.match(/^hdmi_?(\d{1,2})$/);if(r)return{command:e,norm:i,label:o||t.t("rc_hdmi_n",{n:Number(r[1])}),icon:"M18,7V4A2,2 0 0,0 16,2H8A2,2 0 0,0 6,4V7H5V13L8,19V22H16V19L19,13V7H18M8,4H16V7H14V5H13V7H11V5H10V7H8V4Z",group:"inputs"};const l=i.match(/^(?:num_?|number_?|digit_?|key_?)?(\d)$/);return l?{command:e,norm:l[1],label:o||l[1],group:"digits"}:{command:e,norm:i,label:o||tp(e),icon:Ce,group:"more"}}const lp=t=>new Promise(e=>window.setTimeout(e,t)),cp=(t,e)=>({card:t.id,key:e.command,label:e.label,domain:"remote",service:"send_command",data:{entity_id:t.entity,device:t.device,command:e.command}}),dp={power:{label:"rc_power",icon:as},menu:{label:"rc_back",icon:Pt},home:{label:"atv_home",icon:Zs},up:{label:"rc_up",icon:Xt},down:{label:"rc_down",icon:Kt},left:{label:"rc_left",icon:Yt},right:{label:"rc_right",icon:Gt},select:{label:"atv_select",icon:rs},play_pause:{label:"rc_play_pause",icon:is},skip_backward:{label:"atv_skip_back",icon:"M12.5,3C17.15,3 21.08,6.03 22.47,10.22L20.1,11C19.05,7.81 16.04,5.5 12.5,5.5C10.54,5.5 8.77,6.22 7.38,7.38L10,10H3V3L5.6,5.6C7.45,4 9.85,3 12.5,3M10,12V22H8V14H6V12H10M18,14V20C18,21.11 17.11,22 16,22H14A2,2 0 0,1 12,20V14A2,2 0 0,1 14,12H16C17.11,12 18,12.9 18,14M14,14V20H16V14H14Z"},skip_forward:{label:"atv_skip_forward",icon:"M10,12V22H8V14H6V12H10M18,14V20C18,21.11 17.11,22 16,22H14A2,2 0 0,1 12,20V14A2,2 0 0,1 14,12H16C17.11,12 18,12.9 18,14M14,14V20H16V14H14M11.5,3C14.15,3 16.55,4 18.4,5.6L21,3V10H14L16.62,7.38C15.23,6.22 13.46,5.5 11.5,5.5C7.96,5.5 4.95,7.81 3.9,11L1.53,10.22C2.92,6.03 6.85,3 11.5,3Z"},volume_up:{label:"rc_volume_up",icon:Qs},volume_down:{label:"rc_volume_down",icon:Gs},mute:{label:"rc_mute",icon:Xs},apps:{label:"atv_apps",icon:St}},pp=Object.keys(dp),hp=["up","down","left","right"],up=(t,e,s)=>e.labels?.[s]?.trim()||t.t(dp[s].label),gp=(t,e)=>{const s=t.entities?.[e]?.device_id;return s?t.devices?.[s]:void 0},mp=(t,e)=>{const s=gp(t,e);return s?.name_by_user||s?.name||wi(t,e)},fp=t=>t.replace(/[\u00a0\u2007\u202f]/g," ").trim();let bp=class extends dt{constructor(){super(...arguments),this.asleep=new Set,this.queue=Promise.resolve(),this.waiting=0,this.round=0,this.stopHold=()=>{this.hold&&(this.hold.stop=!0),this.hold=void 0},this.isLit=t=>this.sent?.card===t.card&&this.sent.command===t.key,this.padMove=t=>{const e=this.gesture;if(!e||t.pointerId!==e.pointer||e.held)return;const s=t.clientX-e.x,i=t.clientY-e.y;if(Math.hypot(s,i)<34)return;clearTimeout(e.timer),e.moved=!0,e.x=t.clientX,e.y=t.clientY,this.padDown=void 0;const o=e.presses[Math.abs(s)>Math.abs(i)?s>0?"right":"left":i>0?"down":"up"];o&&(navigator.vibrate?.(5),this.queued(o))},this.padUp=t=>{const e=this.gesture;e&&t.pointerId===e.pointer&&(this.padCancel(),!e.held&&!e.moved&&e.zone&&e.presses[e.zone]&&this.press(e.presses[e.zone]))},this.padCancel=()=>{const t=this.gesture;t&&(this.gesture=void 0,clearTimeout(t.timer),t.held&&this.stopHold(),this.padDown=void 0)}}firstUpdated(){this.load()}disconnectedCallback(){super.disconnectedCallback(),this.stopHold(),this.padCancel(),this.round++,clearTimeout(this.sentTimer)}async load(){try{const t=await this.ctx.hass.callWS({type:"smartnest_pro/remotes/list"});this.found=Array.isArray(t?.remotes)?t.remotes:[]}catch{this.found="error"}}async send(t){const e=await this.ctx.hass.callService(t.domain,t.service,t.data).catch(()=>{});return!0===e?.success&&(t.done?.(),this.sent={card:t.card,command:t.key,label:t.label},clearTimeout(this.sentTimer),this.sentTimer=window.setTimeout(()=>this.sent=void 0,1400),!0)}queued(t){if(this.waiting>=5)return Promise.resolve(!1);this.waiting++;const e=this.round,s=this.queue.then(async()=>{if(e!==this.round)return!1;const s=await this.send(t);return s||this.round++,s});return this.queue=s.finally(()=>this.waiting--),s}press(t){navigator.vibrate?.(8),this.queued(t)}repeat(t){this.stopHold();const e={stop:!1};this.hold=e,(async()=>{for(let s=0;s<30&&!e.stop;s++){const e=Date.now();if(!(await this.queued(t)))break;await lp(Math.max(0,(0===s?500:350)-(Date.now()-e)))}this.hold===e&&(this.hold=void 0)})()}startHold(t,e){if(0===t.button&&!t.currentTarget.disabled){try{t.currentTarget.setPointerCapture(t.pointerId)}catch{}navigator.vibrate?.(8),this.repeat(e)}}key(t,e,s="key",i=!1){const o=cp(t,e),a="chip-key"===s?B`${e.icon?Ki(e.icon,18):K}<span dir="auto">${e.label}</span>`:e.icon?Ki(e.icon,s.includes("small")?20:24):B`<span class="txt">${e.label}</span>`,n="back"===e.norm&&this.ctx.rtl;return B`<button class="${s} ${this.isLit(o)?"sent":""} ${n?"flip":""}" title=${e.label} aria-label=${e.label} ?disabled=${i} @click=${()=>this.press(o)}>${a}</button>`}rocker(t,e,s,i,o,a=o){if(!t&&!e)return K;const n=(t,e,s)=>{if(!t)return B`<span class="half blank"></span>`;const o=this.isLit(t);return i?B`<button
            class="half ${o?"sent":""}"
            title=${t.label}
            aria-label=${t.label}
            ?disabled=${s}
            @pointerdown=${e=>this.startHold(e,t)}
            @pointerup=${this.stopHold}
            @pointercancel=${this.stopHold}
            @pointerleave=${this.stopHold}
            @lostpointercapture=${this.stopHold}
            @contextmenu=${wo}
            @click=${e=>{0===e.detail&&this.press(t)}}
          >
            ${Ki(e,24)}
          </button>`:B`<button class="half ${o?"sent":""}" title=${t.label} aria-label=${t.label} ?disabled=${s} @click=${()=>this.press(t)}>${Ki(e,24)}</button>`};return B`<div class="rocker">${n(t,os,o)}<span class="rocker-cap">${s}</span>${n(e,Ge,a)}</div>`}dpad(t,e,s){const i=(i,o)=>{const a=e.get(i);return a?B`<div style="grid-area:${o}">${this.key(t,a,"ok"===i?"key ok":"key arrow",s)}</div>`:K};return B`<div class="dpad">${i("up","u")}${i("left","l")}${i("ok","c")}${i("right","r")}${i("down","d")}</div>`}buttonsOf(t,e=!1){const s=Array.isArray(this.found)?this.found.find(e=>e.entity_id===t.entity):void 0;return(s?.devices[t.device]??[]).filter(s=>e||!(t.hidden??[]).includes(s)).map(e=>rp(this.ctx,e,t.labels))}shell(t,e,s,i=""){const o=this.sent?.card===t.id;return B`<section class="glass remote ${i}" aria-label=${ep(t)}>
      <span class="ir ${o?"lit":""}" aria-hidden="true"></span>
      <header class="head">
        <span class="badge">${Ki(Gd[t.kind??"remote"],22)}</span>
        <span class="titles">
          <span class="name" dir="auto">${ep(t)}</span>
          <span class="sub"><bdi>${e}</bdi></span>
        </span>
      </header>
      <div class="note" role="status" aria-live="polite">${o?B`✓ ${this.sent.label}`:K}</div>
      ${s}
    </section>`}card(t){const e=this.ctx,{t:s,hass:i}=e,o=i.states[t.entity],a=!o||"unavailable"===o.state,n=this.buttonsOf(t),r=new Map;for(const x of n)r.has(x.norm)||r.set(x.norm,x);const l=t=>n.filter(e=>e.group===t&&r.get(e.norm)===e),c=l("top"),d=c.filter(t=>t.norm.startsWith("power")),p=c.filter(t=>"input"===t.norm),h=c.filter(t=>"mute"===t.norm),u=l("dpad").length>0,g=l("media").sort((t,e)=>np.indexOf(t.norm)-np.indexOf(e.norm)),m=l("digits").sort((t,e)=>("0"===t.norm?10:+t.norm)-("0"===e.norm?10:+e.norm)),f=e=>e?cp(t,e):void 0;let b;return b=void 0===this.found?B`<div class="empty">${s("loading")}</div>`:"error"===this.found?B`<div class="empty">${s("remote_list_failed")}</div>`:n.length?B`
        ${c.length?B`<div class="row top">
              <div class="slot">${d.map(e=>this.key(t,e,"power"===e.norm?"key power":"key",a))}</div>
              <div class="slot">${p.map(e=>this.key(t,e,"key",a))}</div>
              <div class="slot">${h.map(e=>this.key(t,e,"key",a))}</div>
            </div>`:K}
        ${r.has("volume_up")||r.has("volume_down")||r.has("channel_up")||r.has("channel_down")||u?B`<div class="row rockers">
              ${this.rocker(f(r.get("volume_up")),f(r.get("volume_down")),s("remote_vol"),!0,a)}
              ${u?this.dpad(t,r,a):K}
              ${this.rocker(f(r.get("channel_up")),f(r.get("channel_down")),s("remote_ch"),!1,a)}
            </div>`:K}
        ${l("nav").length?B`<div class="row wrap">${l("nav").map(e=>this.key(t,e,"key small",a))}</div>`:K}
        ${g.length?B`<div class="row wrap media">${g.map(e=>this.key(t,e,"key small",a))}</div>`:K}
        ${m.length?B`<div class="digits">${m.map(e=>this.key(t,e,"0"===e.norm?"key digit zero":"key digit",a))}</div>`:K}
        ${l("inputs").length?B`<div class="cap">${s("remote_inputs")}</div>
              <div class="chips">${l("inputs").map(e=>this.key(t,e,"chip-key",a))}</div>`:K}
        ${l("more").length?B`<div class="cap">${s("remote_more")}</div>
              <div class="chips">${l("more").map(e=>this.key(t,e,"chip-key",a))}</div>`:K}
      `:B`<div class="empty">${s("remote_no_buttons")}</div>`,this.shell(t,a?s("remote_offline"):wi(i,t.entity),b,a?"off":"")}atvPress(t,e,s=e){return{card:t.id,key:e,label:up(this.ctx,t,e),domain:"remote",service:"send_command",data:{entity_id:t.entity,command:s,delay_secs:0}}}atvPower(t,e,s){const i=this.ctx,o=t.labels?.power?.trim();if(!e)return{card:t.id,key:"power",label:o||i.t("atv_connect"),domain:"remote",service:"turn_on",data:{entity_id:t.entity}};const a=s?i.hass.states[s]:void 0,n=a?"standby"===a.state||"off"===a.state:this.asleep.has(t.id);return{...this.atvPress(t,"power",n?"wakeup":"suspend"),label:o||i.t(n?"atv_wake":"atv_sleep"),done:()=>n?this.asleep.delete(t.id):this.asleep.add(t.id)}}atvVolume(t,e){const s=this.ctx,i=t.hidden??[],o=t.volume?e.find(e=>e.id===t.volume&&!e.preset):void 0;if(!o){const e=s.hass.states[t.entity];return{up:i.includes("volume_up")?void 0:this.atvPress(t,"volume_up"),down:i.includes("volume_down")?void 0:this.atvPress(t,"volume_down"),off:!e||"on"!==e.state}}if(!Array.isArray(this.found))return;const a=new Map;for(const l of this.buttonsOf(o,!0))a.has(l.norm)||a.set(l.norm,l);const n=e=>{const n=a.get(e);return n&&!i.includes(e)?{...cp(o,n),card:t.id,key:e,label:up(s,t,e)}:void 0},r=s.hass.states[o.entity];return{up:n("volume_up"),down:n("volume_down"),mute:n("mute"),off:!r||"unavailable"===r.state}}padStart(t,e,s){if(0!==t.button||this.gesture)return;const i=t.currentTarget;if(i.classList.contains("disabled"))return;try{i.setPointerCapture(t.pointerId)}catch{}const o=((t,e,s)=>{const i=t.getBoundingClientRect(),o=e-(i.left+i.width/2),a=s-(i.top+i.height/2),n=Math.hypot(o,a);if(!(n>i.width/2+6))return n<.46*i.width/2?"select":Math.abs(o)>Math.abs(a)?o>0?"right":"left":a>0?"down":"up"})(i,t.clientX,t.clientY),a={pointer:t.pointerId,x:t.clientX,y:t.clientY,zone:o,presses:e,moved:!1,held:!1},n=o?e[o]:void 0;n&&"select"!==o&&(a.timer=window.setTimeout(()=>{a.held=!0,navigator.vibrate?.(8),this.repeat(n)},420)),this.gesture=a,this.padDown=n?`${s}:${o}`:void 0}clickpad(t,e){const s=t.hidden??[],i={};for(const a of[...hp,"select"])s.includes(a)||(i[a]=this.atvPress(t,a));if(!Object.keys(i).length)return K;const o=s=>{const o=i[s];if(!o)return K;const a=`${"select"===s?"select":`arrow ${s}`} ${this.padDown===`${t.id}:${s}`?"pressing":""} ${this.isLit(o)?"sent":""}`;return B`<button class=${a} title=${o.label} aria-label=${o.label} ?disabled=${e} @click=${t=>0===t.detail&&this.press(o)}>
        ${"select"===s?K:Ki(dp[s].icon,26)}
      </button>`};return B`<div
      class="clickpad ${e?"disabled":""}"
      role="group"
      aria-label=${this.ctx.t("atv_pad")}
      @pointerdown=${e=>this.padStart(e,i,t.id)}
      @pointermove=${this.padMove}
      @pointerup=${this.padUp}
      @pointercancel=${this.padCancel}
      @lostpointercapture=${this.padCancel}
      @contextmenu=${wo}
      @keydown=${t=>{const s={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right"}[t.key];s&&!e&&(t.preventDefault(),i[s]&&this.press(i[s]))}}
    >
      ${o("up")}${o("left")}${o("right")}${o("down")}${o("select")}
    </div>`}atvKey(t,e,s,i="key",o={}){return B`<button
      class="${i} ${this.isLit(t)?"sent":""} ${o.flip?"flip":""}"
      title=${o.title??t.label}
      aria-label=${t.label}
      ?disabled=${s}
      @click=${()=>this.press(t)}
    >
      ${Ki(e,i.includes("small")?22:24)}
    </button>`}openApps(t,e){const s=this.ctx;s.showSheet({title:up(s,t,"apps"),subtitle:ep(t),icon:St,render:s=>B`<sn-atv-apps
          .ctx=${s}
          .entity=${e}
          .pick=${i=>{s.closeSheet(),this.press({card:t.id,key:"apps",label:fp(i),domain:"media_player",service:"select_source",data:{entity_id:e,source:i}})}}
        ></sn-atv-apps>`})}atvCard(t,e){const s=this.ctx,{t:i,hass:o}=s,a=o.states[t.entity],n=!a||"unavailable"===a.state,r=!n&&"off"!==a.state,l=!r,c=t.hidden??[],d=t=>!c.includes(t),p=((t,e)=>Fi(t,e).find(t=>t.startsWith("media_player.")))(o,t.entity),h=p?o.states[p]:void 0,u=!!h&&r&&("standby"===h.state||"off"===h.state),g=!!h&&r&&("playing"===h.state||"paused"===h.state),m="string"==typeof h?.attributes.app_name?h.attributes.app_name:void 0,f=r&&Array.isArray(h?.attributes.source_list)?h.attributes.source_list.filter(t=>"string"==typeof t):[],b=n?i("remote_offline"):r?u?i("atv_asleep"):m??wi(o,t.entity):i("atv_disconnected"),x=d("power")?this.atvPower(t,r,p):void 0,v=d("menu")?this.atvPress(t,"menu"):void 0,y=d("home")?this.atvPress(t,"home"):void 0,$={...this.atvPress(t,"home","home_hold"),label:i("atv_home_hold")},w=this.atvVolume(t,e),_=!!(d("apps")&&p&&f.length),k=g?(()=>{const t=h.attributes,e="string"==typeof t.entity_picture?t.entity_picture:void 0,i=t.media_title||m||wi(o,p),a=[t.media_artist??t.media_series_title,m].filter(t=>"string"==typeof t&&t&&t!==i).join(" · ");return B`<button class="np" title=${i} @click=${()=>s.openEntity(p)}>
            <span class="art">${e?B`<img src=${e} alt="" loading="lazy" />`:Ki("M21,3H3C1.89,3 1,3.89 1,5V17A2,2 0 0,0 3,19H8V21H16V19H21A2,2 0 0,0 23,17V5C23,3.89 22.1,3 21,3M21,17H3V5H21M16,11L9,15V7",24)}</span>
            <span class="np-text">
              <span class="np-title"><bdi>${i}</bdi></span>
              ${a?B`<span class="np-sub"><bdi>${a}</bdi></span>`:K}
            </span>
            <span class="np-state">${Ki("playing"===h.state?ss:Je,18)}</span>
          </button>`})():K,C=y?B`<button
          class="key ${this.isLit(y)||this.isLit($)?"sent":""}"
          title="${y.label} · ${i("atv_home_hold")}"
          aria-label=${y.label}
          ?disabled=${l}
          @pointerdown=${t=>{t.currentTarget.disabled||yo(t,()=>this.press($))}}
          @contextmenu=${wo}
          @click=${()=>this.press(y)}
        >
          ${Ki(dp.home.icon,24)}
        </button>`:K,H=["skip_backward","play_pause","skip_forward"].filter(d),V=w?this.rocker(w.up,w.down,i("remote_vol"),!0,w.off):K,M=w?.mute?this.atvKey(w.mute,dp.mute.icon,w.off):K,L=_?B`<button class="key" title=${up(s,t,"apps")} aria-label=${up(s,t,"apps")} ?disabled=${l} @click=${()=>this.openApps(t,p)}>
          ${Ki(dp.apps.icon,24)}
        </button>`:K,A=B`
      ${x||v||y?B`<div class="row trio">
            <div>${x?this.atvKey(x,dp.power.icon,n,"key power"):K}</div>
            <div>${v?this.atvKey(v,dp.menu.icon,l,"key",{flip:s.rtl}):K}</div>
            <div>${C}</div>
          </div>`:K}
      ${this.clickpad(t,l)}
      ${H.length?B`<div class="row trio media">
            ${["skip_backward","play_pause","skip_forward"].map(e=>B`<div>${d(e)?this.atvKey(this.atvPress(t,e),dp[e].icon,l,"play_pause"===e?"key":"key small"):K}</div>`)}
          </div>`:K}
      ${V!==K||M!==K||L!==K?B`<div class="row trio volume">
            <div>${M}</div>
            <div>${V}</div>
            <div>${L}</div>
          </div>`:K}
      ${k}
    `;return this.shell(t,b,A,"atv "+(n?"off":""))}render(){const t=this.ctx,e=Jd(t.config),s=t.editing&&t.isAdmin?B`<button
            class="action"
            @click=${async()=>{var t,e;await this.load(),t=this.ctx,e=this.found,t.showSheet({title:t.t("remotes"),icon:ls,render:t=>{const{t:s,hass:i}=t,o=Jd(t.config),a=t=>{if(t.preset)return pp;const s=Array.isArray(e)?e.find(e=>e.entity_id===t.entity)?.devices[t.device]??[]:[],i=[...Object.keys(t.labels??{}),...t.hidden??[]].filter(t=>!s.includes(t));return[...s,...new Set(i)]},n=Array.isArray(e)?e.flatMap(t=>Object.keys(t.devices).filter(e=>!o.some(s=>s.entity===t.entity_id&&s.device===e)).map(e=>({entity:t.entity_id,device:e}))):[],r=Array.isArray(e)?((t,e)=>e.filter(e=>"apple_tv"===e.platform&&!/^homepod/i.test(String(gp(t,e.entity_id)?.model??"").trim())))(i,e).filter(t=>!o.some(e=>e.entity===t.entity_id&&"apple_tv"===e.preset)).map(t=>({entity:t.entity_id,name:mp(i,t.entity_id)})):[];return B`
        ${ud(o,t=>t.id,(n,r)=>{const l=a(n),c=n.hidden??[];return B`<fieldset class="field" style="border:1px solid rgba(255,255,255,.18);border-radius:14px;padding:10px 12px;margin:12px 0">
              <legend style="padding:0 6px;font-size:13px;color:var(--sn-text-dim)">
                ${wi(i,n.entity)} · <span dir="ltr">${n.preset?Xd[n.preset].name:n.device}</span>
              </legend>
              ${vo(s("remote_name"),n.name,e=>$p(t,n.id,t=>({...t,name:e.trim().slice(0,80)})))}
              ${xo(s("remote_kind"),n.kind??"remote",Yd.map(t=>[t,s(`kind_${t}`)]),e=>$p(t,n.id,t=>({...t,kind:e})))}
              ${n.preset?B`${xo(s("remote_volume_via"),o.some(t=>t.id===n.volume&&!t.preset)?n.volume:"",[["",s("remote_volume_own")],...o.filter(t=>t.id!==n.id&&!t.preset).map(t=>[t.id,ep(t)])],e=>$p(t,n.id,t=>t.preset?{...t,volume:e||void 0}:t))}
                    <p class="field-hint" style="margin:-10px 0 14px">${s("remote_volume_hint")}</p>`:K}
              <details style="margin:0 0 12px">
                <summary style="cursor:pointer;font-size:14px;padding:6px 0">${s("remote_buttons",{n:l.length})}</summary>
                ${l.length?B`<p class="field-hint" style="margin:4px 0 10px">${s("remote_buttons_hint")}</p>
                      ${l.map(e=>{const i=n.preset?t.t(dp[e].label):rp(t,e).label;return B`<div style="display:grid;grid-template-columns:auto 1fr;align-items:center;gap:10px;margin-bottom:10px">
                          <input
                            type="checkbox"
                            style="width:22px;height:22px;accent-color:var(--sn-accent-strong)"
                            aria-label=${s("show")}
                            .checked=${!c.includes(e)}
                            @change=${s=>{const i=s.target.checked;$p(t,n.id,t=>({...t,hidden:i?(t.hidden??[]).filter(t=>t!==e):[...new Set([...t.hidden??[],e])]}))}}
                          />
                          <label style="display:grid;gap:3px;min-width:0">
                            <input
                              type="text"
                              maxlength="40"
                              placeholder=${i}
                              .value=${n.labels?.[e]??""}
                              @change=${s=>{const i=s.target.value.trim().slice(0,40);$p(t,n.id,t=>{const s={...t.labels??{}};return i?s[e]=i:delete s[e],{...t,labels:s}})}}
                            />
                            <small dir="ltr" style="justify-self:start;font-size:11px;color:var(--sn-text-faint)">${e}</small>
                          </label>
                        </div>`})}`:B`<p class="field-hint">${s("error"===e?"remote_list_failed":"remote_no_buttons")}</p>`}
              </details>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <button class="round" aria-label=${s("move_up")} ?disabled=${0===r} @click=${()=>yp(t,t=>wp(t,r,r-1))}>${Ki(Ot,18)}</button>
                <button class="round" aria-label=${s("move_down")} ?disabled=${r===o.length-1} @click=${()=>yp(t,t=>wp(t,r,r+1))}>${Ki(zt,18)}</button>
                <button
                  class="round"
                  aria-label=${s("delete")}
                  @click=${()=>yp(t,t=>t.filter(t=>t.id!==n.id).map(t=>t.preset&&t.volume===n.id?{...t,volume:void 0}:t))}
                >
                  ${Ki(oe,18)}
                </button>
              </div>
            </fieldset>`})}
        <label class="field" style="margin-top:12px">
          <span>${s("add_remote")}</span>
          ${void 0===e?B`<small class="field-hint">${s("loading")}</small>`:"error"===e?B`<small class="field-hint">${s("remote_list_failed")}</small>`:n.length||r.length?B`<select
                    @change=${e=>{const s=e.target,[i,o]=[s.value[0],Number(s.value.slice(1))];s.value="";const a="a"===i?r[o]:void 0,l="l"===i?n[o]:void 0;a?yp(t,t=>[...t,{id:hi(),name:a.name.slice(0,80),entity:a.entity,preset:"apple_tv",kind:"tv"}]):l&&yp(t,t=>[...t,{id:hi(),name:tp(l.device),entity:l.entity,device:l.device,kind:sp(l.device)}])}}
                  >
                    <option value="" selected>${s("choose")}</option>
                    ${r.map((t,e)=>B`<option value="a${e}">${t.name}</option>`)}
                    ${n.map((t,e)=>B`<option value="l${e}">${wi(i,t.entity)} · ${t.device}</option>`)}
                  </select>`:o.length?B`<small class="field-hint">${s("remote_all_added")}</small>`:B`<small class="field-hint">${s("remote_none_found")}</small>`}
        </label>
      `}})}}
          >
            ${Ki(te,18)}${t.t("settings")}
          </button>`:K;return B`
      ${Hc(t.t("remotes"),[],s)}
      ${e.length?B`<div class="grid" style="--min: 300px">${ud(e,t=>t.id,t=>t.preset?this.atvCard(t,e):this.card(t))}</div>`:B`<div class="glass card"><div class="empty">${t.t("remotes_hint")}</div></div>`}
    `}};bp.styles=[ao,Vc,r`
      .remote {
        display: flex;
        flex-direction: column;
        gap: 16px;
        padding: 26px 20px 24px;
        border-radius: 40px;
        overflow: hidden;
      }
      .remote.off .row,
      .remote.off .chips,
      .remote.off .digits {
        opacity: 0.45;
      }
      /* The IR window at the top: it glows when a button goes through. */
      .ir {
        position: absolute;
        top: 10px;
        left: 50%;
        width: 34px;
        height: 6px;
        margin-left: -17px;
        border-radius: 99px;
        background: rgba(0, 0, 0, 0.32);
        transition: background 0.2s ease, box-shadow 0.2s ease;
      }
      .ir.lit {
        background: var(--sn-accent);
        box-shadow: 0 0 14px var(--sn-accent-glow);
      }
      .head {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .badge {
        display: grid;
        place-items: center;
        flex: none;
        width: 44px;
        height: 44px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.1);
        color: var(--sn-text);
      }
      .titles {
        display: grid;
        min-width: 0;
      }
      .name {
        font-size: 18px;
        line-height: 1.3;
        overflow-wrap: anywhere;
      }
      .sub {
        font-size: 12px;
        color: var(--sn-text-dim);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .note {
        min-height: 18px;
        margin-top: -10px;
        font-size: 13px;
        color: var(--sn-accent);
        text-align: center;
      }
      .row {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 14px;
      }
      .row.top {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
      }
      .row.top .slot {
        display: flex;
        gap: 10px;
      }
      .row.top .slot:first-child {
        justify-content: flex-start;
      }
      .row.top .slot:last-child {
        justify-content: flex-end;
      }
      .row.wrap {
        flex-wrap: wrap;
        gap: 10px;
      }
      /* Physical directions and a player's order: the same in Arabic and English. */
      .rockers,
      .media,
      .dpad,
      .digits {
        direction: ltr;
      }
      .rockers {
        gap: 22px;
        padding: 4px 0;
      }
      .key {
        display: grid;
        place-items: center;
        flex: none;
        width: 56px;
        height: 56px;
        padding: 0;
        border-radius: 50%;
        border: 1px solid var(--sn-glass-border);
        background: var(--sn-chip);
        color: var(--sn-text);
        font: inherit;
        cursor: pointer;
        -webkit-touch-callout: none;
        user-select: none;
        transition: transform 0.12s ease, background 0.2s ease, box-shadow 0.2s ease, color 0.2s ease;
      }
      /* 52 px at least: wall screens make every button that tall. */
      .key.small {
        width: 52px;
        height: 52px;
      }
      .key.power {
        color: var(--sn-warm, #ff8a7a);
      }
      .flip svg {
        transform: scaleX(-1);
      }
      .key .txt {
        font-size: 14px;
        font-weight: 500;
      }
      .key:active:not(:disabled),
      .chip-key:active:not(:disabled),
      .half:active:not(:disabled) {
        transform: scale(0.93);
      }
      .key.sent,
      .chip-key.sent,
      .half.sent {
        background: var(--sn-accent);
        color: #22301a;
        box-shadow: 0 0 18px var(--sn-accent-glow);
      }
      button:disabled {
        cursor: default;
      }
      .rocker {
        display: grid;
        grid-template-rows: 1fr auto 1fr;
        justify-items: center;
        width: 64px;
        padding: 4px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: var(--sn-chip);
      }
      .half {
        display: grid;
        place-items: center;
        width: 56px;
        height: 64px;
        padding: 0;
        border: 0;
        border-radius: 999px;
        background: transparent;
        color: var(--sn-text);
        cursor: pointer;
        touch-action: none;
        -webkit-touch-callout: none;
        user-select: none;
        transition: transform 0.12s ease, background 0.2s ease, box-shadow 0.2s ease, color 0.2s ease;
      }
      .half.blank {
        cursor: default;
      }
      .rocker-cap {
        font-size: 11px;
        letter-spacing: 0.04em;
        color: var(--sn-text-dim);
      }
      .dpad {
        display: grid;
        grid-template-areas: ". u ." "l c r" ". d .";
        grid-template-columns: repeat(3, 54px);
        grid-template-rows: repeat(3, 54px);
        place-items: center;
        padding: 6px;
        border-radius: 50%;
        border: 1px solid var(--sn-glass-border);
        background: rgba(255, 255, 255, 0.05);
      }
      .dpad .key {
        width: 52px;
        height: 52px;
      }
      .dpad .key.arrow {
        border-color: transparent;
        background: transparent;
      }
      .dpad .key.ok {
        background: var(--sn-glass-strong);
      }
      .digits {
        display: grid;
        grid-template-columns: repeat(3, 56px);
        justify-content: center;
        gap: 10px 18px;
      }
      .digits .zero {
        grid-column: 2;
      }
      .cap {
        margin: 2px 0 -6px;
        font-size: 12px;
        color: var(--sn-text-dim);
      }
      .chips {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
        gap: 8px;
      }
      .chip-key {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        min-height: 46px;
        padding: 0 14px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: var(--sn-chip);
        color: var(--sn-text);
        font: inherit;
        font-size: 14px;
        text-align: start;
        cursor: pointer;
        -webkit-touch-callout: none;
        user-select: none;
        transition: transform 0.12s ease, background 0.2s ease, box-shadow 0.2s ease, color 0.2s ease;
      }
      .chip-key svg {
        color: var(--sn-text-dim);
      }
      .chip-key.sent svg {
        color: inherit;
      }
      .chip-key span {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .empty {
        min-height: 70px;
        color: var(--sn-text-dim);
        font-size: 14px;
      }
      /* Apple TV: rows of three whose columns line up under one another. */
      .row.trio {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 0;
      }
      .row.trio > div {
        display: flex;
        align-items: center;
        justify-content: center;
        min-width: 0;
      }
      /* Like the learned remotes' rockers: volume, mute and apps sit the same way in Arabic and English. */
      .row.volume {
        direction: ltr;
        padding-top: 2px;
      }
      .atv:not(.off) button:disabled {
        opacity: 0.45;
      }
      .np {
        display: grid;
        grid-template-columns: 52px minmax(0, 1fr) auto;
        align-items: center;
        gap: 12px;
        width: 100%;
        margin-top: 2px;
        padding-block: 8px;
        padding-inline: 8px 14px;
        border-radius: 20px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(0, 0, 0, 0.12);
        color: var(--sn-text);
        font: inherit;
        text-align: start;
        cursor: pointer;
      }
      .np .art {
        display: grid;
        place-items: center;
        width: 52px;
        height: 52px;
        border-radius: 12px;
        overflow: hidden;
        background: rgba(255, 255, 255, 0.08);
        color: var(--sn-text-dim);
      }
      .np img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .np-text {
        display: grid;
        gap: 2px;
        min-width: 0;
      }
      .np-title,
      .np-sub {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .np-title {
        font-size: 15px;
      }
      .np-sub {
        font-size: 12px;
        color: var(--sn-text-dim);
      }
      .np-state {
        display: grid;
        color: var(--sn-accent);
      }
      /* The Siri remote's clickpad: arrows on the ring (and swipes across it), select in the middle. */
      .clickpad {
        position: relative;
        flex: none;
        width: 212px;
        height: 212px;
        margin: 2px auto;
        border-radius: 50%;
        border: 1px solid var(--sn-glass-border);
        background: radial-gradient(circle at 50% 28%, rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0.04) 64%), var(--sn-chip);
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.16),
          0 10px 26px rgba(0, 0, 0, 0.14);
        direction: ltr;
        touch-action: none;
        cursor: pointer;
        user-select: none;
        -webkit-user-select: none;
        -webkit-touch-callout: none;
      }
      .clickpad.disabled {
        opacity: 0.45;
        cursor: default;
      }
      .clickpad button {
        position: absolute;
        display: grid;
        place-items: center;
        padding: 0;
        border: 0;
        background: transparent;
        color: var(--sn-text-dim);
        font: inherit;
        cursor: inherit;
        transition: transform 0.12s ease, background 0.2s ease, box-shadow 0.2s ease, color 0.2s ease;
      }
      .clickpad button:disabled {
        opacity: 1;
      }
      .clickpad button:focus-visible {
        outline: 2px solid var(--sn-accent);
        outline-offset: -2px;
      }
      .clickpad .arrow {
        width: 58px;
        height: 58px;
        border-radius: 50%;
      }
      .arrow.up {
        top: 6px;
        left: calc(50% - 29px);
      }
      .arrow.down {
        bottom: 6px;
        left: calc(50% - 29px);
      }
      .arrow.left {
        left: 6px;
        top: calc(50% - 29px);
      }
      .arrow.right {
        right: 6px;
        top: calc(50% - 29px);
      }
      .clickpad .select {
        inset: 0;
        width: 96px;
        height: 96px;
        margin: auto;
        border-radius: 50%;
        border: 1px solid var(--sn-glass-border);
        background: radial-gradient(circle at 50% 30%, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.06) 70%), var(--sn-chip);
        box-shadow:
          0 4px 14px rgba(0, 0, 0, 0.14),
          inset 0 1px 0 rgba(255, 255, 255, 0.18);
      }
      .clickpad .pressing {
        background: rgba(255, 255, 255, 0.16);
        color: var(--sn-text);
        transform: scale(0.94);
      }
      .clickpad .sent {
        background: var(--sn-accent);
        color: #22301a;
        box-shadow: 0 0 18px var(--sn-accent-glow);
      }
    `],qd([mt({attribute:!1})],bp.prototype,"ctx",2),qd([ft()],bp.prototype,"found",2),qd([ft()],bp.prototype,"sent",2),qd([ft()],bp.prototype,"padDown",2),bp=qd([ht("sn-remotes-page")],bp);let xp=class extends dt{constructor(){super(...arguments),this.entity="",this.query=""}render(){const{hass:t,t:e}=this.ctx,s=t.states[this.entity]?.attributes??{},i=Array.isArray(s.source_list)?s.source_list.filter(t=>"string"==typeof t):[],o=bi(fp(String(s.app_name??s.source??""))),a=bi(this.query),n=a?i.filter(t=>bi(fp(t)).includes(a)):i;return B`
      ${i.length>8?B`<label class="search">
            ${Ki(Ue,18)}
            <input type="search" placeholder=${e("atv_apps_search")} aria-label=${e("atv_apps_search")} .value=${this.query} @input=${t=>this.query=t.target.value} />
          </label>`:K}
      <div class="apps">
        ${n.map(t=>{const e=fp(t);return B`<button class="app ${o&&bi(e)===o?"on":""}" title=${e} @click=${()=>this.pick?.(t)}>
            <span class="tile" style="--h:${(t=>[...t].reduce((t,e)=>(31*t+(e.codePointAt(0)??0))%360,7))(e)}" aria-hidden="true">${(t=>[...t.trim()][0]?.toLocaleUpperCase()??"?")(e)}</span>
            <span class="label" dir="auto">${e}</span>
          </button>`})}
      </div>
      ${n.length?K:B`<p class="none">${e("atv_no_apps")}</p>`}
    `}};xp.styles=r`
    :host {
      display: block;
    }
    .search {
      position: sticky;
      top: 0;
      z-index: 1;
      display: flex;
      align-items: center;
      gap: 8px;
      height: 44px;
      margin-bottom: 14px;
      padding: 0 14px;
      border-radius: 14px;
      border: 1px solid var(--sn-glass-border);
      background: var(--sn-glass-strong);
      color: var(--sn-text-dim);
    }
    .search input {
      flex: 1;
      min-width: 0;
      height: 100%;
      border: 0;
      outline: 0;
      background: transparent;
      color: var(--sn-text);
      font: inherit;
      font-size: 15px;
    }
    .apps {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
      gap: 14px 8px;
    }
    .app {
      display: grid;
      justify-items: center;
      align-content: start;
      gap: 7px;
      min-width: 0;
      padding: 8px 4px;
      border: 0;
      border-radius: 18px;
      background: transparent;
      color: var(--sn-text);
      font: inherit;
      cursor: pointer;
      transition: background 0.2s ease, transform 0.12s ease;
    }
    .app:hover {
      background: rgba(255, 255, 255, 0.07);
    }
    .app:active {
      transform: scale(0.95);
    }
    .tile {
      display: grid;
      place-items: center;
      width: 64px;
      height: 64px;
      border-radius: 16px;
      background: linear-gradient(160deg, hsl(var(--h) 52% 56%), hsl(var(--h) 48% 38%));
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
      color: #fff;
      font-size: 26px;
      font-weight: 500;
    }
    .app.on .tile {
      outline: 3px solid var(--sn-accent);
      outline-offset: 3px;
    }
    .label {
      max-width: 100%;
      font-size: 13px;
      line-height: 1.3;
      text-align: center;
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow-wrap: anywhere;
    }
    .none {
      color: var(--sn-text-dim);
      font-size: 14px;
    }
  `,qd([mt({attribute:!1})],xp.prototype,"ctx",2),qd([mt()],xp.prototype,"entity",2),qd([mt({attribute:!1})],xp.prototype,"pick",2),qd([ft()],xp.prototype,"query",2),xp=qd([ht("sn-atv-apps")],xp);const vp=({labels:t,hidden:e,...s})=>{const i={...s,...t&&Object.keys(t).length?{labels:t}:{},...e&&e.length?{hidden:e}:{}};return i.preset&&(delete i.device,i.volume||delete i.volume),i},yp=(t,e)=>t.update(t=>{(t.pages[Kd]??={}).remotes=e(Jd(t)).map(vp)}),$p=(t,e,s)=>yp(t,t=>t.map(t=>t.id===e?s(t):t)),wp=(t,e,s)=>{if(s<0||s>=t.length)return t;const i=[...t];return[i[e],i[s]]=[i[s],i[e]],i};var _p=Object.defineProperty,kp=Object.getOwnPropertyDescriptor,Cp=(t,e,s,i)=>{for(var o,a=i>1?void 0:i?kp(e,s):e,n=t.length-1;n>=0;n--)(o=t[n])&&(a=(i?o(e,s,a):o(a))||a);return i&&a&&_p(e,s,a),a};const Hp=t=>{const e=Fa(t);return e.color||e.temp};!function(){if(document.getElementById("sn-pro-fonts"))return;const t=document.createElement("style");t.id="sn-pro-fonts",t.textContent='\n    @font-face { font-family: "SN Outfit"; font-style: normal; font-display: swap; font-weight: 100 900;\n      src: url(/smartnest_pro_static/assets/outfit-latin-wght-normal-Bc-8i84L.woff2) format("woff2-variations"); }\n    @font-face { font-family: "SN Alexandria"; font-style: normal; font-display: swap; font-weight: 100 900;\n      src: url(/smartnest_pro_static/assets/alexandria-arabic-wght-normal-BMWQQIfH.woff2) format("woff2-variations");\n      unicode-range: U+0600-06FF, U+0750-077F, U+0870-088E, U+0890-0891, U+0898-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC; }\n  ',document.head.appendChild(t)}();const Vp=["rooms","lights","climate","media"],Mp=["home","rooms","security"],Lp="sn-kiosk",Ap="sn-kiosk-dock",Sp=t=>{try{return localStorage.getItem(t)}catch{return null}},zp=(t,e)=>{try{null===e?localStorage.removeItem(t):localStorage.setItem(t,e)}catch{}};let Pp=class extends dt{constructor(){super(...arguments),this.narrow=!1,this.page="home",this.navDir=1,this.navOrder=[],this.panelOpen=!1,this.phoneHomeMode="cards",this.width=1200,this.query="",this.searchIndex=0,this.connectionLost=!1,this.energyRequest=()=>{this.live&&this.go("energy")},this.connectionReady=()=>{const t=this.connectionLost;this.connectionLost=!1,this.checkLicense().then(()=>{!this.licenseValid||this.config&&!this.loadError||this.load()}),t&&this.toast("ar"===this.hass?.language?"رجع الاتصال بـHome Assistant.":"Home Assistant connection restored.")},this.connectionDisconnected=()=>{this.connectionLost=!0,this.actionState="",this.failedAction=void 0},this.kiosk=function(){const t=new URLSearchParams(location.search);return t.has("kiosk")&&zp(Lp,"0"===t.get("kiosk")?null:"1"),"1"===Sp(Lp)}(),this.unlocked=!1,this.saver=!1,this.idle=()=>{clearTimeout(this.idleTimer),this.idleTimer=window.setTimeout(()=>this.sleep(),12e4)},this.checkingLicense=!1,this.loadingConfig=!1,this.lifecycle=0,this.configCycle=0,this.licenseRevision=0,this.setupOpen=!1,this.actionState="",this.pendingActions=new Map,this.layoutQueue=Promise.resolve(),this.setupRequest=()=>{this.hass?.user?.is_admin&&!this.previewConfig&&(this.setupOpen=!0,this.sheet=void 0)},this.preferencesChanged=()=>this.requestUpdate(),this.persistDraft=()=>{clearTimeout(this.draftTimer),this.draft&&this.hass?.user?.is_admin&&(this.draftTimer=window.setTimeout(()=>{if(!this.draft)return;const t=pi(this.draft);delete t.settings.kiosk_pin,zp(this.draftKey(),JSON.stringify({config:t,saved_at:Date.now()})),Sp(this.draftKey())&&(this.draftSavedAt=Date.now())},400))},this.resize=new ResizeObserver(([t])=>this.width=t.contentRect.width),this.personAt=0,this.urlWatch=()=>this.openDoorFromUrl(),this.closePanel=()=>{this.panelOpen=!1,this.renderRoot.querySelector("sn-floorplan")?.unfocus()}}bindConnection(){const t=this.hass?.connection;this.boundConnection!==t&&(this.unbindConnection(),this.boundConnection=t,t&&(this.connectionLost=!1===t.connected,t.addEventListener?.("ready",this.connectionReady),t.addEventListener?.("disconnected",this.connectionDisconnected),t.addEventListener?.("reconnect-error",this.connectionDisconnected)))}unbindConnection(){this.boundConnection?.removeEventListener?.("ready",this.connectionReady),this.boundConnection?.removeEventListener?.("disconnected",this.connectionDisconnected),this.boundConnection?.removeEventListener?.("reconnect-error",this.connectionDisconnected),this.boundConnection=void 0}draftKey(){return`smartnest.draft.v1.${this.hass?.user?.id??"guest"}`}connectedCallback(){super.connectedCallback(),this.resize.observe(this),this.bindConnection(),window.addEventListener("sn-open-setup",this.setupRequest),window.addEventListener("sn-open-energy",this.energyRequest),window.addEventListener("sn-preferences-change",this.preferencesChanged),this.licenseTimer=window.setInterval(()=>{this.checkLicense()},6e4),this.hass&&this.checkLicense();for(const t of["pointerdown","keydown","wheel"])window.addEventListener(t,this.idle,{capture:!0,passive:!0});this.idle(),function(){if(!zl){zl=!0;for(const t of["pointerdown","keydown"])window.addEventListener(t,Sl,{capture:!0,passive:!0})}}(),window.addEventListener("location-changed",this.urlWatch),window.addEventListener("popstate",this.urlWatch)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("location-changed",this.urlWatch),window.removeEventListener("popstate",this.urlWatch);for(const t of["pointerdown","keydown","wheel"])window.removeEventListener(t,this.idle,{capture:!0});window.removeEventListener("sn-open-setup",this.setupRequest),window.removeEventListener("sn-open-energy",this.energyRequest),window.removeEventListener("sn-preferences-change",this.preferencesChanged),clearTimeout(this.draftTimer),clearTimeout(this.idleTimer),clearTimeout(this.bellTimer),clearInterval(this.licenseTimer),this.lifecycle++,this.configCycle++,this.checkingLicense=!1,this.loadingConfig=!1,this.licenseUnsub?.(),this.licenseUnsub=void 0,this.licenseValid=void 0,this.config=void 0,this.resize.disconnect(),this.unbindConnection(),this.unsub?.(),this.unsub=void 0}willUpdate(t){t.has("hass")&&this.hass&&void 0===this.licenseValid&&this.checkLicense(),t.has("hass")&&(this.bindConnection(),this.checkDoorbell())}checkDoorPerson(){const t=this.config?.door,e=t?.camera&&this.hass?tr(this.hass,t.camera,"binary_sensor","_person_occupancy"):void 0,s=e?this.hass.states[e]?.state??"":"",i=this.personSeen;this.personSeen=s,void 0!==i&&"on"!==i&&"on"===s&&this.kiosk&&!1!==t?.person_chime&&(Date.now()-this.personAt<6e4||(this.personAt=Date.now(),Ol("person")))}checkDoorbell(){const t=this.config?.door?.doorbell,e=t?this.hass?.states[t]:void 0,s=e&&"unavailable"!==e.state?t.startsWith("event.")?e.state:"on"===e.state?e.last_changed:"":"",i=this.bellSeen;this.bellSeen=s,this.checkDoorPerson(),void 0!==i&&s&&s!==i&&this.kiosk&&this.live&&(!1!==this.config?.door?.chime&&Ol("bell"),this.bellSheet=Zo(this.ctx()),this.sheet=this.bellSheet,this.saver=!1,this.idle(),clearTimeout(this.bellTimer),this.bellTimer=window.setTimeout(()=>{this.sheet===this.bellSheet&&(this.sheet=void 0)},9e4))}openDoorFromUrl(){if(!this.live||!this.hass)return;const t=new URL(location.href);"1"===t.searchParams.get("door")&&(t.searchParams.delete("door"),history.replaceState(history.state,"",t.pathname+t.search+t.hash),this.sheet=Zo(this.ctx()))}updated(t){this.openDoorFromUrl(),(t.has("kiosk")||t.has("accessScope")||t.has("licenseValid")||t.has("hass")&&!t.get("hass"))&&this.applySidebar()}applySidebar(){const t=this.hass?.dockedSidebar;if(!this.hass)return;const e=t=>this.dispatchEvent(new CustomEvent("hass-dock-sidebar",{bubbles:!0,composed:!0,detail:{dock:t}}));if(this.kiosk&&!0===this.licenseValid&&!this.accessScope?.guest_expired){if("always_hidden"===t)return;null===Sp(Ap)&&zp(Ap,t??"docked"),e("always_hidden")}else{const t=Sp(Ap);if(null===t)return;zp(Ap,null),"always_hidden"!==t&&e(t)}}sleep(){if(this.kiosk&&!this.draft&&this.live){if(this.sheet&&this.sheet===this.bellSheet)return this.idle();this.sheet=void 0,this.saver=!0}}wake(){this.saver=!1,this.go("home"),this.idle()}setKiosk(t){zp(Lp,t?"1":null),this.kiosk=t,t&&(this.unlocked=!!this.draft)}unlock(t){const e=t.config.settings.kiosk_pin??"",s=()=>this.sheet={title:t.t("kiosk_mode"),icon:Be,render:t=>B`<div class="more-grid" style="grid-template-columns:repeat(auto-fit,minmax(130px,1fr))">
          ${this.hass.user?.is_admin&&!this.phone?B`<button @click=${()=>{this.unlocked=!0,this.sheet=void 0,this.startEdit()}}><span>${Ki(ts,26)}</span>${t.t("edit")}</button>`:K}
          <button @click=${()=>{this.sheet=void 0,this.setKiosk(!1)}}><span>${Ki(he,26)}</span>${t.t("exit_kiosk")}</button>
          <button @click=${()=>ta(t)}><span>${Ki(Ae,26)}</span>${t.t(Jo(t)?"home_panel_off":"home_panel_on")}</button>
        </div>`};if(!e)return s();this.sheet={title:t.t("enter_pin"),icon:Be,render:t=>B`<sn-pin-pad .pin=${e} .wrongLabel=${t.t("wrong_pin")} @ok=${s}></sn-pin-pad>`}}async licenseRequest(t){let e;try{return await Promise.race([t,new Promise((t,s)=>{e=window.setTimeout(()=>s(new Error("License status unavailable")),1e4)})])}finally{clearTimeout(e)}}acceptLicense(t){const e=!0===t.valid;this.licenseValid=e,e?this.config||this.load():(this.configCycle++,this.loadingConfig=!1,this.unsub?.(),this.unsub=void 0,this.config=void 0,this.draft=void 0,this.previewConfig=void 0,this.sheet=void 0,this.bellSheet=void 0,this.saver=!1,this.unlocked=!1,clearTimeout(this.bellTimer),this.loadError=void 0)}async checkLicense(){if(!this.hass||!this.isConnected||this.checkingLicense||this.connectionLost)return;this.checkingLicense=!0;const t=this.lifecycle,e=()=>this.isConnected&&t===this.lifecycle;try{if(!this.licenseUnsub){let t=!0;const i=this.hass.connection.subscribeMessage(s=>{t&&e()&&(this.licenseRevision++,this.acceptLicense(s))},{type:"smartnest_pro/license/subscribe"});i.then(s=>{t&&e()||s()},()=>{});try{const t=await this.licenseRequest(i);if(!e())return void t();this.licenseUnsub=t}catch(s){throw t=!1,s}}const t=this.licenseRevision,i=await this.licenseRequest(this.hass.callWS({type:"smartnest_pro/license/status"}));e()&&t===this.licenseRevision&&this.acceptLicense(i),e()&&this.accessScope?.guest_until&&1e3*this.accessScope.guest_until<=Date.now()&&(this.accessScope={...this.accessScope,guest_expired:!0}),e()&&this.requestUpdate()}catch{e()&&(this.licenseUnsub?.(),this.licenseUnsub=void 0,this.acceptLicense({valid:!1,reason:"unavailable"}))}finally{e()&&(this.checkingLicense=!1)}}async load(){if(!0!==this.licenseValid)return void this.checkLicense();if(this.loadingConfig||!this.hass||!this.isConnected)return;this.loadingConfig=!0;const t=this.hass,e=++this.configCycle,s=()=>this.isConnected&&e===this.configCycle&&!0===this.licenseValid;this.loadError="";try{const e=await this.licenseRequest(t.callWS({type:"smartnest_pro/config/get"}));if(!s())return;const i=await this.licenseRequest(t.callWS({type:"smartnest_pro/access/get"}));if(!s())return;this.accessScope=i;try{const{preferences:e}=await t.callWS({type:"smartnest_pro/preferences/get"});s()&&e&&Object.keys(e).length&&mi(t,e,!1)}catch{}if(!s())return;this.config=di(e.config),this.page=gi(t).screen_start_page||gi(t).start_page||"home",this.unsub?.();const o=await t.connection.subscribeMessage(e=>{s()&&!this.draft&&(this.config=di(e.config),t.callWS({type:"smartnest_pro/access/get"}).then(t=>{s()&&(this.accessScope=t)}).catch(()=>{s()&&(this.accessScope={restricted:!0,areas:[],entities:[],guest_expired:!0})}))},{type:"smartnest_pro/config/subscribe"});s()?this.unsub=o:o()}catch(i){s()&&(this.loadError=i?.message??"SmartNest failed to load")}finally{s()&&(this.loadingConfig=!1)}}get phone(){return this.width<760}get live(){return!0===this.licenseValid?this.draft??this.previewConfig??this.config:void 0}defaultRoom(t){const e=this.hass;if(t.settings.default_room&&e.areas?.[t.settings.default_room])return t.settings.default_room;const s=t.pages.rooms?.hidden??[],i=Vi(e).filter(t=>!s.includes(t.area_id));return i.find(s=>zi(e,s.area_id,t.rooms[s.area_id]).occupied)?.area_id??i[0]?.area_id}withRoomNames(t,e){const s=Object.entries(e.rooms).filter(([,t])=>t.name);if(!s.length||!t.areas)return t;const i=JSON.stringify(s.map(([t,e])=>[t,e.name]));if(this.named&&this.named.src===t&&this.named.key===i)return this.named.out;const o={...t.areas};for(const[n,r]of s)o[n]&&(o[n]={...o[n],name:r.name});const a={...t,areas:o};return this.named={src:t,key:i,out:a},a}async openCenter(e,s="overview"){const i={title:e.rtl?"مركز البيت":"Home Center",wide:!0,render:()=>B`<p role="status">${e.rtl?"جاري فتح الأدوات…":"Loading your tools…"}</p>`};this.sheet=i;try{const{openHomeCenter:e}=await t(async()=>{const{openHomeCenter:t}=await(import("./home-center-DwttYHLx.js"));return{openHomeCenter:t}},[]);this.isConnected&&!0===this.licenseValid&&this.sheet===i&&e(this.ctx(),s)}catch{this.sheet===i&&(this.sheet=void 0),this.toast(e.rtl?"تعذّر فتح الأدوات. تحقّق من الاتصال.":"Could not load tools. Check the connection.")}}runAction(t,e,s){if(this.previewConfig)return this.toast(this.ctx().rtl?"المعاينة لا تشغّل الأجهزة.":"Device actions are disabled during preview."),Promise.resolve();if(this.connectionLost)return this.toast("ar"===this.hass?.language?"الاتصال مقطوع؛ لم يُرسل الأمر.":"Offline; the command was not sent."),Promise.resolve({success:!1,offline:!0});const i=JSON.stringify([t,e,s]),o=this.pendingActions.get(i);if(o)return o;const a="ar"===qi(this.live?.settings.language??"auto",this.hass?.language??"en"),n=function(t,e,s,i){const o="string"==typeof s.entity_id?[s.entity_id]:Array.isArray(s.entity_id)?s.entity_id:[],a="lock"===t&&["unlock","open"].includes(e)||"alarm_control_panel"===t&&"alarm_disarm"===e,n=t=>void 0!==s[t]&&0===Number(s[t]),r=["turn_off","toggle","close_cover","stop"].includes(e)||"set_hvac_mode"===e&&"off"===s.hvac_mode||"set_percentage"===e&&n("percentage")||"light"===t&&"turn_on"===e&&(n("brightness")||n("brightness_pct"));return a||r&&o.some(t=>i.includes(String(t)))}(t,e,s,this.live?.experience?.critical_entities??[]);if(n&&!window.confirm(a?"تأكيد تنفيذ أمر أمان حساس؟":"Confirm this sensitive security action?"))return Promise.resolve();const r=(async()=>{this.failedAction=void 0,this.actionState="";try{this.assertMutationAllowed();const i=await this.hass.callWS({type:"smartnest_pro/action",domain:t,service:e,data:s});return this.failedAction=void 0,i}catch(o){const i="string"==typeof s.entity_id?[s.entity_id]:Array.isArray(s.entity_id)?s.entity_id.map(String):[],n=i.length?wi(this.hass,i[0])+(i.length>1?" +"+(i.length-1):""):"";throw this.actionState=a?n?`ما زبط: ${n}`:"ما زبط الأمر":n?`Didn't work: ${n}`:"Didn't work",this.failedAction=()=>this.runAction(t,e,s),clearTimeout(this.actionTimer),this.actionTimer=window.setTimeout(()=>{this.actionState="",this.failedAction=void 0},1e4),o}finally{this.pendingActions.delete(i)}})();return this.pendingActions.set(i,r),r.catch(()=>{}),r}ctx(){let t=this.live;const e=gi(this.hass);this.draft||!e.favorites_configured&&void 0===e.screen_favorites||(t={...t,home:{...t.home,devices:vi(e).filter(t=>!!this.hass.states[t])}});const s=this.withRoomNames(function(t,e){if(!e?.restricted||t.user?.is_admin)return t;const s=s=>{if(e.guest_expired)return!1;if(e.entities.includes(s))return!0;const i=t.entities?.[s],o=i?.area_id??(i?.device_id?t.devices?.[i.device_id]?.area_id:void 0);return!!o&&e.areas.includes(o)&&!s.startsWith("scene.")&&!s.startsWith("script.")},i=Object.fromEntries(Object.entries(t.states).filter(([t])=>s(t))),o=Object.fromEntries(Object.entries(t.entities??{}).filter(([t])=>s(t))),a=new Set(Object.values(o).map(t=>t.device_id));return{...t,states:i,entities:o,devices:Object.fromEntries(Object.entries(t.devices??{}).filter(([t])=>a.has(t))),areas:Object.fromEntries(Object.entries(t.areas??{}).filter(([t])=>e.areas.includes(t)))}}(this.hass,this.accessScope),t),i={...s,callService:(t,e,s={})=>this.runAction(t,e,s),callWS:t=>{if("call_service"===(e=String(t.type))||"smartnest_pro/action"===e||/^smartnest_pro\/(?:timer|schedule)\/(?:set|add|cancel)$/.test(e)||"smartnest_pro/config/save"===e||"smartnest_pro/preferences/save"===e)try{this.assertMutationAllowed()}catch(i){const t=Promise.reject(i);return t.catch(()=>{}),t}var e;return s.callWS(t)},fetchWithAuth:(t,e)=>{if(e?.method&&!["GET","HEAD"].includes(e.method.toUpperCase()))try{this.assertMutationAllowed()}catch{return Promise.resolve(new Response(JSON.stringify({error:"mutations_unavailable"}),{status:403}))}return s.fetchWithAuth(t,e)}};var o;o=t.names,$i=o??{};const a=qi(t.settings.language,this.hass.language??"en"),n=this.room&&this.hass.areas?.[this.room]?this.room:this.defaultRoom(t),r=t.settings.theme,l="purple"===r?"purple":"dark"===r||"glass"===r||"auto"===r&&this.hass.themes?.darkMode?"dark":"light",c={hass:i,config:t,t:Ui(a),lang:a,rtl:"ar"===a,dark:"light"!==l,palette:l,phone:this.phone,isAdmin:!!this.hass.user?.is_admin&&(!this.kiosk||this.unlocked)&&!this.previewConfig,editing:!!this.draft,childMode:!!this.accessScope?.child_mode,restricted:!!this.accessScope?.restricted||!!this.accessScope?.guest_until,focusEntity:t=>this.focusEntity(t),restoreLayout:t=>this.restoreLayout(t),previewLayout:t=>{if(!this.hass?.user?.is_admin||this.draft||this.connectionLost)return void this.toast("ar"===a?"احفظ أو ألغِ التعديل الحالي قبل معاينة نسخة أخرى.":"Save or cancel current edits before previewing another design.");const e=pi(t);e.access=this.config?.access,e.settings.kiosk_pin=this.config?.settings.kiosk_pin,this.sheet=void 0,this.previewConfig=e},kiosk:this.kiosk,setKiosk:t=>this.setKiosk(t),assetBase:this.panel?.config?.asset_base??"/smartnest_pro_static/static/",room:n,selectRoom:t=>{this.room=t,this.phone?this.openRoomSheet(t):this.panelOpen=!0},update:t=>{const e=pi(this.draft??this.config);t(e),this.draft=e,this.persistDraft()},showSheet:t=>this.sheet=t,closeSheet:()=>this.sheet=void 0,openEntity:t=>this.sheet={...Ll(c,t),back:this.sheet},openLevel:t=>this.sheet={title:wi(this.hass,t),titleFor:e=>wi(e.hass,t),medium:Hp(this.hass.states[t]?.attributes),render:e=>B`<sn-level .ctx=${e} .entity=${t}></sn-level>`,back:this.sheet},toast:t=>this.toast(t),rename:(t,e)=>this.rename(t,e),saveLayout:t=>this.saveLayout(t)};return c}openRoomSheet(t){this.sheet={title:this.hass.areas?.[t]?.name??t,half:!0,render:e=>B`<sn-room-panel bare .ctx=${e} .area=${t}></sn-room-panel>`}}rename(t,e){this.saveLayout(s=>{const i={...s.names??{}};e&&e.trim()?i[t]=e.trim():delete i[t],s.names=i})}assertMutationAllowed(t=!1){if(!this.hass||!this.isConnected||!0!==this.licenseValid||this.connectionLost||!1===this.hass.connection.connected||this.previewConfig||t&&!this.hass.user?.is_admin)throw new Error("ar"===this.hass?.language?"الأوامر والحفظ متوقفان في المعاينة أو عند انقطاع الاتصال.":"Commands and saves are disabled in preview or while disconnected.")}async focusEntity(t){if(!this.hass||!this.ctx().hass.states[t])return;const e=this.live;e.plan.floors.some(s=>(s.furniture??[]).some(e=>e.entity===t)||Jn(this.ctx().hass,e,s).some(e=>e.id===t))?(this.go("home"),this.panelOpen=!1,await this.updateComplete,window.dispatchEvent(new CustomEvent("sn-focus-entity",{detail:{entityId:t}}))):this.ctx().openEntity(t)}async restoreLayout(t){if(!this.hass?.user?.is_admin||this.previewConfig||this.draft||this.connectionLost)throw new Error("ar"===this.hass?.language?"احفظ أو ألغِ التعديلات واتصل بالبيت قبل الاسترجاع.":"Save or cancel edits and reconnect before restoring.");const e=this.lifecycle,s=this.hass?.user?.id,i=this.layoutQueue.then(async()=>{if(this.assertMutationAllowed(!0),this.draft||e!==this.lifecycle||this.hass?.user?.id!==s)throw new Error("Restore context changed; retry.");const i=this.hass;await i.callWS({type:"smartnest_pro/config/save",config:t,restore:!0});const o=await i.callWS({type:"smartnest_pro/config/get"});!this.isConnected||this.hass!==i||!0!==this.licenseValid||this.draft||this.previewConfig||this.connectionLost||e!==this.lifecycle||(this.config=di(o.config),this.sheet=void 0)});return this.layoutQueue=i.catch(()=>{}),i}async saveLayout(t){if(this.draft){const e=pi(this.draft);return t(e),this.draft=e,void this.persistDraft()}const e=this.layoutQueue.then(async()=>{if(!this.config||!this.hass||!this.isConnected)return;const e=pi(this.config);t(e);const s=Ui(qi(e.settings.language,this.hass.language??"en"));try{this.assertMutationAllowed(!0),await this.hass.callWS({type:"smartnest_pro/config/save",config:e}),this.config=e,this.toast(s("saved"))}catch(i){throw this.toast(s("save_failed")),i}});return this.layoutQueue=e.catch(()=>{}),e}toast(t){this.toastMsg=t,clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastMsg=void 0,2600)}startEdit(){const t=this.ctx().rtl,e=Sp(this.draftKey());if(e)try{const s=JSON.parse(e);if(s.config&&window.confirm(t?"في مسودة محفوظة. بدك ترجع تكملها؟":"Restore your saved draft?"))return this.draft=di(s.config),this.draft.settings.kiosk_pin=this.config?.settings.kiosk_pin,void(this.draftSavedAt=s.saved_at)}catch{}this.draft=pi(this.config)}cancelEdit(){this.draft=void 0,this.sheet=void 0,this.unlocked=!1,clearTimeout(this.draftTimer),zp(this.draftKey(),null),this.draftSavedAt=void 0}async save(t){if(this.draft)try{this.assertMutationAllowed(!0),await this.hass.callWS({type:"smartnest_pro/config/save",config:this.draft}),this.config=this.draft,this.draft=void 0,clearTimeout(this.draftTimer),zp(this.draftKey(),null),this.draftSavedAt=void 0,this.sheet=void 0,this.unlocked=!1,this.toast(t("saved"))}catch{this.toast(t("save_failed"))}}greeting(t){const e=(new Date).getHours(),s=e<12?t.t("good_morning"):e<18?t.t("good_afternoon"):t.t("good_evening"),i=t.config.settings.greeting_name||this.hass.user?.name?.split(" ")[0]||t.config.settings.home_name;return B`<div class="greet"><span>${s}</span>${t.isAdmin?B`<button class="greet-name" title=${t.t("rename")} @click=${()=>this.renameTop(t)}>${i}</button>`:B`<strong>${i}</strong>`}</div>`}pulse(t){const e=t.hass.states,s=new Date,i=s.toLocaleTimeString(t.rtl?"ar":"en",{hour:"2-digit",minute:"2-digit",hour12:!1,numberingSystem:"latn"}),o=s.toLocaleDateString(t.rtl?"ar":"en",{weekday:"long",day:"numeric",month:"long",numberingSystem:"latn"}),a=Object.keys(e).filter(s=>s.startsWith("light.")&&"on"===e[s].state&&(e=>!!t.hass.entities?.[e]?.area_id||!!t.hass.devices?.[t.hass.entities?.[e]?.device_id??""]?.area_id)(s)&&!Array.isArray(e[s].attributes.entity_id)).length,n=t.config.home.climate?e[t.config.home.climate]:void 0,r="number"==typeof n?.attributes.current_temperature?n.attributes.current_temperature:void 0,l=Object.keys(e).filter(t=>t.startsWith("binary_sensor.")&&"on"===e[t].state&&["door","garage_door"].includes(String(e[t].attributes.device_class))).length,c=t.config.experience?.power_entity?Hi(e[t.config.experience.power_entity]):void 0,d=t=>this.navOrder.includes(t),p=(t,e,s,i="")=>B`<button class="pulse-chip ${i}" ?disabled=${!d(s)} @click=${()=>this.go(s)}><span class="pi">${Ki(t,16)}</span>${e}</button>`;return B`<div class="pulse">
      <div class="pulse-time"><strong>${i}</strong><span>${o}</span></div>
      <div class="pulse-chips">
        ${p(De,a?t.rtl?`${a} ضو شغّال`:`${a} light${a>1?"s":""} on`:t.rtl?"الأضوية مطفية":"Lights off","lights",a?"warm":"")}
        ${void 0!==r?p(Rs,`${r.toFixed(1)}°`,"climate"):K}
        ${p(l?ce:"M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M10,17L6,13L7.41,11.59L10,14.17L16.59,7.58L18,9",l?t.rtl?`${l} باب مفتوح`:`${l} door${l>1?"s":""} open`:t.rtl?"البيت مسكّر":"All closed","security",l?"alert":"ok")}
        ${void 0!==c?p("M7,2H17L13.5,9H17L10,22V14H7V2M9,4V12H12V14.66L14,11H10.24L13.76,4H9Z",`${c.toFixed(2)} ${t.rtl?"ك.واط":"kW"}`,"energy"):K}
      </div>
    </div>`}renameTop(t){t.showSheet({title:t.t("names_on_top"),render:t=>B`
        ${vo(t.t("greeting_name"),t.config.settings.greeting_name??"",e=>t.saveLayout(t=>t.settings.greeting_name=e.trim()||void 0))}
        ${vo(t.t("dashboard_title"),t.config.settings.title??"",e=>t.saveLayout(t=>t.settings.title=e.trim()||void 0))}
        <p style="margin:0;font-size:13px;color:var(--sn-text-dim)">${t.t("names_on_top_hint")}</p>
      `})}weatherChip(t){const e=Dl(t),s=e?t.hass.states[e]:void 0;return e&&s&&"number"==typeof s.attributes.temperature?B`<button
      class="eco wx"
      @click=${()=>t.showSheet({title:t.t("weather"),icon:Zl(s.state),render:t=>B`<sn-weather-view .ctx=${t} .entity=${e}></sn-weather-view>`})}
    >
      <span class="leaf">${Ki(Zl(s.state,Rl(t.hass)),18)}</span>${Math.round(s.attributes.temperature)}°
    </button>`:K}ecoChip(t,e=!1){const s=t.config.home.solar_power;if(!s)return K;const i=Hi(this.hass.states[s]);return void 0===i?K:B`<span class="eco ${i>.05?"lit":""}"
      ><span class="leaf">${Ki(Te,16)}</span>${e?`${i.toFixed(1)} ${t.rtl?"ك.واط":"kW"}`:t.t("eco_solar",{kw:i.toFixed(1)})}</span
    >`}search(t){const e=bi(this.query),s=e?[...Vi(t.hass).filter(t=>bi(t.name).includes(e)).map(e=>({key:e.area_id,label:e.name,icon:ce,go:()=>(t.selectRoom(e.area_id),this.page=this.phone?this.page:"rooms")})),...Object.keys(t.hass.states).filter(s=>xi(t.hass,t.config,s,e)).slice(0,8).map(e=>({key:e,label:wi(t.hass,e),icon:Ue,go:()=>this.focusEntity(e)}))].slice(0,10):[];return B`<div class="search">
      ${Ki(Ue,18)}
      <input
        role="combobox" aria-label=${t.t("search")} aria-expanded=${!!s.length} aria-controls="sn-search-results" aria-activedescendant=${s.length?"sn-search-"+Math.min(this.searchIndex,s.length-1):K}
        .value=${this.query}
        placeholder=${t.t("search")}
        @input=${t=>{this.query=t.target.value,this.searchIndex=0}}
        @keydown=${t=>{"Escape"!==t.key?s.length&&(["ArrowDown","ArrowUp"].includes(t.key)&&(t.preventDefault(),this.searchIndex=(this.searchIndex+("ArrowDown"===t.key?1:-1)+s.length)%s.length),"Enter"===t.key&&(t.preventDefault(),s[Math.min(this.searchIndex,s.length-1)].go(),this.query="")):this.query=""}}
      />
      ${s.length?B`<div class="results glass" id="sn-search-results" role="listbox">
            ${s.map((t,e)=>B`<button role="option" id=${"sn-search-"+e} aria-selected=${this.searchIndex===e} tabindex="-1"
                @click=${()=>{this.query="",t.go()}}
              >
                ${Ki(t.icon,16)}${t.label}
              </button>`)}
          </div>`:K}
    </div>`}micButton(t){if(!Uo(t)||t.editing)return K;const e=t.rtl?"احكي مع البيت":"Talk to your home";return B`<button class="round mic" aria-label=${e} title=${e} @click=${()=>function(t){const e=(t=>{const e=t.hass.auth?.external;return e?.config?.hasAssist?e:void 0})(t);e?e.fireMessage({type:"assist/show",payload:{pipeline_id:t.config.settings.voice_pipeline||"last_used",start_listening:!0}}):t.showSheet({title:Bo(t,"احكي مع البيت","Talk to your home"),icon:Ye,render:t=>B`<sn-voice .ctx=${t}></sn-voice>`})}(t)}>${Ki(Ye,18)}</button>`}lockButton(t){return B`<button class="round lock" aria-label=${t.t("kiosk_mode")} title=${t.t("kiosk_mode")} @click=${()=>this.unlock(t)}>${Ki(Be,18)}</button>`}editControls(t){if(this.kiosk&&!t.editing)return this.lockButton(t);const e=B`<button class="pill" @click=${()=>this.openCenter(t)}>${Ki(Se,18)}${t.rtl?"مركز البيت":"Home Center"}</button>`;return!t.isAdmin||this.phone?e:t.editing?B`<div class="edit-bar">
      ${e}
      <button class="pill" @click=${()=>{if(!this.draft)return;this.previewConfig=pi(this.draft);const t=pi(this.draft);delete t.settings.kiosk_pin,zp(this.draftKey(),JSON.stringify({config:t,saved_at:Date.now()})),this.draft=void 0,this.sheet=void 0}}>${t.rtl?"معاينة":"Preview"}</button>
      ${this.draftSavedAt?B`<small>${t.rtl?"مسودة محفوظة":"Draft saved"}</small>`:K}
      <button class="pill" @click=${()=>oa(t)}>${Ki(te,18)}${t.t("settings")}</button>
      <button class="pill" @click=${this.cancelEdit}>${Ki(Jt,18)}${t.t("cancel")}</button>
      <button class="pill primary" @click=${()=>this.save(t.t)}>${Ki(qt,18)}${t.t("save")}</button>
    </div>`:B`${e}<button class="pill" @click=${this.startEdit}>${Ki(ts,18)}${t.t("edit")}</button>`}navItems(t){const e=(...e)=>Object.keys(t.hass.states).some(t=>e.includes(t.split(".")[0])),s=[{page:"home",icon:Se,label:t.t("home"),show:!0},{page:"rooms",icon:"M3 11H11V3H3M5 5H9V9H5M13 21H21V13H13M15 15H19V19H15M3 21H11V13H3M5 15H9V19H5M13 3V11H21V3M19 9H15V5H19Z",label:t.t("rooms"),show:!0},{page:"climate",icon:Is,label:t.t("climate"),show:e("climate","fan")},{page:"lights",icon:Ze,label:t.t("lights"),show:e("light")},{page:"robot",icon:ps,label:t.t("robot"),show:e("vacuum","lawn_mower")},{page:"family",icon:Lt,label:t.t("family"),show:e("person")},{page:"energy",icon:Ie,label:t.t("energy"),show:!0},{page:"security",icon:ys,label:t.t("security"),show:e("lock","alarm_control_panel","camera","binary_sensor")},{page:"media",icon:"M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M10,16.5L16,12L10,7.5V16.5Z",label:t.t("media"),show:e("media_player")},{page:Pd,icon:"M12,6.7L13.45,10.55L17.3,12L13.45,13.45L12,17.3L10.55,13.45L6.7,12L10.55,10.55L12,6.7M12,1L9,9L1,12L9,15L12,23L15,15L23,12L15,9L12,1Z",label:Dd(t),show:Zd(t.config).length>0||t.editing&&t.isAdmin},{page:Kd,icon:ls,label:t.t("remotes"),show:Jd(t.config).length>0||t.editing&&t.isAdmin&&e("remote")}],i=gi(t.hass),o=s.filter(e=>e.show&&(!(i.simple_mode||t.childMode)||["home","rooms","lights","climate"].includes(e.page)));return i.page_order.length&&o.sort((t,e)=>{const s=t=>{const e=i.page_order.indexOf(t);return e<0?99:e};return s(t.page)-s(e.page)}),o}go(t){t!==this.page&&(this.navDir=this.navOrder.indexOf(t)>=this.navOrder.indexOf(this.page)?1:-1),this.page=t,this.sheet=void 0,this.renderRoot.querySelector("main")?.scrollTo({top:0})}animated(t){return Mt(this.page,B`<div class="page" style="--dir: ${this.navDir}">${t}</div>`)}roomPage(t){switch(this.page){case"lights":return B`<sn-lights-page .ctx=${t}></sn-lights-page>`;case"climate":return B`<sn-climate-page .ctx=${t}></sn-climate-page>`;case"media":return B`<sn-media-page .ctx=${t}></sn-media-page>`;default:return B`<sn-rooms-page .ctx=${t}></sn-rooms-page>`}}renderPage(t){if(Vp.includes(this.page))return B`${this.roomViews(t)}${this.roomPage(t)}`;switch(this.page){case"rooms":return B`<sn-rooms-page .ctx=${t}></sn-rooms-page>`;case"climate":return B`<sn-climate-page .ctx=${t}></sn-climate-page>`;case"lights":return B`<sn-lights-page .ctx=${t}></sn-lights-page>`;case"robot":return B`<sn-robot-page .ctx=${t}></sn-robot-page>`;case"family":return B`<sn-family-page .ctx=${t}></sn-family-page>`;case"energy":return B`<sn-energy-page .ctx=${t}></sn-energy-page>`;case"security":return B`<sn-security-page .ctx=${t}></sn-security-page>`;case"media":return B`<sn-media-page .ctx=${t}></sn-media-page>`;case"custom":return B`<sn-custom-page .ctx=${t}></sn-custom-page>`;case"remotes":return B`<sn-remotes-page .ctx=${t}></sn-remotes-page>`;default:return this.phone?this.homePhone(t):this.homeWide(t)}}navGroups(t){const e=this.navItems(t),s=e.filter(t=>Mp.includes(t.page)),i=e.filter(t=>!Mp.includes(t.page)&&!Vp.includes(t.page)),o=Vp.includes(this.page)?"rooms":i.some(t=>t.page===this.page)?"more":this.page;return{main:s,more:i,current:o}}openMore(t,e){this.sheet={title:t.t("more"),render:()=>B`<div class="more-grid">
        ${e.map(t=>B`<button class=${this.page===t.page?"on":""} @click=${()=>this.go(t.page)}>
            <span>${Ki(t.icon,26)}</span>${t.label}
          </button>`)}
      </div>`}}roomViews(t){const e=this.navItems(t).filter(t=>Vp.includes(t.page));return e.length<2?K:B`<div class="room-views" role="tablist">
      ${e.map(t=>B`<button role="tab" aria-selected=${this.page===t.page} class=${this.page===t.page?"on":""} @click=${()=>this.go(t.page)}>
          ${Ki(t.icon,17)}${t.label}
        </button>`)}
    </div>`}tabbar(t){const{main:e,more:s,current:i}=this.navGroups(t),o=e.length+(s.length?1:0),a="more"===i?e.length:e.findIndex(t=>t.page===i);return B`<nav class="tabbar glass">
      <span
        class="tab-ind"
        style="width: calc((100% - 16px) / ${o}); transform: translateX(${100*a*(t.rtl?-1:1)}%); opacity: ${a<0?0:1}"
      ></span>
      ${e.map(t=>B`<button class=${i===t.page?"on":""} @click=${()=>this.go(t.page)}>${Ki(t.icon,22)}<span>${t.label}</span></button>`)}
      ${s.length?B`<button class=${"more"===i?"on":""} @click=${()=>this.openMore(t,s)}>
            ${Ki(de,22)}<span>${t.t("more")}</span>
          </button>`:K}
    </nav>`}homeWide(t){return B`<div class="home-plan">
      <sn-floorplan class="plan" .ctx=${t} @unfocus=${()=>this.panelOpen=!1}></sn-floorplan>
      <div class="plan-top">
        <div class="greet-col">
          ${this.greeting(t)}
          ${"glass"===t.config.settings.theme?B`${this.pulse(t)}<sn-glass-nudge .ctx=${t}></sn-glass-nudge><sn-now-playing .ctx=${t}></sn-now-playing>`:K}
        </div>
        <sn-scene-bar .ctx=${t}></sn-scene-bar>
      </div>
      ${"glass"===t.config.settings.theme?B`<div class="plan-dock"><sn-glass-dock .ctx=${t}></sn-glass-dock></div>`:K}
      ${this.panelOpen&&t.room?B`<aside class="room-float">
            <button class="round close" aria-label=${t.t("cancel")} @click=${this.closePanel}>${Ki(Jt,18)}</button>
            <sn-room-panel .ctx=${t} .area=${t.room}></sn-room-panel>
          </aside>`:K}
    </div>`}homePhone(t){const e=t.config.pages.rooms?.hidden??[],s=Vi(t.hass).filter(t=>!e.includes(t.area_id));return"glass"===t.config.settings.theme?B`<div class="home-phone glass-phone">
        ${this.pulse(t)}
        <sn-glass-nudge .ctx=${t}></sn-glass-nudge>
        <sn-now-playing .ctx=${t}></sn-now-playing>
        <sn-scene-bar .ctx=${t}></sn-scene-bar>
        <sn-glass-dock .ctx=${t}></sn-glass-dock>
        <div class="phone-switch" role="tablist">
          <button
            role="tab"
            aria-selected=${"cards"===this.phoneHomeMode}
            class=${"cards"===this.phoneHomeMode?"on":""}
            @click=${()=>this.phoneHomeMode="cards"}
          >
            ${t.rtl?"الغرف":"Rooms"}
          </button>
          <button
            role="tab"
            aria-selected=${"plan"===this.phoneHomeMode}
            class=${"plan"===this.phoneHomeMode?"on":""}
            @click=${()=>this.phoneHomeMode="plan"}
          >
            ${t.rtl?"المخطط":"Floor Plan"}
          </button>
        </div>
        ${"cards"===this.phoneHomeMode?B`<sn-glass-rooms .ctx=${t}></sn-glass-rooms>`:B`<sn-floorplan class="plan" .ctx=${t}></sn-floorplan>`}
      </div>`:B`<div class="home-phone">
      <sn-scene-bar .ctx=${t}></sn-scene-bar>
      <sn-floorplan class="plan" .ctx=${t}></sn-floorplan>
      ${s.length?B`<div class="room-chips">
            ${s.map(e=>{const s=zi(t.hass,e.area_id,t.config.rooms[e.area_id]);return B`<button class="room-chip ${s.occupied?"occ":""}" @click=${()=>t.selectRoom(e.area_id)}>
                <b>${e.name}</b>
                <span>${[void 0!==s.temperature?`${s.temperature.toFixed(1)}°`:"",s.people?`${s.people} 👤`:""].filter(Boolean).join(" · ")||"—"}</span>
              </button>`})}
          </div>`:K}
    </div>`}render(){if(this.connectionLost&&!this.config)return B`<div class="center" role="status">${"ar"===this.hass?.language?"بانتظار رجوع الاتصال بـHome Assistant…":"Waiting for Home Assistant to reconnect…"}</div>`;if(!1===this.licenseValid){const t="ar"===qi("auto",this.hass?.language??"en");return B`<div class="center" dir=${t?"rtl":"ltr"} style="padding:24px;text-align:center;gap:16px;flex-direction:column">
        <strong>${t?"يلزم تفعيل SmartNest":"SmartNest activation required"}</strong>
        <p>${this.hass?.user?.is_admin?t?"تحقّق من الاتصال، ثم افتح الإعدادات ← الأجهزة والخدمات ← SmartNest ← إعادة التهيئة لإدخال الترخيص.":"Check your connection, then open Settings → Devices & services → SmartNest → Reconfigure to enter your license.":t?"تواصل مع مسؤول المنزل للتحقق من الاتصال وترخيص SmartNest.":"Contact your home administrator to check the connection and SmartNest license."}</p>
        <button class="pill" @click=${()=>{this.checkLicense()}}>${t?"إعادة المحاولة":"Retry"}</button>
        <a href="/config/integrations/integration/smartnest_pro">${t?"إعدادات الإضافة":"Integration settings"}</a>
      </div>`}if(this.loadError)return B`<div class="center">${this.loadError}<button class="pill" @click=${()=>this.load()}>↻</button></div>`;if(!this.hass||!this.live)return B`<div class="center"><div class="spinner"></div></div>`;const t=this.ctx();if(this.accessScope?.guest_expired)return B`<div class="center" dir=${t.rtl?"rtl":"ltr"}>${t.rtl?"انتهت صلاحية دخول الضيف. تواصل مع مسؤول البيت.":"Guest access has expired. Contact the home administrator."}</div>`;const e=!t.config.experience?.setup_completed&&!t.config.plan.floors.length&&!t.config.settings.home_name;if(t.isAdmin&&(this.setupOpen||e))return B`<sn-onboarding .ctx=${t} .cancel=${e?void 0:()=>{this.setupOpen=!1}} .complete=${async t=>{this.assertMutationAllowed(!0),await this.hass.callWS({type:"smartnest_pro/config/save",config:t}),this.config=t,this.setupOpen=!1,this.openCenter(this.ctx(),"help")}}></sn-onboarding>`;const s=gi(t.hass);this.style.setProperty("--sn-user-scale",String(s.font_scale)),this.style.setProperty("zoom",String(s.wall_display?Math.max(1.1,s.font_scale):s.font_scale)),this.style.setProperty("--sn-target-size",s.wall_display?"52px":"44px"),this.toggleAttribute("wall-display",!!s.wall_display),this.toggleAttribute("night-dim",!!s.wall_display&&((new Date).getHours()>=22||(new Date).getHours()<7));const i=s.high_contrast?{"--sn-text":t.dark?"#ffffff":"#101810","--sn-text-dim":t.dark?"#eeeeee":"#293329","--sn-glass":t.dark?"#111911":"#ffffff","--sn-glass-strong":t.dark?"#111911":"#ffffff","--sn-glass-border":t.dark?"#aabbaa":"#354535"}:{};for(const a of["--sn-text","--sn-text-dim","--sn-glass","--sn-glass-strong","--sn-glass-border"]){const t=i[a];t?this.style.setProperty(a,t):this.style.removeProperty(a)}if(this.toggleAttribute("high-contrast",s.high_contrast),t.config.settings,this.toggleAttribute("dark","light"!==t.palette),this.setAttribute("palette",t.palette),this.toggleAttribute("glass","glass"===t.config.settings.theme),"glass"===t.config.settings.theme){const e=function(t){const e=t.hass.states["sun.sun"],s=e?.attributes.elevation;let i;if("number"==typeof s)i=s<-6?"night":s<8?e.attributes.rising?"dawn":"dusk":"day";else{const t=(new Date).getHours();i=t<5||t>=20?"night":t<8?"dawn":t>=17?"dusk":"day"}const o=Dl(t),a=o?t.hass.states[o]?.state??"":"";return{phase:i,wx:/rain|pouring|lightning|hail|snow/.test(a)?"rain":/cloud|fog/.test(a)?"cloud":"clear"}}(t);this.setAttribute("sky",e.phase),this.setAttribute("wx",e.wx)}else this.removeAttribute("sky"),this.removeAttribute("wx");if(this.toggleAttribute("lowfx",fi(t.config)),this.toggleAttribute("phone",this.phone),this.dir=t.rtl?"rtl":"ltr",this.lang=t.lang,this.saver)return B`<sn-screensaver .ctx=${t} ?still=${fi(t.config)} @wake=${()=>this.wake()}></sn-screensaver>`;this.navOrder=this.navItems(t).map(t=>t.page),this.navOrder.includes(this.page)||(this.page="home");const o=this.renderPage(t);return B`
      <div class="bg">${"rain"===this.getAttribute("wx")?B`<span class="rain"></span>`:K}</div>
      ${this.connectionLost?B`<div class="connection-status" role="status">${t.rtl?"الاتصال بـHome Assistant مقطوع. العرض محفوظ، والأوامر متوقفة حتى يرجع الاتصال.":"Home Assistant is disconnected. Cached display remains; commands are paused until reconnection."}</div>`:K}
      ${t.childMode?B`<span class="child-status">${t.rtl?"وضع الأطفال":"Child mode"}</span>`:K}
      ${this.phone?B`<div class="shell-phone">
            <header class="top-phone">
              ${this.narrow&&!this.kiosk?B`<button class="round" aria-label=${t.t("open_menu")} @click=${()=>this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}>${Ki(Ke)}</button>`:K}
              ${this.greeting(t)} ${this.weatherChip(t)} ${this.ecoChip(t,Uo(t))}<button class="round" aria-label=${t.rtl?"مركز البيت":"Home Center"} @click=${()=>this.openCenter(t)}>${Ki(Se,18)}</button>${this.micButton(t)}
              ${this.kiosk?B`<span class="spacer"></span>${this.lockButton(t)}`:K}
            </header>
            <main>${this.animated(o)}</main>
            ${this.tabbar(t)}
          </div>`:B`<div class="shell">
            <div class="brand">
              ${this.narrow&&!this.kiosk?B`<button class="round" aria-label=${t.t("open_menu")} @click=${()=>this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}>${Ki(Ke)}</button>`:B`<svg class="logo" viewBox="0 0 24 24"><path fill="currentColor" d="M12 3 2 11.5h3V21h5.5v-6h3v6H19v-9.5h3z"></path></svg>`}
              <span>${t.config.settings.title||"SmartNest"}</span>
            </div>
            <header class="top">
              ${this.search(t)} ${this.weatherChip(t)} ${this.ecoChip(t)}
              <span class="spacer"></span>
              ${this.micButton(t)} ${this.editControls(t)}
            </header>
            <nav class="rail glass">
              <div class="rail-scroll">
                ${(()=>{const{main:e,more:s,current:i}=this.navGroups(t),o="more"===i?e.length:e.findIndex(t=>t.page===i);return B`<span class="ind" style="transform: translateY(${58*Math.max(0,o)}px); opacity: ${o<0?0:1}"></span>
                    ${e.map(t=>B`<button class=${i===t.page?"on":""} aria-label=${t.label} title=${t.label} @click=${()=>this.go(t.page)}>
                        ${Ki(t.icon,20)}
                      </button>`)}
                    ${s.length?B`<button class=${"more"===i?"on":""} aria-label=${t.t("more")} title=${t.t("more")} @click=${()=>this.openMore(t,s)}>
                          ${Ki(de,20)}
                        </button>`:K}`})()}
              </div>
            </nav>
            <main>${this.animated(o)}</main>
          </div>`}
      ${this.previewConfig?B`<div role="status" style="position:fixed;top:12px;inset-inline:12px;z-index:101;background:#284c3b;color:#fff;padding:12px;border-radius:14px;display:flex;gap:12px;align-items:center;justify-content:center">${t.rtl?"معاينة خاصة — التصميم لم يُنشر بعد":"Private preview — changes have not been published"}<button class="pill" @click=${()=>{this.draft=this.previewConfig,this.previewConfig=void 0}}>${t.rtl?"رجوع للتعديل":"Back to editing"}</button><button class="pill" @click=${()=>{this.previewConfig=void 0,this.sheet=void 0}}>${t.rtl?"إغلاق المعاينة":"Close preview"}</button></div>`:K}
      ${this.actionState?B`<div class="action-status" role="status"><span>${this.actionState}</span>${this.failedAction?B`<button @click=${()=>{this.failedAction?.().catch(()=>{})}}>${t.rtl?"جرّب كمان":"Retry"}</button>`:K}<button class="x" aria-label=${t.rtl?"إغلاق":"Dismiss"} @click=${()=>{clearTimeout(this.actionTimer),this.actionState="",this.failedAction=void 0}}>×</button></div>`:K}
      <sn-sheet .spec=${this.sheet} .ctx=${t} ?phone=${this.phone} @close=${()=>this.sheet=this.sheet?.back}></sn-sheet>
      ${this.toastMsg?B`<div class="toast glass">${this.toastMsg}</div>`:K}
    `}};Pp.styles=[oo,ao,r`
      :host([night-dim])::after{content:'';position:fixed;inset:0;pointer-events:none;background:#0003;z-index:2000}:host([wall-display]) .pill,:host([wall-display]) .round{min-height:52px;min-width:52px}
      .connection-status{position:fixed;top:10px;inset-inline:12px;z-index:102;border-radius:12px;background:#6b4420;color:#fff;padding:12px 16px;font-size:13px;text-align:center}.child-status{position:fixed;bottom:14px;inset-inline-start:15px;z-index:50;border-radius:99px;background:#284c3b;color:#fff;padding:7px 12px;font-size:11px}.results [aria-selected=true]{outline:2px solid var(--sn-accent,#bfd99c);outline-offset:-2px}
      :host {
        display: block;
        position: relative;
        /* dvh: the visible height on iPad and phones, so the panel never sits taller than the screen and drifts. */
        min-height: 100vh;
        height: 100vh;
        min-height: 100dvh;
        height: 100dvh;
        overflow: hidden;
        color: var(--sn-text-on-bg);
      }
      .bg {
        position: absolute;
        inset: 0;
        background: var(--sn-bg);
        z-index: 0;
      }
      /* Liquid glass: three soft colours drift behind everything. Still on light screens and reduced motion. */
      :host([glass]) .bg::before,
      :host([glass]) .bg::after {
        content: "";
        position: absolute;
        border-radius: 50%;
        filter: blur(90px);
        opacity: 0.55;
        will-change: transform;
      }
      :host([glass]) .bg::before {
        width: 58vw;
        height: 58vw;
        top: -22vw;
        inset-inline-start: -12vw;
        animation: sn-drift-a 46s ease-in-out infinite alternate;
      }
      :host([glass]) .bg::after {
        width: 52vw;
        height: 52vw;
        bottom: -24vw;
        inset-inline-end: -10vw;
        animation: sn-drift-b 58s ease-in-out infinite alternate;
      }
      :host([glass][lowfx]) .bg::before,
      :host([glass][lowfx]) .bg::after {
        animation: none;
        filter: none;
        opacity: 0.22;
      }
      @keyframes sn-drift-a {
        to {
          transform: translate(14vw, 10vh) scale(1.15);
        }
      }
      @keyframes sn-drift-b {
        to {
          transform: translate(-12vw, -12vh) scale(1.2);
        }
      }
      :host([glass]) .home-plan {
        background: linear-gradient(160deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.02) 40%, rgba(255, 255, 255, 0.06));
        border-color: rgba(255, 255, 255, 0.2);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.4), inset 0 0 60px rgba(120, 160, 255, 0.07), 0 30px 80px -30px rgba(0, 0, 0, 0.8);
        border-radius: 36px;
      }
      :host([glass]) .rail {
        background: var(--sn-glass-fill);
        border-color: var(--sn-glass-border);
      }
      :host([glass]) .rail button.on {
        color: #06231a;
      }
      :host([glass]) .rail .ind {
        background: linear-gradient(145deg, #d6fff0, var(--sn-accent-strong));
        box-shadow: 0 0 22px var(--sn-accent-glow), inset 0 1px 0 rgba(255, 255, 255, 0.8);
      }
      :host([glass]) .brand span {
        font-weight: 500;
        letter-spacing: 0.01em;
        background: linear-gradient(90deg, #fff, #b9d4ff);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }
      .greet-col {
        display: grid;
        gap: 14px;
        min-width: 0;
      }
      .pulse {
        display: grid;
        gap: 12px;
      }
      .pulse-time {
        display: flex;
        align-items: baseline;
        gap: 12px;
        color: var(--sn-text-on-bg);
      }
      .pulse-time strong {
        font-size: 44px;
        font-weight: 200;
        letter-spacing: -0.03em;
        line-height: 1;
        font-variant-numeric: tabular-nums;
      }
      .pulse-time span {
        font-size: 14px;
        color: var(--sn-text-on-bg-dim);
      }
      .pulse-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        max-width: 340px;
      }
      .pulse-chip {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: 40px;
        padding: 0 14px 0 6px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: var(--sn-glass-fill, var(--sn-glass));
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        box-shadow: inset 0 1px 0 var(--sn-glass-hi), 0 10px 24px -14px rgba(0, 0, 0, 0.7);
        color: var(--sn-text);
        font-size: 13.5px;
        cursor: pointer;
        white-space: nowrap;
        transition: transform 0.15s ease, background 0.2s ease;
      }
      :host([dir="rtl"]) .pulse-chip {
        padding: 0 6px 0 14px;
      }
      .pulse-chip:active {
        transform: scale(0.95);
      }
      .pulse-chip:disabled {
        cursor: default;
      }
      .pulse-chip .pi {
        display: grid;
        place-items: center;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.14);
      }
      .pulse-chip.warm .pi {
        background: linear-gradient(145deg, #ffe2a8, #ffb347);
        color: #3a2400;
        box-shadow: 0 0 14px rgba(255, 190, 90, 0.55);
      }
      .pulse-chip.ok .pi {
        background: linear-gradient(145deg, #d6fff0, var(--sn-accent-strong));
        color: #06231a;
      }
      .pulse-chip.alert .pi {
        background: linear-gradient(145deg, #ffc0b0, #ff6a4d);
        color: #3a0a00;
        box-shadow: 0 0 14px rgba(255, 110, 80, 0.6);
      }
      :host([glass]) .plan-top {
        align-items: flex-start;
      }
      /* The sky behind the glass: colours for the hour, and calmer ones under cloud and rain. */
      :host([glass]) {
        --sky-a: radial-gradient(circle, #3f7bff 0%, #6a4bff 45%, transparent 70%);
        --sky-b: radial-gradient(circle, #19c8a6 0%, #1f7fd6 48%, transparent 70%);
      }
      :host([glass][sky="dawn"]) {
        --sn-bg: radial-gradient(120% 90% at 50% 0%, #3a2c4e 0%, #1a1730 48%, #0a0b18 100%);
        --sky-a: radial-gradient(circle, #ff9a6b 0%, #ff6f91 45%, transparent 70%);
        --sky-b: radial-gradient(circle, #ffd27a 0%, #7f8cff 50%, transparent 70%);
      }
      :host([glass][sky="day"]) {
        --sn-bg: radial-gradient(120% 90% at 50% 0%, #24406e 0%, #13223f 48%, #080d1c 100%);
        --sky-a: radial-gradient(circle, #5fb4ff 0%, #3f7bff 45%, transparent 70%);
        --sky-b: radial-gradient(circle, #7ff0d2 0%, #2fa0e0 50%, transparent 70%);
      }
      :host([glass][sky="dusk"]) {
        --sn-bg: radial-gradient(120% 90% at 50% 0%, #40264a 0%, #1c1430 48%, #090814 100%);
        --sky-a: radial-gradient(circle, #ff8a5c 0%, #d9508f 45%, transparent 70%);
        --sky-b: radial-gradient(circle, #8a6bff 0%, #3a4fd0 50%, transparent 70%);
      }
      :host([glass][wx="cloud"]) .bg::before,
      :host([glass][wx="cloud"]) .bg::after,
      :host([glass][wx="rain"]) .bg::before,
      :host([glass][wx="rain"]) .bg::after {
        opacity: 0.32;
        filter: blur(110px) saturate(0.6);
      }
      :host([glass]) .bg::before {
        background: var(--sky-a);
      }
      :host([glass]) .bg::after {
        background: var(--sky-b);
      }
      :host([glass]) .bg {
        transition: background 2s ease;
      }
      .rain {
        position: absolute;
        inset: -20% 0 0;
        opacity: 0.16;
        background-image: repeating-linear-gradient(100deg, transparent 0 22px, rgba(200, 225, 255, 0.9) 22px 23px, transparent 23px 61px);
        background-size: 240px 240px;
        animation: sn-rain 0.9s linear infinite;
        mask-image: linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent);
        -webkit-mask-image: linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent);
      }
      :host([lowfx]) .rain {
        display: none;
      }
      @keyframes sn-rain {
        to {
          background-position: -42px 240px;
        }
      }
      /* The favourites row under the plan; lifted above the plan's own buttons on narrower screens. */
      .plan-dock {
        position: absolute;
        bottom: 18px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 6;
        max-width: calc(100% - 40px);
      }
      /* Soft arrivals for the glass look. */
      :host([glass]) .pulse-time,
      :host([glass]) .pulse-chip {
        animation: sn-rise 0.55s cubic-bezier(0.2, 1.3, 0.4, 1) both;
      }
      :host([glass]) .pulse-chip:nth-child(2) {
        animation-delay: 60ms;
      }
      :host([glass]) .pulse-chip:nth-child(3) {
        animation-delay: 120ms;
      }
      :host([glass]) .pulse-chip:nth-child(4) {
        animation-delay: 180ms;
      }
      :host([glass]) .pulse-chip:hover:not(:disabled) {
        transform: translateY(-2px);
      }
      :host([glass]) .rail .ind {
        transition: transform 0.5s cubic-bezier(0.3, 1.5, 0.5, 1), opacity 0.2s ease;
      }
      :host([glass]) .round,
      :host([glass]) .pill {
        transition: transform 0.2s cubic-bezier(0.3, 1.6, 0.5, 1), background 0.2s ease;
      }
      :host([glass]) .round:active,
      :host([glass]) .pill:active {
        transform: scale(0.92);
      }
      @keyframes sn-rise {
        from {
          opacity: 0;
          transform: translateY(12px) scale(0.96);
        }
      }
      .home-phone .pulse-chips {
        max-width: none;
      }
      .home-phone .pulse-time {
        display: none;
      }
      .home-phone sn-now-playing,
      .home-phone sn-glass-nudge {
        max-width: none;
      }
      .center {
        position: relative;
        display: grid;
        place-items: center;
        gap: 12px;
        height: 100%;
        background: var(--sn-bg);
      }
      .spinner {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        border: 3px solid rgba(255, 255, 255, 0.25);
        border-top-color: #fff;
        animation: spin 0.9s linear infinite;
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }

      /* ---------- wide: rail + top bar + page ---------- */
      .shell {
        position: relative;
        z-index: 1;
        display: grid;
        grid-template-columns: 72px 1fr;
        grid-template-rows: 72px 1fr;
        gap: 12px 24px;
        height: 100%;
        padding: 18px 24px 24px 20px;
      }
      .brand {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 22px;
        font-weight: 500;
        white-space: nowrap;
        color: var(--sn-text-on-bg);
      }
      .logo {
        width: 34px;
        height: 34px;
        color: var(--sn-accent-strong);
        filter: drop-shadow(0 0 10px var(--sn-accent-glow));
      }
      .top {
        display: flex;
        align-items: center;
        gap: 14px;
        min-width: 0;
        padding-inline-start: 110px;
      }
      .spacer {
        flex: 1;
      }
      .search {
        position: relative;
        display: flex;
        align-items: center;
        gap: 10px;
        width: min(380px, 40%);
        height: 48px;
        padding: 0 18px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.16);
        border: 1px solid rgba(255, 255, 255, 0.25);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        color: var(--sn-text-on-bg-dim);
      }
      .search input {
        flex: 1;
        min-width: 0;
        border: 0;
        outline: 0;
        background: none;
        color: var(--sn-text-on-bg);
        font: inherit;
        font-size: 14px;
      }
      .search input::placeholder {
        color: var(--sn-text-on-bg-dim);
      }
      .results {
        position: absolute;
        top: 56px;
        inset-inline: 0;
        z-index: 20;
        display: grid;
        padding: 6px;
        background: var(--sn-glass-strong);
        border-radius: 20px;
      }
      .results button {
        all: unset;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 12px;
        border-radius: 14px;
        cursor: pointer;
        font-size: 14px;
      }
      .results button:hover {
        background: rgba(255, 255, 255, 0.1);
      }
      .eco {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        height: 48px;
        padding: 0 18px 0 6px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.16);
        border: 1px solid rgba(255, 255, 255, 0.25);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        font-size: 14px;
        white-space: nowrap;
        color: var(--sn-text-on-bg);
      }
      .leaf {
        display: grid;
        place-items: center;
        width: 36px;
        height: 36px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.18);
        border: 1px solid rgba(255, 255, 255, 0.35);
      }
      .wx {
        cursor: pointer;
        font: inherit;
        font-size: 15px;
      }
      .wx .leaf {
        color: #ffd27a;
      }
      :host(:not([dark])) .wx .leaf {
        color: #b9771a;
      }
      .eco.lit .leaf {
        background: rgba(181, 220, 143, 0.35);
        box-shadow: 0 0 14px var(--sn-accent-glow);
      }
      .pill {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: 44px;
        padding: 0 18px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.25);
        background: rgba(255, 255, 255, 0.16);
        color: var(--sn-text-on-bg);
        font-size: 14px;
        cursor: pointer;
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
      }
      .pill.primary {
        background: var(--sn-accent);
        color: #1d2a12;
        border-color: transparent;
      }
      .edit-bar {
        display: flex;
        gap: 8px;
      }
      /*
       * The glass pill never scrolls itself: a blurred, rounded box that scrolls gets a square compositing layer
       * drawn over its buttons. The scrolling happens in .rail-scroll inside it.
       */
      .rail {
        align-self: start;
        max-height: 100%;
        display: flex;
        /* 48px buttons + 8px padding each side + the 1px glass border each side. */
        width: 66px;
        padding: 8px;
        border-radius: 33px;
        background: rgba(255, 255, 255, 0.14);
        border-color: rgba(255, 255, 255, 0.25);
        overflow: hidden;
      }
      .rail-scroll {
        position: relative;
        display: grid;
        gap: 10px;
        justify-items: center;
        align-content: start;
        width: 100%;
        max-height: 100%;
        overflow-y: auto;
        overscroll-behavior: contain;
        scrollbar-width: none;
        border-radius: 24px;
      }
      .rail-scroll::-webkit-scrollbar {
        display: none;
      }
      .ind {
        position: absolute;
        top: 0;
        left: 0;
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: #fff;
        box-shadow: 0 6px 16px -6px rgba(0, 0, 0, 0.35);
        transition: transform 0.45s cubic-bezier(0.3, 1.3, 0.5, 1);
      }
      .rail button {
        position: relative;
        z-index: 1;
        transition: color 0.3s ease;
        display: grid;
        place-items: center;
        width: 48px;
        height: 48px;
        border-radius: 50%;
        border: 1px solid transparent;
        background: none;
        color: var(--sn-text-on-bg);
        cursor: pointer;
      }
      .rail button.on {
        color: #1d1b19;
      }
      .rail button:not(.on):hover {
        background: rgba(255, 255, 255, 0.12);
      }

      /* Page change: the new page rises in from the side of the menu it came from. */
      .page {
        animation: page-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
      }
      .shell .page {
        height: 100%;
        --from: translate3d(0, calc(var(--dir) * 22px), 0) scale(0.985);
      }
      .shell-phone .page {
        --from: translate3d(calc(var(--dir) * 32px), 0, 0);
      }
      :host([dir="rtl"]) .shell-phone .page {
        --from: translate3d(calc(var(--dir) * -32px), 0, 0);
      }
      @keyframes page-in {
        /* No filter here: a filtered ancestor would switch off the cards' glass blur for the length of the animation. */
        from {
          opacity: 0;
          transform: var(--from);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }
      main {
        position: relative;
        min-height: 0;
        min-width: 0;
      }
      .shell main {
        overflow: auto;
      }

      /* ---------- Home, wide: the plan is the page ---------- */
      .shell main {
        container-type: inline-size;
      }
      .home-plan {
        position: relative;
        height: 100%;
        min-height: 520px;
        border-radius: 32px;
        overflow: hidden;
        background: radial-gradient(90% 80% at 50% 45%, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0) 70%);
        border: 1px solid var(--sn-glass-border);
        box-shadow: inset 0 1px 0 var(--sn-glass-hi);
      }
      .home-plan .plan {
        position: absolute;
        inset: 0;
        border-radius: 0;
      }
      .plan-top {
        position: absolute;
        top: 18px;
        inset-inline: 22px;
        z-index: 6;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 18px;
        pointer-events: none;
      }
      .plan-top > * {
        pointer-events: auto;
      }
      .plan-top sn-scene-bar {
        min-width: 0;
        max-width: 64%;
      }
      .greet {
        display: grid;
        gap: 2px;
        color: var(--sn-text-on-bg);
        text-shadow: 0 2px 18px rgba(0, 0, 0, 0.18);
      }
      .greet span {
        font-size: 18px;
        font-weight: 300;
        color: var(--sn-text-on-bg-dim);
      }
      .greet-name {
        all: unset;
        cursor: pointer;
        font-size: 34px;
        font-weight: 400;
        letter-spacing: -0.02em;
        line-height: 1.05;
        border-bottom: 1px dashed transparent;
      }
      .greet-name:hover {
        border-bottom-color: currentColor;
      }
      .top-phone .greet-name {
        font-size: 28px;
      }
      .greet strong {
        font-size: 34px;
        font-weight: 400;
        letter-spacing: -0.02em;
        line-height: 1.05;
      }
      .room-float {
        position: absolute;
        top: 92px;
        /* Leaves the plan's zoom and rotate buttons uncovered below it. */
        bottom: 66px;
        inset-inline-end: 16px;
        z-index: 7;
        width: min(380px, 42%);
        display: flex;
        animation: slide-in 0.45s cubic-bezier(0.2, 0.9, 0.3, 1);
      }
      :host([dir="rtl"]) .room-float {
        animation-name: slide-in-rtl;
      }
      .room-float sn-room-panel {
        flex: 1;
        min-height: 0;
      }
      .room-float .close {
        position: absolute;
        top: -14px;
        inset-inline-start: -14px;
        z-index: 2;
        width: 36px;
        height: 36px;
        background: var(--sn-glass-strong);
        color: var(--sn-text);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
      }
      @keyframes slide-in {
        from {
          opacity: 0;
          transform: translateX(40px);
        }
      }
      @keyframes slide-in-rtl {
        from {
          opacity: 0;
          transform: translateX(-40px);
        }
      }
      @media (max-width: 1180px) {
        .top {
          padding-inline-start: 60px;
        }
      }

      /* ---------- phone ---------- */
      .shell-phone {
        position: relative;
        z-index: 1;
        display: flex;
        flex-direction: column;
        height: 100%;
      }
      .top-phone {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: calc(14px + env(safe-area-inset-top)) 16px 6px;
      }
      .top-phone .greet {
        flex: 1 0 auto;
        max-width: 62%;
      }
      /* The name wins the space: the chips beside it shrink and trim first. */
      .top-phone .eco {
        flex: 0 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      /* One line on a phone: a long name ("Omar & Eman") shrinks and trims instead of wrapping. */
      .top-phone .greet-name,
      .top-phone .greet strong {
        font-size: clamp(20px, 6.4vw, 28px);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 100%;
      }
      .top-phone .greet span {
        font-size: 15px;
      }
      .top-phone .greet strong {
        font-size: 28px;
      }
      .top-phone .eco {
        height: 40px;
        font-size: 12px;
        padding-inline-end: 12px;
      }
      .top-phone .leaf {
        width: 30px;
        height: 30px;
      }
      .top-phone .round {
        color: var(--sn-text-on-bg);
      }
      .shell-phone main {
        flex: 1;
        overflow: auto;
        padding: 0 16px calc(96px + env(safe-area-inset-bottom));
        -webkit-overflow-scrolling: touch;
      }
      .home-phone {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .phone-switch {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 4px;
        padding: 4px;
        border-radius: 999px;
        background: var(--sn-glass-fill, rgba(20, 24, 38, 0.54));
        border: 1px solid var(--sn-glass-border, rgba(255, 255, 255, 0.16));
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        box-shadow: inset 0 1px 0 var(--sn-glass-hi, rgba(255, 255, 255, 0.22));
      }
      .phone-switch button {
        height: 40px;
        border: 0;
        border-radius: 999px;
        background: transparent;
        color: var(--sn-text-dim);
        font: inherit;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.22s ease, color 0.22s ease, box-shadow 0.22s ease;
      }
      .phone-switch button.on {
        background: rgba(255, 255, 255, 0.16);
        color: #fff;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35), 0 4px 12px rgba(0, 0, 0, 0.25);
      }
      .home-phone .plan {
        height: 62vh;
        min-height: 320px;
        margin: 0 -16px;
        border-radius: 0;
      }
      .room-chips {
        display: flex;
        gap: 10px;
        overflow-x: auto;
        margin: 0 -16px;
        padding: 0 16px 2px;
        scrollbar-width: none;
      }
      .room-chips::-webkit-scrollbar {
        display: none;
      }
      .room-chip {
        flex: none;
        display: grid;
        gap: 2px;
        min-width: 116px;
        padding: 10px 16px;
        border-radius: 20px;
        border: 1px solid rgba(255, 255, 255, 0.25);
        background: rgba(255, 255, 255, 0.16);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        color: var(--sn-text-on-bg);
        text-align: start;
        cursor: pointer;
      }
      .room-chip b {
        font-weight: 500;
        font-size: 14px;
      }
      .room-chip span {
        font-size: 12px;
        color: var(--sn-text-on-bg-dim);
      }
      .room-chip.occ {
        border-color: rgba(181, 220, 143, 0.7);
      }
      .tabbar {
        position: absolute;
        left: 16px;
        right: 16px;
        bottom: calc(12px + env(safe-area-inset-bottom));
        z-index: 10;
        display: flex;
        justify-content: space-around;
        padding: 8px;
        border-radius: 999px;
        background: var(--sn-glass-strong);
      }
      .room-views {
        display: flex;
        gap: 6px;
        margin-bottom: 14px;
        overflow-x: auto;
        scrollbar-width: none;
      }
      .room-views button {
        flex: none;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 40px;
        padding: 0 16px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.22);
        background: rgba(255, 255, 255, 0.12);
        color: var(--sn-text-on-bg);
        font: inherit;
        font-size: 14px;
        cursor: pointer;
      }
      .room-views button.on {
        background: var(--sn-accent);
        color: #1d2a12;
        border-color: transparent;
      }
      .tab-ind {
        position: absolute;
        top: 8px;
        bottom: 8px;
        inset-inline-start: 8px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.14);
        transition: transform 0.45s cubic-bezier(0.3, 1.25, 0.5, 1), opacity 0.2s ease;
      }
      .tabbar button {
        position: relative;
        z-index: 1;
        display: grid;
        justify-items: center;
        gap: 2px;
        flex: 1;
        padding: 6px 0;
        border: 0;
        border-radius: 999px;
        background: none;
        color: var(--sn-text-dim);
        font-size: 11px;
        cursor: pointer;
      }
      .tabbar button.on {
        color: var(--sn-text);
      }
      .tabbar button.on .icon {
        color: var(--sn-accent);
      }

      .toast,
      .action-status {
        position: fixed;
        left: 50%;
        bottom: 28px;
        transform: translateX(-50%);
        z-index: 100;
        max-width: min(420px, calc(100vw - 32px));
        padding: 7px 14px;
        border-radius: 999px;
        background: rgba(22, 20, 30, 0.88);
        color: #fff;
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
        font-size: 13px;
        line-height: 1.35;
        text-align: center;
        animation: toast 0.25s ease;
      }
      .action-status {
        /* Above the floor plan's buttons, so it never covers them. */
        bottom: 78px;
        display: flex;
        align-items: center;
        gap: 10px;
        padding-block: 5px;
        padding-inline: 14px 6px;
      }
      .action-status span {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .action-status button {
        flex: none;
        border: 0;
        border-radius: 999px;
        padding: 4px 10px;
        background: rgba(255, 255, 255, 0.16);
        color: #fff;
        font: inherit;
        cursor: pointer;
      }
      .action-status button.x {
        padding: 4px 8px;
        background: transparent;
        opacity: 0.7;
      }
      :host([phone]) .toast,
      :host([phone]) .action-status {
        bottom: calc(96px + env(safe-area-inset-bottom));
      }
      @keyframes toast {
        from {
          opacity: 0;
          transform: translate(-50%, 10px);
        }
      }
    `],Cp([mt({attribute:!1})],Pp.prototype,"hass",2),Cp([mt({type:Boolean})],Pp.prototype,"narrow",2),Cp([mt({attribute:!1})],Pp.prototype,"panel",2),Cp([ft()],Pp.prototype,"config",2),Cp([ft()],Pp.prototype,"draft",2),Cp([ft()],Pp.prototype,"page",2),Cp([ft()],Pp.prototype,"navDir",2),Cp([ft()],Pp.prototype,"room",2),Cp([ft()],Pp.prototype,"sheet",2),Cp([ft()],Pp.prototype,"toastMsg",2),Cp([ft()],Pp.prototype,"panelOpen",2),Cp([ft()],Pp.prototype,"phoneHomeMode",2),Cp([ft()],Pp.prototype,"width",2),Cp([ft()],Pp.prototype,"query",2),Cp([ft()],Pp.prototype,"searchIndex",2),Cp([ft()],Pp.prototype,"connectionLost",2),Cp([ft()],Pp.prototype,"loadError",2),Cp([ft()],Pp.prototype,"kiosk",2),Cp([ft()],Pp.prototype,"unlocked",2),Cp([ft()],Pp.prototype,"saver",2),Cp([ft()],Pp.prototype,"licenseValid",2),Cp([ft()],Pp.prototype,"setupOpen",2),Cp([ft()],Pp.prototype,"previewConfig",2),Cp([ft()],Pp.prototype,"accessScope",2),Cp([ft()],Pp.prototype,"actionState",2),Cp([ft()],Pp.prototype,"draftSavedAt",2),Pp=Cp([ht("smartnest-pro-panel")],Pp);const Op=Object.freeze(Object.defineProperty({__proto__:null,get SmartNestProPanel(){return Pp}},Symbol.toStringTag,{value:"Module"}));export{K as A,Yc as B,ao as C,uo as D,kr as E,Co as F,Mo as G,Ho as H,Vo as I,yn as J,hn as K,pn as L,Ln as M,Hn as N,zn as O,fn as P,An as Q,Nn as R,wn as S,Zn as T,Bn as U,xn as V,_n as W,_r as X,bn as Y,Op as Z,dt as a,wi as b,B as c,yi as d,od as e,vi as f,gi as g,pi as h,r as i,Jc as j,sd as k,ed as l,nd as m,mt as n,Qc as o,Hi as p,_i as q,ft as r,mi as s,ht as t,bi as u,Vi as v,xi as w,di as x,ad as y,Gc as z};
