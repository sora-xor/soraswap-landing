import{a as T,b as ct,c as U,d as ie,e as oe,f as ae,g as se,h as ce,i as le,j as de,k as ue,l as j,m as he,n as P,o as q}from"./chunks/chunk-M2F4XO62.js";import"./chunks/chunk-FY3BTKY4.js";var F="#e4232d",lt="#fcb5d4",dt="M189,74.86l-16.35-3.56,11-12.85c-9.61-9.54-30.25-12-51.46-5.15a82.91,82.91,0,0,0-8.87,3.45,82.94,82.94,0,0,0,.53-9.41C123.9,25,115.14,6.19,103.1,0L94.29,14.47,85.86,0C73.84,6.24,65.1,25.08,65.1,47.35a82.94,82.94,0,0,0,.53,9.41,82.91,82.91,0,0,0-8.87-3.45c-21.21-6.89-41.85-4.39-51.46,5.15l11,12.85L0,74.86c2.2,13.35,17.41,27.48,38.6,34.36a83,83,0,0,0,9.06,2.39,83,83,0,0,0-5.91,7.25c-13.11,18-17.11,38.44-11,50.53l15.63-6.53L44.7,179.51c13.38,2,31.52-8.07,44.61-26.09a82.88,82.88,0,0,0,5.19-8.08,82.88,82.88,0,0,0,5.19,8.08c13.09,18,31.23,28.12,44.61,26.09l-1.67-16.64,15.63,6.53c6.1-12.09,2.1-32.49-11-50.53a83,83,0,0,0-5.91-7.25,83,83,0,0,0,9.06-2.39C171.59,102.34,186.8,88.21,189,74.86Z",ut=[[123.3,58.03,172.48,72.55],[172.48,72.55,141.24,112.77],[141.24,112.77,142.52,163.9],[142.52,163.9,94.5,146.41],[94.5,146.41,46.48,163.9],[46.48,163.9,47.76,112.77],[47.76,112.77,16.52,72.55],[16.52,72.55,65.7,58.03],[65.7,58.03,47.76,112.77],[47.76,112.77,94.5,146.41],[94.5,146.41,141.24,112.77],[141.24,112.77,123.3,58.03],[123.3,58.03,65.7,58.03],[65.7,58.06,94.29,15.87],[123.3,58.06,94.29,15.87],[94.23,117.81,121.96,115.36],[66.5,115.36,94.23,117.81],[121.96,83.26,94.23,80.83],[66.5,83.34,94.23,80.83],[121.96,83.34,110.24,108.56],[94.23,131.37,110.24,108.56],[66.5,83.34,78.22,108.56],[94.23,131.37,78.22,108.56],[66.5,83.34,78.22,89.87],[110.24,89.87,121.96,83.34],[94.23,117.6,94.23,131.37],[121.96,115.36,110.24,89.87],[94.23,67.33,110.24,89.87],[66.5,115.36,78.22,89.87],[94.23,67.33,78.22,89.87],[117.34,129.97,94.23,131.37],[132.36,85.67,121.96,83.34],[66.5,115.36,47.76,112.77],[121.96,115.36,141.24,112.77],[65.63,58.01,94.23,67.33],[123.37,58.01,94.23,67.33],[46.48,163.9,71.13,129.95],[94.23,131.37,71.13,129.95],[142.52,163.9,117.34,129.97],[172.48,72.55,132.36,85.67],[94.29,15.87,94.29,58.03],[16.52,72.55,57.13,85.64],[57.13,85.64,68.43,83.33]],ht=["141.24 112.77 94.5 146.59 47.76 112.77 65.63 58.01 123.37 58.01","121.96 115.36 94.23 131.37 66.5 115.36 66.5 83.34 94.23 67.33 121.96 83.34","110.24 108.56 94.23 80.83 78.22 108.56","78.22 89.87 94.23 117.6 110.24 89.87"],gt=[[94.23,131.37],[66.5,83.33],[78.22,108.56],[110.24,108.56],[94.23,80.83],[121.96,83.34]];function x(n={}){let t=Number.isFinite(n.strokeWidth)?n.strokeWidth:1.6,e=ut.map(([s,a,p,h])=>`<line x1="${s}" y1="${a}" x2="${p}" y2="${h}"/>`).join(""),r=ht.map(s=>`<polygon points="${s}"/>`).join(""),i=gt.map(([s,a])=>`<circle cx="${s}" cy="${a}" r="1.93"/>`).join("");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 189 181"${typeof n.title=="string"&&n.title?` role="img" aria-label="${n.title.replace(/[&<>"']/gu,s=>`&#${s.charCodeAt(0)};`)}"`:' aria-hidden="true" focusable="false"'}><path fill="${F}" d="${dt}"/><g fill="none" stroke="#ffffff" stroke-width="${t}" stroke-linejoin="round" stroke-linecap="round">${r}${e}<g fill="#ffffff">${i}</g></g></svg>`}var pt=x();var pe=Object.freeze(["idle","preparing","awaiting","connected","error"]),ft="irohaconnect",u=class extends Error{constructor(t,e,r={}){super(e,r.cause===void 0?void 0:{cause:r.cause}),this.name="IrohaConnectError",this.code=t}},k=Object.freeze({status:"idle"});function bt(n,t){if(typeof n!="string"||!n.trim())throw new u("config","torii-url is required");let e;try{e=new URL(n.trim())}catch{throw new u("config","torii-url must be an absolute http(s) URL")}if(e.protocol!=="https:"&&e.protocol!=="http:")throw new u("config","torii-url must use https");if(e.username||e.password)throw new u("config","torii-url must not contain credentials");if(e.pathname!=="/"||e.search||e.hash)throw new u("config","torii-url must be the Torii origin without a path");if(e.protocol==="http:"&&!t)throw new u("config","torii-url must use https; allow-insecure is for local development only");return e.origin}function mt(n){if(typeof n!="string"||!n.trim())throw new u("config","network-id is required (the deployed network's exact NetworkId)");return n.trim()}function wt(n){let t=(n??ft).trim().replace(/:$/u,"");if(!/^[a-z][a-z0-9+.-]*$/iu.test(t)||/^(https?|javascript|data|file|vbscript)$/iu.test(t))throw new u("config","launch-protocol must be a custom wallet URI scheme");return t}function xt(n){if(n==null)return null;let t=typeof n.name=="string"?n.name.trim():"";if(!t)throw new u("config","appMeta.name must be a non-empty string");let e=typeof n.url=="string"&&n.url.trim()?n.url.trim():null,r=typeof n.iconHash=="string"&&n.iconHash.trim()?n.iconHash.trim():null;return Object.freeze({name:t,url:e,iconHash:r})}function vt(n){if(n==null)return null;if(typeof n!="object")throw new u("config","permissions must be an object");let t=e=>e==null?e:Object.freeze([...e]);return Object.freeze({methods:t(n.methods),events:t(n.events),resources:t(n.resources)})}function D(n){let t=["createConnectSessionPreview","registerConnectSession","createConnectAppSession","deleteConnectSession","resolveConnectLaunchUri","resolveConnectLaunchUriForProtocol","createAccountInspector"];if(!n||typeof n!="object")throw new u("config","IrohaConnect SDK bindings are missing");for(let e of t)if(typeof n[e]!="function")throw new u("config",`IrohaConnect SDK binding ${e} is missing`);if(!n.NetworkId||typeof n.NetworkId.parse!="function")throw new u("config","IrohaConnect SDK binding NetworkId is missing");return n}function yt(n){if(n instanceof u)return n;let t=n?.name,e=n instanceof Error&&n.message?n.message:String(n);return t==="ConnectApprovalRejectedError"?new u("rejected",e,{cause:n}):t==="ConnectSessionClosedError"?new u("closed",e,{cause:n}):n instanceof TypeError&&/fetch|network|load failed/iu.test(e)?new u("network",e,{cause:n}):new u("failed",e,{cause:n})}var kt=()=>import("./chunks/sdk-WASO52PY.js").then(n=>n.default),C=class extends EventTarget{#e;#t;#h;#n=k;#a=0;#l=null;#r=null;constructor(t){if(super(),!t||typeof t!="object")throw new u("config","IrohaConnect options are required");let e=t.allowInsecure===!0;this.#e=Object.freeze({toriiUrl:bt(t.toriiUrl,e),networkId:mt(t.networkId),appMeta:xt(t.appMeta),permissions:vt(t.permissions),launchProtocol:wt(t.launchProtocol),allowInsecure:e}),this.#t=t.sdk?D(t.sdk):null,this.#h=typeof t.loadSdk=="function"?t.loadSdk:kt}get config(){return this.#e}get state(){return this.#n}get accountId(){return this.#n.status==="connected"?this.#n.accountId:null}get appSession(){return this.#n.status==="connected"?this.#r?.appSession??null:null}connect(){if(this.#n.status==="connected")return Promise.resolve(this.#n.approval);if(this.#l)return this.#l;let t=++this.#a;this.#o({status:"preparing"});let e=this.#b(t);return this.#l=e,e.then(()=>this.#d(e),()=>this.#d(e)),e}async cancel(t="cancelled"){if(this.#n.status==="connected"){await this.disconnect(t);return}this.#a+=1,this.#l=null;let e=this.#r;this.#r=null,this.#n.status!=="idle"&&this.#o(k),await this.#u(e,t)}async disconnect(t="disconnected"){if(this.#n.status!=="connected"){await this.cancel(t);return}this.#a+=1;let e=this.#r;this.#r=null,this.#o(k),this.#g("disconnected",Object.freeze({reason:t,initiator:"app"})),await this.#u(e,t)}signTransaction(t){return this.#i().signTransaction(t)}signRaw(t,e){return this.#i().signRaw(t,e)}accountSigningKey(){return this.#i().accountSigningKey()}async createCanonicalRequestAuth(){let t=this.#i(),e=this.#r.sdk;if(typeof e.createConnectCanonicalRequestAuth!="function")throw new u("config","IrohaConnect SDK binding createConnectCanonicalRequestAuth is missing");return e.createConnectCanonicalRequestAuth(t)}#i(){let t=this.appSession;if(!t)throw new u("not_connected","IrohaConnect is not connected");return t}#d(t){this.#l===t&&(this.#l=null)}async#p(){return this.#t||(this.#t=D(await this.#h())),this.#t}async#b(t){let e=this.#e,r=null;try{let i=await this.#p();this.#s(t);let o=i.NetworkId.parse(e.networkId),s=i.createConnectSessionPreview({networkId:o,node:e.toriiUrl}),a=await i.registerConnectSession(e.toriiUrl,s,{node:e.toriiUrl});r={sdk:i,registration:a,appSession:null,detach:null,closed:!1},this.#s(t,r);let p=i.resolveConnectLaunchUri("wallet",s,a),h=i.resolveConnectLaunchUriForProtocol("wallet",s,a,e.launchProtocol),c=i.createConnectAppSession({baseUrl:e.toriiUrl,preview:s,session:a,inspectAccountIdentity:i.createAccountInspector({baseUrl:e.toriiUrl,networkId:o}),appMeta:e.appMeta,permissions:e.permissions,allowInsecure:e.allowInsecure});r.appSession=c,this.#r=r,this.#o({status:"awaiting",walletUri:p,launchUri:h,sid:a.sid,toriiUrl:e.toriiUrl});let l=await c.waitForApproval();this.#s(t,r);let d=Object.freeze({accountId:l.accountId,signingPublicKey:Uint8Array.from(l.signingPublicKey),walletPublicKey:Uint8Array.from(l.walletPublicKey),sid:a.sid,toriiUrl:e.toriiUrl});return r.detach=this.#f(c.socket,t),this.#o({status:"connected",accountId:d.accountId,sid:a.sid,toriiUrl:e.toriiUrl,approval:d}),this.#g("approved",d),d}catch(i){if(t!==this.#a)throw await this.#u(r,"cancelled"),new u("cancelled","IrohaConnect pairing was cancelled",{cause:i});let o=yt(i);throw this.#r===r&&(this.#r=null),this.#a+=1,this.#o({status:"error",code:o.code,message:o.message,toriiUrl:e.toriiUrl}),this.#g("error",o),await this.#u(r,"failed"),o}}#s(t,e=null){if(t!==this.#a)throw new u("cancelled","IrohaConnect pairing was cancelled");if(e&&this.#r&&this.#r!==e)throw new u("cancelled","IrohaConnect pairing was replaced")}#f(t,e){if(!t||typeof t.addEventListener!="function")return null;let r=()=>{if(e!==this.#a||this.#n.status!=="connected")return;this.#a+=1;let i=this.#r;this.#r=null,this.#o(k),this.#g("disconnected",Object.freeze({reason:"session closed",initiator:"remote"})),this.#u(i,"session closed")};return t.addEventListener("close",r),t.addEventListener("error",r),()=>{t.removeEventListener?.("close",r),t.removeEventListener?.("error",r)}}async#u(t,e){if(!t||t.closed)return;t.closed=!0,t.detach?.();try{await t.appSession?.close(e)}catch{}let{registration:r,sdk:i}=t;if(!(!r?.sid||!r.token_management))try{await i.deleteConnectSession(this.#e.toriiUrl,r.sid,{tokenManagement:r.token_management})}catch{}}#o(t){this.#n=Object.freeze({...t}),this.#g("statechange",this.#n)}#g(t,e){this.dispatchEvent(new CustomEvent(t,{detail:e}))}};var Ct=Object.freeze({L:Object.freeze({name:"L",ordinal:0,formatBits:1}),M:Object.freeze({name:"M",ordinal:1,formatBits:0}),Q:Object.freeze({name:"Q",ordinal:2,formatBits:3}),H:Object.freeze({name:"H",ordinal:3,formatBits:2})}),V=Object.freeze([[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]]),Y=Object.freeze([[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]]),At=3,St=3,B=40,It=10,Et=4,Tt=Object.freeze([236,17]),W=1,Q=40,G=4,b=class extends Error{constructor(t,e){super(e),this.name="QrEncodeError",this.code=t}};function m(n,t){return(n>>>t&1)!==0}function J(n){let t=Ct[n];if(!t)throw new b("invalid_option",`unknown QR error-correction level ${String(n)}`);return t}function A(n,t){if(!Number.isInteger(n)||n<W||n>Q)throw new b("invalid_option",`${t} must be an integer from 1 to 40`);return n}function Lt(n){if(n==="auto"||n===void 0)return"auto";if(!Number.isInteger(n)||n<0||n>7)throw new b("invalid_option",'mask must be "auto" or an integer from 0 to 7');return n}function X(n){A(n,"version");let t=(16*n+128)*n+64;if(n>=2){let e=Math.floor(n/7)+2;t-=(25*e-10)*e-55,n>=7&&(t-=36)}return t}function Z(n,t="M"){let e=J(t);return Math.floor(X(n)/8)-V[e.ordinal][n]*Y[e.ordinal][n]}function Ot(n){if(A(n,"version"),n===1)return[];let t=Math.floor(n/7)+2,e=Math.floor((n*8+t*3+5)/(t*4-4))*2,r=[6];for(let i=n*4+17-7;r.length<t;i-=e)r.splice(1,0,i);return r}function z(n,t){let e=0;for(let r=7;r>=0;r-=1)e=e<<1^(e>>>7)*285,e^=(t>>>r&1)*n;return e&255}function zt(n){let t=new Uint8Array(n);t[n-1]=1;let e=1;for(let r=0;r<n;r+=1){for(let i=0;i<n;i+=1)t[i]=z(t[i],e),i+1<n&&(t[i]^=t[i+1]);e=z(e,2)}return t}function _t(n,t){let e=new Uint8Array(t.length);for(let r of n){let i=r^e[0];e.copyWithin(0,1),e[e.length-1]=0;for(let o=0;o<t.length;o+=1)e[o]^=z(t[o],i)}return e}function tt(n){return n<=9?8:16}function Rt(n,t,e,r){for(let i=e;i<=r;i+=1){let o=tt(i);if(n>=2**o)continue;if(4+o+n*8<=Z(i,t.name)*8)return i}throw new b("data_too_long",`text needs more than QR version ${r} holds at level ${t.name} (${n} bytes)`)}function Nt(n,t,e){let r=Z(t,e.name)*8,i=[],o=(a,p)=>{for(let h=p-1;h>=0;h-=1)i.push(a>>>h&1)};o(Et,4),o(n.length,tt(t));for(let a of n)o(a,8);o(0,Math.min(4,r-i.length)),o(0,(8-i.length%8)%8);let s=new Uint8Array(r/8);for(let a=0;a<i.length;a+=1)s[a>>>3]|=i[a]<<7-(a&7);for(let a=i.length/8,p=0;a<s.length;a+=1,p^=1)s[a]=Tt[p];return s}function $t(n,t,e){let r=Y[e.ordinal][t],i=V[e.ordinal][t],o=Math.floor(X(t)/8),s=r-o%r,a=Math.floor(o/r),p=zt(i),h=[];for(let d=0,g=0;d<r;d+=1){let f=a-i+(d<s?0:1),w=n.subarray(g,g+f);g+=f;let E=new Uint8Array(a+1);E.set(w,0),E.set(_t(w,p),a+1-i),h.push(E)}let c=new Uint8Array(o),l=0;for(let d=0;d<=a;d+=1)for(let g=0;g<h.length;g+=1)(d!==a-i||g>=s)&&(c[l]=h[g][d],l+=1);return c}var _=class{constructor(t){this.version=t,this.size=t*4+17,this.modules=new Uint8Array(this.size*this.size),this.reserved=new Uint8Array(this.size*this.size)}setFunction(t,e,r){let i=e*this.size+t;this.modules[i]=r?1:0,this.reserved[i]=1}};function L(n,t,e){for(let r=-4;r<=4;r+=1)for(let i=-4;i<=4;i+=1){let o=Math.max(Math.abs(i),Math.abs(r)),s=t+i,a=e+r;s>=0&&s<n.size&&a>=0&&a<n.size&&n.setFunction(s,a,o!==2&&o!==4)}}function Mt(n,t,e){for(let r=-2;r<=2;r+=1)for(let i=-2;i<=2;i+=1)n.setFunction(t+i,e+r,Math.max(Math.abs(i),Math.abs(r))!==1)}function R(n,t,e){let r=t.formatBits<<3|e,i=r;for(let a=0;a<10;a+=1)i=i<<1^(i>>>9)*1335;let o=(r<<10|i)^21522,{size:s}=n;for(let a=0;a<=5;a+=1)n.setFunction(8,a,m(o,a));n.setFunction(8,7,m(o,6)),n.setFunction(8,8,m(o,7)),n.setFunction(7,8,m(o,8));for(let a=9;a<15;a+=1)n.setFunction(14-a,8,m(o,a));for(let a=0;a<8;a+=1)n.setFunction(s-1-a,8,m(o,a));for(let a=8;a<15;a+=1)n.setFunction(8,s-15+a,m(o,a));n.setFunction(8,s-8,!0)}function Ut(n){if(n.version<7)return;let t=n.version;for(let r=0;r<12;r+=1)t=t<<1^(t>>>11)*7973;let e=n.version<<12|t;for(let r=0;r<18;r+=1){let i=m(e,r),o=n.size-11+r%3,s=Math.floor(r/3);n.setFunction(o,s,i),n.setFunction(s,o,i)}}function jt(n,t){let{size:e}=n;for(let o=0;o<e;o+=1)n.setFunction(6,o,o%2===0),n.setFunction(o,6,o%2===0);L(n,3,3),L(n,e-4,3),L(n,3,e-4);let r=Ot(n.version),i=r.length-1;for(let o=0;o<=i;o+=1)for(let s=0;s<=i;s+=1)o===0&&s===0||o===0&&s===i||o===i&&s===0||Mt(n,r[o],r[s]);R(n,t,0),Ut(n)}function Pt(n,t){let{size:e,modules:r,reserved:i}=n,o=t.length*8,s=0;for(let a=e-1;a>=1;a-=2){a===6&&(a=5);let p=(a+1&2)===0;for(let h=0;h<e;h+=1){let c=p?e-1-h:h;for(let l=0;l<2;l+=1){let d=c*e+a-l;!i[d]&&s<o&&(r[d]=m(t[s>>>3],7-(s&7))?1:0,s+=1)}}}}function qt(n,t,e){switch(n){case 0:return(t+e)%2===0;case 1:return e%2===0;case 2:return t%3===0;case 3:return(t+e)%3===0;case 4:return(Math.floor(t/3)+Math.floor(e/2))%2===0;case 5:return t*e%2+t*e%3===0;case 6:return(t*e%2+t*e%3)%2===0;default:return((t+e)%2+t*e%3)%2===0}}function O(n,t){let{size:e,modules:r,reserved:i}=n;for(let o=0;o<e;o+=1)for(let s=0;s<e;s+=1){let a=o*e+s;!i[a]&&qt(t,s,o)&&(r[a]^=1)}}function Ft(n){let{size:t,modules:e}=n,r=new Int32Array(7),i=0,o=c=>{let l=r[0]===0?c+t:c;r.copyWithin(1,0,6),r[0]=l},s=()=>{let c=r[1],l=c>0&&r[2]===c&&r[3]===c*3&&r[4]===c&&r[5]===c;return(l&&r[0]>=c*4&&r[6]>=c?1:0)+(l&&r[6]>=c*4&&r[0]>=c?1:0)},a=c=>{r.fill(0);let l=0,d=0;for(let g=0;g<t;g+=1){let f=c(g);f===l?(d+=1,d===5?i+=At:d>5&&(i+=1)):(o(d),l===0&&(i+=s()*B),l=f,d=1)}l===1&&(o(d),d=0),o(d+t),i+=s()*B};for(let c=0;c<t;c+=1)a(l=>e[c*t+l]);for(let c=0;c<t;c+=1)a(l=>e[l*t+c]);for(let c=0;c<t-1;c+=1)for(let l=0;l<t-1;l+=1){let d=e[c*t+l];d===e[c*t+l+1]&&d===e[(c+1)*t+l]&&d===e[(c+1)*t+l+1]&&(i+=St)}let p=0;for(let c of e)p+=c;let h=t*t;return i+=(Math.ceil(Math.abs(p*20-h*10)/h)-1)*It,i}function et(n,t={}){if(typeof n!="string")throw new b("invalid_option","QR text must be a string");let e=J(t.level??"M"),r=A(t.minVersion??W,"minVersion"),i=A(t.maxVersion??Q,"maxVersion");if(r>i)throw new b("invalid_option","minVersion must not exceed maxVersion");let o=Lt(t.mask),s=new TextEncoder().encode(n),a=Rt(s.length,e,r,i),p=$t(Nt(s,a,e),a,e),h=new _(a);jt(h,e),Pt(h,p);let c=o;if(c==="auto"){let g=1/0;for(let f=0;f<8;f+=1){O(h,f),R(h,e,f);let w=Ft(h);w<g&&(g=w,c=f),O(h,f)}}O(h,c),R(h,e,c);let{size:l,modules:d}=h;return Object.freeze({version:a,size:l,level:e.name,mask:c,modules:d,isDark(g,f){return g>=0&&f>=0&&g<l&&f<l&&d[f*l+g]===1}})}function Dt(n,t=G){if(!Number.isInteger(t)||t<0)throw new b("invalid_option","margin must be a non-negative integer");let e=[];for(let r=0;r<n.size;r+=1){let i=0;for(;i<n.size;){if(!n.isDark(i,r)){i+=1;continue}let o=i;for(;i<n.size&&n.isDark(i,r);)i+=1;e.push(`M${o+t} ${r+t}h${i-o}v1h${o-i}z`)}}return e.join("")}function H(n){return String(n).replace(/[&<>"']/gu,t=>`&#${t.charCodeAt(0)};`)}var Bt=/^(#[0-9a-f]{3,8}|[a-z]+|rgba?\([0-9.,\s%]+\))$/iu;function K(n,t){if(typeof n!="string"||!Bt.test(n))throw new b("invalid_option",`${t} must be a hex, rgb() or named color`);return n}function nt(n,t={}){let e=t.margin??G,r=K(t.dark??"#15161a","dark"),i=K(t.light??"#ffffff","light"),o=n.size+e*2,s=t.title?`<title>${H(t.title)}</title>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${o} ${o}" shape-rendering="crispEdges" role="img"${t.title?` aria-label="${H(t.title)}"`:""}>${s}<rect width="${o}" height="${o}" fill="${i}"/><path fill="${r}" d="${Dt(n,e)}"/></svg>`}var N=Object.freeze({en:Object.freeze({trigger:"IrohaConnect",triggerLabel:"Connect a wallet with IrohaConnect",connectedLabel:"IrohaConnect: connected as {account}",eyebrow:"IrohaConnect",title:"Connect to {app}",accountTitle:"Wallet connected",ledePreparing:"Creating a secure pairing session\u2026",ledeAwaiting:"Scan this code with your Iroha wallet, or open the wallet on this device.",ledeConnected:"Your wallet approved the connection.",ledeError:"Pairing did not finish. Start again with a new code.",ledeAccount:"Requests from this app are signed in your wallet, never here.",ledeConfig:"This IrohaConnect button is not configured.",statusPreparing:"Preparing session",statusAwaiting:"Waiting for wallet approval",statusConnected:"Connected",qrLabel:"IrohaConnect pairing code",openWallet:"Open wallet",copyLink:"Copy link",copied:"Copied",retry:"New code",cancel:"Cancel",close:"Close",disconnect:"Disconnect",copyAccount:"Copy account",account:"Account",network:"Network",errorRejected:"The wallet declined the connection.",errorClosed:"The session closed before the wallet approved it.",errorNetwork:"Torii could not be reached: {message}",errorConfig:"{message}",errorFailed:"IrohaConnect could not continue: {message}"}),ja:Object.freeze({trigger:"IrohaConnect",triggerLabel:"IrohaConnect \u3067\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u63A5\u7D9A",connectedLabel:"IrohaConnect: {account} \u3068\u3057\u3066\u63A5\u7D9A\u4E2D",eyebrow:"IrohaConnect",title:"{app} \u306B\u63A5\u7D9A",accountTitle:"\u30A6\u30A9\u30EC\u30C3\u30C8\u63A5\u7D9A\u4E2D",ledePreparing:"\u5B89\u5168\u306A\u30DA\u30A2\u30EA\u30F3\u30B0\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u4F5C\u6210\u3057\u3066\u3044\u307E\u3059\u2026",ledeAwaiting:"Iroha \u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u3053\u306E\u30B3\u30FC\u30C9\u3092\u8AAD\u307F\u53D6\u308B\u304B\u3001\u3053\u306E\u7AEF\u672B\u3067\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u958B\u3044\u3066\u304F\u3060\u3055\u3044\u3002",ledeConnected:"\u30A6\u30A9\u30EC\u30C3\u30C8\u304C\u63A5\u7D9A\u3092\u627F\u8A8D\u3057\u307E\u3057\u305F\u3002",ledeError:"\u30DA\u30A2\u30EA\u30F3\u30B0\u304C\u5B8C\u4E86\u3057\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u65B0\u3057\u3044\u30B3\u30FC\u30C9\u3067\u3084\u308A\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002",ledeAccount:"\u3053\u306E\u30A2\u30D7\u30EA\u304B\u3089\u306E\u30EA\u30AF\u30A8\u30B9\u30C8\u306F\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u7F72\u540D\u3055\u308C\u3001\u3053\u3053\u3067\u306F\u7F72\u540D\u3055\u308C\u307E\u305B\u3093\u3002",ledeConfig:"\u3053\u306E IrohaConnect \u30DC\u30BF\u30F3\u306F\u8A2D\u5B9A\u3055\u308C\u3066\u3044\u307E\u305B\u3093\u3002",statusPreparing:"\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u6E96\u5099\u4E2D",statusAwaiting:"\u30A6\u30A9\u30EC\u30C3\u30C8\u306E\u627F\u8A8D\u3092\u5F85\u3063\u3066\u3044\u307E\u3059",statusConnected:"\u63A5\u7D9A\u3057\u307E\u3057\u305F",qrLabel:"IrohaConnect \u30DA\u30A2\u30EA\u30F3\u30B0\u30B3\u30FC\u30C9",openWallet:"\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u958B\u304F",copyLink:"\u30EA\u30F3\u30AF\u3092\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",retry:"\u65B0\u3057\u3044\u30B3\u30FC\u30C9",cancel:"\u30AD\u30E3\u30F3\u30BB\u30EB",close:"\u9589\u3058\u308B",disconnect:"\u5207\u65AD",copyAccount:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u30B3\u30D4\u30FC",account:"\u30A2\u30AB\u30A6\u30F3\u30C8",network:"\u30CD\u30C3\u30C8\u30EF\u30FC\u30AF",errorRejected:"\u30A6\u30A9\u30EC\u30C3\u30C8\u304C\u63A5\u7D9A\u3092\u62D2\u5426\u3057\u307E\u3057\u305F\u3002",errorClosed:"\u30A6\u30A9\u30EC\u30C3\u30C8\u306E\u627F\u8A8D\u524D\u306B\u30BB\u30C3\u30B7\u30E7\u30F3\u304C\u7D42\u4E86\u3057\u307E\u3057\u305F\u3002",errorNetwork:"Torii \u306B\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F: {message}",errorConfig:"{message}",errorFailed:"IrohaConnect \u3092\u7D9A\u884C\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F: {message}"})});function rt(n){return typeof n=="string"&&/^ja(?:-|$)/iu.test(n.trim())?"ja":"en"}function v(n,t={}){return String(n).replace(/\{(\w+)\}/gu,(e,r)=>t[r]===void 0||t[r]===null?"":String(t[r]))}var it=`
:host {
  display: inline-block;
  vertical-align: middle;
  -webkit-tap-highlight-color: transparent;
}
:host([hidden]) {
  display: none;
}
.root {
  --ic-font: "Sora", -apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif;
  --ic-mono: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
  --ic-ease: cubic-bezier(0.2, 0.75, 0.25, 1);
  --ic-red: #e4232d;
  font-family: var(--ic-font);
}
.theme-dark {
  color-scheme: dark;
  --ic-text: #e7ebf6;
  --ic-text-strong: #f8f5f3;
  --ic-text-muted: #a9acb8;
  --ic-accent: #ff6468;
  --ic-accent-fill: linear-gradient(135deg, #e4232d 0%, #b92735 100%);
  --ic-accent-glow: rgba(228, 35, 45, 0.36);
  --ic-chip: rgba(16, 18, 25, 0.74);
  --ic-panel: rgba(13, 15, 22, 0.8);
  --ic-panel-border: rgba(255, 255, 255, 0.15);
  --ic-control: rgba(255, 255, 255, 0.06);
  --ic-control-hover: rgba(255, 255, 255, 0.11);
  --ic-border: rgba(255, 255, 255, 0.1);
  --ic-border-strong: rgba(255, 255, 255, 0.17);
  --ic-inset: rgba(8, 10, 15, 0.72);
  --ic-success: #70d6aa;
  --ic-success-soft: rgba(112, 214, 170, 0.16);
  --ic-danger: #ff928d;
  --ic-danger-soft: rgba(255, 146, 141, 0.14);
  --ic-focus: #9bbcff;
  --ic-overlay: rgba(3, 4, 8, 0.58);
  --ic-shadow: 0 18px 60px rgba(0, 0, 0, 0.66);
  --ic-rim: inset 0 1px 0 rgba(255, 255, 255, 0.08);
  --ic-qr-ring: 0 0 0 1px rgba(255, 255, 255, 0.14), 0 0 0 7px rgba(252, 181, 212, 0.14), 0 18px 40px rgba(0, 0, 0, 0.36);
  --ic-illumination:
    radial-gradient(circle at -6% -10%, rgba(255, 255, 255, 0.08), transparent 38%),
    radial-gradient(circle at 96% 2%, rgba(255, 75, 75, 0.16), transparent 34%),
    radial-gradient(circle at 52% 116%, rgba(118, 133, 174, 0.1), transparent 45%);
}
.theme-light {
  color-scheme: light;
  --ic-text: #202126;
  --ic-text-strong: #15161a;
  --ic-text-muted: #565962;
  --ic-accent: #c41b27;
  --ic-accent-fill: linear-gradient(135deg, #d4202b 0%, #a91523 100%);
  --ic-accent-glow: rgba(196, 27, 39, 0.26);
  --ic-chip: rgba(255, 253, 250, 0.84);
  --ic-panel: rgba(255, 252, 249, 0.88);
  --ic-panel-border: rgba(255, 255, 255, 0.86);
  --ic-control: rgba(255, 255, 255, 0.74);
  --ic-control-hover: #ffffff;
  --ic-border: rgba(42, 35, 39, 0.1);
  --ic-border-strong: rgba(42, 35, 39, 0.17);
  --ic-inset: rgba(235, 229, 225, 0.82);
  --ic-success: #12643f;
  --ic-success-soft: #e6eee8;
  --ic-danger: #a93239;
  --ic-danger-soft: #f4e4e3;
  --ic-focus: #24579f;
  --ic-overlay: rgba(31, 26, 29, 0.32);
  --ic-shadow: 0 18px 60px rgba(73, 55, 64, 0.23);
  --ic-rim: inset 0 1px 0 rgba(255, 255, 255, 0.96);
  --ic-qr-ring: 0 0 0 1px rgba(42, 35, 39, 0.08), 0 0 0 7px rgba(247, 166, 198, 0.24), 0 16px 36px rgba(73, 55, 64, 0.18);
  --ic-illumination:
    radial-gradient(circle at -6% -10%, rgba(255, 255, 255, 0.72), transparent 39%),
    radial-gradient(circle at 96% 2%, rgba(255, 75, 75, 0.15), transparent 34%),
    radial-gradient(circle at 52% 116%, rgba(222, 214, 218, 0.5), transparent 46%);
}

button,
a {
  -webkit-tap-highlight-color: transparent;
}

.trigger {
  all: unset;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-height: 40px;
  padding: 3px 13px 3px 3px;
  /* Same border width as the connected chip, so connecting never shifts layout. */
  border: 1px solid transparent;
  border-radius: 11px;
  color: #ffffff;
  background: var(--ic-accent-fill);
  box-shadow: 0 8px 22px var(--ic-accent-glow), inset 0 1px 0 rgba(255, 255, 255, 0.24);
  font: 700 0.85rem/1 var(--ic-font);
  letter-spacing: 0.01em;
  white-space: nowrap;
  cursor: pointer;
  transition:
    transform 150ms var(--ic-ease),
    box-shadow 150ms var(--ic-ease),
    filter 150ms var(--ic-ease),
    background 150ms var(--ic-ease);
}
.trigger:hover {
  transform: translateY(-1px);
  filter: brightness(1.06);
  box-shadow: 0 12px 28px var(--ic-accent-glow), inset 0 1px 0 rgba(255, 255, 255, 0.24);
}
.trigger:active {
  transform: translateY(0);
  filter: brightness(0.98);
}
.trigger:focus-visible,
.button:focus-visible,
.close:focus-visible {
  outline: 2px solid var(--ic-focus);
  outline-offset: 3px;
}
.trigger[data-connected] {
  padding-inline-end: 11px;
  color: var(--ic-text-strong);
  background: var(--ic-chip);
  border: 1px solid var(--ic-border-strong);
  box-shadow: var(--ic-rim), 0 8px 24px rgba(0, 0, 0, 0.16);
  backdrop-filter: blur(12px) saturate(150%);
  -webkit-backdrop-filter: blur(12px) saturate(150%);
}
.trigger[data-connected]:hover {
  filter: none;
  background: var(--ic-control-hover);
  box-shadow: var(--ic-rim), 0 12px 30px rgba(0, 0, 0, 0.2);
}
.badge {
  flex: 0 0 auto;
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.16);
}
.badge svg {
  width: 22px;
  height: 21px;
  display: block;
}
.trigger-account {
  font: 600 0.8rem/1 var(--ic-mono);
  letter-spacing: 0;
}
.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ic-success);
  box-shadow: 0 0 0 3px var(--ic-success-soft);
}
[hidden] {
  display: none !important;
}

.dialog {
  box-sizing: border-box;
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 12px;
  border: 0;
  overflow: auto;
  color: var(--ic-text);
  background: transparent;
  font-family: var(--ic-font);
  overscroll-behavior: contain;
}
.dialog[open] {
  display: grid;
  place-items: center;
}
.dialog::backdrop {
  background: rgba(3, 4, 8, 0.58);
  backdrop-filter: blur(5px) saturate(120%);
  -webkit-backdrop-filter: blur(5px) saturate(120%);
}
.theme-light .dialog::backdrop {
  background: rgba(31, 26, 29, 0.32);
}
.sky,
.dialog-sakura {
  position: fixed;
  inset: 0;
  pointer-events: none;
}
.sky {
  background: var(--ic-illumination);
}

/* Stacked layout: header, code, then copy and actions. The code keeps
   about 300px of height free for the rest so the actions stay on screen. */
.panel {
  --ic-vh: 100vh;
  --ic-pad: 20px;
  --ic-qr: min(100%, 300px, max(200px, calc(var(--ic-vh) - 300px)));
  position: relative;
  z-index: 1;
  box-sizing: border-box;
  width: min(380px, 100%);
  padding: var(--ic-pad);
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas:
    "head"
    "stage"
    "body";
  gap: 16px;
  border: 1px solid var(--ic-panel-border);
  border-radius: 18px;
  background: var(--ic-panel);
  box-shadow: var(--ic-shadow), var(--ic-rim);
  backdrop-filter: blur(28px) saturate(150%);
  -webkit-backdrop-filter: blur(28px) saturate(150%);
  animation: ic-rise 260ms var(--ic-ease) both;
}
@supports (height: 100dvh) {
  .panel {
    --ic-vh: 100dvh;
  }
}
.head {
  grid-area: head;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
}
.mark {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 11px;
  background: #ffffff;
  box-shadow: 0 6px 18px rgba(228, 35, 45, 0.24);
}
.mark svg {
  width: 26px;
  height: 25px;
  display: block;
}
.heading {
  min-width: 0;
}
.title {
  margin: 0;
  color: var(--ic-text-strong);
  font-size: 1.02rem;
  font-weight: 700;
  line-height: 1.25;
  overflow-wrap: anywhere;
}
.meta {
  margin: 3px 0 0;
  display: flex;
  align-items: baseline;
  gap: 6px;
  min-width: 0;
  color: var(--ic-text-muted);
  font-size: 0.72rem;
  line-height: 1.3;
}
.eyebrow {
  flex: 0 0 auto;
  color: var(--ic-accent);
  font-weight: 700;
}
.network {
  min-width: 0;
  overflow: hidden;
  font-family: var(--ic-mono);
  text-overflow: ellipsis;
  white-space: nowrap;
}
.eyebrow:not(:empty) + .network::before {
  content: "\xB7";
  margin-inline-end: 6px;
  font-family: var(--ic-font);
}
.close {
  all: unset;
  box-sizing: border-box;
  align-self: start;
  width: 32px;
  height: 32px;
  margin: -4px -6px 0 0;
  display: grid;
  place-items: center;
  border-radius: 9px;
  color: var(--ic-text-muted);
  cursor: pointer;
  transition: background 150ms var(--ic-ease), color 150ms var(--ic-ease);
}
.close:hover {
  color: var(--ic-text-strong);
  background: var(--ic-control-hover);
}
.close svg {
  width: 16px;
  height: 16px;
}

.stage {
  grid-area: stage;
  display: grid;
  place-items: center;
}
.dialog[data-view="account"] .stage {
  display: none;
}
/* The code's own four-module quiet zone is the white margin. */
.qr-frame {
  position: relative;
  box-sizing: border-box;
  width: var(--ic-qr);
  aspect-ratio: 1;
  display: grid;
  place-items: center;
  overflow: hidden;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: var(--ic-qr-ring);
}
.qr {
  width: 100%;
  height: 100%;
  transition: opacity 200ms var(--ic-ease), filter 200ms var(--ic-ease);
}
.qr svg {
  display: block;
  width: 100%;
  height: 100%;
}
.dialog:not([data-status="awaiting"]):not([data-status="connected"]) .qr {
  visibility: hidden;
}
.dialog[data-status="connected"] .qr {
  opacity: 0.12;
  filter: blur(1px);
}
.spinner,
.result {
  position: absolute;
  inset: 0;
  margin: auto;
}
.spinner {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 3px solid rgba(21, 22, 26, 0.08);
  border-top-color: var(--ic-red);
  animation: ic-spin 900ms linear infinite;
  display: none;
}
.dialog[data-status="preparing"] .spinner {
  display: block;
}
.result {
  width: 72px;
  height: 72px;
  display: none;
  place-items: center;
  border-radius: 50%;
  color: #ffffff;
}
.result svg {
  width: 34px;
  height: 34px;
}
.dialog[data-status="connected"] .result {
  display: grid;
  background: #12643f;
  box-shadow: 0 0 0 10px rgba(18, 100, 63, 0.14);
  animation: ic-pop 360ms var(--ic-ease) both;
}
.dialog[data-status="error"] .result,
.dialog[data-status="config"] .result {
  display: grid;
  background: #a93239;
  box-shadow: 0 0 0 10px rgba(169, 50, 57, 0.12);
}
.result .icon-error,
.dialog[data-status="error"] .result .icon-check,
.dialog[data-status="config"] .result .icon-check {
  display: none;
}
.dialog[data-status="error"] .result .icon-error,
.dialog[data-status="config"] .result .icon-error {
  display: block;
}
/* An error needs its message and a retry, not the code's full footprint. */
.dialog[data-status="error"] .qr-frame,
.dialog[data-status="config"] .qr-frame {
  width: auto;
  aspect-ratio: auto;
  overflow: visible;
  background: none;
  box-shadow: none;
}
.dialog[data-status="error"] .qr,
.dialog[data-status="config"] .qr {
  display: none;
}
.dialog[data-status="error"] .result,
.dialog[data-status="config"] .result {
  position: static;
  width: 56px;
  height: 56px;
  margin: 10px;
}
.dialog[data-status="error"] .result svg,
.dialog[data-status="config"] .result svg {
  width: 28px;
  height: 28px;
}

.body {
  grid-area: body;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.lede {
  margin: 0;
  color: var(--ic-text-muted);
  font-size: 0.84rem;
  line-height: 1.5;
  text-align: center;
}
.dialog[data-view="account"] .lede {
  text-align: start;
}
.status {
  margin: 0;
  min-height: 1.4em;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: var(--ic-text);
  font-size: 0.84rem;
  font-weight: 600;
  line-height: 1.4;
  text-align: center;
}
.dialog[data-view="account"] .status {
  display: none;
}
.status[data-tone="error"] {
  color: var(--ic-danger);
}
.status[data-tone="success"] {
  color: var(--ic-success);
}
.pulse {
  flex: 0 0 auto;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ic-accent);
  animation: ic-pulse 1400ms ease-in-out infinite;
}
.status:not([data-tone="info"]) .pulse {
  display: none;
}
.account-card {
  display: none;
  gap: 4px;
  padding: 12px;
  border: 1px solid var(--ic-border);
  border-radius: 12px;
  background: var(--ic-inset);
}
.dialog[data-view="account"] .account-card {
  display: grid;
}
.account-label {
  color: var(--ic-text-muted);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.account-id {
  color: var(--ic-text-strong);
  font: 600 0.8rem/1.5 var(--ic-mono);
  word-break: break-all;
}
.actions {
  margin-top: auto;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.button {
  all: unset;
  box-sizing: border-box;
  flex: 1 1 112px;
  min-width: 0;
  min-height: 40px;
  padding: 0 14px;
  display: none;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 10px;
  font: 700 0.8rem/1.2 var(--ic-font);
  text-align: center;
  cursor: pointer;
  transition:
    transform 150ms var(--ic-ease),
    background 150ms var(--ic-ease),
    border-color 150ms var(--ic-ease),
    filter 150ms var(--ic-ease);
}
.button:hover {
  transform: translateY(-1px);
}
.button.primary {
  color: #ffffff;
  background: var(--ic-accent-fill);
  box-shadow: 0 8px 20px var(--ic-accent-glow), inset 0 1px 0 rgba(255, 255, 255, 0.22);
}
.button.primary:hover {
  filter: brightness(1.06);
}
.button.secondary {
  color: var(--ic-text-strong);
  background: var(--ic-control);
  border: 1px solid var(--ic-border-strong);
}
.button.secondary:hover {
  background: var(--ic-control-hover);
}
.button.danger {
  color: var(--ic-danger);
  background: var(--ic-danger-soft);
  border: 1px solid transparent;
}
.dialog[data-view="pairing"][data-status="awaiting"] [data-action="open"],
.dialog[data-view="pairing"][data-status="awaiting"] [data-action="copy"],
.dialog[data-view="pairing"][data-status="preparing"] [data-action="cancel"],
.dialog[data-view="pairing"][data-status="error"] [data-action="retry"],
.dialog[data-view="pairing"][data-status="error"] [data-action="cancel"],
.dialog[data-view="pairing"][data-status="config"] [data-action="cancel"],
.dialog[data-view="account"] [data-action="copy-account"],
.dialog[data-view="account"] [data-action="disconnect"] {
  display: inline-flex;
}

/* Wide or landscape screens: the code beside the copy and actions, sized
   to the viewport height and leaving at least 400px of width for the rest. */
@media (min-width: 600px), (min-width: 480px) and (orientation: landscape) {
  .dialog[data-view="pairing"]:not([data-status="error"]):not([data-status="config"]) .panel {
    --ic-qr: clamp(200px, min(calc(var(--ic-vh) - 72px), calc(100vw - 400px)), 320px);
    width: auto;
    max-width: 100%;
    grid-template-columns: var(--ic-qr) minmax(0, 300px);
    grid-template-rows: auto minmax(0, 1fr);
    grid-template-areas:
      "stage head"
      "stage body";
    column-gap: 24px;
    row-gap: 12px;
  }
  .dialog[data-view="pairing"]:not([data-status="error"]):not([data-status="config"]) .lede {
    text-align: start;
  }
  .dialog[data-view="pairing"]:not([data-status="error"]):not([data-status="config"]) .status {
    justify-content: flex-start;
    text-align: start;
  }
}
@media (max-width: 380px) {
  .dialog {
    padding: 8px;
  }
  .panel {
    --ic-pad: 16px;
    gap: 14px;
  }
}
@media (pointer: coarse) {
  .trigger {
    min-height: 44px;
    padding-block: 5px;
    padding-inline-start: 5px;
  }
  .button {
    min-height: 44px;
  }
  .close {
    width: 40px;
    height: 40px;
  }
}

@keyframes ic-rise {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.98);
  }
}
@keyframes ic-spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes ic-pulse {
  0%,
  100% {
    opacity: 0.35;
    transform: scale(0.85);
  }
  50% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes ic-pop {
  from {
    opacity: 0;
    transform: scale(0.6);
  }
}
@media (prefers-reduced-motion: reduce) {
  .panel,
  .spinner,
  .pulse,
  .dialog[data-status="connected"] .result {
    animation: none;
  }
  .trigger,
  .button,
  .close,
  .qr {
    transition: none;
  }
  .trigger:hover,
  .button:hover {
    transform: none;
  }
}
`;var $="iroha-connect",y=Object.freeze({state:"iroha-connect-state",approved:"iroha-connect-approved",disconnected:"iroha-connect-disconnected",error:"iroha-connect-error"}),ot=Object.freeze(["torii-url","network-id","app-name","app-url","launch-protocol","allow-insecure"]),Ht=Object.freeze(["theme","sakura","backdrop","lang"]),Kt=Object.freeze({status:"idle"}),Vt=1300,Yt=1600,Wt=.6,Qt='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',Gt='<svg class="icon-check" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',Jt='<svg class="icon-error" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 6.5v7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="12" cy="18" r="1.6" fill="currentColor"/></svg>',Xt=`<style>${it}</style>
<div class="root theme-dark" part="root">
  <button class="trigger" part="trigger" type="button" aria-haspopup="dialog" aria-expanded="false">
    <span class="badge" aria-hidden="true">${x()}</span>
    <span class="trigger-label">IrohaConnect</span>
    <span class="trigger-account" hidden></span>
    <span class="dot" aria-hidden="true" hidden></span>
  </button>
  <dialog class="dialog" part="dialog" aria-labelledby="iroha-connect-title" aria-describedby="iroha-connect-lede" data-status="idle" data-view="pairing">
    <div class="sky" aria-hidden="true"></div>
    <canvas class="dialog-sakura" aria-hidden="true"></canvas>
    <div class="panel" part="panel">
      <div class="head">
        <span class="mark" aria-hidden="true">${x()}</span>
        <div class="heading">
          <h2 class="title" id="iroha-connect-title"></h2>
          <p class="meta"><span class="eyebrow"></span><span class="network"></span></p>
        </div>
        <button class="close" type="button">${Qt}</button>
      </div>
      <div class="stage">
        <div class="qr-frame" part="qr">
          <div class="qr" role="img"></div>
          <span class="spinner" aria-hidden="true"></span>
          <span class="result" aria-hidden="true">${Gt}${Jt}</span>
        </div>
      </div>
      <div class="body">
        <p class="lede" id="iroha-connect-lede"></p>
        <p class="status" role="status" aria-live="polite" data-tone="info"><span class="pulse" aria-hidden="true"></span><span class="status-text"></span></p>
        <div class="account-card">
          <span class="account-label"></span>
          <code class="account-id"></code>
        </div>
        <div class="actions">
          <a class="button primary" data-action="open" part="open-wallet"></a>
          <button class="button secondary" data-action="copy" type="button"></button>
          <button class="button primary" data-action="retry" type="button"></button>
          <button class="button secondary" data-action="cancel" type="button"></button>
          <button class="button secondary" data-action="copy-account" type="button"></button>
          <button class="button danger" data-action="disconnect" type="button"></button>
        </div>
      </div>
    </div>
  </dialog>
</div>`,S=new Map,at=new WeakMap,st=1;function Zt(n){if(!n)return 0;let t=at.get(n);return t||(t=st,st+=1,at.set(n,t)),t}function te(n){let t=String(n??"");return t.length>14?`${t.slice(0,6)}\u2026${t.slice(-4)}`:t}function ee(n){if(!n)return"";try{return new URL(n).host}catch{return String(n)}}function ne(n){return n instanceof u?n:new u("config",n instanceof Error?n.message:String(n))}var re=globalThis.HTMLElement??class{},I=class extends re{static get observedAttributes(){return[...ot,...Ht]}#e;#t=null;#h=null;#n=null;#a=null;#l=null;#r="dark";#i="pairing";#d=!1;#p=null;#b="";#s=null;#f=null;#u=0;#o=new Map;#g="";constructor(){super();let t=this.attachShadow({mode:"open"});t.innerHTML=Xt;let e=o=>t.querySelector(o);this.#e=Object.freeze({root:e(".root"),trigger:e(".trigger"),triggerLabel:e(".trigger-label"),triggerAccount:e(".trigger-account"),dot:e(".dot"),dialog:e(".dialog"),dialogCanvas:e(".dialog-sakura"),close:e(".close"),eyebrow:e(".eyebrow"),title:e(".title"),lede:e(".lede"),qrFrame:e(".qr-frame"),qr:e(".qr"),status:e(".status"),statusText:e(".status-text"),open:e('[data-action="open"]'),copy:e('[data-action="copy"]'),retry:e('[data-action="retry"]'),cancel:e('[data-action="cancel"]'),accountLabel:e(".account-label"),accountId:e(".account-id"),copyAccount:e('[data-action="copy-account"]'),disconnect:e('[data-action="disconnect"]'),network:e(".network")});let r=this.#e;r.trigger.addEventListener("click",()=>this.#q()),r.close.addEventListener("click",()=>this.close()),r.cancel.addEventListener("click",()=>this.close()),r.retry.addEventListener("click",()=>{this.#T().catch(()=>{})}),r.copy.addEventListener("click",()=>{this.#$(r.copy,this.state.walletUri)}),r.copyAccount.addEventListener("click",()=>{this.#$(r.copyAccount,this.accountId)}),r.disconnect.addEventListener("click",()=>{this.disconnect()}),r.dialog.addEventListener("close",()=>{r.dialog.open||this.#O()});let i=!1;r.dialog.addEventListener("pointerdown",o=>{i=o.target===r.dialog}),r.dialog.addEventListener("click",o=>{o.target===r.dialog&&i&&this.close(),i=!1})}connectedCallback(){this.#S(),this.#k(),this.#w(),this.#c()}disconnectedCallback(){queueMicrotask(()=>{this.isConnected||this.#j()})}attributeChangedCallback(t,e,r){e===r||!this.isConnected||(ot.includes(t)?this.#w():t==="theme"?(this.#S(),this.#k()):(t==="sakura"||t==="backdrop")&&(this.#k(),this.#y()==="off"&&this.#E()),this.#c())}get state(){return this.#t?.controller.state??Kt}get accountId(){return this.#t?.controller.accountId??null}get controller(){return this.#t?.controller??null}get appSession(){return this.#t?.controller.appSession??null}get sdk(){return this.#n}set sdk(t){this.#n=t??null,this.isConnected&&(this.#w(),this.#c())}get permissions(){return this.#a}set permissions(t){this.#a=t??null,this.isConnected&&(this.#w(),this.#c())}get strings(){return this.#l}set strings(t){this.#l=t&&typeof t=="object"?Object.freeze({...t}):null,this.#c()}connect(){return this.state.status==="connected"?Promise.resolve(this.state.approval):(this.#L("pairing"),this.#T())}async disconnect(){let t=this.#t?.controller;this.close(),await t?.disconnect("disconnected by app")}close(){let t=this.#e.dialog;t.open&&typeof t.close=="function"?t.close():t.removeAttribute("open"),this.#O()}signTransaction(t){return this.#m().signTransaction(t)}signRaw(t,e){return this.#m().signRaw(t,e)}accountSigningKey(){return this.#m().accountSigningKey()}createCanonicalRequestAuth(){return this.#m().createCanonicalRequestAuth()}#m(){let t=this.#t?.controller;if(!t)throw this.#h??new u("not_connected","IrohaConnect is not connected");return t}#C(){let t=this.getAttribute("lang")||this.closest?.("[lang]")?.getAttribute("lang")||this.ownerDocument?.documentElement?.lang||globalThis.navigator?.language;return{...N[rt(t)],...this.#l??{}}}#A(){let t=this.getAttribute("app-name")?.trim();return t||this.ownerDocument?.title?.trim()||globalThis.location?.host||"this app"}#M(){let t=this.getAttribute("app-url")?.trim();if(t)return t;let e=globalThis.location;return e&&/^https?:$/u.test(e.protocol)?e.origin:null}#U(){return{toriiUrl:this.getAttribute("torii-url")??"",networkId:this.getAttribute("network-id")??"",appMeta:{name:this.#A(),url:this.#M()},permissions:this.#a,launchProtocol:this.getAttribute("launch-protocol")??void 0,allowInsecure:this.hasAttribute("allow-insecure"),sdk:this.#n??void 0}}#w(){let t;try{t=new C(this.#U())}catch(a){this.#v(),this.#h=ne(a);return}this.#h=null;let{config:e}=t,r=JSON.stringify([e.toriiUrl,e.networkId,e.appMeta,e.permissions,e.launchProtocol,e.allowInsecure,Zt(this.#n)]);if(this.#t?.key===r)return;let i=this.#d;this.#v();let o=S.get(r);o||(o={key:r,controller:t,attachments:0},S.set(r,o)),o.attachments+=1,this.#t=o;let{controller:s}=o;s.addEventListener("statechange",this.#z),s.addEventListener("approved",this.#_),s.addEventListener("disconnected",this.#R),s.addEventListener("error",this.#N),i&&this.close()}#v(){let t=this.#t;if(!t)return;this.#t=null;let{controller:e}=t;e.removeEventListener("statechange",this.#z),e.removeEventListener("approved",this.#_),e.removeEventListener("disconnected",this.#R),e.removeEventListener("error",this.#N),t.attachments-=1,t.attachments<=0&&e.state.status!=="connected"&&(S.get(t.key)===t&&S.delete(t.key),e.cancel("widget removed"))}#j(){this.#f?.(),this.#f=null,this.#I(),this.close(),this.#v();for(let t of this.#o.values())clearTimeout(t);this.#o.clear()}#S(){this.#f?.(),this.#f=U(T(this.getAttribute("theme")),t=>{this.#r=t,this.#s?.setTheme(t),this.#c()},this.ownerDocument)}#y(){let t=(this.getAttribute("sakura")??"").trim().toLowerCase();return t==="off"||t==="none"||t==="false"||t==="0"?"off":t==="overlay"?"overlay":"background"}#k(){let t=this.#y(),e=this.hasAttribute("backdrop"),r=T(this.getAttribute("theme")),i=`${t}|${e}|${r}`;this.#p&&i===this.#b||(this.#I(),t!=="off"&&(this.#p=q({mode:t,backdrop:e,theme:r}),this.#b=i))}#I(){this.#p?.release(),this.#p=null,this.#b=""}#P(){if(!(this.#s||this.#y()==="off"))try{this.#s=new j(this.#e.dialogCanvas,{theme:this.#r,density:Wt,parallaxVariables:null}).start()}catch{this.#s=null}}#E(){this.#s?.destroy(),this.#s=null}#q(){if(this.state.status==="connected"){this.#L("account");return}this.connect().catch(()=>{})}#T(){let t=this.#t?.controller;return t?t.connect():(this.#c(),Promise.reject(this.#h??new u("config","IrohaConnect is not configured")))}#L(t){this.#i=t,clearTimeout(this.#u),this.#c();let e=this.#e.dialog;if(!(this.#d||!this.isConnected)){if(this.#d=!0,typeof e.showModal=="function")try{e.showModal()}catch{e.setAttribute("open","")}else e.setAttribute("open","");this.#e.trigger.setAttribute("aria-expanded","true"),this.#P()}}#O(){if(!this.#d)return;this.#d=!1,clearTimeout(this.#u),this.#E(),this.#e.trigger.setAttribute("aria-expanded","false");let t=this.state.status;this.#i==="pairing"&&(t==="preparing"||t==="awaiting"||t==="error")&&this.#t?.controller.cancel("dismissed"),this.#i="pairing",this.#c()}#z=t=>{this.#c(),this.#x(y.state,t.detail)};#_=t=>{this.#x(y.approved,t.detail),!(!this.#d||this.#i!=="pairing")&&(this.#F(),clearTimeout(this.#u),this.#u=setTimeout(()=>{this.state.status==="connected"&&this.#i==="pairing"&&this.close()},Vt))};#R=t=>{this.#x(y.disconnected,t.detail),this.#d&&this.#i==="account"&&this.close()};#N=t=>{let e=t.detail;this.#x(y.error,{code:e?.code??"failed",message:e?.message??"",error:e})};#F(){let t=this.#e.qrFrame.getBoundingClientRect?.();if(!t)return;let e=t.left+t.width/2,r=t.top+t.height/2;this.#s?.burst({x:e,y:r,count:30}),this.#p?.burst(e,r,16)}#x(t,e){this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}async#$(t,e){let r=globalThis.navigator?.clipboard;if(!(!e||typeof r?.writeText!="function")){try{await r.writeText(e)}catch{return}t.dataset.copied="",t.textContent=this.#C().copied,clearTimeout(this.#o.get(t)),this.#o.set(t,setTimeout(()=>{delete t.dataset.copied,this.#o.delete(t),this.#c()},Yt))}}#D(t){if(!(t===void 0||t===this.#g)){if(this.#g=t,!t){this.#e.qr.replaceChildren();return}try{this.#e.qr.innerHTML=nt(et(t,{level:"M"}))}catch{this.#e.qr.replaceChildren()}}}#B(t,e){if(this.#i==="account")return e.ledeAccount;switch(t){case"config":return e.ledeConfig;case"awaiting":return e.ledeAwaiting;case"connected":return e.ledeConnected;case"error":return e.ledeError;default:return e.ledePreparing}}#H(t,e,r){switch(t){case"config":return v(r.errorConfig,{message:this.#h?.message??""});case"awaiting":return r.statusAwaiting;case"connected":return r.statusConnected;case"error":{let i={rejected:"errorRejected",closed:"errorClosed",network:"errorNetwork",config:"errorConfig"}[e.code]??"errorFailed";return v(r[i],{message:e.message})}default:return r.statusPreparing}}#c(){let t=this.#e,e=this.#C(),r=this.state,i=!this.#t&&this.#h?"config":r.status,o=i==="connected";t.root.className=`root theme-${this.#r}`,t.trigger.toggleAttribute("data-connected",o),t.triggerLabel.textContent=e.trigger,t.triggerLabel.hidden=o,t.triggerAccount.hidden=!o,t.triggerAccount.textContent=o?te(r.accountId):"",t.dot.hidden=!o,t.trigger.setAttribute("aria-label",o?v(e.connectedLabel,{account:r.accountId}):e.triggerLabel),t.dialog.dataset.status=i,t.dialog.dataset.view=this.#i,t.close.setAttribute("aria-label",e.close),t.eyebrow.textContent=e.eyebrow,t.title.textContent=this.#i==="account"?e.accountTitle:v(e.title,{app:this.#A()}),t.lede.textContent=this.#B(i,e),t.status.dataset.tone=i==="error"||i==="config"?"error":o?"success":"info",t.statusText.textContent=this.#H(i,r,e),t.qr.setAttribute("aria-label",e.qrLabel),this.#D(i==="awaiting"?r.walletUri??"":o?void 0:""),t.open.textContent=e.openWallet,i==="awaiting"&&r.launchUri?t.open.setAttribute("href",r.launchUri):t.open.removeAttribute("href"),"copied"in t.copy.dataset||(t.copy.textContent=e.copyLink),t.retry.textContent=e.retry,t.cancel.textContent=e.cancel,t.accountLabel.textContent=e.account,t.accountId.textContent=o?r.accountId:"","copied"in t.copyAccount.dataset||(t.copyAccount.textContent=e.copyAccount),t.disconnect.textContent=e.disconnect;let s=ee(this.#t?.controller.config.toriiUrl??this.getAttribute("torii-url"));t.network.textContent=s,t.network.title=s?`${e.network}: ${s}`:"",t.network.hidden=!s}};function M(n=globalThis.customElements){return!n||typeof n.define!="function"?!1:(P(n),n.get($)||n.define($,I),!0)}M();export{pe as CONNECT_STATUSES,ft as DEFAULT_LAUNCH_PROTOCOL,se as DEFAULT_PARALLAX_VARIABLES,y as IROHA_CONNECT_EVENTS,$ as IROHA_CONNECT_TAG,pt as IROHA_MARK_SVG,F as IROHA_RED,ie as IROHA_SAKURA_TAG,C as IrohaConnectController,I as IrohaConnectElement,u as IrohaConnectError,he as IrohaSakuraElement,ae as PETAL_COLORS,Q as QR_MAX_VERSION,W as QR_MIN_VERSION,G as QR_QUIET_ZONE,b as QrEncodeError,oe as SAKURA_LIMITS,lt as SAKURA_PINK,N as STRINGS,j as SakuraField,q as acquireSakura,Ot as alignmentPatternPositions,ce as createPetal,Z as dataCodewordCapacity,M as defineIrohaConnect,P as defineIrohaSakura,et as encodeQr,x as irohaMarkSvg,Dt as qrSvgPath,nt as qrToSvg,X as rawDataModuleCount,ct as resolveTheme,le as targetPetalCount,ue as tracePetalPath,de as updatePetal};
//# sourceMappingURL=iroha-connect.js.map
