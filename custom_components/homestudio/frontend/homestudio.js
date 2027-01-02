var ef=Object.defineProperty;var tf=(o,e)=>{for(var n in e)ef(o,n,{get:e[n],enumerable:!0})};Array.prototype.at||Object.defineProperty(Array.prototype,"at",{configurable:!0,writable:!0,value:function(e){let n=Math.trunc(e)||0;return this[n<0?this.length+n:n]}});typeof globalThis.structuredClone!="function"&&(globalThis.structuredClone=o=>o===void 0?o:JSON.parse(JSON.stringify(o)));var Ml=new URL(import.meta.url),kl=Ml.searchParams.get("v"),Sl=o=>new URL(`./fonts/${o}${kl?`?v=${kl}`:""}`,Ml).href,$l="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD";function Pl(){if(typeof document>"u"||document.getElementById("hs3d-fonts"))return;let o=document.createElement("style");o.id="hs3d-fonts",o.textContent=`
@font-face{font-family:"Figtree";font-style:normal;font-display:swap;font-weight:300 900;src:url(${Sl("figtree.woff2")}) format("woff2");unicode-range:${$l}}
@font-face{font-family:"Bricolage Grotesque";font-style:normal;font-display:swap;font-weight:200 800;src:url(${Sl("bricolage-grotesque.woff2")}) format("woff2");unicode-range:${$l}}`,document.head.append(o)}function Il(o,e){return e==="metric"||e==="imperial"?e:o?.config?.unit_system?.length==="mi"?"imperial":"metric"}function nf(o,e){return String(Number(o.toFixed(e)))}function Tl(o,e=2){let n=o<0?"-":"",t=Math.round(Math.abs(o)/.0254*(e>=2?10:1))/(e>=2?10:1),i=Math.floor(t/12+1e-9),r=t-i*12,s=nf(r,e>=2?1:0);return i?r<.05?`${n}${i}'`:`${n}${i}' ${s}"`:`${n}${s}"`}function El(o,e){let n=o.trim().toLowerCase().replace(/,/g,".").replace(/[′’]/g,"'").replace(/[″”“]/g,'"').replace(/''/g,'"');if(!n)return null;let t=/(-?\d+(?:\.\d+)?|-?\.\d+)\s*(feet|foot|ft|'|inches|inch|in|"|mm|cm|m)?/g,i=0,r=!1,s=!1,a=n;for(let l of n.matchAll(t)){let c=Number(l[1]);if(!Number.isFinite(c))return null;let d=l[2];r=!0,a=a.replace(l[0],""),d==="feet"||d==="foot"||d==="ft"||d==="'"?(i+=c*.3048,s=!0):d==="inches"||d==="inch"||d==="in"||d==='"'?i+=c*.0254:d==="mm"?i+=c/1e3:d==="cm"?i+=c/100:d==="m"?i+=c:i+=e==="imperial"?c*(s?.0254:.3048):c}return!r||/[^\s+]/.test(a)?null:i}function jn(o){let e=o?.locale?.time_format;if(e==="12")return{hourCycle:"h12"};if(e==="24")return{hourCycle:"h23"};if(e==="system")try{let n=new Intl.DateTimeFormat(void 0,{hour:"numeric"}).resolvedOptions().hourCycle;return n?{hourCycle:n==="h11"||n==="h12"?"h12":"h23"}:{}}catch{return{}}return{}}var No=globalThis,Wo=No.ShadowRoot&&(No.ShadyCSS===void 0||No.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ir=Symbol(),Al=new WeakMap,qn=class{constructor(e,n,t){if(this._$cssResult$=!0,t!==Ir)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=n}get styleSheet(){let e=this.o,n=this.t;if(Wo&&e===void 0){let t=n!==void 0&&n.length===1;t&&(e=Al.get(n)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&Al.set(n,e))}return e}toString(){return this.cssText}},zl=o=>new qn(typeof o=="string"?o:o+"",void 0,Ir),te=(o,...e)=>{let n=o.length===1?o[0]:e.reduce((t,i,r)=>t+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+o[r+1],o[0]);return new qn(n,o,Ir)},Rl=(o,e)=>{if(Wo)o.adoptedStyleSheets=e.map(n=>n instanceof CSSStyleSheet?n:n.styleSheet);else for(let n of e){let t=document.createElement("style"),i=No.litNonce;i!==void 0&&t.setAttribute("nonce",i),t.textContent=n.cssText,o.appendChild(t)}},Tr=Wo?o=>o:o=>o instanceof CSSStyleSheet?(e=>{let n="";for(let t of e.cssRules)n+=t.cssText;return zl(n)})(o):o;var{is:of,defineProperty:rf,getOwnPropertyDescriptor:sf,getOwnPropertyNames:af,getOwnPropertySymbols:lf,getPrototypeOf:cf}=Object,Bo=globalThis,Fl=Bo.trustedTypes,df=Fl?Fl.emptyScript:"",uf=Bo.reactiveElementPolyfillSupport,Zn=(o,e)=>o,Er={toAttribute(o,e){switch(e){case Boolean:o=o?df:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,e){let n=o;switch(e){case Boolean:n=o!==null;break;case Number:n=o===null?null:Number(o);break;case Object:case Array:try{n=JSON.parse(o)}catch{n=null}}return n}},Cl=(o,e)=>!of(o,e),Hl={attribute:!0,type:String,converter:Er,reflect:!1,useDefault:!1,hasChanged:Cl};Symbol.metadata??=Symbol("metadata"),Bo.litPropertyMetadata??=new WeakMap;var rt=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,n=Hl){if(n.state&&(n.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((n=Object.create(n)).wrapped=!0),this.elementProperties.set(e,n),!n.noAccessor){let t=Symbol(),i=this.getPropertyDescriptor(e,t,n);i!==void 0&&rf(this.prototype,e,i)}}static getPropertyDescriptor(e,n,t){let{get:i,set:r}=sf(this.prototype,e)??{get(){return this[n]},set(s){this[n]=s}};return{get:i,set(s){let a=i?.call(this);r?.call(this,s),this.requestUpdate(e,a,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Hl}static _$Ei(){if(this.hasOwnProperty(Zn("elementProperties")))return;let e=cf(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Zn("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Zn("properties"))){let n=this.properties,t=[...af(n),...lf(n)];for(let i of t)this.createProperty(i,n[i])}let e=this[Symbol.metadata];if(e!==null){let n=litPropertyMetadata.get(e);if(n!==void 0)for(let[t,i]of n)this.elementProperties.set(t,i)}this._$Eh=new Map;for(let[n,t]of this.elementProperties){let i=this._$Eu(n,t);i!==void 0&&this._$Eh.set(i,n)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let n=[];if(Array.isArray(e)){let t=new Set(e.flat(1/0).reverse());for(let i of t)n.unshift(Tr(i))}else e!==void 0&&n.push(Tr(e));return n}static _$Eu(e,n){let t=n.attribute;return t===!1?void 0:typeof t=="string"?t:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,n=this.constructor.elementProperties;for(let t of n.keys())this.hasOwnProperty(t)&&(e.set(t,this[t]),delete this[t]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Rl(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,n,t){this._$AK(e,t)}_$ET(e,n){let t=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,t);if(i!==void 0&&t.reflect===!0){let r=(t.converter?.toAttribute!==void 0?t.converter:Er).toAttribute(n,t.type);this._$Em=e,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(e,n){let t=this.constructor,i=t._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let r=t.getPropertyOptions(i),s=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Er;this._$Em=i;let a=s.fromAttribute(n,r.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(e,n,t,i=!1,r){if(e!==void 0){let s=this.constructor;if(i===!1&&(r=this[e]),t??=s.getPropertyOptions(e),!((t.hasChanged??Cl)(r,n)||t.useDefault&&t.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,t))))return;this.C(e,n,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,n,{useDefault:t,reflect:i,wrapped:r},s){t&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??n??this[e]),r!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||t||(n=void 0),this._$AL.set(e,n)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(n){Promise.reject(n)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[i,r]of t){let{wrapped:s}=r,a=this[i];s!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,r,a)}}let e=!1,n=this._$AL;try{e=this.shouldUpdate(n),e?(this.willUpdate(n),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(n)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(n)}willUpdate(e){}_$AE(e){this._$EO?.forEach(n=>n.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(n=>this._$ET(n,this[n])),this._$EM()}updated(e){}firstUpdated(e){}};rt.elementStyles=[],rt.shadowRootOptions={mode:"open"},rt[Zn("elementProperties")]=new Map,rt[Zn("finalized")]=new Map,uf?.({ReactiveElement:rt}),(Bo.reactiveElementVersions??=[]).push("2.1.2");var zr=globalThis,Dl=o=>o,Vo=zr.trustedTypes,Ll=Vo?Vo.createPolicy("lit-html",{createHTML:o=>o}):void 0,Rr="$lit$",st=`lit$${Math.random().toFixed(9).slice(2)}$`,Fr="?"+st,hf=`<${Fr}>`,Kt=document,Qn=()=>Kt.createComment(""),Xn=o=>o===null||typeof o!="object"&&typeof o!="function",Hr=Array.isArray,Kl=o=>Hr(o)||typeof o?.[Symbol.iterator]=="function",Ar=`[ 	
\f\r]`,Yn=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ol=/-->/g,Nl=/>/g,Bt=RegExp(`>|${Ar}(?:([^\\s"'>=/]+)(${Ar}*=${Ar}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Wl=/'/g,Bl=/"/g,Ul=/^(?:script|style|textarea|title)$/i,Cr=o=>(e,...n)=>({_$litType$:o,strings:e,values:n}),g=Cr(1),Ae=Cr(2),D0=Cr(3),at=Symbol.for("lit-noChange"),y=Symbol.for("lit-nothing"),Vl=new WeakMap,Vt=Kt.createTreeWalker(Kt,129);function Gl(o,e){if(!Hr(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ll!==void 0?Ll.createHTML(e):e}var jl=(o,e)=>{let n=o.length-1,t=[],i,r=e===2?"<svg>":e===3?"<math>":"",s=Yn;for(let a=0;a<n;a++){let l=o[a],c,d,u=-1,h=0;for(;h<l.length&&(s.lastIndex=h,d=s.exec(l),d!==null);)h=s.lastIndex,s===Yn?d[1]==="!--"?s=Ol:d[1]!==void 0?s=Nl:d[2]!==void 0?(Ul.test(d[2])&&(i=RegExp("</"+d[2],"g")),s=Bt):d[3]!==void 0&&(s=Bt):s===Bt?d[0]===">"?(s=i??Yn,u=-1):d[1]===void 0?u=-2:(u=s.lastIndex-d[2].length,c=d[1],s=d[3]===void 0?Bt:d[3]==='"'?Bl:Wl):s===Bl||s===Wl?s=Bt:s===Ol||s===Nl?s=Yn:(s=Bt,i=void 0);let p=s===Bt&&o[a+1].startsWith("/>")?" ":"";r+=s===Yn?l+hf:u>=0?(t.push(c),l.slice(0,u)+Rr+l.slice(u)+st+p):l+st+(u===-2?a:p)}return[Gl(o,r+(o[n]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),t]},Jn=class o{constructor({strings:e,_$litType$:n},t){let i;this.parts=[];let r=0,s=0,a=e.length-1,l=this.parts,[c,d]=jl(e,n);if(this.el=o.createElement(c,t),Vt.currentNode=this.el.content,n===2||n===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(i=Vt.nextNode())!==null&&l.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let u of i.getAttributeNames())if(u.endsWith(Rr)){let h=d[s++],p=i.getAttribute(u).split(st),b=/([.?@])?(.*)/.exec(h);l.push({type:1,index:r,name:b[2],strings:p,ctor:b[1]==="."?Uo:b[1]==="?"?Go:b[1]==="@"?jo:Gt}),i.removeAttribute(u)}else u.startsWith(st)&&(l.push({type:6,index:r}),i.removeAttribute(u));if(Ul.test(i.tagName)){let u=i.textContent.split(st),h=u.length-1;if(h>0){i.textContent=Vo?Vo.emptyScript:"";for(let p=0;p<h;p++)i.append(u[p],Qn()),Vt.nextNode(),l.push({type:2,index:++r});i.append(u[h],Qn())}}}else if(i.nodeType===8)if(i.data===Fr)l.push({type:2,index:r});else{let u=-1;for(;(u=i.data.indexOf(st,u+1))!==-1;)l.push({type:7,index:r}),u+=st.length-1}r++}}static createElement(e,n){let t=Kt.createElement("template");return t.innerHTML=e,t}};function Ut(o,e,n=o,t){if(e===at)return e;let i=t!==void 0?n._$Co?.[t]:n._$Cl,r=Xn(e)?void 0:e._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(o),i._$AT(o,n,t)),t!==void 0?(n._$Co??=[])[t]=i:n._$Cl=i),i!==void 0&&(e=Ut(o,i._$AS(o,e.values),i,t)),e}var Ko=class{constructor(e,n){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=n}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:n},parts:t}=this._$AD,i=(e?.creationScope??Kt).importNode(n,!0);Vt.currentNode=i;let r=Vt.nextNode(),s=0,a=0,l=t[0];for(;l!==void 0;){if(s===l.index){let c;l.type===2?c=new mn(r,r.nextSibling,this,e):l.type===1?c=new l.ctor(r,l.name,l.strings,this,e):l.type===6&&(c=new qo(r,this,e)),this._$AV.push(c),l=t[++a]}s!==l?.index&&(r=Vt.nextNode(),s++)}return Vt.currentNode=Kt,i}p(e){let n=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(e,t,n),n+=t.strings.length-2):t._$AI(e[n])),n++}},mn=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,n,t,i){this.type=2,this._$AH=y,this._$AN=void 0,this._$AA=e,this._$AB=n,this._$AM=t,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,n=this._$AM;return n!==void 0&&e?.nodeType===11&&(e=n.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,n=this){e=Ut(this,e,n),Xn(e)?e===y||e==null||e===""?(this._$AH!==y&&this._$AR(),this._$AH=y):e!==this._$AH&&e!==at&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Kl(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==y&&Xn(this._$AH)?this._$AA.nextSibling.data=e:this.T(Kt.createTextNode(e)),this._$AH=e}$(e){let{values:n,_$litType$:t}=e,i=typeof t=="number"?this._$AC(e):(t.el===void 0&&(t.el=Jn.createElement(Gl(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===i)this._$AH.p(n);else{let r=new Ko(i,this),s=r.u(this.options);r.p(n),this.T(s),this._$AH=r}}_$AC(e){let n=Vl.get(e.strings);return n===void 0&&Vl.set(e.strings,n=new Jn(e)),n}k(e){Hr(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,t,i=0;for(let r of e)i===n.length?n.push(t=new o(this.O(Qn()),this.O(Qn()),this,this.options)):t=n[i],t._$AI(r),i++;i<n.length&&(this._$AR(t&&t._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,n){for(this._$AP?.(!1,!0,n);e!==this._$AB;){let t=Dl(e).nextSibling;Dl(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},Gt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,n,t,i,r){this.type=1,this._$AH=y,this._$AN=void 0,this.element=e,this.name=n,this._$AM=i,this.options=r,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=y}_$AI(e,n=this,t,i){let r=this.strings,s=!1;if(r===void 0)e=Ut(this,e,n,0),s=!Xn(e)||e!==this._$AH&&e!==at,s&&(this._$AH=e);else{let a=e,l,c;for(e=r[0],l=0;l<r.length-1;l++)c=Ut(this,a[t+l],n,l),c===at&&(c=this._$AH[l]),s||=!Xn(c)||c!==this._$AH[l],c===y?e=y:e!==y&&(e+=(c??"")+r[l+1]),this._$AH[l]=c}s&&!i&&this.j(e)}j(e){e===y?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Uo=class extends Gt{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===y?void 0:e}},Go=class extends Gt{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==y)}},jo=class extends Gt{constructor(e,n,t,i,r){super(e,n,t,i,r),this.type=5}_$AI(e,n=this){if((e=Ut(this,e,n,0)??y)===at)return;let t=this._$AH,i=e===y&&t!==y||e.capture!==t.capture||e.once!==t.once||e.passive!==t.passive,r=e!==y&&(t===y||i);i&&this.element.removeEventListener(this.name,this,t),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},qo=class{constructor(e,n,t){this.element=e,this.type=6,this._$AN=void 0,this._$AM=n,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(e){Ut(this,e)}},ql={M:Rr,P:st,A:Fr,C:1,L:jl,R:Ko,D:Kl,V:Ut,I:mn,H:Gt,N:Go,U:jo,B:Uo,F:qo},pf=zr.litHtmlPolyfillSupport;pf?.(Jn,mn),(zr.litHtmlVersions??=[]).push("3.3.3");var Zl=(o,e,n)=>{let t=n?.renderBefore??e,i=t._$litPart$;if(i===void 0){let r=n?.renderBefore??null;t._$litPart$=i=new mn(e.insertBefore(Qn(),r),r,void 0,n??{})}return i._$AI(o),i};var Dr=globalThis,ne=class extends rt{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let n=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Zl(n,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return at}};ne._$litElement$=!0,ne.finalized=!0,Dr.litElementHydrateSupport?.({LitElement:ne});var mf=Dr.litElementPolyfillSupport;mf?.({LitElement:ne});(Dr.litElementVersions??=[]).push("4.2.2");var ue="main",Zo=o=>o&&o!==ue?{plan:o}:{};async function _t(o,e){return o.callWS({type:"homestudio/building/get",...Zo(e)})}async function ff(o,e,n,t={}){let i=Math.ceil(n.length/Lr);if(i>256)throw new Error("Plan exceeds the upload limit");let r=`s${Date.now().toString(36)}${Math.floor(Math.random()*1e9).toString(36)}`,s;for(let a=0;a<i;a++)s=await o.callWS({type:e,upload:r,index:a,total:i,chunk:n.slice(a*Lr,(a+1)*Lr),...t});return s}async function jt(o,e,n,t){let i=a=>a&&t!==void 0&&t>=0?{base_revision:t}:{},r=a=>o.callWS({type:"homestudio/building/save",building:e,...Zo(n),...i(a)}),s=JSON.stringify(e);if(s.length>gf)try{return(await ff(o,"homestudio/building/save_part",s,{...Zo(n),...i(!0)})).revision??-1}catch(a){if(a?.code!=="unknown_command")throw a}try{return(await r(!0)).revision}catch(a){if(t===void 0||!/extra keys not allowed.*base_revision/i.test(String(a?.message??a)))throw a;return(await r(!1)).revision}}var gf=15e5,Lr=6e5;function Yl(o){return!!o&&typeof o=="object"&&o.code==="stale_plan"}function Ql(o,e,n){return o.connection.subscribeMessage(t=>e(t.revision),{type:"homestudio/building/subscribe",...Zo(n)})}function Xl(o,e){return o.connection.subscribeMessage(n=>e(n.plan??ue,n.revision),{type:"homestudio/building/subscribe",plan:"*"})}async function Yo(o){try{return await o.callWS({type:"homestudio/plans/list"})}catch{return{plans:[],trash:[],locate_plan:ue}}}function Jl(o,e){return o.connection.subscribeMessage(e,{type:"homestudio/plans/subscribe"})}function Or(o,e,n,t,i,r){return o.connection.subscribeMessage(s=>{"announce"in s?n?.(s.announce):"reload"in s?t?.(s.reload):"style"in s?i?.(s.style):typeof s.text=="string"&&e(s)},{type:"homestudio/voice/subscribe",...n?{announce:!0}:{},...t?{reload:!0}:{},...i?{style:!0}:{},...r?{view:r}:{}})}async function ec(o,e,n,t){return(await o.callWS({type:"homestudio/voice/answer",ask_id:e,text:n,answered:t})).taken}async function tc(o,e){return(await o.callWS({type:"homestudio/image/get",image_id:e})).data}async function nc(o){return(await o.callWS({type:"homestudio/packs/list"})).packs}var bf="homestudio.seenOffers";function oc(o){let e=[];try{e=JSON.parse(localStorage.getItem(bf)??"[]")}catch{}return o.filter(n=>!e.includes(n.id))}var _f="homestudio.seenUpdates";function ic(o){let e=[];try{e=JSON.parse(localStorage.getItem(_f)??"[]")}catch{}return o.filter(n=>!e.includes(`${n.id}@${n.release}`))}function rc(o){return o.callWS({type:"homestudio/license/get"})}var vf="alarm_control_panel|automation|binary_sensor|button|calendar|camera|climate|counter|cover|date|datetime|device_tracker|event|fan|group|humidifier|image|input_boolean|input_button|input_datetime|input_number|input_select|input_text|lawn_mower|light|lock|media_player|notify|number|person|remote|scene|script|select|sensor|siren|sun|switch|text|time|timer|todo|update|vacuum|valve|water_heater|weather|zone",Q0=[[/\b(?:https?|wss?|file|blob|data|ftp):[^\s'"<>)\]]*/gi,"<url>"],[/\beyJ[\w-]+\.[\w-]+\.[\w-]+/g,"<token>"],[/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g,"<email>"],[/\b\d{1,3}(?:\.\d{1,3}){3}(?::\d+)?\b/g,"<ip>"],[/\b[0-9a-f]{1,4}(?::[0-9a-f]{0,4}){2,7}\b/gi,"<ip>"],[new RegExp(`\\b(?:${vf})\\.[a-z0-9_]+\\b`,"g"),"<entity>"],[/\b[a-z][a-z0-9_]*\.[a-z0-9]*_[a-z0-9_]*\b/g,"<entity>"],[/\b[0-9a-f]{16,}\b/gi,"<id>"]];function lc(o,e,n){return/iPad|Tablet|Silk|\bKF[A-Z]{2,4}\b/.test(o)||/Macintosh/.test(o)&&n>1?"tablet":/iPhone|iPod|Windows Phone/.test(o)?"phone":/Android/.test(o)?/Mobile/.test(o)&&e<600?"phone":"tablet":n>0&&e>0&&e<500?"phone":"desktop"}function wf(o){let e=o??"";return e.trim()?/SwiftShader|llvmpipe|Software|Mali-[4T]|Mali-G(?:31|51|52|57)\b|Adreno[^\d]*[2-5]\d\d\b|PowerVR|Vivante|VideoCore|\bGC\d{3,4}\b|Intel.*\bHD Graphics(?:[2-5]\d{3})?\b/i.test(e)?"low":/RTX|GTX|GeForce|Quadro|Radeon (?:RX|Pro)|Apple (?:M\d|GPU)|Adreno[^\d]*[67]\d\d\b|Mali-G7\d|Iris Xe|Intel.*Arc/i.test(e)?"high":"mid":null}var Nr=!1;var sc={},yf=0,xf=0,kf=null,Sf=null,$f=null;var ac=new Set;function Wr(){return Nr}function cc(o){return ac.add(o),()=>ac.delete(o)}function qt(o){Nr&&(sc[o]=(sc[o]??0)+1)}function dc(o){if(!Nr)return;o.fps>0&&(yf+=o.fps,xf++),kf=o.low;let e=window.devicePixelRatio||1;Sf=Math.round(o.pixelRatio/e*100)/100,o.gpu!==void 0&&($f=wf(o.gpu))}function Mf(o){return o.shape==="cyl"&&(o.axis??"y")==="y"&&o.y>.9&&o.h<.02}function Kr(o){let e=ve(o);return!!e&&/(hob|cooker|stove|herd)/.test(o)&&e.parts.filter(Mf).length>=2}function Ur(o){let e=o?.parts.find(n=>n.spin==="y"||n.spin==="z");return e?e.spin:null}function uc(o=new Date){let e=o.getFullYear(),n=o.getMonth();if(n===0&&o.getDate()<=6)return 4;if(n<10)return 0;let t=new Date(e,n,o.getDate()).getTime(),i=new Date(e,11,24),r=new Date(e,11,24-i.getDay()).getTime(),s=168*3600*1e3,a=0;for(let l=1;l<=4;l++)t>=r-(4-l)*s-3600*1e3&&(a=l);return a}var hc=[],Vr=new Map,pc=0;function Gr(o){hc=o,Vr=new Map(o.flatMap(e=>e.items.map(n=>[Pf(e.id,n.id),n]))),pc++}function vt(){return hc}function fn(){return pc}function Pf(o,e){return`pack:${o}:${e}`}function wt(o){return o.startsWith("pack:")}function Qo(o){return wt(o)?o.endsWith(":curtain_motor")?"curtain":o.endsWith(":screen_roll")?"screen":null:null}function Zt(o){return o==="robot_vacuum"||wt(o)&&o.endsWith(":robot_vacuum")}function If(o){return o.z>.05}function mc(o){let e=(o?.parts??[]).filter(n=>n.shape==="cyl"&&If(n));return e.length?e.reduce((n,t)=>t.w*t.d>n.w*n.d?t:n).z:.227}function fc(o){return wt(o)&&/:(heat_pump_indoor|gas_boiler|buffer_tank|water_heater)$/.test(o)}var Tf={"mastershort.living_basics":"mastershort.living","mastershort.kitchen_basics":"mastershort.kitchen","mastershort.bedroom_basics":"mastershort.bedroom","mastershort.bath_basics":"mastershort.bath"};function gc(o){return ve(o)?.parts.find(e=>e.screen)}function ve(o){if(!wt(o))return;let e=Vr.get(o);if(e)return e;let[,n,...t]=o.split(":"),i=Tf[n];return i?Vr.get(`pack:${i}:${t.join(":")}`):void 0}function bc(o,e){let n=e.split("-")[0];return o.name[n]??o.name.en??Object.values(o.name)[0]??o.id}var Ef={architecture:"Architecture & Fit-out",balcony:"Balcony & Small Spaces",bath:"Bathroom",cabinet_kit:"Cabinets & Shelves \u2013 Kit",deco:"Decor & Plants",dining_hall:"Dining Room & Hallway",fun_halloween:"Fun Pack: Halloween",fun_winter:"Fun Pack: Winter & Christmas",fun_pets:"Fun Pack: Pets",bedroom:"Bedroom",cinema:"Home Cinema & Hi-Fi",exclusive:"Exclusive: Smart Fridge",fitness:"Fitness",garage:"Garage & Workshop",garden:"Garden & Terrace",kids:"Kids' Room",kitchen:"Kitchen",living:"Living Room",office:"Office & Gaming",pets:"Pets",smarthome:"Smart Home & Tech",stairs:"Stairs & Railings",utility:"Utility & Building Services",vehicles:"Vehicles",starter:"Starter Pack",pro_auto:"Pro: Car Pro",pro_timetravel:"Pro: Time travel",pro_pool:"Pro: Pool Pro",pro_camera:"Pro: Camera Cockpit",pro_energy:"Pro: Energy Pro",pro_screens:"Pro: Live Screens",pro_sound:"Pro: Sound & Cinema",pro_weather:"Pro: Weather Outside",pro_heat:"Pro: Heat Pro",pro_household:"Pro: Household Pro",frames:"Digital Picture Frames",homelab:"Homelab & Workshop",announce:"Module: Announcements",voice_answers:"Module: The house answers",window_watch:"Module: Window watch",leave_check:"Module: Leave check"};function _c(o,e){if(e.split("-")[0]==="de")return o.name;let n=o.id.replace(/^mastershort\./,""),t=n.endsWith("_sample"),i=Ef[t?n.slice(0,-7):n];return i?t?`${i} \u2013 Sampler`:i:o.name.replace(/^Modul:/,"Module:").replace(/^Fun-Pack:/,"Fun Pack:")}var Af=.005;function me(o,e){let n=ve(e.type);if(e.mount_y!=null)return e.mount_y;let t=yc(e,o.height);if(t!==null)return t;if(e.type==="lamp_wall"||e.type.startsWith("lamp_outdoor_"))return vc;if(Xo.has(e.type))return Math.max(0,o.height-Jo(e.type,e.h));if(e.type==="led_strip"){let i=o.rooms.find(s=>s.points.length>=3&&U([e.x,e.z],s.points)),r=typeof i?.ceiling_height=="number"&&i.ceiling_height>0?i.ceiling_height:o.height;return Math.max(0,r-.04-Math.max(.02,e.h))}switch(n?.mount){case"surface":return Br(o,e)+ei(o,e.x,e.z,e.h);case"wall":return n.wall_y??1;case"ceiling":return Math.max(0,o.height-e.h-Af);default:return n?Br(o,e):wc(e)||Br(o,e)}}function Br(o,e){let n=o.rooms.filter(t=>t.points.length>=3);return!n.length||n.some(t=>U([e.x,e.z],t.points))?0:lt(o,e.x,e.z)}var Ye={field:null,size:1,right:0,up:0};var Sc=["rain","snow","clouds","lightning","sky"];var Zr={lawn:.012,terrace:.12,path:.02,driveway:.02,pool:-.25,bed:.15,wild:.03,hedge:1.2,fence:1,pergola:2.2,balcony:.02};function Yr(o){return o==="hedge"||o==="fence"||o==="pergola"}function Qr(o){return(o.outdoor??[]).filter(e=>e.area_id&&e.points.length>=3&&!Yr(e.type)).map(e=>({id:e.id,name:(e.name??"").trim(),area_id:e.area_id??null,points:e.points,floor_material:"wood",outdoor:!0,panel:e.panel,hidden:e.hidden,no_state:e.no_state}))}function re(o){return[...o.rooms,...Qr(o)]}function ti(o,e){let n=Math.abs(eo(e.points)),t=re(o).filter(i=>i.id!==e.id&&i.points.length>=3&&(e.outdoor&&!i.outdoor?!0:Math.abs(eo(i.points))<n-.01));return(i,r)=>U([i,r],e.points)&&!t.some(s=>U([i,r],s.points))}function Rf(o,e,n){let t=o.slope??0;if(!t||o.type==="pool")return 0;let i=o.slope_dir??"x",r=(c,d)=>i==="x"?c:i==="-x"?-c:i==="z"?d:-d,s=1/0,a=-1/0;for(let[c,d]of o.points){let u=r(c,d);s=Math.min(s,u),a=Math.max(a,u)}if(a-s<1e-6)return 0;let l=Math.min(1,Math.max(0,(r(e,n)-s)/(a-s)));return t*l}function Ff(o,e,n,t){return ni(o,e)+Zr[e.type]-Hf(o,e,n,t)}var Xr=-.2,qr={set:!1,level:Xr};function $c(o){let e=o?.settings.terrain??null;qr={set:e?.level!=null,level:e?.level??Xr}}function Mc(o){return o.elevation>.3?0:qr.set?qr.level-o.elevation:Xr}function ni(o,e){return Mc(o)+(e.offset??0)}function Hf(o,e,n,t){return e.type==="pool"?0:Rf(e,n,t)}function lt(o,e,n){let t=(o.outdoor??[]).filter(r=>!Yr(r.type)&&r.type!=="pool"&&U([e,n],r.points)),i=[...t].reverse().find(r=>r.cut)??t[0];return i?Ff(o,i,e,n):Mc(o)}function Pc(o,e){return ni(o,e)+(e.above?Ic(e):Math.min(2,Math.max(-.3,e.rim??.06)))}function Cf(o){return o.depth&&o.depth>=.3?Math.min(5,o.depth):o.above?Ic(o):1.5}function Df(o,e){return e.above?!1:(o.outdoor??[]).some(n=>n!==e&&n.type!=="pool"&&!Yr(n.type)&&!n.cut&&n.points.length>=3&&e.points.every(t=>U(t,n.points)))}function to(o,e){return!e.above&&!Df(o,e)?gn(o,e)-.05:Pc(o,e)-Cf(e)}function gn(o,e){return Pc(o,e)-.15}function Ic(o){return o.height&&o.height>.3?o.height:1.2}var Lf={meter:null,grid:null,grid_invert:!1,solar:null,battery:null,battery_invert:!1,battery_soc:null,consumption:null,tariff:null};var Tc={type:"none",pitch:35,overhang:.4},Of={wall_exterior:.24,wall_interior:.12,grid:.05,north:0,roof:{...Tc}};var Ec=["pool_pump","pool_filter","pool_heat_pump","pool_dosing","pool_valve"],Ac=.3;var zc=new Set(["lamp_ceiling","lamp_fan","lamp_downlight","lamp_spot","lamp_panel","lamp_pendant","lamp_floor","lamp_uplight","lamp_table","lamp_wall","led_strip","lamp_bollard","lamp_garden","lamp_outdoor_updown","lamp_outdoor_lantern","lamp_outdoor_flood","lamp_path_square"]),vc=1.75;function Rc(o){if(["lamp_pendant","lamp_fan","stairwell","parking"].includes(o.type)||Jr.has(o.type))return!1;let e=ve(o.type);return!(e?.mount==="ceiling"&&e.light&&e.light!=="panel")}var Xo=new Set(["lamp_downlight","lamp_spot","lamp_ceiling","lamp_panel"]);function Jo(o,e){return o==="lamp_spot"?Math.max(.06,e)+.008:o==="lamp_ceiling"||o==="lamp_panel"?Math.max(.02,e)+.005:.02}var Jr=new Set(["stairs","stairs_u","stairs_l","stairs_spiral","stairs_floating","stairs_steel"]);function no(o){return zc.has(o)||!!ve(o)?.light}var Nf=new Set(["table","table_round","coffee_table","desk","nightstand","sideboard","dresser","kitchen","island","worktop","tv_board","dishwasher","washer","dryer"]);function wc(o){switch(o.type){case"home_battery":return o.variant==="wall"?.5:0;case"kitchen_wall":return 1.45;case"tv_wall":return Math.max(0,1.3-o.h/2);case"neon_sign":return Math.max(0,1.6-o.h/2);case"radiator":return .12;case"ac_unit":return 2.05;case"awning":return 2.3;case"mailbox":return o.variant==="bank"?.75:o.variant==="pole"||o.variant==="pillar"||o.variant==="parcel"?0:1;case"wall_switch":return 1.05;case"wall_socket":return o.variant==="outdoor"?.5:.3;case"inverter":return 1.1;case"wallbox":return 1;case"meter":return .4;default:return 0}}var kc=.04,Wf=1.2;function ei(o,e,n,t=0){let i=0;for(let r of o.furniture)!(Nf.has(r.type)||ve(r.type)?.surface)||!U([e,n],Qt(r))||r.type==="worktop"&&t>0&&r.h-kc>=Wf&&t<=r.h-kc-.02||(i=Math.max(i,r.h));return i}var Fc=new Set(["wall_switch","wall_socket"]),Bf=4;function oo(o){let e=(o.gangs??[]).slice(0,Bf);return e.length?e:[{entity:null}]}function oi(o){return[...new Set(oo(o).map(e=>e.entity).filter(e=>!!e&&e!=="none"))]}var Hc=new Set(["wifi_ap","water_heater"]);function yc(o,e){return o.type==="wifi_ap"?o.variant==="wall"?2.1:Math.max(0,e-o.h):o.type==="water_heater"?o.variant==="wall"?1.1:0:null}var zf=new Set([...zc,"radiator","ac_unit","awning","robot_vacuum","inverter","home_battery","wallbox","meter","pool_pump","pool_heat_pump","pool_dosing","tv_board","tv_wall","neon_sign","desk","fridge","fridge_smart","stove","kitchen_tall","dishwasher","washer","dryer","kitchen","island","sink"]),xc={sofa:[2.2,.9,.82],sofa_l:[2.6,1.8,.82],sofa_u:[3,2.2,.82],armchair:[.85,.85,.8],table:[1.6,.9,.75],chair:[.46,.5,.9],bed:[1.6,2.05,.9],nightstand:[.45,.4,.5],wardrobe:[1.8,.6,2.1],shelf:[.9,.35,1.9],kitchen:[2.4,.62,.92],worktop:[1.2,.62,.91],inverter:[.5,.2,.65],home_battery:[.6,.25,1.1],wallbox:[.3,.15,.42],pool_pump:[.7,.32,.4],pool_filter:[.6,.6,1],pool_heat_pump:[1,.45,.75],pool_dosing:[.4,.2,.5],pool_valve:[.16,.1,.14],meter:[.55,.21,1.1],grid_point:[.4,.22,.6],fridge:[.6,.65,1.8],fridge_smart:[.91,.73,1.78],stairwell:[1,2.6,.02],stove:[.6,.62,.92],sink:[.9,.62,.92],bathtub:[1.7,.75,.58],shower:[.9,.9,2],wc:[.38,.6,.8],washbasin:[.6,.46,.85],desk:[1.4,.7,.75],tv_board:[1.8,.42,.5],plant:[.45,.45,1.1],rug:[2,1.4,.01],stairs:[1,3.2,2.75],stairs_u:[2.1,2.7,2.75],stairs_l:[2.5,2.8,2.75],stairs_spiral:[1.8,1.8,2.75],stairs_floating:[1,3.2,2.75],stairs_steel:[1,3.2,2.75],piano:[1.48,.62,1.2],grand_piano:[1.5,1.85,1.05],piano_bench:[.65,.36,.49],garden_planter:[1,.42,.6],garden_bench:[1.5,.62,.85],garden_tree:[5,5,7],garden_conifer:[3.5,3.5,8],garden_cypress:[1.6,1.6,7],garden_pine:[6,6,6.5],stool:[.55,.55,.42],lamp_ceiling:[.4,.4,.08],lamp_downlight:[.1,.1,.02],lamp_spot:[.1,.1,.14],lamp_panel:[.6,.6,.03],lamp_uplight:[.35,.35,1.8],lamp_bollard:[.16,.16,.8],lamp_garden:[.12,.12,.3],lamp_outdoor_updown:[.12,.13,.22],lamp_outdoor_lantern:[.23,.24,.34],lamp_outdoor_flood:[.25,.12,.18],lamp_path_square:[.16,.16,.75],radiator:[1,.1,.6],ac_unit:[.85,.22,.3],awning:[3,2.5,.22],waste_bin:[.58,.73,1.07],mailbox:[.38,.14,.34],neon_sign:[.9,.03,.32],wall_switch:[.085,.012,.085],wall_socket:[.085,.014,.085],wifi_ap:[.2,.2,.04],water_heater:[.56,.56,1.5],robot_vacuum:[.36,.5,.1],parking:[2.6,5.2,.02],lamp_pendant:[.4,.4,.8],lamp_fan:[1.3,1.3,.45],lamp_floor:[.4,.4,1.7],lamp_table:[.28,.28,.45],lamp_wall:[.22,.12,.2],led_strip:[2,.04,.03],coffee_table:[1.1,.6,.42],tv_wall:[1.3,.08,.75],sideboard:[1.6,.45,.8],table_round:[1.1,1.1,.75],bench:[1.4,.45,.85],corner_bench:[2,1.6,.9],bar_stool:[.42,.42,.75],kitchen_wall:[.8,.35,.7],kitchen_tall:[.6,.62,2.1],island:[1.8,.9,.92],dishwasher:[.6,.62,.92],bunk_bed:[1,2.05,1.65],dresser:[1,.5,.9],washer:[.6,.6,.85],dryer:[.6,.6,.85],office_chair:[.65,.65,1.1],tall_cabinet:[.6,.6,2.1],coat_rack:[1,.35,1.9]};var Vf=["interior","front","front_glass","sidelight","sidelights","glass","sliding","passage"],Kf=["standard","bars","glass_wall","slide","triangle"];function Uf(o,e){return o.type==="door"?o.style&&Vf.includes(o.style)?o.style:e?"front":"interior":o.style&&Kf.includes(o.style)?o.style:"standard"}function Gf(o,e,n,t){if(e!=="sidelight"&&e!=="sidelights")return null;let i=e==="sidelights",r=o-.04,s=Math.min(1.05,Math.max(.6,r-(i?.6:.3))),a=(r-s)/(i?2:1),l=t.sidelight_width??a,c=i?t.sidelight_width2??t.sidelight_width??a:0;l=Math.max(.1,l),c=i?Math.max(.1,c):0;let d=r-.5;if(l+c>d){let h=Math.max(0,d)/(l+c);l*=h,c*=h}return i?{panels:[[.02,.02+l],[o-.02-c,o-.02]],x0:.02+l,x1:o-.02-c}:(n?!!t.sidelight_hinge:!t.sidelight_hinge)?{panels:[[.02,.02+l]],x0:.02+l,x1:o-.02}:{panels:[[o-.02-l,o-.02]],x0:.02,x1:o-.02-l}}function Cc(o,e){let n=o.width,t=Gf(n,Uf(o,!1),e,o),i=t?.x0??0,r=t?.x1??n;return o.leaves!==2?(i+r)/2:e?i+(r-i)/4:r-(r-i)/4}function Yt(o){o.energy={...Lf,...o.energy??{}},o.presence=o.presence??[],o.settings={...Of,...o.settings,roof:{...Tc,...o.settings?.roof??{}}};for(let e of o.floors){e.outdoor=e.outdoor??[],e.walls=e.walls??[],e.rooms=e.rooms.map(t=>({...t,panel:t.panel??[]})),e.ha_floor=e.ha_floor??null,e.placements=e.placements.map(t=>({...t,mount:t.mount??null,rotation:t.rotation??0})),e.furniture=e.furniture.map(t=>({...t,entity:t.entity??null,power:t.power??null,...t.show_if&&!t.show_if.entity?{show_if:null}:{}}));let n=e.placements.filter(t=>t.entity_id.startsWith("light.")&&!t.pin);if(n.length){let t={ceiling:"lamp_ceiling",floor:"lamp_floor",table:"lamp_table",wall:"lamp_wall"};for(let i of n){let r=t[i.mount??"ceiling"],[s,a,l]=xc[r];e.furniture.push({id:`lamp_${i.entity_id.slice(6).replace(/[^A-Za-z0-9_\-.]/g,"_")}`.slice(0,64),type:r,x:i.x,z:i.z,rotation:0,w:s,d:a,h:l,variant:null,entity:i.entity_id,power:null})}e.placements=e.placements.filter(i=>!i.entity_id.startsWith("light.")||i.pin)}e.openings=e.openings.map(t=>({...t,hinge:t.hinge??"left",leaves:t.leaves??1,swing:t.swing??"in",style:t.style??null,cover:t.cover??null,contact:t.contact??null,contact2:t.contact2??null,tilt:t.tilt??null}))}return o}function Dc(o){return`${o}_${Math.random().toString(36).slice(2,10)}`}function De(o){let e=0;for(let n=0;n<o.length;n++){let[t,i]=o[n],[r,s]=o[(n+1)%o.length];e+=t*s-r*i}return e/2}function eo(o){return Math.abs(De(o))}function jr(o,e){let n=1/0;for(let t=0;t<e.length;t++){let i=e[t],r=e[(t+1)%e.length],s=r[0]-i[0],a=r[1]-i[1],l=s*s+a*a,c=l>0?Math.max(0,Math.min(1,((o[0]-i[0])*s+(o[1]-i[1])*a)/l)):0;n=Math.min(n,Math.hypot(o[0]-i[0]-c*s,o[1]-i[1]-c*a))}return n}function es(o){let e=ze(o);if(o.length<3||U(e,o)&&jr(e,o)>=.6)return e;let n=o.map(u=>u[0]),t=o.map(u=>u[1]),[i,r,s,a]=[Math.min(...n),Math.max(...n),Math.min(...t),Math.max(...t)],l=24,c=e,d=U(e,o)?jr(e,o):-1;for(let u=0;u<=l;u++)for(let h=0;h<=l;h++){let p=[i+(r-i)*u/l,s+(a-s)*h/l];if(!U(p,o))continue;let b=jr(p,o);b>d+1e-9&&([c,d]=[p,b])}return c}function ze(o){let e=De(o);if(Math.abs(e)<1e-9){let i=o.length||1;return[o.reduce((r,s)=>r+s[0],0)/i,o.reduce((r,s)=>r+s[1],0)/i]}let n=0,t=0;for(let i=0;i<o.length;i++){let[r,s]=o[i],[a,l]=o[(i+1)%o.length],c=r*l-a*s;n+=(r+a)*c,t+=(s+l)*c}return[n/(6*e),t/(6*e)]}function Qt(o){let e=o.rotation*Math.PI/180,n=Math.cos(e),t=Math.sin(e),i=o.w/2,r=o.d/2;return[[-i,-r],[i,-r],[i,r],[-i,r]].map(([s,a])=>[o.x+s*n-a*t,o.z+s*t+a*n])}function U(o,e){let n=!1;for(let t=0,i=e.length-1;t<e.length;i=t++){let[r,s]=e[t],[a,l]=e[i];s>o[1]!=l>o[1]&&o[0]<(a-r)*(o[1]-s)/(l-s)+r&&(n=!n)}return n}var Lc={lamp_ceiling:"ceiling",lamp_downlight:"downlight",lamp_spot:"spot",lamp_panel:"panel",lamp_uplight:"uplight",lamp_bollard:"bollard",lamp_garden:"garden",lamp_outdoor_updown:"wall",lamp_outdoor_lantern:"wall",lamp_outdoor_flood:"wall",lamp_path_square:"bollard",lamp_pendant:"pendant",lamp_fan:"fan",lamp_floor:"floor",lamp_table:"table",lamp_wall:"wall",led_strip:"strip"};function Oc(o,e){return{lamp_outdoor_updown:"updown",lamp_outdoor_lantern:"lantern",lamp_outdoor_flood:"flood",lamp_path_square:"square"}[o]??e??null}var jf=700,Nc="homestudio.unsaved",Wc=new Map,Bc=new Map,ts=null,yt="0.3.59",Uc="floorplan-3d.unsaved",ns=o=>o===ue?Nc:`${Nc}.${o}`;function qf(o){try{let e=localStorage.getItem(ns(o))??(o===ue?localStorage.getItem(Uc):null);return e?JSON.parse(e):null}catch{return null}}function io(o,e){try{e?localStorage.setItem(ns(o),JSON.stringify(e)):(localStorage.removeItem(ns(o)),o===ue&&localStorage.removeItem(Uc))}catch{}}function Vc(o,e){return o&&e.some(n=>n.id===o)?o:ue}var bn=class{building=null;error=null;saveState="idle";saveError=null;backendVersion=null;draft=null;packs=[];packsLoaded=!1;planId=ue;plans=[];trash=[];locatePlan=ue;plansLoaded=!1;wanted=null;unsubscribePlans=null;host;hass=null;revision=-1;ownRevisions=new Set;unsubscribe=null;saveTimer;pending=null;saving=null;connected=!1;onVisible=()=>{document.visibilityState!=="visible"||!this.hass||this.pending||this.saving||this.reload()};constructor(e){this.host=e,e.addController(this)}setHass(e){let n=this.hass===null;this.hass=e,n&&this.connected&&this.start()}hostConnected(){this.connected=!0,typeof document<"u"&&document.addEventListener("visibilitychange",this.onVisible),this.hass&&this.start()}hostDisconnected(){this.connected=!1,typeof document<"u"&&document.removeEventListener("visibilitychange",this.onVisible),this.flush(),this.unsubscribe?.(),this.unsubscribe=null,this.unsubscribePlans?.(),this.unsubscribePlans=null}async switchPlan(e){if(!this.plansLoaded||!this.hass){this.wanted=e??null;return}let n=Vc(e,this.plans);this.wanted=n,!(n===this.planId&&this.building)&&(await this.flush(),this.unsubscribe?.(),this.unsubscribe=null,this.planId=n,this.building=null,this.revision=-1,this.ownRevisions=new Set,this.draft=null,this.saveState="idle",this.host.requestUpdate(),await this.reload(),await this.follow())}planName(e,n){return this.plans.find(i=>i.id===e)?.name||(e===ue?n:"?")}edit(e){this.building=e,this.pending=e,clearTimeout(this.saveTimer),this.saveTimer=setTimeout(()=>{this.flush()},jf),this.host.requestUpdate()}get frontendVersion(){return yt}get versionGap(){return!this.backendVersion||yt==="dev"||this.backendVersion===yt?null:Zf(this.backendVersion,yt)>0?"frontend":"backend"}get needsRestart(){return this.saveError&&/extra keys not allowed/i.test(this.saveError)?!0:!!this.backendVersion&&yt!=="dev"&&this.backendVersion!==yt}restoreDraft(){let e=this.draft;this.draft=null,e?.conflict&&io(this.planId,null),e&&this.edit(Yt(e.building))}discardDraft(){this.draft=null,io(this.planId,null),this.host.requestUpdate()}async flush(){clearTimeout(this.saveTimer),this.saving&&await this.saving;let e=this.pending;if(!e||!this.hass)return;this.pending=null;let n=this.planId;for(let t of e.floors)for(let i of t.furniture)i.mount_y!=null&&i.mount_y>10&&(i.mount_y=10);this.saveState="saving",this.host.requestUpdate(),this.saving=(async()=>{try{let t=await jt(this.hass,e,n,n===this.planId?this.revision:void 0);n===this.planId&&(this.ownRevisions.add(t),this.revision=t),this.saveState=this.pending?"saving":"saved",this.saveError=null,io(n,null)}catch(t){if(Yl(t)&&n===this.planId){let i={building:e,savedAt:Date.now(),conflict:!0};io(n,i),this.pending=null,this.saveState="idle",this.saveError=null,await this.reload(),this.draft=i,this.host.requestUpdate();return}this.saveState="error",this.saveError=Kc(t),io(n,{building:e,savedAt:Date.now()})}this.host.requestUpdate()})(),await this.saving,this.saving=null}async start(){if(!this.hass)return;this.takeKept(),this.hass,await Promise.all([this.reloadPacks(),this.reloadPlans()]);let e=this.wanted??this.planId;if(this.planId=Vc(e,this.plans),Bc.set(e,this.planId),await this.reload(),await this.follow(),!this.unsubscribePlans&&this.connected)try{this.unsubscribePlans=await Jl(this.hass,n=>{this.takePlans(n),this.plans.some(t=>t.id===this.planId)||this.switchPlan(ue)})}catch{}}takeKept(){if(this.building)return;let e=this.wanted??this.planId,n=Bc.get(e)??e,t=Wc.get(n);t&&(ts&&!this.packsLoaded&&(this.packs=ts,Gr(this.packs),this.packsLoaded=!0),this.planId=n,this.building=structuredClone(t.building),this.revision=t.revision,this.backendVersion=t.version,this.host.requestUpdate())}async follow(){if(this.unsubscribe||!this.connected||!this.hass)return;let e=this.planId;try{let n=await Ql(this.hass,t=>{e===this.planId&&(this.ownRevisions.has(t)||t===this.revision||this.pending||this.saving||this.reload())},e);e!==this.planId||this.unsubscribe?n():this.unsubscribe=n}catch{}}async reloadPlans(){this.hass&&this.takePlans(await Yo(this.hass))}takePlans(e){this.plans=e.plans,this.trash=e.trash,this.locatePlan=e.locate_plan,this.plansLoaded=!0,this.host.requestUpdate()}packTries=0;packTimer;async reloadPacks(){if(this.hass){try{this.packs=await nc(this.hass),this.packTries=0,ts=this.packs}catch(e){if(e?.code==="unknown_command")this.packs=[];else if(this.packTries<4){let n=[1500,4e3,1e4,3e4][this.packTries++];clearTimeout(this.packTimer),this.packTimer=setTimeout(()=>{this.reloadPacks()},n)}}Gr(this.packs),this.packsLoaded=!0,this.host.requestUpdate()}}async refresh(){await this.flush(),!this.pending&&!this.saving&&this.saveState!=="error"&&await this.reload()}async reload(){if(!this.hass)return;let e=this.planId;try{let n=await _t(this.hass,e);if(e!==this.planId)return;(!this.building||n.revision!==this.revision)&&(this.building=Yt(n.building)),this.backendVersion=n.version??null,Wc.set(e,{building:this.building,revision:n.revision,version:this.backendVersion}),this.draft===null&&!this.pending&&(this.draft=qf(e)),this.revision=n.revision,this.error=null}catch(n){this.error=Kc(n)}this.host.requestUpdate()}};function Kc(o){if(o&&typeof o=="object"&&"message"in o)return String(o.message);if(o&&typeof o=="object"&&"error"in o){let e=o.error;if(e&&typeof e=="object"&&"message"in e&&typeof e.message=="string")return e.message}return String(o)}function Zf(o,e){let n=o.split(/[.-]/).map(i=>Number.parseInt(i,10)||0),t=e.split(/[.-]/).map(i=>Number.parseInt(i,10)||0);for(let i=0;i<Math.max(n.length,t.length);i++){let r=(n[i]??0)-(t[i]??0);if(r)return r}return 0}var is={};tf(is,{EXTRA_LANGUAGES:()=>Gc,addTexts:()=>Xf,formatNumber:()=>ie,languageCode:()=>ii,languageReady:()=>Xt,loadLanguage:()=>so,translate:()=>T});var Yf={view:"3D",editor:"Editor",all_floors:"Alle Etagen",no_building:"Noch kein Grundriss vorhanden.",no_building_admin:"Noch kein Grundriss vorhanden. Im Editor zeichnest du deine erste Etage.",open_editor:"Editor \xF6ffnen",phone_hint:"Zeichnen geht am besten am PC oder Tablet \u2013 auf dem Handy kannst du ansehen und bedienen.",loading:"L\xE4dt \u2026",load_error:"Laden fehlgeschlagen",saving:"Speichert \u2026",saved:"Gespeichert",save_error:"Speichern fehlgeschlagen",save_failed_detail:"Speichern fehlgeschlagen: {error}. Deine \xC4nderungen bleiben in diesem Browser erhalten.",needs_restart:"Eine neue Version von HomeStudio ({frontend}) ist installiert, aber Home Assistant l\xE4uft noch mit {version}. Bitte Home Assistant neu starten \u2013 bis dahin kann das Speichern fehlschlagen.",needs_reload:"Diese Seite zeigt noch HomeStudio {frontend}, Home Assistant hat schon {backend}. Bitte die Seite neu laden; in der Companion-App: Einstellungen \u2192 Companion-App \u2192 Frontend-Cache zur\xFCcksetzen.",reload_page:"Neu laden",needs_restart_old:"Eine neue Version von HomeStudio ist installiert, aber Home Assistant l\xE4uft noch mit einer \xE4lteren. Bitte Home Assistant neu starten \u2013 bis dahin schl\xE4gt das Speichern fehl.",draft_found:"Nicht gespeicherte \xC4nderungen vom {time} gefunden.",zoom_style:"Beim Hineinzoomen",zoom_late_early:"fr\xFCh",zoom_scope_all:"Alle R\xE4ume",zoom_scope_room:"Nur der Raum",zoom_scope_hint:"Was beim Hineinzoomen in den Stil \xFCbergeht: alle R\xE4ume oder nur der Raum, in den du zoomst oder den du antippst \u2013 der Rest des Hauses bleibt im eingestellten Look",zoom_late_late:"sp\xE4t",zoom_late_hint:"Wann der Stil beim Hineinzoomen einsetzt: fr\xFCh (schon bei einer ge\xF6ffneten Etage) bis sp\xE4t (erst nah im Raum)",zoom_style_off:"Beim Hineinzoomen: bleibt",zoom_style_hint:"Von weitem bleibt das Haus im eingestellten Look, beim Hineinzoomen in eine Etage oder einen Raum geht es flie\xDFend in diesen Stil \xFCber \u2013 ohne Neuladen. Wirkt, wenn oben Neon, Blueprint oder Tag gew\xE4hlt ist.",holo_more:"mehr",holo_less:"weniger",draft_conflict:"Der Plan wurde inzwischen auf einem anderen Ger\xE4t gespeichert \u2013 hier steht jetzt dieser neuere Stand. Deine \xC4nderung von {time} beruhte auf dem \xE4lteren und ist nicht gespeichert.",draft_restore:"\xDCbernehmen und speichern",draft_discard:"Verwerfen",walls_auto:"W\xE4nde hoch",walls_cut:"Schnitt",plain_off:"Mit M\xF6beln",plain_on:"Nur Grundriss",plain_hint:"Nur Grundriss: W\xE4nde, T\xFCren, Fenster und Treppen ohne M\xF6bel \u2013 die Ger\xE4te bleiben.",reset_view:"\xDCbersicht",back:"Zur\xFCck",floor:"Etage",floors:"Etagen",floor_from_ha:"Etagen aus Home Assistant:",level:"Ebene {n}",elevation:"H\xF6he \xFCber Boden (m)",height:"Raumh\xF6he (m)",cut_height:"Schnitth\xF6he (m)",show_menu:"Anzeige",tool_menu:"Werkzeug",view_menu:"Ansicht",fit:"Grundriss komplett",room:"Raum",rooms:"R\xE4ume",room_id:"ID (Karten-Option room:)",area:"Bereich",x:"X (m)",z:"Y (m)",width:"Breite (m)",depth:"Tiefe (m)",points:"Eckpunkte",feed_drain:"Bodenablauf",hp_side_right:"rechts",hp_side_left:"links",hp_side_back:"hinten",wv_cat_base:"Unterschr\xE4nke & Boards",wv_cat_hang:"H\xE4ngend",wv_cat_tall:"Hochschr\xE4nke",wv_cat_living:"Sitzen & Liegen",wv_cat_light:"Leuchten",wv_cat_pack:"Aus deinen Packs",wv_cat_energy:"Energie",delete:"L\xF6schen",settings:"Einstellungen",furn_extra:"Zusatzwert am Symbol (Sensor, z. B. Wassertemperatur)",roof_basics:"Dachform",pendant_shade:"Schirm",pendant_globe:"Kugel",pendant_cone:"Kegel",pendant_drum:"Trommel",pkg_kitchen_row:"K\xFCchenzeile",pkg_kitchen_row_desc:"Zeile an der R\xFCckwand mit K\xFChlschrank, Backofen, Sp\xFCle, Sp\xFClmaschine und Herd, Oberschrank, Esstisch mit Pendelleuchte",pkg_kitchen_l:"K\xFCche in L-Form",pkg_kitchen_l_desc:"Zeile hinten und links, Kochinsel mit Barhockern",pkg_bath:"Bad",pkg_bath_desc:"Waschtisch, WC, Badewanne, Waschmaschine, Einbauspot",pkg_bedroom:"Schlafzimmer",pkg_bedroom_desc:"Doppelbett mit zwei Nachttischen, Schrank, Kommode, Deckenleuchte",pkg_living:"Wohnzimmer",pkg_living_desc:"TV-Board, Sofa, Couchtisch, Teppich, Sessel, Regal, Stehlampe, Pflanze",pkg_dining:"Esszimmer",pkg_dining_desc:"Esstisch mit vier St\xFChlen, Sideboard, Pendelleuchte",pkg_office:"B\xFCro",pkg_office_desc:"Schreibtisch mit B\xFCrostuhl, zwei Regale, Deckenleuchte",pkg_kids:"Kinderzimmer",pkg_kids_desc:"Einzelbett, Schreibtisch, Regal, Teppich",pkg_hall:"Flur",pkg_hall_desc:"Garderobe, zwei Einbauspots",cancel:"Abbrechen",confirm_switch:"{name} wirklich schalten?",grid:"Raster (m)",background_edit_hint:"Solange der Modus an ist: Bild ziehen verschiebt es, der Griff unten rechts zieht es gr\xF6\xDFer oder kleiner. Erst das Bild an den Ma\xDFstab anpassen, dann drehen.",hint_select:"Raum antippen zum Ausw\xE4hlen \xB7 Ecken ziehen \xB7 \u201E+\u201C auf einer Kante f\xFCgt einen Punkt ein \xB7 Pfeiltasten verschieben \xB7 Entf l\xF6scht \xB7 Strg+Z",hint_rect:"Ziehen, um ein Rechteck zu zeichnen",hint_polygon:"Punkte setzen \xB7 auf den ersten Punkt tippen oder Enter schlie\xDFt \xB7 Esc bricht ab",area_m2:"{a} m\xB2",mat_wood:"Holz",mat_oak:"Eiche",mat_tiles:"Fliesen",mat_carpet:"Teppich",mat_stone:"Stein",mat_concrete:"Beton",card_name:"HomeStudio",card_description:"Deine Wohnung in 3D (Neon).",stats:"{calls} Draw-Calls \xB7 {tris} Dreiecke",stats_fps:"{fps} B/s (langsamstes Bild {ms} ms)",stats_idle:"Ruhe (0 B/s)",stats_busy_camera:"Kamera",stats_busy_floors:"Etagen",stats_busy_openings:"T\xFCren/Fenster",stats_busy_flash:"Blitz",stats_busy_roof:"Dach",stats_busy_flow:"Stromfluss",stats_busy_effect:"Farbeffekt",stats_busy_robot:"Roboter",stats_busy_orbit:"Kamerafahrt",stats_busy_tint:"Raumfarbe",stats_busy_solar:"Solarmodule",stats_busy_sound:"Musik",stats_low:"Stufe Tablet, Pixeldichte {r}",stats_full:"volle Stufe, Pixeldichte {r}",floors_apart:"Auseinander",floors_stacked:"Gestapelt",roof_keep:"Dach bleibt",roof_keep_hint:"Das Dach bleibt beim Heranzoomen auf dem Haus, statt sich zu heben und auszublenden",floor_rooms_one:"1 Raum",floor_rooms:"{n} R\xE4ume",plan_main:"Zuhause",plan_pick:"Grundriss w\xE4hlen",plan_all:"Alle Grundrisse",plan_new:"Neuer Grundriss",plan_manage:"Grundrisse verwalten",plan_alerts_elsewhere:"{n} Warnung(en) in einem anderen Grundriss",card_plan:"Grundriss",plan_lights_on:"Lichter an",plan_open_now:"Fenster und T\xFCren offen",plan_open_n:"{n} offen",plan_site:"Grundst\xFCck",plan_alert:"{plan}: {text}",plan_alert_go:"Ansehen",card_rooms:"Nur diese R\xE4ume",card_rooms_hint:"Tippe R\xE4ume auf dem Plan an: Die Karte zeigt dann nur sie, mit ihren M\xF6beln und Ger\xE4ten \u2013 etwa f\xFCrs Kinderzimmer-Tablet oder eine Ferienwohnung. Ein einzelner Raum \xF6ffnet sich mit seinen Ger\xE4ten daneben. Leer: das ganze Haus.",card_rooms_leave:"Andere R\xE4ume d\xFCrfen ge\xF6ffnet werden",card_rooms_leave_hint:"Ohne Haken bleibt das Tablet in diesen R\xE4umen.",quality:"Qualit\xE4t",quality_auto:"Auto",quality_low:"Tablet",quality_high:"Hoch",state_on:"An",state_off:"Aus",state_open:"Offen",state_closed:"Zu",state_opening:"\xD6ffnet",state_closing:"Schlie\xDFt",state_playing:"Spielt",state_paused:"Pause",state_idle:"Bereit",state_locked:"Verriegelt",state_unlocked:"Entriegelt",state_detected:"Erkannt",state_clear:"Frei",state_unavailable:"Nicht verf\xFCgbar",state_heat:"Heizen",state_cool:"K\xFChlen",state_auto:"Automatik",state_heat_cool:"Heizen/K\xFChlen",state_dry:"Entfeuchten",state_fan_only:"L\xFCften",devices:"Ger\xE4te",panel_lights:"Licht",panel_covers:"Rolll\xE4den",panel_climate:"Heizung",panel_media:"Medien",panel_switches:"Schalter",panel_sensors:"Sensoren",panel_scenes:"Szenen & Skripte",panel_cameras:"Kameras",camera_live:"Livebild \xF6ffnen",through_camera:"Durch die Kamera schauen",through_blend:"\xDCberblendung",through_back:"Zur\xFCck zur Ansicht",through_full:"Vollbild",through_full_hint:"Das Kamerabild auf dem ganzen Bildschirm (Esc oder Zur\xFCck beendet es). Wo der Browser das nicht kann, \xF6ffnet sich die Kameraansicht von Home Assistant \u2013 dort auch mit Ton.",camera_mount:"Montage",camera_mount_wall:"Wand (Blickrichtung = Drehung)",camera_mount_ceiling:"Decke (Dome, rundum)",camera_fov_short:"Winkel \xB0",camera_reach_short:"Reichweite m",camera_tilt_short:"Neigung \xB0",camera_popup_open:"Durch die Kamera schauen",state_recording:"Nimmt auf",state_streaming:"Streamt",room_cleaning:"Reinigung (Saugroboter)",panel_clean:"Saugen",panel_everything_off:"Alles aus ({n})",panel_fold_open:"Ger\xE4te zeigen",panel_fold_close:"Einklappen",panel_fold_lights:"\u{1F4A1} {n} an",voice_clean_started:"Der Saugroboter f\xE4hrt los: {room}.",voice_clean_none:"F\xFCr {room} ist keine Reinigung eingestellt (Editor \u2192 Raum \u2192 Reinigung).",voice_off_done:"{room}: {n} Ger\xE4te aus.",voice_off_nothing:"{room}: Es ist schon alles aus.",voice_noroom:"Welcher Raum? Sag zum Beispiel \u201ESaug die K\xFCche\u201C, oder stell beim Tablet ein, wo es h\xE4ngt.",voice_noroom_open:"Tippe zuerst einen Raum an, dann gilt \u201Eda\u201C f\xFCr ihn.",panel_all_off:"Alle aus",panel_all_on:"Alle an",view_options:"Ansicht: Qualit\xE4t, Look, Symbole, FPS",panel_all_open:"Alle auf",panel_all_close:"Alle zu",central:"Zentral: alle Lichter, Rolll\xE4den und Favoriten",central_house:"Ganzes Haus",central_lights:"Lichter",central_covers:"Rolll\xE4den",central_on:"An",central_off:"Aus",central_open:"Auf",central_close:"Zu",central_sure:"Sicher?",central_favorites:"Favoriten",central_no_favorites:"Noch keine Favoriten. Im Editor unter \u201EFavoriten\u201C legst du Szenen, Skripte und Schalter fest.",view_settings:"Einstellungen",view_settings_admin:"Nur Administratoren k\xF6nnen diese Einstellungen \xE4ndern \u2013 sie gelten f\xFCr das ganze Haus.",view_settings_look:"Darstellung",glass_size:"Gr\xF6\xDFe der Glas-Kacheln",glass_size_hint:"Energie, W\xE4rmepumpe, Auto, Ger\xE4te und die anderen Glas-Kacheln in der 3D-Ansicht",view_settings_alerts:"Warnungen",view_settings_control:"Bedienung",view_settings_more:"Alle weiteren Einstellungen findest du im Editor unter \u2699 Einstellungen.",lines_add:"Hinzuf\xFCgen",lines_new:"Neuer Eintrag \u2026",sheet_mic:"Sprechen",sheet_listening:"Ich h\xF6re zu \u2026",sheet_mic_failed:"Nichts verstanden \u2013 das Mikrofon braucht HTTPS und eine Sprach-Pipeline mit Spracherkennung.",card_central:"Stern mit Zentral-Men\xFC",card_central_hint:"Alle Lichter und Rolll\xE4den der Etage oder des Hauses und die Favoriten aus dem Editor.",bg_map_1:"Tippe im Bild auf eine Au\xDFenecke des Hauses.",bg_map_2:"Jetzt im Bild auf die n\xE4chste Ecke derselben Au\xDFenwand.",bg_map_3:"Jetzt dieselbe erste Ecke am gelben Umriss der Karte antippen.",bg_map_4:"Und die zweite Ecke am Umriss \u2013 das Bild wird passend gedreht, skaliert und verschoben.",thumbs_fold:"Etagenbilder zu Kn\xF6pfen einklappen",thumbs_show:"Etagenbilder wieder zeigen",media_play_head:"Abspielen",own_action_navigate:"Seite \xF6ffnen",own_action_more_info:"Details einer Entit\xE4t",own_action_service:"Dienst aufrufen",own_action_fire_dom_event:"fire-dom-event (browser_mod)",own_target_navigate:"Pfad",own_target_more_info:"Entit\xE4t",own_target_service:"Dienst (domain.service)",panel_no_area:"Dieser Raum ist mit keinem Bereich verkn\xFCpft. Im Editor kannst du ihn verkn\xFCpfen.",panel_empty:"F\xFCr diesen Raum sind keine Ger\xE4te im Grundriss. Im Editor lassen sich Ger\xE4te platzieren oder mit \u2606 f\xFCrs Raumfenster ausw\xE4hlen.",close:"Schlie\xDFen",walk_start:"Rundgang durchs Haus",walk_title:"Rundgang",walk_end:"Beenden",walk_hint:"Ziehen: umsehen \xB7 Tippen auf den Boden: hinlaufen \xB7 W A S D / Pfeiltasten oder der Kn\xFCppel: laufen \xB7 Esc: beenden",card_next:"n\xE4chster Schritt \u2026",card_step_hole:"Durch ein Loch",card_step_fit:"Einbauen",card_step_end:"Oder ans Ziel",card_lay:"Verlegen",card_hole_out:"nach au\xDFen",card_hole_in:"nach innen",card_to:"Verbinden mit",card_through:"\xDCber (in Reihenfolge, wenn n\xF6tig)",card_group_pool:"Am Pool",card_group_tech:"Technik",card_group_joints:"T- und Y-St\xFCcke",card_group_holes:"L\xF6cher",card_open:"Anschl\xFCsse",card_open_other:"Karte dieses Teils \xF6ffnen",card_port:"Anschluss",card_via:"\xFCber",card_reroute:"Neu verlegen",card_disconnect:"Trennen",card_with:"verbinden mit \u2026",card_connect:"Verbinden",card_connect_with:"Verbinden mit \u2026",card_status:"{a} von {b} verbunden",card_show_plan:"Im Grundriss zeigen",card_show_wall:"In der Wandansicht zeigen",port_suction:"Saugseite",port_pressure:"Druckseite",port_pump:"Von der Pumpe",port_return:"R\xFCcklauf",port_waste:"Abwasser",port_in:"Eingang",port_out:"Ausgang",port_out1:"Ausgang 1",port_out2:"Ausgang 2",port_used:"belegt",joint_tee:"T-St\xFCck {n}",joint_y:"Y-St\xFCck {n}",joint_wall:"Loch {n} (Wand)",joint_floor:"Loch {n} (Boden)",wall_kit_hole_wall:"Loch in der Wand",wall_kit_hole_floor:"Loch im Boden",wall_kit_tee:"T-St\xFCck",wall_kit_y:"Y-St\xFCck",valve_top6:"6-Wege-Ventil oben",valve_side6:"6-Wege-Ventil seitlich",valve_four:"4-Wege-Ventil",conn_add:"Rohr hinzuf\xFCgen",conn_from:"Von",conn_via:"\xDCber (in Reihenfolge)",conn_add_via:"+ Loch, Kugelhahn, Sichtglas \u2026",conn_to:"Nach",conn_and:"Und nach (zweites Ziel, mit T-St\xFCck davor)",conn_choose:"w\xE4hlen \u2026",conn_create:"Anlegen",conn_hint:"Der Weg wird automatisch gelegt \u2013 drinnen an den Anschl\xFCssen entlang, drau\xDFen rechtwinklig unter der Erde. Feinverlegen in der Wandansicht und im Grundriss.",brightness:"Helligkeit",color_temp:"Farbtemperatur",color:"Farbe",position:"Position",cover_open:"Auf",cover_stop:"Stopp",cover_tilt:"Lamellen",cover_tilt_open:"Lamellen auf",cover_tilt_close:"Lamellen zu",cover_close:"Zu",target_temp:"Soll",current_temp:"Ist",temp_down:"K\xE4lter",temp_up:"W\xE4rmer",volume:"Lautst\xE4rke",play_pause:"Wiedergabe/Pause",previous:"Zur\xFCck",next:"Weiter",run:"Ausf\xFChren",details:"Details",hold_hint:"Antippen schaltet \xB7 lange dr\xFCcken \xF6ffnet Details",qm_off:"Aus",find:"Suchen",find_placeholder:"Wo ist \u2026? Ger\xE4t oder Raum",find_none:"Nichts gefunden",swipe_off:"Aus",card_section_view:"Ansicht",card_size:"Gr\xF6\xDFe",card_size_fixed:"Feste H\xF6he",card_size_fill:"Bildschirm f\xFCllen",card_fill_hint:"Am besten in einer Dashboard-Ansicht vom Typ \u201EPanel (1 Karte)\u201C \u2013 dann nimmt die Karte den ganzen Platz ein.",card_controls:"Schalter in der Karte",card_floor_thumbs:"Etagen als Mini-Ansichten",card_floor_thumbs_hint:"Kleine Bilder der Etagen am Rand \u2013 antippen wechselt die Etage",card_floor_thumbs_hint_start:"Die gew\xE4hlte Etage ist dann die Start-Etage \u2013 mit den Bildern am Rand wechselt man zu den anderen",card_room_names:"Raumnamen anzeigen",card_surroundings:"Umgebung aus der Karte zeigen",card_surroundings_hint:"Aus: Diese Karte zeigt das Haus ohne Nachbarh\xE4user, Stra\xDFen und B\xE4ume \u2013 ruhiger auf einem kleinen Bildschirm und leichter f\xFCr schwache Ger\xE4te.",card_section_kiosk:"Wandtablet (Kiosk)",card_section_features:"Funktionen",card_weather_plan:"wie im Plan eingestellt",card_pro_hint:"Bewegungsspur und Wetter sind Pro-Erweiterungen: ohne die passende Erweiterung bleiben die Schalter wirkungslos.",card_idle_return:"Zur\xFCck zur Startansicht nach",card_idle_off:"Nie",card_idle_min:"{n} min ohne Bedienung",card_idle_hint:"Nach der Wartezeit schlie\xDFt die Karte den Raum und zeigt wieder die Startansicht.",card_night:"Nachtdimmung",card_night_off:"Aus",card_night_sun:"Nach Sonnenstand",card_night_time:"Zeitraum",card_night_range:"Zeitraum (z. B. 22:00-06:00)",card_idle_orbit:"Kamerafahrt als Bildschirmschoner",card_idle_orbit_hint:"Nach der R\xFCckkehr dreht sich die Ansicht langsam, bis jemand das Tablet ber\xFChrt",card_dashboard:"Knopf zu einem Dashboard (Pfad)",card_dashboard_label:"Beschriftung des Knopfs",card_dashboard_hint:"Ein Knopf oben rechts in der Karte \xF6ffnet das Dashboard oder die Ansicht mit diesem Pfad, z. B. /lovelace/home oder /dashboard-haus/0. Ohne Beschriftung zeigt er \u2302.",card_alerts:"Warnungen anzeigen",card_alerts_hint:"Rauch, Gas, CO, Wasser, Alarmanlage und offene Fenster bei Regen: der Raum pulsiert, oben erscheint ein Hinweis",card_alert_jump:"Bei neuer Warnung zum Raum springen",card_alert_jump_hint:"Die Ansicht wechselt selbst zur Etage und zum Raum der Warnung",director:"Live-Regie",director_motion_off:"Aus",director_motion_person:"Nur Personen",director_motion_all:"Jede Bewegung",voice:"Sprachsteuerung",aliases:"Weitere Namen f\xFCr die Sprache",voice_showing:"Ich zeige {name}.",screen_name:"Bildschirmname (f\xFCr Assist)",screen_name_placeholder:"z. B. K\xFCche",screen_name_hint:"Fragst du Assist (\u201EZeig das Wohnzimmer\u201C) oder ruft eine Automation den Dienst homestudio.ask, reagiert jede offene HomeStudio-Ansicht. Nennt der Dienst einen Bildschirm, reagiert nur die Ansicht mit diesem Namen.",card_voice_area:"Raum f\xFCr \u201Ehier\u201C",card_voice_area_none:"Keiner (Einstellung des Ger\xE4ts)",card_voice_area_hint:"H\xE4ngt das Tablet mit diesem Dashboard in einem Raum, gelten S\xE4tze ohne Raumnamen (\u201ELicht an\u201C, \u201EMach hier das Licht aus\u201C) f\xFCr diesen Bereich. Ohne Auswahl gilt der Raum, der auf dem Ger\xE4t selbst eingestellt ist.",voice_button:"Sprechen",voice_listen:"Ich h\xF6re zu \u2026",voice_none:"Nichts verstanden",voice_silent:"Das Mikrofon liefert nur Stille. Meist h\xE4lt eine andere App es fest \u2013 in Fully Kiosk die Bewegungserkennung per Ger\xE4usch ausschalten (Motion Detection \u2192 Acoustic Detection) und neu laden.",voice_no_pipeline:"Keine Spracherkennung in Assist eingerichtet (Einstellungen \u2192 Sprachassistenten).",voice_denied:"Mikrofon nicht freigegeben \u2013 nur \xFCber https und mit Freigabe im Browser bzw. in Fully Kiosk.",voice_error:"Sprachsteuerung: {msg}",error_webgl:"Der Browser stellt gerade keine 3D-Grafik (WebGL) bereit \u2013 am Grundriss liegt es nicht. Browser oder App ganz schlie\xDFen und neu starten; hilft das nicht, in den Browser-Einstellungen die Hardware-Beschleunigung einschalten oder den Rechner neu starten.",card_voice:"Sprachsteuerung (Mikrofon-Knopf)",card_voice_hint:"\u201EZeig das Wohnzimmer\u201C zeigt den Raum, andere S\xE4tze gehen an Assist. Braucht https und ein freigegebenes Mikrofon",voice_sentences_distinct:"Nur eindeutige (\u201EZeig \u2026\u201C, \u201EFrag das Haus \u2026\u201C, \u201EHomeStudio, \u2026\u201C)",voice_sentences_all:"Alle Fragen (f\xE4ngt auch S\xE4tze ab, die Home Assistant selbst beantwortet)",voice_sentences_off:"Keine (Standard \u2013 keine Satzdatei)",backdrop:"Hintergrund",backdrop_look:"Himmel des Looks (Standard)",backdrop_gradient:"Farbverlauf",backdrop_image:"Bild",card_director:"Live-Regie (Kamera-Cockpit)",card_director_hint:"Die Karte zeigt von selbst, was passiert. Welche Ereignisse, legst du im Editor unter \u201ELive-Regie\u201C fest.",card_scenes:"Szenen-Kn\xF6pfe im Raum",card_scenes_hint:"Szenen und Skripte des Bereichs als Kn\xF6pfe unter der 3D-Ansicht, wenn ein Raum gew\xE4hlt ist",card_motion_trail:"Bewegungsspur",card_camera_wall:"Knopf \u201EKameras\u201C (Kamera-Wand)",card_camera_wall_hint:"Ein Knopf unten in der Karte \xF6ffnet die Kamera-Wand mit allen Livebildern (Pro: Kamera-Cockpit).",card_motion_trail_hint:"Wo in den letzten 30 Minuten Bewegung gemeldet wurde, mit Uhrzeit (Bewegungs-, Pr\xE4senz- und Kamerasensoren)",trail_short:"Spur",cameras_short:"Kameras",camera_wall_title:"Kamera-Wand",camera_wall_hint:"Kamera-Wand: alle Livebilder auf einmal; Antippen zeigt ein Bild gro\xDF, ein roter Rahmen zeigt Bewegung",camera_wall_all:"Alle Kameras",camera_still:"Standbild, alle {s} s neu",camera_wall_big:"Bild gro\xDF zeigen",detect_person:"Person",detect_car:"Fahrzeug",detect_pet:"Tier",detect_motion:"Bewegung",weather_short:"Wetter",weather_entity:"Wetter-Entit\xE4t",weather_effect_rain:"Regen",weather_effect_snow:"Schnee",weather_effect_fog:"Nebel (graut die Szene ein)",weather_effect_clouds:"Wolken dunkeln Himmel und Sonne ab",weather_effect_lightning:"Blitze bei Gewitter",weather_effect_sky:"Sonne und Mond am Himmel",rain_warning:"Warnung: Fenster offen bei Regen",sun_patches:"Sonnenlicht durch die Fenster",sun_shadow:"Sonnenbahn und Hausschatten",tap_in_room:"Ger\xE4te nur im ge\xF6ffneten Raum schalten",tap_in_room_hint:"In der Haus- und Etagenansicht \xF6ffnet ein Tipp auf ein Ger\xE4t seinen Raum, statt es zu schalten \u2013 so l\xF6st ein Tipp auf die Etage nicht aus Versehen einen Rollladen aus. Im ge\xF6ffneten Raum bleibt alles wie gewohnt; langes Dr\xFCcken \xF6ffnet \xFCberall das Men\xFC.",right_click_back:"Rechtsklick geht eine Ebene zur\xFCck",right_click_back_hint:"Ein kurzer Rechtsklick in der 3D-Ansicht schlie\xDFt den Raum bzw. geht vom Stockwerk zum Haus zur\xFCck. Aus: Ein Rechtsklick wirkt wie ein Klick.",sun_shadow_hint:"\xDCber dem Haus zeigt ein Bogen den Weg der Sonne heute mit Auf- und Untergang, auf dem Boden liegt der Schatten des Hauses und wandert mit der Sonne. Braucht die Nordrichtung; auf der Stufe \u201ETablet\u201C nur der Bogen.",sky:"Echter Himmel",sky_hint:"Hinter dem Haus ein Himmel nach dem echten Sonnenstand: Abendrot, Sterne, die mit der Nacht wandern, und der Mond in seiner echten Phase. Mit \u201EWetter drau\xDFen\u201C ziehen Wolken mit dem Wind. Aus bei eigenem Hintergrund und im Bauplan-Look; auf der Stufe \u201ETablet\u201C ein ruhiges Standbild.",flyin:"Anflug aus dem All",flyin_hint:"Beim \xD6ffnen dreht sich ein Neon-Globus zu deinem Zuhause und taucht hinein, die Kamera fliegt von hoch oben aufs Haus. Einmal pro Laden der Seite; ein Tipp \xFCberspringt es. Nicht im Editor und nicht auf der Stufe \u201ETablet\u201C.",sun_arc:"Sonnenbogen um",sun_arc_house:"das Haus",sun_arc_plot:"das ganze Grundst\xFCck",sun_arc_hint:"Wo Sonnenbogen und Kompassring stehen: um das Haus (Standard) oder um alles Gezeichnete \u2013 R\xE4ume, Au\xDFenfl\xE4chen, Z\xE4une und freie W\xE4nde.",window_glow:"Fenster leuchten nachts nach drau\xDFen",window_glow_hint:"Ist es drau\xDFen dunkel, f\xE4llt das Licht beleuchteter R\xE4ume durch die Fenster als warmer Schein auf Rasen und Terrasse davor \u2013 in der Lichtfarbe des Raums, schw\xE4cher hinter heruntergelassenen Rolll\xE4den.",gpu_safe_note:"In diesem Browser sind Sonnenbahn, Hausschatten und der Fensterschein bei Nacht aus: Gleich nach dem Start ging die Grafik verloren. Die n\xE4chste HomeStudio-Version versucht es wieder.",weather_hint:"Wetter drau\xDFen: Regen, Schnee, Nebel und Wolken aus der Wetter-Entit\xE4t, Sonne und Mond nach sun.sun",card_weather:"Wetter drau\xDFen",card_weather_hint:"Regen, Schnee, Nebel und Wolken aus der ersten Wetter-Entit\xE4t (weather_entity w\xE4hlt eine andere); auf Stufe Tablet nur die Bew\xF6lkung",trail_hint:"Bewegungsspur: wo in den letzten 30 Minuten Bewegung gemeldet wurde, mit Uhrzeit",alerts:"Warnungen",alert_smoke:"Rauch: {name}",alert_gas:"Gas: {name}",alert_co:"Kohlenmonoxid: {name}",alert_water:"Wasser: {name}",alert_alarm:"Alarm ausgel\xF6st",alert_alarm_pending:"Alarm wird ausgel\xF6st",alert_window_rain:"Fenster offen bei Regen: {name}",alert_power_outage:"Stromausfall: {name}",alert_contact_unavailable:"Kontakt nicht verf\xFCgbar: {name}",alert_short_contact_unavailable:"Kontakt nicht verf\xFCgbar",alert_unavailable:"Warnen, wenn ein Fenster- oder T\xFCrkontakt nicht verf\xFCgbar ist",alert_unavailable_hint:"Ist ein Kontakt 10 Minuten lang \u201Enicht verf\xFCgbar\u201C (leere Batterie, au\xDFer Funkreichweite), sieht das Fenster in 3D zu aus, obwohl es niemand wei\xDF. Dann kommt eine Warnung.",alert_names:"Ger\xE4tenamen in Warnungen zeigen",alert_names_hint:"An: \u201EK\xFCche \xB7 Rauch: Rauchmelder K\xFCche\u201C. Aus: nur \u201EK\xFCche \xB7 Rauch\u201C \u2013 k\xFCrzer auf dem Wandtablet. Ohne Raum bleibt der Ger\xE4tename stehen.",alert_short_smoke:"Rauch",alert_short_gas:"Gas",alert_short_co:"Kohlenmonoxid",alert_short_water:"Wasser",alert_short_alarm:"Alarm ausgel\xF6st",alert_short_alarm_pending:"Alarm wird ausgel\xF6st",alert_short_window_rain:"Fenster offen bei Regen",alert_short_power_outage:"Stromausfall",power_outage:"Stromausfall",room_names_short:"Raumnamen",floor_stack_short_dim:"Abgedunkelt",floor_stack_short_stacked:"Gestapelt",floor_stack_short_single:"Einzeln",size_short_w:"B",size_short_d:"T",size_short_h:"H",card_floor_stack:"Etagen darunter",floor_stack_dim:"Abgedunkelt",floor_stack_stacked:"Gestapelt (ganzes Haus bis hier)",floor_stack_single:"Ausgeblendet (nur diese Etage)",card_control_walls:"W\xE4nde hoch/Schnitt",card_control_floors:"Etagen auseinander",card_control_temperature:"Temperatur",card_control_humidity:"Feuchte",card_control_co2:"CO\u2082",card_controls_hint:"W\xE4nde hoch/Schnitt, Etagen auseinander und Temperatur, Feuchte, CO\u2082 zum Umschalten",controls_hide:"Bedienelemente ausblenden \u2013 nur die 3D-Ansicht bleibt",nav_wrap:"Leiste umbrechen: alle Etagen und R\xE4ume auf mehreren Zeilen",nav_row:"Leiste in einer Zeile (seitlich scrollen)",controls_show:"Bedienelemente wieder einblenden",card_controls_hidden:"Mit ausgeblendeten Bedienelementen starten",card_pets:"Haustiere zeigen",card_ghost:"Halloween-Geist zeigen",card_ghost_hint:"Fun-Pack Halloween: der Geist schwebt auch durch das Haus dieser Karte (z. B. am Wandtablet ausschalten)",card_pets_hint:"Fun-Pack Haustiere: die angelegten Tiere in dieser Karte zeigen (z. B. am Wandtablet ausschalten)",news_later:"Sp\xE4ter",news_never:"Nicht mehr anzeigen",gift_title:"\u{1F381} Zwei Geschenke f\xFCr dich: Winter und Haustiere",gift_text:"Die Fun-Packs Winter & Weihnachten (Lichterketten am Dach, Schnee, Weihnachtsbaum, Adventskranz und ein Silvester-Feuerwerk) und Haustiere (Katze, Hund und Kaninchen, die durch dein Haus laufen) liegen gratis in deinem Kundenkonto. Unter Erweiterungen installierst du sie mit einem Klick.",gift_install:"Zu den Erweiterungen",gift_title_free:"\u{1F381} Gratis: Winter und Haustiere",gift_text_free:"Lichterketten am Dach, Schnee, Weihnachtsbaum, Adventskranz und ein Silvester-Feuerwerk \u2013 dazu Katze, Hund und Kaninchen, die in deinem 3D-Haus leben. Beide Fun-Packs gibt es kostenlos mit einem Kundenkonto: Konto anlegen, E-Mail best\xE4tigen, den Schl\xFCssel aus der Mail unter Erweiterungen \u2192 Shop-Verbindung einf\xFCgen. Danach siehst du neue Packs direkt hier.",gift_register:"Kostenloses Konto anlegen",card_controls_hidden_hint:"Nur die 3D-Ansicht; ein Auge unten links holt Leisten, Werte und Schalter zur\xFCck",card_controls_hide_after:"Bedienelemente ausblenden nach",card_hide_after_s:"{n} s ohne Ber\xFChrung",card_fullscreen_button:"Vollbild-Taste",card_fullscreen_button_hint:"Blendet das Dashboard drumherum aus (z. B. am Wandtablet)",fullscreen:"Vollbild",fullscreen_exit:"Vollbild beenden",card_section_show:"Anzeigen",card_floor:"Etage",card_floor_house:"Ganzes Haus (Etage antippen zum \xD6ffnen)",card_height:"H\xF6he (Pixel)",card_walls:"W\xE4nde",card_quality_hint:"\u201ETablet\u201C ist die sparsamste Stufe \u2013 ideal f\xFCr Fire-Tablets und andere Wandtablets.",card_flows_switch:"Schalter in der Karte",card_flows_on:"Immer an",card_flows_off:"Immer aus",holos:"Hologramme",holos_hint:"Hologramme der Anlage und der Ger\xE4te ein- oder ausblenden",card_energy:"Energiewerte oben anzeigen (Energie Pro)",card_room_panel:"Raum-Details beim Antippen",card_room_panel_hint:"Lichter, Rolll\xE4den und Kameras des Raums in einem Seitenfenster",card_explode:"Etagen in der Hausansicht auseinanderziehen",card_roof:"Dach zeigen",card_roof_hint:"Aus: Das Haus erscheint ohne Dach, als h\xE4tte es keins \u2013 die R\xE4ume liegen offen (Solarfelder auf dem Dach entfallen mit)",card_roof_fade:"Dach beim Heranzoomen ausblenden",card_roof_fade_hint:"Aus: Das Dach bleibt auf dem Haus, auch wenn die Kamera nah herankommt.",card_templates:"Karten-Vorlagen",card_templates_intro:"Stell eine Dashboard-Karte einmal hier ein, zum Beispiel \u201EK\xFCche Fire-Tablet\u201C. Auf dem Tablet w\xE4hlst du im Kartenformular nur noch die Vorlage. \xC4nderst du sie hier, \xFCbernimmt jedes Tablet mit dieser Vorlage sie von selbst.",card_templates_empty:"Noch keine Vorlage. Leg mit \u201E+ Neue Vorlage\u201C die erste an.",card_templates_no_editor:"Das Kartenformular lie\xDF sich nicht laden. Lade die Seite neu (Strg+F5).",card_template_new:"Neue Vorlage",card_template_new_name:"Neue Vorlage",card_template_copy_name:"{name} (Kopie)",card_template_delete_ask:"Vorlage \u201E{name}\u201C l\xF6schen? Karten, die sie nutzen, laufen dann mit ihren eigenen Einstellungen weiter.",card_template_reloaded:"Neu laden geschickt: die offenen Bildschirme laden in den n\xE4chsten Sekunden neu.",card_template_reload_failed:"Neu laden ging nicht. L\xE4uft HomeStudio in Home Assistant schon in dieser Version (nach einem Update neu starten)?",card_template_reload_all:"Alle Bildschirme neu laden",card_template_reload_hint:"L\xE4dt jede offene HomeStudio-Ansicht neu, etwa nach einem Update. In Automationen: Aktion \u201Ehomestudio.reload_screens\u201C.",card_template_name:"Name",card_template_duplicate:"Duplizieren",card_template_preview:"Vorschau",card_template_preview_off:"Vorschau aus",card_template_preview_on:"Vorschau zeigen",card_template_where:"Wo h\xE4ngt das Tablet?",card_template_where_hint:"Der Raum f\xFCr \u201Ehier\u201C: \u201EMach hier das Licht an\u201C gilt dann f\xFCr diesen Bereich, auch wenn die Karte immer das Erdgeschoss zeigt.",card_template_reloading:"Wird neu geladen \u2026 (ein paar Sekunden)",screen_reloading:"L\xE4dt neu \u2026",card_template_open:"Im HomeStudio-Editor bearbeiten",card_template_make:"Vorlage im HomeStudio-Editor anlegen",card_template_screen:"Bildschirm",card_template_screen_tablet:"Tablet 10\u2033 quer (Fire HD 10)",card_template_screen_small:"Tablet 7\u2033 quer (Fire 7)",card_template_screen_upright:"Tablet hochkant",card_template_screen_phone:"Handy",card_tab_for:"Allgemein",card_templates_screens:"Bildschirme",card_templates_phones:"Handys",card_templates_none:"Noch keine",card_template_use_title:"So nutzt du die Vorlage im Dashboard",nav_lights:"Licht",nav_climate:"Heizung",nav_page:"Seite",nav_all_on:"Alle an",nav_all_off:"Alle aus",nav_dev_on:"An",nav_dev_off:"Aus",card_phone_place:"Eigener Platz {n}",card_phone_place_none:"Keiner",card_phone_place_lights:"Licht \u2013 alle Lampen nach Etage",card_phone_place_climate:"Heizung \u2013 alle Thermostate nach Etage",card_phone_place_action:"Szene oder Skript ausf\xFChren",card_phone_place_link:"Seite eines Dashboards \xF6ffnen",card_phone_place_name:"Name in der Leiste (leer: automatisch)",card_phone_place_icon:"Symbol (ein Emoji, leer: automatisch)",card_phone_place_entity:"Szene oder Skript",card_phone_place_path:"Pfad in Home Assistant",card_phone_place_hint:"Bis zu zwei eigene Pl\xE4tze stehen in der Leiste vor \u201EMehr\u201C. Ein Platz ohne passende Ger\xE4te im Haus bleibt weg.",card_for:"Wof\xFCr ist die Karte?",card_for_large:"Tablet oder gro\xDFer Bildschirm",card_for_phone:"Handy",card_for_large_hint:"Das Haus gro\xDF im Bild, mit Schaltern, Raumleiste und Etagenbildern nach Wahl \u2013 f\xFCr Wandtablet, PC und Fernseher.",card_for_phone_hint:"Die Karte f\xFCllt den Bildschirm und bekommt unten eine Leiste f\xFCr den Daumen: Jetzt, R\xE4ume, Rolll\xE4den, Mehr. Die eigenen Schalter, die Raumleiste und die Etagenbilder der Karte entfallen. Am besten auf einer eigenen Ansicht des Dashboards.",card_section_phone:"Die Leiste am Handy",card_phone_rooms:"R\xE4ume",card_phone_rooms_hint:"Die R\xE4ume nach Etage als Kacheln mit Lichtern, offenen Fenstern und Musik; ein Tipp springt in den Raum.",card_phone_covers:"Rolll\xE4den",card_phone_covers_hint:"Alle Rolll\xE4den des Hauses auf einer Seite, mit \u201EAlle auf\u201C und \u201EAlle zu\u201C.",card_phone_favorites:"Favoriten oben in der Liste",card_phone_favorites_hint:"Die Favoriten des Hauses als Kn\xF6pfe \xFCber \u201EWas ist los?\u201C.",card_phone_solo_hint:"Ein Raum, in den du springst, steht allein im Bild. Jedes Ger\xE4t kann das unter \u201EMehr\u201C f\xFCr sich umstellen.",card_phone_start_now:"Mit der Liste starten",card_phone_start_now_hint:"Die Karte \xF6ffnet mit \u201EWas ist los?\u201C statt mit dem Haus.",card_template_new_large:"F\xFCr Tablet / gro\xDFen Bildschirm",card_template_new_phone:"F\xFCrs Handy",card_template_new_name_phone:"Handy",card_template_preview_look:"Drehen, zoomen und R\xE4ume \xF6ffnen geht wie auf der Karte. Geschaltet wird in der Vorschau nichts.",card_template_where_other:"Weitere Bereiche",card_template_voice_off:"Der Mikrofon-Knopf ist in dieser Vorlage aus. Ohne ihn h\xF6rt das Tablet nicht zu.",card_template_voice_on:"Mikrofon-Knopf einschalten",card_template_own:"Diese Karte hat noch alte Einstellungen, die mit der Vorlage nicht mehr gelten: {list}.",card_template_own_clear:"Aufr\xE4umen (nur die Vorlage behalten)",card_template_mode:"\xC4nderungen:",card_template_live:"Sofort auf die Tablets",card_template_manual:"Erst mit Knopf \xFCbertragen",card_template_pending:"Noch nicht \xFCbertragen: Die Tablets zeigen den alten Stand, die Vorschau schon den neuen.",card_template_publish:"Auf Tablets \xFCbertragen",card_template_discard:"Verwerfen",card_template_published:"\xDCbertragen: Die Tablets zeigen jetzt den neuen Stand.",card_template_preview_big:"Gro\xDF",card_template_preview_small:"Klein",card_template_use:"So nutzt du sie: Auf dem Tablet die HomeStudio-Karte hinzuf\xFCgen und oben die Vorlage w\xE4hlen, oder im YAML:",card_template_copy:"Kopieren",card_template_copied:"Kopiert.",card_template_reload:"Bildschirme mit dieser Vorlage neu laden",card_template:"Vorlage",card_template_none:"Keine \u2013 hier einstellen",card_template_hint:"Karten-Vorlagen baust du im HomeStudio-Editor unter \u2699 Einstellungen \u2192 Karten-Vorlagen. Dann w\xE4hlst du hier nur noch eine aus.",card_template_on:"Diese Karte wird von der Vorlage gesteuert. \xC4ndere sie im HomeStudio-Editor unter \u2699 Einstellungen \u2192 Karten-Vorlagen, jedes Tablet \xFCbernimmt das von selbst.",card_template_missing:"Die Karten-Vorlage \u201E{name}\u201C gibt es im Plan nicht mehr. Die Karte nutzt ihre eigenen Einstellungen.",card_plain:"Nur Grundriss (ohne M\xF6bel)",room_bar:"Raum-Leiste",room_bar_hint:"Unten eine Karte pro Raum: Temperatur, offene Fenster, was l\xE4uft und ein Licht-Schalter. Tippen fliegt in den Raum. Oben stehen dann nur noch die Etagen; das Auge l\xE4sst die Leiste stehen.",room_bar_none:"Ohne Raum-Leiste",room_bar_rooms:"Raum-Leiste",room_bar_all:"+ Favoriten",room_bar_hide:"Raum-Leiste einklappen",room_bar_on:"An",room_bar_off:"Aus",room_bar_light:"Licht",room_bar_activate:"Aktivieren",room_bar_lights:"{n} an",room_bar_lights_off:"Lichter im Raum ausschalten",room_bar_open:"offen",room_bar_playing:"l\xE4uft",card_room_bar:"Raum-Leiste unten",card_room_bar_favorites:"Favoriten in der Raum-Leiste",card_room_bar_favorites_hint:"Szenen, Skripte und Schalter aus den Favoriten (Einstellungen \u2192 Favoriten) vorne in der Leiste.",show_if:"Nur zeigen, wenn \u2026",card_stats:"Leistungsanzeige (Bilder pro Sekunde)",card_stats_hint:"Zum Pr\xFCfen, wie fl\xFCssig die Karte auf dem Ger\xE4t l\xE4uft",packs:"M\xF6bel-Packs",lib_badge_light:"Leuchte: l\xE4sst sich mit einem Licht verkn\xFCpfen und in 3D schalten",lib_badge_electric:"Elektrisch: l\xE4sst sich mit Entit\xE4t und Leistungssensor verkn\xFCpfen (schalten, Bild, Verbrauch)",lib_badge_hint:"M\xF6bel mit Symbol lassen sich mit Entit\xE4ten verkn\xFCpfen: Leuchten schalten, Bildschirme zeigen Bilder, Ger\xE4te ihren Verbrauch.",pack_error_wrong_instance:"Dieses Pack ist f\xFCr eine andere Home-Assistant-Installation signiert. Im Shop-Konto l\xE4sst es sich f\xFCr diese Installation neu laden.",license_error_invalid_key:"Diesen Schl\xFCssel kennt der Shop nicht. Er sieht so aus: NP-XXXX-XXXX-XXXX-XXXX.",license_error_activation_limit:"Dieser Schl\xFCssel ist schon mit der erlaubten Zahl von Installationen verbunden.",license_error_shop_unreachable:"Der Shop ist gerade nicht erreichbar. Installierte Packs funktionieren weiter.",license_error_not_owned:"Dieses Pack geh\xF6rt nicht zu diesem Konto.",license_error_no_key:"Zuerst den Lizenzschl\xFCssel eintragen.",license_error_wrong_instance:"Der Shop hat das Pack f\xFCr eine andere Installation signiert.",license_error_rate_limit:"Der Shop ist gerade ausgelastet. Bitte in einer Minute noch einmal versuchen.",pro_title:"HomeStudio Pro",pro_feature_camera_cockpit:"Kamera-Cockpit: durch die Kamera schauen, Bewegungsspur, Kamera-Wand und Erkennungs-Pins (Person, Fahrzeug, Tier)",pro_name_camera_cockpit:"Kamera-Cockpit",pro_name_weather:"Wetter drau\xDFen",pro_name_screens:"Bildschirme live",ext_tab:"Erweiterungen",offers_kind_pack:"M\xF6bel-Pack",offers_kind_pro:"Pro-Erweiterung",offers_kind_bundle:"Bundle",offers_kind_fun:"Fun-Pack \xB7 kostenlos f\xFCr Kunden",offers_dot:"Neues im Shop",ext_badge_new:"{n} neu",ext_badge_ready:"{n} bereit",ext_badge_ready_hint:"Packs zum Installieren oder Aktualisieren \u2013 ein Klick unter Erweiterungen",fun_intro:"Kostenlose Extras zum Spa\xDF \u2013 f\xFCr jeden mit Kundenkonto. Mit verbundenem Schl\xFCssel liegen sie oben bei deinen Packs zum Installieren; hier schaltest du sie ein und aus.",pet_kind_cat:"\u{1F431} Katze",pet_kind_dog:"\u{1F436} Hund",pet_kind_rabbit:"\u{1F430} Kaninchen",pet_fur_orange:"Rot",pet_fur_tabby:"Getigert",pet_fur_black:"Schwarz",pet_fur_white:"Wei\xDF",pet_fur_grey:"Grau",pet_fur_brown:"Braun",pet_fur_calico:"Gl\xFCckskatze",pet_fur_golden:"Golden",pet_fur_cream:"Creme",pet_breed_dachshund:"Dackel",pet_breed_pug:"Mops",pet_breed_terrier:"Terrier",pet_breed_labrador:"Labrador",pet_breed_shepherd:"Sch\xE4ferhund",pet_floor_auto:"Erdgeschoss",print_dot:"Neu",print_dot_hint:"Neu f\xFCr Supporter: HomeStudio Print",beta_bar:"Beta \u2013 du testest als Supporter zuerst. Feedback gern auf Discord (#beta-feedback).",manual:"Anleitung",manual_more:"Mehr erfahren",pro_feature_weather:"Wetter drau\xDFen: Regen, Schnee, Wolken, Sonne und Mond",pro_feature_screens:"Bildschirme live: App-Farbe und Cover des Media Players, Bildregeln, Kamera-Livebild auf Bildschirmen",pro_feature_energy_pro:"Energie Pro: Stromfluss-Leitungen durchs Haus, lebende Solarmodule, Glas-Hologramme f\xFCr Anlage und Ger\xE4te, Gas- und Wasserverbrauch von heute \u2013 W\xE4rme folgt als Update",pro_name_sound:"Klang & Kino",pro_feature_sound:"Klang & Kino: Lautsprecher zeigen Cover, Titel und Lautst\xE4rke als Glaskarte, Schallringe um spielende Lautsprecher, Multiroom-Gruppen als Linien, Schnellmen\xFC mit Play, Pause, Titelwechsel und Lautst\xE4rke",pro_feature_auto_pro:"Auto Pro: Das Auto auf dem Stellplatz zeigt Ladestand, Reichweite, Laden, Verriegelung und Klima aus seiner Integration \u2013 Lichtband in der Ladestandsfarbe, Pin mit Prozent und Kilometern, Schnellmen\xFC mit Verriegeln, Klima und Laden, \u201Eunterwegs\u201C mit Standort",pro_name_time_travel:"Zeitreise",pro_name_pool:"Pool Pro",pro_feature_pool:"Pool Pro (Modul): Das Wasser leuchtet in der Farbe der Poolbeleuchtung und bewegt sich, wenn die Filterpumpe l\xE4uft; die Glaskarte zeigt Wassertemperatur, W\xE4rmepumpe mit Solltemperatur, pH, Chlor/Redox und Salz mit Ampel; die Abdeckung f\xE4hrt \xFCber das Wasser; Warnungen bei pH, Chlor, Salz und Frost; die Pooltechnik baut sich auf Knopfdruck auf, das Wasser flie\xDFt sichtbar durch die Rohre",pool_pump:"Filterpumpe",pool_ph:"pH-Wert",pool_shape:"Form",pool_shape_rect:"Eckig",pool_shape_round:"Rund",pool_shape_oval:"Oval",pool_shape_free:"Frei",hint_pool:"Form w\xE4hlen und den Pool aufziehen \xB7 Pool antippen zum Ausw\xE4hlen",pool_port_skimmer:"Skimmer",pool_port_drain:"Bodenablauf",pool_port_inlet:"Einlass",pool_port_waste:"Abwasser",furn_pool_pump:"Filterpumpe",furn_pool_filter:"Sandfilter",furn_pool_heat_pump:"W\xE4rmepumpe",furn_pool_dosing:"Dosieranlage",furn_pool_valve:"Kugelhahn",valve_filter:"Filtern",valve_backwash:"R\xFCcksp\xFClen",valve_rinse:"Nachsp\xFClen",valve_waste:"Entleeren",valve_recirculate:"Zirkulieren",valve_closed:"Geschlossen",pro_feature_time_travel:"Zeitreise: Ein Zeitregler spielt bis zu 7 Tage im Haus ab \u2013 Lichter, T\xFCren, Fenster, Rolll\xE4den, Bewegung, Heizung, Wetter und Sonne, mit Ereignis-Markern. Nur ansehen, nichts wird geschaltet",tt_chip:"Zeitreise",tt_hint:"Bis zu 7 Tage im Haus abspielen (nur ansehen, nichts wird geschaltet)",tt_badge:"ZEITREISE",tt_live:"Live",tt_live_hint:"Zur\xFCck zur Gegenwart",tt_play:"Abspielen",tt_pause:"Anhalten",tt_prev:"Voriges Ereignis",tt_next:"N\xE4chstes Ereignis",tt_speed:"Tempo: 1 Stunde in {s}",tt_now:"jetzt",tt_ago:"vor {d}",tt_since:"seit {time}",tt_loading:"Lade Verlauf \u2026",tt_error:"Verlauf nicht geladen: {error}",tt_retry:"Erneut",tt_no_recorder:"Ohne den Recorder von Home Assistant gibt es keinen Verlauf.",tt_restart:"Bitte Home Assistant neu starten \u2013 erst dann kennt es die Zeitreise.",tt_locked:"Die Zeitreise ist eine Pro-Erweiterung.",tt_readonly:"Zeitreise: nur ansehen \u2013 nichts wird geschaltet",tt_ev_door:"{name} ge\xF6ffnet",tt_ev_garage:"{name} ge\xF6ffnet",tt_ev_lock:"{name} entriegelt",tt_ev_alarm:"Alarm: {name}",tt_ev_smoke:"Rauch: {name}",tt_ev_outage:"Stromausfall",tt_ev_camera:"Kamera erkennt Bewegung: {name}",tt_ev_gas:"Gas: {name}",tt_ev_co:"Kohlenmonoxid: {name}",tt_ev_water:"Wasser: {name}",tt_ev_rain:"Fenster offen bei Regen: {name}",tt_ev_motion:"Bewegung in der Nacht: {name}",tt_ev_washer:"{name} fertig",tt_ev_robot_start:"{name} startet",tt_ev_robot_done:"{name} fertig",card_time_travel:"Knopf \u201EZeitreise\u201C",card_time_travel_hint:"Ein Knopf unten in der Karte spielt die letzten Stunden und Tage ab (Pro: Zeitreise).",card_room:"Start-Raum",card_room_none:"Keiner (Etage oder Haus)",card_walk:"Rundgang erlaubt",card_walk_hint:"Der Knopf f\xFCr den Rundgang auf Augenh\xF6he durchs Haus",card_tt_range:"Zeitreise beginnt",card_tt_range_24h:"vor 24 Stunden",card_tt_range_7d:"vor einer Woche",card_tt_speed:"Abspieltempo",card_tt_speed_day:"1 Tag in 6 s",car_charging:"Laden (Leistung, Zustand oder Schalter)",car_climate:"Klima / Vorheizen",car_away:"unterwegs",car_charging_short:"l\xE4dt",car_lock_btn:"Verriegeln",car_unlock_btn:"Entriegeln",car_unlock_confirm:"Fahrzeug wirklich entriegeln?",car_climate_on:"Klima an",car_climate_off:"Klima aus",car_charge_start:"Laden starten",car_charge_stop:"Laden stoppen",car_no_controls:"Keine schaltbaren Entit\xE4ten am Fahrzeug gefunden (Schloss, Klima, Lade-Schalter).",holo_media_playing:"l\xE4uft",holo_media_paused:"Pause",pro_locked:"Diese Funktion ist eine Pro-Erweiterung. Nach dem Kauf erscheint sie unter Erweiterungen \u203A Shop-Verbindung und l\xE4sst sich dort installieren.",pro_shop:"Zum Shop",pack_missing_item:"M\xF6bel aus entferntem Pack",pack_error_bad_signature:"Das Pack wurde ver\xE4ndert oder seine Unterschrift ist ung\xFCltig.",pack_error_unknown_publisher:"Dieses Pack stammt nicht von einem bekannten Herausgeber.",pack_error_unsigned:"Das Pack ist nicht unterschrieben.",pack_error_not_a_pack:"Das ist keine M\xF6bel-Pack-Datei.",pack_error_invalid_content:"Das Pack enth\xE4lt ung\xFCltige M\xF6bel: {detail}",pack_error_too_large:"Die Datei ist zu gro\xDF.",pack_error_needs_update:"Diese Erweiterung braucht eine neuere Version von HomeStudio. Bitte zuerst aktualisieren (Einstellungen \u203A System \u203A Updates), Home Assistant neu starten und dann noch einmal installieren.",license_error_needs_update:"Diese Erweiterung braucht eine neuere Version von HomeStudio. Bitte zuerst aktualisieren (Einstellungen \u203A System \u203A Updates), Home Assistant neu starten und dann noch einmal installieren.",hint_furniture:"Raum antippen, dann rechts ein M\xF6belst\xFCck w\xE4hlen \xB7 M\xF6bel ziehen, an den Ecken die Gr\xF6\xDFe \xE4ndern",flows:"Stromfluss",flows_hint:"Leuchtende Leitungen vom Z\xE4hler zu den Verbrauchern ein- oder ausblenden",holo_title:"Solar & Energie",holo_live:"live",holo_pv_now:"PV jetzt",holo_today:"Heute",holo_peak:"Spitze",holo_battery:"Akku",holo_grid:"Netz",holo_house:"Haus",holo_wallbox:"Wallbox",holo_autarky:"Autarkie jetzt",holo_house_now:"Haus jetzt",furn_name:"Name (optional)",furn_mirror:"Spiegeln",furn_mirror_hint:"Links und rechts vertauschen \u2013 das L-Sofa andersherum, der Schrank mit der T\xFCr auf der anderen Seite, die K\xFCchenzeile gespiegelt.",furn_plant_card:"Anlagenkarte (Hologramm) zeigen",furn_plant_card_hint:"Energie Pro: Jede Anlage (Wechselrichter mit eigenen Feldern) bekommt eine Glaskarte \xFCber ihrem Feld \u2013 Leistung, Tageskurve, Akku. Hier schaltest du sie f\xFCr diese Anlage ab.",furn_cable_to_grid:"Kabel endet am Netzanschluss",furn_cable_to_grid_hint:"Energie Pro: Das Kabel dieses Wechselrichters l\xE4uft zum Netzanschluss statt zum Z\xE4hler \u2013 etwa wenn Wechselrichter und Netzanschluss weit vom Hausverteiler entfernt sind.",flow_on:"an",flow_off:"aus",hint_opening:"Auf eine Wand tippen, um eine T\xFCr oder ein Fenster einzusetzen \u2013 die Art w\xE4hlst du danach rechts",preset_door:"T\xFCr",preset_door_double:"Doppelt\xFCr",preset_window:"Fenster",preset_window_double:"Fenster 2-fl\xFCgelig",preset_terrace:"Terrassent\xFCr",preset_terrace_double:"Terrassent\xFCr 2-fl\xFCgelig",preset_garage:"Garagentor",preset_front:"Haust\xFCr",opening_style:"Stil",sidelight_hinge:"Seitenteil an der Anschlagseite",sidelight_width:"Breite Seitenteil (m)",style_auto:"Automatisch ({style})",style_interior:"Zimmert\xFCr",style_front:"Haust\xFCr",style_front_glass:"Haust\xFCr mit Glasausschnitt",style_sidelight:"Haust\xFCr mit Seitenteil",style_sidelights:"Haust\xFCr mit 2 Seitenteilen",style_glass:"Glast\xFCr",style_sliding:"Schiebet\xFCr",style_passage:"Durchbruch (ohne T\xFCr)",style_standard:"Standard",style_bars:"Mit Sprossen",style_glass_wall:"Glaswand (feststehend)",style_triangle:"Dreiecksfenster (feststehend)",preset_glass_wall:"Glaswand",style_slide:"Schiebe (eine Scheibe f\xE4hrt vor die feste)",preset_terrace_slide:"Hebe-Schiebet\xFCr",preset_window_slide:"Schiebefenster",hint_measure:"Startpunkt antippen, dann rechts die Wandl\xE4ngen mit Richtung eingeben",dir_up:"Nach oben",dir_down:"Nach unten",dir_left:"Nach links",dir_right:"Nach rechts",hint_outdoor:"Ziehen, um eine Au\xDFenfl\xE4che (Rasen, Terrasse, Pool \u2026) aufzuziehen",outdoor_draw_type:"Zeichnen:",outdoor_draw_type_hint:"Was du als N\xE4chstes aufziehst: Rasen, Terrasse, Weg, Pool \u2026 Die Art l\xE4sst sich danach im Formular noch \xE4ndern.",outdoor:"Au\xDFenfl\xE4che",out_lawn:"Rasen",out_terrace:"Terrasse",out_path:"Weg",out_driveway:"Einfahrt",out_bed:"Beet",out_hedge:"Hecke",out_fence:"Zaun",out_wild:"Wildfl\xE4che",out_pergola:"Pergola / Rahmen",out_balcony:"Balkon",gate_kind_swing:"Pforte (ein Fl\xFCgel)",gate_kind_double:"Fl\xFCgeltor (zwei Fl\xFCgel)",gate_kind_slide:"Schiebetor",slope_x:"rechts (+X)",slope_nx:"links (\u2212X)",slope_z:"unten (+Z)",slope_nz:"oben (\u2212Z)",roof:"Dach",roof_none:"Kein Dach",roof_flat:"Flachdach",roof_gable:"Satteldach",roof_custom:"Dachfl\xE4chen (frei)",roof_sections:"Dachfl\xE4chen",roof_sections_hint:"Jede Dachfl\xE4che deckt ein Rechteck des Hauses ab, etwa das Wohnhaus, die Scheune oder einen Anbau \u2013 jede mit eigener Form, Firstrichtung, Traufh\xF6he und Neigung. Eine neue Fl\xE4che ziehst du im Plan auf; antippen w\xE4hlt sie aus, ziehen verschiebt sie, die Ecken \xE4ndern die Gr\xF6\xDFe.",roof_sections_start:"Dachfl\xE4chen aus den R\xE4umen erzeugen",roof_sections_regen:"Neu aus den R\xE4umen erzeugen",roof_sections_off:"Zur\xFCck zu einem Dach",roof_regen_confirm:"Alle Dachfl\xE4chen durch einen neuen Vorschlag aus den R\xE4umen ersetzen?",roof_section:"Dachfl\xE4che",roof_section_hint:"H\xF6hen z\xE4hlen vom Boden. Eine Seite mit tieferer Traufe zieht weiter herunter (Abschleppdach); Pultd\xE4cher steigen von der ersten Seite an.",roof_shape_gable:"Sattel",roof_shape_hip:"Walm",roof_shape_pent:"Pult",roof_shape_flat:"Flach",roof_shape_halfhip:"Kr\xFCppelwalm",roof_shape_pyramid:"Zelt",roof_shape_mansard:"Mansard",roof_shape_parapet:"Attika",roof_shape:"Form",roof_axis_x:"First \u2194",roof_axis_z:"First \u2195",roof_eave:"Traufe (m)",roof_pitch_short:"Neigung (\xB0)",roof_pitch_upper:"Neigung Oberdach (\xB0)",roof_height:"H\xF6he (m)",roof_base:"Wandoberkante (m)",roof_on_floor:"Sitzt auf Etage",roof_on_floor_hint:"Setzt den Abschnitt auf die Wandoberkante dieser Etage; Grundh\xF6he und Traufen wandern mit. In der 3D-Ansicht geh\xF6rt das Dach zu dieser Etage.",roof_base_hint:"Liegt sie unter der Deckenh\xF6he des Geschosses darunter, enden dessen W\xE4nde an der Dachunterseite: Kniestock an der Traufe, Giebel bis zum First, Innenw\xE4nde an der Schr\xE4ge. Im Grundriss zeigen gestrichelte Linien, wo 1,5 m und 2 m Kopfh\xF6he bleiben.",roof_ridge_height:"Firsth\xF6he",roof_side_top:"oben",roof_side_bottom:"unten",roof_side_left:"links",roof_side_right:"rechts",roof_end:"Ende",roof_end_auto:"wie die Form",roof_end_gable:"Giebel",roof_end_hint:"Wie der First an diesem Ende endet: Giebel (senkrechte Wand), Walm oder Kr\xFCppelwalm \u2013 so geht zum Beispiel ein Walm nur an einer Seite.",roof_swap:"Seiten tauschen",roof_turn:"Drehung",roof_turn_hint:"Dreht diesen Dachteil im Plan (im Uhrzeigersinn), z. B. f\xFCr einen Anbau im Winkel. Gauben und Zwerchgiebel darauf drehen mit. 0\xB0 = wie bisher.",roof_open:"\xDCberdachung (Pfosten statt W\xE4nde, durchsichtig)",roof_open_short:"\xDCberdachung",roof_dormer:"Gaube",roof_dormer_hint:"Eine Gaube auf dieser Dachseite: 2 m breit, Front an der Traufwand, Traufe 1,4 m \xFCber der Dachtraufe, Satteldach. Danach verschieben, Breite und H\xF6hen \xE4ndern wie bei jeder Dachfl\xE4che; die Hauptfl\xE4che \xF6ffnet sich darunter, die Wand des Dachgeschosses steigt bis zur Gaube \u2013 dort passt ein Fenster.",roof_outline:"Umriss des Geschosses \xFCbernehmen",roof_outline_hint:"Ein Flachdach als freie Form: \xFCbernimmt den Umriss der R\xE4ume des angezeigten Geschosses (auch L- oder Z-f\xF6rmig) als eine Fl\xE4che ohne Kanten. Die Ecken lassen sich danach ziehen.",roof_points_hint:"Freie Form: Ziehe die Ecken im Plan. Zur\xFCck zum Rechteck l\xF6scht die Form.",roof_rect:"Zur\xFCck zum Rechteck",roof_open_hint:"F\xFCr Terrassendach oder Carport: Statt W\xE4nden tragen Pfosten und Balken das Dach, die Fl\xE4che ist durchsichtig. Wo die \xDCberdachung an die Hauswand st\xF6\xDFt, liegt sie auf der Wand auf.",roof_swap_hint:"Dreht das Dach um: Die beiden Seiten tauschen Traufe und Neigung, ein Pultdach steigt in die andere Richtung.",roof_pitch:"Dachneigung (\xB0)",roof_overhang:"Dach\xFCberstand (m)",roof_overhang_sides:"\xDCberstand je Seite",roof_overhang_sides_hint:"Den Dach\xFCberstand f\xFCr jede Seite selbst festlegen. Aus: automatisch \u2013 kein \xDCberstand, wo die Dachfl\xE4che an einen h\xF6heren Teil des Hauses st\xF6\xDFt.",roof_ridge:"First",roof_ridge_long:"Entlang der langen Seite",roof_ridge_short:"Entlang der kurzen Seite (z. B. Reihenhaus)",device:"Ger\xE4t",lamp_mount:"Lampe",lamp_ceiling:"Deckenleuchte",lamp_floor:"Stehlampe",lamp_table:"Tischlampe",lamp_wall:"Wandleuchte",marker_height:"H\xF6he des Symbols (m)",height_auto:"H\xF6he automatisch",panel_more:"Weitere Ger\xE4te des Bereichs ({n})",panel_less:"Weniger anzeigen",fps:"FPS",controls_side:"Wo Etagenbilder, Stern, Suche und Auge sitzen",controls_left:"Bedienleiste links",controls_right:"Bedienleiste rechts",keep_view:"Ansicht halten",angle_lock:"3D-Sperre",angle_lock_hint:"Der Blickwinkel bleibt fest: Ziehen verschiebt die Ansicht, Zoomen geht weiter \u2013 niemand dreht das Haus aus Versehen.",keep_view_hint:"Beim Wechsel zwischen Haus und Etagen bleibt die Kamera, wo sie ist \u2013 nur die H\xF6he wandert mit.",fps_title:"Leistungsanzeige (Bilder pro Sekunde)",hint_garage:"Auf eine Wand tippen, um ein Garagentor einzusetzen",opening_garage:"Garagentor",hint_door:"Auf eine Wand tippen, um eine T\xFCr einzusetzen",hint_window:"Auf eine Wand tippen, um ein Fenster einzusetzen",opening_door:"T\xFCr",opening_window:"Fenster",opening_type:"Art",opening_position:"Mitte ab Ecke (m)",sill:"Br\xFCstung (m)",surround_err_busy:"Die Kartenserver sind gerade ausgelastet. Bitte in ein paar Minuten noch einmal versuchen.",surround_err_empty:"F\xFCr diesen Ort enth\xE4lt die Karte noch keine H\xE4user und Stra\xDFen.",sill_board_auto:"automatisch",sill_board_none:"keine",sill_board_inside:"nur innen",sill_board_outside:"nur au\xDFen",opening_height:"H\xF6he (m)",blind_side:"Rollladen sitzt",sensor_kind_contact:"Fensterkontakt (offen/zu)",sensor_kind_handle:"Griff-Sensor (offen/gekippt/zu)",sensor_kind_contact_tilt:"Kontakt + Kipp-Sensor",handle_main:"Griff-Sensor Hauptfl\xFCgel",entity_auto:"Automatisch ({name})",opening_hint:"Sensor-Art: Fensterkontakt (meldet offen/zu), Griff-Sensor (meldet offen, gekippt und zu \u2013 z. B. Homematic-Fenstergriff) oder Kontakt + Kipp-Sensor (ein zweiter Sensor, der nur \u201Egekippt\u201C meldet). Automatisch nimmt Rolll\xE4den und Kontakte aus dem Bereich des Raums. Positions-Sensor: eine Entit\xE4t, die die Rollladen-Position auch w\xE4hrend der Fahrt meldet (z. B. Homematic \u201ELevel\u201C, 0\u2013100 % oder 0\u20131, offen = hoch) \u2013 dann f\xE4hrt der Rollladen in 3D live.",furniture:"M\xF6bel",lib_room_living:"Wohnen",lib_room_dining:"Essen",lib_room_kitchen:"K\xFCche",lib_room_bedroom:"Schlafen",lib_room_kids:"Kinder",lib_room_bath:"Bad",lib_room_office:"B\xFCro",lib_room_hall:"Flur",lib_room_utility:"Hauswirtschaft",lib_room_garage:"Garage",lib_room_garden:"Garten",lib_room_hobby:"Hobby & Fitness",lib_kind_sofa:"Sofas",lib_kind_seating:"Sitzm\xF6bel",lib_kind_table:"Tische",lib_kind_storage:"Schr\xE4nke & Regale",lib_kind_bed:"Betten",lib_kind_kitchen:"K\xFCche",lib_kind_appliance:"Ger\xE4te",lib_kind_bath:"Bad",lib_kind_lamp:"Leuchten",lib_kind_media:"TV & Audio",lib_kind_office:"B\xFCro",lib_kind_tech:"Technik & Smart Home",lib_kind_heating:"Heizen & Klima",lib_kind_energy:"Energie",lib_kind_household:"Haushalt",lib_kind_deco:"Deko",lib_kind_plant:"Pflanzen",lib_kind_outdoor:"Garten & Au\xDFen",lib_kind_kids:"Kinder",lib_kind_sport:"Fitness",lib_kind_pets:"Haustiere",lib_kind_vehicle:"Fahrzeuge",lib_kind_stairs:"Treppen & Gel\xE4nder",lib_kind_architecture:"Architektur",rotation:"Drehung (\xB0)",furn_sofa:"Sofa",furn_sofa_l:"Ecksofa (L-Form)",furn_sofa_u:"Wohnlandschaft (U-Form)",furn_armchair:"Sessel",furn_table:"Tisch",furn_chair:"Stuhl",furn_bed:"Bett",furn_nightstand:"Nachttisch",furn_wardrobe:"Schrank",furn_shelf:"Regal",furn_kitchen:"K\xFCchenzeile",furn_worktop:"Arbeitsplatte",furn_fridge:"K\xFChlschrank",furn_fridge_smart:"Smart-K\xFChlschrank (Side-by-Side)",furn_door_left:"T\xFCrsensor links (Gefrierseite)",furn_door_right:"T\xFCrsensor rechts (K\xFChlseite)",furn_stove:"Herd",furn_sink:"Sp\xFCle",furn_bathtub:"Badewanne",furn_shower:"Dusche",furn_wc:"WC",furn_washbasin:"Waschtisch",furn_desk:"Schreibtisch",furn_tv_board:"TV-Board",furn_plant:"Pflanze",furn_rug:"Teppich",furn_stairs:"Treppe",furn_stairs_u:"U-Treppe mit Podest",furn_piano:"Klavier",furn_grand_piano:"Fl\xFCgel",furn_piano_bench:"Klavierbank",furn_garden_planter:"Pflanzk\xFCbel mit Bepflanzung",furn_garden_bench:"Gartenbank",furn_garden_tree:"Gro\xDFer Laubbaum",furn_garden_conifer:"Gro\xDFer Nadelbaum",furn_garden_cypress:"S\xE4ulenzypresse",furn_garden_pine:"Schirmpinie",furn_stairs_l:"L-Treppe mit Podest",furn_stairs_spiral:"Spindeltreppe",furn_stairs_floating:"Schwebetreppe",furn_stairs_steel:"Stahltreppe mit Holzstufen",furn_lamp_outdoor_updown:"Au\xDFenleuchte Up & Down",furn_lamp_outdoor_lantern:"Au\xDFenlaterne",furn_lamp_outdoor_flood:"Au\xDFenstrahler",furn_lamp_path_square:"Eckige Wegeleuchte",furn_stairwell:"Boden\xF6ffnung",hint_wall:"Ziehen, um eine einzelne Wand zu zeichnen (Raumteiler, halbe Wand) \xB7 Umschalt h\xE4lt sie gerade \xB7 Alt ohne Fangen",wall_heights:"Wandh\xF6hen",style_group_custom:"Eigene Stile",style_new:"Als eigenen Stil anlegen",style_own_suffix:"(eigener)",style_delete:"Stil l\xF6schen",style_name:"Name",style_builtin_hint:"Ein fertiger Stil. Zum Anpassen \u201EAls eigenen Stil anlegen\u201C \u2013 dann sind alle Regler da, und dein Stil steht in jeder Stil-Liste.",style_show_beside:"In \u201E3D daneben\u201C zeigen",style_natural:"Echte Materialien (Holz, Fliesen, Wandfarben)",style_dark:"Dunkler Stil \u2013 Linien leuchten",style_line:"Linien",style_surface_dark:"Fl\xE4chen dunkel",style_surface_light:"Fl\xE4chen hell",style_hue:"Farbanteil",style_lift:"Grundhelligkeit",style_contrast:"Kontrast",style_signal:"Aktive Ger\xE4te farbig",style_sun:"Licht nach Richtung",style_ao:"Raumecken",style_shadows:"Kontaktschatten unter M\xF6beln",style_floors:"Bodenstruktur",style_cut:"Schnittkanten dunkel",style_dim:"Abendstimmung",style_bg_top:"Hintergrund oben",style_bg_bottom:"Hintergrund unten",style_times:"Tageszeiten (Hausplan)",wall_exterior_short:"Au\xDFenwand",hint_hole:"Ziehen, um eine Boden\xF6ffnung aufzuziehen (Treppenaufgang, Galerie)",hint_roof:"Dachfl\xE4che aufziehen \xB7 antippen w\xE4hlt aus \xB7 ziehen verschiebt \xB7 Ecken \xE4ndern die Gr\xF6\xDFe",hint_energy:"Solarfeld antippen w\xE4hlt aus \xB7 ziehen verschiebt, auch auf eine andere Dachfl\xE4che \xB7 neue Felder rechts mit + Solarfeld",furn_parking:"Stellplatz",furn_group_vehicles:"Stellpl\xE4tze",furn_lamp_ceiling:"Deckenleuchte",furn_lamp_downlight:"Einbauspot",furn_lamp_spot:"Aufbau-Spot",furn_lamp_panel:"LED-Panel",furn_lamp_uplight:"Deckenfluter",furn_lamp_bollard:"Wegleuchte",furn_lamp_garden:"Garten-Spot",furn_radiator:"Heizk\xF6rper",furn_robot_vacuum:"Saugroboter",furn_entity_vacuum:"Saugroboter",furn_robot_room:"Aktueller Raum (Sensor)",furn_lamp_pendant:"Pendelleuchte",furn_lamp_floor:"Stehlampe",furn_lamp_table:"Tischlampe",furn_lamp_wall:"Wandleuchte",furn_led_strip:"LED-Streifen",furn_group_lights:"Leuchten",furn_entity_light:"Licht oder Schalter",furn_color_entity:"Farbe und Helligkeit von (optional)",furn_color_entity_hint:"F\xFCr Lampen, die ein Relais (Shelly, Schaltaktor) ein- und ausschaltet, w\xE4hrend die Leuchte selbst Farbe und Helligkeit kennt: An/Aus kommt vom Schalter oben, Farbe und Helligkeit von dieser Entit\xE4t.",furn_entity_climate:"Heizung (Thermostat)",lamp_hint:"Antippen in 3D schaltet die Leuchte, lange dr\xFCcken \xF6ffnet das Schnellmen\xFC. Auch Schalter (z. B. ein Relais f\xFCrs Deckenlicht) sind m\xF6glich \u2013 die Leuchte strahlt dann, solange er an ist. Tischlampen stehen automatisch auf dem M\xF6bel darunter.",lamp_hint_pendant:"H\xF6he = Abh\xE4ngung unter der Decke. Antippen in 3D schaltet, lange dr\xFCcken \xF6ffnet die Details.",theme:"Look",version_hint:"Installierte Version von HomeStudio \u2013 Oberfl\xE4che; die Integration in Home Assistant meldet {backend}",accent:"Akzentfarbe",accent_hint:"Eigene Akzentfarbe: Linien und Leuchtkanten im Neon-Look, Kn\xF6pfe und Pins \u2013 \u21BA setzt das Neon-Cyan zur\xFCck",accent_reset:"Zur\xFCck zu Cyan",theme_neon:"Neon",theme_blueprint:"Blueprint",theme_day:"Tag",theme_auto:"Auto (Tag/Neon nach Sonne)",style:"Stil",style_neon:"Neon",style_blueprint:"Blueprint",style_day:"Tag",style_focus:"Nacht / Fokus",style_synth:"Synthwave",style_cozy:"Wohnlich",style_evening:"Wohnlich Abend",style_winter:"Winterabend",style_model:"Architekturmodell",style_pastel:"Pastell",style_warm:"Warm / Holz & Papier",style_house:"Hausplan (Tag / Abend / Nacht)",style_group_neon:"Neon & Klassik",style_group_homely:"Wohnlich \u2013 echte Materialien",style_group_designed:"Gestaltet",style_group_auto:"Automatisch",style_set:"Stil \u201E{name}\u201C ist an.",style_reset:"Stil wieder wie eingestellt.",style_none:"\u2013 keiner \u2013",style_day_label:"Tags\xFCber",style_evening_label:"Abends",style_night_label:"Nachts",style_switch:"Umschalten",style_switch_sun:"nach Sonne",style_switch_time:"nach Uhrzeit",style_morning_at:"Tag ab",style_evening_at:"Abend ab",style_night_at:"Nacht ab",style_switch_hint:"Nach Sonne: Tag, solange die Sonne scheint, dann Abend bis \u201ENacht ab\u201C. Nach Uhrzeit: die drei Zeiten.",style_entity:"Stil aus Helfer-Entit\xE4t",style_entity_hint:"Ein input_select oder input_text, dessen Zustand einen Stil nennt (z. B. \u201EWohnlich\u201C). Solange er einen Stil nennt, gilt dieser \u2013 Automationen k\xF6nnen so umschalten.",theme_evening:"Stil abends",theme_night:"Stil nachts",theme_schedule_hint:"Leer = den ganzen Tag derselbe Stil. Umgeschaltet wird wie im Hausplan eingestellt (nach Sonne oder Uhrzeit).",persons:"Personen",locate:"Ortung",persons_figure:"Figur",persons_pin:"Pin",persons_off:"aus",furnish:"Einrichten",mount_height:"H\xF6he \xFCber Boden (m)",size_w:"Breite (m)",size_d:"Tiefe (m)",size_h:"H\xF6he (m)",furnish_hint:"M\xF6bel, Leuchten und Ger\xE4te mit dem Finger ziehen \xB7 M\xF6bel rasten an W\xE4nden ein \xB7 antippen zum Drehen, f\xFCr H\xF6he und Montage",done:"Fertig",heatmap:"Heatmap",heat_off:"Normal",heat_short_temperature:"Temp.",heat_short_humidity:"Feuchte",heat_short_co2:"CO\u2082",heat_short_values:"Werte",heat_temperature:"Temperatur",heat_humidity:"Luftfeuchtigkeit",heat_co2:"CO\u2082",heat_values:"Werte am Raumnamen",heat_none_found:"Keine passenden Sensoren in den Bereichen der R\xE4ume.",markers:"Symbole",markers_none:"Keine",markers_important:"Wichtige",markers_all:"Alle",markers_room:"Im Raum",pin_size:"Symbolgr\xF6\xDFe",pin_size_small:"Klein",pin_size_normal:"Normal",pin_size_large:"Gro\xDF",furn_stool:"Hocker",furn_coffee_table:"Couchtisch",furn_tv_wall:"Fernseher (Wand)",furn_ac_unit:"Klimager\xE4t (Wand)",furn_awning:"Markise",furn_group_outdoor:"Terrasse & Balkon",bin_out:"Rausgestellt (Helfer)",bin_out_done:"rausgestellt \u2713",bin_out_mark:"Als rausgestellt markieren",bin_next_only:"Nur die n\xE4chste Abholung beschriften",bin_days:"Schilder erst \u2026 Tage vorher zeigen",hh_service2:"{name}: {what} f\xE4llig",bin_none:"Keine Abholung in Sicht",hh_title:"Heute im Haushalt",heat_sensor:"Heizt (Sensor)",heat_sensor_hint:"Sagt der Thermostat nicht, ob er heizt (Tuya-Ventile melden einen \u201EWork state\u201C), nimm hier den Sensor: ein/opened/heating oder eine \xD6ffnung \xFCber 0 % l\xE4sst den Heizk\xF6rper gl\xFChen.",door_lock_btn:"Abschlie\xDFen",door_unlock_btn:"Aufschlie\xDFen",door_lock_confirm:"{name} wirklich abschlie\xDFen?",door_unlock_confirm:"{name} wirklich aufschlie\xDFen?",clock:"Uhr",clock_off:"Aus",clock_tl:"\u2196 Uhr",clock_tr:"\u2197 Uhr",clock_bl:"\u2199 Uhr",clock_br:"\u2198 Uhr",hh_left:"noch {t}",hh_done:"Fertig!",hh_finished:"{name} ist fertig",hh_thirsty:"Durst",hh_plant:"{name} braucht Wasser",hh_service:"{name}: Wartung f\xE4llig",hh_fridge_open:"{name} steht offen",alert_fridge_door:"K\xFChlschrank offen: {name}",alert_short_fridge_door:"K\xFChlschrank offen",card_household:"Heute im Haushalt",card_household_hint:"Haushalt Pro: Glaskarte mit Tonnen, Post, fertigen Ger\xE4ten, durstigen Pflanzen und f\xE4lliger Wartung",furn_waste_bin:"M\xFClltonne",furn_mailbox:"Briefkasten",furn_neon_sign:"Neon-Schild",sign_color:"Farbe der R\xF6hren",furn_wifi_ap:"WLAN-Access-Point",furn_water_heater:"Warmwasserspeicher",wifi_ap_std:"An der Decke",wifi_ap_wall:"An der Wand",water_heater_std:"Standspeicher",water_heater_wall:"Flachspeicher an der Wand",ap_clients:"{n} Ger\xE4te",ap_offline:"Offline",pin_standby:"Standby",furn_lamp_fan:"Deckenventilator mit Licht",furn_wall_switch:"Lichtschalter",furn_wall_socket:"Steckdose",furn_group_switches:"Haustechnik",wv_cat_switches:"Schalter",furn_group_household:"Haushalt",bin_shape_bin120:"Rolltonne 120 l",bin_shape_bin240:"Rolltonne 240 l",bin_shape_bin1100:"Container 1100 l",bin_shape_multi:"Mehrkammer-Tonne",bin_shape_bag:"Sack",bin_shape_caddy:"Eimer / Caddy",bin_shape_underground:"Unterflur-Container",bin_kind:"Abfallart",bin_kind_rest:"Restm\xFCll",bin_kind_bio:"Bio",bin_kind_paper:"Papier",bin_kind_plastic:"Verpackung (Gelbe Tonne / Sack)",bin_kind_glass:"Glas",bin_kind_garden:"Garten / Gr\xFCnschnitt",bin_kind_recycling:"Recycling / Wertstoffe",bin_kind_other:"Sonstiges",bin_color:"Farbe",bin_lid:"Deckel",bin_source:"Abfallkalender oder Sensor",bin_match:"Stichwort im Kalender (leer: nach Abfallart)",bin_today:"Heute",bin_tomorrow:"Morgen",bin_in_days:"in {n} Tagen",mailbox_shape_wall:"Wandbriefkasten",mailbox_shape_pole:"Briefkasten auf Pfosten (mit F\xE4hnchen)",mailbox_shape_pillar:"Standbriefkasten mit Zeitungsfach",mailbox_shape_parcel:"Paketbox",mailbox_shape_bank:"Briefkastenanlage",mailbox_door:"Sensor der Entnahmet\xFCr (optional)",mailbox_post:"Post da",pro_feature_household:"Haushalt Pro: M\xFClltonnen leuchten am Vorabend der Abholung (Abfallkalender oder Sensor), der Briefkasten bei Post, Pflanzen bei Durst; Waschmaschine, Trockner und Sp\xFCler zeigen Restzeit und \u201EFertig!\u201C; f\xE4llige Filter und Verbrauchsteile leuchten gelb; offene K\xFChlschrankt\xFCren warnen; Glaskarte \u201EHeute im Haushalt\u201C; dazu der Smart-K\xFChlschrank (Side-by-Side, T\xFCren mit Sensoren)",pro_name_frames:"Digitale Bilderrahmen",pro_feature_frames:"Digitale Bilderrahmen: Bilderrahmen an der Wand zeigen eine Diashow, den Kalender, eine Pinnwand, Listen oder ein Kamerabild \u2013 antippen \xF6ffnet es gro\xDF",curtain_side_both:"beiden Seiten",curtain_side_left:"links (von vorn gesehen)",curtain_side_right:"rechts (von vorn gesehen)",awning_pitch:"Neigung (\xB0)",awning_valance:"Volant (Stoffkante vorne)",awning_kind_arm:"Gelenkarm-Markise (Terrasse)",awning_kind_drop:"Fallarm-Markise (Balkon, Fenster)",awning_kind_vertical:"Senkrechtmarkise / ZIP (Fenster, Balkon)",awning_kind_pergola:"Pergola- / Wintergartenmarkise",awning_kind_side:"Seitenmarkise (Sichtschutz)",awning_kind_arm_hint:"Die Klassiker \xFCber der Terrasse: Gelenkarme schieben das Tuch mit leichtem Gef\xE4lle hinaus. Tiefe = Ausfall.",awning_kind_drop_hint:"Die Arme schwenken von der Wand nach vorn und unten, das Tuch spannt sich schr\xE4g davor. Tiefe = Arml\xE4nge, Neigung = wie weit die Arme unter die Waagerechte gehen.",awning_kind_vertical_hint:"Das Tuch f\xE4hrt senkrecht in Seitenschienen bis zum Boden herunter \u2013 vor ein Fenster, eine Balkonbr\xFCstung oder die Front einer Pergola. H\xF6he \xFCber Boden = Unterkante des Kastens.",awning_kind_pergola_hint:"Ein fester Rahmen mit Pfosten vorne; das Tuch f\xE4hrt oben auf den Schienen aus. Tiefe = bis zu den Pfosten, Neigung = Gef\xE4lle des Dachs.",awning_kind_side_hint:"Ein Pfosten mit dem aufgerollten Tuch links, das Tuch zieht sich waagerecht nach rechts bis zum Gegenpfosten. Breite = Auszug, H\xF6he \xFCber Boden = H\xF6he des Tuchs.",furn_glow_color:"Feste Farbe in 3D",furn_glow_color_hint:"Die Lampe leuchtet im Plan immer in dieser Farbe, egal welche Farbe das Licht meldet \u2013 an/aus und Helligkeit kommen weiter vom Licht.",furn_only_color:"Nur leuchten, wenn das Licht diese Farbe zeigt",furn_only_color_pick:"Farbe",furn_only_color_hint:"Die Lampe leuchtet nur, solange das Licht ungef\xE4hr diese Farbe zeigt \u2013 z. B. gelb f\xFCr \u201EWasser\u201C am Waschbecken. Andere Farben desselben Lichts bleiben hier dunkel.",furn_run_w:"L\xE4uft ab (Watt)",furn_run_w_hint:"Ab wie viel Watt am Leistungssensor das Ger\xE4t als laufend gilt und leuchtet (leer: 10 W). F\xFCr Ger\xE4te hinter einer Steckdose, die im Standby ein paar Watt ziehen, z. B. 100.",furn_sideboard:"Sideboard",furn_table_round:"Runder Tisch",furn_bench:"Sitzbank",furn_corner_bench:"Eckbank",furn_bar_stool:"Barhocker",furn_kitchen_wall:"Oberschrank",furn_kitchen_tall:"Hochschrank mit Backofen",furn_island:"Kochinsel",furn_dishwasher:"Sp\xFClmaschine",furn_bunk_bed:"Etagenbett",furn_dresser:"Kommode",furn_washer:"Waschmaschine",furn_dryer:"Trockner",furn_office_chair:"B\xFCrostuhl",furn_tall_cabinet:"Hochschrank",furn_coat_rack:"Garderobe",furn_group_living:"Wohnen",furn_group_dining:"Essen",furn_group_kitchen:"K\xFCche",furn_group_sleeping:"Schlafen",furn_group_bath:"Bad & Hauswirtschaft",furn_group_work:"Arbeiten & Sonstiges",furn_group_energy:"Energie & Solar",solar_pro_soon:"bald verf\xFCgbar",wallbox_charging:"l\xE4dt",wallbox_plugged:"angesteckt",furn_soc:"Ladestand (%)",furn_export:"Einspeiseleistung (W, separater Sensor, optional)",furn_export_hint:"Meldet dein Z\xE4hler Bezug und Einspeisung in zwei Sensoren (z. B. Growatt, Tibber Pulse), nimm oben den Bezugs-Sensor als Leistung und hier den Einspeise-Sensor. Ein Sensor mit Vorzeichen braucht das nicht.",furn_charge:"Ladeleistung (W, separater Sensor, optional)",furn_charge_hint:"Meldet dein Speicher Laden und Entladen in zwei Sensoren (z. B. Anker Solix), nimm oben den Entlade-Sensor als Leistung und hier den Lade-Sensor. Ein Sensor mit Vorzeichen braucht das nicht.",furn_wallbox_status:"Status (l\xE4dt, angesteckt)",roof_only_note:"\u{1F3E0} Dach: Hier lassen sich nur Dachfl\xE4chen und Dachfenster verschieben, R\xE4ume und M\xF6bel sind gesperrt.",roof_windows:"Dachfenster",roof_window:"Dachfenster",roof_windows_hint:"Dachfenster liegen in der Dachfl\xE4che, mit Rollladen und Kontakt wie normale Fenster. Im Grundriss lassen sie sich verschieben, auch auf eine andere Dachfl\xE4che.",roof_window_tilt:"Kippkontakt",roof_window_name:"Name (optional)",roof_window_motor:"Fenstermotor (Cover, optional)",roof_window_float:"Ohne Dach \xFCber dem Raum zeigen",roof_window_float_hint:"Blendet das Dach beim Heranzoomen an eine Etage oder einen Raum aus, bleibt das Fenster an seiner Stelle \xFCber dem Raum stehen \u2013 offen, gekippt, mit dem Rollladen. Das geht \xFCber R\xE4umen der Etage, auf der das Dach sitzt; reicht die Schr\xE4ge \xFCber eine tiefere Etage, bleiben die Fenster dort im Dach. Aus: Es ist nur im Dach zu sehen.",roof_window_motor_hint:"Ein Fenstermotor (Velux, Roto, Fakro) meldet seine Position als Cover: Der Fl\xFCgel \xF6ffnet in 3D so weit, wie der Motor steht. Ein Kontakt oder Kippkontakt geht weiterhin ohne Motor.",roof_window_hint:"Offen klappt der Fl\xFCgel oben angeschlagen nach au\xDFen, gekippt ein St\xFCck, und der Rahmen leuchtet warm; der Rollladen f\xE4hrt von oben \xFCber die Scheibe. In einer Dachfl\xE4che schneidet das Fenster ein Loch in die Schr\xE4ge, so sieht das Dachgeschoss hinaus.",solar_align_left:"Links",solar_align_center:"Mitte",solar_align_right:"Rechts",compass_n:"Nord",compass_ne:"Nordost",compass_e:"Ost",compass_se:"S\xFCdost",compass_s:"S\xFCd",compass_sw:"S\xFCdwest",compass_w:"West",compass_nw:"Nordwest",furn_meter:"Stromz\xE4hler",furn_grid_point:"Netzanschluss",furn_model:"Modell",inverter_std:"Standard (Wandger\xE4t mit Display)",inverter_slim:"Schmal und hoch (Lichtleiste)",inverter_hybrid:"Hybrid (Rund-Display, L\xFCfter)",battery_std:"Turm (gestapelte Module)",battery_wall:"Wandspeicher (flach, h\xE4ngend)",battery_cube:"Kompakt (Balkonspeicher)",furn_inverter:"Wechselrichter",furn_home_battery:"Stromspeicher",furn_wallbox:"Wallbox",furn_entity:"Ger\xE4t (Schalter, Steckdose \u2026)",furn_state_entity:"Zustand von (optional)",furn_state_entity2:"Zweiter Zustand (andere H\xE4lfte)",furn_state_split:"H\xE4lften",furn_state_left_right:"Links / rechts",furn_state_top_bottom:"Unten / oben (Hochbett)",furn_state_hint:"Das M\xF6bel leuchtet, solange die Entit\xE4t an, belegt oder zu Hause meldet \u2013 ein Bett mit Belegungsmatte, ein Sessel, die Sauna. Zwei Entit\xE4ten beleuchten die H\xE4lften: links und rechts, beim Hochbett unten und oben.",furn_entity_tv:"Fernseher (Media-Player oder Steckdose)",fix:"Fixieren",lock_plan:"\u{1F512} Grundriss",start_view:"Startansicht",start_view_hint:"Mit dieser Ansicht \xF6ffnen 3D-Ansicht, Karte und Kiosk das Haus, zum Beispiel von der Gartenseite. Drehe, zoome und verschiebe das Haus in der 3D-Ansicht rechts, bis es passt, und merke sie dir dann.",start_view_card:"Soll eine Karte eine andere Ansicht haben: diese Zeile in ihre YAML-Konfiguration \xFCbernehmen.",start_view_set:"Aktuelle 3D-Ansicht als Start merken",start_view_reset:"Standard",start_view_saved:"Eine eigene Startansicht ist gespeichert.",climate:"Raumklima",opening_mark:"Markieren in 3D",opening_mark_open:"Wenn offen",opening_mark_closed:"Wenn geschlossen (z. B. WC)",opening_mark_hint:"Ein markiertes Fenster oder eine markierte T\xFCr leuchtet warm. \u201EWenn geschlossen\u201C braucht einen Kontakt; ohne Sensor wird nichts markiert.",marker_show_always:"Immer zeigen",marker_show_active:"Nur wenn aktiv",marker_show_no_power:"Ohne Watt",marker_show_never:"Ausblenden",card_marker_names:"Eigene Namen an den Symbolen",card_marker_names_hint:"Jedes Ger\xE4t mit eigenem Namen zeigt ihn klein unter seinem Symbol \u2013 drei Thermometer im Garten bleiben unterscheidbar.",card_view_only:"Nur ansehen",card_view_only_hint:"Die Karte zeigt alles, schaltet aber nichts: Ein Tippen am Wandtablet kann nichts versehentlich ein- oder ausschalten.",furn_power:"Leistungssensor (W)",furn_meter_reading:"Z\xE4hlerstand (m\xB3 oder Liter)",furn_holo:"Hologramm \xFCber dem Ger\xE4t (Energie Pro)",furn_holo_hint:"Eine Glaskarte \xFCber dem Ger\xE4t mit Leistung jetzt, Verbrauch heute und Tageskurve \u2013 in der Haus- und in der Etagenansicht. Braucht einen Leistungssensor.",holo_dev_now:"jetzt",furn_links_hint:"Mit Leistungssensor zeigt das M\xF6bel seine Watt und bekommt eine Energie-Leitung.",furn_links_hint_tv:"Der Bildschirm leuchtet, solange der Fernseher an ist, in der Farbe der App (Netflix, YouTube \u2026); das Schild zeigt App oder Titel.",floor_lights:"{n} Licht an",now_title:"Was ist los?",now_open_one:"1 Fenster oder T\xFCr offen",now_open:"{n} Fenster und T\xFCren offen",now_tilted:"gekippt",now_unlocked_one:"1 T\xFCr nicht abgeschlossen",now_unlocked:"{n} T\xFCren nicht abgeschlossen",now_home:"Zu Hause",now_away:"Unterwegs",now_nobody:"Niemand zu Hause",now_lights_one:"1 Licht an",now_lights:"{n} Lichter an",now_battery:"Akku",now_car_away:"unterwegs",now_calm:"Alles in Ordnung",now_calm_away:"Du bist unterwegs \u2013 zu Hause ist alles in Ordnung",now_calm_detail:"Keine Warnung, nichts offen, nichts zu tun.",now_try:"Neu f\xFCrs Handy: \u201EWas ist los?\u201C \u2013 dein Zuhause auf einen Blick.",now_try_yes:"Ausprobieren",now_try_no:"Nein danke",now_lights_off:"Alle aus",now_lock:"Abschlie\xDFen",now_check:"Haus-Check",now_check_hint:"Vor dem Gehen oder Schlafen: alles Offene und Eingeschaltete nacheinander ansehen und ausschalten.",now_next:"Weiter",now_done:"Fertig",now_check_done:"Haus-Check fertig",now_check_nothing:"Alles zu, alles aus.",now_window_hint:"von Hand schlie\xDFen",now_all_lights_off:"Alle {n} Lichter aus",nav_now:"Jetzt",nav_rooms:"R\xE4ume",nav_covers:"Rolll\xE4den",nav_more:"Mehr",nav_whole_floor:"Ganze Etage",nav_all_up:"Alle auf",nav_all_down:"Alle zu",nav_house:"Ganzes Haus",nav_solo:"Raum einzeln",nav_solo_hint:"Ein Raum, in den du springst, steht allein im Bild, ohne den Rest des Hauses.",nav_off:"Handy-Ansicht aus",now_setting:"Handy-Ansicht",now_setting_hint:"Das Haus ohne Kopfzeile, unten eine Leiste: Jetzt (was los ist, mit \u201EAlle aus\u201C und dem Haus-Check), die R\xE4ume je Etage, die Rolll\xE4den und Mehr.",floor_open:"{n} offen",floor_persons:"{n} Pers.",energy_consumption:"Verbrauch",energy_grid_import:"Netzbezug",energy_grid_export:"Einspeisung",energy_solar:"Solar",energy_battery:"Akku",energy_tariff:"Tarif",energy:"Energie",holo_gas:"Gas",holo_water:"Wasser",holo_today_short:"heute",tool_meter:"Z\xE4hler",hint_meter:"Auf die Stelle des Z\xE4hlers tippen",presence:"Anwesenheit"},Qf={view:"3D",editor:"Editor",all_floors:"All floors",no_building:"No floor plan yet.",no_building_admin:"No floor plan yet. Draw your first floor in the editor.",open_editor:"Open editor",phone_hint:"Drawing works best on a PC or tablet \u2013 on a phone you can look around and control your home.",loading:"Loading \u2026",load_error:"Loading failed",saving:"Saving \u2026",saved:"Saved",save_error:"Saving failed",save_failed_detail:"Saving failed: {error}. Your changes are kept in this browser.",needs_restart:"A new version of HomeStudio ({frontend}) is installed, but Home Assistant still runs {version}. Please restart Home Assistant \u2013 until then saving may fail.",needs_reload:"This page still shows HomeStudio {frontend}, Home Assistant already has {backend}. Please reload the page; in the companion app: Settings \u2192 Companion app \u2192 Reset frontend cache.",reload_page:"Reload",needs_restart_old:"A new version of HomeStudio is installed, but Home Assistant still runs an older one. Please restart Home Assistant \u2013 until then saving fails.",draft_found:"Unsaved changes from {time} found.",zoom_style:"When zooming in",zoom_late_early:"early",zoom_scope_all:"All rooms",zoom_scope_room:"Only the room",zoom_scope_hint:"What turns into the style while zooming in: every room, or only the room you zoom into or tap \u2013 the rest of the house keeps the look set",zoom_late_late:"late",zoom_late_hint:"When the style sets in while zooming in: early (already on an opened floor) to late (only close up in a room)",zoom_style_off:"When zooming in: stays",zoom_style_hint:"From afar the house keeps the look set, zooming into a floor or a room blends it into this style \u2013 without reloading. Works when Neon, Blueprint or Day is chosen above.",holo_more:"more",holo_less:"less",draft_conflict:"The plan was saved on another device meanwhile \u2013 this newer plan is shown now. Your change from {time} was made on the older one and is not saved.",draft_restore:"Restore and save",draft_discard:"Discard",walls_auto:"Tall walls",walls_cut:"Cut",plain_off:"With furniture",plain_on:"Floor plan only",plain_hint:"Floor plan only: walls, doors, windows and stairs without furniture \u2013 the devices stay.",reset_view:"Overview",back:"Back",floor:"Floor",floors:"Floors",floor_from_ha:"Floors from Home Assistant:",level:"Level {n}",elevation:"Elevation (m)",height:"Ceiling height (m)",cut_height:"Cut height (m)",show_menu:"Show",tool_menu:"Tool",view_menu:"View",fit:"Whole plan",room:"Room",rooms:"Rooms",room_id:"ID (card option room:)",area:"Area",x:"X (m)",z:"Y (m)",width:"Width (m)",depth:"Depth (m)",points:"Corners",feed_drain:"Bottom drain",hp_side_right:"right",hp_side_left:"left",hp_side_back:"back",wv_cat_base:"Base cabinets & boards",wv_cat_hang:"Hanging",wv_cat_tall:"Tall cabinets",wv_cat_living:"Seating & beds",wv_cat_light:"Lights",wv_cat_pack:"From your packs",wv_cat_energy:"Energy",delete:"Delete",settings:"Settings",furn_extra:"Extra value at the symbol (sensor, e.g. water temperature)",roof_basics:"Roof shape",pendant_shade:"Shade",pendant_globe:"Globe",pendant_cone:"Cone",pendant_drum:"Drum",pkg_kitchen_row:"Kitchen row",pkg_kitchen_row_desc:"Row on the back wall with fridge, oven, sink, dishwasher and stove, wall cabinet, dining table with pendant",pkg_kitchen_l:"L-shaped kitchen",pkg_kitchen_l_desc:"Rows at the back and left, kitchen island with bar stools",pkg_bath:"Bathroom",pkg_bath_desc:"Washbasin, WC, bathtub, washing machine, downlight",pkg_bedroom:"Bedroom",pkg_bedroom_desc:"Double bed with two nightstands, wardrobe, chest of drawers, ceiling light",pkg_living:"Living room",pkg_living_desc:"TV board, sofa, coffee table, rug, armchair, shelf, floor lamp, plant",pkg_dining:"Dining room",pkg_dining_desc:"Table with four chairs, sideboard, pendant",pkg_office:"Office",pkg_office_desc:"Desk with office chair, two shelves, ceiling light",pkg_kids:"Kids' room",pkg_kids_desc:"Single bed, desk, shelf, rug",pkg_hall:"Hall",pkg_hall_desc:"Coat rack, two downlights",cancel:"Cancel",confirm_switch:"Really switch {name}?",grid:"Grid (m)",background_edit_hint:"While the mode is on: dragging the picture moves it, the handle at the bottom right scales it. Fit the picture to the scale first, then turn it.",hint_select:"Tap a room to select \xB7 drag corners \xB7 \u201C+\u201D on an edge inserts a corner \xB7 arrow keys nudge \xB7 Del deletes \xB7 Ctrl+Z",hint_rect:"Drag to draw a rectangle",hint_polygon:"Place corners \xB7 tap the first corner or press Enter to close \xB7 Esc cancels",area_m2:"{a} m\xB2",mat_wood:"Wood",mat_oak:"Oak",mat_tiles:"Tiles",mat_carpet:"Carpet",mat_stone:"Stone",mat_concrete:"Concrete",card_name:"HomeStudio",card_description:"Your home in 3D (neon).",stats:"{calls} draw calls \xB7 {tris} triangles",stats_fps:"{fps} fps (slowest frame {ms} ms)",stats_idle:"At rest (0 fps)",stats_busy_camera:"camera",stats_busy_floors:"floors",stats_busy_openings:"doors/windows",stats_busy_flash:"flash",stats_busy_roof:"roof",stats_busy_flow:"power flow",stats_busy_effect:"colour effect",stats_busy_robot:"robot",stats_busy_orbit:"camera turn",stats_busy_tint:"room tint",stats_busy_solar:"solar modules",stats_busy_sound:"music",stats_low:"tablet level, pixel ratio {r}",stats_full:"full level, pixel ratio {r}",floors_apart:"Apart",floors_stacked:"Stacked",roof_keep:"Roof stays",roof_keep_hint:"The roof stays on the house while zooming in instead of lifting and fading out",floor_rooms_one:"1 room",floor_rooms:"{n} rooms",plan_main:"Home",plan_pick:"Choose floor plan",plan_all:"All floor plans",plan_new:"New floor plan",plan_manage:"Manage floor plans",plan_alerts_elsewhere:"{n} warning(s) in another floor plan",card_plan:"Floor plan",plan_lights_on:"Lights on",plan_open_now:"Windows and doors open",plan_open_n:"{n} open",plan_site:"Property",plan_alert:"{plan}: {text}",plan_alert_go:"Show",card_rooms:"Only these rooms",card_rooms_hint:"Tap rooms on the plan: the card then shows only them, with their furniture and devices \u2013 for the kids' tablet or a holiday flat, say. A single room opens with its devices beside it. Empty: the whole house.",card_rooms_leave:"Other rooms may be opened",card_rooms_leave_hint:"Unticked, the tablet stays in these rooms.",quality:"Quality",quality_auto:"Auto",quality_low:"Tablet",quality_high:"High",state_on:"On",state_off:"Off",state_open:"Open",state_closed:"Closed",state_opening:"Opening",state_closing:"Closing",state_playing:"Playing",state_paused:"Paused",state_idle:"Idle",state_locked:"Locked",state_unlocked:"Unlocked",state_detected:"Detected",state_clear:"Clear",state_unavailable:"Unavailable",state_heat:"Heat",state_cool:"Cool",state_auto:"Auto",state_heat_cool:"Heat/cool",state_dry:"Dry",state_fan_only:"Fan",devices:"Devices",panel_lights:"Lights",panel_covers:"Covers",panel_climate:"Heating",panel_media:"Media",panel_switches:"Switches",panel_sensors:"Sensors",panel_scenes:"Scenes & scripts",panel_cameras:"Cameras",camera_live:"Open live view",through_camera:"Look through the camera",through_blend:"Blend",through_back:"Back to the view",through_full:"Full screen",through_full_hint:"The camera picture on the whole screen (Esc or Back ends it). Where the browser cannot do this, Home Assistant's camera view opens \u2013 with sound there too.",camera_mount:"Mount",camera_mount_wall:"Wall (looks along its rotation)",camera_mount_ceiling:"Ceiling (dome, all round)",camera_fov_short:"Angle \xB0",camera_reach_short:"Reach m",camera_tilt_short:"Tilt \xB0",camera_popup_open:"Look through the camera",state_recording:"Recording",state_streaming:"Streaming",room_cleaning:"Cleaning (robot vacuum)",panel_clean:"Vacuum",panel_everything_off:"Everything off ({n})",panel_fold_open:"Show devices",panel_fold_close:"Fold",panel_fold_lights:"\u{1F4A1} {n} on",voice_clean_started:"The robot vacuum is on its way: {room}.",voice_clean_none:"{room} has no cleaning set (editor \u2192 room \u2192 Cleaning).",voice_off_done:"{room}: {n} devices off.",voice_off_nothing:"{room}: everything is off already.",voice_noroom:"Which room? Say e.g. \u201Cvacuum the kitchen\u201D, or set where the tablet hangs.",voice_noroom_open:"Tap into a room first, then \u201Cthere\u201D means it.",panel_all_off:"All off",panel_all_on:"All on",view_options:"View: quality, look, markers, FPS",panel_all_open:"All up",panel_all_close:"All down",central:"Central: all lights, blinds and favourites",central_house:"Whole house",central_lights:"Lights",central_covers:"Blinds",central_on:"On",central_off:"Off",central_open:"Up",central_close:"Down",central_sure:"Sure?",central_favorites:"Favourites",central_no_favorites:'No favourites yet. Set scenes, scripts and switches in the editor under "Favourites".',view_settings:"Settings",view_settings_admin:"Only administrators can change these settings \u2013 they apply to the whole house.",view_settings_look:"Look",glass_size:"Size of the glass cards",glass_size_hint:"Energy, heat pump, car, devices and the other glass cards in the 3D view",view_settings_alerts:"Warnings",view_settings_control:"Controls",view_settings_more:"Every other setting is in the editor under \u2699 Settings.",lines_add:"Add",lines_new:"New entry \u2026",sheet_mic:"Speak",sheet_listening:"Listening \u2026",sheet_mic_failed:"Nothing understood \u2013 the microphone needs HTTPS and a voice pipeline with speech-to-text.",card_central:"Star with the central menu",card_central_hint:"All lights and blinds of the floor or the house and the favourites from the editor.",bg_map_1:"Tap an outer corner of the house in the picture.",bg_map_2:"Now tap the next corner of the same outer wall in the picture.",bg_map_3:"Now tap the same first corner on the map's yellow outline.",bg_map_4:"And the second corner on the outline \u2013 the picture is turned, scaled and moved to fit.",thumbs_fold:"Fold the floor pictures into buttons",thumbs_show:"Show the floor pictures again",media_play_head:"Play",own_action_navigate:"Open a path",own_action_more_info:"Entity details",own_action_service:"Call a service",own_action_fire_dom_event:"fire-dom-event (browser_mod)",own_target_navigate:"Path",own_target_more_info:"Entity",own_target_service:"Service (domain.service)",panel_no_area:"This room is not linked to an area. You can link it in the editor.",panel_empty:"No devices of this room are in the plan. In the editor, place devices or pick them for the room panel with \u2606.",close:"Close",walk_start:"Walk through the house",walk_title:"Walk",walk_end:"End",walk_hint:"Drag: look around \xB7 tap the floor: walk there \xB7 W A S D / arrow keys or the stick: walk \xB7 Esc: end",card_next:"next step \u2026",card_step_hole:"Through a hole",card_step_fit:"Put in",card_step_end:"Or to its end",card_lay:"Lay it",card_hole_out:"outwards",card_hole_in:"inwards",card_to:"Connect to",card_through:"Through (in order, if needed)",card_group_pool:"At the pool",card_group_tech:"Equipment",card_group_joints:"T- and Y-pieces",card_group_holes:"Holes",card_open:"Connections",card_open_other:"Open this part's card",card_port:"Connection",card_via:"through",card_reroute:"Lay anew",card_disconnect:"Disconnect",card_with:"connect to \u2026",card_connect:"Connect",card_connect_with:"Connect to \u2026",card_status:"{a} of {b} connected",card_show_plan:"Show in the plan",card_show_wall:"Show in the wall view",port_suction:"suction side",port_pressure:"pressure side",port_pump:"from the pump",port_return:"return",port_waste:"waste",port_in:"in",port_out:"out",port_out1:"out 1",port_out2:"out 2",port_used:"in use",joint_tee:"T-piece {n}",joint_y:"Y-piece {n}",joint_wall:"Hole {n} (wall)",joint_floor:"Hole {n} (floor)",wall_kit_hole_wall:"Hole in the wall",wall_kit_hole_floor:"Hole in the floor",wall_kit_tee:"T-piece",wall_kit_y:"Y-piece",valve_top6:"Six-way valve on top",valve_side6:"Six-way valve at the side",valve_four:"Four-way valve",conn_add:"Add a pipe",conn_from:"From",conn_via:"Through (in order)",conn_add_via:"+ hole, ball valve, sight glass \u2026",conn_to:"To",conn_and:"And to (a second end, with a T-piece before)",conn_choose:"choose \u2026",conn_create:"Lay it",conn_hint:"The way is laid by itself \u2013 inside from connection to connection, outside at right angles under the ground. Fine-tune it in the wall view and the plan.",brightness:"Brightness",color_temp:"Colour temperature",color:"Colour",position:"Position",cover_open:"Open",cover_stop:"Stop",cover_tilt:"Slats",cover_tilt_open:"Slats open",cover_tilt_close:"Slats closed",cover_close:"Close",target_temp:"Target",current_temp:"Current",temp_down:"Cooler",temp_up:"Warmer",volume:"Volume",play_pause:"Play/pause",previous:"Previous",next:"Next",run:"Run",details:"Details",hold_hint:"Tap toggles \xB7 long press opens details",qm_off:"Off",find:"Search",find_placeholder:"Where is \u2026? Device or room",find_none:"Nothing found",swipe_off:"Off",card_section_view:"View",card_size:"Size",card_size_fixed:"Fixed height",card_size_fill:"Fill the screen",card_fill_hint:"Works best in a dashboard view of the type \u201CPanel (single card)\u201D \u2013 the card then takes all the space.",card_controls:"Switches in the card",card_floor_thumbs:"Floors as miniatures",card_floor_thumbs_hint:"Small pictures of the floors at the side \u2013 tap one to switch",card_floor_thumbs_hint_start:"The chosen floor is then where the card starts \u2013 the pictures at the side switch to the others",card_room_names:"Show room names",card_surroundings:"Show the surroundings from the map",card_surroundings_hint:"Off: this card shows the house without the neighbours' houses, streets and trees \u2013 calmer on a small screen and lighter for weak devices.",card_section_kiosk:"Wall tablet (kiosk)",card_section_features:"Features",card_weather_plan:"as set in the plan",card_pro_hint:"Motion trail and weather are Pro add-ons: without the matching add-on these switches have no effect.",card_idle_return:"Back to the start view after",card_idle_off:"Never",card_idle_min:"{n} min without a touch",card_idle_hint:"After the wait the card closes the room and shows the start view again.",card_night:"Night dimming",card_night_off:"Off",card_night_sun:"By the sun",card_night_time:"Time range",card_night_range:"Time range (e.g. 22:00-06:00)",card_idle_orbit:"Camera turn as screensaver",card_idle_orbit_hint:"After the return the view turns slowly until someone touches the tablet",card_dashboard:"Button to a dashboard (path)",card_dashboard_label:"Label of the button",card_dashboard_hint:"A button at the top right of the card opens the dashboard or view with this path, e.g. /lovelace/home or /dashboard-house/0. Without a label it shows \u2302.",card_alerts:"Show warnings",card_alerts_hint:"Smoke, gas, CO, water, alarm panel and windows open in the rain: the room pulses, a note appears at the top",card_alert_jump:"Jump to the room of a new warning",card_alert_jump_hint:"The view switches to the floor and room of the warning by itself",director:"Live director",director_motion_off:"Off",director_motion_person:"People only",director_motion_all:"Any motion",voice:"Voice control",aliases:"Further names for the voice",voice_showing:"Showing {name}.",screen_name:"Screen name (for Assist)",screen_name_placeholder:"e.g. Kitchen",screen_name_hint:'Asking Assist ("Show the living room") or an automation calling the service homestudio.ask reaches every open HomeStudio view. When the service names a screen, only the view with that name reacts.',card_voice_area:'Room for "here"',card_voice_area_none:"None (the device's setting)",card_voice_area_hint:'When the tablet with this dashboard hangs in a room, sentences without a room name ("Lights on", "Turn off the lights here") apply to this area. Without a choice, the room set on the device itself counts.',voice_button:"Speak",voice_listen:"Listening \u2026",voice_none:"Nothing understood",voice_silent:"The microphone gives only silence. Usually another app holds it \u2013 in Fully Kiosk switch off the acoustic motion detection (Motion Detection \u2192 Acoustic Detection) and reload.",voice_no_pipeline:"No speech to text set up in Assist (Settings \u2192 Voice assistants).",voice_denied:"Microphone not allowed \u2013 only over https and with the permission in the browser or in Fully Kiosk.",voice_error:"Voice control: {msg}",error_webgl:"The browser is not providing 3D graphics (WebGL) right now \u2013 your plan is fine. Close the browser or app completely and start it again; if that does not help, turn on hardware acceleration in the browser settings or restart the computer.",card_voice:"Voice control (microphone button)",card_voice_hint:"\u201CShow the living room\u201D shows the room, other sentences go to Assist. Needs https and an allowed microphone",voice_sentences_distinct:'Only distinct ones ("Show \u2026", "Ask the house \u2026", "HomeStudio, \u2026")',voice_sentences_all:"All questions (also takes sentences Home Assistant answers itself)",voice_sentences_off:"None (default \u2013 no sentence file)",backdrop:"Background",backdrop_look:"The look's sky (default)",backdrop_gradient:"Gradient",backdrop_image:"Picture",card_director:"Live director (Camera Cockpit)",card_director_hint:"The card shows by itself what happens. Which events, you choose in the editor under \u201CLive director\u201D.",card_scenes:"Scene buttons in the room",card_scenes_hint:"Scenes and scripts of the area as buttons under the 3D view while a room is selected",card_motion_trail:"Motion trail",card_camera_wall:'"Cameras" button (camera wall)',card_camera_wall_hint:"A button at the bottom of the card opens the camera wall with every live picture (Pro: camera cockpit).",card_motion_trail_hint:"Where motion was reported in the last 30 minutes, with times (motion, presence and camera sensors)",trail_short:"Trail",cameras_short:"Cameras",camera_wall_title:"Camera wall",camera_wall_hint:"Camera wall: every live picture at once; a tap shows one picture big, a red frame shows motion",camera_wall_all:"All cameras",camera_still:"still, refreshed every {s} s",camera_wall_big:"Show the picture big",detect_person:"Person",detect_car:"Vehicle",detect_pet:"Animal",detect_motion:"Motion",weather_short:"Weather",weather_entity:"Weather entity",rain_warning:"Warning: window open while it rains",sun_patches:"Sunlight through the windows",sun_shadow:"Sun arc and house shadow",tap_in_room:"Switch devices only in the opened room",tap_in_room_hint:"In the house and floor views a tap on a device opens its room instead of switching it \u2013 so a tap meant for the floor does not move a blind by accident. In the opened room nothing changes; a long press opens the menu everywhere.",right_click_back:"Right click goes one step back",right_click_back_hint:"A short right click in the 3D view closes the room or goes from the floor back to the house. Off: a right click works like a click.",sun_shadow_hint:`An arc over the house shows the sun's way today with sunrise and sunset, and the house's shadow lies on the ground and moves with the sun. Needs the north direction; on the "Tablet" level only the arc.`,sky:"Real sky",sky_hint:"A sky behind the house that follows the real sun: sunset colours, stars that move through the night and the moon in its real phase. With \u201CWeather outside\u201D clouds drift with the wind. Off with an own background and in the blueprint look; a still picture on the \u201CTablet\u201D level.",flyin:"Fly in from space",flyin_hint:"When the view opens, a neon globe turns to your home and dives in while the camera comes down onto the house. Once per page load; a tap skips it. Not in the editor and not on the \u201CTablet\u201D level.",sun_arc:"Sun arc around",sun_arc_house:"the house",sun_arc_plot:"the whole plot",sun_arc_hint:"Where the sun arc and the compass ring stand: around the house (default) or around everything drawn \u2013 rooms, outdoor areas, fences and free walls.",window_glow:"Windows glow outside at night",window_glow_hint:"When it is dark outside, the light of lit rooms falls out of the windows as a warm glow onto the lawn and terrace in front \u2013 in the room's light colour, fainter behind lowered blinds.",gpu_safe_note:"In this browser the sun arc, the house shadow and the window glow at night are off: the graphics were lost right after the start. The next HomeStudio version tries again.",weather_effect_rain:"Rain",weather_effect_snow:"Snow",weather_effect_fog:"Fog (greys the scene)",weather_effect_clouds:"Clouds dim the sky and the sun",weather_effect_lightning:"Lightning in storms",weather_effect_sky:"Sun and moon in the sky",weather_hint:"Weather outside: rain, snow, fog and clouds from the weather entity, sun and moon from sun.sun",card_weather:"Weather outside",card_weather_hint:"Rain, snow, fog and clouds from the first weather entity (weather_entity picks another); only the clouds on the tablet level",trail_hint:"Motion trail: where motion was reported in the last 30 minutes, with times",alerts:"Warnings",alert_smoke:"Smoke: {name}",alert_gas:"Gas: {name}",alert_co:"Carbon monoxide: {name}",alert_water:"Water: {name}",alert_alarm:"Alarm triggered",alert_alarm_pending:"Alarm pending",alert_window_rain:"Window open in the rain: {name}",alert_power_outage:"Power outage: {name}",alert_contact_unavailable:"Contact unavailable: {name}",alert_short_contact_unavailable:"Contact unavailable",alert_unavailable:"Warn when a window or door contact is unavailable",alert_unavailable_hint:'When a contact has been "unavailable" for 10 minutes (empty battery, out of radio reach), the window looks shut in 3D although nobody knows. Then a warning shows.',alert_names:"Show device names in warnings",alert_names_hint:'On: "Kitchen \xB7 Smoke: Kitchen smoke detector". Off: just "Kitchen \xB7 Smoke" \u2013 shorter on a wall tablet. Without a room the device name stays.',alert_short_smoke:"Smoke",alert_short_gas:"Gas",alert_short_co:"Carbon monoxide",alert_short_water:"Water",alert_short_alarm:"Alarm triggered",alert_short_alarm_pending:"Alarm about to trigger",alert_short_window_rain:"Window open in the rain",alert_short_power_outage:"Power outage",power_outage:"Power outage",room_names_short:"Room names",floor_stack_short_dim:"Dimmed",floor_stack_short_stacked:"Stacked",floor_stack_short_single:"Alone",size_short_w:"W",size_short_d:"D",size_short_h:"H",card_floor_stack:"Floors below",floor_stack_dim:"Dimmed",floor_stack_stacked:"Stacked (the house up to here)",floor_stack_single:"Hidden (only this floor)",card_control_walls:"Tall walls/cut",card_control_floors:"Floors apart",card_control_temperature:"Temperature",card_control_humidity:"Humidity",card_control_co2:"CO\u2082",card_controls_hint:"Tall walls/cut, floors apart and temperature, humidity, CO\u2082 to switch",controls_hide:"Hide the controls \u2013 only the 3D view remains",nav_wrap:"Wrap the bar: every floor and room on several lines",nav_row:"Bar in one line (scrolls sideways)",controls_show:"Show the controls again",card_controls_hidden:"Start with the controls hidden",card_pets:"Show the pets",card_ghost:"Show the Halloween ghost",card_ghost_hint:"Fun pack Halloween: the ghost floats through this card's house too (e.g. switch it off on the wall tablet)",card_pets_hint:"Fun pack Pets: show the animals set up in this card (e.g. switch them off on the wall tablet)",news_later:"Later",news_never:"Don't show again",gift_title:"\u{1F381} Two presents for you: winter and pets",gift_text:"The fun packs Winter & Christmas (fairy lights along the roof, snow, a Christmas tree, an Advent wreath and a New Year's Eve firework) and Pets (a cat, a dog and a rabbit walking through your house) are free in your customer account. Install them with one click under Extensions.",gift_install:"To the extensions",gift_title_free:"\u{1F381} Free: winter and pets",gift_text_free:"Fairy lights along the roof, snow, a Christmas tree, an Advent wreath and a New Year's Eve firework \u2013 plus a cat, a dog and a rabbit living in your 3D house. Both fun packs are free with a customer account: create the account, confirm your e-mail, paste the key from the mail under Extensions \u2192 Shop connection. New packs then show up right here.",gift_register:"Create a free account",card_controls_hidden_hint:"Only the 3D view; an eye at the bottom left brings bars, values and switches back",card_controls_hide_after:"Hide the controls after",card_hide_after_s:"{n} s without a touch",card_fullscreen_button:"Full screen button",card_fullscreen_button_hint:"Hides the dashboard around the card (e.g. on a wall tablet)",fullscreen:"Full screen",fullscreen_exit:"Exit full screen",card_section_show:"Show",card_floor:"Floor",card_floor_house:"Whole house (tap a floor to open it)",card_height:"Height (pixels)",card_walls:"Walls",card_quality_hint:"\u201CTablet\u201D is the lightest setting \u2013 ideal for Fire tablets and other wall tablets.",card_flows_switch:"Switch in the card",card_flows_on:"Always on",card_flows_off:"Always off",holos:"Holograms",holos_hint:"Show or hide the holograms of the plant and the devices",card_energy:"Show energy values at the top (Energy Pro)",card_room_panel:"Room details on tap",card_room_panel_hint:"The room's lights, blinds and cameras in a side panel",card_explode:"Pull floors apart in the house view",card_roof:"Show the roof",card_roof_hint:"Off: the house shows without its roof, as if it had none \u2013 the rooms lie open (solar fields on the roof go with it)",card_roof_fade:"Fade the roof out while zooming in",card_roof_fade_hint:"Off: the roof stays on the house even when the camera comes close.",card_templates:"Card templates",card_templates_intro:"Set up a dashboard card here once, e.g. \u201CKitchen Fire tablet\u201D. On the tablet you only pick the template in the card dialog. When you change it here, every tablet with this template follows by itself.",card_templates_empty:"No template yet. Create the first one with \u201C+ New template\u201D.",card_templates_no_editor:"The card editor could not be loaded. Reload the page (Ctrl+F5).",card_template_new:"New template",card_template_new_name:"New template",card_template_copy_name:"{name} (copy)",card_template_delete_ask:"Delete the template \u201C{name}\u201D? Cards using it then carry on with their own settings.",card_template_reloaded:"Reload sent: the open screens reload within the next seconds.",card_template_reload_failed:"Reload failed. Does HomeStudio in Home Assistant run this version yet (restart after an update)?",card_template_reload_all:"Reload all screens",card_template_reload_hint:"Reloads every open HomeStudio view, e.g. after an update. In automations: the action \u201Chomestudio.reload_screens\u201D.",card_template_name:"Name",card_template_duplicate:"Duplicate",card_template_preview:"Preview",card_template_preview_off:"Preview off",card_template_preview_on:"Show preview",card_template_where:"Where does the tablet hang?",card_template_where_hint:"The room for \u201Chere\u201D: \u201CTurn on the lights here\u201D then applies to this area, even when the card always shows the ground floor.",card_template_reloading:"Reloading \u2026 (a few seconds)",screen_reloading:"Reloading \u2026",card_template_open:"Edit in the HomeStudio editor",card_template_make:"Create a template in the HomeStudio editor",card_template_screen:"Screen",card_template_screen_tablet:"Tablet 10\u2033 landscape (Fire HD 10)",card_template_screen_small:"Tablet 7\u2033 landscape (Fire 7)",card_template_screen_upright:"Tablet upright",card_template_screen_phone:"Phone",card_tab_for:"General",card_templates_screens:"Screens",card_templates_phones:"Phones",card_templates_none:"None yet",card_template_use_title:"How to use the template on a dashboard",nav_lights:"Lights",nav_climate:"Heating",nav_page:"Page",nav_all_on:"All on",nav_all_off:"All off",nav_dev_on:"On",nav_dev_off:"Off",card_phone_place:"Own place {n}",card_phone_place_none:"None",card_phone_place_lights:"Lights \u2013 all lamps by floor",card_phone_place_climate:"Heating \u2013 all thermostats by floor",card_phone_place_action:"Run a scene or script",card_phone_place_link:"Open a dashboard page",card_phone_place_name:"Name in the bar (empty: automatic)",card_phone_place_icon:"Symbol (an emoji, empty: automatic)",card_phone_place_entity:"Scene or script",card_phone_place_path:"Path inside Home Assistant",card_phone_place_hint:'Up to two places of your own stand in the bar before "More". A place with no matching devices in the house stays away.',card_for:"What is the card for?",card_for_large:"Tablet or large screen",card_for_phone:"Phone",card_for_large_hint:"The house large in the picture, with the switches, room bar and floor pictures you choose \u2013 for a wall tablet, a PC or a TV.",card_for_phone_hint:"The card fills the screen and gets a bar at the bottom for the thumb: Now, Rooms, Blinds, More. The card's own switches, room bar and floor pictures make way. Best on a dashboard view of its own.",card_section_phone:"The bar on the phone",card_phone_rooms:"Rooms",card_phone_rooms_hint:"The rooms by floor as tiles with lights, open windows and music; a tap jumps into the room.",card_phone_covers:"Blinds",card_phone_covers_hint:'All blinds of the house on one page, with "All up" and "All down".',card_phone_favorites:"Favourites on top of the list",card_phone_favorites_hint:`The house's favourites as buttons above "What's going on?".`,card_phone_solo_hint:'A room you jump into stands alone in the picture. Each device can change this for itself under "More".',card_phone_start_now:"Start with the list",card_phone_start_now_hint:`The card opens with "What's going on?" instead of the house.`,card_template_new_large:"For a tablet / large screen",card_template_new_phone:"For a phone",card_template_new_name_phone:"Phone",card_template_preview_look:"Turn, zoom and open rooms as on the card. The preview switches nothing.",card_template_where_other:"Other areas",card_template_voice_off:"The microphone button is off in this template. Without it the tablet does not listen.",card_template_voice_on:"Turn on the microphone button",card_template_own:"This card still has old settings that no longer apply with the template: {list}.",card_template_own_clear:"Tidy up (keep only the template)",card_template_mode:"Changes:",card_template_live:"Straight to the tablets",card_template_manual:"Send with a button",card_template_pending:"Not sent yet: the tablets show the old state, the preview the new one.",card_template_publish:"Send to the tablets",card_template_discard:"Discard",card_template_published:"Sent: the tablets show the new state now.",card_template_preview_big:"Large",card_template_preview_small:"Small",card_template_use:"How to use it: add the HomeStudio card on the tablet and pick the template at the top, or in YAML:",card_template_copy:"Copy",card_template_copied:"Copied.",card_template_reload:"Reload screens with this template",card_template:"Template",card_template_none:"None \u2013 set it up here",card_template_hint:"Card templates are made in the HomeStudio editor under \u2699 Settings \u2192 Card templates. Then you only pick one here.",card_template_on:"This card follows its template. Change it in the HomeStudio editor under \u2699 Settings \u2192 Card templates; every tablet takes it over by itself.",card_template_missing:"The card template \u201C{name}\u201D is no longer in the plan. The card uses its own settings.",card_plain:"Floor plan only (no furniture)",room_bar:"Room bar",room_bar_hint:"A card per room at the bottom: temperature, open windows, what plays and a light switch. A tap flies into the room. The top then keeps only the floors; the eye leaves the bar in place.",room_bar_none:"No room bar",room_bar_rooms:"Room bar",room_bar_all:"+ favourites",room_bar_hide:"Fold the room bar away",room_bar_on:"On",room_bar_off:"Off",room_bar_light:"Light",room_bar_activate:"Activate",room_bar_lights:"{n} on",room_bar_lights_off:"Switch the room's lights off",room_bar_open:"open",room_bar_playing:"playing",card_room_bar:"Room bar at the bottom",card_room_bar_favorites:"Favourites in the room bar",card_room_bar_favorites_hint:"Scenes, scripts and switches from the favourites (Settings \u2192 Favourites) at the front of the bar.",show_if:"Only show while \u2026",card_stats:"Performance display (frames per second)",card_stats_hint:"To check how smoothly the card runs on the device",packs:"Furniture packs",lib_badge_light:"Lamp: links to a light and switches in 3D",lib_badge_electric:"Electric: links to an entity and a power sensor (switching, pictures, consumption)",lib_badge_hint:"Items with a symbol link to entities: lamps switch, screens show pictures, appliances show their consumption.",pack_error_wrong_instance:"This pack is signed for another Home Assistant installation. The shop account can deliver it for this one.",license_error_invalid_key:"The shop does not know this key. It looks like NP-XXXX-XXXX-XXXX-XXXX.",license_error_activation_limit:"This key is already bound to the allowed number of installations.",license_error_shop_unreachable:"The shop cannot be reached right now. Installed packs keep working.",license_error_not_owned:"This pack is not in this account.",license_error_no_key:"Enter the licence key first.",license_error_wrong_instance:"The shop signed the pack for another installation.",license_error_rate_limit:"The shop is busy right now. Please try again in a minute.",pro_title:"HomeStudio Pro",pro_feature_camera_cockpit:"Camera cockpit: look through the camera, motion trail, camera wall and detection pins (person, vehicle, animal)",pro_name_camera_cockpit:"Camera cockpit",pro_name_weather:"Weather outside",pro_name_screens:"Live screens",ext_tab:"Extensions",offers_kind_pack:"Furniture pack",offers_kind_pro:"Pro add-on",offers_kind_bundle:"Bundle",offers_kind_fun:"Fun pack \xB7 free for customers",offers_dot:"New in the shop",ext_badge_new:"{n} new",ext_badge_ready:"{n} ready",ext_badge_ready_hint:"Packs to install or update \u2013 one click under Extensions",fun_intro:"Free extras just for fun \u2013 for everyone with a customer account. With a connected key they wait among your packs above to install; switch them on and off here.",pet_kind_cat:"\u{1F431} Cat",pet_kind_dog:"\u{1F436} Dog",pet_kind_rabbit:"\u{1F430} Rabbit",pet_fur_orange:"Ginger",pet_fur_tabby:"Tabby",pet_fur_black:"Black",pet_fur_white:"White",pet_fur_grey:"Grey",pet_fur_brown:"Brown",pet_fur_calico:"Calico",pet_fur_golden:"Golden",pet_fur_cream:"Cream",pet_breed_dachshund:"Dachshund",pet_breed_pug:"Pug",pet_breed_terrier:"Terrier",pet_breed_labrador:"Labrador",pet_breed_shepherd:"Shepherd",pet_floor_auto:"Ground floor",print_dot:"New",print_dot_hint:"New for supporters: HomeStudio Print",beta_bar:"Beta \u2013 as a supporter you test this first. Feedback welcome on Discord (#beta-feedback).",manual:"Manual",manual_more:"Learn more",pro_feature_weather:"Weather outside: rain, snow, clouds, sun and moon",pro_feature_screens:"Live screens: the media player's app colour and artwork, picture rules, camera live pictures on screens",pro_feature_energy_pro:"Energy Pro: power-flow lines through the house, living solar modules, glass holograms for the plant and for devices, today's gas and water use \u2013 heat follows as an update",pro_name_sound:"Sound & Cinema",pro_feature_sound:"Sound & Cinema: speakers show cover, title and volume as a glass card, sound rings around playing speakers, multiroom groups as lines, a quick menu with play, pause, track change and volume",pro_feature_auto_pro:'Car Pro: the car in its parking spot shows charge, range, charging, lock and climate from its integration \u2013 a light band in the charge colour, a pin with percent and kilometres, a quick menu with lock, climate and charging, "away" with its location',pro_name_time_travel:"Time travel",pro_name_pool:"Pool Pro",pro_feature_pool:"Pool Pro (module): the water glows in the colour of the pool light and moves while the filter pump runs; the glass card shows water temperature, heat pump with target, pH, chlorine/redox and salt with a traffic light; the cover slides over the water; warnings for pH, chlorine, salt and frost; the pool plant sets itself up at a tap and the water flows visibly through the pipes",pool_pump:"Filter pump",pool_ph:"pH value",pool_shape:"Shape",pool_shape_rect:"Rectangular",pool_shape_round:"Round",pool_shape_oval:"Oval",pool_shape_free:"Free",hint_pool:"Choose a shape and draw the pool \xB7 tap a pool to select it",pool_port_skimmer:"Skimmer",pool_port_drain:"Bottom drain",pool_port_inlet:"Inlet",pool_port_waste:"Waste drain",furn_pool_pump:"Filter pump",furn_pool_filter:"Sand filter",furn_pool_heat_pump:"Heat pump",furn_pool_dosing:"Dosing unit",furn_pool_valve:"Ball valve",valve_filter:"Filter",valve_backwash:"Backwash",valve_rinse:"Rinse",valve_waste:"Waste",valve_recirculate:"Recirculate",valve_closed:"Closed",pro_feature_time_travel:"Time travel: a time slider replays up to 7 days in the house \u2013 lights, doors, windows, blinds, motion, heating, weather and the sun, with event markers. View only, nothing is switched",tt_chip:"Time travel",tt_hint:"Replay up to 7 days in the house (view only, nothing is switched)",tt_badge:"TIME TRAVEL",tt_live:"Live",tt_live_hint:"Back to the present",tt_play:"Play",tt_pause:"Pause",tt_prev:"Previous event",tt_next:"Next event",tt_speed:"Speed: 1 hour in {s}",tt_now:"now",tt_ago:"{d} ago",tt_since:"since {time}",tt_loading:"Loading history \u2026",tt_error:"History not loaded: {error}",tt_retry:"Retry",tt_no_recorder:"Without Home Assistant's recorder there is no history.",tt_restart:"Please restart Home Assistant \u2013 only then does it know time travel.",tt_locked:"Time travel is a Pro add-on.",tt_readonly:"Time travel: view only \u2013 nothing is switched",tt_ev_door:"{name} opened",tt_ev_garage:"{name} opened",tt_ev_lock:"{name} unlocked",tt_ev_alarm:"Alarm: {name}",tt_ev_smoke:"Smoke: {name}",tt_ev_outage:"Power outage",tt_ev_camera:"Camera detects motion: {name}",tt_ev_gas:"Gas: {name}",tt_ev_co:"Carbon monoxide: {name}",tt_ev_water:"Water: {name}",tt_ev_rain:"Window open in the rain: {name}",tt_ev_motion:"Motion at night: {name}",tt_ev_washer:"{name} done",tt_ev_robot_start:"{name} starts",tt_ev_robot_done:"{name} done",card_time_travel:'"Time travel" button',card_time_travel_hint:"A button at the bottom of the card replays the last hours and days (Pro: time travel).",card_room:"Start room",card_room_none:"None (floor or house)",card_walk:"Allow the walk",card_walk_hint:"The button for the walk through the house at eye height",card_tt_range:"Time travel starts",card_tt_range_24h:"24 hours ago",card_tt_range_7d:"a week ago",card_tt_speed:"Replay speed",card_tt_speed_day:"1 day in 6 s",car_charging:"Charging (power, state or switch)",car_climate:"Climate / preheating",car_away:"away",car_charging_short:"charging",car_lock_btn:"Lock",car_unlock_btn:"Unlock",car_unlock_confirm:"Really unlock the car?",car_climate_on:"Climate on",car_climate_off:"Climate off",car_charge_start:"Start charging",car_charge_stop:"Stop charging",car_no_controls:"No switchable entities found on the car (lock, climate, charge switch).",holo_media_playing:"playing",holo_media_paused:"paused",pro_locked:"This feature is a Pro add-on. After the purchase it appears under Extensions \u203A Shop connection and installs from there.",pro_shop:"To the shop",pack_missing_item:"Furniture of a removed pack",pack_error_bad_signature:"The pack was changed or its signature is invalid.",pack_error_unknown_publisher:"This pack is not from a known publisher.",pack_error_unsigned:"The pack is not signed.",pack_error_not_a_pack:"This is not a furniture pack file.",pack_error_invalid_content:"The pack contains invalid furniture: {detail}",pack_error_too_large:"The file is too large.",pack_error_needs_update:"This add-on needs a newer version of HomeStudio. Please update first (Settings \u203A System \u203A Updates), restart Home Assistant, then install again.",license_error_needs_update:"This add-on needs a newer version of HomeStudio. Please update first (Settings \u203A System \u203A Updates), restart Home Assistant, then install again.",hint_furniture:"Tap a room, then pick an item on the right \xB7 drag items, resize them by their corners",flows:"Power flow",flows_hint:"Show or hide glowing lines from the meter to the consumers",holo_title:"Solar & Energy",holo_live:"live",holo_pv_now:"PV now",holo_today:"Today",holo_peak:"Peak",holo_battery:"Battery",holo_grid:"Grid",holo_house:"House",holo_wallbox:"Wallbox",holo_autarky:"Self-sufficiency now",holo_house_now:"House now",furn_name:"Name (optional)",furn_mirror:"Mirror",furn_mirror_hint:"Swap left and right \u2013 the L-sofa the other way round, the cabinet with its door on the other side, the kitchen run mirrored.",furn_plant_card:"Show the plant card (hologram)",furn_plant_card_hint:"Energy Pro: every plant (an inverter with fields of its own) gets a glass card over its field \u2013 power, day curve, battery. Switch it off for this plant here.",furn_cable_to_grid:"Cable ends at the grid point",furn_cable_to_grid_hint:"Energy Pro: this inverter's cable runs to the grid point instead of the meter \u2013 for instance when the inverter and the grid connection are far from the house board.",flow_on:"on",flow_off:"off",hint_opening:"Tap a wall to add a door or window \u2013 choose its kind on the right afterwards",preset_door:"Door",preset_door_double:"Double door",preset_window:"Window",preset_window_double:"Double window",preset_terrace:"Terrace door",preset_terrace_double:"French doors",preset_garage:"Garage door",preset_front:"Front door",opening_style:"Style",sidelight_hinge:"Sidelight on the hinge side",sidelight_width:"Sidelight width (m)",style_auto:"Automatic ({style})",style_interior:"Room door",style_front:"Front door",style_front_glass:"Front door with glass",style_sidelight:"Front door with sidelight",style_sidelights:"Front door with two sidelights",style_glass:"Glass door",style_sliding:"Sliding door",style_passage:"Opening (no door)",style_standard:"Standard",style_bars:"With glazing bars",style_glass_wall:"Glass wall (fixed)",style_triangle:"Triangular window (fixed)",preset_glass_wall:"Glass wall",style_slide:"Sliding (one pane slides in front of the fixed one)",preset_terrace_slide:"Lift-and-slide door",preset_window_slide:"Sliding window",hint_measure:"Tap the starting point, then type the wall lengths with their direction on the right",dir_up:"Up",dir_down:"Down",dir_left:"Left",dir_right:"Right",hint_outdoor:"Drag to draw an outdoor area (lawn, terrace, pool \u2026)",outdoor_draw_type:"Draw:",outdoor_draw_type_hint:"What you draw next: lawn, terrace, path, pool \u2026 The type can still be changed in the form afterwards.",outdoor:"Outdoor area",out_lawn:"Lawn",out_terrace:"Terrace",out_path:"Path",out_driveway:"Driveway",out_bed:"Flower bed",out_hedge:"Hedge",out_fence:"Fence",out_wild:"Wild patch",out_pergola:"Pergola / frame",out_balcony:"Balcony",gate_kind_swing:"Garden gate (one leaf)",gate_kind_double:"Double gate (two leaves)",gate_kind_slide:"Sliding gate",slope_x:"right (+X)",slope_nx:"left (\u2212X)",slope_z:"down (+Z)",slope_nz:"up (\u2212Z)",roof:"Roof",roof_none:"No roof",roof_flat:"Flat roof",roof_gable:"Gable roof",roof_custom:"Roof sections (custom)",roof_sections:"Roof sections",roof_sections_hint:"Each roof section covers a rectangle of the house, e.g. the house, the barn or an extension \u2013 each with its own shape, ridge direction, eave height and pitch. Drag in the plan to draw a new one; tap selects it, dragging moves it, the corners resize it.",roof_sections_start:"Create roof sections from the rooms",roof_sections_regen:"Create again from the rooms",roof_sections_off:"Back to one roof",roof_regen_confirm:"Replace all roof sections with a new proposal from the rooms?",roof_section:"Roof section",roof_section_hint:"Heights count from the ground. A side with a lower eave reaches further down (catslide); pent roofs rise from the first side.",roof_shape_gable:"Gable",roof_shape_hip:"Hip",roof_shape_pent:"Pent",roof_shape_flat:"Flat",roof_shape_halfhip:"Half-hip",roof_shape_pyramid:"Pyramid",roof_shape_mansard:"Mansard",roof_shape_parapet:"Parapet",roof_shape:"Shape",roof_axis_x:"Ridge \u2194",roof_axis_z:"Ridge \u2195",roof_eave:"Eave (m)",roof_pitch_short:"Pitch (\xB0)",roof_pitch_upper:"Upper roof pitch (\xB0)",roof_height:"Height (m)",roof_base:"Top of walls (m)",roof_on_floor:"Sits on floor",roof_on_floor_hint:"Puts the section on this floor's wall tops; base and eaves move along. In the 3D view the roof belongs to this floor.",roof_base_hint:"Below the ceiling height of the floor underneath, that floor's walls end under the roof: knee walls at the eaves, gables up to the ridge, inner walls cut by the slope. Dashed lines in the plan show where 1.5 m and 2 m of headroom remain.",roof_ridge_height:"Ridge height",roof_side_top:"top",roof_side_bottom:"bottom",roof_side_left:"left",roof_side_right:"right",roof_end:"End",roof_end_auto:"as the shape",roof_end_gable:"Gable",roof_end_hint:"How the ridge ends at this end: a gable (an upright wall), a hip or a half-hip \u2013 a hip at one end only, for example.",roof_swap:"Swap sides",roof_turn:"Turn",roof_turn_hint:"Turns this roof part in the plan (clockwise), e.g. for a wing at an angle. Dormers and cross gables on it turn along. 0\xB0 = as before.",roof_open:"Canopy (posts instead of walls, see-through)",roof_open_short:"Canopy",roof_dormer:"Dormer",roof_dormer_hint:"A dormer on this side of the roof: 2 m wide, its front at the eave wall, eaves 1.4 m above the roof's eave, gable roof. Then move it and change its width and heights like any section; the main slope opens under it and the attic wall rises up to the dormer \u2013 a window fits there.",roof_outline:"Take the floor's outline",roof_outline_hint:"A flat roof as a free shape: takes the outline of the shown floor's rooms (L- or Z-shaped too) as one surface without seams. The corners can be dragged afterwards.",roof_points_hint:"Free shape: drag the corners in the plan. Back to the rectangle drops the shape.",roof_rect:"Back to the rectangle",roof_open_hint:"For a terrace roof or a carport: posts and beams carry the roof instead of walls, and it is see-through. Where the canopy meets the house wall, it rests on the wall.",roof_swap_hint:"Turns the roof round: the two sides swap eave and pitch, a pent roof rises the other way.",roof_pitch:"Roof pitch (\xB0)",roof_overhang:"Roof overhang (m)",roof_overhang_sides:"Overhang per side",roof_overhang_sides_hint:"Set the roof overhang for each side yourself. Off: automatic \u2013 no overhang where the section meets a taller part of the house.",roof_ridge:"Ridge",roof_ridge_long:"Along the long side",roof_ridge_short:"Along the short side (e.g. terraced house)",device:"Device",lamp_mount:"Lamp",lamp_ceiling:"Ceiling light",lamp_floor:"Floor lamp",lamp_table:"Table lamp",lamp_wall:"Wall light",marker_height:"Marker height (m)",height_auto:"Automatic height",panel_more:"More devices of the area ({n})",panel_less:"Show less",fps:"FPS",controls_side:"Where the floor pictures, star, search and eye sit",controls_left:"Controls on the left",controls_right:"Controls on the right",keep_view:"Keep view",angle_lock:"3D lock",angle_lock_hint:"The angle stays fixed: a drag moves the view, zooming still works \u2013 nobody turns the house by accident.",keep_view_hint:"Switching between the house and the floors keeps the camera where it is \u2013 only its height follows.",fps_title:"Performance display (frames per second)",hint_garage:"Tap a wall to add a garage door",opening_garage:"Garage door",hint_door:"Tap a wall to add a door",hint_window:"Tap a wall to add a window",opening_door:"Door",opening_window:"Window",opening_type:"Type",opening_position:"Centre from corner (m)",sill:"Sill height (m)",surround_err_busy:"The map servers are busy right now. Please try again in a few minutes.",surround_err_empty:"The map has no houses or streets for this place yet.",sill_board_auto:"automatic",sill_board_none:"none",sill_board_inside:"inside only",sill_board_outside:"outside only",opening_height:"Height (m)",blind_side:"Blind sits",sensor_kind_contact:"Window contact (open/closed)",sensor_kind_handle:"Handle sensor (open/tilted/closed)",sensor_kind_contact_tilt:"Contact + tilt sensor",handle_main:"Handle sensor main leaf",entity_auto:"Automatic ({name})",opening_hint:`Sensor type: window contact (reports open/closed), handle sensor (reports open, tilted and closed \u2013 e.g. a Homematic window handle) or contact + tilt sensor (a second sensor that only reports tilted). Automatic uses the blinds and contacts of the room's area. Position sensor: an entity reporting the blind's position while it moves (e.g. a Homematic "level", 0\u2013100 % or 0\u20131, open = high) \u2013 the blind then moves live in 3D.`,furniture:"Furniture",lib_room_living:"Living",lib_room_dining:"Dining",lib_room_kitchen:"Kitchen",lib_room_bedroom:"Bedroom",lib_room_kids:"Kids",lib_room_bath:"Bathroom",lib_room_office:"Office",lib_room_hall:"Hall",lib_room_utility:"Utility",lib_room_garage:"Garage",lib_room_garden:"Garden",lib_room_hobby:"Hobby & fitness",lib_kind_sofa:"Sofas",lib_kind_seating:"Seating",lib_kind_table:"Tables",lib_kind_storage:"Cabinets & shelves",lib_kind_bed:"Beds",lib_kind_kitchen:"Kitchen",lib_kind_appliance:"Appliances",lib_kind_bath:"Bathroom",lib_kind_lamp:"Lights",lib_kind_media:"TV & audio",lib_kind_office:"Office",lib_kind_tech:"Tech & smart home",lib_kind_heating:"Heating & climate",lib_kind_energy:"Energy",lib_kind_household:"Household",lib_kind_deco:"Decoration",lib_kind_plant:"Plants",lib_kind_outdoor:"Garden & outdoors",lib_kind_kids:"Kids",lib_kind_sport:"Fitness",lib_kind_pets:"Pets",lib_kind_vehicle:"Vehicles",lib_kind_stairs:"Stairs & railings",lib_kind_architecture:"Architecture",rotation:"Rotation (\xB0)",furn_sofa:"Sofa",furn_sofa_l:"Corner sofa (L-shaped)",furn_sofa_u:"U-shaped sofa",furn_armchair:"Armchair",furn_table:"Table",furn_chair:"Chair",furn_bed:"Bed",furn_nightstand:"Nightstand",furn_wardrobe:"Wardrobe",furn_shelf:"Shelf",furn_kitchen:"Kitchen unit",furn_worktop:"Worktop",furn_fridge:"Fridge",furn_fridge_smart:"Smart fridge (side by side)",furn_door_left:"Door sensor left (freezer side)",furn_door_right:"Door sensor right (fridge side)",furn_stove:"Stove",furn_sink:"Sink",furn_bathtub:"Bathtub",furn_shower:"Shower",furn_wc:"WC",furn_washbasin:"Washbasin",furn_desk:"Desk",furn_tv_board:"TV board",furn_plant:"Plant",furn_rug:"Rug",furn_stairs:"Stairs",furn_stairs_u:"U-stair with landing",furn_piano:"Upright piano",furn_grand_piano:"Grand piano",furn_piano_bench:"Piano bench",furn_garden_planter:"Raised planter",furn_garden_bench:"Garden bench",furn_garden_tree:"Large deciduous tree",furn_garden_conifer:"Large conifer",furn_garden_cypress:"Italian cypress",furn_garden_pine:"Umbrella pine",furn_stairs_l:"L-stair with landing",furn_stairs_spiral:"Spiral staircase",furn_stairs_floating:"Floating staircase",furn_stairs_steel:"Steel and timber staircase",furn_lamp_outdoor_updown:"Outdoor up-down light",furn_lamp_outdoor_lantern:"Outdoor lantern",furn_lamp_outdoor_flood:"Outdoor floodlight",furn_lamp_path_square:"Square path light",furn_stairwell:"Floor opening",hint_wall:"Drag to draw a single wall (partition, half wall) \xB7 Shift keeps it straight \xB7 Alt without snapping",wall_heights:"Wall heights",style_group_custom:"Own styles",style_new:"Make an own style from it",style_own_suffix:"(own)",style_delete:"Delete style",style_name:"Name",style_builtin_hint:"A ready style. To adjust it, \u201CMake an own style from it\u201D \u2013 then every setting is there, and your style is in every style list.",style_show_beside:"Show in \u201C3D beside\u201D",style_natural:"Real materials (wood, tiles, wall colours)",style_dark:"Dark style \u2013 lines glow",style_line:"Lines",style_surface_dark:"Surfaces dark",style_surface_light:"Surfaces light",style_hue:"Share of colour",style_lift:"Base brightness",style_contrast:"Contrast",style_signal:"Active devices in colour",style_sun:"Light by direction",style_ao:"Room corners",style_shadows:"Contact shadows under furniture",style_floors:"Floor structure",style_cut:"Dark cut edges",style_dim:"Evening mood",style_bg_top:"Background top",style_bg_bottom:"Background bottom",style_times:"Times of day (house plan)",wall_exterior_short:"exterior wall",hint_hole:"Drag to draw a floor opening (stairwell, gallery)",hint_roof:"Drag to draw a roof section \xB7 tap selects \xB7 drag moves \xB7 corners resize",hint_energy:"Tap a solar field to select it \xB7 drag to move it, also onto another roof face \xB7 new fields with + Solar field on the right",furn_parking:"Parking spot",furn_group_vehicles:"Parking",furn_lamp_ceiling:"Ceiling light",furn_lamp_downlight:"Downlight",furn_lamp_spot:"Surface spot",furn_lamp_panel:"LED panel",furn_lamp_uplight:"Floor uplight",furn_lamp_bollard:"Path light",furn_lamp_garden:"Garden spot",furn_radiator:"Radiator",furn_robot_vacuum:"Robot vacuum",furn_entity_vacuum:"Robot vacuum",furn_robot_room:"Current room (sensor)",furn_lamp_pendant:"Pendant light",furn_lamp_floor:"Floor lamp",furn_lamp_table:"Table lamp",furn_lamp_wall:"Wall light",furn_led_strip:"LED strip",furn_group_lights:"Lights",furn_entity_light:"Light or switch",furn_color_entity:"Colour and brightness from (optional)",furn_color_entity_hint:"For lights that a relay (Shelly, switch actuator) turns on and off while the bulb itself knows its colour and brightness: on/off comes from the switch above, colour and brightness from this entity.",furn_entity_climate:"Heating (thermostat)",lamp_hint:"Tap the lamp in 3D to switch it, long press for the quick menu. Switches work too (e.g. a relay for the ceiling light) \u2013 the lamp shines while it is on. Table lamps stand on the furniture below them.",lamp_hint_pendant:"Height = drop below the ceiling. Tap in 3D to switch, long press for details.",theme:"Look",version_hint:"Installed version of HomeStudio \u2013 the frontend; the integration in Home Assistant reports {backend}",accent:"Accent colour",accent_hint:"An accent colour of your own: lines and glowing edges in the neon look, buttons and pins \u2013 \u21BA brings the neon cyan back",accent_reset:"Back to cyan",theme_neon:"Neon",theme_blueprint:"Blueprint",theme_day:"Day",theme_auto:"Auto (Day/Neon by the sun)",style:"Style",style_neon:"Neon",style_blueprint:"Blueprint",style_day:"Day",style_focus:"Night / Focus",style_synth:"Synthwave",style_cozy:"Homely",style_evening:"Homely evening",style_winter:"Winter evening",style_model:"Architect's model",style_pastel:"Pastel",style_warm:"Warm / Wood & paper",style_house:"House plan (day / evening / night)",style_group_neon:"Neon & classic",style_group_homely:"Homely \u2013 real materials",style_group_designed:"Designed",style_group_auto:"Automatic",style_set:"Style \u201C{name}\u201D is on.",style_reset:"Style back to the setting.",style_none:"\u2013 none \u2013",style_day_label:"By day",style_evening_label:"In the evening",style_night_label:"At night",style_switch:"Switch",style_switch_sun:"by the sun",style_switch_time:"by the clock",style_morning_at:"Day from",style_evening_at:"Evening from",style_night_at:"Night from",style_switch_hint:"By the sun: day while the sun is up, then evening until \u201CNight from\u201D. By the clock: the three times.",style_entity:"Style from a helper entity",style_entity_hint:"An input_select or input_text whose state names a style (e.g. \u201CHomely\u201D). While it names one, that style applies \u2013 automations can switch it.",theme_evening:"Style in the evening",theme_night:"Style at night",theme_schedule_hint:"Empty = the same style all day. It switches as set in the house plan (by the sun or the clock).",persons:"People",locate:"Locating",persons_figure:"Figure",persons_pin:"Pin",persons_off:"off",furnish:"Furnish",mount_height:"Height above the floor (m)",size_w:"Width (m)",size_d:"Depth (m)",size_h:"Height (m)",furnish_hint:"Drag furniture, lamps and devices \xB7 furniture snaps to walls \xB7 tap one to turn it, set its height and mount",done:"Done",heatmap:"Heatmap",heat_off:"Normal",heat_short_temperature:"Temp.",heat_short_humidity:"Humidity",heat_short_co2:"CO\u2082",heat_short_values:"Values",heat_temperature:"Temperature",heat_humidity:"Humidity",heat_co2:"CO\u2082",heat_values:"Values at the room names",heat_none_found:"No matching sensors in the rooms' areas.",markers:"Markers",markers_none:"None",markers_important:"Important",markers_all:"All",markers_room:"In the room",pin_size:"Symbol size",pin_size_small:"Small",pin_size_normal:"Normal",pin_size_large:"Large",furn_stool:"Stool",furn_coffee_table:"Coffee table",furn_tv_wall:"TV (wall)",furn_ac_unit:"Air conditioner (wall)",furn_awning:"Awning",furn_group_outdoor:"Terrace & balcony",bin_out:"Put out (helper)",bin_out_done:"put out \u2713",bin_out_mark:"Mark as put out",bin_next_only:"Label only the next pickup",bin_days:"Show tags only \u2026 days before",hh_service2:"{name}: {what} due",bin_none:"No pickup in sight",hh_title:"Today in the household",heat_sensor:"Heating (sensor)",heat_sensor_hint:'When the thermostat does not say whether it heats (Tuya valves report a "work state"), pick that sensor here: on/opened/heating or an opening above 0 % makes the radiator glow.',door_lock_btn:"Lock",door_unlock_btn:"Unlock",door_lock_confirm:"Really lock {name}?",door_unlock_confirm:"Really unlock {name}?",clock:"Clock",clock_off:"Off",clock_tl:"\u2196 clock",clock_tr:"\u2197 clock",clock_bl:"\u2199 clock",clock_br:"\u2198 clock",hh_left:"{t} left",hh_done:"Done!",hh_finished:"{name} is done",hh_thirsty:"Thirsty",hh_plant:"{name} needs water",hh_service:"{name}: service due",hh_fridge_open:"{name} is open",alert_fridge_door:"Fridge open: {name}",alert_short_fridge_door:"Fridge open",card_household:"Today in the household",card_household_hint:"Household Pro: glass card with bins, post, finished appliances, thirsty plants and service due",furn_waste_bin:"Waste bin",furn_mailbox:"Mailbox",furn_neon_sign:"Neon sign",sign_color:"Colour of the tubes",furn_wifi_ap:"Wi-Fi access point",furn_water_heater:"Water heater",wifi_ap_std:"On the ceiling",wifi_ap_wall:"On the wall",water_heater_std:"Standing tank",water_heater_wall:"Slim tank on the wall",ap_clients:"{n} clients",ap_offline:"Offline",pin_standby:"Standby",furn_lamp_fan:"Ceiling fan with light",furn_wall_switch:"Light switch",furn_wall_socket:"Socket",furn_group_switches:"Home technology",wv_cat_switches:"Switches",furn_group_household:"Household",bin_shape_bin120:"Wheelie bin 120 l",bin_shape_bin240:"Wheelie bin 240 l",bin_shape_bin1100:"Container 1100 l",bin_shape_multi:"Multi-compartment bin",bin_shape_bag:"Bag",bin_shape_caddy:"Caddy / pail",bin_shape_underground:"Underground container",bin_kind:"Waste",bin_kind_rest:"General waste",bin_kind_bio:"Food / organic",bin_kind_paper:"Paper",bin_kind_plastic:"Packaging / plastic",bin_kind_glass:"Glass",bin_kind_garden:"Garden waste",bin_kind_recycling:"Recycling",bin_kind_other:"Other",bin_color:"Colour",bin_lid:"Lid",bin_source:"Waste calendar or sensor",bin_match:"Word in the calendar (empty: by its waste)",bin_today:"Today",bin_tomorrow:"Tomorrow",bin_in_days:"in {n} days",mailbox_shape_wall:"Wall mailbox",mailbox_shape_pole:"Mailbox on a post (with flag)",mailbox_shape_pillar:"Post box with newspaper holder",mailbox_shape_parcel:"Parcel box",mailbox_shape_bank:"Mailbox bank",mailbox_door:"Sensor of the emptying door (optional)",mailbox_post:"Post",pro_feature_household:'Household Pro: bins glow the evening before their pickup (waste calendar or sensor), the mailbox while post is in it, plants when thirsty; washer, dryer and dishwasher show their time left and "Done!"; filters and consumables due glow yellow; open fridge doors warn; glass card "Today in the household"; plus the smart fridge (side-by-side, doors with sensors)',pro_name_frames:"Digital Picture Frames",pro_feature_frames:"Digital Picture Frames: frames on the wall show a slideshow, the calendar, a pin board, lists or a camera picture \u2013 a tap opens it large",curtain_side_both:"both sides",curtain_side_left:"left (seen from the front)",curtain_side_right:"right (seen from the front)",awning_pitch:"Fall (\xB0)",awning_valance:"Valance (fabric edge at the front)",awning_kind_arm:"Folding-arm awning (terrace)",awning_kind_drop:"Drop-arm awning (balcony, window)",awning_kind_vertical:"Vertical screen / ZIP (window, balcony)",awning_kind_pergola:"Pergola / conservatory awning",awning_kind_side:"Side awning (privacy screen)",awning_kind_arm_hint:"The classic over a terrace: folding arms push the fabric out with a slight fall. Depth = projection.",awning_kind_drop_hint:"The arms swing out and down from the wall, the fabric stretches at a slant in front. Depth = arm length, fall = how far the arms go below the horizontal.",awning_kind_vertical_hint:"The fabric runs straight down in side rails to the floor \u2013 in front of a window, a balcony railing or the front of a pergola. Height above the floor = the box's underside.",awning_kind_pergola_hint:"A fixed frame with posts at the front; the fabric runs out on top of its rails. Depth = to the posts, fall = the roof's slope.",awning_kind_side_hint:"A post with the rolled fabric on the left, the fabric pulls out sideways to the right up to the other post. Width = how far it pulls out, height above the floor = the fabric's height.",furn_glow_color:"Fixed colour in 3D",furn_glow_color_hint:"The lamp always glows in this colour in the plan, whatever colour the light reports \u2013 on/off and brightness still come from the light.",furn_only_color:"Glow only while the light shows this colour",furn_only_color_pick:"Colour",furn_only_color_hint:`The lamp only glows while the light shows about this colour \u2013 e.g. yellow for "water" at the washbasin. The same light's other colours stay dark here.`,furn_run_w:"Running from (watts)",furn_run_w_hint:"From how many watts at the power sensor the appliance counts as running and glows (empty: 10 W). For appliances behind a smart plug that draw a few watts on standby, e.g. 100.",furn_sideboard:"Sideboard",furn_table_round:"Round table",furn_bench:"Bench",furn_corner_bench:"Corner bench",furn_bar_stool:"Bar stool",furn_kitchen_wall:"Wall cabinet",furn_kitchen_tall:"Tall unit with oven",furn_island:"Kitchen island",furn_dishwasher:"Dishwasher",furn_bunk_bed:"Bunk bed",furn_dresser:"Chest of drawers",furn_washer:"Washing machine",furn_dryer:"Dryer",furn_office_chair:"Office chair",furn_tall_cabinet:"Tall cabinet",furn_coat_rack:"Coat rack",furn_group_living:"Living",furn_group_dining:"Dining",furn_group_energy:"Energy & solar",solar_pro_soon:"coming soon",wallbox_charging:"charging",wallbox_plugged:"plugged in",furn_soc:"State of charge (%)",furn_export:"Export power (W, separate sensor, optional)",furn_export_hint:"If your meter reports import and export in two sensors (e.g. Growatt, Tibber Pulse), take the import sensor as power above and the export sensor here. A signed sensor does not need this.",furn_charge:"Charging power (W, separate sensor, optional)",furn_charge_hint:"If your battery reports charging and discharging in two sensors (e.g. Anker Solix), take the discharging sensor as power above and the charging sensor here. A signed sensor does not need this.",furn_wallbox_status:"Status (charging, plugged in)",roof_only_note:"\u{1F3E0} Roof: only roof sections and roof windows can be moved here; rooms and furniture are locked.",roof_windows:"Roof windows",roof_window:"Roof window",roof_windows_hint:"Roof windows lie in the roof face, with a blind and contacts like windows. Drag them in the plan, also onto another roof face.",roof_window_tilt:"Tilt contact",roof_window_name:"Name (optional)",roof_window_motor:"Window motor (cover, optional)",roof_window_float:"Show over the room without the roof",roof_window_float_hint:"When the roof fades out as you zoom in on a floor or a room, the window stays where it is over the room \u2013 open, tilted, with its blind. This works over rooms of the floor the roof sits on; where the slope reaches down over a lower floor, the windows stay in the roof. Off: it shows in the roof only.",roof_window_motor_hint:"A window motor (Velux, Roto, Fakro) reports its position as a cover: the sash opens in 3D as far as the motor stands. A contact or tilt contact still works without a motor.",roof_window_hint:"Open, the sash swings out, hinged at the top; tilted, a little; and the frame glows warm; the blind comes down over the glass from the top. In a roof section the window cuts a hole into the slope, so the attic looks out through it.",solar_align_left:"Left",solar_align_center:"Centre",solar_align_right:"Right",compass_n:"north",compass_ne:"north-east",compass_e:"east",compass_se:"south-east",compass_s:"south",compass_sw:"south-west",compass_w:"west",compass_nw:"north-west",furn_meter:"Electricity meter",furn_grid_point:"Grid connection",furn_model:"Model",inverter_std:"Standard (wall unit with display)",inverter_slim:"Slim and tall (light strip)",inverter_hybrid:"Hybrid (round dial, fans)",battery_std:"Tower (stacked modules)",battery_wall:"Wall battery (flat, hanging)",battery_cube:"Compact (balcony battery)",furn_inverter:"Solar inverter",furn_home_battery:"Home battery",furn_wallbox:"Wallbox",furn_group_kitchen:"Kitchen",furn_group_sleeping:"Sleeping",furn_group_bath:"Bath & laundry",furn_group_work:"Work & other",furn_entity:"Device (switch, plug \u2026)",furn_state_entity:"State from (optional)",furn_state_entity2:"Second state (the other half)",furn_state_split:"Halves",furn_state_left_right:"Left / right",furn_state_top_bottom:"Bottom / top (bunk bed)",furn_state_hint:"The item glows while the entity reports on, occupied or home \u2013 a bed with an occupancy mat, an armchair, the sauna. Two entities light the halves: left and right, bottom and top for a bunk bed.",furn_entity_tv:"TV (media player or smart plug)",fix:"Fix",lock_plan:"\u{1F512} Floor plan",start_view:"Start view",start_view_hint:"The 3D view, the card and the kiosk open the house with this view, e.g. from the garden side. Turn, zoom and move the house in the 3D pane on the right until it fits, then remember it.",start_view_card:"If a card should open with a different view, put this line into its YAML configuration.",start_view_set:"Remember the current 3D view as the start",start_view_reset:"Default",start_view_saved:"An own start view is saved.",climate:"Room climate",opening_mark:"Highlight in 3D",opening_mark_open:"When open",opening_mark_closed:"When closed (e.g. WC)",opening_mark_hint:"A highlighted window or door glows warm. \u201CWhen closed\u201D needs a contact; without a sensor nothing is highlighted.",marker_show_always:"Always show",marker_show_active:"Only while active",marker_show_no_power:"Without watts",marker_show_never:"Hide",card_marker_names:"Own names at the markers",card_marker_names_hint:"Every device with an own name shows it small under its marker \u2013 three thermometers in the garden stay apart.",card_view_only:"View only",card_view_only_hint:"The card shows everything but switches nothing: a touch on a wall tablet cannot turn anything on or off by accident.",furn_power:"Power sensor (W)",furn_meter_reading:"Meter reading (m\xB3 or litres)",furn_holo:"Hologram over the device (Energy Pro)",furn_holo_hint:"A glass card over the device with its power now, today's consumption and the day curve \u2013 in the house and the floor view. Needs a power sensor.",holo_dev_now:"now",furn_links_hint:"With a power sensor the item shows its watts and gets an energy cable.",furn_links_hint_tv:"The screen glows while the TV is on, in the colour of the app (Netflix, YouTube \u2026); the label shows the app or title.",floor_lights:"{n} lights on",now_title:"What's going on?",now_open_one:"1 window or door open",now_open:"{n} windows and doors open",now_tilted:"tilted",now_unlocked_one:"1 door not locked",now_unlocked:"{n} doors not locked",now_home:"At home",now_away:"Away",now_nobody:"Nobody at home",now_lights_one:"1 light on",now_lights:"{n} lights on",now_battery:"Battery",now_car_away:"away",now_calm:"All is well",now_calm_away:"You are away \u2013 all is well at home",now_calm_detail:"No warning, nothing open, nothing to do.",now_try:"New for phones: \u201CWhat's going on?\u201D \u2013 your home at a glance.",now_try_yes:"Try it",now_try_no:"No thanks",now_lights_off:"All off",now_lock:"Lock",now_check:"House check",now_check_hint:"Before leaving or going to bed: look at everything open or switched on, one after another, and switch it off.",now_next:"Next",now_done:"Done",now_check_done:"House check done",now_check_nothing:"All shut, all off.",now_window_hint:"shut it by hand",now_all_lights_off:"All {n} lights off",nav_now:"Now",nav_rooms:"Rooms",nav_covers:"Blinds",nav_more:"More",nav_whole_floor:"Whole floor",nav_all_up:"All up",nav_all_down:"All down",nav_house:"Whole house",nav_solo:"Room on its own",nav_solo_hint:"A room you jump into stands alone in the picture, without the rest of the house.",nav_off:"Phone view off",now_setting:"Phone view",now_setting_hint:"The house without its header, and a bar at the bottom: Now (what is going on, with \u201CAll off\u201D and the house check), the rooms by floor, the blinds and More.",floor_open:"{n} open",floor_persons:"{n} people",energy_consumption:"Consumption",energy_grid_import:"Grid import",energy_grid_export:"Export",energy_solar:"Solar",energy_battery:"Battery",energy_tariff:"Tariff",energy:"Energy",holo_gas:"Gas",holo_water:"Water",holo_today_short:"today",tool_meter:"Meter",hint_meter:"Tap the spot of the meter",presence:"Presence"},Gc=["fr","es","nl","it","hu","da","sv","nb","nn","fi","cs","pl","ro","sl","sk","zh","pt","tr"],ro=new Map,os=new Map;function ii(o){let e=(o??navigator.language).toLowerCase(),n=e.startsWith("no")?"nb":e.slice(0,2);return Gc.includes(n)?n:null}function Xt(o){let e=ii(o);return!e||ro.has(e)}function so(o){let e=ii(o);if(!e||ro.has(e))return Promise.resolve();let n=os.get(e);if(!n){let t=new URL(`./lang/${e}.json?v=6db3657b7cda`,import.meta.url).href;n=fetch(t).then(i=>i.ok?i.json():{}).then(i=>{ro.set(e,i&&typeof i=="object"?i:{})}).catch(()=>{ro.set(e,{})}).finally(()=>os.delete(e)),os.set(e,n)}return n}var _n={de:{},en:{}};function Xf(o,e){Object.assign(_n.de,o),Object.assign(_n.en,e)}function T(o,e,n={}){let t=o?.language??navigator.language,i=t.startsWith("de")?null:ii(t),r=Yf,s=Qf,a=i?ro.get(i):void 0,c=(t.startsWith("de")?r[e]??_n.de[e]:a?a[e]:s[e]??_n.en[e])??s[e]??_n.en[e]??r[e]??_n.de[e]??e;for(let[d,u]of Object.entries(n))c=c.replace(`{${d}}`,String(u));return c}function ie(o,e,n=2,t=0){return e.toLocaleString(o?.language??void 0,{maximumFractionDigits:n,minimumFractionDigits:t})}var Jf={light:"light",switch:"switch",input_boolean:"switch",fan:"fan",cover:"cover",climate:"climate",media_player:"media",lock:"lock",sensor:"sensor",binary_sensor:"binary",camera:"camera",scene:"scene",script:"script"},eg=new Set(["temperature","humidity","power","carbon_dioxide","energy","gas","water","volume","volume_storage","volume_flow_rate","illuminance","pressure","atmospheric_pressure","pm1","pm25","pm10","volatile_organic_compounds","volatile_organic_compounds_parts","carbon_monoxide","nitrogen_dioxide","moisture","sound_pressure","ph","conductivity"]),tg=new Set(["m\xB3","m3","L","l","kWh","Wh","MWh","lx","mV","mg/L","mg/l","ppm","\xB5S/cm","\u03BCS/cm","mS/cm"]),ng=new Set(["door","window","opening","garage_door","motion","occupancy","presence","smoke","moisture","gas","carbon_monoxide"]),ri=["light","cover","climate","media","switch","fan","lock","binary","sensor","camera","scene","script"],td=new Set(["light","switch","fan"]);function nd(o){return o.slice(0,o.indexOf("."))}function V(o){return Jf[nd(o)]??null}function jc(o){return o!==null&&o!=="scene"&&o!=="script"}var og=new Set(["shutter","garage","gate","door","curtain","awning","window","shade"]);function si(o){return!o||!(((o.attributes.supported_features??0)|0)&48)?!1:typeof o.attributes.current_tilt_position=="number"||!og.has(String(o.attributes.device_class??""))}function ss(o,e){let n=(o?.attributes.supported_features??0)|0;return n!==0&&!(n&3)&&(n&176)!==0?e==="stop"?{service:"stop_cover_tilt",data:{}}:n&(e==="open"?16:32)?{service:e==="open"?"open_cover_tilt":"close_cover_tilt",data:{}}:{service:"set_cover_tilt_position",data:{tilt_position:e==="open"?100:0}}:{service:e==="open"?"open_cover":e==="close"?"close_cover":"stop_cover",data:{}}}function ai(o,e,n){let t=new Map;for(let i of e){let r=ss(o.states[i],n),s=`${r.service}|${JSON.stringify(r.data)}`,a=t.get(s)??{...r,ids:[]};a.ids.push(i),t.set(s,a)}return[...t.values()].map(i=>({service:i.service,data:{...i.data,entity_id:i.ids}}))}function ig(o,e){let n=new Set,t=e;for(;t&&!n.has(t);){n.add(t);let i=o.devices?.[t];if(!i)return null;if(i.area_id)return i.area_id;t=i.parent_device_id}return null}function He(o,e){let n=o.entities?.[e];return n?n.area_id?n.area_id:ig(o,n.device_id):null}function li(o,e){let n=o.entities?.[e];return!!n&&(!!n.hidden||!!n.hidden_by||!!n.disabled_by)}function qc(o,e){let n=V(e);if(!n)return!1;let t=o.entities?.[e];if(li(o,e)||t?.entity_category)return!1;let i=o.states[e];if(!i)return!1;let r=i.attributes.device_class,s=String(i.attributes.unit_of_measurement??"");return n==="sensor"?r?eg.has(r)||r==="voltage"&&s==="mV":tg.has(s):n==="binary"?r?ng.has(r):!!t?.area_id:!0}var rg=new Set(["battery","signal_strength","timestamp","date","duration","data_rate","data_size","frequency","enum"]);function Zc(o,e){if(V(e)!=="sensor")return!1;let n=o.entities?.[e];if(li(o,e)||n?.entity_category)return!1;let t=o.states[e];return!t||!t.attributes.unit_of_measurement||rg.has(String(t.attributes.device_class??""))?!1:Number.isFinite(Number(t.state))||Q(t)}var rs=null;function lo(o){let e=rs;if(e&&e.entities===o.entities&&e.devices===o.devices&&(e.states===o.states||(e.states=o.states,Object.keys(o.states).length===e.stateCount)))return e;let n=new Map,t=new Map,i=[],r=new Map,s=new Map;for(let l of Object.keys(o.entities??{})){let c=o.entities[l],d=c.device_id;d&&c.area_id&&(s.get(d)??s.set(d,new Set).get(d)).add(c.area_id),d&&fs(o,l)&&(t.get(d)??t.set(d,[]).get(d)).push(l),d&&!li(o,l)&&!c.entity_category&&(r.get(d)??r.set(d,new Set).get(d)).add(nd(l));let u=qc(o,l),h=He(o,l);if(!h){(u||Zc(o,l))&&jc(V(l))&&i.push(l);continue}u&&(n.get(h)??n.set(h,[]).get(h)).push(l)}if(o.entities)for(let l of Object.keys(o.states))o.entities[l]||(qc(o,l)||Zc(o,l))&&jc(V(l))&&i.push(l);i.sort((l,c)=>ri.indexOf(V(l))-ri.indexOf(V(c))||G(o,l).localeCompare(G(o,c)));for(let[l,c]of n){let d=o.areas?.[l]?.name;c.sort((u,h)=>{let p=ri.indexOf(V(u)),b=ri.indexOf(V(h));return p-b||G(o,u,d).localeCompare(G(o,h,d))})}let a=new Set([...s].filter(([,l])=>l.size>1).map(([l])=>l));return rs={entities:o.entities,devices:o.devices,states:o.states,stateCount:Object.keys(o.states).length,areas:n,power:t,unassigned:i,domains:r,hubs:a},rs}function ye(o,e){return!e||!o.entities?[]:lo(o).areas.get(e)??[]}var sg={temperature:"temperature",humidity:"humidity",co2:"carbon_dioxide"},ag=new Set(["climate","water_heater","switch","button","camera","media_player","vacuum","light","fan","lawn_mower"]),lg=/((^|[^a-z])soll|set[ _-]?point|target|ziel[ _-]?temp|vorlauf|r(ü|ue)cklauf|flow|return|d(ü|ue)se|nozzle|hotend|extruder|druckbett|heatbed|(^|[^a-z])bed($|[^a-z])|chamber|cpu|gpu|chip|soc|akku|batter|wasser|water|kessel|boiler|au(ß|ss)en|outdoor|outside|abgas|exhaust|sole|brine|verdampfer|kondensat|verdichter|compressor|motor|k(ü|ue)hl|freezer|fridge|gefrier)/i;function od(o,e){let n=o.entities?.[e]?.device_id,t=n&&!lo(o).hubs.has(n)?lo(o).domains.get(n):void 0;return t&&[...t].some(i=>ag.has(i))?!1:!lg.test(`${e} ${o.states[e]?.attributes.friendly_name??""}`)}function id(o,e,n,t){if(e.startsWith("climate.")||t.has(e))return!0;if(!n||!e.startsWith("sensor."))return!1;let i=o.states[e]?.attributes;return!!i&&(i.device_class==="temperature"||/^°[CF]$/.test(String(i.unit_of_measurement)))&&od(o,e)}function as(o,e,n,t){let i=n.climate?.[t];if(i==="none")return[];if(i)return o.states[i]?[i]:[];let r=sg[t],s=(p,b)=>U([p,b],n.points),a=e?.placements.filter(p=>p.entity_id.startsWith("sensor."))??[],l=a.filter(p=>s(p.x,p.z)).map(p=>p.entity_id),c=new Set(a.filter(p=>!s(p.x,p.z)).map(p=>p.entity_id)),d=[...new Set([...ye(o,n.area_id).filter(p=>!c.has(p)),...l])],u=d.filter(p=>p.startsWith("sensor.")&&o.states[p]?.attributes.device_class===r&&(n.outdoor||od(o,p)));if(u.length)return u;let h=rd[t];return h?d.filter(p=>p.startsWith("climate.")&&typeof o.states[p]?.attributes[h]=="number"):[]}var rd={temperature:"current_temperature",humidity:"current_humidity"};function cg(o,e,n){let t=o.states[e];if(e.startsWith("climate.")){let r=rd[n],s=r?Number(t?.attributes[r]):Number.NaN;return n==="temperature"?Yc(s,Ne(o)):s}let i=Number(t?.state);return n==="temperature"?Yc(i,t?.attributes.unit_of_measurement):i}function Ne(o){return o.config?.unit_system?.temperature==="\xB0F"?"\xB0F":"\xB0C"}function Yc(o,e){return e==="\xB0F"?(o-32)*5/9:e==="K"?o-273.15:o}function xt(o,e){return Ne(o)==="\xB0F"?e*9/5+32:e}function We(o,e,n,t){let i=as(o,e,n,t).map(r=>cg(o,r,t)).filter(r=>Number.isFinite(r));return i.length?i.reduce((r,s)=>r+s,0)/i.length:null}function dg(o,e){return!!o.entities&&lo(o).hubs.has(e)}function ug(o,e){return o.entities?lo(o).power.get(e)??[]:[]}function G(o,e,n,t=!1){let i=o.states[e],r=o.entities?.[e],s=i?.attributes.friendly_name??r?.name??e;if(t&&r?.name&&r.device_id){let a=o.devices?.[r.device_id],l=(a?.name_by_user||a?.name||"").trim();l&&s.toLowerCase()===`${l} ${r.name}`.toLowerCase()&&(s=r.name)}if(n&&s.length>n.length+1&&s.toLowerCase().startsWith(n.toLowerCase()+" ")){let a=s.slice(n.length+1);return a.charAt(0).toUpperCase()+a.slice(1)}return s}function sd(o,e){if(!e||e==="none")return null;let n=o.states[e];if(!n||Q(n))return null;let t=n.state.toLowerCase();if(["on","open","opened","heating","heat","true","active","running"].includes(t))return!0;if(["off","closed","idle","false","inactive","standby"].includes(t))return!1;let i=Number(t);return Number.isFinite(i)?i>0:null}function ad(o){let e=o.toLowerCase().trim().replace(/[\s-]+/g,"_"),n=/(^|_)(not|no|nicht|kein|keine|un|dis)_?(charging|charge|connected|plugged|verbunden|angesteckt)/.test(e),t=/charger_free|^available$|^idle$|frei|abgesteckt|no_car|kein_fahrzeug/.test(e),i=!n&&!/ready_to_charge|charger_|complete|finish|charged|fertig|beendet|voll$|full/.test(e)&&/(^|_)(charging|charge|laden|lädt|ladend|lade)($|_)/.test(e),r=i||!n&&!t&&/connect|plug|ready|insert|angesteckt|verbunden|wait|paused|suspend|preparing|complete|finish|charged|fertig|full|voll/.test(e);return{charging:i,plugged:r}}function Q(o){return!o||o.state==="unavailable"||o.state==="unknown"}var hg=new Set(["run","cooking","running","printing","prepare","preparing","slicing","heating","busy","working","active","washing","rinsing","spinning","drying","cleaning","in_progress","in progress","on"]);function ls(o){return!!o&&o.entity_id.startsWith("sensor.")&&o.attributes.device_class==="enum"}function cs(o){return o?o==="cleaning"||/clean|sweep|mop/.test(o.toLowerCase()):!1}function Re(o){if(!o)return!1;if(o.entity_id.startsWith("vacuum."))return cs(o.state)||o.state==="returning";switch(V(o.entity_id)){case"light":case"switch":case"fan":case"binary":return o.state==="on";case"cover":return o.state==="open"||o.state==="opening";case"climate":return o.attributes.hvac_action==="heating"||o.attributes.hvac_action==="cooling";case"media":return o.state==="playing";case"lock":return o.state==="unlocked"||o.state==="open";case"sensor":return ls(o)&&hg.has(String(o.state).toLowerCase());default:return!1}}function ld(o,e){if(!o||Q(o))return e?1:0;let n=String(o.state).toLowerCase();return e||n==="run"||n==="cooking"||n==="on"?1:n==="ready"||n==="standby"||n==="pause"||n==="paused"?.3:0}function cd(o){if(!o||Q(o))return null;let e=String(o.state).toLowerCase();if(e==="off")return null;let n=String(o.attributes.hvac_action??"").toLowerCase(),t=e==="heat"?[1,.32,.12]:e==="cool"?[.3,.65,1]:e==="dry"?[1,.85,.3]:e==="fan_only"?[.85,.92,1]:[.3,1,.5],i=["heating","cooling","drying","fan"].includes(n);return{color:t,level:i||!n?1:.45}}function dd(o,e){if(!o||!e||!/^#[0-9a-f]{6}$/i.test(e))return o;let n=[1,3,5].map(a=>parseInt(e.slice(a,a+2),16)/255),t=a=>{let l=Math.max(...a),c=Math.min(...a),d=l-c;return l<=0||d/l<.25?[-1,0]:[(l===a[0]?((a[1]-a[2])/d+6)%6:l===a[1]?(a[2]-a[0])/d+2:(a[0]-a[1])/d+4)*60,d/l]},[i]=t(n),[r]=t(o.color);if(i<0||r<0)return i<0&&r<0?o:null;let s=Math.abs(i-r);return Math.min(s,360-s)<=30?o:null}function ud(o,e){if(!o||!e||!/^#[0-9a-f]{6}$/i.test(e))return o;let n=[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255);return{...o,color:n}}function ct(o,e){if(!o||o.state!=="on")return null;let n=e&&!["unavailable","unknown"].includes(e.state)?e.attributes:o.attributes,t=typeof n.brightness=="number"?.2+.8*Math.sqrt(Math.min(1,Math.max(0,n.brightness/255))):1;return{color:ds(n)??[1,.71,.28],level:t}}function ds(o){let e=o.rgb_color;return Array.isArray(e)&&e.length>=3&&e.slice(0,3).every(Number.isFinite)&&!["color_temp","brightness","onoff","white"].includes(String(o.color_mode))?[e[0]/255,e[1]/255,e[2]/255]:typeof o.color_temp_kelvin=="number"&&Number.isFinite(o.color_temp_kelvin)&&o.color_temp_kelvin>0?pg(o.color_temp_kelvin):null}function hd(o){let e=o.attributes.supported_color_modes;return!Array.isArray(e)||!e.length?!0:e.some(n=>["hs","rgb","rgbw","rgbww","xy"].includes(String(n)))}function pg(o){let e=Math.min(1,Math.max(0,(o-2200)/4300)),n=[1,.66,.26],t=[.78,.9,1];return[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e]}function vn(o,e,n=null){if(o==="camera")return n==="ceiling"?Math.max(.5,e-.05):2.2;if(o==="light"&&n){if(n==="floor")return 1.95;if(n==="table")return 1.25;if(n==="wall")return 1.95}switch(o){case"light":return Math.max(.5,e-.25);case"cover":return Math.min(2,e-.3);case"climate":return .6;case"media":return .9;case"binary":case"sensor":return 1.4;default:return 1.05}}var mg=new Set([void 0,"shutter","blind","awning","shade","curtain","window"]),fg=new Set(["garage","gate"]),gg=new Set(["window","opening"]),bg=/valve|ventil|actuator|aktor|stellantrieb|klep/i,_g=/window|fenster|raam|fen[eê]tre|finestra|ventana/i,vg=(o,e)=>{let n=o.states[e],t=n?.attributes.device_class;if(!t||!gg.has(t))return!1;if(t==="window")return!0;let i=`${e} ${String(n?.attributes.friendly_name??"")}`;return!bg.test(i)||_g.test(i)};function ao(o,e,n=!1){let t=new Map;return e.length&&o.forEach((i,r)=>{let s=n&&e.length===1?e[0]:e[r];s&&t.set(i.id,s)}),t}function co(o,e){let n=new Map,t=(r,s)=>r==="none"?null:r??s??null,i=(r,s,a)=>{let l=t(r.cover,s);return{cover:l,contact:r.sensor==="handle"&&r.contact==null?null:t(r.contact,a),tilt:r.tilt==="none"?null:r.tilt,contact2:r.leaves===2&&r.contact2&&r.contact2!=="none"?r.contact2:null,lock:(r.type==="door"||r.type==="window"&&r.sill<=.01)&&r.lock&&r.lock!=="none"?r.lock:null,tilt2:r.leaves===2&&r.tilt2&&r.tilt2!=="none"?r.tilt2:null,position:l&&V(l)==="cover"&&r.position&&r.position!=="none"?r.position:null,positionInverted:!!r.position_inverted,...r.slat_invert?{slatInvert:!0}:{},tiltAngle:r.tilt_angle&&r.tilt_angle!=="none"?r.tilt_angle:null,tiltMax:r.tilt_max??null,tiltOffset:r.tilt_offset??null,tiltInvert:!!r.tilt_invert,shut:!!r.shut,...r.contact_invert?{contactInvert:!0}:{}}};for(let r of e){for(let s of r.rooms){let a=r.openings.filter(x=>x.room_id===s.id).sort((x,_)=>x.edge-_.edge||x.offset-_.offset);if(!a.length)continue;let l=ye(o,s.area_id),c=x=>o.states[x]?.attributes.device_class,d=l.filter(x=>V(x)==="cover"&&mg.has(c(x))),u=a.filter(x=>x.type==="window"),h=a.filter(x=>x.type==="door"),p=a.filter(x=>x.type==="garage"),b=ao(u,d,!0),f=ao(u,l.filter(x=>V(x)==="binary"&&vg(o,x))),m=ao(h,l.filter(x=>V(x)==="binary"&&c(x)==="door")),w=ao(p,l.filter(x=>V(x)==="cover"&&fg.has(c(x)??""))),S=ao(p,l.filter(x=>V(x)==="binary"&&c(x)==="garage_door"));for(let x of a){let _=x.type==="window"?b:x.type==="garage"?w:null,v=x.type==="window"?f:x.type==="garage"?S:m;n.set(x.id,i(x,_?.get(x.id),v.get(x.id)))}}for(let s of r.openings)n.has(s.id)||n.set(s.id,i(s))}return n}var wg=[[/^(tilted|tilt|gekippt|kipp)/i,"tilted"],[/^(open|opened|offen|geöffnet|on)$/i,"open"],[/^(closed|close|geschlossen|zu|off)$/i,"closed"]];function us(o){if(!o||Q(o))return null;let e=o.attributes.window_state;for(let n of[typeof e=="string"?e:null,o.state]){if(!n)continue;let t=wg.find(([i])=>i.test(n.trim()));if(t)return t[1]}return null}var yg=new Set(["unlocked","unlocking","open","opening"]);function hs(o){return!!o&&/^(switch|button|input_button)\./.test(o)}var xg=.5;function dt(o,e,n="window"){e.cover&&hs(e.cover)&&(e={...e,cover:null,position:null});let t=e.lock?o.states[e.lock]:void 0,i=t&&yg.has(t.state)?{unlocked:!0}:{},r=_=>!!_&&o.states[_]?.state==="on",s=_=>!!_&&!!o.states[_]&&!Q(o.states[_]),a=_=>_?us(o.states[_]):null,l=_=>{let v=a(_);return e.contactInvert&&_&&_!==e.tilt&&_!==e.tilt2&&v!=="tilted"&&v?v==="open"?"closed":"open":v},c=r(e.tilt2)||l(e.tilt2)==="tilted"||l(e.contact2)==="tilted",d=l(e.contact2)==="open"&&!c?1:0,u=r(e.tilt)||l(e.tilt)==="tilted"||l(e.contact)==="tilted",h=u?1:0,p=e.tiltAngle?Number(o.states[e.tiltAngle]?.state):NaN;if(Number.isFinite(p)){let _=(p-(e.tiltOffset??0))*(e.tiltInvert?-1:1);h=Math.min(1,Math.max(0,_/(e.tiltMax||15))),h<.08&&(h=0),u=h>0}let b=l(e.contact)==="open"&&!u?1:0,f=null,m=e.cover?o.states[e.cover]:void 0,w=md(o,e.position);if(w!==null)f=e.positionInverted?w:1-w;else if(m&&!Q(m)){let _=m.attributes.current_position;typeof _=="number"?f=1-Math.min(100,Math.max(0,_))/100:f=m.state==="closed"?1:m.state==="opening"||m.state==="closing"?.5:0}else e.cover&&(f=0);let S=m&&!Q(m)?wn(m,!!e.slatInvert):null,x=S===null?{}:{slats:S/100};if(n==="door"){let _=l(e.contact);return f!==null&&m&&yd.has(String(m.attributes.device_class??""))?{open:_===null?1-f:_==="closed"?0:1,open2:l(e.contact2)==="open"?1:0,tilt:0,tilt2:0,cover:null,sensed:!0,...i}:{open:_===null?e.shut?0:xg:_==="closed"?0:1,open2:l(e.contact2)==="open"?1:0,tilt:0,tilt2:0,cover:f,...x,sensed:_!==null||f!==null,...i}}if(n==="garage"){let _=l(e.contact),v=f!==null||_!==null;return f===null&&(f=_===null||_==="closed"?1:0),{open:0,open2:0,tilt:0,tilt2:0,cover:f,sensed:v}}return{open:b,open2:d,tilt:h,tilt2:c?1:0,cover:f,...x,sensed:s(e.contact)||s(e.tilt)||Number.isFinite(p),...i}}function pd(o,e){return e==="garage"?(o.cover??1)<.98:o.open>.02||o.open2>.02}function wn(o,e=!1){let n=o?.attributes.current_tilt_position;if(typeof n!="number"||!Number.isFinite(n))return null;let t=Math.min(100,Math.max(0,n));return e?100-t:t}function uo(o,e){return!!o?.floors.some(n=>n.openings.some(t=>t.cover===e&&t.slat_invert))}function md(o,e){let n=e?o.states[e]:void 0;if(!n||Q(n))return null;let t=Number(n.state);if(!Number.isFinite(t))return null;let i=n.attributes.unit_of_measurement==="%"||t>1;return Math.min(1,Math.max(0,i?t/100:t))}function ps(o,e){let n=new Map,t=[];for(let s of e){let a=V(s)==="camera"?`camera:${s}`:o.entities?.[s]?.device_id??`entity:${s}`,l=n.get(a);l||(n.set(a,l=[]),t.push(a)),l.push(s)}let i=t.map(s=>{let a=n.get(s),l=a.find(c=>!o.entities?.[c]?.name)??a[0];return{primary:l,others:a.filter(c=>c!==l)}}),r=new Map(e.map((s,a)=>[s,a]));return i.sort((s,a)=>r.get(s.primary)-r.get(a.primary))}function ci(o,e){return ps(o,e).map(n=>n.primary)}var Qc={robot_vacuum:/(saug|vacuum|robo|roomba|roborock|dreame|ecovacs|deebot)/i,tv_board:/\b(tv|fernseh|television|fire ?tv|apple ?tv|chromecast|shield)/i,tv_wall:/\b(tv|fernseh|television|fire ?tv|apple ?tv|chromecast|shield)/i,desk:/\b(pc|computer|rechner|desktop|monitor|workstation)/i,fridge:/(kühl|fridge|gefrier|freezer)/i,fridge_smart:/(kühl|fridge|gefrier|freezer)/i,stove:/(herd|kochfeld|cooktop|stove|induktion)/i,kitchen_tall:/(backofen|oven|ofen)/i,dishwasher:/(spülmaschine|geschirrspül|dishwasher)/i,washer:/(waschmaschine|washer|washing)/i,dryer:/(trockner|dryer)/i,kitchen:/(kaffee|coffee|wasserkocher|kettle)/i,island:/(kochfeld|herd|induktion|cooktop)/i,sink:/(spülmaschine|geschirrspül|dishwasher)/i,radiator:/(heiz|radiator|thermostat|climate|hk|trv)/i,ac_unit:/(klima|air ?con|aircon|airco|split|\bac\b|clim)/i,awning:/(markise|awning|sonnensegel|beschattung|store|zonnescherm)/i},fd=new Set(["tv_board","tv_wall"]);function gd(o,e){let n=o.states[e.entity];if(!n)return!1;let t=e.attribute?n.attributes[e.attribute]:n.state;if(t==null)return!1;let i=String(t).toLowerCase(),r=e.state.trim().toLowerCase();return e.state.trim()==="*"||i===r||r.length>=3&&i.includes(r)}function bd(o){return fd.has(o)||!!gc(o)}function di(o){return bd(o)||o==="desk"||o==="fridge_smart"}function yn(o,e){let n=new Set,t=Jt(o,e),i=e.some(r=>r.openings.some(s=>s.confirm))?co(o,e):null;for(let r of e){for(let s of r.placements)s.confirm&&n.add(s.entity_id);for(let s of r.openings){let a=s.confirm?i?.get(s.id)?.cover:null;a&&a!=="none"&&n.add(a)}for(let s of r.furniture){let a=s.confirm?t.get(s.id)?.entity:null;if(a&&a!=="none"&&n.add(a),s.confirm)for(let l of s.gangs??[])l.entity&&l.entity!=="none"&&n.add(l.entity)}}return n}function _d(o,e,n){let t=new Map;for(let i of e)for(let r of i.furniture){if(r.type!=="awning"&&!Qo(r.type))continue;let s=r.entity??n?.get(r.id)?.entity??null,a=s&&s!=="none"?s:null,l=a?o.states[a]:void 0,c=r.awning_time??20;if(!l||Q(l)){t.set(r.id,{out:0,moving:0,time:c});continue}let d=b=>r.awning_invert?1-b:b,u=md(o,r.awning_position&&r.awning_position!=="none"?r.awning_position:null),h=l.attributes.current_position,p=l.state==="opening"?r.awning_invert?-1:1:l.state==="closing"?r.awning_invert?1:-1:0;u!==null?t.set(r.id,{out:d(u),moving:0,time:c}):typeof h=="number"&&Number.isFinite(h)?t.set(r.id,{out:d(Math.min(1,Math.max(0,h/100))),moving:0,time:c}):p?t.set(r.id,{out:null,moving:p,time:c}):t.set(r.id,{out:d(l.state==="open"||l.state==="on"?1:0),moving:0,time:c})}for(let i of e)for(let r of i.outdoor??[])if(r.type==="fence")for(let s of r.gates??[])t.set(s.id,kg(o,s));return t}function kg(o,e){let n=e.time??(e.kind==="slide"?15:4),t=a=>a&&a!=="none"?o.states[a]:void 0,i=t(e.contact);if(i&&!Q(i))return{out:null,moving:i.state==="on"||i.state==="open"?1:-1,time:n,settled:!0};let r=t(e.entity);if(!r||Q(r))return{out:null,moving:-1,time:n,settled:!0};let s=r.attributes.current_position;return typeof s=="number"&&Number.isFinite(s)?{out:Math.min(1,Math.max(0,s/100)),moving:0,time:n}:r.state==="opening"?{out:null,moving:1,time:n}:r.state==="closing"?{out:null,moving:-1,time:n}:{out:null,moving:r.state==="open"||r.state==="on"?1:-1,time:n,settled:!0}}function ms(o,e){let n=i=>{if(!i||i==="none")return!1;let r=o.states[i]?.state;return r==="on"||r==="open"},t=new Map;for(let i of e)for(let r of i.furniture)r.type==="fridge_smart"&&t.set(r.id,{left:n(r.door_left),right:n(r.door_right)});return t}var Xc={lamp_ceiling:/(decke|ceiling|haupt|main)/i,lamp_downlight:/(spot|strahler|downlight|einbau)/i,lamp_spot:/(spot|strahler)/i,lamp_panel:/(panel|decke|ceiling)/i,lamp_uplight:/(fluter|uplight|steh)/i,lamp_bollard:/(weg|garten|garden|path|poller|außen|aussen|outdoor)/i,lamp_garden:/(garten|garden|spot|außen|aussen|outdoor|baum|tree)/i,lamp_pendant:/(pendel|pendant|hänge|esstisch|dining)/i,lamp_fan:/(ventilator|fan|lüfter|luefter|decke|ceiling)/i,lamp_floor:/(steh|floor)/i,lamp_table:/(tisch|nacht|table|bedside|lese|reading)/i,lamp_wall:/(wand|wall)/i,led_strip:/(led|strip|streifen|leiste|band)/i};function fs(o,e){return e.startsWith("sensor.")&&o.states[e]?.attributes.device_class==="power"}function gs(o,e){if(fs(o,e))return e;if(e.startsWith("binary_sensor."))return null;let n=o.entities?.[e]?.device_id;if(!n)return null;let t=dg(o,n),i=He(o,e),r=ug(o,n).filter(f=>f!==e);if(!r.length)return null;let s=`sensor.${e.slice(e.indexOf(".")+1)}_power`;if(r.includes(s))return s;let a=f=>String(o.states[f]?.attributes.friendly_name??"").trim().toLowerCase(),l=(f,m)=>{let w=m.slice(m.indexOf(".")+1),S=a(m);return w.length>=4&&f.slice(f.indexOf(".")+1).includes(w)?w.length:S.length>=4&&a(f).includes(S)?S.length:0},c=r.length>1||t?Object.values(o.entities??{}).filter(f=>f.device_id===n&&!f.entity_id.startsWith("sensor.")).map(f=>f.entity_id):[e],d=f=>{let m=null,w=0;for(let S of c){let x=l(f,S);x>w&&([m,w]=[S,x])}return m},u=new Map(r.map(f=>[f,d(f)])),h=r.find(f=>u.get(f)===e);if(h)return h;let p=r.filter(f=>u.get(f)===null),b=p.find(f=>i!==null&&He(o,f)===i);return b||t?b??null:p.find(f=>i===null||He(o,f)===null||He(o,f)===i)??null}function Jt(o,e){let n=new Map;for(let t of e){let i=new Set([...t.furniture.flatMap(r=>[r.entity,r.power]),...t.placements.map(r=>r.entity_id)].filter(r=>!!r&&r!=="none"));for(let r of t.furniture){let s=r.type in Xc,a=s?Xc[r.type]:Qc[r.type]??(Zt(r.type)?Qc.robot_vacuum:void 0);if(!a&&r.entity==null&&r.power==null)continue;let l=t.rooms.find(p=>p.points.length>=3&&U([r.x,r.z],p.points))??(r.type==="awning"?Qr(t).find(p=>U([r.x,r.z],p.points)):void 0),c=l?ci(o,ye(o,l.area_id)):[],d=p=>`${p} ${G(o,p)}`,u=r.entity==="none"?null:r.entity??null;if(r.entity==null){let p=c.filter(b=>!i.has(b));if(s){let b=p.filter(f=>V(f)==="light");u=b.find(f=>a.test(d(f)))??b[0]??null}else if(Zt(r.type)){let b=l?.area_id??null;u=Object.keys(o.entities??{}).find(f=>f.startsWith("vacuum.")&&!i.has(f)&&!li(o,f)&&He(o,f)===b)??null}else if(r.type==="radiator"||r.type==="ac_unit"){let b=p.filter(f=>V(f)==="climate");u=b.find(f=>a.test(d(f)))??b[0]??null}else if(bd(r.type)){let b=p.filter(f=>V(f)==="media");u=b.find(f=>o.states[f]?.attributes.device_class==="tv")??b.find(f=>a?.test(d(f)))??(fd.has(r.type)?b[0]??null:null)}else r.type==="awning"?u=p.find(b=>b.startsWith("cover.")&&(a?.test(d(b))||o.states[b]?.attributes.device_class==="awning"))??null:a&&(u=p.find(b=>["switch","media","fan"].includes(V(b)??"")&&a.test(d(b)))??null);u&&i.add(u)}let h=r.power==="none"?null:r.power??null;r.power==null&&(h=u?gs(o,u):null,!h&&a&&l&&!s&&(h=ye(o,l.area_id).find(b=>fs(o,b)&&!i.has(b)&&a.test(d(b)))??null),h&&i.add(h)),(u||h)&&n.set(r.id,{entity:u,power:h})}}return n}function bs(o){if(!o)return null;let e=String(o.state).toLowerCase();return e==="unavailable"?!1:e==="unknown"||e===""?null:!["off","disconnected","offline","not_home","disabled","down","isolated"].includes(e)}function ui(o){if(!o||o.state!=="on")return 0;let e=o.attributes.percentage;return typeof e=="number"&&Number.isFinite(e)?Math.max(0,Math.min(1,e/100)):.6}function _s(o){if(!o||o.state==="off"||o.state==="standby"||Q(o))return null;let e=o.attributes,n=`${e.app_name??""} ${e.source??""} ${e.app_id??""}`.toLowerCase();return n.includes("netflix")?[.9,.04,.08]:n.includes("youtube")?[1,.1,.15]:n.includes("prime")||n.includes("amazon")?[.1,.6,.95]:n.includes("disney")?[.2,.35,1]:n.includes("spotify")?[.12,.85,.4]:n.includes("zdf")||n.includes("ard")||n.includes("mediathek")?[1,.5,.1]:[.22,.88,1]}function xn(o,e,n,t=[]){let i=ti(e,n),r=Jt(o,[e]),s=co(o,[e]),a=[...e.placements.filter(u=>i(u.x,u.z)).map(u=>u.entity_id),...e.furniture.filter(u=>i(u.x,u.z)).flatMap(u=>[r.get(u.id)?.entity,r.get(u.id)?.power]),...e.openings.filter(u=>u.room_id===n.id).flatMap(u=>{let h=s.get(u.id);return h?[h.cover,h.contact,h.tilt,h.contact2]:[]}),...t.flatMap(u=>[u.window,u.cover,u.contact,u.tilt]),...n.panel??[]].filter(u=>!!u&&!!o.states[u]),l=new Set(n.hidden??[]),c=[...new Set(a)].filter(u=>!l.has(u)),d=new Set(c);return{shown:c,more:ye(o,n.area_id).filter(u=>!d.has(u)&&!l.has(u))}}var Jc=/(^|_)(current_room|current_segment|aktueller_raum|current_area)($|_)/,Sg={soc:/(^|_)(soc|state_of_charge|battery_level|battery|ladestand|ladezustand|akku)($|_)/,range:/(^|_)(range|reichweite|remaining_range)($|_)/,charging:/(charging|charge_power|ladeleistung|laden|charger_power|lade)/,plugged:/(plug|cable|connected|stecker|kabel|angeschlossen)/,lock:/(lock|verriegel|schloss)/,climate:/(climat|preheat|precondition|hvac|heiz|klima|standheizung)/,tracker:/./};function hi(o,e){let n=e.car??{},t=u=>u&&u!=="none"?u:null,i=t(n.device)??t(e.entity),r=i?o.entities?.[i]?.device_id:null,s=r&&o.entities?Object.values(o.entities).filter(u=>u.device_id===r).map(u=>u.entity_id):[],a=u=>`${u} ${o.states[u]?.attributes.friendly_name??""} ${o.entities?.[u]?.translation_key??""}`.toLowerCase().replace(/[\s-]+/g,"_"),l=(u,h,p)=>s.find(b=>h.includes(b.split(".")[0])&&Sg[u].test(a(b))&&(!p||p(b)))??null,c=u=>String(o.states[u]?.attributes.unit_of_measurement??""),d=u=>String(o.states[u]?.attributes.device_class??"");return{soc:t(n.soc)??s.find(u=>u.startsWith("sensor.")&&d(u)==="battery")??l("soc",["sensor"],u=>c(u)==="%"),range:t(n.range)??l("range",["sensor"],u=>/km|mi/.test(c(u)))??l("range",["sensor"]),charging:t(n.charging)??l("charging",["sensor"],u=>/^k?W$/.test(c(u)))??l("charging",["binary_sensor","switch"]),plugged:t(n.plugged)??s.find(u=>u.startsWith("binary_sensor.")&&d(u)==="plug")??l("plugged",["binary_sensor"]),lock:t(n.lock)??s.find(u=>u.startsWith("lock."))??l("lock",["binary_sensor"]),climate:t(n.climate)??s.find(u=>u.startsWith("climate."))??l("climate",["switch","binary_sensor"]),tracker:t(n.tracker)??s.find(u=>u.startsWith("device_tracker."))??null}}function $g(o){let e=o.entity_id,n=String(o.state).toLowerCase().trim();return e.startsWith("lock.")?n==="locked":e.startsWith("binary_sensor.")?o.attributes.device_class==="lock"?n==="off":n==="on":e.startsWith("sensor.")?/^(locked|secured|double_locked|verriegelt|gesichert|abgeschlossen)$/.test(n)?!0:/^(unlocked|unsecured|selective_locked|partially_locked|open|entriegelt|offen|unverriegelt)$/.test(n)?!1:null:n==="on"}function ho(o,e){let n=hi(o,e),t=m=>m?o.states[m]:void 0,i=m=>{let w=Number(t(m)?.state);return m&&Number.isFinite(w)?w:null},r=i(n.soc),s=i(n.range),a=t(n.charging),l=String(a?.attributes.unit_of_measurement??""),c=a&&/^k?W$/.test(l)?(i(n.charging)??0)*(l==="kW"?1e3:1):null,d=c!==null?c>50:!!a&&["on","charging","laden"].includes(a.state.toLowerCase()),u=t(n.plugged),h=t(n.lock),p=t(n.climate),b=t(n.tracker),f=b?.state.toLowerCase()??"";return{entities:n,soc:r!==null?Math.max(0,Math.min(100,r)):null,range:s,rangeUnit:String(t(n.range)?.attributes.unit_of_measurement??"km"),chargingW:c,charging:d,plugged:u?u.state==="on":null,locked:h?$g(h):null,climateOn:p?p.entity_id.startsWith("climate.")?p.state!=="off"&&p.state!=="unavailable":p.state==="on":null,away:b&&f!=="home"&&!Q(b)?f==="not_home"?"":b.state:null}}function vd(o,e){return e.flatMap(n=>n.furniture.filter(t=>t.type==="parking"&&t.car).flatMap(t=>Object.values(hi(o,t)))).filter(n=>!!n)}function po(o,e,n){if(n==="none")return null;if(n)return n;let t=e?o.entities?.[e]?.device_id:null;if(!t||!o.entities)return null;for(let i of Object.values(o.entities))if(!(i.device_id!==t||!i.entity_id.startsWith("sensor."))&&(Jc.test(i.translation_key??"")||Jc.test(i.entity_id.split(".")[1])))return i.entity_id;return null}function ed(o){return o.toLowerCase().replace(/ä/g,"a").replace(/ö/g,"o").replace(/ü/g,"u").replace(/ß/g,"ss").replace(/ae/g,"a").replace(/oe/g,"o").replace(/ue/g,"u").normalize("NFD").replace(/[^a-z0-9]/g,"")}function vs(o,e,n,t){if(typeof n!="string"||!n||n==="unknown"||n==="unavailable")return null;let i=ed(n);if(!i)return null;let r=s=>[s.name,s.area_id??"",s.area_id&&o.areas?.[s.area_id]?.name||""].map(ed).filter(Boolean);return(t!=="loose"?e.find(s=>r(s).includes(i)):void 0)??(t!=="exact"?e.find(s=>r(s).some(a=>a.length>=3&&(a.includes(i)||i.includes(a)))):void 0)??null}function wd(o,e,n,t,i,r=new Set){let s=t?o.states[t]?.attributes:void 0,a=[...e.filter(l=>l.id===n),...e.filter(l=>l.id!==n&&!r.has(l.id))];for(let l of[i?o.states[i]?.state:void 0,s?.current_room,s?.room,s?.current_segment])for(let c of["exact","loose"])for(let d of a){let u=vs(o,d.rooms,l,c);if(u)return{floor:d,room:u}}return null}var yd=new Set(["garage","gate","door"]);function kn(o,e){let n=new Set,t=new Set,i=r=>{if(!r||r==="none"||!o.states[r])return;let s=V(r);s==="light"?n.add(r):s==="cover"&&!yd.has(String(o.states[r].attributes.device_class??""))&&t.add(r)};for(let r of e.rooms){let s=new Set(r.hidden??[]);for(let a of ci(o,ye(o,r.area_id)))s.has(a)||i(a)}for(let r of e.placements)i(r.entity_id);for(let r of e.furniture)i(r.entity);return{lights:[...n],covers:[...t]}}function xd(o,e){let n=new Set,t=i=>{i&&i.startsWith("climate.")&&o.states[i]&&n.add(i)};for(let i of e.rooms){let r=new Set(i.hidden??[]);for(let s of ye(o,i.area_id))r.has(s)||t(s)}for(let i of e.placements)t(i.entity_id);for(let i of e.furniture)t(i.entity);return[...n]}function ut(o){let e=o.split(".")[0];return e==="scene"||e==="script"?[e,"turn_on"]:e==="automation"?[e,"trigger"]:e==="button"||e==="input_button"?[e,"press"]:["homeassistant","toggle"]}function mo(o){o!==location.pathname+location.search&&(history.pushState({from:location.pathname},"",o),window.dispatchEvent(new CustomEvent("location-changed",{bubbles:!0,composed:!0,detail:{replace:!1}})))}function kd(o,e,n){let t=n.target?.trim()??"";if(n.action==="navigate"&&t)mo(t);else if(n.action==="more_info"&&t)e.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}));else if(n.action==="service"&&t.includes(".")){let[i,r]=t.split(".",2);o.callService(i,r,n.data??{})}else n.action==="fire_dom_event"&&e.dispatchEvent(new CustomEvent("ll-custom",{detail:n.data??{},bubbles:!0,composed:!0}))}function Mg(o,e,n){let t=o.q[0]-o.p[0],i=o.q[1]-o.p[1],r=t*t+i*i,s=r>0?Math.min(1,Math.max(0,((e-o.p[0])*t+(n-o.p[1])*i)/r)):0;return o.h0+(o.h1-o.h0)*s}var Ie=(o,e)=>[o[0]-e[0],o[1]-e[1]],Qe=(o,e)=>[o[0]+e[0],o[1]+e[1]],Le=(o,e)=>[o[0]*e,o[1]*e],xs=(o,e)=>o[0]*e[0]+o[1]*e[1],en=(o,e)=>o[0]*e[1]-o[1]*e[0],fo=o=>Math.hypot(o[0],o[1]),ht=o=>{let e=fo(o)||1;return[o[0]/e,o[1]/e]},ys=o=>[-o[1],o[0]],Sd=o=>[o[1],-o[0]];function kt(o,e,n=[]){let t=e.eps??.005,i=[],r=n.filter($=>Math.hypot($.b[0]-$.a[0],$.b[1]-$.a[1])>.05),s=[],a=$=>{for(let E=0;E<s.length;E++)if(Math.abs(s[E][0]-$[0])<=t&&Math.abs(s[E][1]-$[1])<=t)return E;return s.push([$[0],$[1]]),s.length-1},l=[];for(let $ of o){let E=$.points;if(E.length<3||Math.abs(De(E))<1e-6)continue;let H=De(E)>0,F=E.map(a);for(let N=0;N<E.length;N++){let O=F[N],B=F[(N+1)%E.length];O!==B&&l.push(H?{u:O,v:B,room:$.id,edge:N,forward:!0}:{u:B,v:O,room:$.id,edge:N,forward:!1})}}let c=r.map($=>[a($.a),a($.b)]),d=new Set;for(let $ of o){let E=$.points;E.length<3||($.wall_splits??[]).forEach((H,F)=>{if(!H||F>=E.length)return;let N=E[F],O=Ie(E[(F+1)%E.length],N),B=fo(O);for(let D of H)D>t&&D<B-t&&d.add(a(Qe(N,Le(O,D/B))))})}let u=[];for(let $ of l){let E=s[$.u],H=s[$.v],F=Ie(H,E),N=fo(F),O=Le(F,1/N),B=[];for(let Y=0;Y<s.length;Y++){if(Y===$.u||Y===$.v)continue;let j=Ie(s[Y],E),ae=xs(j,O);ae<=t||ae>=N-t||Math.abs(en(O,j))<=t&&B.push({t:ae,id:Y})}B.sort((Y,j)=>Y.t-j.t);let D=[{t:0,id:$.u},...B,{t:N,id:$.v}];for(let Y=0;Y+1<D.length;Y++){let j=D[Y],ae=D[Y+1],se=$.forward?j.t:N-ae.t,fe=$.forward?ae.t:N-j.t;u.push({u:j.id,v:ae.id,room:$.room,edge:$.edge,t0:se,t1:fe})}}let h=new Map;for(let $ of u){let E=$.u<$.v?`${$.u}-${$.v}`:`${$.v}-${$.u}`,H=h.get(E);H||h.set(E,H=[]),H.push($)}let p=$=>({room_id:$.room,edge:$.edge,t0:$.t0,t1:$.t1}),b=new Map;for(let $ of u){let E=`${$.room}:${$.edge}`;b.set(E,[...b.get(E)??[],$.t0].sort((H,F)=>H-F))}let f=$=>{let E=o.find(F=>F.id===$.room)?.wall_heights?.[$.edge];if(!Array.isArray(E))return E;let H=b.get(`${$.room}:${$.edge}`)??[];return E[H.indexOf($.t0)]??null},m=$=>{let E=$.map(f).filter(F=>typeof F=="number"&&F>0);if(E.length)return Math.min(...E);let H=$.map(F=>o.find(N=>N.id===F.room)?.ceiling_height);return H.every(F=>typeof F=="number"&&F>0)?Math.max(...H):void 0},w=$=>{let E=$.map(H=>o.find(F=>F.id===H.room)?.wall_thickness?.[H.edge]).filter(H=>typeof H=="number"&&H>0);return E.length?Math.max(...E):void 0},S=$=>{for(let E of $){let H=o.find(B=>B.id===E.room),F=H?.wall_slopes?.[E.edge];if(!H||!F)continue;let N=H.points[E.edge],O=H.points[(E.edge+1)%H.points.length];return{p:[N[0],N[1]],q:[O[0],O[1]],h0:Math.max(.05,F[0]),h1:Math.max(.05,F[1])}}},x=$=>$.some(E=>f(E)===0),_=$=>{let E=S($);return E?{height:Math.max(E.h0,E.h1),slope:E}:{height:m($)}},v=[],k=[],P=[];for(let $ of h.values()){let E=$[0],H=$.find(F=>F!==E&&F.u===E.v&&F.v===E.u&&F.room!==E.room);for(let F of $)F!==E&&F!==H&&F.room!==E.room&&i.push(`overlap:${E.room}:${F.room}`);if(x(H?[E,H]:[E])){H&&v.push([E.room,H.room]),k.push(H?[p(E),p(H)]:[p(E)]);continue}if(H){let F=w([E,H])??e.interior;P.push({a:E.u,b:E.v,left:F/2,right:F/2,exterior:!1,roomLeft:E.room,roomRight:H.room,sources:[p(E),p(H)],..._([E,H])})}else P.push({a:E.u,b:E.v,left:0,right:w([E])??e.exterior,exterior:!0,roomLeft:E.room,roomRight:null,sources:[p(E)],..._([E])})}let I=$=>ht(Ie(s[$.b],s[$.a]));for(let $ of P){if($.exterior||$.free)continue;let E=new Set;for(let F of[$.a,$.b])for(let N of P)!N.exterior||N.free||N.a!==F&&N.b!==F||Math.abs(en(I($),I(N)))>1e-6||(N.roomLeft===$.roomLeft?E.add("left"):N.roomLeft===$.roomRight&&E.add("right"));if(E.size!==1)continue;let H=$.left+$.right;E.has("left")?($.left=0,$.right=H):($.left=H,$.right=0)}let z=new Map;for(let $ of P)!$.exterior&&!$.free&&$.left+$.right>0&&($.left===0||$.right===0)&&z.set($,$.left===0?-1:1);for(let $=!0;$;){$=!1;for(let E of P){if(E.exterior||E.free||z.has(E)||E.left!==E.right||E.left<=0)continue;let H=new Set;for(let O of[E.a,E.b]){let B=P.filter(j=>j!==E&&!j.free&&(j.a===O||j.b===O)&&Math.abs(en(I(E),I(j)))<=1e-6);if(B.length!==1||B[0].exterior)continue;let D=z.get(B[0]);if(!D)continue;let Y=I(E)[0]*I(B[0])[0]+I(E)[1]*I(B[0])[1];H.add(Y>0?D:-D)}if(H.size!==1)continue;let F=E.left+E.right,N=[...H][0];E.left=N===1?F:0,E.right=N===1?0:F,z.set(E,N),$=!0}}r.forEach(($,E)=>{let[H,F]=c[E];if(H===F)return;let N=[($.a[0]+$.b[0])/2,($.a[1]+$.b[1])/2],O=o.find(ae=>ae.points.length>=3&&U(N,ae.points))?.id??null,B=($.thickness??e.interior)/2,D=typeof $.height=="number"&&$.height>0?$.height:void 0,Y=$.slope,j=Y?{p:[$.a[0],$.a[1]],q:[$.b[0],$.b[1]],h0:Math.max(.05,Y[0]),h1:Math.max(.05,Y[1])}:void 0;P.push({free:$.id,a:H,b:F,left:B,right:B,exterior:!1,roomLeft:O,roomRight:O,sources:[],...j?{height:Math.max(j.h0,j.h1),slope:j}:{height:D}})}),P=Ig(P,s,d);let A=Eg(P,s);return{walls:P.map(($,E)=>{let H=s[$.a],F=s[$.b],N=A.get(`${E}:a`),O=A.get(`${E}:b`),B=Ag([N.right,O.left,F,O.right,N.left,H],1e-6);return{id:Pg(H,F),a:[H[0],H[1]],b:[F[0],F[1]],left:$.left,right:$.right,exterior:$.exterior,roomLeft:$.roomLeft,roomRight:$.roomRight,sources:$.sources,footprint:B,...$.free?{free:$.free}:{},...$.height!==void 0?{height:$.height}:{},...$.slope?{slope:$.slope}:{}}}),warnings:[...new Set(i)],open:v,noWalls:k}}function Pg(o,e){let n=r=>Math.round(r*100),[t,i]=o[0]<e[0]||o[0]===e[0]&&o[1]<=e[1]?[o,e]:[e,o];return`w_${n(t[0])}_${n(t[1])}_${n(i[0])}_${n(i[1])}`}function ws(o){return{...o,a:o.b,b:o.a,left:o.right,right:o.left,roomLeft:o.roomRight,roomRight:o.roomLeft}}function Ig(o,e,n=new Set){let t=o.slice(),i=!0;for(;i;){i=!1;let r=new Map;t.forEach((s,a)=>{for(let l of[s.a,s.b]){let c=r.get(l);c||r.set(l,c=[]),c.push(a)}});for(let[s,a]of r){if(a.length!==2||n.has(s))continue;let l=t[a[0]],c=t[a[1]],d=l.b!==s&&c.a!==s;if(l.b!==s&&(l=ws(l)),c.a!==s&&(c=ws(c)),l.a===c.b)continue;let u=ht(Ie(e[l.b],e[l.a])),h=ht(Ie(e[c.b],e[c.a]));if(Math.abs(en(u,h))>1e-6||xs(u,h)<=0||l.free||c.free||l.height!==c.height||l.slope||c.slope||l.exterior!==c.exterior||l.roomLeft!==c.roomLeft||l.roomRight!==c.roomRight||Math.abs(l.left-c.left)>1e-9||Math.abs(l.right-c.right)>1e-9)continue;let p={...l,b:c.b,sources:Tg(l.sources,c.sources)},b=d?ws(p):p,f=t.filter((m,w)=>w!==a[0]&&w!==a[1]);f.push(b),t.length=0,t.push(...f),i=!0;break}}return t}function Tg(o,e){let n=o.map(t=>({...t}));for(let t of e){let i=n.find(r=>r.room_id===t.room_id&&r.edge===t.edge&&(Math.abs(r.t1-t.t0)<1e-6||Math.abs(t.t1-r.t0)<1e-6));i?(i.t0=Math.min(i.t0,t.t0),i.t1=Math.max(i.t1,t.t1)):n.push({...t})}return n}function Eg(o,e){let n=new Map;o.forEach((i,r)=>{let s=ht(Ie(e[i.b],e[i.a])),a=[[i.a,{key:`${r}:a`,d:s,left:i.left,right:i.right,angle:Math.atan2(s[1],s[0])}],[i.b,{key:`${r}:b`,d:Le(s,-1),left:i.right,right:i.left,angle:Math.atan2(-s[1],-s[0])}]];for(let[l,c]of a){let d=n.get(l);d||n.set(l,d=[]),d.push(c)}});let t=new Map;for(let[i,r]of n){let s=e[i];r.sort((c,d)=>c.angle-d.angle);let a=c=>({left:Qe(s,Le(ys(c.d),c.left)),right:Qe(s,Le(Sd(c.d),c.right))});for(let c of r)t.set(c.key,a(c));if(r.length<2)continue;let l=4*Math.max(...r.map(c=>Math.max(c.left,c.right)))+1e-9;for(let c=0;c<r.length;c++){let d=r[c],u=r[(c+1)%r.length],h=Qe(s,Le(ys(d.d),d.left)),p=Qe(s,Le(Sd(u.d),u.right)),b=en(d.d,u.d);if(Math.abs(b)<1e-4)continue;let f=en(Ie(p,h),u.d)/b,m=Qe(h,Le(d.d,f));fo(Ie(m,s))>l||(t.get(d.key).left=m,t.get(u.key).right=m)}}return t}function Ag(o,e){let n=o.filter((i,r)=>fo(Ie(i,o[(r+1)%o.length]))>e),t=!0;for(;t&&n.length>3;){t=!1;for(let i=0;i<n.length;i++){let r=n[(i+n.length-1)%n.length],s=n[i],a=n[(i+1)%n.length],l=Ie(s,r),c=Ie(a,s);if(Math.abs(en(ht(l),ht(c)))<1e-7&&xs(l,c)>0){n=n.filter((d,u)=>u!==i),t=!0;break}}}return n}function pi(o,e,n){let t=o.points[e],i=o.points[(e+1)%o.points.length],r=ht(Ie(i,t));return Qe(t,Le(r,n))}function zg(o,e){let n=Ie(o.b,o.a),t=ys(ht(n)),i=a=>e.some(l=>l.points.length>=3&&U(a,l.points)),r=0,s=0;for(let a of[.2,.5,.8]){let l=Qe(o.a,Le(n,a));i(Qe(l,Le(t,o.left+.2)))&&r++,i(Ie(l,Le(t,o.right+.2)))&&s++}return r>=2&&s===0?!0:s>=2&&r===0?!1:null}function $d(o,e,n,t){let i=o.wall?n.find(s=>s.id===o.wall):void 0;if(!i||Math.hypot(i.b[0]-i.a[0],i.b[1]-i.a[1])<.05)return!1;let r=(i.thickness??t)/2;return zg({a:i.a,b:i.b,left:r,right:r},e)===!1}function Md(o,e,n){if(o.wall){let i=n.find(a=>a.id===o.wall);if(!i||Math.hypot(i.b[0]-i.a[0],i.b[1]-i.a[1])<.05)return null;let r=ht(Ie(i.b,i.a));return{room:{id:o.room_id,name:"",area_id:null,points:[i.a,i.b,Qe(i.a,[-r[1],r[0]])]},edge:0}}let t=e.find(i=>i.id===o.room_id);return t&&o.edge<t.points.length?{room:t,edge:o.edge}:null}function Pd(o,e,n,t){let i=e.rotation*Math.PI/180,r=[-Math.sin(i),Math.cos(i)],s=Math.max(.005,e.d),a=null;for(let c of o){let d=Math.hypot(c.b[0]-c.a[0],c.b[1]-c.a[1]);if(d<.05)continue;let u=[(c.b[0]-c.a[0])/d,(c.b[1]-c.a[1])/d],h=(e.x-c.a[0])*u[0]+(e.z-c.a[1])*u[1];if(h<-.02||h>d+.02)continue;let p=[-u[1],u[0]],b=(e.x-c.a[0])*p[0]+(e.z-c.a[1])*p[1],f=r[0]*p[0]+r[1]*p[1]>=0?1:-1;if(Math.abs(r[0]*p[0]+r[1]*p[1])<.5)continue;let m=f>0?c.left:-c.right,w=b>-c.right-1e-4&&b<c.left+1e-4,S=Math.abs(b-(m+f*(s/2)));if(!w&&S>.03||a&&S>=a.off)continue;let x=c.a[0]+u[0]*h,_=c.a[1]+u[1]*h,v=w?m+f*(s/2):b,k=c.slope?Mg(c.slope,e.x,e.z):c.height??n;a={x:x+p[0]*v,z:_+p[1]*v,top:k,off:S}}if(!a)return{x:e.x,z:e.z,y:t};let l=e.mount_y==null?Math.max(.02,Math.min(t,a.top-.1,a.top-e.h-.02)):t;return{x:a.x,z:a.z,y:l}}var Xe=Math.PI/180;function Sn(o){let e=o.rotation??0;if(!e||o.points&&o.points.length>=3)return null;let n=e*Xe;return{p:o.pivot??[(o.x0+o.x1)/2,(o.z0+o.z1)/2],c:Math.cos(n),s:Math.sin(n)}}function Be(o,e,n=!1){if(!o)return e;let t=e[0]-o.p[0],i=e[1]-o.p[1],r=n?-o.s:o.s;return[o.p[0]+t*o.c-i*r,o.p[1]+t*r+i*o.c]}function pt(o){let e=Math.min(o.x0,o.x1),n=Math.max(o.x0,o.x1),t=Math.min(o.z0,o.z1),i=Math.max(o.z0,o.z1),r=Sn(o),s=o.axis==="x"?(l,c)=>[l,o.flip?i-c:t+c]:(l,c)=>[o.flip?n-c:e+c,l],a=r?(l,c)=>Be(r,s(l,c)):s;return o.axis==="x"?{u0:e,u1:n,w:i-t,at:a}:{u0:t,u1:i,w:n-e,at:a}}function Ed(o,e,n,t=1e-6){let[i,r]=Ld(o,e,n),s=pt({...o,rotation:0});return i>=s.u0-t&&i<=s.u1+t&&r>=-t&&r<=s.w+t}function $n(o){let e=pt(o).w,n=o.eave_a,t=o.eave_b,i=Math.tan(Math.min(80,Math.max(0,o.pitch_a))*Xe),r=Math.tan(Math.min(80,Math.max(0,o.pitch_b))*Xe);if(o.shape==="flat"||o.shape==="parapet")return{vr:e/2,rh:n,y:()=>n};if(o.shape==="pent")return{vr:e,rh:n+e*i,y:l=>n+l*i};if(o.shape==="mansard"){let l=Cd(e,n,t,i,r,Hd(o));return{vr:l.vr,rh:l.rh,y:l.y}}let s=i+r>1e-6?Math.min(e,Math.max(0,(t-n+e*r)/(i+r))):e/2,a=n+s*i;return{vr:s,rh:a,y:l=>l<=s?n+l*i:t+(e-l)*r}}function ks(o){let e=o.settings.roof;return e.type===void 0||e.type==="custom"?e.sections??[]:[]}var Ad=.14,Id=.03;function zd(o,e){return!o.open&&Math.min(o.base,o.eave_a,o.eave_b)<e-.05}function mi(o,e){return $n(o).rh-Ad>e+.01}function Rg(o,e,n,t){for(let i=0;i<o.length;i++){let[r,s]=o[i],[a,l]=o[(i+1)%o.length],[c,d]=[a-r,l-s],u=c*c+d*d,h=u<1e-12?0:Math.max(0,Math.min(1,((e-r)*c+(n-s)*d)/u));if(Math.hypot(e-r-c*h,n-s-d*h)<=t)return!0}return!1}function Rd(o,e,n,t,i){let r=null,s=[],a=[],l=Math.max(0,o.settings.roof.overhang??0),c=ks(o);for(let u of c){if(u.open||t!==void 0&&!mi(u,t))continue;let h=u.points&&u.points.length>=3?null:u.overhang_sides??null,p=["a","b","u0","u1"],b=F=>typeof h?.[F]=="number"?Math.max(0,h[F]):u.points&&u.points.length>=3?null:i?.get(u)?.[p[F]]??null,[f,m]=Ld(u,e,n),w=pt({...u,rotation:0}),S=1e-6,[x,_,v,k]=[w.u0-(b(2)??0),w.u1+(b(3)??0),-(b(0)??0),w.w+(b(1)??0)],P=Math.max(x-f,f-_,v-m,m-k),I=!!u.points&&u.points.length>=3;if(P>Id)continue;if(!I&&P<=S&&(f<w.u0-S||f>w.u1+S||m<-S||m>w.w+S)){let F=fi(c,u);if(F&&Ed(F,e,n)&&(t===void 0||mi(F,t)))continue}if(I&&!U([e,n],u.points)&&!Rg(u.points,e,n,Id))continue;let z=u.shape==="flat"||u.shape==="parapet",A=Math.max(0,u.overhang??l),[C,$]=[Math.min(_,Math.max(x,f)),Math.min(k,Math.max(v,m))],H=((z?null:Ng(Og(u,{a:b(0)??A,b:b(1)??A,u0:b(2)??A,u1:b(3)??A}),C,$))??$n(u).y($))-(z?0:Ad);P>S&&!I?s.push({s:u,y:H}):(r=r===null?H:Math.max(r,H),a.push(u))}let d=null;if(r!==null)for(let{s:u,y:h}of s){if(d!==null&&h<=d)continue;let p=fi(c,u);p&&a.includes(p)||(d=h)}return r!==null&&d!==null&&d>r?d:r}function Fd(o,e){let n=o.length;if(n<3||Math.abs(e)<1e-9)return o.map(r=>[r[0],r[1]]);let t=eo(o)>=0?1:-1,i=[];for(let r=0;r<n;r++){let s=o[(r+n-1)%n],a=o[r],l=o[(r+1)%n],c=Td([a[0]-s[0],a[1]-s[1]]),d=Td([l[0]-a[0],l[1]-a[1]]),u=[c[1]*t,-c[0]*t],h=[d[1]*t,-d[0]*t],p=u[0]+h[0],b=u[1]+h[1],f=Math.hypot(p,b);if(f<1e-6){i.push([a[0]+u[0]*e,a[1]+u[1]*e]);continue}let m=(p*u[0]+b*u[1])/f,w=Math.min(4,1/Math.max(.25,m));i.push([a[0]+p/f*e*w,a[1]+b/f*e*w])}return i}function Td(o){let e=Math.hypot(o[0],o[1])||1;return[o[0]/e,o[1]/e]}function gi(o,e){if(o.points&&o.points.length>=3)return Fd(o.points,e);let n=Math.min(o.x0,o.x1)-e,t=Math.max(o.x0,o.x1)+e,i=Math.min(o.z0,o.z1)-e,r=Math.max(o.z0,o.z1)+e,s=Sn(o);return[[n,i],[t,i],[t,r],[n,r]].map(a=>Be(s,a))}function Fg(o){let e=o.map(t=>t[0]),n=o.map(t=>t[1]);return{x0:Math.min(...e),z0:Math.min(...n),x1:Math.max(...e),z1:Math.max(...n)}}var Hg=30,Cg=5,Dg=60;function Lg(o){let e=o.pitch_upper;return typeof e=="number"&&Number.isFinite(e)?Math.min(Dg,Math.max(Cg,e)):Hg}function Hd(o){return Math.tan(Lg(o)*Xe)}function Cd(o,e,n,t,i,r){let s=Math.min(o*.3,t>1e-6?2.4/t:o*.3),a=Math.min(o*.3,i>1e-6?2.4/i:o*.3),l=e+s*t,c=n+a*i,d=Math.min(o-a,Math.max(s,(c-l+r*(o-a+s))/(2*r))),u=l+(d-s)*r;return{vla:s,vlb:a,yla:l,ylb:c,vr:d,rh:u,y:p=>p<=s?e+p*t:p<=d?l+(p-s)*r:p<=o-a?c+(o-a-p)*r:n+(o-p)*i}}function Og(o,e){let n=pt(o),t=$n(o),i=n.w,r=Math.max(0,e.a),s=Math.max(0,e.b),a=n.u0-Math.max(0,e.u0),l=n.u1+Math.max(0,e.u1),c=(B,D)=>[B,D,t.y(D)],d=c(a,-r),u=c(l,-r),h=c(l,i+s),p=c(a,i+s),b=Math.tan(Math.min(80,Math.max(0,o.pitch_a))*Xe),f=Math.tan(Math.min(80,Math.max(0,o.pitch_b))*Xe);if(o.shape==="pent"){let B=[d,u,h,p],D=[[0,t.y(0)],[i,t.y(i)]];return{faces:[B],rim:B,ridges:[[h,p]],gable:D,gables:[D,D]}}if(o.shape==="pyramid"){let B=[(n.u0+n.u1)/2,t.vr,t.rh];return{faces:[[d,u,B],[u,h,B],[h,p,B],[p,d,B]],rim:[d,u,h,p],ridges:[[d,B],[p,B],[u,B],[h,B]],gable:null,gables:[null,null]}}if(o.shape==="mansard"){let B=Cd(i,o.eave_a,o.eave_b,b,f,Hd(o)),D=[[0,t.y(0)],[B.vla,B.yla],[B.vr,B.rh],[i-B.vlb,B.ylb],[i,t.y(i)]],Y=[a,B.vla,B.yla],j=[l,B.vla,B.yla],ae=[a,i-B.vlb,B.ylb],se=[l,i-B.vlb,B.ylb],fe=[a,B.vr,B.rh],Ee=[l,B.vr,B.rh];return{faces:[[d,u,j,Y],[Y,j,Ee,fe],[fe,Ee,se,ae],[ae,se,h,p]],rim:[d,u,j,Ee,se,h,p,ae,fe,Y],ridges:[[fe,Ee],[Y,j],[ae,se]],gable:D,gables:[D,D]}}let[m,w]=Ss(o)??["gable","gable"],S=$s(o,[m,w]),x=m==="gable"?[a,t.vr,t.rh]:[n.u0+S.d0,t.vr,t.rh],_=w==="gable"?[l,t.vr,t.rh]:[n.u1-S.d1,t.vr,t.rh],v=[a,S.vah,S.yh],k=[a,S.vbh,S.yh],P=[l,S.vah,S.yh],I=[l,S.vbh,S.yh],z=m==="halfhip",A=w==="halfhip",C=[[d,u,...A?[P]:[],_,x,...z?[v]:[]],[x,_,...A?[I]:[],h,p,...z?[k]:[]]];m==="hip"&&C.push([p,d,x]),z&&C.push([k,v,x]),w==="hip"&&C.push([u,h,_]),A&&C.push([P,I,_]);let $=[d,u,...w==="gable"?[_]:A?[P,I]:[],h,p,...m==="gable"?[x]:z?[k,v]:[]],E=[[x,_]];m==="hip"&&E.push([d,x],[p,x]),z&&E.push([v,x],[k,x]),w==="hip"&&E.push([u,_],[h,_]),A&&E.push([P,_],[I,_]);let H=[[0,t.y(0)],[t.vr,t.rh],[i,t.y(i)]],F=[[0,t.y(0)],[S.vah,S.yh],[S.vbh,S.yh],[i,t.y(i)]],N=B=>B==="gable"?H:B==="halfhip"?F:null,O=[N(m),N(w)];return{faces:C,rim:$,ridges:E,gable:O[0]??O[1],gables:O}}function Ss(o){if(o.shape!=="gable"&&o.shape!=="hip"&&o.shape!=="halfhip")return null;let e=o.shape,n=t=>t==="gable"||t==="hip"||t==="halfhip"?t:e;return[n(o.end_u0),n(o.end_u1)]}function $s(o,e){let n=pt(o),t=$n(o),i=n.w,r=Math.tan(Math.min(80,Math.max(0,o.pitch_a))*Xe),s=Math.tan(Math.min(80,Math.max(0,o.pitch_b))*Xe),a=n.u1-n.u0,l=e[0]!=="gable"&&e[1]!=="gable"?a/2:a,c=Math.min(t.y(0),t.y(i)),d=c+(t.rh-c)*.55,u=r>1e-6?Math.min(t.vr,(d-o.eave_a)/r):t.vr,h=s>1e-6?Math.max(t.vr,i-(d-o.eave_b)/s):t.vr,p=Math.min(l,Math.min(t.vr,i-t.vr)||i/2),b=Math.min(l-.1,(t.rh-d)/Math.max(.2,r)),f=m=>m==="hip"?p:m==="halfhip"?b:0;return{d0:f(e[0]),d1:f(e[1]),yh:d,vah:u,vbh:h}}function Ng(o,e,n){let t=null;for(let i of o.faces){if(!U([e,n],i.map(S=>[S[0],S[1]])))continue;let[r,s]=i,a=i.slice(2).find(S=>Math.abs((s[0]-r[0])*(S[1]-r[1])-(s[1]-r[1])*(S[0]-r[0]))>1e-9);if(!a)continue;let l=s[0]-r[0],c=s[2]-r[2],d=s[1]-r[1],u=a[0]-r[0],h=a[2]-r[2],p=a[1]-r[1],b=c*p-d*h,f=d*u-l*p,m=l*h-c*u;if(Math.abs(f)<1e-9)continue;let w=r[2]-(b*(e-r[0])+m*(n-r[1]))/f;t=t===null?w:Math.min(t,w)}return t}function Dd(o,e,n){let t=e*Xe,i={p:n,c:Math.cos(t),s:Math.sin(t)};if(o.points&&o.points.length>=3)return{...o,points:o.points.map(d=>Be(i,d)),...Fg(o.points.map(d=>Be(i,d)))};let r=o.pivot??[(o.x0+o.x1)/2,(o.z0+o.z1)/2],s=Be(i,r),a=s[0]-r[0],l=s[1]-r[1],c=(((o.rotation??0)+e)%360+360)%360;return c>180&&(c-=360),{...o,x0:o.x0+a,x1:o.x1+a,z0:o.z0+l,z1:o.z1+l,pivot:s,rotation:Math.abs(c)<1e-9?0:c}}function Ld(o,e,n){let[t,i]=Be(Sn(o),[e,n],!0),r=Math.min(o.x0,o.x1),s=Math.max(o.x0,o.x1),a=Math.min(o.z0,o.z1),l=Math.max(o.z0,o.z1);return o.axis==="x"?[t,o.flip?l-i:i-a]:[i,o.flip?s-t:t-r]}function fi(o,e){let[n,t]=Be(Sn(e),[(e.x0+e.x1)/2,(e.z0+e.z1)/2]),i=s=>Math.abs((s.x1-s.x0)*(s.z1-s.z0)),r=null;for(let s of o)s===e||s.dormer||s.open||s.shape==="flat"||s.shape==="parapet"||i(s)<i(e)*1.5||Ed(s,n,t)&&(!r||i(s)<i(r))&&(r=s);return r}function Od(o,e,n){let t=pt(e),i=o.floors.flatMap(f=>f.rooms.filter(m=>m.points.length>=3&&f.elevation+f.height>e.base+.05)),r=o.settings.wall_exterior,s=i.map(f=>Fd(f.points,Math.max(r,...(f.wall_thickness??[]).map(m=>m??0))+.01)),a=.35,l=(f,m)=>{if(i.some(S=>U(f(a),S.points)))return!0;let w=f(-Math.min(.3,m/2));return s.some(S=>!U(w,S)&&[.05,.2,a].some(x=>U(f(x),S)))},c=[.15,.5,.85],d=c.map(f=>t.u0+(t.u1-t.u0)*f),u=c.map(f=>t.w*f),h=f=>f==="a"?d.some(m=>l(w=>t.at(m,-w),t.w)):f==="b"?d.some(m=>l(w=>t.at(m,t.w+w),t.w)):f==="u0"?u.some(m=>l(w=>t.at(t.u0-w,m),t.u1-t.u0)):u.some(m=>l(w=>t.at(t.u1+w,m),t.u1-t.u0)),p=e.overhang_sides??null,b=(f,m)=>{let w=p?.[f];return typeof w=="number"?Math.max(0,w):h(m)?0:n};return{a:b(0,"a"),b:b(1,"b"),u0:b(2,"u0"),u1:b(3,"u1")}}function Nd(o,e){let n=o.floors.filter(i=>i.rooms.length>0).sort((i,r)=>i.elevation-r.elevation),t=[...n].reverse().filter(i=>i.elevation<e.base-.05);if(e.x0!==void 0&&e.z0!==void 0&&e.x1!==void 0&&e.z1!==void 0){let i=gi({x0:e.x0,z0:e.z0,x1:e.x1,z1:e.z1,points:e.points,rotation:e.rotation,pivot:e.pivot},0),r=i.reduce((u,h)=>u+h[0],0)/i.length,s=i.reduce((u,h)=>u+h[1],0)/i.length,a=[[r,s],...i.map(u=>[r+(u[0]-r)*.6,s+(u[1]-s)*.6])],l=u=>u.rooms.some(h=>h.points.length>=3&&a.some(p=>U(p,h.points))),c=n.find(u=>Math.abs(u.elevation-e.base)<=.05&&l(u));if(c)return c;let d=t.length>1?t.find(l):void 0;if(d)return d}return t[0]??n[0]}function Mn(o){return o.floors.filter(n=>n.rooms.some(t=>t.points.length>=3)).sort((n,t)=>t.elevation-n.elevation)[0]??null}function bi(o,e){let n=o.settings.roof?.frame;if(n&&n.length===4&&n.every(s=>Number.isFinite(s)))return n;let t=e.rooms.filter(s=>s.points.length>=3),i=t.flatMap(s=>s.points.map(a=>a[0])),r=t.flatMap(s=>s.points.map(a=>a[1]));return[Math.min(...i),Math.min(...r),Math.max(...i),Math.max(...r)]}function Ms(o,e,n=!1){let t=o.settings.roof,i=t.type!=="custom"&&t.type!==void 0&&t.type!=="none";if(n||!(t.sections??[]).length){let r=i&&!n?Mn(o):null,s=r?[Wg(o,r,e(0))]:Bg(o,e);t.sections=t.type==="flat"?s.map(l=>({...l,shape:"flat"})):s;let a=t.sections[0];i&&a&&t.solar&&(t.solar=t.solar.map(l=>l.face.startsWith("main:")?{...l,face:`${a.id}:${l.face.slice(5)}`}:l))}t.type="custom"}function Wg(o,e,n){let t=o.settings.roof,i=x=>Math.round(x*1e3)/1e3,[r,s,a,l]=bi(o,e),c=o.settings.wall_exterior,d=r-c,u=a+c,h=s-c,p=l+c,b=i(e.elevation+e.height),f=t.pitch??35,m=u-d>=p-h,w=t.ridge==="short"?!m:m,S=t.type==="flat"?b:i(b+Math.max(0,t.overhang??0)*Math.tan(f*Xe));return{id:n,x0:i(d),z0:i(h),x1:i(u),z1:i(p),shape:t.type==="flat"?"flat":"gable",axis:w?"x":"z",eave_a:S,eave_b:S,pitch_a:f,pitch_b:f,base:b,overhang:null}}function Bg(o,e=n=>`roof_${n+1}`){let n=o.settings.roof?.pitch??35,t=o.settings.wall_exterior,i=o.floors.filter(l=>l.rooms.some(c=>c.points.length>=3)).sort((l,c)=>c.elevation-l.elevation),r=[],s=[],a=l=>Math.round(l*1e3)/1e3;for(let l of i){let c=l.rooms.filter(x=>x.points.length>=3),d=[...new Set(c.flatMap(x=>x.points.map(_=>a(_[0]))))].sort((x,_)=>x-_),u=[...new Set(c.flatMap(x=>x.points.map(_=>a(_[1]))))].sort((x,_)=>x-_),h=d.length-1,p=u.length-1,b=(x,_)=>x.some(v=>U(_,v.points)),f=[];for(let x=0;x<p;x++){f.push([]);for(let _=0;_<h;_++){let v=[(d[_]+d[_+1])/2,(u[x]+u[x+1])/2];f[x].push(b(c,v)&&!b(s,v))}}let m=f.map(x=>x.map(()=>!1)),w=(x,_)=>f[_][x]&&!m[_][x],S=l.elevation+l.height;for(let x=0;x<p;x++)for(let _=0;_<h;_++){if(!w(_,x))continue;let v=_;for(;v+1<h&&w(v+1,x);)v++;let k=x;for(;k+1<p&&Array.from({length:v-_+1},(C,$)=>w(_+$,k+1)).every(Boolean);)k++;for(let C=x;C<=k;C++)for(let $=_;$<=v;$++)m[C][$]=!0;let P=d[_]-t,I=d[v+1]+t,z=u[x]-t,A=u[k+1]+t;Math.min(I-P,A-z)<.8||r.push({id:e(r.length),x0:a(P),z0:a(z),x1:a(I),z1:a(A),shape:"gable",axis:I-P>=A-z?"x":"z",eave_a:a(S),eave_b:a(S),pitch_a:n,pitch_b:n,base:a(S),overhang:null})}s.push(...c)}return r}var vi=Math.PI/180,Vg=1.13,Kg=1.72,wi=.025,tn=.07,Wd=.25;function bo(o,e){let n=[];for(let t of o.floors){if(e&&t.id!==e)continue;let{walls:i}=kt(t.rooms,{exterior:o.settings.wall_exterior,interior:o.settings.wall_interior},t.walls??[]);for(let r of i){if(!r.exterior&&!r.free)continue;let s=r.b[0]-r.a[0],a=r.b[1]-r.a[1],l=Math.hypot(s,a);if(l<.5)continue;let c=a/l,d=-s/l,u=Math.min(t.height,r.height??t.height),h=r.sources.find(f=>f.room_id===r.roomLeft)?.edge??null,p={floorId:t.id,room:r.roomLeft,edge:h,free:!!r.free},b=(f,m,w,S)=>n.push({key:f,section:null,side:"top",flat:!1,o:m,eu:w,es:[0,1,0],n:S,lu:l,ls:u,pitch:90,span:()=>[0,l],facing:[S[0],S[2]],wall:p});b(`wall:${t.id}:${r.id}`,[r.a[0]+c*r.right,t.elevation,r.a[1]+d*r.right],[s/l,0,a/l],[c,0,d]),r.free&&b(`wall:${t.id}:${r.id}:back`,[r.b[0]-c*r.left,t.elevation,r.b[1]-d*r.left],[-s/l,0,-a/l],[-c,0,-d])}}return n}var Bd="ground";function Ug(o){let e=[...o.floors.filter(n=>n.rooms.some(t=>t.points.length>=3))].sort((n,t)=>n.elevation-t.elevation);return e.find(n=>n.elevation>-.5)??e[0]??o.floors[0]??null}function Gg(o,e){let n=(e.rotation??0)*Math.PI/180,t=[Math.cos(n),0,Math.sin(n)],i=[-Math.sin(n),0,Math.cos(n)],r=Ug(o),s=t[0]*e.u+i[0]*e.v,a=t[2]*e.u+i[2]*e.v,l=r?r.elevation+(e.base!=null?e.base:lt(r,s,a)):e.base??0;return{key:Bd,section:null,side:"top",flat:!0,o:[0,l,0],eu:t,es:i,n:[0,1,0],lu:1e4,ls:1e4,pitch:0,span:()=>[-1e4,1e4],facing:[i[0],i[2]],unbounded:!0}}function nn(o,e,n=Je(o)){return e.face===Bd?Gg(o,e):e.face.startsWith("wall:")?bo(o,e.face.split(":")[1]).find(t=>t.key===e.face)??null:n.find(t=>t.key===e.face)??null}function Je(o){let e=o.settings.roof;if(!e||e.type==="none")return[];if(e.type==="custom")return(e.sections??[]).flatMap(_=>jg(_,Od(o,_,_.overhang??e.overhang)));let n=Mn(o);if(!n)return[];let[t,i,r,s]=bi(o,n),a=o.settings.wall_exterior+e.overhang,l=t-a,c=r+a,d=i-a,u=s+a,h=n.elevation+n.height;if(e.type==="flat")return[Vd("main",null,l,d,c,u,h+Wd)];let p=c-l>=u-d,b=e.ridge==="short"?!p:p,f=(b?u-d:c-l)/2,m=f*Math.tan(e.pitch*vi),w=(_,v,k)=>b?[_,h+k,(d+u)/2+v]:[(l+c)/2+v,h+k,_],[S,x]=b?[l,c]:[d,u];return[-1,1].map(_=>_i(`main:${_<0?"a":"b"}`,null,_<0?"a":"b",w(S,_*f,0),w(x,_*f,0),w(S,0,m),e.pitch,()=>[0,x-S]))}function jg(o,e){let n=pt(o),t=$n(o),i=(x,_,v)=>{let[k,P]=n.at(x,_);return[k,v,P]},r=Math.max(0,e.a),s=Math.max(0,e.b),a=n.u0-Math.max(0,e.u0),l=n.u1+Math.max(0,e.u1),c=l-a;if(o.shape==="flat"||o.shape==="parapet"){let x=pt({...o,rotation:0}),_=x.at(a,-r),v=x.at(l,n.w+s),k=Vd(o.id,o.id,Math.min(_[0],v[0]),Math.min(_[1],v[1]),Math.max(_[0],v[0]),Math.max(_[1],v[1]),o.eave_a+Wd);return o.points&&o.points.length>=3?[{...k,rim:gi(o,o.shape==="parapet"?0:Math.max(0,Math.min(e.a,e.b,e.u0,e.u1)))}]:[Zg(k,Sn(o))]}if(o.shape==="pent")return[_i(`${o.id}:a`,o.id,"a",i(a,-r,t.y(-r)),i(l,-r,t.y(-r)),i(a,n.w+s,t.y(n.w+s)),o.pitch_a,()=>[0,c])];let d=Ss(o),u=d?$s(o,d):null,h=o.shape==="pyramid"||d?.[0]==="hip",p=o.shape==="pyramid"||d?.[1]==="hip",b=o.shape==="pyramid"?(n.u1-n.u0)/2:h?u.d0:0,f=o.shape==="pyramid"?(n.u1-n.u0)/2:p?u.d1:0,m=h?n.u0+b-a:0,w=p?l-(n.u1-f):0,S=[];if(t.vr>.3){let x=Math.hypot(t.vr+r,t.rh-t.y(-r));S.push(_i(`${o.id}:a`,o.id,"a",i(a,-r,t.y(-r)),i(l,-r,t.y(-r)),i(a,t.vr,t.rh),o.pitch_a,_=>[m*(_/x),c-w*(_/x)]))}if(n.w-t.vr>.3){let x=Math.hypot(n.w+s-t.vr,t.rh-t.y(n.w+s));S.push(_i(`${o.id}:b`,o.id,"b",i(l,n.w+s,t.y(n.w+s)),i(a,n.w+s,t.y(n.w+s)),i(l,t.vr,t.rh),o.pitch_b,_=>[w*(_/x),c-m*(_/x)]))}if(h||p){let x=t.y(-r),_=t.y(n.w+s),v=[];h&&v.push([`${o.id}:c`,"c",i(a,n.w+s,_),i(a,-r,x),i(n.u0+b,t.vr,t.rh)]),p&&v.push([`${o.id}:d`,"d",i(l,-r,x),i(l,n.w+s,_),i(n.u1-f,t.vr,t.rh)]);for(let[k,P,I,z,A]of v){let C=qg(k,o.id,P,I,z,A);C&&S.push(C)}}return S}function qg(o,e,n,t,i,r){let s=go(St(i,t));if(s<.3)return null;let a=$t(St(i,t)),l=St(r,t),c=l[0]*a[0]+l[1]*a[1]+l[2]*a[2],d=[l[0]-a[0]*c,l[1]-a[1]*c,l[2]-a[2]*c],u=go(d);if(u<.3)return null;let h=$t(d),p=$t(Gd(a,h));p[1]<0&&(p=[-p[0],-p[1],-p[2]]);let b=$t([-h[0],0,-h[2]]),f=Math.atan2(h[1],Math.hypot(h[0],h[2]))/vi;return{key:o,section:e,side:n,flat:!1,o:t,eu:a,es:h,n:p,lu:s,ls:u,pitch:f,span:w=>{let S=Math.min(1,Math.max(0,w/u));return[c*S,s-(s-c)*S]},facing:[b[0],b[2]]}}function _i(o,e,n,t,i,r,s,a){let l=$t(St(i,t)),c=$t(St(r,t)),d=$t(Gd(l,c));d[1]<0&&(d=[-d[0],-d[1],-d[2]]);let u=$t([-c[0],0,-c[2]]);return{key:o,section:e,side:n,flat:!1,o:t,eu:l,es:c,n:d,lu:go(St(i,t)),ls:go(St(r,t)),pitch:s,span:a,facing:[u[0],u[2]]}}function Zg(o,e){if(!e)return o;let n=a=>{let[l,c]=Be({p:[0,0],c:e.c,s:e.s},[a[0],a[2]]);return[l,a[1],c]},[t,i]=Be(e,[o.o[0],o.o[2]]),[r,s]=Be({p:[0,0],c:e.c,s:e.s},o.facing);return{...o,o:[t,o.o[1],i],eu:n(o.eu),es:n(o.es),n:n(o.n),facing:[r,s]}}function Vd(o,e,n,t,i,r,s){let a=i-n>=r-t,l=a?i-n:r-t,c=a?r-t:i-n;return{key:`${o}:top`,section:e,side:"top",flat:!0,o:[n,s,t],eu:a?[1,0,0]:[0,0,1],es:a?[0,0,1]:[1,0,0],n:[0,1,0],lu:l,ls:c,pitch:0,span:()=>[0,l],facing:a?[0,1]:[1,0]}}function Ps(o){let e=o.module_w||Vg,n=o.module_h||Kg;return o.portrait===!1?[n,e]:[e,n]}function Kd(o){if(o.layout?.length)return o.layout.slice(0,40).map(t=>Math.max(0,Math.min(60,Math.round(t)||0)));let e=Math.max(1,Math.min(40,Math.round(o.rows)||1)),n=Math.max(1,Math.min(60,Math.round(o.cols)||1));return Array.from({length:e},()=>n)}function Is(o,e){return o.flat?Math.min(45,Math.max(0,e.tilt??15))*vi:o.wall?Math.min(90,Math.max(0,e.tilt??0))*vi:0}function Mt(o,e){let[n,t]=Ps(e),i=Kd(e),r=Math.max(1,...i),a=(i.length-1)*Ud(o,e)+t*Math.cos(Is(o,e));return[r*n+(r-1)*wi,a]}function Ud(o,e){let[,n]=Ps(e),t=Is(o,e);return o.wall?n*Math.cos(t)+wi:o.flat?n*Math.cos(t)+Math.max(.3,2*n*Math.sin(t)):n+wi}function Yg(o,e,n=!1){let[t,i]=Ps(e),r=[],s=Is(o,e),a=i*Math.cos(s),l=Ud(o,e),c=Kd(e),d=Math.max(1,...c),u=new Set(e.skip??[]),h=!!o.wall&&t>o.lu+1e-6,p=(f,m,w)=>[o.o[0]+o.eu[0]*f+o.es[0]*m+o.n[0]*w,o.o[1]+o.eu[1]*f+o.es[1]*m+o.n[1]*w,o.o[2]+o.eu[2]*f+o.es[2]*m+o.n[2]*w],b=(f,m)=>{if(o.unbounded)return!0;if(m<-1e-6||m>o.ls+1e-6)return!1;let[w,S]=o.span(m);return f>=w-1e-6&&f<=S+1e-6};return c.forEach((f,m)=>{let w=e.align==="right"?d-f:e.align==="center"?(d-f)/2:0;for(let S=0;S<f;S++){let x=`${m}:${S}`,_=u.has(x);if(_&&!n)continue;let v=e.u+(S+w)*(t+wi),k=e.v+m*l,P=v+t,I=k+(o.flat||o.wall?a:i);if(h){if(!(b((v+P)/2,k)&&b((v+P)/2,I)))continue}else if(![[v,k],[P,k],[P,I],[v,I]].every(([H,F])=>b(H,F)))continue;if(o.wall&&s>.001){let H=tn+i*Math.sin(s),[F,N]=e.flip?[H,tn]:[tn,H],O=[p(v,k,F),p(P,k,F),p(P,I,N),p(v,I,N)],B=e.flip?k:I,D=[v+.05,P-.05].map(Y=>[p(Y,B,0),p(Y,B,H)]);r.push({corners:O,posts:D,cell:x,skipped:_});continue}if(!o.flat){r.push({corners:[p(v,k,tn),p(P,k,tn),p(P,I,tn),p(v,I,tn)],posts:[],cell:x,skipped:_});continue}let z=.15,A=z+i*Math.sin(s),[C,$]=e.flip?[I,k]:[k,I],E=[p(v,C,z),p(P,C,z),p(P,$,A),p(v,$,A)];r.push({corners:E,posts:[v+.05,P-.05].flatMap(H=>[[p(H,C,0),p(H,C,z)],[p(H,$,0),p(H,$,A)]]),cell:x,skipped:_})}}),r}function St(o,e){return[o[0]-e[0],o[1]-e[1],o[2]-e[2]]}function go(o){return Math.hypot(o[0],o[1],o[2])}function $t(o){let e=go(o)||1;return[o[0]/e,o[1]/e,o[2]/e]}function Gd(o,e){return[o[1]*e[2]-o[2]*e[1],o[2]*e[0]-o[0]*e[2],o[0]*e[1]-o[1]*e[0]]}var Qg=.78,Xg=1.18;function jd(o){return{id:o.id,face:o.face,u:o.u,v:o.v,rows:1,cols:1,portrait:!0,tilt:0,module_w:o.w||Qg,module_h:o.h||Xg}}function Jg(o,e){let n=Yg(o,jd(e))[0];if(!n)return null;let t=i=>[i[0]-o.n[0]*.05,i[1]-o.n[1]*.05,i[2]-o.n[2]*.05];return[t(n.corners[0]),t(n.corners[1]),t(n.corners[2]),t(n.corners[3])]}function Ts(o,e,n){let t=e?Jg(e,n):null;if(!t)return null;let i=(t[0][0]+t[2][0])/2,r=(t[0][1]+t[2][1])/2,s=(t[0][2]+t[2][2])/2;for(let a of[...o.floors].sort((l,c)=>c.elevation-l.elevation)){if(a.elevation>r)continue;let l=a.rooms.find(c=>U([i,s],c.points));if(l)return{floor:a,roomId:l.id,corners:t}}return null}function yi(o,e){let n=o.settings.roof?.windows??[];if(!n.length)return[];let t=new Map(Je(o).map(i=>[i.key,i]));return n.filter(i=>Ts(o,t.get(i.face),i)?.roomId===e)}function qd(o,e){let[n,t]=Mt(o,e);return[o.o[0]+o.eu[0]*(e.u+n/2)+o.es[0]*(e.v+t/2),o.o[2]+o.eu[2]*(e.u+n/2)+o.es[2]*(e.v+t/2)]}function Zd(o,e,n=!1){let t=o.settings.roof;if(t.type==="custom"||t.type==="none"||n||t.sections?.length){Ms(o,e,n);return}let i=t.solar?.length||t.windows?.length?Je(o):[],r=h=>{let p=i.find(f=>f.key===h.face);if(!p)return null;let b=f=>[p.o[0]+p.eu[0]*f+p.es[0]*h.v,p.o[1]+p.eu[1]*f+p.es[1]*h.v,p.o[2]+p.eu[2]*f+p.es[2]*h.v];return{side:h.face.slice(5),left:b(h.u),right:b(h.u+Mt(p,h)[0])}},s=new Map((t.solar??[]).map(h=>[h.id,r(h)])),a=new Map((t.windows??[]).map(h=>[h.id,r(jd(h))]));Ms(o,e,n);let l=t.sections?.[0];if(!l||(o.floors=o.floors.map(h=>{let p=h.thermal;if(!p?.tanks.some(f=>f.roof_face?.startsWith("main:")))return h;let b=p.tanks.map(f=>f.roof_face?.startsWith("main:")?{...f,roof_face:l.id+f.roof_face.slice(4)}:f);return{...h,thermal:{...p,tanks:b}}}),!i.length))return;let c=Je(o),d=h=>Math.round(h*1e3)/1e3,u=(h,p)=>{let b=p?c.find(S=>S.key===`${l.id}:${p.side}`):null;if(!p||!b)return h;let f=S=>{let x=St(S,b.o);return[x[0]*b.eu[0]+x[1]*b.eu[1]+x[2]*b.eu[2],x[0]*b.es[0]+x[1]*b.es[1]+x[2]*b.es[2]]},[m,w]=f(p.left);return{...h,face:b.key,u:d(Math.min(m,f(p.right)[0])),v:d(w)}};t.solar&&(t.solar=t.solar.map(h=>u(h,s.get(h.id)))),t.windows&&(t.windows=t.windows.map(h=>u(h,a.get(h.id))))}var eb=new Set(["window","door","opening","garage_door"]),Pn=null;function tb(o,e,n,t){(!Pn||Pn.entities!==o.entities||Pn.building!==e)&&(Pn={entities:o.entities,building:e,rooms:new Map});let i=Pn.rooms.get(t.id);return i||(i=xn(o,n,t,yi(e,t.id)).shown,Pn.rooms.set(t.id,i)),i}function Pt(o,e,n){let t=n?e.floors.filter(r=>r.id===n):[...e.floors].sort((r,s)=>r.elevation-s.elevation),i=[];for(let r of t)for(let[s,a]of re(r).entries()){if(!a.name?.trim()||a.outdoor&&re(r).findIndex(m=>m.outdoor&&m.area_id===a.area_id&&m.name===a.name)<s)continue;let l=tb(o,e,r,a),c=l.filter(m=>V(m)==="light"&&o.states[m]),d=c.filter(m=>o.states[m].state==="on"),u=l.filter(m=>{let w=o.states[m];return V(m)==="binary"&&w?.state==="on"&&eb.has(String(w.attributes.device_class??""))}).length,h=l.some(m=>V(m)==="media"&&o.states[m]?.state==="playing"),p=We(o,r,a,"temperature"),b=p===null?null:xt(o,p);if(b===null&&a.climate?.temperature!=="none"){let m=l.filter(w=>V(w)==="climate").map(w=>o.states[w]?.attributes.current_temperature).find(w=>typeof w=="number");typeof m=="number"&&(b=m)}let f=We(o,r,a,"humidity");i.push({floorId:r.id,roomId:a.id,name:a.name,temp:b,humidity:f,lights:c,lightsOn:d,open:u,playing:h,active:d.length>0||u>0||h})}return i}function Yd(o){return o.lightsOn.length?["turn_off",o.lightsOn]:["turn_on",o.lights]}function Qd(o,e){return(e.settings.favorites??[]).filter(n=>o.states[n]).map(n=>{let[t,i]=ut(n);return{id:n,domain:t,service:i,on:t==="homeassistant"&&o.states[n].state==="on"}})}var In=(o,e=4)=>(o.length>e?[...o.slice(0,e),"\u2026"]:o).join(", ");function Xd(o){let e=new Set;return o.openings.filter(n=>(n.open||n.tilted)&&!e.has(n.id)&&!!e.add(n.id))}function Jd(o,e){let n=[];for(let u of o.alerts)n.push({kind:"alert",level:2,title:u.text,detail:"",targets:[u]});let t=Xd(o);if(t.length){let u=t.map(p=>p.tilted?`${p.room} (${e.tilted})`:p.room).filter(Boolean),h=t.map(p=>({entity:p.entity,opening:p.id,floorId:p.floorId,roomId:p.roomId,label:[p.room,p.name,p.tilted?`(${e.tilted})`:""].filter(Boolean).join(" ")}));n.push({kind:"open",level:1,title:e.open(t.length),detail:In([...new Set(u)]),targets:h})}if(o.unlocked.length&&n.push({kind:"unlocked",level:1,title:e.unlocked(o.unlocked.length),detail:In(o.unlocked.map(u=>u.name)),targets:o.unlocked.map(u=>({entity:u.entity,floorId:u.floorId,roomId:u.roomId,label:u.name})),action:{kind:"lock",entities:o.unlocked.flatMap(u=>u.entity?[u.entity]:[])}}),o.people.length){let u=o.people.filter(f=>f.home),h=o.people.filter(f=>!f.home),p=u.length?`${e.home}: ${In(u.map(f=>f.room?`${f.name} (${f.room})`:f.name))}`:e.nobodyHome,b=u.filter(f=>f.roomId).map(f=>({floorId:f.floorId,roomId:f.roomId,label:`${f.name} \xB7 ${f.room}`}));n.push({kind:"people",level:0,title:p,detail:h.length?`${e.away}: ${In(h.map(f=>f.name))}`:"",targets:b})}let i=o.household.filter(u=>u.hot),r=o.household.filter(u=>!u.hot);for(let u of i)n.push({kind:"household",level:1,title:u.text,detail:"",targets:u.entity?[{entity:u.entity}]:[]});r.length&&n.push({kind:"household",level:0,title:r[0].text,detail:In(r.slice(1).map(u=>u.text),3),targets:[]});let s=o.lights.filter(u=>u.count>0),a=s.reduce((u,h)=>u+h.count,0);if(a){let u=s.flatMap(h=>h.on??[]);n.push({kind:"lights",level:0,title:e.lights(a),detail:In(s.map(h=>h.room)),targets:s.map(h=>({floorId:h.floorId,roomId:h.roomId,label:h.count>1?`${h.room} (${h.count})`:h.room})),...u.length?{action:{kind:"lights_off",entities:u}}:{}})}for(let u of o.cars){let h=u.soc!==null?`${Math.round(u.soc)} %`:"",p=u.present?u.charging?e.charging:"":e.carAway;(p||h)&&n.push({kind:"car",level:0,title:u.name,detail:[p,h].filter(Boolean).join(" \xB7 "),targets:[]})}let l=o.energy;if(l&&(l.consumption!==null||l.solar!==null)){let u=[];l.solar!==null&&l.solar>5&&u.push(`${e.energySolar} ${e.watts(l.solar)}`),l.grid!==null&&Math.abs(l.grid)>5&&u.push(`${l.grid<0?e.energyFeed:e.energyGrid} ${e.watts(Math.abs(l.grid))}`),l.soc!==null&&u.push(`${e.battery} ${Math.round(l.soc)} %`),n.push({kind:"energy",level:0,title:l.consumption!==null?`${e.energyUse} ${e.watts(l.consumption)}`:u.shift(),detail:u.join(" \xB7 "),targets:[]})}let c=u=>u.level===2?0:o.away&&u.kind==="people"?1:u.level===1?2:3,d=n.map((u,h)=>({it:u,n:h})).sort((u,h)=>c(u.it)-c(h.it)||u.n-h.n).map(u=>u.it);return d.some(u=>u.level>0)||d.unshift({kind:"calm",level:0,title:e.calm,detail:e.calmDetail,targets:[]}),d}function eu(o){let e=o.filter(r=>r.level===2);if(e.length)return{text:e.length>1?`${e[0].title} (+${e.length-1})`:e[0].title,level:2};let n=o.filter(r=>r.level===1),t=o.find(r=>r.kind==="lights");return n.length?{text:[...n.slice(0,2).map(r=>r.title),...t&&n.length<2?[t.title]:[]].join(" \xB7 "),level:1}:{text:[o.find(r=>r.kind==="calm")?.title??"",t?.title??""].filter(Boolean).join(" \xB7 "),level:0}}function tu(o,e){let n=[];for(let t of Xd(o))n.push({kind:"open",title:[t.room,t.name,t.tilted?`(${e.tilted})`:""].filter(Boolean).join(" \xB7 "),target:{entity:t.entity,opening:t.id,floorId:t.floorId,roomId:t.roomId}});for(let t of o.unlocked)n.push({kind:"unlocked",title:t.name,target:{entity:t.entity,floorId:t.floorId,roomId:t.roomId},...t.entity?{action:{kind:"lock",entities:[t.entity]}}:{}});for(let t of o.lights)t.count<=0||n.push({kind:"lights",title:`${t.room} \xB7 ${e.lights(t.count)}`,target:{floorId:t.floorId,roomId:t.roomId},...t.on?.length?{action:{kind:"lights_off",entities:t.on}}:{}});return n}var nb=new Set(["lights","climate","action","link"]);function Es(o){if(!Array.isArray(o))return[];let e=[];for(let n of o)if(!(!n||typeof n!="object"||!nb.has(String(n.kind)))&&!(n.kind==="action"&&!/^[a-z_]+\.[a-z0-9_]+$/.test(String(n.entity??"")))&&!(n.kind==="link"&&!/^\/[^/]/.test(String(n.path??"")))&&(e.push({kind:n.kind,name:typeof n.name=="string"?n.name.slice(0,24):void 0,icon:typeof n.icon=="string"?n.icon.slice(0,4):void 0,entity:n.entity,path:n.path}),e.length===2))break;return e}function nu(o,e){return[...o].sort((n,t)=>n.elevation-t.elevation).map(n=>{let t=e.filter(i=>i.floorId===n.id);return{id:n.id,name:n.name,rooms:t,lightsOn:t.reduce((i,r)=>i+r.lightsOn.length,0)}}).filter(n=>n.rooms.length>0)}function ou(o,e,n,t,i=[]){let r=o.length===2?o.map(s=>({id:`floor:${s.id}`,label:s.name,badge:s.lightsOn})):o.length?[{id:"rooms",label:"",badge:o.reduce((s,a)=>s+a.lightsOn,0)}]:[];return[{id:"now",label:"",badge:e},...r,...t?[{id:"covers",label:"",badge:n}]:[],...i,{id:"more",label:"",badge:0}]}var ob=5;function iu(o,e=ob){let n=[...o];if(n.length>e){let i=n.filter(r=>r.id.startsWith("floor:"));if(i.length>1){let r=n.indexOf(i[0]);n=n.filter(s=>!s.id.startsWith("floor:")),n.splice(r,0,{id:"rooms",label:"",badge:i.reduce((s,a)=>s+a.badge,0)})}}let t=[];for(;n.length>e;){let i=n.length-2;if(i<1||n[i].id==="rooms"||n[i].id.startsWith("floor:"))break;t.unshift(...n.splice(i,1))}return{bar:n,over:t}}function ru(o,e,n,t){let i=typeof t=="number"&&Number.isFinite(t)?Math.round(t):null;return{entity:o,name:e,position:i,shut:n==="closed"||i===0}}var ib={alert:"\u26A0\uFE0F",open:"\u{1FA9F}",unlocked:"\u{1F513}",people:"\u{1F464}",household:"\u{1F9FA}",lights:"\u{1F4A1}",energy:"\u26A1",car:"\u{1F697}",calm:"\u2705"},rb={open:"\u{1FA9F}",unlocked:"\u{1F513}",lights:"\u{1F4A1}"},As=class extends ne{static properties={items:{attribute:!1},stops:{attribute:!1},labels:{attribute:!1},favorites:{attribute:!1},summary:{attribute:!1},mode:{reflect:!0},_open:{state:!0},_step:{state:!0},_did:{state:!0}};constructor(){super(),this.items=[],this.stops=[],this.favorites=[],this.summary={text:"",level:0},this.mode="bar",this._open=null,this._step=0,this._did=0}fire(e,n){this.dispatchEvent(new CustomEvent(e,{detail:n,bubbles:!0,composed:!0}))}willUpdate(e){e.has("mode")&&(this._open=null,this.mode==="check"&&(this._step=0,this._did=0))}updated(e){if(this.mode==="check"&&(e.has("mode")||e.has("_step"))){let n=this.stops[this._step];n&&this.fire("now-go",n.target)}}tapRow(e,n){if(e.targets.length){if(e.targets.length===1)return this.fire("now-go",e.targets[0]);this._open=this._open===n?null:n}}actLabel(e){return e.kind==="lock"?this.labels.lock:this.labels.lightsOff}renderBar(){return g`<button class="bar level${this.summary.level}" @click=${()=>this.fire("now-mode","page")}>
      <span class="dot" aria-hidden="true"></span>
      <span class="sum">${this.summary.text}</span>
      <span class="go" aria-hidden="true">›</span>
    </button>`}renderPage(){return g`<header>
        <b>${this.labels.title}</b>
        <button class="x" aria-label=${this.labels.close} @click=${()=>this.fire("now-mode","bar")}>✕</button>
      </header>
      ${this.favorites.length?g`<div class="favs">${this.favorites.map(e=>g`<button @click=${()=>this.fire("now-fav",e.entity)}>★ ${e.name}</button>`)}</div>`:y}
      <ul>
        ${this.items.map((e,n)=>{let t=e.targets.length>1,i=this._open===n;return g`<li class="level${e.level}">
            <div class="line">
              <button class="row" ?disabled=${!e.targets.length} aria-expanded=${t?i:y} @click=${()=>this.tapRow(e,n)}>
                <span class="icon" aria-hidden="true">${ib[e.kind]}</span>
                <span class="text"><b>${e.title}</b>${e.detail?g`<small>${e.detail}</small>`:y}</span>
                ${e.targets.length?g`<span class="go" aria-hidden="true">${t?i?"\u25BE":"\u25B8":"\u203A"}</span>`:y}
              </button>
              ${e.action?g`<button class="act" @click=${()=>this.fire("now-act",e.action)}>${this.actLabel(e.action)}</button>`:y}
            </div>
            ${t&&i?g`<div class="places">
                  ${e.targets.map(r=>g`<button class="place" @click=${()=>this.fire("now-go",r)}>${r.label??""}<span aria-hidden="true">›</span></button>`)}
                </div>`:y}
          </li>`})}
      </ul>
      <footer>
        <button class="check" @click=${()=>this.fire("now-mode","check")}>
          <b>🚪 ${this.labels.check}</b>
          <small>${this.labels.checkHint}</small>
        </button>
      </footer>`}renderCheck(){let e=this.stops[this._step],n=g`<button class="x" aria-label=${this.labels.close} @click=${()=>this.fire("now-mode","bar")}>✕</button>`;if(!e)return g`<div class="card">
        <div class="card-top"><b>✅ ${this.stops.length?this.labels.checkDone:this.labels.checkNothing}</b>${n}</div>
        <div class="card-btns"><button class="primary" @click=${()=>this.fire("now-mode","bar")}>${this.labels.done}</button></div>
      </div>`;let t=()=>this._step+=1,i=this.stops.slice(this._step).filter(s=>s.kind==="lights"&&s.action),r=e.kind==="lights"&&i.length>1?[...new Set(i.flatMap(s=>s.action.entities))]:null;return g`<div class="card">
      <div class="card-top">
        <span class="icon" aria-hidden="true">${rb[e.kind]}</span>
        <span class="text"><b>${e.title}</b><small>${this._step+1} / ${this.stops.length}${e.kind==="open"?g` · ${this.labels.windowHint}`:y}</small></span>
        ${n}
      </div>
      <div class="card-btns">
        ${e.action?g`<button
              class="primary"
              @click=${()=>{this.fire("now-act",e.action),this._did+=1,t()}}
            >
              ${this.actLabel(e.action)}
            </button>`:y}
        <button @click=${t}>${this.labels.next}</button>
      </div>
      ${r?g`<div class="card-btns">
            <button
              @click=${()=>{this.fire("now-act",{kind:"lights_off",entities:r}),this._step=this.stops.length}}
            >
              ${this.labels.allLightsOff.replace("{n}",String(r.length))}
            </button>
          </div>`:y}
    </div>`}render(){return this.mode==="page"?this.renderPage():this.mode==="check"?this.renderCheck():this.renderBar()}static styles=te`
    :host {
      display: flex;
      flex-direction: column;
      min-height: 0;
      color: #e8f0ff;
      font: 14px/1.3 var(--hs3d-font, system-ui, sans-serif);
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
    }
    /* ---- the line under the house */
    .bar {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      min-height: 44px;
      padding: 8px 14px;
      background: #0e1626;
      border: 1px solid rgba(120, 160, 255, 0.25);
      border-radius: 999px;
      text-align: left;
    }
    .dot {
      flex: none;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #3ddc84;
    }
    .level1 .dot {
      background: #ffb547;
    }
    .level2 .dot {
      background: #ff5a5a;
    }
    .bar.level2 {
      border-color: #ff5a5a;
    }
    .sum {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-weight: 600;
    }
    .go {
      flex: none;
      opacity: 0.6;
    }
    /* ---- the page */
    :host([mode="page"]) {
      background: #0b1220;
    }
    header {
      display: flex;
      align-items: center;
      padding: 14px 10px 8px 18px;
    }
    header b {
      flex: 1;
      font-size: 19px;
    }
    .x {
      flex: none;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: none;
      border: 0;
      font-size: 18px;
    }
    ul {
      list-style: none;
      margin: 0;
      padding: 0 10px;
      overflow-y: auto;
      overscroll-behavior: contain;
      flex: 1;
      min-height: 0;
    }
    li {
      border-radius: 14px;
      margin-bottom: 6px;
      background: #121c30;
    }
    li.level2 {
      background: rgba(255, 70, 70, 0.18);
    }
    .line {
      display: flex;
      align-items: center;
      gap: 6px;
      padding-right: 8px;
    }
    .row {
      display: flex;
      align-items: center;
      gap: 10px;
      flex: 1;
      min-width: 0;
      min-height: 56px;
      padding: 10px 6px 10px 12px;
      background: none;
      border: 0;
      text-align: left;
    }
    .row:disabled {
      cursor: default;
    }
    .icon {
      flex: none;
      width: 28px;
      text-align: center;
      font-size: 19px;
    }
    .text {
      flex: 1;
      min-width: 0;
      display: grid;
      gap: 2px;
    }
    .text b {
      font-weight: 600;
      font-size: 15px;
    }
    .text small {
      opacity: 0.75;
      font-size: 13px;
    }
    .level2 .text b {
      color: #ff9a9a;
    }
    .level1 .text b {
      color: #ffc46b;
    }
    .act {
      flex: none;
      min-height: 40px;
      padding: 8px 14px;
      border-radius: 999px;
      border: 1px solid #00e5ff;
      background: rgba(0, 229, 255, 0.12);
      color: #7df3ff;
      font-weight: 600;
    }
    .places {
      display: grid;
      gap: 2px;
      padding: 0 8px 8px 50px;
    }
    .place {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      min-height: 40px;
      align-items: center;
      padding: 6px 10px;
      border-radius: 10px;
      background: rgba(120, 160, 255, 0.1);
      border: 0;
      text-align: left;
    }
    footer {
      padding: 8px 10px calc(10px + env(safe-area-inset-bottom, 0px));
    }
    .check {
      display: grid;
      gap: 2px;
      width: 100%;
      padding: 12px 16px;
      border-radius: 14px;
      border: 1px solid rgba(120, 160, 255, 0.3);
      background: #16233c;
      text-align: left;
    }
    .check b {
      font-size: 15px;
    }
    .check small {
      opacity: 0.75;
    }
    .favs {
      display: flex;
      gap: 8px;
      padding: 0 10px 10px;
      overflow-x: auto;
    }
    .favs button {
      flex: none;
      min-height: 46px;
      padding: 8px 16px;
      border-radius: 14px;
      border: 1px solid rgba(120, 160, 255, 0.3);
      background: #16233c;
      font-weight: 600;
    }
    /* ---- the house check */
    .card {
      background: #0e1626;
      border: 1px solid rgba(120, 160, 255, 0.3);
      border-radius: 16px;
      padding: 8px 8px 10px 12px;
    }
    .card-top {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .card-top > b {
      flex: 1;
      font-size: 15px;
      padding: 6px 0;
    }
    .card-btns {
      display: flex;
      gap: 8px;
      padding: 6px 4px 0 0;
    }
    .card-btns button {
      flex: 1;
      min-height: 44px;
      border-radius: 999px;
      border: 1px solid rgba(120, 160, 255, 0.35);
      background: #16233c;
      font-weight: 600;
    }
    .card-btns .primary {
      border-color: #00e5ff;
      background: #00e5ff;
      color: #06101c;
    }
  `};customElements.get("hs3d-now-list")||customElements.define("hs3d-now-list",As);var sb={now:"\u25CF",rooms:"\u25A6",covers:"\u25A4",more:"\u22EF"},zs=class extends ne{static properties={slots:{attribute:!1},floors:{attribute:!1},covers:{attribute:!1},more:{attribute:!1},group:{attribute:!1},labels:{attribute:!1},sheet:{},floorId:{},active:{},level:{type:Number},attention:{},roomId:{}};constructor(){super(),this.slots=[],this.floors=[],this.covers=[],this.more=[],this.group=null,this.sheet=null,this.floorId=null,this.active=null,this.level=0,this.attention="",this.roomId=null}fire(e,n){this.dispatchEvent(new CustomEvent(e,{detail:n,bubbles:!0,composed:!0}))}slotLabel(e){return e.label||(e.id==="now"?this.labels.now:e.id==="rooms"?this.labels.rooms:e.id==="covers"?this.labels.covers:this.labels.more)}renderRooms(){let e=this.floors.find(n=>n.id===this.floorId)??this.floors[0];return e?g`${this.floors.length>1&&this.slots.some(n=>n.id==="rooms")?g`<div class="tabs">${this.floors.map(n=>g`<button aria-pressed=${n.id===e.id} @click=${()=>this.fire("nav-floor",n.id)}>${n.name}</button>`)}</div>`:y}
      <div class="tiles">
        <button class="tile whole" @click=${()=>this.fire("nav-room",{floorId:e.id,roomId:null})}><b>${this.labels.wholeFloor}</b><small>${e.name}</small></button>
        ${e.rooms.map(n=>g`<button class="tile ${n.active?"on":""}" aria-pressed=${n.roomId===this.roomId} @click=${()=>this.fire("nav-room",{floorId:n.floorId,roomId:n.roomId})}>
            <b>${n.name}</b>
            <small>${n.temp!==null?`${n.temp.toLocaleString(void 0,{maximumFractionDigits:1})}\xB0`:""}</small>
            <span class="marks">
              ${n.lightsOn.length?g`<span class="mark light">💡 ${n.lightsOn.length}</span>`:y} ${n.open?g`<span class="mark open">🪟 ${n.open}</span>`:y}
              ${n.playing?g`<span class="mark">♪</span>`:y}
            </span>
          </button>`)}
      </div>`:y}renderCovers(){let e=(n,t)=>this.fire("nav-cover",{entities:n,service:t});return g`${this.covers.map(n=>g`<section>
        <header>
          <b>${n.name}</b>
          <button @click=${()=>e(n.items.map(t=>t.entity),"open_cover")}>▲ ${this.labels.allUp}</button>
          <button @click=${()=>e(n.items.map(t=>t.entity),"close_cover")}>▼ ${this.labels.allDown}</button>
        </header>
        ${n.items.map(t=>g`<div class="cover">
            <span class="name">${t.name}</span>
            <span class="pos">${t.position!==null?`${t.position} %`:""}</span>
            <button aria-label="▲" @click=${()=>e([t.entity],"open_cover")}>▲</button>
            <button aria-label="■" @click=${()=>e([t.entity],"stop_cover")}>■</button>
            <button aria-label="▼" @click=${()=>e([t.entity],"close_cover")}>▼</button>
          </div>`)}
      </section>`)}`}renderGroup(){let e=this.group;if(!e)return y;let n=(t,i)=>this.fire("nav-group",{entities:t,on:i});return g`${e.floors.map(t=>g`<section>
        <header>
          <b>${t.name}</b>
          ${e.allOn?g`<button @click=${()=>n(t.items.map(i=>i.entity),!0)}>${this.labels.allOn}</button>`:y}
          <button @click=${()=>n(t.items.filter(i=>i.on).map(i=>i.entity),!1)}>${this.labels.allOff}</button>
        </header>
        ${t.items.map(i=>g`<div class="cover">
            <span class="name">${i.name}</span>
            <span class="pos">${i.detail}</span>
            <button class="power" aria-pressed=${i.on} @click=${()=>n([i.entity],!i.on)}>${i.on?this.labels.on:this.labels.off}</button>
          </div>`)}
      </section>`)}`}renderMore(){return g`<div class="more">
      ${this.more.map(e=>g`<button aria-pressed=${e.pressed===void 0?y:e.pressed} @click=${()=>this.fire("nav-more",e.id)}>
          <span class="icon" aria-hidden="true">${e.icon}</span>
          <span class="text"><b>${e.label}</b>${e.hint?g`<small>${e.hint}</small>`:y}</span>
          ${e.pressed===void 0?y:g`<span class="switch" aria-hidden="true"></span>`}
        </button>`)}
    </div>`}render(){let e=this.sheet==="rooms"?"":this.sheet==="covers"?this.labels.covers:this.sheet==="more"?this.labels.more:this.sheet==="group"?this.group?.title??"":"";return g`${this.sheet?g`<div class="veil" @click=${()=>this.fire("nav-close")}></div>
            <div class="sheet" role="dialog">
              ${e?g`<h3>${e}</h3>`:y} ${this.sheet==="rooms"?this.renderRooms():this.sheet==="covers"?this.renderCovers():this.sheet==="group"?this.renderGroup():this.renderMore()}
            </div>`:y}
      ${this.attention&&!this.sheet&&this.active!=="now"?g`<button class="attention level${this.level}" @click=${()=>this.fire("nav-slot","now")}><span class="dot"></span><span class="sum">${this.attention}</span><span aria-hidden="true">›</span></button>`:y}
      <nav>
        ${this.slots.map(n=>g`<button class="slot" aria-pressed=${this.active===n.id} @click=${()=>this.fire("nav-slot",n.id)}>
            <span class="glyph ${n.id==="now"?`dot level${this.level}`:""}" aria-hidden="true">${n.id==="now"?"":n.icon?n.icon:n.id.startsWith("floor:")?"\u25A6":sb[n.id]}</span>
            <span class="label">${this.slotLabel(n)}</span>
            ${n.badge?g`<span class="badge">${n.badge}</span>`:y}
          </button>`)}
      </nav>`}static styles=te`
    :host {
      display: block;
      color: #e8f0ff;
      font: 14px/1.3 var(--hs3d-font, system-ui, sans-serif);
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
    }
    nav {
      position: relative;
      z-index: 3;
      display: flex;
      gap: 2px;
      padding: 6px 6px calc(6px + env(safe-area-inset-bottom, 0px));
      background: #0b1220;
      border-top: 1px solid rgba(120, 160, 255, 0.22);
    }
    .slot {
      position: relative;
      flex: 1 1 0;
      min-width: 0;
      min-height: 52px;
      display: grid;
      justify-items: center;
      align-content: center;
      gap: 3px;
      background: none;
      border: 0;
      border-radius: 14px;
      padding: 4px 2px;
    }
    .slot[aria-pressed="true"] {
      background: rgba(0, 229, 255, 0.16);
      color: #7df3ff;
    }
    .glyph {
      font-size: 18px;
      line-height: 20px;
      height: 20px;
    }
    .dot {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: #3ddc84;
      display: inline-block;
    }
    .glyph.dot {
      margin-top: 3px;
      height: 14px;
    }
    .level1.dot,
    .level1 .dot {
      background: #ffb547;
    }
    .level2.dot,
    .level2 .dot {
      background: #ff5a5a;
    }
    .label {
      font-size: 11.5px;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .badge {
      position: absolute;
      top: 2px;
      left: calc(50% + 8px);
      min-width: 18px;
      height: 18px;
      padding: 0 5px;
      box-sizing: border-box;
      border-radius: 9px;
      background: #ffb547;
      color: #1a1200;
      font-size: 11px;
      font-weight: 700;
      line-height: 18px;
      text-align: center;
    }
    .attention {
      position: relative;
      z-index: 3;
      display: flex;
      align-items: center;
      gap: 10px;
      width: calc(100% - 16px);
      margin: 0 8px 6px;
      min-height: 40px;
      padding: 6px 14px;
      border-radius: 999px;
      background: #0e1626;
      border: 1px solid rgba(255, 181, 71, 0.6);
      text-align: left;
    }
    .attention.level2 {
      border-color: #ff5a5a;
    }
    .sum {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-weight: 600;
    }
    .veil {
      position: fixed;
      inset: 0;
      z-index: 1;
      background: rgba(0, 0, 0, 0.45);
    }
    .sheet {
      position: relative;
      z-index: 2;
      max-height: 62vh;
      overflow-y: auto;
      overscroll-behavior: contain;
      margin: 0 8px 6px;
      padding: 12px;
      border-radius: 18px;
      background: #0e1626;
      border: 1px solid rgba(120, 160, 255, 0.25);
    }
    h3 {
      margin: 0 0 10px 4px;
      font-size: 17px;
    }
    .tabs {
      display: flex;
      gap: 6px;
      margin-bottom: 10px;
      overflow-x: auto;
    }
    .tabs button {
      flex: none;
      min-height: 38px;
      padding: 6px 14px;
      border-radius: 999px;
      border: 1px solid rgba(120, 160, 255, 0.3);
      background: none;
    }
    .tabs button[aria-pressed="true"] {
      background: #00e5ff;
      border-color: #00e5ff;
      color: #06101c;
      font-weight: 600;
    }
    .tiles {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
      gap: 8px;
    }
    .tile {
      position: relative;
      min-height: 76px;
      display: grid;
      align-content: start;
      gap: 2px;
      padding: 10px;
      border-radius: 14px;
      border: 1px solid rgba(120, 160, 255, 0.2);
      background: #121c30;
      text-align: left;
    }
    .tile.on {
      border-color: rgba(255, 196, 107, 0.7);
      background: #1d2334;
    }
    .tile[aria-pressed="true"] {
      border-color: #00e5ff;
    }
    .tile.whole {
      background: #16233c;
    }
    .tile b {
      font-size: 14px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .tile small {
      opacity: 0.75;
      min-height: 16px;
    }
    .marks {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      font-size: 12px;
    }
    .mark.light {
      color: #ffc46b;
    }
    section + section {
      margin-top: 14px;
    }
    section header {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 6px;
    }
    section header b {
      flex: 1;
      font-size: 15px;
    }
    section header button,
    .cover button {
      min-height: 40px;
      min-width: 44px;
      padding: 6px 12px;
      border-radius: 999px;
      border: 1px solid rgba(120, 160, 255, 0.3);
      background: #16233c;
    }
    .cover .power {
      min-width: 60px;
    }
    .cover .power[aria-pressed="true"] {
      background: #ffb02e;
      border-color: #ffb02e;
      color: #1a1205;
      font-weight: 600;
    }
    .cover {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 4px 0;
    }
    .cover .name {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .cover .pos {
      opacity: 0.7;
      font-size: 12.5px;
      min-width: 44px;
      text-align: right;
    }
    .more {
      display: grid;
      gap: 6px;
    }
    .more button {
      display: flex;
      align-items: center;
      gap: 12px;
      min-height: 54px;
      padding: 8px 12px;
      border-radius: 14px;
      border: 1px solid rgba(120, 160, 255, 0.2);
      background: #121c30;
      text-align: left;
    }
    .more .icon {
      flex: none;
      width: 28px;
      text-align: center;
      font-size: 19px;
    }
    .more .text {
      flex: 1;
      display: grid;
      gap: 2px;
    }
    .more small {
      opacity: 0.75;
      font-size: 12.5px;
    }
    .switch {
      flex: none;
      width: 38px;
      height: 22px;
      border-radius: 11px;
      background: #33425c;
      position: relative;
    }
    .switch::after {
      content: "";
      position: absolute;
      top: 3px;
      left: 3px;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: #e8f0ff;
      transition: left 0.15s;
    }
    button[aria-pressed="true"] .switch {
      background: #00e5ff;
    }
    button[aria-pressed="true"] .switch::after {
      left: 19px;
    }
  `};customElements.get("hs3d-phone-nav")||customElements.define("hs3d-phone-nav",zs);var Rs=class extends ne{static properties={hass:{attribute:!1},building:{attribute:!1},view:{attribute:!1},floorId:{attribute:!1},roomId:{attribute:!1},extras:{attribute:!1},solo:{type:Boolean},hide:{attribute:!1},places:{attribute:!1},_own:{state:!0},start:{attribute:!1},watts:{attribute:!1},mode:{reflect:!0},_sheet:{state:!0},_navFloor:{state:!0}};started=!1;stops=[];lastFloors=[];constructor(){super(),this.building=null,this.view=()=>null,this.floorId=null,this.roomId=null,this.extras=[],this.solo=!1,this.hide=[],this.start=void 0,this.places=void 0,this._own=0,this.watts=e=>`${Math.round(e)} W`,this.mode="bar",this._sheet=null,this._navFloor=null}t(e){return T(this.hass,e)}fire(e,n){this.dispatchEvent(new CustomEvent(e,{detail:n,bubbles:!0,composed:!0}))}words(){let e=(n,t)=>i=>this.t(i===1?n:t).replace("{n}",String(i));return{open:e("now_open_one","now_open"),tilted:this.t("now_tilted"),unlocked:e("now_unlocked_one","now_unlocked"),home:this.t("now_home"),away:this.t("now_away"),nobodyHome:this.t("now_nobody"),lights:e("now_lights_one","now_lights"),energyUse:this.t("energy_consumption"),energySolar:this.t("energy_solar"),energyGrid:this.t("energy_grid_import"),energyFeed:this.t("energy_grid_export"),battery:this.t("now_battery"),charging:this.t("wallbox_charging"),carAway:this.t("now_car_away"),calm:this.t("now_calm"),calmDetail:this.t("now_calm_detail"),watts:this.watts}}setMode(e){if(e==="check"){let n=this.view()?.nowInput();this.stops=n?tu(n,this.words()):[]}this.mode==="check"&&e!=="check"&&this.fire("phone-room",{floorId:this.floorId,roomId:null}),e==="check"!=(this.mode==="check")&&this.view()?.quietCards?.(e==="check"),this._sheet=null,this.mode=e,this.fire("phone-mode",e)}updated(){this.started||!this.hass||!this.building||(this.started=!0,this.start==="now"&&this.mode==="bar"&&this.setMode("page"))}openList(){this.setMode("page")}go(e){this.mode==="page"&&this.setMode("bar"),this.view()?.showNow(e)}act(e){!this.hass||!e.entities.length||(e.kind==="lock"?this.hass.callService("lock","lock",{entity_id:e.entities}):this.hass.callService("homeassistant","turn_off",{entity_id:e.entities}))}fav(e){let[n,t]=ut(e);this.hass?.callService(n,t,{entity_id:e})}groupOf(e){let n=this.hass,t=this.building;if(!n||!t||e.kind!=="lights"&&e.kind!=="climate")return null;let i=e.kind==="lights",r=l=>typeof l=="number"?`${l.toLocaleString(n.language,{maximumFractionDigits:1})}\xB0`:"",s=l=>{let c=n.states[l],d=c?.attributes??{},u=i?c?.state==="on":!!c&&c.state!=="off"&&c.state!=="unavailable"&&c.state!=="unknown",h=i?u&&typeof d.brightness=="number"?`${Math.round(d.brightness/2.55)} %`:"":[r(d.current_temperature),u?r(d.temperature):""].filter(Boolean).join(" \u2192 ");return{entity:l,name:G(n,l),on:u,detail:h}},a=[...t.floors].sort((l,c)=>l.elevation-c.elevation).map(l=>({id:l.id,name:l.name,items:(i?kn(n,l).lights:xd(n,l)).map(s)})).filter(l=>l.items.length);return{title:e.name||this.t(i?"nav_lights":"nav_climate"),allOn:i,floors:a}}switchGroup(e,n){let t=this.hass;if(!t||!e.length)return;let i=e.filter(s=>s.startsWith("climate.")),r=e.filter(s=>!s.startsWith("climate."));r.length&&t.callService("homeassistant",n?"turn_on":"turn_off",{entity_id:r});for(let s of i){let a=t.states[s]?.attributes.hvac_modes??[],l=n?["heat","auto","heat_cool"].find(c=>a.includes(c))??a.find(c=>c!=="off"):"off";l&&(n||a.includes("off")||!a.length)&&t.callService("climate","set_hvac_mode",{entity_id:s,hvac_mode:l})}}tapSlot(e,n){if(e==="now")return this.setMode(this.mode==="page"?"bar":"page");if(this.mode!=="bar"&&this.setMode("bar"),e.startsWith("own:")){let s=Number(e.slice(4)),a=Es(this.places)[s];if(!a)return;if(a.kind==="action"&&a.entity){this._sheet=null;let[l,c]=ut(a.entity);this.hass?.callService(l,c==="toggle"?"turn_on":c,{entity_id:a.entity})}else if(a.kind==="link"&&a.path)this._sheet=null,this.fire("phone-link",a.path);else{let l=this._sheet==="group"&&this._own===s;this._own=s,this._sheet=l?null:"group"}return}let t=e.startsWith("floor:")?e.slice(6):null,i=t||e==="rooms"?"rooms":e==="covers"?"covers":"more",r=this._sheet===i&&(!t||t===this._navFloor);this._sheet=r?null:i,i==="rooms"&&(this._navFloor=t??(n.some(s=>s.id===this.floorId)?this.floorId:n[0]?.id??null))}tapMore(e){this._sheet=null,e==="check"?this.setMode("check"):e==="house"?this.fire("phone-room",{floorId:null,roomId:null}):e==="solo"?this.fire("phone-solo",!this.solo):e==="find"?this.view()?.openFind?.():e.startsWith("slot:")?this.tapSlot(e.slice(5),this.lastFloors):this.fire("phone-more",e)}render(){let e=this.hass,n=this.building;if(!e||!n)return y;let t=this.view()?.nowInput()??null,i=this.words();t?.away&&(i.calm=this.t("now_calm_away"));let r=t?Jd(t,i):[],s=t?eu(r):{text:"",level:0},a=nu(n.floors,Pt(e,n,null)),l=[...n.floors].sort((k,P)=>k.elevation-P.elevation).map(k=>({id:k.id,name:k.name,items:kn(e,k).covers.map(P=>ru(P,G(e,P),e.states[P]?.state,e.states[P]?.attributes.current_position))})).filter(k=>k.items.length),c=l.reduce((k,P)=>k+P.items.filter(I=>I.shut).length,0),d=new Set(this.hide??[]),u=Es(this.places),h=u.map(k=>this.groupOf(k)),p={lights:"\u{1F4A1}",climate:"\u{1F321}",action:"\u25B6",link:"\u2197"},b=u.map((k,P)=>({id:`own:${P}`,label:k.name||(k.kind==="lights"?this.t("nav_lights"):k.kind==="climate"?this.t("nav_climate"):k.kind==="action"&&k.entity?G(e,k.entity):this.t("nav_page")),icon:k.icon||p[k.kind],badge:k.kind==="lights"?h[P]?.floors.reduce((I,z)=>I+z.items.filter(A=>A.on).length,0)??0:0})).filter((k,P)=>h[P]?h[P].floors.length>0:u[P].kind==="link"||!!e.states[u[P].entity??""]),{bar:f,over:m}=iu(ou(d.has("rooms")?[]:a,r.filter(k=>k.level>0).length,c,l.length>0&&!d.has("covers"),b));this.lastFloors=a;let w=this.mode==="page"?"now":this._sheet==="rooms"?f.some(k=>k.id==="rooms")?"rooms":`floor:${this._navFloor}`:this._sheet==="group"?`own:${this._own}`:this._sheet,S={title:this.t("now_title"),close:this.t("close"),lightsOff:this.t("now_lights_off"),lock:this.t("now_lock"),check:this.t("now_check"),checkHint:this.t("now_check_hint"),next:this.t("now_next"),done:this.t("now_done"),checkDone:this.t("now_check_done"),checkNothing:this.t("now_check_nothing"),windowHint:this.t("now_window_hint"),allLightsOff:this.t("now_all_lights_off")},x={now:this.t("nav_now"),rooms:this.t("nav_rooms"),covers:this.t("nav_covers"),more:this.t("nav_more"),wholeFloor:this.t("nav_whole_floor"),allUp:this.t("nav_all_up"),allDown:this.t("nav_all_down"),allOn:this.t("nav_all_on"),allOff:this.t("nav_all_off"),on:this.t("nav_dev_on"),off:this.t("nav_dev_off"),close:this.t("close")},_=[...m.map(k=>({id:`slot:${k.id}`,icon:k.icon??(k.id==="covers"?"\u25A4":"\u25A6"),label:k.label||this.t(k.id==="covers"?"nav_covers":"nav_rooms"),hint:k.badge?String(k.badge):void 0})),{id:"find",icon:"\u{1F50D}",label:this.t("find")},{id:"check",icon:"\u{1F6AA}",label:this.t("now_check"),hint:this.t("now_check_hint")},{id:"house",icon:"\u{1F3E0}",label:this.t("nav_house")},{id:"solo",icon:"\u{1F50E}",label:this.t("nav_solo"),hint:this.t("nav_solo_hint"),pressed:this.solo},...this.extras],v=d.has("favorites")?[]:(n.settings.favorites??[]).filter(k=>!!e.states[k]).map(k=>({entity:k,name:G(e,k)}));return g`${this.mode!=="bar"?g`<hs3d-now-list
            class="list"
            .items=${r}
            .summary=${s}
            .stops=${this.stops}
            .labels=${S}
            .favorites=${v}
            .mode=${this.mode}
            @now-mode=${k=>this.setMode(k.detail)}
            @now-go=${k=>this.go(k.detail)}
            @now-act=${k=>this.act(k.detail)}
            @now-fav=${k=>this.fav(k.detail)}
          ></hs3d-now-list>`:y}
      ${this.mode!=="check"?g`<hs3d-phone-nav
            class="nav"
            .slots=${f}
            .floors=${a}
            .covers=${l}
            .more=${_}
            .group=${this._sheet==="group"?h[this._own]??null:null}
            .labels=${x}
            .sheet=${this._sheet}
            .floorId=${this._navFloor}
            .roomId=${this.roomId}
            .active=${w}
            .level=${s.level}
            .attention=${s.level>0&&!this.roomId?s.text:""}
            @nav-slot=${k=>this.tapSlot(k.detail,a)}
            @nav-floor=${k=>this._navFloor=k.detail}
            @nav-close=${()=>this._sheet=null}
            @nav-room=${k=>{this._sheet=null,this.fire("phone-room",k.detail)}}
            @nav-cover=${k=>{e.callService("cover",k.detail.service,{entity_id:k.detail.entities})}}
            @nav-group=${k=>this.switchGroup(k.detail.entities,k.detail.on)}
            @nav-more=${k=>this.tapMore(k.detail)}
          ></hs3d-phone-nav>`:y}`}static styles=te`
    /* over the 3D view, without taking its touches: only the bar, the pages and the card catch them */
    :host {
      position: absolute;
      inset: 0;
      z-index: 9;
      pointer-events: none;
    }
    .nav,
    .list {
      pointer-events: auto;
      position: absolute;
      left: 0;
      right: 0;
    }
    .nav {
      bottom: 0;
      z-index: 2;
    }
    .list[mode="page"] {
      top: 0;
      bottom: calc(64px + env(safe-area-inset-bottom, 0px));
      z-index: 1;
    }
    .list[mode="check"] {
      left: 8px;
      right: 8px;
      bottom: 8px;
    }
  `};customElements.get("hs3d-phone-shell")||customElements.define("hs3d-phone-shell",Rs);var xi;function Fs(){return xi||(xi=import(new URL("./homestudio-heat-editor.js?v=8e87afe4c4e9",import.meta.url).href).then(e=>(e.registerHeatEditor({LitElement:ne,html:g,css:te,svg:Ae,nothing:y}),e)).catch(e=>{throw xi=void 0,e})),xi}var su;function Hs(){let o=new URL("./homestudio-editor.js?v=2d409e7aea6a",new URL(import.meta.url)).href;return su??=import(o),su}var ab={"clear-night":{},sunny:{},partlycloudy:{cloud:.45},cloudy:{cloud:.9},fog:{fog:1,cloud:.6},hail:{rain:.8,cloud:1},lightning:{lightning:!0,cloud:.9},"lightning-rainy":{rain:.8,lightning:!0,cloud:1},pouring:{rain:1,cloud:1},rainy:{rain:.55,cloud:.85},snowy:{snow:.8,cloud:.9},"snowy-rainy":{rain:.35,snow:.5,cloud:1},windy:{wind:.8,cloud:.2},"windy-variant":{wind:.8,cloud:.7},exceptional:{cloud:.5}};function Oe(o,e){return e&&o.states[e]?e:Object.keys(o.states).filter(n=>n.startsWith("weather.")).sort()[0]??null}function Cs(o,e){let n=e?o.states[e]:void 0;if(!n||n.state==="unavailable"||n.state==="unknown")return null;if(n.entity_id.startsWith("binary_sensor."))return n.state==="on"?.6:0;let t=Number(n.state);if(!Number.isFinite(t))return null;let r=String(n.attributes.unit_of_measurement??"").startsWith("in")?t*25.4:t;return r<=.1?0:Math.min(1,.3+r/10)}function au(o,e,n){let t=e?o.states[e]:void 0;if(!t||t.state==="unavailable"||t.state==="unknown")return null;let i=ab[t.state];if(!i)return null;let r=t.attributes,s=i.cloud??0;typeof r.cloud_coverage=="number"&&(s=Math.min(1,Math.max(0,r.cloud_coverage/100)));let a=i.wind??0;if(typeof r.wind_speed=="number"){let c=r.wind_speed_unit==="m/s"?r.wind_speed*3.6:r.wind_speed_unit==="mph"?r.wind_speed*1.609:r.wind_speed;a=Math.max(a,Math.min(1,c/60))}let l=Cs(o,n);return l!==null&&l>0&&(s=Math.max(s,.85)),{entity:t.entity_id,condition:t.state,rain:l??i.rain??0,snow:i.snow??0,fog:i.fog??0,cloud:s,wind:a,lightning:!!i.lightning}}function lu(o,e){let n=new Set(e??Sc);return{...o,rain:n.has("rain")?o.rain:0,snow:n.has("snow")?o.snow:0,fog:n.has("fog")?o.fog:0,cloud:n.has("clouds")?o.cloud:0,lightning:n.has("lightning")&&o.lightning,sky:n.has("sky")}}var on=!1,lb=["camera_cockpit","weather","screens","energy_pro","sound","auto_pro","time_travel","pool","household","frames"],cb=["fun_pets","fun_halloween","fun_winter"],Ds=["pool","room_bar"];function Ls(){try{let o=new URLSearchParams(location.search).get("hs3d_lab");return o==="1"?localStorage.setItem("homestudio.lab","1"):o==="0"&&localStorage.removeItem("homestudio.lab"),localStorage.getItem("homestudio.lab")==="1"}catch{return!1}}function cu(){try{let o=new URLSearchParams(location.search).get("hs3d_projection");return o==="1"?localStorage.setItem("homestudio.projection","1"):o==="0"&&localStorage.removeItem("homestudio.projection"),localStorage.getItem("homestudio.projection")==="1"}catch{return!1}}function mt(o){return o==="diagnostics"?!1:!Ds.includes(o)||o!=="diagnostics"&&o!=="locate"&&o!=="room_bar"&&K(o)||Ls()}var db=["fridge_smart"];function ub(o){return lb.includes(o)||db.includes(o)||cb.includes(o)}var Os=o=>(o??navigator.language).toLowerCase().startsWith("de");function du(o){return`https://mastershort.de/my-account/?lang=${Os(o)?"de":"en"}&src=neonplan-app`}function uu(o){return Os(o)?"https://mastershort.de/neonplan3d/?lang=de":"https://mastershort.de/en/neonplan3d/?lang=en"}var hb={camera_cockpit:{de:"6-pro-erweiterungen/#61-kamera-cockpit",en:"6-pro-add-ons/#61-camera-cockpit"},weather:{de:"6-pro-erweiterungen/#62-wetter-drau%C3%9Fen",en:"6-pro-add-ons/#62-weather-outside"},screens:{de:"6-pro-erweiterungen/#63-bildschirme-live",en:"6-pro-add-ons/#63-live-screens"},energy_pro:{de:"6-pro-erweiterungen/#64-energie-pro",en:"6-pro-add-ons/#64-energy-pro"},sound:{de:"6-pro-erweiterungen/#65-klang-kino",en:"6-pro-add-ons/#65-sound-cinema"},auto_pro:{de:"6-pro-erweiterungen/#66-auto-pro",en:"6-pro-add-ons/#66-auto-pro"},time_travel:{de:"6-pro-erweiterungen/#67-zeitreise",en:"6-pro-add-ons/#67-time-travel"},pool:{de:"6-pro-erweiterungen/#68-pool-pro",en:"6-pro-add-ons/#68-pool-pro"},household:{de:"6-pro-erweiterungen/#68-haushalt-pro",en:"6-pro-add-ons/#68-household-pro"},extensions:{de:"7-erweiterungen-shop-und-moebel-packs/",en:"7-extensions-shop-and-furniture-packs/"}};function hu(o,e){let n=Os(o),t=n?"https://neonplan.app/de/anleitung/":"https://neonplan.app/manual/",i=e?hb[e]:void 0,r=i?n?i.de:i.en:"",[s,a]=r.split("#");return`${t}${s}${a?`#${a}`:""}`}function pb(o=vt()){let e=new Set;for(let n of o)for(let t of n.features??[])ub(t)&&e.add(t);return e}function K(o,e){return pb(e).has(o)}var mb=new Set(["ob","on_battery","onbattery","on battery","battery","outage","power_outage","power outage","offline","off_grid","off grid","off-grid","no_grid","no grid"]),fb=new Set(["power","plug","connectivity","running"]);function ki(o){if(!o||o.state==="unavailable"||o.state==="unknown")return!1;let e=o.entity_id.split(".")[0];if(e==="binary_sensor")return fb.has(String(o.attributes.device_class))?o.state==="off":o.state==="on";if(e==="input_boolean"||e==="switch")return o.state==="on";let n=Number(o.state);if(o.state!==""&&Number.isFinite(n))return o.attributes.unit_of_measurement==="V"&&n<100;let t=String(o.state).toLowerCase().trim();return mb.has(t)||t.startsWith("ob ")}function Ws(o){let e=ve(o);if(!e)return!1;if(gb.test([e.id,...e.tags??[],...Object.values(e.name??{})].join(" ")))return!e.light||/plant|pflanz/i.test(e.id);if(e.light)return!1;let n=e.parts.filter(t=>t.color==="plant").length;return n>0&&n+e.parts.filter(t=>t.color==="pot").length>=e.parts.length/2}var gb=/plant|pflanz|palm|monstera|ficus|feige|\bfig\b|fig_|bonsai|kaktus|cactus|yucca|orchid|bambus|bamboo|bogenhanf|snake_|einblatt|lily|gummibaum|rubber|olive|kräuter|\bherb|\bfarn|\bfern\b|\befeu\b|\bivy\b|blumen|flower|tulp|tulip/i;var xe=["#3a3f47","#3a3f47"],rn=["#23262b","#23262b"],Ve=["#5a3b25","#5a3b25"],_e=["#1f4fa8","#1f4fa8"],It=["#e3b616","#e3b616"],oe=["#2f7d3b","#2f7d3b"],pu={default:{rest:xe,bio:Ve,paper:_e,plastic:It,glass:oe,garden:oe,recycling:It,other:xe},DE:{rest:rn,bio:Ve,paper:_e,plastic:It,glass:oe,garden:oe,recycling:It},AT:{rest:xe,bio:Ve,paper:[xe[0],"#c0262d"],plastic:It,glass:oe,garden:oe},CH:{rest:["#d8d8d8","#d8d8d8"],bio:oe,paper:_e,plastic:xe,glass:oe,garden:oe},NL:{rest:xe,bio:oe,paper:_e,plastic:["#3a3f47","#e57a1f"],glass:oe,garden:oe},BE:{rest:xe,bio:oe,paper:_e,plastic:_e,glass:oe,garden:oe},GB:{rest:rn,bio:["#3a3f47","#5a3b25"],paper:_e,plastic:_e,glass:rn,garden:Ve,recycling:_e},US:{rest:rn,bio:oe,paper:_e,plastic:_e,glass:_e,garden:oe,recycling:_e},CA:{rest:rn,bio:oe,paper:_e,plastic:_e,glass:_e,garden:oe,recycling:_e},AU:{rest:["#2f7d3b","#c0262d"],bio:["#2f7d3b","#55b043"],paper:["#2f7d3b","#e3b616"],plastic:["#2f7d3b","#e3b616"],recycling:["#2f7d3b","#e3b616"],glass:["#2f7d3b","#7a3e9d"],garden:["#2f7d3b","#55b043"]},FR:{rest:xe,bio:Ve,paper:[xe[0],"#e3b616"],plastic:[xe[0],"#e3b616"],recycling:[xe[0],"#e3b616"],glass:oe,garden:oe},IT:{rest:xe,bio:Ve,paper:_e,plastic:It,glass:oe,garden:oe},ES:{rest:xe,bio:Ve,paper:_e,plastic:It,glass:oe,garden:oe},PT:{rest:xe,bio:Ve,paper:_e,plastic:It,glass:oe,garden:oe},DK:{rest:rn,bio:oe,paper:_e,plastic:xe,glass:oe,garden:oe},SE:{rest:rn,bio:Ve,paper:_e,plastic:xe,glass:oe,garden:oe},NO:{rest:xe,bio:Ve,paper:_e,plastic:xe,glass:oe,garden:oe},FI:{rest:xe,bio:Ve,paper:_e,plastic:xe,glass:oe,garden:oe}},bu="DE";function _u(o){bu=o}function vu(o){let e=o?.config?.country;if(e)return e.toUpperCase();let n=(o?.language??"").split("-")[1];return n?n.toUpperCase():"DE"}function bb(o,e){return pu[e]?.[o]??pu.default[o]??xe}function wu(o,e=bu){let n=bb(o.bin_kind??"rest",e),t=o.bin_color||n[0];return[t,o.bin_lid||(o.bin_color?t:n[1])]}var _b={rest:["rest","hausm\xFCll","hausmuell","general","garbage","trash","refuse","landfill","residual","black bin","grijs","ordures","m\xE9nag","indifferenzia","secco","residu","restavfall","sekaj\xE4te","sekajate","dagrenovation","hushold","kommunal","zmieszane","sm\u011Bsn","smesn","vegyes","rifiut","basura","resto","lixo","indiferenciad","\u5176\u4ED6\u5783\u573E"],bio:["bio","organic","food","gft","vgf","compost","kompost","organico","organique","umido","matavfall","bioj\xE4te","biojate","madaffald","bioaffald","bioodpad","organik","org\xE1nic","organic","\u53A8\u4F59"],paper:["papier","paper","papp","karton","cardboard","carta","cart\xF3n","carton","pap\xEDr","paperi","papper","pap ","pap\xEDr","papel","makulatur","\u7EB8"],plastic:["gelb","gelbe","verpackung","lvp","plastic","plastik","plastica","pmd","emballage","packaging","envases","embalag","muovi","f\xF6rpackning","forpackning","emballasje","obaly","m\u0171anyag","tworzyw","\u5851\u6599"],glass:["glas","glass","verre","vetro","vidrio","vidro","lasi","sklo","\xFCveg","szk\u0142o","\u73BB\u7483"],garden:["garten","gr\xFCn","gruen","baum","laub","garden","yard","green waste","tuin","snoei","sfalci","potature","d\xE9chets verts","dechets verts","jard\xEDn","jardin","tr\xE4dg\xE5rd","tradgard","have","puutarha","zahrad","z\xF6ld","zielone"],recycling:["recycl","wertstoff","recyclage","riciclo","reciclaje","kierr\xE4tys","\xE5tervinning","genbrug","gjenvinning","\u53EF\u56DE\u6536"]};function sn(o,e,n){let t=` ${o.toLowerCase()} `;return n&&n.trim()?n.toLowerCase().split(/[,;|]/).some(i=>i.trim()&&t.includes(i.trim())):e==="other"?!1:_b[e].some(i=>t.includes(i))}function Bs(o){let e=typeof o=="string"?o:o?.date??o?.dateTime;if(!e)return null;let n=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e),t=n?new Date(Number(n[1]),Number(n[2])-1,Number(n[3])):new Date(e);return Number.isNaN(t.getTime())?null:new Date(t.getFullYear(),t.getMonth(),t.getDate())}function _o(o){return o.map(e=>({day:Bs(e.start),summary:String(e.summary??"")})).filter(e=>!!e.day).sort((e,n)=>e.day.getTime()-n.day.getTime())}function yu(o){let e=new Set;for(let n of o.flatMap(t=>t.furniture))n.type==="waste_bin"&&typeof n.bin_source=="string"&&n.bin_source.startsWith("calendar.")&&e.add(n.bin_source);return[...e]}async function Mi(o,e,n=new Date,t=42){let i=new Map,r=o.callApi;if(!r)return i;let s=new Date(n.getFullYear(),n.getMonth(),n.getDate()),a=Pi(s,t);return await Promise.all(e.map(async l=>{try{let c=await r.call(o,"GET",`calendars/${l}?start=${encodeURIComponent(s.toISOString())}&end=${encodeURIComponent(a.toISOString())}`);i.set(l,_o(Array.isArray(c)?c:[]))}catch{}})),i}function mu(o){let e=typeof o=="string"?o:o?.dateTime??o?.date;if(!e)return null;let n=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e),t=n?new Date(Number(n[1]),Number(n[2])-1,Number(n[3])):new Date(e);return Number.isNaN(t.getTime())?null:{at:t,allDay:!!n}}function vb(o,e){return o.map(n=>{let t=mu(n.start),i=mu(n.end);return{summary:String(n.summary??"").trim(),calendar:e,allDay:!!t?.allDay,start:t?.at??null,end:i?.at??null}}).filter(n=>n.summary)}async function xu(o,e,n=new Date){let t=o.callApi;if(!t||!e.length)return[];let i=new Date(n.getFullYear(),n.getMonth(),n.getDate()),r=Pi(i,1);return(await Promise.all(e.map(async a=>{try{let l=await t.call(o,"GET",`calendars/${a}?start=${encodeURIComponent(i.toISOString())}&end=${encodeURIComponent(r.toISOString())}`);return vb(Array.isArray(l)?l:[],a)}catch{return[]}}))).flat()}function ku(o,e=new Date,n,t=6){let i=new Date(e.getFullYear(),e.getMonth(),e.getDate()),r=Pi(i,1),s=a=>a.toLocaleTimeString(n||void 0,{hour:"2-digit",minute:"2-digit"});return o.filter(a=>a.allDay?(!a.start||a.start<r)&&(!a.end||a.end>i):a.end&&a.end<=e?!1:!a.start||a.start<r).sort((a,l)=>Number(l.allDay)-Number(a.allDay)||(a.start?.getTime()??0)-(l.start?.getTime()??0)).filter((a,l,c)=>c.findIndex(d=>d.summary===a.summary&&d.start?.getTime()===a.start?.getTime())===l).slice(0,t).map(a=>{let l=!a.allDay&&a.start&&a.start>=i,c=!a.allDay&&!!a.start&&a.start.getTime()-e.getTime()<=36e5&&(!a.end||a.end>e);return{icon:"calendar-clock",text:l?`${s(a.start)} ${a.summary}`:a.summary,entity:a.calendar,...c?{hot:!0}:{}}})}var Tn=o=>new Date(o.getFullYear(),o.getMonth(),o.getDate()),Pi=(o,e)=>new Date(o.getFullYear(),o.getMonth(),o.getDate()+e),Si=(o,e)=>Math.round((Tn(e).getTime()-Tn(o).getTime())/864e5);function Ns(o,e,n={}){let t=n.from??14,i=n.until??12,r=e.getHours()+e.getMinutes()/60;return o===1&&r>=t||o===0&&r<i}function Su(o,e,n,t=new Date,i=3){let r=typeof o.bin_source=="string"&&o.bin_source!=="none"?o.bin_source:null;if(!r)return[];if(r.startsWith("calendar.")){let a=Tn(t);return(n.get(r)??[]).filter(l=>l.day>=a&&sn(l.summary,o.bin_kind??"rest",o.bin_match)).slice(0,i)}let s=Vs(o,e,n,t);return s?[{day:s.day,summary:s.summary}]:[]}function Vs(o,e,n,t=new Date,i={}){let r=typeof o.bin_source=="string"&&o.bin_source!=="none"?o.bin_source:null;if(!r)return null;let s=Tn(t);if(r.startsWith("calendar.")){let d=(n.get(r)??[]).find(h=>h.day>=s&&sn(h.summary,o.bin_kind??"rest",o.bin_match));if(!d)return null;let u=Si(s,d.day);if(u===0&&t.getHours()+t.getMinutes()/60>=(i.until??12)){let h=(n.get(r)??[]).find(p=>p.day>s&&sn(p.summary,o.bin_kind??"rest",o.bin_match));if(h)return{days:Si(s,h.day),day:h.day,summary:h.summary,glow:Ns(Si(s,h.day),t,i)}}return{days:u,day:d.day,summary:d.summary,glow:Ns(u,t,i)}}let a=e.states[r];if(!a)return null;let l=Ks(a,t);if(l===null||l<0)return null;let c=Pi(s,l);return{days:l,day:c,summary:String(a.attributes.friendly_name??""),glow:Ns(l,t,i)}}function wb(o,e){let n=typeof o=="string"&&o!=="none"?o:null,t=n?e.states[n]:void 0;return!!t&&Iu.has(String(t.state).toLowerCase())}function vo(o,e){return wb(o.bin_out,e)}function $u(o){return typeof o.bin_out=="string"&&/^(input_boolean|switch)\./.test(o.bin_out)}function Mu(o,e=.3){let n=o.filter(a=>!a.icon),t=n.map((a,l)=>l),i=a=>t[a]===a?a:t[a]=i(t[a]);for(let a=0;a<n.length;a++)for(let l=a+1;l<n.length;l++){let c=n[a],d=n[l];c.floorId===d.floorId&&Math.hypot(c.x-d.x,c.z-d.z)<=c.r+d.r+e&&(t[i(l)]=i(a))}let r=new Map;n.forEach((a,l)=>r.set(i(l),[...r.get(i(l))??[],a]));let s=[];for(let a of r.values())a.sort((l,c)=>l.days-c.days||l.name.localeCompare(c.name)),s.push({floorId:a[0].floorId,x:a.reduce((l,c)=>l+c.x,0)/a.length,z:a.reduce((l,c)=>l+c.z,0)/a.length,y:Math.max(...a.map(l=>l.y)),lines:a});for(let a of o)a.icon&&s.push({floorId:a.floorId,x:a.x,z:a.z,y:a.y,lines:[a]});return s}function Pu(o,e={}){let n=typeof e.ahead=="number"&&e.ahead>=0?e.ahead:null,t=o.length?Math.min(...o.map(i=>i.days)):0;return new Set(o.filter(i=>(n===null||i.days<=n)&&(!e.nextOnly||i.days===t)).map(i=>i.id))}function yb(o,e=new Date){let n=/(\d{4})-(\d{1,2})-(\d{1,2})/.exec(o),t=/(?:^|[^\d])(\d{1,2})([./])(\d{1,2})\2(\d{4}|\d{2})?(?![\d])/.exec(o)??/(?:^|[^\d])(\d{1,2})(-)(\d{1,2})-(\d{4})(?![\d])/.exec(o),i,r,s;if(n)[i,r,s]=[Number(n[1]),Number(n[2]),Number(n[3])];else if(t){let l=Number(t[1]),c=Number(t[3]);t[2]==="/"&&c>12&&l<=12&&([l,c]=[c,l]),s=l,r=c;let d=t[4];i=d?d.length===2?2e3+Number(d):Number(d):e.getFullYear(),!d&&new Date(i,r-1,s)<Tn(e)&&(i+=1)}else return null;if(r<1||r>12||s<1||s>31)return null;let a=new Date(i,r-1,s);return a.getMonth()===r-1?a:null}function Ks(o,e=new Date){let n=o.attributes;if(typeof n.daysTo=="number")return n.daysTo;for(let l of["Days_until","days_until"]){let c=n[l];if(typeof c=="number"&&Number.isFinite(c))return Math.round(c);if(typeof c=="string"&&/^-?\d+$/.test(c.trim()))return Number(c.trim())}let t=String(o.state).trim();if(/^-?\d+(\.\d+)?$/.test(t))return Math.round(Number(t));let i=/^\d{4}-\d{2}-\d{2}T/.test(t)?Bs(t):yb(t,e);if(i)return Si(e,i);let r=t.toLowerCase();if(/(^|\s)(heute|today|vandaag|aujourd|oggi|hoy|hoje|idag|i dag|tänään|dnes|ma$|dziś|dzis|今天)/.test(r))return 0;if(/(^|\s)(morgen|tomorrow|demain|domani|mañana|amanhã|imorgon|i morgen|huomenna|zítra|holnap|jutro|明天)/.test(r))return 1;let s=/(\d+)\s*(tag|day|dag|jour|giorn|día|dia|päiv|paiv|den|dn|nap|天)/.exec(r)??/\bin\s+(\d+)/.exec(r);if(s)return Number(s[1]);let a=r.match(/\d+/g);return a?Number(a[a.length-1]):null}var Iu=new Set(["on","open","true","detected","home"]);function fu(o){let e=o?.last_changed?Date.parse(o.last_changed):NaN;return Number.isFinite(e)?e:null}function Tu(o,e,n=Date.now()){let t=typeof o.entity=="string"&&o.entity!=="none"?o.entity:null;if(!t)return!1;let i=e.states[t];if(!i||i.state==="unavailable"||i.state==="unknown")return!1;let r=typeof o.mailbox_door=="string"&&o.mailbox_door!=="none"?o.mailbox_door:null;if(!r){let l=Number(i.state);return Iu.has(i.state.toLowerCase())||Number.isFinite(l)&&l>0}let s=fu(i),a=fu(e.states[r]);return s===null||n-s>7*864e5?!1:a===null||s>a+1e3}function Eu(o){return o.type==="waste_bin"?[o.bin_source??null,o.bin_out??null]:o.type==="mailbox"?[o.entity??null,o.mailbox_door??null]:Sb(o)}function Au(o){if(o==="washer"||o==="dryer"||o==="dishwasher")return o;let e=ve(o)?.id;return e?/dishwasher|geschirr/.test(e)?"dishwasher":/dryer|trockner/.test(e)?"dryer":/washer|washing|waschmaschine/.test(e)?"washer":/oven|cooker|backofen/.test(e)?"oven":null:null}var zu=o=>{let e=o?Number(o.state):NaN;return Number.isFinite(e)?e:null};function Us(o,e){let n=typeof o.moisture=="string"&&o.moisture!=="none"?o.moisture:null,t=n?e.states[n]:void 0;if(!n||!t)return!1;if(n.startsWith("plant.")){let r=t.attributes,s=String(r.problem??"").toLowerCase();return String(r.moisture_status??"").toLowerCase()==="low"||t.state==="problem"&&s.includes("moisture")&&!s.includes("high")}let i=zu(t);return i!==null&&i<(o.moisture_min??20)}function Gs(o,e=Date.now()){if(!o||o.state==="unavailable"||o.state==="unknown")return null;let n=String(o.state).trim(),t=String(o.attributes.unit_of_measurement??"min").toLowerCase();if(/^-?\d+(\.\d+)?$/.test(n)){let s=Number(n),a=t==="s"?s/60:t==="h"?s*60:s;return Math.max(0,Math.round(a))}let i=/^(\d+):(\d{2})(?::(\d{2}))?$/.exec(n);if(i)return Number(i[1])*60+Number(i[2])+Math.round(Number(i[3]??0)/60);let r=Date.parse(n);return Number.isFinite(r)&&/\d{4}-\d{2}-\d{2}T/.test(n)?Math.max(0,Math.round((r-e)/6e4)):null}var xb=new Set(["finished","end","ended","done","complete","completed","program_finished","programfinished","fertig","beendet","ende","termine","finito","klaar","klar","valmis"]);function js(o){if(!o)return!1;let e=String(o.state).toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g,"").replace(/\s+/g,"_");return xb.has(e)}var kb=new Set(["off","idle","standby","stand_by","ready","inactive","sleep","sleeping","power_off","aus","bereit","unavailable"]);function qs(o,e,n){let t=o?String(o.state).toLowerCase().replace(/\s+/g,"_"):null;if(t!==null&&kb.has(t))return!0;let i=!!o&&/^(switch|input_boolean|light)\./.test(o.entity_id),r=!!o&&!i&&t!==null&&(t==="on"||/run|wash|dry|rinse|spin|clean|läuft|laeuft|betrieb/.test(t));return e!==null&&e<=n&&!r}function Ru(o){return o>=60?`${Math.floor(o/60)}:${String(o%60).padStart(2,"0")} h`:`${o} min`}function gu(o,e,n,t){let i=typeof o=="string"&&o!=="none"?o:null,r=i?n.states[i]:void 0;if(!i||!r||r.state==="unavailable"||r.state==="unknown")return!1;if(i.startsWith("binary_sensor.")||i.startsWith("input_boolean."))return r.state==="on";let s=zu(r);if(s!==null)return s<=(e??10);let a=Bs(r.state);return!!a&&a.getTime()<=Tn(t).getTime()}function Fu(o,e,n=new Date){let t=[];return gu(o.service,o.service_min,e,n)&&t.push(o.service),o.service2!==o.service&&gu(o.service2,o.service2_min,e,n)&&t.push(o.service2),t}var Tt=o=>[o.door_left,o.door_right].filter(e=>typeof e=="string"&&e!=="none"),Hu=o=>!!o&&(o.state==="on"||o.state==="open");function Ii(o,e,n=Date.now()){let t=(o.door_alarm??2)*6e4;for(let i of Tt(o)){let r=e.states[i];if(Hu(r)&&r?.last_changed&&n-Date.parse(r.last_changed)>=t)return i}return null}function Cu(o,e,n=Date.now()){let t=null;for(let i of o)if(!(i.type!=="fridge"&&i.type!=="fridge_smart"))for(let r of Tt(i)){let s=e.states[r];if(!Hu(s)||!s?.last_changed)continue;let a=Date.parse(s.last_changed)+(i.door_alarm??2)*6e4-n;a>0&&(t===null||a<t)&&(t=a)}return t}var $i=class{running=new Map;ended=new Map;update(e,n,t,i=Date.now()){let r=this.running.get(e);if(this.running.set(e,n),n)return this.ended.delete(e),!1;r===!0&&this.ended.set(e,i);let s=this.ended.get(e);return s===void 0?!1:i-s>12*36e5||t(s)?(this.ended.delete(e),!1):!0}};function Sb(o){return[o.moisture??null,o.remaining??null,o.service??null,o.service2??null]}var $b=10*6e4,Mb=new Set(["rainy","pouring","lightning-rainy","hail","snowy-rainy"]),Du={smoke:"smoke",gas:"gas",carbon_monoxide:"co",moisture:"water"};function wo(o,e,n){let t=[];for(let d of e.floors)for(let u of d.rooms){let h=ye(o,u.area_id).filter(p=>p.startsWith("binary_sensor.")&&!!Du[String(o.states[p]?.attributes.device_class)]);h.length&&t.push({floorId:d.id,roomId:u.id,sensors:h})}let i=Object.keys(o.states),r=e.settings.rain_warning===!1?null:Oe(o,n??e.settings.weather_entity),s=e.settings.outage_entity&&o.states[e.settings.outage_entity]?e.settings.outage_entity:null,a=K("household")?e.floors.flatMap(d=>d.furniture.filter(u=>(u.type==="fridge"||u.type==="fridge_smart")&&Tt(u).length).map(u=>({floorId:d.id,roomId:d.rooms.find(h=>h.points.length>=3&&U([u.x,u.z],h.points))?.id??null,furnitureId:u.id,ids:Tt(u)}))):[],l=e.settings.rain_warning===!1?null:e.settings.rain_entity,c=l&&o.states[l]?l:null;return{rooms:t,alarms:i.filter(d=>d.startsWith("alarm_control_panel.")),weather:r,outage:s,rain:c,fridges:a}}function Zs(o){return[...o.rooms.flatMap(e=>e.sensors),...o.alarms,...o.weather?[o.weather]:[],...o.outage?[o.outage]:[],...o.rain?[o.rain]:[],...(o.fridges??[]).flatMap(e=>e.ids)]}function Ti(o,e,n,t){let i=[];for(let a of n.rooms)for(let l of a.sensors){let c=o.states[l];c?.state==="on"&&i.push({kind:Du[String(c.attributes.device_class)],entity:l,roomId:a.roomId,floorId:a.floorId})}let r=n.rain?Cs(o,n.rain):null;if(r!==null?r>0:!!n.weather&&Mb.has(o.states[n.weather]?.state??""))for(let a of e.floors)for(let l of a.openings){if(l.type!=="window"||l.rain_ignore)continue;let c=t.get(l.id);if(!c)continue;let d=dt(o,c,"window");d.open<.5&&d.tilt<.5&&d.open2<.5&&d.tilt2<.5||i.push({kind:"window_rain",entity:c.contact??c.tilt??c.contact2??l.id,roomId:l.room_id,floorId:a.id})}if(n.outage&&ki(o.states[n.outage])&&i.push({kind:"power_outage",entity:n.outage,roomId:null,floorId:null}),e.settings.alert_unavailable){let a=Date.now(),l=new Set;for(let c of e.floors)for(let d of c.openings){let u=t.get(d.id);if(u)for(let h of[u.contact,u.tilt,u.contact2,u.tilt2]){if(!h||l.has(h))continue;let p=o.states[h];if(!p||p.state!=="unavailable"&&p.state!=="unknown")continue;let b=Date.parse(p.last_changed??"");Number.isFinite(b)&&a-b<$b||(l.add(h),i.push({kind:"contact_unavailable",entity:h,roomId:d.room_id,floorId:c.id}))}}}for(let a of n.fridges??[]){let l=e.floors.find(d=>d.id===a.floorId)?.furniture.find(d=>d.id===a.furnitureId),c=l?Ii(l,o):null;c&&i.push({kind:"fridge_door",entity:c,roomId:a.roomId,floorId:a.floorId})}for(let a of n.alarms){let l=o.states[a]?.state;l==="triggered"?i.push({kind:"alarm",entity:a,roomId:null,floorId:null}):l==="pending"&&i.push({kind:"alarm_pending",entity:a,roomId:null,floorId:null})}return i}function Lu(o){if(o.color)return o.color;switch(o.kind){case"water":return[.2,.6,1];case"window_rain":return[.35,.72,1];case"alarm_pending":return[1,.62,.2];case"power_outage":return[1,.78,.2];case"fridge_door":return[.45,.85,1];case"contact_unavailable":return[.72,.62,1];default:return[1,.2,.25]}}function Et(o,e,n){let t=n.roomId?e.floors.flatMap(s=>s.rooms).find(s=>s.id===n.roomId):null;if(n.text!==void 0)return t?`${t.name} \xB7 ${n.text}`:n.text;let i=o?G(o,n.entity):n.entity,r=T(o,`alert_${n.kind}`,{name:i});return t?e.settings.alert_names===!1?`${t.name} \xB7 ${T(o,`alert_short_${n.kind}`)}`:`${t.name} \xB7 ${r}`:r}function Ei(o,e){let n=Pt(o,e,null),t=n.map(r=>r.temp).filter(r=>r!==null),i=Ti(o,e,wo(o,e),new Map).filter(r=>r.roomId!==null);return{rooms:n.length,lightsOn:n.reduce((r,s)=>r+s.lightsOn.length,0),open:n.reduce((r,s)=>r+s.open,0),playing:n.filter(r=>r.playing).length,temp:t.length?Math.round(t.reduce((r,s)=>r+s,0)/t.length*10)/10:null,alerts:i}}var Te=te`
  :host {
    --hs3d-bg: #070b14;
    --hs3d-bg2: #0d1424;
    --hs3d-chrome: rgba(14, 21, 38, 0.86);
    --hs3d-chrome-solid: #0f1729;
    --hs3d-line: rgba(120, 170, 255, 0.16);
    --hs3d-text: #e6eefc;
    --hs3d-muted: #8a9bb8;
    --hs3d-accent: #37e0ff;
    --hs3d-accent-text: #041018;
    --hs3d-soft: #5b7cff;
    --hs3d-warm: #ffb547;
    --hs3d-danger: #ff6b8b;
    --hs3d-shadow: 0 8px 30px rgba(0, 0, 0, 0.5);
    --hs3d-font: "Figtree", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    --hs3d-title-font: "Bricolage Grotesque", "Figtree", system-ui, sans-serif;
    color-scheme: dark;
    font-family: var(--hs3d-font);
    color: var(--hs3d-text);
  }
`,Fe=te`
  .hs3d-seg {
    display: inline-flex;
    padding: 3px;
    gap: 2px;
    border-radius: 999px;
    background: var(--hs3d-chrome);
    box-shadow: var(--hs3d-shadow);
  }
  .hs3d-seg button,
  .hs3d-chip {
    font: inherit;
    font-weight: 500;
    border: none;
    background: none;
    color: var(--hs3d-muted);
    padding: 7px 13px;
    border-radius: 999px;
    cursor: pointer;
    white-space: nowrap;
    min-height: 34px;
  }
  .hs3d-seg button[aria-pressed="true"],
  .hs3d-chip[aria-pressed="true"] {
    background: var(--hs3d-accent);
    color: var(--hs3d-accent-text);
  }
  .hs3d-seg button:disabled {
    opacity: 0.4;
    cursor: default;
  }
  .hs3d-chip {
    background: var(--hs3d-chrome);
    color: var(--hs3d-text);
    box-shadow: var(--hs3d-shadow);
  }
  button:focus-visible,
  input:focus-visible,
  select:focus-visible {
    outline: 2px solid var(--hs3d-accent);
    outline-offset: 2px;
  }
  .hs3d-btn {
    font: inherit;
    font-weight: 600;
    border: 1px solid var(--hs3d-line);
    background: rgba(55, 224, 255, 0.06);
    color: var(--hs3d-text);
    border-radius: 10px;
    padding: 7px 12px;
    cursor: pointer;
    min-height: 34px;
  }
  .hs3d-btn:hover {
    border-color: var(--hs3d-accent);
  }
  .hs3d-btn.hs3d-danger {
    color: var(--hs3d-danger);
  }
  .hs3d-btn.hs3d-primary {
    background: var(--hs3d-accent);
    color: var(--hs3d-accent-text);
    border-color: transparent;
  }
  .hs3d-field {
    display: grid;
    gap: 4px;
    font-size: 12px;
    color: var(--hs3d-muted);
  }
  .hs3d-field input,
  .hs3d-field select {
    font: inherit;
    font-size: 14px;
    color: var(--hs3d-text);
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid var(--hs3d-line);
    border-radius: 8px;
    padding: 7px 9px;
    min-width: 0;
  }
  .hs3d-field input[type="range"] {
    padding: 0;
    accent-color: var(--hs3d-accent);
  }
  /* a colour picker shows its colour as a full swatch, not a line inside the text field's padding */
  .hs3d-field input[type="color"] {
    padding: 3px;
    height: 36px;
    width: 100%;
    cursor: pointer;
  }
  .hs3d-field select option,
  select option {
    /* the opened list keeps the dark look (else light text on the browser's white list) */
    background: var(--hs3d-chrome-solid);
    color: var(--hs3d-text);
  }
  /* the group titles of an opened list (the styles): dark too, else a white bar with light text */
  .hs3d-field select optgroup,
  select optgroup {
    background: var(--hs3d-chrome-solid);
    color: var(--hs3d-accent);
    font-style: normal;
    font-weight: 700;
  }
  /* a list to edit line by line (a module's sentences): ✕ per line, a field to add one */
  .hs3d-lines {
    display: grid;
    gap: 4px;
    font-size: 12px;
    color: var(--hs3d-muted);
  }
  .hs3d-lines-row {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 4px 4px 4px 9px;
    border: 1px solid var(--hs3d-line);
    border-radius: 8px;
    font-size: 14px;
    color: var(--hs3d-text);
  }
  .hs3d-lines-row span {
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .hs3d-lines-row button {
    border: 0;
    background: none;
    color: var(--hs3d-muted);
    font: inherit;
    cursor: pointer;
    padding: 2px 8px;
    border-radius: 6px;
  }
  .hs3d-lines-row button:hover:not(:disabled) {
    color: var(--hs3d-danger);
  }
  .hs3d-lines-add {
    display: flex;
    gap: 6px;
  }
  .hs3d-lines-add input {
    flex: 1;
    min-width: 0;
    font: inherit;
    font-size: 14px;
    color: var(--hs3d-text);
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid var(--hs3d-line);
    border-radius: 8px;
    padding: 7px 9px;
  }
  /* fingers need 40 px */
  @media (pointer: coarse) {
    .hs3d-seg button,
    .hs3d-chip,
    .hs3d-btn {
      min-height: 40px;
    }
  }
`;var Ai=o=>o?.icon||"\u{1F3E0}";function En(o,e,n){return e.find(i=>i.id===n)?.name||(n===ue?T(o,"plan_main"):"?")}var Ys=class extends ne{static properties={hass:{attribute:!1},plans:{attribute:!1},current:{attribute:!1},admin:{type:Boolean},alerts:{attribute:!1},site:{type:Boolean},hasSite:{type:Boolean},_open:{state:!0}};constructor(){super(),this.plans=[],this.current=ue,this.admin=!1,this.alerts=null,this.site=!1,this.hasSite=!1,this._open=!1}t(e,n){return T(this.hass,e,n)}fire(e,n={}){this._open=!1,this.dispatchEvent(new CustomEvent(e,{detail:n,bubbles:!0,composed:!0}))}close=e=>{e.composedPath().includes(this)||(this._open=!1)};connectedCallback(){super.connectedCallback(),document.addEventListener("pointerdown",this.close)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this.close)}render(){let e=this.plans.find(t=>t.id===this.current),n=[...this.alerts??new Map].filter(([t,i])=>t!==this.current&&i>0).reduce((t,[,i])=>t+i,0);return g`<button
        class="hs3d-pp-btn"
        aria-haspopup="listbox"
        aria-expanded=${this._open}
        title=${this.t("plan_pick")}
        @click=${()=>this._open=!this._open}
      >
        <span class="hs3d-pp-icon">${this.site?"\u{1F3D8}":Ai(e)}</span>
        <span class="hs3d-pp-name">${this.site?this.t("plan_site"):En(this.hass,this.plans,this.current)}</span>
        ${n?g`<span class="hs3d-pp-alert" title=${this.t("plan_alerts_elsewhere",{n})}>${n}</span>`:y}
        <span class="hs3d-pp-caret">▾</span>
      </button>
      ${this._open?g`<div class="hs3d-pp-menu" role="listbox">
            ${this.plans.map(t=>g`<button role="option" aria-selected=${!this.site&&t.id===this.current} @click=${()=>this.fire("plan-pick",{plan:t.id})}>
                <span class="hs3d-pp-icon">${Ai(t)}</span>
                <span class="hs3d-pp-name">${En(this.hass,this.plans,t.id)}</span>
                ${this.alerts?.get(t.id)?g`<span class="hs3d-pp-alert">${this.alerts.get(t.id)}</span>`:y}
                <span class="hs3d-pp-size">${this.t(t.rooms===1?"floor_rooms_one":"floor_rooms",{n:t.rooms})}</span>
              </button>`)}
            ${this.hasSite?g`<button role="option" aria-selected=${this.site} @click=${()=>this.fire("plan-site")}>
                  <span class="hs3d-pp-icon">🏘</span><span class="hs3d-pp-name">${this.t("plan_site")}</span>
                </button>`:y}
            ${this.plans.length>1?g`<button class="hs3d-pp-extra" @click=${()=>this.fire("plan-overview")}>▦ ${this.t("plan_all")}</button>`:y}
            ${this.admin?g`<hr />
                  <button class="hs3d-pp-extra" @click=${()=>this.fire("plan-new")}>＋ ${this.t("plan_new")}</button>
                  <button class="hs3d-pp-extra" @click=${()=>this.fire("plan-manage")}>⚙ ${this.t("plan_manage")}</button>`:y}
          </div>`:y}`}static styles=[Te,Fe,te`
      :host {
        position: relative;
        display: inline-block;
        min-width: 0;
      }
      .hs3d-pp-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        max-width: 260px;
        min-height: 36px;
        padding: 4px 10px;
        border: 1px solid var(--hs3d-line);
        border-radius: 10px;
        background: transparent;
        color: var(--hs3d-text);
        font: inherit;
        font-weight: 600;
        cursor: pointer;
      }
      .hs3d-pp-btn:hover,
      .hs3d-pp-btn[aria-expanded="true"] {
        border-color: var(--hs3d-accent);
      }
      .hs3d-pp-name {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .hs3d-pp-caret {
        color: var(--hs3d-muted);
        font-size: 11px;
      }
      .hs3d-pp-alert {
        min-width: 18px;
        padding: 0 5px;
        border-radius: 9px;
        background: var(--hs3d-alert, #ff4d6d);
        color: #fff;
        font-size: 11.5px;
        font-weight: 700;
        line-height: 18px;
        text-align: center;
      }
      .hs3d-pp-menu {
        position: absolute;
        z-index: 20;
        top: calc(100% + 6px);
        left: 0;
        display: grid;
        min-width: 240px;
        max-width: min(340px, 90vw);
        max-height: 60vh;
        overflow: auto;
        padding: 6px;
        border: 1px solid var(--hs3d-line);
        border-radius: 12px;
        background: var(--hs3d-chrome-solid);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
      }
      .hs3d-pp-menu button {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 40px;
        padding: 6px 10px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: var(--hs3d-text);
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      .hs3d-pp-menu button:hover,
      .hs3d-pp-menu button[aria-selected="true"] {
        background: color-mix(in srgb, var(--hs3d-accent) 16%, transparent);
      }
      .hs3d-pp-menu .hs3d-pp-name {
        flex: 1;
      }
      .hs3d-pp-size {
        color: var(--hs3d-muted);
        font-size: 12px;
        white-space: nowrap;
      }
      .hs3d-pp-extra {
        color: var(--hs3d-muted) !important;
      }
      hr {
        width: 100%;
        margin: 4px 0;
        border: 0;
        border-top: 1px solid var(--hs3d-line);
      }
    `]};customElements.get("hs3d-plan-picker")||customElements.define("hs3d-plan-picker",Ys);var Qs=class extends ne{static properties={hass:{attribute:!1},plans:{attribute:!1},buildings:{attribute:!1},current:{attribute:!1}};t(e,n){return T(this.hass,e,n)}fire(e,n={}){this.dispatchEvent(new CustomEvent(e,{detail:n,bubbles:!0,composed:!0}))}render(){let e=String(this.hass?.config?.unit_system?.temperature??"\xB0C");return g`<div class="hs3d-po-veil" @click=${n=>n.target===n.currentTarget&&this.fire("close")}>
      <section class="hs3d-po" role="dialog" aria-label=${this.t("plan_all")}>
        <header>
          <h2>${this.t("plan_all")}</h2>
          <button class="hs3d-btn" aria-label=${this.t("close")} @click=${()=>this.fire("close")}>✕</button>
        </header>
        <div class="hs3d-po-grid">
          ${this.plans.map(n=>{let t=this.buildings.get(n.id),i=t&&this.hass?Ei(this.hass,t):null;return g`<button class="hs3d-po-tile ${i?.alerts.length?"hs3d-po-alert":""} ${n.id===this.current?"hs3d-po-current":""}" @click=${()=>this.fire("plan-pick",{plan:n.id})}>
              <span class="hs3d-po-head"><span class="hs3d-po-icon">${Ai(n)}</span><strong>${En(this.hass,this.plans,n.id)}</strong></span>
              ${i?g`<span class="hs3d-po-facts">
                      <span>${this.t(i.rooms===1?"floor_rooms_one":"floor_rooms",{n:i.rooms})}</span>
                      <span title=${this.t("plan_lights_on")}>💡 ${i.lightsOn}</span>
                      ${i.open?g`<span title=${this.t("plan_open_now")}>${this.t("plan_open_n",{n:i.open})}</span>`:y}
                      ${i.playing?g`<span>♪ ${i.playing}</span>`:y}
                      ${i.temp!==null?g`<span>🌡 ${ie(this.hass,i.temp,1)} ${e}</span>`:y}
                    </span>
                    ${i.alerts.slice(0,3).map(r=>g`<span class="hs3d-po-warn">⚠ ${Et(this.hass,t,r)}</span>`)}`:g`<span class="hs3d-po-facts">…</span>`}
            </button>`})}
        </div>
      </section>
    </div>`}static styles=[Te,Fe,te`
      .hs3d-po-veil {
        position: fixed;
        inset: 0;
        z-index: 30;
        display: grid;
        place-items: center;
        padding: 16px;
        background: rgba(0, 0, 0, 0.55);
      }
      .hs3d-po {
        width: min(920px, 100%);
        max-height: 90vh;
        overflow: auto;
        padding: 16px;
        border: 1px solid var(--hs3d-line);
        border-radius: 16px;
        background: var(--hs3d-chrome-solid);
      }
      header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 12px;
      }
      h2 {
        margin: 0;
        font-family: var(--hs3d-title-font);
        font-size: 20px;
      }
      .hs3d-po-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        gap: 12px;
      }
      .hs3d-po-tile {
        display: grid;
        align-content: start;
        gap: 8px;
        min-height: 120px;
        padding: 14px;
        border: 1px solid var(--hs3d-line);
        border-radius: 14px;
        background: rgba(255, 255, 255, 0.03);
        color: var(--hs3d-text);
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      .hs3d-po-tile:hover,
      .hs3d-po-current {
        border-color: var(--hs3d-accent);
        box-shadow: 0 0 18px -6px var(--hs3d-accent);
      }
      .hs3d-po-alert {
        border-color: var(--hs3d-alert, #ff4d6d);
        box-shadow: 0 0 20px -6px var(--hs3d-alert, #ff4d6d);
      }
      .hs3d-po-head {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 16px;
      }
      .hs3d-po-icon {
        font-size: 24px;
      }
      .hs3d-po-facts {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 12px;
        color: var(--hs3d-muted);
        font-size: 13px;
      }
      .hs3d-po-warn {
        color: var(--hs3d-alert, #ff4d6d);
        font-size: 13px;
        font-weight: 600;
      }
    `]};customElements.get("hs3d-plan-overview")||customElements.define("hs3d-plan-overview",Qs);function an(o){if(!o||o.state==null||String(o.state).trim()==="")return null;let e=Number(o.state),n=o.attributes?.unit_of_measurement;return Number.isFinite(e)?n==="\xB0F"?(e-32)*5/9:n==="K"?e-273.15:n&&n!=="\xB0C"&&n!=="C"?null:e:null}function Ou(o,e){let n=(e.angle+(o.rotation??0))*Math.PI/180,t=o.diameter/2+.1;return{x:o.x+Math.sin(n)*t,z:o.z+Math.cos(n)*t,y:o.y+o.height*e.height/100+(o.kind==="solar_thermal"?Math.cos(e.angle*Math.PI/180)*t*Math.tan((o.pitch??0)*Math.PI/180):0),port:o.id+":"+e.id}}function Nu(o){return o==="on"||o==="heating"||o==="running"||typeof o=="string"&&o.trim()!==""&&Number.isFinite(Number(o))&&Number(o)>0}function Wu(o){if(o===null||!Number.isFinite(o))return[.32,.37,.45];let e=[[10,[.04,.1,.65]],[25,[.06,.3,.95]],[35,[.22,.58,.92]],[44,[.78,.78,.95]],[45,[1,.88,.12]],[50,[1,.72,.05]],[60,[1,.32,.025]],[67,[1,.13,.025]],[68,[.95,.025,.025]],[90,[.65,.015,.025]]];for(let n=1;n<e.length;n++){let[t,i]=e[n],[r,s]=e[n-1];if(o<=t){let a=Math.max(0,(o-r)/(t-r));return[s[0]+(i[0]-s[0])*a,s[1]+(i[1]-s[1])*a,s[2]+(i[2]-s[2])*a]}}return e[e.length-1][1]}var Bu=o=>JSON.stringify([o.plan,o.floor,o.tank,o.port]);function Vu(o,e){let n={ports:[],tanks:[],rooms:[],local:[]},t=[{id:"main",building:o,site:{on:!0,x:0,y:0,rot:0}},...e.filter(i=>i.site?.on&&i.building)];for(let i of t){if(!i.building||!i.site)continue;let r=i.site,s=r.rot*Math.PI/180,a=Math.cos(s),l=Math.sin(s),c=(d,u)=>({x:d*a-u*l+r.x,z:d*l+u*a+r.y});for(let d of i.building.floors){for(let h of d.rooms??[])n.rooms.push({plan:i.id,floor:d.id,name:h.name,points:h.points.map(([p,b])=>c(p,b))});let u=new Map;for(let h of d.thermal?.tanks??[]){let p={...c(h.x,h.z),plan:i.id,floor:d.id,floorName:d.name,tank:h.id,name:h.name,kind:h.kind??"storage",diameter:h.diameter,elevation:d.elevation,y:d.elevation+h.y,ports:[]};for(let b of h.ports??[]){let f={plan:i.id,floor:d.id,tank:h.id,port:b.id},m=Ou(h,b),w=m.y,S={...c(m.x,m.z),y:d.elevation+w},x={ref:f,key:Bu(f),point:S,role:b.role,name:b.name,tankName:h.name,floorName:d.name,height:b.height,angle:((b.angle+(h.rotation??0)-r.rot)%360+360)%360,localHeight:w};n.ports.push(x),p.ports.push(x),u.set(h.id+":"+b.id,S)}n.tanks.push(p)}for(let h of d.thermal?.pipes??[])n.local.push({role:h.role,points:h.points.map(p=>(p.port?u.get(p.port):void 0)??{...c(p.x,p.z),y:d.elevation+p.y})})}}return n}function Ku(o,e){let n=new Map(e.ports.map(t=>[t.key,t.point]));return(o??[]).flatMap(t=>{let i=t.points.map(r=>"plan"in r?n.get(Bu(r)):r);return i.every(r=>!!r&&[r.x,r.y,r.z].every(Number.isFinite))?[{...t,hsEndpoints:t.points.filter(r=>"plan"in r),points:i.map(({x:r,y:s,z:a})=>({x:r,y:s,z:a}))}]:[]})}var zi=":",Pb=.05;function Gu(o,e){let n=o.indexOf(zi);return n>0?{plan:o.slice(0,n),id:o.slice(n+1)}:{plan:e,id:o}}function Ib(o,e){let n=e.rot*Math.PI/180,t=Math.cos(n),i=Math.sin(n),r=s=>Math.round(s*1e3)/1e3;return[r(o[0]*t-o[1]*i+e.x),r(o[0]*i+o[1]*t+e.y)]}function Tb(o,e,n){let t=s=>`${e}${zi}${s}`,i=s=>Ib(s,n),r=s=>(((s??0)+n.rot)%360+360)%360;return{...o,id:t(o.id),thermal:o.thermal?{tanks:o.thermal.tanks.map(s=>{let[a,l]=i([s.x,s.z]);return{...s,id:t(s.id),x:a,z:l,rotation:((s.rotation??0)-n.rot+360)%360,ports:s.ports.map(c=>({...c}))}}),pipes:o.thermal.pipes.map(s=>({...s,id:t(s.id),points:s.points.map(a=>{let[l,c]=i([a.x,a.z]);return{...a,x:l,z:c,port:a.port?t(a.port):void 0}})}))}:void 0,rooms:o.rooms.map(s=>({...s,id:t(s.id),points:s.points.map(i),start_view:null})),openings:o.openings.map(s=>({...s,id:t(s.id),room_id:t(s.room_id),wall:s.wall?t(s.wall):s.wall})),furniture:o.furniture.map(s=>{let[a,l]=i([s.x,s.z]);return{...s,id:t(s.id),x:a,z:l,rotation:r(s.rotation)}}),placements:o.placements.map(s=>{let[a,l]=i([s.x,s.z]);return{...s,x:a,z:l,rotation:r(s.rotation)}}),outdoor:(o.outdoor??[]).map(s=>({...s,id:t(s.id),points:s.points.map(i)})),walls:(o.walls??[]).map(s=>({...s,id:t(s.id),a:i(s.a),b:i(s.b)})),background:null,start_view:null}}function Uu(o){let e=o.settings.roof;if(e.type==="none")return{...e,sections:[]};if(!e.type||e.type==="custom")return e;let n={...o,settings:{...o.settings,roof:{...e,sections:[]}}};return Zd(n,t=>"roof_"+(t+1)),n.settings.roof}function Eb(o,e,n){let t=n.rot?Dd(o,n.rot,[0,0]):o,i=r=>[r[0]+n.x,r[1]+n.y];return{...t,id:`${e}${zi}${o.id}`,x0:t.x0+n.x,x1:t.x1+n.x,z0:t.z0+n.y,z1:t.z1+n.y,pivot:t.pivot?i(t.pivot):t.pivot,points:t.points?t.points.map(i):t.points}}function ju(o,e){let n=h=>h.floors.some(p=>p.rooms.some(b=>b.points.length>=3)),t=Uu(o),i=n(o)?[...t.sections??[]]:[],r=(h,p,b,f="")=>b==="ground"||b.startsWith("wall:")?b:(h.settings.roof.type==="flat"||h.settings.roof.type==="gable")&&p[0]&&b.startsWith("main:")?p[0].id+b.slice(4):f+b,s=(h,p,b,f="")=>{if(!h.thermal?.tanks.some(w=>w.roof_face))return h;let m=h.thermal.tanks.map(w=>w.roof_face?{...w,roof_face:r(p,b,w.roof_face,f)}:w);return{...h,thermal:{...h.thermal,tanks:m}}},a=[...t.solar??[]],l=[...t.windows??[]],c=[...o.settings.roof.strings??[]],d=o.floors.map(h=>({...s(h,o,i),rooms:[...h.rooms],openings:[...h.openings],furniture:[...h.furniture],placements:[...h.placements],outdoor:[...h.outdoor??[]],walls:[...h.walls??[]]}));for(let h of e){if(!h.site?.on)continue;let p=h.id+zi,b=Uu(h.building),f=n(h.building)?(b.sections??[]).map(m=>Eb({...m,overhang:m.overhang??b.overhang},h.id,h.site)):[];i.push(...f);for(let m of b.windows??[])l.push({...m,id:p+m.id,face:p+m.face});for(let m of b.solar??[])m.face==="ground"||m.face.startsWith("wall:")||a.push({...m,id:p+m.id,face:p+m.face,string:m.string?p+m.string:m.string});for(let m of b.strings??[])c.push({...m,id:p+m.id,inverter:m.inverter?p+m.inverter:m.inverter});for(let m of h.building.floors){let w=s(Tb(m,h.id,h.site),h.building,f,p),S=d.find(x=>Math.abs(x.elevation-m.elevation)<Pb);if(!S){d.push(w);continue}S.rooms.push(...w.rooms),S.openings.push(...w.openings),S.furniture.push(...w.furniture),w.thermal&&(S.thermal={tanks:[...S.thermal?.tanks??[],...w.thermal.tanks],pipes:[...S.thermal?.pipes??[],...w.thermal.pipes]}),S.placements.push(...w.placements),S.outdoor.push(...w.outdoor),S.walls=[...S.walls??[],...w.walls??[]]}}d.sort((h,p)=>h.elevation-p.elevation);let u={...o.settings.roof,type:"custom",sections:i,solar:a,windows:l,strings:c};return{...o,floors:d,siteThermalPipes:Ku(o.settings.homestudio_site_thermal,Vu(o,e)),card_templates:[],settings:{...o.settings,start_view:null,roof:u}}}var Ab=5,zb=3e3,An=class{others=new Map;watched="";unsubscribe=null;siteOf=null;host;constructor(e){this.host=e}watch(e,n){let t=n.plans.map(s=>s.id).filter(s=>s!==n.planId),i=`${n.planId}|${t.join(",")}`;if(!e||i===this.watched)return;this.watched=i;let r=(s,a=0)=>_t(e,s).then(l=>{!n.plans.some(c=>c.id===s)||s===n.planId||(this.others=new Map(this.others).set(s,Yt(l.building)),this.host.requestUpdate())},()=>{a<Ab&&setTimeout(()=>this.watched===i&&void r(s,a+1),zb)});this.others=new Map([...this.others].filter(([s])=>t.includes(s)));for(let s of t)r(s);t.length&&!this.unsubscribe&&Xl(e,s=>{s!==n.planId&&n.plans.some(a=>a.id===s)&&r(s)}).then(s=>this.unsubscribe=s,()=>{})}stop(){this.unsubscribe?.(),this.unsubscribe=null,this.watched=""}all(e){let n=new Map(this.others);return e.building&&n.set(e.planId,e.building),n}site(e){let n=this.all(e),t=n.get(ue);if(!t)return null;let i=e.plans.filter(a=>a.id!==ue&&a.site?.on).map(a=>({id:a.id,site:a.site,building:n.get(a.id)}));if(i.some(a=>!a.building))return null;let r=[t,...i.flatMap(a=>[a.building,a.site?.x,a.site?.y,a.site?.rot])];if(this.siteOf&&this.siteOf.key.length===r.length&&this.siteOf.key.every((a,l)=>a===r[l]))return this.siteOf.to;let s=ju(t,i.map(a=>({id:a.id,site:a.site,building:a.building})));return this.siteOf={key:r,to:s},s}};var qu={light:"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2v.5h5V16c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z",switch:"M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zM12 8v8",fan:"M12 12c0-4 1-8 4-8s2 5-4 8zm0 0c4 0 8 1 8 4s-5 2-8-4zm0 0c0 4-1 8-4 8s-2-5 4-8zm0 0c-4 0-8-1-8-4s5-2 8 4z",cover:"M4 4h16v3H4zM5 7v13M19 7v13M7 10h10M7 13h10M7 16h10",climate:"M12 14.5V5a2 2 0 1 0-4 0v9.5a4 4 0 1 0 4 0zM10 11v6M16 6h4M16 10h3",media:"M4 6h16v10H4zM9 20h6M12 16v4M10.5 8.8v4.4l3.8-2.2z",lock:"M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 14.5v2",sensor:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",binary:"M5 21V4h11v17M16 21H4M8 21V7h5v14M12.5 13.5h.01",camera:"M4 7h11v10H4zM15 10.5l5-3v9l-5-3",scene:"M5 19l9-9M14 4l.8 2.2L17 7l-2.2.8L14 10l-.8-2.2L11 7l2.2-.8zM19 11l.5 1.5L21 13l-1.5.5L19 15l-.5-1.5L17 13l1.5-.5z",script:"M8 4h9a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-2h9M8 4a2 2 0 0 0-2 2v10M9 9h6M9 12h4"};function zn(o){return qu[o]}function Ke(o){return`<ha-icon icon="mdi:${o.replace(/^mdi:/,"").replace(/[^a-z0-9-]/gi,"")}" style="--mdc-icon-size:18px"></ha-icon>`}function At(o){return`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${qu[o]}"/></svg>`}var Zu="homestudio.roombar_min",Rb="M5 4h14v16H5zM12 4v16M5 12h14",Yu="M8 5.5v13l10.5-6.5z",Ri=o=>g`<svg class="hs3d-rb-ico" viewBox="0 0 24 24" aria-hidden="true">${Ae`<path d=${o} />`}</svg>`,Xs=class extends ne{static properties={hass:{attribute:!1},building:{attribute:!1},floorId:{attribute:!1},roomId:{attribute:!1},favorites:{type:Boolean},readOnly:{type:Boolean},_min:{state:!0},_fired:{state:!0}};constructor(){super(),this.building=null,this.floorId=null,this.roomId=null,this.favorites=!1,this.readOnly=!1,this._fired=null;try{this._min=localStorage.getItem(Zu)==="1"}catch{this._min=!1}}t(e,n){return T(this.hass,e,n)}setMin(e){this._min=e;try{localStorage.setItem(Zu,e?"1":"0")}catch{}}toggleLights(e,n){if(e.stopPropagation(),this.readOnly)return;let[t,i]=Yd(n);i.length&&this.hass.callService("light",t,{entity_id:i})}pick(e,n){this.dispatchEvent(new CustomEvent("room-pick",{detail:{floorId:e,roomId:n},bubbles:!0,composed:!0}))}render(){let e=this.building;if(!e||!this.hass)return y;if(this._min)return g`<button class="hs3d-chip hs3d-rb-open" aria-expanded="false" title=${this.t("room_bar")} @click=${()=>this.setMin(!1)}>▴ ${this.t("room_bar_rooms")}</button>`;let n=this.hass,t=Pt(n,e,this.floorId),i=this.favorites?Qd(n,e):[],r=!this.floorId&&e.floors.length>1,s=a=>e.floors.find(l=>l.id===a)?.name??"";return g`<div class="hs3d-rb" role="toolbar" aria-label=${this.t("room_bar")}>
      <button class="hs3d-rb-min" aria-expanded="true" title=${this.t("room_bar_hide")} aria-label=${this.t("room_bar_hide")} @click=${()=>this.setMin(!0)}>▾</button>
      ${i.map(a=>{let l=n.states[a.id],c=a.domain!=="homeassistant",d=this.readOnly||Q(l),u=()=>{d||(n.callService(a.domain,a.service,{entity_id:a.id}),this._fired=a.id,setTimeout(()=>this._fired=null,700))};return g`<div class="hs3d-rb-card hs3d-rb-fav ${a.on||this._fired===a.id?"hs3d-rb-on":""} ${d?"hs3d-rb-off":""}">
          <div class="hs3d-rb-top"><b class="hs3d-rb-name">${G(n,a.id)}</b></div>
          <div class="hs3d-rb-row"></div>
          ${c?g`<button class="hs3d-rb-act" ?disabled=${d} @click=${u}>${Ri(Yu)} ${this.t("room_bar_activate")}</button>`:g`<button class="hs3d-rb-switch" role="switch" aria-checked=${a.on} ?disabled=${d} @click=${u}>
                <span>${a.on?this.t("room_bar_on"):this.t("room_bar_off")}</span><i aria-hidden="true"></i>
              </button>`}
        </div>`})}
      ${i.length&&t.length?g`<span class="hs3d-rb-sep" aria-hidden="true"></span>`:y}
      ${t.map(a=>{let l=a.temp===null&&!a.lights.length&&!a.open&&!a.playing,c=a.lightsOn.length>0;return g`<div
          class="hs3d-rb-card ${l?"hs3d-rb-quiet":""} ${a.active?"hs3d-rb-active":""} ${a.roomId===this.roomId?"hs3d-rb-sel":""}"
          role="button"
          tabindex="0"
          title=${r?`${a.name} \xB7 ${s(a.floorId)}`:a.name}
          aria-pressed=${a.roomId===this.roomId}
          @click=${()=>this.pick(a.floorId,a.roomId)}
          @keydown=${d=>d.target===d.currentTarget&&(d.key==="Enter"||d.key===" ")&&(d.preventDefault(),this.pick(a.floorId,a.roomId))}
        >
          <div class="hs3d-rb-top">
            <b class="hs3d-rb-name">${a.name}</b>
            ${a.temp===null?y:g`<span class="hs3d-rb-temp">${ie(n,a.temp,1)}°</span>`}
          </div>
          <div class="hs3d-rb-row">
            ${r?g`<span class="hs3d-rb-floor">${s(a.floorId)}</span>`:y}
            ${a.humidity===null?y:g`<span>${ie(n,a.humidity,0)} %</span>`}
            ${a.open?g`<span class="hs3d-rb-state hs3d-rb-win" title=${this.t("room_bar_open")}>${Ri(Rb)}${a.open>1?a.open:""}</span>`:y}
            ${a.playing?g`<span class="hs3d-rb-state hs3d-rb-play" title=${this.t("room_bar_playing")}>${Ri(Yu)}</span>`:y}
          </div>
          ${a.lights.length?g`<button
                class="hs3d-rb-switch"
                role="switch"
                aria-checked=${c}
                aria-label=${`${this.t("room_bar_light")} ${a.name}`}
                ?disabled=${this.readOnly}
                @click=${d=>this.toggleLights(d,a)}
                @keydown=${d=>d.stopPropagation()}
              >
                <span>${Ri(zn("light"))} ${c?`${this.t("room_bar_light")} \xB7 ${this.t("room_bar_lights",{n:a.lightsOn.length})}`:this.t("room_bar_light")}</span><i aria-hidden="true"></i>
              </button>`:g`<div class="hs3d-rb-switch-gap"></div>`}
        </div>`})}
    </div>`}static styles=[Te,Fe,te`
      :host {
        display: block;
        pointer-events: none;
      }
      .hs3d-rb,
      .hs3d-rb-open {
        pointer-events: auto;
      }
      /* one row of even cards, solid like the room panel, scrolling sideways */
      .hs3d-rb {
        display: flex;
        align-items: stretch;
        gap: 8px;
        padding: 2px;
        overflow-x: auto;
        scrollbar-width: none;
        overscroll-behavior-x: contain;
      }
      .hs3d-rb::-webkit-scrollbar {
        display: none;
      }
      .hs3d-rb-min {
        flex: none;
        width: 26px;
        padding: 0;
        border-radius: 12px;
        border: 1px solid var(--hs3d-line);
        background: var(--hs3d-chrome);
        color: var(--hs3d-muted);
        font: inherit;
        cursor: pointer;
      }
      .hs3d-rb-sep {
        flex: none;
        width: 1px;
        margin: 8px 0;
        background: var(--hs3d-line);
      }
      .hs3d-rb-card {
        flex: none;
        box-sizing: border-box;
        width: 164px;
        height: 96px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 9px 10px 8px 12px;
        border-radius: 14px;
        border: 1px solid var(--hs3d-line);
        background: var(--hs3d-chrome-solid);
        box-shadow: var(--hs3d-shadow);
        color: var(--hs3d-text);
        cursor: pointer;
        user-select: none;
      }
      .hs3d-rb-top {
        display: flex;
        align-items: baseline;
        gap: 6px;
        min-width: 0;
      }
      .hs3d-rb-name {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 13px;
        font-weight: 700;
      }
      .hs3d-rb-temp {
        flex: none;
        color: var(--hs3d-accent);
        font-family: var(--hs3d-title-font);
        font-size: 19px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
      }
      .hs3d-rb-row {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 16px;
        color: var(--hs3d-muted);
        font-size: 11px;
      }
      .hs3d-rb-floor {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .hs3d-rb-ico {
        width: 14px;
        height: 14px;
        flex: none;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.9;
        stroke-linecap: round;
        stroke-linejoin: round;
        vertical-align: -2px;
      }
      .hs3d-rb-state {
        display: inline-flex;
        align-items: center;
        gap: 2px;
      }
      .hs3d-rb-win {
        color: var(--hs3d-danger);
      }
      .hs3d-rb-play {
        color: var(--hs3d-accent);
      }
      /* the switch at the foot of a card: a label and a small toggle */
      .hs3d-rb-switch,
      .hs3d-rb-act {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        height: 26px;
        padding: 0 4px 0 9px;
        border-radius: 999px;
        border: 1px solid var(--hs3d-line);
        background: rgba(255, 255, 255, 0.04);
        color: var(--hs3d-muted);
        font: inherit;
        font-size: 11px;
        cursor: pointer;
      }
      .hs3d-rb-switch span {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .hs3d-rb-switch i {
        flex: none;
        position: relative;
        width: 28px;
        height: 16px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.14);
        transition: background 0.15s;
      }
      .hs3d-rb-switch i::after {
        content: "";
        position: absolute;
        top: 2px;
        left: 2px;
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: #c9d6ee;
        transition: transform 0.15s;
      }
      .hs3d-rb-switch[aria-checked="true"] {
        color: var(--hs3d-warm);
        border-color: rgba(255, 181, 71, 0.45);
        background: rgba(255, 181, 71, 0.1);
      }
      .hs3d-rb-switch[aria-checked="true"] i {
        background: var(--hs3d-warm);
      }
      .hs3d-rb-switch[aria-checked="true"] i::after {
        transform: translateX(12px);
        background: #1a1200;
      }
      .hs3d-rb-act {
        justify-content: center;
        padding: 0 10px;
        color: var(--hs3d-text);
      }
      .hs3d-rb-switch:disabled,
      .hs3d-rb-act:disabled {
        opacity: 0.45;
        cursor: default;
      }
      .hs3d-rb-switch-gap {
        height: 26px;
      }
      /* something on or open: a warm edge; the open room: the accent */
      .hs3d-rb-active,
      .hs3d-rb-on {
        border-color: rgba(255, 181, 71, 0.65);
        box-shadow: 0 0 14px rgba(255, 181, 71, 0.2), var(--hs3d-shadow);
      }
      .hs3d-rb-sel {
        border-color: var(--hs3d-accent);
        box-shadow: 0 0 0 1px var(--hs3d-accent) inset, var(--hs3d-shadow);
      }
      .hs3d-rb-quiet .hs3d-rb-name {
        color: var(--hs3d-muted);
      }
      .hs3d-rb-fav {
        cursor: default;
      }
      .hs3d-rb-off {
        opacity: 0.55;
      }
      @media (max-width: 600px) {
        .hs3d-rb-card {
          width: 132px;
          height: 86px;
          padding: 7px 8px 6px 10px;
        }
        .hs3d-rb-temp {
          font-size: 16px;
        }
      }
    `]};customElements.get("hs3d-room-bar")||customElements.define("hs3d-room-bar",Xs);var Fb="#fff",Hb="#1a1204";function Qu(o){let[e,n,t]=o.map(i=>i/255<=.04045?i/255/12.92:((i/255+.055)/1.055)**2.4);return .2126*e+.7152*n+.0722*t}function Xu(o){let e=ds(o.attributes)?.map(i=>Math.round(Math.min(1,Math.max(0,i))*255));if(!e||e.length<3||!e.every(Number.isFinite))return"";let n=Qu(e),t=1.05/(n+.05)>(n+.05)/(Qu([26,18,4])+.05)?Fb:Hb;return`background:rgb(${e.join(",")});color:${t};box-shadow:0 0 14px rgba(${e.join(",")},0.55)`}function Js(o){return o?.settings.person_look??"figure"}function Hi(o){return Js(o)!=="off"}var Ju=["#ff5fd2","#37e0ff","#ffb84d","#7dff8a","#b18cff","#ff7a6b","#4dd2c0","#f5e663"];function Fi(o){let e=0;for(let n of o)e=e*31+n.charCodeAt(0)>>>0;return Ju[e%Ju.length]}var eh=o=>o.toLowerCase().replace(/[_\-]+/g," ").replace(/\s+/g," ").trim();function Cb(o,e,n){let t=eh(n);if(!t||t==="unknown"||t==="unavailable"||t==="not home"||t==="away")return null;for(let i of e.floors)for(let r of i.rooms)if([r.name,r.area_id??"",r.area_id?o.areas?.[r.area_id]?.name??"":""].filter(Boolean).map(eh).includes(t))return{floorId:i.id,room:r};return null}function th(o){let e=o.trim().split(/\s+/).filter(Boolean);return e.length?(e.length>1?e[0][0]+e[e.length-1][0]:e[0].slice(0,2)).toUpperCase():"?"}function Db(o,e){return["home","on","unknown","unavailable",""].includes(o)?!1:!(e&&o!=="not_home"&&Lb(e,o))}function Lb(o,e){let n=o.states["zone.home"]?.attributes;if(!n||typeof n.latitude!="number"||typeof n.longitude!="number")return!1;let t=Math.PI/180;for(let[i,r]of Object.entries(o.states)){if(!i.startsWith("zone.")||i==="zone.home")continue;let s=r.attributes;if(s.friendly_name!==e||typeof s.latitude!="number"||typeof s.longitude!="number")continue;let a=(s.latitude-n.latitude)*t,l=(s.longitude-n.longitude)*t,c=Math.sin(a/2)**2+Math.cos(n.latitude*t)*Math.cos(s.latitude*t)*Math.sin(l/2)**2;if(2*6371e3*Math.asin(Math.sqrt(c))<=(typeof n.radius=="number"?n.radius:100)+(typeof s.radius=="number"?s.radius:0))return!0}return!1}function nh(o,e){let n=[],t=new Map;for(let i of e.presence){let r=o.states[i.person];if(!r||!i.sensor||r.state!=="home"&&r.state!=="on")continue;let s=o.states[i.sensor];if(!s)continue;let a=Cb(o,e,s.state);if(!a)continue;let l=t.get(a.room.id)??0;t.set(a.room.id,l+1);let[c,d]=es(a.room.points),u=-Math.PI/2+.9+l*1.15,h=.75,p=r.attributes.friendly_name??i.person;n.push({id:i.person,name:p,initials:th(p),picture:r.attributes.entity_picture??null,floorId:a.floorId,roomId:a.room.id,x:c+Math.cos(u)*h,z:d+Math.sin(u)*h})}return n}function Ci(o,e,n=new Set,t=Date.now()){let i=[];for(let[u,h]of Object.entries(o.states)){let p=h.attributes;if(!u.startsWith("sensor.")||p.neonplan_locate!==!0||typeof p.room_id!="string")continue;let b=null;for(let w of e.floors){let S=re(w).find(x=>x.id===p.room_id);S&&(b={floorId:w.id,room:S})}if(!b)continue;let f=typeof p.last_seen=="string"?Date.parse(p.last_seen):NaN,m=typeof p.since=="string"?Date.parse(p.since):NaN;i.push({entityId:u,name:typeof p.device_name=="string"?p.device_name:u,person:typeof p.person=="string"?p.person:null,floorId:b.floorId,room:b.room,seen:Number.isFinite(f)?f:0,since:Number.isFinite(m)?m:0,probability:typeof p.probability=="number"?p.probability:0,worn:p.wearable===!0})}let r=[],s=new Map,a=new Map,l=(u,h)=>{let p=s.get(u.room.id)??0;if(s.set(u.room.id,p+1),!h.thing){let _=a.get(u.room.id);if(!_){try{_=Vb(o,e,u.floorId,u.room)}catch{_=[]}a.set(u.room.id,_)}let v=_.shift();for(;v&&!U(v,u.room.points);)v=_.shift();if(v){r.push({...h,floorId:u.floorId,roomId:u.room.id,x:v[0],z:v[1]});return}}let[b,f]=es(u.room.points),m=-Math.PI/2+.9+p*1.15,w=[b+Math.cos(m)*.75,f+Math.sin(m)*.75],[S,x]=U(w,u.room.points)?w:[b,f];r.push({...h,floorId:u.floorId,roomId:u.room.id,x:S,z:x})},c=(u,h)=>l(u,{id:u.entityId,name:u.name,initials:u.name.slice(0,1).toUpperCase(),picture:null,color:h,entity:u.entityId,tag:u.name,thing:!0}),d=new Map;for(let u of i)u.person?d.set(u.person,[...d.get(u.person)??[],u]):c(u,Fi(u.entityId));for(let[u,h]of d){if(n.has(u))continue;let p=o.states[u];if(p&&Db(p.state,o)){for(let _ of h)c(_,Fi(u));continue}let b=_=>_.reduce((v,k)=>k.seen>v.seen?k:v),f=h.filter(_=>_.worn&&t-_.seen<12e4),m=b(f.length?f:h),w=_=>t-_.seen<3e4&&t-m.seen<3e4&&_.since>=m.since-12e4,S=null;if(m.worn){let _=h.filter(k=>!k.worn&&k.room.id!==m.room.id&&w(k)),v=_.length?_.reduce((k,P)=>P.probability>k.probability?P:k):null;v&&t-m.since>=6e5&&v.since>m.since+12e4?(S=m,m=v):v&&v.probability>m.probability+.15&&(m=v)}let x=p?.attributes.friendly_name??m.name;l(m,{id:u,name:x,initials:th(x),picture:p?.attributes.entity_picture??null,color:Fi(u),entity:m.entityId,tag:x.split(/\s+/)[0]});for(let _ of h)_===m||_.room.id===m.room.id||_!==S&&(_.worn&&t-_.seen<12e4||w(_))||c(_,Fi(u))}return r}var Ob=[[/sofa|couch|corner|chesterfield|recamiere|chaise|^module_/,["sofa","couch","wohnlandschaft","ecksofa","eckcouch"]],[/armchair|club_chair|wingback|recliner|lounge_chair|cocktail_chair|rocking_chair|bean_bag/,["sessel","armchair","ohrensessel","relaxsessel","chair"]],[/bed/,["bett","bed"]],[/^dining/,["esstisch","essen","essbereich","dining","tisch","table"]],[/^coffee/,["couchtisch"]],[/desk/,["schreibtisch","desk","arbeitsplatz","office"]]],Nb=["terrasse","garten","balkon","aussen","draussen","terrace","garden","patio","balcony","outside"];function Wb(o,e){let n=[],[t,i]=ze(e.points),r=(s,a)=>s.points.some((l,c)=>{let d=s.points[(c+1)%s.points.length],[u,h]=[d[0]-l[0],d[1]-l[1]],p=u*u+h*h||1,b=Math.max(0,Math.min(1,((a[0]-l[0])*u+(a[1]-l[1])*h)/p));return Math.hypot(l[0]+b*u-a[0],l[1]+b*h-a[1])<.3});for(let s of o.openings){if(s.wall||s.type==="window"&&s.sill>.3||s.type==="garage")continue;let a=o.rooms.find(b=>b.id===s.room_id);if(!a)continue;let l=a.points[s.edge],c=a.points[(s.edge+1)%a.points.length];if(!l||!c)continue;let d=Math.hypot(c[0]-l[0],c[1]-l[1])||1,u=[l[0]+(c[0]-l[0])*s.offset/d,l[1]+(c[1]-l[1])*s.offset/d];if(!r(e,u))continue;let h=o.rooms.find(b=>b.id!==e.id&&r(b,u)),p=.6/(Math.hypot(t-u[0],i-u[1])||1);n.push({to:h?Rn(h.name):null,spot:[u[0]+(t-u[0])*p,u[1]+(i-u[1])*p]})}return n}var Bb=["praesenz","presence","occupancy","anwesenheit","belegt","zone","bereich","raum","room","rest","sensor","fp2"],Rn=o=>o.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").split(/[^a-z0-9]+/).filter(e=>e.length>1);function Vb(o,e,n,t){let i=e.floors.find(c=>c.id===n);if(!i||!t.area_id)return[];let r=i.furniture.filter(c=>U([c.x,c.z],t.points)),s=Wb(i,t),a=[],l=new Set([...Rn(t.name),...Rn(o.areas?.[t.area_id]?.name??""),...Rn(t.area_id),...Bb]);for(let[c,d]of Object.entries(o.states)){if(!c.startsWith("binary_sensor.")||d.state!=="on")continue;let u=d.attributes.device_class;if(u!=="occupancy"&&u!=="presence"||He(o,c)!==t.area_id)continue;let p=new Set(Rn(String(d.attributes.friendly_name??c.slice(14))).filter(w=>!l.has(w))),b=r.find(w=>w.name&&Rn(w.name).some(S=>p.has(S))||Ob.some(([S,x])=>S.test(w.type.split(":").pop()??"")&&x.some(_=>p.has(_)))),f=b?null:s.find(w=>w.to?w.to.some(S=>p.has(S)):[...p].some(S=>Nb.some(x=>S.includes(x)))),m=b?[b.x,b.z]:f?f.spot:null;m&&!a.some(([w,S])=>w===m[0]&&S===m[1])&&a.push(m)}return a}function oh(o,e,n,t){let i=new Map;for(let r of e.floors){let s=new Set;for(let d of r.rooms)for(let u of ci(o,ye(o,d.area_id)))V(u)==="light"&&s.add(u);for(let d of r.placements)V(d.entity_id)==="light"&&s.add(d.entity_id);let a=0,l=0,c=0;for(let d of r.openings){let u=n.get(d.id);if(!u)continue;if(d.type==="garage"){(dt(o,u,"garage").cover??1)<.95&&a++;continue}if(![u.contact,u.contact2,u.tilt,u.tilt2].some(p=>p&&us(o.states[p])!==null)&&!(u.tiltAngle&&Number.isFinite(Number(o.states[u.tiltAngle]?.state))))continue;l++;let h=dt(o,u,"window");(h.open||h.tilt||h.open2||h.tilt2)&&c++}i.set(r.id,{rooms:r.rooms.length,lightsOn:[...s].filter(d=>o.states[d]?.state==="on").length,open:a+c,contacts:l,contactOpen:c,persons:t.filter(d=>d.floorId===r.id).length})}return i}function ih(o,e){let n=[e.rooms===1?T(o,"floor_rooms_one"):T(o,"floor_rooms",{n:e.rooms})];return e.lightsOn&&n.push(T(o,"floor_lights",{n:e.lightsOn})),e.open&&n.push(T(o,"floor_open",{n:e.open})),e.persons&&n.push(T(o,"floor_persons",{n:e.persons})),n.join(" \xB7 ")}var zt=(o,e)=>T(o,e);function ea(o,e,n=1){let t=o?.entities?.[e.entity_id]?.display_precision,i=typeof t=="number"&&Number.isFinite(t)?Math.max(0,Math.min(20,Math.trunc(t))):void 0,r=e.attributes.unit_of_measurement,s=Number(e.state),a=e.state.trim()&&Number.isFinite(s)?ie(o,s,i??n,i??0):e.state;return typeof r=="string"&&r&&a?a+" "+r:a}function we(o,e){if(!e||Q(e))return zt(o,"state_unavailable");let n=e.attributes;switch(V(e.entity_id)){case"light":return e.state!=="on"?zt(o,"state_off"):typeof n.brightness=="number"?`${Math.round(n.brightness/255*100)} %`:zt(o,"state_on");case"switch":case"fan":return zt(o,e.state==="on"?"state_on":"state_off");case"cover":return typeof n.current_position=="number"&&e.state!=="opening"&&e.state!=="closing"?`${n.current_position} %`:Di(o,e.state);case"climate":{let t=typeof n.current_temperature=="number"?`${ie(o,n.current_temperature,1)} ${o?Ne(o):"\xB0C"}`:null;return e.state==="off"?t?`${t} \xB7 ${zt(o,"state_off")}`:zt(o,"state_off"):t??Di(o,e.state)}case"media":{let t=e.state==="playing"||e.state==="paused"||e.state==="on"||e.state==="idle",i=[n.app_name,n.media_title,n.source].find(r=>typeof r=="string"&&r);return t&&i?i:Di(o,e.state)}case"lock":case"camera":return Di(o,e.state);case"binary":return["door","window","opening","garage_door"].includes(n.device_class)?zt(o,e.state==="on"?"state_open":"state_closed"):zt(o,e.state==="on"?"state_detected":"state_clear");case"sensor":return ea(o,e);default:return""}}function Di(o,e){let n=`state_${e}`,t=T(o,n);return t===n?e:t}function rh(o,e){let n=[],t=new Set(e.floors.flatMap(i=>i.furniture.map(r=>r.look_of).filter(r=>!!r)));for(let i of e.floors)for(let r of i.placements){let s=V(r.entity_id),a=o.states[r.entity_id];if(!s||!a)continue;let l=i.rooms.find(d=>d.points.length>=3&&U([r.x,r.z],d.points))??null,c=l?.area_id?o.areas?.[l.area_id]?.name:void 0;n.push({id:r.entity_id,floorId:i.id,roomId:l?.id??null,x:r.x,z:r.z,y:r.y??vn(s,i.height,r.mount??null),lamp:s==="light"?r.mount??"ceiling":null,model:s==="camera"?r.mount==="ceiling"?"camera_ceiling":"camera_wall":void 0,...s==="camera"&&t.has(r.entity_id)?{ownLook:!0}:{},motion:s==="camera"?Kb(o,r.entity_id):void 0,fov:r.fov??void 0,reach:r.reach??void 0,tilt:r.tilt??void 0,rotation:r.rotation??0,icon:r.icon?Ke(r.icon):At(s),cone:s==="camera"&&r.cone===!1?!1:void 0,name:r.name||G(o,r.entity_id,c),ownName:r.name||void 0,showName:!!r.show_name,text:we(o,a),active:Re(a),unavailable:Q(a),glow:s==="light"?ta(ct(a),r.glow_scale):null,show:r.marker??void 0,fixed:!!r.locked})}return n}function yo(o,e){let n=`${e} ${String(o.states[e]?.attributes.friendly_name??"")}`.toLowerCase().replace(/[_.-]/g," ");return/person|people|human|pedestrian/.test(n)?"person":/\bcar\b|vehicle|truck|bus|motorcycle|bicycle|fahrzeug|auto\b/.test(n)?"car":/\bdog\b|\bcat\b|\bpet\b|animal|bird|hund|katze|tier/.test(n)?"pet":"motion"}function Kb(o,e){return Ue(o,e).some(n=>o.states[n]?.state==="on")}var sh=new Map;function ah(o){sh=new Map(o?.floors.flatMap(e=>e.placements.filter(n=>Array.isArray(n.detect_sensors)).map(n=>[n.entity_id,n.detect_sensors]))??[])}function Ue(o,e){return sh.get(e)??Ub(o,e)}function Ub(o,e){let n=o.entities?.[e]?.device_id;return n?Object.values(o.entities??{}).filter(t=>t.device_id===n&&t.entity_id.startsWith("binary_sensor.")).map(t=>t.entity_id).filter(t=>["motion","occupancy","presence"].includes(String(o.states[t]?.attributes.device_class))):[]}function lh(o){return o.floors.flatMap(e=>e.placements.map(n=>n.entity_id))}function ke(o,e){o.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}function Li(o,e){let n=e.slice(0,e.indexOf("."));return o.callService(n,"toggle",{entity_id:e})}function ta(o,e){return!o||e==null||e===1?o:{...o,level:Math.max(.02,Math.min(1.5,o.level*e))}}function Oi(o,e,n){let{shown:t,more:i}=xn(o,e,n),r=ti(e,n),s=new Set(e.furniture.filter(b=>r(b.x,b.z)&&no(b.type)&&b.entity?.startsWith("switch.")).map(b=>b.entity)),a=[],l=[],c=[],d=[],u=[];for(let b of new Set([...t,...i])){let f=o.states[b];if(!f||Q(f))continue;let m=b.split(".")[0];m==="light"&&f.state==="on"?a.push(b):m==="fan"&&f.state==="on"?l.push(b):m==="switch"&&f.state==="on"&&s.has(b)?c.push(b):m==="media_player"&&f.state!=="off"&&f.state!=="standby"&&(f.attributes.device_class==="tv"?d.push(b):f.state==="playing"&&u.push(b))}let h=[],p=(b,f,m)=>m.length&&h.push({domain:b,service:f,data:{entity_id:m}});return p("light","turn_off",a),p("fan","turn_off",l),p("switch","turn_off",c),p("media_player","turn_off",d),p("media_player","media_pause",u),h}function Ni(o){return o.reduce((e,n)=>e+n.data.entity_id.length,0)}function Wi(o,e){let n=e.cleaning;if(!n||!o.states[n])return null;let[t,i]=ut(n);return{domain:t,service:i,data:{entity_id:n}}}function ch(o,e){if(!e)return null;for(let n of o){let t=n.rooms.find(i=>i.area_id===e);if(t)return{floor:n,room:t}}return null}var Gb=4,jb=3e3,qb=8,Zb=[[255,181,71],[255,236,210],[55,224,255],[91,124,255],[255,95,210],[120,255,150]],Yb=o=>g`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d=${zn(o)} />
  </svg>`,Bi={previous:"M6 6h2v12H6zM20 6v12l-10-6z",play:"M8 5v14l11-7z",pause:"M7 5h4v14H7zM13 5h4v14h-4z",next:"M16 6h2v12h-2zM4 6v12l10-6z"},na=o=>g`<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d=${o} /></svg>`,oa=class extends ne{static properties={hass:{attribute:!1},room:{attribute:!1},floor:{attribute:!1},building:{attribute:!1},confirmEntities:{attribute:!1},sheets:{attribute:!1},readOnly:{type:Boolean},walk:{type:Boolean},collapsible:{type:Boolean},compact:{type:Boolean,reflect:!0},_showAll:{state:!0},_tick:{state:!0}};cameraTimer;memo=null;hasCameras=!1;constructor(){super(),this.room=null,this.floor=null,this.building=null,this.sheets=null,this.readOnly=!1,this._showAll=!1,this._tick=0}connectedCallback(){super.connectedCallback(),this.cameraTimer=setInterval(()=>{this.hasCameras&&!document.hidden&&this._tick++},jb)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.cameraTimer)}t(e,n){return T(this.hass,e,n)}call(e,n,t){this.readOnly||this.hass.callService(e,n,t)}renderRoomActions(e){if(this.readOnly)return y;let n=Wi(this.hass,e),t=this.floor?Oi(this.hass,this.floor,e):[];if(!n&&!t.length)return y;let i=r=>r.forEach(s=>this.call(s.domain,s.service,s.data));return g`<div class="hs3d-rp-sheets">
      ${n?g`<button class="hs3d-rp-sheet" @click=${()=>i([n])}><span aria-hidden="true">🧹</span>${this.t("panel_clean")}</button>`:y}
      ${t.length?g`<button class="hs3d-rp-sheet" @click=${()=>i(t)}><span aria-hidden="true">⏻</span>${this.t("panel_everything_off",{n:Ni(t)})}</button>`:y}
    </div>`}get areaName(){return this.room?.area_id?this.hass.areas?.[this.room.area_id]?.name:void 0}name(e){return(this.floor?.placements.find(t=>t.entity_id===e&&t.name)?.name||this.floor?.furniture.find(t=>t.entity===e&&t.name)?.name)?.trim()||this.hass.entities?.[e]?.name?.trim()||G(this.hass,e,this.areaName,!0)}nameButton(e){return g`<button class="hs3d-rp-name" title=${this.t("details")} @click=${()=>!this.readOnly&&ke(this,e)}>${this.name(e)}</button>`}askFor(e){return!this.confirmEntities?.has(e)||confirm(this.t("confirm_switch",{name:this.name(e)}))}toggle(e,n,t){let i=()=>{this.readOnly||this.confirmEntities?.has(e.entity_id)&&!confirm(this.t("confirm_switch",{name:this.name(e.entity_id)}))||t()};return g`<button
      class="hs3d-switch"
      role="switch"
      aria-checked=${n?"true":"false"}
      aria-label=${this.name(e.entity_id)}
      ?disabled=${Q(e)}
      @click=${i}
    ></button>`}renderHere(e){if(!this.building||!mt("locate")||!Hi(this.building))return y;let n=Ci(this.hass,this.building).filter(t=>t.roomId===e.id);return n.length?g`<p class="hs3d-rp-facts hs3d-rp-here">
      ${n.map((t,i)=>g`${i?", ":""}<span style="color:${t.color}">●</span> ${t.name}`)}
    </p>`:y}willUpdate(e){this.collapsible&&(e.has("room")||e.has("collapsible"))&&e.get("room")?.id!==this.room?.id&&(this.compact=!0),!this.collapsible&&this.compact&&(this.compact=!1)}render(){let e=this.room;if(!e||!this.hass)return y;let n=ye(this.hass,e.area_id),t=this.memo,{shown:i,more:r}=t&&t.entities===this.hass.entities&&t.floor===this.floor&&t.building===this.building&&t.room===e?t:this.memo={entities:this.hass.entities,floor:this.floor,building:this.building,room:e,...this.floor?xn(this.hass,this.floor,e,this.building?yi(this.building,e.id):[]):{shown:n,more:[]}},s=ps(this.hass,r).map(_=>_.primary),a=s.length,l=this._showAll?[...i,...s]:i,c=_=>l.filter(v=>_.includes(V(v))).map(v=>this.hass.states[v]).filter(v=>!!v),d=c(["light"]),u=c(["cover"]),h=c(["climate"]),p=c(["media"]),b=c(["switch","fan","lock"]),f=c(["sensor","binary"]),m=c(["camera"]);this.hasCameras=m.length>0;let w=c(["scene","script"]),S=this.facts(h),x=d.filter(_=>_.state==="on");return g`<section class="hs3d-rp ${this.readOnly?"hs3d-rp-ro":""}" aria-label=${e.name}>
      <header class="hs3d-rp-head">
        <div>
          <h2>${e.name}</h2>
          ${S.length?g`<p class="hs3d-rp-facts">${S.join(" \xB7 ")}</p>`:y}
          ${this.renderHere(e)}
          ${this.renderRoomActions(e)}
          ${this.readOnly?g`<p class="hs3d-rp-facts hs3d-rp-ro-note">⏪ ${this.t("tt_readonly")}</p>`:y}
          ${this.sheets?.length&&!this.readOnly?g`<div class="hs3d-rp-sheets">
                ${this.sheets.map(_=>g`<button class="hs3d-rp-sheet" @click=${()=>this.dispatchEvent(new CustomEvent("sheet-open",{detail:{id:_.id},bubbles:!0,composed:!0}))}>
                    <span aria-hidden="true">${_.icon}</span>${_.title}
                  </button>`)}
              </div>`:y}
        </div>
        ${this.walk&&!this.readOnly&&e.points.length>=3?g`<button class="hs3d-rp-close hs3d-rp-walk" title=${this.t("walk_start")} aria-label=${this.t("walk_start")} @click=${()=>this.fire("walk-here")}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="4.5" r="1.8" /><path d="m9 20 2.5-6 2.5 2.5V21M7.5 11l3-3.5 3.5 1.5 2 3.5M11.5 14l1-5" /></svg>
            </button>`:y}
        <button class="hs3d-rp-close" aria-label=${this.t("close")} @click=${()=>this.fire("close")}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </header>
      ${this.collapsible&&e.area_id&&l.length?g`<button class="hs3d-rp-fold" aria-expanded=${!this.compact} @click=${()=>this.compact=!this.compact}>
            <span aria-hidden="true">${this.compact?"\u25B4":"\u25BE"}</span>
            ${this.compact?`${this.t("panel_fold_open")}${x.length?` \xB7 ${this.t("panel_fold_lights",{n:x.length})}`:""}`:this.t("panel_fold_close")}
          </button>`:y}
      <div class="hs3d-rp-body">
        ${e.area_id?l.length?y:g`<p class="hs3d-rp-note">${this.t("panel_empty")}</p>`:g`<p class="hs3d-rp-note">${this.t("panel_no_area")}</p>`}
        ${d.length?this.section("panel_lights",d.map(_=>this.lightRow(_)),g`${x.length<d.length?g`<button class="hs3d-btn hs3d-rp-small" @click=${()=>this.call("light","turn_on",{entity_id:d.filter(_=>!Q(_)).map(_=>_.entity_id)})}>
                    ${this.t("panel_all_on")}
                  </button>`:y}${x.length?g`<button class="hs3d-btn hs3d-rp-small" @click=${()=>this.call("light","turn_off",{entity_id:x.map(_=>_.entity_id)})}>
                    ${this.t("panel_all_off")}
                  </button>`:y}`):y}
        ${u.length?this.section("panel_covers",u.map(_=>this.coverRow(_)),u.length>1?g`<button class="hs3d-btn hs3d-rp-small" @click=${()=>this.covers(u,"open")}>
                      ${this.t("panel_all_open")}</button
                    ><button class="hs3d-btn hs3d-rp-small" @click=${()=>this.covers(u,"close")}>
                      ${this.t("panel_all_close")}
                    </button>`:y):y}
        ${h.length?this.section("panel_climate",h.map(_=>this.climateRow(_))):y}
        ${p.length?this.section("panel_media",p.map(_=>this.mediaRow(_))):y}
        ${b.length?this.section("panel_switches",b.map(_=>this.switchRow(_))):y}
        ${m.length?this.section("panel_cameras",m.map(_=>this.cameraTile(_))):y}
        ${f.length?this.section("panel_sensors",f.map(_=>this.sensorRow(_))):y}
        ${w.length?this.section("panel_scenes",[g`<div class="hs3d-rp-scenes">
                  ${w.map(_=>g`<button
                      class="hs3d-btn"
                      ?disabled=${Q(_)}
                      @click=${()=>this.call(V(_.entity_id)==="scene"?"scene":"script","turn_on",{entity_id:_.entity_id})}
                    >
                      ${this.name(_.entity_id)}
                    </button>`)}
                </div>`]):y}
        ${a?g`<button class="hs3d-btn hs3d-rp-small hs3d-rp-more" @click=${()=>this._showAll=!this._showAll}>
              ${this._showAll?this.t("panel_less"):this.t("panel_more",{n:a})}
            </button>`:y}
      </div>
    </section>`}facts(e){let n=[],t=this.room,i=(l,c)=>{let d=We(this.hass,this.floor,t,l);if(d===null)return null;if(l==="temperature")return`${ie(this.hass,xt(this.hass,d),1)} ${Ne(this.hass)}`;let u=as(this.hass,this.floor,t,l)[0],h=this.hass.states[u]?.attributes.unit_of_measurement??c;return`${ie(this.hass,d,1)} ${h}`},r=e.find(l=>typeof l.attributes.current_temperature=="number"),s=i("temperature","\xB0C");s?n.push(s):r&&t.climate?.temperature!=="none"&&n.push(`${ie(this.hass,r.attributes.current_temperature,1)} ${Ne(this.hass)}`);let a=i("humidity","%");return a&&n.push(a),n}section(e,n,t=y){return g`<div class="hs3d-rp-sec">
      <div class="hs3d-rp-sec-head"><h3>${this.t(e)}</h3>${t}</div>
      ${n}
    </div>`}rowIcon(e,n){let t=this.floor,i=t?.furniture.find(s=>s.icon&&(s.entity===n||s.fan===n))?.icon??t?.placements.find(s=>s.icon&&s.entity_id===n)?.icon;if(!i)return Yb(e);let r=i.replace(/^mdi:/,"").replace(/[^a-z0-9-]/gi,"");return g`<ha-icon icon=${`mdi:${r}`} style="--mdc-icon-size:18px"></ha-icon>`}lightRow(e){let n=e.attributes,t=e.state==="on",i=n.supported_color_modes??[],r=i.some(h=>h!=="onoff"),s=i.includes("color_temp"),a=i.some(h=>["hs","rgb","rgbw","rgbww","xy"].includes(h)),l=typeof n.brightness=="number"?Math.round(n.brightness/255*100):100,c=n.min_color_temp_kelvin??2200,d=n.max_color_temp_kelvin??6500,u=e.entity_id;return g`<div class="hs3d-rp-row">
      <span class="hs3d-rp-icon ${t?"hs3d-rp-on":""}" style=${t?Xu(e):""}>${this.rowIcon("light",u)}</span>
      ${this.nameButton(u)}
      <span class="hs3d-rp-state">${this.stateOf(e)}</span>
      ${this.toggle(e,t,()=>this.call("light","toggle",{entity_id:u}))}
      ${t&&r?g`<label class="hs3d-rp-slider"
            ><span>${this.t("brightness")}</span>
            <input
              type="range"
              min="1"
              max="100"
              .value=${String(l)}
              @change=${h=>this.call("light","turn_on",{entity_id:u,brightness_pct:Number(h.target.value)})}
          /></label>`:y}
      ${t&&s?g`<label class="hs3d-rp-slider hs3d-rp-ct"
            ><span>${this.t("color_temp")}</span>
            <input
              type="range"
              min=${c}
              max=${d}
              step="50"
              .value=${String(n.color_temp_kelvin??c)}
              @change=${h=>this.call("light","turn_on",{entity_id:u,color_temp_kelvin:Number(h.target.value)})}
          /></label>`:y}
      ${t&&a?g`<div class="hs3d-rp-swatches" role="group" aria-label=${this.t("color")}>
            ${Zb.map(h=>g`<button
                class="hs3d-rp-swatch"
                style="--c: rgb(${h.join(",")})"
                aria-label="rgb(${h.join(", ")})"
                @click=${()=>this.call("light","turn_on",{entity_id:u,rgb_color:h})}
              ></button>`)}
          </div>`:y}
    </div>`}covers(e,n){let t=e.filter(i=>!Q(i)).map(i=>i.entity_id);for(let i of ai(this.hass,t,n))this.call("cover",i.service,i.data)}coverRow(e){let n=e.attributes,t=n.supported_features??0,i=e.entity_id,r=Q(e);return g`<div class="hs3d-rp-row">
      <span class="hs3d-rp-icon">${this.rowIcon("cover",e.entity_id)}</span>
      ${this.nameButton(i)}
      <span class="hs3d-rp-state">${this.stateOf(e)}</span>
      <div class="hs3d-rp-buttons">
        <button class="hs3d-btn hs3d-rp-small" ?disabled=${r} @click=${()=>this.askFor(i)&&this.covers([e],"open")}>${this.t("cover_open")}</button>
        ${t&qb||t&64&&!(t&3)?g`<button class="hs3d-btn hs3d-rp-small" ?disabled=${r} @click=${()=>this.covers([e],"stop")}>${this.t("cover_stop")}</button>`:y}
        <button class="hs3d-btn hs3d-rp-small" ?disabled=${r} @click=${()=>this.askFor(i)&&this.covers([e],"close")}>${this.t("cover_close")}</button>
      </div>
      ${t&Gb&&typeof n.current_position=="number"?g`<label class="hs3d-rp-slider"
            ><span>${this.t("position")}</span>
            <input
              type="range"
              min="0"
              max="100"
              ?disabled=${r}
              .value=${String(n.current_position)}
              @change=${s=>this.call("cover","set_cover_position",{entity_id:i,position:Number(s.target.value)})}
          /></label>`:y}
      ${t&128&&typeof n.current_tilt_position=="number"?g`<label class="hs3d-rp-slider"
            ><span>${this.t("cover_tilt")}</span>
            <input
              type="range"
              min="0"
              max="100"
              ?disabled=${r}
              .value=${String(wn(e,uo(this.building,i))??0)}
              @change=${s=>{let a=Number(s.target.value);this.call("cover","set_cover_tilt_position",{entity_id:i,tilt_position:uo(this.building,i)?100-a:a})}}
          /></label>`:si(this.hass?.states[i])?g`<div class="hs3d-rp-buttons">
              ${t&16?g`<button class="hs3d-btn hs3d-rp-small" ?disabled=${r} @click=${()=>this.call("cover","open_cover_tilt",{entity_id:i})}>${this.t("cover_tilt_open")}</button>`:y}
              ${t&32?g`<button class="hs3d-btn hs3d-rp-small" ?disabled=${r} @click=${()=>this.call("cover","close_cover_tilt",{entity_id:i})}>${this.t("cover_tilt_close")}</button>`:y}
            </div>`:y}
    </div>`}climateRow(e){let n=e.attributes,t=e.entity_id,i=typeof n.temperature=="number"?n.temperature:null,r=n.target_temp_step??.5,s=n.min_temp??5,a=n.max_temp??30,l=n.hvac_modes??[],c=d=>this.call("climate","set_temperature",{entity_id:t,temperature:Math.min(a,Math.max(s,Math.round(d/r)*r))});return g`<div class="hs3d-rp-row">
      <span class="hs3d-rp-icon ${n.hvac_action==="heating"?"hs3d-rp-on":""}">${this.rowIcon("climate",e.entity_id)}</span>
      ${this.nameButton(t)}
      <span class="hs3d-rp-state">${this.stateOf(e)}</span>
      ${i!==null?g`<div class="hs3d-rp-stepper hs3d-rp-wide">
            <button class="hs3d-btn" aria-label=${this.t("temp_down")} @click=${()=>c(i-r)}>−</button>
            <span><small>${this.t("target_temp")}</small> ${ie(this.hass,i,1)} ${Ne(this.hass)}</span>
            <button class="hs3d-btn" aria-label=${this.t("temp_up")} @click=${()=>c(i+r)}>+</button>
          </div>`:y}
      ${l.length>1?g`<div class="hs3d-rp-chips">
            ${l.map(d=>g`<button
                class="hs3d-chip"
                aria-pressed=${e.state===d}
                @click=${()=>this.call("climate","set_hvac_mode",{entity_id:t,hvac_mode:d})}
              >
                ${this.stateLabel(d)}
              </button>`)}
          </div>`:y}
    </div>`}stateOf(e,n=we(this.hass,e)){if(this.room?.no_state?.includes(e.entity_id))return"";let t=V(e.entity_id);return e.state==="unknown"&&t!=="sensor"&&t!=="binary"?"":n}stateLabel(e){let n=`state_${e}`,t=this.t(n);return t===n?e:t}mediaRow(e){let n=e.attributes,t=e.entity_id,i=Q(e)||e.state==="off",r=[n.media_title,n.media_artist].filter(s=>typeof s=="string"&&s).join(" \xB7 ");return g`<div class="hs3d-rp-row">
      <span class="hs3d-rp-icon ${e.state==="playing"?"hs3d-rp-on":""}">${this.rowIcon("media",e.entity_id)}</span>
      ${this.nameButton(t)}
      <span class="hs3d-rp-state">${this.stateOf(e,this.stateLabel(e.state))}</span>
      ${r?g`<p class="hs3d-rp-media hs3d-rp-wide">${r}</p>`:y}
      <div class="hs3d-rp-buttons hs3d-rp-wide">
        <button class="hs3d-btn hs3d-rp-small" aria-label=${this.t("previous")} ?disabled=${i} @click=${()=>this.call("media_player","media_previous_track",{entity_id:t})}>
          ${na(Bi.previous)}
        </button>
        <button class="hs3d-btn hs3d-rp-small" aria-label=${this.t("play_pause")} ?disabled=${Q(e)} @click=${()=>this.call("media_player",e.state==="playing"?"media_pause":"media_play",{entity_id:t})}>
          ${na(e.state==="playing"?Bi.pause:Bi.play)}
        </button>
        <button class="hs3d-btn hs3d-rp-small" aria-label=${this.t("next")} ?disabled=${i} @click=${()=>this.call("media_player","media_next_track",{entity_id:t})}>
          ${na(Bi.next)}
        </button>
      </div>
      ${typeof n.volume_level=="number"?g`<label class="hs3d-rp-slider"
            ><span>${this.t("volume")}</span>
            <input
              type="range"
              min="0"
              max="100"
              .value=${String(Math.round(n.volume_level*100))}
              @change=${s=>this.call("media_player","volume_set",{entity_id:t,volume_level:Number(s.target.value)/100})}
          /></label>`:y}
    </div>`}switchRow(e){let n=e.entity_id,t=V(n),i=n.slice(0,n.indexOf(".")),r=t==="lock"?e.state==="unlocked"||e.state==="open":e.state==="on",s=()=>t==="lock"?this.call("lock",r?"lock":"unlock",{entity_id:n}):this.call(i,"toggle",{entity_id:n});return g`<div class="hs3d-rp-row">
      <span class="hs3d-rp-icon ${r?"hs3d-rp-on":""}">${this.rowIcon(t,n)}</span>
      ${this.nameButton(n)}
      <span class="hs3d-rp-state">${this.stateOf(e)}</span>
      ${this.toggle(e,r,s)}
    </div>`}cameraTile(e){let n=e.attributes.entity_picture,t=n&&!Q(e)?n.startsWith("data:")?n:`${n}${n.includes("?")?"&":"?"}fp3d=${this._tick}`:null,i=this.floor?.placements.some(r=>r.entity_id===e.entity_id);return g`<div class="hs3d-rp-camera-wrap">
      <button class="hs3d-rp-camera" title=${this.t("camera_live")} @click=${()=>!this.readOnly&&ke(this,e.entity_id)}>
        ${t?g`<img src=${t} alt=${this.name(e.entity_id)} loading="lazy" />`:g`<span class="hs3d-rp-note">${we(this.hass,e)}</span>`}
        <span class="hs3d-rp-camera-name">${this.name(e.entity_id)}</span>
      </button>
      ${i?g`<button
            class="hs3d-rp-look"
            title=${this.t("through_camera")}
            @click=${()=>this.dispatchEvent(new CustomEvent("camera-look",{detail:{entity:e.entity_id},bubbles:!0,composed:!0}))}
          >
            ${K("camera_cockpit")?"":"\u{1F512} "}${this.t("through_camera")}
          </button>`:y}
    </div>`}sensorRow(e){let n=V(e.entity_id),t=n==="binary"&&e.state==="on";return g`<div class="hs3d-rp-row">
      <span class="hs3d-rp-icon ${t?"hs3d-rp-on":""}">${this.rowIcon(n,e.entity_id)}</span>
      ${this.nameButton(e.entity_id)}
      <span class="hs3d-rp-state">${this.stateOf(e)}</span>
    </div>`}fire(e){this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0}))}static styles=[Te,Fe,te`
      :host {
        display: block;
      }
      .hs3d-rp {
        /* the host may be pointer-events: none so the 3D view stays usable around the panel */
        pointer-events: auto;
        display: flex;
        flex-direction: column;
        max-height: 100%;
        min-height: 0;
        background: var(--hs3d-chrome-solid);
        border: 1px solid var(--hs3d-line);
        border-radius: 18px;
        box-shadow: var(--hs3d-shadow);
        overflow: hidden;
      }
      /* time travel: the controls show the past and take no touches (the list still scrolls) */
      .hs3d-rp-ro .hs3d-rp-body :is(button, input, select) {
        pointer-events: none;
      }
      .hs3d-rp-ro-note {
        color: #ffb020;
      }
      .hs3d-rp-head {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 14px 14px 10px 16px;
        border-bottom: 1px solid var(--hs3d-line);
      }
      .hs3d-rp-head > div {
        flex: 1;
        min-width: 0;
      }
      .hs3d-rp-sheets {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 8px;
      }
      .hs3d-rp-sheet {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-height: 32px;
        padding: 0 12px;
        border-radius: 999px;
        border: 1px solid var(--hs3d-line);
        background: color-mix(in srgb, var(--hs3d-accent, #37e0ff) 12%, transparent);
        color: inherit;
        font: inherit;
        font-size: 13px;
        cursor: pointer;
      }
      .hs3d-rp-sheet:hover {
        border-color: var(--hs3d-accent, #37e0ff);
      }
      h2 {
        margin: 0;
        font: 700 21px var(--hs3d-title-font);
        letter-spacing: -0.01em;
      }
      .hs3d-rp-facts {
        margin: 2px 0 0;
        color: var(--hs3d-muted);
        font-size: 13px;
        font-variant-numeric: tabular-nums;
      }
      @media (pointer: coarse) {
        .hs3d-rp-close {
          width: 40px;
          height: 40px;
        }
        .hs3d-rp-swatch {
          width: 36px;
          height: 36px;
        }
        .hs3d-rp-small {
          min-height: 36px;
        }
      }
      .hs3d-rp-close {
        display: grid;
        place-items: center;
        width: 34px;
        height: 34px;
        border-radius: 50%;
        border: none;
        background: rgba(255, 255, 255, 0.06);
        color: var(--hs3d-text);
        cursor: pointer;
      }
      .hs3d-rp-fold {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        min-height: 40px;
        padding: 6px 14px;
        border: none;
        border-bottom: 1px solid var(--hs3d-line);
        background: rgba(255, 255, 255, 0.04);
        color: var(--hs3d-text);
        font: inherit;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
      }
      :host([compact]) .hs3d-rp-fold {
        border-bottom: none;
      }
      :host([compact]) .hs3d-rp-body {
        display: none;
      }
      .hs3d-rp-walk {
        margin-right: 6px;
        color: #37e0ff;
      }
      .hs3d-rp-body {
        overflow-y: auto;
        padding: 6px 14px 16px 16px;
        display: grid;
        gap: 14px;
        overscroll-behavior: contain;
      }
      .hs3d-rp-note {
        color: var(--hs3d-muted);
        font-size: 13px;
        margin: 8px 0 0;
      }
      .hs3d-rp-sec-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 6px;
      }
      h3 {
        margin: 0;
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--hs3d-muted);
      }
      .hs3d-rp-row {
        display: grid;
        grid-template-columns: 28px 1fr auto auto;
        align-items: center;
        gap: 6px 10px;
        padding: 9px 0;
        border-bottom: 1px solid var(--hs3d-line);
      }
      .hs3d-rp-row:last-child {
        border-bottom: none;
      }
      .hs3d-rp-row > :nth-child(n + 5),
      .hs3d-rp-row > .hs3d-rp-wide {
        grid-column: 2 / -1;
      }
      .hs3d-rp-icon {
        display: grid;
        place-items: center;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        color: var(--hs3d-muted);
        background: rgba(91, 124, 255, 0.12);
      }
      .hs3d-rp-on {
        color: #2a1a00;
        background: var(--hs3d-warm);
        box-shadow: 0 0 14px rgba(255, 181, 71, 0.55);
      }
      .hs3d-rp-name {
        font: inherit;
        font-weight: 500;
        color: var(--hs3d-text);
        background: none;
        border: none;
        padding: 0;
        text-align: left;
        cursor: pointer;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .hs3d-rp-state {
        font-size: 12.5px;
        color: var(--hs3d-muted);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        max-width: 110px;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .hs3d-rp-row > .hs3d-rp-state:last-child {
        grid-column: 3 / -1;
        justify-self: end;
      }
      .hs3d-switch {
        position: relative;
        width: 44px;
        height: 26px;
        border-radius: 999px;
        border: none;
        background: rgba(255, 255, 255, 0.1);
        cursor: pointer;
      }
      .hs3d-switch::after {
        content: "";
        position: absolute;
        top: 3px;
        left: 3px;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: #e6eefc;
        transition: transform 0.2s ease;
      }
      .hs3d-switch[aria-checked="true"] {
        background: var(--hs3d-warm);
      }
      .hs3d-switch[aria-checked="true"]::after {
        transform: translateX(18px);
      }
      .hs3d-switch:disabled {
        opacity: 0.4;
        cursor: default;
      }
      .hs3d-rp-slider {
        display: grid;
        grid-template-columns: 110px 1fr;
        align-items: center;
        gap: 10px;
        font-size: 12px;
        color: var(--hs3d-muted);
      }
      .hs3d-rp-slider input {
        width: 100%;
        accent-color: var(--hs3d-accent);
      }
      .hs3d-rp-ct input {
        accent-color: var(--hs3d-warm);
      }
      .hs3d-rp-swatches,
      .hs3d-rp-buttons,
      .hs3d-rp-chips,
      .hs3d-rp-scenes {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .hs3d-rp-swatch {
        width: 26px;
        height: 26px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.2);
        background: var(--c);
        box-shadow: 0 0 10px var(--c);
        cursor: pointer;
      }
      .hs3d-rp-camera {
        position: relative;
        display: block;
        width: 100%;
        aspect-ratio: 16 / 9;
        margin: 6px 0;
        padding: 0;
        border: 1px solid var(--hs3d-line);
        border-radius: 12px;
        overflow: hidden;
        background: #05080f;
        cursor: pointer;
      }
      .hs3d-rp-camera img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .hs3d-rp-camera-wrap {
        position: relative;
      }
      .hs3d-rp-look {
        position: absolute;
        right: 8px;
        bottom: 12px;
        padding: 4px 10px;
        border: 1px solid var(--hs3d-line);
        border-radius: 999px;
        background: rgba(7, 11, 20, 0.8);
        color: var(--hs3d-accent);
        font: inherit;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
      }
      .hs3d-rp-camera-name {
        position: absolute;
        left: 8px;
        bottom: 6px;
        padding: 2px 8px;
        border-radius: 8px;
        background: rgba(7, 11, 20, 0.75);
        color: var(--hs3d-text);
        font-size: 12px;
        font-weight: 600;
      }
      .hs3d-rp-more {
        justify-self: start;
      }
      .hs3d-rp-small {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 5px 10px;
        min-height: 30px;
        font-size: 13px;
      }
      .hs3d-rp-stepper {
        display: flex;
        align-items: center;
        gap: 10px;
        font-variant-numeric: tabular-nums;
        font-weight: 600;
      }
      .hs3d-rp-stepper small {
        color: var(--hs3d-muted);
        font-weight: 500;
        margin-right: 4px;
      }
      .hs3d-rp-stepper .hs3d-btn {
        width: 36px;
        padding: 4px 0;
        font-size: 17px;
      }
      .hs3d-rp-chips .hs3d-chip {
        box-shadow: none;
        border: 1px solid var(--hs3d-line);
        min-height: 30px;
        padding: 4px 11px;
        font-size: 13px;
      }
      .hs3d-rp-media {
        margin: 0;
        font-size: 12.5px;
        color: var(--hs3d-muted);
      }
      button:focus-visible,
      input:focus-visible {
        outline: 2px solid var(--hs3d-accent);
        outline-offset: 2px;
      }
    `]};customElements.get("hs3d-room-panel")||customElements.define("hs3d-room-panel",oa);var Vi;function ia(o){let e=new Set,n=t=>{t&&t!=="none"&&e.add(t)};for(let t of Object.values(o.settings.homestudio_heating?.entities??{}))n(t);for(let t of o.floors)for(let i of t.rooms){n(i.heating?.entity);for(let r of i.heating?.circuitEntities??[])n(r)}return[...e]}function dh(){return Vi||(Vi=import(new URL("./homestudio-floor-heating.js?v=690e792b23e4",import.meta.url).href).catch(e=>{throw Vi=void 0,e})),Vi}function Qb(o){return typeof o=="number"&&Number.isFinite(o)?Math.min(1e5,Math.max(.5,o)):.5}function uh(o,e){return Number.isFinite(o)&&o>Qb(e)?o:0}function hh(o,e,n,t){if(t||!o||!/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e)||!Object.prototype.hasOwnProperty.call(o,e))return;let i=o[e]?.[n?"hold_action":"tap_action"];if(!(!i||typeof i!="object")&&(i.action==="none"||i.action==="more-info"&&(i.entity===void 0||typeof i.entity=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(i.entity))||i.action==="navigate"&&typeof i.navigation_path=="string"&&/^\/(?!\/)[^\\\x00-\x20]*$/.test(i.navigation_path)))return i}function Xb(o,e,n){let t=!1;for(let i=0,r=n.length-1;i<n.length;r=i++){let[s,a]=n[i],[l,c]=n[r];a>e!=c>e&&o<(l-s)*(e-a)/(c-a)+s&&(t=!t)}return t}function ph(o,e,n){let t=[];for(let i of o)for(let r of i.placements){if(t.length>=384)return t;let s=e[r.entity_id];if(!s||["off","unavailable","unknown"].includes(s.state))continue;let a=r.entity_id.startsWith("fan.")&&s.state==="on",l=r.entity_id.startsWith("climate.")&&["cooling","fan"].includes(String(s.attributes.hvac_action));if(!a&&!l)continue;let c=i.rooms.find(p=>!p.outdoor&&Xb(r.x,r.z,p.points));if(!c||n&&c.id!==n)continue;let d=s.attributes.percentage,u=a&&typeof d=="number"&&Number.isFinite(d)?Math.min(100,Math.max(0,d)):65;if(!u)continue;let h=Math.max(.1,Math.min(i.height-.12,r.y??(l?i.height-.35:1.4)));for(let p of[-16,0,16]){let b=((r.rotation??0)+p)*Math.PI/180,f=-Math.sin(b),m=Math.cos(b),w=1.8;for(let S=0;S<c.points.length;S++){let[x,_]=c.points[S],[v,k]=c.points[(S+1)%c.points.length],P=v-x,I=k-_,z=f*I-m*P;if(Math.abs(z)<1e-9)continue;let A=x-r.x,C=_-r.z,$=(A*I-C*P)/z,E=(A*m-C*f)/z;$>0&&E>=0&&E<=1&&(w=Math.min(w,$-.08))}w<.25||t.push({floorId:i.id,a:[r.x+f*.12,h,r.z+m*.12],b:[r.x+f*w,h,r.z+m*w],dist:0,power:25+u*4,color:[.2,.75,.95],width:.8})}}return t}function mh(o,e,n,t,i=!1){let r=s=>{let a=s?.value.trim();!s||!a||(s.value="",t([...o,a]))};return g`<div class="hs3d-lines ${i?"hs3d-wide":""}" role="group" aria-label=${n.label}>
    ${n.label}
    ${o.map((s,a)=>g`<div class="hs3d-lines-row">
        <span>${s}</span>
        <button type="button" title=${n.remove} aria-label=${`${n.remove}: ${s}`} ?disabled=${e} @click=${()=>t(o.filter((l,c)=>c!==a))}>✕</button>
      </div>`)}
    <div class="hs3d-lines-add">
      <input
        type="text"
        maxlength="160"
        placeholder=${n.placeholder}
        aria-label=${n.placeholder}
        ?disabled=${e}
        @keydown=${s=>{s.key==="Enter"&&(s.preventDefault(),r(s.target))}}
      />
      <button type="button" class="hs3d-btn" ?disabled=${e} @click=${s=>r(s.currentTarget.previousElementSibling)}>
        ${n.add}
      </button>
    </div>
  </div>`}var Jb="#ff3fb4";function gh(o){let e=String(o??"").split(/\s*(?:\||\n)\s*/).map(n=>n.trim().slice(0,40)).filter(Boolean).slice(0,2);return e.length?e:["Neon"]}function fh(o){return!o||!/^#[0-9a-f]{6}$/i.test(o)?null:[1,3,5].map(e=>parseInt(o.slice(e,e+2),16)/255)}function bh(o,e,n){let t=fh(o.sign_color)??fh(Jb);if(!n)return{on:!0,color:t,level:1};if(!e)return{on:!1,color:t,level:0};if(e.entity_id.split(".")[0]==="light"){let s=ct(e);if(!s)return{on:!1,color:t,level:0};let a=e.attributes.color_mode;return{on:!0,color:Array.isArray(e.attributes.rgb_color)&&a!=="color_temp"&&a!=="brightness"&&a!=="onoff"&&a!=="white"?s.color:t,level:s.level}}let r=["on","open","home","playing","heat","cool","auto"].includes(e.state);return{on:r,color:t,level:r?1:0}}var xo=new Map;function _h(o,e,n,t,i){let r=Math.min(8,Math.max(.25,Number.isFinite(i)&&i>0?i:3)),s=n?Math.round(Math.min(1,Math.max(.2,t))*10)/10:0,a=`${o.join(`
`)}|${e.map(_=>Math.round(_*32)).join(",")}|${s}|${r.toFixed(2)}`,l=xo.get(a);if(l)return l;if(typeof document>"u")return null;let c=r>=1?1024:Math.round(1024*r),d=r>=1?Math.round(1024/r):1024,u=document.createElement("canvas");u.width=c,u.height=d;let h=u.getContext("2d");if(!h)return null;let p="'Dancing Script', 'Segoe Script', 'Brush Script MT', 'Comic Sans MS', cursive";h.font=`600 100px ${p}`;let b=Math.max(...o.map(_=>h.measureText(_).width),1),f=Math.max(12,Math.min(c*.86*100/b,d*.78/(o.length*1.15)));h.font=`600 ${f}px ${p}`,h.textAlign="center",h.textBaseline="middle",h.lineJoin="round";let m=(_,v,k=1)=>`rgba(${_.map(P=>Math.round(Math.min(1,Math.max(0,P*v))*255)).join(",")},${k})`,w=e.map(_=>_+(1-_)*.65),S=d/2-(o.length-1)*f*1.15/2;o.forEach((_,v)=>{let k=S+v*f*1.15;n?(h.shadowColor=m(e,1),h.shadowBlur=f*.45*s,h.strokeStyle=m(e,1,.55*s),h.lineWidth=f*.12,h.strokeText(_,c/2,k),h.shadowBlur=f*.2*s,h.fillStyle=m(w,.55+.45*s),h.fillText(_,c/2,k)):(h.shadowBlur=0,h.fillStyle=m(e.map(P=>.12+P*.22),1),h.fillText(_,c/2,k))});let x=u.toDataURL("image/png");return xo.size>40&&xo.delete(xo.keys().next().value),xo.set(a,x),x}var Ce=.03,Ki=o=>o&&o!=="none"?o:null;function Hn(o,e=n=>Ki(n.power)){let n={grid:null,gridExport:null,solar:[],battery:[],charge:[],batteries:[],soc:[]};for(let t of o.floors)for(let i of t.furniture){let r=e(i);if(i.type==="meter")n.grid??=r,n.gridExport??=Ki(i.export);else if(i.type==="inverter"&&r&&!n.solar.includes(r))n.solar.push(r);else if(i.type==="home_battery"){r&&!n.battery.includes(r)&&n.battery.push(r);let s=Ki(i.charge);s&&!n.charge.includes(s)&&n.charge.push(s),(r||s)&&n.batteries.push({power:r,charge:s});let a=Ki(i.soc);a&&!n.soc.includes(a)&&n.soc.push(a)}}return n}function sa(o){if(e_(o))return o.energy.meter;for(let e of o.floors){let n=e.furniture.find(t=>t.type==="meter");if(n)return{floor_id:e.id,x:n.x,z:n.z}}return o.energy.meter}function e_(o){let e=o.energy.meter;return!!o.energy.hub_point&&!!e&&o.floors.some(n=>n.id===e.floor_id)}async function $h(o,e){let n=new Date;n.setHours(0,0,0,0);try{let t=await o.callWS({type:"recorder/statistics_during_period",start_time:n.toISOString(),statistic_ids:e,period:"hour",types:["change"]}),i=new Map;for(let r of e)i.set(r,(t?.[r]??[]).reduce((s,a)=>s+(typeof a.change=="number"?a.change:0),0));return i}catch{return null}}var Mh=.07;function he(o,e=!1){if(!o)return null;let n=Number(o.state);if(!Number.isFinite(n))return null;let t=String(o.attributes.unit_of_measurement??"W"),i=t==="kW"?n*1e3:t==="MW"?n*1e6:n;return e?-i:i}function Mo(o,e){return gs(o,e)}function Ph(o,e){let n=e.energy,t=new Set([n.grid,n.solar,n.battery].filter(Boolean)),i=[],r=new Set;for(let s of e.floors)for(let a of s.placements){let l=Mo(o,a.entity_id);!l||t.has(l)||r.has(l)||(r.add(l),i.push({id:a.entity_id,powerEntity:l,floorId:s.id,x:a.x,z:a.z,power:Math.max(0,he(o.states[l])??0)}))}return i}function ji(o,e,n){let t=(e.settings.roof.strings??[]).filter(i=>(n===void 0||i.inverter===n)&&i.entity&&i.entity!=="none").map(i=>he(o.states[i.entity])).filter(i=>i!==null);return t.length?t.reduce((i,r)=>i+Math.max(0,r),0):null}function qi(o,e){return e===null?o:o===null||Math.max(0,o)<5&&e>50?e:o}function Ih(o,e,n,t=Hn(e)){let i=e.energy,r=i.grid??t.grid,s=r?he(o.states[r],i.grid_invert):null;if(!i.grid&&t.gridExport){let f=Math.max(0,he(o.states[t.gridExport])??0);s=Math.max(0,s??0)-f}let a=i.solar?he(o.states[i.solar]):null;if(!i.solar&&t.solar.length){let f=t.solar.map(m=>he(o.states[m])).filter(m=>m!==null);a=f.length?f.reduce((m,w)=>m+w,0):null}a=qi(a,ji(o,e));let l=i.battery?he(o.states[i.battery],i.battery_invert):null;if(!i.battery&&t.batteries.length){let f=t.batteries.map(m=>{if(m.charge){let w=m.power?Math.max(0,he(o.states[m.power])??0):0,S=Math.max(0,he(o.states[m.charge])??0);return w-S}return m.power?he(o.states[m.power],i.battery_invert):null}).filter(m=>m!==null);l=f.length?f.reduce((m,w)=>m+w,0):null}let d=(i.battery_soc?[i.battery_soc]:t.soc).map(f=>Number(o.states[f]?.state)).filter(f=>Number.isFinite(f)),u=d.length?d.reduce((f,m)=>f+m,0)/d.length:NaN,h=i.tariff?o.states[i.tariff]:void 0,p=Number(h?.state),b=i.consumption?he(o.states[i.consumption]):null;return b!==null?b=Math.max(0,b):s!==null||a!==null||l!==null?b=Math.max(0,(s??0)+Math.max(0,a??0)+(l??0)):n.length&&(b=n.reduce((f,m)=>f+m.power,0)),{grid:s,solar:a===null?null:Math.max(0,a),battery:l,soc:Number.isFinite(u)?u:null,tariff:h&&Number.isFinite(p)?{value:p,unit:String(h.attributes.unit_of_measurement??"")}:null,consumption:b}}function ln(o,e){return o.pos.push(e),o.adj.push([]),o.pos.length-1}function Rt(o,e,n){let t=Math.hypot(o.pos[e][0]-o.pos[n][0],o.pos[e][1]-o.pos[n][1]);o.adj[e].push({to:n,w:t}),o.adj[n].push({to:e,w:t})}function t_(o,e){let n=o.length,t=o.map((i,r)=>{let s=o[(r+1)%n],a=s[0]-i[0],l=s[1]-i[1],c=Math.hypot(a,l)||1,d=-l/c,u=a/c;return{p:[i[0]+d*e[r],i[1]+u*e[r]],d:[a/c,l/c],n:[d,u]}});return o.map((i,r)=>{let s=t[(r-1+n)%n],a=t[r],l=s.d[0]*a.d[1]-s.d[1]*a.d[0];if(Math.abs(l)<1e-6)return[i[0]+a.n[0]*e[r],i[1]+a.n[1]*e[r]];let c=((a.p[0]-s.p[0])*a.d[1]-(a.p[1]-s.p[1])*a.d[0])/l;return[s.p[0]+s.d[0]*c,s.p[1]+s.d[1]*c]})}function n_(o){return De(o.points)>=0?{pts:o.points,flipped:!1}:{pts:[...o.points].reverse(),flipped:!0}}function aa(o,e,n){let t={pos:[],adj:[],rings:new Map},{walls:i}=kt(o.rooms,{exterior:e,interior:n},o.walls??[]);for(let r of o.rooms){if(r.points.length<3)continue;let{pts:s,flipped:a}=n_(r),l=s.length,c=s.map((h,p)=>{let b=a?(l-2-p+l)%l:p,f=i.some(m=>!m.exterior&&m.sources.some(w=>w.room_id===r.id&&w.edge===b));return Mh+(f?n/2:0)}),d=t_(s,c).map(h=>ln(t,h)),u=d.map((h,p)=>[h,d[(p+1)%l]]);for(let[h,p]of u)Rt(t,h,p);t.rings.set(r.id,u)}for(let r of i){if(r.exterior||!r.roomLeft||!r.roomRight)continue;let s=[(r.a[0]+r.b[0])/2,(r.a[1]+r.b[1])/2],a=So(t,r.roomLeft,s),l=So(t,r.roomRight,s);a!==null&&l!==null&&Rt(t,a,l)}return i_(t),t}var o_=1;function i_(o){let e=[...o.rings.entries()];for(;;){let n=new Array(o.pos.length).fill(-1),t=0;for(let s=0;s<o.pos.length;s++){if(n[s]>=0)continue;let a=[s];for(n[s]=t;a.length;)for(let{to:l}of o.adj[a.pop()])n[l]<0&&(a.push(l),n[l]=t);t++}if(t<2)return;let i=null;for(let[,s]of e)for(let a of new Set(s.flat()))for(let[l,c]of e)if(n[c[0][0]]!==n[a])for(let[d,u]of c){let h=o.pos[a],p=o.pos[d],b=o.pos[u],f=b[0]-p[0],m=b[1]-p[1],w=Math.min(1,Math.max(0,((h[0]-p[0])*f+(h[1]-p[1])*m)/(f*f+m*m||1))),S=Math.hypot(h[0]-p[0]-f*w,h[1]-p[1]-m*w);(!i||S<i.d)&&(i={a,room:l,d:S})}if(!i||i.d>o_+2*Mh)return;let r=So(o,i.room,o.pos[i.a]);if(r===null)return;Rt(o,i.a,r)}}function So(o,e,n){let t=o.rings.get(e);if(!t)return null;let i=null;for(let s of t){let a=o.pos[s[0]],l=o.pos[s[1]],c=l[0]-a[0],d=l[1]-a[1],u=c*c+d*d||1,h=Math.min(1,Math.max(0,((n[0]-a[0])*c+(n[1]-a[1])*d)/u)),p=[a[0]+c*h,a[1]+d*h],b=Math.hypot(n[0]-p[0],n[1]-p[1]);(!i||b<i.d)&&(i={seg:s,q:p,d:b})}if(!i)return null;let r=ln(o,i.q);return Rt(o,r,i.seg[0]),Rt(o,r,i.seg[1]),r}function Ui(o,e,n){let t=o.pos[n],i=So(o,e.id,t);if(i===null)return!1;let r=o.pos[i],s=o.pos[o.adj[i][0].to],a=o.pos[o.adj[i][1].to],l=Math.hypot(a[0]-s[0],a[1]-s[1])||1,c=[(a[0]-s[0])/l,(a[1]-s[1])/l],d=(t[0]-r[0])*c[0]+(t[1]-r[1])*c[1],u=(t[1]-r[1])*c[0]-(t[0]-r[0])*c[1];if(Math.abs(d)<.01||Math.abs(u)<.01)return Rt(o,n,i),!0;let h=[r[0]+c[0]*d,r[1]+c[1]*d],p=[r[0]-c[1]*u,r[1]+c[0]*u],b=ln(o,U(p,e.points)||!U(h,e.points)?p:h);return Rt(o,i,b),Rt(o,b,n),!0}function $o(o,e){let n=o.rooms.filter(r=>r.points.length>=3),t=n.find(r=>U(e,r.points));if(t)return t;let i=null;for(let r of n)for(let s of r.points){let a=Math.hypot(e[0]-s[0],e[1]-s[1]);(!i||a<i.d)&&(i={room:r,d:a})}return i?.room??null}function Th(o,e){let n=o.pos.map(()=>1/0),t=o.pos.map(()=>-1),i=o.pos.map(()=>!1);for(n[e]=0;;){let r=-1;for(let s=0;s<n.length;s++)!i[s]&&n[s]<1/0&&(r<0||n[s]<n[r])&&(r=s);if(r<0)break;i[r]=!0;for(let{to:s,w:a}of o.adj[r])n[r]+a<n[s]-1e-9&&(n[s]=n[r]+a,t[s]=r)}return{dist:n,prev:t}}function vh(o,e){return o.every(n=>e[n].kind==="battery")?"battery":o.every(n=>e[n].kind==="wallbox")?"wallbox":"consumer"}var wh=new WeakMap;function r_(o,e){let n=sa(o),t=o.floors.find(d=>d.id===n.floor_id),i=[],{wall_exterior:r,wall_interior:s}=o.settings,a=new Map,l=new Map;e.forEach((d,u)=>l.set(d.floorId,[...l.get(d.floorId)??[],u]));let c=o.floors.filter(d=>l.has(d.id));for(let d of c){if(d.id===t.id)continue;let u=d.elevation>t.elevation,h=l.get(d.id),p=vh(h,e);i.push({floorId:t.id,a:[n.x,Ce,n.z],b:[n.x,u?t.height:-.2,n.z],dist:0,members:h,kind:p});let b=Math.abs(d.elevation-t.elevation);i.push({floorId:d.id,a:[n.x,u?-.2:d.height,n.z],b:[n.x,Ce,n.z],dist:b,members:h,kind:p}),a.set(d.id,b+.25)}for(let d of c){let u=aa(d,r,s),h=$o(d,[n.x,n.z]);if(!h)continue;let p=ln(u,[n.x,n.z]);if(!Ui(u,h,p))continue;let b=[];for(let x of l.get(d.id)){let _=e[x],v=$o(d,[_.x,_.z]);if(!v)continue;let k=ln(u,[_.x,_.z]);Ui(u,v,k)&&b.push({node:k,member:x})}let{dist:f,prev:m}=Th(u,p),w=new Map;for(let x of b)if(Number.isFinite(f[x.node]))for(let _=x.node;m[_]>=0;_=m[_]){let v=m[_],k=`${v}>${_}`,P=w.get(k)??{a:v,b:_,members:[]};P.members.push(x.member),w.set(k,P)}let S=a.get(d.id)??0;for(let{a:x,b:_,members:v}of w.values()){let k=u.pos[x],P=u.pos[_],I=vh(v,e);i.push({floorId:d.id,a:[k[0],Ce,k[1]],b:[P[0],Ce,P[1]],dist:S+f[x],members:v,kind:I})}}return i}function Eh({building:o,consumers:e,summary:n,battery:t,fieldPower:i,devicePower:r}){let s=sa(o);if(!s)return[];let a=o.floors.find(A=>A.id===s.floor_id);if(!a)return[];let l=A=>r?.get(A),c=ra(o,"inverter"),d=ra(o,"home_battery");!d.length&&t&&d.push({id:"battery",type:"home_battery",floorId:t.floorId,x:t.x,z:t.z,h:1.1,variant:null});let u=A=>{let C=null;for(let $ of c)$.floorId===A.floorId&&(!C||Math.hypot($.x-A.x,$.z-A.z)<Math.hypot(C.x-A.x,C.z-A.z))&&(C=$);return C},h=A=>l(A.id)??(d.length===1?n.battery??0:0),p=new Map;for(let A of d){let C=u(A);C&&p.set(A.id,C)}let b=e.map(A=>({floorId:A.floorId,x:A.x,z:A.z,kind:A.wallbox?"wallbox":"consumer",power:A.power}));for(let A of d)!p.has(A.id)&&n.battery!==null&&b.push({floorId:A.floorId,x:A.x,z:A.z,kind:"battery",power:Math.abs(h(A))});let f=`${s.floor_id}:${s.x},${s.z}|${b.map(A=>`${A.floorId}:${A.x},${A.z}:${A.kind}`).join(";")}`,m=wh.get(o);m||wh.set(o,m=new Map);let w=m.get(f);w||(w=r_(o,b),m.clear(),m.set(f,w));let S=w.map(A=>({floorId:A.floorId,a:A.a,b:A.b,dist:A.dist,power:A.members.reduce((C,$)=>C+b[$].power,0),kind:A.kind})),x=n.grid!==null?Gi(o):null,_=o.settings.roof.cables??[],v=A=>_.find(C=>C.id===A),k=(A,C)=>A.map($=>({...$,key:C}));if(x){let A=n.grid>=0,C=v("grid"),$=C?ko(o,C,[x.end[0],a.elevation+Math.max(Ce,x.height),x.end[1]],[s.x,a.elevation+.4+1.1,s.z]):[...x.height>.05?[[x.end[0],x.height,x.end[1]]]:[],[x.end[0],Ce,x.end[1]],[x.wall[0],Ce,x.wall[1]],[s.x,Ce,s.z]],E=C?Fn(o,A?$:[...$].reverse(),Math.abs(n.grid),A?"grid":"export",a):zh(a.id,A?$:[...$].reverse(),Math.abs(n.grid),A?"grid":"export",0);S.push(...k(E,"grid"))}if(n.battery!==null&&n.battery>0)for(let A of S)A.kind==="battery"&&([A.a,A.b]=[A.b,A.a]);let P=o.settings.roof.solar??[],I=o.settings.roof.strings??[],z=new Map;if(i&&P.length){let A=[...Je(o),...bo(o)];for(let C of P){let $=i.get(C.id)??0,E=C.string?I.find(j=>j.id===C.string)?.inverter:null,H=E?d.find(j=>j.id===E)??null:null,F=E&&!H?c.find(j=>j.id===E)??null:null;if(H){let j=p.get(H.id);j&&z.set(j.id,(z.get(j.id)??0)+$);let ae=H.variant==="wall"?.5+H.h:.9,se=v(`solar:${C.id}`),fe=se?kh(o,C):null,Ee=o.floors.find(Lt=>Lt.id===H.floorId);se&&fe&&Ee?S.push(...k(Fn(o,ko(o,se,fe,[H.x,Ee.elevation+ae,H.z]),$,"solar",Ee),`solar:${C.id}`)):S.push(...k(Sh(o,C,$,H,ae),`solar:${C.id}`));continue}if(!F&&c.length){let j=nn(o,C,A),ae=j?qd(j,C):[C.u,C.v];F=c.reduce((se,fe)=>!se||Math.hypot(fe.x-ae[0],fe.z-ae[1])<Math.hypot(se.x-ae[0],se.z-ae[1])?fe:se,null)}F&&z.set(F.id,(z.get(F.id)??0)+$);let N=F??{floorId:s.floor_id,x:s.x,z:s.z},O=F?1.1+F.h:1.5,B=v(`solar:${C.id}`),D=B?kh(o,C):null,Y=o.floors.find(j=>j.id===N.floorId);B&&D&&Y?S.push(...k(Fn(o,ko(o,B,D,[N.x,Y.elevation+O,N.z]),$,"solar",Y),`solar:${C.id}`)):S.push(...k(Sh(o,C,$,N,O),`solar:${C.id}`))}}else n.solar!==null&&!c.length&&S.push({floorId:a.id,a:[s.x+.08,a.height+.6,s.z+.08],b:[s.x+.08,Ce,s.z+.08],dist:0,power:n.solar,kind:"solar"});for(let A of c){let C=1.1+A.h,$=d.filter(F=>p.get(F.id)===A),E=l(A.id);if(E===void 0){E=z.get(A.id)??(c.length===1?n.solar??0:0);for(let F of $)E+=h(F)}let H=o.floors.find(F=>F.id===A.floorId);if(n.solar!==null||n.battery!==null){let F=v(`inv:${A.id}`),N=s_(o,A.id)?Gi(o):null,O=N?{floorId:N.floorId,x:N.end[0],z:N.end[1],y:Math.max(Ce,N.height)}:{floorId:s.floor_id,x:s.x,z:s.z,y:1.5},B=N?o.floors.find(Y=>Y.id===N.floorId)??a:a,D=F&&H?Fn(o,ko(o,F,[A.x,H.elevation+C,A.z],[O.x,B.elevation+O.y,O.z]),Math.max(0,E),"inverter",H):xh(o,A,C,O,O.y,Math.max(0,E),"inverter",0);S.push(...k(D,`inv:${A.id}`))}for(let F of $){let N=h(F);if(n.battery===null&&l(F.id)===void 0)continue;let O=F.variant==="wall"?.5+F.h:.9,B=v(`bat:${F.id}`),D=B&&H?Fn(o,ko(o,B,[A.x,H.elevation+C-.1,A.z],[F.x,H.elevation+O,F.z]),Math.abs(N),"battery",H):xh(o,A,C-.1,F,O,Math.abs(N),"battery",0);S.push(...k(N<=0?D:D.map(Y=>({...Y,a:Y.b,b:Y.a})).reverse(),`bat:${F.id}`))}}return S}function Gi(o){let e=sa(o),n=e?o.floors.find(p=>p.id===e.floor_id):void 0;if(!e||!n)return null;let{wall_exterior:t,wall_interior:i}=o.settings,{walls:r}=kt(n.rooms,{exterior:t,interior:i},n.walls??[]),s=ra(o,"grid_point")[0],a=r.filter(p=>p.exterior);if(s){let p=null;for(let m of a){let w=m.b[0]-m.a[0],S=m.b[1]-m.a[1],x=s.x-e.x,_=s.z-e.z,v=x*S-_*w;if(Math.abs(v)<1e-9)continue;let k=((m.a[0]-e.x)*S-(m.a[1]-e.z)*w)/v,P=((m.a[0]-e.x)*_-(m.a[1]-e.z)*x)/v;if(k<=0||k>1||P<0||P>1||p&&k>=p.t)continue;let I=Math.hypot(w,S)||1;p={q:[e.x+x*k,e.z+_*k],out:[S/I,-w/I],t:k}}let b=p?[p.q[0]+p.out[0]*(t/2+.05),p.q[1]+p.out[1]*(t/2+.05)]:[e.x,e.z],f=o.floors.flatMap(m=>m.furniture).find(m=>m.id===s.id)?.mount_y??0;return{floorId:n.id,wall:b,end:[s.x,s.z],height:Math.max(0,f)}}let l=null;for(let p of a){let b=p.b[0]-p.a[0],f=p.b[1]-p.a[1],m=b*b+f*f||1,w=Math.min(1,Math.max(0,((e.x-p.a[0])*b+(e.z-p.a[1])*f)/m)),S=[p.a[0]+b*w,p.a[1]+f*w],x=Math.hypot(e.x-S[0],e.z-S[1]),_=Math.sqrt(m);(!l||x<l.d)&&(l={q:S,out:[f/_,-b/_],d:x})}if(!l)return null;let{q:c,out:d}=l,u=0;for(let p of o.floors)for(let b of p.outdoor??[]){let f=b.points.length;for(let m=0;m<f;m++){let w=b.points[m],S=b.points[(m+1)%f],x=S[0]-w[0],_=S[1]-w[1],v=d[0]*_-d[1]*x;if(Math.abs(v)<1e-9)continue;let k=((w[0]-c[0])*_-(w[1]-c[1])*x)/v,P=((w[0]-c[0])*d[1]-(w[1]-c[1])*d[0])/v;k>0&&P>=0&&P<=1&&(u=Math.max(u,Math.min(15,k)))}}let h=u>t+1?u:t+2.5;return{floorId:n.id,wall:[c[0]+d[0]*(t/2+.05),c[1]+d[1]*(t/2+.05)],end:[c[0]+d[0]*h,c[1]+d[1]*h],height:0}}function s_(o,e){return o.floors.some(n=>n.furniture.some(t=>t.id===e&&t.type==="inverter"&&t.cable_to==="grid"))}function ra(o,e){let n=[];for(let t of o.floors)for(let i of t.furniture)i.type===e&&n.push({id:i.id,type:i.type,floorId:t.id,x:i.x,z:i.z,h:i.h,variant:i.variant??null});return n}var yh=new WeakMap;function Ah(o,e,n,t){let i=`${e.id}:${n.join(",")}>${t.join(",")}`,r=yh.get(o);r||yh.set(o,r=new Map);let s=r.get(i);if(s)return s;let{wall_exterior:a,wall_interior:l}=o.settings,c=aa(e,a,l),d=[n,t],u=$o(e,n),h=$o(e,t);if(u&&h){let p=ln(c,n),b=ln(c,t);if(Ui(c,u,p)&&Ui(c,h,b)){let{dist:f,prev:m}=Th(c,p);if(Number.isFinite(f[b])){d.length=0;for(let w=b;w>=0;w=m[w])d.unshift(c.pos[w])}}}return r.set(i,d),d}function xh(o,e,n,t,i,r,s,a){let l=o.floors.find(u=>u.id===e.floorId);if(!l||e.floorId!==t.floorId)return[];let c=Ah(o,l,[e.x,e.z],[t.x,t.z]),d=[[e.x,n,e.z],...c.map(u=>[u[0],Ce,u[1]]),[t.x,i,t.z]];return zh(l.id,d,r,s,a)}function zh(o,e,n,t,i){let r=[];for(let s=0;s+1<e.length;s++){let a=e[s],l=e[s+1],c=Math.hypot(l[0]-a[0],l[1]-a[1],l[2]-a[2]);c<1e-4||(r.push({floorId:o,a,b:l,dist:i,power:n,kind:t}),i+=c)}return r}function ko(o,e,n,t){let r=(o.floors.find(s=>s.id===e.floor_id)?.elevation??0)+Math.max(Ce,e.height);return[n,...e.points.map(s=>[s[0],r,s[1]]),t]}function kh(o,e){let n=nn(o,e,[...Je(o),...bo(o)]);if(!n)return null;let[t,i]=Mt(n,e),r=e.u+t/2,s=n.unbounded?e.v+i/2:e.v;return[n.o[0]+n.eu[0]*r+n.es[0]*s,n.o[1]+n.eu[1]*r+n.es[1]*s,n.o[2]+n.eu[2]*r+n.es[2]*s]}function a_(o,e,n){let{wall_exterior:t,wall_interior:i}=o.settings,r=aa(e,t,i),s=$o(e,n),a=s?So(r,s.id,n):null;return a===null?n:r.pos[a]}function Fn(o,e,n,t,i){let r=[...o.floors].sort((c,d)=>c.elevation-d.elevation),s=c=>{let d=i;for(let u of r)c>=u.elevation-.01&&(d=u);return d},a=[],l=0;for(let c=0;c+1<e.length;c++){let d=e[c],u=e[c+1];if(Math.hypot(u[0]-d[0],u[1]-d[1],u[2]-d[2])<1e-4)continue;let p=[];if(Math.abs(u[1]-d[1])>.01){let b=Math.min(d[1],u[1]),f=Math.max(d[1],u[1]);for(let m of r)m.elevation>b+.01&&m.elevation<f-.01&&p.push(m.elevation);u[1]<d[1]&&p.reverse()}for(let b of[...p,u[1]]){let f=(b-d[1])/(u[1]-d[1]||1),m=Math.abs(u[1]-d[1])>.01?[d[0]+(u[0]-d[0])*f,b,d[2]+(u[2]-d[2])*f]:u,w=s((d[1]+m[1])/2),S=Math.hypot(m[0]-d[0],m[1]-d[1],m[2]-d[2]);S>1e-4&&a.push({floorId:w.id,a:[d[0],d[1]-w.elevation,d[2]],b:[m[0],m[1]-w.elevation,m[2]],dist:l,power:n,kind:t}),l+=S,d=m}}return a}function Sh(o,e,n,t,i){let r=[...Je(o),...bo(o)],s=nn(o,e,r),a=o.floors.find(m=>m.id===t.floorId);if(!s||!a)return[];let[l,c]=Mt(s,e),d=(m,w)=>[s.o[0]+s.eu[0]*m+s.es[0]*w,s.o[1]+s.eu[1]*m+s.es[1]*w,s.o[2]+s.eu[2]*m+s.es[2]*w],u=e.u+l/2,h=a.elevation+Ce,p=[],b;if(s.unbounded){let m=d(u,e.v+c/2);b=[m[0],h,m[2]],p.push(b)}else if(s.wall){let m=d(u,e.v);b=[m[0],h,m[2]],p.push(m,b)}else{let m=d(u,e.v),w=Mn(o)??a,S=Math.max(a.elevation+.5,Math.min(m[1]-.25,w.elevation+w.height-.12));b=[m[0],S,m[2]],p.push(m)}let f=a_(o,a,[b[0],b[2]]);p.push([f[0],b[1],f[1]]),Math.abs(b[1]-h)>.05&&p.push([f[0],h,f[1]]);for(let m of Ah(o,a,f,[t.x,t.z]).slice(1))p.push([m[0],h,m[1]]);return p.push([t.x,a.elevation+i,t.z]),Fn(o,p,n,"solar",a)}function Rh(o,e=new Date){let n=new Date(e);n.setHours(0,0,0,0);let t=Math.max(1,Math.floor((e.getTime()-n.getTime())/3e5)+1),i=new Array(t).fill(0),r=-1;for(let a of Object.values(o))for(let l of a){let c=typeof l.start=="number"?l.start:Date.parse(l.start),d=Math.floor((c-n.getTime())/3e5);d<0||d>=t||typeof l.mean!="number"||(i[d]+=Math.max(0,l.mean),r=Math.max(r,d))}return i.length=Math.max(r+1,t-3,1),{kwh:i.reduce((a,l)=>a+l*5/60/1e3,0),peak:Math.max(0,...i),curve:i}}async function Fh(o,e){let n=new Date;n.setHours(0,0,0,0);try{return await o.callWS({type:"recorder/statistics_during_period",start_time:n.toISOString(),statistic_ids:e,period:"5minute",types:["mean"],units:{power:"W"}})??{}}catch{return null}}function la(o,e){let t=l=>42-(e>0?l/e*36:0),i=o.map((l,c)=>[c/288*220,t(l)]),r=i.map(([l,c],d)=>`${d?"L":"M"}${l.toFixed(1)} ${c.toFixed(1)}`).join(" "),[s,a]=i[i.length-1];return{line:r,area:`${r} L${s.toFixed(1)} 44 L0 44 Z`,endX:s,endY:a}}function Hh(o){return Math.max(1,o.rows*o.cols-(o.skip?.length??0))}var l_=400;function Ch(o,e){let n=new Map;for(let t of o.settings.roof.solar??[]){let i=Math.min(1,(e.get(t.id)??0)/(Hh(t)*(t.wp??l_)));n.set(t.id,i>.003?Math.pow(i,.6):0)}return n}function Dh(o,e,n){let t=new Map,i=e.settings.roof.solar??[],r=e.settings.roof.strings??[],s=Hh,a=[],l=0,c=new Map;for(let h of i){let p=h.entity&&h.entity!=="none"?he(o.states[h.entity]):null;if(p!==null){t.set(h.id,Math.max(0,p)),l+=Math.max(0,p);continue}let b=h.string?r.find(m=>m.id===h.string):void 0,f=b?.entity&&b.entity!=="none"?he(o.states[b.entity]):null;if(b&&f!==null){c.set(b.id,[...c.get(b.id)??[],h]);continue}a.push(h)}for(let[h,p]of c){let b=r.find(w=>w.id===h),f=Math.max(0,he(o.states[b.entity])??0),m=p.reduce((w,S)=>w+s(S),0);for(let w of p)t.set(w.id,f*s(w)/m);l+=f}let d=Math.max(0,(n??0)-l),u=a.reduce((h,p)=>h+s(p),0);for(let h of a)t.set(h.id,u?d*s(h)/u:0);return t}var Ge={solar:[1,.78,.2],battery:[.25,1,.6],wallbox:[.3,.75,1],house:[.6,.72,1],export:[.2,.95,1],import:[1,.3,.65]};function Lh(o,e){if(o==="grid")return Ge.import;if(o==="export")return Ge.export;if(o==="solar")return Ge.solar;if(o==="battery")return Ge.battery;if(o==="wallbox")return Ge.wallbox;if(o==="inverter")return(e.solar??0)>5?Ge.solar:Ge.battery;let n=[[Math.max(0,e.grid??0),Ge.house],[Math.max(0,(e.solar??0)-Math.max(0,-(e.grid??0))-Math.max(0,-(e.battery??0))),Ge.solar],[Math.max(0,e.battery??0),Ge.battery]],[t]=n.reduce((i,r)=>r[0]>i[0]?r:i);return t>0?n.find(i=>i[0]===t)[1]:Ge.house}var Po={neon:{night:[[11,17,32],[7,11,20]],day:[[26,44,78],[12,20,36]]},blueprint:{night:[[26,70,130],[10,38,78]],day:[[34,86,150],[14,48,96]]},day:{night:[[214,224,238],[176,190,210]],day:[[242,246,251],[205,216,230]]}};var ca={natural:!0,signal:!0,shadows:!0,floors:1,cutDark:!0,sun:.45,ao:.45},Cn=[{id:"neon",base:"neon",group:"neon",aliases:["neon","standard"]},{id:"blueprint",base:"blueprint",group:"neon",aliases:["blueprint","bauplan","blaupause"]},{id:"day",base:"day",group:"neon",aliases:["tag","day","hell","light"]},{id:"focus",base:"neon",group:"neon",palette:{line:"#394150",dark:"#07090d",light:"#2c313a",hue:0,lift:.05,contrast:2.5},signal:!0,sun:.2,bg:["#030407","#0b0e14"],aliases:["fokus","focus","nacht","night","dunkel","dark"]},{id:"synth",base:"neon",group:"neon",palette:{line:"#ff3fd2",dark:"#12051f",light:"#3a1460",hue:.2,lift:.05,contrast:2.5},signal:!0,sun:.2,bg:["#08010f","#2a0838"],aliases:["synthwave","synth","retro","party"]},{id:"studio_arch",name:"Studio Architektur",base:"day",group:"homely",natural:!0,signal:!0,shadows:!0,floors:1,cutDark:!0,sun:.42,ao:.25,dim:0,bg:["#e5e9ec","#a9b5bf"],aliases:["studio architektur","studio architecture","premium","clean"]},{id:"studio_dusk",name:"Studio Abend",base:"neon",group:"homely",natural:!0,signal:!0,shadows:!0,floors:1,cutDark:!0,sun:.52,ao:.32,dim:.18,bg:["#101b2b","#344758"],aliases:["studio abend","studio dusk","premium evening"]},{id:"studio_atelier",name:"Studio Atelier",base:"day",group:"designed",palette:{line:"#68747a",dark:"#8e9698",light:"#edece7",hue:.04,lift:.28,contrast:2.6},signal:!0,sun:.32,ao:.22,shadows:!0,bg:["#e0e5e4","#a6b2b3"],aliases:["studio atelier","atelier","architectural","minimalistisch"]},{id:"cozy",base:"day",group:"homely",...ca,palette:null,bg:["#f1efeb","#d9d5ce"],aliases:["wohnlich","gem\xFCtlich","cozy","homely","echt","real"]},{id:"evening",base:"neon",group:"homely",...ca,sun:.4,dim:.75,bg:["#14161c","#272630"],aliases:["wohnlich abend","abend","abendstimmung","evening","cozy evening"]},{id:"winter",base:"neon",group:"homely",...ca,sun:.4,dim:.8,bg:["#0b1322","#1d2a40"],aliases:["winterabend","winter","advent","weihnachten","christmas"]},{id:"model",base:"day",group:"designed",palette:{line:"#8a8f98",dark:"#cfcac2",light:"#fbfaf7",hue:.08,lift:.35,contrast:3.2},signal:!0,sun:.3,ao:.3,shadows:!0,bg:["#eeece8","#d6d2cb"],aliases:["architekturmodell","modell","model","architect","wei\xDF","white"]},{id:"pastel",base:"day",group:"designed",palette:{line:"#3b3f5c",dark:"#b7c4e6",light:"#fff4ea",hue:.55,lift:.3,contrast:3},signal:!0,sun:.25,ao:.2,shadows:!0,bg:["#f4efe8","#e3e7f2"],aliases:["pastell","pastel","bunt","kids"]},{id:"warm",base:"day",group:"designed",palette:{line:"#5a4632",dark:"#b0906c",light:"#f4ead9",hue:.15,lift:.3,contrast:3},signal:!0,sun:.3,ao:.3,shadows:!0,bg:["#f0e7d7","#d9cbb3"],aliases:["warm","holz","papier","holz und papier","wood","paper"]}],$y=Cn.map(o=>o.id),c_=new Map(Cn.map(o=>[o.id,o])),Yi=[];function Dn(o){Yi=(o??[]).filter(e=>e&&typeof e.id=="string"&&e.id.startsWith("my_")&&typeof e.name=="string").map(e=>({...e,group:"custom",aliases:[e.name]}))}function cn(){return Yi.length?[...Cn,...Yi]:Cn}function Ft(o){return o?c_.get(o)??Yi.find(e=>e.id===o):void 0}function da(o){let e=/^(\d{1,2}):(\d{2})$/.exec(o?.trim()??"");if(!e)return null;let n=Number(e[1]),t=Number(e[2]);return n<24&&t<60?n*60+t:null}function d_(o,e,n){let t=e.getHours()*60+e.getMinutes(),i=da(o?.style_morning_at)??420,r=da(o?.style_evening_at)??1080,s=da(o?.style_night_at)??1380,a=s>i?t>=s||t<i:t>=s&&t<i;return(o?.style_switch??"sun")==="sun"&&n!==null?n?"day":e.getHours()<12||a?"night":"evening":a?"night":t>=r?"evening":"day"}function Zi(o){return o.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/[^a-z0-9]+/g,"")}function Qi(o,e={}){if(!o)return null;let n=Zi(o);if(!n)return null;for(let t of cn())if(Zi(t.id)===n||t.aliases.some(i=>Zi(i)===n)||(e[t.id]??[]).some(i=>Zi(i)===n))return t.id;return null}function Oh(o){let e=c=>Ft(c)?c:null,n=e(o.override);if(n)return n;let t=Qi(o.entityState,o.names);if(t)return t;let i=o.choice||"neon";if(i==="auto")return o.sunUp===!1?"neon":o.sunUp===!0?"day":"neon";let r=(c,d,u,h)=>{let p=d_(h,o.now,o.sunUp);return p==="night"?u??d??c??"neon":p==="evening"?d??c??"neon":c??"neon"};if(i==="house"){let c=o.plan;return r(e(c?.style_day),e(c?.style_evening),e(c?.style_night),c)}let s=e(i)??"neon",a=e(o.evening),l=e(o.night);return a||l?r(s,a,l,o.plan):s}var Xi={temperature:{deviceClass:"temperature",unit:"\xB0C",stops:[[17,[.24,.48,1]],[20.5,[.2,.9,.7]],[23,[1,.75,.25]],[25.5,[1,.32,.2]]]},humidity:{deviceClass:"humidity",unit:"%",stops:[[30,[1,.6,.2]],[45,[.3,.9,.5]],[60,[.2,.8,1]],[75,[.3,.4,1]]]},co2:{deviceClass:"carbon_dioxide",unit:"ppm",stops:[[450,[.3,.9,.5]],[800,[1,.85,.3]],[1200,[1,.5,.2]],[1600,[1,.25,.25]]]}};function Nh(o,e){let n=Xi[o].stops;if(e<=n[0][0])return n[0][1];for(let t=1;t<n.length;t++){let[i,r]=n[t],[s,a]=n[t-1];if(e<=i){let l=(e-s)/(i-s);return[a[0]+(r[0]-a[0])*l,a[1]+(r[1]-a[1])*l,a[2]+(r[2]-a[2])*l]}}return n[n.length-1][1]}function Wh(o,e,n){let t=new Map;for(let i of e.floors)for(let r of i.rooms){let s=We(o,i,r,n);s!==null&&t.set(r.id,s)}return t}function Bh(o){let e=Xi[o].stops,n=e[0][0],t=e[e.length-1][0];return`linear-gradient(90deg, ${e.map(([i,r])=>`rgb(${r.map(s=>Math.round(s*255)).join(",")}) ${Math.round((i-n)/(t-n)*100)}%`).join(", ")})`}function Se(o,e){if(!wt(e))return T(o,`furn_${e}`);let n=ve(e);return n?bc(n,o?.language??navigator.language):T(o,"pack_missing_item")}var ua=.06;function Vh(o,e,n){let t=n[0]-e[0],i=n[1]-e[1],r=Math.hypot(t,i)||1e-9,s=((o[0]-e[0])*t+(o[1]-e[1])*i)/r;return{off:Math.abs((o[0]-e[0])*i-(o[1]-e[1])*t)/r,at:s,len:r}}function ha(o,e){for(let n=0;n<e.length;n++){let t=Vh(o,e[n],e[(n+1)%e.length]);if(t.off<ua&&t.at>-ua&&t.at<t.len+ua)return n}return-1}function u_(o,e,n){let t=o.points[e],i=o.points[(e+1)%o.points.length];if(!t||!i)return null;let r=Math.hypot(i[0]-t[0],i[1]-t[1])||1e-9;return[t[0]+(i[0]-t[0])*n/r,t[1]+(i[1]-t[1])*n/r]}function Ji(o,e){if(!o||!e?.length)return[];let n=new Set(o.floors.flatMap(t=>[...t.rooms.map(i=>i.id),...(t.outdoor??[]).map(i=>i.id)]));return e.filter(t=>n.has(t))}function er(o,e){o.settings.surroundings&&(o={...o,settings:{...o.settings,surroundings:null}});let n=new Set(e),t=o.settings.wall_interior??.12,i=[];for(let p of o.floors){let b=p.rooms.filter(P=>n.has(P.id)),f=(p.outdoor??[]).filter(P=>n.has(P.id));if(!b.length&&!f.length)continue;let m=[...b.map(P=>P.points),...f.map(P=>P.points)].filter(P=>P.length>=3),w=(P,I)=>m.some(z=>U([P,I],z)),S=p.rooms.filter(P=>!n.has(P.id)&&P.points.length>=3),x=b.map(P=>{let I=P.points.length,z=Array.from({length:I},(C,$)=>P.wall_thickness?.[$]??null),A=!1;for(let C=0;C<I;C++){if(z[C]!==null)continue;let $=P.points[C],E=P.points[(C+1)%I],H=[($[0]+E[0])/2,($[1]+E[1])/2];S.some(F=>ha(H,F.points)>=0)&&(z[C]=t,A=!0)}return A?{...P,wall_thickness:z}:P}),_=(p.walls??[]).filter(P=>w((P.a[0]+P.b[0])/2,(P.a[1]+P.b[1])/2)),v=new Set(_.map(P=>P.id)),k=[];for(let P of p.openings){if(P.wall){v.has(P.wall)&&k.push(P);continue}let I=p.rooms.find($=>$.id===P.room_id),z=I?u_(I,P.edge,P.offset):null,C=P.type==="door"&&!P.style&&!!z&&p.rooms.some($=>$.id!==P.room_id&&$.points.length>=3&&ha(z,$.points)>=0)?{...P,style:"interior"}:P;if(n.has(C.room_id)){k.push(C);continue}if(z)for(let $ of b){let E=ha(z,$.points);if(E<0)continue;let H=Vh(z,$.points[E],$.points[(E+1)%$.points.length]);k.push({...C,room_id:$.id,edge:E,offset:H.at,hinge:C.hinge==="left"?"right":"left",swing:C.swing==="in"?"out":"in"});break}}i.push({...p,rooms:x,outdoor:f,walls:_,openings:k,furniture:p.furniture.filter(P=>w(P.x,P.z)),placements:p.placements.filter(P=>w(P.x,P.z))})}let r=h_(o),s=o.settings.roof;if(s?.type==="custom"&&s.sections?.length){let p=new Set(i.map(w=>w.id)),b=s.sections,f=new Set(b.filter(w=>p.has(Nd(o,w)?.id??""))),m=b.filter(w=>f.has(w.dormer&&fi(b,w)||w));return m.length===b.length?{...o,floors:i}:{...o,floors:i,settings:{...o.settings,roof:m.length?{...s,sections:m}:{...s,type:"none"}}}}if(!(!s||s.type==="none"||r===null||i.some(p=>p.id===r)))return{...o,floors:i,settings:{...o.settings,roof:{...s,type:"none"}}};let c=s&&(s.type==="flat"||s.type==="gable")&&r!==null?(o.floors.find(p=>p.id===r)?.rooms??[]).filter(p=>p.points.length>=3):[];if(!c.length)return{...o,floors:i};let d=c.flatMap(p=>p.points.map(b=>b[0])),u=c.flatMap(p=>p.points.map(b=>b[1])),h=[Math.min(...d),Math.min(...u),Math.max(...d),Math.max(...u)];return{...o,floors:i,settings:{...o.settings,roof:{...s,frame:h}}}}function h_(o){return o.floors.filter(n=>n.rooms.some(t=>t.points.length>=3)).sort((n,t)=>t.elevation-n.elevation)[0]?.id??null}function p_(o,e){let n=o?.states[e.entity]?.state;if(n===void 0)return!1;let t=(e.state??"").trim(),i=t.startsWith("!");i&&(t=t.slice(1).trim());let r=t?t.split(",").map(l=>l.trim()).filter(Boolean):["on"],s=Number(n),a=r.some(l=>{let c=/^([<>]=?)\s*(-?\d+(?:[.,]\d+)?)$/.exec(l);if(c){if(!Number.isFinite(s)||n.trim()==="")return!1;let d=Number(c[2].replace(",","."));return c[1]==="<"?s<d:c[1]==="<="?s<=d:c[1]===">"?s>d:s>=d}return n.toLowerCase()===l.toLowerCase()});return i?!a:a}function pa(o,e){return!e.show_if?.entity||p_(o,e.show_if)}function ma(o,e){if(!e)return"";let n="";for(let t of e.floors)for(let i of t.furniture)i.show_if?.entity&&(n+=`${i.id}:${pa(o,i)?1:0};`);return n}var Ht=o=>o?.settings?.winter??{},m_=o=>uc(o)>0;function Gh(o,e,n=new Date){let t=Ht(e);if(!K("fun_winter")||t.roof_lights===!1)return!1;if(t.roof_entity)return o.states[t.roof_entity]?.state==="on";let i=o.states["sun.sun"],r=i?i.state==="below_horizon":n.getHours()>=16||n.getHours()<7;return m_(n)&&r}var jh=new Set(["snowy","snowy-rainy"]),Kh="homestudio.winter_last_snow";function f_(o,e){let n=e?o.states[e]:void 0,t=n?.attributes.temperature;return typeof t!="number"?null:String(n.attributes.temperature_unit??"\xB0C").includes("F")?(t-32)*5/9:t}var qh=72*36e5,tr=new Map,Uh=new Map;function g_(o,e){let n=0;return o.forEach((t,i)=>{if(!jh.has(t.s??""))return;let r=o[i+1],s=r?(r.lu??r.lc??0)*1e3:e;n=Math.max(n,Math.min(e,s))}),n}async function Zh(o,e,n=Date.now()){if(!e||!K("fun_winter")||n-(Uh.get(e)??0)<36e5)return!1;Uh.set(e,n);try{let t=await o.callWS({type:"history/history_during_period",start_time:new Date(n-qh).toISOString(),entity_ids:[e],minimal_response:!0,no_attributes:!0,significant_changes_only:!1}),i=g_(t?.[e]??[],n),r=tr.get(e)!==i;return tr.set(e,i),r}catch{return!1}}function Yh(o,e,n,t=Date.now(),i=b_()){if(!K("fun_winter")||Ht(e).snow===!1||!n)return 0;let r=o.states[n]?.state??"",s=tr.get(n);if(jh.has(r)){s!==void 0&&tr.set(n,t);try{i?.setItem(Kh,String(t))}catch{}return 1}let a=s??Number(i?.getItem(Kh)??0);if(!a||t-a>qh)return 0;let l=f_(o,n);return l===null||l<=1?1:Math.max(0,1-(t-a)/(6*36e5))}function b_(){try{return typeof localStorage>"u"?null:localStorage}catch{return null}}function Qh(o,e){if(e<=0)return[];let n=[];for(let t of o.floors)for(let i of t.outdoor??[])i.type==="lawn"&&i.points.length>=3&&n.push({floorId:t.id,points:i.points,y:ni(t,i)+Zr[i.type]+.025,color:[.93,.96,1],opacity:.78*e,...i.slope?{follow:{areaId:i.id,lift:.025}}:{}});return n}function Xh(o,e=new Date){if(!K("fun_winter")||Ht(o).firework===!1)return!1;if(typeof location<"u"&&new URLSearchParams(location.search).has("hs3d_firework"))return!0;let n=e.getMonth(),t=e.getDate(),i=e.getHours()*60+e.getMinutes();return n===11&&t===31&&i>=1439||n===0&&t===1&&i<10}var or=new Set(["on","home","true","present","occupied","detected","parked","yes","1"]);function nr(o){return o&&o!=="none"?o:null}function Ln(o,e){if(e.type!=="parking")return null;let n=nr(e.entity);if(n){let r=o.states[n];if(!r||!or.has(r.state.toLowerCase()))return null}let t=e.vehicle??null,i=nr(e.type_entity);if(i&&e.types?.length){let r=(o.states[i]?.state??"").trim().toLowerCase();if(r){let s=l=>l.trim().toLowerCase(),a=e.types.find(l=>s(l.state)===r)??e.types.find(l=>s(l.state)&&r.includes(s(l.state)));a&&(t=a.vehicle)}}return t&&ve(t)?t:null}function fa(o,e){let n=new Map;for(let t of e.floors)for(let i of t.furniture){let r=Ln(o,i);r&&n.set(i.id,r)}return n}function Jh(o){return o.flatMap(e=>e.furniture.filter(n=>n.type==="parking").flatMap(n=>[nr(n.entity),nr(n.type_entity)])).filter(e=>!!e)}function ep(o,e){let n=ve(e);if(!n)return null;let t=o.scale??1;return{id:`${o.id}:vehicle`,type:e,x:o.x,z:o.z,rotation:o.rotation,w:n.size[0]*t,d:n.size[1]*t,h:n.size[2]*t,variant:null,entity:null,power:null}}var Io=1800*1e3,__=new Set(["motion","occupancy","presence"]);function tp(o,e){return e.startsWith("binary_sensor.")&&__.has(String(o.states[e]?.attributes.device_class))}function To(o,e){let n=[],t=new Set,i=(r,s,a,l)=>{t.has(r)||(t.add(r),n.push({entity:r,floorId:s,x:a,z:l}))};for(let r of e.floors)for(let s of r.placements)if(tp(o,s.entity_id))i(s.entity_id,r.id,s.x,s.z);else if(V(s.entity_id)==="camera")for(let a of Ue(o,s.entity_id))i(a,r.id,s.x,s.z);for(let r of e.floors)for(let s of r.rooms){if(!s.area_id||s.points.length<3)continue;let[a,l]=ze(s.points);for(let c of ye(o,s.area_id))tp(o,c)&&i(c,r.id,a,l)}return n}function np(o,e,n,t=Io){let i=n-t,r=[];for(let[s,a]of Object.entries(o)){let l="";for(let c of a){let d=(c.lc??c.lu)*1e3;c.s==="on"&&l!=="on"&&d>=i&&d<=n&&r.push({entity:s,time:d}),l=c.s}}for(let s of e){let a=s.lastChanged??NaN;s.state!=="on"||!(a>=i&&a<=n)||r.some(l=>l.entity===s.entity&&Math.abs(l.time-a)<2e3)||r.push({entity:s.entity,time:a})}return r.sort((s,a)=>s.time-a.time)}function op(o,e,n,t=Io){let i=new Map(o.map(s=>[s.entity,s])),r=[];for(let s of e){let a=i.get(s.entity);if(!a)continue;let l=r[r.length-1];l&&l.entity===s.entity&&s.time-l.time<6e4||r.push({...a,time:s.time,age:Math.min(1,Math.max(0,(n-s.time)/t))})}return r.slice(-40)}function ir(o,e){return new Date(e).toLocaleTimeString(o.language,{hour:"2-digit",minute:"2-digit",...jn(o)})}var ip='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M13.5 5.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4M9.8 8.9 7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6z"/></svg>';var rr=o=>o.toLocaleLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");function On(o,e){let n=[],t=Jt(o,e.floors),i=e.floors.length>1;for(let r of e.floors){let s=(d,u)=>r.rooms.find(h=>h.points.length>=3&&U([d,u],h.points))??null,a=(d,u)=>[s(d,u)?.name,i?r.name:null].filter(Boolean).join(" \xB7 ");for(let d of r.rooms){if(d.points.length<3)continue;let[u,h]=ze(d.points);n.push({kind:"room",name:d.name,where:i?r.name:"",floorId:r.id,roomId:d.id,entity:null,icon:null,x:u,z:h,y:0})}let l=new Set,c=(d,u,h,p)=>{l.has(d)||!o.states[d]||(l.add(d),n.push({kind:"device",name:G(o,d),where:a(u,h),floorId:r.id,roomId:s(u,h)?.id??null,entity:d,icon:V(d),x:u,z:h,y:p}))};for(let d of r.placements)c(d.entity_id,d.x,d.z,d.y??vn(V(d.entity_id)??"sensor",r.height,d.mount));for(let d of r.furniture){let u=t.get(d.id),h=u?.entity??u?.power;h&&c(h,d.x,d.z,Math.min(r.height-.3,Math.max(.5,d.h)))}}return n}function rp(o,e,n=8){let t=rr(e).split(/\s+/).filter(Boolean);if(!t.length)return[];let i=o.filter(a=>{let l=rr(`${a.name} ${a.where} ${a.entity??""}`);return t.every(c=>l.includes(c))}),r=rr(e.trim()),s=a=>(rr(a.name).startsWith(r)?0:2)+(a.kind==="room"?0:1);return i.sort((a,l)=>s(a)-s(l)||a.name.localeCompare(l.name)).slice(0,n)}var et=new Map,ga=new Map,sp=new Map;async function v_(o,e){return o.callWS({type:"homestudio/modules/code",pack_id:e})}async function w_(o,e){let n=await v_(o,e.id);if(n.api!==1)return null;let t=URL.createObjectURL(new Blob([n.code],{type:"text/javascript"}));try{let r=(await import(t)).default;if(!r||r.api!==1||typeof r.id!="string")return null;let s=sp.get(e.id);s&&URL.revokeObjectURL(s),sp.set(e.id,t);let a={id:e.id,release:n.release,module:r};return et.set(e.id,a),a}catch(i){throw URL.revokeObjectURL(t),i}}async function ba(o,e){let n=new Map(e.filter(t=>t.module&&t.module.api===1&&t.module.approved===!0).map(t=>[t.id,t]));for(let t of[...et.keys()])n.has(t)||et.delete(t);await Promise.all([...n.values()].map(t=>{let i=et.get(t.id);if(i&&i.release===(t.release??1))return Promise.resolve(i);let r=ga.get(t.id);return r||(r=w_(o,t).catch(s=>(console.warn(`HomeStudio: module ${t.id} did not load`,s),null)).finally(()=>ga.delete(t.id)),ga.set(t.id,r)),r}))}async function ap(o,e){for(let n of et.values())if(n.module.voice)try{let t=await n.module.voice(o,e);if(t)return t}catch(t){console.warn(`HomeStudio: module ${n.id} failed on "${o}"`,t)}return null}function lp(o){return un(e=>e.scene?.(o))}function cp(o){return[...et.values()].flatMap(e=>e.module.popups?.(o)??[])}function dp(o){return un(e=>e.cards?.(o))}function up(o){return un(e=>e.alerts?.(o))}function hp(o){return un(e=>e.watched?.(o))}function _a(o,e){return un(n=>n.roomSheets?.(o,e))}function va(o){return un(e=>e.menuSheets?.(o))}function wa(){return[...et.values()].filter(o=>!!o.module.settings).map(o=>o.id)}function pp(o,e){let n=et.get(o);if(!n?.module.settings)return[];try{return n.module.settings(e)??[]}catch(t){return console.warn(`HomeStudio: module ${n.id} failed`,t),[]}}function mp(o){return un(e=>e.pools?.(o))}function dn(){return et.size>0}function un(o){let e=[];for(let n of et.values())try{e.push(...o(n.module)??[])}catch(t){console.warn(`HomeStudio: module ${n.id} failed`,t)}return e}function gp(o,e,n){let t=o.filter(l=>Number.isFinite(l));if(t.length<2)return"";let i=Math.min(...t),s=Math.max(...t)-i||1,a=l=>Math.round(l*10)/10;return t.map((l,c)=>`${a(c/(t.length-1)*e)},${a(n-1-(l-i)/s*(n-2))}`).join(" ")}function fp(o,e){if(!o.length)return[.25,.7,1];if(o.length===1)return o[0];let n=Math.min(1,Math.max(0,e))*(o.length-1),t=Math.min(o.length-2,Math.floor(n)),i=n-t,[r,s]=[o[t],o[t+1]];return[r[0]+(s[0]-r[0])*i,r[1]+(s[1]-r[1])*i,r[2]+(s[2]-r[2])*i]}function bp(o){let e=[];for(let n of o){let t=n.points;if(t.length<2)continue;let i=[],r=0;for(let l=1;l<t.length;l++){let c=Math.hypot(t[l][0]-t[l-1][0],t[l][1]-t[l-1][1],t[l][2]-t[l-1][2]);i.push(c),r+=c}if(r<.01)continue;let s=n.colors.length===t.length,a=0;for(let l=1;l<t.length;l++){let c=i[l-1];if(c<.005)continue;let d=s?fp([n.colors[l-1],n.colors[l]],.5):fp(n.colors,(a+c/2)/r);e.push({floorId:n.floorId,a:[...t[l-1]],b:[...t[l]],dist:a,power:Math.max(0,n.flow),color:d,...n.width?{width:Math.min(3,Math.max(.5,n.width))}:{},...n.look==="pipe"?{pipe:!0}:{},...n.views==="house"?{house:!0}:n.views==="floor"?{floor:!0}:{}}),a+=c}}return e}function _p(o){return o&&[...o].length<=4&&!/[<>&"'\\\sA-Za-z0-9]/.test(o)?o:null}function vp(o){return o&&o.length<2e3&&/^[MmLlHhVvCcSsQqTtAaZz0-9 .,-]+$/.test(o)?o:null}function sr(o,e){return(o??[]).filter(n=>!e||!n.minor)}var wp="https://www.openstreetmap.org/copyright";var y_=[[255,181,71],[255,236,210],[55,224,255],[91,124,255],[190,90,255],[255,95,210],[255,70,70],[120,255,150]],x_=[2200,2700,3200,4e3,5e3,6500],k_=["hs","rgb","rgbw","rgbww","xy"],S_=4,$_=16,M_=32,P_=128;function xa(o){let e=o.attributes.supported_color_modes??[],n=e.some(t=>k_.includes(t));return{dim:e.some(t=>t!=="onoff"),color:n,temp:e.includes("color_temp")}}function ka(o){return((o.attributes.supported_features??0)&S_)!==0&&typeof o.attributes.current_position=="number"}var ya=class extends ne{static properties={hass:{attribute:!1},entity:{attribute:!1},car:{attribute:!1},presets:{attribute:!1},confirmSwitch:{type:Boolean},doorLock:{type:Boolean},pro:{type:Boolean},slatInvert:{type:Boolean},low:{type:Boolean,reflect:!0},_tick:{state:!0}};tickTimer;connectedCallback(){super.connectedCallback(),this._tick=0,this.tickTimer=setInterval(()=>{V(this.entity)==="camera"&&!document.hidden&&this._tick++},3e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.tickTimer)}renderCamera(e){let n=e.attributes.entity_picture,t=n?n.startsWith("data:")?n:`${n}${n.includes("?")?"&":"?"}fp3d=${this._tick}`:null;return g`<button class="qm-camera" title=${this.t("camera_live")} @click=${()=>this.details()}>
        ${t?g`<img src=${t} alt=${G(this.hass,this.entity)} />`:g`<span class="qm-note">${we(this.hass,e)}</span>`}
      </button>
      <button class="qm-details qm-look" @click=${()=>this.dispatchEvent(new CustomEvent("camera-look",{detail:{entity:this.entity},bubbles:!0,composed:!0}))}>
        ${this.pro?"":"\u{1F512} "}${this.t("through_camera")}
      </button>`}t(e,n){return T(this.hass,e,n)}ask(){return!this.confirmSwitch||confirm(this.t("confirm_switch",{name:G(this.hass,this.entity)}))}call(e,n,t={}){this.hass.callService(e,n,{entity_id:this.entity,...t})}cover(e,n){let t=ss(e,n);this.call("cover",t.service,t.data)}close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}details(){ke(this,this.entity),this.close()}ring(e){let n=e.length;return e.map((t,i)=>{let r=i/n*Math.PI*2-Math.PI/2;return g`<div class="qm-at" style="left:${50+Math.cos(r)*39}%;top:${50+Math.sin(r)*39}%">${t}</div>`})}renderLight(e){let n=xa(e),t=e.state==="on",i=t&&typeof e.attributes.brightness=="number"?Math.round(e.attributes.brightness/2.55):t?100:0,r=n.color?y_.map(s=>g`<button class="qm-swatch" style="background:rgb(${s.join(",")})" aria-label=${`RGB ${s.join(", ")}`} @click=${()=>this.call("light","turn_on",{rgb_color:s})}></button>`):n.temp?x_.map(s=>g`<button class="qm-swatch" style="background:${I_(s)}" aria-label=${`${s} K`} @click=${()=>this.call("light","turn_on",{color_temp_kelvin:s})}></button>`):[];return g`<div class="qm-ring ${r.length?"":"qm-ring-small"}">
        ${this.ring(r)}
        <button class="qm-power ${t?"qm-on":""}" aria-pressed=${t} @click=${()=>this.ask()&&this.call("light","toggle")}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v8M6.3 6.8a8 8 0 1 0 11.4 0" /></svg>
          <b>${t?`${i} %`:this.t("qm_off")}</b>
        </button>
      </div>
      ${n.dim?g`<input
            class="qm-slider"
            type="range"
            min="1"
            max="100"
            .value=${String(Math.max(1,i))}
            aria-label=${this.t("brightness")}
            @change=${s=>this.call("light","turn_on",{brightness_pct:Number(s.target.value)})}
          />`:y}`}renderCover(e){let n=typeof e.attributes.current_position=="number"?e.attributes.current_position:null,t=e.state==="opening"||e.state==="closing",i=ka(e),r=(d,u,h,p=!1)=>g`<button class="qm-swatch qm-slot ${p?"qm-slot-on":""}" aria-label=${u} @click=${h}>${d}</button>`,s=d=>n!==null&&Math.abs(n-d)<3,a=[r("\u25B2",this.t("cover_open"),()=>this.ask()&&this.cover(e,"open"),s(100)),...i?[75,50].map(d=>r(`${d}`,`${d} %`,()=>this.ask()&&this.call("cover","set_cover_position",{position:d}),s(d))):[],r("\u25BC",this.t("cover_close"),()=>this.ask()&&this.cover(e,"close"),s(0)),...i?[25].map(d=>r(`${d}`,`${d} %`,()=>this.ask()&&this.call("cover","set_cover_position",{position:d}),s(d))):[],r("\u25A0",this.t("cover_stop"),()=>this.cover(e,"stop"),t)],l=wn(e,this.slatInvert),c=n!==null?100-n:l!==null?100-l:e.state==="closed"?100:0;return g`<div class="qm-ring">
        ${this.ring(a)}
        <button
          class="qm-power qm-blind ${c<100?"qm-on":""}"
          style="--closed:${c}%"
          aria-label=${t?this.t("cover_stop"):c>50?this.t("cover_open"):this.t("cover_close")}
          @click=${()=>t?this.cover(e,"stop"):this.ask()&&this.cover(e,c>50?"open":"close")}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 4h16M5 4v15M19 4v15M7 8h10M7 12h10M7 16h10" /></svg>
          <b>${n!==null?`${n} %`:we(this.hass,e)}</b>
        </button>
      </div>
      ${i?g`<input
            class="qm-slider"
            type="range"
            min="0"
            max="100"
            .value=${String(n??0)}
            aria-label=${this.t("position")}
            @change=${d=>this.call("cover","set_cover_position",{position:Number(d.target.value)})}
          />`:y}
      ${this.renderTilt(e)}`}renderTilt(e){let n=(e.attributes.supported_features??0)|0,t=wn(e,this.slatInvert),i=r=>this.slatInvert?100-r:r;return n&P_&&t!==null?g`<label class="qm-tilt"
        ><span>${this.t("cover_tilt")} · ${t} %</span>
        <input
          class="qm-slider"
          type="range"
          min="0"
          max="100"
          .value=${String(t)}
          aria-label=${this.t("cover_tilt")}
          @change=${r=>this.call("cover","set_cover_tilt_position",{tilt_position:i(Number(r.target.value))})}
      /></label>`:si(e)?g`<div class="qm-tilt-buttons">
        ${n&$_?g`<button class="qm-swatch qm-slot" @click=${()=>this.call("cover","open_cover_tilt")}>${this.t("cover_tilt_open")}</button>`:y}
        ${n&M_?g`<button class="qm-swatch qm-slot" @click=${()=>this.call("cover","close_cover_tilt")}>${this.t("cover_tilt_close")}</button>`:y}
      </div>`:y}renderCar(e){let n=e.entities,t=(u,h,p,b={})=>{this.hass.callService(u,h,{entity_id:p,...b})},i=n.lock,r=!!i&&i.startsWith("lock."),s=u=>/^(switch|input_boolean|fan|light)\./.test(u),a=n.climate,l=!!a&&a.startsWith("climate."),c=n.charging&&s(n.charging)?n.charging:null,d=[e.soc!==null?`${Math.round(e.soc)} %`:null,e.range!==null?`${Math.round(e.range)} ${e.rangeUnit}`:null,e.charging?`\u26A1 ${this.t("car_charging_short")}`:e.plugged?"\u{1F50C}":null].filter(Boolean).join(" \xB7 ");return g`<p class="qm-car-line">${d||we(this.hass,this.hass.states[this.entity])}</p>
      <div class="qm-car">
        ${r||i&&s(i)?g`<button
              class="qm-swatch qm-slot ${e.locked?"qm-slot-on":""}"
              @click=${()=>e.locked?confirm(this.t("car_unlock_confirm"))&&(r?t("lock","unlock",i):t("homeassistant","turn_off",i)):r?t("lock","lock",i):t("homeassistant","turn_on",i)}
            >
              ${e.locked?`\u{1F513} ${this.t("car_unlock_btn")}`:`\u{1F512} ${this.t("car_lock_btn")}`}
            </button>`:y}
        ${a?g`<button class="qm-swatch qm-slot ${e.climateOn?"qm-slot-on":""}" @click=${()=>t(l?"climate":"homeassistant",e.climateOn?"turn_off":"turn_on",a)}>
              ${e.climateOn?`\u2744 ${this.t("car_climate_off")}`:`\u{1F321} ${this.t("car_climate_on")}`}
            </button>`:y}
        ${c?g`<button class="qm-swatch qm-slot ${e.charging?"qm-slot-on":""}" @click=${()=>t("homeassistant",e.charging?"turn_off":"turn_on",c)}>
              ${e.charging?`\u23F9 ${this.t("car_charge_stop")}`:`\u26A1 ${this.t("car_charge_start")}`}
            </button>`:y}
        ${!r&&!a&&!c?g`<p class="qm-note">${this.t("car_no_controls")}</p>`:y}
      </div>`}renderMedia(e){let n=e.attributes,t=e.state==="playing",i=e.state==="off"||e.state==="standby",r=typeof n.volume_level=="number"?Math.round(n.volume_level*100):null,s=[n.media_title,n.media_artist].filter(l=>typeof l=="string"&&l).join(" \xB7 "),a=typeof n.entity_picture=="string"?n.entity_picture:null;return g`<div class="qm-media">
        <button class="qm-swatch qm-slot" aria-label=${this.t("previous")} ?disabled=${i} @click=${()=>this.call("media_player","media_previous_track")}>⏮</button>
        <button class="qm-power qm-media-main ${t?"qm-on":""}" aria-label=${this.t("play_pause")} style=${a?`background-image:url(${a})`:""} @click=${()=>this.call("media_player",i?"turn_on":t?"media_pause":"media_play")}>
          <span>${i?"\u23FB":t?"\u23F8":"\u25B6"}</span>
        </button>
        <button class="qm-swatch qm-slot" aria-label=${this.t("next")} ?disabled=${i} @click=${()=>this.call("media_player","media_next_track")}>⏭</button>
      </div>
      ${s?g`<p class="qm-media-title">${s}</p>`:y}
      ${r!==null?g`<input
            class="qm-slider"
            type="range"
            min="0"
            max="100"
            .value=${String(r)}
            aria-label=${this.t("volume")}
            @change=${l=>this.call("media_player","volume_set",{volume_level:Number(l.target.value)/100})}
          />`:y}
      ${this.renderPlay(e)}`}renderPlay(e){if(!K("sound"))return y;let n=Array.isArray(e.attributes.source_list)?e.attributes.source_list.slice(0,10):[],t=this.presets??[];if(!n.length&&!t.length)return y;let i=e.attributes.source;return g`<p class="qm-play-head">${this.t("media_play_head")}</p>
      <div class="qm-play">
        ${t.map(r=>g`<button class="qm-chip" @click=${()=>this.call("media_player","play_media",{media_content_type:r.type,media_content_id:r.content})}>
            ▶ ${r.label}
          </button>`)}
        ${n.map(r=>g`<button class="qm-chip ${r===i?"qm-chip-on":""}" @click=${()=>this.call("media_player","select_source",{source:r})}>${r}</button>`)}
      </div>`}renderDoorLock(e){let n=e.state==="locked"||e.state==="locking"||e.state==="jammed",t=G(this.hass,this.entity),i=()=>{confirm(this.t(n?"door_unlock_confirm":"door_lock_confirm",{name:t}))&&(this.call("lock",n?"unlock":"lock"),this.close())};return g`<p class="qm-car-line">${we(this.hass,e)}</p>
      <div class="qm-car">
        <button class="qm-swatch qm-slot ${n?"qm-slot-on":""}" @click=${i}>${n?`\u{1F513} ${this.t("door_unlock_btn")}`:`\u{1F512} ${this.t("door_lock_btn")}`}</button>
      </div>`}renderToggle(e){let n=e.state==="on"||e.state==="unlocked"||e.state==="playing",t=e.entity_id.split(".")[0];return g`<div class="qm-ring qm-ring-small">
      <button
        class="qm-power ${n?"qm-on":""}"
        aria-pressed=${n}
        @click=${()=>this.ask()&&(t==="lock"?this.call("lock",n?"lock":"unlock"):this.call("homeassistant","toggle"))}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v8M6.3 6.8a8 8 0 1 0 11.4 0" /></svg>
        <b>${we(this.hass,e)}</b>
      </button>
    </div>`}render(){let e=this.hass?.states[this.entity];if(!e)return y;let n=V(this.entity),t=this.car?this.renderCar(this.car):Q(e)?g`<p class="qm-note">${we(this.hass,e)}</p>`:this.doorLock&&n==="lock"?this.renderDoorLock(e):n==="light"?this.renderLight(e):n==="cover"?this.renderCover(e):n==="camera"?this.renderCamera(e):n==="media"&&K("sound")?this.renderMedia(e):this.renderToggle(e);return g`<div class="qm" role="dialog" aria-label=${G(this.hass,this.entity)}>
      <div class="qm-title">${G(this.hass,this.entity)}</div>
      ${t}
      <button class="qm-details" @click=${()=>this.details()}>${this.t("details")} …</button>
    </div>`}static styles=[Te,te`
    .qm-play-head {
      margin: 10px 0 4px;
      font-size: 11px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      opacity: 0.7;
    }
    .qm-play {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      max-height: 110px;
      overflow-y: auto;
    }
    .qm-chip {
      border: 1px solid rgba(160, 240, 255, 0.35);
      border-radius: 999px;
      padding: 5px 10px;
      background: rgba(8, 16, 34, 0.55);
      color: inherit;
      font: inherit;
      font-size: 12.5px;
      cursor: pointer;
    }
    .qm-chip-on {
      border-color: var(--hs3d-accent, #37e0ff);
      color: var(--hs3d-accent, #37e0ff);
    }
      .qm-camera {
        display: block;
        width: 100%;
        padding: 0;
        margin: 6px 0 8px;
        border: 0;
        border-radius: 12px;
        overflow: hidden;
        background: #000;
        cursor: pointer;
      }
      .qm-camera img {
        display: block;
        width: 100%;
        aspect-ratio: 16 / 9;
        object-fit: cover;
      }
      .qm:has(.qm-camera) {
        width: 300px;
      }
      .qm {
        width: 232px;
        padding: 12px 14px 10px;
        border-radius: 22px;
        background: var(--hs3d-chrome);
        box-shadow: var(--hs3d-shadow), 0 0 0 1px var(--hs3d-line);
        backdrop-filter: blur(10px);
      }
      :host([low]) .qm {
        backdrop-filter: none;
        box-shadow: 0 0 0 1px var(--hs3d-line);
        animation: none;
        color: var(--hs3d-text);
        text-align: center;
        animation: qm-in 140ms ease-out;
      }
      @keyframes qm-in {
        from {
          opacity: 0;
          transform: scale(0.85);
        }
      }
      .qm-title {
        font: 700 14.5px var(--hs3d-title-font);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .qm-ring {
        position: relative;
        width: 196px;
        height: 196px;
        margin: 6px auto 4px;
        display: grid;
        place-items: center;
      }
      .qm-ring-small {
        height: 110px;
      }
      .qm-at {
        position: absolute;
        transform: translate(-50%, -50%);
      }
      .qm-swatch {
        width: 34px;
        height: 34px;
        border: 2px solid rgba(255, 255, 255, 0.25);
        border-radius: 50%;
        cursor: pointer;
        box-shadow: 0 0 12px rgba(0, 0, 0, 0.35);
      }
      .qm-swatch:active {
        transform: scale(0.9);
      }
      .qm-power {
        display: grid;
        place-items: center;
        gap: 2px;
        width: 88px;
        height: 88px;
        border: 0;
        border-radius: 50%;
        background: var(--hs3d-bg2, #16223a);
        color: var(--hs3d-muted);
        box-shadow: inset 0 0 0 2px var(--hs3d-line);
        cursor: pointer;
        font: inherit;
      }
      .qm-power b {
        font: 700 15px var(--hs3d-title-font);
        color: var(--hs3d-text);
      }
      .qm-power small {
        font-size: 11px;
      }
      .qm-on {
        color: #1a1204;
        background: var(--hs3d-warm);
        box-shadow: 0 0 24px rgba(255, 181, 71, 0.55);
      }
      .qm-on b {
        color: #1a1204;
      }
      .qm-slot {
        display: grid;
        place-items: center;
        border-color: var(--hs3d-line);
        background: var(--hs3d-bg2, #16223a);
        color: var(--hs3d-text);
        font: 700 12px var(--hs3d-title-font);
      }
      .qm-slot-on {
        background: var(--hs3d-accent);
        color: var(--hs3d-accent-text);
        border-color: transparent;
        box-shadow: 0 0 14px rgba(55, 224, 255, 0.45);
      }
      /* the blind: its closed part covers the circle from the top, the open part glows like daylight */
      .qm-blind.qm-on {
        background: linear-gradient(to bottom, #1e2c4c var(--closed), #9fd9ff var(--closed));
        box-shadow: 0 0 22px rgba(120, 200, 255, 0.4);
        color: #06101f;
      }
      .qm-blind b {
        text-shadow: 0 0 6px rgba(0, 0, 0, 0.6);
        color: #fff;
      }
      .qm-round {
        width: 46px;
        height: 46px;
        border: 0;
        border-radius: 50%;
        background: var(--hs3d-accent);
        color: var(--hs3d-accent-text);
        font-size: 17px;
        cursor: pointer;
      }
      .qm-car-line {
        margin: 2px 0 8px;
        text-align: center;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .qm-car {
        display: grid;
        gap: 6px;
        justify-items: stretch;
      }
      .qm-car .qm-slot {
        width: auto;
        padding: 6px 10px;
        font-size: 13px;
      }
      .qm-media {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 12px;
        margin: 6px 0;
      }
      .qm-media-main {
        width: 64px;
        height: 64px;
        border-radius: 50%;
        background-size: cover;
        background-position: center;
        position: relative;
      }
      .qm-media-main span {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        font-size: 22px;
        text-shadow: 0 0 6px rgba(0, 0, 0, 0.8);
        color: #fff;
      }
      .qm-media .qm-slot {
        width: auto;
        padding: 0 10px;
      }
      .qm-media-title {
        margin: 2px 0 4px;
        text-align: center;
        font-size: 12px;
        opacity: 0.85;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .qm-tilt {
        display: grid;
        gap: 4px;
        margin-top: 8px;
        font-size: 12px;
        color: var(--hs3d-muted);
      }
      .qm-tilt-buttons {
        display: flex;
        gap: 6px;
        justify-content: center;
        margin-top: 8px;
      }
      .qm-tilt-buttons .qm-slot {
        width: auto;
        padding: 0 10px;
        font-size: 12px;
      }
      .qm-slider {
        width: 100%;
        margin: 4px 0 6px;
        accent-color: var(--hs3d-accent);
      }
      .qm-look {
        display: block;
        width: 100%;
        margin-top: -4px;
      }
      .qm-details {
        border: 0;
        background: none;
        color: var(--hs3d-accent);
        font: inherit;
        font-size: 13px;
        padding: 6px;
        cursor: pointer;
      }
      .qm-note {
        color: var(--hs3d-muted);
      }
    `]};function I_(o){let e=Math.min(1,Math.max(0,(o-2200)/4300)),n=(t,i)=>Math.round(t+(i-t)*e);return`rgb(${n(255,200)},${n(170,225)},${n(80,255)})`}customElements.get("hs3d-quick-menu")||customElements.define("hs3d-quick-menu",ya);var T_=new URL(import.meta.url),E_=new URL("./homestudio-3d.js?v=c19ea632715d",T_).href,yp;function Nn(){return yp??=import(E_),yp}function xp(o){return!!o.siteThermalPipes?.length||o.floors.some(e=>!!(e.thermal?.tanks.length||e.thermal?.pipes.length))}function kp(o){let e=new Set,n=i=>{i&&e.add(i)},t=i=>{n(i.entity);for(let r of i.attachments??[])n(r.entity)};for(let i of o.floors){for(let r of i.thermal?.tanks??[]){n(r.top),n(r.middle),n(r.bottom);for(let s of r.heaters??[])n(s.entity);for(let s of["supply","return","status","rate","extra"])n(r.infoCard?.[s])}for(let r of i.thermal?.pipes??[])t(r)}for(let i of o.siteThermalPipes??[])t(i);return[...e]}async function Sp(o){let e=new URL("./homestudio-thermal.js?v=dd2112be321f",import.meta.url),[n,t]=await Promise.all([import(e.href),Nn()]);return n.createThermalController(o,t.thermalLib)}function $p(o,e,n){let t=o.floors.find(x=>x.id===e.floorId)?.thermal,i=e.kind==="tank"?t?.tanks.find(x=>x.id===e.id):void 0,r=e.kind==="pipe"?(e.floorId==="site"?o.siteThermalPipes:t?.pipes)?.find(x=>x.id===e.id):void 0;if(!i&&!r)return null;let s=[],a=new Set,l=(x,_,v=!1)=>{!_||a.has(_)||(a.add(_),s.push({label:x,id:_,control:v}))},c=x=>{l(x.name||"Leitung",x.entity,!0);for(let _ of x.attachments??[])l(_.name,_.entity,_.kind==="pump")};if(i){let x=i.infoCard;l("Temperatur oben",i.top),l("Temperatur Mitte",i.middle),l("Temperatur unten",i.bottom),l("Vorlauf",x?.supply),l("R\xFCcklauf",x?.return),l("Durchfluss",x?.rate),l("Pumpe / Fluss",x?.status,!0),l(x?.extraLabel||"Zusatzwert",x?.extra);for(let[_,v]of(i.heaters??[]).entries())l("Heizstab "+(_+1),v.entity,!0);for(let _ of t?.pipes??[])_.points.some(v=>v.port?.startsWith(i.id+":"))&&c(_);for(let _ of o.siteThermalPipes??[])_.hsEndpoints.some(v=>v.plan==="main"&&i.id===v.tank&&e.floorId===v.floor||i.id===v.plan+":"+v.tank)&&c(_)}else r&&c(r);let d=x=>{let _=n[x];return!_||["","unknown","unavailable"].includes(_.state)?"\u2013":_.state==="on"?"An":_.state==="off"?"Aus":_.state+(_.attributes?.unit_of_measurement?" "+_.attributes.unit_of_measurement:"")},u=x=>an(x?n[x]:void 0),h=i?.infoCard?.supply,p=i?.infoCard?.return,b=u(h),f=u(p),m=b!==null&&f!==null?(b-f).toFixed(1)+" K":null,w=i&&(!i.kind||i.kind==="storage")?[["Oben",i.top],["Mitte",i.middle],["Unten",i.bottom]].map(([x,_])=>{let v=u(_),k=Wu(v).map(P=>Math.round(P*255));return{label:x,value:_?d(_):"\u2013",color:"rgb("+k.join(",")+")"}}):null,S=i?.heaters?.map((x,_)=>({label:"Heizstab "+(_+1),height:Math.max(3,Math.min(93,x.height)),active:Nu(n[x.entity]?.state)}))??[];return{name:i?.name||r?.name||"W\xE4rme",tank:i,rows:s.map(x=>({...x,value:d(x.id)})),delta:m,layers:w,heaters:S}}function Mp(o,e,n){return!n&&/^(switch|input_boolean|fan)\.[a-z0-9_]+$/.test(e)&&["on","off"].includes(o[e]?.state)}function Pp(o,e,n,t,i){let r=document.createElement("canvas"),s=e?512:1024;r.width=r.height=s;let a=r.getContext("2d");if(e){let l=s/i,c=s/2,d=o.flatMap(h=>h.rooms.filter(p=>!p.outdoor&&p.points.length>=3)),u=h=>{a.beginPath(),h.points.forEach(([p,b],f)=>{let m=c+(p-n)*l,w=c+(b-t)*l;f?a.lineTo(m,w):a.moveTo(m,w)}),a.closePath()};a.fillStyle="rgba(5,12,23,.32)",a.shadowColor="rgba(5,12,23,.62)",a.shadowBlur=Math.max(4,l*1.6),a.shadowOffsetX=l*.5,a.shadowOffsetY=l*.55;for(let h of d)u(h),a.fill();a.shadowBlur=a.shadowOffsetX=a.shadowOffsetY=0,a.fillStyle="rgba(5,12,23,.30)";for(let h of d)u(h),a.fill()}else{a.strokeStyle="rgba(91,124,255,0.16)",a.lineWidth=1;for(let c=0;c<=32;c++){let d=Math.round(c*s/32)+.5;a.beginPath(),a.moveTo(d,0),a.lineTo(d,s),a.moveTo(0,d),a.lineTo(s,d),a.stroke()}a.globalCompositeOperation="destination-in";let l=a.createRadialGradient(s/2,s/2,s*.12,s/2,s/2,s/2);l.addColorStop(0,"rgba(0,0,0,1)"),l.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=l,a.fillRect(0,0,s,s)}return r}var Sa;function $a(){let o=new URL("./homestudio-fun.js?v=979c8bc560fb",new URL(import.meta.url)).href;return Sa??=import(o).catch(e=>{throw Sa=void 0,e}),Sa}var Ma,Pa=0;function Ia(){let o=new URL("./homestudio-walk.js?v=2ad25f2c6662",import.meta.url);return Pa&&o.searchParams.set("retry",String(Pa)),Ma??=import(o.href).catch(e=>{throw Ma=void 0,Pa++,e}),Ma}function Ip(o,e){let n=o.points,t=n[e],i=n[(e+1)%n.length],r=Math.hypot(i[0]-t[0],i[1]-t[1])||1,s=[(i[0]-t[0])/r,(i[1]-t[1])/r],a=[-s[1],s[0]],l=[(t[0]+i[0])/2,(t[1]+i[1])/2];U([l[0]+a[0]*.02,l[1]+a[1]*.02],n)||(a=[-a[0],-a[1]]);let c=[a[1],-a[0]];return{a:t,b:i,u:s,n:a,length:r,rightward:s[0]*c[0]+s[1]*c[1]>0}}function ar(o,e){let n=e[0]-o.a[0],t=e[1]-o.a[1];return{s:n*o.u[0]+t*o.u[1],d:n*o.n[0]+t*o.n[1]}}function Ta(o,e,n){return[o.a[0]+o.u[0]*e+o.n[0]*n,o.a[1]+o.u[1]*e+o.n[1]*n]}var A_=.45;function Tp(o,e){let n=[];for(let t of e.openings){if(t.wall)continue;let i=e.rooms.find(a=>a.id===t.room_id);if(!i||t.edge>=i.points.length)continue;let{s:r,d:s}=ar(o,pi(i,t.edge,t.offset));Math.abs(s)>.4||r<-.05||r>o.length+.05||n.push(z_(t,r))}return n}function z_(o,e){return{kind:"opening",id:o.id,s0:e-o.width/2,s1:e+o.width/2,y0:o.sill,y1:o.sill+o.height,d:0}}function Ep(o,e,n,t=A_){let i=[];for(let r of e.furniture){if(r.type==="stairwell"||r.type==="parking")continue;let s=U([r.x,r.z],n.points),a=Qt(r).map(p=>ar(o,p)),l=Math.min(...a.map(p=>p.d)),c=Math.min(...a.map(p=>p.s)),d=Math.max(...a.map(p=>p.s)),u=ar(o,[r.x,r.z]);if(!s&&u.d<=0||u.d<=0||l>t||l<-.3||d<.02||c>o.length-.02)continue;let h=me(e,r);i.push({kind:"furniture",id:r.id,s0:c,s1:d,y0:h,y1:h+r.h,d:l})}return i}var Ap=.3;function Eo(o,e){let n=o.from?e(o.from):null,t=o.to?e(o.to):null,i=o.height??Ap,r=[];if(o.heights)n&&r.push([n.x,n.y,n.z]),o.points.forEach(([s,a],l)=>r.push([s,o.heights?.[l]??i,a])),t&&r.push([t.x,t.y,t.z]);else{if(!n||!t)return[];r.push([n.x,n.y,n.z],[n.x,i,n.z]);for(let[s,a]of o.points)r.push([s,i,a]);r.push([t.x,i,t.z],[t.x,t.y,t.z])}return r.filter((s,a)=>a===0||Ea(s,r[a-1])>.001)}function Ea(o,e){return Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2])}function lr(o){let e=0;for(let n=1;n<o.length;n++)e+=Ea(o[n-1],o[n]);return e}function cr(o,e){if(o.length<2)return null;let n=Math.max(0,e);for(let t=1;t<o.length;t++){let[i,r]=[o[t-1],o[t]],s=Ea(i,r);if(!(s<1e-6)){if(n<=s||t===o.length-1){let a=Math.min(1,n/s),l=[(r[0]-i[0])/s,(r[1]-i[1])/s,(r[2]-i[2])/s];return{p:[i[0]+(r[0]-i[0])*a,i[1]+(r[1]-i[1])*a,i[2]+(r[2]-i[2])*a],dir:l,seg:t-1}}n-=s}}return null}function hn(o){let[e="",n="",t]=o.split(":");return{kind:e,id:n,port:t||null}}function R_(o,e){let{w:n,d:t,h:i}=o;if(o.type==="pool_pump")return e==="suction"?[n*.5,i*.55,0]:e==="pressure"?[n*.05,i*.9,0]:null;if(o.type==="pool_filter"){let r=Math.min(n,t)/2;if(o.variant==="side6"){let l=r+.08;return e==="pump"?[l,i*.6,0]:e==="return"?[l+.06,i*.48,0]:e==="waste"?[l,i*.36,0]:null}let s=i*.89,a=r*.45+.04;return e==="pump"?[-a,s,0]:e==="return"?[a,s,0]:e==="waste"?[0,s,-a]:null}if(o.type==="pool_heat_pump"){let r=o.variant==="left"||o.variant==="back"?o.variant:"right";if(e!=="in"&&e!=="out")return null;let s=e==="in"?i*.25:i*.45;return r==="back"?[e==="in"?-n*.15:n*.15,s,-t/2-.04]:[(r==="left"?-1:1)*(n/2+.04),s,-t*.2]}return null}function zp(o,e){let n=R_(o,e);if(!n)return null;let t=o.rotation*Math.PI/180,[i,r]=[Math.cos(t),Math.sin(t)];return{x:o.x+n[0]*i-n[2]*r,y:n[1],z:o.z+n[0]*r+n[2]*i}}function Ao(o,e){if(e==="outside"){if(o.kind==="floor")return{x:o.x,y:o.y-.3,z:o.z};if(o.kind==="wall"){let n=(o.depth??.3)+.05;return{x:o.x-(o.nx??0)*n,y:o.y,z:o.z-(o.nz??0)*n}}}return{x:o.x,y:o.y,z:o.z}}function Fp(o){return o.flatMap(e=>(e.outdoor??[]).filter(n=>n.type==="pool"&&n.pool&&n.points.length>=3).map(n=>({floor:e,area:n})))}var Aa=[.25,.7,1],F_=900;function Hp(o,e,n,t=i=>i){let i=[];for(let r of o){let s=t(Eo(r,n),r);if(s.length<2)continue;let a=e.get(r.id),l=a?.color??Aa,c=0;for(let d=1;d<s.length;d++){let[u,h]=[s[d-1],s[d]],p=Math.hypot(h[0]-u[0],h[1]-u[1],h[2]-u[2]);p<.01||(i.push({floorId:r.floor_id,a:u,b:h,dist:c,power:a?.active?F_:0,color:l}),c+=p)}}return i}function dr(o,e,n){let t=n.pool??{},i=gn(e,n);return r=>{let{kind:s,id:a,port:l}=hn(r);if(s==="port"){let c=t.ports?.find(u=>u.id===a);if(!c)return null;let d=c.kind==="skimmer"?i-(c.depth??0):c.kind==="drain"?to(e,n)+.03:c.kind==="inlet"?i-(c.depth??.3):.02;return{x:c.x,z:c.z,y:d}}if(s==="joint"){let c=t.joints?.find(d=>d.id===a);return c?Ao(c,l):null}if(s!=="dev")return null;for(let c of o.floors){let d=c.furniture.find(b=>b.id===a);if(!d||!Ec.includes(d.type))continue;let u=l?zp(d,l):null,h=c.elevation-e.elevation;if(u)return{...u,y:u.y+me(c,d)+h};let p=d.type==="pool_filter"?d.h*.88:d.type==="pool_dosing"?.95:d.type==="pool_valve"?Ac:d.type==="pool_pump"?.2:.3;return{x:d.x,z:d.z,y:p+me(c,d)+h}}return null}}function za(o,e,n,t){let i=d=>{let{kind:u,id:h}=hn(d);return u==="port"?n.pool?.ports?.find(p=>p.id===h)?.kind:void 0},r=d=>i(d)==="drain",s=d=>i(d)==="inlet"||i(d)==="skimmer",a=d=>{if(d.length<2)return d;let u=d[0],h=Ra(n,[u[0],u[2]]);if(!h)return d;let p=[u[0]+h[0]*.35,u[1],u[2]+h[1]*.35],b=1;for(;b<d.length&&Math.hypot(d[b][0]-u[0],d[b][2]-u[2])<.01;)b++;let f=d.slice(b).map(w=>[...w]);for(let w=0;w<f.length-1;w++){let S=(f[w][0]-u[0])*h[0]+(f[w][2]-u[2])*h[1];if(S>=.349999)break;f[w][0]+=h[0]*(.35-S),f[w][2]+=h[1]*(.35-S)}let m=f[0]??d[d.length-1];return[u,p,[p[0],m[1],p[2]],...f]},l=d=>{if(d.length<2)return d;let u=d[0];if(!U([u[0],u[2]],n.points))return d;let h=to(t,n)-.15,p=d.findIndex((w,S)=>S>0&&Math.hypot(w[0]-u[0],w[2]-u[2])>.01);if(p<0)return d;let b=d[p],f=[b[0],b[2]];for(let w=0;w<n.points.length;w++){let S=n.points[w],x=n.points[(w+1)%n.points.length],_=H_([u[0],u[2]],[b[0],b[2]],S,x);_&&(f=_)}let m=Math.hypot(f[0]-u[0],f[1]-u[2])>1e-6?[f[0]+(f[0]-u[0])*.02,f[1]+(f[1]-u[2])*.02]:f;return[u,[u[0],h,u[2]],[m[0],h,m[1]],[m[0],b[1],m[1]],...d.slice(p)]},c=o;return e.from&&r(e.from)&&(c=l(c)),e.to&&r(e.to)&&(c=l([...c].reverse()).reverse()),e.from&&s(e.from)&&(c=a(c)),e.to&&s(e.to)&&(c=a([...c].reverse()).reverse()),c}function Ra(o,e){let n=o.points;if(n.length<3)return null;let t=0;for(let r=0;r<n.length;r++){let s=n[r],a=n[(r+1)%n.length];t+=s[0]*a[1]-a[0]*s[1]}let i=null;for(let r=0;r<n.length;r++){let s=n[r],a=n[(r+1)%n.length],l=a[0]-s[0],c=a[1]-s[1],d=Math.hypot(l,c);if(d<1e-6)continue;let u=Math.max(0,Math.min(1,((e[0]-s[0])*l+(e[1]-s[1])*c)/(d*d))),h=Math.hypot(s[0]+l*u-e[0],s[1]+c*u-e[1]),p=t>0?[c/d+0,-l/d+0]:[-c/d+0,l/d+0];(!i||h<i.d)&&(i={d:h,n:p})}return i?i.n:null}function H_(o,e,n,t){let i=[e[0]-o[0],e[1]-o[1]],r=[t[0]-n[0],t[1]-n[1]],s=i[0]*r[1]-i[1]*r[0];if(Math.abs(s)<1e-9)return null;let a=((n[0]-o[0])*r[1]-(n[1]-o[1])*r[0])/s,l=((n[0]-o[0])*i[1]-(n[1]-o[1])*i[0])/s;return a>=0&&a<=1&&l>=0&&l<=1?[o[0]+i[0]*a,o[1]+i[1]*a]:null}var Me=o=>Math.round(o*1e3)/1e3;var Cp=-.3;function Dp(o,e,n,t,i){let r=[],s=[],a=m=>e(m),l=[],c=o.from,d=[];for(let m of o.vias){if(m.kind!=="hole"){d.push(m.kind);continue}let w=n.find(k=>k.id===m.joint),S=a(c);if(!w||!S)continue;let x=a(`joint:${w.id}:inside`),_=a(`joint:${w.id}:outside`),v=m.dir?m.dir==="out":Math.hypot(S.x-x.x,S.z-x.z)<=Math.hypot(S.x-_.x,S.z-_.z);l.push({a:c,b:`joint:${w.id}:${v?"inside":"outside"}`,fits:d}),d=[],c=`joint:${w.id}:${v?"outside":"inside"}`}let u=o.to;if(u.length>1){let m=a(c),w=u.map(a).filter(S=>!!S);if(m&&w.length===u.length){let S=w.reduce((I,z)=>I+z.x,0)/w.length,x=w.reduce((I,z)=>I+z.z,0)/w.length,_=Math.hypot(m.x-S,m.z-x)||1,v=Math.min(1,_/2)/_,k=m.y<0||w.some(I=>I.y<0),P={id:i("joint"),kind:"tee",x:Me(S+(m.x-S)*v),z:Me(x+(m.z-x)*v),y:k?Cp:Me(m.y)};s.push(P),l.push({a:c,b:`joint:${P.id}:in`,fits:d}),d=[],u.forEach((I,z)=>l.push({a:`joint:${P.id}:out${z+1}`,b:I,fits:[]})),u=[]}}u.length&&l.push({a:c,b:u[0],fits:d});let h=m=>{let{kind:w,id:S,port:x}=hn(m),_=w==="joint"?s.find(v=>v.id===S):void 0;return _?Ao(_,x):a(m)},p=m=>t(m)==="source",b=m=>t(m)==="sink",f=o.to.some(p)&&!p(o.from)||b(o.from)&&!o.to.some(b);for(let m of l){let w=h(m.a),S=h(m.b);if(!w||!S)continue;let x=C_(w,S,Rp(m.a,n),Rp(m.b,n)),_={id:i("pipe"),from:m.a,to:m.b,floor_id:o.floorId,points:x.map(k=>[k[0],k[2]]),heights:x.map(k=>k[1])},v=lr(Eo(_,h));_.fittings=m.fits.map((k,P)=>({id:i("fit"),kind:k,at:Me(Math.min(v/2,.4+P*.25)),...k==="valve"?{open:!0}:{}})),f&&(_={..._,from:_.to,to:_.from,points:[..._.points].reverse(),heights:[..._.heights??[]].reverse(),fittings:_.fittings?.map(k=>({...k,at:Me(Math.max(0,v-k.at))}))}),r.push(_)}return{pipes:r,joints:s}}function Rp(o,e){let{kind:n,id:t,port:i}=hn(o),r=n==="joint"&&i==="outside"?e.find(s=>s.id===t):void 0;return r?.kind==="wall"?[-(r.nx??0),-(r.nz??0)]:null}function C_(o,e,n=null,t=null){let i=o.y<0||e.y<0?Cp:Me(Math.max(o.y,e.y)),r=[],[s,a]=[o.x,o.z];n&&([s,a]=[Me(s+n[0]*.5),Me(a+n[1]*.5)],r.push([s,Me(o.y),a]));let[l,c]=[e.x,e.z],d=[];return t&&([l,c]=[Me(l+t[0]*.5),Me(c+t[1]*.5)],d.push([l,Me(e.y),c])),r.push([Me(s),i,Me(a)]),Math.abs(l-s)>.01&&r.push([Me(l),i,Me(a)]),Math.abs(c-a)>.01&&r.push([Me(l),i,Me(c)]),r.push(...d),r.filter((u,h)=>h===0||Math.hypot(u[0]-r[h-1][0],u[1]-r[h-1][1],u[2]-r[h-1][2])>.001)}var D_=2e3;function Lp(o){return Math.max(0,D_-o)}var Op=120;var Np="homestudio.gpu_lost",ur="0.3.59";function Wp(){try{return typeof localStorage>"u"?null:localStorage}catch{return null}}function Fa(o,e=Wp()){try{return!!e&&e.getItem(Np)===o}catch{return!1}}function Bp(o,e,n,t,i=Wp()){if(t||n-e>2e4||n<e||!i)return!1;try{return i.setItem(Np,o),!0}catch{return!1}}function Vp(o,e,n,t=12,i=180){let r=Math.max(i,e),s=Math.max(i*.5625,n),a={cols:1,tile:Math.min(r,s*16/9)};for(let l=1;l<=Math.max(1,o);l++){let c=Math.ceil(o/l),d=(r-t*(l-1))/l,u=(s-t*(c-1))/c*16/9,h=Math.min(d,u);(h>a.tile||l===1)&&(a={cols:l,tile:h})}if(a.tile<i){let l=Math.max(1,Math.floor((r+t)/(i+t)));return{cols:Math.min(l,Math.max(1,o)),tile:i}}return{cols:a.cols,tile:Math.floor(a.tile)}}function Ha(o,e,n){let t=[...n.openings.values()].flatMap(I=>[I.cover,I.contact,I.tilt,I.contact2??null,I.tilt2??null,I.position??null,I.tiltAngle??null,I.lock??null]),i=lh(e),r=i.filter(I=>V(I)==="camera").flatMap(I=>Ue(o,I)),s=i.map(I=>Mo(o,I)),a=e.energy,l=e.presence.flatMap(I=>[I.person,I.sensor]),c=e.floors.flatMap(I=>I.rooms.flatMap(z=>ye(o,z.area_id).filter(A=>V(A)==="light"))),d=[...n.furniture.values()].flatMap(I=>[I.entity,I.power]),u=e.floors.flatMap(I=>I.furniture.flatMap(z=>[z.state_entity??null,z.state_entity2??null,z.color_entity??null,z.fan??null,z.extra??null,z.clients??null,z.water_temp??null])),h=e.floors.flatMap(I=>I.furniture.flatMap(z=>[z.door_left??null,z.door_right??null,z.soc??null,z.status??null,z.charge??null,z.export??null])),p=e.floors.flatMap(I=>I.furniture.flatMap(z=>Object.values(z.binds??{}))),b=(e.settings.roof?.windows??[]).flatMap(I=>[I.cover,I.contact,I.tilt]).filter(I=>!!I&&I!=="none"),f=[...(e.settings.roof?.solar??[]).map(I=>I.entity),...(e.settings.roof?.strings??[]).map(I=>I.entity)].filter(I=>!!I&&I!=="none"),m=e.floors.flatMap(I=>I.furniture.filter(z=>z.type==="robot_vacuum").map(z=>po(o,n.furniture.get(z.id)?.entity??null,z.room_sensor))),w=e.floors.flatMap(I=>I.furniture.flatMap(z=>(z.pictures??[]).flatMap(A=>[A.entity,...A.image.startsWith("camera:")?[A.image.slice(7)]:[]]))),S=n.heat?e.floors.flatMap(I=>I.rooms.flatMap(z=>ye(o,z.area_id).filter(A=>A.startsWith("sensor.")))):[],x=[...Jh(e.floors),...K("auto_pro")?vd(o,e.floors):[]],_=To(o,e).map(I=>I.entity),v=K("household")?[...e.floors.flatMap(I=>I.furniture.flatMap(Eu)),e.settings.household?.notes??null].filter(I=>!!I&&I!=="none"):[],k=Oe(o,n.weatherEntityId??e.settings.weather_entity),P=[...i,...r,...t,...s,...d,...u,...h,...p,...m,...b,...f,...w,a.grid,a.solar,a.battery,a.battery_soc,a.consumption,a.tariff,...l,...c,...S,...n.warnings,...x,..._,...v,k,"sun.sun"];return[...new Set(P.filter(I=>!!I))]}var Kp=/^#[0-9a-f]{3,8}$/i;function L_(o){let e=(o??"").trim();return!e||/["'()\\\s]/.test(e)?null:/^(https?:\/\/|\/)/i.test(e)||/^data:image\//i.test(e)?e:null}function Up(o){if(!o||!o.kind)return null;let e=o.color&&Kp.test(o.color)?o.color:"#0b1426",n=o.color2&&Kp.test(o.color2)?o.color2:"#03060c";if(o.kind==="color")return e;if(o.kind==="gradient")return`linear-gradient(180deg, ${e}, ${n})`;let t=L_(o.image);if(!t)return null;let i=Math.min(.9,Math.max(0,o.dim??.45));return`linear-gradient(rgba(4, 8, 16, ${i}), rgba(4, 8, 16, ${i})), url("${t}") center / cover no-repeat`}var Ca;function ft(){let o=new URL("./homestudio-voice.js?v=9a66d833200c",new URL(import.meta.url)).href;return Ca??=import(o).catch(e=>{throw Ca=void 0,e}),Ca}function hr(){try{return/[?&#]hs3d_mic=1\b/.test(location.href)&&sessionStorage.setItem("homestudio.mic","1"),sessionStorage.getItem("homestudio.mic")==="1"}catch{return!1}}function Da(){try{return localStorage.getItem("homestudio.voice")==="1"}catch{return!1}}function La(){try{return localStorage.getItem("homestudio.screen")??""}catch{return""}}function tt(){try{return localStorage.getItem("homestudio.voicePipeline")}catch{return null}}function Oa(){try{return localStorage.getItem("homestudio.voiceArea")}catch{return null}}function pr(){try{sessionStorage.removeItem("homestudio.mic")}catch{}}var O_=[[/KFTRWI|KFTRPWI|KFMAWI|KFSNWI|KFTUWI/,"Fire HD 10"],[/KFONWI|KFRAWI|KFRAPWI|KFTBWI|KFDOWI/,"Fire HD 8"],[/KFQUWI|KFMUWI|KFKAWI|KFGIWI/,"Fire 7"]];function Gp(o=typeof navigator>"u"?"":navigator.userAgent){if(!o)return null;let e=/Fully/i.test(o)?"Fully Kiosk":/Home ?Assistant/i.test(o)?"HA app":/Silk\//.test(o)?"Silk":/Edg\//.test(o)?"Edge":/Firefox\//.test(o)?"Firefox":/Chrome\//.test(o)?"Chrome":/Safari\//.test(o)?"Safari":null,i=[O_.find(([r])=>r.test(o))?.[1]??(/KF[A-Z]{2,5}WI|Silk\//.test(o)?"Fire tablet":null)??(/iPad/.test(o)?"iPad":/iPhone/.test(o)?"iPhone":/Android/.test(o)?/Android [\d.]+; ([^;)]+?)(?: Build|\))/.exec(o)?.[1]?.trim()??"Android":/Windows/.test(o)?"Windows":/Mac OS X/.test(o)?"Mac":/Linux/.test(o)?"Linux":null),e].filter(Boolean).join(" \xB7 ");return i?i.slice(0,80):null}var N_=.25,jp=o=>Math.round(o*1e3)/1e3;function Na(o,e,n,t,i){let r=o.rooms.find(s=>s.points.length>=3&&U([e,n],s.points));return!r||U([t,i],r.points)?[t,i]:U([t,n],r.points)?[t,n]:U([e,i],r.points)?[e,i]:[e,n]}function qp(o,e,n,t){let i=Math.hypot(t[0]-n[0],t[1]-n[1]);if(i<.01)return!1;let r=[(t[0]-n[0])/i,(t[1]-n[1])/i],s=l=>Math.abs(-(l[0]-n[0])*r[1]+(l[1]-n[1])*r[0]),a=l=>(l[0]-n[0])*r[0]+(l[1]-n[1])*r[1];return o.rooms.some(l=>l.id!==e&&l.points.some((c,d)=>{let u=l.points[(d+1)%l.points.length];return s(c)>.02||s(u)>.02?!1:Math.min(i,Math.max(a(c),a(u)))-Math.max(0,Math.min(a(c),a(u)))>.05}))}function Zp(o,e,n,t=N_){let i=o.rooms.find(c=>c.points.length>=3&&U([e.x,e.z],c.points));if(!i)return null;let r=i.points,s=De(r)>=0?1:-1,a=n/2,l=null;for(let c=0;c<r.length;c++){let d=r[c],u=r[(c+1)%r.length],h=Math.hypot(u[0]-d[0],u[1]-d[1]);if(h<.3)continue;let p=[(u[0]-d[0])/h,(u[1]-d[1])/h],b=[-p[1]*s,p[0]*s],f=(e.x-d[0])*p[0]+(e.z-d[1])*p[1];if(f<0||f>h)continue;let w=o.rooms.some(I=>I.id!==i.id&&I.points.some((z,A)=>{let C=I.points[(A+1)%I.points.length],$=Math.abs((z[0]-d[0])*b[0]+(z[1]-d[1])*b[1]),E=Math.abs((C[0]-d[0])*b[0]+(C[1]-d[1])*b[1]);return $<.02&&E<.02}))?a:0,S=(e.x-d[0])*b[0]+(e.z-d[1])*b[1]-w,x=Math.atan2(-b[0],b[1])*180/Math.PI,_=I=>Math.abs((e.rotation-I+540)%360-180),k=[{rotation:x,extent:e.d/2},{rotation:x+90,extent:e.w/2},{rotation:x-90,extent:e.w/2}].reduce((I,z)=>_(z.rotation)<_(I.rotation)?z:I);if(_(k.rotation)>50)continue;let P=S-k.extent;Math.abs(P)>t||l&&Math.abs(P)>=Math.abs(l.gap)||(l={x:jp(e.x-b[0]*P),z:jp(e.z-b[1]*P),rotation:(Math.round(k.rotation)%360+360)%360,gap:P})}return l?{x:l.x,z:l.z,rotation:l.rotation}:null}function W_(o){return{a:o.a,b:o.b,u:o.u,n:o.n,length:o.length,rightward:!0}}var Wa={walls(o,e,n){let t=o.floors.find(r=>r.id===e),i=t?.rooms.find(r=>r.id===n);return!t||!i||i.points.length<3?[]:i.points.map((r,s)=>{let a=Ip(i,s),l=qp(t,i.id,a.a,a.b),c=[...Ep(a,t,i).map(d=>[d.s0,d.s1]),...Tp(a,t).filter(d=>d.y0<.05).map(d=>[d.s0,d.s1])];return{roomId:i.id,edge:s,a:a.a,b:a.b,u:a.u,n:a.n,length:a.length,shared:l,thickness:l?o.settings.wall_interior:o.settings.wall_exterior,taken:c}})},onWall(o,e,n){return Ta(W_(o),e,n)},freeSpot(o,e,n=.1){let t=r=>r>=n&&r+e<=o.length-n&&!o.taken.some(([s,a])=>r<a+.05&&r+e>s-.05),i=o.length/2-e/2;for(let r=0;r<=o.length;r+=.05){if(t(i-r))return Math.round((i-r)*100)/100;if(t(i+r))return Math.round((i+r)*100)/100}return null},nodeAt(o,e,n){let t=o.floors.find(a=>a.id===e),i=t?.outdoor.find(a=>a.id===n);if(!t||!i)return()=>null;let r=dr(o,t,i),s=i.pool??{};return a=>{let{kind:l,id:c,port:d}=hn(a),u=l==="joint"?(s.joints??[]).find(p=>p.id===c):void 0;if(u)return Ao(u,d);let h=l==="port"?(s.ports??[]).find(p=>p.id===c):void 0;return h?r(a)??{x:h.x,y:.02,z:h.z}:r(a)}},connect(o,e,n,t,i,r){let s=o.floors.find(l=>l.id===e),a=s?.outdoor.find(l=>l.id===n);return!s||!a?{pipes:[],joints:[]}:Dp({...t,floorId:e},Wa.nodeAt(o,e,n),a.pool?.joints??[],i,r)}};var mr=30,B_=10,V_=600,Yp={alert:3,doorbell:2,trigger:1.5,motion:1,appliance:0},K_={alert:0,doorbell:2e4,trigger:3e4,motion:12e4,appliance:6e4},U_=2e4,G_=3*6e4,Ba=new Set(["unavailable","unknown",""]),j_="homestudio.director";function Va(){try{return localStorage.getItem(j_)==="1"}catch{return!1}}function Xp(o){return!!o&&!!(o.doorbell||o.motion&&o.motion!=="off"||o.appliances||o.alerts||(o.triggers??[]).some(e=>e.entity))}var q_=/(doorbell|klingel|visitor|besucher|\bding\b|deurbel|sonnette|campanello)/;function Jp(o,e){return e?o.states[e]?[e]:[]:Object.keys(o.states).filter(n=>{let t=o.states[n];if(n.startsWith("event."))return t.attributes.device_class==="doorbell";if(!n.startsWith("binary_sensor."))return!1;let i=`${n} ${String(t.attributes.friendly_name??"")}`.toLowerCase().replace(/[_.-]/g," ");return q_.test(i)}).sort()}function Ka(o,e,n=Date.now()){if(!o||!e||Ba.has(e.state)||o.state===e.state)return!1;if(e.entity_id.startsWith("event.")){let t=Date.parse(e.state);return Number.isFinite(t)&&n-t<3e4}return o.state==="off"&&e.state==="on"}var Qp=new Set(["on","open","opening","unlocked","unlocking","detected","home","playing","triggered"]);function em(o,e,n=Date.now()){return!o||!e||Ba.has(e.state)||o.state===e.state?!1:e.entity_id.startsWith("event.")?Ka(o,e,n):Ba.has(o.state)?!1:Qp.has(e.state)&&!Qp.has(o.state)}function tm(o,e,n,t){if(t)return t;let i=o.entities??{},r=i[e]?.device_id,s=n.filter(d=>d.startsWith("camera.")),a=r?s.find(d=>i[d]?.device_id===r):void 0;if(a)return a;let l=d=>He(o,d),c=l(e);return c&&s.find(d=>l(d)===c)||null}var zo=class{seen=new Map;runs=new Map;shown=new Map;touchedAt=-1/0;current=null;edge(e,n,t){let i=this.seen.has(e),r=this.seen.get(e);return this.seen.set(e,n),i&&r!==n&&t(r,n)}stopped(e,n,t){let i=this.runs.get(e);return n?(i?.run||this.runs.set(e,{run:!0,since:t,ran:!0}),!1):!i||i.run?(this.runs.set(e,{run:!1,since:t,ran:!!i?.run}),!1):i.ran&&t-i.since>=G_?(i.ran=!1,!0):!1}resting(){for(let e of this.runs.values())if(!e.run&&e.ran)return!0;return!1}touch(e){this.touchedAt=e,this.current&&(this.current.touched=!0)}offer(e,n,t=mr){let i=this.shown.get(e.key);if(i!==void 0&&n-i<K_[e.kind]||!(e.kind==="alert"||e.kind==="doorbell")&&n-this.touchedAt<U_)return!1;let s=this.current;if(s&&n<s.until&&Yp[s.shot.kind]>Yp[e.kind])return!1;let a=Math.min(V_,Math.max(B_,t))*(e.kind==="doorbell"?2:1)*1e3;return this.current={shot:e,since:n,until:n+a,touched:!1},this.shown.set(e.key,n),!0}due(e){let n=this.current;return!n||e<n.until?null:(this.current=null,{shot:n.shot,back:!n.touched})}clear(){this.current=null}};var $e=Math.PI/180,fr=-.833;function Z_(o,e,n){let t=(o/864e5+24405875e-1-2451545)/36525,i=((280.46646+t*(36000.76983+t*3032e-7))%360+360)%360,r=357.52911+t*(35999.05029-1537e-7*t),s=.016708634-t*(42037e-9+1267e-10*t),a=Math.sin(r*$e)*(1.914602-t*(.004817+14e-6*t))+Math.sin(2*r*$e)*(.019993-101e-6*t)+Math.sin(3*r*$e)*289e-6,l=125.04-1934.136*t,c=i+a-.00569-.00478*Math.sin(l*$e),u=23+(26+(21.448-t*(46.815+t*(59e-5-t*.001813)))/60)/60+.00256*Math.cos(l*$e),h=Math.asin(Math.sin(u*$e)*Math.sin(c*$e)),p=Math.tan(u/2*$e)**2,b=4*(p*Math.sin(2*i*$e)-2*s*Math.sin(r*$e)+4*s*p*Math.sin(r*$e)*Math.cos(2*i*$e)-.5*p*p*Math.sin(4*i*$e)-1.25*s*s*Math.sin(2*r*$e))/$e,f=new Date(o),S=(((f.getUTCHours()*60+f.getUTCMinutes()+f.getUTCSeconds()/60+b+4*n)%1440+1440)%1440/4-180)*$e,x=e*$e,_=Math.sin(x)*Math.sin(h)+Math.cos(x)*Math.cos(h)*Math.cos(S),v=90-Math.acos(Math.min(1,Math.max(-1,_)))/$e;return{azimuth:(Math.atan2(Math.sin(S),Math.cos(S)*Math.sin(x)-Math.tan(h)*Math.cos(x))/$e+180+360)%360,elevation:v}}function nm(o,e,n){let t=new Date(o);t.setHours(0,0,0,0);let i=t.getTime(),r=10*6e4,s=u=>({...Z_(u,e,n),t:u}),a=[],l=null,c=null,d=s(i);for(let u=i+r;u<=i+24*36e5;u+=r){let h=s(u),p=h.elevation>fr,b=d.elevation>fr;if(p!==b){let f=d.t,m=h.t;for(let S=0;S<12;S++){let x=(f+m)/2;s(x).elevation>fr===b?f=x:m=x}let w=s(Math.round((f+m)/2));p?(l??=w,a.push(w)):(c=w,a.push(w))}p&&a.push(h),d=h}return!l&&a.length&&s(i).elevation>fr&&a.unshift(s(i)),{points:a,rise:l,set:c}}var Ua=Math.PI/180;function om(o,e,n,t){let i=o*Ua,r=(e-t)*Ua,s=n*Ua;return Math.sin(s)*Math.sin(i)+Math.cos(s)*Math.cos(i)*Math.cos(r)<0?null:[Math.cos(i)*Math.sin(r),Math.cos(s)*Math.sin(i)-Math.sin(s)*Math.cos(i)*Math.cos(r)]}var im=o=>o<0?0:o>1?1:o<.5?4*o*o*o:1-Math.pow(-2*o+2,3)/2,Y_={turn:1500,dive:1300,fade:600},Ga=class extends ne{static properties={lat:{type:Number},lon:{type:Number}};raf=0;t0=0;dove=!1;ended=!1;constructor(){super(),this.lat=50,this.lon=10}firstUpdated(){this.t0=performance.now();let e=()=>{this.ended||(this.draw(performance.now()-this.t0),this.raf=requestAnimationFrame(e))};this.raf=requestAnimationFrame(e)}disconnectedCallback(){super.disconnectedCallback(),cancelAnimationFrame(this.raf)}skip=()=>this.finish(!0);finish(e){this.ended||(this.ended=!0,cancelAnimationFrame(this.raf),this.dove||this.dispatchEvent(new CustomEvent("flyin-dive",{detail:{fast:!0}})),this.dispatchEvent(new CustomEvent("flyin-done",{detail:{skipped:e}})))}draw(e){let n=this.renderRoot.querySelector("canvas"),t=n?.getContext("2d");if(!n||!t)return;let i=1,r=Math.round(n.clientWidth*i),s=Math.round(n.clientHeight*i);(n.width!==r||n.height!==s)&&(n.width=r,n.height=s);let{turn:a,dive:l,fade:c}=Y_;if(e>a+l*.55&&!this.dove&&(this.dove=!0,this.dispatchEvent(new CustomEvent("flyin-dive",{detail:{fast:!1}}))),e>a+l+c)return this.finish(!1);t.clearRect(0,0,r,s);let d=e<a+l?0:(e-a-l)/c;t.globalAlpha=1-d,t.fillStyle="#02040a",t.fillRect(0,0,r,s);let u=im(e/a),h=this.lon-100*(1-u),p=this.lat*u,b=e<a?0:im((e-a)/l),m=Math.min(r,s)*.32*Math.pow(14,b),w=om(this.lat,this.lon,p,h),S=r/2-(w?w[0]*m*b:0),x=s/2+(w?w[1]*m*b:0);if(m<Math.max(r,s)){let v=t.createRadialGradient(S,x,m*.95,S,x,m*1.25);v.addColorStop(0,"rgba(62,232,255,0.35)"),v.addColorStop(1,"rgba(62,232,255,0)"),t.fillStyle=v;let k=m*1.25,P=Math.max(0,S-k),I=Math.max(0,x-k);t.fillRect(P,I,Math.min(r,S+k)-P,Math.min(s,x+k)-I)}t.fillStyle="#06101f",t.beginPath(),t.arc(S,x,m,0,Math.PI*2),t.fill(),t.strokeStyle=`rgba(62,232,255,${.5*(1-b*.7)})`,t.lineWidth=Math.max(1,i);let _=v=>{let k=!1;t.beginPath();for(let[P,I]of v){let z=om(P,I,p,h);if(!z){k=!1;continue}let A=S+z[0]*m,C=x-z[1]*m;k?t.lineTo(A,C):t.moveTo(A,C),k=!0}t.stroke()};if(b<.8){for(let v=-75;v<=75;v+=15)_(Array.from({length:73},(k,P)=>[v,P*5-180]));for(let v=-180;v<180;v+=15)_(Array.from({length:37},(k,P)=>[P*5-90,v]))}if(w){let v=S+w[0]*m,k=x-w[1]*m,P=.5+.5*Math.sin(e/140),I=t.createLinearGradient(v,k,v,k-s*.35);I.addColorStop(0,`rgba(255,95,210,${.8*u})`),I.addColorStop(1,"rgba(255,95,210,0)"),t.fillStyle=I,t.fillRect(v-2*i,k-s*.35,4*i,s*.35),t.fillStyle=`rgba(255,95,210,${.9*u})`,t.beginPath(),t.arc(v,k,(4+3*P)*i,0,Math.PI*2),t.fill(),t.strokeStyle=`rgba(255,95,210,${.6*u*(1-P)})`,t.beginPath(),t.arc(v,k,(8+16*P)*i,0,Math.PI*2),t.stroke()}t.globalAlpha=1}render(){return g`<canvas @pointerdown=${this.skip} aria-hidden="true"></canvas>`}static styles=te`
    :host {
      position: absolute;
      inset: 0;
      z-index: 30;
      cursor: pointer;
    }
    canvas {
      width: 100%;
      height: 100%;
      display: block;
    }
  `};customElements.get("hs3d-flyin")||customElements.define("hs3d-flyin",Ga);function rm(o,e){return String(e&&o.states[e]?.attributes.unit_of_measurement||"m\xB3")}function X_(o,e){return g`<svg class="hs3d-holo-spark" viewBox="0 0 120 22" preserveAspectRatio="none" aria-hidden="true">${Ae`<polyline points=${gp(o,120,22)} style=${`stroke:${e}`} />`}</svg>`}function J_(o,e,n){return(n==="m\xB3"||n==="m3")&&e<10?`${ie(o,e*1e3,0)} l`:`${ie(o,e,e<10?2:0)} ${n}`}var e0=12e4,t0=600*1e3,sm={person:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6m-3 7h6a2 2 0 0 1 2 2v6h-2v6H9v-6H7v-6a2 2 0 0 1 2-2"/></svg>',car:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11a2 2 0 0 1 2 2v5h-2v2h-3v-2H8v2H5v-2H3v-5a2 2 0 0 1 2-2m1.1 0h11.8l-1-3H7.1zM6.5 13a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m11 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3"/></svg>',pet:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8.3 3.5a2 1.6 0 1 1 0 3.2 2 1.6 0 0 1 0-3.2m7.4 0a2 1.6 0 1 1 0 3.2 2 1.6 0 0 1 0-3.2M4.5 8a1.8 1.5 0 1 1 0 3 1.8 1.5 0 0 1 0-3m15 0a1.8 1.5 0 1 1 0 3 1.8 1.5 0 0 1 0-3M12 10c2.5 0 4.6 1.9 5.3 4.3.6 2 .2 3.7-1.3 4.5-1.4.8-2.6-.2-4-.2s-2.6 1-4 .2c-1.5-.8-1.9-2.5-1.3-4.5C7.4 11.9 9.5 10 12 10"/></svg>',motion:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M13.5 5.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4M9.8 8.9 7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6z"/></svg>'},n0='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',o0='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/><path d="M3 3l18 18"/></svg>';function Ro(o,e,n){return o.rooms.find(t=>t.points.length>=3&&U([e,n],t.points))?.id??null}function i0(o,e){let n=e.action==="more_info"?e.target:e.data?.entity_id;return typeof n=="string"&&Re(o.states[n])}function r0(o){try{return localStorage.getItem(o)==="1"}catch{return!1}}function s0(o,e){try{localStorage.setItem(o,e?"1":"0")}catch{}}function am(o,e){let n=s=>s&&s!=="none"?s:null,t=dt(o,{cover:n(e.cover),contact:n(e.contact),tilt:n(e.tilt)},"window"),i=n(e.window)?o.states[n(e.window)]:void 0,r=t.open;if(i&&!Q(i)){let s=i.attributes.current_position;r=typeof s=="number"?Math.min(1,Math.max(0,s/100)):i.state==="open"||i.state==="opening"?1:0}return{open:r,tilt:t.tilt,cover:t.cover??0}}function a0(o){let{card_templates:e,...n}=o;return JSON.stringify(n)}var lm=new Set,cm=new Set;async function l0(){let o=window.AudioContext??window.webkitAudioContext;if(!o)return;let e=new o;try{if(await Promise.race([e.resume(),new Promise(t=>setTimeout(t,300))]),e.state!=="running")return;let n=e.currentTime;for(let[t,i]of[[784,0],[523,.45]]){let r=e.createOscillator(),s=e.createGain();r.frequency.value=t,s.gain.setValueAtTime(1e-4,n+i),s.gain.exponentialRampToValueAtTime(.3,n+i+.02),s.gain.exponentialRampToValueAtTime(1e-4,n+i+.9),r.connect(s).connect(e.destination),r.start(n+i),r.stop(n+i+.95)}await new Promise(t=>setTimeout(t,1300))}finally{e.close().catch(()=>{})}}function c0(o){let e=o?.settings.label_scale;return typeof e=="number"&&Number.isFinite(e)?Math.min(2,Math.max(.5,e)):1}var ja=18,Za=class extends ne{static properties={hass:{attribute:!1},building:{attribute:!1},planId:{attribute:!1},rooms:{attribute:!1,hasChanged:(e,n)=>(e??[]).join(",")!==(n??[]).join(",")},noSave:{attribute:!1},floorId:{attribute:!1},floorGroup:{attribute:!1},adaptiveLabels:{attribute:!1},roomId:{attribute:!1},wallMode:{attribute:!1},explode:{type:Boolean},roofAnimation:{attribute:!1},keepRoof:{attribute:!1},surroundings:{attribute:!1},plain:{attribute:!1},markerMode:{attribute:!1},pinSize:{attribute:!1},markerNames:{attribute:!1},deviceActions:{attribute:!1},heatMode:{attribute:!1},theme:{attribute:!1},themeEvening:{attribute:!1},themeNight:{attribute:!1},styleEntity:{attribute:!1},zoomStyle:{attribute:!1},zoomLate:{attribute:!1},zoomScope:{attribute:!1},_styleOverride:{state:!0},clock:{attribute:!1},_clockTick:{state:!0},accent:{attribute:!1},packs:{attribute:!1},showEnergy:{attribute:!1},flows:{attribute:!1},holograms:{attribute:!1},furnish:{type:Boolean},surfaceGrab:{attribute:!1},furnishTypes:{attribute:!1},trail:{type:Boolean},cameraWall:{attribute:!1},weather:{type:Boolean},sunFx:{attribute:!1},weatherEntityId:{attribute:!1},thermalMode:{attribute:!1},thermalLabelDistances:{attribute:!1},thermalReadOnly:{attribute:!1},_hsHeatSelection:{state:!0},_hsHeatBusy:{state:!0},_hsHeatError:{state:!0},studioWeather:{attribute:!1},studioTransparent:{attribute:!1},studioStartFloor:{attribute:!1},_flash:{state:!0},_proHint:{state:!0},selectedFurniture:{attribute:!1},selectedSet:{attribute:!1},selectedDevice:{attribute:!1},_sky:{state:!0},quality:{attribute:!1},showStats:{type:Boolean},_stats:{state:!0},_error:{state:!0},_energy:{state:!0},_holos:{state:!0},_menuFresh:{state:!0},_rows:{state:!0},_meters:{state:!0},_holoOpen:{state:!0},_wallboxW:{state:!0},_plants:{state:!0},_holoOn:{state:!0},_flows:{state:!0},_holoShow:{state:!0},_swipe:{state:!0},_menu:{state:!0},_through:{state:!0},_camPop:{state:!0},_blend:{state:!0},_wallBig:{state:!0},_find:{state:!0},_walk:{state:!0},walkable:{attribute:!1},pivotMark:{attribute:!1},petsOn:{attribute:!1},ghostOn:{attribute:!1},_central:{state:!0},_sheet:{state:!0},_popup:{state:!0},popupValues:{state:!0},_settingsOpen:{state:!0},_note:{state:!0},_tourStop:{state:!0},_thumbsCompact:{state:!0},_armed:{state:!0},central:{attribute:!1},buttons:{attribute:!1},_thumbs:{state:!0},_cardsQuiet:{state:!0},floorThumbs:{attribute:!1},clean:{attribute:!1},cleanButton:{attribute:!1},roomLabels:{attribute:!1},floorStack:{attribute:!1},panelOpen:{attribute:!1},controlsRight:{attribute:!1},keepView:{attribute:!1},angleLock:{attribute:!1},alerts:{attribute:!1},alertJump:{attribute:!1},director:{attribute:!1},hideRoof:{attribute:!1},voice:{attribute:!1},screen:{attribute:!1},template:{attribute:!1},viewKind:{attribute:!1},voiceArea:{attribute:!1},_voice:{state:!0},_announce:{state:!0},scenes:{attribute:!1},dimmed:{attribute:!1},autoOrbit:{attribute:!1},startView:{attribute:!1},_low:{state:!0},_flyIn:{state:!0},_spotHint:{state:!0},_micProbe:{state:!0},_narrowStage:{state:!0},_alerts:{state:!0},_household:{state:!0},_hhFolded:{state:!0},_binInfo:{state:!0},_gangMenu:{state:!0},householdCard:{attribute:!1},_sceneFired:{state:!0},replay:{attribute:!1},_info:{state:!0}};infoTimer;seenSeek=0;seenT=0;replayTicked=!1;seenFocus=0;unlistenReplay=null;unwatchDiag=null;detecting=!1;syncMs=0;morph=0;clockTimer;thermalPending=new WeakSet;floorHeating=null;floorHeatingPending=!1;flashTimer;cloud=0;sunPathKey="";sunPathCache=null;confirmSet=new Set;trailRows={};trailTimer;menuFreshTimer;holoTimer;holoFolded=new Set;mediaFolded=new Set;moduleFull=new Set(h0());cardPing=null;cardPingTimer;mediaGrace=new Map;mediaGraceTimer;mediaVolume=new Map;mediaIntent=new Map;scene=[];volumeSent=0;holoIds="";holoFetched=0;holoRefetch=null;shownStartView;popSeen=new Set;throughWall=!1;live=null;resizeObs=null;unsubAsk=null;voiceTimer;announceTimer;binInfoTimer;alertSrc=null;alertTimer;seenAlerts=new Set;roomFlash=null;findIndex=null;lastConsumers=[];tourToken=0;tourTimer;tintSig="";thumbTimer;thumbEpoch=0;thumbSig="";thumbsAt=0;popupTimer;noteTimer;lastPersons=[];armTimer;walker=null;pets=null;petsFor=null;petsLoading=!1;ghost=null;ghostLoading=!1;walkKeys=null;walkRoomPts=null;swipeSent=0;swipeFar=0;swipeTimer;viewer=null;starting=!1;shownStates=new Map;shownPacks=-1;openingLinks=null;linkedRegistry;furnitureLinks=new Map;pickups=new Map;dayEvents=[];pickupKey="";householdTimer;binHolos=[];finished=new $i;appliances=new Map;directing=new zo;directorTimer;restTimer;directorSrc=null;directorBack=null;fridgeTimer;sensorTimer;winterTimer;moduleTimer;lastSync=0;heatValues=new Map;watched=[];pictureUrls=new Map;cameraTick=0;cameraTimer;cameraScreens=0;throughFloor=null;constructor(){super(),this.building=null,this.planId=null,this.rooms=null,this.noSave=!1,this.replay=null,this._info=null,this.floorId=null,this.floorGroup=[],this.adaptiveLabels=!1,this.roomId=null,this.wallMode="auto",this.explode=!0,this.keepRoof=!1,this.surroundings=!0,this.plain=!1,this.markerMode="important",this.pinSize="normal",this.heatMode="none",this.theme="neon",this.clock=null,this._clockTick=0,this.accent=null,this.furnish=!1,this.trail=!1,this.weather=!0,this.sunFx=!0,this.weatherEntityId=null,this.studioWeather=!1,this.thermalMode="normal",this.thermalReadOnly=!1,this._hsHeatSelection=null,this._hsHeatBusy=null,this._hsHeatError="",this.studioTransparent=!1,this.studioStartFloor=null,this._flash=!1,this._proHint=null,this.showEnergy=!0,this.flows=null,this.selectedFurniture=null,this.selectedSet=[],this.selectedDevice=null,this._sky=0,this.quality="auto",this.showStats=!1,this._stats=null,this._error=null,this._energy=null,this._holos=[],this._menuFresh=!1,this._rows=null,this._holoOpen=!0,this._wallboxW=null,this._plants=[],this._holoOn=!1,this._swipe=null,this._menu=null,this._through=null,this._wallBig=null,this._blend=.6,this._find=null,this._central=!1,this._sheet=null,this._settingsOpen=!1,this._note=null,this._tourStop=null,this._popup=null,this.popupValues={};try{this._thumbsCompact=localStorage.getItem("homestudio.thumbs_compact")==="1"}catch{this._thumbsCompact=!1}this._armed=null,this.central=!0,this.walkable=!0,this.pivotMark=!1,this.petsOn=!0,this.ghostOn=!0,this._walk=!1,this.buttons=null,this._thumbs=[],this._cardsQuiet=!1,this.floorThumbs=!0,this.clean=!1,this.cleanButton=!1,this.roomLabels=!0,this.floorStack="dim",this._low=!1,this.panelOpen=!1,this.controlsRight=!1,this.keepView=!1,this.angleLock=!1,this._narrowStage=!1,this.alerts=!0,this.alertJump=!1,this.director=!1,this.hideRoof=!1,this.voice=!1,this.screen=null,this.template=null,this.viewKind="panel",this.voiceArea=null,this._voice=null,this._micProbe=hr(),this._alerts=[],this._household=[],this._hhFolded=r0("homestudio.hhFolded"),this._binInfo=null,this._gangMenu=null,this.householdCard=!0,this.scenes=!0,this._sceneFired=null,this.dimmed=!1,this.autoOrbit=!1,this.startView=null,this.cameraWall=!1,this.holograms=null,this._flyIn=null,this._spotHint=null;try{this._flows=localStorage.getItem("homestudio.flows")==="1",this._holoShow=localStorage.getItem("homestudio.holos")!=="0"}catch{this._flows=!1,this._holoShow=!0}}connectedCallback(){super.connectedCallback(),this.listenReplay(),this.unwatchDiag=cc(e=>this.viewer?.setStats(this.showStats||e)),this.hasUpdated&&(this.observeStage(),this.viewer||this.start(),this.watchTrail()),document.addEventListener("visibilitychange",this.onVisible);try{let e=JSON.parse(localStorage.getItem(qa)??"null");this._styleOverride=e&&(e.until===null||e.until>Date.now())&&Ft(e.style)?e:null}catch{this._styleOverride=null}this.watchAsk()}watchAsk(){let e=this.hass;this.unsubAsk||!e?.connection||!this.isConnected||(this.unsubAsk=Or(e,n=>{this.onAsk(n)},n=>{this.onAnnounce(n)},n=>this.onReload(n),n=>this.onStyle(n),this.viewInfo()).catch(()=>Or(e,n=>{this.onAsk(n)},n=>{this.onAnnounce(n)},n=>this.onReload(n),void 0,this.viewInfo())).catch(()=>(this.unsubAsk=null,async()=>{})))}viewInfo(){return{kind:this.viewKind,screen:this.screen,template:this.template,device:Gp(),version:yt,...this.planId&&this.planId!==ue?{plan:this.planId}:{}}}unwatchAsk(){let e=this.unsubAsk;this.unsubAsk=null,e?.then(n=>n()).catch(()=>{})}keepTouch=e=>{e.stopPropagation()};onVisible=()=>{document.hidden||this.holoRefetch?.()};disconnectedCallback(){super.disconnectedCallback(),this.watchWinter(!1),document.removeEventListener("visibilitychange",this.onVisible),this.stopWalk(),this.pets?.dispose(),this.pets=null,this.petsFor=null,this.ghost?.dispose(),this.ghost=null,this.unlistenReplay?.(),this.unlistenReplay=null,this.unwatchDiag?.(),this.unwatchDiag=null,this.unwatchAsk(),clearInterval(this.clockTimer),this.clockTimer=void 0,this.resizeObs?.disconnect(),this.resizeObs=null,clearInterval(this.alertTimer),this.alertTimer=void 0,clearInterval(this.cameraTimer),this.cameraTimer=void 0,this.live=null,clearInterval(this.trailTimer),this.trailTimer=void 0,clearInterval(this.holoTimer),this.holoTimer=void 0,clearInterval(this.householdTimer),this.householdTimer=void 0,clearTimeout(this.fridgeTimer),clearTimeout(this.sensorTimer),this.sensorTimer=void 0,clearTimeout(this.directorTimer),clearTimeout(this.restTimer),clearTimeout(this.voiceTimer),this.directing.clear(),this.pickupKey="",this.holoIds="",this.tintSig="",clearTimeout(this.flashTimer),this.flashTimer=void 0,clearTimeout(this.infoTimer),clearTimeout(this.thumbTimer),this.thumbEpoch++,this.viewer?.dispose(),this.viewer=null}firstUpdated(){this.observeStage(),this.renderRoot.querySelector(".hs3d-stage")?.addEventListener("pointerdown",n=>{this._central&&!n.target?.closest?.(".hs3d-central, .hs3d-central-btn")&&(this._central=!1)}),this._micProbe&&ft().catch(()=>this._micProbe=!1);let e=()=>this.directing.touch(Date.now());this.addEventListener("pointerdown",e,{passive:!0}),this.addEventListener("wheel",e,{passive:!0}),this.renderRoot.addEventListener("wheel",n=>{let t=n;if(!t.target?.closest?.(".hs3d-holo"))return;let i=this.renderRoot.querySelector("canvas");i&&(t.preventDefault(),i.dispatchEvent(new WheelEvent("wheel",t)))},{passive:!1}),this.start()}observeStage(){let e=this.renderRoot.querySelector(".hs3d-stage");!e||this.resizeObs||typeof ResizeObserver!="function"||(this.resizeObs=new ResizeObserver(n=>{let t=(n[0]?.contentRect.width??1e3)<700;t!==this._narrowStage&&(this._narrowStage=t,this.scheduleThumbs())}),this.resizeObs.observe(e))}async start(){if(!(this.starting||this.viewer)){this.starting=!0;try{let e=await Nn();if(!this.isConnected)return;let n=this.renderRoot.querySelector(".hs3d-stage"),t=Date.now();this.viewer=e.createViewer(n,{quality:this.quality,explode:this.explode,safeFx:Fa(ur),onContextLost:()=>Bp(ur,t,Date.now(),document.hidden),onRoomTap:(i,r)=>this.fire("room-tap",{floorId:i,roomId:r}),onFloorTap:i=>this.fire("floor-tap",{floorId:i}),floorInfo:i=>i.rooms.length===1?T(this.hass,"floor_rooms_one"):T(this.hass,"floor_rooms",{n:i.rooms.length}),onBack:()=>this.fire("back",{}),onDeviceTap:(i,r,s)=>this.onDeviceTap(i,r,s),onSceneTap:()=>{this._info=null,this.closeThermalDetails()},onThermalTap:i=>this.onThermalTap(i),groundCanvas:Pp,onDeviceHold:(i,r,s)=>this.onDeviceHold(i,r,s),onRoomDoubleTap:(i,r)=>this.onRoomDoubleTap(i,r),onDeviceSwipe:(i,r,s,a,l)=>this.onDeviceSwipe(i,r,s,a,l),onMorph:i=>{this.morph=i;let r=this.renderRoot.querySelector(".hs3d-zoom-bg");r&&(r.style.opacity=String(i))},onFurnitureSelect:i=>this.fire("furniture-select",{id:i}),onFurnitureMove:(i,r,s)=>this.fire("furniture-move",{id:i,x:r,z:s}),onDeviceSelect:i=>this.fire("device-select",{id:i}),onDeviceMove:(i,r,s)=>this.fire("device-move",{id:i,x:r,z:s}),onStats:i=>{this.showStats&&(this._stats=i),dc(i)},onLevel:i=>{this._low=i,this.replay?.setQuality(this.quality,i)}}),this.viewer.setStudioTransparent(this.studioTransparent),this.viewer.setWallMode(this.wallMode),this.viewer.setKeepView(this.keepView),this.viewer.setAngleLock(this.angleLock),this.viewer.setStyle(this.effectiveStyle()),this.viewer.setZoomStyle(this.zoomDef()),this.viewer.setZoomLate((this.zoomLate??50)/100),this.viewer.setZoomScope(this.zoomScope==="room"?"room":"all"),this.viewer.setAccent(this.accent??null),this.viewer.setFurnishMode(this.furnish),this.viewer.setSurfaceGrab(this.surfaceGrab??null),this.viewer.setFurnishTypes(this.furnishTypes??null),this.viewer.setAnchorCallback((i,r,s,a,l,c)=>this.placeHolo(i,r,s,a,l,c)),this.viewer.setFloorStack(this.floorStack),this.viewer.setStats(this.showStats||Wr()),qt("3d"),this.viewer.setAutoOrbit(this.autoOrbit?.06:0),this.viewer.setRoofAnimation(this.roofAnimation),this.viewer.thermalLabelDistances=this.thermalLabelDistances,this.viewer.setKeepRoof(this.keepRoof),this.viewer.setHideRoof(this.roofHidden),this._low=this.viewer.low,this.viewer.setPacks([...vt()]),this.hass&&ba(this.hass,vt()).then(()=>this.syncDevices(!0)),this.shownPacks=fn(),this.building&&(this.shownStartView=JSON.stringify(this.startViewOf()),this.viewer.setStartView(this.startViewOf(),this.studioStartFloor),this.viewer.setBuilding(this.shownBuilding()),this.maybeFlyIn()),this.scheduleThumbs(),this.syncDevices(!0),this.syncPets(),this.syncGhost(),this.viewer.setAdaptiveLabels(this.adaptiveLabels),this.viewer.setFloor(this.floorId,!1,this.floorGroup),this.roomId&&this.viewer.selectRoom(this.roomId)}catch(e){this._error=/WebGL context/i.test(String(e))?T(this.hass,"error_webgl"):String(e)}finally{this.starting=!1}}}willUpdate(e){e.has("building")&&($c(this.building??null),ah(this.building)),e.has("hass")&&this.hass&&_u(vu(this.hass))}updated(e){if(e.has("hass")&&this.live?.el&&(this.live.el.hass=this.hass),e.has("_menu")&&this._menu&&!e.get("_menu")&&(this._menuFresh=!0,clearTimeout(this.menuFreshTimer),this.menuFreshTimer=setTimeout(()=>this._menuFresh=!1,400)),e.has("_holos")){let l=this._holos.map(c=>c.kind).join(",");if(l!==this.holoShape){this.holoShape=l;for(let c of this.renderRoot.querySelectorAll(".hs3d-holo"))c.hidden=!0;for(let c of this.renderRoot.querySelectorAll(".hs3d-holo-link"))c.toggleAttribute("hidden",!0);this.viewer?.invalidate()}}(e.has("screen")||e.has("template")||e.has("viewKind")||e.has("planId"))&&this.unsubAsk&&this.hasUpdated?(this.unwatchAsk(),this.watchAsk()):e.has("hass")&&this.watchAsk(),this._central&&(e.has("roomId")&&e.get("roomId")!==void 0||e.has("floorId")&&e.get("floorId")!==void 0)&&(this._central=!1);let n=this.viewer;if(!n)return;this._through&&(e.has("roomId")||e.has("floorId"))&&(this.floorId===this.throughFloor?this.throughFloor=null:this._through=null),e.has("_through")&&!this._through&&e.get("_through")&&n.endLook(),this.shownPacks!==fn()&&(this.shownPacks=fn(),n.setPacks([...vt()]),this.hass&&ba(this.hass,vt()).then(()=>this.syncDevices(!0)),this.hass&&this.building&&n.setParked(fa(this.hass,this.building)),this.syncDevices(!0));let t=e.has("building")&&this.building?a0(this.building):this.drawnPlan,i=e.has("building")&&t===this.drawnPlan;if(this.drawnPlan=t,this._hsHeatSelection&&(e.has("building")&&!i||e.has("floorId")||e.has("roomId")||e.has("thermalMode")&&this.thermalMode==="off")&&(this._hsHeatSelection=null),n.setCollectorFace(this._hsHeatSelection?.roofFace),e.has("building")&&this.building&&!i){let l=JSON.stringify(this.startViewOf()),c=this.shownStartView!==void 0&&this.shownStartView!==l;this.shownStartView=l,n.setStartView(this.startViewOf(),this.studioStartFloor),n.setBuilding(this.shownBuilding()),c&&this.atStart()&&n.resetView(),this.maybeFlyIn()}else(e.has("plain")&&e.get("plain")!==void 0||e.has("rooms")&&e.get("rooms")!==void 0||e.has("surroundings")&&e.get("surroundings")!==void 0)&&this.building?(n.setBuilding(this.shownBuilding()),e.has("rooms")&&(this.syncDevices(!0),n.resetView())):e.has("hass")&&this.building&&ma(this.hass,this.building)!==this.shownSig&&(n.setBuilding(this.shownBuilding()),this.syncDevices(!0));(e.has("building")||e.has("packs")||e.has("petsOn"))&&this.syncPets(),(e.has("building")||e.has("packs")||e.has("ghostOn"))&&this.syncGhost(),e.has("studioTransparent")&&n.setStudioTransparent(this.studioTransparent),e.has("thermalMode")&&this.syncDevices(!0),(e.has("startView")&&e.get("startView")!==void 0||e.has("studioStartFloor"))&&(n.setStartView(this.startViewOf(),this.studioStartFloor),(this.atStart()||this.studioStartFloor===this.floorId)&&n.resetView()),(e.has("building")||e.has("theme")||e.has("floorThumbs")||e.has("packs"))&&this.scheduleThumbs();let r=["building","markerMode","heatMode","flows","alerts","dimmed"].some(l=>e.has(l))||this.markerMode==="room"&&e.has("roomId"),s=this.replayTicked&&!!this.replay;this.replayTicked=!1,(r||e.has("hass")||s)&&this.syncDevices(r,s&&(this.trail||this.detecting)),(e.has("hass")||e.has("director"))&&this.direct(),e.has("autoOrbit")&&n.setAutoOrbit(this.autoOrbit?.06:0),(e.has("_thumbs")||e.has("_narrowStage"))&&n.setLabelInset(this._thumbs.length?this.narrowThumbs?136:184:0),(e.has("clean")||e.has("_narrowStage"))&&this.scheduleThumbs(),e.has("adaptiveLabels")&&n.setAdaptiveLabels(this.adaptiveLabels),(e.has("floorId")||e.has("floorGroup")&&JSON.stringify(e.get("floorGroup"))!==JSON.stringify(this.floorGroup))&&n.setFloor(this.floorId,!0,this.floorGroup),e.has("roomId")&&(this.roomId||e.get("roomId"))&&n.selectRoom(this.roomId),e.has("wallMode")&&n.setWallMode(this.wallMode),e.has("keepView")&&n.setKeepView(this.keepView),e.has("angleLock")&&n.setAngleLock(this.angleLock),e.has("explode")&&n.setExplode(this.explode),e.has("roofAnimation")&&n.setRoofAnimation(this.roofAnimation),e.has("thermalLabelDistances")&&(n.thermalLabelDistances=this.thermalLabelDistances,n.invalidate()),e.has("keepRoof")&&n.setKeepRoof(this.keepRoof),(e.has("roofAnimation")||e.has("hideRoof")||e.has("rooms"))&&n.setHideRoof(this.roofHidden),e.has("floorStack")&&n.setFloorStack(this.floorStack),["theme","themeEvening","themeNight"].some(l=>e.has(l)&&e.get(l)!==void 0)&&this._styleOverride&&this.setStyleOverride("reset",null),(e.has("theme")||e.has("themeEvening")||e.has("themeNight")||e.has("styleEntity")||e.has("_styleOverride")||e.has("building"))&&n.setStyle(this.effectiveStyle()),(e.has("zoomStyle")||e.has("building"))&&n.setZoomStyle(this.zoomDef()),e.has("zoomLate")&&n.setZoomLate((this.zoomLate??50)/100),e.has("zoomScope")&&n.setZoomScope(this.zoomScope==="room"?"room":"all"),e.has("accent")&&n.setAccent(this.accent??null),e.has("surfaceGrab")&&n.setSurfaceGrab(this.surfaceGrab??null),e.has("furnishTypes")&&n.setFurnishTypes(this.furnishTypes??null),e.has("furnish")&&(n.setFurnishMode(this.furnish),this.syncDevices(!0)),e.has("selectedFurniture")&&n.selectFurniture(this.selectedFurniture),e.has("selectedSet")&&n.selectFurnitureSet(this.selectedSet??[]),e.has("selectedDevice")&&n.setSelectedDevice(this.selectedDevice),(e.has("trail")||e.has("replay"))&&this.watchTrail(),e.has("replay")&&(this.listenReplay(),this.replay||(this._info=null)),(e.has("weather")||e.has("weatherEntityId")||e.has("studioWeather"))&&this.syncDevices(!0),e.has("quality")&&e.get("quality")!==void 0&&(n.setQuality(this.quality),this._low=n.low,this.replay?.setQuality(this.quality,n.low)),e.has("showStats")&&n.setStats(this.showStats||Wr()),e.has("building")&&(this.findIndex=null)}watchWinter(e){e&&!this.winterTimer?this.winterTimer=setInterval(()=>this.syncDevices(!1,!0),6e4):!e&&this.winterTimer&&(clearInterval(this.winterTimer),this.winterTimer=void 0)}syncThermal(e,n,t){if(e.setThermalMode(this.thermalMode),e.thermalHooks){e.thermalHooks.update(t,this.thermalMode);return}!xp(n)||this.thermalMode==="off"||this.thermalPending.has(e)||(this.thermalPending.add(e),Sp(e).then(i=>{this.viewer!==e||!this.isConnected||(e.thermalHooks=i,i.sync(),i.update(this.hass?.states??{},this.thermalMode))}).catch(i=>console.error("HomeStudio: W\xE4rmedarstellung konnte nicht geladen werden",i)).finally(()=>this.thermalPending.delete(e)))}syncDevices(e,n=!1){let t=this.viewer,i=this.conditioned();if(!t||!i||!this.hass)return;let r=this.hass;if(e||!this.openingLinks||this.linkedRegistry!==r.entities){this.openingLinks=co(r,i.floors),this.furnitureLinks=Jt(r,i.floors),this.linkedRegistry=r.entities,this.findIndex=null,this.alertSrc=this.alerts?wo(r,i,this.weatherEntityId):null,this.watchHousehold(r,i),this.watched=Ha(r,i,{openings:this.openingLinks,furniture:this.furnitureLinks,heat:this.heatMode!=="none"||this.roomLabels,warnings:this.alertSrc?Zs(this.alertSrc):[],weatherEntityId:this.weatherEntityId}),this.watched=[...new Set([...this.watched,...kp(i),...ia(i)])],dn()&&(this.watched=[...new Set([...this.watched,...hp(this.sceneHost(r,i))])]);let M=this.styleEntity||i.settings.style_entity;if(M&&!this.watched.includes(M)&&(this.watched=[...this.watched,M]),this.studioWeather){let R=[Oe(r,this.weatherEntityId??i.settings.weather_entity),i.settings.rain_entity,"sun.sun"].filter(W=>!!W);this.watched=[...new Set([...this.watched,...R])]}if(K("fun_winter")){let R=[Ht(i).roof_entity,Oe(r,this.weatherEntityId??i.settings.weather_entity),"sun.sun"].filter(W=>!!W);this.watched=[...new Set([...this.watched,...R])]}e=!0}let s=e||n,a=!s;if(!s){for(let M of this.watched)if(this.shownStates.get(M)!==r.states[M]&&(s=!0,!M.startsWith("sensor."))){a=!1;break}}let l=!!this.replay&&this.replay.seek!==this.seenSeek;if(this.seenSeek=this.replay?.seek??0,this.seenT=this.replay?.t??0,!s)return;if(!e&&!this.replay&&t.cameraBusy()){this.sensorTimer??=setTimeout(()=>{this.sensorTimer=void 0,this.syncDevices(!1)},Op);return}if(a&&this._low&&!this.replay){let M=Lp(performance.now()-this.lastSync);if(M>0){this.sensorTimer??=setTimeout(()=>{this.sensorTimer=void 0,this.syncDevices(!1)},M);return}}this.lastSync=performance.now();let c=this.showStats?performance.now():0;this.shownStates=new Map(this.watched.map(M=>[M,r.states[M]])),this.scene=dn()?lp(this.sceneHost(r,i)):[];let d=Ph(r,i),u=rh(r,i),h=this.furnitureMarkers(r,i,new Set(u.map(M=>M.id)),new Set(d.map(M=>M.powerEntity)));d.push(...h.consumers),this.lastConsumers=d;let p=Ih(r,i,d,Hn(i,M=>this.furnitureLinks?.get(M.id)?.power??null)),b=new Map(d.filter(M=>M.id!==M.powerEntity).map(M=>[M.id,M.power]));this.confirmSet=yn(r,i.floors);let f=this.trail?this.trailNow(r,i):[],m=K("camera_cockpit")&&!this.dimmed?this.detectionPins(r,u):[];this.detecting=m.length>0;let w=K("energy_pro"),S=new Set(K("auto_pro")?i.floors.flatMap(M=>M.furniture.filter(R=>R.type==="parking"&&R.car&&Ln(r,R)).map(R=>R.id)):[]),x=new Set;for(let M of i.floors)for(let R of M.rooms){let W=R.climate?.temperature;W&&W!=="none"&&x.add(W)}t.setDevices([...[...u,...h.markers,...this.lockMarkers(r,i)].map(M=>{let R=M.show==="no_power"||"energyDevice"in M&&M.energyDevice||"standby"in M&&M.standby?null:b.get(M.id)??null,W={...M,power:R,powerText:R===null?void 0:le(r,R),effect:this.dimmed?!1:M.effect},J=M.ownName&&(M.showName||this.markerNames)?M.ownName:"",L=this.cardsOn()&&(K("sound")&&this.mediaCardUp(r,M.id)||K("auto_pro")&&!!M.furnitureId&&S.has(M.furnitureId));return{...W,temperature:id(r,M.id,M.roomId,x),pin:this.showPin(W)&&!L,full:M.show==="always"||M.full===!0,caption:J}}),...(w&&(this.flows??this._flows)&&!this.dimmed&&p.grid!==null?[this.gridPin(r,i,p.grid)]:[]).filter(M=>!!M),...m,...f.map((M,R)=>({id:`trail:${R}`,floorId:M.floorId,roomId:null,x:M.x,z:M.z,y:.3+.4*f.slice(0,R).filter(W=>W.entity===M.entity).length,icon:ip,name:G(r,M.entity),text:ir(r,M.time),active:!1,unavailable:!1,glow:null,pin:!0})),...this.moduleMarkers(i)]);for(let M of this.scene)M.kind==="marker"&&M.card&&M.furnitureId&&!h.targets.has(M.furnitureId)&&h.targets.set(M.furnitureId,`module:${M.id}`);t.setTrail(f,this.replay?this.robotPaths(r,i):[]),t.setPickTargets(h.targets,this.openingTargets()),t.setScreens(h.screens),t.setFridgeDoors(ms(r,i.floors)),t.setAwnings(_d(r,i.floors,this.furnitureLinks)),t.setProjections(this.projectedCameras(r,i)),t.setRobots(this.robotInfos(r,i));let _=new Map;for(let M of i.settings.roof?.windows??[])_.set(M.id,am(r,M));t.setRoofWindows(_),t.setParked(fa(r,i));let v=new Map(i.floors.flatMap(M=>M.openings.map(R=>[R.id,R.type]))),k=new Map([...this.openingLinks].map(([M,R])=>[M,dt(r,R,v.get(M))]));t.setOpeningStates(k,l);let P=this.alertSrc?Ti(r,i,this.alertSrc,this.openingLinks):[],I=this.alerts&&dn()?up(this.sceneHost(r,i)).map(M=>({kind:M.kind,entity:M.entity,roomId:M.roomId,floorId:M.floorId,text:M.text,color:M.color,quiet:!M.roomId})):[];this.setAlerts([...P,...I]),clearTimeout(this.fridgeTimer);let z=K("household")&&!this.replay?Cu(i.floors.flatMap(M=>M.furniture),r):null;z!==null&&(this.fridgeTimer=setTimeout(()=>this.syncDevices(!0),z+500));let A=[...u,...h.markers].map(M=>`${M.id}:${M.glow?`${M.glow.level.toFixed(1)}/${M.glow.color.map(R=>R.toFixed(1)).join("/")}`:0}`).join(";")+"|"+[...k].map(([M,R])=>`${M}:${R.open}:${R.cover===null?"-":R.cover.toFixed(1)}`).join(";");if(A!==this.thumbSig){let M=this.thumbSig==="";this.thumbSig=A,M||this.scheduleThumbs(1500)}let C=i.floors.flatMap(M=>M.furniture.filter(R=>R.type==="home_battery").map(R=>({floorId:M.id,x:R.x,z:R.z})))[0]??(i.energy.battery?i.floors.flatMap(M=>M.placements.filter(R=>R.entity_id===i.energy.battery).map(R=>({floorId:M.id,x:R.x,z:R.z})))[0]:null),$=w?Dh(r,i,p.solar):null,E=i.settings.roof.hologram??Ye,H=[...i.settings.roof.solar??[]].sort((M,R)=>R.rows*R.cols-M.rows*M.cols),F=i.settings.roof.strings??[],N=M=>(M.string?F.find(R=>R.id===M.string)?.inverter:null)??null,O=E.plant_floor?"all":"house",B=(M,R,W,J)=>{let L=nn(i,M);if(!L)return null;let[X,ce]=Mt(L,M),de=M.u+X/2+R,be=M.v+ce/2+W,qe=[L.o[0]+L.eu[0]*de+L.es[0]*be,L.o[1]+L.eu[1]*de+L.es[1]*be,L.o[2]+L.eu[2]*de+L.es[2]*be],pe=L.wall?.floorId??(L.unbounded?i.floors.find(Pe=>Pe.elevation===Math.min(...i.floors.map(pn=>pn.elevation)))?.id??i.floors[0].id:[...i.floors].sort((Pe,pn)=>pn.elevation-Pe.elevation)[0].id);return{p:[qe[0]+L.n[0]*.05,qe[1]+L.n[1]*.05,qe[2]+L.n[2]*.05],n:[L.n[0],L.n[1],L.n[2]],floorId:pe,size:J,roof:!L.wall&&!L.unbounded?L.key:!1,views:O}},D=[],Y=[],j=p.grid!==null||p.battery!==null||p.solar!==null,ae=E.place==="free"&&Number.isFinite(E.x)&&Number.isFinite(E.z),se=w&&p.solar!==null&&!ae?H.find(M=>M.id===E.field)??H[0]:void 0,fe=se?N(se):null,Ee=!!se&&!!fe&&!H.some(M=>M.id!==se.id&&N(M)===fe)&&E.right===0&&E.up===0,Lt=(()=>{if(!Ee||!se)return 0;let M=nn(i,se);return M?Mt(M,se)[0]/2+1.2:0})(),gt=se?B(se,E.right+Lt,E.up,E.size):null,bt=this.devicePowers(r,i),Ot=i.energy.solar?[i.energy.solar]:Hn(i,M=>this.furnitureLinks?.get(M.id)?.power??null).solar,Nt=Ot.map(M=>he(r.states[M])).filter(M=>M!==null),yr=(i.settings.roof.strings??[]).flatMap(M=>M.entity&&M.entity!=="none"?[M.entity]:[]),xr=qi(Nt.length?Nt.reduce((M,R)=>M+R,0):null,ji(r,i))!==(Nt.length?Nt.reduce((M,R)=>M+R,0):null),nt=w&&p.solar!==null?xr?yr:Ot:[];if(gt)D.push(gt),Y.push({kind:"main",name:T(r,"holo_title"),w:null,dayIds:nt,battery:null});else if(w&&j&&ae){let M=0,R=0,W=0,J=1/0,L=i.floors[0];for(let be of i.floors){be.rooms.length&&(J=Math.min(J,be.elevation)),be.rooms.length&&(!L.rooms.length||be.elevation+be.height>L.elevation+L.height)&&(L=be);for(let qe of be.rooms)for(let[pe,Pe]of qe.points)M+=pe,R+=Pe,W++}W&&(M/=W,R/=W);let X=E.x-M,ce=E.z-R,de=Math.hypot(X,ce);D.push({p:[E.x,(Number.isFinite(J)?J:0)+(E.height??3),E.z],n:de>.01?[X/de,0,ce/de]:[1,0,0],floorId:L.id,size:E.size,roof:!1,views:O}),Y.push({kind:"main",name:T(r,"holo_title"),w:null,dayIds:nt,battery:null})}else if(w&&j&&i.floors.some(M=>M.rooms.length)){let M=-1/0,R=1/0,W=-1/0,J=0,L=i.floors[0];for(let X of i.floors){for(let ce of X.rooms)for(let[de,be]of ce.points)M=Math.max(M,de),R=Math.min(R,be),W=Math.max(W,be);X.rooms.length&&X.elevation+X.height>J&&(J=X.elevation+X.height,L=X)}D.push({p:[M+.6,J+.4,(R+W)/2],n:[1,0,0],floorId:L.id,size:E.size,roof:!1,views:O}),Y.push({kind:"main",name:T(r,"holo_title"),w:null,dayIds:nt,battery:null})}if(w&&p.solar!==null){let M=new Set;for(let R of i.floors)for(let W of R.furniture.filter(J=>J.type==="inverter")){if(W.plant_card===!1||M.has(W.id))continue;M.add(W.id);let J=H.filter(pe=>N(pe)===W.id),L=(se&&W.id===fe?J.find(pe=>pe.id!==se.id):null)??J[0],X=this.furnitureLinks?.get(W.id)?.power??null,ce=L?B(L,W.plant_right??0,W.plant_up??0,E.size*.85):null,de=ji(r,i,W.id);if(!ce||!X&&de===null)continue;let be=R.furniture.filter(pe=>pe.type==="home_battery").sort((pe,Pe)=>Math.hypot(pe.x-W.x,pe.z-W.z)-Math.hypot(Pe.x-W.x,Pe.z-W.z))[0],qe=be?.soc&&be.soc!=="none"?Number(r.states[be.soc]?.state):NaN;D.push(ce),Y.push({kind:"plant",name:W.name||Se(r,W.type),w:Math.max(0,qi(X?he(r.states[X]):null,de)??0),dayIds:X?[X]:[],battery:be?{soc:Number.isFinite(qe)?qe:null,w:bt.get(be.id)??null}:null})}}let q=E.device_house===!1?"floor":"all";if(w)for(let M of i.floors){for(let R of M.furniture){if(!R.holo)continue;let W=this.furnitureLinks?.get(R.id)?.power??null,J=d.find(X=>X.id===R.id);if(!W&&!J)continue;let L=M.elevation+me(M,R)+R.h;D.push({p:[R.x,L+.1,R.z],n:[0,1,0],floorId:M.id,size:E.size*.7,roof:!1,views:q,room:Ro(M,R.x,R.z)}),Y.push({kind:"device",name:R.name||Se(r,R.type),w:J?.power??(W?he(r.states[W]):null),dayIds:W?[W]:[],battery:null})}for(let R of M.placements){if(!R.holo)continue;let W=Mo(r,R.entity_id);if(!W)continue;let J=M.elevation+(R.y??.4)+.2;D.push({p:[R.x,J,R.z],n:[0,1,0],floorId:M.id,size:E.size*.7,roof:!1,views:q,room:Ro(M,R.x,R.z)}),Y.push({kind:"device",name:R.name||G(r,R.entity_id),w:he(r.states[W]),dayIds:[W],battery:null})}}let ee=[];if(K("sound")){let M=new Set,R=(i.settings.roof.hologram??Ye).size,W=(L,X,ce,de,be,qe)=>{let pe=r.states[X];if(!pe||V(X)!=="media")return;if(M.has(X)){let Wt=ee.find(Pr=>Pr.id===X);Wt&&ee.push({...Wt,id:`${X}#${ee.filter(Pr=>Pr.id.startsWith(`${X}#`)).length+2}`,floorId:L.id,x:ce,z:de,members:[X]});return}M.add(X);let Pe=this.ro?void 0:this.mediaGrace.get(X),pn=[pe.attributes.media_title,pe.attributes.app_name,pe.attributes.source].find(Wt=>typeof Wt=="string"&&!!Wt.trim())??"";if(!(!Q(pe)&&(pe.state==="playing"||pe.state==="paused"&&!!pn&&this.pausedRecently(pe)||pe.state==="on"&&!!pe.attributes.source))){Pe&&Pe.until>Date.now()?(ee.push({...Pe.source,playing:!1,level:0}),D.push(Pe.anchor),Y.push({...Pe.card,media:{...Pe.card.media,playing:!1}}),clearTimeout(this.mediaGraceTimer),this.mediaGraceTimer=setTimeout(()=>this.syncDevices(!0),Math.max(500,Pe.until-Date.now()+100))):Q(pe)||(this.mediaGrace.delete(X),ee.push({id:X,floorId:L.id,x:ce,z:de,level:0,playing:!1,members:[]}));return}let Mr=pe.state==="playing",Ze=pe.attributes,wl=typeof Ze.volume_level=="number"?Math.min(1,Math.max(0,Ze.volume_level)):.5,Xm=Array.isArray(Ze.group_members)?Ze.group_members.filter(Wt=>Wt!==X):[];ee.push({id:X,floorId:L.id,x:ce,z:de,level:Mr?.3+.7*wl:0,playing:Mr,members:Xm});let Jm=pn||T(r,"holo_media_playing"),yl={p:[ce,L.elevation+be+.12,de],n:[0,1,0],floorId:L.id,size:R*.7,roof:!1,views:"all",room:Ro(L,ce,de)},xl={kind:"media",name:qe,w:null,dayIds:[],battery:null,media:{id:X,title:Jm,artist:typeof Ze.media_artist=="string"?Ze.media_artist:typeof Ze.media_album_name=="string"?Ze.media_album_name:"",picture:typeof Ze.entity_picture=="string"?Ze.entity_picture:null,volume:Math.round(wl*100),playing:Mr}};D.push(yl),Y.push(xl),this.ro||this.mediaGrace.set(X,{until:Date.now()+45e3,card:xl,source:ee[ee.length-1],anchor:yl})},J=(L,X)=>{for(let ce of L.furniture){if((ce.entity!=null&&ce.entity!=="none")!==X)continue;let de=this.furnitureLinks?.get(ce.id)?.entity;de&&W(L,de,ce.x,ce.z,me(L,ce)+ce.h,ce.name||Se(r,ce.type))}};for(let L of i.floors)J(L,!0);for(let L of i.floors)for(let X of L.placements)W(L,X.entity_id,X.x,X.z,X.y??1.1,X.name||G(r,X.entity_id));for(let L of i.floors)J(L,!1)}if(K("auto_pro")){let M=(i.settings.roof.hologram??Ye).size;for(let R of i.floors)for(let W of R.furniture){if(W.type!=="parking"||!W.car)continue;let J=Ln(r,W);if(!J)continue;let L=ho(r,W);if(L.soc===null&&L.range===null&&L.locked===null&&L.climateOn===null)continue;let X=ep(W,J),ce=me(R,W)+(X?.h??1.6);D.push({p:[W.x,R.elevation+ce+.25,W.z],n:[0,1,0],floorId:R.id,size:M*.7,roof:!1,views:"all"});let de=L.entities;Y.push({kind:"car",name:W.name||Se(r,J),w:null,dayIds:[],battery:null,car:{spot:W.id,soc:L.soc,range:L.range,rangeUnit:L.rangeUnit,chargingW:L.chargingW,charging:L.charging,locked:L.locked,climateOn:L.climateOn,lock:de.lock,climate:de.climate,charge:de.charging&&/^(switch|input_boolean)\./.test(de.charging)?de.charging:null}})}}let ge=this.scene.filter(M=>M.kind==="water").map(M=>({...M,level:this.dimmed?M.level*.4:M.level}));if(t.setPools(ge),dn()){let M=(i.settings.roof.hologram??Ye).size;for(let R of dp(this.sceneHost(r,i))){let W=i.floors.find(L=>L.id===R.anchor.floorId);if(!W)continue;let J=null;if(R.anchor.areaId){let L=W.outdoor.find(be=>be.id===R.anchor.areaId);if(!L||L.points.length<3)continue;let[X,ce]=ze(L.points),de=L.type==="pool"?gn(W,L):lt(W,X,ce);J=[X,W.elevation+Math.max(de,0)+(L.above?.6:1.1),ce]}else if(R.anchor.furnitureId){let L=W.furniture.find(X=>X.id===R.anchor.furnitureId);if(!L)continue;J=[L.x,W.elevation+me(W,L)+L.h+.25,L.z]}J&&(D.push({p:J,n:[0,1,0],floorId:W.id,size:M*.7,roof:!1,views:"all"}),Y.push({kind:"module",name:R.title,w:null,dayIds:[],battery:null,module:R}))}for(let R of this.scene){if(R.kind!=="tag")continue;let W=i.floors.find(J=>J.id===R.floorId);W&&(D.push({p:[R.at[0],W.elevation+R.at[1],R.at[2]],n:[0,1,0],floorId:W.id,size:M*.75,roof:!1,views:R.views??"all"}),Y.push({kind:"bin",name:R.sub??"",w:null,dayIds:[],battery:null,bin:{lines:[{color:R.color??"#37e0ff",when:R.text,name:R.sub??"",soon:!0,out:!1}],soon:!0,icon:null},tag:!0}))}}if(K("household")){let M=(i.settings.roof.hologram??Ye).size;for(let R of Mu(this.binHolos)){let W=i.floors.find(L=>L.id===R.floorId);if(!W)continue;D.push({p:[R.x,W.elevation+R.y+.04,R.z],n:[0,1,0],floorId:R.floorId,size:M*.75,roof:!1,views:"all",room:Ro(W,R.x,R.z)});let J=R.lines.map(L=>({color:L.color,when:L.when,name:L.name,soon:!!L.soon&&!L.out,out:!!L.out}));Y.push({kind:"bin",name:R.lines.map(L=>L.name).join(", "),w:null,dayIds:[],battery:null,bin:{lines:J,soon:J.some(L=>L.soon),icon:R.lines.length===1?R.lines[0].icon??null:null}})}}t.setSound(ee);let je=this._walk?this.walkRoomPts:null,ot=D.map(M=>!this._walk||!!je&&U([M.p[0],M.p[2]],je)),Ho=Y.filter((M,R)=>ot[R]);t.setAnchors(D.filter((M,R)=>ot[R])),JSON.stringify(Ho)!==JSON.stringify(this._holos)&&(this._holos=Ho),t.setSolarLevels($&&!this.dimmed?Ch(i,$):new Map);let Un=!w||!(this.flows??this._flows)||this.dimmed?[]:Eh({building:i,consumers:d,summary:p,battery:C??null,fieldPower:$,devicePower:this.devicePowers(r,i)}).map(M=>({floorId:M.floorId,a:M.a,b:M.b,dist:M.dist,power:uh(M.power,i.energy.flow_min_watts),color:Lh(M.kind,p)})),Co=this.poolPipes(i),kr=this.scene.filter(M=>M.kind==="line"),it=K("fun_winter")&&!this.replay;t.setRoofLights(it&&Gh(r,i)?Ht(i).roof_color?"color":"warm":"off",Ht(i).roof_outline!==!1);let hl=it?Oe(r,this.weatherEntityId??i.settings.weather_entity):null,pl=it?Yh(r,i,hl):0;it&&Ht(i).snow!==!1&&Zh(r,hl).then(M=>{M&&this.viewer&&this.syncDevices(!0)}),t.setRoofSnow(pl),t.setFirework(it&&Xh(i)),this.watchWinter(it),t.setFlows(this.dimmed?Un:[...Un,...Co.flows,...bp(kr),...i.energy.ventilation_flows?ph(i.floors,r.states,this.roomId):[]]),t.setPipes(Co.tubes),this.syncThermal(t,i,r.states),!this.floorHeating&&!this.floorHeatingPending&&this.thermalMode!=="off"&&ia(i).length&&(this.floorHeatingPending=!0,dh().then(M=>{this.floorHeating=M,this.isConnected&&this.syncDevices(!0)}).catch(M=>console.error("HomeStudio: Heizkreise konnten nicht geladen werden",M)).finally(()=>this.floorHeatingPending=!1)),t.setPatches([...this.floorHeating?.heatingPatches(i,r.states,this.thermalMode,this.dimmed)??[],...this.scene.filter(M=>M.kind==="patch").map(M=>({floorId:M.floorId,points:M.points,y:M.y,color:M.color,opacity:this.dimmed?M.opacity*.4:M.opacity,...M.glow?{glow:!0}:{}})),...Qh(i,pl)]);let Sr=[],$r=mt("locate")&&Hi(i)?[...Sr,...Ci(r,i,new Set(Sr.map(M=>M.id)))]:Sr;t.setPersonLook(Js(i)==="pin"?"pin":"figure"),t.setPersons([...$r,...this.moduleFigures(i)]),this.lastPersons=$r.map(M=>({id:M.id,floorId:M.floorId,roomId:M.roomId}));let ml=oh(r,i,this.openingLinks,$r);t.setFloorInfo(new Map([...ml].map(([M,R])=>[M,this.clean&&this._narrowStage?"":ih(r,R)]))),this.fire("status-change",{counts:ml});let Do=r.states["sun.sun"]?.attributes,Lo=typeof Do?.elevation=="number"?Do.elevation:null;t.setSun(this.sunFx!==!1&&Lo!==null&&typeof Do?.azimuth=="number"?{elevation:Lo,azimuth:Do.azimuth}:null);let Oo=M=>T(r,M).charAt(0).toUpperCase();t.setSunPath(this.sunFx===!1?null:this.sunPathToday(r),[Oo("compass_n"),Oo("compass_e"),Oo("compass_s"),Oo("compass_w")],jn(r)),t.setStyle(this.effectiveStyle());let fl=this.weather&&!this.dimmed&&(this.studioWeather||K("weather"))?au(r,Oe(r,this.weatherEntityId??i.settings.weather_entity),i.settings.rain_entity):null,Gn=fl?lu(fl,this.studioWeather?["rain","snow","fog","clouds","lightning","sky"]:i.settings.weather_effects):null;this.cloud=Gn?.cloud??0,this._sky=(Lo===null?0:Math.min(1,Math.max(0,(Lo+4)/16)))*(1-.45*this.cloud);let Qm=Gn?Gn.sky:(i.settings.weather_effects??["sky"]).includes("sky");t.setWeather(this.weather&&!this.dimmed&&K("weather")?{...Gn??{rain:0,snow:0,fog:0,cloud:0,wind:0},sky:this.skyColor(),disc:Qm}:null),this.watchLightning(!!Gn?.lightning),this.applyTint();let gl=p.grid!==null||p.solar!==null||p.battery!==null||p.tariff!==null?p:null;JSON.stringify(gl)!==JSON.stringify(this._energy)&&(this._energy=gl);let bl=d.some(M=>M.wallbox)?d.filter(M=>M.wallbox).reduce((M,R)=>M+R.power,0):null,_l=i.floors.flatMap(M=>M.furniture.filter(R=>R.type==="inverter")).map(M=>{let R=this.furnitureLinks?.get(M.id)?.power,W=R?he(r.states[R]):null;return W===null?null:{name:M.name||Se(r,M.type),w:Math.max(0,W)}}).filter(M=>!!M);JSON.stringify(_l)!==JSON.stringify(this._plants)&&(this._plants=_l),bl!==this._wallboxW&&(this._wallboxW=bl),this.watchSolarDay([...new Set(Y.flatMap(M=>M.dayIds))]);let vl=K("energy_pro");this.watchMeters(vl?i.energy.gas??null:null,vl?i.energy.water??null:null),c&&(this.syncMs=this.syncMs*.8+(performance.now()-c)*.2)}listenReplay(){this.unlistenReplay?.(),this.unlistenReplay=null;let e=this.replay;!e||!this.isConnected||(this.seenT=e.t,this.seenFocus=e.focusSeq,this.unlistenReplay=e.listen(()=>{this.replay===e&&(e.focusSeq!==this.seenFocus&&(this.seenFocus=e.focusSeq,e.focus&&this.showEntity(e.focus)),!(e.t===this.seenT&&e.seek===this.seenSeek)&&(e.pulses.length&&this.viewer?.flashDevices(e.pulses),this.seenT=e.t,!(e.seek===this.seenSeek&&!this.trail&&!this.detecting&&!this._holos.length)&&(this.replayTicked=!0,this.requestUpdate())))}))}nowInput(){let e=this.hass,n=this.building;if(!e||!n||!this.openingLinks)return null;let t=new Map(this.lastPersons.map(a=>[a.id,a])),i=new Map(n.floors.flatMap(a=>re(a).map(l=>[l.id,l.name]))),r=Object.values(e.states).filter(a=>a.entity_id.startsWith("person.")).map(a=>{let l=t.get(a.entity_id);return{name:G(e,a.entity_id),home:a.state==="home",room:l?i.get(l.roomId)??null:null,floorId:l?.floorId??null,roomId:l?.roomId??null}}),s=Object.values(e.states).find(a=>a.entity_id.startsWith("person.")&&!!e.user?.id&&a.attributes.user_id===e.user.id);return{alerts:this._alerts.map(a=>({text:Et(e,n,a),entity:a.entity,floorId:a.floorId,roomId:a.roomId})),openings:this.spokenOpenings(e,n),unlocked:this.lockMarkers(e,n).filter(a=>a.active).map(a=>({name:G(e,a.id),entity:a.id,floorId:a.floorId,roomId:a.roomId})),people:r,household:this._household.map(a=>({text:a.text,entity:a.entity,hot:!!a.hot})),lights:Pt(e,n,null).map(a=>({room:a.name,count:a.lightsOn.length,on:a.lightsOn,floorId:a.floorId,roomId:a.roomId})),energy:this._energy?{consumption:this._energy.consumption,solar:this._energy.solar,grid:this._energy.grid,soc:this._energy.soc}:null,cars:this.spokenCars(e,n).map(a=>({name:a.name,present:a.present,charging:a.charging,soc:a.soc,floorId:a.floorId})),away:!!s&&s.state!=="home"}}quietCards(e){this._cardsQuiet=e}showNow(e){let n=this.building,t=e.opening&&n?this.openingSpot(n,e.opening):null;if(t){(this.floorId!==t.floorId||this.roomId)&&this.fire("floor-tap",{floorId:t.floorId}),setTimeout(()=>this.viewer?.focus(t.floorId,t.x,t.z,t.y,e.entity??null,{radius:4.6,phi:1,theta:t.theta}),120);return}if(e.entity){let i=this.floorId;if(this.showEntity(e.entity),this.findIndex?.some(r=>r.entity===e.entity)||this.floorId!==i)return}e.floorId&&this.jumpTo({kind:"now",entity:e.entity??"",floorId:e.floorId,roomId:e.roomId??null})}showEntity(e){let n=this.hass,t=this.building;if(!n||!t)return;let i=(this.findIndex??=On(n,t)).find(s=>s.entity===e);if(i){this.goTo(i);return}let r=He(n,e);for(let s of t.floors){let a=s.openings.find(u=>{let h=this.openingLinks?.get(u.id);return!!h&&[h.contact,h.tilt,h.contact2,h.tilt2,h.cover].includes(e)}),l=s.rooms.find(u=>u.points.length>=3&&(a?u.id===a.room_id:!!r&&u.area_id===r));if(!l)continue;let[c,d]=ze(l.points);this.goTo({kind:"device",name:l.name,where:"",floorId:s.id,roomId:l.id,entity:e,icon:null,x:c,z:d,y:1});return}}now(){return this.replay?.t??Date.now()}get ro(){return!!this.replay}historyEntities(){let e=this.building,n=this.hass;if(!e||!n)return{entities:[],openings:[],furniture:[],low:this._low};let t=!this.openingLinks||this.linkedRegistry!==n.entities,i=t?co(n,e.floors):this.openingLinks,r=t?Jt(n,e.floors):this.furnitureLinks,s=Zs(wo(n,e,this.weatherEntityId)),a=Ha(n,e,{openings:i,furniture:r,heat:!0,warnings:s,weatherEntityId:this.weatherEntityId}),l=K("auto_pro")?e.floors.flatMap(c=>c.furniture.filter(d=>d.type==="parking").flatMap(d=>[typeof d.entity=="string"?d.entity:null,d.car?hi(n,d).tracker:null]).filter(d=>!!d&&d.startsWith("device_tracker."))):[];return{entities:a,openings:[...i],furniture:[...r],low:this._low,cars:l,energy:K("energy_pro"),auto:K("auto_pro")}}proHint(e){this._proHint=e}showInfo(e,n,t){this._menu=null,this._info={entity:e,x:n,y:t},clearTimeout(this.infoTimer),this.infoTimer=setTimeout(()=>this._info=null,4e3)}renderInfo(){let e=this._info;if(!e||!this.hass)return y;let n=this.hass,t=n.states[e.entity],i=we(n,t),r=V(e.entity)==="light"&&t?.state==="on"&&i.endsWith("%")?`${T(n,"state_on")} \xB7 ${i}`:i,s=t?.last_changed?T(n,"tt_since",{time:ir(n,Date.parse(t.last_changed))}):"";return g`<div class="hs3d-swipe hs3d-info" style="left:${e.x}px;top:${e.y}px">
      <span>${G(n,e.entity)}</span>
      <b>${s?`${r} \xB7 ${s}`:r}</b>
    </div>`}devicePowers(e,n){let t=new Map;for(let i of n.floors)for(let r of i.furniture){if(r.type!=="inverter"&&r.type!=="home_battery")continue;let s=this.furnitureLinks?.get(r.id)?.power,a=r.type==="home_battery"&&r.charge&&r.charge!=="none"?he(e.states[r.charge]):null,l=s?he(e.states[s],r.type==="home_battery"&&n.energy.battery_invert&&a===null):null;l!==null&&a!==null?l=Math.max(0,l)-Math.max(0,a):l===null&&a!==null&&(l=-Math.max(0,a)),l!==null&&t.set(r.id,l)}return t}detectionPins(e,n){let t=[],i=new Set(this.building?.floors.flatMap(s=>s.placements.filter(a=>a.detect_pins===!1).map(a=>a.entity_id))??[]),r=new Set(this.building?.floors.flatMap(s=>s.placements.filter(a=>a.detect_popup).map(a=>a.entity_id))??[]);for(let s of n){if(r.has(s.id)&&s.model?.startsWith("camera")&&this.popOnDetection(e,s.id),!s.model?.startsWith("camera")||i.has(s.id))continue;let a=this.now(),l=Ue(e,s.id).filter(b=>{let f=e.states[b];return f?f.state==="on"?!0:f.state==="off"&&!!f.last_changed&&a-Date.parse(f.last_changed)<e0:!1}),c=new Map;for(let b of l){let f=yo(e,b);c.has(f)||c.set(f,b)}c.size>1&&c.delete("motion");let d=(s.rotation??0)*Math.PI/180,u=[-Math.sin(d),Math.cos(d)],h=s.model==="camera_ceiling",p=0;for(let[b,f]of c){let m=e.states[f],w=m?.last_changed?ir(e,Date.parse(m.last_changed)):"";t.push({id:`detect:${f}`,floorId:s.floorId,roomId:s.roomId,x:s.x+(h?0:u[0]*1.1),z:s.z+(h?0:u[1]*1.1),y:1.4+.4*p++,icon:sm[b]??sm.motion,name:G(e,f),text:`${T(e,`detect_${b}`)}${w?` \xB7 ${w}`:""}`,active:!0,unavailable:!1,glow:null,pin:!0})}}return t}gridPin(e,n,t){let i=Gi(n);if(!i)return null;let r=Math.abs(t)<5,s=n.settings.outage_entity;return s&&ki(e.states[s])?{id:"grid",floorId:i.floorId,roomId:null,x:i.end[0],z:i.end[1],y:.9+i.height,icon:o0,name:T(e,"holo_grid"),text:T(e,"power_outage"),active:!0,unavailable:!1,glow:null,pin:!0}:{id:"grid",floorId:i.floorId,roomId:null,x:i.end[0],z:i.end[1],y:.9+i.height,icon:n0,name:T(e,"holo_grid"),text:r?le(e,0):`${T(e,t<0?"energy_grid_export":"energy_grid_import")} ${le(e,Math.abs(t))}`,active:!r,unavailable:!1,glow:null,pin:!0}}meterKey="";meterTimer;watchMeters(e,n){let t=[e,n].filter(s=>!!s),i=this.replay?"":t.join(",");if(i===this.meterKey)return;if(this.meterKey=i,clearInterval(this.meterTimer),this.meterTimer=void 0,!i){this._meters=null;return}let r=async()=>{if(!this.hass||document.hidden)return;let s=await $h(this.hass,t);this.meterKey===i&&s&&(this._meters={gas:e?s.get(e)??null:null,water:n?s.get(n)??null:null})};r(),this.meterTimer=setInterval(()=>{r()},3e5)}poolPipes(e){let n=[],t=[],i=new Map(this.scene.filter(r=>r.kind==="pipeflow").map(r=>[r.areaId,r.flows]));for(let{floor:r,area:s}of Fp(e.floors)){let a=s.pool;if(!a.pipes?.length&&!a.joints?.length)continue;let l=a.ports??[],c=new Map(Object.entries(i.get(s.id)??{})),d=dr(e,r,s),u=(h,p)=>za(h,p,s,r);n.push(...Hp(a.pipes??[],c,d,u));for(let h of l){if(h.kind!=="inlet")continue;let p=d(`port:${h.id}`),b=p&&Ra(s,[p.x,p.z]);if(!p||!b)continue;let f=(a.pipes??[]).find(w=>w.to===`port:${h.id}`),m=f?c.get(f.id):void 0;t.push({floorId:r.id,points:[[p.x+b[0]*.03,p.y,p.z+b[1]*.03],[p.x-b[0]*.09,p.y,p.z-b[1]*.09]],radius:.035,water:m?.active?m.color:null,fittings:[]})}for(let h of a.joints??[]){if(h.kind!=="wall"&&h.kind!=="floor")continue;let p=d(`joint:${h.id}:inside`),b=d(`joint:${h.id}:outside`),f=h.kind==="floor"?.03:p.y;t.push({floorId:r.id,points:[[p.x,f,p.z],[b.x,b.y,b.z]],radius:.05,water:null,fittings:[]})}for(let h of a.pipes??[]){let p=za(Eo(h,d),h,s,r);if(p.length<2)continue;let b=c.get(h.id),f=[],m=lr(p);for(let[w,S]of[[h.from,.04],[h.to,m-.04]]){let x=w.startsWith("dev:")||w.startsWith("joint:")?cr(p,S):null;x&&f.push({kind:"sleeve",p:x.p,dir:x.dir})}for(let w of h.fittings??[]){let S=cr(p,w.at);S&&f.push({kind:w.kind,p:S.p,dir:S.dir,open:w.open!==!1})}t.push({floorId:h.floor_id,points:p,radius:.025,water:b?.active?b.color??Aa:null,fittings:f})}}return{flows:n,tubes:t}}watchSolarDay(e){let n=this.replay;if(n){clearInterval(this.holoTimer),this.holoTimer=void 0;let r=`tt|${e.join(",")}|${Math.floor(n.t/3e5)}`;if(r===this.holoIds)return;this.holoIds=r,this._rows=e.length?n.stats(e,new Date(n.t).setHours(0,0,0,0),n.t+1):null;return}let t=e.join(",");if(t===this.holoIds)return;if(this.holoIds=t,clearInterval(this.holoTimer),this.holoTimer=void 0,!e.length){this._rows=null;return}let i=async()=>{if(!this.hass||document.hidden)return;this.holoFetched=Date.now();let r=await Fh(this.hass,e);this.holoIds===t&&(this._rows=r)};i(),this.holoTimer=setInterval(()=>{i()},3e5),this.holoRefetch=()=>{Date.now()-this.holoFetched>3e5&&i()}}holoShape="";holoBoxes=[];holoSizes=new Map;holoStage={w:0,h:0,at:0};placeHolo(e,n,t,i,r,s){(!this.holoBoxes.length||e<=this.holoBoxes[this.holoBoxes.length-1].i)&&(this.holoBoxes=[]);let a=this.renderRoot.querySelector(`.hs3d-holo[data-holo="${e}"]`),l=this.renderRoot.querySelector(`.hs3d-holo-link[data-holo="${e}"]`),c=this._holos[e]?.kind==="main";if(!a){c&&this._holoOn&&(this._holoOn=!1);return}c&&i!==this._holoOn&&(this._holoOn=i);let d=this._holos[e],u=(this.building?.settings.roof.hologram??Ye).device_min_w??0;d?.kind==="device"&&u>0&&(d.w??0)<u&&(i=!1);let h=!i;if(a.hidden!==h&&(a.hidden=h),l&&l.hasAttribute("hidden")!==h&&l.toggleAttribute("hidden",h),!i)return;if(d?.kind==="bin"){let F=Math.max(.6,r*.8),N=!!d.bin?.icon&&r*.8<.62;a.classList.contains("hs3d-holo-far")!==N&&(a.classList.toggle("hs3d-holo-far",N),this.holoSizes.delete(e)),N&&(F=1);let O=this.holoSizes.get(e),B=performance.now();(!O||B-O.at>2e3)&&(O={w:a.offsetWidth||90,h:a.offsetHeight||40,at:B},this.holoSizes.set(e,O));let D=O.w*F,Y=O.h*F,j=t;for(let ae=0;ae<6;ae++){let se=this.holoBoxes.find(fe=>n-D/2<fe.x1+3&&n+D/2>fe.x0-3&&j-Y<fe.y1+3&&j>fe.y0-3);if(!se)break;j=se.y0-4}this.holoBoxes.push({i:e,x0:n-D/2,x1:n+D/2,y0:j-Y,y1:j}),a.style.transform=`translate(${n.toFixed(1)}px, ${j.toFixed(1)}px) scale(${F.toFixed(3)}) translate(-50%, -100%)`,l&&!l.hasAttribute("hidden")&&l.toggleAttribute("hidden",!0);return}let p=r*.8,b=34*p,f=46*p,m=n+(s?b:-b),w=t-f,S=this.holoSizes.get(e),x=performance.now();(!S||x-S.at>2e3)&&(S={w:a.offsetWidth||184,h:a.offsetHeight||90,at:x},this.holoSizes.set(e,S));let _=S.w*p,v=S.h*p;if(x-this.holoStage.at>2e3){let F=a.parentElement;this.holoStage={w:F?.clientWidth||innerWidth,h:F?.clientHeight||innerHeight,at:x}}let k=8,P=this.holoStage.w,I=this.holoStage.h,z=s?m:m-_,A=P>_+2*k?Math.max(0,k-z)-Math.max(0,z+_-(P-k)):0;z+=A,m+=A;let C=z+_;for(let F=0;F<6;F++){let N=this.holoBoxes.find(O=>z<O.x1+4&&C>O.x0-4&&w-v<O.y1+4&&w>O.y0-4);if(!N)break;w=N.y0-6}let $=60,E=w-v<$;if(E){w=t+f+v;for(let F=0;F<6;F++){let N=this.holoBoxes.find(O=>z<O.x1+4&&C>O.x0-4&&w-v<O.y1+4&&w>O.y0-4);if(!N)break;w=N.y1+6+v}I>v+$+k&&(w=Math.min(w,I-k)),w=Math.max(w,$+v)}this.holoBoxes.push({i:e,x0:z,x1:C,y0:w-v,y1:w});let H=s||(this.building?.settings.roof.hologram??Ye).mirror!==!1;if(a.style.transform=H?`translate(${m.toFixed(1)}px, ${w.toFixed(1)}px) scale(${(s?p:-p).toFixed(3)}, ${p.toFixed(3)}) translate(0, -100%)`:`translate(${z.toFixed(1)}px, ${w.toFixed(1)}px) scale(${p.toFixed(3)}) translate(0, -100%)`,l){let F=l.firstElementChild,N=l.lastElementChild;F?.setAttribute("x1",n.toFixed(1)),F?.setAttribute("y1",t.toFixed(1)),F?.setAttribute("x2",m.toFixed(1)),F?.setAttribute("y2",(E?w-v:w).toFixed(1)),N?.setAttribute("cx",n.toFixed(1)),N?.setAttribute("cy",t.toFixed(1))}}renderHologram(){let e=this._energy,n=()=>this._holos.map((s,a)=>s.kind==="bin"?this.renderBinCard(s,a):y),t=this._holos.some(s=>s.kind==="module"||s.tag);if(!(t||K("energy_pro")||K("sound")||K("auto_pro")||K("pool")||K("household"))||!this.cardsOn())return K("household")||t?n():y;if(this.roomId&&!(this.building?.settings.roof.hologram??Ye).device_room)return this._holos.map((s,a)=>s.kind==="media"?this.renderMediaCard(s,a):s.kind==="bin"?this.renderBinCard(s,a):y);let i=this.floorId===null||(this.building?.floors.length??0)<=1,r=!!e&&(e.solar!==null||e.grid!==null||e.battery!==null)&&i;return this._holos.map((s,a)=>s.kind==="module"?this.renderModuleCard(s,a):s.kind==="bin"?this.renderBinCard(s,a):s.kind==="car"?this.renderCarCard(s,a):s.kind==="media"?this.renderMediaCard(s,a):s.kind==="device"?this.renderDeviceCard(s,a):r?this.renderHoloCard(s,a,e):y)}renderBinCard(e,n){let t=e.bin,i=t.lines.length===1?t.lines[0]:null,r=t.lines.map(s=>`${s.name}: ${s.when}`).join(", ");return g`<div class="hs3d-holo hs3d-holo-bin ${t.soon?"":"hs3d-holo-later"} ${i?.out?"hs3d-holo-out":""} ${i?"":"hs3d-holo-multi"} ${this._low?"hs3d-holo-plain":""}" data-holo=${n} hidden role="note" aria-label=${r} style="--bin:${t.lines[0].color}">
      ${t.icon?g`<span class="hs3d-holo-sym" aria-hidden="true"
            ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"
              ><path d=${t.icon==="mail"?"M3.5 6.5h17v11h-17z M3.5 7l8.5 6.5L20.5 7":"M12 21v-9 M12 12c0-4.5 3-7 8-7 0 4.5-3 7-8 7z M12 14.5c0-3.5-2.4-6-6.5-6 0 3.5 2.4 6 6.5 6z M8 21h8"} /></svg
          ></span>`:y}
      ${i?g`<div class="hs3d-holo-body"><b>${i.when}</b><span>${i.name}</span></div>`:g`<div class="hs3d-holo-body hs3d-holo-lines">
            ${t.lines.map(s=>g`<div class="hs3d-holo-line ${s.soon?"":"hs3d-holo-line-later"} ${s.out?"hs3d-holo-line-out":""}" style="--bin:${s.color}"><b>${s.when}</b><span>${s.name}</span></div>`)}
          </div>`}
    </div>`}renderCarCard(e,n){let t=this.hass,i=b=>T(t,b),r=e.car,s=!this.mediaFolded.has(r.spot),a=()=>{this.mediaFolded.has(r.spot)?this.mediaFolded.delete(r.spot):this.mediaFolded.add(r.spot),this.requestUpdate()},l=(b,f,m)=>{t.callService(b,f,{entity_id:m})},c=(b,f)=>b.startsWith("climate.")?l("climate",f?"turn_on":"turn_off",b):l("homeassistant",f?"turn_on":"turn_off",b),d=()=>{if(!r.lock)return;let b=r.lock.startsWith("lock.");if(r.locked){if(!confirm(i("car_unlock_confirm")))return;b?l("lock","unlock",r.lock):l("homeassistant","turn_off",r.lock)}else b?l("lock","lock",r.lock):l("homeassistant","turn_on",r.lock)},u=r.soc===null?"#37e0ff":r.soc>=50?"#4dff80":r.soc>=20?"#ffcc40":"#ff4d40",h=!!r.lock&&/^(lock|input_boolean|switch)\./.test(r.lock),p=!!r.climate&&/^(climate|switch|input_boolean)\./.test(r.climate);return g`<svg class="hs3d-holo-link" data-holo=${n} hidden aria-hidden="true"><line x1="0" y1="0" x2="0" y2="0" /><circle cx="0" cy="0" r="3" /></svg>
      <div class="hs3d-holo hs3d-holo-dev hs3d-holo-car ${s?"":"hs3d-holo-min"} ${this._low?"hs3d-holo-plain":""}" data-holo=${n} hidden role="group" aria-label=${e.name}>
        <div class="hs3d-holo-sheen"></div>
        <div class="hs3d-holo-scan"></div>
        <div class="hs3d-holo-body">
          <div class="hs3d-holo-head" role="button" tabindex="0" @click=${a}>
            <span>🚗 ${e.name}</span><span class="hs3d-holo-live">${r.charging?`\u26A1 ${i("car_charging_short")}`:r.locked===null?"":r.locked?"\u{1F512}":"\u{1F513}"}</span>
          </div>
          <div class="hs3d-holo-car-main">
            <b style="color:${u}">${r.soc!==null?`${Math.round(r.soc)} %`:"\u2013"}</b>
            <span>${r.range!==null?`${ie(t,r.range,0)} ${r.rangeUnit}`:""}${r.charging&&r.chargingW?` \xB7 ${le(t,r.chargingW)}`:""}</span>
          </div>
          ${r.soc!==null?g`<div class="hs3d-holo-car-bar"><i style="width:${Math.max(2,Math.min(100,r.soc))}%;background:${u}"></i></div>`:y}
          ${s&&!this.ro&&(h||p||r.charge)?g`<div class="hs3d-holo-media-controls hs3d-holo-car-controls">
                ${h?g`<button title=${r.locked?i("car_unlock_btn"):i("car_lock_btn")} @click=${d}>${r.locked?"\u{1F512}":"\u{1F513}"}</button>`:y}
                ${p?g`<button class=${r.climateOn?"hs3d-holo-on":""} title=${i("car_climate")} @click=${()=>c(r.climate,!r.climateOn)}>❄</button>`:y}
                ${r.charge?g`<button class=${r.charging?"hs3d-holo-on":""} title=${i("car_charging")} @click=${()=>c(r.charge,!r.charging)}>⚡</button>`:y}
              </div>`:y}
        </div>
      </div>`}renderModuleCard(e,n){let t=e.module,i=!this.mediaFolded.has(t.id),r=()=>{this.mediaFolded.has(t.id)?this.mediaFolded.delete(t.id):this.mediaFolded.add(t.id),this.requestUpdate()},s=m=>m?`color:${m}`:"",a=this._low||this.clientWidth<600,l=a&&!this.moduleFull.has(t.id),c=a&&[...t.rows??[],...t.cells??[],...t.chain?.items??[],...t.spark?[t.spark]:[]].some(m=>m.minor),d=()=>{this.moduleFull.has(t.id)?this.moduleFull.delete(t.id):this.moduleFull.add(t.id);try{localStorage.setItem(hm,JSON.stringify([...this.moduleFull]))}catch{}this.requestUpdate()},u=sr(t.rows,l),h=sr(t.cells,l),p=t.chain?sr(t.chain.items,l):[],b=t.spark&&t.spark.values.length>1&&!(l&&t.spark.minor)?t.spark:null,f=!!(t.chain||t.cells?.length||t.status);return g`<svg class="hs3d-holo-link" data-holo=${n} hidden aria-hidden="true"><line x1="0" y1="0" x2="0" y2="0" /><circle cx="0" cy="0" r="3" /></svg>
      <div class="hs3d-holo hs3d-holo-dev hs3d-holo-mod ${f?"hs3d-holo-mod-wide":""} ${this.cardPing===t.id?"hs3d-holo-ping":""} ${i?"":"hs3d-holo-min"} ${this._low?"hs3d-holo-plain":""}" data-holo=${n} hidden role="group" aria-label=${t.title}>
        <div class="hs3d-holo-sheen"></div>
        <div class="hs3d-holo-scan"></div>
        <div class="hs3d-holo-body">
          <div class="hs3d-holo-head" role="button" tabindex="0" @click=${r}><span>${t.icon} ${t.title}</span><span class="hs3d-holo-live" style=${s(t.liveColor)}>${t.live??""}</span></div>
          ${t.status?g`<div class="hs3d-holo-status" style=${t.status.color?`--st:${t.status.color}`:""}>
                ${t.status.icon?g`<i>${t.status.icon}</i>`:y}<b>${t.status.text}</b>${t.status.since?g`<span>${t.status.since}</span>`:y}
              </div>`:y}
          ${t.main?g`<div class="hs3d-holo-car-main hs3d-holo-mod-main">
                <b style=${s(t.main.color)}>${t.main.text}</b><span>${t.main.sub??""}</span>
                ${t.main.side?g`<em style=${s(t.main.side.color)}><b>${t.main.side.text}</b>${t.main.side.sub?g`<small>${t.main.side.sub}</small>`:y}</em>`:y}
              </div>`:y}
          ${i&&p.length?g`<div class="hs3d-holo-chain">
                  ${p.map((m,w)=>g`${w?g`<s>→</s>`:y}<div><small>${m.label}</small><b style=${s(m.color)}>${m.value}</b></div>`)}
                </div>
                ${t.chain.note?g`<div class="hs3d-holo-chain-note" style=${s(t.chain.noteColor)}>${t.chain.note}</div>`:y}`:y}
          ${i?u.map(m=>g`<div class="hs3d-holo-mrow"><span>${m.label}</span><b style=${s(m.color)}>${m.value}</b>${m.at!==void 0?m.fill?g`<i class="hs3d-holo-mrow-fill"><s style="width:${m.at}%;background:${m.color??"#37e0ff"}"></s></i>`:g`<i><em style="left:${m.at}%;background:${m.color??"#37e0ff"};color:${m.color??"#37e0ff"}"></em></i>`:g`<i class="hs3d-holo-mrow-none"></i>`}</div>`):y}
          ${i&&h.length?g`<div class="hs3d-holo-cells">${h.map(m=>g`<div><small>${m.label}</small><b style=${s(m.color)}>${m.value}</b></div>`)}</div>`:y}
          ${i&&t.hint?g`<div class="hs3d-holo-hint" style=${t.hint.color?`--hint:${t.hint.color}`:""}>${t.hint.text}</div>`:y}
          ${i?(t.lines??[]).map(m=>g`<div class="hs3d-holo-mline">${m}</div>`):y}
          ${i&&b?g`${b.label?g`<div class="hs3d-holo-spark-label">${b.label}</div>`:y}${X_(b.values,b.color??"#ffb347")}`:y}
          ${i&&t.chips?.length?g`<div class="hs3d-holo-chips">
                ${t.chips.map(m=>g`<div class="hs3d-holo-mline">${m.title}</div>
                    <div class="hs3d-holo-chip-row">${m.items.map(w=>g`<button class=${w.on?"hs3d-holo-on":""} title=${w.title??""} @click=${()=>w.onTap()}>${w.label}</button>`)}</div>`)}
              </div>`:y}
          ${i&&c?g`<button class="hs3d-holo-more" @click=${d}>${T(this.hass,l?"holo_more":"holo_less")}</button>`:y}
          ${i&&!this.ro&&t.buttons?.length?g`<div class="hs3d-holo-media-controls hs3d-holo-car-controls">${t.buttons.map(m=>g`<button class=${m.on?"hs3d-holo-on":""} title=${m.title??""} @click=${()=>m.onTap()}>${m.label}</button>`)}</div>`:y}
        </div>
      </div>`}serviceFailed(e,n){let t=n&&typeof n=="object"&&"message"in n?String(n.message):String(n);this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`${e}: ${t}`},bubbles:!0,composed:!0}))}renderMediaCard(e,n){let t=this.hass,i=x=>T(t,x),r=e.media,s=!this.mediaFolded.has(r.id),a=()=>{this.mediaFolded.has(r.id)?this.mediaFolded.delete(r.id):this.mediaFolded.add(r.id),this.requestUpdate()},l=(x,_={})=>{Promise.resolve(t.callService("media_player",x,{entity_id:r.id,..._})).catch(v=>this.serviceFailed(`media_player.${x}`,v))},c={down:x=>x.currentTarget.dataset.pressed=String(x.pointerId),up:x=>_=>{let v=_.currentTarget;v.dataset.pressed===String(_.pointerId)&&(delete v.dataset.pressed,_.stopPropagation(),v.dataset.acted=String(Date.now()),x())},key:x=>_=>{let v=_.currentTarget;Date.now()-Number(v.dataset.acted??0)<700||(v.dataset.acted=String(Date.now()),x())}},d=t.states[r.id]?.attributes.supported_features,u=x=>typeof d!="number"||(d&x)!==0,h=this.mediaIntent.get(r.id);h&&(h.playing===r.playing||Date.now()-h.at>3e4)&&this.mediaIntent.delete(r.id);let p=this.mediaIntent.get(r.id)?.playing??r.playing,b=u(16384)||u(1),f=()=>{this.mediaIntent.set(r.id,{playing:!p,at:Date.now()}),this.requestUpdate(),l(p?"media_pause":u(16384)?"media_play":"media_play_pause")},m=this.mediaVolume.get(r.id);m&&(Math.abs(m.v-r.volume)<=2||Date.now()-m.at>3e4)&&this.mediaVolume.delete(r.id);let w=this.mediaVolume.get(r.id)?.v??r.volume,S=(x,_)=>{this.mediaVolume.set(r.id,{v:x,at:Date.now()}),this.requestUpdate(),(_||Date.now()-this.volumeSent>350)&&(this.volumeSent=Date.now(),l("volume_set",{volume_level:x/100}))};return g`<svg class="hs3d-holo-link" data-holo=${n} hidden aria-hidden="true"><line x1="0" y1="0" x2="0" y2="0" /><circle cx="0" cy="0" r="3" /></svg>
      <div class="hs3d-holo hs3d-holo-dev hs3d-holo-media ${s?"":"hs3d-holo-min"} ${this._low?"hs3d-holo-plain":""}" data-holo=${n} hidden role="group" aria-label=${e.name}>
      <div class="hs3d-holo-sheen"></div>
      <div class="hs3d-holo-scan"></div>
      <div class="hs3d-holo-body">
        <div class="hs3d-holo-head" role="button" tabindex="0" @click=${a}><span>♪ ${e.name}</span><span class="hs3d-holo-live">${p?`\u25CF ${i("holo_media_playing")}`:i("holo_media_paused")}</span></div>
        <div class="hs3d-holo-track">
          ${r.picture?g`<img class="hs3d-holo-cover" src=${r.picture} alt="" />`:g`<span class="hs3d-holo-cover hs3d-holo-cover-none">♪</span>`}
          <div class="hs3d-holo-titles"><b>${r.title}</b>${r.artist?g`<span>${r.artist}</span>`:y}</div>
        </div>
        ${s&&!this.ro?g`<div class="hs3d-holo-media-controls">
                <button aria-label=${i("previous")} ?disabled=${!u(16)} @pointerdown=${c.down} @pointerup=${c.up(()=>l("media_previous_track"))} @click=${c.key(()=>l("media_previous_track"))}>⏮</button>
                <button aria-label=${i("play_pause")} ?disabled=${p?!u(1):!b} @pointerdown=${c.down} @pointerup=${c.up(f)} @click=${c.key(f)}>${p?"\u23F8":"\u25B6"}</button>
                <button aria-label=${i("next")} ?disabled=${!u(32)} @pointerdown=${c.down} @pointerup=${c.up(()=>l("media_next_track"))} @click=${c.key(()=>l("media_next_track"))}>⏭</button>
                <input
                  type="range"
                  min="0"
                  max="100"
                  .value=${String(w)}
                  aria-label=${i("volume")}
                  @input=${x=>S(Number(x.target.value),!1)}
                  @change=${x=>S(Number(x.target.value),!0)}
                />
                <span class="hs3d-holo-vol">${w} %</span>
              </div>`:y}
      </div>
    </div>`}renderDeviceCard(e,n){let t=this.hass,i=c=>T(t,c),r=!this.holoFolded.has(n),s=this.dayOf(e),a=s&&s.curve.length>1?la(s.curve,s.peak):null,l=()=>{this.holoFolded.has(n)?this.holoFolded.delete(n):this.holoFolded.add(n),this.requestUpdate()};return g`<svg class="hs3d-holo-link" data-holo=${n} hidden aria-hidden="true"><line x1="0" y1="0" x2="0" y2="0" /><circle cx="0" cy="0" r="3" /></svg>
      <div class="hs3d-holo hs3d-holo-dev ${r?"":"hs3d-holo-min"} ${this._low?"hs3d-holo-plain":""}" data-holo=${n} hidden role="button" tabindex="0" aria-label=${e.name} @click=${l}>
      <div class="hs3d-holo-sheen"></div>
      <div class="hs3d-holo-scan"></div>
      <div class="hs3d-holo-body">
        <div class="hs3d-holo-head"><span>⚡ ${e.name}</span><span class="hs3d-holo-live">${this.replay?"\u23EA":`\u25CF ${i("holo_live")}`}</span></div>
        <div class="hs3d-holo-big"><b>${le(t,e.w??0)}</b><span>${i("holo_dev_now")}</span></div>
        ${r&&s?g`<div class="hs3d-holo-sub">${i("holo_today")} <b>${ie(t,s.kwh,1)} kWh</b> · ${i("holo_peak")} <b>${le(t,s.peak)}</b></div>`:y}
        ${r&&a?Ae`<svg class="hs3d-holo-curve" viewBox="0 0 220 44" width="156" height="30">
              <defs><linearGradient id="fp3dHoloG${n}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7fe8ff" stop-opacity=".5"/><stop offset="1" stop-color="#7fe8ff" stop-opacity="0"/></linearGradient></defs>
              <path d="${a.area}" fill="url(#fp3dHoloG${n})"/>
              <path d="${a.line}" fill="none" stroke="#a8f0ff" stroke-width="2"/>
              <circle cx="${a.endX}" cy="${a.endY}" r="3.5" fill="#fff" stroke="#7fe8ff" stroke-width="2"/>
              <line x1="0" y1="43.5" x2="220" y2="43.5" stroke="rgba(160,240,255,.35)"/>
            </svg>`:y}
      </div>
    </div>`}dayOf(e){if(!this._rows||!e.dayIds.length)return null;let n=Object.fromEntries(e.dayIds.filter(t=>this._rows[t]).map(t=>[t,this._rows[t]]));return Object.keys(n).length?Rh(n,new Date(this.now())):null}renderHoloCard(e,n,t){let i=this.hass,r=m=>T(i,m),s=!this.holoFolded.has(n),a=this.dayOf(e),l=e.kind==="main",c=l&&t.grid!==null&&t.consumption!==null&&t.consumption>0?Math.round(Math.min(100,Math.max(0,(1-Math.max(0,t.grid)/t.consumption)*100))):null,d=a&&a.curve.length>1?la(a.curve,a.peak):null,u=new Date(this.now()),h=(u.getHours()+u.getMinutes()/60)/24*220,p=()=>{this.holoFolded.has(n)?this.holoFolded.delete(n):this.holoFolded.add(n),this.requestUpdate()},b=l?t.solar??t.consumption??0:e.w??0,f=l?t.battery!==null||t.soc!==null?{soc:t.soc,w:t.battery}:null:e.battery;return g`<svg class="hs3d-holo-link" data-holo=${n} hidden aria-hidden="true"><line x1="0" y1="0" x2="0" y2="0" /><circle cx="0" cy="0" r="3" /></svg>
      <div class="hs3d-holo ${s?"":"hs3d-holo-min"} ${this._low?"hs3d-holo-plain":""}" data-holo=${n} hidden role="button" tabindex="0" aria-label=${e.name} @click=${p}>
      <div class="hs3d-holo-sheen"></div>
      <div class="hs3d-holo-scan"></div>
      <div class="hs3d-holo-body">
        <div class="hs3d-holo-head"><span>☀ ${e.name}</span><span class="hs3d-holo-live">${this.replay?"\u23EA":`\u25CF ${r("holo_live")}`}</span></div>
        <div class="hs3d-holo-big"><b>${le(i,b)}</b><span>${r(l&&t.solar===null?"holo_house_now":"holo_pv_now")}</span></div>
        ${s?g`${l&&this._plants.length>1?g`<div class="hs3d-holo-plants">${this._plants.map(m=>g`<span>${m.name}</span><b>${le(i,m.w)}</b>`)}</div>`:y}
              ${a?g`<div class="hs3d-holo-sub">${r("holo_today")} <b>${ie(i,a.kwh,1)} kWh</b> · ${r("holo_peak")} <b>${le(i,a.peak)}</b></div>`:y}
              ${d?Ae`<svg class="hs3d-holo-curve" viewBox="0 0 220 44" width="208" height="38">
                    <defs><linearGradient id="fp3dHoloG${n}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffd75a" stop-opacity=".5"/><stop offset="1" stop-color="#ffd75a" stop-opacity="0"/></linearGradient></defs>
                    <path d="${d.area}" fill="url(#fp3dHoloG${n})"/>
                    <path d="${d.line}" fill="none" stroke="#ffe27a" stroke-width="2"/>
                    <circle cx="${d.endX}" cy="${d.endY}" r="3.5" fill="#fff" stroke="#ffd75a" stroke-width="2"/>
                    <line x1="0" y1="43.5" x2="220" y2="43.5" stroke="rgba(160,240,255,.35)"/>
                    <line x1="${h}" y1="2" x2="${h}" y2="43" stroke="rgba(160,240,255,.18)" stroke-dasharray="2 3"/>
                  </svg>`:y}
              <div class="hs3d-holo-grid">
                ${f?g`<div class="hs3d-holo-cell hs3d-holo-bat">
                      ${r("holo_battery")}<br /><b>${f.soc!==null?`${Math.round(f.soc)} %`:le(i,Math.abs(f.w??0))}</b>
                      ${f.w!==null&&Math.abs(f.w)>=5?g`<span>${f.w<0?"\u25B2":"\u25BC"} ${le(i,Math.abs(f.w))}</span>`:y}
                    </div>`:y}
                ${l&&t.grid!==null?g`<div class="hs3d-holo-cell ${t.grid<-5?"hs3d-holo-exp":"hs3d-holo-imp"}">
                      ${r("holo_grid")}<br /><b>${le(i,Math.abs(t.grid))}</b> <span>${Math.abs(t.grid)<5?"":r(t.grid<0?"energy_grid_export":"energy_grid_import")}</span>
                    </div>`:y}
                ${l&&t.consumption!==null?g`<div class="hs3d-holo-cell hs3d-holo-house">${r("holo_house")}<br /><b>${le(i,t.consumption)}</b></div>`:y}
                ${l&&this._wallboxW!==null?g`<div class="hs3d-holo-cell hs3d-holo-wb">${r("holo_wallbox")}<br /><b>${le(i,this._wallboxW)}</b></div>`:y}
              </div>
              ${l&&this._meters&&(this._meters.gas!==null||this._meters.water!==null)?g`<div class="hs3d-holo-sub hs3d-holo-meters">
                    ${this._meters.gas!==null?g`<span>🔥 ${r("holo_gas")} <b>${ie(i,this._meters.gas,this._meters.gas<10?2:1)} ${rm(i,this.building?.energy.gas)}</b></span>`:y}
                    ${this._meters.water!==null?g`<span>💧 ${r("holo_water")} <b>${J_(i,this._meters.water,rm(i,this.building?.energy.water))}</b></span>`:y}
                    <span>${r("holo_today_short")}</span>
                  </div>`:y}
              ${c!==null?g`<div class="hs3d-holo-bar"><div style="width:${c}%"></div></div>
                    <div class="hs3d-holo-foot"><span>${r("holo_autarky")}</span><b>${c} %</b></div>`:y}`:y}
      </div>
    </div>`}setAlerts(e){let n=e.map(s=>`${s.kind}:${s.entity}`),t=this.ro?[]:e.filter((s,a)=>!this.seenAlerts.has(n[a]));this.ro||(this.seenAlerts=new Set(n)),n.join()!==this._alerts.map(s=>`${s.kind}:${s.entity}`).join()&&(this._alerts=e);let i=e.some(s=>!s.quiet);if(i&&!this.alertTimer&&!this.ro&&(this.alertTimer=setInterval(()=>!document.hidden&&this.applyTint(),this._low?200:100)),(!i||this.ro)&&this.alertTimer&&(clearInterval(this.alertTimer),this.alertTimer=void 0),!t.length)return;let r=this.directorSettings();if(r?.alerts){let s=t[0];if(this.directing.offer({kind:"alert",key:`alert:${s.kind}:${s.entity}`,entity:s.entity},Date.now(),r.hold??mr)){this.directorShow(()=>this.jumpTo(s));return}}this.alertJump&&this.jumpTo(t[0])}directorSettings(){let e=this.building?.settings.director;return this.director&&!this.ro&&K("camera_cockpit")&&Xp(e)?e:null}direct(){let e=this.directorSettings(),n=this.hass,t=this.building;if(!e||!n||!t){this.directorSrc&&(this.directing=new zo,this.directorSrc=null,clearTimeout(this.directorTimer),clearTimeout(this.restTimer),this.directorBack=null);return}let i=Date.now(),r=e.hold??mr,s=`${JSON.stringify(e)}|${t.floors.map(c=>c.placements.length).join()}`;if(!this.directorSrc||this.directorSrc.registry!==n.entities||this.directorSrc.building!==t||this.directorSrc.sig!==s){let c=[...new Set(t.floors.flatMap(u=>u.placements.map(h=>h.entity_id)))],d=e.motion??"off";this.directorSrc={registry:n.entities,building:t,sig:s,bells:(e.doorbell?Jp(n,e.doorbell_entity):[]).map(u=>({id:u,camera:tm(n,u,c,e.doorbell_camera)})),motion:d==="off"?[]:c.filter(u=>u.startsWith("camera.")).flatMap(u=>Ue(n,u).filter(h=>d==="all"||yo(n,h)==="person").map(h=>({sensor:h,cam:u})))}}let a=[];for(let c of this.directorSrc.bells)this.directing.edge(c.id,n.states[c.id],(d,u)=>Ka(d,u,i))&&a.push({kind:"doorbell",key:`bell:${c.id}`,entity:c.id,camera:c.camera});for(let c of e.triggers??[])c.entity&&this.directing.edge(`trigger:${c.entity}`,n.states[c.entity],(d,u)=>em(d,u,i))&&a.push({kind:"trigger",key:`trigger:${c.entity}`,entity:c.entity,camera:c.camera});for(let c of this.directorSrc.motion)this.directing.edge(c.sensor,n.states[c.sensor],(d,u)=>d?.state==="off"&&u?.state==="on")&&a.push({kind:"motion",key:`cam:${c.cam}`,entity:c.sensor,camera:c.cam});if(e.appliances){for(let[c,d]of this.appliances)this.directing.stopped(`app:${c}`,d.running,i)&&a.push({kind:"appliance",key:`app:${c}`,entity:c});clearTimeout(this.restTimer),this.directing.resting()&&(this.restTimer=setTimeout(()=>this.direct(),6e4))}let l=["doorbell","trigger","motion","appliance"];a.sort((c,d)=>l.indexOf(c.kind)-l.indexOf(d.kind));for(let c of a)if(this.directing.offer(c,i,r)){this.directorShow(()=>this.directorGo(c));break}}directorShow(e){let n=this.viewer;if(!n)return;this.directorBack||(this.directorBack={floorId:this.floorId,roomId:this.roomId,view:this._through?.back??n.getView()}),n.setAutoOrbit(0),e(),clearTimeout(this.directorTimer);let t=this.directing.current;t&&(this.directorTimer=setTimeout(()=>this.directorDue(),Math.max(0,t.until-Date.now())+50))}directorGo(e){let n=this.building;if(n){if(e.camera&&n.floors.some(t=>t.placements.some(i=>i.entity_id===e.camera))){let t=e.camera;this.roomId?(this.fire("room-tap",{floorId:this.floorId,roomId:this.roomId}),setTimeout(()=>this.lookThrough(t),250)):this.lookThrough(t);return}if(e.kind==="appliance"){let t=this.appliances.get(e.key.slice(4));t&&this.goTo({kind:"device",name:"",where:"",floorId:t.floorId,roomId:null,entity:t.entity,icon:null,x:t.x,z:t.z,y:1});return}this.showEntity(e.entity)}}directorDue(){let e=this.directing.due(Date.now()),n=this.directorBack;if(e){if(!e.back||!n){this.directorBack=null;return}this._through&&(this._through=null),this.floorId!==n.floorId&&this.fire("floor-tap",{floorId:n.floorId}),n.roomId?setTimeout(()=>this.fire("room-tap",{floorId:n.floorId,roomId:n.roomId}),60):this.roomId&&n.floorId&&setTimeout(()=>this.fire("room-tap",{floorId:n.floorId,roomId:null}),60),setTimeout(()=>{this.directing.current||(this.viewer?.flyTo(n.view),this.viewer?.setAutoOrbit(this.autoOrbit?.06:0))},400),setTimeout(()=>{!this.directing.current&&this.directorBack===n&&(this.directorBack=null)},1400)}}jumpTo(e){if(!e.floorId){this.fire("floor-tap",{floorId:null});return}this.floorId!==e.floorId&&this.fire("floor-tap",{floorId:e.floorId}),e.roomId&&setTimeout(()=>this.fire("room-tap",{floorId:e.floorId,roomId:e.roomId}),60)}onRoomDoubleTap(e,n){let t=this.building,i=this.hass,r=t?.floors.find(d=>d.id===e),s=r?re(r).find(d=>d.id===n):void 0;if(!t||!i||!r||!s||this.ro)return;let a=new Set(ye(i,s.area_id).filter(d=>V(d)==="light"));for(let d of r.placements)V(d.entity_id)==="light"&&U([d.x,d.z],s.points)&&a.add(d.entity_id);for(let d of r.furniture){let u=this.furnitureLinks.get(d.id)?.entity;u&&no(d.type)&&U([d.x,d.z],s.points)&&a.add(u)}let l=[...a].filter(d=>!this.confirmSet.has(d));if(!l.length)return;let c=l.some(d=>i.states[d]?.state==="on");i.callService("homeassistant",c?"turn_off":"turn_on",{entity_id:l}),this.roomFlash={roomId:n,until:performance.now()+350},this.applyTint(),setTimeout(()=>{this.roomFlash=null,this.applyTint()},380)}runScene(e){this.ro||(this.hass.callService(e.split(".")[0],"turn_on",{entity_id:e}),this._sceneFired=e,setTimeout(()=>this._sceneFired=null,600))}applyTint(){let e=this.viewer,n=this.building,t=this.hass;if(!e||!n||!t)return;let i=null;if(this.heatMode!=="none"&&this.heatMode!=="values"){let a=this.heatMode,l=Wh(t,n,a);!l.size!=!this.heatValues.size&&this.requestUpdate(),this.heatValues=l,i=new Map([...l].map(([c,d])=>[c,Nh(a,d)]))}let r=new Map;if(this.heatMode==="values")for(let a of n.floors)for(let l of re(a)){let c=We(t,a,l,"temperature"),d=We(t,a,l,"humidity"),u=We(t,a,l,"co2"),h=[c!==null?`${ie(t,xt(t,c),1)} ${Ne(t)}`:null,d!==null?`${ie(t,d,0)} %`:null,u!==null?`${ie(t,u,0)} ppm`:null].filter(p=>!!p);h.length&&r.set(l.id,h.join(" \xB7 "))}if(e.setRoomInfo(r),this._alerts.length){i??=new Map;let a=this.ro?1:.55+.45*Math.sin(performance.now()/160);for(let l of this._alerts){if(l.quiet)continue;let c=Lu(l).map(d=>d*a);if(l.roomId)i.set(l.roomId,c);else for(let d of n.floors)if(!l.floorId||d.id===l.floorId)for(let u of d.rooms)i.set(u.id,c)}}this.roomFlash&&performance.now()<this.roomFlash.until&&(i??=new Map,i.set(this.roomFlash.roomId,[.9,.95,1]));let s=i?[...i].map(([a,l])=>`${a}:${l.map(c=>c.toFixed(2)).join(",")}`).join(";"):"";s!==this.tintSig&&(this.tintSig=s,e.setRoomTint(i))}furnitureMarkers(e,n,t,i){let r=[],s=[],a=new Map,l=new Map,c=[],d=new Set(t),u=K("household"),h=[];this.binHolos=[];let p=new Map(this.scene.filter(_=>_.kind==="glow").map(_=>[_.furnitureId,_]));for(let _ of n.floors)for(let v of _.furniture){let k=v.extra?.startsWith("sensor.")?e.states[v.extra]:void 0;k&&!Q(k)&&k.state.trim()&&c.push({floor:_,item:v,sensor:k});let P=this.furnitureLinks.get(v.id),I=this.stateFaces(e,v);if(I.length&&a.set(v.id,{color:I[0].color,level:I[0].level,faces:I}),no(v.type)){let q=this.lampMarker(e,_,v,P?.entity??null);r.push(q);let ee=(v.type==="lamp_fan"||Ur(ve(v.type)))&&v.fan&&v.fan!=="none"?v.fan:null;if(ee&&!t.has(ee)){t.add(ee);let ge=e.states[ee],je=v.rotation*Math.PI/180,ot=Math.min(.45,v.w*.3);r.push({id:ee,floorId:_.id,roomId:q.roomId,x:v.x+Math.cos(je)*ot,z:v.z+Math.sin(je)*ot,y:q.y,icon:v.icon?Ke(v.icon):At("fan"),name:G(e,ee),text:ge&&ui(ge)>0&&typeof ge.attributes.percentage=="number"?`${Math.round(ge.attributes.percentage)} %`:ge?we(e,ge):"",active:ge?Re(ge):!1,unavailable:ge?Q(ge):!1,glow:null,furnitureId:v.id,show:v.marker??"always",fromFurniture:!0})}continue}if(Hc.has(v.type)){let q=this.techItem(e,_,v,a,t);q&&(r.push(q),l.set(v.id,q.id));continue}if(Fc.has(v.type)){let q=this.gangItem(e,_,v,s,a,i);q&&(r.push(q),l.set(v.id,q.id));continue}let z=p.get(v.id);z&&a.set(v.id,{color:z.color,level:z.level});let A=(v.type==="plant"||Ws(v.type))&&!!v.moisture&&v.moisture!=="none";if(v.type==="waste_bin"||v.type==="mailbox"||A){let q=u?this.householdState(e,_,v):null;q?.screen&&a.set(v.id,q.screen),q?.marker&&r.push(q.marker);let ee=v.type==="waste_bin"?v.bin_source:v.type==="mailbox"?v.entity:v.moisture;if(u&&typeof ee=="string"&&ee!=="none"&&l.set(v.id,`hh:${ee}#${v.id}`),q?.item&&h.push(q.item),!A)continue}if(u){let q=Fu(v,e);q.length&&!a.has(v.id)&&a.set(v.id,{color:[1,.8,.2],level:.8,faces:[{part:"top",color:[1,.8,.2],level:.8}]});for(let ee of q){let ge=v.name||Se(e,v.type);h.push({icon:"wrench-outline",text:ee===v.service?T(e,"hh_service",{name:ge}):T(e,"hh_service2",{name:ge,what:G(e,ee)}),entity:ee})}(v.type==="fridge"||v.type==="fridge_smart")&&Ii(v,e)&&(a.set(v.id,{color:[.45,.85,1],level:1,faces:[{part:"band",color:[.45,.85,1],level:1}]}),h.push({icon:"fridge-alert-outline",text:T(e,"hh_fridge_open",{name:v.name||Se(e,v.type)}),entity:Tt(v)[0]??null}))}let $=v.type==="parking"&&K("auto_pro")&&!!v.car?ho(e,v):null,E=Au(v.type),H=!!E,F=v.type==="home_battery"?v.soc:v.type==="wallbox"?v.status:v.type==="parking"&&$?v.car?.device??$.entities.soc:u&&H?v.remaining??null:null,N=F&&F!=="none"?F:null,O=P??(N?{entity:null,power:null}:void 0);if(!O)continue;let B=v.type==="home_battery"?N??O.entity??O.power:O.entity??O.power??N;l.set(v.id,B);let D=O.entity?e.states[O.entity]:void 0,Y=v.type==="meter"?n.energy.grid_invert&&!v.export:v.type==="home_battery"?n.energy.battery_invert&&!v.charge:!1,j=O.power?he(e.states[O.power],Y):null,ae=v.type==="home_battery"&&v.charge&&v.charge!=="none"?v.charge:v.type==="meter"&&v.export&&v.export!=="none"?v.export:null,se=ae?he(e.states[ae]):null;se!==null&&(j=Math.max(0,j??0)-Math.max(0,se)),O.power&&j!==null&&!i.has(O.power)&&(i.add(O.power),s.push({id:B,powerEntity:O.power,floorId:_.id,x:v.x,z:v.z,power:Math.max(0,j),wallbox:v.type==="wallbox"||void 0}));let fe=typeof v.run_w=="number"&&v.run_w>0?v.run_w:10,Ee=typeof v.run_w=="number"&&v.run_w>0&&j!==null&&j<=v.run_w,Lt=!!O.entity&&/^(switch|input_boolean)\./.test(O.entity)&&j!==null,gt=(j??0)>fe||!Lt&&(D?.state==="on"||D?.state==="running"||ls(D)&&Re(D));H&&this.appliances.set(v.id,{floorId:_.id,x:v.x,z:v.z,entity:O.entity??O.power??v.id,running:gt});let bt=null;if(u&&H){let q=v.remaining&&v.remaining!=="none"?e.states[v.remaining]:void 0,ee=Gs(q),ge=gt||!O.power&&!O.entity&&(ee??0)>0,je=Tt(v),ot=Co=>je.some(kr=>{let it=e.states[kr];return!!it?.last_changed&&Date.parse(it.last_changed)>Co}),Ho=this.finished.update(v.id,ge,ot),Un=v.name||(O.entity?G(e,O.entity):Se(e,v.type));ge?(gt||a.set(v.id,dm(E)),ee!==null&&!qs(D,O.power?j:null,fe)&&(bt=T(e,"hh_left",{t:Ru(ee)}),h.push({icon:"timer-outline",text:`${Un}: ${bt}`,entity:v.remaining??O.entity}))):(js(D)||js(q)||Ho)&&(bt=T(e,"hh_done"),a.set(v.id,{color:[.35,1,.55],level:.9,faces:[{part:"top",color:[.35,1,.55],level:.9}]}),h.push({icon:"check-circle-outline",text:T(e,"hh_finished",{name:Un}),entity:O.entity??O.power}))}if($&&Ln(e,v)){let q=[];if($.soc!==null){let ee=$.soc>=50?[.3,1,.5]:$.soc>=20?[1,.8,.25]:[1,.3,.25];q.push({part:"band",color:ee,level:$.charging?1:.6})}if($.locked===!1&&q.push({part:"lights",color:[1,.42,.02],level:1}),$.climateOn){let ee=$.entities.climate?e.states[$.entities.climate]:void 0,ge=!!ee&&(ee.attributes.hvac_action==="cooling"||ee.state==="cool");q.push({part:"cabin",color:ge?[.45,.8,1]:[1,.55,.22],level:.35})}q.length&&a.set(`${v.id}:vehicle`,{color:q[0].color,level:q[0].level,faces:q})}if(v.type==="radiator"&&(D&&V(D.entity_id)==="climate"||v.heat_sensor)){let q=D&&V(D.entity_id)==="climate"?D.attributes:null;if(sd(e,v.heat_sensor)??q?.hvac_action==="heating"){let ge=q&&typeof q.temperature=="number"&&typeof q.current_temperature=="number"?q.temperature-q.current_temperature:1;a.set(v.id,{color:[1,.42,.1],level:Math.min(1,.45+.25*Math.max(0,ge))})}else p.has(v.id)&&a.delete(v.id)}else if(v.type==="ac_unit"&&D&&V(D.entity_id)==="climate"){let q=cd(D);q&&a.set(v.id,q)}else if(E&&gt)a.set(v.id,dm(E));else if(v.type==="stove"||Kr(v.type)){let q=ld(D,gt);q>0&&a.set(v.id,{color:[1,.05,.01],level:q,faces:[{part:"burners",color:[1,.05,.01],level:q}]})}let Ot=ve(v.type),Nt=!!Ot&&!Ot.light&&Ot.parts.some(q=>q.glow);if(D&&Nt&&K("sound")&&V(D.entity_id)==="media"&&D.state==="playing"&&!di(v.type)){let q=typeof D.attributes.volume_level=="number"?D.attributes.volume_level:.5;a.set(v.id,{color:_s(D)??[.22,.88,1],level:.5+.5*q,ring:!0,plain:!0})}if(D&&di(v.type)&&!Kr(v.type)&&!(Qo(v.type)&&V(D.entity_id)==="cover")){let q=K("screens"),ee=V(D.entity_id)==="light"?ct(D):null,ge=V(D.entity_id)==="media"&&["playing","on","paused","idle"].includes(D.state),je=q&&V(D.entity_id)==="media"?_s(D):ee?ee.color:Re(D)||ge?[.22,.88,1]:null,ot=q&&V(D.entity_id)==="media"?D.attributes.entity_picture??null:null;je&&a.set(v.id,{color:je,level:D.state==="playing"?1:.6,picture:ot,ring:Nt&&K("sound")&&D.state==="playing"})}if(D&&!I.length&&Ot?.family==="towel_radiator"&&Re(D)&&a.set(v.id,{color:[1,.55,.25],level:.85,faces:[{part:"all",color:[1,.55,.25],level:.85}]}),d.has(B))continue;t.add(B);let yr=O.entity?V(O.entity):null,xr=_.rooms.find(q=>q.points.length>=3&&U([v.x,v.z],q.points)),nt=D&&fc(v.type)&&D.entity_id.startsWith("water_heater.")?d0(e,D):null;r.push({id:B,floorId:_.id,roomId:xr?.id??null,x:v.x,z:v.z,y:um(v)+me(_,v),icon:v.icon?Ke(v.icon):nt?Ke("water-boiler"):At(yr??"switch"),name:v.name||(O.entity?G(e,O.entity):Se(e,v.type)),ownName:v.name||void 0,showName:!!v.show_name,text:bt??($?this.carText(e,$,!!D&&!or.has(D.state.toLowerCase())):v.type==="home_battery"?this.batteryText(e,N,j):v.type==="wallbox"?this.wallboxText(e,N,j):v.type==="meter"?this.meterText(e,j):nt?nt.text:D&&!Lt?we(e,D):Ee?T(e,"pin_standby"):j!==null?le(e,Math.max(0,j)):""),active:bt?!0:$?$.charging:nt?nt.on:D&&!Lt?Re(D):(j??0)>(typeof v.run_w=="number"&&v.run_w>0?v.run_w:5),unavailable:D?Q(D):!1,glow:null,furnitureId:v.id,energyDevice:v.type==="inverter"||v.type==="home_battery"||v.type==="wallbox"||v.type==="meter"||!!$,...Ee?{standby:Ee}:{},show:v.marker??($||bt?"always":void 0),fromFurniture:!0})}if(c.length){let _=new Map(r.filter(v=>v.furnitureId).map(v=>[v.furnitureId,v]));for(let{floor:v,item:k,sensor:P}of c){let I=ea(e,P,6),z=_.get(k.id),A=P.entity_id;if(z&&!z.id.startsWith("lamp:")){if(this.furnitureLinks.get(k.id)?.power===A&&z.show!=="no_power")continue;z.id===A?z.text=I:k.clients!==A&&k.water_temp!==A&&!z.text.split(" \xB7 ").includes(I)&&(z.text=[z.text,I].filter(Boolean).join(" \xB7 ")),z.full=!0,z.readout=!0;continue}let C=v.rooms.find($=>$.points.length>=3&&U([k.x,k.z],$.points));r.push({id:A,floorId:v.id,roomId:C?.id??null,furnitureId:k.id,fromFurniture:!0,x:k.x,z:k.z,y:z?.y??um(k)+me(v,k),name:k.name||G(e,A),ownName:k.name||void 0,showName:!!k.show_name,icon:k.icon?Ke(k.icon):At("sensor"),text:I,show:k.marker??void 0,full:!0,readout:!0,active:!0,unavailable:!1,glow:null}),l.has(k.id)||l.set(k.id,A)}}let b=n.settings.household;if(b?.bin_next_only||typeof b?.bin_days=="number"){let _=Pu(this.binHolos.filter(v=>!v.icon),{nextOnly:b.bin_next_only,ahead:b.bin_days});this.binHolos=this.binHolos.filter(v=>v.icon||_.has(v.id))}let f=n.settings.household?.notes,m=f&&f!=="none"?e.states[f]:void 0;if(u&&m&&!Q(m)&&m.state.trim()){let _=m.state.split(/\s*(?:\||\n|;)\s*/).map(v=>v.trim()).filter(Boolean).slice(0,8);h.unshift(..._.map(v=>({icon:"pin-outline",text:v,entity:f})))}if(u&&this.dayEvents.length){let _=h.findIndex(v=>v.icon!=="pin-outline");h.splice(_<0?h.length:_,0,...ku(this.dayEvents,new Date,e.language))}this._household=h.filter((_,v)=>h.findIndex(k=>k.text===_.text)===v),this.cameraScreens=0;let w=ms(e,n.floors),S=K("screens");for(let _ of n.floors)for(let v of _.furniture){if(!S||!v.pictures?.length||!di(v.type)||v.type==="fridge_smart"&&w.get(v.id)?.right)continue;let k=v.pictures.find(z=>gd(e,z));if(!k)continue;let P=this.pictureUrl(k.image),I=v.screen_bg==="white"?[.92,.94,1]:[.08,.08,.1];P&&a.set(v.id,{color:I,level:1,picture:P,plain:!0})}for(let _ of n.floors)for(let v of _.furniture){if(v.type!=="neon_sign")continue;let k=this.furnitureLinks.get(v.id)?.entity??null,P=bh(v,k?e.states[k]:void 0,!!k),I=_h(gh(v.sign_text),P.color,P.on,P.level,Math.max(.05,v.w)/Math.max(.05,v.h));a.set(v.id,{color:[.015,.015,.03],level:1,picture:I,plain:!0})}let x=new Map;for(let _ of n.floors)for(let v of _.furniture){if(!Ur(ve(v.type)))continue;let k=v.fan&&v.fan!=="none"?v.fan:this.furnitureLinks.get(v.id)?.entity??null,P=k?e.states[k]:void 0,I=k?.split(".")[0];x.set(v.id,I==="fan"?ui(P):I!=="light"&&P&&Re(P)?.6:0)}this.viewer?.setSpinSpeeds(x),this.viewer?.setLiveStates(e.states,_=>this.furnitureLinks.get(_)?.entity??null);for(let _ of p.values())_.top?a.set(_.furnitureId,{color:_.color,level:_.level,faces:[{part:"strata",color:_.color,top:_.top,level:_.level}]}):_.plate?a.set(_.furnitureId,{color:_.color,level:_.level,faces:[{part:"plate",color:_.color,level:_.level}]}):_.band&&a.set(_.furnitureId,{color:_.color,level:_.level,faces:[{part:"band",color:_.color,level:_.level}]});for(let _ of this.scene)_.kind==="screen"&&(a.set(_.furnitureId,{color:_.color??[.06,.08,.14],level:_.level??1,picture:_.picture,plain:!0}),_.popup&&l.set(_.furnitureId,`popup:${_.popup}`));return this.watchCameras(this.cameraScreens>0||!!this._through||this.cameraWall||this.projecting),{markers:r,consumers:s,screens:a,targets:l}}watchHousehold(e,n){let t=n.floors.flatMap(c=>c.furniture).filter(c=>c.type==="waste_bin"||c.type==="mailbox"),i=(n.settings.household?.calendars??[]).filter(c=>typeof c=="string"&&c.startsWith("calendar.")),r=K("household")&&(t.length>0||i.length>0)&&!this.replay,s=r?yu(n.floors):[],a=`${s.join(",")}|${i.join(",")}`;if(!r){clearInterval(this.householdTimer),this.householdTimer=void 0,this.pickupKey="",this.dayEvents=[];return}let l=async c=>{let[d,u]=await Promise.all([s.length?Mi(c,s):null,i.length?xu(c,i):null]);d&&(this.pickups=d),this.dayEvents=u??[],this.syncDevices(!0)};(a!==this.pickupKey||!this.householdTimer)&&(this.pickupKey=a,clearInterval(this.householdTimer),this.householdTimer=setInterval(()=>!document.hidden&&void l(this.hass??e),6e5),s.length||i.length?l(e):this.dayEvents=[])}gangItem(e,n,t,i,r,s){let a=oo(t),l=t.type==="wall_socket",c=[],d=0,u=0,h=null,p=!1;if(a.forEach((_,v)=>{let k=_.entity&&_.entity!=="none"?_.entity:null,P=_.power&&_.power!=="none"?_.power:null;if(!k&&!P)return;u++;let I=k?e.states[k]:void 0,z=P?he(e.states[P]):null;if(P&&z!==null&&(h=(h??0)+Math.max(0,z),s.has(P)||(s.add(P),i.push({id:k??P,powerEntity:P,floorId:n.id,x:t.x,z:t.z,power:Math.max(0,z)}))),I&&!Q(I)&&(p=!0),!(I?Re(I):(z??0)>5))return;d++;let C=I&&V(I.entity_id)==="light"?ct(I):null;if(!l){c.push({part:"gang",index:v,of:a.length,color:C?C.color:[.22,.88,1],level:.5,accent:!C});return}let $=C?C.color:[.35,1,.55];c.push({part:"gang",index:v,of:a.length,color:$,level:z!==null?Math.min(1,.55+z/1500):.8})}),c.length&&r.set(t.id,{color:c[0].color,level:c[0].level,faces:c}),!u)return null;let b=oi(t),f=b[0]??null,m=f?e.states[f]:void 0,w=n.rooms.find(_=>_.points.length>=3&&U([t.x,t.z],_.points)),S=h,x=Pd(this.floorWalls(n),t,n.height,me(n,t));return{id:`gangs:${t.id}`,floorId:n.id,roomId:w?.id??null,x:x.x,z:x.z,y:t.h+.2+x.y,icon:Ke(t.icon||(l?"power-socket-de":"light-switch")),name:t.name||(b.length===1&&f?G(e,f):Se(e,t.type)),ownName:t.name||void 0,showName:!!t.show_name,text:u>1?`${d}/${u}${S!==null?` \xB7 ${le(e,S)}`:""}`:S!==null?le(e,S):m?we(e,m):"",active:d>0,unavailable:!!f&&!p,glow:null,power:S??void 0,furnitureId:t.id,show:t.marker??void 0,fromFurniture:!0}}techItem(e,n,t,i,r){let s=k=>typeof k=="string"&&k!=="none"?k:null,a=s(t.entity),l=a?e.states[a]:void 0,c=n.rooms.find(k=>k.points.length>=3&&U([t.x,t.z],k.points)),d={floorId:n.id,roomId:c?.id??null,x:t.x,z:t.z,ownName:t.name||void 0,showName:!!t.show_name,glow:null,furnitureId:t.id,fromFurniture:!0};if(t.type==="wifi_ap"){let k=s(t.clients),P=k?e.states[k]:void 0,I=P&&Number.isFinite(Number(P.state))?Math.round(Number(P.state)):null,z=a?bs(l):P?bs(P):null;if(z!==null){let C=z?[.25,.6,1]:[1,.25,.2];i.set(t.id,{color:C,level:.85,faces:[{part:"apring",color:C,level:.85}]})}let A=a??k;return!A||r.has(A)?null:(r.add(A),{...d,id:A,y:me(n,t)-(t.variant==="wall"?-t.h-.2:.3),icon:Ke(t.icon||"access-point"),name:t.name||G(e,A),text:z===!1?T(e,"ap_offline"):I!==null?T(e,"ap_clients",{n:I}):l?we(e,l):"",active:z===!0,unavailable:z===!1,show:t.marker??(z===!1?"always":void 0),energyDevice:I!==null})}let u=l?V(l.entity_id):null,h=s(t.power),p=h?he(e.states[h]):null,b=typeof t.run_w=="number"&&t.run_w>0?t.run_w:30,f=l?.attributes.hvac_action==="heating"||u==="switch"&&l?.state==="on"||(p??0)>b;(f||l&&!["off","unavailable","unknown"].includes(l.state))&&i.set(t.id,{color:[1,.45,.15],level:f?.9:.3,faces:[{part:"band",color:[1,.45,.15],level:f?.9:.3}]});let w=s(t.water_temp),S=w?e.states[w]:void 0,x=S&&Number.isFinite(Number(S.state))?Number(S.state):typeof l?.attributes.current_temperature=="number"?l.attributes.current_temperature:null,_=S?.attributes.unit_of_measurement??"\xB0C",v=a??w??h;return!v||r.has(v)?null:(r.add(v),{...d,id:v,y:me(n,t)+t.h+.25,icon:Ke(t.icon||"water-boiler"),name:t.name||(a?G(e,a):Se(e,t.type)),text:x!==null?`${ie(e,Math.round(x))} ${_}${f?" \xB7 \u{1F525}":""}`:l?we(e,l):"",active:f,unavailable:l?Q(l):!1,power:p??void 0,show:t.marker??void 0,energyDevice:x!==null})}floorWalls(e){let n=this.wallCache.get(e);if(!n){let t=this.building?.settings;n=kt(e.rooms,{exterior:t?.wall_exterior??.24,interior:t?.wall_interior??.12},e.walls??[]).walls,this.wallCache.set(e,n)}return n}wallCache=new WeakMap;renderGangMenu(){let e=this._gangMenu,n=this.hass,t=e&&this.building?.floors.flatMap(s=>s.furniture).find(s=>s.id===e.furnitureId);if(!e||!n||!t)return y;let i=t.type==="wall_socket";return g`<div class="hs3d-menu-backdrop" @click=${()=>this._gangMenu=null}></div>
      <div class="hs3d-swipe hs3d-info hs3d-gang-menu" style="left:${e.x}px;top:${e.y}px">
        <span>${t.name||Se(n,t.type)}</span>
        ${oo(t).map((s,a)=>{let l=s.entity&&s.entity!=="none"?s.entity:null,c=l?n.states[l]:void 0,d=s.power&&s.power!=="none"?he(n.states[s.power]):null,u=`${i?"\u{1F50C}":"\u25AD"} ${a+1} \xB7 ${l?G(n,l):"\u2013"}`;return g`<button class="hs3d-chip ${c&&Re(c)?"hs3d-gang-on":""}" ?disabled=${!l||(c?Q(c):!0)}
            @click=${()=>{l&&(this.confirmSet.has(l)&&!confirm(T(n,"confirm_switch",{name:G(n,l)}))||Li(n,l))}}>${u}${c?g` <small>${we(n,c)}${d!==null?` \xB7 ${le(n,Math.max(0,d))}`:""}</small>`:y}</button>`})}
      </div>`}householdState(e,n,t){let i=l=>{let c=parseInt(l.slice(1),16);return[(c>>16&255)/255,(c>>8&255)/255,(c&255)/255]};if(t.type==="waste_bin"){let l=typeof t.bin_source=="string"&&t.bin_source!=="none"?t.bin_source:null;if(!l)return null;let c=Vs(t,e,this.pickups,new Date,{from:this.building?.settings.household?.bin_from,until:this.building?.settings.household?.bin_until});if(!c)return null;let d=c.days===0?T(e,"bin_today"):c.days===1?T(e,"bin_tomorrow"):T(e,"bin_in_days",{n:c.days}),u=i(wu(t)[1]),h=Math.max(...u),b=h-Math.min(...u)<.12?[.92,.95,1]:u.map(x=>Math.min(1,x/Math.max(.001,h)*1.05)),f=t.name||T(e,`bin_kind_${t.bin_kind??"rest"}`),m=vo(t,e),w=`#${b.map(x=>Math.round(x*255).toString(16).padStart(2,"0")).join("")}`,S=m?T(e,"bin_out_done"):d;return this.binHolos.push({id:t.id,floorId:n.id,x:t.x,z:t.z,y:me(n,t)+t.h,r:Math.max(t.w,t.d)/2,name:f,color:w,when:S,soon:c.days<=1&&!m,days:c.days,out:m}),{item:c.days<=1?{icon:m?"check-circle-outline":"trash-can-outline",text:`${f}: ${S}`,entity:l,hot:c.glow&&!m}:void 0}}if(t.type!=="mailbox"){let l=Us(t,e),c=[1,.55,.12],d=t.name||Se(e,t.type);return l?(this.binHolos.push({id:t.id,floorId:n.id,x:t.x,z:t.z,y:me(n,t)+t.h,r:Math.max(t.w,t.d)/2,name:d,color:"#ff8c1f",when:T(e,"hh_thirsty"),soon:!0,days:-1,icon:"plant"}),{screen:{color:c,level:.9,faces:[{part:"band",color:c,level:.9}]},item:{icon:"watering-can-outline",text:T(e,"hh_plant",{name:d}),entity:t.moisture??null,hot:!0}}):null}let r=typeof t.entity=="string"&&t.entity!=="none"?t.entity:null;if(!r)return null;let s=Tu(t,e),a=[1,.62,.15];return s&&this.binHolos.push({id:t.id,floorId:n.id,x:t.x,z:t.z,y:me(n,t)+t.h,r:Math.max(t.w,t.d)/2,name:t.name||Se(e,t.type),color:"#ffb547",when:T(e,"mailbox_post"),soon:!0,days:-1,icon:"mail"}),{screen:s?{color:a,level:1,faces:[{part:"top",color:a,level:1},{part:"band",color:a,level:.8}]}:void 0,item:s?{icon:"email-alert-outline",text:t.name?`${t.name}: ${T(e,"mailbox_post")}`:T(e,"mailbox_post"),entity:r,hot:!0}:void 0}}robotPaths(e,n){let t=this.replay;if(!t)return[];let i=[];for(let r of n.floors){let s=r.rooms.filter(a=>a.points.length>=3);for(let a of r.furniture){if(!Zt(a.type))continue;let l=this.furnitureLinks?.get(a.id)?.entity??null;if(!l)continue;let c=t.robotRooms(l,po(e,l,a.room_sensor)),d=[];for(let u of c){let h=vs(e,s,u),p=h?ze(h.points):null,b=d[d.length-1];p&&(!b||b[0]!==p[0]||b[1]!==p[1])&&d.push([p[0],p[1]])}d.length&&i.push({floorId:r.id,points:d})}}return i}trailNow(e,n){let t=this.now(),i=To(e,n),r=this.replay?this.replay.rows(i.map(a=>a.entity),t-Io,t):this.trailRows,s=i.map(a=>{let l=e.states[a.entity];return{entity:a.entity,state:l?.state,lastChanged:l?.last_changed?Date.parse(l.last_changed):void 0}});return op(i,np(r,s,t),t)}watchTrail(){if(clearInterval(this.trailTimer),this.trailTimer=void 0,!this.trail||!K("camera_cockpit")||this.replay){this.trailRows={},this.syncDevices(!0);return}let e=async()=>{let n=this.hass,t=this.building;if(!n||!t||document.hidden)return;let i=To(n,t).map(r=>r.entity);if(i.length){try{let r=await n.callWS({type:"history/history_during_period",start_time:new Date(Date.now()-Io).toISOString(),entity_ids:i,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});this.trailRows=r??{}}catch{this.trailRows={}}this.syncDevices(!0)}};e(),this.trailTimer=setInterval(()=>{e()},6e4)}projecting=!1;projectedCameras(e,n){let t=[];if(cu()){let i=new Set(n.floors.flatMap(r=>r.placements.map(s=>s.entity_id)).filter(r=>V(r)==="camera"));for(let r of i){let s=e.states[r],a=s?.attributes.entity_picture;!a||Q(s)||t.push({id:r,url:a.startsWith("data:")?a:`${a}${a.includes("?")?"&":"?"}fp3d=${this.cameraTick}`})}}return this.projecting=t.length>0,t}watchCameras(e){e&&!this.cameraTimer?this.cameraTimer=setInterval(()=>{document.hidden||(this.cameraTick++,this.syncDevices(!0),(this._through||this.cameraWall)&&this.requestUpdate())},this._low?1e4:5e3):!e&&this.cameraTimer&&(clearInterval(this.cameraTimer),this.cameraTimer=void 0)}pictureUrl(e){if(/^https?:\/\//.test(e))return e;if(e.startsWith("camera:")){let n=this.hass.states[e.slice(7)],t=n?.attributes.entity_picture;return!t||Q(n)?null:(this.cameraScreens++,t.startsWith("data:")?t:`${t}${t.includes("?")?"&":"?"}fp3d=${this.cameraTick}`)}return this.pictureUrls.has(e)?this.pictureUrls.get(e)??null:(this.pictureUrls.set(e,null),tc(this.hass,e).then(n=>{this.pictureUrls.set(e,n),this.syncDevices(!0)},()=>{}),null)}robotObstacles(e,n){let t=new Set(["rug","worktop","table","table_round","coffee_table","chair","office_chair","stool","bar_stool","bench","desk","robot_vacuum","parking","stairwell","radiator","ac_unit","tv_wall","kitchen_wall","led_strip"]);return e.furniture.filter(i=>{if(t.has(i.type)||i.type.startsWith("lamp_")&&i.type!=="lamp_floor"&&i.type!=="lamp_uplight"||i.h<.04||me(e,i)>.12)return!1;let r=ve(i.type);return r&&(r.hole||/table|desk|chair|stool|bench|rug|carpet|mat$/.test(i.type))?!1:U([i.x,i.z],n)||Qt(i).some(s=>U(s,n))}).map(i=>Qt(i))}robotInfos(e,n){let t=[];for(let i of n.floors)for(let r of i.furniture){if(!Zt(r.type))continue;let s=this.furnitureLinks.get(r.id)?.entity??null,a=s?e.states[s]?.state:void 0,l=cs(a)?"cleaning":a==="returning"?"returning":a==="error"?"error":a==="docked"||!a?"docked":"idle",c=r.rotation*Math.PI/180,d=wt(r.type),u=r.d*(d?mc(ve(r.type)):.14),h=[r.x-Math.sin(c)*u,r.z+Math.cos(c)*u],p=_=>({id:_.id,rooms:_.rooms.filter(v=>v.points.length>=3)}),b=p(i).rooms,f=new Set(n.floors.filter(_=>_!==i&&_.furniture.some(v=>Zt(v.type)&&(this.furnitureLinks.get(v.id)?.entity??null)===s)).map(_=>_.id)),m=l==="cleaning"&&s?wd(e,n.floors.map(p),i.id,s,po(e,s,r.room_sensor),f):null,w=m&&n.floors.find(_=>_.id===m.floor.id)||i,S=m?.room??b.find(_=>U(h,_.points)),x=l==="cleaning"&&S?this.robotObstacles(w,S.points):[];t.push({id:r.id,floorId:w.id,rest:h,restHeading:-c,mode:l,room:S?.points??null,roomId:S?.id??null,obstacles:x,...d?{model:{type:r.type,w:r.w,d:r.d,h:r.h}}:{}})}return t}batteryText(e,n,t){let i=n?Number(e.states[n]?.state):Number.NaN,r=[];return Number.isFinite(i)&&r.push(`${ie(e,i,0)} %`),t!==null&&Math.abs(t)>=10&&r.push(`${t<0?"\u25B2":"\u25BC"} ${le(e,Math.abs(t))}`),r.join(" \xB7 ")}meterText(e,n){return n===null?"":Math.abs(n)<5?le(e,0):`${T(e,n<0?"energy_grid_export":"energy_grid_import")} ${le(e,Math.abs(n))}`}wallboxText(e,n,t){let i=n?e.states[n]:void 0,r=String(i?.state??"").toLowerCase(),s=ad(r),a=(t??0)>50||s.charging,l=i?.entity_id.startsWith("binary_sensor.")?r==="on":s.plugged,c=a?T(e,"wallbox_charging"):l?T(e,"wallbox_plugged"):i&&!Q(i)&&!i.entity_id.startsWith("binary_sensor.")?we(e,i):"",d=t!==null&&t>50?le(e,t):"";return[c,d].filter(Boolean).join(" \xB7 ")}stateFaces(e,n){let t=[],i=n.state_entity&&n.state_entity!=="none"&&n.state_entity2&&n.state_entity2!=="none"?[[n.state_entity,n.state_split==="top_bottom"?"bottom":"left"],[n.state_entity2,n.state_split==="top_bottom"?"top":"right"]]:[[n.state_entity,"all"]];for(let[r,s]of i){if(!r||r==="none")continue;let a=e.states[r];if(!a||Q(a)||!(Re(a)||a.state==="home"||a.state==="occupied"||a.state==="on"))continue;let c=V(r)==="light"?ct(a):null;t.push({part:s,color:c?c.color:[1,.71,.28],level:c?c.level:.85})}return t}carText(e,n,t){let i=s=>T(e,s);if(t||n.away!==null){let s=n.away?` \xB7 ${n.away}`:"";return`${i("car_away")}${s}`}let r=[];return n.soc!==null&&r.push(`${ie(e,n.soc,0)} %`),n.range!==null&&r.push(`${ie(e,n.range,0)} ${n.rangeUnit}`),n.charging?r.push(n.chargingW!==null?`\u26A1 ${le(e,n.chargingW)}`:`\u26A1 ${i("car_charging_short")}`):n.plugged&&r.push("\u{1F50C}"),n.locked!==null&&r.push(n.locked?"\u{1F512}":"\u{1F513}"),r.join(" \xB7 ")}ceilingAt(e,n,t){let r=e.rooms.find(l=>l.ceiling_height&&l.points.length>=3&&U([n,t],l.points))?.ceiling_height||e.height,s=this.building;if(!s||!ks(s).some(l=>zd(l,e.elevation+r)&&mi(l,e.elevation)))return r;let a=Rd(s,n,t,e.elevation);return a===null?r:Math.max(.5,Math.min(r,a-e.elevation))}lampMarker(e,n,t,i){let r=i?e.states[i]:void 0,s=ve(t.type),a=Lc[t.type]??s?.light??"floor",l=n.rooms.some(S=>S.points.length>=3&&U([t.x,t.z],S.points)),c=a==="strip"&&!l?lt(n,t.x,t.z)+(t.mount_y??0):t.mount_y!=null&&!s?t.mount_y:s||a==="wall"||a==="strip"?me(n,t):a==="table"?ei(n,t.x,t.z,t.h):a==="bollard"||a==="garden"?lt(n,t.x,t.z):0,d=n.rooms.find(S=>S.points.length>=3&&U([t.x,t.z],S.points)),u=this.ceilingAt(n,t.x,t.z),h=(s?s.mount==="ceiling":["ceiling","downlight","spot","panel","pendant","fan"].includes(a))&&t.mount_y==null,p=h?n.height-u:0,b=s&&h?Math.max(0,c-p):c,f=Xo.has(t.type)&&t.mount_y!=null?Math.min(n.height,t.mount_y+Jo(t.type,t.h)):Math.abs(p)>.01?u:void 0,m=f??n.height,w=s?s.mount==="ceiling"?Math.max(.5,b-.15):b+t.h+.2:{ceiling:m-.3,downlight:m-.25,spot:m-.35,panel:m-.25,pendant:Math.max(.6,m-t.h-.25),fan:Math.max(.6,m-t.h-.25),floor:b+t.h+.25,uplight:b+t.h+.25,table:b+t.h+.2,wall:b+t.h+.2,strip:t.upright?b+t.w+.15:Math.max(.3,b-.2),bollard:b+t.h+.25,garden:b+t.h+.25}[a];return{id:i??`lamp:${t.id}`,floorId:n.id,roomId:d?.id??null,x:t.x,z:t.z,y:w,icon:t.icon?Ke(t.icon):At("light"),name:t.name||(i?G(e,i):Se(e,t.type)),text:r?we(e,r):"",active:r?Re(r):!1,unavailable:r?Q(r):!1,glow:r?ta(ud(dd(ct(r,t.color_entity&&t.color_entity!=="none"?e.states[t.color_entity]:void 0),t.only_color),t.glow_color),t.glow_scale):null,lamp:a,rotation:t.rotation,mirror:!!t.mirror,roll:t.tilt??0,upright:!!t.upright,rise:t.rise??0,fanSpeed:a==="fan"?ui(t.fan&&t.fan!=="none"?e.states[t.fan]:void 0):void 0,size:[t.w,t.d,t.h],base:b,top:f,pickable:!!i,furnitureId:t.id,pack:s?t.type:null,finish:s?t.finish??null:null,lightY:s?s.mount==="ceiling"?b:b+t.h*.85:void 0,effect:!!r&&r.state==="on"&&!t.glow_color&&hd(r)&&typeof r.attributes.effect=="string"&&!/^(none|off|solid|static|normal|white|colou?r|rgb|manual|default|-|)$/i.test(r.attributes.effect.trim()),variant:Oc(t.type,t.variant),show:t.marker??void 0,fromFurniture:!0}}inOpenRoom(e){if(!this.roomId)return!1;if(e.roomId)return e.roomId===this.roomId;let n=this.building?.floors.find(i=>i.id===e.floorId),t=n?re(n).find(i=>i.id===this.roomId):void 0;return!!t&&U([e.x,e.z],t.points)}showPin(e){if(e.id.startsWith("lamp:"))return!1;if(this.furnish&&!e.fromFurniture)return!0;if(e.show==="never"||this.markerMode==="none")return!1;if(e.show==="active")return e.active;if(e.show==="always"||this.markerMode==="all")return!0;if(this.markerMode==="room")return this.inOpenRoom(e);if(e.readout)return!0;if(e.lamp||e.model)return!1;let n=V(e.id);return n==="light"?!1:e.fromFurniture?(e.power??0)>=1||n==="media"&&e.active||!!e.energyDevice&&!!e.text:!0}openingTargets(){let e=new Map;for(let[n,t]of this.openingLinks??[]){if(t.lock&&!t.cover||hs(t.cover)){e.set(n,`opening:${n}`);continue}let i=t.cover??t.contact??t.tilt;i&&e.set(n,i)}return e}scheduleThumbs(e=2400){clearTimeout(this.thumbTimer);let n=++this.thumbEpoch,t=this.building?.floors.filter(r=>r.rooms.some(s=>s.points.length>=3))??[];if(!this.floorThumbs||t.length<2||this.clean){this._thumbs=[];return}let i=Math.max(e,this.thumbsAt+(this._low?8e3:4e3)-Date.now());this.thumbTimer=setTimeout(()=>{let r=this.viewer;if(!r||this.dimmed&&this._thumbs.length)return;if(document.hidden){this.scheduleThumbs(3e3);return}this.thumbsAt=Date.now();let s=[],a=this.narrowThumbs?104:150,l=this.narrowThumbs?78:112,c=d=>{if(!(n!==this.thumbEpoch||r!==this.viewer||!this.isConnected)){if(document.hidden){this.scheduleThumbs(3e3);return}try{s.push(...r.floorThumbnails(a,l,t[d].id))}catch{}d+1<t.length?this.thumbTimer=setTimeout(()=>c(d+1),120):this._thumbs=s}};c(0)},i)}get narrowThumbs(){return this._narrowStage}renderThumbs(){if(!this._thumbs.length||!this.building)return y;let e=new Map(this.building.floors.map(r=>[r.id,r.name])),n=[...this._thumbs].sort((r,s)=>(this.building.floors.find(a=>a.id===s.floorId)?.elevation??0)-(this.building.floors.find(a=>a.id===r.floorId)?.elevation??0)),t=this._thumbsCompact,i=()=>{this._thumbsCompact=!t;try{localStorage.setItem("homestudio.thumbs_compact",this._thumbsCompact?"1":"0")}catch{}};return g`<nav class="hs3d-thumbs ${this.narrowThumbs?"hs3d-thumbs-small":""} ${t?"hs3d-thumbs-compact":""}" aria-label=${T(this.hass,"floors")}>
      <button class="hs3d-thumbs-fold" title=${T(this.hass,t?"thumbs_show":"thumbs_fold")} aria-label=${T(this.hass,t?"thumbs_show":"thumbs_fold")} @click=${i}>${t?"\u25B8":"\u25C2"}</button>
      <button class="hs3d-thumb hs3d-thumb-house" aria-pressed=${this.floorId===null} @click=${()=>this.fire("floor-tap",{floorId:null})}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 11l9-7 9 7M5 10v10h14V10" /></svg>
        <span>${T(this.hass,"all_floors")}</span>
      </button>
      ${n.map(r=>g`<button class="hs3d-thumb" aria-pressed=${this.floorId===r.floorId} @click=${()=>this.fire("floor-tap",{floorId:r.floorId})}>
          ${t?y:g`<img src=${r.url} alt="" />`}
          <span>${e.get(r.floorId)??""}</span>
        </button>`)}
    </nav>`}runDeviceAction(e,n){let t=hh(this.deviceActions,e,n,this.ro);return t?(t.action==="more-info"&&ke(this,t.entity??e),t.action==="navigate"&&(history.pushState({from:location.pathname},"",t.navigation_path),window.dispatchEvent(new CustomEvent("location-changed",{bubbles:!0,composed:!0,detail:{replace:!1}}))),!0):!1}onDeviceHold(e,n,t){if(this.runDeviceAction(e,!0))return;if(e.startsWith("opening:"))return this.onOpeningTap(e.slice(8),n,t,!0);if(/^(module|popup|trail|lamp):/.test(e))return this.onDeviceTap(e,n,t);if(e.startsWith("gangs:")){let r=this.building?.floors.flatMap(a=>a.furniture).find(a=>a.id===e.slice(6)),s=r?oi(r):[];s.length===1?this.onDeviceHold(s[0],n,t):this.onDeviceTap(e,n,t);return}if(this.ro){this.onDeviceTap(e,n,t);return}if(K("auto_pro")&&this.hass&&this.building)for(let r of this.building.floors)for(let s of r.furniture){if(s.type!=="parking"||!s.car)continue;let a=ho(this.hass,s);if([s.entity,s.car.device,...Object.values(a.entities)].filter(c=>!!c&&c!=="none").includes(e)){this._menu={entity:e,x:n,y:t,car:a};return}}let i=V(e);i==="light"||i==="cover"||i==="switch"||i==="fan"||i==="lock"||i==="camera"?this._menu={entity:e,x:n,y:t}:ke(this,e)}onDeviceSwipe(e,n,t,i,r){let s=this.hass?.states[e];if(this.ro)return!1;if(n==="start"){if(!s||Q(s)||this.confirmSet.has(e))return!1;let l=V(e);if(l==="light"&&xa(s).dim){let c=s.state==="on"?typeof s.attributes.brightness=="number"?Math.round(s.attributes.brightness/2.55):100:0;return this._swipe={entity:e,kind:"light",start:c,value:c,x:i,y:r},this.swipeFar=0,!0}if(l==="cover"&&ka(s)){let c=s.attributes.current_position;return this._swipe={entity:e,kind:"cover",start:c,value:c,x:i,y:r},this.swipeFar=0,!0}return!1}let a=this._swipe;if(!a||a.entity!==e)return!1;if(n==="move"){this.swipeFar=Math.max(this.swipeFar,Math.abs(t));let l=Math.abs(t)<=ja?0:t-Math.sign(t)*ja,c=Math.round(Math.min(100,Math.max(0,a.start-l/220*100)));c!==a.value&&(this._swipe={...a,value:c});let d=performance.now();a.kind==="light"&&c!==a.start&&d-this.swipeSent>350&&(this.swipeSent=d,this.applySwipe())}else{if(clearTimeout(this.swipeTimer),this.swipeFar<=ja)return this._swipe=null,this.onDeviceTap(e,i,r),!0;a.value!==a.start&&this.applySwipe(),this.swipeTimer=setTimeout(()=>this._swipe=null,700)}return!0}applySwipe(){let e=this._swipe;!e||!this.hass||(e.kind==="light"?e.value<=0?this.hass.callService("light","turn_off",{entity_id:e.entity}):this.hass.callService("light","turn_on",{entity_id:e.entity,brightness_pct:e.value}):this.hass.callService("cover","set_cover_position",{entity_id:e.entity,position:e.value}))}goTo(e){if(this._find=null,e.kind==="room"){this.fire("room-tap",{floorId:e.floorId,roomId:e.roomId});return}this.floorId!==e.floorId&&this.fire("floor-tap",{floorId:e.floorId}),setTimeout(()=>this.viewer?.focus(e.floorId,e.x,e.z,e.y,e.entity),120)}renderBinInfo(){let e=this._binInfo,n=this.hass,t=e&&this.building?.floors.flatMap(d=>d.furniture).find(d=>d.id===e.furnitureId);if(!e||!n||!t)return y;let i=Su(t,n,this.pickups),r=new Date;r.setHours(0,0,0,0);let s=d=>{let u=Math.round((d.getTime()-r.getTime())/864e5);return u===0?T(n,"bin_today"):u===1?T(n,"bin_tomorrow"):d.toLocaleDateString(n.language||void 0,{weekday:"short",day:"numeric",month:"numeric"})},a=t.name||T(n,`bin_kind_${t.bin_kind??"rest"}`),l=vo(t,n),c=d=>{d.stopPropagation(),typeof t.bin_out=="string"&&Li(n,t.bin_out),clearTimeout(this.binInfoTimer),this.binInfoTimer=setTimeout(()=>this._binInfo=null,6e3)};return g`<div class="hs3d-swipe hs3d-info hs3d-bin-info" style="left:${e.x}px;top:${e.y}px" @click=${()=>this._binInfo=null}>
      <span>🗑 ${a}</span>
      ${i.length?i.map(d=>g`<b>${s(d.day)}${d.summary&&d.summary!==a?g` <small>· ${d.summary}</small>`:y}</b>`):g`<b>${T(n,"bin_none")}</b>`}
      ${$u(t)&&!this.ro?g`<button class="hs3d-bin-out ${l?"hs3d-bin-out-on":""}" aria-pressed=${l} @click=${c}>${l?T(n,"bin_out_done"):T(n,"bin_out_mark")}</button>`:l?g`<small>${T(n,"bin_out_done")}</small>`:y}
    </div>`}renderHousehold(){if(!this._household.length||!this.householdCard||!K("household")||this.panelOpen)return y;let e=()=>{this._hhFolded=!this._hhFolded,s0("homestudio.hhFolded",this._hhFolded)};return g`<div class="hs3d-hh ${this._hhFolded?"hs3d-hh-folded":""}">
      <button class="hs3d-hh-head" aria-expanded=${!this._hhFolded} @click=${e}>🏠 ${T(this.hass,"hh_title")} <b>${this._household.length}</b></button>
      ${this._hhFolded?y:this._household.map(n=>g`<button class="hs3d-hh-row ${n.hot?"hs3d-hh-hot":""}" ?disabled=${!n.entity} @click=${()=>n.entity&&(this.ro?this.showInfo(n.entity,0,0):ke(this,n.entity))}>
              <span class="hs3d-hh-icon"><ha-icon icon=${`mdi:${n.icon}`} style="--mdc-icon-size:18px"></ha-icon></span><span>${n.text}</span>
            </button>`)}
    </div>`}renderClock(){let e=this.clock;if(!e||e==="off"||!this.hass)return this.clockTimer&&(clearInterval(this.clockTimer),this.clockTimer=void 0),y;this.clockTimer??=setInterval(()=>this._clockTick=Date.now(),3e4);let n=new Date(this.now()),t=(this.hass.language||"en").replace("_","-"),i=this.hass.config?.time_zone,r=s=>{try{return n.toLocaleString(t,i?{...s,timeZone:i}:s)}catch{return n.toLocaleString(t,s)}};return g`<div class="hs3d-clock hs3d-clock-${e}" aria-hidden="true"><b>${r({hour:"2-digit",minute:"2-digit",...jn(this.hass)})}</b><span>${r({weekday:"short",day:"numeric",month:"short"})}</span></div>`}renderAlerts(){let e=this.building;if(!this._alerts.length||!e)return y;let n=this._alerts.slice(0,3);return g`<div class="hs3d-alert-banner" role="alert">
      ${n.map(t=>g`<button class="hs3d-alert hs3d-alert-${t.kind}" title=${Et(this.hass,e,t)} @click=${()=>this.jumpTo(t)}>${Et(this.hass,e,t)}</button>`)}
      ${this._alerts.length>3?g`<span class="hs3d-alert-more">+${this._alerts.length-3}</span>`:y}
    </div>`}renderScenes(){let e=this.building;if(!this.scenes||!this.roomId||this.panelOpen||!e||!this.hass||this.ro)return y;let n=e.floors.flatMap(r=>re(r)).find(r=>r.id===this.roomId),t=n?ye(this.hass,n.area_id).filter(r=>V(r)==="scene"||V(r)==="script").slice(0,6):[];if(!t.length)return y;let i=n?.area_id?this.hass.areas?.[n.area_id]?.name:void 0;return g`<div class="hs3d-scenes">
      ${t.map(r=>g`<button class="hs3d-chip" aria-pressed=${this._sceneFired===r} @click=${()=>this.runScene(r)}>${G(this.hass,r,i)}</button>`)}
    </div>`}async syncPets(){let e=this.building,n=this.viewer,t=e?.settings.pets?.on!==!1&&this.petsOn!==!1,i=t?e?.settings.pets?.list??[]:[],r=t&&!!e?.floors.some(s=>s.furniture.some(a=>/:aquarium(_large)?$/.test(a.type)));if(!n||!e||!K("fun_pets")||!i.length&&!r){this.pets?.dispose(),this.pets=null,this.petsFor=null;return}if(this.pets){this.petsFor!==e&&(this.petsFor=e,this.pets.update(e,i));return}if(!this.petsLoading){this.petsLoading=!0;try{let[s,a,l]=await Promise.all([$a(),Nn(),Ia()]);if(this.viewer!==n||this.building!==e||this.pets||!this.isConnected)return;this.petsFor=this.building,this.pets=s.startPets({lib:a.funLib,FloorMap:l.FloorMap,viewer:this.viewer,building:this.building,pets:this.building?.settings.pets?.on!==!1&&this.petsOn!==!1?this.building?.settings.pets?.list??[]:[],night:()=>this.hass?.states["sun.sun"]?.state==="below_horizon",base:(c,d)=>me(c,d),closedDoors:()=>{let c=new Set,d=this.hass?.states??{};for(let u of this.building?.floors??[])for(let h of u.openings)h.type==="door"&&h.contact&&d[h.contact]?.state==="off"&&c.add(h.id);return c}})}catch(s){console.error("HomeStudio: the pets failed to load",s)}finally{this.petsLoading=!1}}}async syncGhost(){let e=this.building,n=!!e&&K("fun_halloween")&&e.settings.halloween?.ghost!==!1&&this.ghostOn!==!1;if(!this.viewer||!n){this.ghost?.dispose(),this.ghost=null;return}if(this.ghost){this.ghost.update(e);return}if(!this.ghostLoading){this.ghostLoading=!0;try{let[t,i]=await Promise.all([$a(),Nn()]);if(!this.viewer||this.ghost||!this.building)return;this.ghost=t.startGhost({lib:i.funLib,viewer:this.viewer,building:this.building,night:()=>this.hass?.states["sun.sun"]?.state==="below_horizon"})}catch(t){console.error("HomeStudio: the ghost failed to load",t)}finally{this.ghostLoading=!1}}}walkHere(){this.startWalk()}async startWalk(){qt("walk");let e=this.building,n=this.viewer;if(!e||!n||this._walk)return;let t=this.roomId,i=e.floors.filter(h=>h.rooms.some(p=>p.points.length>=3)),s=(t?i.find(h=>h.rooms.some(p=>p.id===t)):void 0)??i.find(h=>h.id===this.floorId)??[...i].sort((h,p)=>Math.abs(h.elevation)-Math.abs(p.elevation))[0];if(!s)return;let a;try{a=await Ia()}catch(h){console.error("HomeStudio: the walking feature could not load",h);return}if(this.viewer!==n||this.building!==e||this._walk||!this.isConnected)return;this._walk={room:null,hint:!0},this.walkChanged(!0),await this.updateComplete;let l=this.renderRoot.querySelector(".hs3d-walk-surface");if(!l)return;n.setFloor(s.id,!1),n.setWallMode("auto");let c=new a.FloorMap(e,s),d=t?s.rooms.find(h=>h.id===t):void 0,u;if(d){let h=c.freeNear(ze(d.points));u={x:h[0],z:h[1],yaw:c.openYaw(h),pitch:-.05}}this.walker=new a.WalkCamera(n,c,l,{start:u,onRoom:h=>{this.walkRoomPts=h?.points??null,this._walk&&(this._walk={...this._walk,room:h?.name??null}),this.syncDevices(!0)}}),this.walkKeys=h=>{h.key==="Escape"&&this.stopWalk()},window.addEventListener("keydown",this.walkKeys),setTimeout(()=>{this._walk&&(this._walk={...this._walk,hint:!1})},9e3)}walkChanged(e){this.dispatchEvent(new CustomEvent("walk-change",{detail:{walking:e},bubbles:!0,composed:!0}))}stopWalk(){if(!this.walker&&!this._walk)return;this.walker?.dispose(),this.walker=null,this.walkKeys&&window.removeEventListener("keydown",this.walkKeys),this.walkKeys=null,this._walk=!1,this.walkRoomPts=null,this.walkChanged(!1);let e=this.viewer;e&&(e.setWallMode(this.wallMode),e.setFloor(this.floorId,!0)),this.syncDevices(!0)}renderWalk(){if(!this.walkable||this.ro||!this.building||!this.hass)return y;let e=r=>T(this.hass,r);if(!this._walk&&this.panelOpen)return y;if(!this._walk)return g`<button class="hs3d-walk-btn" title=${e("walk_start")} aria-label=${e("walk_start")} @click=${()=>{this.startWalk()}}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="4.5" r="1.8" /><path d="m9 20 2.5-6 2.5 2.5V21M7.5 11l3-3.5 3.5 1.5 2 3.5M11.5 14l1-5" /></svg>
        <span>${e("walk_title")}</span>
      </button>`;let n=this._walk,t=null,i=(r,s)=>{if(!t)return;let a=44,l=r.clientX-t.cx,c=r.clientY-t.cy,d=Math.hypot(l,c);d>a&&([l,c]=[l/d*a,c/d*a]),s.firstElementChild.style.transform=`translate(${l}px, ${c}px)`,this.walker?.setStick({x:l/a,y:c/a})};return g`<div class="hs3d-walk-surface"></div>
      <div class="hs3d-walk-top">
        <span class="hs3d-walk-room">🚶 ${n.room??e("walk_title")}</span>
        <button class="hs3d-walk-exit" @click=${()=>this.stopWalk()}>✕ ${e("walk_end")}</button>
      </div>
      ${n.hint?g`<div class="hs3d-walk-hint">${e("walk_hint")}</div>`:y}
      <div
        class="hs3d-walk-stick"
        @pointerdown=${r=>{let s=r.currentTarget,a=s.getBoundingClientRect();t={id:r.pointerId,cx:a.left+a.width/2,cy:a.top+a.height/2},s.setPointerCapture(r.pointerId),i(r,s)}}
        @pointermove=${r=>i(r,r.currentTarget)}
        @pointerup=${r=>{t=null,r.currentTarget.firstElementChild.style.transform="",this.walker?.setStick(null)}}
        @pointercancel=${r=>{t=null,r.currentTarget.firstElementChild.style.transform="",this.walker?.setStick(null)}}
      >
        <span></span>
      </div>`}openFind(){this._find=""}renderFind(){let e=this.building;if(!e||!this.hass)return y;if(this._find===null)return g`<button class="hs3d-find-btn" title=${T(this.hass,"find")} aria-label=${T(this.hass,"find")} @click=${()=>this._find=""}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
      </button>`;let n=rp(this.findIndex??=On(this.hass,e),this._find);return g`<div class="hs3d-find ${this.clean?"hs3d-find-up":""}">
      <input
        type="search"
        placeholder=${T(this.hass,"find_placeholder")}
        .value=${this._find}
        @input=${t=>this._find=t.target.value}
        @keydown=${t=>{t.key==="Escape"&&(this._find=null),t.key==="Enter"&&n[0]&&this.goTo(n[0])}}
      />
      <button class="hs3d-find-close" aria-label=${T(this.hass,"close")} @click=${()=>this._find=null}>✕</button>
      ${this._find.trim()?g`<div class="hs3d-find-list">
            ${n.length?n.map(t=>g`<button @click=${()=>this.goTo(t)}>
                    <span class="hs3d-find-icon"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d=${t.icon?zn(t.icon):"M4 10l8-6 8 6v10H4z"} /></svg></span>
                    <span><b>${t.name}</b>${t.where?g`<small>${t.where}</small>`:y}</span>
                  </button>`):g`<p>${T(this.hass,"find_none")}</p>`}
          </div>`:y}
    </div>`}renderCentral(){let e=this.building,n=this.hass;if(!e||!n||!this.central||this._find!==null||this.ro)return y;let t=(m,w)=>T(n,m,w),i=g`<button
      class="hs3d-central-btn ${this._central?"hs3d-central-on":""}"
      title=${t("central")}
      aria-label=${t("central")}
      aria-expanded=${this._central}
      @click=${()=>{this._central=!this._central,this._armed=null}}
    >
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" /></svg>
    </button>`;if(!this._central)return i;let r=this.floorId?e.floors.find(m=>m.id===this.floorId):void 0,s=r?[r]:e.floors,a=s.flatMap(m=>kn(n,m).lights),l=s.flatMap(m=>kn(n,m).covers),c=a.filter(m=>n.states[m]?.state==="on").length,d=!r,u=(m,w,S,x)=>{if(x.length){if(d&&this._armed!==m){this._armed=m,clearTimeout(this.armTimer),this.armTimer=setTimeout(()=>this._armed=null,3500);return}if(this._armed=null,w==="cover"&&(S==="open_cover"||S==="close_cover")){for(let _ of ai(n,x,S==="open_cover"?"open":"close"))n.callService("cover",_.service,_.data);return}n.callService(w,S,{entity_id:x})}},h=(m,w,S,x,_)=>g`<button class="hs3d-btn ${this._armed===m?"hs3d-central-armed":""}" ?disabled=${!_.length} @click=${()=>u(m,S,x,_)}>
        ${this._armed===m?t("central_sure"):t(w)}
      </button>`,p=(e.settings.favorites??[]).filter(m=>n.states[m]),b=this.buttons??e.settings.buttons??[],f=dn()?va(this.sceneHost(n,e)):[];return g`${i}
      <div class="hs3d-central" role="dialog" aria-label=${t("central")}>
        <div class="hs3d-central-top">
          <b>${r?r.name:t("central_house")}</b>
          <button class="hs3d-btn hs3d-central-gear" title=${t("view_settings")} aria-label=${t("view_settings")} @click=${()=>{this._central=!1,this._settingsOpen=!0}}>⚙ ${t("view_settings")}</button>
        </div>
        ${f.length?g`<div class="hs3d-central-favs">
              ${f.map(m=>g`<button class="hs3d-chip" @click=${()=>{this._central=!1,this._sheet={id:m.id,floorId:null,roomId:null}}}><span aria-hidden="true">${m.icon}</span> ${m.title}</button>`)}
            </div>`:y}
        <div class="hs3d-central-row">
          <span>${t("central_lights")}${a.length?g` <small>${c}/${a.length}</small>`:y}</span>
          ${h("lights_on","central_on","light","turn_on",a.filter(m=>n.states[m]?.state==="off"))}
          ${h("lights_off","central_off","light","turn_off",a.filter(m=>n.states[m]?.state==="on"))}
        </div>
        ${l.length?g`<div class="hs3d-central-row">
              <span>${t("central_covers")} <small>${l.length}</small></span>
              ${h("covers_open","central_open","cover","open_cover",l)}
              ${h("covers_close","central_close","cover","close_cover",l)}
            </div>`:y}
        <b>${t("central_favorites")}</b>
        ${p.length?g`<div class="hs3d-central-favs">
              ${p.map(m=>{let[w,S]=ut(m),x=n.states[m],_=w==="homeassistant"&&x?.state==="on";return g`<button
                  class="hs3d-chip"
                  aria-pressed=${_||this._sceneFired===m}
                  ?disabled=${Q(x)}
                  @click=${()=>{n.callService(w,S,{entity_id:m}),this._sceneFired=m,setTimeout(()=>this._sceneFired=null,600)}}
                >
                  ${G(n,m)}
                </button>`})}
            </div>`:b.length?y:g`<p class="hs3d-central-hint">${t("central_no_favorites")}</p>`}
        ${b.length?g`<div class="hs3d-central-favs">
              ${b.map(m=>g`<button
                  class="hs3d-chip hs3d-own-btn"
                  aria-pressed=${i0(n,m)}
                  @click=${w=>{kd(n,w.currentTarget,m),m.action!=="service"&&(this._central=!1)}}
                >
                  ${m.icon?g`<ha-icon .icon=${m.icon.startsWith("mdi:")?m.icon:`mdi:${m.icon}`}></ha-icon>`:y}${m.label}
                </button>`)}
            </div>`:y}
      </div>`}maybeFlyIn(e=!1){let n=this.viewer,t=this.hass?.config?.latitude,i=this.hass?.config?.longitude;!n||!e&&(this.flownIn||!this.building?.settings.flyin)||this.walkable===!1||this.ro||this._low||typeof t!="number"||typeof i!="number"||matchMedia("(prefers-reduced-motion: reduce)").matches||(this.flownIn=!0,n.flyInStart(),this._flyIn={lat:t,lon:i})}flownIn=!1;renderFlyIn(){let e=this._flyIn;return e?g`<hs3d-flyin
      .lat=${e.lat}
      .lon=${e.lon}
      @flyin-dive=${n=>this.viewer?.flyInLand(n.detail.fast)}
      @flyin-done=${()=>this._flyIn=null}
    ></hs3d-flyin>`:y}mediaCardUp(e,n){let t=e.states[n];if(!t||V(n)!=="media")return!1;if(!this.ro&&(this.mediaGrace.get(n)?.until??0)>Date.now()&&Q(t))return!0;let i=[t.attributes.media_title,t.attributes.app_name,t.attributes.source].some(r=>typeof r=="string"&&!!r.trim());return!Q(t)&&(t.state==="playing"||t.state==="paused"&&i&&this.pausedRecently(t))}pausedRecently(e){let n=Date.parse(e.last_changed??"");if(!Number.isFinite(n))return!0;let t=n+t0-Date.now();if(t<=0)return!1;let i=Date.now()+t+500;return(!this.pausedTimer||i<this.pausedDue)&&(clearTimeout(this.pausedTimer),this.pausedDue=i,this.pausedTimer=setTimeout(()=>{this.pausedTimer=void 0,this.syncDevices(!0)},t+500)),!0}pausedTimer;pausedDue=0;renderEye(){if(!this.cleanButton||!this.hass||this._find!==null&&!this.clean)return y;let e=T(this.hass,this.clean?"controls_show":"controls_hide");return g`<button
      class="hs3d-eye ${this.clean?"hs3d-eye-clean":""}"
      title=${e}
      aria-label=${e}
      aria-pressed=${this.clean}
      @click=${()=>this.dispatchEvent(new CustomEvent("clean-toggle",{bubbles:!0,composed:!0}))}
    >
      ${this.clean?Ae`<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 6a9.8 9.8 0 0 1 9 6 9.8 9.8 0 0 1-9 6 9.8 9.8 0 0 1-9-6 9.8 9.8 0 0 1 9-6m0 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8m0 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4" /></svg>`:Ae`<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M2.4 3.8 3.8 2.4l17.8 17.8-1.4 1.4-3.3-3.3A10.5 10.5 0 0 1 12 19a9.8 9.8 0 0 1-9-6 10.3 10.3 0 0 1 3.6-4.3L2.4 3.8M12 7a4 4 0 0 1 4 4c0 .5-.1 1-.3 1.5l-5.2-5.2c.5-.2 1-.3 1.5-.3m-4 4a4 4 0 0 0 5.5 3.7l-5.2-5.2c-.2.5-.3 1-.3 1.5m4-7a9.8 9.8 0 0 1 9 6 10 10 0 0 1-2.6 3.6l-1.4-1.4A8 8 0 0 0 18.8 12 8 8 0 0 0 9.6 7.2L8 5.6A10.3 10.3 0 0 1 12 4" /></svg>`}
    </button>`}renderMic(){let e=this.hass;if(!this.voice||!e||this.ro||this._walk)return y;let n=this._voice,t=n?.phase==="wait"||n?.phase==="listen",i=T(e,"voice_button"),r=this.cleanButton&&!(this._find!==null&&!this.clean)?this.clean?56:100:56;return g`<button class="hs3d-mic ${n?.phase==="listen"?"hs3d-mic-on":""}" style="left:${r}px" title=${i} aria-label=${i} ?disabled=${t} @click=${()=>{this.onMic()}}>
        ${Ae`<svg viewBox="0 0 24 24" width="28" height="28"><path fill="currentColor" d="M12 2a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3m7 9c0 3.5-2.6 6.4-6 6.9V21h-2v-3.1c-3.4-.5-6-3.4-6-6.9h2a5 5 0 0 0 10 0h2Z" /></svg>`}
      </button>
      ${n?g`<div class="hs3d-mic-say ${n.phase==="error"?"hs3d-mic-err":""}" style="left:${r}px">${n.text}</div>`:y}`}sayVoice(e,n){this._voice={phase:e,text:n},clearTimeout(this.voiceTimer),(e==="done"||e==="error")&&(this.voiceTimer=setTimeout(()=>this._voice=null,e==="error"?9e3:6e3))}async onAsk(e){let n=this.hass,t=this.building;if(!n||!t)return;let i=(this.screen??"").trim().toLowerCase();if(e.screen&&e.screen.trim().toLowerCase()!==i)return;if(e.show_rooms){(!e.admins_only||n.user?.is_admin)&&this.showRooms(t,e.show_rooms);return}let r=null;try{let s=await ft();r=await this.handleSentence(n,t,s,e.text,e.speak),r===null&&this.sayVoice("error",T(n,"voice_none"))}catch(s){this.sayVoice("error",T(n,"voice_error",{msg:String(s?.message??s)}))}try{await ec(n,e.ask_id,r??"",r!==null)}catch{}}async onAnnounce(e){let n=this.hass;if(!n)return;let t=(this.screen??"").trim().toLowerCase();if(!(e.screens.length&&!e.screens.some(i=>i.trim().toLowerCase()===t))&&!lm.has(e.id)){lm.add(e.id),this._announce=e.message,clearTimeout(this.announceTimer),this.announceTimer=setTimeout(()=>this._announce=null,12e3);try{await l0(),await(await ft()).speak(n,e.message,tt())}catch{}}}onReload(e){e.plan&&e.plan!==(this.planId??ue)||e.templates.length&&!(this.template&&e.templates.includes(this.template))||cm.has(e.id)||(cm.add(e.id),!(Date.now()-(window.hs3dReloadSent??0)<15e3)&&(this._announce=T(this.hass,"screen_reloading"),setTimeout(()=>location.reload(),500+Math.random()*4e3)))}openRoom(e){if(!this.roomId)return null;for(let n of e.floors){let t=re(n).find(i=>i.id===this.roomId);if(t)return{floor:n,room:t}}return null}async roomAction(e,n,t){let i=()=>ch(n.floors,this.voiceArea??Oa()),r=d=>{let u=n.floors.find(p=>p.id===d.floorId),h=u&&re(u).find(p=>p.id===d.roomId);return u&&h?{floor:u,room:h}:null},s=t.room==="there"?this.openRoom(n):t.room==="here"?i():t.room?r(t.room):i()??this.openRoom(n);if(!s)return T(e,t.room==="there"?"voice_noroom_open":"voice_noroom");let a=s.room.name,l=async d=>{await Promise.all(d.map(u=>e.callService(u.domain,u.service,u.data)))};if(t.action==="clean"){let d=Wi(e,s.room);return d?(await l([d]),T(e,"voice_clean_started",{room:a})):T(e,"voice_clean_none",{room:a})}let c=Oi(e,s.floor,s.room);return c.length?(await l(c),T(e,"voice_off_done",{room:a,n:Ni(c)})):T(e,"voice_off_nothing",{room:a})}async onMic(){let e=this.hass,n=this.building;if(!e||!n||this._voice?.phase==="wait"||this._voice?.phase==="listen")return;clearTimeout(this.voiceTimer);let t=(r,s)=>this.sayVoice(r,s);t("wait","\u2026"),this.tourToken++;let i;try{let r=window.AudioContext??window.webkitAudioContext;i=new r,i.resume().catch(()=>{})}catch{i=void 0}try{let r=await ft(),s=await r.listenOnce(e,()=>t("listen",T(e,"voice_listen")),tt(),i);if(!s){t("error",T(e,"voice_none"));return}if(await this.handleSentence(e,n,r,s,!0)!==null)return;t("wait",`\u201C${s}\u201D \u2026`);let a=this.voiceArea??Oa(),l=s,c=this.openRoom(n);c?.room.area_id&&r.saysThere(s,e.language)&&(a=c.room.area_id,l=r.withoutThere(s,e.language));let d=await r.converse(e,l,a);t("done",d?`\u201C${s}\u201D \u2013 ${d}`:`\u201C${s}\u201D`)}catch(r){let s=r,a=s?.message==="no_pipeline"?"voice_no_pipeline":s?.message==="silent"?"voice_silent":s?.name==="NotAllowedError"||s?.name==="SecurityError"||!window.isSecureContext?"voice_denied":null;t("error",a?T(e,a):T(e,"voice_error",{msg:String(s?.message??s?.name??r)}))}}async handleSentence(e,n,t,i,r){let s=(u,h)=>this.sayVoice(u,h),a=this.replay?null:this.styleSentence(i);if(a)return s("done",`\u201C${i}\u201D \u2013 ${a}`),r&&t.speak(e,a,tt()),a;let{devices:l,items:c}=this.spokenDevices(e,n,t.SYNONYMS),d=this.replay?null:t.roomIntent(i,n,e.language,u=>u.area_id?e.areas?.[u.area_id]?.name:null);if(d){let u=await this.roomAction(e,n,d);return s("done",`\u201C${i}\u201D \u2013 ${u}`),r&&t.speak(e,u,tt()),u}{let u=t.showTarget(i,n,l,f=>f.area_id?e.areas?.[f.area_id]?.name:null);if(u){let f=u.kind==="house"?T(e,"all_floors"):u.kind==="cameras"?T(e,"camera_wall_title"):u.name;if(s("done",`\u201C${i}\u201D \u2192 ${f}`),this.directing.touch(Date.now()),u.kind==="cameras")K("camera_cockpit")?this.dispatchEvent(new CustomEvent("camera-wall-open",{bubbles:!0,composed:!0})):this._proHint="camera_cockpit";else if(u.kind==="device"){let m=c.get(u.id);u.camera&&u.entity&&K("camera_cockpit")?this.lookThrough(u.entity):m&&this.goTo(m)}else u.kind==="house"?this.fire("floor-tap",{floorId:null}):u.kind==="floor"?this.fire("floor-tap",{floorId:u.floorId}):(this.floorId!==u.floorId&&this.fire("floor-tap",{floorId:u.floorId}),setTimeout(()=>this.fire("room-tap",{floorId:u.floorId,roomId:u.roomId}),60));return T(e,"voice_showing",{name:f})}let h=await e.callWS({type:"homestudio/locate/ask",text:i,language:e.language}).catch(()=>null);if(h)return s("done",`\u201C${i}\u201D \u2013 ${h.text}`),h.rooms.length&&(!h.admins_only||e.user?.is_admin)&&this.showRooms(n,h.rooms),r&&t.speak(e,h.text,tt()),h.text;let p=this.moduleHost(e,n,t.SYNONYMS,f=>t.showTarget(f,n,l,m=>m.area_id?e.areas?.[m.area_id]?.name:null)),b=await ap(i,p);if(b){s("done",b.text?`\u201C${i}\u201D \u2013 ${b.text}`:`\u201C${i}\u201D`),this.directing.touch(Date.now()),b.highlight?.length&&this.viewer?.flashDevices(b.highlight);let f=b.focus,m=b.spoken??b.text??"";if(b.tour?.length){let w=r&&b.speak!==!1?x=>t.speak(e,x,tt()):null,S=b.spoken??b.text;return S&&w&&await w(S),this.runTour(b.tour,n,c,w),m}if(f?.roomId&&f.floorId)this.floorId!==f.floorId&&this.fire("floor-tap",{floorId:f.floorId}),setTimeout(()=>this.fire("room-tap",{floorId:f.floorId,roomId:f.roomId}),60);else if(f?.floorId&&!f.entity&&!f.furnitureId)this.fire("floor-tap",{floorId:f.floorId});else if(f?.entity||f?.furnitureId){let w=c.get(f.entity??`furniture:${f.furnitureId}`);w&&this.goTo(w)}return b.text&&b.speak!==!1&&r&&t.speak(e,b.text,tt()),m}}return null}spokenDevices(e,n,t){let i=this.findIndex??=On(e,n),r=new Map(n.floors.flatMap(u=>re(u).map(h=>[h.id,h.name]))),s=[],a=[],l=new Map;for(let u of i)u.kind==="device"&&u.entity&&l.set(u.entity,u);let c=new Set;for(let u of n.floors){let h=re(u);for(let p of u.furniture){if(u0.has(p.type))continue;let b=this.furnitureLinks.get(p.id),f=b?.entity??b?.power??null,m=f??`furniture:${p.id}`,w=h.find(I=>I.points.length>=3&&U([p.x,p.z],I.points)),S=Se(e,p.type),x=[p.name,...p.aliases??[],S,f?G(e,f):null,...t[p.type]??[]].filter(I=>!!I),_=p.name||(f?G(e,f):S);s.push({id:m,entity:f,name:_,names:x,room:w?.name??"",camera:!!f&&V(f)==="camera"});let v=(p.type==="plant"||Ws(p.type))&&!!p.moisture&&p.moisture!=="none",k=qs(b?.entity?e.states[b.entity]:void 0,b?.power?he(e.states[b.power]):null,typeof p.run_w=="number"&&p.run_w>0?p.run_w:10),P=K("household")&&typeof p.remaining=="string"&&p.remaining!=="none"&&!k?Gs(e.states[p.remaining]):null;a.push({id:m,entity:f,name:_,names:x,room:w?.name??"",floorId:u.id,roomId:w?.id??null,power:b?.power??null,type:p.type,remaining:P,thirsty:v&&K("household")?Us(p,e):null}),f?c.add(f):l.set(m,{kind:"device",name:_,where:"",floorId:u.id,roomId:w?.id??null,entity:null,icon:null,x:p.x,z:p.z,y:Math.min(u.height-.3,Math.max(.5,p.h))})}}let d=new Map(n.floors.flatMap(u=>u.placements.map(h=>[h.entity_id,h])));for(let[u,h]of l){if(c.has(u)||u.startsWith("furniture:"))continue;let p=h.roomId&&r.get(h.roomId)||"",b=d.get(u),f=[b?.name,...b?.aliases??[],h.name].filter(m=>!!m);s.push({id:u,entity:u,name:h.name,names:f,room:p,camera:V(u)==="camera"}),a.push({id:u,entity:u,name:h.name,names:f,room:p,floorId:h.floorId,roomId:h.roomId,power:null,type:"device"})}return{devices:s,items:l,spoken:a}}lockMarkers(e,n){let t=[];for(let i of n.floors)for(let r of i.openings){let s=this.openingLinks?.get(r.id)?.lock;if(!s)continue;let a=this.openingSpot(n,r.id,!0);if(!a)continue;let l=e.states[s];t.push({id:s,floorId:i.id,roomId:r.room_id,x:a.x,z:a.z,y:Math.min(a.y+.35,1.5),icon:At("lock"),name:G(e,s),text:l?we(e,l):"",active:!!l&&(l.state==="unlocked"||l.state==="open"||l.state==="unlocking"),unavailable:!l||Q(l),glow:null,full:!0,fromFurniture:!1})}return t}openingSpot(e,n,t=!1){for(let i of e.floors){let r=i.openings.find(S=>S.id===n);if(!r)continue;let s=Md(r,i.rooms,i.walls??[]);if(!s)return null;let a=s.room.points,l=a[s.edge],c=a[(s.edge+1)%a.length],d=Math.hypot(c[0]-l[0],c[1]-l[1])||1,u=[(c[0]-l[0])/d,(c[1]-l[1])/d],p=De(a)>0!==$d(r,i.rooms,i.walls??[],e.settings.wall_interior)?[-u[1],u[0]]:[u[1],-u[0]],b=r.offset;if(t){let S=u[0]*p[1]-u[1]*p[0]>0;b=r.offset-r.width/2+Cc(r,r.hinge==="left"===S)}let[f,m]=pi(s.room,s.edge,b),w=1/0;for(let S=0;S<a.length;S++){if(S===s.edge)continue;let x=a[S],_=[a[(S+1)%a.length][0]-x[0],a[(S+1)%a.length][1]-x[1]],v=_[0]*p[1]-_[1]*p[0];if(Math.abs(v)<1e-9)continue;let k=(_[0]*(x[1]-m)-_[1]*(x[0]-f))/v,P=(p[0]*(x[1]-m)-p[1]*(x[0]-f))/v;k>.05&&P>=0&&P<=1&&(w=Math.min(w,k))}return{floorId:i.id,x:f+p[0]*.2,z:m+p[1]*.2,y:Math.max(.5,r.sill+r.height/2),theta:Math.atan2(p[0],p[1]),depth:w}}return null}async showRooms(e,n){let t=n.map(l=>({roomId:l,floorId:e.floors.find(c=>c.rooms.some(d=>d.id===l))?.id})).filter(l=>!!l.floorId).slice(0,8);if(!t.length)return;let i=++this.tourToken;clearTimeout(this.tourTimer),this.directing.touch(Date.now());let r=this.renderRoot.querySelector(".hs3d-stage"),s=()=>{this.tourToken++,clearTimeout(this.tourTimer)};r?.addEventListener("pointerdown",s,{once:!0});let a=l=>new Promise(c=>this.tourTimer=setTimeout(c,l));for(let[l,c]of t.entries()){if(i!==this.tourToken||(this.floorId!==c.floorId&&(this.fire("floor-tap",{floorId:c.floorId}),await a(150)),i!==this.tourToken))break;this.roomId!==c.roomId&&this.fire("room-tap",{floorId:c.floorId,roomId:c.roomId}),this.directing.touch(Date.now()),l<t.length-1&&await a(4e3)}r?.removeEventListener("pointerdown",s)}async runTour(e,n,t,i){let r=++this.tourToken;clearTimeout(this.tourTimer);let s=e.map(d=>{if(d.openingId){let h=this.openingSpot(n,d.openingId);return h?{...h,entity:null,say:d.say,inside:!0}:null}let u=t.get(d.entity??`furniture:${d.furnitureId}`);return u?{floorId:u.floorId,x:u.x,z:u.z,y:u.y,theta:void 0,depth:1/0,entity:u.entity,say:d.say,inside:!1}:null}).filter(d=>!!d).slice(0,8);if(!s.length)return;let a=this.renderRoot.querySelector(".hs3d-stage"),l=()=>{this.tourToken++,clearTimeout(this.tourTimer),this._tourStop=null};a?.addEventListener("pointerdown",l,{once:!0});let c=d=>new Promise(u=>this.tourTimer=setTimeout(u,d));for(let[d,u]of s.entries()){if(r!==this.tourToken||(this._tourStop=u.say?{text:u.say,step:s.length>1?`${d+1} / ${s.length}`:""}:null,this.floorId!==u.floorId&&(this.fire("floor-tap",{floorId:u.floorId}),await c(150)),r!==this.tourToken))break;let h=Math.min(1,Math.max(.3,(u.depth-.4)/6.5));if(this.viewer?.focus(u.floorId,u.x,u.z,u.y,u.entity,u.inside?{radius:6.5,phi:Math.min(.72,Math.asin(h)),theta:u.theta}:void 0),await c(900),r!==this.tourToken)break;let p=u.say&&i?await i(u.say):!1;if(r!==this.tourToken)break;await c(p?1200:2600)}r===this.tourToken&&(this._tourStop=null),a?.removeEventListener("pointerdown",l)}spokenOpenings(e,n){let t=[],i=a=>T(e,a);for(let a of n.floors){let l=new Map(re(a).map(c=>[c.id,c.name]));for(let c of a.openings){let d=this.openingLinks?.get(c.id);if(!d)continue;let u=c.type==="garage"?"garage":c.type==="door"?"door":"window",h=dt(e,d,c.type),p=pd(h,c.type),b=!p&&(h.tilt>.02||h.tilt2>.02);for(let f of[d.contact,d.contact2,d.cover,d.tilt,d.tilt2])f&&f!=="none"&&t.push({id:c.id,entity:f,kind:u,name:i(`opening_${c.type}`),room:l.get(c.room_id)??"",floorId:a.id,roomId:c.room_id,open:p,tilted:b})}}let r=n.settings.roof?.windows??[],s=r.length?new Map(Je(n).map(a=>[a.key,a])):null;for(let a of r){let l=am(e,a),c=l.open>.02,d=!c&&l.tilt>.02,u=[a.window,a.contact,a.cover,a.tilt].filter(m=>!!m&&m!=="none"),h=u.map(m=>He(e,m)).filter(m=>!!m).map(m=>n.floors.flatMap(w=>w.rooms.filter(S=>S.area_id===m).map(S=>({floor:w,room:S})))).find(m=>m.length===1)?.[0],p=h?null:Ts(n,s?.get(a.face),a),b=h?.floor??p?.floor??n.floors[n.floors.length-1],f=h?.room??(p?b?.rooms.find(m=>m.id===p.roomId):void 0);for(let m of u)t.push({id:a.id,entity:m,kind:"roof_window",name:a.name||i("roof_window"),room:f?.name??"",floorId:b?.id??"",roomId:f?.id??null,open:c,tilted:d})}return t}sceneHost(e,n){return this.moduleHost(e,n,{},()=>null)}moduleHost(e,n,t,i){let r=null,s=()=>r??=this.spokenDevices(e,n,t).spoken,a={api:1,stage:2,hass:()=>this.hass,building:()=>this.building,language:()=>e.language||"en",devices:()=>s(),findDevice:l=>{let c=i(l);return c?.kind==="device"&&c.id?s().find(d=>d.id===c.id)??null:null},dimmed:()=>this.dimmed,canEdit:()=>!!this.hass?.user?.is_admin&&!this.ro&&!this.noSave,updateBuilding:l=>{let c=this.building;if(!c||!this.hass||this.ro||this.noSave||!this.hass.user?.is_admin)return;let d=structuredClone(c);l(d),this.building=d,jt(this.hass,d,this.planId??void 0).catch(u=>this.serviceFailed("homestudio/building/save",u))},callService:(l,c,d)=>this.hass?this.hass.callService(l,c,d):Promise.resolve(),newId:l=>Dc(l),waterLevel:(l,c)=>{let d=this.building?.floors.find(h=>h.id===l),u=d?.outdoor.find(h=>h.id===c);return!d||!u||u.type!=="pool"?null:{y:gn(d,u),floorY:to(d,u)}},groundAt:(l,c,d)=>{let u=this.building?.floors.find(h=>h.id===l);return u?lt(u,c,d):0},openPopup:(l,c)=>this.openModulePopup(l,c),closePopup:()=>this.closeModulePopup(),imageUrl:l=>this.pictureUrl(l),people:()=>this.lastPersons.flatMap(l=>{let c=this.building?.floors.find(d=>d.id===l.floorId)?.rooms.find(d=>d.id===l.roomId);return c?[{id:l.id,floorId:l.floorId,roomId:l.roomId,roomName:c.name}]:[]}),look:()=>this.effectiveTheme()==="day"?"light":"dark",lowPower:()=>this._low,refresh:()=>{this.requestUpdate(),this.moduleTimer??=setTimeout(()=>{this.moduleTimer=void 0,this.syncDevices(!1,!0)},50)},plan:Wa,openings:()=>this.spokenOpenings(e,n),energy:()=>this._energy?{consumption:this._energy.consumption,solar:this._energy.solar,grid:this._energy.grid,battery:this._energy.battery,soc:this._energy.soc}:null,consumers:()=>[...this.lastConsumers].map(l=>({id:l.id,entity:l.powerEntity,name:s().find(c=>c.entity===l.id||c.power===l.powerEntity)?.name??G(e,l.id),watts:l.power})).sort((l,c)=>c.watts-l.watts),household:()=>this._household.map(l=>({text:l.text,entity:l.entity,hot:!!l.hot})),alerts:()=>this.spokenAlerts(e,n),cars:()=>this.spokenCars(e,n),pools:()=>mp(a),weather:()=>Oe(e,this.weatherEntityId??n.settings.weather_entity),listen:async l=>{try{return(await(await ft()).listenOnce(e,l,tt())).trim()||null}catch{return null}},notify:l=>this.showNote(l),tour:(l,c)=>{let d=this.spokenDevices(e,n,t).items,u=c?h=>ft().then(p=>p.speak(e,h,tt())):null;this.runTour(l,n,d,u)},occupied:()=>this.occupiedRooms(e,n),speakers:()=>this.planSpeakers(e,n),cameras:()=>this.planCameras(e,n),pickSpot:l=>this.pickSpot(l)};return a}pickSpot(e){return new Promise(n=>{let t=this.viewer;if(!t)return n(null);clearTimeout(this.spotTimer);let i=r=>{clearTimeout(this.spotTimer),this._spotHint=null,n(r)};t.pickSpot(i),this._spotHint=e,this.spotTimer=setTimeout(()=>t.pickSpot(null),6e4)})}spotTimer;planCameras(e,n){return n.floors.flatMap(t=>t.placements.filter(i=>i.entity_id.startsWith("camera.")).map(i=>{let r=i.mount==="ceiling";return{entity:i.entity_id,floorId:t.id,x:i.x,z:i.z,height:r?t.height-.1:i.y??2.2,heading:i.rotation??0,tilt:i.tilt??(r?65:20),fov:i.fov??(r?120:90),reach:i.reach??(r?3:4.5),dome:r,detections:Ue(e,i.entity_id).map(s=>({sensor:s,kind:yo(e,s),on:e.states[s]?.state==="on"}))}}))}moduleFigures(e){let n=[];for(let t of this.scene){if(t.kind!=="figure")continue;let i=e.floors.find(s=>s.id===t.floorId);if(!i)continue;let r=t.look==="person";n.push({id:`module:${t.id}`,name:t.name,initials:r?"":t.look==="car"?"\u{1F697}":"\u{1F43E}",picture:null,floorId:t.floorId,roomId:Ro(i,t.at[0],t.at[1])??"",x:t.at[0],z:t.at[1],color:t.color??(r?"#ff5fd2":"#3ee8ff"),...t.entity?{entity:t.entity}:{},...r?{}:{thing:!0}})}return n}showNote(e){this._note=e,clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>this._note=null,3500)}occupiedRooms(e,n){let t=new Map;for(let i of this.lastPersons)i.roomId&&t.set(i.roomId,i);for(let i of n.floors)for(let r of i.rooms){if(t.has(r.id)||!r.area_id)continue;ye(e,r.area_id).some(a=>{let l=e.states[a];return a.startsWith("binary_sensor.")&&l?.state==="on"&&["presence","occupancy","motion"].includes(String(l.attributes.device_class))})&&t.set(r.id,{floorId:i.id,roomId:r.id})}return[...t.values()]}planSpeakers(e,n){let t=[],i=new Set;for(let r of n.floors){let s=(a,l)=>re(r).find(c=>c.points.length>=3&&U([a,l],c.points))?.id??null;for(let a of r.placements)!a.entity_id.startsWith("media_player.")||i.has(a.entity_id)||!e.states[a.entity_id]||(i.add(a.entity_id),t.push({entity:a.entity_id,name:G(e,a.entity_id),floorId:r.id,roomId:s(a.x,a.z),at:[a.x,a.z],top:a.y??1.1}));for(let a of r.furniture){let l=a.entity;!l||!l.startsWith("media_player.")||i.has(l)||!e.states[l]||(i.add(l),t.push({entity:l,name:G(e,l),floorId:r.id,roomId:s(a.x,a.z),furnitureId:a.id,at:[a.x,a.z],top:me(r,a)+a.h}))}}return t}roomSheets(e){let n=this.hass,t=this.building;if(!n||!t||this.ro||!dn())return[];let i=t.floors.find(r=>re(r).some(s=>s.id===e));return i?_a(this.sceneHost(n,t),{floorId:i.id,roomId:e}).map(r=>({id:r.id,icon:r.icon,title:r.title})):[]}plainOf=null;drawnPlan="";condOf=null;shownSig="";conditioned(){let e=this.building,n=ma(this.hass,e);this.shownSig=n;let t=Ji(e,this.rooms),i=!this.surroundings&&!!e?.settings.surroundings,r=`${n}|${t.join(",")}|${i}`;if(!e||!n&&!t.length&&!i)return e;if(this.condOf?.from===e&&this.condOf.sig===r)return this.condOf.to;let s=n?{...e,floors:e.floors.map(a=>({...a,furniture:a.furniture.filter(l=>pa(this.hass,l))}))}:e;return t.length&&(s=er(s,t)),i&&s.settings.surroundings&&(s={...s,settings:{...s.settings,surroundings:null}}),this.condOf={from:e,sig:r,to:s},s}shownBuilding(){let e=this.conditioned();if(!e||!this.plain)return e;if(this.plainOf?.from===e)return this.plainOf.to;let n=i=>Jr.has(i.type)||i.type==="stairwell"||!!ve(i.type)?.hole,t={...e,floors:e.floors.map(i=>({...i,furniture:i.furniture.filter(n)}))};return this.plainOf={from:e,to:t},t}openRoomSheet(e,n){let t=this.building?.floors.find(i=>i.rooms.some(r=>r.id===e));this._sheet={id:n,floorId:t?.id??null,roomId:e}}currentSheet(e,n){let t=this._sheet;if(!t)return null;let i=this.sceneHost(e,n);return(t.roomId&&t.floorId?_a(i,{floorId:t.floorId,roomId:t.roomId}):va(i)).find(s=>s.id===t.id)??null}openModulePopup(e,n=6e4){clearTimeout(this.popupTimer),this._popup={id:e},this.popupValues={},this.popupTimer=setTimeout(()=>this._popup=null,n)}closeModulePopup(){clearTimeout(this.popupTimer),this._popup=null,this.popupValues={}}renderModulePopup(){let e=this.hass,n=this.building,t=this._popup;if(!e||!n||!t)return y;let i=cp(this.sceneHost(e,n)).find(l=>l.id===t.id);if(!i)return y;let r=()=>this.closeModulePopup(),s=l=>T(e,l),a=l=>{switch(l.kind){case"image":{let c=l.live&&K("camera_cockpit")&&n.settings.director?.live?this.liveFor(l.live):null;return c?g`<div class="hs3d-pop-big hs3d-pop-live">${c}</div>`:g`<img class="hs3d-pop-big" src=${l.src} alt="" />`}case"text":return g`<p class=${l.muted?"hs3d-sub":"hs3d-pop-text"}>${l.text}</p>`;case"heading":return g`<h4 class="hs3d-pop-h">${l.text}</h4>`;case"line":return g`<div class="hs3d-pop-line"><span>${l.text}</span>${l.sub?g`<span>${l.sub}</span>`:y}${l.note?g`<em>${l.note}</em>`:y}</div>`;case"groups":return l.groups.length?g`<div class="hs3d-pop-groups">
                ${l.groups.map(c=>g`<section class=${c.strong?"hs3d-pop-strong":""}>
                    <h4 role=${c.onToggle?"button":y} tabindex=${c.onToggle?0:y} @click=${()=>c.onToggle?.()}>${c.title} ${c.onToggle?g`<small>${c.open?"\u25BE":"\u25B8"}</small>`:y}</h4>
                    ${c.rows.map(d=>g`<div class="hs3d-pop-row ${d.leadStrong?"hs3d-pop-rowlive":""}" style=${d.color?`--cal:${d.color}`:""}>
                        <span class="hs3d-pop-lead">${d.lead}</span>
                        <span class="hs3d-pop-sum">${d.text}${d.sub?g`<small> · ${d.sub}</small>`:y}${c.open&&d.detail?g`<em>${d.detail}</em>`:y}</span>
                      </div>`)}
                  </section>`)}
              </div>`:g`<p class="hs3d-sub">${l.empty??""}</p>`;case"checklist":return g`<div class="hs3d-pop-todo">
            ${l.items.length?l.items.map(c=>g`<label class="hs3d-pop-todoitem ${c.done?"hs3d-pop-done":""}">
                    <input type="checkbox" .checked=${c.done} ?disabled=${this.ro} @change=${()=>{c.onToggle()}} />
                    <span>${c.text}</span>
                  </label>`):g`<p class="hs3d-sub">${l.empty??""}</p>`}
          </div>`;case"people":return g`<div class="hs3d-pop-people">
            ${l.items.map(c=>g`<div class="hs3d-pop-personrow ${c.bright?"hs3d-pop-bright":""}">
                ${c.picture?g`<img src=${c.picture} alt="" />`:g`<span class="hs3d-pop-initial">${c.name.slice(0,1)}</span>`}
                <div><b>${c.name}</b><span>${c.sub}</span></div>
              </div>`)}
          </div>`;case"tiles":return g`<div class="hs3d-pop-tiles">${l.items.map(c=>g`<div><small>${c.label}</small><span>${c.symbol}</span><b>${c.main}</b>${c.sub?g`<small>${c.sub}</small>`:y}</div>`)}</div>`;case"media":return g`<div class="hs3d-pop-media">
            ${l.picture?g`<img class="hs3d-pop-cover" src=${l.picture} alt="" />`:y}
            <div class="hs3d-pop-mediatext">
              <b>${l.title}</b>
              ${l.sub?g`<span>${l.sub}</span>`:y}
              ${l.buttons?.length?g`<div class="hs3d-pop-ctl">${l.buttons.map(c=>g`<button class="hs3d-chip" @click=${()=>{c.onTap()}}>${c.label}</button>`)}</div>`:y}
            </div>
          </div>`;case"form":{if(this.ro)return y;if(!l.open)return g`<button class="hs3d-btn hs3d-pop-addbtn" @click=${()=>l.onOpen()}>${l.button}</button>`;let c=u=>this.popupValues[`${l.id}:${u.id}`]??u.value,d=(u,h)=>this.popupValues={...this.popupValues,[`${l.id}:${u.id}`]:h};return g`<form class="hs3d-pop-form" @submit=${u=>{u.preventDefault(),l.onSubmit(Object.fromEntries(l.fields.map(h=>[h.id,c(h)])))}}>
            ${l.fields.map(u=>u.kind==="select"?g`<select class="hs3d-pop-in" @change=${h=>d(u,h.target.value)}>
                    ${(u.options??[]).map(h=>g`<option value=${h.id} ?selected=${h.id===c(u)}>${h.label}</option>`)}
                  </select>`:g`<input class="hs3d-pop-in" type=${u.kind} placeholder=${u.placeholder??""} .value=${c(u)} @input=${h=>d(u,h.target.value)} />`)}
            <div class="hs3d-pop-ctl"><button class="hs3d-btn hs3d-primary" type="submit">${l.submit}</button><button class="hs3d-btn" type="button" @click=${()=>l.onCancel()}>${s("cancel")}</button></div>
          </form>`}case"input":return this.ro?y:g`<form class="hs3d-pop-form" @submit=${c=>{c.preventDefault();let d=c.target.querySelector("input");l.onSubmit(d.value),d.value=""}}>
                <input class="hs3d-pop-in" placeholder=${l.placeholder} />
                <button class="hs3d-btn hs3d-primary" type="submit">${l.button}</button>
              </form>`;default:return y}};return g`<div class="hs3d-sheet-backdrop" @click=${r}></div>
      <div class="hs3d-sheet hs3d-pop ${i.wide?"hs3d-pop-wide":""}" role="dialog" aria-label=${i.title}>
        <header><span>${i.icon?`${i.icon} `:""}${i.title}</span><button class="hs3d-sheet-x" aria-label=${s("close")} @click=${r}>✕</button></header>
        ${i.sections.map(a)}
      </div>`}renderSheet(){let e=this.hass,n=this.building;if(!e||!n||!this._sheet)return y;let t=this.currentSheet(e,n);if(!t)return y;let i=d=>T(e,d),r=this._sheet.roomId?n.floors.flatMap(d=>d.rooms).find(d=>d.id===this._sheet.roomId):void 0,s=()=>this._sheet=null,a=async d=>{s();try{await d()}catch(u){console.warn("HomeStudio: module sheet failed",u)}},l=()=>{let u=this.renderRoot.querySelector(".hs3d-sheet-input")?.value.trim();u&&t.input&&a(()=>t.input.onSubmit(u))},c=async()=>{let d=this.renderRoot.querySelector(".hs3d-sheet-input");if(!d)return;d.placeholder=i("sheet_listening");let h=await this.sceneHost(e,n).listen?.(()=>d.placeholder=i("sheet_listening"));d.placeholder=t.input?.placeholder??"",h?d.value=h:this.showNote(i("sheet_mic_failed"))};return g`<div class="hs3d-sheet-backdrop" @click=${s}></div>
      <div class="hs3d-sheet" role="dialog" aria-label=${t.title}>
        <header>
          <b><span aria-hidden="true">${t.icon}</span> ${t.title}${r?` \xB7 ${r.name}`:""}</b>
          <button class="hs3d-sheet-x" aria-label=${i("close")} @click=${s}>✕</button>
        </header>
        ${t.choice?g`<div class="hs3d-sheet-choice">
              ${t.choice.options.map(d=>g`<button class="hs3d-chip" aria-pressed=${d.id===t.choice.value} @click=${()=>{t.choice.set(d.id),this.requestUpdate()}}>${d.label}</button>`)}
            </div>`:y}
        ${t.chips?.length?g`<div class="hs3d-sheet-chips">${t.chips.map(d=>g`<button class="hs3d-sheet-chip" @click=${()=>{a(()=>d.onTap())}}>${d.label}</button>`)}</div>`:y}
        ${t.input?g`<div class="hs3d-sheet-row">
              <input class="hs3d-sheet-input" placeholder=${t.input.placeholder} @keydown=${d=>d.key==="Enter"&&l()} />
              ${t.input.mic?g`<button class="hs3d-btn hs3d-sheet-mic" title=${i("sheet_mic")} aria-label=${i("sheet_mic")} @click=${()=>{c()}}>
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" /></svg>
                  </button>`:y}
              <button class="hs3d-btn hs3d-primary" @click=${l}>${t.input.button}</button>
            </div>`:y}
        ${t.lines?.length?g`<div class="hs3d-sheet-lines">${t.lines.map(d=>g`<p>${d}</p>`)}</div>`:y}
        ${e.user?.is_admin&&!this.ro&&wa().length?g`<button class="hs3d-sheet-gear" @click=${()=>{s(),this._settingsOpen=!0,this.updateComplete.then(()=>this.renderRoot.querySelector(".hs3d-set-module")?.scrollIntoView({block:"start"}))}}>⚙ ${i("view_settings")}</button>`:y}
      </div>`}setPlanSettings(e){let n=this.building;if(!n||!this.hass?.user?.is_admin||this.ro||this.noSave)return;let t=structuredClone(n);Object.assign(t.settings,e),this.building=t,jt(this.hass,t,this.planId??void 0).catch(i=>this.serviceFailed("homestudio/building/save",i))}renderSettings(){let e=this.hass,n=this.building;if(!e||!n||!this._settingsOpen)return y;let t=d=>T(e,d),i=!!e.user?.is_admin&&!this.ro&&!this.noSave,r=n.settings,s=(d,u,h,p)=>g`<label class="hs3d-set-check" title=${p?t(p):""}
        ><input type="checkbox" .checked=${u} ?disabled=${!i} @change=${b=>this.setPlanSettings(h(b.target.checked))} /> ${t(d)}</label
      >`,a=this.sceneHost(e,n),l=vt(),c=wa().map(d=>{let u=pp(d,a);if(!u.length||u[0].kind==="heading")return u;let h=l.find(b=>b.id===d);return[{kind:"heading",text:h?_c(h,e.language??"en").replace(/^(Modul|Module):\s*/i,""):d},...u]}).filter(d=>d.length);return g`<div class="hs3d-sheet-backdrop" @click=${()=>this._settingsOpen=!1}></div>
      <div class="hs3d-sheet hs3d-settings" role="dialog" aria-label=${t("view_settings")}>
        <header>
          <b>⚙ ${t("view_settings")}</b>
          <button class="hs3d-sheet-x" aria-label=${t("close")} @click=${()=>this._settingsOpen=!1}>✕</button>
        </header>
        ${i?y:g`<p class="hs3d-set-note">${t("view_settings_admin")}</p>`}
        <h4>${t("view_settings_look")}</h4>
        ${s("sky",r.sky!==!1,d=>({sky:d}),"sky_hint")}
        ${s("flyin",!!r.flyin,d=>(d&&setTimeout(()=>this.maybeFlyIn(!0),300),{flyin:d||void 0}),"flyin_hint")}
        ${s("sun_shadow",r.sun_shadow!==!1,d=>({sun_shadow:d}),"sun_shadow_hint")}
        ${r.sun_shadow!==!1?g`<label class="hs3d-set-field" title=${t("sun_arc_hint")}
              >${t("sun_arc")}
              <select ?disabled=${!i} @change=${d=>this.setPlanSettings({sun_arc:d.target.value==="plot"?"plot":null})}>
                <option value="house" ?selected=${r.sun_arc!=="plot"}>${t("sun_arc_house")}</option>
                <option value="plot" ?selected=${r.sun_arc==="plot"}>${t("sun_arc_plot")}</option>
              </select></label
            >`:y}
        ${s("window_glow",r.window_glow!==!1,d=>({window_glow:d}),"window_glow_hint")}
        ${Fa(ur)?g`<p class="hs3d-set-note">${t("gpu_safe_note")}</p>`:y}
        ${s("sun_patches",r.sun_patches!==!1,d=>({sun_patches:d}))}
        ${this.renderGlassSize(t,i,r)}
        <h4>${t("view_settings_control")}</h4>
        ${s("tap_in_room",!!r.tap_in_room,d=>({tap_in_room:d}),"tap_in_room_hint")}
        ${s("right_click_back",!!r.right_click_back,d=>({right_click_back:d}),"right_click_back_hint")}
        <h4>${t("view_settings_alerts")}</h4>
        ${s("rain_warning",r.rain_warning!==!1,d=>({rain_warning:d}))}
        ${s("alert_unavailable",!!r.alert_unavailable,d=>({alert_unavailable:d}))}
        ${s("alert_names",r.alert_names!==!1,d=>({alert_names:d}))}
        ${c.map(d=>g`<div class="hs3d-set-module">${d.map(u=>this.renderViewField(e,u,i))}</div>`)}
        <p class="hs3d-set-note">${t("view_settings_more")}</p>
      </div>`}renderGlassSize(e,n,t){let i=t.roof.hologram??Ye,r=[.75,1,1.25,1.5,2],s=r.includes(i.size)?r:[...r,i.size].sort((a,l)=>a-l);return g`<label class="hs3d-set-field" title=${e("glass_size_hint")}
      >${e("glass_size")}
      <select ?disabled=${!n} @change=${a=>this.setPlanSettings({roof:{...t.roof,hologram:{...i,size:Number(a.target.value)}}})}>
        ${s.map(a=>g`<option value=${a} ?selected=${a===i.size}>${Math.round(a*100)} %</option>`)}
      </select></label
    >`}renderViewField(e,n,t){switch(n.kind){case"heading":return g`<h4>${n.text}</h4>`;case"text":return g`<p class="hs3d-set-note">${n.text}</p>`;case"check":return g`<label class="hs3d-set-check"><input type="checkbox" .checked=${n.value} ?disabled=${!t} @change=${i=>n.set(i.target.checked)} /> ${n.label}</label>`;case"select":return g`<label class="hs3d-set-field"
          >${n.label}
          <select ?disabled=${!t} @change=${i=>n.set(i.target.value)}>
            ${n.options.map(i=>g`<option value=${i.id} ?selected=${i.id===n.value}>${i.label}</option>`)}
          </select></label
        >`;case"entity":{let i=Object.keys(e.states).filter(r=>n.filter(r)).sort((r,s)=>G(e,r).localeCompare(G(e,s)));return g`<label class="hs3d-set-field"
          >${n.label}
          <select ?disabled=${!t} @change=${r=>{let s=r.target.value;n.set(s===""?null:s)}}>
            <option value="" ?selected=${!n.value}>${n.auto?T(e,"entity_auto",{name:G(e,n.auto)}):"\u2014"}</option>
            ${i.map(r=>g`<option value=${r} ?selected=${r===n.value}>${G(e,r)}</option>`)}
          </select></label
        >`}case"lines":return mh(n.value,!t,{label:n.label,placeholder:n.placeholder??T(e,"lines_new"),add:T(e,"lines_add"),remove:T(e,"delete")},i=>n.set(i));case"button":return g`<button class="hs3d-btn ${n.primary?"hs3d-primary":""}" ?disabled=${!t} title=${n.title??""} @click=${()=>n.onTap()}>${n.label}</button>`}}renderNote(){return this._note?g`<div class="hs3d-note" role="status">${this._note}</div>`:y}renderTourStop(){let e=this._tourStop;return e?g`<div class="hs3d-tour-stop" role="status">${e.step?g`<span class="hs3d-tour-step">${e.step}</span>`:y}${e.text}</div>`:y}spokenAlerts(e,n){let t=new Map(n.floors.flatMap(i=>re(i).map(r=>[r.id,r.name])));return this._alerts.map(i=>({kind:i.kind,entity:i.entity,name:G(e,i.entity),...i.text?{text:i.text}:{},room:i.roomId?t.get(i.roomId)??null:null,floorId:i.floorId,roomId:i.roomId}))}spokenCars(e,n){if(!K("auto_pro"))return[];let t=[];for(let i of n.floors)for(let r of i.furniture){if(r.type!=="parking"||!r.car)continue;let s=Ln(e,r),a=ho(e,r),l=a.entities.tracker?e.states[a.entities.tracker]:void 0,c=!!s&&!(l&&!or.has(l.state.toLowerCase()));t.push({name:r.name||(s?Se(e,s):Se(e,"car")),spot:r.id,floorId:i.id,present:c,away:a.away,soc:a.soc,range:a.range,rangeUnit:a.rangeUnit,charging:a.charging,chargingW:a.chargingW,plugged:a.plugged,locked:a.locked})}return t}renderSwipe(){let e=this._swipe;if(!e||!this.hass)return y;let n=e.kind==="light"&&e.value<=0;return g`<div class="hs3d-swipe" style="left:${e.x}px;top:${e.y}px">
      <span>${G(this.hass,e.entity)}</span>
      <b>${n?T(this.hass,"swipe_off"):`${e.value} %`}</b>
      <i><em style="height:${e.value}%"></em></i>
    </div>`}lookThrough(e){let n=this.viewer,t=this.building;if(!n||!t||this.ro)return;if(!K("camera_cockpit")){this._menu=null,this._proHint="camera_cockpit";return}let i=t.floors.find(s=>s.placements.some(a=>a.entity_id===e))?.id;if(!i)return;this._menu=null,this._through?this._through={...this._through,entity:e,ready:!1}:this._through={entity:e,back:n.getView(),ready:!1},this.watchCameras(!0);let r=this.floorId===i?0:300;r&&(this.throughFloor=i,this.fire("floor-tap",{floorId:i})),setTimeout(()=>{this._through?.entity===e&&!this.viewer?.lookThrough(e)&&(this._through=null)},r),setTimeout(()=>{this._through?.entity===e&&(this._through={...this._through,ready:!0})},r+950)}endThrough(){let e=this._through;e&&(this._through=null,this.live?.id===e.entity&&(this.live=null),this.viewer?.endLook(),this.viewer?.flyTo(e.back),this.throughWall&&(this.throughWall=!1,this.dispatchEvent(new CustomEvent("camera-wall-open",{bubbles:!0,composed:!0}))))}renderProHint(){return!this._proHint||!this.hass?y:g`<div class="hs3d-pro" role="dialog">
      <b>${T(this.hass,"pro_title")}</b>
      <span>${T(this.hass,`pro_feature_${this._proHint}`)}</span>
      <span class="hs3d-sub">${T(this.hass,"pro_locked")}</span>
      <div>
        <a class="hs3d-chip hs3d-chip-on" href=${uu(this.hass.language)} target="_blank" rel="noopener">${T(this.hass,"pro_shop")}</a>
        <a class="hs3d-chip" href=${hu(this.hass.language,this._proHint)} target="_blank" rel="noopener">${T(this.hass,"manual_more")}</a>
        <button class="hs3d-chip" @click=${()=>(this._proHint=null,this.fire("open-extensions",null))}>${T(this.hass,"ext_tab")}</button>
        <button class="hs3d-chip" @click=${()=>this._proHint=null}>${T(this.hass,"close")}</button>
      </div>
    </div>`}renderCameraWall(){if(!this.cameraWall||!this.hass||!this.building||this.ro)return y;let e=this.hass,n=()=>{this._wallBig=null,this.live=null,this.dispatchEvent(new CustomEvent("camera-wall-close",{bubbles:!0,composed:!0}))};if(!K("camera_cockpit"))return g`<div class="hs3d-wall">
        <div class="hs3d-wall-head"><span>${T(e,"camera_wall_title")}</span><button class="hs3d-chip" @click=${n}>✕</button></div>
        <p class="hs3d-wall-pro">🔒 ${T(e,"pro_feature_camera_cockpit")}</p>
      </div>`;let t=[...new Set(this.building.floors.flatMap(d=>d.placements.map(u=>u.entity_id)).filter(d=>V(d)==="camera"))];this.watchCameras(!0);let i=d=>{let u=e.states[d],h=u?.attributes.entity_picture;return h&&u&&!Q(u)?h.startsWith("data:")?h:`${h}${h.includes("?")?"&":"?"}fp3d=${this.cameraTick}`:null},r=d=>{let u=e.states[d];return g`${G(e,d)}${u?.state==="recording"?g` <b>● ${T(e,"state_recording")}</b>`:y}`},s=this._wallBig&&t.includes(this._wallBig)?this._wallBig:null;if(s){let d=i(s),u=this.liveFor(s),h=()=>{this.throughWall=!0,n(),this.lookThrough(s)};return g`<div class="hs3d-wall">
        <div class="hs3d-wall-head">
          <button
            class="hs3d-chip"
            @click=${()=>{this._wallBig=null,this.live=null}}
          >
            ‹ ${T(e,"camera_wall_all")}
          </button>
          <span class="hs3d-wall-title">${r(s)}</span>
          <span class="hs3d-wall-tools"><button class="hs3d-chip" @click=${h}>${T(e,"through_camera")}</button><button class="hs3d-chip" aria-label="✕" @click=${n}>✕</button></span>
        </div>
        <div class="hs3d-wall-big">${u??(d?g`<img src=${d} alt="" />`:g`<div class="hs3d-wall-none">${T(e,"state_unavailable")}</div>`)}</div>
      </div>`}let a=this.renderRoot.querySelector(".hs3d-wall-grid");a||requestAnimationFrame(()=>this.requestUpdate());let{cols:l,tile:c}=Vp(t.length,a?.clientWidth??this.clientWidth-48,a?.clientHeight??this.clientHeight-160);return g`<div class="hs3d-wall">
      <div class="hs3d-wall-head">
        <span>${T(e,"camera_wall_title")} · ${t.length} <span class="hs3d-still">${T(e,"camera_still",{s:this._low?10:5})}</span></span>
        <button class="hs3d-chip" aria-label="✕" @click=${n}>✕</button>
      </div>
      <div class="hs3d-wall-grid" style="grid-template-columns: repeat(${l}, ${c}px); grid-auto-rows: ${Math.round(c*9/16)}px">
        ${t.map(d=>{let u=i(d),h=Ue(e,d).some(p=>e.states[p]?.state==="on");return g`<button class="hs3d-wall-cam ${h?"hs3d-wall-seen":""}" title=${T(e,"camera_wall_big")} @click=${()=>this._wallBig=d}>
            ${u?g`<img src=${u} alt="" />`:g`<div class="hs3d-wall-none">${T(e,"state_unavailable")}</div>`}
            <span class="hs3d-wall-name">${r(d)}</span>
          </button>`})}
      </div>
    </div>`}liveFor(e){if(this.live?.id!==e){let n={id:e,el:null,failed:!1};this.live=n;let t=window;t.loadCardHelpers?t.loadCardHelpers().then(i=>{if(this.live!==n)return;let r=i.createCardElement({type:"picture-entity",entity:e,camera_view:"live",show_name:!1,show_state:!1,tap_action:{action:"none"},hold_action:{action:"none"}});r.hass=this.hass,n.el=r,this.requestUpdate()}).catch(()=>{n.failed=!0,this.requestUpdate()}):n.failed=!0}return this.live.el}popOnDetection(e,n){let t=this.now();for(let i of Ue(e,n)){let r=e.states[i];if(r?.state!=="on"||!r.last_changed)continue;let s=Date.parse(r.last_changed),a=`${i}@${r.last_changed}`;if(this.popSeen.has(a)||t-s>3e4)continue;this.popSeen.add(a),this.popSeen.size>200&&(this.popSeen=new Set([...this.popSeen].slice(-50)));let l=e.states[n],c=l?.attributes.entity_picture,d=c&&!Q(l)?c.startsWith("data:")?c:`${c}${c.includes("?")?"&":"?"}fp3d=${Date.now()}`:null;this._camPop={entity:n,text:`${T(e,`detect_${yo(e,i)}`)} \xB7 ${G(e,n)}`,until:t+2e4,src:d},clearTimeout(this.camPopTimer),this.camPopTimer=setTimeout(()=>this._camPop=null,2e4);return}}camPopTimer;renderCamPop(){let e=this._camPop;return!e||!this.hass||this._through?y:g`<div class="hs3d-campop" role="status">
      <button class="hs3d-campop-img" title=${T(this.hass,"camera_popup_open")} @click=${()=>(this._camPop=null,this.lookThrough(e.entity))}>
        ${e.src?g`<img src=${e.src} alt="" />`:y}
      </button>
      <div class="hs3d-campop-bar"><span>${e.text}</span><button class="hs3d-chip" aria-label=${T(this.hass,"close")} @click=${()=>this._camPop=null}>✕</button></div>
    </div>`}get roofHidden(){return this.hideRoof&&this.roofAnimation?.roof_mode!=="always"||!!this.rooms?.length}zoomDef(){return Dn(this.building?.settings.styles_custom),this.zoomStyle?Ft(this.zoomStyle)??null:null}renderZoomBackground(){if(this.studioTransparent)return y;let e=this.morph,n=this.zoomDef()?.bg;return n?g`<div class="hs3d-zoom-bg" style="opacity:${e};background:linear-gradient(180deg, ${n[0]}, ${n[1]})"></div>`:y}renderThrough(){let e=this._through;if(!e||!this.hass)return y;let n=this.hass.states[e.entity],t=n?.attributes.entity_picture,i=t&&!Q(n)?t.startsWith("data:")?t:`${t}${t.includes("?")?"&":"?"}fp3d=${this.cameraTick}`:null,r=this.building?.settings.director?.live?this.liveFor(e.entity):null;return g`<div class="hs3d-through" style="--hs3d-blend:${this._blend}">
      ${e.ready?r?g`<div class="hs3d-through-img hs3d-through-live">${r}</div>`:i?g`<img class="hs3d-through-img" src=${i} alt="" />`:y:y}
      <div class="hs3d-through-bar">
        <span class="hs3d-through-name">${G(this.hass,e.entity)}</span>
        <span class="hs3d-still">${r?"\u25CF Live":T(this.hass,"camera_still",{s:this._low?10:5})}</span>
        <input
          type="range"
          min="0"
          max="100"
          .value=${String(Math.round(this._blend*100))}
          aria-label=${T(this.hass,"through_blend")}
          @input=${s=>this._blend=Number(s.target.value)/100}
        />
        <button class="hs3d-chip" title=${T(this.hass,"through_full_hint")} @click=${()=>this.throughFull(e.entity)}>⛶ ${T(this.hass,"through_full")}</button>
        <button class="hs3d-chip" @click=${()=>this.endThrough()}>${T(this.hass,"through_back")}</button>
      </div>
    </div>`}throughFull(e){let n=this.renderRoot.querySelector(".hs3d-through-img");n&&typeof n.requestFullscreen=="function"?n.requestFullscreen().catch(()=>ke(this,e)):ke(this,e)}renderMenu(){let e=this._menu;if(!e||!this.hass||this.ro)return y;let n=this.renderRoot.querySelector(".hs3d-stage"),t=n?.clientWidth??800,i=n?.clientHeight??600,r=Math.max(8,Math.min(t-240,e.x-116)),s=Math.max(8,Math.min(i-360,e.y-170));return g`<div class="hs3d-menu-backdrop" @click=${()=>!this._menuFresh&&(this._menu=null)}></div>
      <hs3d-quick-menu
        style="left:${r}px;top:${s}px;${this._menuFresh?"pointer-events:none":""}"
        ?low=${this._low}
        .hass=${this.hass}
        .entity=${e.entity}
        .car=${e.car??null}
        ?doorLock=${!!e.doorLock}
        ?slatInvert=${uo(this.building,e.entity)}
        .presets=${K("sound")?this.building?.settings.media_presets??[]:[]}
        ?confirmSwitch=${this.confirmSet.has(e.entity)}
        ?pro=${K("camera_cockpit")}
        @close=${()=>this._menu=null}
        @camera-look=${a=>this.lookThrough(a.detail.entity)}
      ></hs3d-quick-menu>`}moduleMarkers(e){let n=[];for(let t of this.scene){if(t.kind!=="marker")continue;let i=e.floors.find(d=>d.id===t.floorId),r=t.furnitureId?i?.furniture.find(d=>d.id===t.furnitureId):void 0;if(!i||!r&&!t.at)continue;let[s,a]=r?[r.x,r.z]:t.at,l=vp(t.path),c=_p(t.emoji);n.push({id:`module:${t.id}`,floorId:i.id,roomId:i.rooms.find(d=>d.points.length>=3&&U([s,a],d.points))?.id??null,x:s,z:a,y:t.y??(r?me(i,r)+r.h*.6:1.2),icon:c?`<span style="font-size:18px;line-height:1" aria-hidden="true">${c}</span>`:l?`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${l}"/></svg>`:"",name:t.name,text:t.text??"",active:!!t.active&&!this.dimmed,unavailable:!1,glow:t.color&&t.active&&!this.dimmed?{color:t.color,level:1}:null,pin:!0,full:!0,...r?{furnitureId:r.id}:{}})}return n}openModuleCard(e){let n=this.scene.find(r=>r.kind==="marker"&&r.id===e);if(!n)return;if(n.sheet){this.openRoomSheet(n.sheet.roomId,n.sheet.id);return}n.card&&(this.mediaFolded.delete(n.card),this.cardPing=n.card,clearTimeout(this.cardPingTimer),this.cardPingTimer=setTimeout(()=>{this.cardPing=null,this.requestUpdate()},2600),this.requestUpdate());let t=this.building?.floors.find(r=>r.id===n.floorId),i=t?.furniture.find(r=>r.id===n.furnitureId);t&&i&&this.viewer?.focus(t.id,i.x,i.z,me(t,i)+i.h*.6,`module:${n.id}`)}onDeviceTap(e,n=0,t=0){if(this.runDeviceAction(e,!1)||e.startsWith("trail:")||e.startsWith("lamp:"))return;if(e.startsWith("module:"))return this.openModuleCard(e.slice(7));if(e.startsWith("popup:"))return this.openModulePopup(e.slice(6));if(e.startsWith("opening:"))return this.onOpeningTap(e.slice(8),n,t,!1);if(e.startsWith("gangs:")){let r=e.slice(6),s=this.building?.floors.flatMap(c=>c.furniture).find(c=>c.id===r);if(!s)return;let a=oi(s);if(a.length===1)return this.onDeviceTap(a[0],n,t);if(a.length>1){this._gangMenu={furnitureId:r,x:n,y:t};return}let l=oo(s).find(c=>c.power&&c.power!=="none")?.power;l&&(this.ro?this.showInfo(l,n,t):ke(this,l));return}if(e.startsWith("hh:")){let[r,s]=e.slice(3).split("#");this.building?.floors.flatMap(l=>l.furniture).find(l=>l.id===s&&l.type==="waste_bin")?(this._binInfo={furnitureId:s,x:n,y:t},clearTimeout(this.binInfoTimer),this.binInfoTimer=setTimeout(()=>this._binInfo=null,6e3)):this.ro?this.showInfo(r,n,t):ke(this,r);return}if(this.ro){let r=this.building,s=r?r.energy.grid??Hn(r,l=>this.furnitureLinks?.get(l.id)?.power??null).grid:null,a=e==="grid"?s:e.startsWith("detect:")?e.slice(7):e;a&&this.showInfo(a,n,t);return}if(e==="grid"){let r=this.building,s=r?r.energy.grid??Hn(r,a=>this.furnitureLinks?.get(a.id)?.power??null).grid:null;s&&ke(this,s);return}if(e.startsWith("detect:")){ke(this,e.slice(7));return}let i=V(e);if(i==="cover"||i==="camera"){this._menu={entity:e,x:n,y:t};return}if(i&&td.has(i)){if(this.confirmSet.has(e)&&!confirm(T(this.hass,"confirm_switch",{name:G(this.hass,e)})))return;Li(this.hass,e)}else ke(this,e)}onOpeningTap(e,n,t,i){let r=this.openingLinks?.get(e);if(!r||!this.hass)return;if(r.lock&&!r.cover){this.ro?this.showInfo(r.lock,n,t):this._menu={entity:r.lock,x:n,y:t,doorLock:!0};return}let s=r.cover;if(!s)return;if(this.ro){this.showInfo(r.contact??s,n,t);return}if(i){ke(this,s);return}let a=this.hass.states[s];if(!a||Q(a)){ke(this,s);return}if(this.confirmSet.has(s)&&!confirm(T(this.hass,"confirm_switch",{name:G(this.hass,s)})))return;let[l]=s.split(".");this.hass.callService(l,l==="switch"?"turn_on":"press",{entity_id:s})}effectiveTheme(){return this.effectiveStyle().base}effectiveStyle(){let e=this.hass,n=this.building?.settings,t=this._styleOverride,i=t&&(t.until===null||t.until>Date.now())?t.style:null,r=this.styleEntity||n?.style_entity||null;Dn(n?.styles_custom);let s={};for(let c of cn())s[c.id]=[c.name??T(e,`style_${c.id}`)];let a=e?.states["sun.sun"]?.state,l=Oh({choice:this.theme,evening:this.themeEvening,night:this.themeNight,plan:n,entityState:r?e?.states[r]?.state??null:null,override:i,now:new Date,sunUp:a==="above_horizon"?!0:a==="below_horizon"?!1:null,names:s});return Ft(l)??Ft("neon")}setStyleOverride(e,n){let t=e===""||e==="reset"||e==="auto_reset"?null:Ft(e)?e:Qi(e);this._styleOverride=t?{style:t,until:n?Date.now()+n*6e4:null}:null;try{this._styleOverride?localStorage.setItem(qa,JSON.stringify(this._styleOverride)):localStorage.removeItem(qa)}catch{}return this.viewer?.setStyle(this.effectiveStyle()),t}onStyle(e){let n=(this.screen??"").trim().toLowerCase();e.screens.length&&!e.screens.some(t=>t.trim().toLowerCase()===n)||this.setStyleOverride(e.style,e.minutes??null)}styleSentence(e){let n=this.hass,t=e.toLowerCase().trim(),i=/\b(stil|style|look|design|farbstil|ansicht|optik)\b/.test(t),r=t.replace(/\b(neon ?plan|haus|house|bitte|please|stelle?|schalte?|mach|setze?|set|switch|change|to|auf|zu|um|in|den|die|das|the|an|on|ein|als|modus|mode|stil|style|look|design|farbstil|ansicht|optik)\b/g," ").replace(/\s+/g," ").trim();if(i&&/^(zurück|zurueck|normal|reset|back|standard|automatisch|auto)$/.test(r))return this.setStyleOverride("reset",null),T(n,"style_reset");Dn(this.building?.settings.styles_custom);let s={};for(let l of cn())s[l.id]=[l.name??T(n,`style_${l.id}`)];let a=Qi(r,s);return a?(this.setStyleOverride(a,null),T(n,"style_set",{name:Ft(a)?.name??T(n,`style_${a}`)})):null}atStart(){return this.floorId===null||this.building?.floors.length===1&&!this.roomId}startViewOf(){return this.startView??this.building?.settings.start_view??null}currentView(){return this.viewer?.currentView()??null}resetView(){this._through=null,this.viewer?.resetView()}fire(e,n){this.dispatchEvent(new CustomEvent(e,{detail:n,bubbles:!0,composed:!0}))}toggleHolos(){this._holoShow=!this._holoShow;try{localStorage.setItem("homestudio.holos",this._holoShow?"1":"0")}catch{}}holoVisible(){return this.holograms??this._holoShow}cardsOn(){return(this.showEnergy||!!this.holograms)&&this.holoVisible()&&!this._cardsQuiet}toggleFlows(){this._flows=!this._flows;try{localStorage.setItem("homestudio.flows",this._flows?"1":"0")}catch{}this.syncDevices(!0)}renderEnergy(){let e=this._energy;if(!K("energy_pro")||!e||this.roomId||!this.showEnergy)return y;let n=i=>T(this.hass,i),t=[];if(e.consumption!==null&&t.push({cls:"total",label:n("energy_consumption"),value:le(this.hass,e.consumption)}),e.grid!==null){let i=e.grid<0;t.push({cls:i?"export":"grid",label:n(i?"energy_grid_export":"energy_grid_import"),value:le(this.hass,Math.abs(e.grid))})}if(e.solar!==null&&t.push({cls:"solar",label:n("energy_solar"),value:le(this.hass,e.solar)}),e.battery!==null||e.soc!==null){let i=[e.battery!==null?le(this.hass,Math.abs(e.battery)):null,e.soc!==null?`${Math.round(e.soc)} %`:null].filter(Boolean);t.push({cls:"battery",label:n("energy_battery"),value:i.join(" \xB7 ")})}return e.tariff&&t.push({cls:"tariff",label:n("energy_tariff"),value:`${ie(this.hass,e.tariff.value,3)} ${e.tariff.unit}`.trim()}),g`<div class="hs3d-energy" aria-live="off">
      ${this._holoOn?y:t.map(i=>g`<div class="hs3d-energy-item hs3d-energy-${i.cls}"><span>${i.label}</span><b>${i.value}</b></div>`)}
      ${this.flows!==null?y:g`<button class="hs3d-energy-item hs3d-flow-toggle" aria-pressed=${this._flows} title=${`${n("flows_hint")} (${n(this._flows?"flow_on":"flow_off")})`} aria-label=${n("flows")} @click=${()=>this.toggleFlows()}>
        <span>${n("flows")}</span><b>⚡</b>
      </button>`}
      ${this.holograms!==null||!this._holos.length?y:g`<button class="hs3d-energy-item hs3d-flow-toggle" aria-pressed=${this._holoShow} title=${n("holos_hint")} aria-label=${n("holos")} @click=${()=>this.toggleHolos()}>
        <span>${n("holos")}</span><b>◫</b>
      </button>`}
    </div>`}renderLegend(){if(this.heatMode==="none"||this.heatMode==="values")return y;let e=Xi[this.heatMode],n=this.heatMode==="temperature",t=n?xt(this.hass,e.stops[0][0]):e.stops[0][0],i=n?xt(this.hass,e.stops[e.stops.length-1][0]):e.stops[e.stops.length-1][0],r=n?Ne(this.hass):e.unit,s=a=>T(this.hass,a);return g`<div class="hs3d-legend">
      <b>${s(`heat_${this.heatMode}`)}</b>
      <span class="hs3d-legend-bar" style="background:${Bh(this.heatMode)}"></span>
      <span class="hs3d-legend-range"><span>${ie(this.hass,t,0)} ${r}</span><span>${ie(this.hass,i,0)} ${r}</span></span>
      ${this.heatValues.size?y:g`<span class="hs3d-legend-none">${s("heat_none_found")}</span>`}
    </div>`}sunPathToday(e){let n=e.config?.latitude,t=e.config?.longitude;if(typeof n!="number"||typeof t!="number")return null;let i=`${new Date().toDateString()},${n},${t}`;return this.sunPathKey!==i&&(this.sunPathKey=i,this.sunPathCache=nm(Date.now(),n,t)),this.sunPathCache}skyColor(){let e=Po[this.effectiveTheme()]??Po.neon,n=this._sky;return e.night[0].map((t,i)=>Math.round(t+(e.day[0][i]-t)*n))}watchLightning(e){if(!e){clearTimeout(this.flashTimer),this.flashTimer=void 0;return}if(this.flashTimer)return;let n=()=>{this.flashTimer=setTimeout(()=>{document.hidden||(this._flash=!0,setTimeout(()=>this._flash=!1,140)),n()},5e3+Math.random()*9e3)};n()}closeThermalDetails(){this._hsHeatSelection=null}onThermalTap(e){this.thermalMode==="off"||this._walk||(this._menu=null,this._hsHeatError="",this._hsHeatSelection=e,this.viewer?.focusThermal(e))}hsHeatSwitchable(e){return Mp(this.hass?.states??{},e,this.ro||this.thermalReadOnly)}async hsHeatToggle(e,n){if(this._hsHeatBusy||!this.hsHeatSwitchable(e))return;let t=this.hass.states[e].state;if(confirm(n+" wirklich "+(t==="on"?"ausschalten":"einschalten")+"?")&&!(!this.hsHeatSwitchable(e)||this.hass.states[e].state!==t)){this._hsHeatBusy=e,this._hsHeatError="";try{await this.hass.callService(e.split(".")[0],t==="on"?"turn_off":"turn_on",{entity_id:e})}catch(i){this._hsHeatError=i instanceof Error?i.message:String(i)}finally{this._hsHeatBusy=null}}}hsRenderHeatPanel(){let e=this._hsHeatSelection;if(!e||this.thermalMode==="off"||this._walk)return y;let n=this.shownBuilding();if(!n)return y;let t=$p(n,e,this.hass?.states??{});if(!t)return y;let i=r=>r.stopPropagation();return g`<section class="hs3d-heat-detail" aria-label="Wärme-Details" @pointerdown=${i} @pointerup=${i} @click=${i} @wheel=${i}>
      <header><ha-icon icon=${e.roofFace?"mdi:solar-power":t.tank?"mdi:water-boiler":"mdi:pipe"}></ha-icon><h3>${t.name}</h3><button aria-label="Schließen" @click=${()=>this._hsHeatSelection=null}>✕</button></header>
      ${t.layers?g`<div class="hs3d-heat-storage">
        <div class="hs3d-heat-tank" style=${"background:linear-gradient("+t.layers.map(r=>r.color).join(",")+")"} aria-hidden="true">
          ${t.heaters.map(r=>g`<i title=${r.label} class=${r.active?"active":""} style=${"bottom:"+r.height+"%"}></i>`)}
        </div>
        <div class="hs3d-heat-levels">${t.layers.map(r=>g`<div><small>${r.label}</small><b>${r.value}</b></div>`)}</div>
      </div>`:y}
      ${t.delta?g`<div class="hs3d-heat-delta"><span>Spreizung</span><b>${t.delta}</b></div>`:y}
      ${t.rows.map(r=>g`<div class="hs3d-heat-row"><span><small>${r.label}</small><b>${r.value}</b></span>
        ${r.control&&this.hsHeatSwitchable(r.id)?g`<button ?disabled=${!!this._hsHeatBusy} @click=${()=>{this.hsHeatToggle(r.id,r.label)}}>${this.hass.states[r.id].state==="on"?"Ausschalten":"Einschalten"}</button>`:y}
        ${!this.ro&&!this.thermalReadOnly?g`<button aria-label=${r.label+" \u2013 Details"} @click=${()=>ke(this,r.id)}>⋯</button>`:y}
      </div>`)}
      ${this._hsHeatError?g`<p role="alert">${this._hsHeatError}</p>`:y}
    </section>`}render(){let e=this._sky,n=(c,d)=>`rgb(${c.map((u,h)=>Math.round(u+(d[h]-u)*e)).join(",")})`,t=Po[this.effectiveTheme()]??Po.neon,i=this.effectiveStyle().bg,r=Up(this.building?.settings.backdrop)??(i?`linear-gradient(180deg, ${i[0]}, ${i[1]})`:null),s=this.pinSize==="small"?.8:this.pinSize==="large"?1.25:1,a=Math.min(1.5,Math.max(.3,this.building?.settings.floor_label_scale??1)),l=`--hs3d-floor-scale:${a};--hs3d-floor-text-scale:${.35+.65*a};--hs3d-floor-info-display:${this.building?.settings.floor_label_info===!1?"none":"block"};--hs3d-pin-k:${s};--hs3d-room-scale:${c0(this.building)};--hs3d-sky:${n(t.night[0],t.day[0])};--hs3d-ground:${n(t.night[1],t.day[1])}${this.studioTransparent?";background:transparent":r?`;background:${r}`:""}`;return g`<div
      @touchstart=${this.keepTouch}
      @touchmove=${this.keepTouch}
      @touchend=${this.keepTouch}
      class="hs3d-stage ${this.effectiveTheme()==="day"?"hs3d-bright":""} ${this.roomLabels?"":"hs3d-no-room-names"} ${this._low?"hs3d-low":""} ${this.panelOpen?"hs3d-panel-open":""} ${this.controlsRight?"hs3d-side-right":""} ${this._alerts.length?"hs3d-has-alerts":""} ${this._through?"hs3d-through-on":""} ${this._flash?"hs3d-flash":""} ${this.replay?"hs3d-replay":""} ${this._spotHint?"hs3d-picking":""}"
      style=${l}
    >
      ${this.renderZoomBackground()}
      ${this._error?g`<p class="hs3d-error">${this._error}</p>`:y} ${this.clean?y:this.renderEnergy()} ${this.renderHologram()} ${this.clean?y:this.renderLegend()}
      ${this.clean&&this._find!==null&&!this._walk?this.renderFind():y}
      ${this.renderClock()} ${this.renderAlerts()} ${this.clean||this._walk?y:g`${this.renderHousehold()} ${this.renderThumbs()} ${this.renderScenes()} ${this.renderFind()} ${this.renderCentral()}`} ${this.clean?y:this.renderWalk()} ${this.renderSwipe()} ${this.renderInfo()} ${this.hsRenderHeatPanel()} ${this.renderBinInfo()} ${this.renderGangMenu()} ${this.renderThrough()} ${this.renderCamPop()} ${this.renderCameraWall()} ${this.renderSheet()} ${this.renderModulePopup()} ${this.renderSettings()} ${this.renderNote()} ${this.renderTourStop()}
      ${!this.clean&&on?this.renderProHint():y} ${this.renderMenu()} ${this.renderEye()} ${this.building?.settings.surroundings?.on&&this.surroundings?g`<a class="hs3d-osm-credit" href=${wp} target="_blank" rel="noopener">© OpenStreetMap</a>`:y}
      ${this.renderMic()} ${this.renderFlyIn()}
      ${this._spotHint?g`<button class="hs3d-spot-hint" @click=${()=>this.viewer?.pickSpot(null)}>📍 ${this._spotHint} <span aria-hidden="true">✕</span></button>`:y}
      ${this._announce?g`<div class="hs3d-announce" role="status" @click=${()=>this._announce=null}>📢 ${this._announce}</div>`:y}
      ${this.pivotMark&&!this._walk?g`<span class="hs3d-pivot" aria-hidden="true"></span>`:y}
      ${this._micProbe&&this.hass?g`<hs3d-mic-probe .hass=${this.hass} .building=${this.building} @close=${()=>(this._micProbe=!1,pr())}></hs3d-mic-probe>`:y}
      ${this.showStats&&this._stats?g`<span class="hs3d-stats"
            ><b>${this._stats.fps?T(this.hass,"stats_fps",{fps:this._stats.fps,ms:this._stats.worstMs}):T(this.hass,"stats_idle")}</b>
            ${this._stats.busy.length?g`(${this._stats.busy.map(c=>T(this.hass,`stats_busy_${c}`)).join(", ")})`:y} ·
            ${T(this.hass,"stats",{calls:this._stats.calls,tris:this._stats.triangles.toLocaleString()})} ·
            ${T(this.hass,this._stats.low?"stats_low":"stats_full",{r:ie(this.hass,this._stats.pixelRatio,2)})}${this.syncMs?` \xB7 sync ${ie(this.hass,this.syncMs,1)} ms`:""}</span
          >`:y}
    </div>`}static styles=[Te,Fe,te`
      :host {
        display: block;
        position: relative;
        min-height: 200px;
      }
      .hs3d-heat-detail {
        position:absolute;z-index:90;top:12px;right:12px;max-height:calc(100% - 24px);width:min(330px,calc(100% - 24px));
        overflow:auto;box-sizing:border-box;padding:16px;border:1px solid #71869b77;border-radius:20px;
        background:linear-gradient(145deg,#223344f5,#111b29f5);backdrop-filter:blur(18px);color:#eaf2f8;
        box-shadow:0 12px 35px #0006;pointer-events:auto;font:14px system-ui;
      }
      :host([studio-overview]) .hs3d-heat-detail{top:80px;max-height:calc(100% - 162px)}
      @media(max-width:760px){
        :host([studio-overview]) .hs3d-heat-detail{top:auto;bottom:76px;max-height:32%;right:8px}
      }
      .hs3d-heat-detail header,.hs3d-heat-row,.hs3d-heat-delta{display:flex;gap:10px;align-items:center;}
      .hs3d-heat-detail h3,.hs3d-heat-row>span,.hs3d-heat-delta>span{flex:1;min-width:0;overflow-wrap:anywhere;}
      .hs3d-heat-detail h3{margin:0;font-size:17px;}
      .hs3d-heat-storage{display:flex;align-items:center;justify-content:center;gap:22px;padding:14px 0 4px;}
      .hs3d-heat-tank{position:relative;width:68px;height:112px;border:2px solid #a2b3c5;border-radius:18px;box-shadow:inset 8px 0 20px #ffffff28;}
      .hs3d-heat-tank i{position:absolute;left:8px;right:8px;height:6px;border-radius:4px;background:#a7b6c6;}
      .hs3d-heat-tank i.active{background:#ffae53;box-shadow:0 0 9px #ff9b43;}
      .hs3d-heat-levels{display:grid;gap:9px;}
      .hs3d-heat-levels small,.hs3d-heat-levels b{display:block;}
      .hs3d-heat-levels small{color:#a7bdcf;}
      .hs3d-heat-row,.hs3d-heat-delta{padding:10px;margin-top:8px;border-radius:12px;background:#ffffff0b;border:1px solid #ffffff15;}
      .hs3d-heat-row b,.hs3d-heat-row small{display:block;}
      .hs3d-heat-row small{color:#a7bdcf;margin-bottom:3px;}
      .hs3d-heat-detail button{border:1px solid #ffffff30;background:#ffffff12;color:inherit;border-radius:10px;padding:9px;cursor:pointer;min-height:40px;}
      .hs3d-heat-detail button:disabled{opacity:.5;cursor:default;}
      /* a tag: light text on a solid dark plate, the bin's colour as its edge and a soft glow (coloured text – a
         blue paper bin's – was hard to read) */
      .hs3d-holo.hs3d-holo-bin {
        min-width: 0;
        width: auto;
        padding: 0;
        border-radius: 8px;
        pointer-events: none;
        border: 1.5px solid color-mix(in srgb, var(--bin) 85%, white);
        border-left-width: calc(6px * var(--hs3d-pin-k, 1));
        background: rgba(9, 13, 22, 0.94);
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
        box-shadow: 0 0 16px color-mix(in srgb, var(--bin) 50%, transparent), 0 2px 6px rgba(0, 0, 0, 0.5);
        color: #f5f8ff;
        text-shadow: none;
      }
      /* the tags of bins, mailboxes and plants follow the symbol size like the pins' labels (#645) */
      .hs3d-holo-bin .hs3d-holo-body {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0;
        padding: calc(4px * var(--hs3d-pin-k, 1)) calc(10px * var(--hs3d-pin-k, 1));
        white-space: nowrap;
      }
      .hs3d-holo.hs3d-holo-later {
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);
        border-color: color-mix(in srgb, var(--bin) 60%, #3a4252);
      }
      .hs3d-holo-bin b {
        font-size: calc(19px * var(--hs3d-pin-k, 1));
        font-weight: 700;
        line-height: 1.15;
        color: #ffffff;
      }
      .hs3d-holo-later b {
        font-weight: 600;
        color: #dfe5f0;
      }
      .hs3d-holo-bin span {
        font-size: calc(13px * var(--hs3d-pin-k, 1));
        line-height: 1.2;
        color: #cfd7e6;
      }
      /* put out already: a calm green edge, no glow */
      .hs3d-holo.hs3d-holo-out {
        border-color: #4ddf7a;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);
      }
      .hs3d-holo-out b,
      .hs3d-holo-line-out b {
        color: #a8ffc2;
      }
      /* bins standing together: one plate, one line each in pickup order with its own colour edge */
      .hs3d-holo.hs3d-holo-bin.hs3d-holo-multi {
        border-color: rgba(190, 205, 230, 0.55);
        border-left-width: 1.5px;
      }
      .hs3d-holo-bin .hs3d-holo-lines {
        align-items: stretch;
        gap: calc(3px * var(--hs3d-pin-k, 1));
        padding: calc(5px * var(--hs3d-pin-k, 1)) calc(9px * var(--hs3d-pin-k, 1)) calc(5px * var(--hs3d-pin-k, 1)) calc(6px * var(--hs3d-pin-k, 1));
      }
      .hs3d-holo-line {
        display: flex;
        align-items: baseline;
        gap: calc(7px * var(--hs3d-pin-k, 1));
        border-left: calc(5px * var(--hs3d-pin-k, 1)) solid var(--bin);
        padding-left: calc(6px * var(--hs3d-pin-k, 1));
      }
      .hs3d-holo-line b {
        font-size: calc(16px * var(--hs3d-pin-k, 1));
      }
      .hs3d-holo-line-later b {
        font-weight: 600;
        color: #dfe5f0;
      }
      .hs3d-holo-line-later {
        border-left-color: color-mix(in srgb, var(--bin) 65%, #3a4252);
      }
      /* a mailbox's or a plant's tag from afar: a round symbol (the text comes back close up) */
      .hs3d-holo-sym {
        display: none;
      }
      .hs3d-holo.hs3d-holo-bin.hs3d-holo-far {
        border-radius: 50%;
        border-width: 2px;
      }
      .hs3d-holo-far .hs3d-holo-body {
        display: none;
      }
      .hs3d-holo-far .hs3d-holo-sym {
        display: flex;
        align-items: center;
        justify-content: center;
        width: calc(34px * var(--hs3d-pin-k, 1));
        height: calc(34px * var(--hs3d-pin-k, 1));
        color: #ffffff;
      }
      .hs3d-holo-far .hs3d-holo-sym svg {
        width: 62%;
        height: 62%;
      }
      .hs3d-holo-link[style*="--bin"] line,
      .hs3d-holo-link[style*="--bin"] circle {
        stroke: var(--bin);
      }
      /* two classes, like the bin bubble: the info bubbles' rule (.hs3d-swipe) lets taps through – its buttons must
         take them (#868) */
      .hs3d-swipe.hs3d-gang-menu {
        display: flex;
        flex-direction: column;
        gap: 6px;
        z-index: 6;
        pointer-events: auto;
      }
      .hs3d-gang-menu .hs3d-chip {
        text-align: left;
      }
      .hs3d-gang-menu .hs3d-gang-on {
        border-color: var(--hs3d-accent, #37e0ff);
        box-shadow: 0 0 10px rgba(55, 224, 255, 0.35);
      }
      .hs3d-gang-menu small {
        opacity: 0.7;
      }
      .hs3d-pivot {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 22px;
        height: 22px;
        margin: -11px 0 0 -11px;
        border: 1.5px solid color-mix(in srgb, var(--hs3d-accent, #37e0ff) 75%, transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 2;
      }
      .hs3d-pivot::before,
      .hs3d-pivot::after {
        content: "";
        position: absolute;
        background: color-mix(in srgb, var(--hs3d-accent, #37e0ff) 75%, transparent);
      }
      .hs3d-pivot::before {
        left: 50%;
        top: -6px;
        bottom: -6px;
        width: 1.5px;
        margin-left: -0.75px;
      }
      .hs3d-pivot::after {
        top: 50%;
        left: -6px;
        right: -6px;
        height: 1.5px;
        margin-top: -0.75px;
      }
      /* two classes: the info bubbles' own rule (.hs3d-swipe, further down) lets taps through to the house and
         would win over a single class – this bubble has a button (#793) */
      .hs3d-swipe.hs3d-bin-info {
        display: flex;
        flex-direction: column;
        gap: 2px;
        cursor: pointer;
        pointer-events: auto;
      }
      .hs3d-swipe.hs3d-bin-info .hs3d-bin-out {
        pointer-events: auto;
      }
      .hs3d-bin-info small {
        opacity: 0.7;
        font-weight: 400;
      }
      .hs3d-bin-info .hs3d-bin-out {
        margin-top: 6px;
        padding: 7px 12px;
        border-radius: 999px;
        border: 1px solid rgba(190, 205, 230, 0.55);
        background: rgba(255, 255, 255, 0.08);
        color: #f5f8ff;
        font: inherit;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
      }
      .hs3d-bin-info .hs3d-bin-out-on {
        border-color: #4ddf7a;
        background: rgba(77, 223, 122, 0.16);
        color: #a8ffc2;
      }
      .hs3d-hh {
        position: absolute;
        right: 12px;
        top: 58px;
        z-index: 3;
        width: min(250px, calc(100% - 24px));
        display: flex;
        flex-direction: column;
        gap: 2px;
        padding: 6px;
        border-radius: 14px;
        background: rgba(10, 18, 34, 0.72);
        border: 1px solid rgba(110, 220, 255, 0.28);
        backdrop-filter: blur(8px);
        box-shadow: 0 6px 22px rgba(0, 0, 0, 0.35);
      }
      .hs3d-hh-folded {
        width: auto;
      }
      .hs3d-hh button {
        font: inherit;
        color: inherit;
        background: none;
        border: 0;
        text-align: left;
        cursor: pointer;
        border-radius: 9px;
      }
      .hs3d-hh-head {
        font-size: 12px;
        font-weight: 600;
        padding: 3px 6px;
        opacity: 0.9;
      }
      .hs3d-hh-head b {
        margin-left: 4px;
        color: var(--hs3d-accent, #37e0ff);
      }
      .hs3d-hh-row {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 13px;
        padding: 5px 6px;
      }
      .hs3d-hh-row:hover:not(:disabled) {
        background: rgba(255, 255, 255, 0.06);
      }
      .hs3d-hh-row:disabled {
        cursor: default;
      }
      .hs3d-hh-hot .hs3d-hh-icon {
        color: #ffb547;
      }
      .hs3d-hh-icon {
        flex: none;
        display: inline-flex;
        color: var(--hs3d-accent, #37e0ff);
      }
      .hs3d-alert-banner {
        position: absolute;
        left: 50%;
        top: 10px;
        transform: translateX(-50%);
        display: flex;
        justify-content: center;
        gap: 6px;
        max-width: calc(100% - 24px);
        z-index: 4;
      }
      .hs3d-alert {
        flex: 0 1 auto;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        padding: 7px 14px 7px 12px;
        border: 0;
        border-left: 4px solid #ff3b4f;
        border-radius: 12px;
        background: var(--hs3d-chrome-solid);
        color: var(--hs3d-text);
        font: 600 13.5px var(--hs3d-font);
        box-shadow: 0 0 18px rgba(255, 59, 79, 0.35);
        cursor: pointer;
        animation: hs3d-alert-pulse 1.2s ease-in-out infinite;
      }
      .hs3d-alert-water,
      .hs3d-alert-window_rain {
        border-left-color: #4fb3ff;
        box-shadow: 0 0 18px rgba(79, 179, 255, 0.35);
      }
      .hs3d-alert-alarm_pending {
        border-left-color: #ffb547;
        box-shadow: 0 0 18px rgba(255, 181, 71, 0.35);
      }
      .hs3d-alert-more {
        align-self: center;
        color: var(--hs3d-muted);
        font-size: 13px;
      }
      @keyframes hs3d-alert-pulse {
        50% {
          box-shadow: 0 0 4px transparent;
        }
      }
      .hs3d-has-alerts .hs3d-energy {
        top: 58px;
      }
      .hs3d-scenes {
        position: absolute;
        left: 60px;
        right: 60px;
        bottom: calc(10px + var(--hs3d-bottom-inset, 0px));
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 6px;
        z-index: 2;
        pointer-events: none;
      }
      .hs3d-scenes .hs3d-chip {
        pointer-events: auto;
      }
      @media (prefers-reduced-motion: reduce) {
        .hs3d-alert {
          animation: none;
        }
      }
      .hs3d-stage {
        position: absolute;
        inset: 0;
        overflow: hidden;
        container-type: size;
        container-name: fp3d;
        background: radial-gradient(ellipse at 50% 35%, var(--hs3d-sky, var(--hs3d-bg2)), var(--hs3d-ground, var(--hs3d-bg)) 72%);
        transition: background 2s ease;
        isolation: isolate;
      }
      /* under everything on the stage, above the stage's own background (the stage isolates its layers) */
      .hs3d-zoom-bg {
        position: absolute;
        inset: 0;
        z-index: -1;
        pointer-events: none;
      }
      /* while a spot is picked, names and pins on the view let the tap through to the plan */
      .hs3d-picking .hs3d-labels,
      .hs3d-picking .hs3d-labels * {
        pointer-events: none !important;
      }
      .hs3d-picking .hs3d-canvas {
        cursor: crosshair;
      }
      /* a module asks for a spot: the hint stands at the top until the tap (a tap on it cancels) */
      .hs3d-spot-hint {
        position: absolute;
        top: calc(12px + env(safe-area-inset-top, 0px));
        left: 50%;
        transform: translateX(-50%);
        z-index: 25;
        padding: 8px 14px;
        border-radius: 999px;
        border: 1px solid rgba(62, 232, 255, 0.6);
        background: rgba(6, 12, 24, 0.85);
        color: #e6ecff;
        font: inherit;
        font-size: 14px;
        cursor: pointer;
        box-shadow: 0 0 18px rgba(62, 232, 255, 0.25);
      }
      /* the real sky (drawn by the 3D view): first on the stage, so the zoom style's background lies over it */
      .hs3d-sky {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
        z-index: -1;
        pointer-events: none;
      }
      .hs3d-canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
        touch-action: none;
        cursor: grab;
      }
      .hs3d-canvas:active {
        cursor: grabbing;
      }
      .hs3d-labels {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }
      .hs3d-pin-info {
        display: grid;
        gap: 1px;
        text-align: center;
      }
      .hs3d-pin-info small {
        font-size: calc(11px * var(--hs3d-room-scale, 1));
        font-weight: 500;
        opacity: 0.9;
        font-variant-numeric: tabular-nums;
      }
      .hs3d-pin {
        position: absolute;
        left: 0;
        top: 0;
        pointer-events: auto;
        font: 600 12.5px var(--hs3d-title-font);
        color: var(--hs3d-text);
        background: var(--hs3d-chrome);
        border: 1px solid var(--hs3d-line);
        border-radius: 10px;
        padding: 5px 10px;
        cursor: pointer;
        white-space: nowrap;
        backdrop-filter: blur(6px);
        box-shadow: var(--hs3d-shadow);
      }
      /* the house's size of the room names (idea: Banhammer1919) */
      .hs3d-pin[data-room] {
        font-size: calc(12.5px * var(--hs3d-room-scale, 1));
        padding: calc(5px * var(--hs3d-room-scale, 1)) calc(10px * var(--hs3d-room-scale, 1));
        border-radius: calc(10px * var(--hs3d-room-scale, 1));
      }
      .hs3d-pin-floor {
        display: grid;
        justify-items: start;
        gap: calc(1px * var(--hs3d-floor-scale, 1));
        padding: calc(7px * var(--hs3d-floor-scale, 1)) calc(12px * var(--hs3d-floor-scale, 1));
        border-radius: calc(10px * var(--hs3d-floor-scale, 1));
        background: var(--hs3d-chrome);
        color: var(--hs3d-text);
        border-color: color-mix(in srgb, currentColor 18%, transparent);
        box-shadow: 0 3px 12px #0002;
      }
      .hs3d-pin-floor b {
        font: 650 calc(15px * var(--hs3d-floor-text-scale, 1)) var(--hs3d-title-font);
      }
      .hs3d-pin-floor span {
        display: var(--hs3d-floor-info-display, block);
        font: 500 calc(12px * var(--hs3d-floor-text-scale, 1)) var(--hs3d-font);
        opacity: 0.78;
      }
      .hs3d-pin-floor span:empty, :host([studio-overview]) .hs3d-pin-floor,
      :host([studio-overview]) .hs3d-find-btn { display:none }
      .hs3d-dev {
        position: absolute;
        left: 0;
        top: 0;
        pointer-events: auto;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px;
        border-radius: 999px;
        border: 1px solid var(--hs3d-line);
        background: var(--hs3d-chrome);
        color: var(--hs3d-muted);
        /* the symbol size (small 0.8, normal 1, large 1.25) scales the pin from inside, not its position */
        font: 600 calc(12px * var(--hs3d-pin-k, 1)) var(--hs3d-font);
        cursor: pointer;
        white-space: nowrap;
        backdrop-filter: blur(6px);
        touch-action: manipulation;
        -webkit-user-select: none;
        user-select: none;
        transition: opacity 0.2s ease;
      }
      .hs3d-dev-icon {
        display: grid;
        place-items: center;
        width: calc(24px * var(--hs3d-pin-k, 1));
        height: calc(24px * var(--hs3d-pin-k, 1));
        border-radius: 50%;
        background: rgba(91, 124, 255, 0.14);
      }
      .hs3d-dev-icon svg {
        width: calc(18px * var(--hs3d-pin-k, 1));
        height: calc(18px * var(--hs3d-pin-k, 1));
      }
      .hs3d-dev[data-entity^="trail:"] {
        padding: 2px 4px 2px 2px;
        font-size: 11px;
        border-color: rgba(55, 224, 255, 0.5);
      }
      .hs3d-dev[data-entity^="trail:"] .hs3d-dev-icon {
        color: #37e0ff;
      }
      .hs3d-dev[data-entity^="trail:"] .hs3d-dev-text {
        display: inline;
      }
      .hs3d-dev-text {
        display: none;
        padding-right: 6px;
        color: var(--hs3d-text);
        font-variant-numeric: tabular-nums;
        max-width: 160px;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .hs3d-dev-watt:empty {
        display: none;
      }
      .hs3d-dev-watt {
        padding: 1px 6px 1px 0;
        color: #37e0ff;
        font-variant-numeric: tabular-nums;
        font-weight: 700;
      }
      .hs3d-dev-on .hs3d-dev-watt {
        color: #2a1a00;
      }
      .hs3d-person {
        position: absolute;
        left: 0;
        top: 0;
        width: 30px;
        height: 30px;
        pointer-events: auto;
      }
      .hs3d-person-tap {
        cursor: pointer;
      }
      .hs3d-person-face {
        display: grid;
        place-items: center;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        overflow: hidden;
        background: var(--hs3d-pc, #ff5fd2);
        color: #fff;
        font: 700 12px var(--hs3d-font);
        box-shadow:
          0 0 0 2px color-mix(in srgb, var(--hs3d-pc, #ff5fd2) 55%, transparent),
          0 0 18px var(--hs3d-pc, #ff5fd2);
      }
      .hs3d-person img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .hs3d-person-figure {
        width: auto;
        height: auto;
      }
      .hs3d-person-figure .hs3d-person-face {
        display: none;
      }
      .hs3d-person-figure .hs3d-person-tag {
        position: static;
        display: block;
        transform: none;
      }
      .hs3d-person-tag {
        position: absolute;
        left: 50%;
        top: calc(100% + 4px);
        transform: translateX(-50%);
        padding: 1px 7px;
        border-radius: 8px;
        background: rgba(8, 14, 28, 0.82);
        border: 1px solid color-mix(in srgb, var(--hs3d-pc, #ff5fd2) 60%, transparent);
        color: #fff;
        font: 600 11px var(--hs3d-font);
        white-space: nowrap;
      }
      .hs3d-person[hidden] {
        display: none;
      }
      /* room names off: the pins go, but the "values" stay (without the name) */
      .hs3d-no-room-names .hs3d-pin:not(.hs3d-pin-info),
      .hs3d-no-room-names .hs3d-pin-info .hs3d-pin-name {
        display: none !important;
      }
      /* tablet level: blur over the canvas and glowing shadows are expensive on weak GPUs */
      .hs3d-stage.hs3d-low {
        transition: none;
      }
      .hs3d-low * { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }
      .hs3d-low .hs3d-pin,
      .hs3d-low .hs3d-dev,
      .hs3d-low .hs3d-dev-on,
      .hs3d-low .hs3d-energy-item,
      .hs3d-low .hs3d-find input,
      .hs3d-low .hs3d-find-list,
      .hs3d-low .hs3d-find-btn,
      .hs3d-low .hs3d-swipe,
      .hs3d-low .hs3d-thumb {
        backdrop-filter: none;
        box-shadow: none;
        transition: none;
      }
      /* a shadow that pulses repaints the warning every frame: it glows steadily on the tablet level */
      .hs3d-low .hs3d-alert {
        animation: none;
      }
      .hs3d-low .hs3d-holo-link line,
      .hs3d-low .hs3d-holo-link circle,
      .hs3d-low .hs3d-holo-curve {
        filter: none;
      }
      .hs3d-thumbs {
        position: absolute;
        left: 12px;
        top: 50%;
        transform: translateY(-50%);
        display: flex;
        flex-direction: column;
        gap: 8px;
        max-height: calc(100% - 140px);
        overflow-y: auto;
        scrollbar-width: none;
        z-index: 2;
      }
      .hs3d-thumb {
        position: relative;
        display: grid;
        padding: 0;
        width: 150px;
        border: 1px solid var(--hs3d-line);
        border-radius: 14px;
        background: color-mix(in srgb, var(--hs3d-chrome) 70%, transparent);
        color: var(--hs3d-text);
        cursor: pointer;
        overflow: hidden;
        font: inherit;
        box-shadow: var(--hs3d-shadow);
        opacity: 0.72;
        transition: opacity 0.15s, border-color 0.15s;
      }
      .hs3d-thumb:hover,
      .hs3d-thumb[aria-pressed="true"] {
        opacity: 1;
      }
      .hs3d-thumb[aria-pressed="true"] {
        border-color: var(--hs3d-accent);
        box-shadow: var(--hs3d-shadow), 0 0 0 1px var(--hs3d-accent), 0 0 18px rgba(55, 224, 255, 0.25);
      }
      .hs3d-thumb img {
        display: block;
        width: 100%;
        aspect-ratio: 4 / 3;
      }
      .hs3d-thumb span {
        position: absolute;
        left: 8px;
        bottom: 6px;
        font-size: 12px;
        font-weight: 600;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);
      }
      .hs3d-thumbs-fold {
        align-self: flex-start;
        width: 26px;
        height: 22px;
        padding: 0;
        border: 1px solid var(--hs3d-line);
        border-radius: 8px;
        background: var(--hs3d-chrome);
        color: var(--hs3d-text);
        font-size: 11px;
        cursor: pointer;
      }
      /* folded: plain floor buttons with their names, no pictures (D177) */
      .hs3d-thumbs-compact .hs3d-thumb {
        padding: 6px 10px;
        min-width: 0;
      }
      .hs3d-thumbs-compact .hs3d-thumb span {
        position: static;
        background: none;
        padding: 0;
      }
      .hs3d-thumb-house {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 10px;
      }
      .hs3d-thumb-house span {
        position: static;
        text-shadow: none;
      }
      .hs3d-thumbs-small .hs3d-thumb {
        width: 104px;
      }
      /* at the top right, clear of the floor pictures and the switch rows (a card moves it beside its own buttons) */
      .hs3d-walk-btn {
        position: absolute;
        z-index: 3;
        top: 12px;
        right: var(--hs3d-walk-right, 12px);
        height: 38px;
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 0 14px 0 10px;
        font: inherit;
        font-weight: 700;
        font-size: 14px;
        border: 1px solid rgba(55, 224, 255, 0.45);
        border-radius: 13px;
        background: var(--hs3d-chrome);
        color: var(--hs3d-text);
        box-shadow: var(--hs3d-shadow);
        cursor: pointer;
      }
      .hs3d-walk-surface {
        position: absolute;
        inset: 0;
        z-index: 4;
        touch-action: none;
        cursor: grab;
      }
      .hs3d-walk-top {
        position: absolute;
        z-index: 5;
        top: 12px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        align-items: center;
        gap: 8px;
        pointer-events: none;
        white-space: nowrap;
      }
      .hs3d-walk-room,
      .hs3d-walk-exit,
      .hs3d-walk-hint {
        padding: 8px 14px;
        border-radius: 14px;
        background: var(--hs3d-chrome);
        color: var(--hs3d-text);
        box-shadow: var(--hs3d-shadow);
        font: inherit;
        font-weight: 700;
      }
      .hs3d-walk-exit {
        border: 0;
        cursor: pointer;
        pointer-events: auto;
      }
      .hs3d-walk-hint {
        position: absolute;
        z-index: 5;
        left: 50%;
        top: 62px;
        transform: translateX(-50%);
        max-width: min(560px, calc(100% - 32px));
        font-weight: 500;
        font-size: 13px;
        text-align: center;
        pointer-events: none;
      }
      .hs3d-walk-stick {
        position: absolute;
        z-index: 5;
        right: 18px;
        bottom: calc(18px + var(--hs3d-bottom-inset, 0px));
        width: 112px;
        height: 112px;
        border-radius: 50%;
        background: rgba(14, 21, 38, 0.55);
        border: 1px solid var(--hs3d-line);
        display: grid;
        place-items: center;
        touch-action: none;
      }
      .hs3d-walk-stick span {
        width: 46px;
        height: 46px;
        border-radius: 50%;
        background: var(--hs3d-accent);
        box-shadow: 0 0 16px rgba(55, 224, 255, 0.5);
        pointer-events: none;
      }
      /* with a mouse the stick is not needed */
      @media (pointer: fine) {
        .hs3d-walk-stick {
          display: none;
        }
      }
      .hs3d-find-btn {
        position: absolute;
        left: 12px;
        bottom: calc(10px + var(--hs3d-bottom-inset, 0px));
        width: 40px;
        height: 40px;
        display: grid;
        place-items: center;
        border: 0;
        border-radius: 13px;
        background: var(--hs3d-chrome);
        color: var(--hs3d-text);
        box-shadow: var(--hs3d-shadow);
        cursor: pointer;
      }
      /* the star sits above the search button, its menu opens above it */
      .hs3d-central-btn {
        position: absolute;
        left: 12px;
        bottom: calc(56px + var(--hs3d-bottom-inset, 0px));
        width: 40px;
        height: 40px;
        display: grid;
        place-items: center;
        border: 0;
        border-radius: 13px;
        background: var(--hs3d-chrome);
        color: var(--hs3d-text);
        box-shadow: var(--hs3d-shadow);
        cursor: pointer;
        z-index: 3;
      }
      .hs3d-central-on {
        color: var(--hs3d-accent);
      }
      .hs3d-central {
        position: absolute;
        left: 12px;
        bottom: calc(104px + var(--hs3d-bottom-inset, 0px));
        width: min(320px, calc(100% - 24px));
        max-height: calc(100% - 140px);
        overflow-y: auto;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 12px 14px;
        border: 1px solid var(--hs3d-line);
        border-radius: 16px;
        background: var(--hs3d-chrome);
        color: var(--hs3d-text);
        box-shadow: var(--hs3d-shadow);
        backdrop-filter: blur(10px);
        z-index: 4;
      }
      .hs3d-central > b {
        font-size: 12px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        opacity: 0.7;
      }
      .hs3d-central-row {
        display: grid;
        grid-template-columns: 1fr auto auto;
        gap: 6px;
        align-items: center;
      }
      .hs3d-central-row small {
        opacity: 0.6;
      }
      .hs3d-central .hs3d-btn {
        min-width: 64px;
      }
      .hs3d-central-armed {
        background: #ff8a3d !important;
        color: #1a0d00 !important;
      }
      .hs3d-central-favs {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .hs3d-own-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .hs3d-own-btn ha-icon {
        --mdc-icon-size: 18px;
      }
      .hs3d-central-hint {
        margin: 0;
        font-size: 13px;
        opacity: 0.7;
      }
      .hs3d-low .hs3d-central {
        backdrop-filter: none;
      }
      /* the eye sits beside the search button; alone in the corner once the view is clean */
      .hs3d-osm-credit {
        position: absolute;
        right: 8px;
        bottom: 4px;
        z-index: 3;
        font-size: 10px;
        color: var(--hs3d-muted, rgba(200, 210, 230, 0.7));
        opacity: 0.75;
        text-decoration: none;
      }
      .hs3d-eye {
        position: absolute;
        left: 56px;
        bottom: calc(10px + var(--hs3d-bottom-inset, 0px));
        width: 36px;
        height: 36px;
        display: grid;
        place-items: center;
        padding: 0;
        border-radius: 50%;
        border: 1px solid rgba(160, 240, 255, 0.35);
        background: rgba(8, 16, 34, 0.7);
        color: var(--hs3d-text);
        cursor: pointer;
        z-index: 4;
      }
      /* the clock in a corner of the view (view settings / card option clock) */
      .hs3d-clock {
        position: absolute;
        z-index: 4;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 2px;
        padding: 8px 14px;
        border-radius: 14px;
        background: rgba(4, 16, 24, 0.55);
        color: var(--hs3d-text);
        line-height: 1.1;
        pointer-events: none;
        backdrop-filter: blur(6px);
      }
      .hs3d-clock b {
        font-size: 30px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        letter-spacing: 0.02em;
      }
      .hs3d-clock span {
        font-size: 13px;
        color: var(--hs3d-muted);
      }
      /* at the top it sits under the energy strip and the walk button */
      .hs3d-clock-tl {
        top: 64px;
        left: 12px;
      }
      .hs3d-clock-tr {
        top: 64px;
        right: 12px;
      }
      .hs3d-clock-bl {
        bottom: calc(66px + var(--hs3d-bottom-inset, 0px));
        left: 12px;
      }
      .hs3d-clock-br {
        bottom: calc(66px + var(--hs3d-bottom-inset, 0px));
        right: 12px;
      }
      .hs3d-mic {
        position: absolute;
        bottom: calc(6px + var(--hs3d-bottom-inset, 0px));
        /* a big target: it is tapped from across the room, often with a thumb */
        width: 52px;
        height: 52px;
        touch-action: manipulation;
        display: grid;
        place-items: center;
        padding: 0;
        border-radius: 50%;
        border: 1px solid rgba(160, 240, 255, 0.35);
        background: rgba(8, 16, 34, 0.7);
        color: var(--hs3d-text);
        cursor: pointer;
        z-index: 4;
      }
      .hs3d-mic-on {
        color: #ff5a6a;
        border-color: #ff5a6a;
        box-shadow: 0 0 12px rgba(255, 90, 106, 0.7);
      }
      .hs3d-mic-say {
        position: absolute;
        bottom: calc(66px + var(--hs3d-bottom-inset, 0px));
        max-width: min(420px, calc(100% - 80px));
        padding: 6px 12px;
        border-radius: 14px;
        background: rgba(8, 16, 34, 0.85);
        border: 1px solid rgba(160, 240, 255, 0.35);
        color: var(--hs3d-text);
        font-size: 14px;
        z-index: 4;
      }
      .hs3d-announce {
        position: absolute;
        left: 50%;
        top: 18%;
        transform: translateX(-50%);
        max-width: min(640px, calc(100% - 32px));
        padding: 16px 26px;
        border-radius: 18px;
        background: rgba(8, 16, 34, 0.9);
        border: 1px solid rgba(160, 240, 255, 0.6);
        box-shadow: 0 0 24px rgba(0, 229, 255, 0.35);
        color: var(--hs3d-text);
        font-size: clamp(20px, 4vw, 34px);
        text-align: center;
        z-index: 6;
      }
      .hs3d-mic-err {
        border-color: rgba(255, 90, 106, 0.7);
      }
      .hs3d-eye-clean {
        left: 12px;
        opacity: 0.55;
      }
      .hs3d-eye:hover,
      .hs3d-eye-clean:hover {
        opacity: 1;
      }
      .hs3d-find {
        position: absolute;
        left: 12px;
        bottom: calc(10px + var(--hs3d-bottom-inset, 0px));
        width: min(340px, calc(100% - 24px));
        display: flex;
        flex-direction: column-reverse;
        gap: 6px;
        z-index: 3;
      }
      /* opened from the phone view's "More": above the line that says what needs a look */
      .hs3d-find-up {
        bottom: calc(66px + var(--hs3d-bottom-inset, 0px));
      }
      .hs3d-find input {
        box-sizing: border-box;
        width: 100%;
        height: 42px;
        padding: 0 42px 0 14px;
        border: 1px solid var(--hs3d-line);
        border-radius: 14px;
        background: var(--hs3d-chrome);
        color: var(--hs3d-text);
        font: inherit;
        font-size: 15px;
        box-shadow: var(--hs3d-shadow);
        backdrop-filter: blur(8px);
      }
      .hs3d-find-close {
        position: absolute;
        right: 6px;
        bottom: 6px;
        width: 30px;
        height: 30px;
        border: 0;
        border-radius: 10px;
        background: none;
        color: var(--hs3d-muted);
        cursor: pointer;
      }
      .hs3d-find-list {
        display: grid;
        padding: 6px;
        border-radius: 14px;
        background: var(--hs3d-chrome);
        box-shadow: var(--hs3d-shadow);
        backdrop-filter: blur(8px);
      }
      .hs3d-find-list button {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 10px;
        border: 0;
        border-radius: 10px;
        background: none;
        color: var(--hs3d-text);
        text-align: left;
        font: inherit;
        cursor: pointer;
      }
      .hs3d-find-list button:hover,
      .hs3d-find-list button:focus-visible {
        background: rgba(127, 127, 127, 0.14);
      }
      .hs3d-find-list b {
        display: block;
        font-weight: 600;
      }
      .hs3d-find-list small,
      .hs3d-find-list p {
        color: var(--hs3d-muted);
        font-size: 12px;
        margin: 0;
      }
      .hs3d-find-list p {
        padding: 8px 10px;
      }
      .hs3d-find-icon {
        display: grid;
        place-items: center;
        width: 30px;
        height: 30px;
        border-radius: 10px;
        background: rgba(127, 127, 127, 0.15);
        flex: none;
      }
      .hs3d-find-icon svg {
        width: 16px;
        height: 16px;
      }
      .hs3d-swipe {
        position: absolute;
        transform: translate(-50%, calc(-100% - 28px));
        display: grid;
        grid-template-columns: auto auto;
        align-items: center;
        gap: 2px 12px;
        padding: 8px 12px;
        border-radius: 14px;
        background: var(--hs3d-chrome);
        box-shadow: var(--hs3d-shadow);
        pointer-events: none;
        white-space: nowrap;
        z-index: 4;
      }
      /* time travel: the clock sits at the top centre, the warnings below it */
      .hs3d-replay .hs3d-alert-banner {
        top: 74px;
      }
      /* the time bar takes the bottom: the heat legend moves up under the energy values */
      .hs3d-replay .hs3d-legend,
      .hs3d-replay.hs3d-has-alerts .hs3d-legend {
        bottom: auto;
        top: 62px;
      }
      .hs3d-replay .hs3d-energy {
        max-width: calc(50% - 96px);
        flex-wrap: nowrap;
        overflow-x: auto;
        scrollbar-width: none;
        pointer-events: auto;
      }
      .hs3d-replay .hs3d-energy > * {
        flex: none;
      }
      /* the warnings sit below the clock, so the energy values stay at the top */
      .hs3d-replay.hs3d-has-alerts .hs3d-energy {
        top: 10px;
      }
      @container fp3d (max-width: 700px) {
        .hs3d-replay .hs3d-energy,
        .hs3d-replay.hs3d-has-alerts .hs3d-energy {
          top: 68px;
          max-width: calc(100% - 24px);
        }
        .hs3d-replay .hs3d-alert-banner,
        .hs3d-replay .hs3d-legend {
          top: 116px;
        }
        .hs3d-replay.hs3d-has-alerts .hs3d-legend {
          top: 164px;
        }
      }
      .hs3d-info {
        grid-template-columns: auto;
        z-index: 5;
      }
      .hs3d-swipe.hs3d-info b {
        font-size: 15px;
      }
      .hs3d-swipe span {
        font-size: 12px;
        color: var(--hs3d-muted);
      }
      .hs3d-swipe b {
        grid-row: 2;
        font: 700 22px var(--hs3d-title-font);
      }
      .hs3d-swipe i {
        grid-row: 1 / 3;
        grid-column: 2;
        position: relative;
        width: 10px;
        height: 44px;
        border-radius: 5px;
        background: rgba(127, 127, 127, 0.25);
        overflow: hidden;
      }
      .hs3d-swipe em {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        background: var(--hs3d-warm);
      }
      .hs3d-menu-backdrop {
        position: absolute;
        inset: 0;
        z-index: 5;
      }
      .hs3d-central-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .hs3d-central-top > b {
        font-size: 12px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--hs3d-muted);
      }
      .hs3d-central-gear {
        padding: 4px 10px;
        font-size: 12px;
      }
      /* a module's sheet and the ⚙ settings: a glass box in the middle, over a dim backdrop */
      .hs3d-sheet-backdrop {
        position: absolute;
        inset: 0;
        z-index: 7;
        background: rgba(4, 8, 16, 0.35);
      }
      .hs3d-pop {
        width: min(560px, calc(100% - 24px));
      }
      .hs3d-pop.hs3d-pop-wide {
        width: min(960px, calc(100% - 24px));
      }
      .hs3d-pop-big {
        display: block;
        width: 100%;
        max-height: calc(100vh - 160px);
        object-fit: contain;
        border-radius: 12px;
        background: #000;
      }
      .hs3d-pop-groups {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .hs3d-pop-groups h4 {
        margin: 0 0 6px;
        font-size: 12px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--hs3d-muted, #8fa0c0);
      }
      .hs3d-pop-strong h4 {
        color: var(--hs3d-accent, #37e0ff);
      }
      .hs3d-pop-row {
        display: grid;
        grid-template-columns: 96px 1fr;
        gap: 10px;
        align-items: baseline;
        padding: 6px 0 6px 12px;
        border-left: 3px solid var(--cal, #37e0ff);
        margin-bottom: 4px;
      }
      .hs3d-pop-lead {
        font-variant-numeric: tabular-nums;
        color: var(--hs3d-muted, #8fa0c0);
        font-size: 13px;
      }
      .hs3d-pop-sum {
        font-size: 15px;
      }
      .hs3d-pop-sum small {
        color: var(--hs3d-muted, #8fa0c0);
      }
      .hs3d-pop-media,
      .hs3d-pop-person {
        display: flex;
        gap: 16px;
        align-items: center;
      }
      .hs3d-pop-cover {
        width: 160px;
        height: 160px;
        object-fit: cover;
        border-radius: 12px;
        background: #000;
        flex: none;
      }
      .hs3d-pop-sym {
        font-size: 72px;
        line-height: 1;
        flex: none;
      }
      .hs3d-pop-mediatext {
        display: flex;
        flex-direction: column;
        gap: 6px;
        min-width: 0;
      }
      .hs3d-pop-mediatext b {
        font-size: 18px;
      }
      .hs3d-pop-mediatext span {
        color: var(--hs3d-muted, #8fa0c0);
      }
      .hs3d-pop-ctl {
        display: flex;
        gap: 8px;
        margin-top: 6px;
      }
      .hs3d-pop-rowlive .hs3d-pop-lead {
        color: var(--hs3d-accent, #37e0ff);
        font-weight: 700;
      }
      .hs3d-pop-groups h4 {
        cursor: pointer;
      }
      .hs3d-pop-sum em {
        display: block;
        font-style: normal;
        font-size: 13px;
        color: var(--hs3d-muted, #8fa0c0);
        margin-top: 2px;
      }
      .hs3d-pop-form {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
        margin-top: 6px;
      }
      .hs3d-pop-in {
        flex: 1 1 140px;
        min-width: 0;
        padding: 8px 10px;
        border-radius: 10px;
        border: 1px solid var(--hs3d-line);
        background: rgba(255, 255, 255, 0.06);
        color: inherit;
        font: inherit;
      }
      .hs3d-pop-addbtn {
        align-self: flex-start;
        margin-top: 4px;
      }
      .hs3d-pop-todo {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .hs3d-pop-todoitem {
        display: flex;
        gap: 12px;
        align-items: center;
        padding: 8px 6px;
        border-radius: 10px;
        font-size: 16px;
        cursor: pointer;
      }
      .hs3d-pop-todoitem:hover {
        background: rgba(255, 255, 255, 0.05);
      }
      .hs3d-pop-todoitem input {
        width: 22px;
        height: 22px;
        accent-color: var(--hs3d-accent, #37e0ff);
      }
      .hs3d-pop-done span {
        text-decoration: line-through;
        color: var(--hs3d-muted, #8fa0c0);
      }
      .hs3d-pop-people {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .hs3d-pop-personrow {
        display: flex;
        gap: 12px;
        align-items: center;
        opacity: 0.6;
      }
      .hs3d-pop-personrow.hs3d-pop-bright {
        opacity: 1;
      }
      .hs3d-pop-personrow img,
      .hs3d-pop-initial {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        object-fit: cover;
        background: rgba(255, 255, 255, 0.1);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        flex: none;
      }
      .hs3d-pop-personrow div {
        display: flex;
        flex-direction: column;
      }
      .hs3d-pop-personrow span {
        color: var(--hs3d-muted, #8fa0c0);
        font-size: 13px;
      }
      .hs3d-pop-h {
        margin: 10px 0 4px;
        font-size: 12px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--hs3d-muted, #8fa0c0);
      }
      .hs3d-pop-line {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 12px;
        align-items: baseline;
        font-size: 18px;
      }
      .hs3d-pop-line span + span {
        color: var(--hs3d-muted, #8fa0c0);
        font-size: 14px;
      }
      .hs3d-pop-line em,
      .hs3d-pop-mediatext em {
        font-style: normal;
        color: var(--hs3d-accent, #37e0ff);
        font-size: 14px;
      }
      .hs3d-pop-waste {
        margin: 0;
      }
      .hs3d-pop-tiles {
        display: flex;
        gap: 10px;
        margin-top: 12px;
      }
      .hs3d-pop-tiles div {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        padding: 8px 4px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.05);
      }
      .hs3d-pop-tiles span {
        font-size: 26px;
      }
      .hs3d-pop-tiles small {
        color: var(--hs3d-muted, #8fa0c0);
      }
      .hs3d-pop-live {
        aspect-ratio: 16 / 9;
        overflow: hidden;
      }
      .hs3d-sheet {
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        width: min(440px, calc(100% - 24px));
        max-height: calc(100% - 40px);
        overflow-y: auto;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 14px 16px 16px;
        border: 1px solid var(--hs3d-line);
        border-radius: 18px;
        background: var(--hs3d-chrome);
        color: var(--hs3d-text);
        box-shadow: var(--hs3d-shadow);
        backdrop-filter: blur(12px);
        z-index: 8;
      }
      .hs3d-sheet header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: 16px;
      }
      .hs3d-sheet-x {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: 1px solid var(--hs3d-line);
        background: transparent;
        color: inherit;
        cursor: pointer;
      }
      .hs3d-sheet-choice,
      .hs3d-sheet-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .hs3d-sheet-chip {
        min-height: 40px;
        padding: 0 14px;
        border-radius: 12px;
        border: 1px solid var(--hs3d-line);
        background: color-mix(in srgb, var(--hs3d-accent, #37e0ff) 10%, transparent);
        color: inherit;
        font: inherit;
        font-size: 14px;
        cursor: pointer;
      }
      .hs3d-sheet-chip:hover {
        border-color: var(--hs3d-accent, #37e0ff);
      }
      .hs3d-sheet-row {
        display: flex;
        gap: 6px;
      }
      .hs3d-sheet-input {
        flex: 1;
        min-width: 0;
        min-height: 38px;
        padding: 0 10px;
        border-radius: 10px;
        border: 1px solid var(--hs3d-line);
        background: rgba(0, 0, 0, 0.18);
        color: inherit;
        font: inherit;
      }
      .hs3d-sheet-lines p,
      .hs3d-set-note {
        margin: 0;
        color: var(--hs3d-muted);
        font-size: 12px;
      }
      .hs3d-settings h4 {
        margin: 6px 0 0;
        font-size: 12px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--hs3d-muted);
      }
      .hs3d-set-check {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
      }
      .hs3d-set-field {
        display: grid;
        gap: 4px;
        font-size: 13px;
        color: var(--hs3d-muted);
      }
      .hs3d-set-field select,
      .hs3d-set-field textarea {
        font: inherit;
        font-size: 14px;
        color: var(--hs3d-text);
        background: rgba(0, 0, 0, 0.18);
        border: 1px solid var(--hs3d-line);
        border-radius: 8px;
        padding: 6px 8px;
      }
      .hs3d-sheet-gear {
        align-self: flex-start;
        border: 0;
        background: none;
        color: var(--hs3d-muted);
        font: inherit;
        font-size: 13px;
        padding: 4px 0;
        cursor: pointer;
      }
      .hs3d-sheet-gear:hover {
        color: var(--hs3d-accent);
      }
      .hs3d-set-module {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding-top: 4px;
        border-top: 1px solid var(--hs3d-line);
      }
      .hs3d-note {
        position: absolute;
        left: 50%;
        bottom: calc(80px + var(--hs3d-bottom-inset, 0px));
        transform: translateX(-50%);
        max-width: calc(100% - 32px);
        padding: 8px 14px;
        border-radius: 999px;
        background: var(--hs3d-chrome);
        border: 1px solid var(--hs3d-line);
        color: var(--hs3d-text);
        font-size: 13px;
        box-shadow: var(--hs3d-shadow);
        z-index: 9;
        pointer-events: none;
      }
      /* a tour's stop: what the view is looking at, large enough to read from across the room */
      .hs3d-tour-stop {
        position: absolute;
        left: 50%;
        top: calc(64px + env(safe-area-inset-top, 0px));
        transform: translateX(-50%);
        max-width: calc(100% - 32px);
        padding: 10px 18px;
        border-radius: 14px;
        background: rgba(6, 12, 24, 0.82);
        border: 1px solid rgba(62, 232, 255, 0.6);
        box-shadow: 0 0 22px rgba(62, 232, 255, 0.25);
        color: #e6ecff;
        font-size: 18px;
        font-weight: 600;
        text-align: center;
        z-index: 9;
        pointer-events: none;
      }
      .hs3d-tour-step {
        margin-right: 10px;
        font-size: 13px;
        font-weight: 400;
        opacity: 0.7;
      }
      /* a camera's new detection as a small picture (#442) */
      .hs3d-campop {
        position: absolute;
        right: 12px;
        bottom: calc(var(--hs3d-bottom-inset, 0px) + 64px);
        z-index: 5;
        width: min(360px, 70vw);
        border-radius: 14px;
        overflow: hidden;
        background: rgba(8, 16, 34, 0.9);
        border: 1px solid rgba(255, 120, 120, 0.6);
        box-shadow: 0 0 26px rgba(255, 80, 80, 0.35);
      }
      .hs3d-campop-img {
        display: block;
        width: 100%;
        aspect-ratio: 16 / 9;
        padding: 0;
        border: 0;
        background: #000;
        cursor: pointer;
      }
      .hs3d-campop-img img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .hs3d-campop-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 6px 10px;
        font-size: 13px;
        color: #ffd6d6;
      }
      .hs3d-through {
        position: absolute;
        inset: 0;
        z-index: 4;
        pointer-events: none;
      }
      /* the camera wall: a glass sheet over the scene with every camera's picture */
      .hs3d-wall {
        position: absolute;
        inset: 56px 12px calc(var(--hs3d-bottom-inset, 0px) + 12px);
        z-index: 5;
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 10px 12px;
        border-radius: 16px;
        background: rgba(8, 16, 34, 0.86);
        border: 1px solid rgba(160, 240, 255, 0.4);
        box-shadow: 0 0 28px rgba(55, 224, 255, 0.25);
        overflow: auto;
      }
      .hs3d-wall-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-weight: 600;
        color: #e6fbff;
      }
      .hs3d-wall-pro {
        margin: 0;
        color: #ffd75a;
      }
      .hs3d-wall-head .hs3d-wall-title {
        flex: 1;
        text-align: center;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        padding: 0 8px;
      }
      .hs3d-wall-title b {
        color: #ff6b6b;
        font-weight: 600;
      }
      .hs3d-wall-tools {
        display: flex;
        gap: 6px;
      }
      .hs3d-wall-big {
        flex: 1;
        min-height: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 12px;
        overflow: hidden;
        background: #0a1426;
      }
      .hs3d-wall-big img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
      /* the stream player: a bare card, as wide as the sheet allows for a 16:9 picture */
      .hs3d-wall-big > hui-picture-entity-card,
      .hs3d-wall-big > hui-error-card {
        width: min(100%, calc((100vh - 200px) * 16 / 9));
        --ha-card-background: transparent;
        --ha-card-border-width: 0;
        --ha-card-box-shadow: none;
      }
      .hs3d-wall-grid {
        flex: 1;
        display: grid;
        align-content: safe center;
        justify-content: center;
        gap: 12px;
        min-height: 0;
        overflow-y: auto;
      }
      .hs3d-wall-cam {
        position: relative;
        padding: 0;
        border: 1px solid rgba(160, 240, 255, 0.3);
        border-radius: 12px;
        overflow: hidden;
        background: #0a1426;
        cursor: pointer;
        width: 100%;
        height: 100%;
      }
      .hs3d-wall-cam img,
      .hs3d-wall-none {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #8aa;
      }
      .hs3d-wall-seen {
        border-color: rgba(255, 80, 90, 0.9);
        box-shadow: 0 0 14px rgba(255, 60, 70, 0.5);
      }
      .hs3d-wall-name {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        padding: 4px 8px;
        font-size: 12px;
        text-align: left;
        color: #e6fbff;
        background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
      }
      .hs3d-wall-name b {
        color: #ff6b6b;
        font-weight: 600;
      }
      .hs3d-pro {
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        z-index: 6;
        display: flex;
        flex-direction: column;
        gap: 8px;
        /* left: 50% leaves only half the width to shrink into: a width of its own keeps the buttons inside */
        width: min(320px, calc(100% - 60px));
        padding: 16px 18px;
        border-radius: 14px;
        background: var(--hs3d-chrome-solid);
        border: 1px solid var(--hs3d-accent);
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
      }
      .hs3d-pro div {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .hs3d-pro a {
        text-decoration: none;
      }
      .hs3d-flash::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 3;
        background: rgba(225, 238, 255, 0.4);
        pointer-events: none;
      }
      .hs3d-through-img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: var(--hs3d-blend);
      }
      .hs3d-through-live {
        display: flex;
        align-items: center;
        justify-content: center;
        pointer-events: none;
      }
      .hs3d-through-live > * {
        width: 100%;
        --ha-card-background: transparent;
        --ha-card-border-width: 0;
        --ha-card-box-shadow: none;
      }
      .hs3d-through-img:fullscreen {
        opacity: 1;
        object-fit: contain;
        background: #000;
      }
      .hs3d-through-bar {
        position: absolute;
        left: 50%;
        bottom: calc(var(--hs3d-bottom-inset, 0px) + 14px);
        transform: translateX(-50%);
        display: flex;
        align-items: center;
        gap: 12px;
        max-width: calc(100% - 32px);
        padding: 8px 10px 8px 16px;
        border-radius: 999px;
        background: var(--hs3d-chrome);
        backdrop-filter: blur(12px);
        border: 1px solid var(--hs3d-line);
        pointer-events: auto;
      }
      .hs3d-through-name {
        font-weight: 600;
        white-space: nowrap;
      }
      /* a small note that the picture is a still, so nobody wonders why it does not move */
      .hs3d-still {
        font-size: 11px;
        font-weight: 400;
        opacity: 0.65;
        white-space: nowrap;
        margin-left: 6px;
      }
      .hs3d-through-bar input[type="range"] {
        width: 140px;
        accent-color: var(--hs3d-accent);
      }
      .hs3d-through-on :is(.hs3d-pin, .hs3d-dev, .hs3d-energy, .hs3d-legend, .hs3d-thumbs, .hs3d-scenes, .hs3d-find-btn, .hs3d-stats) {
        display: none;
      }
      hs3d-quick-menu {
        position: absolute;
        z-index: 6;
      }
      @media (prefers-reduced-motion: no-preference) {
        .hs3d-dev-found > .hs3d-dev-icon {
          animation: hs3d-found 0.6s ease-in-out 4;
        }
      }
      @keyframes hs3d-found {
        50% {
          scale: 1.35;
          filter: drop-shadow(0 0 12px var(--hs3d-accent));
        }
      }
      .hs3d-legend {
        position: absolute;
        left: 12px;
        /* above the star button */
        bottom: calc(104px + var(--hs3d-bottom-inset, 0px));
        display: grid;
        gap: 4px;
        min-width: 180px;
        padding: 8px 11px;
        border-radius: 12px;
        background: var(--hs3d-chrome);
        box-shadow: var(--hs3d-shadow);
        font-size: 12px;
        pointer-events: none;
      }
      .hs3d-legend-bar {
        height: 8px;
        border-radius: 4px;
      }
      .hs3d-legend-range {
        display: flex;
        justify-content: space-between;
        color: var(--hs3d-muted);
        font-variant-numeric: tabular-nums;
      }
      .hs3d-legend-none {
        color: var(--hs3d-warm);
      }
      /* Energie Pro: the glass hologram beside the house */
      .hs3d-holo {
        position: absolute;
        left: 0;
        top: 0;
        z-index: 4;
        width: 236px;
        padding: 12px 14px 11px;
        border-radius: 16px;
        overflow: hidden;
        cursor: pointer;
        background: linear-gradient(140deg, rgba(150, 235, 255, 0.2) 0%, rgba(70, 140, 230, 0.08) 45%, rgba(20, 60, 140, 0.05) 100%);
        backdrop-filter: blur(7px) saturate(150%);
        -webkit-backdrop-filter: blur(7px) saturate(150%);
        border: 1px solid rgba(160, 240, 255, 0.55);
        box-shadow:
          0 0 28px rgba(55, 224, 255, 0.35),
          0 0 2px rgba(200, 250, 255, 0.9),
          inset 0 1px 0 rgba(255, 255, 255, 0.45),
          inset 0 0 36px rgba(55, 224, 255, 0.14);
        color: #e6fbff;
        font-size: 12px;
        line-height: 1.35;
        text-shadow: 0 0 6px rgba(80, 220, 255, 0.55);
        will-change: transform;
        transform-origin: 0 0;
      }
      .hs3d-holo[hidden],
      .hs3d-holo-link[hidden] {
        display: none;
      }
      /* a device's card: smaller than the plant's */
      /* the now-playing card: cover, titles, transport and volume */
      .hs3d-holo-media .hs3d-holo-head {
        cursor: pointer;
      }
      .hs3d-holo-track {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-top: 6px;
      }
      .hs3d-holo-cover {
        width: 46px;
        height: 46px;
        border-radius: 8px;
        object-fit: cover;
        flex: none;
        box-shadow: 0 0 12px rgba(55, 224, 255, 0.35);
      }
      .hs3d-holo-cover-none {
        display: grid;
        place-items: center;
        font-size: 22px;
        background: rgba(55, 224, 255, 0.15);
        color: #a8f0ff;
      }
      .hs3d-holo-titles {
        display: grid;
        gap: 2px;
        min-width: 0;
      }
      .hs3d-holo-titles b {
        font-size: 14px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 170px;
      }
      .hs3d-holo-titles span {
        font-size: 12px;
        opacity: 0.8;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 170px;
      }
      .hs3d-holo-media-controls {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-top: 8px;
      }
      .hs3d-holo-media-controls button {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        border: 1px solid rgba(160, 240, 255, 0.4);
        background: rgba(8, 16, 34, 0.6);
        color: var(--hs3d-text);
        cursor: pointer;
        font-size: 12px;
      }
      .hs3d-holo-media-controls button:disabled {
        opacity: 0.3;
        cursor: default;
      }
      .hs3d-holo-media-controls input[type="range"] {
        width: 70px;
        accent-color: var(--hs3d-accent);
      }
      .hs3d-holo-car-main {
        display: flex;
        align-items: baseline;
        gap: 8px;
        margin-top: 4px;
      }
      .hs3d-holo-car-main b {
        font-size: 22px;
        font-variant-numeric: tabular-nums;
      }
      .hs3d-holo-car-main span {
        font-size: 12px;
        opacity: 0.85;
      }
      .hs3d-holo-car-bar {
        height: 5px;
        margin-top: 6px;
        border-radius: 3px;
        background: rgba(160, 240, 255, 0.15);
        overflow: hidden;
      }
      .hs3d-holo-car-bar i {
        display: block;
        height: 100%;
        border-radius: 3px;
        box-shadow: 0 0 8px currentColor;
      }
      .hs3d-holo-meters {
        display: flex;
        flex-wrap: wrap;
        gap: 2px 10px;
      }
      .hs3d-holo-mrow {
        display: grid;
        grid-template-columns: 50px 64px 1fr;
        align-items: center;
        gap: 6px;
        margin-top: 5px;
        font-size: 12px;
      }
      .hs3d-holo-mrow span {
        opacity: 0.8;
      }
      .hs3d-holo-mrow b {
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }
      .hs3d-holo-mrow i {
        position: relative;
        height: 4px;
        border-radius: 2px;
        /* red – yellow – green (the ideal range in the middle) – yellow – red */
        background: linear-gradient(90deg, rgba(255, 77, 64, 0.35), rgba(255, 204, 64, 0.35) 25%, rgba(77, 255, 128, 0.45) 40%, rgba(77, 255, 128, 0.45) 60%, rgba(255, 204, 64, 0.35) 75%, rgba(255, 77, 64, 0.35));
      }
      .hs3d-holo-mrow-none {
        visibility: hidden;
      }
      .hs3d-holo-mrow em {
        position: absolute;
        top: -2px;
        width: 8px;
        height: 8px;
        margin-left: -4px;
        border-radius: 50%;
        box-shadow: 0 0 6px currentColor;
      }
      .hs3d-holo-more {
        display: block;
        margin: 6px 0 0 auto;
        padding: 2px 9px;
        border: 1px solid color-mix(in srgb, var(--hs3d-accent, #37e0ff) 45%, transparent);
        border-radius: 9px;
        background: transparent;
        color: var(--hs3d-accent, #37e0ff);
        font: 600 11px var(--hs3d-font);
        cursor: pointer;
        pointer-events: auto;
      }
      .hs3d-holo-mline {
        margin-top: 5px;
        font-size: 12px;
        opacity: 0.85;
      }
      /* a bright style (Day, Homely, Architect's model, Pastel, Wood & paper): the darker glass of the module cards,
         so the light text stays readable over a light house and sky (#1126) */
      .hs3d-bright .hs3d-holo:not(.hs3d-holo-plain) {
        background: linear-gradient(140deg, rgba(40, 80, 130, 0.62) 0%, rgba(12, 28, 58, 0.78) 55%, rgba(8, 18, 40, 0.82) 100%);
      }
      /* a module's richer card: a state line, a second big value, a chain, cells, a hint */
      .hs3d-holo.hs3d-holo-mod-wide {
        width: 236px;
        /* a denser card: darker glass, so its many small values stay readable over a bright room */
        background: linear-gradient(140deg, rgba(40, 80, 130, 0.62) 0%, rgba(12, 28, 58, 0.78) 55%, rgba(8, 18, 40, 0.82) 100%);
      }
      .hs3d-holo-mod-wide .hs3d-holo-mrow {
        grid-template-columns: 74px 78px 1fr;
      }
      .hs3d-holo-ping {
        box-shadow:
          0 0 0 2px var(--hs3d-accent, #37e0ff),
          0 0 26px rgba(55, 224, 255, 0.55);
      }
      .hs3d-holo-status {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-top: 6px;
        padding: 4px 8px;
        border-radius: 9px;
        font-size: 13.5px;
        color: var(--st, #37e0ff);
        background: color-mix(in srgb, var(--st, #37e0ff) 14%, transparent);
        border: 1px solid color-mix(in srgb, var(--st, #37e0ff) 45%, transparent);
      }
      .hs3d-holo-status i {
        font-style: normal;
      }
      .hs3d-holo-status span {
        margin-left: auto;
        font-size: 11px;
        color: inherit;
        opacity: 0.8;
        white-space: nowrap;
      }
      .hs3d-holo-mod-main em {
        margin-left: auto;
        display: grid;
        justify-items: end;
        font-style: normal;
        line-height: 1.1;
      }
      .hs3d-holo-mod-main em b {
        font-size: 18px;
      }
      .hs3d-holo-mod-main em small {
        font-size: 10.5px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.04em;
      }
      .hs3d-holo-chain {
        display: flex;
        align-items: stretch;
        gap: 3px;
        margin-top: 7px;
      }
      .hs3d-holo-chain > div,
      .hs3d-holo-cells > div {
        flex: 1;
        min-width: 0;
        display: grid;
        padding: 3px 5px;
        border-radius: 7px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(160, 240, 255, 0.16);
      }
      .hs3d-holo-chain small,
      .hs3d-holo-cells small {
        font-size: 10px;
        opacity: 0.75;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .hs3d-holo-chain b,
      .hs3d-holo-cells b {
        font-size: 12.5px;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }
      .hs3d-holo-chain s {
        align-self: center;
        text-decoration: none;
        opacity: 0.6;
        font-size: 11px;
      }
      .hs3d-holo-chain-note {
        margin-top: 3px;
        font-size: 11px;
        text-align: right;
        opacity: 0.9;
      }
      .hs3d-holo-cells {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 4px;
        margin-top: 7px;
      }
      .hs3d-holo-hint {
        margin-top: 6px;
        padding: 4px 7px;
        border-radius: 7px;
        font-size: 11.5px;
        color: var(--hint, #ffc04d);
        background: color-mix(in srgb, var(--hint, #ffc04d) 13%, transparent);
        border-left: 3px solid var(--hint, #ffc04d);
      }
      .hs3d-holo-mrow-fill {
        background: rgba(160, 240, 255, 0.14) !important;
        overflow: hidden;
      }
      .hs3d-holo-mrow-fill s {
        display: block;
        height: 100%;
        border-radius: 2px;
        box-shadow: 0 0 6px currentColor;
      }
      .hs3d-holo-spark-label {
        margin-top: 6px;
        font-size: 10.5px;
        opacity: 0.7;
      }
      .hs3d-holo-spark-label + .hs3d-holo-spark {
        margin-top: 1px;
      }
      .hs3d-holo-spark {
        display: block;
        width: 100%;
        height: 22px;
        margin-top: 6px;
      }
      .hs3d-holo-spark polyline {
        fill: none;
        stroke-width: 1.6;
        vector-effect: non-scaling-stroke;
        stroke-linejoin: round;
      }
      /* a module's chips (Pool Pro: ball valves and the six-way valve, set by hand) */
      .hs3d-holo-chips {
        display: grid;
        gap: 4px;
        margin-top: 4px;
        max-height: 220px;
        overflow-y: auto;
        pointer-events: auto;
      }
      .hs3d-holo-chip,
      .hs3d-holo-chip-row button {
        font: inherit;
        font-size: 11.5px;
        color: inherit;
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(91, 124, 255, 0.35);
        border-radius: 8px;
        padding: 4px 8px;
        cursor: pointer;
        text-align: left;
      }
      .hs3d-holo-chip {
        display: grid;
        grid-template-columns: 14px 1fr auto;
        gap: 6px;
        align-items: center;
      }
      .hs3d-holo-chip i {
        font-style: normal;
        color: #ff6b5a;
      }
      .hs3d-holo-chip.hs3d-holo-on i {
        color: #4dff9a;
      }
      .hs3d-holo-chip small {
        opacity: 0.75;
      }
      .hs3d-holo-valve-pos {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
      }
      .hs3d-holo-on {
        border-color: var(--hs3d-accent) !important;
        color: var(--hs3d-accent) !important;
      }
      .hs3d-holo-vol {
        font-size: 11px;
        opacity: 0.8;
        font-variant-numeric: tabular-nums;
      }
      .hs3d-holo-dev {
        width: 184px;
        padding: 10px 12px 9px;
      }
      /* tablet level: no blur and no sheen, the glass is painted */
      .hs3d-holo-plain {
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
        background: rgba(12, 26, 50, 0.9);
      }
      .hs3d-holo-plain .hs3d-holo-sheen,
      .hs3d-holo-plain .hs3d-holo-scan {
        display: none;
      }
      /* the thin line from the solar field up to the card, with a dot on the field */
      .hs3d-holo-link {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        z-index: 3;
        pointer-events: none;
        overflow: visible;
      }
      .hs3d-holo-link line {
        stroke: rgba(160, 240, 255, 0.75);
        stroke-width: 1.2;
        filter: drop-shadow(0 0 3px rgba(55, 224, 255, 0.8));
      }
      .hs3d-holo-link circle {
        fill: #cffaff;
        stroke: rgba(55, 224, 255, 0.8);
        stroke-width: 2;
        filter: drop-shadow(0 0 4px rgba(55, 224, 255, 0.9));
      }
      .hs3d-holo-min {
        width: 150px;
      }
      .hs3d-holo-sheen {
        position: absolute;
        inset: 0;
        background: linear-gradient(115deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0) 32%, rgba(255, 255, 255, 0) 68%, rgba(255, 255, 255, 0.07) 100%);
        pointer-events: none;
      }
      .hs3d-holo-scan {
        position: absolute;
        inset: 0;
        background: repeating-linear-gradient(0deg, rgba(160, 240, 255, 0.06) 0 1px, transparent 1px 4px);
        pointer-events: none;
      }
      .hs3d-holo-body {
        position: relative;
      }
      .hs3d-holo-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 10px;
        letter-spacing: 0.14em;
        color: #8ff0ff;
        text-transform: uppercase;
      }
      .hs3d-holo-live {
        color: #5dffb0;
      }
      .hs3d-holo-big {
        display: flex;
        align-items: baseline;
        gap: 9px;
        margin: 6px 0 1px;
      }
      .hs3d-holo-big b {
        font-size: 26px;
        color: #ffe27a;
        text-shadow: 0 0 12px rgba(255, 210, 80, 0.85);
        font-variant-numeric: tabular-nums;
      }
      .hs3d-holo-big span,
      .hs3d-holo-sub {
        color: #aee9ff;
      }
      .hs3d-holo-sub {
        margin-bottom: 6px;
      }
      .hs3d-holo-plants {
        display: grid;
        grid-template-columns: auto auto;
        justify-content: space-between;
        column-gap: 10px;
        margin: 0 0 5px;
        font-size: 11px;
        color: #aee9ff;
      }
      .hs3d-holo-plants b {
        color: #ffe27a;
        text-align: right;
        font-variant-numeric: tabular-nums;
      }
      .hs3d-holo-sub b,
      .hs3d-holo-cell b,
      .hs3d-holo-foot b {
        color: #fff;
        font-variant-numeric: tabular-nums;
      }
      .hs3d-holo-curve {
        display: block;
        margin-bottom: 7px;
        filter: drop-shadow(0 0 4px rgba(255, 215, 90, 0.7));
      }
      .hs3d-holo-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px;
      }
      .hs3d-holo-cell {
        border-left: 2px solid #aee9ff;
        padding-left: 6px;
      }
      .hs3d-holo-cell span {
        font-size: 11px;
      }
      .hs3d-holo-bat {
        border-left-color: #5dffb0;
      }
      .hs3d-holo-bat span {
        color: #5dffb0;
      }
      .hs3d-holo-exp {
        border-left-color: #4ff6ff;
      }
      .hs3d-holo-exp span {
        color: #4ff6ff;
      }
      .hs3d-holo-imp {
        border-left-color: #ff6fb0;
      }
      .hs3d-holo-imp span {
        color: #ff8fc4;
      }
      .hs3d-holo-house {
        border-left-color: #a9c0ff;
      }
      .hs3d-holo-wb {
        border-left-color: #63c9ff;
      }
      .hs3d-holo-bar {
        margin-top: 8px;
        height: 5px;
        border-radius: 3px;
        background: rgba(160, 240, 255, 0.16);
        overflow: hidden;
      }
      .hs3d-holo-bar div {
        height: 100%;
        background: linear-gradient(90deg, #5dffb0, #4ff6ff);
        box-shadow: 0 0 8px rgba(80, 240, 255, 0.8);
      }
      .hs3d-holo-foot {
        display: flex;
        justify-content: space-between;
        margin-top: 3px;
        font-size: 10px;
        color: #aee9ff;
      }
      .hs3d-energy {
        position: absolute;
        left: 12px;
        top: 10px;
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        max-width: calc(100% - 24px);
        pointer-events: none;
      }
      .hs3d-energy-item {
        display: grid;
        padding: 5px 11px 6px;
        border-radius: 12px;
        background: var(--hs3d-chrome);
        border-left: 3px solid var(--hs3d-line);
        box-shadow: var(--hs3d-shadow);
        backdrop-filter: blur(6px);
        font-variant-numeric: tabular-nums;
      }
      .hs3d-energy-item span {
        font-size: 11px;
        color: var(--hs3d-muted);
      }
      .hs3d-energy-item b {
        font: 700 15px var(--hs3d-title-font);
      }
      .hs3d-energy-total {
        border-left-color: #6fd8ff;
      }
      .hs3d-energy-grid {
        border-left-color: #37e0ff;
      }
      .hs3d-energy-export,
      .hs3d-energy-solar {
        border-left-color: #ffc633;
      }
      .hs3d-energy-battery {
        border-left-color: #59ff8c;
      }
      .hs3d-flow-toggle {
        pointer-events: auto;
        cursor: pointer;
        border: 0;
        border-left: 3px solid var(--hs3d-line);
        color: inherit;
        text-align: left;
        font: inherit;
      }
      .hs3d-flow-toggle[aria-pressed="true"] {
        border-left-color: var(--hs3d-accent);
      }
      .hs3d-flow-toggle span {
        display: none;
      }
      .hs3d-flow-toggle b {
        opacity: 0.4;
        filter: grayscale(1);
      }
      .hs3d-flow-toggle[aria-pressed="true"] b {
        opacity: 1;
        filter: none;
      }
      .hs3d-energy-tariff {
        border-left-color: #b98cff;
      }
      /* narrow stages (portrait tablets, phones): the energy values scroll in one row */
      @container fp3d (max-width: 900px) {
        .hs3d-energy {
          flex-wrap: nowrap;
          overflow-x: auto;
          scrollbar-width: none;
          pointer-events: auto;
        }
        .hs3d-legend {
          bottom: auto;
          top: 62px;
        }
        .hs3d-has-alerts .hs3d-legend {
          top: 110px;
        }
      }
      /* the view's own controls on the right (#285); the room panel opens there, so they make way for it */
      .hs3d-side-right :is(.hs3d-thumbs, .hs3d-find-btn, .hs3d-central-btn, .hs3d-central, .hs3d-eye-clean, .hs3d-find, .hs3d-legend) {
        left: auto;
        right: 12px;
      }
      .hs3d-side-right .hs3d-eye {
        left: auto;
        right: 56px;
      }
      .hs3d-side-right.hs3d-panel-open :is(.hs3d-thumbs, .hs3d-find-btn, .hs3d-central-btn, .hs3d-central, .hs3d-eye-clean, .hs3d-find, .hs3d-legend) {
        display: none;
      }
      @container fp3d ((min-width: 1001px) or ((min-width: 701px) and (orientation: landscape))) {
        :host([studio-overview]) .hs3d-panel-open .hs3d-alert-banner {
          left: 12px;
          transform: none;
          max-width: calc(100% - 370px);
        }
      }
      /* a room sheet covers the lower half: the view's own controls step aside */
      @container fp3d ((max-width: 700px) or ((orientation: portrait) and (max-width: 1000px))) {
        .hs3d-panel-open :is(.hs3d-find-btn, .hs3d-find, .hs3d-thumbs, .hs3d-legend, .hs3d-stats, .hs3d-scenes) {
          display: none;
        }
      }
      @media (pointer: coarse) {
        .hs3d-find-close {
          width: 40px;
          height: 40px;
          right: 1px;
          bottom: 1px;
        }
        .hs3d-dev {
          padding: 6px;
        }
        .hs3d-pin {
          padding: 8px 12px;
        }
      }
      .hs3d-dev-full .hs3d-dev-text {
        display: inline;
      }
      .hs3d-dev-name:empty {
        display: none;
      }
      .hs3d-dev-name {
        position: absolute;
        top: calc(100% + 3px);
        left: 50%;
        transform: translateX(-50%);
        max-width: 140px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        padding: 1px 6px;
        border-radius: 6px;
        font-size: 10.5px;
        font-weight: 600;
        line-height: 1.35;
        color: var(--hs3d-text);
        background: rgba(10, 16, 32, 0.72);
        pointer-events: none;
      }
      .hs3d-dev-sel {
        outline: 2px solid var(--hs3d-accent);
        outline-offset: 2px;
      }
      .hs3d-dev-on {
        color: #2a1a00;
        border-color: transparent;
        background: var(--hs3d-glow, var(--hs3d-warm));
        box-shadow: 0 0 16px var(--hs3d-glow, var(--hs3d-warm));
      }
      .hs3d-dev-on .hs3d-dev-icon {
        background: rgba(255, 255, 255, 0.28);
      }
      .hs3d-dev-on .hs3d-dev-text {
        color: #2a1a00;
      }
      .hs3d-dev-na {
        opacity: 0.45;
      }
      .hs3d-dev-dim {
        opacity: 0.35;
      }
      .hs3d-dev[hidden],
      .hs3d-pin[hidden] {
        display: none;
      }
      .hs3d-pin-active {
        background: var(--hs3d-accent);
        color: var(--hs3d-accent-text);
        border-color: transparent;
        box-shadow: 0 0 18px rgba(55, 224, 255, 0.45);
      }
      .hs3d-stats b {
        color: var(--hs3d-accent);
        font-weight: 700;
      }
      .hs3d-stats {
        padding: 4px 9px;
        border-radius: 8px;
        background: var(--hs3d-chrome);
        position: absolute;
        right: 10px;
        bottom: calc(8px + var(--hs3d-bottom-inset, 0px));
        font-size: 11.5px;
        color: var(--hs3d-muted);
        font-variant-numeric: tabular-nums;
        pointer-events: none;
      }
      .hs3d-error {
        position: absolute;
        inset: auto 16px 16px;
        color: var(--hs3d-danger);
      }
    `]};customElements.get("hs3d-view3d")||customElements.define("hs3d-view3d",Za);function d0(o,e){let n=e.attributes.current_temperature,t=typeof n=="number"&&Number.isFinite(n)?`${ie(o,Math.round(n))} \xB0C`:"",i=!["off","unavailable","unknown"].includes(e.state);return{text:[we(o,e),t].filter(Boolean).join(" \xB7 "),on:i}}function le(o,e){return Math.abs(e)>=1e3?`${ie(o,e/1e3,1)} kW`:`${Math.round(e)} W`}function dm(o){let e=[.3,.85,1];return o==="washer"||o==="dryer"?{color:e,level:.8,faces:[{part:"drum",color:e,level:.8}]}:{color:e,level:.8}}var u0=new Set(["rug","stairwell","grid_point","worktop"]);function um(o){return o.type==="tv_board"?o.h+.9:o.type==="tv_wall"||o.type==="kitchen_wall"?o.h+.25:o.h+.35}var qa="homestudio.style_override",hm="homestudio.module_full";function h0(){try{let o=JSON.parse(localStorage.getItem(hm)??"[]");return Array.isArray(o)?o.filter(e=>typeof e=="string"):[]}catch{return[]}}function Ya(o,e,n={}){let t=["neon","homely","designed","custom"],i=cn();return g`${n.none?g`<option value="" ?selected=${!e}>${o("style_none")}</option>`:y}
    ${n.auto||n.house?g`<optgroup label=${o("style_group_auto")}>
          ${n.house?g`<option value="house" ?selected=${e==="house"}>${o("style_house")}</option>`:y}
          ${n.auto?g`<option value="auto" ?selected=${e==="auto"}>${o("theme_auto")}</option>`:y}
        </optgroup>`:y}
    ${t.filter(r=>i.some(s=>s.group===r)).map(r=>g`<optgroup label=${o(`style_group_${r}`)}>
            ${i.filter(s=>s.group===r).map(s=>g`<option value=${s.id} ?selected=${e===s.id}>${s.name??o(`style_${s.id}`)}</option>`)}
          </optgroup>`)}`}function pm(o){return typeof o=="string"&&(o==="auto"||o==="house"||o.startsWith("my_")||cn().some(e=>e.id===o))}var Qa;function mm(){let o=new URL("./homestudio-locate.js?v=956ebe2c45c1",new URL(import.meta.url)).href;return Qa??=import(o).catch(e=>{throw Qa=void 0,e}),Qa}var p0=`
.hs3d-loclab{position:fixed;right:8px;bottom:8px;z-index:9999;max-width:min(360px,calc(100vw - 16px));max-height:70vh;overflow:auto;
background:#0b1120f2;color:#e6f7ff;border:1px solid #37e0ff66;border-radius:12px;padding:10px;font:13px system-ui,sans-serif;box-shadow:0 6px 30px #0008}
.hs3d-loclab h4{margin:0 0 6px;font-size:13px;display:flex;justify-content:space-between;gap:8px;cursor:pointer}
.hs3d-loclab button{font:inherit;color:#e6f7ff;background:#16233d;border:1px solid #37e0ff55;border-radius:8px;padding:7px 9px;margin:2px;cursor:pointer}
.hs3d-loclab button.on{background:#37e0ff;color:#04121c;font-weight:700}
.hs3d-loclab .rec{background:#d6336c;border-color:#d6336c}
.hs3d-loclab small{opacity:.75}
.hs3d-loclab .fl{margin:6px 0 2px;opacity:.7;font-size:11px;text-transform:uppercase}`;function fm(o){let e=document.createElement("style");e.textContent=p0;let n=document.createElement("div");n.className="hs3d-loclab",document.body.append(e,n);let t=null,i="",r=!0,s=async(c,d={})=>{let u=o().hass;if(u){try{t=await u.callWS({type:"homestudio/locate/rec",action:c,...d}),i=""}catch(h){i=h.message??String(h)}a()}},a=()=>{let c=o().building,d=t,u=d?.mark?.room??null,h=`<h4 data-a="toggle"><span>\u{1F4E1} Ortung \xB7 Aufnahme (Labor)</span><span>${r?"\u25BE":"\u25B8"}</span></h4>`;if(!r){n.innerHTML=h;return}let p=(d?.devices??[]).map(f=>{let m=f.t?Math.round(Date.now()/1e3-f.t):null;return`<div>\u231A ${Ct(f.title)}: ${m===null?"<small>noch nicht geh\xF6rt</small>":`${f.rssi} dBm \xB7 ${Ct(f.scanner??"")} <small>vor ${m} s</small>`}</div>`}).join(""),b=(c?.floors??[]).map(f=>`<div class="fl">${Ct(f.name)}</div>`+f.rooms.map(m=>`<button data-room="${Ct(m.id)}" data-name="${Ct(m.name)}" class="${u===m.id?"on":""}">${Ct(m.name)}</button>`).join("")).join("");n.innerHTML=`${h}
      <div><button data-a="setup">\u2699 Ortung einrichten</button></div>
      <div>${d?.running?`<button class="rec" data-a="stop">\u25A0 Stopp</button> <small>${Math.floor(d.seconds/60)}:${String(d.seconds%60).padStart(2,"0")} \xB7 ${d.lines} Zeilen</small>`:'<button data-a="start">\u25CF Aufnahme starten</button>'}</div>
      ${i?`<div style="color:#ff8fa3">${Ct(i)}</div>`:""}
      ${p||(d?"<div><small>Keine iPhone/Watch-Schl\xFCssel (Private BLE Device) in HA \u2013 alles wird trotzdem aufgezeichnet.</small></div>":"")}
      ${d?.mark?`<div style="margin-top:6px">\u23F1 seit <b>${m0(Date.now()/1e3-d.mark.t)}</b> in <b>${Ct(d.mark.name)}</b> ${Date.now()/1e3-d.mark.t>=120?"\u2713 2 Min. geschafft":""}</div>`:""}
      <div class="fl">Ich bin jetzt in \u2026</div>
      <button data-room="" class="${u?"":"on"}">\u{1F6B6} unterwegs / nirgends</button>
      ${b}`};n.addEventListener("click",c=>{let d=c.target.closest("button,h4");if(!d)return;let u=d.dataset.a;if(u==="toggle")r=!r,a();else if(u==="start")s("start",{note:"lab walk"});else if(u==="stop")s("stop");else if(u==="setup"){let{hass:h,building:p}=o();h&&p&&mm().then(b=>b.openLocateSetup(h,p,()=>o().hass))}else d.dataset.room!==void 0&&s("mark",d.dataset.room?{room:d.dataset.room,name:d.dataset.name}:{room:null})}),s("status");let l=window.setInterval(()=>{s("status")},1e3);return()=>{window.clearInterval(l),n.remove(),e.remove()}}function m0(o){let e=Math.max(0,Math.round(o));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}function Ct(o){return o.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e])}var gm="homestudio.print_seen";function bm(o,e){return o&&!e}function _m(){try{return localStorage.getItem(gm)==="1"}catch{return!0}}function vm(){try{localStorage.setItem(gm,"1")}catch{}}var Xa;function f0(){let o=new URL("./homestudio-timetravel.js?v=8cf17eb8ad9f",new URL(import.meta.url)).href;return Xa??=import(o).catch(e=>{throw Xa=void 0,e}),Xa}var Wn=class{session=null;starting=!1;host;constructor(e){this.host=e}get active(){return this.starting||!!this.session}start(e){this.active||(this.starting=!0,this.host.requestUpdate(),f0().then(n=>{this.starting&&(this.starting=!1,this.session=n.startTimeTravel({...e,onChange:()=>this.host.requestUpdate(),onExit:()=>this.stop()}),this.host.requestUpdate())},n=>{this.starting=!1,console.error("HomeStudio: time travel failed to load",n),this.host.requestUpdate()}))}stop(){this.active&&(this.starting=!1,this.session?.dispose(),this.session=null,this.host.requestUpdate())}hass(e){return this.session?.hass??e}};var g0={tl:"\u2196",tr:"\u2197",bl:"\u2199",br:"\u2198"},Z={get(o){try{return localStorage.getItem(`homestudio.${o}`)}catch{return null}},set(o,e){try{localStorage.setItem(`homestudio.${o}`,e)}catch{}}},Ja=class extends ne{static properties={hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},panel:{attribute:!1},_mode:{state:!0},_newOffers:{state:!0},_printDot:{state:!0},_readyPacks:{state:!0},_shopConnected:{state:!0},_giftLater:{state:!0},_showOpen:{state:!0},_editorReady:{state:!0},_floorId:{state:!0},_roomId:{state:!0},_walking:{state:!0},_overview:{state:!0},_site:{state:!0},_wallMode:{state:!0},_explode:{state:!0},_keepRoof:{state:!0},_plain:{state:!0},_roomBar:{state:!0},_quality:{state:!0},_stats:{state:!0},_markers:{state:!0},_pinSize:{state:!0},_heat:{state:!0},_theme:{state:!0},_zoomStyle:{state:!0},_zoomLate:{state:!0},_zoomScope:{state:!0},_clock:{state:!0},_furnish:{state:!0},_selFurniture:{state:!0},_selDevice:{state:!0},_floorStack:{state:!0},_roomNames:{state:!0},_controlsRight:{state:!0},_keepView:{state:!0},_angleLock:{state:!0},_trail:{state:!0},_cameraWall:{state:!0},_clean:{state:!0},_phone:{state:!0},_phoneAsk:{state:!0},_nowMode:{state:!0},_solo:{state:!0},_navWrap:{state:!0},_optsOpen:{state:!0},_pinHover:{state:!0},_accent:{state:!0},_weather:{state:!0},_director:{state:!0},_micProbe:{state:!0},_voiceHere:{state:!0},_screen:{state:!0}};heatEditorReady=!1;heatEditorError="";heatSaving=!1;offersChecked=!1;watch=new An(this);otherAlerts={at:0,list:[]};pendingRoom=null;nowLinked=!1;nowLinkOpen=!1;pendingLink=null;data=new bn(this);locateLab=null;tt=new Wn(this);ttLinked=!1;constructor(){super(),this.narrow=!1,this._mode="view",this._newOffers=0,this._printDot=!1,this._readyPacks=0,this._shopConnected=null,this._giftLater=!1,this._showOpen=!1,this._editorReady=!!customElements.get("hs3d-editor"),this._floorId=null,this._roomId=null,this._walking=!1,this._overview=!1,this._site=new URLSearchParams(location.search).get("plan")==="site",this.data.switchPlan(new URLSearchParams(location.search).get("plan")??Z.get("plan")),this._wallMode=Z.get("walls")==="cut"?"cut":"auto",this._explode=Z.get("explode")!=="0",this._keepRoof=Z.get("roof")==="1",this._plain=Z.get("plain")==="1";let e=Z.get("roombar");this._roomBar=e==="rooms"||e==="all"?e:"off";let n=Z.get("quality");this._quality=n==="low"||n==="high"?n:"auto",this._stats=Z.get("stats")==="1"||new URLSearchParams(location.search).has("hs3d_stats");let t=Z.get("markers");this._markers=t==="none"||t==="all"||t==="room"?t:"important";let i=Z.get("pinSize");this._pinSize=i==="small"||i==="large"?i:"normal";let r=Z.get("heat");this._heat=r==="temperature"||r==="humidity"||r==="co2"||r==="values"?r:"none";let s=Z.get("theme");this._theme=pm(s)?s:"neon",this._zoomStyle=Z.get("zoom_style")??"";let a=Number(Z.get("zoom_late"));this._zoomLate=Number.isFinite(a)&&Z.get("zoom_late")!==null?Math.min(100,Math.max(0,a)):50,this._zoomScope=Z.get("zoom_scope")==="room"?"room":"all";let l=Z.get("clock");this._clock=l==="tl"||l==="tr"||l==="bl"||l==="br"?l:"off";let c=Z.get("accent");this._accent=c&&/^#[0-9a-f]{6}$/i.test(c)?c:null,this._furnish=!1,this._selFurniture=null,this._selDevice=null;let d=Z.get("floor_stack");this._floorStack=d==="stacked"||d==="single"?d:"dim",this._roomNames=Z.get("room_names")!=="0",this._controlsRight=Z.get("controls")==="right",this._keepView=Z.get("keep_view")==="1",this._angleLock=Z.get("angle_lock")==="1",this._trail=Z.get("trail")==="1",this._cameraWall=!1,this._clean=Z.get("clean")==="1",this._phone=Z.get("phone")==="1",this._nowMode="bar",this._solo=Z.get("phone_solo")==="1";let u=new URLSearchParams(location.search);u.get("view")==="now"&&(this.nowLinked=!0,this.nowLinkOpen=!0),(u.get("room")||u.get("show"))&&(this.pendingLink={room:u.get("room"),show:u.get("show")}),this._phoneAsk=Z.get("phone")===null&&lc(navigator.userAgent,Math.min(screen.width,screen.height),navigator.maxTouchPoints)==="phone",this._navWrap=Z.get("nav_wrap")==="1",this._optsOpen=!1,this._pinHover=!1,this._weather=Z.get("weather")!=="0",this._director=Va(),this._micProbe=!1,this._voiceHere=Da(),this._screen=La()}t(e,n){return T(this.hass,e,n)}willUpdate(e){e.has("hass")&&this.hass&&(this.data.setHass(this.hass),this.tt.session?.setLive(this.hass)),e.has("hass")&&this.hass&&!Xt(this.hass.language)&&so(this.hass.language).then(()=>this.requestUpdate());let n=this.data.building;n&&this._floorId&&!n.floors.some(t=>t.id===this._floorId)&&(this._floorId=null,this._roomId=null)}get isAdmin(){return this.hass?.user?.is_admin??!1}setMode(e){if(!on&&e==="extensions"&&(e="view"),e!==this._mode){if(this._mode==="heat"){let n=this.renderRoot.querySelector("homestudio-heat-site");if(this.heatSaving||n?.busy||n?.hasUnsavedChanges&&!window.confirm("Ungespeicherte Leitung verwerfen?"))return}this._mode==="dashboard"&&this.shadowRoot?.querySelector("homestudio-dashboard-editor")?.hasUnsavedChanges&&!window.confirm("Ungespeicherte Dashboard-\xC4nderungen verwerfen?")||(this.tt.stop(),(e==="view"||e==="heat")&&this.data.flush(),this._mode=e,e==="heat"?this.beginHeatEditor():e!=="dashboard"&&qt(e==="heat-building"?"editor":e))}}beginHeatEditor=()=>{this.heatEditorError="",Fs().then(()=>{this.heatEditorReady=!0,this.requestUpdate()},e=>{this.heatEditorError=String(e?.message??e),this.requestUpdate()}),this.requestUpdate()};saveHeatNetwork=async(e,n)=>{if(!this.isAdmin||this.heatSaving||this._mode!=="heat")throw Error("Speichern derzeit nicht m\xF6glich.");let t=this.hass;this.heatSaving=!0;try{if(await this.data.flush(),this.data.saveState==="error"||this.data.draft)throw Error("Bitte zuerst die ungespeicherten Geb\xE4ude\xE4nderungen pr\xFCfen.");await(await Fs()).hsHeatWrite({read:()=>_t(t,ue),write:(r,s)=>jt(t,r,ue,s),old:n,next:e,refresh:async r=>{this.data.planId===ue?await this.data.refresh():(this.watch.others=new Map(this.watch.others).set(ue,Yt(r)),this.requestUpdate())}})}finally{this.heatSaving=!1}};openHeatingBuilding=e=>{this.setMode("heat-building"),this._mode==="heat-building"&&this.pickPlan(e)};renderHeatEditor(){return this.heatEditorReady?g`<homestudio-heat-site .hass=${this.hass} .plans=${this.data.plans} .buildings=${this.planBuildings()} .site=${this.siteBuilding()} .saveNetwork=${this.saveHeatNetwork} .openBuilding=${this.openHeatingBuilding}></homestudio-heat-site>`:g`<p class="hs3d-message">${this.heatEditorError?g`${this.heatEditorError} <button @click=${this.beginHeatEditor}>Erneut versuchen</button>`:"W\xE4rmestudio l\xE4dt \u2026"}</p>`}onRoomTap(e){let{floorId:n,roomId:t}=e.detail;if(this._site){if(!t)return;let i=Gu(t,ue);this.pendingRoom={plan:i.plan,floorId:null,roomId:i.id},this._site=!1,i.plan===this.data.planId?this.requestUpdate():this.pickPlan(i.plan);return}if((this.data.building?.floors.length??0)>1&&n&&this._floorId!==n){this._floorId=n,this._roomId=null;return}t&&(this._roomId=t===this._roomId?null:t)}setWallMode(e){this._wallMode=e,Z.set("walls",e)}setRoomBar(e){this._roomBar=e,Z.set("roombar",e)}setPlain(e){this._plain=e,Z.set("plain",e?"1":"0")}setKeepRoof(e){this._keepRoof=e,Z.set("roof",e?"1":"0")}setExplode(e){this._explode=e,Z.set("explode",e?"1":"0")}followLink(){let e=this.pendingLink,n=this.data.building;if(!(!e||!n||!this.view3d())){if(this.pendingLink=null,e.room){let t=e.room.trim().toLowerCase();for(let i of n.floors){let r=re(i).find(s=>s.id===e.room||s.name.trim().toLowerCase()===t);if(r){this._floorId=i.id,this._roomId=r.id;break}}}e.show&&setTimeout(()=>this.view3d()?.showNow({entity:e.show}),1200)}}get phoneOn(){return this._phone||this.nowLinked}phoneShell(){return this.renderRoot.querySelector("hs3d-phone-shell")}phoneExtras(){return[{id:"show",icon:"\u{1F441}",label:this.t("show_menu")},{id:"tt",icon:"\u23EA",label:this.t("tt_chip")},{id:"menu",icon:"\u2630",label:"Home Assistant"},{id:"off",icon:"\u{1F4F1}",label:this.t("nav_off")}]}phoneMore(e){e==="show"?this._showOpen=!0:e==="tt"?this.toggleTimeTravel():e==="menu"?this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0})):e==="off"&&this.setPhone(!1)}setPhone(e){this._phone=e,this._phoneAsk=!1,e||(this.nowLinked=!1),Z.set("phone",e?"1":"0")}setQuality(e){this._quality=e,Z.set("quality",e)}editFurniture(e,n){let t=this.data.building;if(!t)return;let i=structuredClone(t);for(let r of i.floors){let s=r.furniture.find(a=>a.id===e);s&&n(s,r)}this.data.edit(i)}editDevice(e,n){let t=this.data.building;if(!t)return;let i=structuredClone(t);for(let r of i.floors){let s=r.placements.find(a=>a.entity_id===e);s&&n(s,r)}this.data.edit(i)}moveDevice(e){let{id:n,x:t,z:i}=e.detail;this.editDevice(n,(r,s)=>{let[a,l]=Na(s,r.x,r.z,t,i);Object.assign(r,{x:a,z:l})})}turnStep(){return V(this._selDevice??"")==="camera"?15:45}turnDevice(e){this._selDevice&&this.editDevice(this._selDevice,n=>n.rotation=(((n.rotation??0)+e)%360+360)%360)}deleteDevice(){let e=this._selDevice,n=this.data.building;if(!e||!n)return;let t=structuredClone(n);for(let i of t.floors)i.placements=i.placements.filter(r=>r.entity_id!==e);this.data.edit(t),this._selDevice=null}renderDeviceFields(e){let t=this.data.building?.floors.find(u=>u.placements.some(h=>h.entity_id===e)),i=t?.placements.find(u=>u.entity_id===e);if(!t||!i)return y;let r=V(e),s=r==="light",a=r==="camera",l=i.mount==="ceiling",c=r?vn(r,t.height,s||a?i.mount??(a?"wall":"ceiling"):null):1,d=(u,h,p,b,f,m)=>g`<label class="hs3d-size" title=${u}
        >${u}
        <input
          type="number"
          inputmode="decimal"
          step=${p}
          min=${b}
          max=${f}
          .value=${String(Math.round(h*100)/100)}
          @change=${w=>{let S=parseFloat(w.target.value.replace(",","."));Number.isFinite(S)&&m(Math.min(f,Math.max(b,S)))}}
        />
      </label>`;return g`${s?g`<select class="hs3d-size-select" title=${this.t("lamp_mount")} @change=${u=>this.editDevice(e,h=>Object.assign(h,{mount:u.target.value,y:null}))}>
            ${["ceiling","floor","table","wall"].map(u=>g`<option value=${u} ?selected=${u===(i.mount??"ceiling")}>${this.t(`lamp_${u}`)}</option>`)}
          </select>`:y}
      ${a?g`<select class="hs3d-size-select" title=${this.t("camera_mount")} @change=${u=>this.editDevice(e,h=>Object.assign(h,{mount:u.target.value,y:null}))}>
              <option value="wall" ?selected=${!l}>${this.t("camera_mount_wall")}</option>
              <option value="ceiling" ?selected=${l}>${this.t("camera_mount_ceiling")}</option>
            </select>
            ${d(this.t("camera_fov_short"),i.fov??(l?360:90),5,10,360,u=>this.editDevice(e,h=>h.fov=u))}
            ${d(this.t("camera_reach_short"),i.reach??(l?3:4.5),.5,.5,50,u=>this.editDevice(e,h=>h.reach=u))}
            ${d(this.t("camera_tilt_short"),i.tilt??(l?65:20),5,0,90,u=>this.editDevice(e,h=>h.tilt=u))}`:y}
      <label class="hs3d-size" title=${this.t("marker_height")}
        >${this.t("size_short_h")}
        <input
          type="number"
          inputmode="decimal"
          step="0.05"
          min="0"
          .value=${String(Math.round((i.y??c)*100)/100)}
          @change=${u=>{let h=parseFloat(u.target.value.replace(",","."));Number.isFinite(h)&&h>=0&&this.editDevice(e,p=>p.y=Math.round(h*1e3)/1e3)}}
        />
      </label>
      ${i.y!==null?g`<button class="hs3d-chip" @click=${()=>this.editDevice(e,u=>u.y=null)}>${this.t("height_auto")}</button>`:y}`}furnitureName(e){let n=this.data.building?.floors.flatMap(t=>t.furniture).find(t=>t.id===e);return n?Se(this.hass,n.type):""}moveFurniture(e){let{id:n,x:t,z:i}=e.detail,r=this.data.building?.settings.wall_interior??.12;this.editFurniture(n,(s,a)=>{let[l,c]=Na(a,s.x,s.z,t,i);Object.assign(s,{x:l,z:c});let d=Zp(a,s,r);d&&Object.assign(s,d)})}renderSizeFields(e){let n=this.data.building?.floors.flatMap(l=>l.furniture).find(l=>l.id===e);if(!n)return y;let t=Il(this.hass,this.data.building?.settings.units)==="imperial",i=l=>t?Tl(l):String(Math.round(l*100)/100),r=l=>t?El(l,"imperial"):parseFloat(l.replace(",",".")),s=(l,c)=>g`<label class="hs3d-size" title=${this.t(`size_${l}`)}
      >${c}
      <input
        type=${t?"text":"number"}
        inputmode="decimal"
        step="0.05"
        min="0.05"
        .value=${i(n[l])}
        @change=${d=>{let u=r(d.target.value)??NaN;Number.isFinite(u)&&u>0&&this.editFurniture(e,h=>h[l]=Math.round(u*1e3)/1e3)}}
    /></label>`,a=this.data.building?.floors.find(l=>l.furniture.some(c=>c.id===e));return g`${s("w",this.t("size_short_w"))}${s("d",this.t("size_short_d"))}${s("h",this.t("size_short_h"))}
    ${a&&Rc(n)?g`<label class="hs3d-size" title=${this.t("mount_height")}
            >↕
            <input
              type=${t?"text":"number"}
              inputmode="decimal"
              step="0.05"
              min="0"
              .value=${i(n.mount_y??me(a,n))}
              @change=${l=>{let c=r(l.target.value)??NaN;Number.isFinite(c)&&c>=0&&this.editFurniture(e,d=>d.mount_y=Math.round(c*1e3)/1e3)}}
          /></label>
          ${n.mount_y!=null?g`<button class="hs3d-chip" @click=${()=>this.editFurniture(e,l=>l.mount_y=null)}>${this.t("height_auto")}</button>`:y}`:y}`}turnFurniture(e){this._selFurniture&&this.editFurniture(this._selFurniture,n=>n.rotation=((n.rotation+e)%360+360)%360)}deleteFurniture(){let e=this._selFurniture,n=this.data.building;if(!e||!n)return;let t=structuredClone(n);for(let i of t.floors)i.furniture=i.furniture.filter(r=>r.id!==e);this.data.edit(t),this._selFurniture=null}rememberStartView(e=!1){let n=this.data.building;if(!n)return;let t=e?null:this.view3d()?.currentView();!e&&!t||this.data.edit({...n,settings:{...n.settings,start_view:t??null}})}openFunSettings(e="fun",n=null){this.setMode("editor");let t=0,i=()=>{let r=this.renderRoot.querySelector("hs3d-editor");r?.openSettings?r.openSettings(e,n):t++<60&&setTimeout(i,100)};this.updateComplete.then(i)}siteBuilding(){return this.watch.site(this.data)}showSite(){this.setMode("view"),this._mode==="view"&&(this.tt.active&&this.tt.stop(),this._site=!0,this._floorId=null,this._roomId=null,this._mode="view")}planBuildings(){return this.watch.all(this.data)}alertsElsewhere(){if(!this.hass||this.data.plans.length<2)return[];let e=Date.now();if(e-this.otherAlerts.at<2e3)return this.otherAlerts.list;let n=[];for(let[t,i]of this.watch.others)if(t!==this.data.planId)for(let r of Ei(this.hass,i).alerts)n.push({plan:t,alert:r});return this.otherAlerts={at:e,list:n},n}alertCounts(){let e=new Map;for(let{plan:n}of this.alertsElsewhere())e.set(n,(e.get(n)??0)+1);return e}pickPlan(e){this.heatSaving||(this._site&&(this._site=!1,this._floorId=null,this._roomId=null),e!==this.data.planId&&(this.tt.active&&this.tt.stop(),Z.set("plan",e),this._floorId=null,this._roomId=null,this.data.switchPlan(e)))}showElsewhere(e,n){this.pendingRoom={plan:e,floorId:n.floorId,roomId:n.roomId},this.pickPlan(e)}view3d(){return this.renderRoot.querySelector("hs3d-view3d")}toggleTimeTravel(e=null){if(this.tt.active){this.tt.stop();return}let n=this.view3d(),t=this.data.building;if(!(!n||!t||!this.hass)){if(!K("time_travel")){n.proHint("time_travel");return}this._furnish=!1,this._cameraWall=!1,this.tt.start({live:this.hass,building:t,spec:n.historyEntities(),quality:this._quality,at:e,t:(i,r)=>T(this.hass,i,r)})}}updated(){this.data.plans.length>1&&this.watch.watch(this.hass,this.data),this.followLink(),this.nowLinkOpen&&this.phoneShell()&&(this.nowLinkOpen=!1,this.phoneShell().openList());let e=this.pendingRoom;if(e&&this.data.planId===e.plan&&this.data.building&&(this.pendingRoom=null,this._floorId=e.floorId??this.data.building.floors.find(t=>re(t).some(i=>i.id===e.roomId))?.id??null,this._roomId=e.roomId),!this.locateLab&&this.hass?.user?.is_admin&&this.data.building&&Ls()&&(this.locateLab=fm(()=>({hass:this.hass,building:this.data.building}))),this.pendingTemplate!==null&&this.hass?.user&&this.data.building){let t=this.pendingTemplate;this.pendingTemplate=null,this.hass.user.is_admin&&this.openFunSettings("cards",t||null)}if(this.ttLinked||!this.data.building||!fn()||this._mode!=="view"||!this.view3d())return;this.ttLinked=!0;let n=new URLSearchParams(location.search).get("tt");n!==null&&K("time_travel")&&this.toggleTimeTravel(n)}back(){this._roomId?this._roomId=null:this._floorId&&(this.data.building?.floors.length??0)>1?this._floorId=null:this.view3d()?.resetView()}onKey=e=>{e.key!=="Escape"||this._mode!=="view"||(this.tt.active?this.tt.stop():this.back())};connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.onKey);let e=new URLSearchParams(location.search);e.get("settings")==="cards"&&(this.pendingTemplate=e.get("template")??"")}pendingTemplate=null;checkOffers(){this.offersChecked||!this.hass?.user?.is_admin||(this.offersChecked=!0,rc(this.hass).then(e=>{this._shopConnected=!!e.active;let n=(e.packs??[]).some(t=>!/^(mastershort\.)?fun_|_sample$/.test(t.id));this._newOffers=e.active&&n?oc(e.offers??[]).length:0,this._printDot=bm(!!(e.active&&e.supporter),_m()),this._mode==="extensions"&&this.printOpened(),this._readyPacks=e.active?ic(e.updates??[]).length+(e.packs??[]).filter(t=>t.installed===null).length:0}).catch(()=>{}))}printOpened(){this._printDot&&(this._printDot=!1,vm())}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this.onKey),this.tt.stop(),this.locateLab?.(),this.locateLab=null}render(){if(this.hass&&!Xt(this.hass.language))return y;on&&this.checkOffers();let e=this.data.building;Dn(e?.settings.styles_custom);let n=this.data.saveState;return g`
      <div class="hs3d-app ${(this._clean||this.phoneOn)&&this._mode==="view"?"hs3d-clean":""}" style=${this._accent?`--hs3d-accent:${this._accent}`:""}>
        ${this._micProbe&&this.hass?g`<hs3d-mic-probe .hass=${this.hass} .building=${e} @close=${()=>(this._micProbe=!1,pr())}></hs3d-mic-probe>`:y}
        ${(this._clean||this.phoneOn)&&this._mode==="view"?y:g`<header class="hs3d-header">
          <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
          <h1>HomeStudio</h1>
          ${this.data.plans.length>1||this.isAdmin&&this.data.plans.length>0?g`<hs3d-plan-picker
                .hass=${this.hass}
                .plans=${this.data.plans}
                .current=${this.data.planId}
                ?admin=${this.isAdmin}
                @plan-pick=${t=>this.pickPlan(t.detail.plan)}
                .alerts=${this.alertCounts()}
                @plan-new=${()=>this.openFunSettings("plans")}
                @plan-manage=${()=>this.openFunSettings("plans")}
                @plan-overview=${()=>this._overview=!0}
                @plan-site=${()=>this.showSite()}
                .site=${this._site}
                .hasSite=${this.data.plans.some(t=>t.site?.on)}
              ></hs3d-plan-picker>`:y}
          ${this._overview?g`<hs3d-plan-overview
                .hass=${this.hass}
                .plans=${this.data.plans}
                .buildings=${this.planBuildings()}
                .current=${this.data.planId}
                @plan-pick=${t=>{this._overview=!1,this.pickPlan(t.detail.plan)}}
                @close=${()=>this._overview=!1}
              ></hs3d-plan-overview>`:y}
          ${this.isAdmin?g`<div class="hs3d-seg" role="tablist">
                <button role="tab" aria-pressed=${this._mode==="view"} @click=${()=>this.setMode("view")}>${this.t("view")}</button>
                <button role="tab" aria-pressed=${this._mode==="editor"} @click=${()=>this.setMode("editor")}>${this.t("editor")}</button>
                <button role="tab" aria-pressed=${this._mode==="heat"||this._mode==="heat-building"} @click=${()=>this.setMode("heat")}>Wärme</button>
                <button role="tab" aria-pressed=${this._mode==="dashboard"} @click=${()=>this.setMode("dashboard")}>Dashboard</button>

              </div>`:y}
          <span class="hs3d-grow"></span>
          ${this._mode==="view"&&e?.floors.some(t=>t.rooms.length)?g`<button
                  class="hs3d-opts-btn"
                  aria-expanded=${this._optsOpen}
                  title=${this.t("view_options")}
                  aria-label=${this.t("view_options")}
                  @click=${()=>this._optsOpen=!this._optsOpen}
                >
                  ⚙
                </button>
                <div class="hs3d-view-opts ${this._optsOpen?"hs3d-opts-open":""}">
                <button class="hs3d-chip" aria-pressed=${this._phone} title=${this.t("now_setting_hint")} @click=${()=>this.setPhone(!this._phone)}>📱 ${this.t("now_setting")}</button>
                <div class="hs3d-seg hs3d-quality" role="group" aria-label=${this.t("quality")}>
                ${["auto","low","high"].map(t=>g`<button aria-pressed=${this._quality===t} @click=${()=>this.setQuality(t)}>${this.t(`quality_${t}`)}</button>`)}
              </div>
              <div class="hs3d-seg hs3d-quality" role="group" aria-label=${this.t("style")}>
                <label class="hs3d-style-pick" title=${this.t("style")}>
                  <span aria-hidden="true">🎨</span>
                  <select
                    aria-label=${this.t("style")}
                    @change=${t=>{this._theme=t.target.value,Z.set("theme",this._theme)}}
                  >
                    ${Ya(t=>this.t(t),this._theme,{auto:!0,house:!0})}
                  </select>
                </label>
                <label class="hs3d-style-pick" title=${this.t("zoom_style_hint")}>
                  <span aria-hidden="true">🔍</span>
                  <select
                    aria-label=${this.t("zoom_style")}
                    @change=${t=>{this._zoomStyle=t.target.value,Z.set("zoom_style",this._zoomStyle)}}
                  >
                    <option value="" ?selected=${!this._zoomStyle}>${this.t("zoom_style_off")}</option>
                    ${Ya(t=>this.t(t),this._zoomStyle,{})}
                  </select>
                </label>
                ${this._zoomStyle?g`<label class="hs3d-style-pick hs3d-zoom-late" title=${this.t("zoom_late_hint")}>
                      <span>${this.t("zoom_late_early")}</span>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        step="5"
                        aria-label=${this.t("zoom_late_hint")}
                        .value=${String(this._zoomLate)}
                        @input=${t=>{this._zoomLate=Number(t.target.value),Z.set("zoom_late",String(this._zoomLate))}}
                      />
                      <span>${this.t("zoom_late_late")}</span>
                    </label>
                    <label class="hs3d-style-pick" title=${this.t("zoom_scope_hint")}>
                      <select
                        aria-label=${this.t("zoom_scope_hint")}
                        @change=${t=>{this._zoomScope=t.target.value,Z.set("zoom_scope",this._zoomScope)}}
                      >
                        <option value="all" ?selected=${this._zoomScope!=="room"}>${this.t("zoom_scope_all")}</option>
                        <option value="room" ?selected=${this._zoomScope==="room"}>${this.t("zoom_scope_room")}</option>
                      </select>
                    </label>`:y}
                <label class="hs3d-accent-pick" title=${this.t("accent_hint")}>
                  <input
                    type="color"
                    .value=${this._accent??"#37e0ff"}
                    aria-label=${this.t("accent")}
                    @input=${t=>{this._accent=t.target.value,Z.set("accent",this._accent)}}
                  />
                  ${this._accent?g`<button
                        class="hs3d-accent-reset"
                        title=${this.t("accent_reset")}
                        aria-label=${this.t("accent_reset")}
                        @click=${()=>{this._accent=null,Z.set("accent","")}}
                      >
                        ↺
                      </button>`:y}
                </label>
              </div>
              <div class="hs3d-seg hs3d-quality" role="group" aria-label=${this.t("clock")} title=${this.t("clock")}>
                <span class="hs3d-seg-label" aria-hidden="true">🕐</span>
                ${["off","tl","tr","bl","br"].map(t=>g`<button aria-pressed=${this._clock===t} title=${this.t(`clock_${t}`)} aria-label=${this.t(`clock_${t}`)} @click=${()=>{this._clock=t,Z.set("clock",t)}}>
                      ${t==="off"?this.t("clock_off"):g0[t]}
                    </button>`)}
              </div>
              <div class="hs3d-seg hs3d-quality" role="group" aria-label=${this.t("markers")}>
                ${["none","room","important","all"].map(t=>g`<button
                      aria-pressed=${this._markers===t}
                      title=${this.t("markers")}
                      @click=${()=>{this._markers=t,Z.set("markers",t)}}
                    >
                      ${this.t(`markers_${t}`)}
                    </button>`)}
              </div>
              <div class="hs3d-seg hs3d-quality" role="group" aria-label=${this.t("pin_size")} title=${this.t("pin_size")}>
                ${["small","normal","large"].map(t=>g`<button
                      aria-pressed=${this._pinSize===t}
                      @click=${()=>{this._pinSize=t,Z.set("pinSize",t)}}
                    >
                      ${this.t(`pin_size_${t}`)}
                    </button>`)}
              </div>
              <div class="hs3d-seg hs3d-quality" role="group" aria-label=${this.t("controls_side")} title=${this.t("controls_side")}>
                ${[!1,!0].map(t=>g`<button
                      aria-pressed=${this._controlsRight===t}
                      title=${this.t(t?"controls_right":"controls_left")}
                      aria-label=${this.t(t?"controls_right":"controls_left")}
                      @click=${()=>{this._controlsRight=t,Z.set("controls",t?"right":"left")}}
                    >
                      ${t?"\u25E8":"\u25E7"}
                    </button>`)}
                ${this.isAdmin?g`<button
                        title=${`${this.t("start_view")}: ${this.t("start_view_set")}`}
                        aria-label=${this.t("start_view_set")}
                        @click=${()=>this.rememberStartView()}
                        @mouseenter=${()=>this._pinHover=!0}
                        @mouseleave=${()=>this._pinHover=!1}
                        @focus=${()=>this._pinHover=!0}
                        @blur=${()=>this._pinHover=!1}
                      >
                        📌
                      </button>
                      ${this.data.building?.settings.start_view?g`<button title=${`${this.t("start_view")}: ${this.t("start_view_reset")}`} aria-label=${this.t("start_view_reset")} @click=${()=>this.rememberStartView(!0)}>📌✕</button>`:y}`:y}
                <button
                  aria-pressed=${this._keepView}
                  title=${`${this.t("keep_view")}: ${this.t("keep_view_hint")}`}
                  aria-label=${this.t("keep_view")}
                  @click=${()=>{this._keepView=!this._keepView,Z.set("keep_view",this._keepView?"1":"0")}}
                >
                  ⌖
                </button>
                <button
                  aria-pressed=${this._angleLock}
                  title=${`${this.t("angle_lock")}: ${this.t("angle_lock_hint")}`}
                  aria-label=${this.t("angle_lock")}
                  @click=${()=>{this._angleLock=!this._angleLock,Z.set("angle_lock",this._angleLock?"1":"0")}}
                >
                  🔒
                </button>
                <button
                  aria-pressed=${this._stats}
                  title=${this.t("fps_title")}
                  @click=${()=>{this._stats=!this._stats,Z.set("stats",this._stats?"1":"0")}}
                >
                  ${this.t("fps")}
                </button>
              </div>
              </div>`:y}
          ${(this._mode==="editor"||this._mode==="heat-building")&&n!=="idle"?g`<span class="hs3d-save hs3d-save-${n}">${this.t(n==="saving"?"saving":n==="saved"?"saved":"save_error")}</span>`:y}
          <span class="hs3d-version" title=${this.t("version_hint",{backend:this.data.backendVersion??"?"})}>v${this.data.frontendVersion}</span>
        </header>`}
        ${this._clean&&this._mode==="view"?y:this.renderNotices()}
        ${this.data.error&&!e?g`<p class="hs3d-message">${this.t("load_error")}: ${this.data.error}</p>`:y}
        ${!e&&!this.data.error?g`<p class="hs3d-message">${this.t("loading")}</p>`:y}
        ${this._mode==="dashboard"&&this.isAdmin?g`<homestudio-dashboard-editor .hass=${this.hass} .editing=${!0}></homestudio-dashboard-editor>`:this._mode==="heat"&&this.isAdmin?this.renderHeatEditor():e?(this._mode==="editor"||this._mode==="heat-building")&&this.isAdmin?this.renderEditor(e,this._mode==="heat-building"):on&&this._mode==="extensions"&&this.isAdmin?this.renderExtensions():this.renderView(this._site?this.siteBuilding()??e:e):y}
        ${on?this.renderGift():y}
      </div>
    `}renderGift(){let e="fun_gifts_winter_2026";if(!this.isAdmin||this._giftLater||this._shopConnected===null||!this.data.packsLoaded||Ds.includes("fun_winter")||K("fun_winter")&&K("fun_pets"))return y;try{if(localStorage.getItem(`homestudio.news.${e}`)==="never")return y}catch{}let n=()=>{try{localStorage.setItem(`homestudio.news.${e}`,"never")}catch{}this._giftLater=!0},t=this._shopConnected;return g`<div class="hs3d-gift-veil" @click=${i=>i.target===i.currentTarget&&(this._giftLater=!0)}>
      <div class="hs3d-gift" role="dialog" aria-label=${this.t(t?"gift_title":"gift_title_free")}>
        <div class="hs3d-gift-pic">🎄 ❄️ 🐱 🐶</div>
        <h3>${this.t(t?"gift_title":"gift_title_free")}</h3>
        <p>${this.t(t?"gift_text":"gift_text_free")}</p>
        <div class="hs3d-gift-actions">
          ${t?g`<button class="hs3d-btn hs3d-primary" @click=${()=>(this._giftLater=!0,this.setMode("extensions"))}>⬇ ${this.t("gift_install")}</button>`:g`<a class="hs3d-btn hs3d-primary" href=${du(this.hass?.language)} target="_blank" rel="noopener" @click=${()=>this._giftLater=!0}>🎁 ${this.t("gift_register")}</a>`}
          <button class="hs3d-btn" @click=${()=>this._giftLater=!0}>${this.t("news_later")}</button>
          <button class="hs3d-btn" @click=${n}>${this.t("news_never")}</button>
        </div>
      </div>
    </div>`}renderNotices(){let e=this.data,n=[];for(let{plan:t,alert:i}of this.alertsElsewhere()){let r=this.watch.others.get(t);r&&n.push(g`<div class="hs3d-notice hs3d-notice-error">
          <span>⚠ ${this.t("plan_alert",{plan:En(this.hass,e.plans,t),text:Et(this.hass,r,i)})}</span>
          <button class="hs3d-btn" @click=${()=>this.showElsewhere(t,i)}>${this.t("plan_alert_go")}</button>
        </div>`)}if(e.needsRestart&&(e.versionGap==="frontend"?n.push(g`<div class="hs3d-notice hs3d-notice-warn">
            ${this.t("needs_reload",{frontend:e.frontendVersion,backend:e.backendVersion??"?"})}
            <button class="hs3d-btn" @click=${()=>location.reload()}>${this.t("reload_page")}</button>
          </div>`):n.push(g`<div class="hs3d-notice hs3d-notice-warn">${e.backendVersion?this.t("needs_restart",{version:e.backendVersion,frontend:e.frontendVersion}):this.t("needs_restart_old")}</div>`)),e.saveState==="error"&&e.saveError&&n.push(g`<div class="hs3d-notice hs3d-notice-error">${this.t("save_failed_detail",{error:e.saveError})}</div>`),e.draft&&this.isAdmin){let t=new Date(e.draft.savedAt).toLocaleString(this.hass?.language);n.push(g`<div class="hs3d-notice">
          <span>${this.t(e.draft.conflict?"draft_conflict":"draft_found",{time:t})}</span>
          <button class="hs3d-btn hs3d-primary" @click=${()=>e.restoreDraft()}>${this.t("draft_restore")}</button>
          <button class="hs3d-btn" @click=${()=>e.discardDraft()}>${this.t("draft_discard")}</button>
        </div>`)}return n.length?g`<div class="hs3d-notices">${n}</div>`:y}renderExtensions(){return this._editorReady?g`<hs3d-extensions
      class="hs3d-body"
      .hass=${this.hass}
      .packs=${this.data.packs}
      .building=${this.data.building}
      @building-edit=${e=>this.data.edit(e.detail)}
      @open-fun-settings=${()=>this.openFunSettings()}
      @packs-changed=${()=>{this.data.reloadPacks()}}
      @offers-seen=${()=>this._newOffers=0}
      @packs-ready=${e=>this._readyPacks=e.detail}
    ></hs3d-extensions>`:(Hs().then(()=>this._editorReady=!0,e=>this.data.error=String(e)),g`<div class="hs3d-empty"><p>${this.t("loading")}</p></div>`)}renderEditor(e,n=!1){return this._editorReady?g`<hs3d-editor
      class="hs3d-body"
      .heatStudio=${n}
      .hass=${this.hass}
      .building=${e}
      .planId=${this.data.planId}
      .plans=${this.data.plans}
      .trash=${this.data.trash}
      .locatePlan=${this.data.locatePlan}
      @plan-pick=${t=>this.pickPlan(t.detail.plan)}
      @plans-changed=${()=>{this.data.reloadPlans()}}
      .narrow=${this.narrow}
      .packs=${this.data.packs}
      @packs-changed=${()=>{this.data.reloadPacks()}}
      @director-here=${()=>this._director=Va()}
      @voice-here=${()=>{this._voiceHere=Da(),this._screen=La()}}
      @mic-probe=${()=>ft().then(()=>this._micProbe=!0).catch(()=>{})}
      @open-extensions=${()=>this.setMode("extensions")}
      @building-changed=${t=>this.data.edit(t.detail.building)}
    ></hs3d-editor>`:(Hs().then(()=>this._editorReady=!0,t=>this.data.error=String(t)),g`<div class="hs3d-empty"><p>${this.t("loading")}</p></div>`)}onNavWheel=e=>{if(this._navWrap||!e.deltaY||e.deltaX)return;let n=e.currentTarget;n.scrollWidth<=n.clientWidth||(n.scrollLeft+=e.deltaY,e.preventDefault())};renderView(e){if(!e.floors.length||!e.floors.some(c=>c.rooms.length))return g`<div class="hs3d-empty">
        <p>${this.t(this.isAdmin?"no_building_admin":"no_building")}</p>
        ${this.isAdmin?g`<button class="hs3d-btn hs3d-primary" @click=${()=>this.setMode("editor")}>${this.t("open_editor")}</button>
              <p class="hs3d-phone-only">${this.t("phone_hint")}</p>`:y}
      </div>`;let n=e.floors.find(c=>c.id===this._floorId),t=n?[n]:e.floors,i=this.tt.active,r=mt("room_bar")?this._roomBar:"off",s=r!=="off"&&!i,a=this.phoneOn&&!i&&!this._walking,l=r==="off";return g`
      ${this._clean||this.phoneOn||!l&&e.floors.length<2?y:g`<nav class="hs3d-nav ${this._navWrap?"hs3d-nav-wrap":""}" @wheel=${this.onNavWheel}>
        ${e.floors.length>1?g`<button class="hs3d-chip" aria-pressed=${this._floorId===null} @click=${()=>{this._floorId=null,this._roomId=null}}>
                ${this.t("all_floors")}
              </button>
              ${[...e.floors].reverse().map(c=>g`<button
                  class="hs3d-chip"
                  aria-pressed=${c.id===this._floorId}
                  @click=${()=>{this._floorId=c.id,this._roomId=null}}
                >
                  ${c.name}
                </button>`)}
              ${l?g`<span class="hs3d-sep"></span>`:y}`:y}
        ${(l?t:[]).flatMap(c=>[t.length>1&&re(c).some(d=>d.name.trim())?g`<span class="hs3d-nav-floor">${c.name}</span>`:y,...re(c).filter((d,u,h)=>d.name.trim()&&!(d.outdoor&&h.findIndex(p=>p.outdoor&&p.area_id===d.area_id&&p.name===d.name)<u)).map(d=>g`<button
              class="hs3d-chip hs3d-room-chip"
              aria-pressed=${d.id===this._roomId}
              @click=${()=>{e.floors.length>1&&(this._floorId=c.id),this._roomId=d.id===this._roomId?null:d.id}}
            >
              ${d.name}
            </button>`)])}
        <button
          class="hs3d-chip hs3d-nav-toggle"
          title=${this.t(this._navWrap?"nav_row":"nav_wrap")}
          aria-label=${this.t(this._navWrap?"nav_row":"nav_wrap")}
          aria-pressed=${this._navWrap}
          @click=${()=>{this._navWrap=!this._navWrap,Z.set("nav_wrap",this._navWrap?"1":"0")}}
        >
          ${this._navWrap?"\u2194":"\u2261"}
        </button>
      </nav>`}
      <div class="hs3d-stage-wrap ${this._roomId?"hs3d-room-open":""} ${this._controlsRight?"hs3d-side-right":""} ${i?"hs3d-tt":""} ${s?"hs3d-has-bar":""} ${a?`hs3d-phone hs3d-now-${this._nowMode}`:""}">
        <hs3d-view3d
          class="hs3d-body"
          @walk-change=${c=>this._walking=c.detail.walking}
          .pivotMark=${this._pinHover}
          .hass=${this.tt.hass(this.hass)}
          .replay=${this.tt.session?.replay??null}
          .building=${e}
          .planId=${this._site?null:this.data.planId}
          .noSave=${this._site}
          .packs=${this.data.packs}
          .floorStack=${this._floorStack}
          .roomLabels=${this._roomNames}
          .controlsRight=${this._controlsRight}
          .keepView=${this._keepView}
          .angleLock=${this._angleLock}
          ?trail=${this._trail}
          .cameraWall=${this._cameraWall&&!i}
          @camera-wall-close=${()=>this._cameraWall=!1}
          @camera-wall-open=${()=>this._cameraWall=!0}
          .clean=${this._clean||this.phoneOn}
          .cleanButton=${!this.phoneOn}
          .rooms=${a&&this._solo&&this._roomId?[this._roomId]:null}
          @clean-toggle=${()=>{this._clean=!this._clean,Z.set("clean",this._clean?"1":"0")}}
          .weather=${this._weather}
          .director=${this._director}
          .voice=${this._voiceHere}
          .screen=${this._screen||null}
          .panelOpen=${!!this._roomId}
          .floorId=${e.floors.length>1?this._floorId:e.floors[0]?.id??null}
          .roomId=${this._roomId}
          .wallMode=${this._wallMode}
          .explode=${this._explode}
          .keepRoof=${this._keepRoof}
          .plain=${this._plain}
          .markerMode=${this._markers}
          .pinSize=${this._pinSize}
          .heatMode=${this._heat}
          .theme=${this._theme}
          .zoomStyle=${this._zoomStyle}
          .zoomLate=${this._zoomLate}
          .zoomScope=${this._zoomScope}
          .clock=${this._clock}
          .accent=${this._accent}
          ?furnish=${this._furnish&&!i}
          .selectedFurniture=${this._selFurniture}
          @furniture-select=${c=>this._selFurniture=c.detail.id}
          @furniture-move=${this.moveFurniture}
          @device-select=${c=>this._selDevice=c.detail.id}
          @device-move=${this.moveDevice}
          .quality=${this._quality}
          ?showStats=${this._stats}
          @status-change=${()=>this.phoneOn&&setTimeout(()=>this.phoneShell()?.requestUpdate(),0)}
          @room-tap=${this.onRoomTap}
          @open-extensions=${()=>this.setMode("extensions")}
          @floor-tap=${c=>{this._floorId=c.detail.floorId,this._roomId=null}}
          @back=${()=>this.back()}
        ></hs3d-view3d>
        ${this._roomId&&!this._walking&&!(a&&this._nowMode==="check")?g`<hs3d-room-panel
              ?walk=${!0}
              @walk-here=${()=>this.view3d()?.walkHere()}
              class="hs3d-room-panel"
              ?collapsible=${this.phoneOn}
              @camera-look=${c=>this.view3d()?.lookThrough(c.detail.entity)}
              .hass=${this.tt.hass(this.hass)}
              ?readOnly=${i}
              .room=${e.floors.flatMap(c=>re(c)).find(c=>c.id===this._roomId)??null}
              .floor=${e.floors.find(c=>re(c).some(d=>d.id===this._roomId))??null}
              .building=${e}
              .confirmEntities=${yn(this.hass,e.floors)}
              .sheets=${this._roomId?this.view3d()?.roomSheets(this._roomId)??null:null}
              @sheet-open=${c=>this._roomId&&this.view3d()?.openRoomSheet(this._roomId,c.detail.id)}
              @close=${()=>this._roomId=null}
            ></hs3d-room-panel>`:y}
        ${a?g`<hs3d-phone-shell
              .hass=${this.hass}
              .building=${e}
              .view=${()=>this.view3d()}
              .floorId=${this._floorId}
              .roomId=${this._roomId}
              .solo=${this._solo}
              .extras=${this.phoneExtras()}
              .watts=${c=>le(this.hass,c)}
              @phone-mode=${c=>this._nowMode=c.detail}
              @phone-room=${c=>{this._floorId=e.floors.length>1||c.detail.roomId?c.detail.floorId:null,this._roomId=c.detail.roomId}}
              @phone-solo=${c=>{this._solo=c.detail,Z.set("phone_solo",this._solo?"1":"0")}}
              @phone-more=${c=>this.phoneMore(c.detail)}
            ></hs3d-phone-shell>`:y}
        ${this._phoneAsk&&!i?g`<div class="hs3d-now-ask" role="dialog">
              <span>${this.t("now_try")}</span>
              <button class="hs3d-chip" @click=${()=>this.setPhone(!0)}>${this.t("now_try_yes")}</button>
              <button class="hs3d-chip" @click=${()=>this.setPhone(!1)}>${this.t("now_try_no")}</button>
            </div>`:y}
        ${s?g`<hs3d-room-bar
              class="hs3d-room-bar"
              .hass=${this.hass}
              .building=${e}
              .floorId=${e.floors.length>1?this._floorId:e.floors[0]?.id??null}
              .roomId=${this._roomId}
              ?favorites=${r==="all"}
              @room-pick=${c=>{e.floors.length>1&&(this._floorId=c.detail.floorId),this._roomId=c.detail.roomId===this._roomId?null:c.detail.roomId}}
            ></hs3d-room-bar>`:y}
        ${this.tt.session?g`<hs3d-time-bar .session=${this.tt.session}></hs3d-time-bar>`:y}
        ${this._clean||a&&!this._showOpen?y:g`<div class="hs3d-overlay">
          <div class="hs3d-show-wrap">
            <button class="hs3d-chip" aria-haspopup="true" aria-expanded=${this._showOpen} @click=${()=>this._showOpen=!this._showOpen}>${this.t("show_menu")} <span class="hs3d-caret">▾</span></button>
            ${this._showOpen?g`<div class="hs3d-show-veil" @click=${()=>this._showOpen=!1}></div>
                  <div class="hs3d-show-panel">
          <div class="hs3d-seg">
            <button aria-pressed=${this._wallMode==="auto"} @click=${()=>this.setWallMode("auto")}>${this.t("walls_auto")}</button>
            <button aria-pressed=${this._wallMode==="cut"} @click=${()=>this.setWallMode("cut")}>${this.t("walls_cut")}</button>
          </div>
          <div class="hs3d-seg" title=${this.t("plain_hint")}>
            <button aria-pressed=${!this._plain} @click=${()=>this.setPlain(!1)}>${this.t("plain_off")}</button>
            <button aria-pressed=${this._plain} @click=${()=>this.setPlain(!0)}>${this.t("plain_on")}</button>
          </div>
          ${mt("room_bar")?g`<div class="hs3d-seg" title=${this.t("room_bar_hint")}>
                <button aria-pressed=${this._roomBar==="off"} @click=${()=>this.setRoomBar("off")}>${this.t("room_bar_none")}</button>
                <button aria-pressed=${this._roomBar==="rooms"} @click=${()=>this.setRoomBar("rooms")}>${this.t("room_bar_rooms")}</button>
                <button aria-pressed=${this._roomBar==="all"} @click=${()=>this.setRoomBar("all")}>${this.t("room_bar_all")}</button>
              </div>`:y}
          ${e.floors.length>1&&!this._floorId?g`<div class="hs3d-seg">
                <button aria-pressed=${this._explode} @click=${()=>this.setExplode(!0)}>${this.t("floors_apart")}</button>
                <button aria-pressed=${!this._explode} @click=${()=>this.setExplode(!1)}>${this.t("floors_stacked")}</button>
              </div>`:y}
          ${!this._floorId&&e.settings.roof.type!=="none"?g`<div class="hs3d-seg">
                <button aria-pressed=${this._keepRoof} title=${this.t("roof_keep_hint")} @click=${()=>this.setKeepRoof(!this._keepRoof)}>${this.t("roof_keep")}</button>
              </div>`:y}
          ${e.floors.length>1&&this._floorId?g`<div class="hs3d-seg" role="group" aria-label=${this.t("card_floor_stack")}>
                ${["dim","stacked","single"].map(c=>g`<button
                      aria-pressed=${this._floorStack===c}
                      @click=${()=>{this._floorStack=c,Z.set("floor_stack",c)}}
                    >
                      ${this.t(`floor_stack_short_${c}`)}
                    </button>`)}
              </div>`:y}
          <div class="hs3d-seg" role="group" aria-label=${this.t("heatmap")}>
            ${["none","temperature","humidity","co2","values"].map(c=>g`<button
                  aria-pressed=${this._heat===c}
                  @click=${()=>{this._heat=c,Z.set("heat",c)}}
                >
                  ${this.t(c==="none"?"heat_off":`heat_short_${c}`)}
                </button>`)}
          </div>
          <button
            class="hs3d-chip"
            aria-pressed=${this._roomNames}
            @click=${()=>{this._roomNames=!this._roomNames,Z.set("room_names",this._roomNames?"1":"0")}}
          >
            ${this.t("room_names_short")}
          </button>
          <button
            class="hs3d-chip"
            aria-pressed=${this._trail}
            title=${this.t("trail_hint")}
            @click=${()=>{this._trail=!this._trail,Z.set("trail",this._trail?"1":"0")}}
          >
            ${K("camera_cockpit")?"":"\u{1F512} "}${this.t("trail_short")}
          </button>
          <button
            class="hs3d-chip"
            aria-pressed=${this._cameraWall}
            title=${this.t("camera_wall_hint")}
            @click=${()=>this._cameraWall=!this._cameraWall}
          >
            ${K("camera_cockpit")?"":"\u{1F512} "}${this.t("cameras_short")}
          </button>
          <button
            class="hs3d-chip"
            aria-pressed=${this._weather}
            title=${this.t("weather_hint")}
            @click=${()=>{this._weather=!this._weather,Z.set("weather",this._weather?"1":"0")}}
          >
            ${K("weather")?"":"\u{1F512} "}${this.t("weather_short")}
          </button>
                  </div>`:y}
          </div>
          <button class="hs3d-chip hs3d-tt-chip" aria-pressed=${i} title=${this.t("tt_hint")} @click=${()=>this.toggleTimeTravel()}>
            ${K("time_travel")?"\u23EA":"\u{1F512}"} ${this.t("tt_chip")}
          </button>
          ${this._roomId||this._floorId&&e.floors.length>1?g`<button class="hs3d-chip" @click=${()=>this.back()}>${this.t("back")}</button>`:y}
        </div>`}
        ${this._furnish?g`<div class="hs3d-furnish-bar">
              ${this._selFurniture?g`<span>${this.furnitureName(this._selFurniture)}</span>
                    ${this.renderSizeFields(this._selFurniture)}
                    <button class="hs3d-chip" @click=${()=>this.turnFurniture(-45)}>↺ 45°</button>
                    <button class="hs3d-chip" @click=${()=>this.turnFurniture(45)}>↻ 45°</button>
                    <button class="hs3d-chip" title=${this.t("furn_mirror_hint")} @click=${()=>this.editFurniture(this._selFurniture,c=>c.mirror=!c.mirror)}>⇋ ${this.t("furn_mirror")}</button>
                    <button class="hs3d-chip hs3d-danger-chip" @click=${()=>this.deleteFurniture()}>${this.t("delete")}</button>`:this._selDevice?g`<span>${G(this.hass,this._selDevice)}</span>
                      ${this.renderDeviceFields(this._selDevice)}
                      <button class="hs3d-chip" @click=${()=>this.turnDevice(-this.turnStep())}>↺ ${this.turnStep()}°</button>
                      <button class="hs3d-chip" @click=${()=>this.turnDevice(this.turnStep())}>↻ ${this.turnStep()}°</button>
                      <button class="hs3d-chip hs3d-danger-chip" @click=${()=>this.deleteDevice()}>${this.t("delete")}</button>`:g`<span>${this.t("furnish_hint")}</span>`}
              <button class="hs3d-chip hs3d-chip-on" @click=${()=>(this._furnish=!1,this._selFurniture=null,this._selDevice=null)}>${this.t("done")}</button>
            </div>`:y}
      </div>
    `}static styles=[Te,Fe,te`
      .hs3d-gift-veil {
        position: fixed;
        inset: 0;
        z-index: 40;
        display: grid;
        place-items: center;
        padding: 16px;
        background: rgba(2, 6, 14, 0.55);
      }
      .hs3d-gift {
        max-width: 440px;
        padding: 22px 22px 18px;
        border-radius: 18px;
        border: 1px solid #ff9a3c;
        background: var(--hs3d-panel, #0d1628);
        box-shadow: 0 0 40px rgba(255, 154, 60, 0.3);
        text-align: center;
      }
      .hs3d-gift-pic {
        font-size: 34px;
        letter-spacing: 6px;
      }
      .hs3d-gift h3 {
        margin: 10px 0 6px;
      }
      .hs3d-gift p {
        margin: 0 0 14px;
        color: var(--hs3d-muted, #a9b8d4);
      }
      .hs3d-gift-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        justify-content: center;
      }
      .hs3d-badge {
        display: inline-block;
        margin-left: 6px;
        padding: 1px 8px;
        border-radius: 999px;
        background: #ffb547;
        color: #1a1204;
        font-size: 0.78em;
        font-weight: 700;
        line-height: 1.5;
        box-shadow: 0 0 10px rgba(255, 181, 71, 0.7);
        vertical-align: middle;
        white-space: nowrap;
        animation: hs3d-badge-in 1.6s ease-out 2;
      }
      @keyframes hs3d-badge-in {
        0% {
          box-shadow: 0 0 0 0 rgba(255, 181, 71, 0.9);
        }
        100% {
          box-shadow: 0 0 0 10px rgba(255, 181, 71, 0);
        }
      }
      :host {
        display: block;
        /* HA gives the custom panel's parent no explicit height, so 100% collapses. The parent may pad itself by the
           screen's safe areas (notches; some themes set them on every screen): those are taken off, or the panel is
           taller than the window and its bottom is cut off (#529). */
        height: calc(100vh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px));
        background: var(--hs3d-bg);
      }
      /* dvh only where the browser knows it: a line with var() is not dropped while it is read, so a WebView without
         dvh (Chrome before 108, the Fire 7) lost the height altogether and the 3D view stayed empty (idea: CasaNeon) */
      @supports (height: 100dvh) {
        :host {
          height: calc(100dvh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px));
        }
      }
      .hs3d-app {
        display: flex;
        flex-direction: column;
        height: 100%;
        min-height: 0;
      }
      .hs3d-header {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 6px 14px 6px 4px;
        min-height: 52px;
        border-bottom: 1px solid var(--hs3d-line);
        background: var(--hs3d-chrome-solid);
        flex-wrap: wrap;
        /* the header's menus (the floor plan picker) open over the editor's tool bar and the 3D view below */
        position: relative;
        z-index: 30;
      }
      ha-menu-button {
        color: var(--hs3d-text);
      }
      h1 {
        font-family: var(--hs3d-title-font);
        font-weight: 700;
        font-size: 19px;
        letter-spacing: -0.01em;
        margin: 0 4px 0 8px;
        white-space: nowrap;
      }
      .hs3d-notices {
        display: grid;
        gap: 6px;
        padding: 8px 14px 0;
      }
      .hs3d-notice {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px 12px;
        padding: 9px 12px;
        border-radius: 10px;
        border: 1px solid var(--hs3d-line);
        background: var(--hs3d-chrome-solid);
        font-size: 13.5px;
      }
      .hs3d-notice span {
        flex: 1;
        min-width: 200px;
      }
      .hs3d-notice-warn {
        border-color: rgba(255, 181, 71, 0.6);
        color: var(--hs3d-warm);
      }
      .hs3d-notice-error {
        border-color: rgba(255, 107, 139, 0.6);
        color: var(--hs3d-danger);
        word-break: break-word;
      }
      .hs3d-chip-on {
        background: var(--hs3d-accent);
        color: var(--hs3d-accent-text);
      }
      .hs3d-furnish-bar {
        position: absolute;
        left: 50%;
        bottom: 16px;
        transform: translateX(-50%);
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 8px;
        max-width: calc(100% - 24px);
        padding: 8px 10px 8px 16px;
        border-radius: 999px;
        background: var(--hs3d-chrome);
        box-shadow: var(--hs3d-shadow);
        font-size: 13.5px;
      }
      .hs3d-size-select {
        font: inherit;
        color: var(--hs3d-text);
        background: var(--hs3d-chrome-solid);
        border: 1px solid var(--hs3d-line);
        border-radius: 999px;
        padding: 4px 10px;
      }
      .hs3d-size {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-size: 12px;
        color: var(--hs3d-muted);
      }
      .hs3d-size input {
        width: 58px;
        padding: 5px 6px;
        border: 1px solid rgba(127, 127, 127, 0.35);
        border-radius: 8px;
        background: transparent;
        color: inherit;
        font: inherit;
        font-size: 13px;
      }
      .hs3d-danger-chip {
        color: var(--hs3d-danger);
      }
      .hs3d-grow {
        flex: 1;
      }
      .hs3d-save {
        font-size: 12.5px;
        color: var(--hs3d-muted);
      }
      /* the view options (quality, look, symbols, side) fold behind ⚙ on every screen: a tidy header */
      .hs3d-opts-btn {
        display: grid;
        place-items: center;
        order: 3;
        width: 36px;
        height: 36px;
        border: 1px solid var(--hs3d-line);
        border-radius: 10px;
        background: transparent;
        color: var(--hs3d-text);
        font-size: 17px;
        cursor: pointer;
      }
      .hs3d-opts-btn[aria-expanded="true"] {
        color: var(--hs3d-accent);
        border-color: var(--hs3d-accent);
      }
      .hs3d-view-opts {
        display: none;
      }
      .hs3d-view-opts.hs3d-opts-open {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        order: 5;
        width: 100%;
      }
      /* phones: version and grow move with it */
      @media (max-width: 700px) {
        .hs3d-version {
          order: 4;
        }
        .hs3d-header .hs3d-grow {
          display: none;
        }
      }
      /* the installed version, at the far right of the header */
      .hs3d-version {
        margin-left: auto;
        font-size: 11.5px;
        color: var(--hs3d-muted);
        white-space: nowrap;
        opacity: 0.8;
      }
      .hs3d-save-error {
        color: var(--hs3d-danger);
      }
      .hs3d-body {
        flex: 1;
        min-height: 0;
      }
      /* the colour well beside the look: a small round swatch, the reset arrow next to it */
      .hs3d-style-pick {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 0 6px;
      }
      .hs3d-zoom-late {
        font-size: 12px;
        color: var(--hs3d-muted, var(--hs3d-text));
      }
      .hs3d-zoom-late input {
        width: 110px;
      }
      .hs3d-style-pick select {
        background: var(--hs3d-chrome-solid);
        color: var(--hs3d-text);
        border: 1px solid var(--hs3d-line);
        border-radius: 10px;
        padding: 6px 8px;
        font: inherit;
        max-width: 230px;
      }
      .hs3d-accent-pick {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        padding: 0 4px;
      }
      .hs3d-accent-pick input[type="color"] {
        width: 22px;
        height: 22px;
        padding: 0;
        border: 1px solid var(--hs3d-line);
        border-radius: 50%;
        background: none;
        cursor: pointer;
      }
      .hs3d-accent-pick input[type="color"]::-webkit-color-swatch-wrapper {
        padding: 2px;
      }
      .hs3d-accent-pick input[type="color"]::-webkit-color-swatch {
        border: none;
        border-radius: 50%;
      }
      .hs3d-accent-reset {
        border: none;
        background: none;
        color: var(--hs3d-muted);
        cursor: pointer;
        font-size: 14px;
        padding: 0 2px;
      }
      .hs3d-nav {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 10px 14px;
        overflow-x: auto;
        scrollbar-width: none;
        flex: none;
      }
      /* a desktop shows a thin scrollbar while the pointer rests on the bar. Its room is kept all the time (an
         invisible thumb), so the bar does not grow on hover and the 3D view below does not jump; the bottom padding
         gives that room back (idea from TRusselo, #1053). Touch screens keep their overlay scrollbars. */
      @media (hover: hover) and (pointer: fine) {
        .hs3d-nav:not(.hs3d-nav-wrap) {
          scrollbar-width: thin;
          scrollbar-color: transparent transparent;
          padding-bottom: 3px;
        }
        .hs3d-nav:not(.hs3d-nav-wrap):hover {
          scrollbar-color: color-mix(in srgb, var(--hs3d-text) 35%, transparent) transparent;
        }
      }
      /* wrapped (several lines, scrolling up and down): the thin scrollbar on hover as before */
      .hs3d-nav-wrap:hover {
        scrollbar-width: thin;
      }
      /* wrapped: several lines, at most about three before the bar itself scrolls */
      .hs3d-nav-wrap {
        flex-wrap: wrap;
        overflow-x: visible;
        overflow-y: auto;
        max-height: 132px;
      }
      .hs3d-nav-floor {
        flex: none;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: var(--hs3d-muted);
        margin-left: 6px;
      }
      .hs3d-nav-toggle {
        flex: none;
        margin-left: auto;
        position: sticky;
        right: 0;
        min-width: 34px;
        padding-left: 8px;
        padding-right: 8px;
      }
      .hs3d-nav .hs3d-chip {
        box-shadow: none;
        border: 1px solid var(--hs3d-line);
      }
      .hs3d-sep {
        flex: none;
        width: 1px;
        margin: 4px 4px;
        background: var(--hs3d-line);
      }
      .hs3d-stage-wrap {
        position: relative;
        flex: 1;
        min-height: 0;
        display: flex;
        container-type: size;
        container-name: fp3d;
      }
      .hs3d-stage-wrap hs3d-view3d {
        flex: 1;
      }
      .hs3d-room-panel {
        position: absolute;
        top: 58px;
        right: 14px;
        bottom: 14px;
        width: min(360px, calc(100% - 28px));
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        pointer-events: none;
      }
      /* the switches sit at the bottom (as in the card), where they never meet the energy values or warnings */
      hs3d-view3d {
        --hs3d-bottom-inset: 52px;
      }
      .hs3d-clean hs3d-view3d {
        --hs3d-bottom-inset: 0px;
      }
      .hs3d-furnish-bar {
        bottom: 68px;
      }
      /* time travel: its bar at the bottom; the switches, the buttons of the view and the room panel above it */
      .hs3d-tt > * {
        --hs3d-tt-h: 64px;
      }
      .hs3d-tt hs3d-view3d {
        --hs3d-bottom-inset: calc(52px + var(--hs3d-tt-h));
      }
      .hs3d-tt .hs3d-overlay {
        bottom: calc(var(--hs3d-tt-h) + 4px);
      }
      .hs3d-tt .hs3d-room-panel {
        bottom: calc(var(--hs3d-tt-h) + 6px);
      }
      .hs3d-tt-chip[aria-pressed="true"] {
        background: #ffb020;
        color: #1a1200;
      }
      /* the room bar: above the switches, beside the view's own buttons (search, eye, microphone) – nothing moves for it;
         beside an open room panel */
      .hs3d-room-bar {
        position: absolute;
        left: 148px;
        right: 12px;
        bottom: 56px;
      }
      .hs3d-side-right .hs3d-room-bar {
        left: 12px;
        right: 148px;
      }
      /* the eye tidied the switches away: the room bar sits at the bottom */
      .hs3d-clean .hs3d-room-bar {
        bottom: 12px;
      }
      .hs3d-room-open .hs3d-room-bar {
        right: calc(14px + min(360px, calc(100% - 28px)) + 10px);
      }
      /* phones and portrait tablets: panel as a sheet at the bottom, the switches step aside */
      @container fp3d ((max-width: 700px) or ((orientation: portrait) and (max-width: 1000px))) {
        .hs3d-room-open .hs3d-room-bar {
          display: none;
        }
        .hs3d-room-panel {
          top: auto;
          left: 8px;
          right: 8px;
          bottom: 8px;
          width: auto;
          height: 55%;
          justify-content: flex-end;
        }
        .hs3d-room-open .hs3d-overlay {
          display: none;
        }
        /* the view's own buttons (search, eye) step up above the sheet */
        .hs3d-room-open hs3d-view3d {
          --hs3d-bottom-inset: calc(55% + 8px);
        }
        /* phones: the time bar takes two rows; the switches make way for it */
        .hs3d-tt > * {
          --hs3d-tt-h: 100px;
        }
        .hs3d-tt .hs3d-overlay {
          display: none;
        }
        .hs3d-tt hs3d-view3d {
          --hs3d-bottom-inset: var(--hs3d-tt-h);
        }
      }
      /* the phone view: a bar at the bottom (Now, the rooms by floor, the blinds, More); the list is a page of its
         own above the bar, the house check a small card – the house and the list never share the screen */
      /* the view's own things step up above the bar; an open room's panel stands on it */
      .hs3d-phone hs3d-view3d {
        --hs3d-bottom-inset: calc(72px + env(safe-area-inset-bottom, 0px));
      }
      .hs3d-phone .hs3d-overlay {
        bottom: calc(76px + env(safe-area-inset-bottom, 0px));
      }
      .hs3d-phone .hs3d-room-panel {
        bottom: calc(70px + env(safe-area-inset-bottom, 0px));
        height: auto;
        max-height: calc(62% - 62px);
      }
      .hs3d-now-check hs3d-view3d {
        --hs3d-bottom-inset: 190px;
      }
      .hs3d-now-ask {
        position: absolute;
        left: 8px;
        right: 8px;
        top: 8px;
        z-index: 6;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        padding: 10px 12px;
        border-radius: 14px;
        background: var(--hs3d-panel-bg, rgba(13, 20, 34, 0.94));
        border: 1px solid var(--hs3d-line, rgba(120, 160, 255, 0.22));
        color: var(--hs3d-text, #e8f0ff);
      }
      .hs3d-now-ask span {
        flex: 1 1 180px;
      }
      /* search and eye on the right (#285): the bar leaves room there instead */
      .hs3d-side-right .hs3d-overlay {
        left: 12px;
        right: 100px;
      }
      /* an open room panel keeps the switches beside it, not over its last rows */
      .hs3d-room-open .hs3d-overlay {
        right: calc(min(360px, 100% - 28px) + 26px);
      }
      .hs3d-overlay {
        position: absolute;
        right: 12px;
        bottom: 12px;
        /* room for the search button and the eye beside it */
        left: 100px;
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 8px;
        align-items: center;
        pointer-events: none;
      }
      .hs3d-overlay > * {
        pointer-events: auto;
      }
      /* the view's switches in one "Show" menu that opens upwards */
      .hs3d-show-wrap {
        position: relative;
        display: inline-flex;
      }
      .hs3d-show-veil {
        position: fixed;
        inset: 0;
        z-index: 29;
      }
      .hs3d-show-panel {
        position: absolute;
        bottom: calc(100% + 8px);
        left: 50%;
        transform: translateX(-50%);
        z-index: 30;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        width: min(470px, 92vw);
        padding: 10px;
        border-radius: 16px;
        background: var(--hs3d-chrome-solid, #0d1628);
        border: 1px solid var(--hs3d-line, rgba(120, 190, 255, 0.22));
        box-shadow: var(--hs3d-shadow);
      }
      .hs3d-show-panel > .hs3d-seg {
        flex-wrap: wrap;
      }
      .hs3d-show-panel > .hs3d-chip {
        box-shadow: none;
      }
      .hs3d-caret {
        font-size: 0.8em;
        opacity: 0.7;
      }
      .hs3d-seg-label {
        display: inline-flex;
        align-items: center;
        padding: 0 4px 0 8px;
        opacity: 0.75;
      }
      .hs3d-quality button {
        padding: 5px 11px;
        min-height: 30px;
        font-size: 13px;
      }
      .hs3d-message,
      .hs3d-empty {
        padding: 32px 20px;
        color: var(--hs3d-muted);
        text-align: center;
      }
      .hs3d-phone-only {
        display: none;
      }
      @media (max-width: 600px) {
        .hs3d-phone-only {
          display: block;
        }
      }
      .hs3d-empty {
        display: grid;
        justify-items: center;
        gap: 12px;
        margin: auto;
      }
    `]};customElements.get("homestudio-panel")||customElements.define("homestudio-panel",Ja);var Fo=o=>o.trim().normalize("NFC").toLocaleLowerCase("de"),b0=/\s+(?:[-–—]\s*)?(?:tiefer|höher|hoeher|versetzt|split[- ]?level|ebene\s*\d+)$/iu;function wm(o){let e=new Set(o.map(t=>Fo(t.display_level?.trim()||t.name))),n=new Map;for(let t of[...o].sort((i,r)=>i.elevation-r.elevation)){let i=t.name.trim()||"Etage",r=i.replace(b0,"").trim(),s=t.display_level?.trim()||(r!==i&&e.has(Fo(r))?r:i),a=Fo(s),l=n.get(a);l?(l.floors.push(t),Fo(i)===a&&Fo(l.primary.name)!==a&&(l.primary=t,l.name=s)):n.set(a,{name:s,primary:t,floors:[t]})}return[...n.values()]}function el(o,e,n){if(!e||e==="main")return o.id;let t=e+":"+o.id,i=o.rooms[0];return n.find(r=>r.id===t||i&&r.rooms.some(s=>s.id===e+":"+i.id))?.id??t}function tl(o){let e=o?.orientation?.type;return typeof e=="string"&&e?e.startsWith("portrait"):(o?.height??0)>(o?.width??0)}function ym(o,e){return(e?o?.start_view_portrait:void 0)??o?.start_view??null}function gr(o,e){let n=e?.trim(),t=o?.card_templates;return n?t?.find(i=>i.id===n)??t?.find(i=>i.aliases?.includes(n)):void 0}var _0=["fill","height","fullscreen_button","plan"];function nl(o,e){let n=gr(e,o.template);if(!n)return o;let t=Object.fromEntries(_0.filter(i=>o[i]!==void 0).map(i=>[i,o[i]]));return{...n.config,...t,screen:n.config.screen||n.name,type:o.type,template:o.template}}function br(o,e,n=new Date){if(!o||o==="off")return!1;if(o==="sun")return e?.states["sun.sun"]?.state==="below_horizon";let t=/^(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})$/.exec(o.trim());if(!t)return!1;let i=Number(t[1])*60+Number(t[2]),r=Number(t[3])*60+Number(t[4]),s=n.getHours()*60+n.getMinutes();return i<=r?s>=i&&s<r:s>=i||s<r}var xm=new WeakMap;function km(o){let e=xm.get(o);return e||(e={...o,callService:async()=>{}},xm.set(o,e)),e}var Sm;function $m(){let o=new URL("./homestudio-card-editor.js?v=c45d78639176",new URL(import.meta.url)).href;return Sm??=import(o),Sm}function Mm(o,e,n){let t=o.get(e);return t?(o.delete(e),n-t.at<=5e3?t:null):null}function Pm(){try{let o=localStorage.getItem("homestudio.card_walls");return o==="auto"||o==="cut"?o:null}catch{return null}}function v0(o){let e=o;for(let n=0;e&&n<40;n++){if(e.localName==="hui-grid-section")return!0;e=e.parentElement??e.getRootNode().host??null}return!1}var Im=new Map,ol=class extends ne{static properties={hass:{attribute:!1},_config:{state:!0},_upright:{state:!0},_roomId:{state:!0},hsPlan:{state:!0},_walking:{state:!0},_phoneMode:{state:!0},_solo:{state:!0},_floorId:{state:!0},_walls:{state:!0},_heat:{state:!0},_explode:{state:!0},_fullscreen:{state:!0},_pseudoFull:{state:!0},_vh:{state:!0},_top:{state:!0},_cameraWall:{state:!0},_clean:{state:!0},_night:{state:!0},_orbit:{state:!0},_stretch:{state:!0}};yaml=null;appliedTemplate="";roomApplied=!1;cleanTimer;cellObserver=null;carried=null;idleTimer;nightTimer;data=new bn(this);watch=new An(this);yamlPlan=null;tt=new Wn(this);constructor(){super(),this._roomId=null,this.hsPlan=null,this._walking=!1,this._phoneMode="bar";let e=localStorage.getItem("homestudio.phone_solo");this._solo=e===null?null:e==="1",this._floorId=void 0,this._walls=Pm(),this._heat=null,this._explode=null,this._fullscreen=!1,this._pseudoFull=!1,this._vh=window.innerHeight,this._upright=tl(globalThis.screen),this._top=null,this._cameraWall=!1,this._clean=!1,this._night=!1,this._orbit=!1,this._stretch=!1}touch=()=>{this._orbit&&(this._orbit=!1),this.armIdle(),this.armClean(!0)};armClean(e=!1){clearTimeout(this.cleanTimer);let n=this._config?.controls_hide_after??0;n>0&&(e&&this._clean&&(this._clean=!1),this.cleanTimer=setTimeout(()=>this._clean=!0,n*1e3))}armIdle(){clearTimeout(this.idleTimer);let e=this._config?.idle_return??0;e>0&&(this.idleTimer=setTimeout(()=>this.returnHome(),e*1e3))}get shownHass(){return this._config?.view_only===!0&&this.hass?km(this.hass):this.hass}view3d(){return this.shadowRoot?.querySelector("hs3d-view3d")}toggleTimeTravel(){if(this.tt.active){this.tt.stop();return}let e=this.view3d(),n=this.data.building;if(!e||!n||!this.hass)return;if(!K("time_travel")){e.proHint("time_travel");return}this._cameraWall=!1;let t=this._config;this.tt.start({live:this.hass,building:n,spec:e.historyEntities(),quality:t?.quality??"auto",speed:t?.time_travel_speed??null,range:t?.time_travel_range??null,t:(i,r)=>T(this.hass,i,r)})}onKey=e=>{e.key==="Escape"&&this.tt.stop(),this.touch()};returnHome(){if(this.tt.session?.playing){this.armIdle();return}this._config?.studio_overview&&(this.hsPlan=null,this.dispatchEvent(new CustomEvent("studio-home",{bubbles:!0,composed:!0}))),this.tt.stop(),this._roomId=this.homeRoom(),this._floorId=void 0,this.updateComplete.then(async()=>{let e=this.view3d();await e?.updateComplete,e?.resetView()}),this._config?.idle_orbit&&(this._orbit=!0)}openDashboard(e){mo(e)}onFullscreen=()=>{this._fullscreen=!!document.fullscreenElement&&this.shadowRoot?.contains(document.fullscreenElement)===!0,requestAnimationFrame(this.onViewport)};startView(e){return ym(e,this._upright)}onViewport=()=>{let e=tl(globalThis.screen);e!==this._upright&&(this._upright=e);let n=Math.round(window.visualViewport?.height??window.innerHeight);if(Math.abs(n-this._vh)>1&&(this._vh=n),this._config?.fill&&!this._fullscreen){let t=Math.round(this.getBoundingClientRect().top+window.scrollY);(this._top===null||Math.abs(t-this._top)>1)&&(this._top=t)}};preview=!1;connectedCallback(){super.connectedCallback(),this.preview||qt("card"),!this.hasUpdated&&!this.preview&&this.yaml&&(this.carried=Mm(Im,JSON.stringify(this.yaml),Date.now())),document.addEventListener("fullscreenchange",this.onFullscreen),window.addEventListener("resize",this.onViewport),window.visualViewport?.addEventListener("resize",this.onViewport),globalThis.screen?.orientation?.addEventListener?.("change",this.onViewport),requestAnimationFrame(this.onViewport),setTimeout(this.onViewport,600),this.cellObserver??=new ResizeObserver(()=>{let e=this._config?.height??420,n=!this._config?.fill&&this.clientHeight>e+4&&v0(this);n!==this._stretch&&(this._stretch=n)}),this.cellObserver.observe(this),this.armIdle(),this.nightTimer=setInterval(()=>this._night=br(this._config?.night,this.hass),6e4)}disconnectedCallback(){if(super.disconnectedCallback(),document.removeEventListener("fullscreenchange",this.onFullscreen),window.removeEventListener("resize",this.onViewport),window.visualViewport?.removeEventListener("resize",this.onViewport),globalThis.screen?.orientation?.removeEventListener?.("change",this.onViewport),this.cellObserver?.disconnect(),this.cellObserver=null,this.tt.stop(),clearTimeout(this.cleanTimer),clearTimeout(this.idleTimer),clearInterval(this.nightTimer),!this.preview&&this.yaml&&this.hasUpdated){let e=this.carried??{floor:this._floorId,room:this._roomId};Im.set(JSON.stringify(this.yaml),{floor:e.floor,room:e.room,at:Date.now()})}}toggleFullscreen(){if(this._pseudoFull){this._pseudoFull=!1,this._fullscreen=!1,requestAnimationFrame(this.onViewport);return}if(document.fullscreenElement){document.exitFullscreen();return}let e=this.shadowRoot?.querySelector("ha-card"),n=()=>{this._pseudoFull=!0,this._fullscreen=!0,requestAnimationFrame(this.onViewport)};e?.requestFullscreen?e.requestFullscreen().catch(n):n()}static async getConfigElement(){return await $m(),document.createElement("homestudio-card-editor")}static getStubConfig(){return{type:"custom:homestudio-card"}}setWalls(e){this._walls=e;try{localStorage.setItem("homestudio.card_walls",e)}catch{}}setConfig(e){if(e.height!==void 0&&!(e.height>100))throw new Error("height must be a number of pixels above 100");let n=this._config?.studio_overview&&e.studio_overview&&e.plan===this.yamlPlan?this._config:void 0;this.yaml=e,e.plan!==this.yamlPlan&&(this.yamlPlan=e.plan,this.hsPlan=null,this.roomApplied=!1,this._floorId=void 0,this._roomId=null,this.data.switchPlan(e.plan==="site"?ue:e.plan??null)),this.appliedTemplate=this.templateKey(),this.applyConfig(nl(e,this.data.building),n)}templateKey(){let e=gr(this.data.building,this.yaml?.template);return e?JSON.stringify([e.name,e.config]):""}applyConfig(e,n){let t=i=>!n||JSON.stringify(n[i])!==JSON.stringify(e[i]);this._config=e,t("floor")&&(this._floorId=void 0),(t("room")||t("rooms"))&&(this.roomApplied=!1),t("rooms")&&(this._floorId=void 0),(t("rooms")||t("floor")||t("studio_overview"))&&(this.hsPlan=null),t("walls")&&(this._walls=Pm()),t("heatmap")&&(this._heat=null),t("explode")&&(this._explode=null),this._orbit=!1,this._night=br(e.night,this.hass),t("controls_hidden")&&(this._clean=e.controls_hidden===!0),(t("controls_hide_after")||t("controls_hidden"))&&this.armClean(),(t("idle_return")||t("idle_orbit"))&&this.armIdle()}getCardSize(){return Math.ceil((this._config?.height??420)/50)}getGridOptions(){return{columns:"full",rows:this._config?.fill?12:Math.ceil((this._config?.height??420)/56),min_rows:4}}willUpdate(e){if(this.yaml?.template){let t=this.templateKey();t!==this.appliedTemplate&&(this.appliedTemplate=t,this.applyConfig(nl(this.yaml,this.data.building),this._config))}let n=this.data.building;if(this.carried&&n){let{floor:t,room:i}=this.carried;this.carried=null,(t==null||n.floors.some(r=>r.id===t))&&(this._floorId=t),this._roomId=i&&n.floors.some(r=>re(r).some(s=>s.id===i))?i:null,this.roomApplied=!0}if(e.has("hass")&&this.hass){this.data.setHass(this.hass),this.tt.session?.setLive(this.hass),Xt(this.hass.language)||so(this.hass.language).then(()=>this.requestUpdate());let t=br(this._config?.night,this.hass);t!==this._night&&(this._night=t)}}get shownRooms(){return Ji(this.data.building,this._config?.rooms)}get roomsLocked(){return this.shownRooms.length>0&&this._config?.rooms_lock!==!1}get roomFloors(){let e=new Set(this.shownRooms);return(this.data.building?.floors??[]).filter(n=>re(n).some(t=>e.has(t.id))).map(n=>n.id)}homeRoom(){if(this._config?.room)return this._config.room;let e=this.shownRooms;return e.length===1&&this._config?.room_panel!==!1?e[0]:null}allowed(e){return!e||!this.roomsLocked||this.shownRooms.includes(e)}roomsOf=null;shownBuilding(e){let n=this.shownRooms;if(!n.length)return e;let t=n.join(",");return(this.roomsOf?.from!==e||this.roomsOf.key!==t)&&(this.roomsOf={from:e,key:t,to:er(e,n)}),this.roomsOf.to}get canSwitch(){return this.shownRooms.length?this.roomFloors.length>1:!this._config?.floor||this.thumbs}get thumbs(){return this.shownRooms.length?!1:this._config?.floor_thumbs??!this._config?.floor}currentFloor(){let e=this.hsShownPlan(),n=this._floorId===void 0?this._config?.floor??null:this._floorId,t=this.roomFloors;return this.shownRooms.length?t.length===1?t[0]:n&&t.includes(n)?n:null:this._config?.studio_overview&&this.isSite&&!n?null:e&&e.floors.length===1?e.floors[0].id:e?.floors.some(i=>i.id===n)?n:null}dashboardFloorGroup(e){if(!e||!this._config?.studio_overview||this.roomsLocked||this._config.floor)return[];let n=this.hsShownPlan()?.floors??[],t=this.isSite?this.hsPlan??"main":null,i=this.isSite?this.watch.all(this.data).get(t)?.floors:n,s=wm(i??[]).find(a=>a.floors.some(l=>el(l,t,n)===e));return[...new Set(s?.floors.map(a=>el(a,t,n))??[e])]}back(){this._roomId?this._roomId=null:this.canSwitch&&(this._floorId=null)}get isSite(){return this._config?.plan==="site"}hsShownPlan(){return this.isSite?this.watch.site(this.data)??this.data.building??null:this.data.building??null}updated(){this.isSite&&this.data.plans.length>1&&this.watch.watch(this.hass,this.data);let e=this.shadowRoot?.querySelector("hs3d-view3d");if(this._config?.studio_overview?(e?.setAttribute("studio-overview",""),this.dispatchEvent(new CustomEvent("studio-model",{bubbles:!0,composed:!0,detail:this}))):e?.removeAttribute("studio-overview"),e){let n=Math.min(...[...this.shadowRoot?.querySelectorAll(".hs3d-card-full")??[]].map(i=>i.offsetLeft),1/0),t=Number.isFinite(n)?Math.max(104,e.clientWidth-n+8):104;e.style.getPropertyValue("--hs3d-walk-right")!==`${t}px`&&e.style.setProperty("--hs3d-walk-right",`${t}px`)}}render(){if(this.hass&&!Xt(this.hass.language))return y;let e=this.hsShownPlan(),n=this._config?.height??420,t=this._config,i=e?this.homeRoom():null;!this.roomApplied&&e&&i&&(this.roomApplied=!0,e.floors.some(k=>re(k).some(P=>P.id===i))&&(this._roomId=i));let r=this.shownRooms,s=r.length===1?e?.floors.flatMap(k=>re(k)).find(k=>k.id===r[0])?.area_id??null:null,a=this.currentFloor(),l=!!this._roomId&&t?.room_panel===!1||!this.thumbs&&this.canSwitch&&!this._roomId&&!!a&&(e?.floors.length??0)>1,c=k=>t?.controls===!0||Array.isArray(t?.controls)&&t.controls.includes(k),d=["temperature","humidity","co2"].filter(k=>c(k)),u=this._walls??t?.walls??"auto",h=this._heat??t?.heatmap??"none",p=this._explode??t?.explode??!0,b=this._fullscreen?"100%":t?.fill?this._top!==null?`${Math.max(240,this._vh-this._top-2)}px`:"calc(100vh - var(--header-height, 56px) - 2px)":this._stretch?"100%":`${n}px`,f=!!e&&!t?.studio_overview&&!this._clean&&t?.phone!==!0&&(l||(!!t?.controls||!!t?.time_travel)&&!(this._roomId&&t.room_panel!==!1)),m=this.tt.active,w=!!e&&!!t?.room_bar&&t.phone!==!0&&mt("room_bar")&&!m&&!(this._roomId&&t.room_panel!==!1),S=t?.controls_hidden!==void 0||(t?.controls_hide_after??0)>0,x=t?.phone===!0&&!!e&&!m&&!this._walking,_=k=>T(this.hass,k),v=/^#[0-9a-f]{6}$/i.test(t?.accent??"")?t.accent:null;return g`<ha-card class="${this._night?"hs3d-night":""} ${this._pseudoFull?"hs3d-pseudo-full":""}" style=${v?`--hs3d-accent:${v}`:""} @pointerdown=${this.touch} @keydown=${this.onKey} @wheel=${this.touch}>
      <div class="hs3d-card-body ${m?"hs3d-tt":""} ${x?"hs3d-phone":""}" style="height:${b}">
        ${e&&e.floors.some(k=>k.rooms.length)?g`<hs3d-view3d
              .hass=${this.tt.hass(this.shownHass)}
              .replay=${this.tt.session?.replay??null}
              .building=${e}
              .planId=${this.isSite?null:this.data.planId}
              .noSave=${this.isSite}
              .rooms=${t?.phone===!0&&(this._solo??t.phone_solo===!0)&&this._roomId?[this._roomId]:r.length?r:null}
              .packs=${this.data.packs}
              .floorId=${a}
              .floorGroup=${this.dashboardFloorGroup(a)}
              .adaptiveLabels=${!!t?.studio_overview}
              .roomId=${this._roomId}
              .wallMode=${u}
              .explode=${p}
              .roofAnimation=${t}
              .keepRoof=${t?.roof_fade===!1}
              .plain=${t?.plain===!0}
              .surroundings=${t?.surroundings!==!1}
              .hideRoof=${t?.roof===!1||r.length>0}
              .quality=${this._config?.quality??"auto"}
              ?showStats=${this._config?.stats??!1}
              .markerMode=${this._config?.markers??"important"}
              .pinSize=${this._config?.marker_size??"normal"}
              .markerNames=${this._config?.marker_names===!0}
              .deviceActions=${this._config?.view_only?void 0:this._config?.device_actions}
              .central=${this._config?.central!==!1}
              .walkable=${this._config?.walk!==!1}
              @walk-change=${k=>this._walking=k.detail.walking}
              .petsOn=${this._config?.pets!==!1}
              .ghostOn=${this._config?.ghost!==!1}
              .buttons=${this._config?.buttons?.map((k,P)=>({id:`card_${P}`,...k}))??null}
              .heatMode=${h}
              .theme=${this._config?.theme??"neon"}
              .zoomStyle=${this._config?.zoom_style??null}
              .zoomLate=${this._config?.zoom_late??null}
              .zoomScope=${this._config?.zoom_scope??null}
              .themeEvening=${this._config?.theme_evening??null}
              .themeNight=${this._config?.theme_night??null}
              .styleEntity=${this._config?.style_entity??null}
              .clock=${this._config?.clock??null}
              .accent=${this._config?.accent??null}
              .showEnergy=${this._config?.energy??!0}
              .flows=${this._config?.flows??null}
              .holograms=${this._config?.holograms??null}
              .floorThumbs=${this.thumbs}
              .roomLabels=${t?.room_names!==!1}
              .controlsRight=${t?.controls_side==="right"}
              .keepView=${t?.keep_view===!0}
              .angleLock=${t?.angle_lock===!0}
              .floorStack=${t?.floor_stack??"dim"}
              .panelOpen=${!!this._roomId&&t?.room_panel!==!1}
              .alerts=${t?.alerts!==!1}
              .householdCard=${t?.household_card!==!1}
              .alertJump=${!!t?.alert_jump}
              .director=${!!t?.director}
              .voice=${!!t?.voice}
              .screen=${t?.screen?.trim()||null}
              .template=${t?.template?.trim()||null}
              .viewKind=${this.preview?"preview":"card"}
              .voiceArea=${t?.voice_area?.trim()||s}
              @open-extensions=${()=>this.openDashboard("/homestudio?tab=extensions")}
              .scenes=${t?.scenes!==!1}
              ?trail=${!!t?.motion_trail}
              .cameraWall=${this._cameraWall&&!m}
              @camera-wall-close=${()=>this._cameraWall=!1}
              @camera-wall-open=${()=>this._cameraWall=!0}
              .clean=${this._clean||x}
              .cleanButton=${S&&!x}
              @status-change=${()=>x&&setTimeout(()=>this.shadowRoot?.querySelector("hs3d-phone-shell")?.requestUpdate(),0)}
              @clean-toggle=${()=>{this._clean=!this._clean,this._clean?clearTimeout(this.cleanTimer):this.armClean()}}
              .weather=${t?.weather!==!1}
              .thermalMode=${t?.thermal_mode??"normal"}
              .thermalLabelDistances=${t?.thermal_label_distances}
              .thermalReadOnly=${t?.view_only===!0}
              .studioWeather=${t?.studio_weather===!0}
              .studioTransparent=${t?.studio_transparent===!0}
              .studioStartFloor=${t?.studio_start_floor??null}
              .weatherEntityId=${t?.weather_entity??null}
              .dimmed=${this._night}
              .autoOrbit=${this._orbit}
              .startView=${this.startView(t)}
              style=${m?`--hs3d-bottom-inset: ${f?"calc(52px + var(--hs3d-tt-h))":"var(--hs3d-tt-h)"}`:f?"--hs3d-bottom-inset: 52px":""}
              @room-tap=${k=>{if(this.allowed(k.detail.roomId)){if(this.canSwitch&&(e?.floors.length??0)>1&&k.detail.floorId&&this.currentFloor()!==k.detail.floorId){if(this.roomsLocked&&!this.roomFloors.includes(k.detail.floorId))return;this._floorId=k.detail.floorId,this._roomId=null;return}k.detail.roomId&&(this._roomId=k.detail.roomId===this._roomId?null:k.detail.roomId)}}}
              @floor-tap=${k=>{this.roomsLocked&&k.detail.floorId&&!this.roomFloors.includes(k.detail.floorId)||(this._floorId=k.detail.floorId,this._roomId=null)}}
              @back=${()=>this.back()}
            ></hs3d-view3d>`:g`<p class="hs3d-card-msg">${this.data.error??(e?T(this.hass,"no_building"):T(this.hass,"loading"))}</p>`}
        ${e&&t?.template&&!gr(e,t.template)?g`<div class="hs3d-card-tpl-missing">${T(this.hass,"card_template_missing",{name:t.template})}</div>`:y}
        ${w?g`<hs3d-room-bar
              class="hs3d-card-room-bar"
              style="bottom:${f?54:8}px"
              .hass=${this.shownHass}
              .building=${this.shownBuilding(e)}
              .floorId=${a}
              .roomId=${this._roomId}
              ?favorites=${t?.room_bar_favorites===!0}
              @room-pick=${k=>{if(this.allowed(k.detail.roomId)){if(k.detail.floorId!==this.currentFloor()){if(!this.canSwitch)return;this._floorId=k.detail.floorId}this._roomId=k.detail.roomId===this._roomId?null:k.detail.roomId}}}
            ></hs3d-room-bar>`:y}
        ${this._roomId&&e&&this._config?.room_panel!==!1&&!this._walking&&!(x&&this._phoneMode==="check")?g`<hs3d-room-panel
              ?walk=${this._config?.walk!==!1}
              @walk-here=${()=>this.view3d()?.walkHere()}
              @camera-look=${k=>this.view3d()?.lookThrough(k.detail.entity)}
              class="hs3d-card-panel"
              ?collapsible=${x}
              .hass=${this.tt.hass(this.shownHass)}
              ?readOnly=${m||t?.view_only===!0}
              .room=${e.floors.flatMap(k=>re(k)).find(k=>k.id===this._roomId)??null}
              .floor=${e.floors.find(k=>re(k).some(P=>P.id===this._roomId))??null}
              .building=${e}
              .confirmEntities=${yn(this.hass,e.floors)}
              .sheets=${this._roomId?this.view3d()?.roomSheets(this._roomId)??null:null}
              @sheet-open=${k=>this._roomId&&this.view3d()?.openRoomSheet(this._roomId,k.detail.id)}
              @close=${()=>this._roomId=null}
            ></hs3d-room-panel>`:y}
        ${x&&e?g`<hs3d-phone-shell
              .hass=${this.shownHass}
              .building=${e}
              .view=${()=>this.view3d()}
              .floorId=${this._floorId??null}
              .roomId=${this._roomId}
              .solo=${this._solo??t?.phone_solo===!0}
              .hide=${t?.phone_hide??[]}
              .start=${t?.phone_start}
              .places=${t?.phone_places}
              @phone-link=${k=>mo(k.detail)}
              .extras=${t?.dashboard?[{id:"dash",icon:"\u2302",label:t.dashboard_label||t.dashboard}]:[]}
              .watts=${k=>le(this.hass,k)}
              @phone-mode=${k=>this._phoneMode=k.detail}
              @phone-room=${k=>{this.allowed(k.detail.roomId)&&(this._floorId=e.floors.length>1||k.detail.roomId?k.detail.floorId:null,this._roomId=k.detail.roomId)}}
              @phone-solo=${k=>{this._solo=k.detail;try{localStorage.setItem("homestudio.phone_solo",this._solo?"1":"0")}catch{}}}
              @phone-more=${k=>k.detail==="dash"&&t?.dashboard&&mo(t.dashboard)}
            ></hs3d-phone-shell>`:y}
        ${f&&e?g`<div class="hs3d-card-controls">
              ${l?g`<button class="hs3d-chip" @click=${()=>this.back()}>${_("back")}</button>`:y}
              ${t?.time_travel?g`<button class="hs3d-chip hs3d-tt-chip" aria-pressed=${m} title=${_("tt_hint")} @click=${()=>this.toggleTimeTravel()}>
                    ${K("time_travel")?"\u23EA":"\u{1F512}"} ${_("tt_chip")}
                  </button>`:y}
              ${t?.camera_wall?g`<button class="hs3d-chip" aria-pressed=${this._cameraWall} title=${_("camera_wall_hint")} @click=${()=>this._cameraWall=!this._cameraWall}>${_("cameras_short")}</button>`:y}
              ${c("walls")?g`<div class="hs3d-seg">
                    <button aria-pressed=${u==="auto"} @click=${()=>this.setWalls("auto")}>${_("walls_auto")}</button>
                    <button aria-pressed=${u==="cut"} @click=${()=>this.setWalls("cut")}>${_("walls_cut")}</button>
                  </div>`:y}
              ${c("floors")&&e.floors.length>1&&!a?g`<div class="hs3d-seg">
                    <button aria-pressed=${p} @click=${()=>this._explode=!0}>${_("floors_apart")}</button>
                    <button aria-pressed=${!p} @click=${()=>this._explode=!1}>${_("floors_stacked")}</button>
                  </div>`:y}
              ${d.length?g`<div class="hs3d-seg" role="group" aria-label=${_("heatmap")}>
                    ${["none",...d].map(k=>g`<button aria-pressed=${h===k} @click=${()=>this._heat=k}>
                          ${_(k==="none"?"heat_off":`heat_short_${k}`)}
                        </button>`)}
                  </div>`:y}
            </div>`:y}
        ${this.tt.session?g`<hs3d-time-bar .session=${this.tt.session}></hs3d-time-bar>`:y}
        ${""}
        ${t?.fullscreen_button&&(!this._clean||this._fullscreen)&&(!x||this._fullscreen)&&!(this._roomId&&t.room_panel!==!1)?g`<button class="hs3d-card-full" title=${_(this._fullscreen?"fullscreen_exit":"fullscreen")} aria-label=${_(this._fullscreen?"fullscreen_exit":"fullscreen")} @click=${()=>this.toggleFullscreen()}>
              ${this._fullscreen?"\u2715":"\u26F6"}
            </button>`:y}
        ${t?.dashboard&&!this._clean&&!x&&!(this._roomId&&t.room_panel!==!1)?g`<button class="hs3d-card-full hs3d-card-dash ${t.fullscreen_button?"hs3d-card-dash-2":""}" title=${t.dashboard_label||t.dashboard} aria-label=${t.dashboard_label||t.dashboard} @click=${()=>this.openDashboard(t.dashboard)}>
              ${t.dashboard_label?g`<span>${t.dashboard_label}</span>`:"\u2302"}
            </button>`:y}
      </div>
    </ha-card>`}static styles=[Te,Fe,te`
      .hs3d-card-controls {
        position: absolute;
        left: 60px;
        right: 10px;
        bottom: 10px;
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 8px;
        pointer-events: none;
      }
      .hs3d-card-controls > * {
        pointer-events: auto;
      }
      /* time travel: its bar at the bottom, the switches and the room panel above it */
      .hs3d-tt > * {
        --hs3d-tt-h: 64px;
      }
      .hs3d-tt .hs3d-card-controls {
        bottom: calc(var(--hs3d-tt-h) + 2px);
      }
      .hs3d-tt .hs3d-card-panel {
        bottom: calc(var(--hs3d-tt-h) + 4px);
      }
      .hs3d-tt-chip[aria-pressed="true"] {
        background: #ffb020;
        color: #1a1200;
      }
      /* the view's walk button steps aside for the card's own buttons at the top right */
      hs3d-view3d {
        --hs3d-walk-right: 104px;
      }
      .hs3d-card-full {
        position: absolute;
        right: 10px;
        top: 10px;
        width: 38px;
        height: 38px;
        border: 0;
        border-radius: 12px;
        background: var(--hs3d-chrome);
        color: var(--hs3d-text);
        box-shadow: var(--hs3d-shadow);
        font-size: 18px;
        cursor: pointer;
      }
      /* the dashboard button: after the rule above, so its own width wins and, beside the full screen button, it
         steps to the left instead of covering it (D1002) */
      .hs3d-card-full.hs3d-card-dash {
        width: auto;
        min-width: 38px;
        padding: 0 12px;
        font-size: 14px;
        font-weight: 600;
      }
      .hs3d-card-full.hs3d-card-dash-2 {
        right: 56px;
      }
      /* full screen made by the card itself (iPad, the app on iOS): over the whole page */
      ha-card.hs3d-pseudo-full {
        position: fixed;
        inset: 0;
        z-index: 9999;
        height: 100vh !important;
        max-height: none !important;
        border-radius: 0;
      }
      @supports (height: 100dvh) {
        ha-card.hs3d-pseudo-full {
          height: 100dvh !important;
        }
      }
      /* a block, so the dashboard's grid cell gives it its height (and the card can measure it, #926) */
      :host {
        display: block;
      }
      ha-card {
        overflow: hidden;
        background: var(--hs3d-bg);
        height: 100%;
      }
      ha-card:fullscreen {
        display: flex;
        flex-direction: column;
        width: 100vw;
        height: 100vh;
        border-radius: 0;
        border: 0;
      }
      ha-card:fullscreen .hs3d-card-body {
        flex: 1 1 auto;
        min-height: 0;
      }
      /* night (kiosk): the whole card dimmed */
      ha-card.hs3d-night .hs3d-card-body {
        filter: brightness(0.55);
      }
      .hs3d-card-body {
        position: relative;
        display: flex;
        height: 100%;
        container-type: size;
        container-name: fp3d;
      }
      hs3d-view3d {
        flex: 1;
      }
      .hs3d-card-tpl-missing {
        position: absolute;
        top: 10px;
        left: 50%;
        transform: translateX(-50%);
        max-width: calc(100% - 40px);
        padding: 6px 12px;
        border-radius: 10px;
        background: var(--hs3d-chrome-solid, rgba(10, 16, 30, 0.92));
        border: 1px solid rgba(255, 170, 60, 0.6);
        color: var(--hs3d-text, #fff);
        font-size: 13px;
        z-index: 5;
      }
      .hs3d-card-msg {
        margin: auto;
        color: var(--hs3d-muted);
        padding: 16px;
        text-align: center;
      }
      /* beside the view's own buttons (search, eye) at the bottom left: nothing moves for the room bar */
      .hs3d-card-room-bar {
        position: absolute;
        left: 148px;
        right: 10px;
      }
      .hs3d-card-panel {
        position: absolute;
        top: 10px;
        right: 10px;
        bottom: 10px;
        width: min(340px, calc(100% - 20px));
        display: flex;
        flex-direction: column;
        pointer-events: none;
      }
      /* phones and portrait tablets: the room panel becomes a sheet at the bottom */
      @container fp3d ((max-width: 700px) or ((orientation: portrait) and (max-width: 1000px))) {
        .hs3d-card-panel {
          top: auto;
          left: 8px;
          right: 8px;
          bottom: 8px;
          width: auto;
          height: 55%;
          justify-content: flex-end;
        }
        /* the time bar takes two rows here */
        .hs3d-tt > * {
          --hs3d-tt-h: 100px;
        }
      }
      /* the phone view: the view's own things and an open room's panel stand above its bar */
      .hs3d-phone hs3d-view3d {
        --hs3d-bottom-inset: calc(72px + env(safe-area-inset-bottom, 0px));
      }
      /* above the bar, which is taller on a phone with a home indicator */
      .hs3d-phone .hs3d-card-panel {
        bottom: calc(70px + env(safe-area-inset-bottom, 0px));
        height: auto;
        max-height: calc(62% - 62px);
      }
    `]};if(!customElements.get("homestudio-card")){customElements.define("homestudio-card",ol);let o=window;o.customCards=o.customCards??[],o.customCards.push({type:"homestudio-card",name:T(void 0,"card_name"),description:T(void 0,"card_description"),preview:!1})}var Tm={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Em=o=>(...e)=>({_$litDirective$:o,values:e}),_r=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,n,t){this._$Ct=e,this._$AM=n,this._$Ci=t}_$AS(e,n){return this.update(e,n)}update(e,n){return this.render(...n)}};var{I:w0}=ql,Am=o=>o;var zm=()=>document.createComment(""),Bn=(o,e,n)=>{let t=o._$AA.parentNode,i=e===void 0?o._$AB:e._$AA;if(n===void 0){let r=t.insertBefore(zm(),i),s=t.insertBefore(zm(),i);n=new w0(r,s,o,o.options)}else{let r=n._$AB.nextSibling,s=n._$AM,a=s!==o;if(a){let l;n._$AQ?.(o),n._$AM=o,n._$AP!==void 0&&(l=o._$AU)!==s._$AU&&n._$AP(l)}if(r!==i||a){let l=n._$AA;for(;l!==r;){let c=Am(l).nextSibling;Am(t).insertBefore(l,i),l=c}}}return n},Dt=(o,e,n=o)=>(o._$AI(e,n),o),y0={},Rm=(o,e=y0)=>o._$AH=e,Fm=o=>o._$AH,vr=o=>{o._$AR(),o._$AA.remove()};var Hm=(o,e,n)=>{let t=new Map;for(let i=e;i<=n;i++)t.set(o[i],i);return t},Cm=Em(class extends _r{constructor(o){if(super(o),o.type!==Tm.CHILD)throw Error("repeat() can only be used in text expressions")}dt(o,e,n){let t;n===void 0?n=e:e!==void 0&&(t=e);let i=[],r=[],s=0;for(let a of o)i[s]=t?t(a,s):s,r[s]=n(a,s),s++;return{values:r,keys:i}}render(o,e,n){return this.dt(o,e,n).values}update(o,[e,n,t]){let i=Fm(o),{values:r,keys:s}=this.dt(e,n,t);if(!Array.isArray(i))return this.ut=s,r;let a=this.ut??=[],l=[],c,d,u=0,h=i.length-1,p=0,b=r.length-1;for(;u<=h&&p<=b;)if(i[u]===null)u++;else if(i[h]===null)h--;else if(a[u]===s[p])l[p]=Dt(i[u],r[p]),u++,p++;else if(a[h]===s[b])l[b]=Dt(i[h],r[b]),h--,b--;else if(a[u]===s[b])l[b]=Dt(i[u],r[b]),Bn(o,l[b+1],i[u]),u++,b--;else if(a[h]===s[p])l[p]=Dt(i[h],r[p]),Bn(o,i[u],i[h]),h--,p++;else if(c===void 0&&(c=Hm(s,p,b),d=Hm(a,u,h)),c.has(a[u]))if(c.has(a[h])){let f=d.get(s[p]),m=f!==void 0?i[f]:null;if(m===null){let w=Bn(o,i[u]);Dt(w,r[p]),l[p]=w}else l[p]=Dt(m,r[p]),Bn(o,i[u],m),i[f]=null;p++}else vr(i[h]),h--;else vr(i[u]),u++;for(;p<=b;){let f=Bn(o,l[b+1]);Dt(f,r[p]),l[p++]=f}for(;u<=h;){let f=i[u++];f!==null&&vr(f)}return this.ut=s,Rm(o,l),at}});var il=(o,e)=>{let n=String(o[e]?.state??"").trim();return n&&Number.isFinite(Number(n))?Number(n):null};function Lm(o,e){let n=o[e]?.state;if(["on","running","heating"].includes(n))return!0;if(["off","idle","stopped"].includes(n))return!1;let t=il(o,e);return t===null||t<0?null:t>0}function Om(o){let e=new Set;for(let n of Object.keys(o)){let t=/^sensor\.waerme_(.+?)_(?:anteil_monat|monat|vorlauf|ruecklauf)$/.exec(n)?.[1];t&&!/^(beide|gesamt|summe|total)$/.test(t)&&e.add(t)}return[...e].map(n=>{let t="sensor.waerme_"+n+"_",i="binary_sensor.waerme_"+n+"_pumpe_aktiv",r=n.replaceAll("_"," ").replace(/\b\w/g,l=>l.toUpperCase()),s=t+"monat",a=t+"anteil_monat";return{key:n,name:r,energy:s,share:a,pump:i,metered:!!(o[a]||o[s]),supply:t+"vorlauf",back:t+"ruecklauf",power:t+"leistung"}}).filter(n=>n.metered||o[n.pump])}function Dm(o,e){let n=il(o,e),t=o[e]?.attributes?.unit_of_measurement,i=t==="MWh"?1e3:t==="Wh"?.001:t==="kWh"?1:null;return n===null||n<0||i===null?null:n*i}function Nm(o,e){let n=o.filter(r=>r.metered).map(r=>Dm(e,r.energy)),t=n.length&&n.every(r=>r!==null)?n.reduce((r,s)=>r+s,0):null,i=o.map(r=>{let s=Dm(e,r.energy),a=e["input_text.waerme_"+r.key+"_pumpe"]?.state?.trim(),l=a&&a!=="unknown"&&a!=="unavailable"?a:"switch.vorlauf_"+r.key,c=e[r.pump]?r.pump:l,d=il(e,r.share),u=d!==null&&d>=0&&d<=100?d:t&&n.length>1&&s!==null?100*s/t:null;return{...r,pump:c,actuator:l,shareValue:u,consumption:s}});return{total:t,circuits:i}}function Wm(o,e){let n=[],t=[],i=[],r=o.filter(c=>c.pipe),s=new Map,a=new Set,l=(c,d)=>{c&&!s.has(c)&&s.set(c,{id:c,label:d})};for(let c of o){c.entity?.startsWith("climate.")&&!a.has(c.entity)&&(i.push(c),a.add(c.entity));let d=c.tank;if(!d)continue;if(d.kind&&d.kind!=="storage"){t.push(c);continue}let u={target:c,layers:[],lines:[],pumps:[]};for(let[p,b]of[[d.top,"Oben"],[d.middle,"Mitte"],[d.bottom,"Unten"]])p&&u.layers.push({id:p,label:b});let h=d.infoCard;h?.supply&&u.lines.push({id:h.supply,label:"Vorlauf"}),h?.return&&u.lines.push({id:h.return,label:"R\xFCcklauf"}),h?.status&&u.pumps.push({id:h.status,label:"Pumpe"}),n.push(u)}for(let c of r){let d=c.pipe,u=n.filter(({target:m})=>"hsEndpoints"in d?d.hsEndpoints.some(w=>w.plan===(m.planId??"main")&&w.floor===m.floorId&&w.tank===m.tank.id):c.planId===m.planId&&c.floorId===m.floorId&&d.points.some(w=>w.port?.startsWith(m.tank.id+":"))),h=d.attachments??[],p=d.name||(d.role==="return"?"R\xFCcklauf":d.role==="supply"?"Vorlauf":"Leitung"),b=h.filter(m=>m.kind==="pump"&&m.entity).map(m=>({id:m.entity,label:m.name||p}));!b.length&&/^(switch|input_boolean|binary_sensor|fan)\./.test(d.entity)&&b.push({id:d.entity,label:String(e[d.entity]?.attributes?.friendly_name||p)});for(let{id:m,label:w}of b)u.length===1&&!u[0].pumps.some(S=>S.id===m)?u[0].pumps.push({id:m,label:w}):l(m,w);let f=[{entity:d.entity,name:p},...h.filter(m=>m.kind==="sensor")];for(let m of f){let w=e[m.entity]?.attributes;if(!(!m.entity||!(w?.device_class==="temperature"||["\xB0C","\xB0F","K","C"].includes(String(w?.unit_of_measurement)))))for(let S of u)S.lines.some(x=>x.id===m.entity)||S.lines.push({id:m.entity,label:m.name||p})}}for(let c of n)for(let d of c.pumps)s.delete(d.id);return{stores:n,sources:t,rooms:i,pumps:[...s.values()]}}function rl(o,e,n){let t=an(o[e??""]),i=an(o[n??""]);return{supply:t,back:i,delta:t==null||i==null?null:t-i}}var x0=new Intl.NumberFormat("de-DE",{maximumFractionDigits:1}),Vn=(o,e)=>o===null?"\u2013":x0.format(o)+e,sl=o=>Vn(o,"\xB0"),Bm=new WeakMap;function k0(o){let e=o.hass?.states??{},n=o.card?.roomsLocked||o.card?._config?.floor,t=o.hostPanel.canEdit||o.card?._config?.view_only||o.effective.view?.view_only,i=Bm.get(o.targets);!n&&(!i||i.expires<Date.now())&&(i={sources:Om(e),expires:Date.now()+6e4},Bm.set(o.targets,i));let{total:r,circuits:s}=Nm(n?[]:i?.sources??[],e),{stores:a,sources:l,rooms:c,pumps:d}=Wm(o.targets,e),u=new Set(s.flatMap(f=>e[f.pump]?[f.pump,f.actuator]:[])),h=d.filter(f=>!u.has(f.id)),p=(f,m)=>{let w=Lm(e,f);return g`<span class="hs-pump" data-state=${w===null?"unknown":w?"on":"off"}>
      <i></i>${m} ${w===null?"\u2013":w?"l\xE4uft":"aus"}</span>`},b=(f,m)=>g`
    <span class="hs-values">${f.map(w=>g`<span><small>${w.label}</small><b>${sl(an(e[w.id]))}</b></span>`)}
    ${m!=null?g`<span><small>Spreizung</small><b>${Vn(m," K")}</b></span>`:y}</span>`;return g`<div class="hs-heat-summary">
    ${s.length?g`
      <h3>${s.some(f=>f.metered)?"Monatsanteile":"Heizkreise"} ${r===null?y:g`<span>${Vn(r," kWh")}</span>`}</h3>
      <div class="hs-circuits">${s.map((f,m)=>{let w=e[f.energy]?f.energy:f.share,S=e[w]&&!t,x=rl(e,f.supply,f.back),_=e[f.power],v=_?.attributes?.unit_of_measurement,k=String(_?.state??"").trim()?Number(_.state):NaN,P=Number.isFinite(k)&&(v==="W"||v==="kW");return g`<button class="hs-meter" style=${"--meter:var("+(m%2?"--hs-accent,#67d7c3":"--hs-heat,#ffbb80")+")"}
            ?disabled=${!S} @click=${()=>S&&ke(o,w)}>
          <b>${f.name}</b>
          ${f.metered?g`<span class="hs-gauge">
            ${Ae`<svg viewBox="0 0 112 60" aria-hidden="true" fill="none" stroke-width="8" stroke-linecap="round">
              <path d="M6 55a50 50 0 0 1 100 0" stroke="currentColor" opacity=".12"/>
              ${f.shareValue?Ae`<path d="M6 55a50 50 0 0 1 100 0" stroke="var(--meter)" pathLength="100" stroke-dasharray=${f.shareValue+" 100"}/>`:y}
            </svg>`}
            <strong>${Vn(f.shareValue," %")}</strong>
          </span><span class="hs-kwh">${Vn(f.consumption," kWh")}</span>`:y}
          ${e[f.pump]?p(f.pump,"Pumpe"):y}
          ${e[f.supply]||e[f.back]?g`<span class="hs-flow"><span title="Vorlauf">VL <b>${sl(x.supply)}</b></span>
            <span title="Rücklauf">RL <b>${sl(x.back)}</b></span></span>`:y}
          ${P?g`<small>${Vn(k," "+v)} aktuell</small>`:y}
        </button>`})}</div>`:y}
    ${a.length?g`<h3>Speicher <span>${a.length}</span></h3>`:y}
    ${a.map(({target:f,layers:m,lines:w,pumps:S})=>{let x=f.tank?.infoCard,_=rl(e,x?.supply,x?.return).delta,v=S.filter(k=>!u.has(k.id));return g`<button class="hs-store" @click=${()=>o.openCollector(f)}>
        <span class="hs-title"><b>${f.name}</b><span aria-hidden="true">›</span></span>
        ${f.planName&&!f.name.toLowerCase().includes(f.planName.toLowerCase())?g`<small>${f.planName}</small>`:y}
        ${m.length?b(m):y}
        ${w.length?b(w,w.length===2?_:null):y}
        ${v.map(k=>p(k.id,k.label))}
      </button>`})}
    ${h.length?g`<h3>Pumpen</h3>${h.map(f=>p(f.id,f.label))}`:y}
    ${l.length?g`<details><summary>Wärmequellen · ${l.length}</summary>${l.map(f=>o.row(f))}</details>`:y}
    ${c.length?g`<details><summary>Thermostate · ${c.length}</summary>${c.map(f=>o.row(f))}</details>`:y}
    ${!s.length&&!a.length&&!h.length?g`<p>Keine Speicher oder Wärmezähler in dieser Ansicht. Einzelne Geräte findest du über die Suche.</p>`:y}
  </div>`}var S0=te`
  .hs-heat-summary{font-size:13px;line-height:1.3;overflow-wrap:anywhere;padding:0 2px}
  .hs-heat-summary small,.hs-flow{font-size:11.5px;color:var(--soft)}
  .hs-circuits{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
  .hs-heat-summary .hs-store,.hs-heat-summary .hs-meter{display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;
    background:var(--hs-raised,#ffffff08);border:1px solid var(--line);border-radius:15px;width:100%;gap:5px;text-align:left;padding:11px 12px;margin:0 0 6px;color:var(--fg)}
  .hs-heat-summary .hs-meter{padding:10px 5px;align-items:center;text-align:center;margin:0}
  .hs-heat-summary .hs-meter:only-child{grid-column:1/-1}
  .hs-heat-summary .hs-meter:disabled{cursor:default;opacity:1}
  .hs-heat-summary button:enabled:hover{background:var(--selected);color:var(--fg)}
  .hs-gauge{position:relative;width:min(100%,118px);display:block}
  .hs-gauge svg{display:block;width:100%;height:auto}
  .hs-gauge strong{position:absolute;inset:auto 0 0;font-size:clamp(12px,5.3cqw,18px);line-height:1.1;white-space:nowrap}
  .hs-kwh{font-size:12px;font-weight:600;color:var(--meter)}
  .hs-title,.hs-flow{display:flex;align-items:center;justify-content:space-between;gap:5px}
  .hs-title b{font-size:14px}.hs-title>span{color:var(--soft);font-size:18px;line-height:1}
  .hs-flow{flex-wrap:wrap;justify-content:center;gap:3px 8px}
  .hs-flow span{white-space:nowrap}.hs-flow b{color:var(--fg)}
  .hs-values{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(60px,100%),1fr));gap:6px;border-top:1px solid var(--line);padding-top:6px}
  .hs-values span{display:grid;gap:1px;align-content:start}.hs-values b{font-size:14px;font-weight:550}
  .hs-pump{display:flex;align-items:center;gap:6px;color:var(--soft);font-size:12px;line-height:1.5}
  .hs-pump i{flex:none;background:currentColor;opacity:.6;width:6px;height:6px;border-radius:50%}
  .hs-pump[data-state=on]{color:var(--hs-on,var(--accent))}.hs-pump[data-state=on] i{opacity:1;box-shadow:0 0 7px currentColor}
  .hs-meter .hs-pump{padding-top:6px;border-top:1px solid var(--line);width:100%;justify-content:center}
  .hs-heat-summary details{border-top:1px solid var(--line);margin-top:8px}
  .hs-heat-summary summary{cursor:pointer;color:var(--soft);padding:14px 3px;font-weight:500}
  @container sidebar (max-width:231px){.hs-circuits{grid-template-columns:1fr}.hs-meter .hs-gauge strong{font-size:16px}}
`,Vm={styles:S0,render:k0};var Kn=o=>/^(calendar|sensor)\.[a-z0-9_]+$/.test(o)&&o.length<=255,$0=/(?:^calendar[.](?:abfall|muell|mull|waste)(?: |$)|m[üu]e?ll(?:abfuhr|kalender|tonne)|abfall(?:kalender|wirtschaft|abfuhr)|waste[ _-]?collection|rest(?:müll|mue?ll|abfall)|bio(?:müll|mue?ll|abfall|tonne)|altpapier|papiertonne|gelb(?:e|er)[ _-]?(?:tonne|sack)|wertstofftonne)/i,al=[["rest","Restm\xFCll","#939aa5"],["bio","Bioabfall","#a8ba71"],["paper","Papier","#69abef"],["plastic","Gelbe Tonne","#efc34c"],["glass","Glas","#67c7ab"],["garden","Gr\xFCnschnitt","#77c06b"],["recycling","Wertstoffe","#ecad53"],["other","Abfuhr","#a5b3c5"]];function Um(o,e,n){let t=e.length?e:n.map(s=>s.bin_source).filter(s=>typeof s=="string"&&Kn(s));if(t.length)return[...new Set(t.filter(Kn))].slice(0,12);let i=Object.keys(o.states).filter(s=>Kn(s)&&$0.test(s+" "+(o.states[s].attributes.friendly_name??""))),r=i.filter(s=>s.startsWith("calendar."));return(r.length?r:i).slice(0,12)}function Gm(o,e){if(o==="rest"&&/\brote[ _-]+tonne\b/i.test(e))return"Rote Tonne";if(o==="paper"&&/\bblaue[ _-]+tonne\b/i.test(e))return"Blaue Tonne"}function jm(o){let e=[],n=()=>{throw new Error("Bitte einen Abfallkalender mit 1 bis 366 einzelnen Ganztagsterminen w\xE4hlen.")},t=o.trim().replace(/\r?\n[ \t]/g,"").split(/\r?\n/);(t[0]!=="BEGIN:VCALENDAR"||t[t.length-1]!=="END:VCALENDAR")&&n();let i;for(let r of t)if(r==="BEGIN:VEVENT")i&&n(),i={start:"",summary:""};else if(r==="END:VEVENT"){if(!i||!i.start||!i.summary||e.length>=366)return n();e.push(i),i=void 0}else if(i){if(/^(RRULE|RDATE|EXDATE|RECURRENCE-ID|EXRULE)[:;]|^STATUS:CANCELLED/i.test(r)&&n(),/^DTSTART[:;]/i.test(r)){let a=/^DTSTART(?:;VALUE=DATE)?:(\d{4})(\d\d)(\d\d)$/i.exec(r);if(!a||i.start)return n();i.start=`${a[1]}-${a[2]}-${a[3]}`;let l=new Date(i.start);(!Number.isFinite(+l)||l.toISOString().slice(0,10)!==i.start)&&n()}let s=/^SUMMARY(?:;[^:]*)?:(.*)$/i.exec(r);if(s){let a=s[1].trim();(i.summary||a.length>120)&&n();let l=al.filter(([c])=>sn(a,c)).map(([c,d])=>{let u=Gm(c,a);return u?`${u} (${d})`:d});/schadstoffmobil/i.test(a)&&l.push("Schadstoffmobil"),l.length||n(),i.summary=l.join(" + ")+(/Termin prüfen/i.test(a)?" (Termin pr\xFCfen)":"")}}return(i||!e.length)&&n(),e.sort((r,s)=>r.start.localeCompare(s.start))}function qm(o,e,n,t,i,r=[]){let s=new Map,a=new Date(i.getFullYear(),i.getMonth(),i.getDate()),l=new Date(a);l.setDate(a.getDate()+1);let c=(d,u,h,p,b)=>{for(let{day:f,summary:m}of b){if(f<a)continue;let w=Math.round((+f-+a)/864e5),S=p.filter(v=>!h||sn(m,v.bin_kind??"rest",v.bin_match)),x=al.filter(([v])=>sn(m,v)),_=S.length?S.map(v=>v.bin_kind??"rest"):x.length?x.map(([v])=>v):["other"];for(let v of _){let k=S.find(N=>(N.bin_kind??"rest")===v),[,P,I]=al.find(([N])=>N===v),z=Gm(v,m),A=z==="Rote Tonne"?"#ef6262":I,C=h&&m||u,$=k?.name||z||(v==="other"?C:v==="plastic"&&/gelber[ _-]+sack/i.test(m)?"Gelber Sack":P),E=JSON.stringify([d,z&&!k?.name?P:$,f.getFullYear(),f.getMonth()+1,f.getDate()]),H=!!k&&f<=l&&vo(k,o),F=/Termin prüfen/i.test(m)?"Termin pr\xFCfen":/schadstoffmobil/i.test($)?"Sammeltermin":void 0;s.set(E,{day:f,days:w,label:$,color:A,key:E,out:H,note:F})}}};if(r.length)c("file","",!0,[],r);else for(let d of e){let u=o.states[d],h=u?.attributes;if(!u||u.state==="unavailable"||u.state==="unknown"&&!t.has(d))continue;let p=String(h.friendly_name||d.split(".")[1].replaceAll("_"," ")),b=n.filter(w=>w.bin_source===d),f=d.startsWith("calendar."),m;if(f)m=t.get(d)??(typeof h.start_time=="string"?_o([{start:h.start_time,summary:String(h.message||p)}]):[]);else{let w=Ks(u,i);if(w==null||!Number.isFinite(w)||w<0||w>366)continue;let S=new Date(a);S.setDate(S.getDate()+Math.round(w)),m=[{day:S,summary:String(h.types||h.type||p)+" "+u.state}]}c(d,p,f,b,m)}return[...s.values()].sort((d,u)=>+d.day-+u.day||d.label.localeCompare(u.label))}var Km=new WeakMap;function Zm(o,e,n){let t=o.connection??o,i=e.filter(c=>c.startsWith("calendar.")),r=JSON.stringify([n.toDateString(),...i.map(c=>[c,o.states[c]?.last_updated])]),s=Km.get(t);s||Km.set(t,s=new Map);let a=s.get(r);if(a&&Date.now()-a.at<6e5)return a.events;s.size>=8&&s.clear();let l=Mi(o,i,n);return s.set(r,{at:Date.now(),events:l}),l}var ll=class extends ne{static properties={hass:{attribute:!1},building:{attribute:!1},dates:{attribute:!1},sources:{attribute:!1},tick:{attribute:!1},expanded:{state:!0},events:{state:!0},done:{state:!0}};imported=[];bins=[];ids=[];pending;nextDiscovery=0;get storage(){return"hs3d.waste."+(this.hass.user?.id??"local")}connectedCallback(){super.connectedCallback(),this.nextDiscovery=0,this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.pending=void 0}shouldUpdate(e){let n=e.get("hass");return!(!this.hass||!this.isConnected||this.imported.length&&e.size===1&&e.has("tick")&&new Date(e.get("tick")).toDateString()===new Date(this.tick).toDateString()||(!this.imported.length&&n&&n.entities!==this.hass.entities&&(this.nextDiscovery=0),n&&e.size===1&&this.nextDiscovery&&n.connection===this.hass.connection&&n.user?.id===this.hass.user?.id&&this.ids.every(t=>n.states[t]===this.hass.states[t])&&this.bins.every(t=>!t.bin_out||n.states[t.bin_out]===this.hass.states[t.bin_out])))}willUpdate(e){let n=e.get("hass"),t=n&&(n.connection!==this.hass.connection||n.user?.id!==this.hass.user?.id);if(!this.done||t)try{this.done=JSON.parse(localStorage.getItem(this.storage)||"{}")||{}}catch{this.done={}}let i=new Date;if(e.has("dates")&&(this.imported=_o(this.dates??[])),t||e.has("dates")||e.has("sources")||e.has("building")||Date.now()>=this.nextDiscovery){this.bins=this.building?.floors.flatMap(a=>a.furniture.filter(l=>l.type==="waste_bin"))??[];let s=this.imported.length?[]:Um(this.hass,this.sources??[],this.bins);(t||s.join()!==this.ids.join())&&(this.events=new Map,this.pending=void 0,this.expanded=!1),this.ids=s,this.nextDiscovery=Date.now()+(s.length||this.imported.length?6e5:6e4)}if(!this.ids.some(s=>s.startsWith("calendar.")))return;let r=Zm(this.hass,this.ids,i);r!==this.pending&&(this.pending=r,r.then(s=>{this.pending===r&&this.isConnected&&(this.events=s)}))}toggle(e){let n={...this.done};n[e.key]?delete n[e.key]:n[e.key]=+e.day;let t=new Date().setHours(0,0,0,0);this.done=Object.fromEntries(Object.entries(n).filter(([,i])=>i>=t));try{localStorage.setItem(this.storage,JSON.stringify(this.done))}catch{}}row(e,n){let t=e.out||!!this.done[e.key],i=e.days===0?"Heute":e.days===1?"Morgen":e.day.toLocaleDateString("de-DE",{weekday:"short",day:"2-digit",month:"2-digit"}),r=e.days<=1&&!e.out&&!e.note;return g`<div class="row">
      <svg viewBox="0 0 24 24" aria-hidden="true" style=${"color:"+e.color}>
        <path d="M5 7h14l-1.5 14h-11z" fill="currentColor" opacity=".28"/>
        <path d="M3 6h18M9 6V3h6v3M5 6l1.5 15h11L19 6M10 10v7m4-7v7"/>
      </svg>
      <div><b>${e.label}</b><small>${e.note?e.note:t?"Rausgestellt \u2713":e.days===1?"Heute rausstellen":e.days===0?"Abholung heute":n?"N\xE4chste Abholung":e.day.toLocaleDateString("de-DE",{weekday:"long"})}</small></div>
      <time>${i}</time>
      ${r?g`<button class="mark" aria-pressed=${t} aria-label=${e.label+" rausgestellt"} @click=${()=>this.toggle(e)}>${t?"\u2713":y}</button>`:y}
    </div>`}render(){if(!this.ids.length&&!this.imported.length)return y;let e=qm(this.hass,this.ids,this.bins,this.events??new Map,new Date,this.imported);if(!e.length)return g`<small class="empty">Müllabfuhr · Kein Termin verfügbar</small>`;let n=e[0].days,t=e.filter(r=>r.days<=Math.max(n,1)),i=e.slice(t.length).filter(r=>r.days<=Math.max(42,e[t.length].days));return g`<section aria-label="Müllabfuhr">
      <button class="summary" aria-expanded=${!!this.expanded} @click=${()=>this.expanded=!this.expanded}>Müllabfuhr
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
      </button>
      ${t.map(r=>this.row(r,!0))}
      ${this.expanded?g`<div class="more">
        ${i.length?i.map(r=>this.row(r,!1)):g`<small>Keine weiteren Termine gemeldet</small>`}
        ${t.some(r=>r.days<=1&&!r.out&&!r.note)?g`<small>Häkchen gelten für diesen Termin auf diesem Gerät.</small>`:y}
      </div>`:i.length?g`<small class="next">Danach · ${i.filter(r=>r.days===i[0].days).map(r=>r.label).join(" + ")} · ${i[0].day.toLocaleDateString("de-DE",{day:"2-digit",month:"2-digit"})}</small>`:y}
    </section>`}static styles=te`
    :host{display:block;color:inherit;font-size:13px;overflow-wrap:anywhere}
    section,.empty{margin:12px 0;padding:6px 12px 12px;border:1px solid var(--line);border-radius:18px;background:var(--panel,transparent)}
    button{display:flex;align-items:center;justify-content:space-between;border:0;cursor:pointer;padding:0;background:none;color:inherit;font:inherit;min-height:36px}
    button:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
    .summary{width:100%;font-weight:650}
    .summary[aria-expanded=true] svg{transform:rotate(180deg)}
    svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}
    .row{display:flex;align-items:center;gap:6px;min-height:42px}
    section{container-type:inline-size}
    @container(max-width:190px){
      .row{display:grid;grid-template-columns:19px minmax(0,1fr) auto;gap:2px 5px;padding:4px 0}
      .row svg,.mark{grid-row:1/3}
      .row svg{grid-column:1}
      .mark{grid-column:3}
      .row div,time{grid-column:2}
    }
    .row div{flex:1;min-width:0}
    b{font-weight:600}
    small{display:block;color:var(--soft);line-height:1.4;font-size:11.5px}
    time{font-size:12px;white-space:nowrap}
    .mark{width:32px;flex:none;justify-content:center;position:relative;color:var(--accent);font-weight:bold}
    .mark::before{content:"";position:absolute;border:1px solid var(--soft);border-radius:7px;width:21px;height:21px}
    [aria-pressed=true]::before{border-color:currentColor;background:currentColor;opacity:.15}
    .more,.next{margin-top:7px;border-top:1px solid var(--line);padding-top:8px}
    .more{max-height:245px;overflow:auto}
  `},cl=class extends ne{static properties={hass:{attribute:!1},sources:{attribute:!1},dates:{attribute:!1},error:{state:!0},open:{state:!0}};setDates(e){this.error="",this.dispatchEvent(new CustomEvent("dates-change",{detail:e}))}async importFile(e){let n=e.target,t=n.files?.[0];if(t){n.value="";try{if(t.size>1048576)throw new Error("Der Kalender darf h\xF6chstens 1 MB gro\xDF sein.");let i=jm(await t.text());this.isConnected&&this.setDates(i)}catch(i){this.error=i instanceof Error?i.message:"Datei konnte nicht gelesen werden."}}}updateList(e){this.dispatchEvent(new CustomEvent("sources-change",{detail:e}))}render(){let e=this.sources??[],n=this.dates??[];return g`<details @toggle=${t=>this.open=t.target.open}>
      <summary>Abfuhrtermine · ${n.length?n.length+" Termine":e.length||"Automatisch"}</summary>
      ${this.open?g`
        ${n.length?g`<p>Datei aktiv bis ${n[n.length-1].start.split("-").reverse().join(".")}. Home-Assistant-Quellen pausieren.</p>
          <button @click=${()=>this.setDates([])}>Import entfernen</button>`:g`<p>Wähle Abfallkalender oder Sensoren mit Datum oder Resttagen. Ohne Auswahl nutzt Home verknüpfte Mülltonnen oder erkennt passende Quellen automatisch.</p>
        ${e.map(t=>g`<button @click=${()=>this.updateList(e.filter(i=>i!==t))} aria-label=${t+" entfernen"}>${t} ×</button>`)}
        ${e.length<12?g`<input list="waste-ids" aria-label="Abfallkalender oder Sensor hinzufügen" placeholder="Kalender oder Sensor hinzufügen" @change=${t=>{let i=t.target,r=i.value.trim();Kn(r)&&!e.includes(r)?(this.updateList([...e,r]),i.value=""):(i.setCustomValidity("Bitte eine weitere Kalender- oder Sensor-Entit\xE4t w\xE4hlen."),i.reportValidity())}} @input=${t=>t.target.setCustomValidity("")}>
        <datalist id="waste-ids">${Object.entries(this.hass.states).filter(([t])=>Kn(t)&&!e.includes(t)).map(([t,i])=>g`<option value=${t}>${i.attributes.friendly_name}</option>`)}</datalist>`:y}`}
        <p>Einmaliger Import für dieses Dashboard. Gespeichert werden nur Datum und Abfallart.</p>
        <label>Abfallkalender (.ics) ${n.length?"ersetzen":"importieren"}
          <input type="file" accept=".ics,text/calendar" @change=${this.importFile}>
        </label>
        ${this.error?g`<p role="alert">${this.error}</p>`:y}
      `:y}
    </details>`}static styles=te`
    :host{display:block;font-size:13px}
    summary,button{cursor:pointer}
    p{line-height:1.45}
    input,button{box-sizing:border-box;width:100%;font:inherit;color:inherit;background:transparent;border:1px solid currentColor;border-radius:10px;padding:9px;margin:4px 0;overflow-wrap:anywhere}
  `};function Ym(){customElements.get("hs3d-home-waste")||customElements.define("hs3d-home-waste",ll),customElements.get("hs3d-waste-settings")||customElements.define("hs3d-waste-settings",cl)}var M0={heatPanel:Vm,LitElement:ne,html:g,css:te,nothing:y,repeat:Cm,loadPlans:Yo,loadBuilding:_t,indexBuilding:On,weatherEntity:Oe,looks:Cn,translate:T},wr;function P0(){return wr||(Ym(),wr=import(new URL("./homestudio-dashboard.js?v=2cb639f8eea5",import.meta.url).href).then(e=>e.registerDashboard(M0)).catch(e=>{throw wr=void 0,e})),wr}var dl=class extends ne{static properties={hass:{attribute:!1},editing:{type:Boolean},ready:{state:!0},error:{state:!0}};static styles=te`:host{display:flex;flex:1;min-height:0;min-width:0} .status{padding:24px;color:var(--primary-text-color)} hs3d-dashboard-editor,hs3d-dashboard-panel,hs3d-dashboard-card{display:block;width:100%;min-height:0;flex:1}`;config;constructor(){super(),this.editing=!1,this.ready=!1,this.error=""}connectedCallback(){super.connectedCallback(),this.begin()}begin=()=>{this.error="",P0().then(()=>{this.ready=!0},e=>{this.error=String(e?.message??e)})};render(){return this.ready?this.localName==="homestudio-dashboard-editor"?g`<hs3d-dashboard-editor .hass=${this.hass} .editing=${this.editing}></hs3d-dashboard-editor>`:this.localName==="homestudio-dashboard-card"?g`<hs3d-dashboard-card .hass=${this.hass}></hs3d-dashboard-card>`:g`<hs3d-dashboard-panel .hass=${this.hass}></hs3d-dashboard-panel>`:g`<div class="status">${this.error?g`${this.error} <button @click=${this.begin}>Erneut versuchen</button>`:"Dashboard l\xE4dt \u2026"}</div>`}get child(){return this.renderRoot?.querySelector("hs3d-dashboard-editor,hs3d-dashboard-panel,hs3d-dashboard-card")??null}get hasUnsavedChanges(){return this.child?.hasUnsavedChanges??!1}setConfig(e){this.config=e,this.child?.setConfig?.(e)}updated(){this.config&&this.child?.setConfig?.(this.config)}static getStubConfig(){return{type:"custom:homestudio-dashboard-card"}}getCardSize(){return 12}};for(let o of["homestudio-dashboard-editor","homestudio-dashboard-panel","homestudio-dashboard-card"])customElements.get(o)||customElements.define(o,class extends dl{});var ul=window;ul.customCards??=[];ul.customCards.some(o=>o.type==="homestudio-dashboard-card")||ul.customCards.push({type:"homestudio-dashboard-card",name:"HomeStudio Dashboard",description:"Das in HomeStudio konfigurierte Dashboard anzeigen."});globalThis.__homeStudioI18n=is;Pl();hr();
