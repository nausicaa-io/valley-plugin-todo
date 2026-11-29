var Vt="valley";var Ny=`.${Vt}`,Py=`app.${Vt}`;function Um(e){return e.trim().replace(/\\/g,"/").replace(/\/{2,}/g,"/").replace(/^\.?\/+/,"").replace(/\/+$/,"")}var jm=/^[a-zA-Z]:/;function Nr(e){if(typeof e!="string")return"";let t=Um(e);return!t||t==="."||jm.test(t)||t.split("/").some(r=>r==="..")?"":t}function fo(e){if(typeof e=="string")return Nr(e)||void 0}var xe=`.${Vt}`,Km="plugins",Pr=`${xe}/${Km}`,En=`${Pr}/packages`,My=`${En}/core`,_y=`${En}/github`,Gy=`${En}/local`,zy=`${En}/community`,Ry=`${Pr}/community.json`,Fy=`${Pr}/data`;var $y=`${Pr}/enabled.json`,Uy=`${Pr}/sources.json`,jy=`${xe}/state`,_e=`${xe}/settings`,_d=`${xe}/data`,Mi=`${xe}/recovery`;var _i=`${xe}/accounts`,Ro=`${xe}/ai`,Ky=`${Ro}/connections.json`,Vy=`${Ro}/defaults.json`,By=`${Ro}/budgets.json`,Hy=`${Ro}/usage.sqlite`,Wy=`${Ro}/security/guards.json`,qy=`${Ro}/security/activity.sqlite`,Yy=`${_i}/providers`,Xy=`${_i}/providers.lock.json`,Vm=`${xe}/trash`,Zy=`${Vm}/items`,Gi=`${xe}/cache`,Jy=`${Gi}/accounts`,Gd=`${Gi}/search`,Qy=`${Gi}/providers`;var ew=`${Gd}/index.jsonl`,tw=`${Gd}/content-index.bin`,ow=`${Mi}/drafts`,rw=`${Mi}/transactions`,nw=`${Mi}/retired`;var At="design",Bm="themes",zd=`${xe}/${At}/${Bm}`,sw=`${zd}/local`,iw=`${zd}/community`;var aw={app:`${_e}/app.json`,appearance:`${xe}/${At}/appearance.json`,"icon-rail":`${xe}/${At}/icon-rail.json`,"tab-rail":`${xe}/${At}/tab-rail.json`,"footer-rail":`${xe}/${At}/footer-rail.json`,"plugin-startup":`${xe}/${At}/right-sidebar-startup.json`,"new-tab":`${xe}/${At}/new-tab.json`,pallette:`${xe}/${At}/palette.json`,group:`${_d}/groups.json`,units:`${_d}/units.json`,metadata:`${_e}/file-viewers.json`,notification:`${_e}/notification-types.json`,"notification-settings":`${_e}/notification.json`,preferences:`${_e}/preferences.json`,"link-actions":`${_e}/link-actions.json`,markdown:`${_e}/markdown.json`,editor:`${_e}/editor.json`,"editor-vim":`${_e}/editor-vim.json`,"markdown-todo":`${_e}/markdown-todo.json`,"markdown-codeblocks":`${_e}/markdown-codeblocks.json`,"markdown-template":`${_e}/markdown-template.json`,"markdown-embeed":`${_e}/markdown-embeed.json`,files:`${_e}/file.json`,"file-sorter":`${_e}/file-sorter.json`,search:`${_e}/search.json`,"search-tag":`${_e}/search-tag.json`,"search-content":`${_e}/search-content.json`,design:`${xe}/${At}/appearance.json`,accounts:`${_i}/connections.json`};var Rd=Vt,Fd="open";var Hm=new Set(["main_workspace","left_sidebar","right_sidebar","footer"]),$d=16384;var Ud=new Set(["__proto__","prototype","constructor"]);function jd(e){let t=0;for(let r of e){let n=r.codePointAt(0);t+=n<=127?1:n<=2047?2:n<=65535?3:4}return t}function Cn(e){let t=new WeakSet,r=0,n=(s,a)=>{if(++r>8192||a>32)throw new Error("Bookmark state is too complex");if(s===null||typeof s=="boolean")return s;if(typeof s=="string"){if(jd(s)>$d)throw new Error("Bookmark state is too large");return s}if(typeof s=="number")return Number.isFinite(s)?Object.is(s,-0)?0:s:void 0;if(!s||typeof s!="object"||t.has(s))return;let l=Array.isArray(s),p=Object.getPrototypeOf(s);if(!(!l&&p!==null&&(Object.getPrototypeOf(p)!==null||typeof Object.getOwnPropertyDescriptor(p,"constructor")?.value!="function"||Function.prototype.toString.call(Object.getOwnPropertyDescriptor(p,"constructor").value)!=="function Object() { [native code] }"))){t.add(s);try{let c=Reflect.ownKeys(s);if(c.length+r>8192||c.some(h=>typeof h=="string"&&Ud.has(h)))throw new Error("Invalid or excessive bookmark state keys");let u=Object.getOwnPropertyDescriptors(s);if(l){let h=u.length?.value;if(!Number.isSafeInteger(h)||h>8192)throw new Error("Bookmark state is too complex");return Array.from({length:h},(y,w)=>{let x=u[String(w)];return x&&"value"in x?n(x.value,a+1)??null:null})}let m={};for(let h of Object.keys(u).sort()){if(Ud.has(h))throw new Error("Invalid bookmark state key");let y=u[h];if(!y.enumerable||!("value"in y)){r++;continue}let w=n(y.value,a+1);w!==void 0&&(m[h]=w)}return m}finally{t.delete(s)}}},i=n(e,0);if(!i||typeof i!="object"||Array.isArray(i))throw new Error("Invalid bookmark state");if(jd(JSON.stringify(i))>$d)throw new Error("Bookmark state is too large");return i}function Bd(e){if(typeof e!="string"||e.length>4096||/[\u0000-\u001f]/.test(e)||/^(?:[\\/]|[A-Za-z]:)/.test(e))throw new Error("Invalid bookmark path");let t=Nr(e);if(!t)throw new Error("Invalid bookmark path");return t}function zi(e,t,r){if(typeof e!="string"||e.length>t||/[\u0000-\u001f]/.test(e))throw new Error(`Invalid bookmark ${r}`);return e.trim().normalize("NFC")}function Kd(e){let r=(e.target?["path","filePath","file"].flatMap(i=>typeof e.target.state[i]=="string"?[e.target.state[i]]:[]):[e.folderPath]).join(" "),n=/\.[^./]+$/.exec(r)?.[0]??"";return[e.title,e.description,r,n,e.providerName,e.target?.pluginId].filter(Boolean).join(" ").normalize("NFC").toLowerCase()}function Ri(e){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Invalid plugin bookmark");let t=e;if(t.kind!=="plugin"||typeof t.pluginId!="string"||!/^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(t.pluginId)||!Hm.has(t.surface))throw new Error("Invalid plugin bookmark target");if(t.instanceId!==void 0&&(typeof t.instanceId!="string"||t.instanceId.length>512))throw new Error("Invalid bookmark instance");if(t.itemId!==void 0&&(typeof t.itemId!="string"||!t.itemId||t.itemId.length>2048||/[\u0000-\u001f]/.test(t.itemId)))throw new Error("Invalid bookmark item");if(!t.state||typeof t.state!="object"||Array.isArray(t.state))throw new Error("Invalid bookmark state");let r=Cn(t.state);return r.path!==void 0&&(r.path=Bd(r.path)),{kind:"plugin",pluginId:t.pluginId,surface:t.surface,state:r,...t.instanceId===void 0?{}:{instanceId:t.instanceId},...t.itemId===void 0?{}:{itemId:t.itemId}}}var Wm=/^[A-Za-z0-9_-]{1,64}$/;function Vd(e,t){if(typeof e!="string"||!Wm.test(e))throw new Error(`Invalid bookmark ${t}`);return e}function Hd(e){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Invalid bookmark");let t=e,r=zi(t.title,512,"title"),n={...t.description===void 0?{}:{description:zi(t.description,1024,"description")},...t.providerName===void 0?{}:{providerName:zi(t.providerName,256,"provider name")},...typeof t.createdAt=="number"&&Number.isSafeInteger(t.createdAt)&&t.createdAt>=0?{createdAt:t.createdAt}:{}},i=t.group===void 0?{}:{group:Vd(t.group,"group")};if(t.groupId!==void 0){let l=Vd(t.groupId,"group id");if(!r||t.target!==void 0)throw new Error("Invalid bookmark group");return{folderPath:"",title:r,groupId:l,...n}}if(t.target!==void 0){let l={folderPath:"",title:r,target:Ri(t.target),...n,...i};return{...l,searchText:Kd(l)}}if(typeof t.folderPath!="string")throw new Error("Invalid bookmark path");let a={folderPath:Bd(t.folderPath),title:r,...n,...i};return{...a,searchText:Kd(a)}}function vt(e){let t=0,r=s=>!!(s&&typeof s=="object"&&!Array.isArray(s)),n=s=>s.length>0&&s.length<=256&&!["__proto__","prototype","constructor"].includes(s),i=(s,a)=>{if(++t>2048||a>32||!r(s)||typeof s.type!="string")return!1;let l=(...p)=>Object.keys(s).every(c=>c==="type"||p.includes(c));return["unknown","null","boolean","number","string","function"].includes(s.type)?l():s.type==="literal"?l("value")&&(s.value===null||["string","boolean"].includes(typeof s.value)||typeof s.value=="number"&&Number.isFinite(s.value)):s.type==="array"?l("items","maxItems")&&(s.maxItems===void 0||Number.isSafeInteger(s.maxItems)&&s.maxItems>=0&&s.maxItems<=1e5)&&i(s.items,a+1):s.type==="tuple"?l("items","minItems")&&Array.isArray(s.items)&&s.items.length<=64&&(s.minItems===void 0||Number.isSafeInteger(s.minItems)&&s.minItems>=0&&s.minItems<=s.items.length)&&s.items.every(p=>i(p,a+1)):s.type==="union"?l("anyOf")&&Array.isArray(s.anyOf)&&s.anyOf.length>0&&s.anyOf.length<=32&&s.anyOf.every(p=>i(p,a+1)):s.type==="object"?l("properties","required","additionalProperties")&&r(s.properties)&&Object.entries(s.properties).every(([p,c])=>n(p)&&i(c,a+1))&&(s.required===void 0||Array.isArray(s.required)&&s.required.every(p=>typeof p=="string"&&Object.hasOwn(s.properties,p)))&&(s.additionalProperties===void 0||typeof s.additionalProperties=="boolean"):!1};return i(e,0)}function go(e,t,r=1e5){let n=Math.max(1,Math.min(1e6,Math.floor(r))),i=new WeakSet,s=(a,l,p)=>{if(--n<0||p>64)return!1;if(a.type==="unknown")return!0;if(a.type==="null")return l===null;if(a.type==="literal")return l===a.value;if(a.type==="union")return a.anyOf.some(c=>s(c,l,p+1));if(a.type==="number")return typeof l=="number"&&Number.isFinite(l);if(a.type==="string"||a.type==="boolean"||a.type==="function")return typeof l===a.type;if(!l||typeof l!="object"||i.has(l))return!1;i.add(l);try{return a.type==="array"?Array.isArray(l)&&l.length<=(a.maxItems??1e5)&&l.every(c=>s(a.items,c,p+1)):a.type==="tuple"?Array.isArray(l)&&l.length>=(a.minItems??a.items.length)&&l.length<=a.items.length&&l.every((c,u)=>s(a.items[u],c,p+1)):a.type==="object"?Array.isArray(l)||a.required?.some(c=>!Object.hasOwn(l,c))?!1:Object.entries(l).every(([c,u])=>Object.hasOwn(a.properties,c)?s(a.properties[c],u,p+1):a.additionalProperties===!0):!1}finally{i.delete(l)}};return s(e,t,0)}var qd=new Map;function le(e,t,r,n,i,s,a,l,p="owner"){let c=Object.freeze({id:e,kind:t,version:r,cardinality:n,validate:i,identities:s,identityScope:p,serviceCalls:a,serviceMetadata:l});return qd.set(`${t}:${e}@${r}`,c),c}var Wd=new Map,qm=e=>JSON.stringify(e,(t,r)=>r&&typeof r=="object"&&!Array.isArray(r)?Object.fromEntries(Object.entries(r).sort(([n],[i])=>n.localeCompare(i))):r);function Dn(e){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Invalid interop contract");let t=e;if(typeof t.id!="string"||!/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,127}$/.test(t.id)||!["service","extension","state"].includes(t.kind??"")||!/^\d+\.\d+\.\d+$/.test(t.version??"")||!["one","many"].includes(t.cardinality??""))throw new Error("Invalid interop contract identity");let r=qd.get(`${t.kind}:${t.id}@${t.version}`);if(r){if(r.cardinality!==t.cardinality)throw new Error("Interop cardinality does not match the contract");return r}if(!t.wire||!vt(t.wire.value))throw new Error("Custom interop contracts require a declarative wire schema");let n=structuredClone(t.wire),i=u=>u===void 0||Array.isArray(u)&&u.length<=128&&u.every(m=>typeof m=="string"&&/^[a-zA-Z0-9_][a-zA-Z0-9_.-]{0,127}$/.test(m)&&!["__proto__","constructor","prototype"].includes(m));if(!i(n.identityKeys)||!i(n.metadataKeys))throw new Error("Invalid interop metadata fields");let s=n.serviceCalls??{};if(Object.keys(s).length>64||!i(Object.keys(s)))throw new Error("Invalid interop service methods");for(let u of Object.values(s))if(!vt(u.args)||!vt(u.result))throw new Error("Invalid interop service schema");let a=`${t.kind}:${t.id}@${t.version}`,l=qm({wire:n,cardinality:t.cardinality,identityScope:t.identityScope??"owner"}),p=Wd.get(a);if(p){if(p.signature!==l)throw new Error("Interop schema conflicts with this contract version");return p.contract}let c=Object.freeze({id:t.id,kind:t.kind,version:t.version,cardinality:t.cardinality,wire:n,validate:u=>go(n.value,u),identityScope:t.identityScope==="global"?"global":"owner",identities:n.identityKeys?u=>n.identityKeys.map(m=>String(u?.[m]??"")):void 0,serviceMetadata:n.metadataKeys?u=>Object.fromEntries(n.metadataKeys.map(m=>[m,u?.[m]])):void 0,serviceCalls:Object.fromEntries(Object.entries(s).map(([u,m])=>[u,{args:h=>go(m.args,h),result:h=>go(m.result,h)}]))});return Wd.set(a,{signature:l,contract:c}),c}var $i=256;function Ui(e){let t=new Map(e.map(r=>[r.name,r]));return{tools:e.map(({run:r,...n})=>Object.freeze({...n})),execute:async(r,n,i)=>{let s=t.get(r);if(!s)throw new Error(`Unknown provider-owned agent tool: ${r}`);return s.run(n,i)}}}var oe=e=>!!e&&typeof e=="object"&&!Array.isArray(e),me=(e,t)=>typeof e[t]=="function",ho=e=>e===void 0,Fo=e=>typeof e=="boolean",re=e=>typeof e=="string",He=e=>e===void 0||re(e),Ym=e=>e===void 0||typeof e=="number",Xm=e=>e===void 0||typeof e=="boolean",de=(e,t)=>e.length===t.length&&t.every((r,n)=>r(e[n])),Re=e=>oe(e)&&typeof e.ok=="boolean"&&(e.error===void 0||typeof e.error=="string"),Yd=e=>oe(e),Zd=e=>oe(e)&&re(e.id)&&re(e.title)&&re(e.date)&&(e.documentRef===void 0||oe(e.documentRef)&&re(e.documentRef.pluginId)&&re(e.documentRef.sourceId)&&re(e.documentRef.itemId)),Zm=e=>oe(e)&&re(e.date)&&He(e.startTime)&&He(e.endTime)&&He(e.sourceId)&&He(e.itemId),Jm=e=>oe(e)&&re(e.url)&&He(e.title)&&Xm(e.newTab),Qm=e=>oe(e)&&re(e.query),Jd=e=>oe(e)&&re(e.name)&&He(e.context)&&Number.isFinite(e.lng)&&Number.isFinite(e.lat),ef=e=>Array.isArray(e)&&e.every(Jd),tf=e=>e===null||Jd(e),of=e=>e===void 0||oe(e)&&He(e.approvalToken)&&(e.cancellation===void 0||oe(e.cancellation)),rf=e=>typeof e=="string"||oe(e)&&typeof e.text=="string",nf=e=>oe(e)&&typeof e.name=="string"&&e.name.trim().length>0&&typeof e.description=="string"&&oe(e.parameters)&&(e.sideEffect==="read"||e.sideEffect==="write")&&He(e.commandId)&&(e.commandDispatch===void 0||e.commandDispatch==="dynamic")&&(e.timeoutMs===void 0||Number.isSafeInteger(e.timeoutMs)&&Number(e.timeoutMs)>0&&Number(e.timeoutMs)<=3e5),Qd=e=>oe(e)&&re(e.id)&&re(e.label)&&He(e.labelKey)&&He(e.description)&&(e.danger===void 0||typeof e.danger=="boolean")&&(e.enabled===void 0||typeof e.enabled=="boolean")&&(e.submenu===void 0||Array.isArray(e.submenu)&&e.submenu.every(Qd)),el={list:{args:e=>e.length===0,result:e=>Array.isArray(e)&&e.every(Zd)},create:{args:e=>de(e,[re,Yd]),result:Fo},update:{args:e=>de(e,[re,Yd]),result:Fo},remove:{args:e=>de(e,[re]),result:Fo},open:{args:e=>de(e,[re]),result:ho},configure:{args:e=>e.length===0,result:ho},actions:{args:e=>de(e,[re]),result:e=>Array.isArray(e)&&e.every(Qd)},runAction:{args:e=>de(e,[re,re]),result:Fo}},tl=e=>oe(e)&&re(e.name)&&re(e.version)&&He(e.description)&&He(e.author)&&(e.localized===void 0||oe(e.localized)&&Object.values(e.localized).every(t=>oe(t)&&re(t.name)&&He(t.description))),sf=le("calendar.itemSource","service","1.3.0","many",e=>oe(e)&&me(e,"list")&&(e.integration===void 0||tl(e.integration)),void 0,el,e=>e.integration),An=e=>typeof e=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(e)&&Number.isFinite(Date.parse(`${e}T00:00:00Z`))&&new Date(`${e}T00:00:00Z`).toISOString().slice(0,10)===e,Fi=e=>typeof e=="string"&&e.length>0&&e.length<=8192,af=e=>oe(e)&&An(e.startDate)&&An(e.endDate)&&e.startDate<=e.endDate&&typeof e.limit=="number"&&Number.isInteger(e.limit)&&e.limit>0&&e.limit<=$i&&(e.cursor===void 0||Fi(e.cursor)),df=e=>oe(e)&&Fi(e.revision)&&(e.cursor===void 0||Fi(e.cursor))&&Array.isArray(e.items)&&e.items.length<=$i&&e.items.every(t=>Zd(t)&&An(t.date)&&(t.endDate===void 0||An(t.endDate)&&t.endDate>=t.date))&&new Set(e.items.map(t=>t.id)).size===e.items.length,$o=le("calendar.itemSource","service","2.0.0","many",e=>oe(e)&&me(e,"list")&&(e.integration===void 0||tl(e.integration)),void 0,{...el,list:{args:e=>de(e,[af]),result:df}},e=>e.integration),Lr=le("calendar.itemSourceRevision","state","1.0.0","many",e=>typeof e=="number"&&Number.isSafeInteger(e)&&e>=0),lf=le("calendar.navigator","service","1.0.0","one",e=>oe(e)&&me(e,"openDate"),void 0,{openDate:{args:e=>de(e,[Zm]),result:ho}}),In=le("calendar.panelSelection","state","1.0.0","one",e=>oe(e)&&(e.selectedDate===null||typeof e.selectedDate=="string")&&(e.rangeStart===null||typeof e.rangeStart=="string")&&(e.rangeEnd===null||typeof e.rangeEnd=="string")),cf=le("web.activeContext","state","1.0.0","one",e=>oe(e)&&typeof e.instanceId=="string"&&typeof e.url=="string"&&typeof e.title=="string");function Xd(e){return oe(e)&&typeof e.id=="string"&&typeof e.displayName=="string"&&(e.avatarUrl===void 0||typeof e.avatarUrl=="string")&&Array.isArray(e.emails)&&e.emails.every(t=>oe(t)&&typeof t.address=="string"&&(t.label===void 0||typeof t.label=="string"))}var uf=le("contacts.directory","service","1.0.0","one",e=>oe(e)&&["search","resolveEmails","open"].every(t=>me(e,t)),void 0,{search:{args:e=>e.length===2&&typeof e[0]=="string"&&e[0].length<=1e3&&Number.isInteger(e[1])&&Number(e[1])>0&&Number(e[1])<=50,result:e=>Array.isArray(e)&&e.length<=50&&e.every(Xd)},resolveEmails:{args:e=>e.length===1&&Array.isArray(e[0])&&e[0].length<=200&&e[0].every(t=>typeof t=="string"&&t.length<=1e3),result:e=>Array.isArray(e)&&e.every(t=>oe(t)&&typeof t.address=="string"&&Array.isArray(t.contacts)&&t.contacts.every(Xd))},open:{args:e=>e.length>=1&&e.length<=2&&typeof e[0]=="string"&&(e[1]===void 0||oe(e[1])&&(e[1].newTab===void 0||typeof e[1].newTab=="boolean")),result:ho}}),pf=le("contacts.directoryRevision","state","1.0.0","one",e=>Number.isSafeInteger(e)&&Number(e)>=0),mf=le("web.navigator","service","1.0.0","one",e=>oe(e)&&me(e,"open"),void 0,{open:{args:e=>de(e,[Jm]),result:ho}}),ff=le("selection.textAction","extension","1.0.0","many",e=>oe(e)&&typeof e.id=="string"&&typeof e.labelKey=="string"&&typeof e.label=="string"&&Array.isArray(e.surfaces)&&me(e,"run"),e=>[e.id]),gf=le("geo.navigator","service","1.0.0","one",e=>oe(e)&&me(e,"open"),void 0,{open:{args:e=>de(e,[Qm]),result:ho}}),hf=le("geo.search","service","1.0.0","one",e=>oe(e)&&me(e,"search")&&me(e,"reverse"),void 0,{search:{args:e=>de(e,[re]),result:ef},reverse:{args:e=>de(e,[t=>Number.isFinite(t),t=>Number.isFinite(t)]),result:tf}}),ji=le("agent.toolProvider","service","1.0.0","many",e=>oe(e)&&Array.isArray(e.tools)&&e.tools.every(nf)&&me(e,"execute"),e=>e.tools.map(t=>t.name),{execute:{args:e=>de(e,[re,oe,of]),result:rf}},e=>({tools:e.tools}),"global"),bf=le("guard.runtime","service","1.0.0","one",e=>oe(e)&&["resolve","requestApproval","consumeToken","audit"].every(t=>me(e,t)),void 0,{resolve:{args:e=>de(e,[oe]),result:oe},requestApproval:{args:e=>de(e,[oe]),result:Fo},consumeToken:{args:e=>e.length>=1&&e.length<=2&&re(e[0])&&He(e[1]),result:Fo},audit:{args:e=>de(e,[oe]),result:ho}}),yf=le("browser.automation","service","1.0.0","one",e=>oe(e)&&["list","open","switch","close","snapshot","readText","readHtml","screenshot","navigate","back","forward","reload","click","type","select","scroll","pressKey"].every(t=>me(e,t)),void 0,{list:{args:e=>e.length===0,result:Re},open:{args:e=>de(e,[re]),result:Re},switch:{args:e=>de(e,[re]),result:Re},close:{args:e=>de(e,[re]),result:Re},snapshot:{args:e=>de(e,[re]),result:Re},readText:{args:e=>e.length>=1&&e.length<=2&&re(e[0])&&Ym(e[1]),result:Re},readHtml:{args:e=>de(e,[re]),result:Re},screenshot:{args:e=>de(e,[re]),result:Re},click:{args:e=>de(e,[re,t=>typeof t=="number"]),result:Re},type:{args:e=>e.length>=3&&e.length<=4&&re(e[0])&&typeof e[1]=="number"&&re(e[2])&&(e[3]===void 0||typeof e[3]=="boolean"),result:Re},select:{args:e=>de(e,[re,t=>typeof t=="number",re]),result:Re},scroll:{args:e=>de(e,[re,t=>typeof t=="number",t=>typeof t=="number"]),result:Re},pressKey:{args:e=>de(e,[re,re]),result:Re},navigate:{args:e=>de(e,[re,re]),result:Re},back:{args:e=>de(e,[re]),result:Re},forward:{args:e=>de(e,[re]),result:Re},reload:{args:e=>de(e,[re]),result:Re}}),wf=le("fileTree.contextItem","extension","1.0.0","many",e=>oe(e)&&typeof e.id=="string"&&typeof e.label=="string"&&He(e.labelKey)&&me(e,"run"),e=>[e.id]),vf=le("newTab.entry","extension","1.0.0","many",e=>oe(e)&&typeof e.id=="string"&&typeof e.labelKey=="string"&&me(e,"run"),e=>[e.id]),Ki=le("search.resultAction","extension","1.0.0","many",e=>oe(e)&&typeof e.cardKind=="string"&&me(e,"open"),e=>[e.cardKind]),xf=le("search.resultCard","extension","1.0.0","many",e=>oe(e)&&typeof e.cardKind=="string"&&me(e,"render")&&me(e,"open"),e=>[e.cardKind]),Nn=le("metadataPanel.segment","extension","1.0.0","many",e=>oe(e)&&typeof e.id=="string"&&typeof e.labelKey=="string"&&me(e,"render"),e=>[e.id]),Vi=le("workspace.surface","extension","1.0.0","many",e=>oe(e)&&typeof e.id=="string"&&["left_sidebar","right_sidebar","main_workspace","footer"].includes(String(e.surface))&&me(e,"getSnapshot")&&me(e,"subscribe")&&me(e,"restore"),e=>[e.id]),Tf=le("metadata.plugin","extension","1.0.0","many",e=>oe(e)&&typeof e.id=="string"&&typeof e.labelKey=="string"&&me(e,"facts"),e=>[e.id]),Sf=le("workspace.viewState","extension","1.0.0","many",e=>oe(e)&&typeof e.id=="string"&&["left_sidebar","right_sidebar","main_workspace"].includes(String(e.surface))&&me(e,"capture")&&me(e,"restore")&&me(e,"subscribe"),e=>[e.id]);var Pn=e=>{if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Invalid bookmark data");let t=Object.getPrototypeOf(e);if(t!==null&&(Object.getPrototypeOf(t)!==null||typeof Object.getOwnPropertyDescriptor(t,"constructor")?.value!="function"||Function.prototype.toString.call(Object.getOwnPropertyDescriptor(t,"constructor").value)!=="function Object() { [native code] }"))throw new Error("Invalid bookmark prototype");let r=Object.create(null),n=Reflect.ownKeys(e);if(n.length>32)throw new Error("Invalid bookmark descriptor");for(let i of n){if(typeof i!="string")continue;if(["__proto__","prototype","constructor"].includes(i))throw new Error("Invalid bookmark key");let s=Object.getOwnPropertyDescriptor(e,i);s?.enumerable&&"value"in s&&(r[i]=s.value)}return r},Bi=e=>!!(e&&typeof e=="object"&&!Array.isArray(e)),ol=new Set(["main_workspace","left_sidebar","right_sidebar","footer"]),rl=e=>Bi(e)&&typeof e.surface=="string"&&ol.has(e.surface)&&(e.instanceId===void 0||typeof e.instanceId=="string"&&e.instanceId.length<=512&&!/[\u0000-\u001f]/.test(e.instanceId));function Or(e){let t=Pn(e);if(!rl(t))throw new Error("Invalid bookmark descriptor");let r=Ri({kind:"plugin",pluginId:"provider",surface:t.surface,instanceId:t.instanceId,itemId:t.itemId,state:t.state}),n=Hd({folderPath:"",title:t.title,description:t.description,target:r});if(!n.title||typeof n.description!="string")throw new Error("Bookmark presentation is required");return{surface:r.surface,title:n.title,description:n.description,state:r.state,...r.instanceId===void 0?{}:{instanceId:r.instanceId},...r.itemId===void 0?{}:{itemId:r.itemId}}}function Hi(e){try{let t=Or(e),r=Pn(e);return JSON.stringify(t.state)===JSON.stringify(Cn(r.state))}catch{return!1}}function kf(e){try{let t=Pn(e);if(t.status==="unavailable"||t.status==="invalid")return{status:t.status};if(t.status==="ready")return{status:"ready",bookmark:Or(t.bookmark)}}catch{}return{status:"invalid"}}var Ef=e=>{try{let t=Pn(e);return t.status==="unavailable"||t.status==="invalid"||t.status==="ready"&&Hi(t.bookmark)}catch{return!1}},Cf=e=>Bi(e)&&["restored","missing","unavailable","invalid"].includes(String(e.status)),nl=le("workspace.bookmark","service","1.0.0","many",e=>Bi(e)&&typeof e.id=="string"&&ol.has(String(e.surface))&&vt(e.stateSchema)&&(e.itemStateSchema===void 0||vt(e.itemStateSchema))&&typeof e.capture=="function"&&typeof e.restore=="function",e=>[e.surface],{capture:{args:e=>e.length===1&&rl(e[0]),result:Ef,sanitizeResult:kf},restore:{args:e=>e.length===1&&Hi(e[0]),result:Cf}},e=>({surface:e.surface,stateSchema:e.stateSchema,...e.itemStateSchema?{itemStateSchema:e.itemStateSchema}:{}}));function Wi(e,t,r){if(!vt(r.stateSchema)||r.itemStateSchema!==void 0&&!vt(r.itemStateSchema))throw new Error("Invalid bookmark state schema");let n=!0,i=(c,u,m=!1)=>go(m&&r.itemStateSchema?r.itemStateSchema:r.stateSchema,c,8192)&&(!r.validate||r.validate(c,u)),s=(c,u,m)=>{let h=m?void 0:r.primary?r.primary(c):c.item,y=Cn(h?.state??c.view);if(!i(y,u,!!h))throw new Error("Invalid bookmark state");return Or({...u,title:h?.title??c.title,description:r.description(c,!!h),state:y,...h?{itemId:h.id}:{}})},a={id:t.id,surface:t.surface,stateSchema:r.stateSchema,...r.itemStateSchema?{itemStateSchema:r.itemStateSchema}:{},capture(c){if(!n||c.surface!==t.surface)return{status:"unavailable"};try{return{status:"ready",bookmark:s(t.getSnapshot(c.instanceId),c,!1)}}catch{return{status:"invalid"}}},async restore(c){if(!n||c.surface!==t.surface)return{status:"unavailable"};let u;try{if(u=Or(c),!i(u.state,u,u.itemId!==void 0))return{status:"invalid"}}catch{return{status:"invalid"}}try{return await t.restore(u.state,u.instanceId),{status:n?"restored":"unavailable"}}catch{return{status:"missing"}}}},l=e.interop.services.provide(nl,a),p;try{p=e.interop.extensions.provide(Vi,{...t,getSnapshot(c){let u=t.getSnapshot(c),m={surface:t.surface,...c===void 0?{}:{instanceId:c}},h,y;try{h=s(u,m,!1)}catch{}try{y=s(u,m,!0)}catch{}return{...u,bookmark:h,bookmarkView:y}}})}catch(c){throw n=!1,l(),c}return()=>{n=!1,p(),l()}}var Mr=e=>!!e&&typeof e=="object"&&!Array.isArray(e),sl=e=>typeof e=="string"&&/^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,127}$/.test(e);function il(e){if(!Mr(e)||!sl(e.id)||typeof e.label!="string"||!e.label.trim()||e.label.length>256||e.labelKey!==void 0&&typeof e.labelKey!="string"||!Array.isArray(e.items)||e.items.length>128||!Array.isArray(e.defaultItems)||typeof e.getSnapshot!="function"||typeof e.subscribe!="function"||e.invoke!==void 0&&typeof e.invoke!="function"||e.invokeAutomation!==void 0&&typeof e.invokeAutomation!="function"||e.pluginViews!==void 0&&typeof e.pluginViews!="boolean"||e.fileExtensions!==void 0&&(!Array.isArray(e.fileExtensions)||!e.fileExtensions.every(r=>typeof r=="string"&&/^\.[a-zA-Z0-9][a-zA-Z0-9.+_-]{0,63}$/.test(r))))return!1;let t=new Set;for(let r of e.items){if(!Mr(r)||!sl(r.id)||t.has(r.id)||typeof r.label!="string"||!r.label.trim()||r.label.length>256||r.labelKey!==void 0&&typeof r.labelKey!="string"||r.available!==void 0&&typeof r.available!="boolean"||!["text","badge","button","select","toggle","range","thumbnail"].includes(String(r.kind)))return!1;t.add(r.id)}if(e.automation!==void 0){if(!Mr(e.automation)||Object.keys(e.automation).some(r=>r!=="actions")||!Mr(e.automation.actions)||typeof e.invokeAutomation!="function"||Object.keys(e.automation.actions).length>128)return!1;for(let[r,n]of Object.entries(e.automation.actions))if(!t.has(r)||!Mr(n)||!["button","number","string","boolean"].includes(String(n.type))||Object.keys(n).some(i=>!["type","integer","maxLength"].includes(i))||n.integer!==void 0&&(n.type!=="number"||typeof n.integer!="boolean")||n.maxLength!==void 0&&(n.type!=="string"||!Number.isSafeInteger(n.maxLength)||Number(n.maxLength)<1||Number(n.maxLength)>65536))return!1}return e.defaultItems.every(r=>typeof r=="string"&&t.has(r))&&new Set(e.defaultItems).size===e.defaultItems.length}var qi=le("workspace.details","extension","1.0.0","many",il,e=>[`provider:${e.id}`,...e.items.map(t=>`item:${t.id}`)]);var zw=[xe,`${xe}/**/secrets.json`,".git","node_modules","**/.env","**/.env.*"];var ev=1024*1024;var rv=Object.freeze({activePerBackend:8,retainedPerBackend:32,activePerClient:4,retainedPerClient:16,active:64,retained:256,valueBytes:4190208,retainedBytes:67108864,controlRequests:17,controlTimeoutMs:5e3,pollMs:1e3});var nv=globalThis.Buffer;var If=Object.freeze({schemaBytes:65536,schemaNodes:4096,schemaDepth:32,valueBytes:10*1024*1024,handles:256,pending:32,timeoutMs:2e3});var o,b,Ln=new Map,On;function ye(){return On}function Mn(e,t){let r=Ln.get(e)??new Set;return r.add(t),Ln.set(e,r),()=>{r.delete(t),r.size||Ln.delete(e)}}function al(e){On?.dispose(),b=e,o=e.React;let t=!0,r=new Set;return On={api:e,assertActive:()=>{if(!t)throw new Error("To-Do read scope disposed")},onDispose:n=>(t?r.add(n):n(),()=>{r.delete(n)}),dispose:()=>{if(t){t=!1;for(let n of r)n();r.clear()}}},On.dispose}var Nf=1800;function Uo(e){let t=Ge();o.useEffect(()=>{let r=null,n=null,i=null,s=0,a=()=>{i&&i.classList.remove("todo-reveal-target"),i=null},l=u=>{if(u.mode==="create")return;s=u.nonce,u.mode==="edit"&&(t.clear(),e(u.todoId)),r!==null&&clearTimeout(r);let m=Date.now()+2500,h=()=>{if(r=null,s!==u.nonce)return;let y=[...Ln.get(u.todoId)??[]].find(w=>w.isConnected);if(!y){Date.now()<m?r=setTimeout(h,40):t.get()?.nonce===u.nonce&&t.clear();return}y.scrollIntoView({behavior:"smooth",block:"center"}),n!==null&&clearTimeout(n),a(),y.classList.add("todo-reveal-target"),i=y,n=setTimeout(a,Nf),t.get()?.nonce===u.nonce&&t.clear()};r=setTimeout(h,0)},p=t.subscribe(()=>{let u=t.get();u&&l(u)}),c=t.get();return c&&l(c),()=>{p(),s=0,r!==null&&clearTimeout(r),n!==null&&clearTimeout(n),a()}},[t,e])}function Ge(){return b.runtime.getOrCreate("todo.revealRequest",()=>{let e=0,t=()=>{for(let n of[...r.listeners])n()},r={value:null,listeners:new Set,get:()=>r.value,request:(n,i)=>{e+=1,r.value={todoId:n,mode:i,nonce:e},t()},clear:()=>{r.value&&(r.value=null,t())},subscribe:n=>(r.listeners.add(n),()=>r.listeners.delete(n))};return r})}function dl(){Ge().request("","create"),b.workspace.revealOwnPanel("left_sidebar")}var ll=`
/* \u2500\u2500 Status & view palette \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   Aliases onto the app's default palette, scoped to this plugin's roots \u2014
   never added to the global token set. A status is a semantic scale like a
   traffic light: if it followed the *accent*, In Progress and the selected
   sidebar row would be the same colour and neither would mean anything. It
   does follow the theme, and a user's .valley/design/*.css override, because
   these point at --color-* rather than restating a hex. The mapping is declared
   in statuses.ts / views.ts; this is its CSS mirror. */
.todo-panel,
.todo-page,
.todo-detail-body,
.ctx-menu,
.ctx-popover {
  --todo-st-open: var(--color-gray);
  --todo-st-inprogress: var(--color-primary-blue);
  --todo-st-waiting: var(--color-yellow);
  --todo-st-onhold: var(--color-orange);
  --todo-st-delegated: var(--color-mint);
  --todo-st-deferred: var(--color-violet);
  --todo-st-completed: var(--color-green);
  --todo-st-canceled: var(--color-red);
}

`;var cl=`/* \u2500\u2500 Todo panel (ported from core App.css) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

.todo-panel {
  display: flex;
  flex-direction: column;
  flex: 1;
  width: 100%;
  min-height: 0;
  color: var(--text-color);
}

/* shared small icon button (header + menu trigger) */
.todo-menu-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-tertiary);
  cursor: pointer;
  outline: none;
}

.todo-header-actions .todo-menu-btn svg {
  width: 16px;
  height: 16px;
}

.todo-menu-btn:hover {
  background: var(--hover-bg);
  color: var(--title-color);
}

.todo-menu-btn.active {
  background: var(--hover-bg);
  color: var(--accent-color);
}

.todo-header-actions .todo-menu-btn.active {
  color: var(--title-color);
}

.todo-header-actions .todo-status-menu-btn.active {
  color: var(--accent-color);
}

.todo-sort-menu-btn {
  width: auto;
  gap: 2px;
  padding: 0 5px;
}

.todo-sort-menu-btn svg {
  width: 16px;
  height: 16px;
}

/* A group with todos still in it: refused, but hoverable so the hint reads. */

.todo-header-actions {
  display: flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
  -webkit-app-region: no-drag;
}

/* horizontally scrollable due-date filter chips (mode="all") */

.todo-smart-chip {
  box-sizing: border-box;
  height: 28px;
  padding: 0 10px;
  border: 1px solid var(--border-light);
  border-radius: 999px;
  font-size: var(--small-font-size);
}

/* compact rows \u2014 title + meta only; notes and tags are dropped in the markup */
.todo-row.compact {
  padding-top: 5px;
  padding-bottom: 5px;
}

.todo-row.compact .todo-view-meta {
  margin-top: 2px;
}

/* three-dots dropdown */
.todo-menu-wrap {
  position: relative;
  flex-shrink: 0;
}

/* sort row (shared .flagged-notes-sort), scoped narrower for the todo panel */
.todo-panel .flagged-notes-sort {
  padding-left: var(--space-2);
  padding-right: var(--space-2);
}
/* Calendar-day filter chip: text + a clear (\xD7) icon. */

.todo-list {
  display: flex;
  flex-direction: column;
  flex: 1 1 0;
  min-height: 0;
  overflow-y: auto;
  padding: var(--space-1) 0 64px;
}

.todo-compose {
  display: grid;
  grid-template-columns: 18px minmax(0, 1fr) 22px;
  gap: 4px 8px;
  margin: 8px;
  padding: 10px 10px 8px;
  border: 1px solid var(--border-light);
  border-radius: var(--radius-sm);
  background: var(--body-color);
  min-width: 0;
}
.todo-compose-circle { width: 16px; height: 16px; border: 1.5px solid var(--text-tertiary); border-radius: 50%; margin-top: 5px; }
.todo-compose > input, .todo-compose > textarea, .todo-compose-tags > input {
  min-width: 0; width: 100%; padding: 3px 0; border: 0; outline: none;
  box-shadow: none; background: transparent; color: var(--text-color);
  font: inherit; font-size: var(--small-font-size); line-height: 1.4;
  border-radius: 0;
}
.todo-compose > input:focus, .todo-compose > textarea:focus, .todo-compose-tags > input:focus { outline: none !important; box-shadow: none !important; }
.todo-compose input::placeholder, .todo-compose textarea::placeholder { color: var(--text-tertiary); }
.todo-compose > .todo-compose-title { grid-column: 2; font-size: var(--font-size); }
.todo-compose-cancel { grid-column: 3; grid-row: 1; }
.todo-compose-note, .todo-compose-tags, .todo-compose-schedule, .todo-compose-controls, .todo-compose-location, .todo-compose-attachments, .todo-compose-error { grid-column: 1 / -1; min-width: 0; }
.todo-compose > .todo-compose-note { resize: none; overflow-y: auto; max-height: 100px; }
.todo-compose-tags, .todo-compose-attachments { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; }
.todo-compose-tags > input { flex: 1 1 80px; width: 80px; }
.todo-compose-token { display: inline-flex; align-items: center; gap: 4px; max-width: 100%; min-height: 24px; box-sizing: border-box; padding: 3px 3px 3px 7px; border-radius: var(--radius-sm); background: var(--hover-bg); color: var(--text-secondary); font-size: var(--small-font-size); }
.todo-compose-token > span { min-width: 0; overflow-wrap: anywhere; }
.todo-compose-token > button { display: grid; place-items: center; flex: 0 0 18px; width: 18px; height: 18px; padding: 0; border: 0; border-radius: 3px; color: var(--text-tertiary); background: transparent; cursor: pointer; }
.todo-compose-token > button:hover { background: var(--hover-bg); color: var(--text-color); }
.todo-compose-token svg { width: 12px; height: 12px; flex-shrink: 0; }
.todo-compose-attachment > span { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.todo-compose-schedule { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 116px), 1fr)); gap: 6px; }
.todo-compose-date-field, .todo-compose-time-field { width: 100%; min-width: 0; height: 30px; border: 1px solid var(--border-light); background: transparent; border-radius: var(--radius-sm); box-sizing: border-box; }
.todo-compose-date-field .date-field-input, .todo-compose-time-field .time-field-input { min-width: 0; font-size: var(--small-font-size); }
.todo-compose-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 2px; margin-top: 4px; padding-top: 8px; border-top: 1px solid var(--border-light); }
/* Folded details: each chip shows its value once set and opens its field on click. */
.todo-compose-controls .todo-compose-chip { min-height: 26px; padding: 4px 6px; color: var(--text-tertiary); }
.todo-compose-controls .todo-compose-chip.has-value { color: var(--text-color); }
.todo-compose-controls .todo-compose-chip[aria-pressed='true']:not(.todo-compose-flag) { background: var(--hover-bg); color: var(--text-color); }
.todo-compose-controls .todo-compose-flag[aria-pressed='true'] { color: var(--color-yellow); background: transparent; }
.todo-compose-controls .todo-compose-chip > span { max-width: 110px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.todo-compose-schedule, .todo-compose-location, .todo-compose-attachments { margin-top: 2px; }
.todo-compose-chip, .todo-compose-submit {
  min-height: 28px; padding: 5px 7px; display: inline-flex; gap: 5px; align-items: center; justify-content: center;
  border: 0; border-radius: var(--radius-sm); background: transparent; color: var(--text-secondary);
  font: inherit; font-size: var(--small-font-size); cursor: pointer;
}
.todo-compose-chip:hover { background: var(--hover-bg); }
.todo-compose-chip svg { width: 14px; height: 14px; flex-shrink: 0; }
.todo-compose-chip[aria-pressed='true'] { color: var(--color-yellow); background: var(--hover-bg); }
.todo-compose-submit { margin-left: auto; padding-inline: 12px; background: var(--accent-color); color: var(--accent-button-text); }
.todo-compose button:disabled { opacity: 0.4; cursor: default; }
.todo-compose-error { color: var(--negative-color-highlight); font-size: var(--small-font-size); }
.todo-compose-attachment-picker .resource-picker-field { min-height: 30px; box-sizing: border-box; padding: 0 8px; border: 1px solid var(--border-light); border-radius: var(--radius-sm); background: transparent; gap: 6px; }
.todo-compose-attachment-picker .resource-picker-field input, .todo-compose-attachment-picker .resource-picker-field input:focus { width: 100%; min-width: 0; border: 0 !important; outline: 0 !important; box-shadow: none !important; background: transparent; padding: 4px 0; font: inherit; color: var(--text-color); }
.todo-compose-attachment-picker .resource-picker-field > svg { width: 14px; height: 14px; flex-shrink: 0; }
.todo-active-navigation { padding-bottom: 64px; }

`;var ul=`/* \u2500\u2500 Swipe \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   Right-swipe reveals when (a contextual reschedule tray), left-swipe reveals
   what (Flag \xB7 Details \xB7 Delete). The trays sit *behind* the row and the row
   translates over them, so nothing reflows mid-gesture \u2014 a tray that pushed
   the row would relayout the whole list on every pointer frame.

   Every width here comes from JS (swipeModel.ts) rather than a container query.
   The gesture needs the same numbers for its detents, and a breakpoint written
   in both places is exactly how the old 40px reserve drifted from its CSS twin. */
.todo-swipe {
  position: relative;
  overflow: hidden;
  /* The gesture owns horizontal movement; the list keeps the vertical axis. */
  touch-action: pan-y;
  overscroll-behavior-x: contain;
}

.todo-swipe-surface {
  position: relative;
  z-index: 1;
  background: var(--container-color);
}

/* Only attachment-linked task surfaces become true black in the dark theme.
   The panel canvas, left sidebar, other themes, and main workspace are untouched. */
[data-theme='dark'] .note-tasks-panel .todo-swipe-surface {
  background: #000;
}

/* Only a row that is actually moving gets promoted \u2014 a whole list of permanently
   layered rows costs memory for nothing. There is deliberately no transition on
   the transform: the settle is a JS spring seeded with the release velocity, and
   a CSS transition would make the row lag the pointer mid-drag. */
.todo-swipe.open .todo-swipe-surface {
  will-change: transform;
  box-shadow: 0 0 12px rgba(0, 0, 0, 0.25);
}

.todo-swipe-tray {
  position: absolute;
  top: 0;
  bottom: 0;
  display: flex;
  align-items: stretch;
  gap: 0;
  padding: 0;
  overflow: hidden;
}

.todo-swipe-tray-left { left: 0; }
.todo-swipe-tray-right { right: 0; }

.todo-swipe-tray[aria-hidden='true'] {
  visibility: hidden;
  pointer-events: none;
}

.todo-swipe-action {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  flex: 1 1 0;
  width: auto;
  min-width: 0;
  padding: 0 var(--space-2);
  border: none;
  border-radius: 0;
  background: var(--todo-swipe-bg, var(--container-color-light));
  /* White on every tray but Flag, whose yellow needs the palette's own paired
     foreground \u2014 white on yellow is unreadable at any size. */
  color: var(--todo-swipe-fg, #fff);
  font-family: var(--interface-font);
  font-size: var(--smaller-font-size);
  font-weight: var(--font-medium);
  line-height: 1.1;
  text-align: center;
  cursor: pointer;
  transition:
    flex var(--duration-fast) var(--ease-out),
    padding var(--duration-fast) var(--ease-out),
    opacity var(--duration-fast) var(--ease-out);
}

.todo-swipe-action svg {
  width: 16px;
  height: 16px;
  flex: none;
}

.todo-swipe-action span {
  overflow: hidden;
  white-space: nowrap;
  max-width: 100%;
}

.todo-swipe-action:hover {
  filter: brightness(1.1);
}

/* Labels or icons, decided in swipeModel.ts by measuring the labels themselves.
   A button is only ever wide enough to spell its label in full; when three of
   them will not fit, every button drops to its icon and the name lives on
   title/aria-label \u2014 the same trade the JSON viewer toolbar makes. A clipped
   "This w\u2026" says less than the icon it replaced. */
.todo-swipe-tray.icons .todo-swipe-action { padding: 0; gap: 0; }
.todo-swipe-tray.icons .todo-swipe-action span { display: none; }
.todo-swipe-tray.icons .todo-swipe-action svg { width: 18px; height: 18px; }

/* Past the commit point the outermost action takes the whole row, live, so the
   commitment is visible before the finger lifts \u2014 the part of the iOS gesture
   people actually recognise. At full width there is room for the label even in
   the icon tier, and side by side reads better than stacked in a wide bar. */
.todo-swipe-tray.committed .todo-swipe-action {
  flex: 0 0 0;
  padding: 0;
  opacity: 0;
}

.todo-swipe-tray-left.committed .todo-swipe-action:first-child,
.todo-swipe-tray-right.committed .todo-swipe-action:last-child {
  flex: 1 1 100%;
  flex-direction: row;
  gap: var(--space-2);
  padding: 0 var(--space-3);
  opacity: 1;
}

.todo-swipe-tray-left.committed .todo-swipe-action:first-child span,
.todo-swipe-tray-right.committed .todo-swipe-action:last-child span {
  display: block;
}

/* Stands in for the haptic tick the web has no way to fire. */
.todo-swipe-tray-left.committed .todo-swipe-action:first-child svg,
.todo-swipe-tray-right.committed .todo-swipe-action:last-child svg {
  animation: todo-swipe-pop var(--duration-base) var(--ease-out);
}

@keyframes todo-swipe-pop {
  0% { transform: scale(1); }
  45% { transform: scale(1.18); }
  100% { transform: scale(1); }
}

@media (prefers-reduced-motion: reduce) {
  .todo-swipe-action { transition: none; }
  .todo-swipe-tray-left.committed .todo-swipe-action:first-child svg,
  .todo-swipe-tray-right.committed .todo-swipe-action:last-child svg { animation: none; }
}

/* Reschedule reads as one family in the accent; the trailing actions are
   colour-coded by consequence: yellow flags, grey informs, red destroys. */
.todo-swipe-tomorrow { --todo-swipe-bg: var(--accent-color); }
.todo-swipe-weekend { --todo-swipe-bg: color-mix(in srgb, var(--accent-color) 72%, var(--title-color)); }
.todo-swipe-flag {
  --todo-swipe-bg: var(--color-yellow);
  --todo-swipe-fg: var(--color-yellow-on);
}
.todo-swipe-pick,
.todo-swipe-details { --todo-swipe-bg: color-mix(in srgb, var(--text-secondary) 45%, var(--container-color-light)); }
.todo-swipe-delete { --todo-swipe-bg: var(--negative-color-highlight); }

.todo-list-rows {
  display: flex;
  flex-direction: column;
}

/* A row arrived at from somewhere else \u2014 the Calendar's "Open in To-Do". The
   pulse is what tells you which of forty rows the click meant; without it the
   panel just appears, scrolled, and you have to find the todo yourself. */
@keyframes todo-reveal-pulse {
  0%, 44%, 90%, 100% { background-color: transparent; }
  12%, 32%, 58%, 78% { background-color: color-mix(in srgb, var(--accent-color) 18%, transparent); }
}

.todo-row.todo-reveal-target {
  animation: todo-reveal-pulse 1.8s var(--ease-out);
}

@media (prefers-reduced-motion: reduce) {
  .todo-row.todo-reveal-target {
    animation: none;
    background-color: color-mix(in srgb, var(--accent-color) 18%, transparent);
    outline: 2px solid var(--accent-color);
    outline-offset: -2px;
  }
}

`;var pl=`/* \u2500\u2500 Rows \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   Flat, not cards: a check, a text column, an action cluster. The separator
   is indented to the text column (Reminders/Mail idiom) so the checks read
   as one vertical rail rather than each row as its own box. Per-row borders
   made a dense sidebar look like a stack of receipts. */
.todo-row {
  width: 100%;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: start;
  column-gap: var(--space-2);
  padding: var(--space-2) var(--space-2) var(--space-2) var(--space-3);
  position: relative;
  border: none;
  background: transparent;
  /* The rows used to inherit whatever font the surrounding surface carried,
     which in a note context is the monospace editor stack. */
  font-family: var(--interface-font);
}

/* Full-bleed rule: edge to edge, so the list reads as one column of lines
   rather than a stack of indented fragments. Keyed off the swipe wrapper \u2014
   rows are no longer DOM siblings, each one sits inside its own gesture host. */
.todo-swipe + .todo-swipe .todo-row::before,
.todo-row + .todo-row::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: var(--border-light);
}

.todo-panel .todo-list-rows > .todo-swipe:last-child .todo-row {
  box-shadow: inset 0 -1px 0 var(--border-light);
}

.todo-row:hover, .todo-swipe:has(:hover) .todo-row {
  background: var(--hover-bg);
}

.todo-row-navigable {
  cursor: pointer;
  user-select: none;
}

.todo-row.completed h4,
.todo-row.completed .todo-notes {
  color: var(--text-tertiary);
}

/* \u2500\u2500 The round check \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   A real <input type=checkbox>, painted: it keeps the accessible name, the
   click semantics and the 450 ms press-and-hold status menu that hangs off
   the element. Modelled on the reading view's markdown task checkbox
   (MarkdownTab.css) with a full radius. */
.todo-check-wrap {
  position: relative;
  display: inline-grid;
  width: 18px;
  height: 19px;
}

.todo-check {
  grid-area: 1 / 1;
  appearance: none;
  -webkit-appearance: none;
  box-sizing: border-box;
  width: 18px;
  height: 18px;
  margin: 1px 0 0;
  flex-shrink: 0;
  display: inline-grid;
  place-content: center;
  border: 1.5px solid color-mix(in srgb, var(--text-secondary) 55%, transparent);
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
  transition: border-color var(--duration-fast) var(--ease-out),
              background var(--duration-fast) var(--ease-out);
}

.todo-check:hover:not([aria-disabled='true']) {
  border-color: var(--accent-color);
}

.todo-check:focus-visible {
  outline: 2px solid var(--accent-color);
  outline-offset: 2px;
}

.todo-check:checked {
  border-color: var(--accent-color);
  background: var(--accent-color);
}

/* Completed is the only status the box itself paints \u2014 a filled disc with a
   tick. Every other non-open status hands the square to its glyph (below),
   which is why the box goes transparent rather than picking up a colour of its
   own: two coloured shapes stacked read as an error. */
.todo-check[data-status='completed'] {
  border-color: var(--accent-color);
  background: var(--accent-color);
}

.todo-check[data-status='inprogress'],
.todo-check[data-status='waiting'],
.todo-check[data-status='onhold'],
.todo-check[data-status='delegated'],
.todo-check[data-status='deferred'],
.todo-check[data-status='canceled'] {
  border-color: transparent;
  background: transparent;
}

.todo-check[data-status='completed']::after {
  content: '';
  width: 10px;
  height: 10px;
  background: var(--title-color);
  clip-path: polygon(14% 47%, 5% 58%, 39% 90%, 96% 22%, 85% 12%, 37% 69%);
}

.todo-check:disabled {
  opacity: 0.5;
  cursor: default;
}

.todo-check-glyph {
  grid-area: 1 / 1;
  place-self: center;
  z-index: 1;
  margin-top: 1px;
  pointer-events: none;
  display: grid;
  place-items: center;
  font-size:1.125rem;
  line-height: 0;
}

/* The glyph takes the disc's whole footprint, so the row keeps one 18px rail
   whatever state it is in. */
.todo-check-glyph .todo-status-menu-svg {
  width: 18px;
  height: 18px;
}

.todo-row-main { display: contents; }

.todo-row-main > * {
  grid-column: 2 / -1;
  min-width: 0;
}

.todo-row-main h4 {
  grid-column: 2;
  grid-row: 1;
  margin: 0;
  color: var(--title-color);
  font-family: var(--interface-font);
  font-size: var(--small-font-size);
  font-weight: var(--font-medium);
  line-height: 1.35;
  overflow-wrap: anywhere;
}

.todo-title-md :is(strong, em, code, a, .hashtag) {
  font: inherit;
}

.todo-title-md code {
  padding: 0 3px;
  border-radius: 3px;
  background: var(--surface-color);
}

.todo-title-md a,
.todo-title-md .hashtag {
  color: var(--accent-color);
}

/* Actions sit on the baseline of the title, and only the flag is always on:
   the rest appear on hover so a resting list is just text. */
.todo-row-actions {
  grid-column: 3;
  grid-row: 1;
  display: flex;
  align-items: center;
  gap: 2px;
  margin-top: -1px;
}

.todo-flag-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  padding: 0;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-tertiary);
  font-size:0.9375rem;
  cursor: pointer;
}

.todo-flag-mark {
  color: var(--neutral-color);
  cursor: default;
}

/* A listed plugin item's icon reads as text, not as a flag. */
.todo-flag-mark.todo-source-mark { color: var(--text-color); }

/* priority symbol inline before title text */
.todo-priority-inline {
  font-weight: 700;
  letter-spacing: 0.02em;
}

.todo-priority-low    { color: var(--text-tertiary); }
.todo-priority-medium { color: var(--neutral-color); }
.todo-priority-high   { color: var(--negative-color); }

.todo-notes {
  margin: 2px 0 0;
  color: var(--text-secondary);
  font-family: var(--interface-font);
  font-size: var(--smaller-font-size);
  line-height: 1.4;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.todo-notes :is(p, ul, ol, blockquote, pre) {
  margin-top: 0;
  margin-bottom: 0;
}

.todo-notes ul,
.todo-notes ol {
  padding-left: 18px;
}

.todo-notes li {
  margin: 0;
}

.todo-notes a,
.todo-notes .hashtag {
  color: var(--accent-color);
}

.todo-notes code {
  font-family: var(--mono-font);
  font-size: 0.92em;
  padding: 0 3px;
  border-radius: 3px;
  background: var(--surface-color);
}

.todo-notes .md-task-control { display: inline-flex; vertical-align: middle; }
.todo-notes .md-task-icon { display: none; }
.todo-notes .md-task-checkbox { accent-color: var(--accent-color); cursor: pointer; }
.todo-notes [data-task-strikethrough='true'] > .md-task-text { text-decoration: line-through; }
.todo-notes img { max-width: 100%; max-height: 64px; }

.todo-view-meta {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  row-gap: 4px;
  margin-top: 3px;
}

/* Fixed lines instead of one wrapping run: a wrapped run put the date, the
   group and the status somewhere else in every row. First line: date, time,
   reminder, group. Second: status, priority, place. Third: tags. Each line stays on one
   line; the items that can be long (group, place) give way with an ellipsis. */
.todo-meta-line {
  display: flex;
  align-items: center;
  column-gap: 10px;
  min-width: 0;
  overflow: clip;
  overflow-clip-margin: 3px;
}

.todo-meta-cluster {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  column-gap: 10px;
}

.todo-meta-cluster > .todo-date + .todo-clock-text {
  margin-left: -4px;
}

.todo-meta-ellipsis {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* The group follows the date on the first line and gives way with an ellipsis
   when a time and a reminder crowd it. */
.todo-meta-when > .todo-group-text {
  flex: 0 1 auto;
  min-width: 0;
}

.todo-meta-details > * {
  flex: 0 0 auto;
}

.todo-meta-details > .todo-location-meta {
  flex: 0 1 auto;
  min-width: 0;
}

.todo-meta-tags {
  flex-wrap: wrap;
  column-gap: 4px;
  row-gap: 4px;
  margin-top: 1px;
}

/* One line of plain text. No pills, no chips, no outlined badges: a box inside
   a row competes with the row for structure, and at sidebar width that reads as
   clutter. Each item leads with its own glyph instead \u2014 the icon separates the
   items *and* names what the value is, which an interpunct never did (a bare
   "15:00\u201316:00 \xB7 Moscone Center" left the reader to infer both). */
.todo-date,
.todo-clock-text,
.todo-tag-text,
.todo-group-text,
.todo-priority-text,
.todo-status-text,
.todo-attach-count,
.todo-location-meta,
.todo-meta-glyph {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 0;
  border: none;
  border-radius: 0;
  background: transparent;
  color: var(--text-secondary);
  font-family: var(--interface-font);
  font-size: var(--smaller-font-size);
  line-height: 1.3;
  white-space: nowrap;
}

/* The glyph takes its item's colour \u2014 an overdue date's alarm and a group's
   palette entry carry through to the icon rather than stopping at the words. */
.todo-meta-icon {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
}

.todo-meta-icon svg {
  width: 11px;
  height: 11px;
}

.todo-view-meta .todo-status-menu-svg,
.todo-view-meta .todo-status-menu-dot {
  width: 11px;
  height: 11px;
}

/* A group's mark is its colour, so a plain dot says more than any glyph. */
.todo-group-dot {
  width: 7px;
  height: 7px;
  flex: 0 0 auto;
  border-radius: 50%;
  background: currentColor;
}

.todo-view-meta > .todo-tag-text + .todo-tag-text {
  margin-left: -4px;
}

.todo-status-text {
  font-weight: var(--font-medium);
  text-transform: none;
  letter-spacing: 0;
}

.todo-priority-text {
  font-weight: var(--font-medium);
}

.todo-date {
  gap: 5px;
}

/* A row's date is a button into the Calendar; the search card's is plain text,
   so only the button says so. */
button.todo-date {
  cursor: pointer;
}

button.todo-date:hover .todo-date-day {
  text-decoration: underline;
}

.todo-date-full {
  color: var(--text-tertiary);
}

.todo-date-full::before {
  content: '(';
}

.todo-date-full::after {
  content: ')';
}

/* An overdue date is the one thing in the line that should carry alarm. */
.todo-date.is-overdue {
  color: var(--negative-color);
  font-weight: var(--font-medium);
}

.todo-tag-text {
  color: var(--accent-color);
}

/* The group in a row: its colour, set inline from the group's palette entry, and
   a medium weight so it reads as the row's owner. Still text \u2014 never a chip. */
.todo-group-text {
  font-weight: var(--font-medium);
}

.todo-meta-glyph {
  color: var(--text-tertiary);
}

.todo-meta-glyph svg {
  width: 12px;
  height: 12px;
}

/* Status keeps its colour, but as coloured text \u2014 the outlined uppercase badge
   is gone with every other box in the row. One class per status, shared by the
   meta line, the menu glyphs and the search card. */
.todo-st-open       { color: var(--todo-st-open); }
.todo-st-inprogress { color: var(--todo-st-inprogress); }
.todo-st-waiting    { color: var(--todo-st-waiting); }
.todo-st-onhold     { color: var(--todo-st-onhold); }
.todo-st-delegated  { color: var(--todo-st-delegated); }
.todo-st-deferred   { color: var(--todo-st-deferred); }
.todo-st-completed  { color: var(--todo-st-completed); }
.todo-st-canceled   { color: var(--todo-st-canceled); }

.todo-status-text {
  font-weight: var(--font-medium);
}

.todo-file-list {
  display: flex;
  flex-direction: column;
  grid-column: 2 / -1;
  gap: 4px;
  width: 100%;
  min-width: 0;
  margin-top: 4px;
}

.todo-file-card {
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr);
  align-items: center;
  gap: 7px;
  width: 100%;
  min-width: 0;
  padding: 4px 6px;
  border: 1px solid var(--border-light);
  border-radius: var(--radius-sm);
  background: var(--surface-color);
  color: var(--text-color);
  font-family: var(--interface-font);
  text-align: left;
  cursor: pointer;
}

.todo-file-card:hover {
  background: var(--hover-bg);
}

.todo-file-card-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  color: var(--accent-color);
}

.todo-file-card-icon svg {
  width: 12px;
  height: 12px;
}

.todo-file-card-copy {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 1px;
}

.todo-file-card-name,
.todo-file-card-kind {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  line-height: 1.15;
}

.todo-file-card-name {
  color: var(--title-color);
  font-size: var(--smaller-font-size);
  font-weight: var(--font-medium);
}

.todo-file-card-kind {
  color: var(--text-tertiary);
  font-size:0.625rem;
}

/* The overflow card carries a count rather than a file, so it reads as the
   quieter of the two \u2014 it opens the rest of the list, it is not one of the
   entries. Its chevron points down while there is more to show and flips once
   the list is open, which is also the only affordance saying it is a toggle. */
.todo-file-card-more .todo-file-card-name {
  color: var(--text-secondary);
  font-weight: 400;
}

.todo-file-card-more .todo-file-card-icon {
  color: var(--text-tertiary);
}

.todo-file-card-more svg {
  transition: transform 120ms ease;
}

.todo-file-card-more.open svg {
  transform: rotate(180deg);
}

.todo-menu-action-icon {
  width: 14px;
  height: 14px;
}

.todo-status-menu-dot {
  display: inline-grid;
  place-content: center;
  box-sizing: border-box;
  width: 13px;
  height: 13px;
  border: 1.5px solid currentColor;
  border-radius: 50%;
  color: var(--text-tertiary);
  background: transparent;
}

/* "open" is the only status drawn as a dot; every other one has a glyph, so
   there is no filled-dot variant left to special-case. */

.todo-status-menu-svg {
  width: 13px;
  height: 13px;
  flex: 0 0 auto;
}

`;var ml=`/* Tint the status label by its meaning, off the --todo-st-* scale above rather
   than the semantic tokens \u2014 on those, In Progress took the accent and
   Delegated and Completed collapsed onto one green, so the modal disagreed with
   every dot and badge elsewhere about what a status looks like.
   The hook sits on the wrapping field because the select's own class is shared. */
.todo-detail-field[data-status="inprogress"] .select-field-value { color: var(--todo-st-inprogress); }
.todo-detail-field[data-status="waiting"]    .select-field-value { color: var(--todo-st-waiting); }
.todo-detail-field[data-status="onhold"]     .select-field-value { color: var(--todo-st-onhold); }
.todo-detail-field[data-status="delegated"]  .select-field-value { color: var(--todo-st-delegated); }
.todo-detail-field[data-status="deferred"]   .select-field-value { color: var(--todo-st-deferred); }
.todo-detail-field[data-status="canceled"]   .select-field-value { color: var(--todo-st-canceled); }
.todo-detail-field[data-status="completed"]  .select-field-value { color: var(--todo-st-completed); }

/* "More details" disclosure */

.todo-row textarea {
  width: 100%;
  min-width: 0;
  border: 1px solid var(--border-light);
  border-radius: var(--radius-sm);
  background: var(--container-color);
  color: var(--title-color);
  font: inherit;
  font-size: var(--small-font-size);
  outline: none;
}

.todo-row textarea {
  min-height: 38px;
  padding: var(--space-1) var(--space-2);
  resize: vertical;
  color: var(--text-secondary);
  font-size: var(--smaller-font-size);
}

.todo-row textarea:focus {
  border-color: var(--border-medium);
}

`;var fl=`/* \u2500\u2500 Todo clock badge \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */


.todo-detail-link-input {
  box-sizing: border-box;
  flex: 1;
  padding: var(--space-1) var(--space-2);
  border: 1px solid var(--border-medium);
  border-radius: var(--radius-sm);
  background: var(--body-color);
  color: var(--title-color);
  font-size: var(--small-font-size);
  min-width: 0;
  min-height: var(--control-min-height);
  outline: none;
}
.todo-detail-link-input:focus { border-color: var(--accent-color); }

`;var gl=`/* \u2500\u2500 To-Do page (main_workspace \u2014 Things-style sections) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.todo-page {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  background: var(--surface-color-alt);
  color: var(--text-color);
}
.todo-page-appbar {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  height: var(--app-bar-height);
  box-sizing: border-box;
  flex: 0 0 auto;
  min-width: 0;
  /* No extra gap before the host \u22EF: its slot already carries the button spacing. */
  padding: 0 var(--plugin-actions-offset, 0px) 0 calc(var(--plugin-navigation-offset, 0px) + 10px);
  border-bottom: 1px solid var(--border-light);
  background: var(--surface-color-alt);
}
.todo-page-appbar-spacer { flex: 1 1 auto; min-width: 0; }
.todo-page-appbar-actions {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  margin-left: auto;
  flex-shrink: 0;
}
.todo-page-appbar-btn {
  display: grid;
  place-items: center;
  width: var(--search-field-height, 26px);
  height: var(--search-field-height, 26px);
  padding: 0;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
}
.todo-page-appbar-btn:hover:not(:disabled) {
  background: var(--hover-bg);
  color: var(--text-color);
}
.todo-page-appbar-btn.active {
  background: var(--accent-tint-bg);
  color: var(--title-color);
}
.todo-page-appbar-btn:focus-visible,
.todo-page-date-filter:focus-visible,
.todo-table-sort:focus-visible,
.todo-table-cell-btn:focus-visible,
.todo-table-page-btn:focus-visible,
.todo-table-page-size:focus-visible,
.todo-table-bulk:focus-visible {
  outline: 2px solid var(--accent-color);
  outline-offset: -1px;
}
.todo-page-appbar-btn svg,
.todo-page-appbar-btn .todo-status-menu-svg { width: 16px; height: 16px; }

.todo-page-date-filter {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  flex-shrink: 0;
  height: var(--search-field-height, 26px);
  box-sizing: border-box;
  padding: 0 var(--space-2);
  border: none;
  border-radius: var(--radius-sm);
  background: var(--accent-tint-bg);
  color: var(--title-color);
  font-family: var(--interface-font);
  font-size: var(--smaller-font-size);
  white-space: nowrap;
  cursor: pointer;
}
.todo-page-date-filter svg { width: 13px; height: 13px; }
.todo-table-menu-label {
  padding: 4px var(--space-2);
  color: var(--text-secondary);
  font-size: var(--smaller-font-size);
  font-weight: var(--font-semi-bold);
}

/* \u2500\u2500 Task table \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.todo-table-shell {
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
}
/* Edge to edge: the table is the page, not a card on it. It takes the free
   height so the footer bar stays on the bottom edge however few rows show. */
.todo-table-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
}
.todo-table {
  width: 100%;
  min-width: 420px;
  border-collapse: separate;
  border-spacing: 0;
  table-layout: fixed;
  font-family: var(--interface-font);
  font-size: var(--small-font-size);
}
.todo-table th {
  position: sticky;
  top: 0;
  z-index: 1;
  height: var(--app-bar-height);
  box-sizing: border-box;
  padding: 0 6px;
  border-bottom: 1px solid var(--border-light);
  background: var(--surface-color-alt);
  color: var(--text-secondary);
  font-size: var(--smaller-font-size);
  font-weight: var(--font-medium);
  text-align: left;
  white-space: nowrap;
}
/* A row is exactly 37px, its 1px line included. */
.todo-table td {
  height: 37px;
  box-sizing: border-box;
  padding: 0 6px;
  overflow: hidden;
  border-bottom: 1px solid var(--border-light);
  vertical-align: middle;
  white-space: nowrap;
}
.todo-table th:first-child,
.todo-table td:first-child { padding-left: 10px; }
.todo-table th:last-child,
.todo-table td:last-child { padding-right: 6px; }
.todo-table-row { cursor: default; outline: none; user-select: none; }
.todo-table-row:hover td { background: var(--hover-bg); }
.todo-table-row.selected td { background: var(--accent-tint-bg); }
.todo-table-row:focus-visible td { box-shadow: inset 0 1px 0 var(--accent-color), inset 0 -1px 0 var(--accent-color); }
.todo-table-row.todo-reveal-target td { animation: todo-reveal-pulse 1.8s var(--ease-out); }

.todo-table-select { width: 34px; padding-right: 0 !important; }
.todo-table-note { width: 30%; }
.todo-table-group { width: 124px; }
.todo-table-status { width: 124px; }
.todo-table-priority { width: 100px; }
.todo-table-due { width: 140px; }
.todo-table-location { width: 140px; }
.todo-table-tags { width: 120px; }
.todo-table-actions { width: 52px; text-align: right; }
.todo-table-select .todo-check-wrap { display: grid; height: 18px; }
.todo-table-select .todo-check,
.todo-table-select .todo-check-glyph { margin: 0; }

.todo-table-sort {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  max-width: calc(100% + 12px);
  height: 24px;
  margin-left: -6px;
  padding: 0 6px;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.todo-table-sort > span { overflow: hidden; text-overflow: ellipsis; }
.todo-table-sort:hover { background: var(--hover-bg); color: var(--text-color); }
.todo-table-sort.active { color: var(--title-color); }
.todo-table-sort svg { flex-shrink: 0; width: 12px; height: 12px; }
.todo-table-sort:not(.active) > svg { opacity: 0.35; }
.todo-table-sort:not(.active):hover > svg { opacity: 0.8; }

.todo-table-title-text,
.todo-table-note-text,
.todo-table-group-name {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.todo-table-title-text {
  color: var(--title-color, var(--text-color));
  font-weight: var(--font-medium);
}
.todo-table-note-text {
  color: var(--text-secondary);
  font-size: var(--smaller-font-size);
}
.todo-table-title-text p { display: inline; margin: 0; }
.todo-table-row.completed .todo-table-title-text { color: var(--text-secondary); }
.todo-table-group .todo-group-text { max-width: 100%; }
.todo-table-tags { text-overflow: ellipsis; }
.todo-table .todo-table-tags .todo-table-edit-btn { display: block; line-height: 28px; text-overflow: ellipsis; }
.todo-table-tag {
  margin-right: var(--space-1);
  color: var(--accent-color);
  font-size: var(--smaller-font-size);
}
.todo-table-flag {
  display: inline-grid;
  margin-right: 2px;
  color: var(--color-orange);
  vertical-align: middle;
}
.todo-table-flag svg { width: 13px; height: 13px; }

.todo-table-cell-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: calc(100% + 12px);
  height: 24px;
  margin-left: -6px;
  padding: 0 6px;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-color);
  font-family: inherit;
  font-size: var(--smaller-font-size);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  cursor: pointer;
}
.todo-table-cell-btn > span { overflow: hidden; text-overflow: ellipsis; }
/* Editing an existing row uses the new row's blue, so a row being edited always looks the same. */
.todo-table-row.is-editing td { background: color-mix(in srgb, var(--accent-color) 6%, transparent); }
.todo-table td.is-editing { box-shadow: inset 0 0 0 1px var(--accent-color); border-radius: 0; }
.todo-table-placeholder { display: inline-flex; align-items: center; gap: 6px; min-width: 0; color: var(--text-tertiary); font-size: var(--smaller-font-size); }
.todo-table-placeholder svg { flex: 0 0 auto; width: 13px; height: 13px; }
.todo-table-placeholder > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.todo-table-cell-btn:disabled { cursor: default; opacity: 0.6; }
.todo-table-cell-btn.is-overdue { color: var(--negative-color); }
.todo-table-cell-btn svg,
.todo-table-cell-btn .todo-status-menu-dot { flex-shrink: 0; }
.todo-table-cell-btn svg { width: 13px; height: 13px; }
.todo-table-cell-btn .todo-status-menu-svg,
.todo-table-priority-icon { width: 14px; height: 14px; }
/* Normal priority is the absence of one: nothing at rest, a target on hover. */
.todo-table-cell-btn.muted { color: var(--text-tertiary); opacity: 0; }
.todo-table-row:hover .todo-table-cell-btn.muted,
.todo-table-cell-btn.muted:focus-visible { opacity: 1; }
.todo-table-time { color: var(--text-secondary); }
.todo-table-actions .todo-menu-wrap { display: inline-flex; vertical-align: middle; }
.todo-table-actions .todo-menu-btn { width: 24px; height: 24px; opacity: 0; }
.todo-table-row:hover .todo-menu-btn,
.todo-table-row:focus-within .todo-menu-btn,
.todo-table-actions .todo-menu-btn.active { opacity: 1; }
.todo-table-empty {
  height: 96px !important;
  color: var(--text-tertiary);
  text-align: center;
}

/* The bottom bar mirrors the header grid: 37px content + a 1px line. Plain
   text and ghost icons, like the rest of Valley's bars. */
.todo-table-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  flex: 0 0 auto;
  height: var(--app-bar-height);
  box-sizing: border-box;
  padding: 0 6px 0 10px;
  border-top: 1px solid var(--border-light);
  background: var(--surface-color-alt);
  overflow: hidden;
  white-space: nowrap;
  color: var(--text-secondary);
  font-family: var(--interface-font);
  font-size: var(--smaller-font-size);
}
.todo-table-selection {
  display: flex;
  overflow: hidden;
  text-overflow: ellipsis;
  align-items: center;
  gap: var(--space-1);
  min-width: 0;
}
.todo-table-bulk {
  height: 24px;
  padding: 0 6px;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-color);
  font: inherit;
  cursor: pointer;
}
.todo-table-bulk:hover { background: var(--hover-bg); }
.todo-table-bulk.danger { color: var(--negative-color); }
.todo-table-pagination {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-left: auto;
}
.todo-table-page-size {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  height: 24px;
  box-sizing: border-box;
  padding: 0 var(--space-1) 0 6px;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-color);
  font: inherit;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
}
.todo-table-page-size:hover { background: var(--hover-bg); }
.todo-table-page-size svg { width: 12px; height: 12px; color: var(--text-tertiary); }
.todo-table-page { font-variant-numeric: tabular-nums; }
.todo-table-pager { display: flex; }
.todo-table-page-btn {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
}
.todo-table-page-btn svg { width: 14px; height: 14px; }
.todo-table-page-btn:hover:not(:disabled) { background: var(--hover-bg); color: var(--title-color); }
.todo-table-page-btn:disabled { opacity: 0.4; cursor: default; }

/* \u2500\u2500 The \uFF0B button \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   Anchored to the surface, not the scroller, so it stays put while the list
   moves under it. Above the focus dock, which shares the bottom edge. */
.todo-panel,
.todo-page {
  position: relative;
}

.todo-fab {
  position: absolute;
  right: var(--space-3);
  bottom: var(--space-3);
  z-index: var(--z-fixed);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 50%;
  background: var(--accent-color);
  color: #fff;
  font-size:1.375rem;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.28);
  transition: transform var(--duration-fast) var(--ease-out),
              filter var(--duration-fast) var(--ease-out);
}

.todo-fab:hover:not(:disabled) {
  filter: brightness(1.08);
  transform: translateY(-1px);
}

.todo-fab:active:not(:disabled) {
  transform: translateY(0) scale(0.96);
}

.todo-fab:disabled {
  opacity: 0.5;
  cursor: default;
}

.todo-fab svg {
  width: 22px;
  height: 22px;
  stroke-width: 2.4;
}

@media (prefers-reduced-motion: reduce) {
  .todo-fab { transition: none; }
}

`;var hl=`/* \u2500\u2500 Detail modal body (api.ui.Modal, bodyClassName) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   The host owns the frame, the backdrop, the header and the footer (.modal);
   this only lays out the body. Two columns \u2014 what the todo says on the left,
   what it is on the right \u2014 collapsing to one when the modal is narrow. */
.todo-detail-footer { display: flex; align-items: center; justify-content: flex-end; gap: var(--space-2); width: 100%; }
.todo-detail-footer > button { min-height: 30px; padding: 5px 12px; border: 0; border-radius: var(--radius-sm); font: inherit; font-size: var(--small-font-size); cursor: pointer; }
.todo-detail-footer > .btn-primary { background: var(--accent-color); color: var(--accent-button-text); }

/* Hairline-separated groups, mirroring the settings kit's Section rhythm. */

.todo-detail-field {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  min-height: 26px;
}

/* URL and linked-file controls share the same computed frame dimensions. */
.todo-detail-url {
  flex: 1;
  width: 100%;
}

/* Location: the query field, its two actions, and the geocoder's hits below.
   The hit list is inline rather than a portaled popover on purpose \u2014 it lives
   inside a modal that already scrolls, and an anchored layer would have to
   track that scroll for no gain. */
.todo-location {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.todo-location-row {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-width: 0;
}

.todo-location-hits {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: var(--space-1);
  list-style: none;
  border: 1px solid var(--border-medium);
  border-radius: var(--radius);
  background: var(--container-color);
}

.todo-location-hit {
  display: flex;
  flex-direction: column;
  gap: 1px;
  width: 100%;
  padding: 5px var(--space-2);
  border: none;
  border-radius: var(--radius-sm);
  background: none;
  color: var(--title-color);
  font-family: var(--interface-font);
  font-size: var(--small-font-size);
  text-align: left;
  cursor: pointer;
}

.todo-location-hit:hover,
.todo-location-hit.is-active {
  background: var(--hover-bg);
}
.todo-location-hit-name { display: inline-flex; align-items: center; gap: 6px; min-width: 0; }
.todo-location-hit-name svg { flex: 0 0 auto; width: 12px; height: 12px; color: var(--text-tertiary); }
.todo-location-hit-context { padding-left: 18px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.todo-location-status { padding: 5px var(--space-2); color: var(--text-tertiary); font-size: var(--smaller-font-size); }
.todo-location-field {
  display: flex;
  flex: 1 1 0;
  align-items: center;
  gap: 6px;
  min-width: 0;
  min-height: 30px;
  padding: 0 8px;
  box-sizing: border-box;
  border: 1px solid var(--border-light);
  border-radius: var(--radius-sm);
  background: transparent;
}
.todo-location-field:focus-within { border-color: var(--accent-color); }
.todo-location-field-icon { flex: 0 0 auto; width: 14px; height: 14px; color: var(--text-tertiary); }
.todo-location-field-input,
.todo-location-field-input:focus,
.todo-location-field-input:focus-visible {
  appearance: none;
  flex: 1 1 auto;
  width: 100%;
  min-width: 0;
  padding: 4px 0;
  border: none;
  outline: none;
  box-shadow: none;
  background: transparent;
  color: var(--text-color);
  font: inherit;
  font-size: var(--small-font-size);
}
.todo-location-field-input::placeholder { color: var(--control-placeholder); }

.todo-location-hit-context {
  color: var(--text-tertiary);
  font-size: var(--smaller-font-size);
}

/* The row's inline location, beside the date on the meta line. It shares the
   plain-text reset above \u2014 as a button it otherwise kept the default surface,
   which drew the one chip on a line the whole design says has none. */
.todo-location-meta {
  gap: 3px;
  cursor: pointer;
}

.todo-location-meta:hover {
  text-decoration: underline;
}

.todo-location-meta svg {
  width: 11px;
  height: 11px;
}

/* One row per link: the link itself takes the space, its remove sits at the end
   \u2014 the attachment list's shape, so the two blocks read as one pattern. */

.todo-detail-url-open {
  flex: 1;
  min-width: 0;
  color: var(--accent-color);
  font-size: var(--smaller-font-size);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.todo-detail-add {
  display: flex;
  align-items: center;
  gap: 5px;
  align-self: flex-start;
  padding: 4px 6px;
  margin-left: -6px;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-secondary);
  font: inherit;
  font-size: var(--small-font-size);
  cursor: pointer;
}

.todo-detail-add:hover {
  background: var(--hover-bg);
  color: var(--title-color);
}
.todo-detail-add svg { width: 13px; height: 13px; }
`;var bl=`/* \u2500\u2500 Edit sheet: one column, title, notes, then every property as a chip \u2500\u2500 */
.todo-sheet { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.todo-sheet-head { display: flex; align-items: center; gap: 10px; }
.todo-sheet-status {
  display: inline-grid;
  place-items: center;
  flex: 0 0 auto;
  width: 24px;
  height: 24px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
}
.todo-sheet-status .todo-status-menu-svg, .todo-sheet-status .todo-status-menu-dot { width: 20px; height: 20px; }
.todo-sheet-status:hover { background: var(--hover-bg); }
.todo-sheet-title,
.todo-sheet-title:focus,
.todo-sheet-title:focus-visible {
  flex: 1 1 auto;
  min-width: 0;
  padding: 2px 0;
  border: none;
  outline: none;
  box-shadow: none;
  background: transparent;
  color: var(--title-color);
  font: inherit;
  font-size: 1.15rem;
  font-weight: var(--font-semibold, 600);
}
.todo-sheet-flag {
  display: inline-grid;
  place-items: center;
  flex: 0 0 auto;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-tertiary);
  cursor: pointer;
}
.todo-sheet-flag:hover { background: var(--hover-bg); color: var(--text-color); }
.todo-sheet-flag.on { color: var(--color-orange); }
.todo-sheet-flag svg { width: 15px; height: 15px; }
.todo-sheet-notes,
.todo-sheet-notes:focus,
.todo-sheet-notes:focus-visible {
  field-sizing: content;
  box-sizing: border-box;
  width: 100%;
  min-height: 56px;
  max-height: 260px;
  margin: 0;
  padding: 0 0 0 34px;
  border: none;
  outline: none;
  box-shadow: none;
  background: transparent;
  color: var(--text-color);
  font: inherit;
  font-size: var(--small-font-size);
  line-height: 1.55;
  resize: none;
}
.todo-sheet-notes::placeholder { color: var(--text-tertiary); }
.todo-sheet-chips { display: flex; flex-wrap: wrap; gap: 6px; padding-top: 4px; border-top: 1px solid var(--border-light); padding-top: 12px; }
.todo-sheet-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  height: 28px;
  padding: 0 10px;
  border: none;
  border-radius: 14px;
  background: var(--hover-bg);
  color: var(--text-color);
  font: inherit;
  font-size: var(--smaller-font-size);
  white-space: nowrap;
  cursor: pointer;
}
.todo-sheet-chip:hover { background: var(--active-bg, var(--hover-bg)); color: var(--title-color); }
.todo-sheet-chip > span:last-child { overflow: hidden; text-overflow: ellipsis; }
.todo-sheet-chip svg, .todo-sheet-chip .todo-status-menu-svg { flex: 0 0 auto; width: 14px; height: 14px; }
.todo-sheet-chip.is-empty { background: transparent; color: var(--text-tertiary); box-shadow: inset 0 0 0 1px var(--border-light); }
.todo-sheet-chip.is-empty:hover { color: var(--text-color); background: var(--hover-bg); box-shadow: none; }
.todo-sheet-chip.is-overdue { color: var(--negative-color); }
.todo-sheet-dot { flex: 0 0 auto; width: 8px; height: 8px; border-radius: 50%; background: var(--text-tertiary); }
.todo-tags-input.is-bare { min-height: 0; padding: 0; border: none; background: transparent; }
.todo-sheet-section { display: flex; flex-direction: column; gap: 6px; }
.todo-sheet-adds { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 8px; padding-top: 10px; border-top: 1px solid var(--border-light); }
.todo-sheet-adds .todo-detail-add { margin-left: 0; }
.todo-sheet-activity { margin-left: auto !important; }
.todo-notes.is-plain { white-space: pre-wrap; overflow-wrap: anywhere; }
.todo-sheet-cancel { margin-left: auto; background: transparent !important; color: var(--text-color); box-shadow: inset 0 0 0 1px var(--border-medium); }
.todo-sheet-cancel:hover { background: var(--hover-bg) !important; }
.todo-sheet-muted { margin-left: auto; color: var(--text-tertiary); font-size: var(--smaller-font-size); }
.todo-sheet-delete {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  border: 1px solid color-mix(in srgb, var(--negative-color) 45%, transparent);
  border-radius: var(--radius-sm);
  background: color-mix(in srgb, var(--negative-color) 10%, transparent);
  color: var(--negative-color);
  font: inherit;
  font-size: var(--small-font-size);
  cursor: pointer;
}
.todo-sheet-delete:hover { background: var(--negative-color); border-color: var(--negative-color); color: #fff; }
.todo-sheet-delete svg { width: 14px; height: 14px; }
.todo-file-search { display: flex; flex-direction: column; gap: 4px; }
.todo-file-search-cancel { display: inline-grid; place-items: center; flex: 0 0 auto; width: 22px; height: 22px; padding: 0; border: none; border-radius: var(--radius-sm); background: transparent; color: var(--text-tertiary); cursor: pointer; }
.todo-file-search-cancel:hover { background: var(--hover-bg); color: var(--text-color); }
.todo-file-search-cancel svg { width: 12px; height: 12px; }
.todo-file-search-hits { display: flex; flex-direction: column; margin: 0; padding: 2px; list-style: none; border: 1px solid var(--border-light); border-radius: var(--radius-sm); }
.todo-file-search-hit { display: flex; align-items: center; gap: 8px; width: 100%; padding: 5px 8px; border: none; border-radius: var(--radius-sm); background: none; color: var(--title-color); font: inherit; text-align: left; cursor: pointer; }
.todo-file-search-hit:hover, .todo-file-search-hit.is-active { background: var(--hover-bg); }
.todo-file-search-glyph { flex: 0 0 auto; width: 15px; height: 15px; color: var(--text-tertiary); }
.todo-file-search-text { display: flex; flex-direction: column; min-width: 0; }
.todo-file-search-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: var(--small-font-size); }
.todo-file-search-folder { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--text-tertiary); font-size: var(--smaller-font-size); }
/* Attachments as compact two-column tiles: thumbnail or glyph first, name over kind. */
.todo-sheet-attachments { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 6px; }
.todo-sheet-attachments .todo-attach-open { flex-direction: row-reverse; justify-content: flex-end; gap: 10px; padding: 6px 8px; border-radius: var(--radius); }
.todo-sheet-attachments .todo-attach-thumb { width: 30px; height: 30px; border-radius: 4px; }
.todo-sheet-attachments .todo-attach-name { font-size: var(--small-font-size); }
.todo-sheet-attachments .todo-attach-meta { font-size: var(--smaller-font-size); }
.todo-sheet-attachments > .todo-file-search { grid-column: 1 / -1; }
/* In the tiles the remove button sits inside the tile, at its right, so the sheet never clips it. */
.todo-sheet-attachments .todo-attach-open { padding-right: 34px; }
.todo-sheet-attachments .todo-attach-remove {
  top: 50%;
  right: 6px;
  width: 24px;
  height: 24px;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  transform: translateY(-50%);
}
.todo-sheet-attachments .todo-attach-remove:hover { background: var(--hover-bg); color: var(--negative-color); }
.todo-sheet-attachments .todo-attach-remove svg { width: 12px; height: 12px; }
.todo-sheet .todo-detail-url-card .todo-detail-url-open > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.todo-detail-footer > .todo-sheet-delete { margin-right: auto; }
.todo-detail-footer > .todo-sheet-cancel { margin-left: 0; }
/* Start | End above the calendar panel: each side's day (a tab choosing which day the panel picks) over its time. */
.todo-schedule-ends { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 6px; }
.todo-schedule-ends > [data-plugin-widget] { width: 100% !important; }
.todo-schedule-side { display: flex; align-items: baseline; gap: 6px; min-width: 0; height: 26px; padding: 0 8px; border: none; border-radius: var(--radius-sm); background: transparent; color: var(--text-secondary); font: inherit; text-align: left; cursor: pointer; }
.todo-schedule-side:hover:not(:disabled) { background: var(--hover-bg); }
.todo-schedule-side[aria-selected="true"] { background: var(--accent-tint-bg); color: var(--title-color); }
.todo-schedule-side:disabled { opacity: 0.5; cursor: default; }
.todo-schedule-side-label { align-self: center; font-size: var(--smaller-font-size); color: var(--text-tertiary); }
.todo-schedule-side[aria-selected="true"] .todo-schedule-side-label { color: inherit; }
.todo-schedule-side-day { align-self: center; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: var(--font-medium); }
.todo-cell-editor > [data-plugin-widget] { width: 100% !important; }

/* \u2500\u2500 Attachment cards \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   The one place a box is right: an attachment is a discrete object, not a row
   of text. Generous radius, a raised fill, name over "Kind \xB7 Size", thumbnail
   on the right behind a round disclosure. */
.todo-attach-card {
  position: relative;
  display: flex;
  align-items: stretch;
}

.todo-attach-open {
  display: flex;
  flex: 1;
  min-width: 0;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border: none;
  border-radius: 14px;
  background: var(--surface-color-alt);
  color: var(--text-color);
  font-family: var(--interface-font);
  text-align: left;
  cursor: pointer;
  transition: background var(--duration-fast) var(--ease-out);
}

.todo-attach-open:hover {
  background: var(--hover-bg);
}

.todo-attach-copy {
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
  gap: 3px;
}

.todo-attach-name {
  color: var(--title-color);
  font-size: var(--small-font-size);
  font-weight: var(--font-bold, 700);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.todo-attach-meta {
  color: var(--text-secondary);
  font-size: var(--smaller-font-size);
}

.todo-attach-thumb {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  overflow: hidden;
  border-radius: 4px;
  background: transparent;
  color: var(--text-tertiary);
  font-size:1.125rem;
}

.todo-attach-open:hover .todo-attach-thumb { color: var(--text-secondary); }

.todo-attach-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Revealed on hover so a resting list of attachments is just the cards. */
.todo-attach-remove {
  position: absolute;
  top: -6px;
  right: -6px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border: 1px solid var(--border-medium);
  border-radius: 50%;
  background: var(--container-color);
  color: var(--text-tertiary);
  cursor: pointer;
  opacity: 0;
  transition: opacity var(--duration-fast) var(--ease-out);
}

.todo-attach-card:hover .todo-attach-remove,
.todo-attach-remove:focus-visible {
  opacity: 1;
}

.todo-attach-remove:hover {
  color: var(--negative-color);
  border-color: var(--negative-color);
}

.todo-attach-remove svg {
  width: 12px;
  height: 12px;
}

`;var yl=`/* \u2500\u2500 Sidebar tree \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   The five smart lists, then the groups behind a disclosure. Replaces the
   horizontal chip bar, which asked "which list" and "which due window" as one
   question with one answer and cost up to three wrapped rows of chrome above
   the first todo at 245px. A column has room for counts and cannot wrap.

   Ported from the Contacts panel (contacts/src/styles.ts) \u2014 copied, never
   imported: a plugin may not reach into another plugin, and the two panels
   looking alike is the point. */


.todo-tree {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex-shrink: 0;
  padding: 2px 5px 8px;
}

.todo-smart-strip {
  display: flex;
  flex-direction: row;
  gap: 4px;
  min-width: 0;
  overflow-x: auto;
  overflow-y: hidden;
  padding-bottom: 2px;
  scrollbar-width: none;
}
.todo-smart-strip::-webkit-scrollbar { display: none; }

.todo-active-navigation {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 2px 7px 12px;
}

.todo-smart-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px;
}

.todo-smart-grid .todo-smart-chip {
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr);
  grid-template-rows: 28px auto;
  align-items: center;
  width: 100%;
  height: 70px;
  padding: 8px 9px;
  border: 1px solid var(--border-light);
  border-radius: var(--radius);
  background: var(--surface-color-alt);
}

.todo-smart-grid .todo-tree-icon {
  grid-column: 1;
  grid-row: 1;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--todo-chip-color, var(--text-tertiary));
  color: var(--todo-chip-on, var(--title-color));
}

.todo-smart-grid .todo-tree-icon svg { width: 16px; height: 16px; }

.todo-smart-grid .todo-tree-count {
  grid-column: 2;
  grid-row: 1;
  justify-self: end;
  color: var(--text-secondary);
  font-size: 1.25rem;
  font-weight: var(--font-semi-bold);
}

.todo-smart-grid .todo-tree-label {
  grid-column: 1 / -1;
  grid-row: 2;
  color: inherit;
  font-size: var(--normal-font-size);
  font-weight: var(--font-semi-bold);
  line-height: 1.15;
}

.todo-navigation-groups {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 18px;
}

.todo-navigation-groups-title {
  padding: 0 7px 6px;
  color: var(--text-tertiary);
  font-size: var(--small-font-size);
  font-weight: var(--font-semi-bold);
}

.todo-navigation-groups .todo-tree-row {
  min-height: 34px;
  padding-inline: 7px;
}

.todo-tree-row {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  padding: 5px;
  border: none;
  border-radius: var(--radius-sm);
  background: none;
  color: var(--text-secondary);
  font-family: var(--interface-font);
  font-size: var(--small-font-size);
  text-align: left;
  cursor: pointer;
}

/* Both chip strips take the pill geometry of .todo-due-chip, so a selectable
   tag reads the same everywhere in this plugin. */
.todo-smart-chip,
.todo-smart-chip .todo-tree-label {
  flex: 0 1 auto;
  max-width: none;
}
.todo-smart-chip {
  width: auto;
  flex: 0 0 auto;
  background: var(--surface-color-alt);
  font-weight: var(--font-regular);
  line-height: 1;
}

/* Each smart list carries its own colour as --todo-chip-color, set inline from
   SMART_LISTS. Idle only tints the icon; selected fills the pill, which is what
   makes five lists distinguishable at a glance instead of five identical blue
   chips. --todo-chip-on is the palette's paired foreground: Flagged is yellow
   and All is grey, and one fixed text colour cannot stay legible on both. */
.todo-smart-strip .todo-smart-chip .todo-tree-icon {
  color: var(--todo-chip-color, var(--text-tertiary));
}

.todo-tree-row:hover {
  background: var(--hover-bg);
  color: var(--text-color);
}

/* Declared after :hover on purpose \u2014 the selected list keeps its tint while
   the pointer is over it, rather than reverting to grey. */
.todo-tree-row.active {
  background: var(--accent-tint-bg);
  color: var(--title-color);
}
.todo-tree-row.active .todo-tree-count { color: var(--title-color); }

.todo-smart-chip.active {
  background: var(--todo-chip-color, var(--accent-color));
  border-color: var(--todo-chip-color, var(--accent-color));
  color: var(--todo-chip-on, var(--title-color));
  font-weight: var(--font-regular);
}

.todo-calendar-selection-chip {
  max-width: 100%;
}

.todo-chip-clear {
  display: grid;
  place-items: center;
  width: 12px;
  height: 12px;
  flex: 0 0 12px;
}

.todo-chip-clear svg {
  width: 12px;
  height: 12px;
}

.todo-smart-chip.active .todo-tree-icon,
.todo-smart-chip.active .todo-tree-count {
  color: inherit;
}

.todo-smart-grid .todo-smart-chip.active .todo-tree-icon {
  background: var(--todo-chip-on, var(--title-color));
  color: var(--todo-chip-color, var(--accent-color));
}

.todo-tree-row:focus-visible {
  outline: 2px solid var(--accent-color);
  outline-offset: -2px;
}

.todo-tree-icon {
  display: grid;
  place-items: center;
  width: 15px;
  height: 15px;
  flex-shrink: 0;
  font-size:0.9375rem;
  line-height: 0;
  color: var(--text-tertiary);
}

.todo-tree-row.active .todo-tree-icon {
  color: inherit;
}

.todo-tree-dot {
  width: 8px;
  height: 8px;
  margin: 0 3px;
  border-radius: 50%;
  flex-shrink: 0;
}

.todo-tree-label {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}

.todo-tree-count {
  color: var(--text-tertiary);
  font-size: var(--smaller-font-size);
  font-variant-numeric: tabular-nums;
}

.todo-tree-row.active .todo-tree-count {
  color: inherit;
}


/* A subgroup sits indented under its group, in My Lists and the group filter. */
.todo-tree-row.todo-subgroup .todo-tree-dot,
.todo-group-filter-row.todo-subgroup .todo-tree-dot {
  margin-left: 14px;
}

/* A row of the sidebar's Groups list. The row is its own drag handle. Every row
   keeps a slot for the fold chevron at its left, inside the row and its hover,
   so the dots of groups with and without subgroups line up; a subgroup sits one
   step further in. The insertion line is the shared one, centred in the 2px row
   gap and indented when the group lands as a subgroup. */
.todo-group-nav-row {
  position: relative;
}
.todo-navigation-groups .todo-group-nav-row .todo-tree-row {
  padding-left: 24px;
}
.todo-group-toggle {
  position: absolute;
  top: 50%;
  left: 4px;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  padding: 0;
  border: none;
  border-radius: var(--radius-sm);
  background: none;
  color: var(--text-tertiary);
  transform: translateY(-50%);
  cursor: pointer;
}
/* The chevron lies over the row, so hovering it lights the whole row like the rest of it. */
.todo-group-toggle:hover { color: var(--title-color); }
.todo-group-nav-row:has(.todo-group-toggle:hover) > .todo-tree-row:not(.active) {
  background: var(--hover-bg);
  color: var(--text-color);
}
.todo-group-toggle svg { width: 14px; height: 14px; }
/* The title with expand all / collapse all at the far end, like the Files header. */
.todo-navigation-groups-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-height: var(--shell-control-toolbar);
  padding: 0 2px 4px 7px;
}
.todo-navigation-groups-head .todo-navigation-groups-title {
  padding: 0;
}
.todo-group-nav-row.drop-before::before,
.todo-group-nav-row.drop-after::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  z-index: 2;
  height: var(--drop-knob);
  margin: 0;
  background: var(--drop-indicator-fill);
  pointer-events: none;
}
.todo-group-nav-row.drop-before::before { top: -1px; transform: translateY(-50%); }
.todo-group-nav-row.drop-after::before { bottom: -1px; transform: translateY(50%); }
.todo-group-nav-row.drop-nested::before { left: 38px; }
/* The section titles' tools (28 Nov): the fold chevron, then expand all / collapse all. */
.todo-navigation-groups-tools {
  display: inline-flex;
  align-items: center;
  gap: 2px;
}
.todo-navigation-groups-title svg {
  width: 12px;
  height: 12px;
  margin-right: 5px;
  vertical-align: -1px;
}
/* The Plugins section: a provider row ends in its eye, after the count. */
.todo-navigation-plugins .todo-group-nav-row .todo-tree-row {
  padding-right: 32px;
}
.todo-source-eye {
  position: absolute;
  top: 50%;
  right: 6px;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: none;
  border-radius: var(--radius-sm);
  background: none;
  color: var(--text-tertiary);
  transform: translateY(-50%);
  cursor: pointer;
}
.todo-source-eye:hover { color: var(--title-color); }
.todo-source-eye svg { width: 14px; height: 14px; }
.todo-group-nav-row.is-hidden-source > .todo-tree-row { opacity: 0.55; }
`;var wl=`/* \u2500\u2500 Filter surfaces \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

.todo-date-breakdown-select { width: 150px; }

.todo-filter-popover {
  width: var(--todo-filter-width, 264px);
  padding: calc(var(--space-3) / 2);
}

.todo-sort-popover {
  width: var(--todo-sort-width, 240px);
  padding: calc(var(--space-3) / 2);
}

.todo-sort-options {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-1);
}

.todo-sort-option {
  display: flex;
  align-items: center;
  gap: var(--space-button);
  min-width: 0;
  min-height: var(--menu-item-height);
  padding: 0 var(--space-2);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-sm);
  background: var(--surface-color-alt);
  color: var(--text-secondary);
  font: inherit;
  font-size: var(--small-font-size);
  cursor: pointer;
}

.todo-sort-option:hover {
  background: var(--hover-bg);
  color: var(--text-color);
}

.todo-sort-option.active {
  border-color: var(--border-medium);
  background: var(--hover-bg);
  color: var(--title-color);
}

.todo-sort-option svg {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

.todo-sort-directions {
  display: flex;
  gap: var(--space-1);
}

.todo-sort-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  color: var(--text-color);
  font-size: var(--small-font-size);
}

.todo-sort-direction {
  display: grid;
  place-items: center;
  width: var(--menu-item-height);
  height: var(--menu-item-height);
  padding: 0;
  border: 1px solid var(--border-light);
  border-radius: var(--radius-sm);
  background: var(--surface-color-alt);
  color: var(--text-secondary);
  cursor: pointer;
}

.todo-sort-direction:hover,
.todo-sort-direction.active {
  border-color: var(--border-medium);
  background: var(--hover-bg);
  color: var(--title-color);
}

.todo-sort-direction svg {
  width: 14px;
  height: 14px;
}

.todo-completed-choices {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-1);
  width: 100%;
}

.todo-completed-row {
  display: flex;
  align-items: stretch;
  flex-direction: column;
  gap: var(--space-1);
  min-height: 30px;
  color: var(--text-color);
  font-size: var(--small-font-size);
}

.todo-completed-choice {
  min-width: 0;
  min-height: var(--menu-item-height);
  padding: var(--space-1) var(--space-2);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-sm);
  background: var(--surface-color-alt);
  color: var(--text-secondary);
  font: inherit;
  font-size: var(--small-font-size);
  white-space: nowrap;
  cursor: pointer;
}

.todo-completed-choice:hover,
.todo-completed-choice.active {
  border-color: var(--border-medium);
  background: var(--hover-bg);
  color: var(--title-color);
}

.todo-filter-popover-body {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.todo-filter-divider {
  height: 1px;
  background: var(--border-light);
}

.todo-status-filter-popover {
  width: 224px;
  padding: calc(var(--space-3) / 2);
}

.todo-status-filter-menu {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.todo-status-filter-option {
  display: grid;
  grid-template-columns: 16px minmax(0, 1fr) 14px;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-height: 30px;
  padding: 0 8px 0 6px;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-color);
  font: inherit;
  font-size: var(--small-font-size);
  text-align: left;
  cursor: pointer;
}

.todo-status-filter-option.all { grid-template-columns: minmax(0, 1fr) 14px; }
.todo-status-filter-option:hover { background: var(--hover-bg); }
.todo-status-filter-option:focus-visible { outline: none; background: var(--hover-bg); }
/* The icon leads at the edge; the tick sits at the end of the row. */
.todo-status-filter-check { order: 99; justify-self: end; color: var(--accent-color); font-weight: var(--font-semi-bold); }
.todo-status-filter-glyph { display: grid; place-items: center; }
.todo-status-filter-glyph svg { width: 14px; height: 14px; }


/* \u2500\u2500 Tasks in this note (right sidebar) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   A separate surface from the todo list: these rows describe lines in a file,
   so they carry no due date, no priority and no \u24D8 \u2014 there is nothing to edit
   here that the editor does not do better. */

.note-tasks-count {
  font-size: var(--smaller-font-size);
  font-variant-numeric: tabular-nums;
}

.note-task-row {
  cursor: default;
}

.note-task-row:hover {
  background: transparent;
}

/* Header group filter. The popover remains open while rows toggle so
   several groups can be selected in one visit. */
.todo-groups-popover {
  width: min(244px, calc(100vw - 16px));
  padding: calc(var(--space-3) / 2);
  border-color: var(--border-light);
  border-radius: var(--radius-sm);
  background: var(--container-color);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.2);
}
.todo-group-filter-popover { display: flex; flex-direction: column; }
.todo-group-filter-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 28px;
  padding: 0 var(--space-2) var(--space-1);
  border-bottom: 1px solid var(--border-light);
  color: var(--text-secondary);
  font-size: var(--small-font-size);
}
.todo-group-filter-title {
  padding: 2px 4px;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--accent-color);
  font: inherit;
  font-weight: var(--font-semi-bold);
  cursor: pointer;
}
.todo-group-filter-title:hover { background: var(--hover-bg); }
.todo-group-filter-all {
  padding: 2px 4px;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-tertiary);
  font: inherit;
  font-size: var(--smaller-font-size);
  cursor: pointer;
}
.todo-group-filter-all:hover { background: var(--hover-bg); color: var(--title-color); }
.todo-group-filter-list {
  display: flex;
  flex-direction: column;
  padding-top: var(--space-1);
  overflow-y: auto;
}
.todo-group-filter-row {
  display: flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  min-height: 28px;
  padding: 0 var(--space-2);
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-color);
  font: inherit;
  font-size: var(--small-font-size);
  text-align: left;
  cursor: pointer;
}
.todo-group-filter-row:hover { background: var(--hover-bg); color: var(--text-color); }
.todo-group-filter-row.active {
  border-radius: 0;
  background: var(--hover-bg);
  color: var(--title-color);
}
.todo-group-filter-row.active.selection-run-start {
  border-top-left-radius: var(--radius-sm);
  border-top-right-radius: var(--radius-sm);
}
.todo-group-filter-row.active.selection-run-end {
  border-bottom-right-radius: var(--radius-sm);
  border-bottom-left-radius: var(--radius-sm);
}
.todo-group-filter-row.active:hover {
  background: color-mix(in srgb, var(--title-color) 14%, transparent);
}
.todo-group-filter-row.active:has(+ .todo-group-filter-row:hover),
.todo-group-filter-row:hover:has(+ .todo-group-filter-row.active) {
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}
.todo-group-filter-row.active + .todo-group-filter-row:hover,
.todo-group-filter-row:hover + .todo-group-filter-row.active {
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}
.todo-group-filter-check {
  display: grid;
  place-items: center;
  width: 14px;
  height: 14px;
  flex: 0 0 14px;
  color: var(--accent-color);
  font-size: 0.75rem;
  font-weight: var(--font-semi-bold);
}
.todo-group-filter-row .todo-tree-count { color: var(--text-tertiary); }
.todo-group-filter-row .todo-tree-dot.no-group { background: var(--text-tertiary); }

/* The Groups tab of the right sidebar fills the panel; its ScrollPanel scrolls the list. */
.todo-properties-frame { display: flex; flex-direction: column; flex: 1; height: 100%; min-height: 0; min-width: 0; }
.todo-status-groups {
  border-bottom: 1px solid var(--border-light);
}
/* A subgroup sits one step in under its group. */
.todo-status-subgroup .todo-status-group-header {
  padding-left: calc(var(--space-3) + 14px);
}
.todo-status-group + .todo-status-group {
  border-top: 1px solid var(--border-light);
}
.todo-status-group-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  width: 100%;
  min-height: 32px;
  padding: 4px var(--space-3);
  border: none;
  background: transparent;
  color: var(--text-secondary);
  font: inherit;
  font-size: var(--smaller-font-size);
  text-align: left;
  cursor: pointer;
}
.todo-status-group-header:hover {
  background: var(--hover-bg);
  color: var(--text-color);
}
.todo-status-group-name,
.todo-status-group-meta {
  display: flex;
  align-items: center;
}
.todo-status-group-name {
  min-width: 0;
}
.todo-status-group-meta {
  gap: var(--space-1);
  flex: 0 0 auto;
  color: var(--text-color);
  font-variant-numeric: tabular-nums;
}
.todo-status-group-meta svg {
  width: 13px;
  height: 13px;
  color: var(--text-tertiary);
  transform: rotate(-90deg);
  transition: transform 0.12s ease;
}
.todo-status-group.expanded .todo-status-group-meta svg {
  transform: none;
}
.todo-group-status-breakdown {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 1px var(--space-3) 8px;
}
.todo-group-status-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-2);
  min-width: 0;
  color: var(--text-tertiary);
  font-size: var(--smaller-font-size);
}
.todo-group-status-row > span:first-child {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.todo-group-status-row > span:last-child {
  color: var(--text-secondary);
  font-variant-numeric: tabular-nums;
}

/* Date organization shared by both narrow panels. */
.todo-panel-date-sections {
  display: flex;
  flex-direction: column;
}
.todo-list:has(> .todo-panel-date-sections) { padding-top: 0; }
.todo-panel-date-section { min-width: 0; }
.todo-panel-date-head {
  position: sticky;
  top: 0;
  z-index: 5;
  padding: 6px 10px 5px;
  border-top: 1px solid var(--border-light);
  border-bottom: 1px solid var(--border-light);
  background: var(--body-color);
  color: var(--text-tertiary);
  font-size: var(--smaller-font-size);
  font-weight: var(--font-semi-bold);
  letter-spacing: 0.03em;
  text-transform: uppercase;
}
.todo-panel-date-section:first-child .todo-panel-date-head { border-top: none; }

/* Distinct compact URL cards: smaller than attachments, but equally tangible. */
.todo-detail-url-card {
  position: relative;
  display: flex;
  align-items: center;
  min-width: 0;
  min-height: 34px;
  border-radius: var(--radius-sm);
  background: var(--surface-color-alt);
}
.todo-detail-url-card:hover { background: var(--hover-bg); }
.todo-detail-url-open {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  flex: 1;
  min-width: 0;
  padding: 7px 32px 7px 9px;
  border: none;
  background: transparent;
  color: var(--accent-color);
  font: inherit;
  font-size: var(--small-font-size);
  text-align: left;
  cursor: pointer;
}
.todo-detail-url-open svg { width: 14px; height: 14px; flex-shrink: 0; color: var(--text-tertiary); }
.todo-detail-url-open span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.todo-detail-url-remove {
  position: absolute;
  right: 6px;
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  padding: 0;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-tertiary);
  cursor: pointer;
}
.todo-detail-url-remove:hover { background: var(--container-color); color: var(--negative-color); }
.todo-detail-url-remove svg { width: 12px; height: 12px; }

.todo-activity-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin: 0;
  padding: 0;
  list-style: none;
}
.todo-activity-list li { display: flex; flex-direction: column; gap: 2px; color: var(--text-color); font-size: var(--small-font-size); }
.todo-activity-list time { color: var(--text-tertiary); font-size: var(--smaller-font-size); }

.todo-detail-footer { display:flex; gap:var(--space-2); margin-top:var(--space-3); }
`;var vl=`/* \u2500\u2500 Settings: one bordered list per section, rows split by hairlines \u2500\u2500\u2500\u2500\u2500
   Replaces the stack of individually boxed rows and the Show/Hide drop zones:
   a switch says "shown" more plainly than which box a row sits in. */
.todo-settings-desc {
  margin: 0 0 var(--space-2);
  color: var(--text-secondary);
  font-size: var(--small-font-size);
  line-height: 1.45;
}
.todo-settings-list {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--border-light);
  border-radius: var(--radius);
  background: var(--container-color);
  overflow: visible;
}
.todo-settings-item {
  position: relative;
  display: grid;
  grid-template-columns: 24px 24px minmax(0, 1fr) auto auto;
  align-items: center;
  column-gap: var(--space-2);
  min-height: 40px;
  padding: 4px var(--space-2) 4px 4px;
  font-size: var(--small-font-size);
}
.todo-settings-item + .todo-settings-item { border-top: 1px solid var(--border-light); }
.todo-status-settings .todo-settings-item {
  grid-template-columns: 24px 30px minmax(0, 1fr) 30px 34px 30px 40px 30px;
}
.todo-settings-icon-btn { display: inline-grid; place-items: center; width: 28px; height: 28px; padding: 0; border: none; border-radius: var(--radius-sm); background: transparent; cursor: pointer; }
.todo-settings-icon-btn:hover { background: var(--hover-bg); }
.todo-settings-icon-btn .todo-status-menu-svg, .todo-settings-icon-btn .todo-status-menu-dot { width: 16px; height: 16px; }
.todo-status-asset { display: inline-grid; width: 1em; height: 1em; }
.todo-status-asset > svg { width: 100%; height: 100%; }
.todo-icon-picker { display: flex; flex-direction: column; gap: 8px; padding: 4px; }
.todo-icon-picker-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(34px, 1fr)); gap: 4px; max-height: 220px; overflow: auto; }
.todo-icon-picker-item { display: inline-grid; place-items: center; height: 34px; padding: 0; border: none; border-radius: var(--radius-sm); background: transparent; color: var(--text-color); cursor: pointer; }
.todo-icon-picker-item:hover { background: var(--hover-bg); }
.todo-icon-picker-item.is-active { background: var(--accent-tint-bg); color: var(--title-color); }
.todo-icon-picker-svg { display: inline-grid; width: 18px; height: 18px; }
.todo-icon-picker-svg > svg { width: 100%; height: 100%; }
.todo-icon-picker-hint { margin: 0; color: var(--text-tertiary); font-size: var(--smaller-font-size); line-height: 1.4; overflow-wrap: anywhere; }
.todo-status-restore { margin-top: 6px; }
.todo-settings-name-field { min-width: 0; }
.todo-settings-text { box-sizing: border-box; width: 100%; min-width: 0; }
.todo-settings-head-glyph { display: inline-grid; place-items: center; }
.todo-settings-head-glyph svg { width: 14px; height: 14px; }
/* Same pressed look as the Markdown task strikethrough toggles. */
.todo-settings-strike[aria-pressed='true'] { background: var(--accent-tint-bg); color: var(--title-color); }
.todo-settings-strike[aria-pressed='false'] { color: var(--text-tertiary); }
.todo-settings-strike svg { width: 15px; height: 15px; }
.todo-smart-list-settings .todo-settings-item {
  grid-template-columns: 24px 24px minmax(0, 1fr) 34px 104px 40px;
}
.todo-settings-head {
  min-height: 30px;
  color: var(--text-tertiary);
  font-size: var(--smaller-font-size);
  font-weight: var(--font-medium);
}
.todo-settings-head > span:nth-child(n + 5) { justify-self: center; }
.todo-smart-list-settings .todo-settings-head > span:nth-child(n + 4) { justify-self: center; }
.todo-settings-item.is-off .todo-settings-glyph,
.todo-settings-item.is-off .todo-settings-chip { opacity: 0.45; }
/* A switched-off status keeps its name readable, so only the add row's field looks empty. */
.todo-settings-item.is-off .todo-settings-name input { color: var(--text-secondary); }
.todo-settings-handle {
  display: grid;
  place-items: center;
  width: 24px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-tertiary);
}
button.todo-settings-handle { cursor: grab; }
button.todo-settings-handle:hover { background: var(--hover-bg); color: var(--text-color); }
button.todo-settings-handle:active { cursor: grabbing; }
[data-reorder-active="true"] > .todo-settings-handle { outline: none; }
.todo-settings-handle svg { width: 15px; height: 15px; }
.todo-settings-glyph { display: grid; place-items: center; width: 22px; height: 22px; }
.todo-settings-glyph svg { width: 16px; height: 16px; }
.todo-settings-chip {
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
}
.todo-settings-chip svg { width: 13px; height: 13px; }
.todo-settings-name {
  min-width: 0;
  overflow: hidden;
  color: var(--text-color);
  text-overflow: ellipsis;
  white-space: nowrap;
}
.todo-settings-text-select { width: 104px; min-width: 0; }
.todo-settings-item > :nth-child(n + 5) { justify-self: center; }
.todo-smart-list-settings .todo-settings-item > :nth-child(n + 4) { justify-self: center; }
.todo-settings-item.drop-before::before,
.todo-settings-item.drop-after::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  z-index: 2;
  height: var(--drop-knob);
  margin: 0;
  background: var(--drop-indicator-fill);
  pointer-events: none;
}
.todo-settings-item.drop-before::before { top: 0; transform: translateY(-50%); }
.todo-settings-item.drop-after::before { bottom: 0; transform: translateY(50%); }
@container (max-width: 560px) {
  .todo-status-settings .todo-settings-item { grid-template-columns: 24px 30px minmax(0, 1fr) 30px 34px 30px 40px 30px; }
}
.todo-reminder-mode { width: 100%; }
.todo-reminder-time { box-sizing: border-box; width: 96px; font-variant-numeric: tabular-nums; text-align: center; }
.todo-reminder-time.invalid { border-color: var(--negative-color); }
.todo-reminder-note { color: var(--text-secondary); font-size: var(--smaller-font-size); }
.todo-reminder-note.is-error { color: var(--negative-color); }

/* The reorder hook's announcement is for screen readers only. */
.settings-visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

/* Settings \u2192 To-Do \u2192 Plugins (29 Nov), like Calendar's Plugins page: a bordered description, then the plugin cards. */
.todo-plugins-intro {
  margin: var(--space-3) 0;
  padding: var(--space-3);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-sm);
  background: var(--container-color-alt);
  color: var(--text-secondary);
  font-size: var(--smaller-font-size);
  line-height: 1.5;
}
.todo-plugins-intro p { margin: 0; }
.todo-plugins-settings .settings-plugin-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
`;var xl=`/* \u2500\u2500 Status badge \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.todo-status-pill {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  height: 18px;
  padding: 0 7px;
  overflow: hidden;
  border-radius: 999px;
  font-family: var(--interface-font);
  font-size: var(--smaller-font-size);
  font-weight: var(--font-medium);
  line-height: 18px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.todo-view-meta .todo-status-pill { height: 16px; padding: 0 6px; line-height: 16px; }
/* Rendered Markdown carries its own line breaks; pre-wrap turned the
   newlines between its blocks into empty lines. */
.todo-notes.is-rendered { white-space: normal; }
.todo-notes.is-rendered > :is(p, ul, ol, blockquote, pre) + :is(p, ul, ol, blockquote, pre) { margin-top: 2px; }
/* Tags are the one bubble in a row: each is a button that searches for itself. */
.todo-row .todo-tag-text {
  height: 18px;
  padding: 0 7px;
  border-radius: 9px;
  background: var(--surface-color-alt);
  color: var(--text-secondary);
  font-weight: var(--font-regular);
  cursor: pointer;
}
.todo-row .todo-tag-text:hover { color: var(--title-color); }
.todo-row .todo-tag-text:focus-visible { outline: 1px solid var(--accent-color); outline-offset: 1px; }
.todo-row .todo-tag-more { color: var(--text-tertiary); font-size: var(--smaller-font-size); }
.todo-row .todo-notes { -webkit-line-clamp: 2; margin-top: 3px; }
.todo-row .todo-view-meta { margin-top: 5px; }
.todo-row .todo-row-actions .todo-menu-btn { opacity: 0; transition: opacity var(--duration-fast) var(--ease-out); }
/* The cluster is one title line tall and its 28px buttons overhang it evenly,
   so a one-line title sits as close to its details as a wrapped one. */
.todo-row .todo-row-actions { display: grid; grid-template-rows: minmax(0, 1fr); height: calc(var(--small-font-size) * 1.35); margin-top: 0; margin-right: -4px; }
.todo-row .todo-row-actions > * { grid-area: 1 / 1; justify-self: end; align-self: center; }
.todo-row .todo-row-actions .todo-flag-mark { width: 28px; height: 28px; justify-content: center; transition: opacity var(--duration-fast) var(--ease-out); }
.todo-row:hover .todo-row-actions .todo-flag-mark,
.todo-row:focus-within .todo-row-actions .todo-flag-mark,
.todo-row .todo-row-actions:has(.todo-menu-btn.active) .todo-flag-mark { opacity: 0; }
.todo-row:hover .todo-row-actions .todo-menu-btn,
.todo-row:focus-within .todo-row-actions .todo-menu-btn,
.todo-row .todo-row-actions .todo-menu-btn.active { opacity: 1; }
.todo-view-meta > .todo-tag-text + .todo-tag-text { margin-left: 0; }


.todo-smart-grid .todo-smart-chip { height: 62px; padding: 7px 9px; }
.todo-smart-grid .todo-smart-chip:not(.active):hover { background: var(--hover-bg); }
.todo-smart-grid .todo-smart-chip.active .todo-tree-icon {
  background: var(--todo-chip-on, var(--title-color));
  color: var(--todo-chip-color, var(--accent-color));
}
.todo-smart-grid .todo-smart-chip.active .todo-tree-count { color: inherit; }

`;var Tl=`/* \u2500\u2500 Main table \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.todo-table-scroll { display: flex; flex-direction: column; }
.todo-table-scroll > .todo-table { flex: 0 0 auto; }
.todo-table-empty-state {
  display: grid;
  flex: 1 1 auto;
  place-items: center;
  min-height: 120px;
  padding: var(--space-4);
  color: var(--text-tertiary);
  font-size: var(--small-font-size);
}
.todo-table-status-filter {
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  margin-left: -2px;
  padding: 0;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-tertiary);
  cursor: pointer;
}
.todo-table-status-filter:hover { background: var(--hover-bg); color: var(--text-color); }
.todo-table-status-filter.active { background: var(--accent-tint-bg); color: var(--title-color); }
.todo-table-status-filter svg { width: 16px; height: 16px; }

/* The empty row + adds at the top of the table: type a task or paste several lines. */
/* It is the one tinted row until it is left: leaving saves it as a task, or drops it without a title. */
.todo-table-new-row td { background: color-mix(in srgb, var(--accent-color) 6%, transparent); }
.todo-table-new-circle {
  display: block;
  box-sizing: border-box;
  width: 18px;
  height: 18px;
  border: 1.5px dashed color-mix(in srgb, var(--text-secondary) 55%, transparent);
  border-radius: 50%;
}
.todo-table-new-input {
  width: 100%;
  height: 26px;
  padding: 0;
  border: none;
  outline: none;
  box-shadow: none;
  background: transparent;
  color: var(--title-color);
  font: inherit;
  font-size: var(--small-font-size);
}
.todo-table-new-input:focus,
.todo-table-new-input:focus-visible { border: none; outline: none; box-shadow: none; }
.todo-table-new-input::placeholder { color: var(--text-tertiary); }
.todo-table-new-hint { color: var(--text-tertiary); font-size: var(--smaller-font-size); }
.todo-table-new-row .todo-table-cell-btn.muted,
.todo-table-new-row .todo-table-flag-btn:not(.on) { opacity: 1; }
.todo-table-new-status { display: inline-grid; place-items: center; width: 22px; height: 22px; padding: 0; border: none; border-radius: 50%; background: transparent; cursor: pointer; }
.todo-table-new-status:hover:not(:disabled) .todo-table-new-circle { border-color: var(--text-secondary); }

/* Headers drag to reorder: the drop lands on the shared insertion line. */
.todo-table th[draggable='true'] { cursor: grab; }
.todo-table th[draggable='true']:active { cursor: grabbing; }
.todo-table th.col-drop-before::after,
.todo-table th.col-drop-after::after {
  content: '';
  position: absolute;
  top: 7px;
  bottom: 7px;
  z-index: 5;
  width: 2px;
  border-radius: 2px;
  background: var(--accent-color);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent-color) 22%, transparent);
  pointer-events: none;
}
.todo-table th.col-drop-before::after { left: -1px; }
.todo-table th.col-drop-after::after { right: -1px; }
/* The column being dragged fades, header and cells, so the gap reads clearly. */
.todo-table[data-dragging-col='title'] .todo-table-title,
.todo-table[data-dragging-col='note'] .todo-table-note,
.todo-table[data-dragging-col='group'] .todo-table-group,
.todo-table[data-dragging-col='status'] .todo-table-status,
.todo-table[data-dragging-col='priority'] .todo-table-priority,
.todo-table[data-dragging-col='due'] .todo-table-due,
.todo-table[data-dragging-col='flagged'] .todo-table-flagged,
.todo-table[data-dragging-col='location'] .todo-table-location,
.todo-table[data-dragging-col='tags'] .todo-table-tags {
  opacity: 0.35;
  transition: opacity var(--duration-fast) var(--ease-out);
}
.todo-table th.is-dragging { opacity: 0.35; }
/* The chip that follows the pointer while a header is dragged. */
.todo-col-drag-chip {
  position: fixed;
  top: -200px;
  left: -200px;
  display: inline-flex;
  align-items: center;
  height: 26px;
  padding: 0 12px;
  border: 1px solid var(--border-medium);
  border-radius: 8px;
  background: var(--surface-color-alt);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.28);
  color: var(--title-color);
  font-family: var(--interface-font);
  font-size: var(--small-font-size);
  font-weight: var(--font-medium);
  white-space: nowrap;
  pointer-events: none;
}
.todo-column-option.is-locked .todo-column-toggle { cursor: default; color: var(--text-secondary); }

/* Column splits: invisible until hovered, then a thin line; drag to resize. */
.todo-col-resize {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 4;
  width: 7px;
  cursor: col-resize;
  touch-action: none;
}
.todo-col-resize::after {
  content: '';
  position: absolute;
  top: 8px;
  right: 0;
  bottom: 8px;
  width: 1px;
  background: var(--accent-color);
  opacity: 0;
  transition: opacity var(--duration-fast) var(--ease-out);
}
.todo-col-resize:hover::after,
.todo-col-resize.is-dragging::after { opacity: 1; }
.todo-table th { overflow: visible; }

/* Priority and column menus size to their rows instead of the wide status menu. */
.todo-status-filter-popover.todo-compact-popover { width: max-content; min-width: 150px; max-width: 220px; }

/* Status filter quick picks: one segmented row above the list. */
.todo-status-quick {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2px;
  padding: 2px;
  border-radius: var(--radius-sm);
  background: var(--hover-bg);
}
.todo-status-quick-btn {
  min-width: 0;
  height: calc(var(--menu-item-height) - 4px);
  padding: 0 var(--space-2);
  overflow: hidden;
  border: none;
  border-radius: calc(var(--radius-sm) - 1px);
  background: transparent;
  color: var(--text-secondary);
  font: inherit;
  font-size: var(--small-font-size);
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
}
.todo-status-quick-btn:hover { color: var(--text-color); }
.todo-status-quick-btn.active { background: var(--accent-tint-bg); color: var(--title-color); }
.todo-status-quick-btn:focus-visible { outline: none; color: var(--text-color); }

/* Column picker: grip, check, name; the shared insertion line between rows. */
.todo-column-option {
  position: relative;
  display: grid;
  grid-template-columns: 22px minmax(0, 1fr);
  align-items: center;
  min-height: var(--menu-item-height);
  border-radius: var(--radius-sm);
}
.todo-column-option.locked {
  grid-template-columns: 22px minmax(0, 1fr) 14px;
  gap: var(--space-button);
  padding-right: var(--space-2);
  color: var(--text-secondary);
  font-size: var(--small-font-size);
}
.todo-column-option:not(.locked):hover { background: var(--hover-bg); }
.todo-column-option.is-dragging { opacity: 0.45; }
.todo-column-grip {
  display: grid;
  place-items: center;
  width: 22px;
  height: 100%;
  color: var(--text-tertiary);
  cursor: grab;
}
.todo-column-grip.is-static { cursor: default; }
.todo-column-grip:active { cursor: grabbing; }
.todo-column-grip svg { width: 14px; height: 14px; }
.todo-column-grip:focus-visible { outline: none; color: var(--text-color); }
.todo-column-toggle {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 14px;
  align-items: center;
  gap: var(--space-button);
  min-width: 0;
  min-height: var(--menu-item-height);
  padding: 0 8px 0 0;
  border: none;
  background: transparent;
  color: var(--text-color);
  font: inherit;
  font-size: var(--small-font-size);
  text-align: left;
  cursor: pointer;
}
.todo-column-toggle:focus-visible { outline: none; }
.todo-column-option.locked { padding-right: 8px; }
.todo-column-option.drop-before::before,
.todo-column-option.drop-after::before {
  content: '';
  position: absolute;
  left: 4px;
  right: 4px;
  z-index: 2;
  height: var(--drop-knob);
  margin: 0;
  background: var(--drop-indicator-fill);
  pointer-events: none;
}
.todo-column-option.drop-before::before { top: 0; transform: translateY(-50%); }
.todo-column-option.drop-after::before { bottom: 0; transform: translateY(50%); }

/* Search: an icon until wanted, then a plain field in the title's place. */
.todo-page-search {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: var(--space-1);
  min-width: 0;
  height: var(--search-field-height, 26px);
}
.todo-page-search-icon { flex: 0 0 auto; width: 15px; height: 15px; color: var(--text-tertiary); }
.todo-page-search-input {
  flex: 1 1 auto;
  min-width: 0;
  height: 100%;
  padding: 0;
  border: none;
  outline: none;
  box-shadow: none;
  background: transparent;
  color: var(--text-color);
  font: inherit;
  font-size: var(--small-font-size);
}
.todo-page-search-input:focus,
.todo-page-search-input:focus-visible { border: none; outline: none; box-shadow: none; }
/* Focus after a click or a closed popover is a soft fill, never a blue ring. */
.todo-table-sort:focus-visible,
.todo-page-appbar-btn:focus-visible,
.todo-table-status-filter:focus-visible {
  outline: none;
  background: var(--hover-bg);
}
.todo-table-shell { container-type: inline-size; }
.todo-table th {
  position: sticky;
  top: 0;
  z-index: 3;
  background: var(--pane-bg, var(--body-color));
}
.todo-table-note-text { color: var(--text-tertiary); }
.todo-table-section td {
  box-sizing: border-box;
  height: 37px;
  padding-top: 0;
  padding-bottom: 0;
  border-bottom: 1px solid var(--border-light);
  background: var(--surface-color-alt);
  vertical-align: middle;
}
.todo-table-section td.todo-table-select { position: relative; overflow: visible; }
.todo-table-section-text {
  position: absolute;
  top: 50%;
  left: 10px;
  z-index: 1;
  display: inline-flex;
  align-items: baseline;
  transform: translateY(-50%);
  white-space: nowrap;
}
.todo-table-section-label {
  color: var(--text-secondary);
  font-size: var(--smaller-font-size);
  font-weight: var(--font-semi-bold);
  letter-spacing: 0.03em;
  text-transform: uppercase;
}
.todo-table-section-overdue .todo-table-section-label { color: var(--negative-color); }
.todo-table-section-count {
  margin-left: 8px;
  color: var(--text-tertiary);
  font-size: var(--smaller-font-size);
  font-variant-numeric: tabular-nums;
}
.todo-table-group-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 100%;
  height: 20px;
  padding: 0 8px 0 7px;
  overflow: hidden;
  border-radius: 999px;
  background: color-mix(in srgb, var(--todo-group-color) 16%, transparent);
  color: var(--todo-group-color);
  font-size: var(--smaller-font-size);
  font-weight: var(--font-medium);
  white-space: nowrap;
}
/* The main group a subgroup sits under: same pill, quieter. */
.todo-table-group-parent { opacity: 0.7; }
.todo-table-status .todo-table-cell-btn { padding-left: 2px; }
.todo-table-status .todo-table-cell-btn:hover:not(:disabled) { background: transparent; }
.todo-table-status .todo-table-cell-btn:hover:not(:disabled) .todo-status-pill { filter: brightness(1.08); }
.todo-table-due .todo-table-cell-btn.is-overdue { font-weight: var(--font-medium); }
.todo-table-row.completed .todo-table-note-text,
.todo-table-row.completed .todo-table-group-pill,
.todo-table-row.completed .todo-status-pill { opacity: 0.6; }
/* Fixed widths; the title takes the rest. A narrow pane scrolls sideways
   (the table carries a min-width) instead of squeezing the title away. */
.todo-table .todo-table-note { width: 22%; }
.todo-table .todo-table-group { width: 132px; }
.todo-table .todo-table-status { width: 112px; }
.todo-table .todo-table-priority { width: var(--todo-priority-width, 104px); }
.todo-table .todo-table-due { width: var(--todo-due-width, 156px); }
.todo-table-due-text { min-width: 40px; min-height: 24px; }
/* Every cell is a button into its editor, drawn exactly like the plain cell it replaces. */
.todo-table .todo-table-edit-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  height: 28px;
  margin: 0;
  padding: 0;
  overflow: hidden;
  border: none;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  color: inherit;
  font: inherit;
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
}
.todo-table .todo-table-edit-btn:focus-visible { outline: none; }
.todo-table .todo-table-edit-btn:disabled { cursor: default; }
.todo-table .todo-table-title-btn { color: var(--title-color); }
.todo-table-title-input { height: 28px; }
.todo-cell-editor { display: flex; flex-direction: column; gap: var(--space-2); padding: 2px; }
/* Tags: one field, chips flowing inline before the text input, like the composer. */
.todo-tags-input {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  min-height: 32px;
  padding: 4px 6px;
  box-sizing: border-box;
  border: 1px solid var(--control-border);
  border-radius: var(--control-radius);
  background: var(--control-bg);
  cursor: text;
}
.todo-tags-input:focus-within { border-color: var(--accent-color); }
.todo-tags-chip {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  max-width: 100%;
  height: 22px;
  padding: 0 2px 0 7px;
  box-sizing: border-box;
  border-radius: 11px;
  background: var(--hover-bg);
  color: var(--accent-color);
  font-size: var(--smaller-font-size);
  white-space: nowrap;
}
.todo-tags-chip > span { overflow: hidden; text-overflow: ellipsis; }
.todo-tags-chip-remove {
  display: inline-grid;
  place-items: center;
  flex: 0 0 auto;
  width: 16px;
  height: 16px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: var(--text-tertiary);
  cursor: pointer;
}
.todo-tags-chip-remove:hover { color: var(--text-color); }
.todo-tags-chip-remove:focus-visible { outline: none; color: var(--text-color); background: var(--hover-bg); }
.todo-tags-chip-remove svg { width: 10px; height: 10px; }
.todo-tags-field {
  appearance: none;
  flex: 1 1 80px;
  min-width: 80px;
  height: 22px;
  padding: 0 2px;
  border: none;
  outline: none;
  background: transparent;
  box-shadow: none;
  color: var(--text-color);
  font: inherit;
  font-size: var(--smaller-font-size);
}
.todo-tags-field::placeholder { color: var(--control-placeholder); }
.todo-tags-input .todo-tags-field:focus,
.todo-tags-input .todo-tags-field:focus-visible { border: none; outline: none; box-shadow: none; background: transparent; }
.todo-cell-notes {
  box-sizing: border-box;
  width: 100%;
  min-height: 140px;
  padding: 8px;
  resize: vertical;
  border: 1px solid var(--border-light);
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-color);
  font: inherit;
  font-size: var(--small-font-size);
  line-height: 1.45;
}
.todo-cell-notes:focus { outline: none; border-color: var(--border-medium); }
.todo-table-done-count { color: var(--text-tertiary); }
.todo-table-done-count::before { content: '\xB7'; margin-right: 8px; color: var(--text-tertiary); }
.todo-table .todo-table-flagged { width: var(--todo-flagged-width, 92px); }
.todo-table-flag-btn {
  display: inline-grid;
  place-items: center;
  width: 24px;
  height: 24px;
  margin-left: -5px;
  padding: 0;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-tertiary);
  cursor: pointer;
}
.todo-table-flag-btn svg { width: 14px; height: 14px; }
.todo-table-flag-btn:not(.on) { opacity: 0; }
.todo-table-row:hover .todo-table-flag-btn,
.todo-table-flag-btn:focus-visible { opacity: 1; }
.todo-table-flag-btn:hover:not(:disabled) { background: var(--hover-bg); color: var(--text-color); }
.todo-table-flag-btn.on { color: var(--neutral-color); }
.todo-table-flag-btn:focus-visible { outline: none; background: var(--hover-bg); }
.todo-table .todo-table-location { width: 140px; }
.todo-table .todo-table-tags { width: 140px; }
/* The trailing column holds only the flag of a row whose Flagged column is hidden. It scrolls with the table and has
   no surface of its own, so it never covers the last column and takes the row's hover, selection and editing colour. */
.todo-table .todo-table-actions { width: 24px; }

`;var Sl=`
.todo-task-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-3);
  user-select: text;
}
.todo-task-title {
  margin: 0;
  color: var(--title-color, var(--text-color));
  font-size: 1.25rem;
  font-weight: var(--font-bold, 700);
  line-height: 1.25;
  overflow-wrap: anywhere;
}
.todo-task-title.is-struck { color: var(--text-secondary); text-decoration: line-through; }
/* Status, priority, flag and group in one wrapping row under the title. */
.todo-task-facts { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; min-width: 0; font-size: var(--smaller-font-size); }
.todo-task-fact { display: inline-flex; align-items: center; gap: 4px; color: var(--text-secondary); white-space: nowrap; }
.todo-task-fact svg { width: 14px; height: 14px; }
.todo-task-flag { color: var(--color-orange); }
.todo-task-flag svg { fill: currentColor; }
.todo-task-facts .todo-table-group-pill { max-width: 100%; }
.todo-task-tags { display: flex; flex-wrap: wrap; gap: 4px 8px; }
.todo-task-tag { color: var(--accent-color); font-size: var(--smaller-font-size); }
.todo-task-note {
  margin: 0;
  color: var(--text-color);
  font-size: var(--small-font-size);
  line-height: 1.5;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.todo-task-line {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  color: var(--text-secondary);
  font-size: var(--small-font-size);
  line-height: 18px;
}
.todo-task-line svg { flex: 0 0 auto; width: 14px; height: 14px; margin-top: 2px; }
.todo-task-line span { min-width: 0; overflow-wrap: anywhere; }
.todo-task-line.is-overdue { color: var(--negative-color); }
.todo-task-map {
  position: relative;
  display: block;
  width: 100%;
  height: 180px;
  padding: 0;
  overflow: hidden;
  border: 1px solid var(--border-light);
  border-radius: 6px;
  background: var(--hover-bg);
  cursor: grab;
  touch-action: none;
  user-select: none;
}
.todo-task-map.is-dragging { cursor: grabbing; }
.todo-task-map-tile { position: absolute; width: 256px; height: 256px; max-width: none; pointer-events: none; user-select: none; }
/* The one map has light tiles: in Dark they are turned dark, hues kept. */
.todo-task-map.is-dark .todo-task-map-tile { filter: invert(1) hue-rotate(180deg) brightness(0.85) contrast(0.9) saturate(0.6); }
.todo-task-map-pin {
  position: absolute;
  display: block;
  width: 26px;
  height: 26px;
  /* The pin's tip, not its middle, marks the place. */
  transform: translate(-50%, -100%);
  color: var(--accent-color);
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.45));
}
.todo-task-map-pin svg { display: block; width: 26px; height: 26px; fill: currentColor; stroke: #fff; stroke-width: 1.5; }
.todo-task-map-pin svg circle { fill: #fff; stroke: none; }
/* + and \u2212 sit on the map, top right, one pill. */
.todo-task-map-zoom {
  position: absolute;
  top: 6px;
  right: 6px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--border-light);
  border-radius: 6px;
  background: var(--pane-bg);
}
.todo-task-map-zoom-btn {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: none;
  background: transparent;
  color: var(--text-color);
  cursor: pointer;
}
.todo-task-map-zoom-btn + .todo-task-map-zoom-btn { border-top: 1px solid var(--border-light); }
.todo-task-map-zoom-btn:hover:not(:disabled) { background: var(--hover-bg); }
.todo-task-map-zoom-btn:disabled { opacity: 0.4; cursor: default; }
.todo-task-map-zoom-btn svg { width: 14px; height: 14px; }
/* The address and each link are lines that open what they name. */
.todo-task-link {
  align-self: flex-start;
  max-width: 100%;
  padding: 0;
  border: none;
  background: transparent;
  color: var(--accent-color);
  font: inherit;
  font-size: var(--small-font-size);
  text-align: left;
  cursor: pointer;
}
.todo-task-link:hover span { text-decoration: underline; }
.todo-task-map-credit {
  position: absolute;
  right: 0;
  bottom: 0;
  padding: 1px 5px;
  border-top-left-radius: 4px;
  background: color-mix(in srgb, var(--pane-bg, #fff) 78%, transparent);
  color: var(--text-secondary);
  font-size: calc(var(--smaller-font-size) * 0.85);
  line-height: 1.4;
}
`;var Lf=ll+cl+ul+pl+ml+fl+gl+hl+bl+yl+`

`+wl+vl+xl+Tl+Sl,Yi="notes-todo-styles";function kl(){let e=document.getElementById(Yi);return e||(e=document.createElement("style"),e.id=Yi,document.head.appendChild(e)),e.textContent=Lf,()=>{document.getElementById(Yi)===e&&e.remove()}}var ne="#12120f",ue="#ffffff",Zi=[{id:"green",family:"semantic",labelKey:"color.green",light:"#549c83",dark:"#549c83",onLight:ne,onDark:ne},{id:"red",family:"semantic",labelKey:"color.red",light:"#d33542",dark:"#d33542",onLight:ue,onDark:ue},{id:"amber",family:"semantic",labelKey:"color.amber",light:"#ff9f0a",dark:"#ff9f0a",onLight:ne,onDark:ne},{id:"blue",family:"semantic",labelKey:"color.blue",light:"#0075b2",dark:"#90cfff",onLight:ue,onDark:ne},{id:"yellow",family:"semantic",labelKey:"color.yellow",light:"#ad8500",dark:"#e6c45c",onLight:ne,onDark:ne},{id:"orange",family:"semantic",labelKey:"color.orange",light:"#bf5200",dark:"#fc8c50",onLight:ue,onDark:ne},{id:"purple",family:"semantic",labelKey:"color.purple",light:"#8149c0",dark:"#c095fc",onLight:ue,onDark:ne},{id:"pink",family:"semantic",labelKey:"color.pink",light:"#c52f9a",dark:"#da3aaa",onLight:ue,onDark:ne},{id:"brown",family:"semantic",labelKey:"color.brown",light:"#78490b",dark:"#c7925c",onLight:ue,onDark:ne},{id:"black",family:"semantic",labelKey:"color.black",light:"#0d0d0f",dark:"#3a3a3c",onLight:ue,onDark:ue},{id:"white",family:"semantic",labelKey:"color.white",light:"#fbfbfd",dark:"#f4f4f6",onLight:ne,onDark:ne},{id:"gray",family:"semantic",labelKey:"color.gray",light:"#717881",dark:"#c3cbd5",onLight:ue,onDark:ne},{id:"violet",family:"semantic",labelKey:"color.violet",light:"#873aa6",dark:"#c17fde",onLight:ue,onDark:ne},{id:"cyan",family:"semantic",labelKey:"color.cyan",light:"#008e9b",dark:"#68dfed",onLight:ne,onDark:ne},{id:"magenta",family:"semantic",labelKey:"color.magenta",light:"#b02184",dark:"#ec7bc0",onLight:ue,onDark:ne},{id:"indigo",family:"semantic",labelKey:"color.indigo",light:"#5140b4",dark:"#9b97f7",onLight:ue,onDark:ne},{id:"muted-green",family:"muted",labelKey:"color.mutedGreen",light:"#325c4c",dark:"#99ccaa",onLight:ue,onDark:ne},{id:"muted-red",family:"muted",labelKey:"color.mutedRed",light:"#9f5c54",dark:"#e4a197",onLight:ue,onDark:ne},{id:"muted-gold",family:"muted",labelKey:"color.mutedGold",light:"#918349",dark:"#ddce93",onLight:ne,onDark:ne},{id:"muted-blue",family:"muted",labelKey:"color.mutedBlue",light:"#5a7ea3",dark:"#84acd6",onLight:ne,onDark:ne},{id:"muted-violet",family:"muted",labelKey:"color.mutedViolet",light:"#826299",dark:"#c7aade",onLight:ue,onDark:ne},{id:"primary-blue",family:"accent",labelKey:"color.primaryBlue",light:"#2a66db",dark:"#90b7ff",onLight:ue,onDark:ne},{id:"teal",family:"accent",labelKey:"color.teal",light:"#007066",dark:"#5dcdbf",onLight:ue,onDark:ne},{id:"gold",family:"accent",labelKey:"color.gold",light:"#866200",dark:"#d8b262",onLight:ue,onDark:ne},{id:"rose",family:"accent",labelKey:"color.rose",light:"#861a50",dark:"#dd7aa1",onLight:ue,onDark:ne},{id:"maroon",family:"categorical",labelKey:"color.maroon",light:"#75061c",dark:"#e66d71",onLight:ue,onDark:ne},{id:"coral",family:"categorical",labelKey:"color.coral",light:"#d6673f",dark:"#ffad90",onLight:ne,onDark:ne},{id:"sand",family:"categorical",labelKey:"color.sand",light:"#a8885e",dark:"#f2d6b1",onLight:ne,onDark:ne},{id:"olive",family:"categorical",labelKey:"color.olive",light:"#636d11",dark:"#b0be60",onLight:ue,onDark:ne},{id:"lime",family:"categorical",labelKey:"color.lime",light:"#5b9a25",dark:"#a8eb7a",onLight:ne,onDark:ne},{id:"forest",family:"categorical",labelKey:"color.forest",light:"#215e29",dark:"#6caa71",onLight:ue,onDark:ne},{id:"mint",family:"categorical",labelKey:"color.mint",light:"#00856d",dark:"#a4f0dc",onLight:ue,onDark:ne},{id:"sky",family:"categorical",labelKey:"color.sky",light:"#3397c7",dark:"#aae0ff",onLight:ne,onDark:ne},{id:"navy",family:"categorical",labelKey:"color.navy",light:"#223f94",dark:"#6f92e5",onLight:ue,onDark:ne},{id:"plum",family:"categorical",labelKey:"color.plum",light:"#a552a3",dark:"#f1a6ee",onLight:ue,onDark:ne},{id:"slate",family:"categorical",labelKey:"color.slate",light:"#50627a",dark:"#aab9cc",onLight:ue,onDark:ne}],Of=["semantic","muted","accent","categorical"];var Ex=new Map(Zi.map(e=>[e.id,e])),Mf={semantic:"Semantic",muted:"Muted",accent:"Accent & brand",categorical:"Categorical"},_f=new Map(Zi.map(e=>[e.id,e.labelKey.replace(/^color\./,"").replace(/([A-Z])/g," $1").replace(/^./,t=>t.toUpperCase())])),Gf=/^[a-z][a-z0-9-]{0,47}$/,zf={version:4,families:Of.map(e=>({id:e,name:Mf[e]})),colors:Zi.map(e=>({id:e.id,familyId:e.family,name:_f.get(e.id)??e.id,light:e.light,dark:e.dark})),archived:[]},Rf=e=>({version:4,families:e.families.map(t=>({...t})),colors:e.colors.map(t=>({...t})),archived:e.archived.map(t=>({...t}))});var Ff=Rf(zf);function Ji(){return Ff}var Xi=["primary-blue","yellow","green","violet","orange","mint","rose","cyan","lime","brown","gold","blue","magenta","olive","navy","gray","teal","indigo","coral","sky","purple","forest","plum","sand","slate","pink","red"],_n="palette:",$f=/^#[0-9a-f]{6}$/i;function Gn(e){return e.startsWith(_n)&&Gf.test(e.slice(_n.length))}function ge(e){return`${_n}${e}`}function _r(e){return Gn(e)?e.slice(_n.length):void 0}function El(e){if(typeof e!="string")return;let t=e.trim();return Gn(t)?t:$f.test(t)?t.toLowerCase():void 0}function Se(e){let t=_r(e);return t?`var(--color-${t})`:e}function Bt(e){let t=_r(e);return t?`var(--color-${t}-on)`:"var(--title-color)"}function Qi(e){let t=new Set(e.map(r=>_r(r)??r.toLowerCase()));return ge(Xi.find(r=>!t.has(r))??Xi[0])}function Cl(e){let t=0;for(let n=0;n<e.length;n+=1)t=t*31+e.charCodeAt(n)|0;let r=Xi;return ge(r[Math.abs(t)%r.length])}function ee(e){return e.trim().toLowerCase()}function Uf(e,t,r){if(!Array.isArray(e))return[];let n=[];for(let i of e){let s=typeof i=="string"?i.trim():"",a=ee(s);!a||a===ee(t)||r.has(a)||(r.add(a),n.push(s))}return n}function jf(e){return`group_${ee(e).replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"")||"group"}`}function Je(e){if(!Array.isArray(e))return[];let t=[],r=new Set;for(let n of e){if(!n||typeof n!="object")continue;let i=n,s=typeof i.name=="string"?i.name.trim():"",a=ee(s);if(!s||r.has(a))continue;r.add(a);let l=typeof i.id=="string"&&i.id.trim()?i.id.trim():jf(s),p=El(i.color)??Qi(t.map(m=>m.color)),c=Uf(i.aliases,s,r),u=typeof i.parent=="string"?i.parent.trim():"";t.push({id:l,name:s,color:p,...c.length?{aliases:c}:{},...u?{parent:u}:{}})}return jo(t)}function jo(e){let t=new Map;for(let s of e)t.has(s.id)||t.set(s.id,s);let r=s=>{let a=s.parent?t.get(s.parent):void 0;return a&&a.id!==s.id?a:void 0},n=s=>{let a=r(s);return a!==void 0&&r(a)===void 0},i=[];for(let s of e)if(!n(s)){if(s.parent===void 0)i.push(s);else{let{parent:a,...l}=s;i.push(l)}for(let a of e)a.parent===s.id&&a.id!==s.id&&n(a)&&i.push(a)}return i}function ea(e,t){return e.filter(r=>r.parent===t)}function ta(e,t){return[t,...ea(e,t.id)]}function Ko(e,t,r,n,i){let s=jo(e);if(!s.find(S=>S.id===t))return null;let l=s.some(S=>S.parent===t),p=s.filter(S=>S.id!==t&&S.parent!==t),c=p.findIndex(S=>S.id===r);if(c<0)return null;let u=n==="before"?c:c+1,m=p[u-1],h=p[u],y=m?m.parent??m.id:null,w=y!==null&&h?.parent===y;return!l&&y!==null&&(w||i)?{parent:y,before:w?h.id:null}:{parent:null,before:p.slice(u).find(S=>S.parent===void 0)?.id??null}}function Gr(e,t,r){let n=jo(e),i=n.find(m=>m.id===t);if(!i)throw new Error("Group no longer exists");let s=n.filter(m=>m.id===t||m.parent===t),a=n.filter(m=>m.id!==t&&m.parent!==t),{parent:l,...p}=i;if(r.parent!==null){let m=a.find(S=>S.id===r.parent);if(!m||m.parent!==void 0||s.length>1)throw new Error("A subgroup cannot have subgroups");let h=a.filter(S=>S.parent===m.id),y=r.before===null?void 0:h.find(S=>S.id===r.before);if(r.before!==null&&!y)throw new Error("Groups changed; refresh before moving");let w=y??a[a.indexOf(h.at(-1)??m)+1],x=w?a.indexOf(w):a.length;return[...a.slice(0,x),{...p,parent:m.id},...a.slice(x)]}let c=r.before===null?void 0:a.find(m=>m.id===r.before&&m.parent===void 0);if(r.before!==null&&!c)throw new Error("Groups changed; refresh before moving");let u=c?a.indexOf(c):a.length;return[...a.slice(0,u),p,...s.slice(1),...a.slice(u)]}function Dl(e,t,r,n){let i=jo(e),s=i.find(u=>u.id===t);if(!s)return null;let a=i.filter(u=>u.parent===s.parent),l=a.indexOf(s),p=r==="before"?n?0:l-1:n?a.length-1:l+1;if(p===l||p<0||p>=a.length)return null;let c=a.filter(u=>u.id!==t);return{parent:s.parent??null,before:c[p]?.id??null}}function lt(e,t){let r=ee(t??"");if(r)return e.find(n=>ee(n.name)===r||(n.aliases??[]).some(i=>ee(i)===r))}function Vo(e,t){return lt(t,e)?.name}function Al(e,t){let r=ee(e??"");return r?lt(t,e)?.color??Cl(r):ge("primary-blue")}function Bo(e){return Qi(e.map(t=>t.color))}function oa(e){let t={};for(let r of e){let n=ee(r??"");n&&(t[n]=(t[n]??0)+1)}return t}function Il(e,t){return new Set(ta(e,t).flatMap(r=>[r.name,...r.aliases??[]]).map(ee))}function $e(e,t=""){return typeof e=="string"?e:t}function zn(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function Rn(e){let t=$e(e).trim();return/^([01]\d|2[0-3]):[0-5]\d$/.test(t)?t:void 0}function Nl(e){let t=$e(e).trim().toLowerCase();return/^#[0-9a-f]{6}$/.test(t)?t:void 0}var Kf=["website","email","location","phone","sms","date","datetime","time","duration","app","subscription"],Px=Object.fromEntries(Kf.map(e=>[e,{destination:"ask",recognize:!0}]));var Vf=new Set(["javascript","vbscript","data","file","blob","about","chrome","chrome-extension","devtools","view-source",Vt]);function Bf(e){return/^([a-z][a-z\d+.-]*):/i.exec(e)?.[1].toLowerCase()??""}function ra(e){if(typeof e!="string"||e.length>16384||/[\u0000-\u0020\u007f]/.test(e))return null;let t=Bf(e);if(!t||Vf.has(t)||t.startsWith(`${Vt}-`))return null;try{let n=new URL(e);if(["http","https"].includes(t)&&(!n.hostname||n.username||n.password))return null}catch{return null}return{category:["http","https"].includes(t)?"website":t==="mailto"?"email":["geo","maps"].includes(t)?"location":["tel","callto"].includes(t)?"phone":["sms","smsto"].includes(t)?"sms":["webcal","webcals"].includes(t)?"subscription":"app",value:e}}var Hf=16384,Wf=/^[A-Za-z0-9][A-Za-z0-9_-]*$/;function qf(e){if(!e||e.length>Hf||!/^[A-Za-z0-9_-]+$/.test(e))return null;try{let t=e.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-e.length%4)%4),r=atob(t),n=Uint8Array.from(r,s=>s.charCodeAt(0)),i=JSON.parse(new TextDecoder().decode(n));return i.v!==1||!i.state||typeof i.state!="object"||Array.isArray(i.state)?null:i.state}catch{return null}}function Yf(e){try{let t=new URL(e);if(t.protocol!==`${Rd}:`||t.hostname!==Fd)return null;let r=t.searchParams.get("realm")??"",n=Nr(t.searchParams.get("file"));if(n)return r?{kind:"file",relPath:n,realm:r}:{kind:"file",relPath:n};if(r)return{kind:"realm",realm:r};let i=t.searchParams.get("plugin")??"";if(!Wf.test(i))return null;let s=qf(t.searchParams.get("state")??""),a=t.searchParams.get("surface");if(a&&!["main_workspace","left_sidebar","right_sidebar","footer"].includes(a))return null;let l=t.searchParams.get("instance");return l&&l.length>512?null:s?{kind:"plugin",pluginId:i,state:s,...a?{surface:a}:{},...l?{instanceId:l}:{}}:null}catch{return null}}function Ht(e){let t=Yf(e);return t?.kind==="file"?t.relPath:null}function Pl(e){return ra(e)!==null}function bo(e){return`${e}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`}var na=["auto","white","black"],zr=40,Wo=40;var Ll=["completed","canceled"],Fn="statuses",Rr=[{id:"open",labelKey:"todo.status.todo",color:ge("gray"),done:!1,cls:"todo-st-open",locked:!0},{id:"completed",labelKey:"todo.status.completed",color:ge("green"),done:!0,cls:"todo-st-completed",locked:!0},{id:"inprogress",labelKey:"todo.status.inProgress",color:ge("primary-blue"),done:!1,cls:"todo-st-inprogress",locked:!1},{id:"waiting",labelKey:"todo.status.waiting",color:ge("yellow"),done:!1,cls:"todo-st-waiting",locked:!1},{id:"onhold",labelKey:"todo.status.onHold",color:ge("orange"),done:!1,cls:"todo-st-onhold",locked:!1},{id:"delegated",labelKey:"todo.status.delegated",color:ge("mint"),done:!1,cls:"todo-st-delegated",locked:!1},{id:"deferred",labelKey:"todo.status.deferred",color:ge("violet"),done:!1,cls:"todo-st-deferred",locked:!1},{id:"canceled",labelKey:"todo.status.canceled",color:ge("red"),done:!0,cls:"todo-st-canceled",locked:!1}],$n=ge("teal"),sa=Rr,qo=Rr.map(e=>e.id),yo=Rr.filter(e=>!e.locked).map(e=>e.id),Xf=Rr.filter(e=>e.done).map(e=>e.id),Ho=new Map(Rr.map(e=>[e.id,e])),ia=new Set(yo);function ct(e){return typeof e=="string"&&/^custom-[a-z0-9]{1,32}$/.test(e)}function aa(){return`custom-${crypto.randomUUID().replace(/-/g,"").slice(0,12)}`}function Un(e){if(!Array.isArray(e))return[];let t=new Set,r=[];for(let n of e){if(!n||typeof n!="object")continue;let i=n,s=typeof i.label=="string"?i.label.replace(/[\u0000-\u001f]/g," ").trim().slice(0,Wo):"";if(!(!ct(i.id)||t.has(i.id)||!s)&&(t.add(i.id),r.push({id:i.id,label:s,done:i.done===!0}),r.length>=zr))break}return r}function da(e,t){return Ho.has(e)?t.done?.[e]??Ho.get(e).done:t.custom.some(r=>r.id===e&&r.done)}function Fr(e){if(typeof e=="string")return qo.includes(e)||ct(e)?e:void 0}function ke(e){return e.status??(e.completed?"completed":"open")}function Ol(e,t){return e===null||e==="open"?{completed:!1,status:void 0}:{completed:da(e,t),status:e}}var It="todo.tasks",Wt="todo.task_tags",wo="todo.task_links",vo="todo.task_attachments",Yo="todo.focus_sessions",ut="todo.status_history";async function jn(e,t,r={},n){let i=[],s=r.cursor;do{n?.();let a=await e.data.dataset(t).query(r.select?{select:r.select,where:r.where,limit:1e3,cursor:s}:{where:r.where,limit:1e3,cursor:s});n?.(),i.push(...a.rows),s=a.cursor}while(s);return i}var Zf=200;function Ml(e,t=It){let r=e?.keys;if(!Array.isArray(r)||!r.length||r.length>Zf)return null;let n=t===It?"id":"taskId",i=[];for(let s of r){let a=s?.[n];if(typeof a!="string"||!a)return null;i.push(a)}return i}var xo=["normal","low","medium","high"];function Kn(e){return typeof e=="string"&&xo.includes(e)}function _l(e){return/^([01]\d|2[0-3]):[0-5]\d$/.test(e)}function ae(e=new Date){let t=String(e.getMonth()+1).padStart(2,"0"),r=String(e.getDate()).padStart(2,"0");return`${e.getFullYear()}-${t}-${r}`}function To(e){let[t,r,n]=e.split("-").map(s=>parseInt(s,10));if(!t||!r||!n)return null;let i=new Date(t,r-1,n);return i.setHours(0,0,0,0),i}function pt(e,t){let r=To(e);return r?(r.setDate(r.getDate()+t),ae(r)):e}var Jf=/^\d{4}-\d{2}-\d{2}$/;function Qf(e,t){let r=To(e),n=To(t);return r&&n?Math.round((n.getTime()-r.getTime())/864e5):0}function Ee(e){let t=e.dueDate?.slice(0,10),r=e.endDate?.slice(0,10);return t&&r&&Jf.test(r)&&r>t?r:void 0}function So(e){let t=Ee(e),{startTime:r}=e,n=r&&e.endTime&&(t||e.endTime>r)?e.endTime:void 0;return{...e,endDate:t,endTime:n}}function Vn(e,t){let r=Ee(e);if(!r||t.endDate!==e.endDate)return t;let n=e.dueDate.slice(0,10),i=t.dueDate?.slice(0,10);return i?i===n?t:{...t,endDate:pt(r,Qf(n,i))}:{...t,endDate:void 0}}function qt(e){return Ee(e)??e.dueDate?.slice(0,10)??""}function Bn(e,t,r=!0){if(!e.dueDate)return"";let n=Ee(e);if(!n){let a=e.startTime?`${e.startTime}${e.endTime?`\u2013${e.endTime}`:""}`:"";return[r?t(e.dueDate.slice(0,10)):"",a].filter(Boolean).join(" ")}let i=[r?t(e.dueDate.slice(0,10)):"",e.startTime??""].filter(Boolean).join(" "),s=[t(n),e.endTime??""].filter(Boolean).join(" ");return i?`${i} \u2192 ${s}`:`\u2192 ${s}`}function Gl(e){return e===!0}function eg(e){return Kn(e)?e:"normal"}function Hn(e){if(typeof e=="number"&&Number.isFinite(e)&&e>=0)return Math.round(e)}function tg(e){return Array.isArray(e)?e.filter(t=>zn(t)).map(t=>({startedAt:$e(t.startedAt),endedAt:$e(t.endedAt),activeMinutes:Hn(t.activeMinutes)??0,pauseMinutes:Hn(t.pauseMinutes)??0})).filter(t=>t.startedAt&&t.endedAt):[]}function la(e){return Array.isArray(e)?e.filter(t=>zn(t)).map(t=>({from:Fr(t.from),to:Fr(t.to),changedAt:$e(t.changedAt)})).filter(t=>!!t.from&&!!t.to&&!!t.changedAt&&t.from!==t.to):[]}function og(e){if(typeof e!="string")return;let t=e.trim();return/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/.test(t)?t:void 0}function ca(e){if(typeof e!="string")return;let t=e.trim();if(t)return Ht(t)||Pl(t)?t:void 0}function rg(e){let t=Array.isArray(e)?e:[],r=[...new Set(t.map(n=>ca(n)).filter(n=>!!n))];return r.length?r:void 0}function ng(e){if(!Array.isArray(e))return;let t=[...new Set(e.map(r=>fo(r)).filter(r=>!!r))];return t.length?t:void 0}function sg(e){if(!zn(e))return;let t=$e(e.name).trim();if(!t)return;let r=Number(e.lng),n=Number(e.lat);return Number.isFinite(r)&&Number.isFinite(n)&&Math.abs(r)<=180&&Math.abs(n)<=90?{name:t,lng:r,lat:n}:{name:t}}function Wn(e){let t=e,r=new Date().toISOString(),n=$e(t.id,bo("todo")),i=$e(t.createdAt,r),s=tg(t.history),a=la(t.statusHistory),l=Fr(ct(t.customStatus)?t.customStatus:t.status);return So({id:n,title:$e(t.title).trim(),completed:Gl(t.completed)||l==="completed"||l==="canceled",priority:eg(t.priority),dueDate:$e(t.dueDate),endDate:$e(t.endDate)||void 0,reminderOffsets:Array.isArray(t.reminderOffsets)?t.reminderOffsets:void 0,reminderTime:Rn(t.reminderTime),startTime:Rn(t.startTime),endTime:Rn(t.endTime),color:Nl(t.color),note:$e(t.note),tags:Array.isArray(t.tags)?t.tags.filter(p=>typeof p=="string"&&!!p.trim()).map(p=>p.trim()):[],estimatedMinutes:Hn(t.estimatedMinutes),actualMinutes:Hn(t.actualMinutes),history:s.length?s:void 0,statusHistory:a.length?a:void 0,status:l,filePath:fo(t.filePath),group:$e(t.group).trim()||void 0,flagged:Gl(t.flagged)||void 0,urls:rg(t.urls),attachments:ng(t.attachments),location:sg(t.location),remindAt:og(t.remindAt),reminderFiredAt:$e(t.reminderFiredAt)||void 0,createdAt:i,updatedAt:$e(t.updatedAt,i)})}function Yt(e,t,r){let n=(c,u=!1)=>{let m=new Map;for(let h of c){let y=m.get(h.taskId);y?y.push(h):m.set(h.taskId,[h])}if(u)for(let h of m.values())h.sort((y,w)=>Number(y.position)-Number(w.position));return m},i=n(t.tags),s=n(t.links,!0),a=n(t.attachments,!0),l=n(t.sessions,!0),p=n(t.statusHistory,!0);return e.map(c=>Wn({...c,tags:(i.get(c.id)??[]).map(u=>u.tag),urls:(s.get(c.id)??[]).map(u=>u.url),attachments:(a.get(c.id)??[]).map(u=>u.path),history:l.get(c.id)??[],statusHistory:p.get(c.id)??[]})).map(c=>({...c,group:Vo(c.group,r)??c.group})).filter(c=>c.title)}var $r=[It,Wt,wo,vo],ig=[...$r,Yo,ut],qn=$r;function ag(e,t){let r=ye(),n=!0,i=!1,s=()=>{i||(i=!0,queueMicrotask(()=>{i=!1,n&&t()}))},a=e.map(c=>r.api.data.dataset(c).subscribe(s)),l=()=>{n=!1,a.forEach(c=>c())},p=r.onDispose(l);return()=>{p(),l()}}function Xt(e){return ag(qn,e)}function Fl(e){let t=$r.map(r=>b.data.dataset(r).subscribe(e));return()=>t.forEach(r=>r())}function ua(e,t,r=ye(),n){return jn(r.api,e,{where:t,cursor:n},r.assertActive)}var dg=e=>!!e&&typeof e=="object"&&"code"in e&&e.code==="limit-exceeded";async function lg(e,t){let r=e.map(()=>[]),n=e.map((i,s)=>({...i,index:s,cursor:void 0}));for(;n.length;){t.assertActive();let i=n.map(a=>({operation:"query",dataset:a.dataset,query:{where:a.where,limit:1e3,cursor:a.cursor}})),s;try{s=(await t.api.data.snapshot(i)).values}catch(a){if(!dg(a))throw a;(await Promise.allSettled(n.map(p=>ua(p.dataset,p.where,t,p.cursor)))).forEach((p,c)=>{if(p.status==="rejected")throw p.reason;r[n[c].index].push(...p.value)});break}t.assertActive(),n=n.flatMap((a,l)=>{r[a.index].push(...s[l].rows);let p=s[l].cursor;return p?[{...a,cursor:p}]:[]})}return r}async function pa(e,t,r){let n=r?typeof r=="string"?r:{in:r}:void 0,i=n===void 0?void 0:{taskId:n},s=[wo,vo,...t?[Yo,ut]:[]],[a,l,p,c,u=[],m=[]]=await lg([{dataset:It,where:n===void 0?void 0:{id:n}},{dataset:Wt,where:i},...s.map(h=>({dataset:h,where:i}))],e);return e.assertActive(),{tasks:a,relations:{tags:l,links:p,attachments:c,sessions:u,statusHistory:m}}}async function cg(e,t,r){let{tasks:n,relations:i}=await pa(e,t,r);return Yt(n,i,Je(e.api.getState().groups))}var zl=new WeakMap;function Ur(e,t,r,n,i){try{e.assertActive()}catch(p){return Promise.reject(p)}let s=zl.get(e);s||(s=new Map,zl.set(e,s));let a=s.get(t);if(!a){a={revision:0,pending:new Map};let p=a,c=r.map(u=>e.api.data.dataset(u).subscribe(()=>{p.revision++}));e.onDispose(()=>{c.forEach(u=>u()),s.clear()}),s.set(t,a)}let l=a.pending.get(n);return l||(l=(async()=>{for(await Promise.resolve();;){e.assertActive();let p=a.revision,c=await i();if(e.assertActive(),p===a.revision)return c}})().finally(()=>{a.pending.delete(n)}),a.pending.set(n,l)),l}function $l(e,t){let r=ye();return Ur(r,e?"full":"calendar",e?ig:$r,t??"",()=>cg(r,e,t))}var Rl=new WeakMap,ug=0;function pg(e,t){let r=Rl.get(e);r||(r=new Map,Rl.set(e,r));let n=r.get(t);if(!n){let a={users:0,key:String(++ug),scope:{...e,assertActive:()=>{if(e.assertActive(),!a.users)throw new Error("To-Do selection disposed")}}};n=a,r.set(t,n)}n.users++;let i=n,s=!0;return{reader:n,release:()=>{s&&(s=!1,i.users--,i.users||r.delete(t))}}}function mg(e,t,r){return Ur(e,"statusHistory",[ut],r.key,async()=>{let n=await ua(ut,{taskId:t},r.scope);return n.sort((i,s)=>Number(i.position)-Number(s.position)),la(n)})}function Ul(e){let t=ye(),[r,n]=o.useState(null);return o.useEffect(()=>{let{reader:i,release:s}=pg(t,e),a=0,l=!1,p=()=>{let h=++a;mg(t,e,i).then(y=>{!l&&h===a&&n({scope:t,id:e,history:y})}).catch(()=>{})},c=t.api.data.dataset(ut).subscribe(h=>{(!h.keys||h.keys.some(y=>y.taskId===e))&&p()}),u=()=>{l=!0,c(),s()},m=t.onDispose(u);return p(),()=>{m(),u()}},[e,t]),r?.id===e&&r.scope===t?r.history:[]}function ma(){return $l(!0)}async function We(e){return e?(await $l(!0,e))[0]??null:null}function jl(e,t,r,n){let i=ye();return Ur(i,"calendarPage",$r,JSON.stringify([e,t,r,n]),async()=>{i.assertActive();let s=await i.api.data.dataset(It).query({where:{and:[{dueDate:{neq:""}},{dueDate:{lt:`${t}\uFFFF`}},{or:[{dueDate:{gte:e}},{endDate:{gte:e}}]}]},orderBy:[{field:"dueDate",direction:"asc"},{field:"id",direction:"asc"}],limit:r,cursor:n});i.assertActive();let a=async m=>{let h=[];for(let y=0;y<s.rows.length;y+=100)h.push(...await ua(m,{taskId:{in:s.rows.slice(y,y+100).map(w=>String(w.id))}},i));return h},l=await Promise.allSettled([a(Wt),a(wo),a(vo)]),[p,c,u]=l.map(m=>{if(m.status==="rejected")throw m.reason;return m.value});return i.assertActive(),{todos:Yt(s.rows,{tags:p,links:c,attachments:u,sessions:[],statusHistory:[]},Je(i.api.getState().groups)),...s.cursor?{cursor:s.cursor}:{}}})}var Zo={items:2e3,text:512,note:4e3,iconPath:8192},Ce={type:"string"},Xo={type:"boolean"},Kl={type:"object",required:["viewBox","path"],properties:{viewBox:Ce,path:Ce}},fg={type:"object",required:["id","title","date"],properties:{id:Ce,title:Ce,date:Ce,endDate:Ce,startTime:Ce,endTime:Ce,completed:Xo,note:Ce,group:Ce,icon:Kl,readOnly:Xo,schedule:Ce}},gg={type:"object",required:["name"],properties:{name:Ce,description:Ce,icon:Kl,localized:{type:"object",properties:{},additionalProperties:!0}}},Yn=Dn({id:"todo.itemSource",kind:"service",version:"1.1.0",cardinality:"many",wire:{metadataKeys:["integration"],value:{type:"object",required:["integration","list","open"],properties:{integration:gg,list:{type:"function"},update:{type:"function"},open:{type:"function"}}},serviceCalls:{list:{args:{type:"tuple",items:[{type:"object",required:["limit"],properties:{limit:{type:"number"}}}]},result:{type:"object",required:["items","revision"],properties:{items:{type:"array",items:fg,maxItems:Zo.items},revision:Ce}}},update:{args:{type:"tuple",items:[Ce,{type:"object",properties:{completed:Xo,date:Ce,endDate:Ce,startTime:Ce,endTime:Ce}}]},result:Xo},open:{args:{type:"tuple",minItems:1,items:[Ce,{type:"object",properties:{newTab:Xo}}]},result:Xo}}}}),Vl=Dn({id:"todo.itemSourceRevision",kind:"state",version:"1.0.0",cardinality:"many",wire:{value:{type:"number"}}});var Bl="ext:",Hl="hiddenItemSources",Pe=e=>typeof e=="string"&&e.startsWith(Bl),Qo=e=>!!e&&(!!e.source||Pe(e.id)),hg=(e,t)=>`${Bl}${e}:${t}`,fa=JSON.stringify([[],[]]);function xt(){return b.runtime.getOrCreate("todo.itemSources",()=>({all:[],visible:[],sources:[],listeners:new Set,generation:0,signature:fa}))}function Wl(){for(let e of[...xt().listeners])e()}function Zt(){return xt().visible}function Qe(){return xt().sources}function qe(e){let t=xt().listeners;return t.add(e),()=>{t.delete(e)}}function nt(e){return e&&Pe(e)?xt().all.find(t=>t.id===e):void 0}function Xn(){let e=b.settings.get()[Hl];return Array.isArray(e)?e.filter(t=>typeof t=="string"):[]}function er(e,t){let r=Xn(),n=t?[...new Set([...r,e])]:r.filter(i=>i!==e);Kr(n),b.settings.set(Hl,n)}function Kr(e=Xn()){let t=xt(),r=new Set(e),n=t.all.filter(a=>!r.has(a.source.owner)),i=t.sources.map(a=>({...a,open:t.all.filter(l=>l.source.owner===a.owner&&!l.completed).length,hidden:r.has(a.owner)})),s=JSON.stringify([n,i]);s!==t.signature&&(t.signature=s,t.visible=n,t.sources=i,Wl())}var Zn=/^\d{4}-\d{2}-\d{2}$/,Jn=/^([01]\d|2[0-3]):[0-5]\d$/,jr=(e,t=Zo.text)=>e.slice(0,t),ql=e=>e&&e.path.length<=Zo.iconPath&&e.viewBox.length<=64?{viewBox:e.viewBox,path:e.path}:void 0;function bg(e,t){let r=b.ui.language(),n=e?.localized?.[r]??e?.localized?.[r.split("-")[0]],i=typeof n?.name=="string"&&n.name.trim()?n.name:e?.name?.trim()||t,s=typeof n?.description=="string"&&n.description.trim()?n.description:e?.description;return{name:jr(i,80),...s?{description:jr(s)}:{}}}var yg=["date","datetime","range"];function wg(e,t,r){let n=e.title.trim();if(!e.id||!n||!Zn.test(e.date))return null;let i=e.startTime&&Jn.test(e.startTime)?e.startTime:void 0,s=i&&e.endTime&&Jn.test(e.endTime)?e.endTime:void 0,a=e.endDate&&Zn.test(e.endDate)&&e.endDate>e.date?e.endDate:void 0,l=ql(e.icon)??t.icon,p=e.completed===!0;return{id:hg(t.owner,e.id),title:jr(n),completed:p,...p?{status:"completed"}:{},priority:"normal",dueDate:e.date,...a?{endDate:a}:{},...i?{startTime:i}:{},...s?{endTime:s}:{},note:e.note?jr(e.note,Zo.note):"",tags:[],...e.group?.trim()?{group:jr(e.group.trim(),120)}:{},createdAt:"1970-01-01T00:00:00.000Z",updatedAt:"1970-01-01T00:00:00.000Z",source:{owner:t.owner,providerId:t.providerId,itemId:e.id,name:t.name,...l?{icon:l}:{},completable:r&&e.completed!==void 0&&e.readOnly!==!0,...r&&e.schedule&&yg.includes(e.schedule)?{schedule:e.schedule}:{}}}}async function vg(){let e=xt(),t=++e.generation,r=b.interop.services.providers(Yn),n=await Promise.all(r.map(async a=>{let l=await a.invoke("list",[{limit:Zo.items}]).catch(()=>null);return{provider:a,page:l?.ok?l.value:null}}));if(t!==e.generation)return;let i=[],s=[];for(let{provider:a,page:l}of n){let p=a.metadata?.integration,{name:c,description:u}=bg(p,a.owner),m=ql(p?.icon),h=a.methods.includes("update"),y=(l?.items??[]).map(x=>wg(x,{owner:a.owner,providerId:a.providerId,name:c,...m?{icon:m}:{}},h)).filter(x=>!!x),w=new Set;for(let x of y)w.has(x.id)||(w.add(x.id),i.push(x));s.push({owner:a.owner,providerId:a.providerId,name:c,...u?{description:u}:{},...m?{icon:m}:{},count:w.size,open:0,hidden:!1})}e.all=i,e.sources=s,Kr()}var ko=null;function Jo(){ko&&clearTimeout(ko),ko=setTimeout(()=>{ko=null,vg()},30)}function ga(e){return b.interop.services.providers(Yn).find(t=>t.providerId===e.source?.providerId)}async function Qn(e,t){let r=nt(e),n=r?ga(r):void 0;if(!r?.source?.completable||!n)return!1;let i=xt(),s=u=>{i.all=i.all.map(m=>m.id===e?u:m),Kr()},{status:a,...l}=r;s({...l,completed:t,...t?{status:"completed"}:{}});let p=await n.invoke("update",[r.source.itemId,{completed:t}]).catch(()=>null),c=!!p?.ok&&p.value===!0;return c||s(r),Jo(),c}async function Yl(e,t){let r=nt(e),n=r?ga(r):void 0;if(!r?.source?.schedule||!n||!Zn.test(t.date))return!1;let i={date:t.date,...t.endDate&&Zn.test(t.endDate)&&t.endDate>t.date?{endDate:t.endDate}:{},...t.startTime&&Jn.test(t.startTime)?{startTime:t.startTime}:{},...t.startTime&&t.endTime&&Jn.test(t.endTime)?{endTime:t.endTime}:{}},s=xt(),a=y=>{s.all=s.all.map(w=>w.id===e?y:w),Kr()},{endDate:l,startTime:p,endTime:c,...u}=r;a({...u,dueDate:i.date,...i.endDate?{endDate:i.endDate}:{},...i.startTime?{startTime:i.startTime}:{},...i.endTime?{endTime:i.endTime}:{}});let m=await n.invoke("update",[r.source.itemId,i]).catch(()=>null),h=!!m?.ok&&m.value===!0;return h||a(r),Jo(),h}async function Jt(e,t){let r=nt(e),n=r?ga(r):void 0;if(!r?.source||!n)return!1;let i=await n.invoke("open",t?[r.source.itemId,t]:[r.source.itemId]).catch(()=>null);return!!i?.ok&&i.value===!0}function Xl(){let e=b.interop.services.subscribe(Yn,Jo),t=b.interop.state.subscribe(Vl,Jo),r=Xn().join(`
`),n=b.settings.subscribe(()=>{let s=Xn().join(`
`);s!==r&&(r=s,Kr())}),i=b.ui.onLanguageChanged(Jo);return Jo(),()=>{e(),t(),n(),i(),ko&&(clearTimeout(ko),ko=null);let s=xt();s.generation++,s.all=[],s.visible=[],s.sources=[],s.signature!==fa&&Wl(),s.signature=fa}}async function Qt(e){if(Qo(e))return!1;try{return await b.backend.call("records.append",{record:e})}catch{return!1}}async function ha(e,t,r,n,i=!1){if(Pe(e)||Qo(t))return null;try{let s=await b.backend.call("records.update",{id:e,record:t,expectedUpdatedAt:r,documentRevision:n,...i?{exactStatusHistory:i}:{}});return s.ok&&n&&s.documentRevision&&Object.assign(n,s.documentRevision),s.ok?s:null}catch{return null}}async function ba(e,t,r,n,i=!1){let s=await ha(e,t,r,n,i);return s?s.record??t:null}async function ya(e,t,r,n){return await ba(e,t,r,n)!==null}function wa(e,t,r){return ba(e,t,r)}async function Vr(e,t){return await ba(e,t,void 0,void 0,!0)!==null}async function eo(e){if(Pe(e))return!1;try{return await b.backend.call("records.delete",{id:e})}catch{return!1}}function Br(e){let t=[],r=e.replace(/#(\S+)/g,(n,i)=>(t.push(i.toLowerCase())," ")).replace(/\s+/g," ").trim().toLowerCase();return{tags:t,text:r}}function va(e){let t=Br(e);return!t.tags.length&&!t.text?()=>!0:(r,...n)=>{for(let i of t.tags)if(!r.some(s=>s.toLowerCase().startsWith(i)))return!1;return!t.text||n.some(i=>i.toLowerCase().includes(t.text))}}var Zl=new WeakMap;function xg(e){let t=Zl.get(e);if(!t){let r=e.title.toLowerCase(),n=e.note.toLowerCase();t={tags:(e.tags??[]).map(i=>i.toLowerCase()),withGroup:[r,n,(e.group??"").toLowerCase()],withoutGroup:[r,n]},Zl.set(e,t)}return t}function Jl(e,t=!0){let r=Br(e);return!r.tags.length&&!r.text?()=>!0:n=>{let i=xg(n);for(let s of r.tags)if(!i.tags.some(a=>a.startsWith(s)))return!1;return!r.text||(t?i.withGroup:i.withoutGroup).some(s=>s.includes(r.text))}}var xa=100;function to(e,t,r,n,i){return jn(e,t,{select:r,where:n},i)}var Tg={tags:[],links:[],attachments:[],sessions:[],statusHistory:[]};async function Ql(e,t,r){let[n,i]=await Promise.all([to(e,It,t,r.where,r.assertActive),r.withTags?to(e,Wt,["taskId","tag"],void 0,r.assertActive):[]]);return Yt(n,{...Tg,tags:i},r.groups)}async function ec(e,t,r){let n=[...new Set(t)],i=new Map;for(let s=0;s<n.length;s+=xa){let a=n.slice(s,s+xa),l={taskId:{in:a}},[p,c,u,m,h,y]=await Promise.all([to(e,It,void 0,{id:{in:a}},r.assertActive),to(e,Wt,void 0,l,r.assertActive),to(e,wo,void 0,l,r.assertActive),to(e,vo,void 0,l,r.assertActive),to(e,Yo,void 0,l,r.assertActive),to(e,ut,void 0,l,r.assertActive)]);for(let w of Yt(p,{tags:c,links:u,attachments:m,sessions:h,statusHistory:y},r.groups))i.set(w.id,w)}return n.flatMap(s=>i.get(s)??[])}var tc=xa;function Le(e=[]){return e.map(t=>Vo(t.name,e)??t.name)}var oc=()=>[];function rc(e){oc=e}var nc=()=>[],sc=0,Hr=null;function ic(e){nc=e,Wr()}function Wr(){Hr=null,sc++}function ac(){return sc}function Nt(e){if(!Hr){Hr=new Map;let r=nc();for(let n of r){if(n.parent||!r.some(s=>s.parent===n.id))continue;let i=Il(r,n);for(let s of[n.name,...n.aliases??[]])Hr.set(ee(s),i)}}let t=ee(e);return Hr.get(t)??new Set([t])}function es(e,t){return lt(t,e)?.parent!==void 0}function Ta(e,t){let r=lt(t,e)?.parent;return r?t.find(n=>n.id===r)?.name:void 0}function ts(e,t){let r=Ta(e,t);return r?`${r} \xB7 ${e}`:e}function De(e,t){return Al(e,lt(t,e)?t:oc())}async function dc(e,t,r,n){let i=new Map,s=e.data.dataset(ut);for(let a=0;a<t.length;a+=20){let l=t.slice(a,a+20),p=new Map;for(;l.length;){r();let c=await s.aggregate({where:{taskId:{in:l},or:["completed","canceled"].map(m=>({to:m,from:{in:n().filter(h=>h!==m)}})),...p.size?{and:[{or:l.map(m=>({taskId:m,position:{lt:p.get(m)}}))}]}:{}},groupBy:["taskId"],metrics:{position:{operation:"max",field:"position"}}});if(r(),!c.length)break;let u=await s.query({select:["taskId","changedAt"],where:{or:c.map(m=>({taskId:m.taskId,position:m.position}))},limit:20});r(),l=[];for(let m of u.rows){let h=String(m.taskId);if(typeof m.changedAt=="string"&&m.changedAt)i.set(h,{changedAt:m.changedAt});else{let y=c.find(w=>w.taskId===h)?.position;if(typeof y!="number"||!Number.isInteger(y))throw new Error("Invalid completion position");p.set(h,y),l.push(h)}}}}return i}function os(e){return"historyLoaded"in e&&e.historyLoaded===!1}var lc={"auto.006b85a57ddf":"No matching todos","auto.01e635f27ec2":"Desc","auto.0379f3c75faa":"To-Do: Edit a task","auto.047d10fd5b0e":"Todo options","auto.090ec5f560fc":"Tasks","auto.0b2982c66cec":"Task tags","auto.112f17ac556e":"To-Do: List tasks","auto.13816aca9c25":"Complete {{p0}}","auto.184c39d1837f":"New todo title","auto.25097a85052b":"Open To-Do page","auto.2fb86192bd77":"To-Do: Complete a task","auto.303631ca5c86":"Searches your todo titles, notes and tags.","auto.3218ad8a4865":"Task links","auto.33ce417454bf":"Loading\u2026","auto.34656b383dd3":"To-Do: List groups","auto.34d1bc4daccf":"To-Do: Add a task","auto.3fc72a0701ff":"To-Do: Complete a task (done)","auto.496cd6a42238":"To-Do: Search tasks","auto.4fee0a06b6e4":"Asc","auto.5301648dcf6b":"Edit","auto.584186da6898":"Task attachments","auto.63e08dc2a4e3":"Sort todos by","auto.664764d2200b":"To-Do: Set task status","auto.67300d0fed7c":"Clear search","auto.6bf5da9c080b":"Options","auto.70ceb3f38ee9":"Status history","auto.77dfd2135f4d":"Cancel","auto.798b29fa6c05":"To-Do: Delete a task","auto.7be377261c61":"Search todos\u2026 (#tag)","auto.886cbff9d9df":"Priority","auto.88d8206d586a":"Start time","auto.a93c9cdad41c":"Nothing here \u2014 all clear.","auto.b5868978587a":"Loading todos","auto.bae7d5be7082":"Status","auto.c274dabfd0fe":"New todo","auto.c509ffcf5b5c":"Todo files","auto.c5e8306a511f":"Todo title","auto.c7f73bb54d92":"Settings","auto.cd7800da7f4f":"End time","auto.cec28cbe4204":"No todos","auto.cf3d0c76d559":"To-Do: Reopen a task","auto.d2f76731e1e1":"Comfortable view","auto.e0345e9d3092":"Search todos","auto.e3719eae891e":"Compact view","auto.edbe7ad07b4a":"Open To-Do","auto.f6fdbe48dc54":"Delete","auto.f783bdbe8fa8":"Focus sessions","auto.f93fb4b1ab19":"Clear the calendar date filter","auto.fb3a16f382f8":"Copy Valley link","auto.fdebf6672120":"Todo","guard.preset.ask-for-writes":"Ask for writes","guard.preset.blocked":"Blocked","guard.preset.read-only":"Read-only","guard.preset.recommended":"Recommended","manifest.description":"Structured task manager with smart lists, multi-group filters, statuses, swipe actions, attachment-linked panels, and timestamped activity.","manifest.name":"To-Do","markdown.examples.allTasks":"All tasks","markdown.examples.completedTasks":"Completed tasks","markdown.examples.dayTasks":"Tasks due today","markdown.examples.filtered":"Filtered results","markdown.examples.openTasks":"Open tasks","markdown.examples.overdueTasks":"Overdue tasks","markdown.examples.weekTasks":"Tasks due this week","plugin.todo.notification.reminder":"Todo reminder","plugin.todo.notification.reminderDesc":"Announces a dated todo at its reminder time, including with every window closed.","todo.action.edit":"Edit","todo.action.openAttachment":"Attachment","todo.action.openInTodo":"Open in To-Do","todo.action.openLink":"Link","todo.action.openNote":"Open note","todo.action.showOnMap":"Show on map","todo.activity":"Activity","todo.addAttachment":"Add attachment","todo.attachmentTasks.noFile":"Open an attachment to see its to-dos","todo.attachmentTasks.none":"No to-dos for this attachment","todo.attachmentTasks.title":"To-Do","todo.attachments":"Attachments","todo.breakdown.daily":"Daily","todo.breakdown.monthly":"Monthly","todo.breakdown.noDate":"No date","todo.breakdown.weekLabel":"Week {{count}} \xB7 {{p0}}","todo.breakdown.weekly":"Weekly","todo.chip.all":"All","todo.chip.noGroup":"No group","todo.command.editFields":"To-Do: Edit task fields","todo.command.get":"To-Do: Get task","todo.command.openTask":"To-Do: Open task","todo.completed.hide":"Hide completed","todo.completed.show":"Show completed","todo.completed.showAll":"Show all","todo.delete.message":"will be permanently deleted.","todo.delete.title":"Delete todo?","todo.details":"Details","todo.due.overdue":"Overdue","todo.due.today":"Today","todo.due.tomorrow":"Tomorrow","todo.due.yesterday":"Yesterday","todo.edit.done":"Done","todo.edit.group":"Group","todo.edit.notes":"Notes","todo.edit.schedule":"Schedule","todo.edit.tags":"Tags","todo.edit.title":"Edit todo","todo.error.saveDraft":"Could not save the task. Your draft is preserved; edit it to retry.","todo.fab.newTodo":"New todo","todo.fab.newTodoIn":"New todo in\u2026","todo.fewerFiles":"Show less","todo.field.actualMinutes":"Tracked minutes","todo.field.attachments":"Attachments","todo.field.color":"Color","todo.field.completed":"Completed","todo.field.createdAt":"Created","todo.field.dueDate":"Due date","todo.field.endDate":"End date","todo.field.endTime":"End time","todo.field.estimatedMinutes":"Estimated minutes","todo.field.filePath":"Linked file","todo.field.flagged":"Flagged","todo.field.group":"Group","todo.field.history":"Time history","todo.field.id":"Task ID","todo.field.location":"Location","todo.field.note":"Notes","todo.field.priority":"Priority","todo.field.remindAt":"Reminder","todo.field.reminderFiredAt":"Reminder delivered","todo.field.startTime":"Start time","todo.field.status":"Status","todo.field.statusHistory":"Status history","todo.field.tags":"Tags","todo.field.title":"Title","todo.field.updatedAt":"Updated","todo.field.urls":"Links","todo.fileKind.audio":"Audio","todo.fileKind.code":"Source File","todo.fileKind.csv":"Spreadsheet","todo.fileKind.file":"File","todo.fileKind.generic":"{{p0}} File","todo.fileKind.image":"Image","todo.fileKind.json":"JSON File","todo.fileKind.model3d":"3D Model","todo.fileKind.pdf":"PDF Document","todo.fileKind.powerpoint":"Presentation","todo.fileKind.text":"Text Document","todo.fileKind.video":"Video","todo.fileKind.word":"Word Document","todo.filters":"Filters","todo.filters.completed":"Completed","todo.filters.sort":"Sort by","todo.filters.statusAndCompleted":"Status and completed","todo.filters.statuses":"Statuses","todo.flag":"Flag","todo.flagged":"Flagged","todo.group.add":"Add","todo.group.cancel":"Cancel","todo.group.deselectAll":"Deselect all","todo.group.manage":"Manage groups","todo.group.selectAll":"Select all","todo.linkedFile":"Linked file","todo.location":"Location","todo.locationPlaceholder":"Search for a place\u2026","todo.menu.moveGroup":"Move to group","todo.menu.reschedule":"Reschedule","todo.moreFiles":"+{{p0}} more","todo.newTodoIn":"New todo in {{p0}}","todo.openInCalendar":"Show {{p0}} in the calendar","todo.openLocation":"Show on map","todo.openLocationOf":"Show {{p0}} on the map","todo.priority.high":"High","todo.priority.highMeta":"High priority","todo.priority.low":"Low","todo.priority.lowMeta":"Low priority","todo.priority.medium":"Medium","todo.priority.mediumMeta":"Medium priority","todo.priority.none":"None","todo.priority.noneMeta":"No priority","todo.reminderSet":"Reminder set","todo.removeAttachment":"Remove attachment","todo.removeAttachmentOf":"Remove {{p0}}","todo.removeLocation":"Remove location","todo.removeUrl":"Remove link","todo.removeUrlOf":"Remove link {{p0}}","todo.section.someday":"Someday","todo.section.upcoming":"Upcoming","todo.settings.dateBreakdown":"Date breakdown","todo.settings.dateBreakdownDesc":"Organize the narrow To-Do panels by month, calendar week, or day.","todo.settings.display":"Display","todo.settings.smartListReorder":"Reorder smart list","todo.settings.smartLists":"Smart lists","todo.settings.smartListsDesc":"Drag to reorder, pick a color, and switch off lists you do not use.","todo.settings.statusAdd":"Add status","todo.settings.statusColor":"Color of {{p0}}","todo.settings.statusLocked":"Locked status","todo.settings.statusReorder":"Reorder status","todo.settings.statusShow":"Show {{p0}}","todo.settings.statuses":"Statuses","todo.settings.statusesDesc":"To do and Completed are always available. Drag the others to reorder them, or switch them off.","todo.sort.created":"Created","todo.sort.due":"Due","todo.sort.name":"Name","todo.sort.priority":"Priority","todo.sort.updated":"Updated","todo.status.canceled":"Canceled","todo.status.completed":"Completed","todo.status.deferred":"Deferred","todo.status.delegated":"Delegated","todo.status.inProgress":"In Progress","todo.status.onHold":"On Hold","todo.status.todo":"To do","todo.status.waiting":"Waiting","todo.swipe.date":"Date & Time","todo.swipe.delete":"Delete","todo.swipe.flag":"Flag","todo.swipe.thisWeekend":"This weekend","todo.swipe.tomorrow":"Tomorrow","todo.swipe.unflag":"Unflag","todo.undo.add":"Add todo \u201C{{title}}\u201D","todo.undo.delete":"Delete todo \u201C{{title}}\u201D","todo.undo.edit":"Edit todo \u201C{{title}}\u201D","todo.url":"URL","todo.urlPlaceholder":"https://\u2026","todo.view.all":"All","todo.view.completed":"Completed","todo.view.flagged":"Flagged","todo.view.groups":"Groups","todo.view.myLists":"Groups","todo.view.expandGroup":"Show the subgroups of {{p0}}","todo.view.collapseGroup":"Hide the subgroups of {{p0}}","todo.view.expandAllGroups":"Expand all groups","todo.view.collapseAllGroups":"Collapse all groups","todo.view.scheduled":"Scheduled","todo.view.selectedGroups":"{{count}} groups","todo.view.today":"Today","todo.compose.addTags":"Add tags","todo.compose.addDate":"Add date","todo.compose.time":"Time","todo.compose.removeTag":"Remove tag {{tag}}","workflow.delivery.title":"Workflow event unavailable","workflow.delivery.message":"Your changes were saved and can be undone. A workflow trigger could not be delivered, so automatic actions may not have run.","workflow.delivery.close":"Close","reminders.title":"Reminders","reminders.default":"Plugin default","reminders.off":"Off","reminders.custom":"Custom","reminders.time":"Reminder time","notification.open":"Open","notification.complete":"Mark complete","notification.snooze":"Snooze","notification.minutes":"{{count}} minutes","notification.reminder":"Event reminder","bookmark.view":"Tasks and filters","bookmark.item":"Selected item","auto.20202e09f4e0":"Task completed. Uses committed owner data and authenticated causation.","auto.3bf3805df678":"Attachment task presentation","auto.411ea6e526e9":"Smart lists","auto.41574d6657d9":"Reminder offsets in minutes","auto.4a1a01bd2416":"Task sort","auto.4bed336194a9":"Output","auto.4ce8cd62cc16":"Sidebar task presentation","auto.4cef5a0909e0":"Status filter","auto.50b8668b08e8":"Collapsed task groups","auto.5181762f1182":"Update task. Uses committed owner data and authenticated causation.","auto.5faa59d4bc37":"Result","auto.61b1d6d25f39":"Create task. Uses committed owner data and authenticated causation.","auto.6cc253809c2c":"List tasks","auto.765923ca8842":"Scheduled date grouping","auto.786f4e1893c2":"Delete a local task only if its reviewed modification timestamp still matches. Reuses the owning backend and its reviewed revision checks.","auto.7d5a8fd14322":"Owner-managed runtime state; change it through the owning domain operation.","auto.868f6060f001":"Task updated. Uses committed owner data and authenticated causation.","auto.8db340a4c47c":"Task statuses","auto.922ab0bc03db":"Show completed tasks","auto.9df0e9dafd9b":"Get task","auto.a760f6b812c8":"Get task. Uses committed owner data and authenticated causation.","auto.af20ec58720a":"Complete task","auto.afa852bced4d":"Selected task view","auto.b568d47f2e24":"Input","auto.bb5c306dd985":"Task created. Uses committed owner data and authenticated causation.","auto.cb5e5cd36c6e":"Task search text","auto.de64ae0d4886":"Update task","auto.f0050e6494ed":"List tasks. Uses committed owner data and authenticated causation.","auto.f1f1450ff80a":"Create task","auto.f3f8f99f026e":"Delete a local task only if its reviewed modification timestamp still matches","auto.f73559510ee1":"Complete task. Uses committed owner data and authenticated causation.","todo.table.title":"Title","todo.table.status":"Status","todo.table.priority":"Priority","todo.table.due":"Due","todo.table.group":"Group","todo.table.tags":"Tags","todo.table.note":"Notes","todo.table.location":"Location","todo.table.taskCount":"{{count}} tasks","todo.table.oneTask":"1 task","todo.table.toggleColumns":"Toggle columns","todo.table.filterPlaceholder":"Filter tasks\u2026","todo.table.selectedCount":"{{count}} selected","todo.table.complete":"Complete","todo.table.deleteTitle":"Delete {{count}} tasks?","todo.table.deleteMessage":"The {{count}} selected tasks will be permanently deleted.","todo.table.rowsPerPage":"Rows per page","todo.table.page":"Page {{page}} of {{pages}}","todo.table.firstPage":"Go to first page","todo.table.previousPage":"Go to previous page","todo.table.nextPage":"Go to next page","todo.table.lastPage":"Go to last page","todo.table.empty":"No results.","todo.settings.section.lists":"Lists and statuses","todo.settings.section.groups":"Groups","todo.settings.smartListColor":"Color of {{p0}}","todo.settings.smartListShow":"Show {{p0}}","todo.settings.statusText":"Text color of {{p0}}","todo.settings.textAuto":"Auto","todo.settings.textWhite":"White","todo.settings.textBlack":"Black","todo.settings.colStatus":"Status","todo.settings.colColor":"Color","todo.settings.colText":"Text","todo.settings.colShow":"Show","reminders.defaultTitle":"Default reminder","reminders.defaultDesc":"Used for tasks with a time unless a task sets its own.","todo.filters.title":"Filter","todo.view.week":"This Week","todo.settings.colList":"List","todo.settings.statusStrike":"Strike through {{p0}}","todo.settings.colStrike":"Strikethrough","todo.table.reorderColumn":"Reorder {{p0}}","todo.filters.quickAll":"Show every status","todo.filters.quickOpen":"Show only unfinished statuses","todo.filters.quickDone":"Show only Completed and Canceled","todo.table.resizeColumn":"Resize {{p0}} (double-click to reset)","todo.table.newRow":"New task \u2014 type, or paste several lines","todo.table.completedCount":"{{count}} completed","todo.table.editTitle":"Edit title of {{p0}}","todo.table.editCell":"Edit {{p0}}","todo.compose.addPlace":"Add place","todo.settings.statusNew":"New status name","todo.settings.statusNewPlaceholder":"New status","todo.settings.statusName":"Status name","todo.settings.statusDone":"{{p0}} counts as done","todo.settings.statusDelete":"Delete {{p0}}","todo.settings.statusDeleteTitle":"Delete the status \u201C{{p0}}\u201D?","todo.settings.statusDeleteMoves":"{{count}} tasks in this status will move to {{p0}}.","todo.settings.statusDeleteUnused":"No task uses this status.","todo.settings.localGroups":"To-Do-only groups","todo.settings.localGroupsDesc":"Private to To-Do: create, rename, colour and reorder them here.","todo.settings.useSharedGroups":"Shared groups","todo.settings.useSharedGroupsDesc":"Groups that Calendar, Contacts and Workspace use too. A change here changes them everywhere.","todo.settings.useLocalGroups":"To-Do-only groups","todo.settings.useLocalGroupsDesc":"Groups that exist only in To-Do. No other plugin sees them.","todo.settings.localGroupName":"Name","todo.settings.localGroupColor":"Color of {{p0}}","todo.settings.localGroupDelete":"Delete {{p0}}","todo.settings.localGroupRemove":"Remove group","todo.settings.localGroupRemoveBlocked":"Still used by {{count}} tasks \u2014 move them to another group to delete it","todo.settings.localGroupNew":"New To-Do group","todo.settings.localGroupAdd":"Add","todo.settings.localGroupsSetting":"Individual To-Do groups","todo.settings.collapsedGroupsSetting":"Collapsed sidebar groups","todo.settings.groupOrderSetting":"Order of the sidebar groups","todo.settings.localGroupUsage":"{{count}} tasks use this group","todo.settings.localGroupNewColor":"Color of the new group","todo.settings.localGroupDuplicate":"A group with that name already exists.","todo.settings.localSubgroupAdd":"Add subgroup","todo.settings.localSubgroupAddTo":"Add subgroup to {{p0}}","todo.settings.localSubgroupNew":"New subgroup","todo.settings.localGroupRemoveSubgroups":"Still has subgroups \u2014 remove or move them first","todo.location.searching":"Searching\u2026","todo.location.noResults":"No places found. Press Enter to keep the text.","todo.location.failed":"Place search is unavailable. Press Enter to keep the text.","todo.sheet.notesPlaceholder":"Notes","todo.sheet.date":"Date","todo.sheet.place":"Place","todo.sheet.attachment":"Attachment","todo.sheet.link":"Link","todo.sheet.unlinkFile":"Unlink file","todo.file.searchAttachment":"Find a file to attach","todo.file.searchLinked":"Find the file this task belongs to","todo.file.noResults":"No matching files.","todo.settings.statusIcon":"Status icon","todo.settings.statusIconOf":"Icon of {{p0}}","todo.settings.statusIconHint":"Click the chosen icon again to go back to the status\u2019s own icon. Add SVG files to {{p0}}; the file name is the icon name.","todo.settings.statusesDescAll":"To do and Completed always come first, keep their own icons and cannot be deleted. Every status can be renamed and recoloured; the others can also get an icon, be marked done, reordered, switched off or deleted.","todo.settings.colIcon":"Icon","todo.settings.colDone":"Counts as done","todo.settings.statusRestore":"Restore {{count}} deleted built-in statuses","reminders.timeBefore":"Time before (hh:mm)","reminders.timeBeforeDesc":"How long before the task starts, for example 00:10 or 01:30.","reminders.timeInvalid":"Enter hours and minutes like 00:10 (minutes 00\u201359, at most 168:00).","todo.info.todayTodo":"Today to do","todo.info.todayCompleted":"Today completed","todo.info.weekTodo":"This week to do","todo.info.weekCompleted":"This week completed","todo.info.allTodo":"All to do","todo.info.allCompleted":"All completed","todo.task.tab":"Task","todo.task.empty":"Select a task in the table to see it here.","todo.task.mapCredit":"\xA9 OpenStreetMap contributors","todo.task.mapOf":"Map of {{p0}}","todo.task.zoomIn":"Zoom in","todo.task.zoomOut":"Zoom out","todo.schedule.end":"End","todo.schedule.sameDay":"Same day","todo.schedule.start":"Start","todo.sources.title":"Plugins","todo.sources.empty":"No plugin lists items in To-Do.","todo.sources.show":"Show {{p0}}","todo.sources.hide":"Hide {{p0}}","todo.sources.from":"From {{p0}}","todo.sources.open":"Open in {{p0}}","todo.settings.hiddenItemSourcesSetting":"Hidden plugins in the lists","todo.view.collapseSection":"Fold {{p0}}","todo.view.expandSection":"Unfold {{p0}}","todo.sources.selected":"{{count}} plugins","todo.settings.groupsSectionCollapsedSetting":"Groups section folded","todo.settings.pluginsSectionCollapsedSetting":"Plugins section folded","todo.sources.only":"Only {{p0}}","todo.sources.openInCalendar":"Open in Calendar","todo.settings.section.plugins":"Plugins","todo.plugins.description":"Choose which plugin items appear in To-Do. These sources add dated items from other plugins alongside your tasks.","todo.plugins.empty":"No plugin lists items in To-Do.","todo.plugins.version":"Version:","todo.plugins.by":"By","todo.plugins.enable":"Show {{p0}} in To-Do","todo.plugins.disable":"Hide {{p0}} in To-Do","todo.plugins.configure":"Configure {{p0}}"};var cc={"auto.006b85a57ddf":"Keine passenden Aufgaben","auto.01e635f27ec2":"Abst.","auto.0379f3c75faa":"To-Do: Eine Aufgabe bearbeiten","auto.047d10fd5b0e":"Todo-Optionen","auto.090ec5f560fc":"Aufgaben","auto.0b2982c66cec":"Aufgaben-Tags","auto.112f17ac556e":"To-Do: Aufgaben auflisten","auto.13816aca9c25":"Schlie\xDFe {{p0}} ab","auto.184c39d1837f":"Neuer Aufgabentitel","auto.25097a85052b":"To-Do-Seite \xF6ffnen","auto.2fb86192bd77":"To-Do: Erledige eine Aufgabe","auto.303631ca5c86":"Durchsucht deine Todo-Titel, Notizen und Tags.","auto.3218ad8a4865":"Aufgabenlinks","auto.33ce417454bf":"Laden\u2026","auto.34656b383dd3":"To-Do: Gruppen auflisten","auto.34d1bc4daccf":"To-Do: Eine Aufgabe hinzuf\xFCgen","auto.3fc72a0701ff":"To-Do: Eine Aufgabe abschlie\xDFen (erledigt)","auto.496cd6a42238":"To-Do: Aufgaben suchen","auto.4fee0a06b6e4":"Aufst.","auto.5301648dcf6b":"Bearbeiten","auto.584186da6898":"Aufgabenanh\xE4nge","auto.63e08dc2a4e3":"Sortieren Sie die Aufgaben nach","auto.664764d2200b":"To-Do: Aufgabenstatus festlegen","auto.67300d0fed7c":"Suche l\xF6schen","auto.6bf5da9c080b":"Optionen","auto.70ceb3f38ee9":"Statusverlauf","auto.77dfd2135f4d":"Abbrechen","auto.798b29fa6c05":"To-Do: Eine Aufgabe l\xF6schen","auto.7be377261c61":"Todos durchsuchen\u2026 (#tag)","auto.886cbff9d9df":"Priorit\xE4t","auto.88d8206d586a":"Startzeit","auto.a93c9cdad41c":"Hier ist nichts \u2013 alles klar.","auto.b5868978587a":"Aufgaben werden geladen","auto.bae7d5be7082":"Status","auto.c274dabfd0fe":"Neue Aufgaben","auto.c509ffcf5b5c":"Dateien der Aufgabe","auto.c5e8306a511f":"Todo-Titel","auto.c7f73bb54d92":"Einstellungen","auto.cd7800da7f4f":"Endzeit","auto.cec28cbe4204":"Keine Aufgaben","auto.cf3d0c76d559":"To-Do: Eine Aufgabe erneut \xF6ffnen","auto.d2f76731e1e1":"Komfortable Aussicht","auto.e0345e9d3092":"Nach Aufgaben suchen","auto.e3719eae891e":"Kompaktansicht","auto.edbe7ad07b4a":"To-Do \xF6ffnen","auto.f6fdbe48dc54":"L\xF6schen","auto.f783bdbe8fa8":"Fokussitzungen","auto.f93fb4b1ab19":"L\xF6schen Sie den Kalenderdatumsfilter","auto.fb3a16f382f8":"Valley-Link kopieren","auto.fdebf6672120":"Todo","guard.preset.ask-for-writes":"Bei \xC4nderungen fragen","guard.preset.blocked":"Blockiert","guard.preset.read-only":"Nur lesen","guard.preset.recommended":"Empfohlen","manifest.description":"Strukturierte Aufgabenverwaltung: Browser in der linken Seitenleiste, Liste pro Datei rechts, ein Fokus-Timer in der Fu\xDFzeile und eine vollst\xE4ndige Arbeitsbereichsseite mit einklappbaren Abschnitten f\xFCr \xDCberf\xE4llig/Heute/Demn\xE4chst.","manifest.name":"Aufgaben","markdown.examples.allTasks":"Alle Aufgaben","markdown.examples.completedTasks":"Erledigte Aufgaben","markdown.examples.dayTasks":"Heute f\xE4llige Aufgaben","markdown.examples.filtered":"Gefilterte Ergebnisse","markdown.examples.openTasks":"Offene Aufgaben","markdown.examples.overdueTasks":"\xDCberf\xE4llige Aufgaben","markdown.examples.weekTasks":"Diese Woche f\xE4llige Aufgaben","plugin.todo.notification.reminder":"Todo-Erinnerung","plugin.todo.notification.reminderDesc":"Meldet ein datiertes Todo zur Erinnerungszeit, auch bei geschlossenen Fenstern.","todo.action.edit":"Bearbeiten","todo.action.openAttachment":"Anhang","todo.action.openInTodo":"In To-Do \xF6ffnen","todo.action.openLink":"Link","todo.action.openNote":"Notiz \xF6ffnen","todo.action.showOnMap":"Auf Karte anzeigen","todo.activity":"Aktivit\xE4t","todo.addAttachment":"Anhang hinzuf\xFCgen","todo.attachmentTasks.noFile":"\xD6ffne einen Anhang, um seine To-Dos zu sehen","todo.attachmentTasks.none":"Keine To-Dos f\xFCr diesen Anhang","todo.attachmentTasks.title":"Aufgaben","todo.attachments":"Anh\xE4nge","todo.breakdown.daily":"T\xE4glich","todo.breakdown.monthly":"Monatlich","todo.breakdown.noDate":"Ohne Datum","todo.breakdown.weekLabel":"Woche {{count}} \xB7 {{p0}}","todo.breakdown.weekly":"W\xF6chentlich","todo.chip.all":"Alle","todo.chip.noGroup":"Ohne Gruppe","todo.command.editFields":"To-Do: Aufgabenfelder bearbeiten","todo.command.get":"To-Do: Aufgabe abrufen","todo.command.openTask":"To-Do: Aufgabe \xF6ffnen","todo.completed.hide":"Erledigte ausblenden","todo.completed.show":"Erledigte einblenden","todo.completed.showAll":"Alle anzeigen","todo.delete.message":"wird dauerhaft gel\xF6scht.","todo.delete.title":"Todo l\xF6schen?","todo.details":"Details","todo.due.overdue":"\xDCberf\xE4llig","todo.due.today":"Heute","todo.due.tomorrow":"Morgen","todo.due.yesterday":"Gestern","todo.edit.done":"Fertig","todo.edit.group":"Gruppe","todo.edit.notes":"Notizen","todo.edit.schedule":"Termin","todo.edit.tags":"Tags","todo.edit.title":"Todo bearbeiten","todo.error.saveDraft":"Die Aufgabe konnte nicht gespeichert werden. Dein Entwurf bleibt erhalten. Bearbeite ihn, um es erneut zu versuchen.","todo.fab.newTodo":"Neue Aufgabe","todo.fab.newTodoIn":"Neue Aufgabe in\u2026","todo.fewerFiles":"Weniger anzeigen","todo.field.actualMinutes":"Erfasste Minuten","todo.field.attachments":"Anh\xE4nge","todo.field.color":"Farbe","todo.field.completed":"Abgeschlossen","todo.field.createdAt":"Erstellt","todo.field.dueDate":"F\xE4lligkeitsdatum","todo.field.endDate":"Enddatum","todo.field.endTime":"Endzeit","todo.field.estimatedMinutes":"Gesch\xE4tzte Minuten","todo.field.filePath":"Verkn\xFCpfte Datei","todo.field.flagged":"Markiert","todo.field.group":"Gruppe","todo.field.history":"Zeitverlauf","todo.field.id":"Aufgaben-ID","todo.field.location":"Ort","todo.field.note":"Notizen","todo.field.priority":"Priorit\xE4t","todo.field.remindAt":"Erinnerung","todo.field.reminderFiredAt":"Erinnerung gesendet","todo.field.startTime":"Startzeit","todo.field.status":"Status","todo.field.statusHistory":"Statusverlauf","todo.field.tags":"Tags","todo.field.title":"Titel","todo.field.updatedAt":"Aktualisiert","todo.field.urls":"Links","todo.fileKind.audio":"Audio","todo.fileKind.code":"Quelldatei","todo.fileKind.csv":"Tabelle","todo.fileKind.file":"Datei","todo.fileKind.generic":"{{p0}}-Datei","todo.fileKind.image":"Bild","todo.fileKind.json":"JSON-Datei","todo.fileKind.model3d":"3D-Modell","todo.fileKind.pdf":"PDF-Dokument","todo.fileKind.powerpoint":"Pr\xE4sentation","todo.fileKind.text":"Textdokument","todo.fileKind.video":"Video","todo.fileKind.word":"Word-Dokument","todo.filters":"Filter","todo.filters.completed":"Abgeschlossen","todo.filters.sort":"Sortieren nach","todo.filters.statusAndCompleted":"Status und Erledigte","todo.filters.statuses":"Status","todo.flag":"Markieren","todo.flagged":"Markiert","todo.group.add":"Hinzuf\xFCgen","todo.group.cancel":"Abbrechen","todo.group.deselectAll":"Auswahl aufheben","todo.group.manage":"Gruppen verwalten","todo.group.selectAll":"Alle ausw\xE4hlen","todo.linkedFile":"Verkn\xFCpfte Datei","todo.location":"Ort","todo.locationPlaceholder":"Nach einem Ort suchen\u2026","todo.menu.moveGroup":"In Gruppe verschieben","todo.menu.reschedule":"Neu planen","todo.moreFiles":"+{{p0}} weitere","todo.newTodoIn":"Neue Aufgabe in {{p0}}","todo.openInCalendar":"{{p0}} im Kalender anzeigen","todo.openLocation":"Auf Karte zeigen","todo.openLocationOf":"{{p0}} auf der Karte zeigen","todo.priority.high":"Hoch","todo.priority.highMeta":"Hohe Priorit\xE4t","todo.priority.low":"Niedrig","todo.priority.lowMeta":"Niedrige Priorit\xE4t","todo.priority.medium":"Mittel","todo.priority.mediumMeta":"Mittlere Priorit\xE4t","todo.priority.none":"Keine","todo.priority.noneMeta":"Keine Priorit\xE4t","todo.reminderSet":"Erinnerung gesetzt","todo.removeAttachment":"Anhang entfernen","todo.removeAttachmentOf":"{{p0}} entfernen","todo.removeLocation":"Ort entfernen","todo.removeUrl":"Link entfernen","todo.removeUrlOf":"Link {{p0}} entfernen","todo.section.someday":"Irgendwann","todo.section.upcoming":"Demn\xE4chst","todo.settings.dateBreakdown":"Datumsaufteilung","todo.settings.dateBreakdownDesc":"Ordnet die schmalen To-Do-Bereiche nach Monat, Kalenderwoche oder Tag.","todo.settings.display":"Darstellung","todo.settings.smartListReorder":"Intelligente Liste neu anordnen","todo.settings.smartLists":"Intelligente Listen","todo.settings.smartListsDesc":"Zum Neuordnen ziehen, eine Farbe w\xE4hlen und nicht ben\xF6tigte Listen ausschalten.","todo.settings.statusAdd":"Status hinzuf\xFCgen","todo.settings.statusColor":"Farbe von {{p0}}","todo.settings.statusLocked":"Gesperrter Status","todo.settings.statusReorder":"Status neu anordnen","todo.settings.statusShow":"{{p0}} einblenden","todo.settings.statuses":"Status","todo.settings.statusesDesc":"Zu erledigen und Abgeschlossen sind immer verf\xFCgbar. Die \xFCbrigen lassen sich per Ziehen neu ordnen oder ausschalten.","todo.sort.created":"Erstellt","todo.sort.due":"F\xE4llig","todo.sort.name":"Name","todo.sort.priority":"Priorit\xE4t","todo.sort.updated":"Aktualisiert","todo.status.canceled":"Abgebrochen","todo.status.completed":"Abgeschlossen","todo.status.deferred":"Zur\xFCckgestellt","todo.status.delegated":"Delegiert","todo.status.inProgress":"In Arbeit","todo.status.onHold":"Pausiert","todo.status.todo":"Zu erledigen","todo.status.waiting":"Wartet","todo.swipe.date":"Datum & Uhrzeit","todo.swipe.delete":"L\xF6schen","todo.swipe.flag":"Markieren","todo.swipe.thisWeekend":"Dieses Wochenende","todo.swipe.tomorrow":"Morgen","todo.swipe.unflag":"Markierung entfernen","todo.undo.add":"Aufgabe \u201E{{title}}\u201C hinzuf\xFCgen","todo.undo.delete":"Aufgabe \u201E{{title}}\u201C l\xF6schen","todo.undo.edit":"Bearbeiten Sie die Aufgabe \u201E{{title}}\u201C","todo.url":"URL","todo.urlPlaceholder":"https://\u2026","todo.view.all":"Alle","todo.view.completed":"Abgeschlossen","todo.view.flagged":"Markiert","todo.view.groups":"Gruppen","todo.view.myLists":"Gruppen","todo.view.expandGroup":"Untergruppen von {{p0}} einblenden","todo.view.collapseGroup":"Untergruppen von {{p0}} ausblenden","todo.view.expandAllGroups":"Alle Gruppen ausklappen","todo.view.collapseAllGroups":"Alle Gruppen einklappen","todo.view.scheduled":"Geplant","todo.view.selectedGroups":"{{count}} Gruppen","todo.view.today":"Heute","todo.compose.addTags":"Tags hinzuf\xFCgen","todo.compose.addDate":"Datum hinzuf\xFCgen","todo.compose.time":"Zeit","todo.compose.removeTag":"Tag {{tag}} entfernen","workflow.delivery.title":"Workflow-Ereignis nicht verf\xFCgbar","workflow.delivery.message":"Deine \xC4nderungen wurden gespeichert und k\xF6nnen r\xFCckg\xE4ngig gemacht werden. Ein Workflow-Ausl\xF6ser konnte nicht \xFCbermittelt werden. Automatische Aktionen wurden m\xF6glicherweise nicht ausgef\xFChrt.","workflow.delivery.close":"Schlie\xDFen","reminders.title":"Erinnerungen","reminders.default":"Plugin-Standard","reminders.off":"Aus","reminders.custom":"Benutzerdefiniert","reminders.time":"Erinnerungszeit","notification.open":"\xD6ffnen","notification.complete":"Als erledigt markieren","notification.snooze":"Sp\xE4ter erinnern","notification.minutes":"{{count}} Minuten","notification.reminder":"Terminerinnerung","bookmark.view":"Aufgaben und Filter","bookmark.item":"Ausgew\xE4hlter Eintrag","auto.20202e09f4e0":"Task completed. Uses committed owner data and authenticated causation.","auto.3bf3805df678":"Attachment task presentation","auto.411ea6e526e9":"Smart lists","auto.41574d6657d9":"Reminder offsets in minutes","auto.4a1a01bd2416":"Task sort","auto.4bed336194a9":"Output","auto.4ce8cd62cc16":"Sidebar task presentation","auto.4cef5a0909e0":"Status filter","auto.50b8668b08e8":"Collapsed task groups","auto.5181762f1182":"Update task. Uses committed owner data and authenticated causation.","auto.5faa59d4bc37":"Result","auto.61b1d6d25f39":"Create task. Uses committed owner data and authenticated causation.","auto.6cc253809c2c":"List tasks","auto.765923ca8842":"Scheduled date grouping","auto.786f4e1893c2":"Delete a local task only if its reviewed modification timestamp still matches. Reuses the owning backend and its reviewed revision checks.","auto.7d5a8fd14322":"Owner-managed runtime state; change it through the owning domain operation.","auto.868f6060f001":"Task updated. Uses committed owner data and authenticated causation.","auto.8db340a4c47c":"Task statuses","auto.922ab0bc03db":"Show completed tasks","auto.9df0e9dafd9b":"Get task","auto.a760f6b812c8":"Get task. Uses committed owner data and authenticated causation.","auto.af20ec58720a":"Complete task","auto.afa852bced4d":"Selected task view","auto.b568d47f2e24":"Input","auto.bb5c306dd985":"Task created. Uses committed owner data and authenticated causation.","auto.cb5e5cd36c6e":"Task search text","auto.de64ae0d4886":"Update task","auto.f0050e6494ed":"List tasks. Uses committed owner data and authenticated causation.","auto.f1f1450ff80a":"Create task","auto.f3f8f99f026e":"Delete a local task only if its reviewed modification timestamp still matches","auto.f73559510ee1":"Complete task. Uses committed owner data and authenticated causation.","todo.table.title":"Titel","todo.table.status":"Status","todo.table.priority":"Priorit\xE4t","todo.table.due":"F\xE4llig","todo.table.group":"Gruppe","todo.table.tags":"Tags","todo.table.note":"Notizen","todo.table.location":"Ort","todo.table.taskCount":"{{count}} Aufgaben","todo.table.oneTask":"1 Aufgabe","todo.table.toggleColumns":"Spalten ein- und ausblenden","todo.table.filterPlaceholder":"Aufgaben filtern \u2026","todo.table.selectedCount":"{{count}} ausgew\xE4hlt","todo.table.complete":"Erledigen","todo.table.deleteTitle":"{{count}} Aufgaben l\xF6schen?","todo.table.deleteMessage":"Die {{count}} ausgew\xE4hlten Aufgaben werden endg\xFCltig gel\xF6scht.","todo.table.rowsPerPage":"Zeilen pro Seite","todo.table.page":"Seite {{page}} von {{pages}}","todo.table.firstPage":"Zur ersten Seite","todo.table.previousPage":"Zur vorherigen Seite","todo.table.nextPage":"Zur n\xE4chsten Seite","todo.table.lastPage":"Zur letzten Seite","todo.table.empty":"Keine Ergebnisse.","todo.settings.section.lists":"Listen und Status","todo.settings.section.groups":"Gruppen","todo.settings.smartListColor":"Farbe von {{p0}}","todo.settings.smartListShow":"{{p0}} anzeigen","todo.settings.statusText":"Textfarbe von {{p0}}","todo.settings.textAuto":"Automatisch","todo.settings.textWhite":"Weiss","todo.settings.textBlack":"Schwarz","todo.settings.colStatus":"Status","todo.settings.colColor":"Farbe","todo.settings.colText":"Text","todo.settings.colShow":"Anzeigen","reminders.defaultTitle":"Standarderinnerung","reminders.defaultDesc":"Gilt f\xFCr Aufgaben mit Uhrzeit, sofern eine Aufgabe keine eigene festlegt.","todo.filters.title":"Filter","todo.view.week":"Diese Woche","todo.settings.colList":"Liste","todo.settings.statusStrike":"{{p0}} durchstreichen","todo.settings.colStrike":"Durchgestrichen","todo.table.reorderColumn":"{{p0}} verschieben","todo.filters.quickAll":"Alle Status anzeigen","todo.filters.quickOpen":"Nur offene Status anzeigen","todo.filters.quickDone":"Nur Abgeschlossen und Abgebrochen anzeigen","todo.table.resizeColumn":"Breite von {{p0}} \xE4ndern (Doppelklick setzt zur\xFCck)","todo.table.newRow":"Neue Aufgabe \u2013 tippen oder mehrere Zeilen einf\xFCgen","todo.table.completedCount":"{{count}} abgeschlossen","todo.table.editTitle":"Titel von {{p0}} bearbeiten","todo.table.editCell":"{{p0}} bearbeiten","todo.compose.addPlace":"Ort hinzuf\xFCgen","todo.settings.statusNew":"Name des neuen Status","todo.settings.statusNewPlaceholder":"Neuer Status","todo.settings.statusName":"Statusname","todo.settings.statusDone":"{{p0}} gilt als erledigt","todo.settings.statusDelete":"{{p0}} l\xF6schen","todo.settings.statusDeleteTitle":"Status \u201E{{p0}}\u201C l\xF6schen?","todo.settings.statusDeleteMoves":"{{count}} Aufgaben mit diesem Status wechseln zu {{p0}}.","todo.settings.statusDeleteUnused":"Keine Aufgabe verwendet diesen Status.","todo.settings.localGroups":"Gruppen nur f\xFCr Aufgaben","todo.settings.localGroupsDesc":"Geh\xF6ren nur zu Aufgaben: hier erstellen, umbenennen, einf\xE4rben und neu ordnen.","todo.settings.useSharedGroups":"Gemeinsame Gruppen","todo.settings.useSharedGroupsDesc":"Gruppen, die auch Kalender, Kontakte und Arbeitsbereiche verwenden. Eine \xC4nderung hier \xE4ndert sie \xFCberall.","todo.settings.useLocalGroups":"Gruppen nur f\xFCr Aufgaben","todo.settings.useLocalGroupsDesc":"Gruppen, die es nur in Aufgaben gibt. Kein anderes Plugin sieht sie.","todo.settings.localGroupName":"Name","todo.settings.localGroupColor":"Farbe von {{p0}}","todo.settings.localGroupDelete":"{{p0}} l\xF6schen","todo.settings.localGroupRemove":"Gruppe entfernen","todo.settings.localGroupRemoveBlocked":"Wird noch von {{count}} Aufgaben verwendet \u2014 Aufgaben zuerst in eine andere Gruppe verschieben","todo.settings.localGroupNew":"Neue To-Do-Gruppe","todo.settings.localGroupAdd":"Hinzuf\xFCgen","todo.settings.localGroupsSetting":"Eigene To-Do-Gruppen","todo.settings.collapsedGroupsSetting":"Eingeklappte Gruppen in der Seitenleiste","todo.settings.groupOrderSetting":"Reihenfolge der Gruppen in der Seitenleiste","todo.settings.localGroupUsage":"{{count}} Aufgaben verwenden diese Gruppe","todo.settings.localGroupNewColor":"Farbe der neuen Gruppe","todo.settings.localGroupDuplicate":"Eine Gruppe mit diesem Namen existiert bereits.","todo.settings.localSubgroupAdd":"Untergruppe hinzuf\xFCgen","todo.settings.localSubgroupAddTo":"Untergruppe zu {{p0}} hinzuf\xFCgen","todo.settings.localSubgroupNew":"Neue Untergruppe","todo.settings.localGroupRemoveSubgroups":"Hat noch Untergruppen \u2014 zuerst entfernen oder verschieben","todo.location.searching":"Suche \u2026","todo.location.noResults":"Keine Orte gefunden. Mit Enter bleibt der Text.","todo.location.failed":"Ortssuche nicht verf\xFCgbar. Mit Enter bleibt der Text.","todo.sheet.notesPlaceholder":"Notizen","todo.sheet.date":"Datum","todo.sheet.place":"Ort","todo.sheet.attachment":"Anhang","todo.sheet.link":"Link","todo.sheet.unlinkFile":"Datei l\xF6sen","todo.file.searchAttachment":"Datei zum Anh\xE4ngen suchen","todo.file.searchLinked":"Datei suchen, zu der die Aufgabe geh\xF6rt","todo.file.noResults":"Keine passenden Dateien.","todo.settings.statusIcon":"Statussymbol","todo.settings.statusIconOf":"Symbol von {{p0}}","todo.settings.statusIconHint":"Klicke das gew\xE4hlte Symbol erneut an, um zum eigenen Symbol des Status zur\xFCckzukehren. F\xFCge SVG-Dateien zu {{p0}} hinzu; der Dateiname ist der Symbolname.","todo.settings.statusesDescAll":"Zu erledigen und Abgeschlossen stehen immer zuerst, behalten ihre eigenen Symbole und lassen sich nicht l\xF6schen. Jeder Status l\xE4sst sich umbenennen und umf\xE4rben; die \xFCbrigen erhalten zudem ein Symbol und lassen sich als erledigt markieren, umsortieren, ausblenden oder l\xF6schen.","todo.settings.colIcon":"Symbol","todo.settings.colDone":"Gilt als erledigt","todo.settings.statusRestore":"{{count}} gel\xF6schte Standardstatus wiederherstellen","reminders.timeBefore":"Zeit davor (hh:mm)","reminders.timeBeforeDesc":"Wie lange vor Beginn der Aufgabe, zum Beispiel 00:10 oder 01:30.","reminders.timeInvalid":"Stunden und Minuten wie 00:10 eingeben (Minuten 00\u201359, h\xF6chstens 168:00).","todo.info.todayTodo":"Heute offen","todo.info.todayCompleted":"Heute erledigt","todo.info.weekTodo":"Diese Woche offen","todo.info.weekCompleted":"Diese Woche erledigt","todo.info.allTodo":"Alle offen","todo.info.allCompleted":"Alle erledigt","todo.task.tab":"Aufgabe","todo.task.empty":"W\xE4hle in der Tabelle eine Aufgabe aus, um sie hier zu sehen.","todo.task.mapCredit":"\xA9 OpenStreetMap-Mitwirkende","todo.task.mapOf":"Karte von {{p0}}","todo.task.zoomIn":"Vergr\xF6ssern","todo.task.zoomOut":"Verkleinern","todo.schedule.end":"Ende","todo.schedule.sameDay":"Gleicher Tag","todo.schedule.start":"Beginn","todo.sources.title":"Plugins","todo.sources.empty":"Kein Plugin zeigt Eintr\xE4ge in To-Do.","todo.sources.show":"{{p0}} einblenden","todo.sources.hide":"{{p0}} ausblenden","todo.sources.from":"Aus {{p0}}","todo.sources.open":"In {{p0}} \xF6ffnen","todo.settings.hiddenItemSourcesSetting":"Ausgeblendete Plugins in den Listen","todo.view.collapseSection":"{{p0}} zuklappen","todo.view.expandSection":"{{p0}} aufklappen","todo.sources.selected":"{{count}} Plugins","todo.settings.groupsSectionCollapsedSetting":"Bereich Gruppen zugeklappt","todo.settings.pluginsSectionCollapsedSetting":"Bereich Plugins zugeklappt","todo.sources.only":"Nur {{p0}}","todo.sources.openInCalendar":"Im Kalender \xF6ffnen","todo.settings.section.plugins":"Plugins","todo.plugins.description":"W\xE4hle, welche Plugin-Eintr\xE4ge in To-Do erscheinen. Diese Quellen f\xFCgen datierte Eintr\xE4ge aus anderen Plugins neben deinen Aufgaben hinzu.","todo.plugins.empty":"Kein Plugin zeigt Eintr\xE4ge in To-Do.","todo.plugins.version":"Version:","todo.plugins.by":"Von","todo.plugins.enable":"{{p0}} in To-Do einblenden","todo.plugins.disable":"{{p0}} in To-Do ausblenden","todo.plugins.configure":"{{p0}} konfigurieren"};var uc={"auto.006b85a57ddf":"No hay tareas coincidentes","auto.01e635f27ec2":"Desc.","auto.0379f3c75faa":"To-Do: editar una tarea","auto.047d10fd5b0e":"Opciones de todo","auto.090ec5f560fc":"Tareas","auto.0b2982c66cec":"Etiquetas de tarea","auto.112f17ac556e":"To-Do: enumerar tareas","auto.13816aca9c25":"Completa {{p0}}","auto.184c39d1837f":"Nuevo t\xEDtulo de tareas pendientes","auto.25097a85052b":"Abrir p\xE1gina To-Do","auto.2fb86192bd77":"To-Do: completar una tarea","auto.303631ca5c86":"Busca en los t\xEDtulos, notas y etiquetas de tus tareas.","auto.3218ad8a4865":"Enlaces de tareas","auto.33ce417454bf":"Cargando\u2026","auto.34656b383dd3":"To-Do: listar grupos","auto.34d1bc4daccf":"To-Do: agregar una tarea","auto.3fc72a0701ff":"To-Do: completar una tarea (hecha)","auto.496cd6a42238":"To-Do: tareas de b\xFAsqueda","auto.4fee0a06b6e4":"Asc.","auto.5301648dcf6b":"Editar","auto.584186da6898":"Adjuntos de tareas","auto.63e08dc2a4e3":"Ordenar tareas por","auto.664764d2200b":"To-Do: establecer el estado de la tarea","auto.67300d0fed7c":"Borrar b\xFAsqueda","auto.6bf5da9c080b":"Opciones","auto.70ceb3f38ee9":"Historial de estado","auto.77dfd2135f4d":"Cancelar","auto.798b29fa6c05":"To-Do: eliminar una tarea","auto.7be377261c61":"Buscar en todos\u2026 (#etiqueta)","auto.886cbff9d9df":"Prioridad","auto.88d8206d586a":"Hora de inicio","auto.a93c9cdad41c":"Nada aqu\xED, todo claro.","auto.b5868978587a":"Cargando tareas","auto.bae7d5be7082":"Estado","auto.c274dabfd0fe":"Nuevo todo","auto.c509ffcf5b5c":"Archivos de la tarea","auto.c5e8306a511f":"Todo t\xEDtulo","auto.c7f73bb54d92":"Configuraci\xF3n","auto.cd7800da7f4f":"Hora de finalizaci\xF3n","auto.cec28cbe4204":"No hay tareas","auto.cf3d0c76d559":"To-Do: reabrir una tarea","auto.d2f76731e1e1":"Vista c\xF3moda","auto.e0345e9d3092":"Buscar tareas","auto.e3719eae891e":"Vista compacta","auto.edbe7ad07b4a":"Abierto To-Do","auto.f6fdbe48dc54":"Eliminar","auto.f783bdbe8fa8":"Sesiones de enfoque","auto.f93fb4b1ab19":"Borrar el filtro de fecha del calendario","auto.fb3a16f382f8":"Copiar enlace de Valley","auto.fdebf6672120":"Hacer","guard.preset.ask-for-writes":"Preguntar antes de escribir","guard.preset.blocked":"Bloqueado","guard.preset.read-only":"Solo lectura","guard.preset.recommended":"Recomendado","manifest.description":"Gestor de tareas estructurado: navegador en la barra lateral izquierda, lista por archivo a la derecha, un temporizador de enfoque en el pie y una p\xE1gina completa con secciones plegables de Vencidas/Hoy/Pr\xF3ximas.","manifest.name":"Tareas","markdown.examples.allTasks":"Todas las tareas","markdown.examples.completedTasks":"Tareas completadas","markdown.examples.dayTasks":"Tareas de hoy","markdown.examples.filtered":"Resultados filtrados","markdown.examples.openTasks":"Tareas abiertas","markdown.examples.overdueTasks":"Tareas vencidas","markdown.examples.weekTasks":"Tareas de esta semana","plugin.todo.notification.reminder":"Recordatorio de tarea","plugin.todo.notification.reminderDesc":"Anuncia una tarea con fecha a su hora de recordatorio, incluso con todas las ventanas cerradas.","todo.action.edit":"Editar","todo.action.openAttachment":"Adjunto","todo.action.openInTodo":"Abrir en To-Do","todo.action.openLink":"Enlace","todo.action.openNote":"Abrir nota","todo.action.showOnMap":"Mostrar en el mapa","todo.activity":"Actividad","todo.addAttachment":"A\xF1adir adjunto","todo.attachmentTasks.noFile":"Abre un adjunto para ver sus tareas","todo.attachmentTasks.none":"No hay tareas para este adjunto","todo.attachmentTasks.title":"Tareas","todo.attachments":"Adjuntos","todo.breakdown.daily":"Diario","todo.breakdown.monthly":"Mensual","todo.breakdown.noDate":"Sin fecha","todo.breakdown.weekLabel":"Semana {{count}} \xB7 {{p0}}","todo.breakdown.weekly":"Semanal","todo.chip.all":"Todas","todo.chip.noGroup":"Sin grupo","todo.command.editFields":"To-Do: Editar campos de la tarea","todo.command.get":"To-Do: Obtener tarea","todo.command.openTask":"To-Do: Abrir tarea","todo.completed.hide":"Ocultar completadas","todo.completed.show":"Mostrar completadas","todo.completed.showAll":"Mostrar todo","todo.delete.message":"se eliminar\xE1 permanentemente.","todo.delete.title":"\xBFEliminar tarea?","todo.details":"Detalles","todo.due.overdue":"Atrasado","todo.due.today":"Hoy","todo.due.tomorrow":"Ma\xF1ana","todo.due.yesterday":"Ayer","todo.edit.done":"Listo","todo.edit.group":"Grupo","todo.edit.notes":"Notas","todo.edit.schedule":"Programaci\xF3n","todo.edit.tags":"Etiquetas","todo.edit.title":"Editar tarea","todo.error.saveDraft":"No se pudo guardar la tarea. Tu borrador se conserva; ed\xEDtalo para reintentar.","todo.fab.newTodo":"Nueva tarea","todo.fab.newTodoIn":"Nueva tarea en\u2026","todo.fewerFiles":"Mostrar menos","todo.field.actualMinutes":"Minutos registrados","todo.field.attachments":"Adjuntos","todo.field.color":"Color","todo.field.completed":"Completado","todo.field.createdAt":"Creado","todo.field.dueDate":"Fecha de vencimiento","todo.field.endDate":"Fecha de fin","todo.field.endTime":"Hora de finalizaci\xF3n","todo.field.estimatedMinutes":"Minutos estimados","todo.field.filePath":"Archivo vinculado","todo.field.flagged":"Marcado","todo.field.group":"Grupo","todo.field.history":"Historial de tiempo","todo.field.id":"ID de tarea","todo.field.location":"Ubicaci\xF3n","todo.field.note":"Notas","todo.field.priority":"Prioridad","todo.field.remindAt":"Recordatorio","todo.field.reminderFiredAt":"Recordatorio entregado","todo.field.startTime":"Hora de inicio","todo.field.status":"Estado","todo.field.statusHistory":"Historial de estado","todo.field.tags":"Etiquetas","todo.field.title":"T\xEDtulo","todo.field.updatedAt":"Actualizado","todo.field.urls":"Enlaces","todo.fileKind.audio":"Audio","todo.fileKind.code":"Archivo de c\xF3digo","todo.fileKind.csv":"Hoja de c\xE1lculo","todo.fileKind.file":"Archivo","todo.fileKind.generic":"Archivo {{p0}}","todo.fileKind.image":"Imagen","todo.fileKind.json":"Archivo JSON","todo.fileKind.model3d":"Modelo 3D","todo.fileKind.pdf":"Documento PDF","todo.fileKind.powerpoint":"Presentaci\xF3n","todo.fileKind.text":"Documento de texto","todo.fileKind.video":"V\xEDdeo","todo.fileKind.word":"Documento de Word","todo.filters":"Filtros","todo.filters.completed":"Completado","todo.filters.sort":"Ordenar por","todo.filters.statusAndCompleted":"Estados y completadas","todo.filters.statuses":"Estados","todo.flag":"Marcar","todo.flagged":"Marcada","todo.group.add":"A\xF1adir","todo.group.cancel":"Cancelar","todo.group.deselectAll":"Deseleccionar todo","todo.group.manage":"Gestionar grupos","todo.group.selectAll":"Seleccionar todo","todo.linkedFile":"Archivo vinculado","todo.location":"Ubicaci\xF3n","todo.locationPlaceholder":"Buscar un lugar\u2026","todo.menu.moveGroup":"Mover al grupo","todo.menu.reschedule":"Reprogramar","todo.moreFiles":"+{{p0}} m\xE1s","todo.newTodoIn":"Nueva tarea en {{p0}}","todo.openInCalendar":"Ver {{p0}} en el calendario","todo.openLocation":"Ver en el mapa","todo.openLocationOf":"Ver {{p0}} en el mapa","todo.priority.high":"Alta","todo.priority.highMeta":"Prioridad alta","todo.priority.low":"Baja","todo.priority.lowMeta":"Prioridad baja","todo.priority.medium":"Media","todo.priority.mediumMeta":"Prioridad media","todo.priority.none":"Ninguna","todo.priority.noneMeta":"Sin prioridad","todo.reminderSet":"Recordatorio activado","todo.removeAttachment":"Quitar adjunto","todo.removeAttachmentOf":"Quitar {{p0}}","todo.removeLocation":"Eliminar ubicaci\xF3n","todo.removeUrl":"Eliminar enlace","todo.removeUrlOf":"Eliminar el enlace {{p0}}","todo.section.someday":"Alg\xFAn d\xEDa","todo.section.upcoming":"Pr\xF3ximamente","todo.settings.dateBreakdown":"Desglose por fecha","todo.settings.dateBreakdownDesc":"Organiza los paneles estrechos por mes, semana natural o d\xEDa.","todo.settings.display":"Vista","todo.settings.smartListReorder":"Reordenar lista inteligente","todo.settings.smartLists":"Listas inteligentes","todo.settings.smartListsDesc":"Arrastra para reordenar, elige un color y desactiva las listas que no uses.","todo.settings.statusAdd":"A\xF1adir estado","todo.settings.statusColor":"Color de {{p0}}","todo.settings.statusLocked":"Estado bloqueado","todo.settings.statusReorder":"Reordenar estado","todo.settings.statusShow":"Mostrar {{p0}}","todo.settings.statuses":"Estados","todo.settings.statusesDesc":"Por hacer y Completado siempre est\xE1n disponibles. Arrastra los dem\xE1s para reordenarlos o desact\xEDvalos.","todo.sort.created":"Creado","todo.sort.due":"Pendiente","todo.sort.name":"Nombre","todo.sort.priority":"Prioridad","todo.sort.updated":"Actualizado","todo.status.canceled":"Cancelado","todo.status.completed":"Completado","todo.status.deferred":"Aplazado","todo.status.delegated":"Delegado","todo.status.inProgress":"En curso","todo.status.onHold":"En pausa","todo.status.todo":"Por hacer","todo.status.waiting":"En espera","todo.swipe.date":"Fecha y hora","todo.swipe.delete":"Eliminar","todo.swipe.flag":"Marcar","todo.swipe.thisWeekend":"Este fin de semana","todo.swipe.tomorrow":"Ma\xF1ana","todo.swipe.unflag":"Quitar marca","todo.undo.add":"Agregar todo \u201C{{title}}\u201D","todo.undo.delete":"Eliminar todo \u201C{{title}}\u201D","todo.undo.edit":'Editar todo "{{title}}"',"todo.url":"URL","todo.urlPlaceholder":"https://\u2026","todo.view.all":"Todo","todo.view.completed":"Completado","todo.view.flagged":"Marcado","todo.view.groups":"Grupos","todo.view.myLists":"Grupos","todo.view.expandGroup":"Mostrar los subgrupos de {{p0}}","todo.view.collapseGroup":"Ocultar los subgrupos de {{p0}}","todo.view.expandAllGroups":"Desplegar todos los grupos","todo.view.collapseAllGroups":"Plegar todos los grupos","todo.view.scheduled":"Programado","todo.view.selectedGroups":"{{count}} grupos","todo.view.today":"Hoy","todo.compose.addTags":"A\xF1adir etiquetas","todo.compose.addDate":"A\xF1adir fecha","todo.compose.time":"Hora","todo.compose.removeTag":"Eliminar etiqueta {{tag}}","workflow.delivery.title":"Evento de flujo no disponible","workflow.delivery.message":"Los cambios se guardaron y se pueden deshacer. No se pudo entregar un disparador del flujo, por lo que es posible que las acciones autom\xE1ticas no se hayan ejecutado.","workflow.delivery.close":"Cerrar","reminders.title":"Recordatorios","reminders.default":"Predeterminado del plugin","reminders.off":"Desactivado","reminders.custom":"Personalizado","reminders.time":"Hora del recordatorio","notification.open":"Abrir","notification.complete":"Marcar completado","notification.snooze":"Posponer","notification.minutes":"{{count}} minutos","notification.reminder":"Recordatorio de evento","bookmark.view":"Tareas y filtros","bookmark.item":"Elemento seleccionado","auto.20202e09f4e0":"Task completed. Uses committed owner data and authenticated causation.","auto.3bf3805df678":"Attachment task presentation","auto.411ea6e526e9":"Smart lists","auto.41574d6657d9":"Reminder offsets in minutes","auto.4a1a01bd2416":"Task sort","auto.4bed336194a9":"Output","auto.4ce8cd62cc16":"Sidebar task presentation","auto.4cef5a0909e0":"Status filter","auto.50b8668b08e8":"Collapsed task groups","auto.5181762f1182":"Update task. Uses committed owner data and authenticated causation.","auto.5faa59d4bc37":"Result","auto.61b1d6d25f39":"Create task. Uses committed owner data and authenticated causation.","auto.6cc253809c2c":"List tasks","auto.765923ca8842":"Scheduled date grouping","auto.786f4e1893c2":"Delete a local task only if its reviewed modification timestamp still matches. Reuses the owning backend and its reviewed revision checks.","auto.7d5a8fd14322":"Owner-managed runtime state; change it through the owning domain operation.","auto.868f6060f001":"Task updated. Uses committed owner data and authenticated causation.","auto.8db340a4c47c":"Task statuses","auto.922ab0bc03db":"Show completed tasks","auto.9df0e9dafd9b":"Get task","auto.a760f6b812c8":"Get task. Uses committed owner data and authenticated causation.","auto.af20ec58720a":"Complete task","auto.afa852bced4d":"Selected task view","auto.b568d47f2e24":"Input","auto.bb5c306dd985":"Task created. Uses committed owner data and authenticated causation.","auto.cb5e5cd36c6e":"Task search text","auto.de64ae0d4886":"Update task","auto.f0050e6494ed":"List tasks. Uses committed owner data and authenticated causation.","auto.f1f1450ff80a":"Create task","auto.f3f8f99f026e":"Delete a local task only if its reviewed modification timestamp still matches","auto.f73559510ee1":"Complete task. Uses committed owner data and authenticated causation.","todo.table.title":"T\xEDtulo","todo.table.status":"Estado","todo.table.priority":"Prioridad","todo.table.due":"Vence","todo.table.group":"Grupo","todo.table.tags":"Etiquetas","todo.table.note":"Notas","todo.table.location":"Ubicaci\xF3n","todo.table.taskCount":"{{count}} tareas","todo.table.oneTask":"1 tarea","todo.table.toggleColumns":"Mostrar u ocultar columnas","todo.table.filterPlaceholder":"Filtrar tareas\u2026","todo.table.selectedCount":"{{count}} seleccionadas","todo.table.complete":"Completar","todo.table.deleteTitle":"\xBFEliminar {{count}} tareas?","todo.table.deleteMessage":"Las {{count}} tareas seleccionadas se eliminar\xE1n de forma permanente.","todo.table.rowsPerPage":"Filas por p\xE1gina","todo.table.page":"P\xE1gina {{page}} de {{pages}}","todo.table.firstPage":"Ir a la primera p\xE1gina","todo.table.previousPage":"Ir a la p\xE1gina anterior","todo.table.nextPage":"Ir a la p\xE1gina siguiente","todo.table.lastPage":"Ir a la \xFAltima p\xE1gina","todo.table.empty":"Sin resultados.","todo.settings.section.lists":"Listas y estados","todo.settings.section.groups":"Grupos","todo.settings.smartListColor":"Color de {{p0}}","todo.settings.smartListShow":"Mostrar {{p0}}","todo.settings.statusText":"Color del texto de {{p0}}","todo.settings.textAuto":"Autom\xE1tico","todo.settings.textWhite":"Blanco","todo.settings.textBlack":"Negro","todo.settings.colStatus":"Estado","todo.settings.colColor":"Color","todo.settings.colText":"Texto","todo.settings.colShow":"Mostrar","reminders.defaultTitle":"Recordatorio predeterminado","reminders.defaultDesc":"Se usa en tareas con hora salvo que la tarea defina el suyo.","todo.filters.title":"Filtrar","todo.view.week":"Esta semana","todo.settings.colList":"Lista","todo.settings.statusStrike":"Tachar {{p0}}","todo.settings.colStrike":"Tachado","todo.table.reorderColumn":"Reordenar {{p0}}","todo.filters.quickAll":"Mostrar todos los estados","todo.filters.quickOpen":"Mostrar solo estados sin terminar","todo.filters.quickDone":"Mostrar solo Completado y Cancelado","todo.table.resizeColumn":"Cambiar el ancho de {{p0}} (doble clic para restablecer)","todo.table.newRow":"Nueva tarea: escribe o pega varias l\xEDneas","todo.table.completedCount":"{{count}} completadas","todo.table.editTitle":"Editar el t\xEDtulo de {{p0}}","todo.table.editCell":"Editar {{p0}}","todo.compose.addPlace":"A\xF1adir lugar","todo.settings.statusNew":"Nombre del nuevo estado","todo.settings.statusNewPlaceholder":"Nuevo estado","todo.settings.statusName":"Nombre del estado","todo.settings.statusDone":"{{p0}} cuenta como completada","todo.settings.statusDelete":"Eliminar {{p0}}","todo.settings.statusDeleteTitle":"\xBFEliminar el estado \xAB{{p0}}\xBB?","todo.settings.statusDeleteMoves":"{{count}} tareas con este estado pasar\xE1n a {{p0}}.","todo.settings.statusDeleteUnused":"Ninguna tarea usa este estado.","todo.settings.localGroups":"Grupos solo de Tareas","todo.settings.localGroupsDesc":"Privados de Tareas: cr\xE9alos, ren\xF3mbralos, color\xE9alos y reord\xE9nalos aqu\xED.","todo.settings.useSharedGroups":"Grupos compartidos","todo.settings.useSharedGroupsDesc":"Grupos que tambi\xE9n usan Calendario, Contactos y Espacios de trabajo. Un cambio aqu\xED los cambia en todas partes.","todo.settings.useLocalGroups":"Grupos solo de Tareas","todo.settings.useLocalGroupsDesc":"Grupos que solo existen en Tareas. Ning\xFAn otro plugin los ve.","todo.settings.localGroupName":"Nombre","todo.settings.localGroupColor":"Color de {{p0}}","todo.settings.localGroupDelete":"Eliminar {{p0}}","todo.settings.localGroupRemove":"Quitar grupo","todo.settings.localGroupRemoveBlocked":"Todav\xEDa lo usan {{count}} tareas: mu\xE9velas a otro grupo para eliminarlo","todo.settings.localGroupNew":"Nuevo grupo de To-Do","todo.settings.localGroupAdd":"A\xF1adir","todo.settings.localGroupsSetting":"Grupos individuales de To-Do","todo.settings.collapsedGroupsSetting":"Grupos plegados de la barra lateral","todo.settings.groupOrderSetting":"Orden de los grupos de la barra lateral","todo.settings.localGroupUsage":"{{count}} tareas usan este grupo","todo.settings.localGroupNewColor":"Color del nuevo grupo","todo.settings.localGroupDuplicate":"Ya existe un grupo con ese nombre.","todo.settings.localSubgroupAdd":"A\xF1adir subgrupo","todo.settings.localSubgroupAddTo":"A\xF1adir subgrupo a {{p0}}","todo.settings.localSubgroupNew":"Nuevo subgrupo","todo.settings.localGroupRemoveSubgroups":"A\xFAn tiene subgrupos \u2014 elim\xEDnalos o mu\xE9velos primero","todo.location.searching":"Buscando\u2026","todo.location.noResults":"No se encontraron lugares. Pulsa Intro para conservar el texto.","todo.location.failed":"La b\xFAsqueda de lugares no est\xE1 disponible. Pulsa Intro para conservar el texto.","todo.sheet.notesPlaceholder":"Notas","todo.sheet.date":"Fecha","todo.sheet.place":"Lugar","todo.sheet.attachment":"Adjunto","todo.sheet.link":"Enlace","todo.sheet.unlinkFile":"Desvincular archivo","todo.file.searchAttachment":"Buscar un archivo para adjuntar","todo.file.searchLinked":"Buscar el archivo de esta tarea","todo.file.noResults":"No hay archivos coincidentes.","todo.settings.statusIcon":"Icono del estado","todo.settings.statusIconOf":"Icono de {{p0}}","todo.settings.statusIconHint":"Vuelve a hacer clic en el icono elegido para recuperar el icono propio del estado. A\xF1ade archivos SVG a {{p0}}; el nombre del archivo es el nombre del icono.","todo.settings.statusesDescAll":"Por hacer y Completado van siempre primero, conservan sus propios iconos y no se pueden eliminar. Todos los estados se pueden renombrar y cambiar de color; los dem\xE1s tambi\xE9n pueden recibir un icono, marcarse como hechos, reordenarse, desactivarse o eliminarse.","todo.settings.colIcon":"Icono","todo.settings.colDone":"Cuenta como completada","todo.settings.statusRestore":"Restaurar {{count}} estados integrados eliminados","reminders.timeBefore":"Tiempo antes (hh:mm)","reminders.timeBeforeDesc":"Cu\xE1nto antes de que empiece la tarea, por ejemplo 00:10 o 01:30.","reminders.timeInvalid":"Escribe horas y minutos como 00:10 (minutos 00\u201359, como m\xE1ximo 168:00).","todo.info.todayTodo":"Hoy por hacer","todo.info.todayCompleted":"Hoy completadas","todo.info.weekTodo":"Esta semana por hacer","todo.info.weekCompleted":"Esta semana completadas","todo.info.allTodo":"Todas por hacer","todo.info.allCompleted":"Todas completadas","todo.task.tab":"Tarea","todo.task.empty":"Selecciona una tarea en la tabla para verla aqu\xED.","todo.task.mapCredit":"\xA9 Colaboradores de OpenStreetMap","todo.task.mapOf":"Mapa de {{p0}}","todo.task.zoomIn":"Acercar","todo.task.zoomOut":"Alejar","todo.schedule.end":"Fin","todo.schedule.sameDay":"Mismo d\xEDa","todo.schedule.start":"Inicio","todo.sources.title":"Plugins","todo.sources.empty":"Ning\xFAn plugin muestra elementos en To-Do.","todo.sources.show":"Mostrar {{p0}}","todo.sources.hide":"Ocultar {{p0}}","todo.sources.from":"De {{p0}}","todo.sources.open":"Abrir en {{p0}}","todo.settings.hiddenItemSourcesSetting":"Plugins ocultos en las listas","todo.view.collapseSection":"Contraer {{p0}}","todo.view.expandSection":"Desplegar {{p0}}","todo.sources.selected":"{{count}} plugins","todo.settings.groupsSectionCollapsedSetting":"Secci\xF3n Grupos contra\xEDda","todo.settings.pluginsSectionCollapsedSetting":"Secci\xF3n Plugins contra\xEDda","todo.sources.only":"Solo {{p0}}","todo.sources.openInCalendar":"Abrir en Calendario","todo.settings.section.plugins":"Plugins","todo.plugins.description":"Elige qu\xE9 elementos de plugins aparecen en To-Do. Estas fuentes a\xF1aden elementos con fecha de otros plugins junto a tus tareas.","todo.plugins.empty":"Ning\xFAn plugin muestra elementos en To-Do.","todo.plugins.version":"Versi\xF3n:","todo.plugins.by":"De","todo.plugins.enable":"Mostrar {{p0}} en To-Do","todo.plugins.disable":"Ocultar {{p0}} en To-Do","todo.plugins.configure":"Configurar {{p0}}"};var pc={"auto.006b85a57ddf":"Aucune t\xE2che correspondante","auto.01e635f27ec2":"Desc.","auto.0379f3c75faa":"To-Do: Modifier une t\xE2che","auto.047d10fd5b0e":"Options de t\xE2ches","auto.090ec5f560fc":"T\xE2ches","auto.0b2982c66cec":"Balises de t\xE2che","auto.112f17ac556e":"To-Do: lister les t\xE2ches","auto.13816aca9c25":"Termin\xE9 {{p0}}","auto.184c39d1837f":"Nouveau titre de t\xE2che","auto.25097a85052b":"Ouvrir la page To-Do","auto.2fb86192bd77":"To-Do: terminer une t\xE2che","auto.303631ca5c86":"Recherche dans les titres, notes et \xE9tiquettes de vos t\xE2ches.","auto.3218ad8a4865":"Liens vers les t\xE2ches","auto.33ce417454bf":"Chargement\u2026","auto.34656b383dd3":"To-Do: lister des groupes","auto.34d1bc4daccf":"To-Do: Ajouter une t\xE2che","auto.3fc72a0701ff":"To-Do: terminer une t\xE2che (termin\xE9e)","auto.496cd6a42238":"To-Do: T\xE2ches de recherche","auto.4fee0a06b6e4":"Asc.","auto.5301648dcf6b":"Modifier","auto.584186da6898":"Pi\xE8ces jointes aux t\xE2ches","auto.63e08dc2a4e3":"Trier les t\xE2ches par","auto.664764d2200b":"To-Do: d\xE9finir le statut de la t\xE2che","auto.67300d0fed7c":"Effacer la recherche","auto.6bf5da9c080b":"Possibilit\xE9s","auto.70ceb3f38ee9":"Historique du statut","auto.77dfd2135f4d":"Annuler","auto.798b29fa6c05":"To-Do: Supprimer une t\xE2che","auto.7be377261c61":"Rechercher des t\xE2ches\u2026 (#tag)","auto.886cbff9d9df":"Priorit\xE9","auto.88d8206d586a":"Heure de d\xE9but","auto.a93c9cdad41c":"Rien ici \u2013 tout est clair.","auto.b5868978587a":"Chargement des t\xE2ches","auto.bae7d5be7082":"Statut","auto.c274dabfd0fe":"Nouvelle t\xE2che","auto.c509ffcf5b5c":"Fichiers de la t\xE2che","auto.c5e8306a511f":"Titre de la t\xE2che","auto.c7f73bb54d92":"Param\xE8tres","auto.cd7800da7f4f":"Heure de fin","auto.cec28cbe4204":"Aucune t\xE2che","auto.cf3d0c76d559":"To-Do: rouvrir une t\xE2che","auto.d2f76731e1e1":"Vue confortable","auto.e0345e9d3092":"Rechercher des t\xE2ches","auto.e3719eae891e":"Vue compacte","auto.edbe7ad07b4a":"Ouvrir To-Do","auto.f6fdbe48dc54":"Supprimer","auto.f783bdbe8fa8":"S\xE9ances de concentration","auto.f93fb4b1ab19":"Effacer le filtre de date du calendrier","auto.fb3a16f382f8":"Copier le lien Valley","auto.fdebf6672120":"\xC0 faire","guard.preset.ask-for-writes":"Demander avant d\u2019\xE9crire","guard.preset.blocked":"Bloqu\xE9","guard.preset.read-only":"Lecture seule","guard.preset.recommended":"Recommand\xE9","manifest.description":"Gestionnaire de t\xE2ches structur\xE9 : navigateur dans la barre lat\xE9rale gauche, liste par fichier \xE0 droite, minuteur de concentration en pied de page et une page compl\xE8te avec des sections repliables En retard/Aujourd\u2019hui/\xC0 venir.","manifest.name":"T\xE2ches","markdown.examples.allTasks":"Toutes les t\xE2ches","markdown.examples.completedTasks":"T\xE2ches termin\xE9es","markdown.examples.dayTasks":"T\xE2ches du jour","markdown.examples.filtered":"R\xE9sultats filtr\xE9s","markdown.examples.openTasks":"T\xE2ches ouvertes","markdown.examples.overdueTasks":"T\xE2ches en retard","markdown.examples.weekTasks":"T\xE2ches de cette semaine","plugin.todo.notification.reminder":"Rappel de t\xE2che","plugin.todo.notification.reminderDesc":"Annonce une t\xE2che dat\xE9e \xE0 l\u2019heure de son rappel, m\xEAme toutes fen\xEAtres ferm\xE9es.","todo.action.edit":"Modifier","todo.action.openAttachment":"Pi\xE8ce jointe","todo.action.openInTodo":"Ouvrir dans To-Do","todo.action.openLink":"Lien","todo.action.openNote":"Ouvrir la note","todo.action.showOnMap":"Afficher sur la carte","todo.activity":"Activit\xE9","todo.addAttachment":"Ajouter une pi\xE8ce jointe","todo.attachmentTasks.noFile":"Ouvrez une pi\xE8ce jointe pour voir ses t\xE2ches","todo.attachmentTasks.none":"Aucune t\xE2che pour cette pi\xE8ce jointe","todo.attachmentTasks.title":"T\xE2ches","todo.attachments":"Pi\xE8ces jointes","todo.breakdown.daily":"Quotidien","todo.breakdown.monthly":"Mensuel","todo.breakdown.noDate":"Sans date","todo.breakdown.weekLabel":"Semaine {{count}} \xB7 {{p0}}","todo.breakdown.weekly":"Hebdomadaire","todo.chip.all":"Toutes","todo.chip.noGroup":"Sans groupe","todo.command.editFields":"To-Do: Modifier les champs d\u2019une t\xE2che","todo.command.get":"To-Do: Lire une t\xE2che","todo.command.openTask":"To-Do: Ouvrir une t\xE2che","todo.completed.hide":"Masquer les termin\xE9es","todo.completed.show":"Afficher les termin\xE9es","todo.completed.showAll":"Tout afficher","todo.delete.message":"sera d\xE9finitivement supprim\xE9e.","todo.delete.title":"Supprimer la t\xE2che ?","todo.details":"D\xE9tails","todo.due.overdue":"En retard","todo.due.today":"Aujourd'hui","todo.due.tomorrow":"Demain","todo.due.yesterday":"Hier","todo.edit.done":"Termin\xE9","todo.edit.group":"Groupe","todo.edit.notes":"Notes","todo.edit.schedule":"Planification","todo.edit.tags":"\xC9tiquettes","todo.edit.title":"Modifier la t\xE2che","todo.error.saveDraft":"Impossible d\u2019enregistrer la t\xE2che. Votre brouillon est conserv\xE9 ; modifiez-le pour r\xE9essayer.","todo.fab.newTodo":"Nouvelle t\xE2che","todo.fab.newTodoIn":"Nouvelle t\xE2che dans\u2026","todo.fewerFiles":"Afficher moins","todo.field.actualMinutes":"Minutes suivies","todo.field.attachments":"Pi\xE8ces jointes","todo.field.color":"Couleur","todo.field.completed":"Termin\xE9","todo.field.createdAt":"Cr\xE9\xE9","todo.field.dueDate":"Date d'\xE9ch\xE9ance","todo.field.endDate":"Date de fin","todo.field.endTime":"Heure de fin","todo.field.estimatedMinutes":"Minutes estim\xE9es","todo.field.filePath":"Fichier li\xE9","todo.field.flagged":"Marqu\xE9","todo.field.group":"Groupe","todo.field.history":"Historique du temps","todo.field.id":"Identifiant de la t\xE2che","todo.field.location":"Lieu","todo.field.note":"Notes","todo.field.priority":"Priorit\xE9","todo.field.remindAt":"Rappel","todo.field.reminderFiredAt":"Rappel envoy\xE9","todo.field.startTime":"Heure de d\xE9but","todo.field.status":"Statut","todo.field.statusHistory":"Historique du statut","todo.field.tags":"\xC9tiquettes","todo.field.title":"Titre","todo.field.updatedAt":"Mis \xE0 jour","todo.field.urls":"Liens","todo.fileKind.audio":"Audio","todo.fileKind.code":"Fichier source","todo.fileKind.csv":"Feuille de calcul","todo.fileKind.file":"Fichier","todo.fileKind.generic":"Fichier {{p0}}","todo.fileKind.image":"Image","todo.fileKind.json":"Fichier JSON","todo.fileKind.model3d":"Mod\xE8le 3D","todo.fileKind.pdf":"Document PDF","todo.fileKind.powerpoint":"Pr\xE9sentation","todo.fileKind.text":"Document texte","todo.fileKind.video":"Vid\xE9o","todo.fileKind.word":"Document Word","todo.filters":"Filtres","todo.filters.completed":"Accompli","todo.filters.sort":"Trier par","todo.filters.statusAndCompleted":"Statuts et termin\xE9es","todo.filters.statuses":"Statuts","todo.flag":"Marquer","todo.flagged":"Marqu\xE9e","todo.group.add":"Ajouter","todo.group.cancel":"Annuler","todo.group.deselectAll":"Tout d\xE9s\xE9lectionner","todo.group.manage":"G\xE9rer les groupes","todo.group.selectAll":"Tout s\xE9lectionner","todo.linkedFile":"Fichier li\xE9","todo.location":"Lieu","todo.locationPlaceholder":"Rechercher un lieu\u2026","todo.menu.moveGroup":"D\xE9placer vers le groupe","todo.menu.reschedule":"Replanifier","todo.moreFiles":"+{{p0}} de plus","todo.newTodoIn":"Nouvelle t\xE2che dans {{p0}}","todo.openInCalendar":"Afficher {{p0}} dans le calendrier","todo.openLocation":"Afficher sur la carte","todo.openLocationOf":"Afficher {{p0}} sur la carte","todo.priority.high":"\xC9lev\xE9e","todo.priority.highMeta":"Priorit\xE9 \xE9lev\xE9e","todo.priority.low":"Faible","todo.priority.lowMeta":"Priorit\xE9 faible","todo.priority.medium":"Moyenne","todo.priority.mediumMeta":"Priorit\xE9 moyenne","todo.priority.none":"Aucune","todo.priority.noneMeta":"Sans priorit\xE9","todo.reminderSet":"Rappel d\xE9fini","todo.removeAttachment":"Retirer la pi\xE8ce jointe","todo.removeAttachmentOf":"Retirer {{p0}}","todo.removeLocation":"Supprimer le lieu","todo.removeUrl":"Supprimer le lien","todo.removeUrlOf":"Supprimer le lien {{p0}}","todo.section.someday":"Un jour","todo.section.upcoming":"\xC0 venir","todo.settings.dateBreakdown":"R\xE9partition par date","todo.settings.dateBreakdownDesc":"Organise les panneaux \xE9troits par mois, semaine civile ou jour.","todo.settings.display":"Affichage","todo.settings.smartListReorder":"R\xE9ordonner la liste intelligente","todo.settings.smartLists":"Listes intelligentes","todo.settings.smartListsDesc":"Faites glisser pour r\xE9ordonner, choisissez une couleur et d\xE9sactivez les listes inutilis\xE9es.","todo.settings.statusAdd":"Ajouter un statut","todo.settings.statusColor":"Couleur de {{p0}}","todo.settings.statusLocked":"Statut verrouill\xE9","todo.settings.statusReorder":"R\xE9ordonner le statut","todo.settings.statusShow":"Afficher {{p0}}","todo.settings.statuses":"Statuts","todo.settings.statusesDesc":"\xC0 faire et Accompli sont toujours disponibles. Faites glisser les autres pour les r\xE9ordonner ou d\xE9sactivez-les.","todo.sort.created":"Cr\xE9\xE9","todo.sort.due":"Exigible","todo.sort.name":"Nom","todo.sort.priority":"Priorit\xE9","todo.sort.updated":"Mis \xE0 jour","todo.status.canceled":"Annul\xE9","todo.status.completed":"Accompli","todo.status.deferred":"Report\xE9","todo.status.delegated":"D\xE9l\xE9gu\xE9","todo.status.inProgress":"En cours","todo.status.onHold":"En pause","todo.status.todo":"\xC0 faire","todo.status.waiting":"En attente","todo.swipe.date":"Date et heure","todo.swipe.delete":"Supprimer","todo.swipe.flag":"Marquer","todo.swipe.thisWeekend":"Ce week-end","todo.swipe.tomorrow":"Demain","todo.swipe.unflag":"Retirer la marque","todo.undo.add":'Ajouter la t\xE2che "{{title}}"',"todo.undo.delete":"Supprimer la t\xE2che \xAB {{title}} \xBB","todo.undo.edit":'Modifier la t\xE2che "{{title}}"',"todo.url":"URL","todo.urlPlaceholder":"https://\u2026","todo.view.all":"Tout","todo.view.completed":"Termin\xE9","todo.view.flagged":"Marqu\xE9","todo.view.groups":"Groupes","todo.view.myLists":"Groupes","todo.view.expandGroup":"Afficher les sous-groupes de {{p0}}","todo.view.collapseGroup":"Masquer les sous-groupes de {{p0}}","todo.view.expandAllGroups":"D\xE9plier tous les groupes","todo.view.collapseAllGroups":"Replier tous les groupes","todo.view.scheduled":"Planifi\xE9","todo.view.selectedGroups":"{{count}} groupes","todo.view.today":"Aujourd'hui","todo.compose.addTags":"Ajouter des tags","todo.compose.addDate":"Ajouter une date","todo.compose.time":"Heure","todo.compose.removeTag":"Supprimer le tag {{tag}}","workflow.delivery.title":"\xC9v\xE9nement du workflow indisponible","workflow.delivery.message":"Vos modifications ont \xE9t\xE9 enregistr\xE9es et peuvent \xEAtre annul\xE9es. Un d\xE9clencheur du workflow n\u2019a pas pu \xEAtre transmis ; les actions automatiques peuvent ne pas avoir \xE9t\xE9 ex\xE9cut\xE9es.","workflow.delivery.close":"Fermer","reminders.title":"Rappels","reminders.default":"Par d\xE9faut du plugin","reminders.off":"D\xE9sactiv\xE9","reminders.custom":"Personnalis\xE9","reminders.time":"Heure du rappel","notification.open":"Ouvrir","notification.complete":"Marquer termin\xE9","notification.snooze":"Reporter","notification.minutes":"{{count}} minutes","notification.reminder":"Rappel d\u2019\xE9v\xE9nement","bookmark.view":"T\xE2ches et filtres","bookmark.item":"\xC9l\xE9ment s\xE9lectionn\xE9","auto.20202e09f4e0":"Task completed. Uses committed owner data and authenticated causation.","auto.3bf3805df678":"Attachment task presentation","auto.411ea6e526e9":"Smart lists","auto.41574d6657d9":"Reminder offsets in minutes","auto.4a1a01bd2416":"Task sort","auto.4bed336194a9":"Output","auto.4ce8cd62cc16":"Sidebar task presentation","auto.4cef5a0909e0":"Status filter","auto.50b8668b08e8":"Collapsed task groups","auto.5181762f1182":"Update task. Uses committed owner data and authenticated causation.","auto.5faa59d4bc37":"Result","auto.61b1d6d25f39":"Create task. Uses committed owner data and authenticated causation.","auto.6cc253809c2c":"List tasks","auto.765923ca8842":"Scheduled date grouping","auto.786f4e1893c2":"Delete a local task only if its reviewed modification timestamp still matches. Reuses the owning backend and its reviewed revision checks.","auto.7d5a8fd14322":"Owner-managed runtime state; change it through the owning domain operation.","auto.868f6060f001":"Task updated. Uses committed owner data and authenticated causation.","auto.8db340a4c47c":"Task statuses","auto.922ab0bc03db":"Show completed tasks","auto.9df0e9dafd9b":"Get task","auto.a760f6b812c8":"Get task. Uses committed owner data and authenticated causation.","auto.af20ec58720a":"Complete task","auto.afa852bced4d":"Selected task view","auto.b568d47f2e24":"Input","auto.bb5c306dd985":"Task created. Uses committed owner data and authenticated causation.","auto.cb5e5cd36c6e":"Task search text","auto.de64ae0d4886":"Update task","auto.f0050e6494ed":"List tasks. Uses committed owner data and authenticated causation.","auto.f1f1450ff80a":"Create task","auto.f3f8f99f026e":"Delete a local task only if its reviewed modification timestamp still matches","auto.f73559510ee1":"Complete task. Uses committed owner data and authenticated causation.","todo.table.title":"Titre","todo.table.status":"Statut","todo.table.priority":"Priorit\xE9","todo.table.due":"\xC9ch\xE9ance","todo.table.group":"Groupe","todo.table.tags":"\xC9tiquettes","todo.table.note":"Notes","todo.table.location":"Lieu","todo.table.taskCount":"{{count}} t\xE2ches","todo.table.oneTask":"1 t\xE2che","todo.table.toggleColumns":"Afficher ou masquer les colonnes","todo.table.filterPlaceholder":"Filtrer les t\xE2ches\u2026","todo.table.selectedCount":"{{count}} s\xE9lectionn\xE9es","todo.table.complete":"Terminer","todo.table.deleteTitle":"Supprimer {{count}} t\xE2ches ?","todo.table.deleteMessage":"Les {{count}} t\xE2ches s\xE9lectionn\xE9es seront d\xE9finitivement supprim\xE9es.","todo.table.rowsPerPage":"Lignes par page","todo.table.page":"Page {{page}} sur {{pages}}","todo.table.firstPage":"Aller \xE0 la premi\xE8re page","todo.table.previousPage":"Aller \xE0 la page pr\xE9c\xE9dente","todo.table.nextPage":"Aller \xE0 la page suivante","todo.table.lastPage":"Aller \xE0 la derni\xE8re page","todo.table.empty":"Aucun r\xE9sultat.","todo.settings.section.lists":"Listes et statuts","todo.settings.section.groups":"Groupes","todo.settings.smartListColor":"Couleur de {{p0}}","todo.settings.smartListShow":"Afficher {{p0}}","todo.settings.statusText":"Couleur du texte de {{p0}}","todo.settings.textAuto":"Auto","todo.settings.textWhite":"Blanc","todo.settings.textBlack":"Noir","todo.settings.colStatus":"Statut","todo.settings.colColor":"Couleur","todo.settings.colText":"Texte","todo.settings.colShow":"Afficher","reminders.defaultTitle":"Rappel par d\xE9faut","reminders.defaultDesc":"Utilis\xE9 pour les t\xE2ches avec une heure, sauf si la t\xE2che d\xE9finit le sien.","todo.filters.title":"Filtrer","todo.view.week":"Cette semaine","todo.settings.colList":"Liste","todo.settings.statusStrike":"Barrer {{p0}}","todo.settings.colStrike":"Barr\xE9","todo.table.reorderColumn":"R\xE9ordonner {{p0}}","todo.filters.quickAll":"Afficher tous les statuts","todo.filters.quickOpen":"Afficher uniquement les statuts non termin\xE9s","todo.filters.quickDone":"Afficher uniquement Accompli et Annul\xE9","todo.table.resizeColumn":"Redimensionner {{p0}} (double-clic pour r\xE9initialiser)","todo.table.newRow":"Nouvelle t\xE2che \u2014 saisissez ou collez plusieurs lignes","todo.table.completedCount":"{{count}} accomplies","todo.table.editTitle":"Modifier le titre de {{p0}}","todo.table.editCell":"Modifier {{p0}}","todo.compose.addPlace":"Ajouter un lieu","todo.settings.statusNew":"Nom du nouveau statut","todo.settings.statusNewPlaceholder":"Nouveau statut","todo.settings.statusName":"Nom du statut","todo.settings.statusDone":"{{p0}} compte comme termin\xE9","todo.settings.statusDelete":"Supprimer {{p0}}","todo.settings.statusDeleteTitle":"Supprimer le statut \xAB {{p0}} \xBB ?","todo.settings.statusDeleteMoves":"{{count}} t\xE2ches avec ce statut passeront \xE0 {{p0}}.","todo.settings.statusDeleteUnused":"Aucune t\xE2che n\u2019utilise ce statut.","todo.settings.localGroups":"Groupes propres \xE0 T\xE2ches","todo.settings.localGroupsDesc":"R\xE9serv\xE9s \xE0 T\xE2ches : cr\xE9ez-les, renommez-les, colorez-les et r\xE9organisez-les ici.","todo.settings.useSharedGroups":"Groupes partag\xE9s","todo.settings.useSharedGroupsDesc":"Groupes qu\u2019utilisent aussi Calendrier, Contacts et Espaces de travail. Une modification ici les modifie partout.","todo.settings.useLocalGroups":"Groupes propres \xE0 T\xE2ches","todo.settings.useLocalGroupsDesc":"Groupes qui n\u2019existent que dans T\xE2ches. Aucun autre plugin ne les voit.","todo.settings.localGroupName":"Nom","todo.settings.localGroupColor":"Couleur de {{p0}}","todo.settings.localGroupDelete":"Supprimer {{p0}}","todo.settings.localGroupRemove":"Supprimer le groupe","todo.settings.localGroupRemoveBlocked":"Encore utilis\xE9 par {{count}} t\xE2ches \u2014 d\xE9placez-les dans un autre groupe pour le supprimer","todo.settings.localGroupNew":"Nouveau groupe To-Do","todo.settings.localGroupAdd":"Ajouter","todo.settings.localGroupsSetting":"Groupes To-Do individuels","todo.settings.collapsedGroupsSetting":"Groupes repli\xE9s de la barre lat\xE9rale","todo.settings.groupOrderSetting":"Ordre des groupes de la barre lat\xE9rale","todo.settings.localGroupUsage":"{{count}} t\xE2ches utilisent ce groupe","todo.settings.localGroupNewColor":"Couleur du nouveau groupe","todo.settings.localGroupDuplicate":"Un groupe portant ce nom existe d\xE9j\xE0.","todo.settings.localSubgroupAdd":"Ajouter un sous-groupe","todo.settings.localSubgroupAddTo":"Ajouter un sous-groupe \xE0 {{p0}}","todo.settings.localSubgroupNew":"Nouveau sous-groupe","todo.settings.localGroupRemoveSubgroups":"Contient encore des sous-groupes \u2014 supprimez-les ou d\xE9placez-les d\u2019abord","todo.location.searching":"Recherche\u2026","todo.location.noResults":"Aucun lieu trouv\xE9. Appuyez sur Entr\xE9e pour garder le texte.","todo.location.failed":"Recherche de lieux indisponible. Appuyez sur Entr\xE9e pour garder le texte.","todo.sheet.notesPlaceholder":"Notes","todo.sheet.date":"Date","todo.sheet.place":"Lieu","todo.sheet.attachment":"Pi\xE8ce jointe","todo.sheet.link":"Lien","todo.sheet.unlinkFile":"Dissocier le fichier","todo.file.searchAttachment":"Rechercher un fichier \xE0 joindre","todo.file.searchLinked":"Rechercher le fichier li\xE9 \xE0 cette t\xE2che","todo.file.noResults":"Aucun fichier correspondant.","todo.settings.statusIcon":"Ic\xF4ne du statut","todo.settings.statusIconOf":"Ic\xF4ne de {{p0}}","todo.settings.statusIconHint":"Cliquez \xE0 nouveau sur l\u2019ic\xF4ne choisie pour revenir \xE0 l\u2019ic\xF4ne propre au statut. Ajoutez des fichiers SVG dans {{p0}} ; le nom du fichier est le nom de l\u2019ic\xF4ne.","todo.settings.statusesDescAll":"\xC0 faire et Accompli viennent toujours en premier, gardent leurs propres ic\xF4nes et ne peuvent pas \xEAtre supprim\xE9s. Chaque statut peut \xEAtre renomm\xE9 et changer de couleur ; les autres peuvent aussi recevoir une ic\xF4ne, compter comme termin\xE9s, \xEAtre r\xE9ordonn\xE9s, d\xE9sactiv\xE9s ou supprim\xE9s.","todo.settings.colIcon":"Ic\xF4ne","todo.settings.colDone":"Compte comme termin\xE9","todo.settings.statusRestore":"Restaurer {{count}} statuts int\xE9gr\xE9s supprim\xE9s","reminders.timeBefore":"D\xE9lai avant (hh:mm)","reminders.timeBeforeDesc":"Combien de temps avant le d\xE9but de la t\xE2che, par exemple 00:10 ou 01:30.","reminders.timeInvalid":"Saisissez heures et minutes comme 00:10 (minutes 00\u201359, au plus 168:00).","todo.info.todayTodo":"Aujourd\u2019hui \xE0 faire","todo.info.todayCompleted":"Aujourd\u2019hui termin\xE9es","todo.info.weekTodo":"Cette semaine \xE0 faire","todo.info.weekCompleted":"Cette semaine termin\xE9es","todo.info.allTodo":"Toutes \xE0 faire","todo.info.allCompleted":"Toutes termin\xE9es","todo.task.tab":"T\xE2che","todo.task.empty":"S\xE9lectionnez une t\xE2che dans le tableau pour la voir ici.","todo.task.mapCredit":"\xA9 Contributeurs OpenStreetMap","todo.task.mapOf":"Carte de {{p0}}","todo.task.zoomIn":"Zoom avant","todo.task.zoomOut":"Zoom arri\xE8re","todo.schedule.end":"Fin","todo.schedule.sameDay":"M\xEAme jour","todo.schedule.start":"D\xE9but","todo.sources.title":"Plugins","todo.sources.empty":"Aucun plugin n\u2019affiche d\u2019\xE9l\xE9ments dans To-Do.","todo.sources.show":"Afficher {{p0}}","todo.sources.hide":"Masquer {{p0}}","todo.sources.from":"De {{p0}}","todo.sources.open":"Ouvrir dans {{p0}}","todo.settings.hiddenItemSourcesSetting":"Plugins masqu\xE9s dans les listes","todo.view.collapseSection":"Replier {{p0}}","todo.view.expandSection":"D\xE9plier {{p0}}","todo.sources.selected":"{{count}} plugins","todo.settings.groupsSectionCollapsedSetting":"Section Groupes repli\xE9e","todo.settings.pluginsSectionCollapsedSetting":"Section Plugins repli\xE9e","todo.sources.only":"Seulement {{p0}}","todo.sources.openInCalendar":"Ouvrir dans Calendrier","todo.settings.section.plugins":"Plugins","todo.plugins.description":"Choisissez quels \xE9l\xE9ments de plugins apparaissent dans To-Do. Ces sources ajoutent des \xE9l\xE9ments dat\xE9s d\u2019autres plugins \xE0 c\xF4t\xE9 de vos t\xE2ches.","todo.plugins.empty":"Aucun plugin n\u2019affiche d\u2019\xE9l\xE9ments dans To-Do.","todo.plugins.version":"Version :","todo.plugins.by":"Par","todo.plugins.enable":"Afficher {{p0}} dans To-Do","todo.plugins.disable":"Masquer {{p0}} dans To-Do","todo.plugins.configure":"Configurer {{p0}}"};var mc={"auto.006b85a57ddf":"\u6CA1\u6709\u5339\u914D\u7684\u5F85\u529E\u4E8B\u9879","auto.01e635f27ec2":"\u964D\u5E8F","auto.0379f3c75faa":"To-Do\uFF1A\u7F16\u8F91\u4EFB\u52A1","auto.047d10fd5b0e":"\u5F85\u529E\u4E8B\u9879\u9009\u9879","auto.090ec5f560fc":"\u4EFB\u52A1","auto.0b2982c66cec":"\u4EFB\u52A1\u6807\u7B7E","auto.112f17ac556e":"To-Do\uFF1A\u5217\u51FA\u4EFB\u52A1","auto.13816aca9c25":"\u5B8C\u6210{{p0}}","auto.184c39d1837f":"\u65B0\u5F85\u529E\u4E8B\u9879\u6807\u9898","auto.25097a85052b":"\u6253\u5F00To-Do\u9875\u9762","auto.2fb86192bd77":"To-Do\uFF1A\u5B8C\u6210\u4EFB\u52A1","auto.303631ca5c86":"\u641C\u7D22\u4F60\u7684\u5F85\u529E\u6807\u9898\u3001\u5907\u6CE8\u548C\u6807\u7B7E\u3002","auto.3218ad8a4865":"\u4EFB\u52A1\u94FE\u63A5","auto.33ce417454bf":"\u52A0\u8F7D\u4E2D\u2026","auto.34656b383dd3":"To-Do\uFF1A\u5217\u51FA\u7EC4","auto.34d1bc4daccf":"To-Do\uFF1A\u6DFB\u52A0\u4EFB\u52A1","auto.3fc72a0701ff":"To-Do\uFF1A\u5B8C\u6210\u4EFB\u52A1\uFF08\u5B8C\u6210\uFF09","auto.496cd6a42238":"To-Do\uFF1A\u641C\u7D22\u4EFB\u52A1","auto.4fee0a06b6e4":"\u5347\u5E8F","auto.5301648dcf6b":"\u7F16\u8F91","auto.584186da6898":"\u4EFB\u52A1\u9644\u4EF6","auto.63e08dc2a4e3":"\u5BF9\u5F85\u529E\u4E8B\u9879\u8FDB\u884C\u6392\u5E8F","auto.664764d2200b":"To-Do\uFF1A\u8BBE\u7F6E\u4EFB\u52A1\u72B6\u6001","auto.67300d0fed7c":"\u6E05\u9664\u641C\u7D22","auto.6bf5da9c080b":"\u9009\u9879","auto.70ceb3f38ee9":"\u72B6\u6001\u5386\u53F2\u8BB0\u5F55","auto.77dfd2135f4d":"\u53D6\u6D88","auto.798b29fa6c05":"To-Do\uFF1A\u5220\u9664\u4EFB\u52A1","auto.7be377261c61":"\u641C\u7D22\u5F85\u529E\u4E8B\u9879\u2026 (#tag)","auto.886cbff9d9df":"\u4F18\u5148\u7EA7","auto.88d8206d586a":"\u5F00\u59CB\u65F6\u95F4","auto.a93c9cdad41c":"\u8FD9\u91CC\u4EC0\u4E48\u90FD\u6CA1\u6709\u2014\u2014\u4E00\u5207\u90FD\u6E05\u695A\u4E86\u3002","auto.b5868978587a":"\u52A0\u8F7D\u5F85\u529E\u4E8B\u9879","auto.bae7d5be7082":"\u72B6\u6001","auto.c274dabfd0fe":"\u65B0\u5F85\u529E\u4E8B\u9879","auto.c509ffcf5b5c":"\u5F85\u529E\u4E8B\u9879\u6587\u4EF6","auto.c5e8306a511f":"\u5F85\u529E\u4E8B\u9879\u6807\u9898","auto.c7f73bb54d92":"\u8BBE\u7F6E","auto.cd7800da7f4f":"\u7ED3\u675F\u65F6\u95F4","auto.cec28cbe4204":"\u6CA1\u6709\u5F85\u529E\u4E8B\u9879","auto.cf3d0c76d559":"To-Do\uFF1A\u91CD\u65B0\u6253\u5F00\u4EFB\u52A1","auto.d2f76731e1e1":"\u8212\u9002\u7684\u89C6\u91CE","auto.e0345e9d3092":"\u641C\u7D22\u5F85\u529E\u4E8B\u9879","auto.e3719eae891e":"\u7D27\u51D1\u89C6\u56FE","auto.edbe7ad07b4a":"\u6253\u5F00To-Do","auto.f6fdbe48dc54":"\u5220\u9664","auto.f783bdbe8fa8":"\u7126\u70B9\u4F1A\u8BAE","auto.f93fb4b1ab19":"\u6E05\u9664\u65E5\u5386\u65E5\u671F\u8FC7\u6EE4\u5668","auto.fb3a16f382f8":"\u590D\u5236 Valley \u94FE\u63A5","auto.fdebf6672120":"\u5F85\u529E\u4E8B\u9879","guard.preset.ask-for-writes":"\u5199\u5165\u524D\u8BE2\u95EE","guard.preset.blocked":"\u5DF2\u963B\u6B62","guard.preset.read-only":"\u53EA\u8BFB","guard.preset.recommended":"\u63A8\u8350","manifest.description":"\u7ED3\u6784\u5316\u4EFB\u52A1\u7BA1\u7406\uFF1A\u5DE6\u4FA7\u680F\u6D4F\u89C8\u5668\u3001\u53F3\u4FA7\u680F\u6309\u6587\u4EF6\u5217\u8868\u3001\u9875\u811A\u4E13\u6CE8\u8BA1\u65F6\u5668\uFF0C\u4EE5\u53CA\u5E26\u53EF\u6298\u53E0\u7684\u903E\u671F/\u4ECA\u5929/\u5373\u5C06\u5230\u6765\u5206\u533A\u7684\u5B8C\u6574\u5DE5\u4F5C\u533A\u9875\u9762\u3002","manifest.name":"\u5F85\u529E\u4E8B\u9879","markdown.examples.allTasks":"\u6240\u6709\u4EFB\u52A1","markdown.examples.completedTasks":"\u5DF2\u5B8C\u6210\u4EFB\u52A1","markdown.examples.dayTasks":"\u4ECA\u65E5\u5230\u671F\u4EFB\u52A1","markdown.examples.filtered":"\u7B5B\u9009\u7ED3\u679C","markdown.examples.openTasks":"\u672A\u5B8C\u6210\u4EFB\u52A1","markdown.examples.overdueTasks":"\u903E\u671F\u4EFB\u52A1","markdown.examples.weekTasks":"\u672C\u5468\u5230\u671F\u4EFB\u52A1","plugin.todo.notification.reminder":"\u5F85\u529E\u63D0\u9192","plugin.todo.notification.reminderDesc":"\u5728\u63D0\u9192\u65F6\u95F4\u63D0\u793A\u5E26\u65E5\u671F\u7684\u5F85\u529E\uFF0C\u5373\u4F7F\u5173\u95ED\u6240\u6709\u7A97\u53E3\u4E5F\u4F1A\u89E6\u53D1\u3002","todo.action.edit":"\u7F16\u8F91","todo.action.openAttachment":"\u9644\u4EF6","todo.action.openInTodo":"\u5728\u5F85\u529E\u4E2D\u6253\u5F00","todo.action.openLink":"\u94FE\u63A5","todo.action.openNote":"\u6253\u5F00\u7B14\u8BB0","todo.action.showOnMap":"\u5728\u5730\u56FE\u4E0A\u663E\u793A","todo.activity":"\u6D3B\u52A8","todo.addAttachment":"\u6DFB\u52A0\u9644\u4EF6","todo.attachmentTasks.noFile":"\u6253\u5F00\u9644\u4EF6\u4EE5\u67E5\u770B\u5176\u5F85\u529E\u4E8B\u9879","todo.attachmentTasks.none":"\u6B64\u9644\u4EF6\u6CA1\u6709\u5F85\u529E\u4E8B\u9879","todo.attachmentTasks.title":"\u5F85\u529E\u4E8B\u9879","todo.attachments":"\u9644\u4EF6","todo.breakdown.daily":"\u6309\u65E5","todo.breakdown.monthly":"\u6309\u6708","todo.breakdown.noDate":"\u65E0\u65E5\u671F","todo.breakdown.weekLabel":"\u7B2C {{count}} \u5468 \xB7 {{p0}}","todo.breakdown.weekly":"\u6309\u5468","todo.chip.all":"\u5168\u90E8","todo.chip.noGroup":"\u65E0\u5206\u7EC4","todo.command.editFields":"\u5F85\u529E\uFF1A\u7F16\u8F91\u4EFB\u52A1\u5B57\u6BB5","todo.command.get":"\u5F85\u529E\uFF1A\u83B7\u53D6\u4EFB\u52A1","todo.command.openTask":"\u5F85\u529E\uFF1A\u6253\u5F00\u4EFB\u52A1","todo.completed.hide":"\u9690\u85CF\u5DF2\u5B8C\u6210","todo.completed.show":"\u663E\u793A\u5DF2\u5B8C\u6210","todo.completed.showAll":"\u663E\u793A\u5168\u90E8","todo.delete.message":"\u5C06\u88AB\u6C38\u4E45\u5220\u9664\u3002","todo.delete.title":"\u5220\u9664\u5F85\u529E\u4E8B\u9879\uFF1F","todo.details":"\u8BE6\u7EC6\u4FE1\u606F","todo.due.overdue":"\u903E\u671F","todo.due.today":"\u4ECA\u5929","todo.due.tomorrow":"\u660E\u5929","todo.due.yesterday":"\u6628\u5929","todo.edit.done":"\u5B8C\u6210","todo.edit.group":"\u5206\u7EC4","todo.edit.notes":"\u5907\u6CE8","todo.edit.schedule":"\u65E5\u7A0B","todo.edit.tags":"\u6807\u7B7E","todo.edit.title":"\u7F16\u8F91\u5F85\u529E\u4E8B\u9879","todo.error.saveDraft":"\u65E0\u6CD5\u4FDD\u5B58\u4EFB\u52A1\u3002\u60A8\u7684\u8349\u7A3F\u5DF2\u4FDD\u7559\uFF1B\u8BF7\u7F16\u8F91\u540E\u91CD\u8BD5\u3002","todo.fab.newTodo":"\u65B0\u5EFA\u5F85\u529E","todo.fab.newTodoIn":"\u65B0\u5EFA\u5F85\u529E\u4E8E\u2026","todo.fewerFiles":"\u6536\u8D77","todo.field.actualMinutes":"\u5DF2\u8BB0\u5F55\u5206\u949F\u6570","todo.field.attachments":"\u9644\u4EF6","todo.field.color":"\u989C\u8272","todo.field.completed":"\u5DF2\u5B8C\u6210","todo.field.createdAt":"\u5DF2\u521B\u5EFA","todo.field.dueDate":"\u622A\u6B62\u65E5\u671F","todo.field.endDate":"\u7ED3\u675F\u65E5\u671F","todo.field.endTime":"\u7ED3\u675F\u65F6\u95F4","todo.field.estimatedMinutes":"\u9884\u8BA1\u5206\u949F\u6570","todo.field.filePath":"\u94FE\u63A5\u7684\u6587\u4EF6","todo.field.flagged":"\u5DF2\u6807\u8BB0","todo.field.group":"\u5206\u7EC4","todo.field.history":"\u65F6\u95F4\u8BB0\u5F55","todo.field.id":"\u4EFB\u52A1\u6807\u8BC6","todo.field.location":"\u5730\u70B9","todo.field.note":"\u5907\u6CE8","todo.field.priority":"\u4F18\u5148\u4E8B\u9879","todo.field.remindAt":"\u63D0\u9192","todo.field.reminderFiredAt":"\u63D0\u9192\u5DF2\u53D1\u9001","todo.field.startTime":"\u5F00\u59CB\u65F6\u95F4","todo.field.status":"\u72B6\u6001","todo.field.statusHistory":"\u72B6\u6001\u5386\u53F2\u8BB0\u5F55","todo.field.tags":"\u6807\u7B7E","todo.field.title":"\u6807\u9898","todo.field.updatedAt":"\u5DF2\u66F4\u65B0","todo.field.urls":"\u94FE\u63A5","todo.fileKind.audio":"\u97F3\u9891","todo.fileKind.code":"\u6E90\u4EE3\u7801\u6587\u4EF6","todo.fileKind.csv":"\u7535\u5B50\u8868\u683C","todo.fileKind.file":"\u6587\u4EF6","todo.fileKind.generic":"{{p0}} \u6587\u4EF6","todo.fileKind.image":"\u56FE\u7247","todo.fileKind.json":"JSON \u6587\u4EF6","todo.fileKind.model3d":"3D \u6A21\u578B","todo.fileKind.pdf":"PDF \u6587\u6863","todo.fileKind.powerpoint":"\u6F14\u793A\u6587\u7A3F","todo.fileKind.text":"\u6587\u672C\u6587\u6863","todo.fileKind.video":"\u89C6\u9891","todo.fileKind.word":"Word \u6587\u6863","todo.filters":"\u7B5B\u9009","todo.filters.completed":"\u5DF2\u5B8C\u6210","todo.filters.sort":"\u6392\u5E8F\u65B9\u5F0F","todo.filters.statusAndCompleted":"\u72B6\u6001\u548C\u5DF2\u5B8C\u6210","todo.filters.statuses":"\u72B6\u6001","todo.flag":"\u6807\u8BB0","todo.flagged":"\u5DF2\u6807\u8BB0","todo.group.add":"\u6DFB\u52A0","todo.group.cancel":"\u53D6\u6D88","todo.group.deselectAll":"\u53D6\u6D88\u5168\u9009","todo.group.manage":"\u7BA1\u7406\u5206\u7EC4","todo.group.selectAll":"\u5168\u9009","todo.linkedFile":"\u94FE\u63A5\u7684\u6587\u4EF6","todo.location":"\u5730\u70B9","todo.locationPlaceholder":"\u641C\u7D22\u5730\u70B9\u2026","todo.menu.moveGroup":"\u79FB\u81F3\u5206\u7EC4","todo.menu.reschedule":"\u91CD\u65B0\u5B89\u6392","todo.moreFiles":"+{{p0}} \u4E2A","todo.newTodoIn":"\u5728 {{p0}} \u4E2D\u65B0\u5EFA\u5F85\u529E","todo.openInCalendar":"\u5728\u65E5\u5386\u4E2D\u663E\u793A {{p0}}","todo.openLocation":"\u5728\u5730\u56FE\u4E0A\u663E\u793A","todo.openLocationOf":"\u5728\u5730\u56FE\u4E0A\u663E\u793A {{p0}}","todo.priority.high":"\u9AD8","todo.priority.highMeta":"\u9AD8\u4F18\u5148\u7EA7","todo.priority.low":"\u4F4E","todo.priority.lowMeta":"\u4F4E\u4F18\u5148\u7EA7","todo.priority.medium":"\u4E2D","todo.priority.mediumMeta":"\u4E2D\u4F18\u5148\u7EA7","todo.priority.none":"\u65E0","todo.priority.noneMeta":"\u65E0\u4F18\u5148\u7EA7","todo.reminderSet":"\u5DF2\u8BBE\u7F6E\u63D0\u9192","todo.removeAttachment":"\u79FB\u9664\u9644\u4EF6","todo.removeAttachmentOf":"\u79FB\u9664 {{p0}}","todo.removeLocation":"\u79FB\u9664\u5730\u70B9","todo.removeUrl":"\u79FB\u9664\u94FE\u63A5","todo.removeUrlOf":"\u79FB\u9664\u94FE\u63A5 {{p0}}","todo.section.someday":"\u67D0\u5929","todo.section.upcoming":"\u5373\u5C06\u5230\u6765","todo.settings.dateBreakdown":"\u65E5\u671F\u5206\u7EC4","todo.settings.dateBreakdownDesc":"\u6309\u6708\u3001\u65E5\u5386\u5468\u6216\u65E5\u671F\u6574\u7406\u7A84\u7248\u5F85\u529E\u9762\u677F\u3002","todo.settings.display":"\u663E\u793A","todo.settings.smartListReorder":"\u91CD\u65B0\u6392\u5E8F\u667A\u80FD\u5217\u8868","todo.settings.smartLists":"\u667A\u80FD\u5217\u8868","todo.settings.smartListsDesc":"\u62D6\u52A8\u4EE5\u91CD\u65B0\u6392\u5E8F\uFF0C\u9009\u62E9\u989C\u8272\uFF0C\u5E76\u5173\u95ED\u4E0D\u4F7F\u7528\u7684\u5217\u8868\u3002","todo.settings.statusAdd":"\u6DFB\u52A0\u72B6\u6001","todo.settings.statusColor":"{{p0}} \u7684\u989C\u8272","todo.settings.statusLocked":"\u5DF2\u9501\u5B9A\u72B6\u6001","todo.settings.statusReorder":"\u91CD\u65B0\u6392\u5E8F\u72B6\u6001","todo.settings.statusShow":"\u663E\u793A {{p0}}","todo.settings.statuses":"\u72B6\u6001","todo.settings.statusesDesc":"\u5F85\u529E\u548C\u5DF2\u5B8C\u6210\u59CB\u7EC8\u53EF\u7528\u3002\u62D6\u52A8\u5176\u4ED6\u72B6\u6001\u4EE5\u91CD\u65B0\u6392\u5E8F\uFF0C\u6216\u5C06\u5176\u5173\u95ED\u3002","todo.sort.created":"\u5DF2\u521B\u5EFA","todo.sort.due":"\u5230\u671F\u7684","todo.sort.name":"\u59D3\u540D","todo.sort.priority":"\u4F18\u5148\u4E8B\u9879","todo.sort.updated":"\u5DF2\u66F4\u65B0","todo.status.canceled":"\u5DF2\u53D6\u6D88","todo.status.completed":"\u5DF2\u5B8C\u6210","todo.status.deferred":"\u5DF2\u63A8\u8FDF","todo.status.delegated":"\u5DF2\u59D4\u6D3E","todo.status.inProgress":"\u8FDB\u884C\u4E2D","todo.status.onHold":"\u6682\u7F13","todo.status.todo":"\u5F85\u529E","todo.status.waiting":"\u7B49\u5F85\u4E2D","todo.swipe.date":"\u65E5\u671F\u548C\u65F6\u95F4","todo.swipe.delete":"\u5220\u9664","todo.swipe.flag":"\u6807\u8BB0","todo.swipe.thisWeekend":"\u672C\u5468\u672B","todo.swipe.tomorrow":"\u660E\u5929","todo.swipe.unflag":"\u53D6\u6D88\u6807\u8BB0","todo.undo.add":"\u6DFB\u52A0\u5F85\u529E\u4E8B\u9879\u201C{{title}}\u201D","todo.undo.delete":"\u5220\u9664\u5F85\u529E\u4E8B\u9879\u201C{{title}}\u201D","todo.undo.edit":"\u7F16\u8F91\u5F85\u529E\u4E8B\u9879\u201C{{title}}\u201D","todo.url":"\u7F51\u5740","todo.urlPlaceholder":"https://\u2026","todo.view.all":"\u5168\u90E8","todo.view.completed":"\u5DF2\u5B8C\u6210","todo.view.flagged":"\u5DF2\u6807\u8BB0","todo.view.groups":"\u5206\u7EC4","todo.view.myLists":"\u5206\u7EC4","todo.view.expandGroup":"\u663E\u793A {{p0}} \u7684\u5B50\u5206\u7EC4","todo.view.collapseGroup":"\u9690\u85CF {{p0}} \u7684\u5B50\u5206\u7EC4","todo.view.expandAllGroups":"\u5C55\u5F00\u6240\u6709\u5206\u7EC4","todo.view.collapseAllGroups":"\u6298\u53E0\u6240\u6709\u5206\u7EC4","todo.view.scheduled":"\u5DF2\u8BA1\u5212","todo.view.selectedGroups":"{{count}} \u4E2A\u5206\u7EC4","todo.view.today":"\u4ECA\u5929","todo.compose.addTags":"\u6DFB\u52A0\u6807\u7B7E","todo.compose.addDate":"\u6DFB\u52A0\u65E5\u671F","todo.compose.time":"\u65F6\u95F4","todo.compose.removeTag":"\u79FB\u9664\u6807\u7B7E {{tag}}","workflow.delivery.title":"\u5DE5\u4F5C\u6D41\u4E8B\u4EF6\u4E0D\u53EF\u7528","workflow.delivery.message":"\u66F4\u6539\u5DF2\u4FDD\u5B58\uFF0C\u53EF\u4EE5\u64A4\u9500\u3002\u65E0\u6CD5\u4F20\u9012\u5DE5\u4F5C\u6D41\u89E6\u53D1\u4E8B\u4EF6\uFF0C\u56E0\u6B64\u81EA\u52A8\u64CD\u4F5C\u53EF\u80FD\u5C1A\u672A\u8FD0\u884C\u3002","workflow.delivery.close":"\u5173\u95ED","reminders.title":"\u63D0\u9192","reminders.default":"\u63D2\u4EF6\u9ED8\u8BA4\u503C","reminders.off":"\u5173\u95ED","reminders.custom":"\u81EA\u5B9A\u4E49","reminders.time":"\u63D0\u9192\u65F6\u95F4","notification.open":"\u6253\u5F00","notification.complete":"\u6807\u8BB0\u5B8C\u6210","notification.snooze":"\u7A0D\u540E\u63D0\u9192","notification.minutes":"{{count}} \u5206\u949F","notification.reminder":"\u65E5\u7A0B\u63D0\u9192","bookmark.view":"\u4EFB\u52A1\u4E0E\u7B5B\u9009","bookmark.item":"\u6240\u9009\u9879\u76EE","auto.20202e09f4e0":"Task completed. Uses committed owner data and authenticated causation.","auto.3bf3805df678":"Attachment task presentation","auto.411ea6e526e9":"Smart lists","auto.41574d6657d9":"Reminder offsets in minutes","auto.4a1a01bd2416":"Task sort","auto.4bed336194a9":"Output","auto.4ce8cd62cc16":"Sidebar task presentation","auto.4cef5a0909e0":"Status filter","auto.50b8668b08e8":"Collapsed task groups","auto.5181762f1182":"Update task. Uses committed owner data and authenticated causation.","auto.5faa59d4bc37":"Result","auto.61b1d6d25f39":"Create task. Uses committed owner data and authenticated causation.","auto.6cc253809c2c":"List tasks","auto.765923ca8842":"Scheduled date grouping","auto.786f4e1893c2":"Delete a local task only if its reviewed modification timestamp still matches. Reuses the owning backend and its reviewed revision checks.","auto.7d5a8fd14322":"Owner-managed runtime state; change it through the owning domain operation.","auto.868f6060f001":"Task updated. Uses committed owner data and authenticated causation.","auto.8db340a4c47c":"Task statuses","auto.922ab0bc03db":"Show completed tasks","auto.9df0e9dafd9b":"Get task","auto.a760f6b812c8":"Get task. Uses committed owner data and authenticated causation.","auto.af20ec58720a":"Complete task","auto.afa852bced4d":"Selected task view","auto.b568d47f2e24":"Input","auto.bb5c306dd985":"Task created. Uses committed owner data and authenticated causation.","auto.cb5e5cd36c6e":"Task search text","auto.de64ae0d4886":"Update task","auto.f0050e6494ed":"List tasks. Uses committed owner data and authenticated causation.","auto.f1f1450ff80a":"Create task","auto.f3f8f99f026e":"Delete a local task only if its reviewed modification timestamp still matches","auto.f73559510ee1":"Complete task. Uses committed owner data and authenticated causation.","todo.table.title":"\u6807\u9898","todo.table.status":"\u72B6\u6001","todo.table.priority":"\u4F18\u5148\u7EA7","todo.table.due":"\u622A\u6B62","todo.table.group":"\u5206\u7EC4","todo.table.tags":"\u6807\u7B7E","todo.table.note":"\u5907\u6CE8","todo.table.location":"\u5730\u70B9","todo.table.taskCount":"{{count}} \u4E2A\u4EFB\u52A1","todo.table.oneTask":"1 \u4E2A\u4EFB\u52A1","todo.table.toggleColumns":"\u663E\u793A\u6216\u9690\u85CF\u5217","todo.table.filterPlaceholder":"\u7B5B\u9009\u4EFB\u52A1\u2026","todo.table.selectedCount":"\u5DF2\u9009 {{count}} \u9879","todo.table.complete":"\u5B8C\u6210","todo.table.deleteTitle":"\u5220\u9664 {{count}} \u4E2A\u4EFB\u52A1\uFF1F","todo.table.deleteMessage":"\u6240\u9009\u7684 {{count}} \u4E2A\u4EFB\u52A1\u5C06\u88AB\u6C38\u4E45\u5220\u9664\u3002","todo.table.rowsPerPage":"\u6BCF\u9875\u884C\u6570","todo.table.page":"\u7B2C {{page}} \u9875\uFF0C\u5171 {{pages}} \u9875","todo.table.firstPage":"\u8F6C\u5230\u7B2C\u4E00\u9875","todo.table.previousPage":"\u8F6C\u5230\u4E0A\u4E00\u9875","todo.table.nextPage":"\u8F6C\u5230\u4E0B\u4E00\u9875","todo.table.lastPage":"\u8F6C\u5230\u6700\u540E\u4E00\u9875","todo.table.empty":"\u65E0\u7ED3\u679C\u3002","todo.settings.section.lists":"\u5217\u8868\u548C\u72B6\u6001","todo.settings.section.groups":"\u5206\u7EC4","todo.settings.smartListColor":"{{p0}} \u7684\u989C\u8272","todo.settings.smartListShow":"\u663E\u793A {{p0}}","todo.settings.statusText":"{{p0}} \u7684\u6587\u5B57\u989C\u8272","todo.settings.textAuto":"\u81EA\u52A8","todo.settings.textWhite":"\u767D\u8272","todo.settings.textBlack":"\u9ED1\u8272","todo.settings.colStatus":"\u72B6\u6001","todo.settings.colColor":"\u989C\u8272","todo.settings.colText":"\u6587\u5B57","todo.settings.colShow":"\u663E\u793A","reminders.defaultTitle":"\u9ED8\u8BA4\u63D0\u9192","reminders.defaultDesc":"\u7528\u4E8E\u6709\u65F6\u95F4\u7684\u4EFB\u52A1\uFF0C\u9664\u975E\u4EFB\u52A1\u8BBE\u7F6E\u4E86\u81EA\u5DF1\u7684\u63D0\u9192\u3002","todo.filters.title":"\u7B5B\u9009","todo.view.week":"\u672C\u5468","todo.settings.colList":"\u5217\u8868","todo.settings.statusStrike":"\u4E3A {{p0}} \u6DFB\u52A0\u5220\u9664\u7EBF","todo.settings.colStrike":"\u5220\u9664\u7EBF","todo.table.reorderColumn":"\u91CD\u65B0\u6392\u5E8F {{p0}}","todo.filters.quickAll":"\u663E\u793A\u6240\u6709\u72B6\u6001","todo.filters.quickOpen":"\u4EC5\u663E\u793A\u672A\u5B8C\u6210\u7684\u72B6\u6001","todo.filters.quickDone":"\u4EC5\u663E\u793A\u5DF2\u5B8C\u6210\u548C\u5DF2\u53D6\u6D88","todo.table.resizeColumn":"\u8C03\u6574 {{p0}} \u5BBD\u5EA6\uFF08\u53CC\u51FB\u91CD\u7F6E\uFF09","todo.table.newRow":"\u65B0\u4EFB\u52A1 \u2014 \u8F93\u5165\u6216\u7C98\u8D34\u591A\u884C","todo.table.completedCount":"{{count}} \u5DF2\u5B8C\u6210","todo.table.editTitle":"\u7F16\u8F91 {{p0}} \u7684\u6807\u9898","todo.table.editCell":"\u7F16\u8F91{{p0}}","todo.compose.addPlace":"\u6DFB\u52A0\u5730\u70B9","todo.settings.statusNew":"\u65B0\u72B6\u6001\u540D\u79F0","todo.settings.statusNewPlaceholder":"\u65B0\u72B6\u6001","todo.settings.statusName":"\u72B6\u6001\u540D\u79F0","todo.settings.statusDone":"{{p0}} \u89C6\u4E3A\u5DF2\u5B8C\u6210","todo.settings.statusDelete":"\u5220\u9664 {{p0}}","todo.settings.statusDeleteTitle":"\u5220\u9664\u72B6\u6001\u201C{{p0}}\u201D\uFF1F","todo.settings.statusDeleteMoves":"\u5904\u4E8E\u6B64\u72B6\u6001\u7684 {{count}} \u4E2A\u4EFB\u52A1\u5C06\u6539\u4E3A {{p0}}\u3002","todo.settings.statusDeleteUnused":"\u6CA1\u6709\u4EFB\u52A1\u4F7F\u7528\u6B64\u72B6\u6001\u3002","todo.settings.localGroups":"\u4EC5\u9650\u5F85\u529E\u4E8B\u9879\u7684\u5206\u7EC4","todo.settings.localGroupsDesc":"\u4EC5\u5C5E\u4E8E\u5F85\u529E\u4E8B\u9879\uFF1A\u5728\u6B64\u521B\u5EFA\u3001\u91CD\u547D\u540D\u3001\u7740\u8272\u548C\u6392\u5E8F\u3002","todo.settings.useSharedGroups":"\u5171\u4EAB\u5206\u7EC4","todo.settings.useSharedGroupsDesc":"\u65E5\u5386\u3001\u8054\u7CFB\u4EBA\u548C\u5DE5\u4F5C\u533A\u4E5F\u4F1A\u4F7F\u7528\u7684\u5206\u7EC4\u3002\u5728\u6B64\u5904\u7684\u66F4\u6539\u4F1A\u540C\u6B65\u5230\u6240\u6709\u5730\u65B9\u3002","todo.settings.useLocalGroups":"\u4EC5\u9650\u5F85\u529E\u4E8B\u9879\u7684\u5206\u7EC4","todo.settings.useLocalGroupsDesc":"\u4EC5\u5B58\u5728\u4E8E\u5F85\u529E\u4E8B\u9879\u4E2D\u7684\u5206\u7EC4\u3002\u5176\u4ED6\u63D2\u4EF6\u90FD\u770B\u4E0D\u5230\u5B83\u4EEC\u3002","todo.settings.localGroupName":"\u540D\u79F0","todo.settings.localGroupColor":"{{p0}} \u7684\u989C\u8272","todo.settings.localGroupDelete":"\u5220\u9664 {{p0}}","todo.settings.localGroupRemove":"\u79FB\u9664\u5206\u7EC4","todo.settings.localGroupRemoveBlocked":"\u4ECD\u6709 {{count}} \u4E2A\u4EFB\u52A1\u5728\u4F7F\u7528 \u2014 \u5C06\u5B83\u4EEC\u79FB\u5230\u5176\u4ED6\u5206\u7EC4\u540E\u624D\u80FD\u5220\u9664","todo.settings.localGroupNew":"\u65B0\u7684\u5F85\u529E\u5206\u7EC4","todo.settings.localGroupAdd":"\u6DFB\u52A0","todo.settings.localGroupsSetting":"\u72EC\u7ACB\u5F85\u529E\u5206\u7EC4","todo.settings.collapsedGroupsSetting":"\u4FA7\u8FB9\u680F\u4E2D\u6298\u53E0\u7684\u5206\u7EC4","todo.settings.groupOrderSetting":"\u4FA7\u8FB9\u680F\u5206\u7EC4\u7684\u987A\u5E8F","todo.settings.localGroupUsage":"{{count}} \u4E2A\u4EFB\u52A1\u4F7F\u7528\u6B64\u5206\u7EC4","todo.settings.localGroupNewColor":"\u65B0\u5206\u7EC4\u7684\u989C\u8272","todo.settings.localGroupDuplicate":"\u5DF2\u5B58\u5728\u540C\u540D\u5206\u7EC4\u3002","todo.settings.localSubgroupAdd":"\u6DFB\u52A0\u5B50\u5206\u7EC4","todo.settings.localSubgroupAddTo":"\u4E3A {{p0}} \u6DFB\u52A0\u5B50\u5206\u7EC4","todo.settings.localSubgroupNew":"\u65B0\u5B50\u5206\u7EC4","todo.settings.localGroupRemoveSubgroups":"\u4ECD\u6709\u5B50\u5206\u7EC4 \u2014 \u8BF7\u5148\u79FB\u9664\u6216\u79FB\u52A8\u5B83\u4EEC","todo.location.searching":"\u6B63\u5728\u641C\u7D22\u2026","todo.location.noResults":"\u672A\u627E\u5230\u5730\u70B9\u3002\u6309\u56DE\u8F66\u4FDD\u7559\u6587\u672C\u3002","todo.location.failed":"\u5730\u70B9\u641C\u7D22\u4E0D\u53EF\u7528\u3002\u6309\u56DE\u8F66\u4FDD\u7559\u6587\u672C\u3002","todo.sheet.notesPlaceholder":"\u5907\u6CE8","todo.sheet.date":"\u65E5\u671F","todo.sheet.place":"\u5730\u70B9","todo.sheet.attachment":"\u9644\u4EF6","todo.sheet.link":"\u94FE\u63A5","todo.sheet.unlinkFile":"\u53D6\u6D88\u5173\u8054\u6587\u4EF6","todo.file.searchAttachment":"\u67E5\u627E\u8981\u9644\u52A0\u7684\u6587\u4EF6","todo.file.searchLinked":"\u67E5\u627E\u6B64\u4EFB\u52A1\u6240\u5C5E\u7684\u6587\u4EF6","todo.file.noResults":"\u6CA1\u6709\u5339\u914D\u7684\u6587\u4EF6\u3002","todo.settings.statusIcon":"\u72B6\u6001\u56FE\u6807","todo.settings.statusIconOf":"{{p0}} \u7684\u56FE\u6807","todo.settings.statusIconHint":"\u518D\u6B21\u70B9\u51FB\u6240\u9009\u56FE\u6807\u5373\u53EF\u6062\u590D\u8BE5\u72B6\u6001\u81EA\u5E26\u7684\u56FE\u6807\u3002\u5C06 SVG \u6587\u4EF6\u6DFB\u52A0\u5230 {{p0}}\uFF1B\u6587\u4EF6\u540D\u5373\u56FE\u6807\u540D\u79F0\u3002","todo.settings.statusesDescAll":"\u201C\u5F85\u529E\u201D\u548C\u201C\u5DF2\u5B8C\u6210\u201D\u59CB\u7EC8\u6392\u5728\u6700\u524D\uFF0C\u4FDD\u7559\u5404\u81EA\u7684\u56FE\u6807\uFF0C\u4E14\u65E0\u6CD5\u5220\u9664\u3002\u6BCF\u4E2A\u72B6\u6001\u90FD\u53EF\u4EE5\u91CD\u547D\u540D\u548C\u66F4\u6539\u989C\u8272\uFF1B\u5176\u4ED6\u72B6\u6001\u8FD8\u53EF\u4EE5\u8BBE\u7F6E\u56FE\u6807\u3001\u6807\u8BB0\u4E3A\u5B8C\u6210\u3001\u91CD\u65B0\u6392\u5E8F\u3001\u5173\u95ED\u6216\u5220\u9664\u3002","todo.settings.colIcon":"\u56FE\u6807","todo.settings.colDone":"\u89C6\u4E3A\u5DF2\u5B8C\u6210","todo.settings.statusRestore":"\u6062\u590D {{count}} \u4E2A\u5DF2\u5220\u9664\u7684\u5185\u7F6E\u72B6\u6001","reminders.timeBefore":"\u63D0\u524D\u65F6\u95F4 (hh:mm)","reminders.timeBeforeDesc":"\u4EFB\u52A1\u5F00\u59CB\u524D\u591A\u4E45\uFF0C\u4F8B\u5982 00:10 \u6216 01:30\u3002","reminders.timeInvalid":"\u8BF7\u8F93\u5165\u5982 00:10 \u7684\u5C0F\u65F6\u548C\u5206\u949F\uFF08\u5206\u949F 00\u201359\uFF0C\u6700\u591A 168:00\uFF09\u3002","todo.info.todayTodo":"\u4ECA\u5929\u5F85\u529E","todo.info.todayCompleted":"\u4ECA\u5929\u5DF2\u5B8C\u6210","todo.info.weekTodo":"\u672C\u5468\u5F85\u529E","todo.info.weekCompleted":"\u672C\u5468\u5DF2\u5B8C\u6210","todo.info.allTodo":"\u5168\u90E8\u5F85\u529E","todo.info.allCompleted":"\u5168\u90E8\u5DF2\u5B8C\u6210","todo.task.tab":"\u4EFB\u52A1","todo.task.empty":"\u5728\u8868\u683C\u4E2D\u9009\u62E9\u4E00\u4E2A\u4EFB\u52A1\u5373\u53EF\u5728\u6B64\u67E5\u770B\u3002","todo.task.mapCredit":"\xA9 OpenStreetMap \u8D21\u732E\u8005","todo.task.mapOf":"{{p0}} \u7684\u5730\u56FE","todo.task.zoomIn":"\u653E\u5927","todo.task.zoomOut":"\u7F29\u5C0F","todo.schedule.end":"\u7ED3\u675F","todo.schedule.sameDay":"\u540C\u4E00\u5929","todo.schedule.start":"\u5F00\u59CB","todo.sources.title":"\u63D2\u4EF6","todo.sources.empty":"\u6CA1\u6709\u63D2\u4EF6\u5728\u5F85\u529E\u4E2D\u5217\u51FA\u6761\u76EE\u3002","todo.sources.show":"\u663E\u793A {{p0}}","todo.sources.hide":"\u9690\u85CF {{p0}}","todo.sources.from":"\u6765\u81EA {{p0}}","todo.sources.open":"\u5728 {{p0}} \u4E2D\u6253\u5F00","todo.settings.hiddenItemSourcesSetting":"\u5217\u8868\u4E2D\u9690\u85CF\u7684\u63D2\u4EF6","todo.view.collapseSection":"\u6298\u53E0{{p0}}","todo.view.expandSection":"\u5C55\u5F00{{p0}}","todo.sources.selected":"{{count}} \u4E2A\u63D2\u4EF6","todo.settings.groupsSectionCollapsedSetting":"\u5206\u7EC4\u533A\u57DF\u5DF2\u6298\u53E0","todo.settings.pluginsSectionCollapsedSetting":"\u63D2\u4EF6\u533A\u57DF\u5DF2\u6298\u53E0","todo.sources.only":"\u4EC5 {{p0}}","todo.sources.openInCalendar":"\u5728\u65E5\u5386\u4E2D\u6253\u5F00","todo.settings.section.plugins":"\u63D2\u4EF6","todo.plugins.description":"\u9009\u62E9\u54EA\u4E9B\u63D2\u4EF6\u6761\u76EE\u663E\u793A\u5728\u5F85\u529E\u4E2D\u3002\u8FD9\u4E9B\u6765\u6E90\u4F1A\u5728\u4F60\u7684\u4EFB\u52A1\u65C1\u6DFB\u52A0\u6765\u81EA\u5176\u4ED6\u63D2\u4EF6\u7684\u5E26\u65E5\u671F\u6761\u76EE\u3002","todo.plugins.empty":"\u6CA1\u6709\u63D2\u4EF6\u5728\u5F85\u529E\u4E2D\u5217\u51FA\u6761\u76EE\u3002","todo.plugins.version":"\u7248\u672C\uFF1A","todo.plugins.by":"\u4F5C\u8005","todo.plugins.enable":"\u5728\u5F85\u529E\u4E2D\u663E\u793A {{p0}}","todo.plugins.disable":"\u5728\u5F85\u529E\u4E2D\u9690\u85CF {{p0}}","todo.plugins.configure":"\u914D\u7F6E {{p0}}"};var fc={en:lc,de:cc,es:uc,fr:pc,"zh-CN":mc};function Sa(e,t){return(fc.en[e]??e).replace(/\{\{([^}]+)\}\}/g,(n,i)=>String(t?.[i]??""))}var gc=Sa,hc=Sa;function bc(e){e.ui.registerCatalogs(fc),hc=(t,r)=>{let n=e.ui.t(t,r);return n===t?Sa(t,r):n}}function d(e,t){return hc(e,t)}var yc={open:"todo.status.todo",inprogress:"todo.status.inProgress",waiting:"todo.status.waiting",onhold:"todo.status.onHold",delegated:"todo.status.delegated",deferred:"todo.status.deferred",completed:"todo.status.completed",canceled:"todo.status.canceled"},Ag={normal:"todo.priority.none",low:"todo.priority.low",medium:"todo.priority.medium",high:"todo.priority.high"},Ig={normal:"todo.priority.noneMeta",low:"todo.priority.lowMeta",medium:"todo.priority.mediumMeta",high:"todo.priority.highMeta"},wc=()=>{};function vc(e){wc=e}function xc(e){let t=yc[e];return t?d(t):e}function mt(e,t=""){if(e===null||e==="open")return d("todo.status.todo");let r=wc(e);if(r)return r;let n=yc[e];return n?d(n):t||e}function Fe(e){return d(Ag[e])}function Tc(e){return d(Ig[e])}function Ng(e){if(typeof e!="string"||!Gn(e))return!1;let t=_r(e);if(!t)return!1;let r=Ji();return r.colors.some(n=>n.id===t)||r.archived.some(n=>n.id===t)}function ns(e){let t=e&&typeof e=="object"?e:{},r=Un(t.custom),n=new Set(r.map(E=>E.id)),i=Array.isArray(t.active)?t.active:yo,s=[];for(let E of i)typeof E!="string"||!(ia.has(E)||n.has(E))||s.includes(E)||s.push(E);let a=[...qo,...r.map(E=>E.id)],l=E=>E&&typeof E=="object"?E:{},p=l(t.colors),c=Object.fromEntries(a.map(E=>{let N=Ho.get(E)?.color??$n;return[E,Ng(p[E])?p[E]:N]})),u=l(t.textColors),m=Object.fromEntries(a.map(E=>[E,na.includes(u[E])?u[E]:"auto"])),h=l(t.strikethrough),y=Object.fromEntries(a.map(E=>[E,typeof h[E]=="boolean"?h[E]:Ll.includes(E)||r.some(N=>N.id===E&&N.done)])),w="text",x=(E,N)=>typeof E=="string"?E.replace(/[\u0000-\u001f]/g," ").trim().slice(0,N):"",S=(Array.isArray(t.removed)?t.removed:[]).filter(E=>typeof E=="string"&&ia.has(E)),C=Object.fromEntries(a.map(E=>[E,x(l(t.labels)[E],Wo)]).filter(([,E])=>E)),L=Object.fromEntries(a.filter(E=>E!=="open"&&E!=="completed").map(E=>[E,x(l(t.icons)[E],80)]).filter(([,E])=>E&&/^[^/\\]+$/.test(E))),D=Object.fromEntries(yo.map(E=>[E,l(t.done)[E]]).filter(([E,N])=>typeof N=="boolean"&&N!==Ho.get(E)?.done));return{active:s.filter(E=>!S.includes(E)),custom:r,colors:c,textColors:m,strikethrough:y,style:w,labels:C,icons:L,done:D,removed:[...new Set(S)]}}var qr=null;function Oe(){let e=b?.settings.get()[Fn],t=Ji();if(qr&&qr.raw===e&&qr.palette===t)return qr.value;let r=ns(e);return qr={raw:e,palette:t,value:r},r}function Sc(e){b.settings.set(Fn,ns(e))}vc(e=>{let t=Oe();return t.labels[e]??t.custom.find(r=>r.id===e)?.label});function Eo(e=Oe()){return[...qo,...e.custom.map(t=>t.id)]}function oo(e,t=Oe()){return da(e,t)}function Ie(e,t){return Ol(e,t??Oe())}function Pg(e){return`todo-st-${e}`}function Lg(e,t=Oe()){let r=t.textColors[e];return r==="white"?"#ffffff":r==="black"?"#000000":Bt(t.colors[e]??$n)}function Ae(e,t=Oe()){let r=e&&ct(e)?t.custom.find(i=>i.id===e):void 0;if(r)return{id:r.id,labelKey:"",label:r.label,color:t.colors[r.id]??$n,done:r.done,cls:Pg(r.id),locked:!1,custom:!0};let n=e&&Ho.get(e)||sa[0];return{...n,label:t.labels[n.id]??mt(n.id),done:t.done[n.id]??n.done,color:t.colors[n.id],custom:!1}}function rs(e=Oe()){return[Ae("open",e),Ae("completed",e),...e.active.map(t=>Ae(t,e))]}function Co(){return rs().map(e=>e.id)}function kc(e){return e==="open"||e==="completed"||Oe().active.includes(e)}function ft(){let[e,t]=o.useState(()=>rs());return o.useEffect(()=>b.settings.subscribe(()=>t(rs())),[]),e}function Yr(e,t=Co()){if(e==="all")return"all";let r=typeof e=="string"?[e]:Array.isArray(e)?e:[],n=t.filter(i=>r.includes(i));return n.length?n:"all"}function ss(e,t){return t==="all"||t.includes(ke(e))}function Pt(){return rs().map(e=>({status:e.id==="open"?null:e.id,labelKey:e.labelKey,label:e.label,cls:e.cls,color:Se(e.color)}))}function Og(){let e=Oe();return Eo(e).map(t=>{let r=Ae(t,e),n=Se(r.color),i=Lg(t,e),s=e.strikethrough[t]?`.todo-row[data-status="${t}"] h4 .todo-title-md,.todo-table-row[data-status="${t}"] .todo-table-title-text{text-decoration:line-through}`:"";return`.${r.cls}{color:${n}}.todo-detail-field[data-status="${t}"] .select-field-value{color:${n}}.todo-status-pill[data-status="${t}"]{background:${n};color:${i}}`+s}).join("")}function Ec(){let[e,t]=o.useState(()=>Oe().style);return o.useEffect(()=>b.settings.subscribe(()=>t(Oe().style)),[]),e}function Cc(){let e="notes-todo-status-palette",t=document.getElementById(e);t||(t=document.createElement("style"),t.id=e,document.head.appendChild(t)),t.dataset.todoStatusPalette="true";let r=()=>{t.textContent=Og()};r();let n=b.settings.subscribe(r);return()=>{n(),document.getElementById(e)===t&&t.remove()}}var Mg=200,ka=new WeakMap;function _g(e){let t=ka.get(e);if(t)return t;let r={dirty:new Set,full:!0},n=qn.map(i=>e.api.data.dataset(i).subscribe(s=>{if(r.full)return;let a=Ml(s,i);if(!a){r.full=!0,r.dirty.clear();return}for(let l of a)r.dirty.add(l);r.dirty.size>Mg&&(r.full=!0,r.dirty.clear())}));return e.onDispose(()=>{n.forEach(i=>i()),ka.delete(e)}),ka.set(e,r),t=r,t}var is=new WeakMap;function Gg(e){let t=is.get(e);if(!t){let r=e.api.backend.call("records.completionReady").then(n=>n===!0,()=>!1);r.then(n=>{!n&&is.get(e)===r&&is.delete(e)}),is.set(e,r),t=r}return t}async function Dc(e,t,r){let n=[],i=new Map,s=Je(e.api.getState().groups);for(let p=0;p<(r?.length??1);p+=100){let{tasks:c,relations:u}=await pa(e,!1,r?.slice(p,p+100));for(let m of c)typeof m.completedAt=="string"&&m.completedAt&&i.set(String(m.id),m.completedAt);n.push(...Yt(c,u,s))}let a=t?[]:n.filter(p=>!i.has(p.id)).map(p=>p.id),l=a.length?await dc(e.api,a,e.assertActive,()=>Eo()):new Map;return n.map(p=>{let c=i.get(p.id);return{...p,historyLoaded:!1,completionSummary:c?{changedAt:c}:l.get(p.id)??null}})}function et(e=ye()){try{e.assertActive()}catch(t){return Promise.reject(t)}return Gg(e).then(t=>zg(e,t))}function zg(e,t){let r=_g(e);return Ur(e,"list",qn,"",async()=>{let n=JSON.stringify(Je(e.api.getState().groups));if(r.full||!r.value||r.groups!==n){r.full=!1,r.dirty.clear();try{r.value=await Dc(e,t),r.groups=n}catch(c){throw r.full=!0,c}return r.value}if(!r.dirty.size)return r.value;let i=[...r.dirty];r.dirty.clear();let s;try{s=await Dc(e,t,i)}catch(c){for(let u of i)r.dirty.add(u);throw c}let a=new Map(s.map(c=>[c.id,c])),l=new Set(i),p=[];for(let c of r.value)if(!l.has(c.id))p.push(c);else{let u=a.get(c.id);u&&(p.push(u),a.delete(c.id))}return p.push(...a.values()),r.value=p,p})}var Ea="localGroups",Xr=200,or=60,tr=(e,t)=>typeof e=="string"?e.replace(/[\u0000-\u001f]/g," ").trim().slice(0,t):"";function Ca(){return`local-${crypto.randomUUID().replace(/-/g,"").slice(0,12)}`}function Da(e,t=[]){if(!Array.isArray(e))return[];let r=new Set(t.flatMap(s=>[s.name,...s.aliases??[]]).map(ee)),n=new Set,i=[];for(let s of e){if(!s||typeof s!="object")continue;let a=s,l=tr(a.id,64),p=tr(a.name,or),c=tr(a.color,64);if(!/^local-[a-z0-9]{1,32}$/.test(l)||n.has(l)||!p||r.has(ee(p))||!c)continue;let u=Array.isArray(a.aliases)?[...new Set(a.aliases.map(h=>tr(h,or)).filter(h=>h&&ee(h)!==ee(p)&&!r.has(ee(h))))].slice(0,20):[];n.add(l),r.add(ee(p)),u.forEach(h=>r.add(ee(h)));let m=tr(a.parent,64);if(i.push({id:l,name:p,color:c,...u.length?{aliases:u}:{},.../^local-[a-z0-9]{1,32}$/.test(m)?{parent:m}:{}}),i.length>=Xr)break}return jo(i)}function Ac(e,t){let r=tr(t,or);if(!r||r===e.name)return e;let n=[...new Set([...e.aliases??[],e.name])].filter(i=>ee(i)!==ee(r));return{...e,name:r,...n.length?{aliases:n}:{}}}function Aa(e,t){return[...e,...t.map(r=>({id:r.id,name:r.name,color:r.color,...r.aliases?{aliases:r.aliases}:{},...r.parent?{parent:r.parent}:{}}))]}var Ma="useSharedGroups",_a="useLocalGroups";function Na(){let e=b?.settings.get()??{};return{shared:e[Ma]!==!1,local:e[_a]!==!1}}function as(){return Je(b?.getState().groups)}var Pc=()=>Da(b?.settings.get()[Ea],as()),Ga=null,Pa=new Set;function Ic(e){Ga=e,Wr();for(let t of[...Pa])t()}function rr(){return Ga?.groups??Pc()}async function za(e){let t={groups:Da(e,as())};Ic(t);let r=()=>{Ga===t&&Ic(null)};try{await b.settings.set(Ea,t.groups)}catch(a){throw r(),a}if(JSON.stringify(Pc())===JSON.stringify(t.groups)){r();return}let n=()=>{i(),clearTimeout(s),r()},i=b.settings.subscribe(n),s=setTimeout(n,2e3)}var Lc="groupOrder";function Oc(e){let t=b?.settings.get()[Lc],r=Array.isArray(t)?t.filter(i=>typeof i=="string"):[];if(!r.length)return e;let n=new Map(r.map((i,s)=>[i,s]));return e.filter(i=>i.parent===void 0).map((i,s)=>({group:i,at:n.get(i.id)??r.length+s})).sort((i,s)=>i.at-s.at).flatMap(({group:i})=>[i,...e.filter(s=>s.parent===i.id)])}function Do(){return Oc(Aa(as(),rr()))}function st(){let e=Na();return Oc(Aa(e.shared?as():[],e.local?rr():[]))}rc(Do);var Nc;ic(()=>(b&&Nc!==b&&(Nc=b,b.subscribe(Wr),b.settings.subscribe(Wr)),b?Do():[]));function Zr(e){let t=b.subscribe(e),r=b.settings.subscribe(e);return Pa.add(e),()=>{t(),r(),Pa.delete(e)}}function it(){let[e,t]=o.useState(st);return o.useEffect(()=>Zr(()=>t(st())),[]),e}function Mc(){let[e,t]=o.useState(Do);return o.useEffect(()=>Zr(()=>t(Do())),[]),e}function _c(){let[e,t]=o.useState(Na);return o.useEffect(()=>b.settings.subscribe(()=>t(Na())),[]),e}function Gc(){let[e,t]=o.useState(rr);return o.useEffect(()=>Zr(()=>t(rr())),[]),e}var La="collapsedGroups";function Ia(){let e=b?.settings.get()[La];return Array.isArray(e)?e.filter(t=>typeof t=="string"):[]}function zc(){let[e,t]=o.useState(Ia);o.useEffect(()=>b.settings.subscribe(()=>t(i=>{let s=Ia();return s.length===i.length&&s.every((a,l)=>a===i[l])?i:s})),[]);let r=o.useCallback(i=>{let s=Ia(),a=s.includes(i)?s.filter(l=>l!==i):[...s,i];t(a),b.settings.set(La,a)},[]),n=o.useCallback(i=>{t(i),b.settings.set(La,i)},[]);return[o.useMemo(()=>new Set(e),[e]),r,n]}function ds(e){let t=()=>b?.settings.get()[e]===!0,[r,n]=o.useState(t);o.useEffect(()=>b.settings.subscribe(()=>n(t())),[]);let i=o.useCallback(()=>{let s=!t();n(s),b.settings.set(e,s)},[]);return[r,i]}var Oa=e=>/^local-[a-z0-9]{1,32}$/.test(e);function Rc(e,t,r,n,i=!1){let s=st(),a=s.find(h=>h.id===e);if(!a)return null;let l=n>0||n===0&&a.parent!==void 0,p=i&&r==="after"?s.filter(h=>h.parent===t).at(-1):void 0,c=p?Ko(s,e,p.id,"after",!1):Ko(s,e,t,r,l);if(!c||c.parent===null||Oa(c.parent)===Oa(e))return c;let u=s.filter(h=>h.id!==e&&h.parent!==e);return{parent:null,before:u.slice(u.findIndex(h=>h.id===c.parent)+1).find(h=>h.parent===void 0)?.id??null}}async function Ra(e,t){let r=async a=>{Oa(e)?await za(Gr(rr(),e,a)):await b.sharedState.mutateGroup({kind:"move",id:e,...a})};if(t.parent!==null){await r(t);return}let n=Do(),i=n.filter(a=>a.parent===void 0&&a.id!==e).map(a=>a.id),s=t.before===null?-1:i.indexOf(t.before);i.splice(s<0?i.length:s,0,e),await b.settings.set(Lc,i),n.find(a=>a.id===e)?.parent!==void 0&&await r({parent:null,before:null})}function Fc(){let e=ye(),t=!1,r=()=>{et(e).then(i=>{if(e.assertActive(),t)return;let s=new Set(rr().flatMap(a=>[a.name,...a.aliases??[]]).map(ee));e.api.workspace.reportGroupUsage(oa(i.map(a=>a.group).filter(a=>!a||!s.has(ee(a)))))}).catch(()=>{})};r();let n=Xt(r);return()=>{t=!0,n(),e.api.workspace.reportGroupUsage({})}}function Rg(e){let r=e.toLowerCase().match(/^(dd|mm|yyyy)([^a-z])(dd|mm|yyyy)([^a-z])(dd|mm|yyyy)$/);if(!r)return!1;let n=[r[1],r[3],r[5]];return n.includes("dd")&&n.includes("mm")&&n.includes("yyyy")}function Fg(e){let t=e.toLowerCase();return Rg(t)?t:"yyyy-mm-dd"}function $c(e,t){let r=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e.slice(0,10));if(!r)return e;let[,n,i,s]=r;return Fg(t).replace("yyyy",n).replace("mm",i).replace("dd",s)}var $g="ddd d mmm",Ug=new Set(["d","dd","ddd","dddd","mmm","mmmm","yyyy"]);function jg(e){let t=e.trim().toLowerCase().match(/[a-z]+/g);if(!t||t.some(a=>!Ug.has(a)))return!1;let r=t.filter(a=>a==="d"||a==="dd"),n=t.filter(a=>a==="ddd"||a==="dddd"),i=t.filter(a=>a==="mmm"||a==="mmmm"),s=t.filter(a=>a==="yyyy");return r.length===1&&n.length<=1&&i.length===1&&s.length<=1&&new Set(t).size===t.length}function Kg(e){let t=e.trim().toLowerCase().replace(/\s+/g," ");return jg(t)?t:$g}var Jr=new Map;function Vg(e,t,r){let n=`${r??""}:${t}`,i=Jr.get(n);return i||(i=new Intl.DateTimeFormat(r,t[0]==="d"?{weekday:t==="ddd"?"short":"long"}:{month:t==="mmm"?"short":"long"}),Jr.size>=64&&Jr.delete(Jr.keys().next().value),Jr.set(n,i)),i.format(e)}function Uc(e,t,r){let n=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e.slice(0,10));if(!n)return e;let[,i,s,a]=n,l=new Date(Number(i),Number(s)-1,Number(a),12);return Kg(t).replace(/dddd|ddd|dd|d|mmmm|mmm|yyyy/g,p=>p==="d"?String(Number(a)):p==="dd"?a:p==="yyyy"?i:Vg(l,p,r))}var sr=new Intl.Collator(void 0,{sensitivity:"base"}),ir={high:3,medium:2,low:1,normal:0},Kc=/^\d{4}-\d{2}-\d{2}$/,Bg=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/,Hg=/^\d{2}:\d{2}$/,Wg=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/,Vc=(e,t)=>1+Number(e.slice(t,t+2))*100+Number(e.slice(t+3,t+5));function ls(e){return Kc.test(e)?Number(e.slice(0,4))*1e4+Number(e.slice(5,7))*100+Number(e.slice(8,10)):NaN}function qg(e){return e?Kc.test(e)?ls(e)*1e4:Bg.test(e)?ls(e.slice(0,10))*1e4+Vc(e,11):NaN:-1}function cs(e){return Wg.test(e)?Date.parse(e):NaN}var jc=new WeakMap;function Bc(e){let t=jc.get(e);if(t===void 0){let r=e.startTime?Hg.test(e.startTime)?Vc(e.startTime,0):NaN:0,n={due:qg(e.dueDate||""),start:r,priority:ir[e.priority],flagged:e.flagged?1:0,completed:e.completed?1:0,created:cs(e.createdAt),updated:cs(e.updatedAt)};t=typeof e.title=="string"&&Object.values(n).every(Number.isFinite)?n:null,jc.set(e,t)}return t}var us=1024,Yg=64,Xg=2e5,Ye=[],Tt=new Map,nr=0;function Zg(){Ye.forEach((e,t)=>{e.names.key=t*us})}function Jg(e){let t=0,r=Ye.length;for(;t<r;){let a=t+r>>>1,l=sr.compare(e,Ye[a].title);if(l===0){Tt.set(e,Ye[a].names);return}l<0?r=a:t=a+1}let n=t>0?Ye[t-1].names.key:null,i=t<Ye.length?Ye[t].names.key:null,s={key:n===null?i===null?0:i-us:i===null?n+us:(n+i)/2};Ye.splice(t,0,{title:e,names:s}),Tt.set(e,s),(n!==null&&s.key<=n||i!==null&&s.key>=i)&&Zg()}function Qg(e){let t=[...Tt.keys(),...e].sort(sr.compare);Ye=[],Tt.clear(),nr++;for(let r of t){let n=Ye[Ye.length-1];if(n&&sr.compare(n.title,r)===0)Tt.set(r,n.names);else{let i={key:Ye.length*us};Ye.push({title:r,names:i}),Tt.set(r,i)}}}function Hc(e,t){Tt.size>Xg&&eh();let r=null;for(let n=0;n<t.length;n++){let i=t[n];if(i.namesEpoch===nr)continue;let s=Tt.get(e[n].title);s?(i.names=s,i.namesEpoch=nr):(r??(r=new Set)).add(e[n].title)}if(r){if(r.size>Yg)Qg(r);else for(let n of r)Jg(n);for(let n=0;n<t.length;n++){let i=t[n];i.namesEpoch!==nr&&(i.names=Tt.get(e[n].title),i.namesEpoch=nr)}}}function eh(){Ye=[],Tt.clear(),nr++}var th={name:0,priority:1,flagged:2,due:3,created:4,updated:5,sections:6,completion:7,stamp:8},qc=9,oh=5,rh=32,nh=1e5,Yc="order",sh=["order_rows","order_run","order_output","order_sections","order_reset"],Fa=null;function Wc(e){Fa=e}async function ih(e){let t={},r=await e.wasm.instantiate(Yc,{env:t}),n=t.memory;if(!n)throw new Error("order module memory was not handed over");for(let s of sh)if(typeof r.exports[s]!="function")throw new Error(`order module lacks ${s}`);let i=r.exports;return(s,a,l,p,c)=>{let u=i.order_rows(s);if(a(new Float64Array(n.buffer,u,s*qc)),!i.order_run(s,l,p?1:0,c))return null;let m=i.order_output(),h=i.order_sections();return{order:new Uint32Array(n.buffer,m,s),sections:new Uint32Array(n.buffer,h,oh)}}}function Xc(e){let t=!1;return e.wasm?.list().some(r=>r.id===Yc)&&ih(e).then(r=>{t||Wc(r)},r=>console.warn("To-Do order kernel unavailable; sorting in TypeScript",r)),()=>{t=!0,Wc(null)}}function ar(e,t,r={}){let n=e.length;if(!Fa||n<rh||n>nh)return null;let i=t==="sections"?ls(r.today??""):0;if(Number.isNaN(i))return null;let s=new Array(n),a=r.stamp;for(let c=0;c<n;c++){let u=Bc(e[c]);if(!u)return null;if(s[c]=u,!a)continue;let m=a(e[c]);if(u.stampText!==m&&(u.stampText=m,u.stamp=cs(m)),Number.isNaN(u.stamp))return null}Hc(e,s);let l=Fa(n,c=>{for(let u=0,m=0;u<n;u++,m+=qc){let h=s[u];c[m]=h.due,c[m+1]=h.start,c[m+2]=h.priority,c[m+3]=h.flagged,c[m+4]=h.completed,c[m+5]=h.created,c[m+6]=h.updated,c[m+7]=a?h.stamp:0,c[m+8]=h.names.key}},th[t],r.descending===!0,i);if(!l)return null;let p=new Array(n);for(let c=0;c<n;c++)p[c]=e[l.order[c]];return{ordered:p,sections:[...l.sections]}}var tt=[{id:"normal",labelKey:"todo.priority.none",symbol:""},{id:"low",labelKey:"todo.priority.low",symbol:"!"},{id:"medium",labelKey:"todo.priority.medium",symbol:"!!"},{id:"high",labelKey:"todo.priority.high",symbol:"!!!"}],dr={due:"todo.sort.due",priority:"todo.sort.priority",flagged:"todo.flagged",updated:"todo.sort.updated",created:"todo.sort.created",name:"todo.sort.name"};function Ao(e,t){return sr.compare(e.title,t.title)}function Zc(e,t,r){if(r==="name")return Ao(e,t);if(r==="priority"){let s=ir[t.priority]-ir[e.priority];return s!==0?s:Io(e,t)}if(r==="flagged"){let s=+!!t.flagged-+!!e.flagged;return s!==0?s:Io(e,t)}if(r==="due")return Jc(e,t);let n=r==="created"?"createdAt":"updatedAt",i=e[n].localeCompare(t[n]);return i!==0?i:Ao(e,t)}function Jc(e,t,r=!1){let n=e.dueDate||"",i=t.dueDate||"";if(!n&&!i)return Io(e,t);if(!n)return-1;if(!i)return 1;let s=r?i.localeCompare(n):n.localeCompare(i);return s!==0?s:Io(e,t)}function $a(e,t){let r=ir[t.priority]-ir[e.priority];return r!==0?r:Ao(e,t)}function Io(e,t){let r=e.startTime||"",n=t.startTime||"";if(r&&n){let i=r.localeCompare(n);if(i!==0)return i}else{if(r)return-1;if(n)return 1}return $a(e,t)}function Qc(e,t,r){let n=new Map(e.map(s=>[s,t(s)])),i=s=>s===void 0||s==="";return[...e].sort((s,a)=>{let l=n.get(s),p=n.get(a);if(i(l)!==i(p))return i(l)?1:-1;let c=0;return!i(l)&&!i(p)&&(c=typeof l=="number"&&typeof p=="number"?l-p:sr.compare(String(l),String(p))),c!==0?r==="asc"?c:-c:Ao(s,a)})}function lr(e,t,r){let n=ar(e,t,{descending:r==="desc"});return n?n.ordered:t==="due"&&r==="desc"?[...e].sort((i,s)=>Jc(i,s,!0)):[...e].sort(r==="asc"?(i,s)=>Zc(i,s,t):(i,s)=>-Zc(i,s,t))}function Ne(e,t="dd-mm-yyyy"){return e?$c(e,t):""}function cr(e,t){let r=Ne(e,t),n=e.slice(0,4);return r.replace(new RegExp(`[^0-9]?${n}[^0-9]?`),i=>i.length===n.length+2?i[0]:"")}function ps(e,t,r="ddd d mmm"){return Uc(e.slice(0,10),r,t)}function ze(e,t,r,n,i="dd-mm-yyyy"){if(!e)return"";let s=e.slice(0,10);if(s===t)return r.today;let[a,l,p]=s.split("-").map(Number),[c,u,m]=t.split("-").map(Number);if(!a||!l||!p||!c||!u||!m)return Ne(e,i);let h=new Date(a,l-1,p),y=new Date(c,u-1,m),w=Math.round((h.getTime()-y.getTime())/864e5);return w===1?r.tomorrow:w===-1?r.yesterday:w>1&&w<7?h.toLocaleDateString(n,{weekday:"long"}):Ne(e,i)}var vT=new Date(2023,0,1,12);var ah={sunday:0,monday:1,tuesday:2,wednesday:3,thursday:4,friday:5,saturday:6};function Qr(e){return ah[e??""]??1}function eu(e){let t=new Date(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())),r=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-r);let n=new Date(Date.UTC(t.getUTCFullYear(),0,1));return Math.ceil(((t.getTime()-n.getTime())/864e5+1)/7)}function dh(e,t){return(e.getDay()-t+7)%7}function tu(e,t){return new Date(e.getFullYear(),e.getMonth(),e.getDate()-dh(e,t))}function No(e){let[t,r,n]=e.split("-").map(i=>parseInt(i,10));return new Date(t,(r||1)-1,n||1)}var ur=["overdue","today","upcoming","someday","completed"],ou={overdue:"todo.due.overdue",today:"todo.due.today",upcoming:"todo.section.upcoming",someday:"todo.section.someday",completed:"todo.view.completed"},St=(e=new Date)=>ae(e);function ms(e,t=St()){let r={overdue:[],today:[],upcoming:[],someday:[],completed:[]},n=ar(e,"sections",{today:t});if(n){let s=0;return ur.forEach((a,l)=>{r[a]=n.ordered.slice(s,s+=n.sections[l])}),r}for(let s of e){if(s.completed){r.completed.push(s);continue}let a=s.dueDate?.slice(0,10)??"";a?a<t?r.overdue.push(s):a===t?r.today.push(s):r.upcoming.push(s):r.someday.push(s)}let i=(s,a)=>s.dueDate.localeCompare(a.dueDate)||Io(s,a);return r.overdue.sort(i),r.upcoming.sort(i),r.today.sort(Io),r.someday.sort($a),r.completed.sort((s,a)=>a.updatedAt.localeCompare(s.updatedAt)||Ao(s,a)),r}function Ua(e){if(os(e))return e.completionSummary?.changedAt||e.updatedAt||e.createdAt;let t=e.statusHistory??[];for(let r=t.length-1;r>=0;r--){let{to:n,changedAt:i}=t[r];if(n==="completed"||n==="canceled")return i||e.updatedAt||e.createdAt}return e.updatedAt||e.createdAt}function ja(e){let t=new Date(e);return Number.isNaN(t.getTime())?e.slice(0,10):St(t)}function ru(e,t){return ar(e,"stamp",{stamp:r=>t.get(r)})?.ordered??[...e].sort((r,n)=>t.get(n).localeCompare(t.get(r)))}function nu(e){let t=new Map(e.map(i=>[i,Ua(i)])),r=ar(e,"completion",{stamp:i=>t.get(i)})?.ordered??[...e].sort((i,s)=>t.get(s).localeCompare(t.get(i))||Ao(i,s)),n=new Map;for(let i of r){let s=ja(t.get(i)),a=n.get(s);a?a.push(i):n.set(s,[i])}return[...n.entries()].sort(([i],[s])=>s.localeCompare(i)).map(([i,s])=>({key:i,kind:"daily",todos:s}))}function Ka(e,t,r=1,n){let i=n?.dateOf??(l=>l.dueDate?.slice(0,10)??""),s=l=>l?t==="monthly"?l.slice(0,7):t==="daily"?l:St(tu(No(l),r)):"",a=new Map;for(let l of e){let p=s(i(l)),c=a.get(p);c?c.push(l):a.set(p,[l])}return[...a.entries()].sort(([l],[p])=>l===""?-1:p===""?1:p.localeCompare(l)).map(([l,p])=>({key:l,kind:l?t:"none",todos:p}))}function fs(e,t=St()){let r="",n="normal";return{title:e.replace(/(^|\s)@(today|tomorrow|\d{4}-\d{2}-\d{2})(?=\s|$)/gi,(a,l,p)=>{let c=p.toLowerCase();if(c==="today")r=t;else if(c==="tomorrow"){let u=new Date(`${t}T00:00:00`);u.setDate(u.getDate()+1),r=St(u)}else r=p;return l}).replace(/(^|\s)(!{1,3})(?=\s|$)/g,(a,l,p)=>(n=p.length>=3?"high":p.length===2?"medium":"low",l)).replace(/\s+/g," ").trim(),dueDate:r,priority:n}}var Xe={type:"object",properties:{id:{type:"string",maxLength:65536},title:{type:"string",maxLength:65536},dueDate:{type:"string",maxLength:65536},endDate:{type:"string",maxLength:65536},startTime:{type:"string",maxLength:65536},endTime:{type:"string",maxLength:65536},note:{type:"string",maxLength:65536},filePath:{type:"string",maxLength:65536},group:{type:"string",maxLength:65536},color:{type:"string",maxLength:65536},remindAt:{type:"string",maxLength:65536},reminderFiredAt:{type:"string",maxLength:65536},reminderTime:{type:"string",maxLength:65536},createdAt:{type:"string",maxLength:65536},updatedAt:{type:"string",maxLength:65536},completed:{type:"boolean"},flagged:{type:"boolean"},priority:{enum:["normal","low","medium","high"]},status:{type:"string",maxLength:64},tags:{type:"array",items:{type:"string",maxLength:65536},maxItems:1e3},urls:{type:"array",items:{type:"string",maxLength:65536},maxItems:1e3},attachments:{type:"array",items:{type:"string",maxLength:65536},maxItems:1e3},reminderOffsets:{type:"array",items:{type:"number"},maxItems:1e3},estimatedMinutes:{type:"number"},actualMinutes:{type:"number"},location:{type:"object",properties:{name:{type:"string",maxLength:65536},lng:{type:"number",minimum:-180,maximum:180},lat:{type:"number",minimum:-90,maximum:90}},required:["name"],additionalProperties:!1},history:{type:"array",items:{type:"object",properties:{startedAt:{type:"string",maxLength:65536},endedAt:{type:"string",maxLength:65536},activeMinutes:{type:"number"},pauseMinutes:{type:"number"}},required:["startedAt","endedAt","activeMinutes","pauseMinutes"],additionalProperties:!1},maxItems:1e4},statusHistory:{type:"array",items:{type:"object",properties:{from:{type:"string",maxLength:64},to:{type:"string",maxLength:64},changedAt:{type:"string",maxLength:65536}},required:["from","to","changedAt"],additionalProperties:!1},maxItems:1e4}},required:["id","title","completed","priority","dueDate","note","tags","createdAt","updatedAt"],additionalProperties:!1},su={open:Xe,get:Xe,"edit-fields":Xe,add:Xe,complete:Xe,done:Xe,reopen:Xe,cancel:Xe,pause:Xe,status:Xe,edit:Xe,"open-page":{type:"null"},search:{type:"array",items:Xe,maxItems:20},list:{type:"array",items:Xe,maxItems:1e4},delete:{type:"object",properties:{deleted:{type:"boolean"},todo:Xe,deletedCount:{type:"integer",minimum:0,maximum:1}},required:["deleted","todo","deletedCount"],additionalProperties:!1},"group-list":{type:"array",items:{type:"object",properties:{name:{type:"string",maxLength:65536},count:{type:"integer",minimum:0}},required:["name","count"],additionalProperties:!1},maxItems:1e4}},ro={type:"string"},Va={type:"object",additionalProperties:!1,properties:{...Object.fromEntries(["title","dueDate","endDate","startTime","endTime","note","filePath","group","remindAt"].map(e=>[e,ro])),priority:{type:"string",enum:xo},status:{type:"string",maxLength:64},flagged:{type:"boolean"},completed:{type:"boolean"},...Object.fromEntries(["tags","urls","attachments"].map(e=>[e,{type:"array",items:ro}])),estimatedMinutes:{type:"number",minimum:0},location:{oneOf:[{type:"null"},{type:"object",required:["name"],additionalProperties:!1,properties:{name:ro,lng:{type:"number",minimum:-180,maximum:180},lat:{type:"number",minimum:-90,maximum:90}}}]}}};function iu(e){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Expected task values.");let t=e;for(let[r,n]of Object.entries(t)){if(!(r in Va.properties))throw new Error(`Unsupported task property "${r}".`);if(["flagged","completed"].includes(r)){if(typeof n!="boolean")throw new Error(`Expected boolean "${r}".`)}else if(["tags","urls","attachments"].includes(r)){if(!Array.isArray(n)||!n.every(i=>typeof i=="string"))throw new Error(`Expected a text list for "${r}".`)}else if(r==="estimatedMinutes"){if(typeof n!="number"||!Number.isFinite(n)||n<0)throw new Error("Invalid duration.")}else if(r==="location"){if(n!==null){if(!n||typeof n!="object"||Array.isArray(n))throw new Error("Invalid location.");let i=n;if(typeof i.name!="string"||Object.keys(i).some(s=>!["name","lng","lat"].includes(s))||i.lng!==void 0&&(typeof i.lng!="number"||!Number.isFinite(i.lng)||Math.abs(i.lng)>180)||i.lat!==void 0&&(typeof i.lat!="number"||!Number.isFinite(i.lat)||Math.abs(i.lat)>90)||i.lng===void 0!=(i.lat===void 0))throw new Error("Invalid location.")}}else if(typeof n!="string")throw new Error(`Expected text for "${r}".`)}if(typeof t.title=="string"&&!t.title.trim())throw new Error("A task title cannot be empty.");if(t.priority!==void 0&&!xo.includes(t.priority))throw new Error("Invalid priority.");if(t.status!==void 0&&!Co().includes(t.status))throw new Error("This task status is disabled.");for(let r of["startTime","endTime"])if(t[r]&&!_l(String(t[r])))throw new Error("Invalid task time.");if(t.endDate&&!/^\d{4}-\d{2}-\d{2}$/.test(String(t.endDate)))throw new Error("Invalid task end date.");if(t.remindAt&&!/^\d{4}-\d{2}-\d{2}(T([01]\d|2[0-3]):[0-5]\d)?$/.test(String(t.remindAt)))throw new Error("Invalid reminder date.");return t}var Me=e=>typeof e=="string"?e:"",cu=e=>Me(e?.query).trim();function pr(){return new Date().toISOString()}function au(e){let t=e.trim();if(!t)return;let r=lt(st(),t);if(!r)throw new Error(`Unknown group "${t}". Create it in the To-Do or Calendar plugin settings first.`);return r.name}function du(e){if(typeof e!="string"||!e)return"";if(e.toLowerCase()==="today")return ae();if(e.toLowerCase()==="tomorrow"){let t=new Date;return t.setDate(t.getDate()+1),ae(t)}return e}function lh(e){return typeof e=="string"?e.split(",").map(t=>t.trim()).filter(Boolean):[]}function gs(e){let t=e.completed?"\u2713":e.status?`[${e.status}]`:"[ ]",r=[e.priority!=="normal"?e.priority:"",e.dueDate?`due ${e.dueDate}`:"",e.group?`group ${e.group}`:""].filter(Boolean).join(", ");return`${t} ${e.title}${r?` (${r})`:""}  [${e.id}]`}function ch(e,t){let r=t.trim();if(!r)throw new Error("Expected a todo id or title.");let n=e.find(s=>s.id===r);if(n)return n;let i=e.filter(s=>s.title.toLowerCase().includes(r.toLowerCase()));if(i.length===0)throw new Error(`No todo matching "${r}".`);if(i.length===1)return i[0];throw new Error(`Multiple todos match "${r}":
${i.map((s,a)=>`  ${a+1}. ${s.title} [${s.id}]`).join(`
`)}
Re-run with the exact id.`)}function bs(){let e=ye(),t={groups:Je(e.api.getState().groups),assertActive:e.assertActive};return{light:(r,n={})=>Ql(e.api,r,{...t,...n}),byIds:r=>ec(e.api,r,t)}}async function Ba(e){let t=e.trim();if(!t)throw new Error("Expected a todo id or title.");let r=bs(),n=await r.light(["id","title"],{where:{id:t}}),i=ch(n.length?n:await r.light(["id","title"]),e),[s]=await r.byIds([i.id]);if(!s)throw new Error(`No todo matching "${t}".`);return s}var hs={schema:{type:"object",properties:{query:{type:"string"}},required:["query"],additionalProperties:!1},parse:e=>{let t=cu(e);if(!t)throw new Error("Expected a todo id or title.");return{query:t}},fromCli:e=>({query:e.join(" ").trim()})};async function en(e,t,r){let n=await Ba(e),i=t(n),s=await wa(n.id,i,n.updatedAt);if(!s)throw new Error("Failed to update todo.");return{value:i,revert:{label:r(n),run:async()=>{if(!await Vr(n.id,n))throw new Error("Could not restore the task.")},reapply:async()=>{if(!await Vr(n.id,s))throw new Error("Could not reapply the task change.")}}}}async function lu(e){return en(e,t=>({...t,completed:!0,status:"completed",updatedAt:pr()}),t=>`Complete \u201C${t.title}\u201D`)}async function uh(e,t,r){let n=await We(e);if(!n)throw new Error("The task no longer exists.");if(r!==void 0&&n.updatedAt!==r)throw new Error("This task changed elsewhere. Reload it before saving; your draft is preserved.");if(t.group&&t.group!==n.group&&!Le(st()).includes(t.group))throw new Error("Unknown task group. Create it in shared group settings first.");let i=Wn({...n,...t,...t.status?Ie(t.status):t.completed!==void 0?Ie(t.completed?"completed":"open"):{},...t.remindAt!==void 0?{reminderFiredAt:void 0}:{},updatedAt:pr()});if(t.filePath&&i.filePath!==t.filePath)throw new Error("Invalid task file path.");for(let a of["urls","attachments"])if(t[a]?.some(l=>!i[a]?.includes(l)))throw new Error(`Invalid task ${a}.`);let s=await wa(e,i,n.updatedAt);if(!s)throw new Error("Could not save the task.");return{value:i,revert:{label:`Edit \u201C${n.title}\u201D`,run:async()=>{if(!await Vr(e,n))throw new Error("Could not restore the task.")},reapply:async()=>{if(!await Vr(e,s))throw new Error("Could not reapply the task edit.")}}}}async function Lt(e){let t=e??{},r=t.id??t.query,n={groups:st(),statuses:Co()};if(!r)return n;let i=await Ba(r);return{...n,records:[i]}}function uu(e){let t=n=>{let i=su[n.id];if(!i)throw new Error(`Missing result contract for ${n.id}.`);let s={...n,outputSchema:i,limits:{requestBytes:1048576,responseBytes:1048576}};return e.commands.register(s)},r=[t({id:"open",label:"To-Do: Open task",labelKey:"todo.command.openTask",paletteSafe:!1,sideEffect:"read",input:{schema:{type:"object",properties:{id:ro,newTab:{type:"boolean"}},required:["id"],additionalProperties:!1},parse:n=>{let i=n,s=Me(i?.id).trim();if(!s)throw new Error("Expected a task id.");if(i.newTab!==void 0&&typeof i.newTab!="boolean")throw new Error("Expected newTab to be a boolean.");return i.newTab===!0?{id:s,newTab:!0}:{id:s}}},run:async({id:n,newTab:i})=>{let s=await We(n);if(!s)throw new Error("The task no longer exists. Open To-Do to choose another task.");return i?e.workspace.openMainTab({newTab:!0}):e.workspace.openMainTab(),Ge().request(n,"edit"),s}}),t({id:"get",label:"To-Do: Get task",labelKey:"todo.command.get",paletteSafe:!1,sideEffect:"read",input:{schema:{type:"object",properties:{id:ro},required:["id"],additionalProperties:!1},parse:n=>{let i=Me(n?.id).trim();if(!i)throw new Error("Expected a task id.");return{id:i}}},run:async({id:n})=>{let i=await We(n);if(!i)throw new Error("The task no longer exists.");return i}}),t({id:"edit-fields",label:"To-Do: Edit task fields",labelKey:"todo.command.editFields",paletteSafe:!1,sideEffect:"write",input:{schema:{type:"object",properties:{id:ro,values:Va,expectedUpdatedAt:ro},required:["id","values"],additionalProperties:!1},parse:n=>{let i=n,s=Me(i?.id).trim();if(!s||i.expectedUpdatedAt!==void 0&&typeof i.expectedUpdatedAt!="string")throw new Error("Expected a task id and revision.");return{id:s,values:iu(i.values),expectedUpdatedAt:i.expectedUpdatedAt}}},run:({id:n,values:i,expectedUpdatedAt:s})=>uh(n,i,s),revision:n=>Lt(n),preview:n=>({changes:n})}),t({id:"open-page",menu:!1,label:"Open To-Do page",labelKey:"auto.25097a85052b",sideEffect:"read",run:()=>(e.workspace.openMainTab(),null),formatCli:()=>"Opened To-Do page."}),t({id:"add",label:"To-Do: Add a task",labelKey:"auto.34d1bc4daccf",paletteSafe:!1,sideEffect:"write",input:{schema:{type:"object",properties:{title:{type:"string"},due:{type:"string"},priority:{type:"string"},status:{type:"string"},note:{type:"string"},group:{type:"string"}},required:["title"],additionalProperties:!1},parse:n=>{let i=n??{},s=Me(i.title).trim();if(!s)throw new Error('Usage: todo add "<title>" [--due --priority --status --note --group]');return{title:s,due:Me(i.due),priority:Me(i.priority),status:Me(i.status),note:Me(i.note),group:Me(i.group)}},fromCli:(n,i)=>({title:n.join(" ").trim(),due:i.due,priority:i.priority,status:i.status,note:i.note,group:i.group})},run:async({title:n,due:i,priority:s,status:a,note:l,group:p})=>{let c=Co();if(a&&!c.includes(a))throw new Error(`Status "${a}" is not enabled. One of: ${c.join(", ")}`);let u=Wn({title:n,priority:s||"normal",status:a||void 0,dueDate:du(i),note:l,group:au(p)});if(!await Qt(u))throw new Error("Failed to add todo.");return{value:u,revert:{label:`Add todo \u201C${u.title}\u201D`,run:async()=>{await eo(u.id)},reapply:async()=>{await Qt(u)}}}},formatCli:n=>`Added: ${gs(n)}`,revision:n=>Lt(n),preview:n=>({changes:n})}),t({id:"complete",label:"To-Do: Complete a task",labelKey:"auto.2fb86192bd77",paletteSafe:!1,sideEffect:"write",input:hs,run:({query:n})=>lu(n),formatCli:n=>`Completed: ${n.title}`,revision:n=>Lt(n),preview:n=>({changes:n})}),t({id:"done",label:"To-Do: Complete a task (done)",labelKey:"auto.3fc72a0701ff",paletteSafe:!1,sideEffect:"write",input:hs,run:({query:n})=>lu(n),formatCli:n=>`Completed: ${n.title}`,revision:n=>Lt(n),preview:n=>({changes:n})}),t({id:"search",label:"To-Do: Search tasks",labelKey:"auto.496cd6a42238",paletteSafe:!1,sideEffect:"read",input:{schema:{type:"object",properties:{query:{type:"string"}},required:["query"],additionalProperties:!1},parse:n=>{let i=cu(n);if(!i)throw new Error('Usage: todo search "<query>"');return{query:i}},fromCli:n=>({query:n.join(" ").trim()})},run:async({query:n})=>{let i=va(n),s=bs(),a=await s.light(["id","title","note"],{withTags:Br(n).tags.length>0});return s.byIds(a.filter(l=>i(l.tags,l.title,l.note)).slice(0,20).map(l=>l.id))},formatCli:n=>n.length?n.map(gs).join(`
`):"No matching todos."}),t({id:"reopen",label:"To-Do: Reopen a task",labelKey:"auto.cf3d0c76d559",paletteSafe:!1,sideEffect:"write",input:hs,run:({query:n})=>en(n,i=>({...i,completed:!1,status:"open",updatedAt:pr()}),i=>`Reopen \u201C${i.title}\u201D`),formatCli:n=>`Reopened: ${n.title}`,revision:n=>Lt(n),preview:n=>({changes:n})}),...["cancel","pause"].map(n=>t({id:n,label:`To-Do: ${n==="cancel"?"Cancel":"Put a task on hold"}`,paletteSafe:!1,sideEffect:"write",input:hs,run:({query:i})=>{let s=n==="cancel"?"canceled":"onhold";if(!kc(s))throw new Error(`Status "${s}" is disabled in To-Do settings.`);return en(i,a=>({...a,...Ie(s),updatedAt:pr()}),a=>`${n==="cancel"?"Cancel":"Hold"} \u201C${a.title}\u201D`)},formatCli:i=>`${n==="cancel"?"Canceled":"On hold"}: ${i.title}`,revision:i=>Lt(i),preview:i=>({changes:i})})),t({id:"status",label:"To-Do: Set task status",labelKey:"auto.664764d2200b",paletteSafe:!1,sideEffect:"write",input:{schema:{type:"object",properties:{query:{type:"string"},status:{type:"string"}},required:["query","status"],additionalProperties:!1},parse:n=>{let i=n??{},s=Me(i.query).trim(),a=Me(i.status),l=Co();if(!s||!l.includes(a))throw new Error(`Usage: todo status "<id or title>" <${l.join("|")}>`);return{query:s,status:a}},fromCli:n=>({query:n.slice(0,-1).join(" "),status:n.at(-1)})},run:({query:n,status:i})=>en(n,s=>({...s,...Ie(i),updatedAt:pr()}),s=>`Set status for \u201C${s.title}\u201D`),formatCli:n=>`${n.title} \u2192 ${n.status}`,revision:n=>Lt(n),preview:n=>({changes:n})}),t({id:"edit",label:"To-Do: Edit a task",labelKey:"auto.0379f3c75faa",paletteSafe:!1,sideEffect:"write",input:{schema:{type:"object",properties:{query:{type:"string"},title:{type:"string"},priority:{type:"string"},due:{type:"string"},note:{type:"string"},tags:{type:"string"},group:{type:"string"}},required:["query"],additionalProperties:!1},parse:n=>{let i=n??{},s=Me(i.query).trim(),a=Me(i.priority);if(!s)throw new Error("Expected a todo id or title.");if(a&&!xo.includes(a))throw new Error(`Invalid priority "${a}". One of: ${xo.join(", ")}`);return{query:s,title:typeof i.title=="string"?i.title:void 0,priority:a||void 0,due:typeof i.due=="string"?i.due:void 0,note:typeof i.note=="string"?i.note:void 0,tags:typeof i.tags=="string"?lh(i.tags):void 0,group:typeof i.group=="string"?i.group:void 0}},fromCli:(n,i)=>({query:n.join(" "),title:i.title,priority:i.priority,due:i.due,note:i.note,tags:i.tag,group:i.group})},run:({query:n,title:i,priority:s,due:a,note:l,tags:p,group:c})=>en(n,u=>({...u,title:i??u.title,priority:s??u.priority,dueDate:a===void 0?u.dueDate:du(a),note:l??u.note,tags:p??u.tags,group:c===void 0?u.group:au(c),updatedAt:pr()}),u=>`Edit \u201C${u.title}\u201D`),formatCli:n=>`Edited: ${gs(n)}`,revision:n=>Lt(n),preview:n=>({changes:n})}),t({id:"delete",label:"To-Do: Delete a task",labelKey:"auto.798b29fa6c05",paletteSafe:!1,sideEffect:"write",input:{schema:{type:"object",properties:{query:{type:"string"},confirm:{oneOf:[{type:"boolean"},{type:"string",enum:["true","false"]}]}},required:["query"],additionalProperties:!1},parse:n=>{let i=n??{},s=Me(i.query).trim();if(!s)throw new Error("Expected a todo id or title.");return{query:s,confirm:i.confirm===!0||i.confirm==="true"}},fromCli:(n,i)=>({query:n.join(" "),confirm:i.confirm})},run:async({query:n,confirm:i})=>{let s=await Ba(n);if(!i)return{value:{deleted:!1,todo:s,deletedCount:0},revert:null};if(!await eo(s.id))throw new Error("Failed to delete todo.");return{value:{deleted:!0,todo:s,deletedCount:1},revert:{label:`Delete \u201C${s.title}\u201D`,run:async()=>{await Qt(s)},reapply:async()=>{await eo(s.id)}}}},formatCli:({deleted:n,todo:i,deletedCount:s})=>n?`Deleted: ${i.title}${s>1?` (${s} tasks)`:""}`:`Would delete "${i.title}" [${i.id}]. Re-run with --confirm to delete.`,revision:n=>Lt(n),preview:n=>({changes:n})}),t({id:"list",label:"To-Do: List tasks",labelKey:"auto.112f17ac556e",paletteSafe:!1,sideEffect:"read",input:{schema:{type:"object",properties:{section:{type:"string"},q:{type:"string"}},required:[],additionalProperties:!1},parse:n=>{let i=n??{};return{section:Me(i.section),q:Me(i.q)}},fromCli:(n,i)=>({section:Me(i.section),q:Me(i.q??i.search)})},run:async({section:n,q:i})=>{let s;if(i){let a=va(i),l=Br(i);if(l.tags.length||l.text){let p=bs(),c=(await p.light(["id","title","note"],{withTags:l.tags.length>0})).filter(u=>a(u.tags,u.title,u.note)).map(u=>u.id);c.length<=tc&&(s=await p.byIds(c))}s??(s=(await ma()).filter(p=>a(p.tags,p.title,p.note)))}return s??(s=await ma()),n&&ur.includes(n)?ms(s)[n]:s},formatCli:n=>n.length===0?"No matching todos.":n.map(gs).join(`
`)}),t({id:"group-list",label:"To-Do: List groups",labelKey:"auto.34656b383dd3",paletteSafe:!1,sideEffect:"read",run:async()=>{let n=await bs().light(["id","title","group"]),i=st();return Le(i).map(s=>({name:s,count:n.filter(a=>Nt(s).has(ee(a.group??""))).length}))},formatCli:n=>n.length?n.map(i=>`${i.name} (${i.count})`).join(`
`):"No groups."})];return()=>r.forEach(n=>n())}var pu={todo:[{id:"openTasks",label:"Open tasks",labelKey:"markdown.examples.openTasks",code:`status: open
limit: 10`},{id:"completedTasks",label:"Completed tasks",labelKey:"markdown.examples.completedTasks",code:`status: completed
limit: 10`},{id:"allTasks",label:"All tasks",labelKey:"markdown.examples.allTasks",code:`status: all
limit: 20`},{id:"overdueTasks",label:"Overdue tasks",labelKey:"markdown.examples.overdueTasks",code:`status: open
due: overdue`},{id:"weekTasks",label:"Tasks due this week",labelKey:"markdown.examples.weekTasks",code:`status: open
due: week`},{id:"dayTasks",label:"Tasks due today",labelKey:"markdown.examples.dayTasks",code:`status: open
due: today`},{id:"filtered",label:"Filtered results",labelKey:"markdown.examples.filtered",code:`tag: #focus
status: all
limit: 10`}]};var mh=/^([A-Za-z][\w./-]*)\s*[:=]\s*(.*)$/,fh=/^-\s+(.*)$/,gh=/^[A-Za-z][\w+.-]*:\/\//;function mu(e){let t={bare:null,values:{},lists:{}},r=null;for(let n of e.split(`
`)){let i=n.trim();if(!i||i.startsWith("#"))continue;let s=i.match(fh);if(s){r?t.lists[r].push(s[1].trim()):t.bare===null&&(t.bare=s[1].trim());continue}let a=gh.test(i)?null:i.match(mh);if(a){let l=a[1].trim().toLowerCase(),p=a[2].trim();p===""?(r=l,t.lists[l]=t.lists[l]??[]):(r=null,t.values[l]=p);continue}r=null,t.bare===null&&(t.bare=i)}return t}function fu(e,t,r=500){let n=e.values[t];if(n===void 0)return null;let i=Number.parseInt(n,10);return!Number.isFinite(i)||i<1?null:Math.min(i,r)}async function ys(e){if(!e.id||!e.title.trim()||Qo(e))return!1;let t=await Qt(e);return t&&b.undo.push({label:d("todo.undo.add",{title:e.title.trim()}),undo:async()=>({ok:await eo(e.id)}),redo:async()=>({ok:await Qt(e)})}),t}async function Po(e,t,r,n){if(!e||!t.title.trim()||Pe(e)||Qo(t))return!1;let i=os(t),s=i?{...t}:t;i&&(delete s.historyLoaded,delete s.completionSummary);let a=await ha(e,s,r,n),l=a?.previous,p=l?.title?{...l,group:Vo(l.group,Je(b.getState().groups))??l.group}:null,c=i?{...s,history:t.history===void 0?p?.history:t.history}:t,u=a!==null;return u&&p&&b.undo.push({label:d("todo.undo.edit",{title:p.title}),undo:async()=>({ok:await ya(e,p)}),redo:async()=>({ok:await ya(e,c)})}),u}async function ws(e){if(Pe(e))return!1;let t=await We(e),r=await eo(e);return r&&t&&b.undo.push({label:d("todo.undo.delete",{title:t.title}),undo:async()=>({ok:await Qt(t)}),redo:async()=>({ok:await eo(e)})}),r}async function no(e,t){return await b.ui.confirm({title:d("todo.delete.title"),message:o.createElement("span",null,o.createElement("strong",null,e.title),` ${d("todo.delete.message")}`),actions:[{label:d("auto.77dfd2135f4d"),value:"cancel",variant:"ghost"},{label:d("auto.f6fdbe48dc54"),value:"delete",variant:"danger"}]})!=="delete"?!1:(await t(e.id),!0)}async function Ha(e,t){if(Pe(e))return!1;let r=await We(e);return r?Po(e,{...r,...Ie(t),updatedAt:new Date().toISOString()}):!1}var Wa="notes-todo-fence-styles";function hh(){if(document.getElementById(Wa))return;let e=document.createElement("style");e.id=Wa,e.textContent=`
.todo-fence { margin: 0.75em 0; border: 1px solid var(--border-light); border-radius: var(--radius); background: var(--container-color); overflow: hidden; }
.todo-fence-head { display: flex; align-items: center; justify-content: space-between; padding: 8px 12px; border-bottom: 1px solid var(--border-light); cursor: pointer; }
.todo-fence-head .t { font-weight: 600; color: var(--title-color); }
.todo-fence-head .c { font-size: var(--small-font-size); color: var(--text-secondary); }
.todo-fence-row { display: flex; align-items: center; gap: 8px; padding: 6px 12px; }
.todo-fence-row:hover { background: var(--hover-bg); }
/* The same painted round check as the panel rows \u2014 the fence has its own
   stylesheet, so this is a deliberate port, not inheritance. */
.todo-fence-row input[type='checkbox'] {
  appearance: none; -webkit-appearance: none; box-sizing: border-box;
  flex: none; width: 16px; height: 16px;
  display: inline-grid; place-content: center;
  border: 1.5px solid color-mix(in srgb, var(--text-secondary) 55%, transparent);
  border-radius: 50%; background: transparent; cursor: pointer;
}
.todo-fence-row input[type='checkbox']:hover { border-color: var(--accent-color); }
.todo-fence-row input[type='checkbox']:checked { border-color: var(--accent-color); background: var(--accent-color); }
.todo-fence-row input[type='checkbox']:checked::after {
  content: ''; width: 9px; height: 9px; background: #fff;
  clip-path: polygon(14% 47%, 5% 58%, 39% 90%, 96% 22%, 85% 12%, 37% 69%);
}
.todo-fence-row .t { flex: 1; min-width: 0; color: var(--text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.todo-fence-row.done .t { text-decoration: line-through; color: var(--text-secondary); }
.todo-fence-row .pri { flex: none; font-weight: 700; }
.todo-fence-row .pri-low { color: var(--text-tertiary); }
.todo-fence-row .pri-medium { color: var(--neutral-color); }
.todo-fence-row .pri-high { color: var(--negative-color); }
.todo-fence-row .due { flex: none; font-size: var(--small-font-size); color: var(--text-secondary); }
.todo-fence-row .due.overdue { color: var(--negative-color); }
.todo-fence-row .tag { flex: none; font-size:0.6875rem; padding: 0 6px; border-radius: 999px; background: var(--accent-tint-bg); color: var(--accent-tint-text); }
.todo-fence-empty { padding: 10px 12px; color: var(--text-secondary); font-size: var(--small-font-size); }
`,document.head.appendChild(e)}var gu=()=>{let e=new Date,t=r=>String(r).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`},bh=e=>{let t=new Date;t.setDate(t.getDate()+e);let r=n=>String(n).padStart(2,"0");return`${t.getFullYear()}-${r(t.getMonth()+1)}-${r(t.getDate())}`};function yh(e,t){let r=gu(),n=bh(7),i=t.tag?t.tag.replace(/^#/,"").toLowerCase():null;return e.filter(s=>!(t.status==="open"&&s.completed||t.status==="completed"&&!s.completed||i&&!s.tags.some(a=>a.replace(/^#/,"").toLowerCase()===i)||t.due==="today"&&s.dueDate!==r||t.due==="week"&&(!s.dueDate||s.dueDate>n)||t.due==="overdue"&&(!s.dueDate||s.dueDate>=r||s.completed))).sort((s,a)=>(s.dueDate||"9999").localeCompare(a.dueDate||"9999")).slice(0,t.limit)}var wh=({code:e})=>{let[t,r]=o.useState(null);o.useEffect(()=>{let u=ye(),m=!0,h=()=>{et(u).then(w=>{u.assertActive(),m&&r(w)}).catch(()=>{})};h();let y=Xt(h);return()=>{m=!1,y()}},[]);let n=mu(e),i=(n.values.status??"open").toLowerCase(),s=(n.values.due??"").toLowerCase(),a={tag:n.values.tag??n.bare??null,status:i==="completed"?"completed":i==="all"?"all":"open",due:s==="today"||s==="week"||s==="overdue"?s:null,limit:fu(n,"limit",100)??10};if(!t)return o.createElement("div",{className:"todo-fence-empty"},d("auto.33ce417454bf"));let l=yh(t,a),p=gu(),c=u=>{let m={...u,completed:!u.completed,status:u.completed?"open":"completed"};r(h=>h&&h.map(y=>y.id===u.id?m:y)),Po(u.id,m)};return o.createElement(o.Fragment,null,o.createElement("div",{className:"todo-fence-head",onClick:u=>b.workspace.openMainTab({newTab:b.ui.hasModKey(u)}),title:d("auto.edbe7ad07b4a")},o.createElement("span",{className:"t"},"To-Do",a.tag?` \xB7 #${a.tag.replace(/^#/,"")}`:""),o.createElement("span",{className:"c"},l.length,a.due?` \xB7 ${a.due}`:"")),l.length===0&&o.createElement("div",{className:"todo-fence-empty"},d("auto.a93c9cdad41c")),l.map(u=>o.createElement("div",{key:u.id,className:`todo-fence-row ${u.completed?"done":""}`},o.createElement("input",{type:"checkbox",checked:u.completed,onChange:()=>c(u),"aria-label":u.title}),u.priority!=="normal"&&o.createElement("span",{className:`pri pri-${u.priority}`},tt.find(m=>m.id===u.priority)?.symbol),o.createElement("span",{className:"t"},u.title),u.tags.slice(0,2).map(m=>o.createElement("span",{key:m,className:"tag"},"#",m.replace(/^#/,""))),u.dueDate&&o.createElement("span",{className:`due ${!u.completed&&u.dueDate<p?"overdue":""}`},u.dueDate))))};function hu(){let e=b.markdown.registerCodeBlockRenderer("todo",(t,r)=>(hh(),r.classList.add("todo-fence"),b.ui.renderReact(r,o.createElement(wh,{code:t}))),{examples:pu.todo});return()=>{e(),document.getElementById(Wa)?.remove()}}var Ya=".valley/assets/icons/todo-icon",vh=new Set(["svg","g","path","circle","ellipse","rect","line","polyline","polygon"]),xh=new Set(["xmlns","viewBox","d","x","y","width","height","x1","y1","x2","y2","cx","cy","r","rx","ry","points","fill","fill-rule","clip-rule","fill-opacity","stroke","stroke-width","stroke-linecap","stroke-linejoin","stroke-opacity","opacity","transform"]);function Th(e){if(e.length>64e3||/<!DOCTYPE|<!ENTITY/i.test(e))return null;let t=new DOMParser().parseFromString(e,"image/svg+xml"),r=t.documentElement;if(r.localName!=="svg"||t.querySelector("parsererror"))return null;for(let n of[r,...r.querySelectorAll("*")]){if(!vh.has(n.tagName)){n.remove();continue}for(let i of[...n.attributes])(!xh.has(i.name)||/url\s*\(|javascript:|expression\s*\(/i.test(i.value))&&n.removeAttribute(i.name)}return r.querySelector("path,circle,ellipse,rect,line,polyline,polygon")?(r.setAttribute("width","100%"),r.setAttribute("height","100%"),new XMLSerializer().serializeToString(r)):null}function Sh(e,t){let n=new DOMParser().parseFromString(t,"image/svg+xml").documentElement;for(let l of n.querySelectorAll("*"))for(let p of["stroke","fill"]){let c=l.getAttribute(p);c&&c!=="none"&&l.setAttribute(p,"#000")}let i=n.getAttribute("fill")==="none"?"none":"#000",s=[...n.childNodes].map(l=>new XMLSerializer().serializeToString(l)).join(""),a=`todo-icon-${e.toLowerCase().replace(/[^a-z0-9-]/g,"-")}`;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" height="100%"><defs><mask id="${a}" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><rect width="24" height="24" fill="#fff"/><g transform="translate(12 12) scale(0.56) translate(-12 -12)" fill="${i}" stroke="#000" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${s}</g></mask></defs><circle cx="12" cy="12" r="10" fill="currentColor" mask="url(#${a})"/></svg>`}function vs(){return b.runtime.getOrCreate("todo.taskIcons",()=>({icons:{},revision:0,listeners:new Set,pending:null}))}function qa(){let e=vs();return e.pending||(e.pending=b.backend.call("taskIcons",{}).then(t=>{let r={};for(let[n,i]of Object.entries(t?.icons??{})){let s=Th(i);s&&(r[n]=Sh(n,s))}e.icons=r,e.loaded=!0,e.revision+=1,e.listeners.forEach(n=>n())}).catch(()=>{}).finally(()=>{e.pending=null})),e.pending}function bu(){return vs().revision}function yu(e){return e?vs().icons[e]:void 0}function xs(){let e=vs();return o.useEffect(()=>{e.loaded||qa()},[e]),o.useSyncExternalStore(o.useCallback(t=>(e.listeners.add(t),()=>{e.listeners.delete(t)}),[e]),()=>e.revision),e.icons}function wu(){qa();let e,t=b.realm.onChanged(r=>{!r.full&&!r.changes.some(n=>n.relPath.startsWith(`${Ya}/`))||(window.clearTimeout(e),e=window.setTimeout(()=>{qa()},150))});return()=>{window.clearTimeout(e),t()}}function vu(e){let r=b?.settings.get().statuses?.icons?.[e];return typeof r=="string"&&r?r:void 0}var Z=e=>o.createElement("svg",{className:e.className,style:e.style,width:"1em",height:"1em",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},e.title?o.createElement("title",null,e.title):null,e.children),kt=e=>o.createElement("svg",{className:e.className,style:e.style,width:"1em",height:"1em",viewBox:e.viewBox??"0 0 24 24",fill:"currentColor","aria-hidden":!0},e.title?o.createElement("title",null,e.title):null,e.children),kh=e=>o.createElement(kt,{...e},o.createElement("path",{d:"M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"})),Eh=e=>o.createElement(kt,{...e,viewBox:"2 2 20 20"},o.createElement("circle",{cx:"12",cy:"12",r:"10",fill:"#fff"}),o.createElement("path",{d:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"})),Ch=e=>o.createElement(kt,{...e},o.createElement("path",{d:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2a8 8 0 0 1 0 16z"})),Dh=e=>o.createElement(kt,{...e},o.createElement("path",{d:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 5v5.3l3.6 2.1-.8 1.4L11 13V7z"})),Ah=e=>o.createElement(kt,{...e},o.createElement("path",{d:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM7 11h5.2l-1.9-1.9 1.4-1.4L16.2 12l-4.5 4.3-1.4-1.4 1.9-1.9H7z"})),Ih=e=>o.createElement(kt,{...e},o.createElement("path",{d:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm2.6 4.2a5.6 5.6 0 0 0 4.1 8.9 5.7 5.7 0 1 1-4.1-8.9z"})),Nh=e=>o.createElement(kt,{...e},o.createElement("path",{d:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.2 14.3-4-4 1.4-1.4 2.6 2.6 5.6-5.6L17.8 9z"})),Ph={inprogress:Ch,waiting:Dh,onhold:Eh,delegated:Ah,deferred:Ih,completed:Nh,canceled:kh},we=({status:e,dotCls:t,color:r})=>{let n=r?{color:r}:void 0,i=yu(vu(e??"open"));if(i)return o.createElement("span",{className:`todo-status-menu-svg todo-status-asset ${t}`,style:n,"aria-hidden":"true",dangerouslySetInnerHTML:{__html:i}});let s=e?Ph[e]:void 0;return s?o.createElement(s,{className:`todo-status-menu-svg ${t}`,style:n}):o.createElement("span",{className:`todo-status-menu-dot ${t}`,style:n})},gt=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M12 5v14M5 12h14"})),Ot=e=>o.createElement(Z,{...e},o.createElement("circle",{cx:"11",cy:"11",r:"8"}),o.createElement("path",{d:"m21 21-4.3-4.3"})),be=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M18 6 6 18M6 6l12 12"})),so=e=>o.createElement(Z,{...e},o.createElement("circle",{cx:"9",cy:"6",r:"1"}),o.createElement("circle",{cx:"15",cy:"6",r:"1"}),o.createElement("circle",{cx:"9",cy:"12",r:"1"}),o.createElement("circle",{cx:"15",cy:"12",r:"1"}),o.createElement("circle",{cx:"9",cy:"18",r:"1"}),o.createElement("circle",{cx:"15",cy:"18",r:"1"})),xu=e=>o.createElement(Z,{...e},o.createElement("rect",{x:"5",y:"10",width:"14",height:"11",rx:"2"}),o.createElement("path",{d:"M8 10V7a4 4 0 0 1 8 0v3"})),Tu=e=>o.createElement(Z,{...e},o.createElement("circle",{cx:"12",cy:"12",r:"1"}),o.createElement("circle",{cx:"19",cy:"12",r:"1"}),o.createElement("circle",{cx:"5",cy:"12",r:"1"})),Su=e=>o.createElement(Z,{...e},o.createElement("circle",{cx:"12",cy:"12",r:"9"}),o.createElement("path",{d:"M12 11v5M12 8h.01"})),Ts=e=>o.createElement(Z,{...e},o.createElement("rect",{x:"3",y:"4",width:"18",height:"3",rx:"1"}),o.createElement("rect",{x:"3",y:"10.5",width:"18",height:"3",rx:"1"}),o.createElement("rect",{x:"3",y:"17",width:"18",height:"3",rx:"1"})),Ss=e=>o.createElement(Z,{...e},o.createElement("rect",{x:"3",y:"3",width:"18",height:"7",rx:"1.5"}),o.createElement("rect",{x:"3",y:"14",width:"18",height:"7",rx:"1.5"})),mr=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M5 19V5M2 8l3-3 3 3M11 7h10M11 12h7M11 17h4"})),fr=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M5 5v14M2 16l3 3 3-3M11 7h4M11 12h7M11 17h10"})),ku=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M20 12a8 8 0 1 1-2.3-5.7L20 8.6"}),o.createElement("path",{d:"M20 4v4.6h-4.6M12 8v4l3 2"})),Eu=e=>o.createElement(Z,{...e},o.createElement("rect",{x:"3",y:"4",width:"18",height:"17",rx:"2"}),o.createElement("path",{d:"M8 2v4M16 2v4M3 9h18M12 12v6M9 15h6"})),Cu=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M3 19 9 5l6 14M5.2 14h7.6M18 8v11M16 19h4"})),Lo=e=>o.createElement(Z,{...e},o.createElement("path",{d:"m6 9 6 6 6-6"})),ve=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"}),o.createElement("path",{d:"M4 22v-7"})),Du=e=>o.createElement(kt,{...e,viewBox:"0 0 192 512"},o.createElement("path",{d:"M176 432c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80zM25.26 25.199l13.6 272C39.499 309.972 50.041 320 62.83 320h66.34c12.789 0 23.331-10.028 23.97-22.801l13.6-272C167.425 11.49 156.496 0 142.77 0H49.23C35.504 0 24.575 11.49 25.26 25.199z"})),Au=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M12 20h9"}),o.createElement("path",{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"})),ks=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M2 7h7l2 3h11v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z"}),o.createElement("path",{d:"m9 14 3 3 3-3M12 17V9"})),Iu=e=>o.createElement(Z,{...e},o.createElement("circle",{cx:"12",cy:"12",r:"10"})),Ue=e=>o.createElement(Z,{...e},o.createElement("circle",{cx:"12",cy:"12",r:"10"}),o.createElement("path",{d:"m8 12 3 3 5-6"})),io=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6"}),o.createElement("path",{d:"M10 11v6M14 11v6"})),Es=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"}),o.createElement("path",{d:"M10.3 21a1.94 1.94 0 0 0 3.4 0"})),Cs=e=>o.createElement(Z,{...e},o.createElement("circle",{cx:"12",cy:"12",r:"9"}),o.createElement("path",{d:"M12 7v5l3 2"})),ao=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M6 20v-4M12 20V10M18 20V4"})),Mt=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"}),o.createElement("path",{d:"M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"})),Nu=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.09a2 2 0 0 1-1-1.74v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2Z"}),o.createElement("circle",{cx:"12",cy:"12",r:"3"})),Ds=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M3 7V5c0-1.1.9-2 2-2h2M17 3h2c1.1 0 2 .9 2 2v2M21 17v2c0 1.1-.9 2-2 2h-2M7 21H5c-1.1 0-2-.9-2-2v-2"}),o.createElement("rect",{width:"7",height:"5",x:"7",y:"5",rx:"1"}),o.createElement("rect",{width:"7",height:"5",x:"10",y:"14",rx:"1"})),Pu=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M3 11l19-9-9 19-2-8-8-2z"})),je=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"}),o.createElement("circle",{cx:"12",cy:"10",r:"3"})),lo=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M21.4 11.05 12.25 20.2a6 6 0 0 1-8.49-8.49l9.2-9.19a4 4 0 0 1 5.65 5.66l-9.2 9.19a2 2 0 0 1-2.82-2.83l8.49-8.48"})),_t=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"}),o.createElement("path",{d:"M14 2v6h6"})),As=e=>o.createElement(Z,{...e},o.createElement("rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}),o.createElement("circle",{cx:"9",cy:"9",r:"2"}),o.createElement("path",{d:"m21 15-4.6-4.6a2 2 0 0 0-2.8 0L3 21"})),Is=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M9 18V5l12-2v13"}),o.createElement("circle",{cx:"6",cy:"18",r:"3"}),o.createElement("circle",{cx:"18",cy:"16",r:"3"})),Ns=e=>o.createElement(Z,{...e},o.createElement("path",{d:"m22 8-6 4 6 4V8z"}),o.createElement("rect",{width:"14",height:"12",x:"2",y:"6",rx:"2"})),gr=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M21 12V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6"}),o.createElement("path",{d:"M16 2v4M8 2v4M3 10h18"}),o.createElement("circle",{cx:"18",cy:"18",r:"4"}),o.createElement("path",{d:"M18 16.5V18l1 1"})),tn=e=>o.createElement(Z,{...e},o.createElement("rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}),o.createElement("path",{d:"M16 2v4M8 2v4M3 10h18"}),o.createElement("circle",{cx:"12",cy:"15",r:"2",fill:"currentColor",stroke:"none"})),ht=e=>o.createElement(Z,{...e},o.createElement("rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}),o.createElement("path",{d:"M16 2v4M8 2v4M3 10h18"}),o.createElement("path",{d:"M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"})),on=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M22 12h-6l-2 3h-4l-2-3H2"}),o.createElement("path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"})),rn=e=>o.createElement(Z,{...e},o.createElement("circle",{cx:"12",cy:"12",r:"10"}),o.createElement("path",{d:"M12 8l4 4-4 4M8 12h8"})),Ps=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M3 18h18"}),o.createElement("path",{d:"M5 18v-3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"}),o.createElement("path",{d:"M6 13V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v6"}),o.createElement("path",{d:"M4 21v-3M20 21v-3"})),Lu=e=>o.createElement(Z,{...e},o.createElement("path",{d:"m7 20 5-5 5 5M7 4l5 5 5-5"})),hr=e=>o.createElement(Z,{...e},o.createElement("path",{d:"m7 15 5 5 5-5M7 9l5-5 5 5"})),Ls=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M12 19V5M5 12l7-7 7 7"})),Os=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M12 5v14M19 12l-7 7-7-7"})),Ou=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M5 12h14M12 5l7 7-7 7"})),Mu=e=>o.createElement(Z,{...e},o.createElement("path",{d:"m15 18-6-6 6-6"})),nn=e=>o.createElement(Z,{...e},o.createElement("path",{d:"m9 18 6-6-6-6"})),_u=e=>o.createElement(Z,{...e},o.createElement("path",{d:"m11 17-5-5 5-5M18 17l-5-5 5-5"})),Gu=e=>o.createElement(Z,{...e},o.createElement("path",{d:"m6 17 5-5-5-5M13 17l5-5-5-5"})),zu=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"})),Ms=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M5 12h14"})),Ru=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M3 6h18M7 12h10M10 18h4"})),_s=e=>o.createElement(Z,{...e},o.createElement("rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}),o.createElement("path",{d:"M16 2v4M8 2v4M3 10h18M7 15h10"})),Gs=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M16 4H9a3 3 0 0 0-2.83 4M14 12a4 4 0 0 1 0 8H6M4 12h16"})),sn=e=>o.createElement(kt,{...e},o.createElement("path",{d:"M5.67 13.43L1 21.53L10.35 21.53ZM12 19.99L16.42 12.33L7.58 12.33ZM13.65 21.53L23 21.53L18.33 13.43ZM7.58 10.13L16.42 10.13L12 2.47Z"})),zs=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"}),o.createElement("circle",{cx:"12",cy:"12",r:"3"})),Rs=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"}),o.createElement("path",{d:"M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"}),o.createElement("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),o.createElement("path",{d:"m2 2 20 20"})),bt=({icon:e,...t})=>e?o.createElement(kt,{...t,viewBox:e.viewBox},o.createElement("path",{d:e.path})):o.createElement(sn,{...t});function Oo(e){let t=e.lng!==void 0&&e.lat!==void 0?`${e.lat},${e.lng}`:e.name;b.links.open({category:"location",value:t})}var br=({value:e,onChange:t,disabled:r=!1,autoFocus:n=!1})=>{let i=o.useRef(null),[s,a]=o.useState([]),[l,p]=o.useState("idle"),[c,u]=o.useState(-1),[m,h]=o.useState(!1),y=o.useRef(null),w=o.useRef(0),x=o.useRef(!1);o.useEffect(()=>{i.current&&document.activeElement!==i.current&&(i.current.value=e?.name??"")},[e?.name]),o.useEffect(()=>()=>{y.current!==null&&window.clearTimeout(y.current)},[]),o.useEffect(()=>{n&&i.current?.focus()},[n]);let S=D=>{y.current!==null&&window.clearTimeout(y.current);let E=++w.current;if(D.trim().length<2){a([]),p("idle"),h(!1);return}h(!0),p("searching"),y.current=window.setTimeout(()=>{b.resources.search({query:D.trim(),kinds:["place"],limit:8}).then(N=>{E===w.current&&(a(N),u(N.length?0:-1),p("done"))},()=>{E===w.current&&(a([]),u(-1),p("failed"))})},250)},C=D=>{let E=Number(D.metadata?.longitude),N=Number(D.metadata?.latitude),$=(D.value??D.label).trim();x.current=!0,w.current++,i.current&&(i.current.value=$),h(!1),a([]),t({name:$,...Number.isFinite(E)&&Number.isFinite(N)?{lng:E,lat:N}:{}})},L=()=>{let D=i.current?.value.trim()??"";if(w.current++,h(!1),x.current){x.current=!1;return}D!==(e?.name??"")&&t(D?{name:D}:void 0)};return o.createElement("div",{className:"todo-location"},o.createElement("div",{className:"todo-location-row"},o.createElement("div",{className:"todo-location-field"},o.createElement(Ot,{className:"todo-location-field-icon"}),o.createElement("input",{ref:i,className:"todo-location-field-input",type:"text",defaultValue:e?.name??"",placeholder:d("todo.locationPlaceholder"),"aria-label":d("todo.location"),"aria-autocomplete":"list","aria-expanded":m,disabled:r,autoComplete:"off",spellCheck:!1,onChange:D=>{x.current=!1,S(D.currentTarget.value)},onFocus:D=>{D.currentTarget.value.trim().length>=2&&s.length&&h(!0)},onBlur:L,onKeyDown:D=>{D.nativeEvent.isComposing||(D.key==="ArrowDown"&&s.length?(D.preventDefault(),h(!0),u(E=>(E+1)%s.length)):D.key==="ArrowUp"&&s.length?(D.preventDefault(),u(E=>E<=0?s.length-1:E-1)):D.key==="Enter"?(D.preventDefault(),m&&s[c]?C(s[c]):L()):D.key==="Escape"&&m&&(D.preventDefault(),D.stopPropagation(),w.current++,h(!1)))}})),e&&o.createElement(o.Fragment,null,o.createElement("button",{className:"todo-menu-btn",disabled:r,type:"button",title:d("todo.openLocation"),"aria-label":d("todo.openLocationOf",{p0:e.name}),onClick:()=>Oo(e)},o.createElement(Pu,null)),o.createElement("button",{className:"todo-menu-btn",disabled:r,type:"button",title:d("todo.removeLocation"),"aria-label":d("todo.removeLocation"),onMouseDown:D=>D.preventDefault(),onClick:()=>{w.current++,i.current&&(i.current.value=""),a([]),h(!1),t(void 0)}},o.createElement(be,null)))),m&&o.createElement("ul",{className:"todo-location-hits",role:"listbox","aria-label":d("todo.location")},l==="searching"&&!s.length&&o.createElement("li",{className:"todo-location-status"},d("todo.location.searching")),l==="done"&&!s.length&&o.createElement("li",{className:"todo-location-status"},d("todo.location.noResults")),l==="failed"&&o.createElement("li",{className:"todo-location-status"},d("todo.location.failed")),s.map((D,E)=>o.createElement("li",{key:D.id,role:"option","aria-selected":E===c},o.createElement("button",{type:"button",className:"todo-location-hit"+(E===c?" is-active":""),onMouseDown:N=>N.preventDefault(),onMouseEnter:()=>u(E),onClick:()=>C(D)},o.createElement("span",{className:"todo-location-hit-name"},o.createElement(je,null),D.label),D.description&&o.createElement("span",{className:"todo-location-hit-context"},D.description))))))};function Lh(){try{return Qr(b?.getState().weekStart)}catch{return 1}}function Us(e,t=Lh()){if(Fs.today!==e||Fs.weekStart!==t){let r=No(e).getDay();Fs={today:e,weekStart:t,end:pt(e,6-(r-t+7)%7)}}return Fs.end}var Fs={today:"",weekStart:-1,end:""},Te={kind:"smart",id:"all"},$s=[{id:"scheduled",labelKey:"todo.view.scheduled",color:ge("red"),dated:!0},{id:"today",labelKey:"todo.view.today",color:ge("primary-blue"),dated:!0},{id:"week",labelKey:"todo.view.week",color:ge("violet"),dated:!0},{id:"flagged",labelKey:"todo.view.flagged",color:ge("yellow"),dated:!1},{id:"all",labelKey:"todo.view.all",color:ge("gray"),dated:!1},{id:"completed",labelKey:"todo.view.completed",color:ge("green"),dated:!1}],an=$s.map(e=>e.id);function Xa(e){let t=e&&typeof e=="object"?e:{},r=[];for(let c of Array.isArray(t.order)?t.order:[])typeof c=="string"&&an.includes(c)&&!r.includes(c)&&r.push(c);an.forEach((c,u)=>{if(r.includes(c))return;let m=an.slice(0,u).reverse().find(h=>r.includes(h));r.splice(m?r.indexOf(m)+1:0,0,c)});let n=Array.isArray(t.hidden)?t.hidden:[],i=r.filter(c=>n.includes(c));i.length===r.length&&i.shift();let s=t.colors&&typeof t.colors=="object"?t.colors:{},a={};for(let c of an){let u=s[c];typeof u=="string"&&/^(palette:[\w-]+|#[0-9a-f]{6})$/i.test(u)&&(a[c]=u)}let l=t.textColors&&typeof t.textColors=="object"?t.textColors:{},p={};for(let c of an){let u=l[c];(u==="white"||u==="black")&&(p[c]=u)}return{order:r,hidden:i,colors:a,textColors:p}}function $u(e){return e.order.filter(t=>!e.hidden.includes(t)).map(t=>dn(t,e))}function dn(e,t){let r=$s.find(s=>s.id===e)??$s.find(s=>s.id==="all"),n=t?.colors[r.id],i=t?.textColors?.[r.id];return n||i?{...r,...n?{color:n}:{},...i?{textColor:i}:{}}:r}function ln(e,t){return e.textColor==="white"?"#ffffff":e.textColor==="black"?"#000000":t(e.color)}var Fu=new WeakMap;function Oh(e){let t=Fu.get(e),r=ac();if(t&&t.names===e.names&&t.count===e.names.length&&t.revision===r)return t.keys;let n=new Set(e.names.flatMap(i=>[...Nt(i)]));return Fu.set(e,{names:e.names,count:e.names.length,revision:r,keys:n}),n}function Mh(e,t,r=ae(new Date)){if(t.kind==="groups")return e.group?Oh(t).has(ee(e.group)):t.includeUngrouped===!0;if(t.kind==="tag"){let n=t.name.toLowerCase();return e.tags?.some(i=>(i.charCodeAt(0)===35?i.slice(1):i).toLowerCase()===n)===!0}if(t.kind==="nogroup")return!e.group;if(t.kind==="sources")return!!e.source&&t.owners.includes(e.source.owner);switch(t.id){case"scheduled":return!!e.dueDate;case"today":return!!e.dueDate&&e.dueDate.slice(0,10)<=r;case"week":return!!e.dueDate&&e.dueDate.slice(0,10)<=Us(r);case"flagged":return!!e.flagged;case"completed":return e.completed;default:return!0}}function Uu(e,t,r,n=ae(new Date)){return Mh(e,t,n)?t.kind==="smart"&&t.id==="completed"?e.completed:r||!e.completed:!1}function ju(e,t=ae(new Date)){let r={scheduled:0,today:0,week:0,flagged:0,all:0,completed:0},n=Us(t);for(let i of e){if(i.completed){r.completed++;continue}r.all++,i.flagged&&r.flagged++;let s=i.dueDate?.slice(0,10)??"";s&&(r.scheduled++,s<=t&&r.today++,s<=n&&r.week++)}return r}function js(e,t=!0){let r=new Map,n=0;for(let i of e){if(t&&i.completed)continue;let s=ee(i.group??"");r.set(s,(r.get(s)??0)+1),i.group||n++}return{byKey:r,ungrouped:n}}function cn(e,t){if(t===null)return e.ungrouped;let r=0;for(let n of Nt(t))r+=e.byKey.get(n)??0;return r}function yt(e){switch(e.kind){case"groups":return`groups:${encodeURIComponent(JSON.stringify({names:e.names,includeUngrouped:e.includeUngrouped===!0}))}`;case"nogroup":return"nogroup";case"tag":return`tag:${e.name}`;case"sources":return`sources:${encodeURIComponent(JSON.stringify(e.owners))}`;default:return e.id}}var _h=$s.map(e=>e.id);function un(e){if(typeof e!="string")return Te;let t=e.trim();if(t==="nogroup")return{kind:"nogroup"};if(t.startsWith("sources:"))try{let r=JSON.parse(decodeURIComponent(t.slice(8))),n=Array.isArray(r)?[...new Set(r.filter(i=>typeof i=="string"&&!!i.trim()))]:[];return n.length?{kind:"sources",owners:n}:Te}catch{return Te}if(t.startsWith("tag:")){let r=t.slice(4).trim();return r?{kind:"tag",name:r}:Te}if(t.startsWith("group:")){let r=t.slice(6).trim();return r?{kind:"groups",names:[r]}:Te}if(t.startsWith("groups:"))try{let r=JSON.parse(decodeURIComponent(t.slice(7)));if(!r||typeof r!="object")return Te;let n=r,i=Array.isArray(n.names)?[...new Set(n.names.filter(a=>typeof a=="string"&&!!a.trim()).map(a=>a.trim()))]:[],s=n.includeUngrouped===!0;return i.length||s?{kind:"groups",names:i,includeUngrouped:s}:Te}catch{return Te}return _h.includes(t)?{kind:"smart",id:t}:t.startsWith("due:")?{kind:"smart",id:t==="due:today"?"today":"scheduled"}:Te}function Ks(e,t){return yt(e)===yt(t)}function mn(e,t,r){let n=()=>b.runtime.getOrCreate(e,()=>({value:null,listeners:new Set,...r?.()})),i=()=>{let a=n();return a.value===null&&(a.value=t()),a.value},s=a=>{let l=n();return l.listeners.add(a),()=>{l.listeners.delete(a)}};return{cell:n,get:i,peek:()=>n().value,set:a=>{let l=n();l.value=a;for(let p of l.listeners)p(a)},subscribe:s,reset:()=>{n().value=null},use:()=>{let[a,l]=o.useState(i);return o.useEffect(()=>s(l),[]),a}}}var Gh=300,zh=["group","notes","status","location","tags"],Vu="panelChip",Bu="pageShowCompleted",Za="statusFilter",ed="dateBreakdown",Hu="smartLists",Ja="pageSearch",Wu="pageSort",Rh={todo:"panelPresentation",attachment:"attachmentPanelPresentation"},qu=["due","priority","flagged","updated","created","name"];function Ku(e){let t=e&&typeof e=="object"?e:{};return{compact:t.compact!==!1,sortField:qu.includes(t.sortField)?t.sortField:"due",sortDir:t.sortDir==="asc"?"asc":"desc",showCompleted:t.showCompleted===!0,statusFilter:Yr(t.statusFilter),groupNames:Array.isArray(t.groupNames)?[...new Set(t.groupNames.filter(r=>typeof r=="string"&&r.trim().length>0).map(r=>r.trim()))]:[],includeUngrouped:t.includeUngrouped===!0}}function Ws(e){let t=Rh[e],r=o.useCallback(()=>Ku(b.settings.get()[t]),[t]),[n,i]=o.useState(r);o.useEffect(()=>b.settings.subscribe(()=>i(r())),[r]);let s=o.useCallback(a=>{i(l=>{let p=Ku({...l,...a});return b.settings.set(t,p),p})},[t]);return[n,s]}function Vs(){let e=b.settings.get()[ed];return e==="weekly"||e==="daily"?e:"monthly"}function qs(){let[e,t]=o.useState(Vs);return o.useEffect(()=>b.settings.subscribe(()=>t(Vs())),[]),e}var fn=e=>b.settings.get()[e],Yu=()=>{let e=fn(Ja);return typeof e=="string"?e.slice(0,500):""},Gt=mn("todo.view",()=>un(fn(Vu)),()=>({history:[],historyIndex:-1})),yr=mn("todo.showCompleted",()=>fn(Bu)===!0),wr=mn("todo.statusFilter",()=>{let e=fn(Za),t=Yr(e);return typeof e=="string"&&e!=="all"&&t!=="all"&&b.settings.set(Za,t),t}),vr=mn("todo.search",Yu),pn=mn("todo.pageSort",()=>td(fn(Wu)));function zt(){let e=Gt.get(),t=Gt.cell();return t.historyIndex<0&&(t.history=[e],t.historyIndex=0),e}function Xu(e){Gt.set(e),b.settings.set(Vu,yt(e))}function ot(e){if(Ks(zt(),e))return;let t=Gt.cell();t.history=[...t.history.slice(0,t.historyIndex+1),e].slice(-20),t.historyIndex=t.history.length-1,Xu(e)}function Ys(){zt();let{history:e,historyIndex:t}=Gt.cell();return{canGoBack:t>0,canGoForward:t<e.length-1}}function xr(e){zt();let t=Gt.cell(),r=t.historyIndex+e;r<0||r>=t.history.length||(t.historyIndex=r,Xu(t.history[r]))}var gn=Gt.subscribe;function Zu(){Hs();let e=Gt.cell();e.history=[],e.historyIndex=-1;for(let t of[Gt,yr,wr,vr,pn])t.reset()}function Bs(){return Xa(b.settings.get()[Hu])}function Ju(e){b.settings.set(Hu,Xa(e))}function Qu(){let[e,t]=o.useState(Bs);return o.useEffect(()=>b.settings.subscribe(()=>t(Bs())),[]),e}function Hs(){let e=vr.cell(),t=e.pending;t&&(e.pending=void 0,clearTimeout(t.timer),t.forget(),e.value!==null&&t.write(e.value))}function Xs(e){let t=vr.cell(),r=e.slice(0,500);if(t.value===r)return;if(vr.set(r),r===""){t.pending&&(clearTimeout(t.pending.timer),t.pending.forget(),t.pending=void 0),b.settings.set(Ja,r);return}t.pending&&clearTimeout(t.pending.timer);let n=b,i=a=>{n.settings.set(Ja,a).catch(()=>{})},s=t.pending?.forget??ye()?.onDispose(Hs)??(()=>{});t.pending={timer:setTimeout(Hs,Gh),write:i,forget:s}}function Zs(){return[vr.use(),Xs]}function td(e){let t=e&&typeof e=="object"?e:{};return{field:t.field==="auto"||zh.includes(t.field)||qu.includes(t.field)?t.field:"auto",dir:t.dir==="desc"?"desc":"asc"}}function ep(e){let t=td(e),r=pn.peek();r?.field===t.field&&r.dir===t.dir||(pn.set(t),b.settings.set(Wu,t))}function tp(){return[pn.use(),ep]}function Js(e=zt()){return{v:1,view:yt(e),showCompleted:yr.get(),statusFilter:wr.get(),search:vr.peek()??Yu(),sort:pn.get()}}function Qs(e,t=!1){return e.v!==1?!1:(t||ot(un(e.view)),Ft(e.showCompleted===!0),Qa(Yr(e.statusFilter)),Xs(typeof e.search=="string"?e.search:""),Hs(),ep(td(e.sort)),!0)}function Qa(e){let t=Yr(e),r=wr.get();r==="all"&&t==="all"||r!=="all"&&t!=="all"&&r.length===t.length&&r.every((n,i)=>n===t[i])||(wr.set(t),b.settings.set(Za,t))}function Rt(){let e=wr.use();return o.useEffect(()=>b.settings.subscribe(()=>Qa(wr.get())),[]),[e,Qa]}function ei(){let[e,t]=o.useState(zt);return o.useEffect(()=>gn(t),[]),e}function Ft(e){yr.peek()!==e&&(yr.set(e),b.settings.set(Bu,e))}function $t(){return[yr.use(),()=>Ft(!yr.get())]}function ti(e){let t=e.dueDate?.slice(0,10);if(!t)return!1;let r=b.interop.services.providers($o).find(n=>n.owner===b.pluginId)?.providerId;return b.links.open({category:"date",value:t,context:{startTime:e.startTime,endTime:e.endTime,sourceId:r,itemId:e.id}}),!0}function rp(e,t){return Kn(e)?e:t}function Fh(e){let t=[];return e.filePath&&t.push("note"),e.attachments?.length&&t.push("attachment"),e.urls?.length&&t.push("link"),e.location&&t.push("location"),t.length>0?t:void 0}function $h(e,t){return e.dueDate?{badges:Fh(e),icon:"list-todo",id:e.id,documentRef:{pluginId:b.pluginId,sourceId:"tasks",itemId:e.id},title:e.title,date:e.dueDate.slice(0,10),...Ee(e)?{endDate:Ee(e)}:{},startTime:e.startTime,endTime:e.endTime,completed:e.completed,filePath:e.filePath,tags:e.tags,note:e.note,location:e.location,urls:e.urls,attachments:e.attachments,priority:e.priority,status:e.status,...e.group?{group:e.group}:{},...e.color?{color:e.color}:e.group?{color:De(e.group,t)}:{}}:null}function np(e){if(!e)return"list-todo";let t=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${e.viewBox.replace(/[^0-9 .-]/g,"")}"><path fill="currentColor" d="${e.path.replace(/[^0-9a-zA-Z .,-]/g,"")}"/></svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(t)}`}var Uh={date:"day",datetime:"start",range:"range"};function jh(e,t){let r=e.source?.schedule;return{icon:np(e.source?.icon),id:e.id,title:e.title,date:e.dueDate.slice(0,10),...Ee(e)?{endDate:Ee(e)}:{},...e.startTime?{startTime:e.startTime}:{},...e.endTime?{endTime:e.endTime}:{},...e.source?.completable?{completed:e.completed}:{},...e.note?{note:e.note}:{},...e.group?{group:e.group,color:De(e.group,t)}:{},readOnly:!r,...r?{editableTimes:Uh[r]}:{}}}function Kh(e,t,r){return Zt().filter(n=>n.dueDate&&n.dueDate.slice(0,10)<=t&&(Ee(n)??n.dueDate.slice(0,10))>=e).map(n=>jh(n,r))}var Vh=new Set(["date","endDate","startTime","endTime"]);function Bh(e,t){return{...e,title:t.title?.trim()||e.title,dueDate:t.date??e.dueDate,endDate:"endDate"in t?t.endDate:e.endDate,startTime:"startTime"in t?t.startTime:e.startTime,endTime:"endTime"in t?t.endTime:e.endTime,note:"note"in t?t.note??"":e.note,location:"location"in t?t.location:e.location,urls:"urls"in t?t.urls:e.urls,attachments:"attachments"in t?t.attachments:e.attachments,group:"group"in t?t.group:e.group,tags:t.tags??e.tags,priority:rp(t.priority,e.priority),filePath:"filePath"in t?t.filePath:e.filePath,...t.completed===void 0?{}:Ie(t.completed?"completed":null),updatedAt:new Date().toISOString()}}function op(e){let t=e.lastIndexOf("/");return t===-1?e:e.slice(t+1)}var od="attachment:",rd="url:";function Hh(e){let t=[{id:"open-owner",label:"Open in To-Do",labelKey:"todo.action.openInTodo",icon:"checklist"},{id:"edit",label:"Edit",labelKey:"todo.action.edit",icon:"edit"}],r=[];e.filePath&&r.push({id:"open-note",label:"Open note",labelKey:"todo.action.openNote",description:op(e.filePath),icon:"note"});let n=e.attachments??[];n.length>0&&r.push({id:"open-attachment",label:"Attachment",labelKey:"todo.action.openAttachment",icon:"attachment",submenu:n.map(s=>({id:`${od}${s}`,label:op(s),description:s,icon:"attachment"}))});let i=e.urls??[];return i.length>0&&r.push({id:"open-link",label:"Link",labelKey:"todo.action.openLink",icon:"link",submenu:i.map(s=>({id:`${rd}${s}`,label:s,icon:"link"}))}),e.location&&r.push({id:"show-on-map",label:"Show on map",labelKey:"todo.action.showOnMap",description:e.location.name,icon:"map"}),r.length>0&&t.push(...r),t}async function Wh(e,t){if(t.startsWith(od)){let r=t.slice(od.length);return(e.attachments??[]).includes(r)?(b.workspace.openFile(r),!0):!1}if(t.startsWith(rd)){let r=t.slice(rd.length);if(!(e.urls??[]).includes(r))return!1;let n=Ht(r);return n?b.workspace.openFile(n):b.files.openExternalUrl(r),!0}switch(t){case"open-owner":case"edit":return await b.workspace.revealOwnPanel("left_sidebar"),ot(e.completed?{kind:"smart",id:"completed"}:Te),Ge().request(e.id,t==="edit"?"edit":"focus"),!0;case"open-note":return e.filePath?(b.workspace.openFile(e.filePath),!0):!1;case"show-on-map":return e.location?(Oo(e.location),!0):!1;default:return!1}}function sp(){let e=ye(),t=bo("calendar-source"),r=0,n=!0,i={integration:{name:"To-Do",version:"2.0.0",author:"nausicaa",description:"Shows dated tasks in Calendar and its agenda. Open, edit, or complete a task directly from its calendar entry.",localized:{de:{name:"To-Do",description:"Zeigt terminierte Aufgaben im Kalender und in der Agenda. \xD6ffne, bearbeite oder erledige eine Aufgabe direkt \xFCber ihren Kalendereintrag."},es:{name:"To-Do",description:"Muestra tareas con fecha en Calendario y su agenda. Abre, edita o completa una tarea desde su entrada del calendario."},fr:{name:"To-Do",description:"Affiche les t\xE2ches dat\xE9es dans Calendrier et son agenda. Ouvrez, modifiez ou terminez une t\xE2che depuis son entr\xE9e du calendrier."},"zh-CN":{name:"To-Do",description:"\u5728\u65E5\u5386\u53CA\u5176\u65E5\u7A0B\u4E2D\u663E\u793A\u5E26\u65E5\u671F\u7684\u4EFB\u52A1\u3002\u53EF\u76F4\u63A5\u4ECE\u65E5\u5386\u6761\u76EE\u6253\u5F00\u3001\u7F16\u8F91\u6216\u5B8C\u6210\u4EFB\u52A1\u3002"}}},list:async({startDate:u,endDate:m,limit:h,cursor:y})=>{let w,x=()=>`${t}:${r}`;if(y){let N;try{N=JSON.parse(y)}catch{throw new Error("Invalid Calendar source cursor.")}if(!N||N.startDate!==u||N.endDate!==m||N.limit!==h||N.revision!==x()||typeof N.cursor!="string"||!N.cursor)throw new Error("Calendar source cursor is stale or belongs to another range.");w=N.cursor}if(e.assertActive(),!n)throw new Error("Calendar source was disposed.");let S=x(),C=await jl(u,m,h,w);if(e.assertActive(),!n)throw new Error("Calendar source was disposed.");if(y&&S!==x())throw new Error("Calendar source cursor is stale; restart the range.");let L=st(),D=x(),E=C.todos.map(N=>$h(N,L)).filter(N=>!!N);return{items:C.cursor?E:[...E,...Kh(u,m,L)],revision:D,...C.cursor?{cursor:JSON.stringify({startDate:u,endDate:m,limit:h,revision:D,cursor:C.cursor})}:{}}},create:async(u,m)=>{let h=m.title?.trim();if(!h)return!1;let y=new Date().toISOString();return ys({id:bo("todo"),title:h,completed:m.completed??!1,priority:rp(m.priority,"normal"),dueDate:u,...m.endDate&&m.endDate>u?{endDate:m.endDate}:{},startTime:m.startTime,endTime:m.endTime,note:m.note??"",location:m.location,urls:m.urls,attachments:m.attachments,group:m.group,tags:m.tags??[],filePath:m.filePath,createdAt:y,updatedAt:y})},update:async(u,m)=>{if(Pe(u)){let y=Object.keys(m).filter(w=>m[w]!==void 0);return y.length===1&&typeof m.completed=="boolean"?Qn(u,m.completed):typeof m.date=="string"&&y.every(w=>Vh.has(w))?Yl(u,{date:m.date,endDate:m.endDate,startTime:m.startTime,endTime:m.endTime}):!1}let h=await We(u);return h?Po(h.id,Bh(h,m),h.updatedAt):!1},remove:async u=>Pe(u)?!1:ws(u),open:async u=>{let m=nt(u);if(m?.source){await b.workspace.revealOwnPanel("left_sidebar"),ot(m.completed?{kind:"smart",id:"completed"}:{kind:"sources",owners:[m.source.owner]}),Ge().request(m.id,"focus");return}if(Pe(u))return;let h=await We(u);await b.workspace.revealOwnPanel("left_sidebar"),h&&(ot(h.completed?{kind:"smart",id:"completed"}:Te),Ge().request(h.id,"focus"))},configure:()=>b.workspace.openOwnSettings(),actions:async u=>{let m=nt(u);if(m?.source)return[{id:"open-source",label:d("todo.sources.open",{p0:m.source.name}),icon:m.source.icon?np(m.source.icon):"open"}];if(Pe(u))return[];let h=await We(u);return h?Hh(h):[]},runAction:async(u,m)=>{if(Pe(u))return m==="open-source"||m==="edit"?Jt(u):!1;let h=await We(u);return h?Wh(h,m):!1}},s=()=>{b.interop.state.publish(Lr,++r)};b.interop.state.publish(Lr,r);let a=Fl(s),l=Zr(s),p=qe(s),c=b.interop.services.provide($o,i);return()=>{n=!1,a(),l(),p(),c(),b.interop.state.publish(Lr,null)}}var nd=e=>typeof e=="string"?e:"";function ip(e){let t=nd(e).replace(/\\/g,"/").replace(/^\.\//,"");return t===".valley"||t.startsWith(".valley/")?"":t}function ap(e){let t={cardKind:"todo",open:async(r,n)=>{if(nd(r.id)&&!n.newTab)return await e.documents.open({pluginId:e.pluginId,sourceId:"tasks",itemId:nd(r.id)}),!0;let i=ip(r.filePath)||ip(n.path);return i?e.workspace.openFile(i,void 0,{newTab:n.newTab}):n.newTab?e.workspace.openMainTab({newTab:!0}):e.workspace.revealOwnPanel("left_sidebar"),!0}};return e.interop.extensions.provide(Ki,t)}function at(...e){let t=e.slice().sort().join("\0"),r=o.useMemo(()=>t.split("\0"),[t]),n=o.useCallback(i=>b.subscribeState(r,i),[r]);return o.useSyncExternalStore(n,b.getState,b.getState)}function oi(){let e=o.useCallback(s=>b.interop.state.subscribe(In,s),[]),t=o.useCallback(()=>b.interop.state.get(In),[]),r=o.useSyncExternalStore(e,t,t),n=r?.rangeStart??null,i=r?.rangeEnd??null;return o.useMemo(()=>({selectedDate:r?.selectedDate??null,selectedDateRange:n&&i?{start:n,end:i}:null}),[i,n,r?.selectedDate])}function dp(){let[e,t]=o.useState(new Set),r=o.useRef(new Set),n=o.useCallback((s,a)=>{let l=new Set(r.current);a?l.add(s):l.delete(s),r.current=l,t(l)},[]),i=o.useCallback(s=>r.current.has(s),[]);return{pendingIds:e,isPending:i,setPending:n}}var qh="todo.sharedTodos";function sd(){return b.runtime.getOrCreate(qh,()=>({todos:[],listeners:new Set}))}function he(){return sd().todos}function Ut(e){let t=sd();t.todos=e;for(let r of t.listeners)r(e)}function wt(e){let t=sd();return t.listeners.add(e),()=>{t.listeners.delete(e)}}var id="list:",Tr=e=>b.ui.hasModKey(e)||e.button===1,Yh=e=>`${id}${yt(e)}`;function Mo(e){return e?.startsWith(id)?un(e.slice(id.length)):null}var lp=e=>e?.pluginId===b.pluginId?e.instanceId:void 0;function ri(e){if(e.kind==="groups")return e.names.length===1&&!e.includeUngrouped?e.names[0]:d("todo.view.selectedGroups",{count:e.names.length+(e.includeUngrouped?1:0)});if(e.kind==="tag")return`#${e.name}`;if(e.kind==="nogroup")return d("todo.chip.noGroup");if(e.kind==="sources"){let t=e.owners.map(r=>Qe().find(n=>n.owner===r)?.name??r);return t.length===1?t[0]:d("todo.sources.selected",{count:t.length})}return d(dn(e.id).labelKey)}function Sr(e,t){b.workspace.openMainTab({instanceId:Yh(e),title:ri(e),newTab:t})}function Et(e,t=!1){t||Mo(lp(b.getState().activePluginTab))?Sr(e,t):ot(e)}function hn(){let e=ei(),{activePluginTab:t}=at("activePluginTab"),r=lp(t);return o.useMemo(()=>Mo(r),[r])??e}function cp(){let e=t=>b.workspace.setMainTabTitle(ri(t));return e(zt()),gn(e)}var Xh=["today","week","all"],up=Xh.flatMap(e=>[`${e}Todo`,`${e}Completed`]),Zh=e=>({id:e,label:gc(`todo.info.${e}`),labelKey:`todo.info.${e}`,kind:"text"});function Jh(e,t){let r=Us(t),n={todayTodo:0,todayCompleted:0,weekTodo:0,weekCompleted:0,allTodo:0,allCompleted:0};for(let s of e){let a=s.completed?"Completed":"Todo";n[`all${a}`]++;let l=s.dueDate?s.dueDate.slice(0,10):"";l&&(l<=t&&n[`today${a}`]++,l<=r&&n[`week${a}`]++)}let i={};for(let s of up){let a=n[s];i[s]={text:`${d(`todo.info.${s}`)} \xB7 ${a}`,value:a}}return i}function pp(){let e=new Set,t=null,r={id:"todo.details",label:"To-Do",labelKey:"manifest.name",pluginViews:!0,items:[{id:"title",label:"Title",labelKey:"details.item.title",kind:"text"},...up.map(Zh)],defaultItems:["title"],subscribe:a=>(e.add(a),()=>{e.delete(a)}),getSnapshot:()=>{let a=he(),l=ae(),p=b.ui.language();return(!t||t.todos!==a||t.today!==l||t.language!==p)&&(t={todos:a,today:l,language:p,snapshot:{items:Jh(a,l)}}),t.snapshot}},n=b.interop.extensions.provide(qi,r),i=()=>{for(let a of[...e])a()},s=[wt(i),b.subscribeState(["activePluginTab"],i)];return()=>{for(let a of s)a();n(),e.clear()}}function Qh({status:e,style:t}){let r=Ae(e);return t==="filled"?o.createElement("span",{className:"todo-status-pill","data-status":e},mt(e)):o.createElement("span",{className:`todo-status-text ${r.cls}`},o.createElement(we,{status:e==="open"?null:e,dotCls:r.cls}),mt(e))}function ni({status:e}){return o.createElement(Qh,{status:e,style:Ec()})}var eb=[".ttf",".otf",".woff",".woff2"],tb=[".csv"],ob=[".base"],rb=[".png",".jpg",".jpeg",".gif",".webp",".bmp",".svg",".avif"],nb=[".crw",".cr2",".dng",".nef",".heic",".heif",".tif",".tiff"],sb=[...rb,...nb,".ico",".flavicon"];var ib=[".pdf"],ab=[".mp3",".wav",".m4a",".aac",".flac",".ogg",".oga",".opus",".m4b",".mka",".weba",".3ga"],db=[".mp4",".mov",".m4v",".mkv",".webm",".ogv",".3gp",".3g2",".f4v"],lb=[".srt",".vtt",".ass"],cb=[".stl",".obj",".glb",".gltf"],ub=[".bin",".mtl"];function ad(e){let t=e.split("/").pop()??e,r=t.lastIndexOf(".");return r>0?t.slice(r).toLowerCase():""}var pb={type:"core",id:"valley"},J=(e,t,r,n,i={})=>({kind:e,icon:t,viewer:r,preview:"full",information:["identity"],editable:e==="text"||e==="code",sortGroup:n,owner:pb,...i});function mb(e){let t={};for(let[r,n]of e)for(let i of r)t[i]=n;return t}var fb=mb([[[".mermaid",".mmd"],J("diagram","diagram","diagram","documents",{diagramFormat:"mermaid",editable:!0,codeLanguage:"Mermaid"})],[[".puml",".plantuml"],J("diagram","diagram","diagram","documents",{diagramFormat:"plantuml",editable:!0,codeLanguage:"PlantUML"})],[[".opml"],J("diagram","outline","diagram","documents",{diagramFormat:"opml"})],[[".mm"],J("diagram","mindmap","diagram","documents",{diagramFormat:"freemind"})],[[".xmind"],J("diagram","mindmap","diagram","documents",{diagramFormat:"xmind"})],[eb,J("font","font","font","media")],[[".epub",".mobi",".azw3"],J("ebook","ebook","ebook","documents")],[[".djvu"],J("djvu","djvu","djvu","documents")],[[".cbz",".cbr"],J("comic","comic","comic","documents")],[[".md",".markdown"],J("text","markdown","markdown","notes",{information:["identity","properties","outline"]})],[[".txt",".text"],J("text","text","text","notes")],[[".json"],J("json","json","json","data",{editable:!0,codeLanguage:"JSON"})],[[".jsonl"],J("json","json","jsonl","data",{editable:!0,codeLanguage:"JSONL"})],[tb,J("csv","csv","csv","data",{editable:!0,codeLanguage:"CSV"})],[ob,J("base","base","fallback","data")],[sb,J("image","image","image","media",{information:["identity","dimensions","exif"]})],[ib,J("pdf","pdf","pdf","documents",{information:["identity","pages","outline"]})],[ab,J("audio","audio","audio","media",{information:["identity","media","audio-tags"]})],[db,J("video","video","video","media",{information:["identity","media","video-codec"]})],[lb,J("text","subtitle","text","media")],[cb,J("model3d","model3d","model3d","models",{information:["identity","geometry"]})],[ub,J("model3d","model3d","model3d","models",{information:["identity","geometry"]})],[[".doc",".docx"],J("docx","word","docx","documents",{information:["identity","properties","pages"]})],[[".ppt",".pptx"],J("pptx","powerpoint","pptx","documents",{information:["identity","properties","pages","outline"]})],[[".odt"],J("docx","word","opendocument","documents")],[[".ods"],J("csv","excel","opendocument","data")],[[".odp"],J("pptx","powerpoint","opendocument","documents")],[[".ts",".mts",".cts"],J("code","code-ts","code","code",{codeLanguage:"TypeScript"})],[[".js",".mjs",".cjs"],J("code","code-js","code","code",{codeLanguage:"JavaScript"})],[[".tsx"],J("code","code-react","code","code",{codeLanguage:"TSX"})],[[".jsx"],J("code","code-react","code","code",{codeLanguage:"JSX"})],[[".py"],J("code","code-python","code","code",{codeLanguage:"Python"})],[[".css",".scss",".less"],J("code","code-css","code","code",{codeLanguage:"CSS"})],[[".html",".htm"],J("code","code-html","code","code",{codeLanguage:"HTML"})],[[".sh",".zsh",".bash",".fish"],J("code","code-shell","code","code",{codeLanguage:"Shell"})],[[".yaml",".yml"],J("code","code","code","code",{codeLanguage:"YAML"})],[[".toml"],J("code","code-toml","code","code",{codeLanguage:"TOML"})],[[".xml"],J("code","code-xml","code","code",{codeLanguage:"XML"})],[[".swift"],J("code","code-swift","code","code",{codeLanguage:"Swift"})],[[".rs"],J("code","code-rust","code","code",{codeLanguage:"Rust"})],[[".go"],J("code","code-go","code","code",{codeLanguage:"Go"})],[[".java"],J("code","code-java","code","code",{codeLanguage:"Java"})],[[".c"],J("code","code-c","code","code",{codeLanguage:"C"})],[[".h"],J("code","code-header","code","code",{codeLanguage:"C"})],[[".cpp"],J("code","code-cpp","code","code",{codeLanguage:"C++"})],[[".asm"],J("code","code-asm","code","code",{codeLanguage:"Assembly"})],[[".tex",".latex"],J("code","code-latex","code","code",{codeLanguage:"LaTeX",compiledPreview:"pdf"})],[[".sty",".cls"],J("code","code-latex","code","code",{codeLanguage:"LaTeX"})],[[".bib"],J("code","code-latex","code","code",{codeLanguage:"BibTeX"})],[[".typ"],J("code","code-typst","code","code",{codeLanguage:"Typst",compiledPreview:"pdf"})],[[".canvas"],J("unsupported","canvas","fallback","data",{preview:"metadata",editable:!1})],[[".excalidraw"],J("unsupported","excalidraw","fallback","documents",{preview:"metadata",editable:!1})],[[".xls",".xlsx"],J("csv","excel","csv","data",{preview:"full",editable:!1})],[[".zip",".tar",".gz",".7z",".rar"],J("unsupported","archive","fallback","other",{preview:"metadata",editable:!1})]]),gb=J("unsupported","file","fallback","other",{preview:"metadata",editable:!1});function hb(e){return fb[ad(e)]??gb}function bn(e){return hb(e).kind}var mp="valley-realm",fp="asset";function gp(e){return`${mp}://${fp}/${encodeURIComponent(e)}`}var bb={pdf:"todo.fileKind.pdf",image:"todo.fileKind.image",audio:"todo.fileKind.audio",video:"todo.fileKind.video",text:"todo.fileKind.text",code:"todo.fileKind.code",csv:"todo.fileKind.csv",json:"todo.fileKind.json",docx:"todo.fileKind.word",pptx:"todo.fileKind.powerpoint",model3d:"todo.fileKind.model3d"};function yb(e){if(!Number.isFinite(e)||e<0)return"";let t=["B","KB","MB","GB","TB"],r=e,n=0;for(;r>=1024&&n<t.length-1;)r/=1024,n++;let i=n===0||r>=100?0:r>=10?1:2;return`${r.toFixed(i)} ${t[n]}`}function dd(e){let t=bb[bn(e)];if(t)return d(t);let r=ad(e).replace(".","").toUpperCase();return r?d("todo.fileKind.generic",{p0:r}):d("todo.fileKind.file")}var wb={image:As,audio:Is,video:Ns},si=({relPath:e,onRemove:t})=>{let[r,n]=o.useState(null),i=bn(e),s=e.split("/").pop()??e,a=wb[i]??_t;o.useEffect(()=>{let u=!1;return b.realm.fileInfo(e).then(m=>{u||n(m?.size??null)}),()=>{u=!0}},[e]);let[l,p]=o.useState(0);o.useEffect(()=>b.realm.onChanged(()=>p(u=>u+1)),[]);let c=i==="image"?`${gp(e)}?v=${l}`:null;return o.createElement("div",{className:"todo-attach-card"},o.createElement("button",{className:"todo-attach-open",type:"button",onClick:u=>b.workspace.openFile(e,void 0,{newTab:b.ui.hasModKey(u)}),title:e},o.createElement("span",{className:"todo-attach-copy"},o.createElement("span",{className:"todo-attach-name"},s),o.createElement("span",{className:"todo-attach-meta"},dd(e),r!==null&&` \xB7 ${yb(r)}`)),o.createElement("span",{className:"todo-attach-thumb"},c?o.createElement("img",{src:c,alt:"",loading:"lazy"}):o.createElement(a,null))),t&&o.createElement("button",{className:"todo-attach-remove",type:"button",onClick:t,title:d("todo.removeAttachment"),"aria-label":d("todo.removeAttachmentOf",{p0:s})},o.createElement(be,null)))};function ii({value:e,onChange:t,autoFocus:r=!1,disabled:n=!1,bare:i=!1}){let s=o.useRef(null),a=l=>{let p=l.split(/[\s,]+/).map(u=>u.trim().replace(/^#+/,"")).filter(Boolean),c=[...e];for(let u of p)c.some(m=>m.toLowerCase()===u.toLowerCase())||c.push(u);return c.length===e.length?!1:(t(c),!0)};return o.useEffect(()=>{r&&s.current?.focus()},[r]),o.createElement("div",{className:`todo-tags-input${i?" is-bare":""}`,onMouseDown:l=>{l.target===l.currentTarget&&(l.preventDefault(),s.current?.focus())}},e.map(l=>o.createElement("span",{key:l,className:"todo-tags-chip"},o.createElement("span",null,"#",l),o.createElement("button",{type:"button",className:"todo-tags-chip-remove",disabled:n,"aria-label":d("todo.compose.removeTag",{tag:l}),title:d("todo.compose.removeTag",{tag:l}),onClick:()=>{t(e.filter(p=>p!==l)),s.current?.focus()}},o.createElement(be,null)))),o.createElement("input",{ref:s,className:"todo-tags-field",type:"text",disabled:n,placeholder:e.length?"":d("todo.compose.addTags"),"aria-label":d("todo.edit.tags"),autoComplete:"off",spellCheck:!1,onKeyDown:l=>{let p=l.currentTarget;l.nativeEvent.isComposing||(l.key==="Enter"||l.key===","||l.key===" "&&p.value.trim()?(l.preventDefault(),a(p.value)&&(p.value="")):l.key==="Backspace"&&!p.value&&e.length&&(l.preventDefault(),t(e.slice(0,-1))))},onBlur:l=>{a(l.currentTarget.value)&&(l.currentTarget.value="")},onPaste:l=>{let p=l.clipboardData.getData("text/plain");/[\s,]/.test(p.trim())&&(l.preventDefault(),a(l.currentTarget.value+p),l.currentTarget.value="")}}))}var rt=({priority:e})=>o.createElement(e==="high"?Ls:e==="medium"?Ou:e==="low"?Os:Ms,{className:`todo-table-priority-icon todo-priority-${e}`});function kr({name:e,groups:t}){let r=Ta(e,t);return o.createElement("span",{className:"todo-table-group-pill",title:ts(e,t),style:{"--todo-group-color":Se(De(e,t))}},o.createElement("span",{className:"todo-group-dot","aria-hidden":"true"}),o.createElement("span",{className:"todo-table-group-name"},r&&o.createElement("span",{className:"todo-table-group-parent"},r," \xB7 "),e))}function ai({initial:e,onInput:t,onDone:r}){return o.createElement("textarea",{className:"todo-cell-notes",defaultValue:e,rows:7,autoFocus:!0,"aria-label":d("todo.edit.notes"),onChange:n=>t(n.target.value),onKeyDown:n=>{n.key==="Enter"&&b.ui.hasModKey(n)&&(n.preventDefault(),r())}})}function di({todo:e,onPatch:t}){let[r,n]=o.useState(e.tags??[]);return o.createElement("div",{className:"todo-cell-editor"},o.createElement(ii,{value:r,autoFocus:!0,onChange:i=>{n(i),t({tags:i})}}))}function li({todo:e,onPatch:t}){let[r,n]=o.useState(e.location);return o.createElement("div",{className:"todo-cell-editor"},o.createElement(br,{value:r,autoFocus:!0,onChange:i=>{n(i),t({location:i})}}))}function Er(e){return e.split(`
`).map(t=>t.trim()).find(Boolean)??""}var vb={tomorrow:"todo.swipe.tomorrow",weekend:"todo.swipe.thisWeekend",pick:"todo.swipe.date"},xb=["tomorrow","weekend","pick"];function Tb(e=ae(new Date)){let t=To(e);if(!t)return e;let r=t.getDay(),n=r===6?1:(6-r+7)%7||7;return pt(e,n)}function ci(e,t=ae(new Date)){let r=e.slice(0,10),n=a=>a==="tomorrow"?pt(t,1):a==="weekend"?Tb(t):null,i=new Set,s=[];for(let a of xb){let l=n(a);if(l!==null){if(l===r||i.has(l))continue;i.add(l)}s.push({id:a,labelKey:vb[a],date:l})}return s}function jt(e,t,r){let n=new Set(e.map(ee)),i=t.filter(a=>n.has(ee(a.name)));return[...i.filter(a=>!a.parent||!i.some(l=>l.id===a.parent)).map(a=>{let l=r(a.name),p=i.filter(u=>u.parent===a.id).map(u=>r(u.name));if(!p.length)return l;let c=[l,...p];return{label:a.name,..."color"in l?{color:l.color}:{},...l.type==="radio"?{type:"radio",checked:c.some(u=>u.checked===!0)}:{},submenu:c}}),...e.filter(a=>!lt(t,a)).map(r)]}function Sb(e,t,r,n){let i=t.source;return b.ui.openMenu([{label:d("todo.sources.open",{p0:i.name}),icon:o.createElement(bt,{icon:i.icon}),onSelect:s=>{Jt(t.id,s?.newTab?{newTab:!0}:void 0)}},...t.dueDate?[{label:d("todo.sources.openInCalendar"),icon:o.createElement(ht,null),onSelect:()=>{ti(t)}}]:[],...r===null?[]:[{label:d("todo.status.completed"),icon:o.createElement(Ue,null),type:"checkbox",checked:r,onSelect:()=>n({completed:!r})}]],e).then(()=>{})}function hp(e,{todo:t,groupNames:r,setOpenId:n,onEdit:i,onPatch:s,onRequestDelete:a,disabled:l=!1}){if(t.source)return Sb(e,t,t.source.completable?t.completed:null,s);let p=ke(t);n(t.id);let c=ci(t.dueDate??"",ae(new Date));return b.ui.openMenu([{label:d("auto.bae7d5be7082"),icon:o.createElement(Ue,{className:"todo-menu-action-icon"}),enabled:!l,submenu:Pt().map(u=>({label:u.label,icon:o.createElement(we,{status:u.status,dotCls:u.cls,color:u.color}),type:"radio",checked:u.status===null?p==="open":p===u.status,onSelect:()=>s(Ie(u.status))}))},{label:d("todo.menu.reschedule"),icon:o.createElement(ht,{className:"todo-menu-action-icon"}),enabled:!l,submenu:c.filter(u=>u.date).map(u=>({label:d(u.labelKey),icon:u.id==="tomorrow"?o.createElement(rn,{className:"todo-menu-action-icon"}):u.id==="weekend"?o.createElement(Ps,{className:"todo-menu-action-icon"}):void 0,onSelect:()=>s({dueDate:u.date})}))},{label:d(t.flagged?"todo.swipe.unflag":"todo.swipe.flag"),icon:o.createElement(ve,{className:"todo-menu-action-icon"}),enabled:!l,onSelect:()=>s({flagged:t.flagged?void 0:!0})},{label:d("auto.886cbff9d9df"),icon:o.createElement(Du,{className:"todo-menu-action-icon"}),enabled:!l,submenu:tt.map(u=>({label:Fe(u.id),type:"radio",checked:t.priority===u.id,onSelect:()=>s({priority:u.id})}))},{label:d("todo.menu.moveGroup"),icon:o.createElement(ks,{className:"todo-menu-action-icon"}),enabled:!l,submenu:[{label:d("todo.chip.noGroup"),type:"radio",checked:!t.group,onSelect:()=>s({group:void 0})},...jt(r,st(),u=>({label:u,type:"radio",checked:t.group===u,onSelect:()=>s({group:u})}))]},{type:"separator"},{label:d("auto.5301648dcf6b"),icon:o.createElement(Au,{className:"todo-menu-action-icon"}),enabled:!l,onSelect:i},{type:"separator"},{label:d("auto.f6fdbe48dc54"),icon:o.createElement(io,{className:"todo-menu-action-icon"}),enabled:!l,danger:!0,onSelect:a}],e).then(()=>{}).finally(()=>n(null))}function ui(e,t){e.target.closest('input, textarea, [contenteditable="true"]')||(e.preventDefault(),e.stopPropagation(),hp({x:e.clientX,y:e.clientY},t))}var bp=({todo:e,groupNames:t,setOpenId:r,onEdit:n,onPatch:i,onRequestDelete:s,disabled:a=!1})=>e.source?o.createElement("span",{className:"todo-flag-mark todo-source-mark",title:d("todo.sources.from",{p0:e.source.name}),"aria-label":d("todo.sources.from",{p0:e.source.name})},o.createElement(bt,{icon:e.source.icon})):o.createElement("div",{className:"todo-menu-wrap"},o.createElement("button",{className:"todo-menu-btn","aria-label":d("auto.047d10fd5b0e"),title:d("auto.6bf5da9c080b"),disabled:a,onClick:l=>{l.stopPropagation(),hp({anchor:l.currentTarget,align:"end"},{todo:e,groupNames:t,setOpenId:r,onEdit:n,onPatch:i,onRequestDelete:s,disabled:a})}},o.createElement(Tu,null)));var kb={image:As,audio:Is,video:Ns};function ld({onPick:e,onCancel:t,placeholder:r,autoFocus:n=!0}){let i=o.useRef(null),[s,a]=o.useState([]),[l,p]=o.useState(0),[c,u]=o.useState("idle"),m=o.useRef(null),h=o.useRef(0);o.useEffect(()=>{n&&i.current?.focus()},[n]),o.useEffect(()=>()=>{m.current!==null&&window.clearTimeout(m.current)},[]);let y=x=>{m.current!==null&&window.clearTimeout(m.current);let S=++h.current;if(!x.trim()){a([]),u("idle");return}u("searching"),m.current=window.setTimeout(()=>{b.resources.search({query:x.trim(),kinds:["attachment"],limit:6}).then(C=>{S===h.current&&(a(C),p(0),u("done"))},()=>{S===h.current&&(a([]),u("done"))})},150)},w=x=>(x.value??x.id).trim();return o.createElement("div",{className:"todo-file-search"},o.createElement("div",{className:"todo-location-field"},o.createElement(Ot,{className:"todo-location-field-icon"}),o.createElement("input",{ref:i,className:"todo-location-field-input",type:"text",placeholder:r,"aria-label":r,autoComplete:"off",spellCheck:!1,onChange:x=>y(x.currentTarget.value),onKeyDown:x=>{x.nativeEvent.isComposing||(x.key==="ArrowDown"&&s.length?(x.preventDefault(),p(S=>(S+1)%s.length)):x.key==="ArrowUp"&&s.length?(x.preventDefault(),p(S=>S<=0?s.length-1:S-1)):x.key==="Enter"?(x.preventDefault(),s[l]&&e(w(s[l]))):x.key==="Escape"&&(x.preventDefault(),x.stopPropagation(),t?.()))}}),t&&o.createElement("button",{type:"button",className:"todo-file-search-cancel","aria-label":d("auto.77dfd2135f4d"),title:d("auto.77dfd2135f4d"),onClick:t},o.createElement(be,null))),c!=="idle"&&o.createElement("ul",{className:"todo-file-search-hits",role:"listbox","aria-label":r},c==="searching"&&!s.length&&o.createElement("li",{className:"todo-location-status"},d("todo.location.searching")),c==="done"&&!s.length&&o.createElement("li",{className:"todo-location-status"},d("todo.file.noResults")),s.map((x,S)=>{let C=w(x),L=kb[bn(C)]??_t,D=C.includes("/")?C.slice(0,C.lastIndexOf("/")):"";return o.createElement("li",{key:x.id,role:"option","aria-selected":S===l},o.createElement("button",{type:"button",className:"todo-file-search-hit"+(S===l?" is-active":""),onMouseDown:E=>E.preventDefault(),onMouseEnter:()=>p(S),onClick:()=>e(C)},o.createElement(L,{className:"todo-file-search-glyph"}),o.createElement("span",{className:"todo-file-search-text"},o.createElement("span",{className:"todo-file-search-name"},x.label||C.split("/").pop()),D&&o.createElement("span",{className:"todo-file-search-folder"},D))))})))}function Eb(e,t,r=.55){return t<=0?0:e*t*r/(t+r*Math.abs(e))}function Cb(e,t=.998){return e/1e3*t/(1-t)}function yp(e,t=60){let r=e[e.length-1];if(!r)return 0;let n=r;for(let s=e.length-1;s>=0&&(n=e[s],!(r.t-n.t>=t));s--);let i=r.t-n.t;return i>0?(r.x-n.x)/i*1e3:0}function wp(e,t,r){if(t<=0)return 0;let n=Math.abs(e);if(n<=t)return e;let i=Math.max(20,r-t);return Math.sign(e)*(t+Eb(n-t,i,.2))}function vp(e){if(e.committed)return{target:0,commit:!0};let t=e.openWidth;if(t<=0)return{target:0,commit:!1};let r=e.offset<0?-1:1,n=Math.abs(e.offset),i=Math.max(-t,Math.min(t,Cb(e.velocity*r))),s=n+i;return{target:Math.abs(s-t)<Math.abs(s)?r*t:0,commit:!1}}function xp(e,t,r,n,i,s){let a=Math.min(Math.max(n,.008333333333333333),.03333333333333333),l=(2*Math.PI/i)**2,p=2*s*Math.sqrt(l),c=t+(-l*(e-r)-p*t)*a,u=e+c*a,m=Math.abs(u-r)<.5&&Math.abs(c)<20;return{value:m?r:u,velocity:m?0:c,done:m}}function cd(e,t,r){let n=t.length;if(!n)return{buttonWidth:0,labelled:!1,openWidth:0,commitPoint:0};let i=e>88,s=i?e-88:n*48,a=Math.max(56,Math.ceil(Math.max(...t))+22),l=n*a<=s+(r?24:0),p=l?a:48,c=Math.min(n*p,Math.max(s,n*32)),u=i?Math.min(Math.max(e*.8,c+56),e-24):c+56;return{buttonWidth:p,labelled:l,openWidth:c,commitPoint:u}}var Tp=.22,Sp=.18,Db=.8,pi=.9,Ab=400,Ib=80,Nb=10,Pb=5,Lb=4,Ob=3,Mb=.5,_b=6,Gb=["left","right"],kp={buttonWidth:0,labelled:!1,openWidth:0,commitPoint:0};function zb(e,t,r,n,i,s){return{kind:e,pointerId:t,originX:r,originY:n,base:i,origin:s,live:!1,distance:0,peak:0,previous:0,decay:0,crossed:!1,ended:!1}}function Rb(e,t){let r={today:o.createElement(rn,null),tomorrow:o.createElement(rn,null),weekend:o.createElement(Ps,null),pick:o.createElement(ht,null)};return e.map(n=>({key:n.id,label:d(n.labelKey),cls:`todo-swipe-action todo-swipe-${n.id}`,icon:r[n.id],run:i=>{n.date?t.reschedule(n.date):t.pickDate(i)}}))}var wn=null;function Ep(e){if(wn===e)return;let t=wn;wn=e,t?.close()}function Cp(e){wn===e&&(wn=null)}var Cr;function Dp(e,t){if(Cr===void 0)try{Cr=document.createElement("canvas").getContext("2d")}catch{Cr=null}return Cr?(Cr.font=t,Cr.measureText(e).width):e.length*7}var Fb=()=>typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,yn=e=>e>0?"left":e<0?"right":null,Ap=({todo:e,disabled:t,actions:r,onEngage:n,children:i})=>{let s=o.useRef(null),a=o.useRef(null),l=o.useRef({left:null,right:null}),p=o.useRef(0),c=o.useRef(null),u=o.useRef(null),m=o.useRef([]),h=o.useRef(!1),y=o.useRef(null),w=o.useRef(null),x=o.useRef({velocity:0,target:0,response:Tp,damping:pi}),S=o.useRef({left:"",right:""}),C=o.useMemo(()=>Rb(ci(e.dueDate??"",ae(new Date)),r),[e.dueDate,r]),L=o.useMemo(()=>[{key:"flag",label:d(e.flagged?"todo.swipe.unflag":"todo.swipe.flag"),cls:"todo-swipe-action todo-swipe-flag",icon:o.createElement(ve,null),run:()=>r.toggleFlag()},{key:"details",label:d("todo.details"),cls:"todo-swipe-action todo-swipe-details",icon:o.createElement(Su,null),run:()=>r.openDetails()},{key:"delete",label:d("todo.swipe.delete"),cls:"todo-swipe-action todo-swipe-delete",icon:o.createElement(io,null),run:()=>r.remove()}],[r,e.flagged]),D={left:C,right:L},[E,N]=o.useState(()=>({rowWidth:0,left:kp,right:kp})),$=o.useRef(E);$.current=E;let j=()=>{let f=s.current?.querySelector(".todo-swipe-action");if(!f||typeof getComputedStyle!="function")return"13px sans-serif";let k=getComputedStyle(f);return`${k.fontWeight} ${k.fontSize} ${k.fontFamily}`},H=()=>{let f=s.current?.clientWidth??0,k=j(),T=$.current,_={rowWidth:f,left:cd(f,C.map(Q=>Dp(Q.label,k)),T.left.labelled),right:cd(f,L.map(Q=>Dp(Q.label,k)),T.right.labelled)};$.current=_;let V=Q=>T[Q].openWidth!==_[Q].openWidth||T[Q].labelled!==_[Q].labelled;return(T.rowWidth!==f||V("left")||V("right"))&&N(_),_},F=o.useRef(H);F.current=H,o.useEffect(()=>{F.current()},[C,L]);let B=f=>{let k=yn(f);return!k||k!==u.current?!1:Math.abs(f)>=$.current[k].commitPoint},M=(f,k=!1)=>{p.current=f,k&&f!==0?Ep(K.current):f===0&&Cp(K.current);let T=s.current,_=a.current;if(!T||!_)return;_.style.transform=f?`translate3d(${f}px, 0, 0)`:"";let V=yn(f),Q=$.current,ie=B(f);T.classList.toggle("open",f!==0),T.classList.toggle("committed",ie);for(let ce of Gb){let te=l.current[ce];if(!te)continue;let fe=V===ce;te.classList.toggle("committed",fe&&ie);let Ze=fe?ie?"100%":`${Math.max(Q[ce].openWidth,Math.abs(f))}px`:`${f===0?Q[ce].openWidth:0}px`,Ke=`${Ze}|${fe}`;S.current[ce]!==Ke&&(S.current[ce]=Ke,te.style.width=Ze,te.setAttribute("aria-hidden",String(!fe)))}};o.useLayoutEffect(()=>M(p.current));let v=()=>{y.current!=null&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(y.current),y.current=null},A=(f,k,T,_)=>{if(v(),f!==0&&Ep(K.current),p.current===f||Fb()||typeof requestAnimationFrame!="function"){M(f);return}x.current={velocity:k,target:f,response:T,damping:_};let V=0,Q=ie=>{let ce=V?(ie-V)/1e3:.016666666666666666;V=ie;let te=x.current,fe=xp(p.current,te.velocity,te.target,ce,te.response,te.damping);te.velocity=fe.velocity,M(fe.value),y.current=fe.done?null:requestAnimationFrame(Q)};y.current=requestAnimationFrame(Q)},I=o.useRef(()=>{});I.current=()=>{c.current=null,A(0,0,Sp,pi)};let P=o.useCallback(()=>I.current(),[]),K=o.useRef({close:()=>I.current()}),U=()=>{v(),c.current=null,w.current!=null&&window.clearTimeout(w.current),w.current=null,M(0)},q=o.useRef(U);q.current=U;let Y=f=>{let k=$.current,T=yn(f);if(!T)return 0;let _=c.current?.origin;if(_&&T!==_)return 0;let V=k[T],Q=T===u.current?V.commitPoint:V.openWidth;return wp(f,Q,k.rowWidth)},G=(f,k,T,_,V)=>{v(),H();let Q=p.current,ie=yn(Q),ce=Math.abs(Q)>8?ie:null;u.current=ie&&Math.abs(Q)>=$.current[ie].openWidth-1?ie:null,c.current=zb(f,k,T,_,Q,ce),m.current=[{x:Q,t:V}]},W=(f,k)=>{let T=c.current;!T||T.ended||(T.live||(T.live=!0,v(),n?.()),m.current.push({x:f,t:k}),m.current.length>_b&&m.current.shift(),M(Y(f),!0),B(p.current)&&(T.crossed=!0))},z=f=>{let k=c.current;if(!k||k.ended)return;if(k.ended=!0,!k.live){c.current=null;return}let T=()=>{k.kind==="pointer"&&(c.current=null)},_=yp(m.current),V=p.current,Q=yn(V);if(!Q){T(),M(0);return}let ie=$.current[Q],ce=f&&B(V),te=vp({offset:V,velocity:_,openWidth:ie.openWidth,committed:ce});if(T(),te.commit){let fe=Q==="left"?".todo-swipe-tray-left button":".todo-swipe-tray-right button:last-child",Ze=s.current?.querySelector(fe),Ke=D[Q],dt=Q==="left"?Ke[0]:Ke[Ke.length-1];A(0,_,Sp,pi),dt?.run(Ze??s.current);return}A(te.target,_,Tp,Math.abs(_)>Ab?Db:pi)};o.useEffect(()=>P(),[e.dueDate,e.flagged,P]),o.useEffect(()=>{let f=K.current;return()=>{v(),w.current!=null&&window.clearTimeout(w.current),Cp(f)}},[]),o.useEffect(()=>{let f=s.current,k=f?.ownerDocument.defaultView?.ResizeObserver??globalThis.ResizeObserver;if(!f||!k)return;let T=0,_=new k(()=>{let V=f.clientWidth,Q=T!==V;T=V,F.current(),Q&&p.current!==0&&q.current()});return _.observe(f),()=>_.disconnect()},[]);let O=o.useRef({disabled:t,begin:G,move:W,end:z});O.current={disabled:t,begin:G,move:W,end:z},o.useEffect(()=>{let f=s.current;if(!f)return;let k=()=>{w.current!=null&&window.clearTimeout(w.current),w.current=null},T=()=>{w.current=null,c.current?.kind==="wheel"&&(O.current.end(!0),c.current=null)},_=V=>{let Q=O.current;if(Q.disabled||Math.abs(V.deltaX)<=Math.abs(V.deltaY)||V.deltaX===0)return;V.preventDefault();let ie=V.deltaMode===WheelEvent.DOM_DELTA_LINE?16:V.deltaMode===WheelEvent.DOM_DELTA_PAGE?f.clientWidth:1,ce=-V.deltaX*ie,te=c.current;(!te||te.kind!=="wheel")&&(Q.begin("wheel",-1,0,0,V.timeStamp),te=c.current),k(),w.current=window.setTimeout(T,Ib);let fe=Math.abs(ce),Ze=te.previous;te.previous=fe;let Ke=te.live&&(te.ended||te.origin!==null&&p.current===0),dt=fe>=Ze+Pb,Ve=te.distance!==0&&Math.sign(ce)!==Math.sign(te.distance)&&fe>=Lb;if(Ke&&(dt||Ve)&&(Q.end(!1),Q.begin("wheel",-1,0,0,V.timeStamp),te=c.current,te.previous=fe),te.ended)return;if(te.decay=fe<Ze?te.decay+1:0,te.peak=Math.max(te.peak,fe),te.distance+=ce,te.live&&te.peak>=Nb&&te.decay>=Ob&&fe<te.peak*Mb){Q.end(te.crossed);return}!te.live&&Math.abs(te.distance)<8||Q.move(te.base+te.distance,V.timeStamp)};return f.addEventListener("wheel",_,{passive:!1}),()=>{f.removeEventListener("wheel",_),k()}},[]);let g=(f,k)=>o.createElement("div",{ref:T=>{l.current[f]=T},className:`todo-swipe-tray todo-swipe-tray-${f} ${E[f].labelled?"labelled":"icons"}`,"aria-hidden":!0,style:{width:`${E[f].openWidth}px`}},k.map(T=>o.createElement("button",{key:T.key,type:"button",className:T.cls,tabIndex:-1,title:T.label,"aria-label":T.label,onClick:_=>{_.stopPropagation(),P(),T.run(_.currentTarget)}},T.icon,o.createElement("span",null,T.label))));return o.createElement("div",{ref:s,className:"todo-swipe","data-visible-key":e.id,onPointerDown:f=>{t||f.pointerType==="mouse"&&f.button!==0||f.target.closest(".todo-swipe-tray")||G("pointer",f.pointerId,f.clientX,f.clientY,f.timeStamp)},onPointerMove:f=>{let k=c.current;if(!k||k.kind!=="pointer"||k.pointerId!==f.pointerId)return;let T=f.clientX-k.originX,_=f.clientY-k.originY;if(!k.live){if(Math.abs(_)>Math.abs(T)){f.currentTarget.hasPointerCapture?.(f.pointerId)&&f.currentTarget.releasePointerCapture(f.pointerId),c.current=null;return}if(Math.abs(T)<8)return;h.current=!0,f.currentTarget.setPointerCapture?.(f.pointerId)}f.preventDefault(),W(k.base+T,f.timeStamp)},onPointerUp:f=>{let k=c.current;!k||k.kind!=="pointer"||k.pointerId!==f.pointerId||(f.currentTarget.hasPointerCapture?.(f.pointerId)&&f.currentTarget.releasePointerCapture(f.pointerId),k.live&&W(k.base+(f.clientX-k.originX),f.timeStamp),z(!0))},onPointerCancel:f=>{let k=c.current;!k||k.kind!=="pointer"||k.pointerId!==f.pointerId||(f.currentTarget.hasPointerCapture?.(f.pointerId)&&f.currentTarget.releasePointerCapture(f.pointerId),P())},onClickCapture:f=>{let k=!!f.target.closest(".todo-swipe-tray");if(k&&(h.current=!1),h.current&&!k){h.current=!1,f.stopPropagation(),f.preventDefault();return}p.current&&!k&&(f.stopPropagation(),f.preventDefault(),P())}},C.length>0&&g("left",C),o.createElement("div",{ref:a,className:"todo-swipe-surface"},i),L.length>0&&g("right",L))};function vn(e,t,r){let n=ke(t);b.ui.openMenu(Pt().map(i=>({label:i.label,icon:o.createElement(we,{status:i.status,dotCls:i.cls,color:i.color}),type:"radio",checked:i.status===null?n==="open":i.status===n,onSelect:()=>r(Ie(i.status))})),{anchor:e})}function $b(e){return So({dueDate:e.dueDate?.slice(0,10)??"",endDate:e.endDate,startTime:e.startTime,endTime:e.endTime})}function mi({todo:e,onPatch:t}){let[r,n]=o.useState(()=>$b(e)),[i,s]=o.useState("start"),{DateTimePicker:a,TimeField:l}=b.ui.settings,p=Ee(r),c=x=>{let S=So(Vn(r,{...r,...x}));S.dueDate||Object.assign(S,{endDate:void 0,startTime:void 0,endTime:void 0}),n(S),t({dueDate:S.dueDate,endDate:S.endDate,startTime:S.startTime,endTime:S.endTime})},u=ae(),m=x=>ze(x,u,{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},b.ui.language(),b.getState().dateFormat),h=(x,S,C,L=!1)=>o.createElement("button",{type:"button",role:"tab",className:"todo-schedule-side","aria-selected":i===x,disabled:L,onClick:()=>s(x)},o.createElement("span",{className:"todo-schedule-side-label"},S),o.createElement("span",{className:"todo-schedule-side-day"},C||"\u2013")),y=o.createElement(l,{value:r.startTime??"",disabled:!r.dueDate,ariaLabel:d("auto.88d8206d586a"),placeholder:d("auto.88d8206d586a"),onChange:x=>c({startTime:x||void 0,...x?{}:{endTime:void 0}})}),w=o.createElement(l,{value:r.endTime??"",disabled:!r.startTime,ariaLabel:d("auto.cd7800da7f4f"),placeholder:d("auto.cd7800da7f4f"),onChange:x=>{if(x&&!p&&r.startTime&&x<=r.startTime){n({...r});return}c({endTime:x||void 0})}});return o.createElement("div",{className:"todo-cell-editor todo-schedule"},o.createElement("div",{className:"todo-schedule-ends",role:"tablist","aria-label":d("todo.edit.schedule")},h("start",d("todo.schedule.start"),r.dueDate?m(r.dueDate):""),h("end",d("todo.schedule.end"),p?m(p):r.dueDate?d("todo.schedule.sameDay"):"",!r.dueDate),y,w),i==="start"?o.createElement(a,{key:"start",mode:"date",value:r.dueDate,ariaLabel:d("todo.field.dueDate"),autoFocus:!0,onChange:x=>c({dueDate:x})}):o.createElement(a,{key:"end",mode:"date",value:p??r.dueDate,min:r.dueDate,clearable:!!p,ariaLabel:d("todo.field.endDate"),autoFocus:!0,onChange:x=>c({endDate:x&&x>r.dueDate?x:void 0})}))}function pd(e,t=500,r){let n=o.useRef(e);n.current=e;let i=o.useRef(null),s=o.useRef(!1),a=o.useRef(null),l=o.useRef(0),p=o.useRef(r);p.current=r;let c=o.useCallback(async()=>{if(s.current)return;let u=i.current;if(u!==null){i.current=null,s.current=!0;try{let m=await n.current(u);!m&&i.current===null&&(i.current=u),m?l.current=0:l.current+=1}catch{i.current===null&&(i.current=u),l.current+=1}finally{s.current=!1,i.current!==null&&l.current<3?a.current=window.setTimeout(()=>{c()},250):i.current!==null&&p.current?.()}}},[]);return o.useEffect(()=>()=>{a.current!=null&&window.clearTimeout(a.current),c()},[c]),o.useCallback(u=>{i.current=u,l.current=0,a.current!=null&&window.clearTimeout(a.current),a.current=window.setTimeout(()=>{a.current=null,c()},t)},[c,t])}function Ub({value:e,onCommit:t,ariaLabel:r,placeholder:n,type:i="text",className:s}){let[a,l]=o.useState(e),p=o.useRef(!1);o.useEffect(()=>{p.current||l(e)},[e]);let c=()=>{a!==e&&t(a)};return o.createElement("input",{className:s,type:i,value:a,"aria-label":r,placeholder:n,onFocus:()=>{p.current=!0},onChange:u=>l(u.target.value),onBlur:()=>{p.current=!1,c()},onKeyDown:u=>{u.key==="Enter"&&u.currentTarget.blur(),u.key==="Escape"&&(l(e),u.currentTarget.blur())}})}function jb(e){let t=b.runtime.getOrCreate("todo.detailDrafts",()=>new Map),r=t.get(e);return r||(r={value:{title:null,note:null,tags:null,error:""},listeners:new Set},t.set(e,r)),r}var Kb=({todoId:e,c:t,close:r})=>{let[n,i]=o.useState(he);o.useEffect(()=>wt(i),[]);let s=n.find(g=>g.id===e),a=Ul(e),l=it(),[p,c]=o.useState(!1),[u,m]=o.useState(!1),[h,y]=o.useState(!1),[w,x]=o.useState(!1),S=o.useRef(null),[C,L]=o.useState(""),D=jb(e),E=o.useSyncExternalStore(o.useCallback(g=>(D.listeners.add(g),()=>{D.listeners.delete(g)}),[D]),()=>D.value,()=>D.value),N=o.useCallback(g=>{D.value={...D.value,...g};for(let f of D.listeners)f()},[D]),$=E.title,j=g=>N({title:g}),H=()=>N({error:d("todo.error.saveDraft")});o.useEffect(()=>{D.revision||D.loadingRevision||(D.loadingRevision=b.documents.read({pluginId:"todo",sourceId:"tasks",itemId:e}).then(g=>{g&&!D.revision&&(D.revision={expectedRevision:g.revision,realmGeneration:g.realmGeneration})}).catch(()=>{N({error:d("todo.error.saveDraft")})}).finally(()=>{D.loadingRevision=void 0}))},[D,e,N]);let F=async g=>(D.revision||await D.loadingRevision,D.revision?t.patchTodo(e,g,D.revision):!1),B=pd(async g=>{let f=g.trim()?await F({title:g}):!0;return f&&D.value.title===g&&N({title:null,error:""}),f},500,H),M=pd(async g=>{let f=await F({note:g});return f&&D.value.note===g&&N({note:null,error:""}),f},500,H),v=pd(async g=>{let f=JSON.parse(g),k=await F({tags:f});return k&&JSON.stringify(D.value.tags)===g&&N({tags:null,error:""}),k},0,H);if(o.useEffect(()=>{!s&&!t.loading&&r()},[s,t.loading,r]),!s)return null;let A=g=>{F(g).then(f=>{f||H()})},I=g=>{N({tags:g}),v(JSON.stringify(g))},P=g=>A({attachments:g.length?g:void 0}),K=g=>A({urls:g.length?g:void 0}),U=Le(l);S.current||(S.current=structuredClone(s));let q=()=>{let g=S.current;g&&(B(g.title),M(g.note),A({tags:g.tags,status:g.status,completed:g.completed,priority:g.priority,dueDate:g.dueDate,endDate:g.endDate,startTime:g.startTime,endTime:g.endTime,group:g.group,location:g.location,flagged:g.flagged,attachments:g.attachments,urls:g.urls,filePath:g.filePath})),N({title:null,note:null,tags:null,error:""}),r()},Y=ke(s),G=ae(),W=Bn(s,g=>ze(g,G,{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},b.ui.language(),b.getState().dateFormat)),z=(g,f,k,T=300)=>{b.ui.openPopover(k,{anchor:g,align:"start",gap:4},{className:"todo-cell-popover",ariaLabel:f,width:T})},O=(g,f,k,T,_,V="")=>o.createElement("button",{key:g,type:"button",className:`todo-sheet-chip${k?"":" is-empty"}${V?` ${V}`:""}`,"aria-label":k?`${T}: ${k}`:T,title:g==="place"&&s.location?s.location.name:void 0,onClick:Q=>_(Q.currentTarget)},f,o.createElement("span",null,k||T));return o.createElement(b.ui.Modal,{title:d("todo.edit.title"),size:"medium",bodyClassName:"todo-detail-body todo-sheet-body",onClose:r,footer:o.createElement("div",{className:"todo-detail-footer"},o.createElement("button",{type:"button",className:"todo-sheet-delete",onClick:()=>{r(),no(s,t.removeTodo).then(g=>{g||t.openDetail(s.id)})}},o.createElement(io,null),d("auto.f6fdbe48dc54")),o.createElement("button",{type:"button",className:"todo-sheet-cancel",onClick:q},d("auto.77dfd2135f4d")),o.createElement("button",{type:"button",className:"btn-primary",onClick:r},d("todo.edit.done")))},o.createElement("div",{className:"todo-sheet"},E.error&&o.createElement("p",{role:"alert"},E.error),o.createElement("div",{className:"todo-sheet-head"},o.createElement("button",{type:"button",className:"todo-sheet-status","data-status":Y,title:mt(Y),"aria-label":`${d("auto.bae7d5be7082")}: ${mt(Y)}`,onClick:g=>vn(g.currentTarget,s,f=>A(f))},o.createElement(we,{status:Y==="open"?null:Y,dotCls:Ae(Y).cls})),o.createElement("input",{className:"todo-sheet-title","data-modal-initial-focus":"true",value:$??s.title,"aria-label":d("auto.c5e8306a511f"),onChange:g=>{j(g.target.value),B(g.target.value)},onBlur:()=>{$===s.title&&j(null)},onKeyDown:g=>{g.key==="Enter"&&r()}}),o.createElement("button",{className:`todo-sheet-flag${s.flagged?" on":""}`,type:"button",onClick:()=>A({flagged:s.flagged?void 0:!0}),"aria-pressed":!!s.flagged,title:d("todo.flag"),"aria-label":d("todo.flag")},o.createElement(ve,null))),o.createElement("textarea",{className:"todo-sheet-notes",value:E.note??s.note,"aria-label":d("todo.edit.notes"),placeholder:d("todo.sheet.notesPlaceholder"),rows:3,onChange:g=>{let f=g.target.value;N({note:f}),M(f)}}),o.createElement("div",{className:"todo-sheet-chips"},O("status",o.createElement(we,{status:Y==="open"?null:Y,dotCls:Ae(Y).cls}),Y==="open"?"":mt(Y),d("auto.bae7d5be7082"),g=>vn(g,s,f=>A(f))),O("due",o.createElement(ht,null),W,d("todo.sheet.date"),g=>z(g,d("todo.edit.schedule"),()=>o.createElement(mi,{todo:s,onPatch:A}),280),s.dueDate&&qt(s)<G&&!s.completed?"is-overdue":""),O("group",o.createElement("span",{className:"todo-sheet-dot",style:s.group?{background:Se(De(s.group,l))}:void 0}),s.group??"",d("todo.edit.group"),g=>{b.ui.openMenu([{label:d("todo.chip.noGroup"),type:"radio",checked:!s.group,onSelect:()=>A({group:void 0})},...jt(U,l,f=>({label:f,type:"radio",checked:s.group===f,color:De(f,l),onSelect:()=>A({group:f})}))],{anchor:g,align:"start"})}),O("place",o.createElement(je,null),s.location?.name.split(",")[0].trim()??"",d("todo.sheet.place"),g=>z(g,d("todo.location"),()=>o.createElement(Vb,{todo:s,onPatch:A}),320)),O("priority",o.createElement(rt,{priority:s.priority}),s.priority==="normal"?"":Fe(s.priority),d("auto.886cbff9d9df"),g=>{b.ui.openMenu(tt.map(f=>({label:Fe(f.id),icon:o.createElement(rt,{priority:f.id}),type:"radio",checked:s.priority===f.id,onSelect:()=>A({priority:f.id})})),{anchor:g,align:"start"})})),o.createElement(ii,{value:E.tags??s.tags??[],onChange:I,bare:!0}),((s.attachments??[]).length>0||p)&&o.createElement("div",{className:"todo-sheet-section todo-sheet-attachments"},(s.attachments??[]).map(g=>o.createElement(si,{key:g,relPath:g,onRemove:()=>P((s.attachments??[]).filter(f=>f!==g))})),p&&o.createElement(ld,{placeholder:d("todo.file.searchAttachment"),onCancel:()=>c(!1),onPick:g=>{(s.attachments??[]).includes(g)||P([...s.attachments??[],g]),c(!1)}})),((s.urls??[]).length>0||u||s.filePath||h)&&o.createElement("div",{className:"todo-sheet-section"},s.filePath&&o.createElement("div",{className:"todo-detail-url-card"},o.createElement("button",{className:"todo-detail-url-open",type:"button",title:s.filePath,onClick:g=>b.workspace.openFile(s.filePath,void 0,{newTab:b.ui.hasModKey(g)})},o.createElement(_t,null),o.createElement("span",null,s.filePath.split("/").pop()),o.createElement("span",{className:"todo-sheet-muted"},d("todo.linkedFile"))),o.createElement("button",{className:"todo-detail-url-remove",type:"button",title:d("todo.sheet.unlinkFile"),"aria-label":d("todo.sheet.unlinkFile"),onClick:()=>A({filePath:void 0})},o.createElement(be,null))),h&&!s.filePath&&o.createElement(ld,{placeholder:d("todo.file.searchLinked"),onCancel:()=>y(!1),onPick:g=>{A({filePath:g}),y(!1)}}),(s.urls??[]).map(g=>o.createElement("div",{className:"todo-detail-url-card",key:g},o.createElement("button",{className:"todo-detail-url-open",type:"button",title:g,onClick:f=>{let k=Ht(g);k?b.workspace.openFile(k,void 0,{newTab:b.ui.hasModKey(f)}):b.files.openExternalUrl(g)}},o.createElement(Mt,null),o.createElement("span",null,md(g))),o.createElement("button",{className:"todo-detail-url-remove",type:"button",title:d("todo.removeUrl"),"aria-label":d("todo.removeUrlOf",{p0:g}),onClick:()=>K((s.urls??[]).filter(f=>f!==g))},o.createElement(be,null)))),u&&o.createElement(Ub,{className:"todo-detail-link-input todo-detail-url",value:C,onCommit:g=>{let f=ca(g);f&&!(s.urls??[]).includes(f)&&K([...s.urls??[],f]),L(""),m(!1)},placeholder:d("todo.urlPlaceholder"),ariaLabel:d("todo.url")})),w&&a.length>0&&o.createElement("ol",{className:"todo-activity-list todo-sheet-section"},[...a].reverse().map((g,f)=>o.createElement("li",{key:`${g.changedAt}:${f}`},o.createElement("span",null,mt(g.from)," \u2192 ",mt(g.to)),o.createElement("time",{dateTime:g.changedAt},new Date(g.changedAt).toLocaleString(b.ui.language()))))),o.createElement("div",{className:"todo-sheet-adds"},o.createElement("button",{className:"todo-detail-add",type:"button",onClick:()=>c(!0)},o.createElement(lo,null)," ",d("todo.sheet.attachment")),o.createElement("button",{className:"todo-detail-add",type:"button",onClick:()=>m(!0)},o.createElement(Mt,null)," ",d("todo.sheet.link")),!s.filePath&&o.createElement("button",{className:"todo-detail-add",type:"button",onClick:()=>y(!0)},o.createElement(_t,null)," ",d("todo.linkedFile")),a.length>0&&o.createElement("button",{className:"todo-detail-add todo-sheet-activity",type:"button","aria-expanded":w,onClick:()=>x(g=>!g)},d("todo.activity")," (",a.length,")"))))};function Vb({todo:e,onPatch:t}){let[r,n]=o.useState(e.location);return o.createElement("div",{className:"todo-cell-editor"},o.createElement(br,{value:r,autoFocus:!0,onChange:i=>{n(i),t({location:i})}}))}function md(e){try{let t=new URL(e),r=`${t.pathname==="/"?"":t.pathname}${t.search}${t.hash}`;return`${t.hostname.replace(/^www\./,"")}${r}`}catch{return e}}var Dr=({c:e})=>e.editingId?o.createElement(Kb,{key:e.editingId,todoId:e.editingId,c:e,close:e.closeDetail}):null;var gi="todo.task",Pp=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22ZM17.4571 9.45711L11 15.9142L6.79289 11.7071L8.20711 10.2929L11 13.0858L16.0429 8.04289L17.4571 9.45711Z"/></svg>')}`,co=256,fi=15,Lp=2,Op=19,Ip=180,Np=330;function Mp(){return b.runtime.getOrCreate("todo.taskMap",()=>({tiles:new Map,places:new Map}))}function Bb(e,t,r){let{tiles:n}=Mp(),i=`${e}/${t}/${r}`,s=n.get(i);return s||(s=b.backend.call("map.tile",{z:e,x:t,y:r}).then(a=>`data:image/png;base64,${a}`),s.catch(()=>{n.get(i)===s&&n.delete(i)}),n.set(i,s),n.size>160&&n.delete(n.keys().next().value)),s}function Hb(e){let{places:t}=Mp(),r=t.get(e);return r||(r=b.resources.search({query:e,kinds:["place"],limit:1}).then(n=>{let i=Number(n[0]?.metadata?.longitude),s=Number(n[0]?.metadata?.latitude);return Number.isFinite(i)&&Number.isFinite(s)?{lat:s,lng:i}:null},()=>null),t.set(e,r)),r}function fd({lat:e,lng:t},r){let n=co*2**r,i=Math.max(-85.0511,Math.min(85.0511,e))*Math.PI/180;return{x:(t+180)/360*n,y:(1-Math.log(Math.tan(i)+1/Math.cos(i))/Math.PI)/2*n}}function gd(e){let t=e.documentElement,r=t.style.colorScheme.trim()||t.getAttribute("data-theme")||"";return r==="dark"||r==="light"?r==="dark":e.defaultView?.matchMedia?.("(prefers-color-scheme: dark)").matches===!0}function Wb({z:e,x:t,y:r,style:n}){let[i,s]=o.useState("");return o.useEffect(()=>{let a=!0;return s(""),Bb(e,t,r).then(l=>{a&&s(l)},()=>{}),()=>{a=!1}},[e,t,r]),i?o.createElement("img",{className:"todo-task-map-tile",src:i,alt:"",draggable:!1,style:n}):null}function hd(e,t){let r=Math.max(Lp,Math.min(Op,e.zoom+t)),n=2**(r-e.zoom);return{zoom:r,x:e.x*n,y:e.y*n}}function qb({location:e,point:t}){let r=o.useRef(null),[n,i]=o.useState(()=>gd(document)),[s,a]=o.useState(()=>({zoom:fi,...fd(t,fi)}));o.useEffect(()=>a({zoom:fi,...fd(t,fi)}),[t.lat,t.lng]),o.useLayoutEffect(()=>{let w=r.current?.ownerDocument;if(!w)return;i(gd(w));let x=w.defaultView?.MutationObserver??MutationObserver,S=new x(()=>i(gd(w)));return S.observe(w.documentElement,{attributes:!0,attributeFilter:["style","data-theme"]}),()=>S.disconnect()},[]),o.useEffect(()=>{let w=r.current;if(!w)return;let x=0,S=C=>{if(!C.ctrlKey||(C.preventDefault(),x+=C.deltaY,Math.abs(x)<12))return;let L=x<0?1:-1;x=0,a(D=>hd(D,L))};return w.addEventListener("wheel",S,{passive:!1}),()=>w.removeEventListener("wheel",S)},[]);let l=o.useRef(null),[p,c]=o.useState(!1),u=co*2**s.zoom,m=2**s.zoom,h=fd(t,s.zoom),y=[];for(let w=Math.floor((s.y-Ip/2)/co);w<=Math.floor((s.y+Ip/2)/co);w++)if(!(w<0||w>=m))for(let x=Math.floor((s.x-Np)/co);x<=Math.floor((s.x+Np)/co);x++){let S=(x%m+m)%m;y.push(o.createElement(Wb,{key:`${s.zoom}/${x}/${w}`,z:s.zoom,x:S,y:w,style:{left:`calc(50% + ${Math.round(x*co-s.x)}px)`,top:`calc(50% + ${Math.round(w*co-s.y)}px)`}}))}return o.createElement("div",{ref:r,className:`todo-task-map${n?" is-dark":""}${p?" is-dragging":""}`,role:"group","aria-label":d("todo.task.mapOf",{p0:e.name}),onPointerDown:w=>{w.button!==0||w.target.closest("button")||(l.current={pointer:w.pointerId,x:w.clientX,y:w.clientY},w.currentTarget.setPointerCapture?.(w.pointerId),c(!0))},onPointerMove:w=>{let x=l.current;if(!x||x.pointer!==w.pointerId)return;let S=w.clientX-x.x,C=w.clientY-x.y;l.current={...x,x:w.clientX,y:w.clientY},a(L=>({...L,x:L.x-S,y:Math.max(0,Math.min(u,L.y-C))}))},onPointerUp:()=>{l.current=null,c(!1)},onPointerCancel:()=>{l.current=null,c(!1)}},y,o.createElement("span",{className:"todo-task-map-pin","aria-hidden":"true",style:{left:`calc(50% + ${Math.round(h.x-s.x)}px)`,top:`calc(50% + ${Math.round(h.y-s.y)}px)`}},o.createElement(je,null)),o.createElement("div",{className:"todo-task-map-zoom"},o.createElement("button",{type:"button",className:"todo-task-map-zoom-btn",disabled:s.zoom>=Op,title:d("todo.task.zoomIn"),"aria-label":d("todo.task.zoomIn"),onClick:()=>a(w=>hd(w,1))},o.createElement(gt,null)),o.createElement("button",{type:"button",className:"todo-task-map-zoom-btn",disabled:s.zoom<=Lp,title:d("todo.task.zoomOut"),"aria-label":d("todo.task.zoomOut"),onClick:()=>a(w=>hd(w,-1))},o.createElement(Ms,null))),o.createElement("span",{className:"todo-task-map-credit"},d("todo.task.mapCredit")))}function Yb({location:e}){let t=e.lat!==void 0&&e.lng!==void 0?{lat:e.lat,lng:e.lng}:null,[r,n]=o.useState(null);o.useEffect(()=>{if(n(null),t)return;let s=!0;return Hb(e.name).then(a=>{s&&n(a)}),()=>{s=!1}},[e.name,t?.lat,t?.lng]);let i=t??r;return o.createElement(o.Fragment,null,o.createElement("button",{type:"button",className:"todo-task-line todo-task-link",title:d("todo.openLocation"),"aria-label":d("todo.openLocationOf",{p0:e.name}),onClick:()=>Oo({...e,...i??{}})},o.createElement(je,null),o.createElement("span",null,e.name)),i&&o.createElement(qb,{location:e,point:i}))}function _p(){let e=hi("main_workspace"),t=o.useSyncExternalStore(wt,he,he),r=o.useSyncExternalStore(qe,Zt,Zt),n=it();ft();let{dateFormat:i}=at("dateFormat"),s=e?t.find(C=>C.id===e)??r.find(C=>C.id===e):void 0;if(!s)return o.createElement("div",{className:"right-sidebar-empty"},o.createElement("p",null,d("todo.task.empty")));let a=ke(s),l=s.dueDate?ze(s.dueDate,ae(new Date),{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},b.ui.language(),i):"",p=s.dueDate?Ne(s.dueDate,i):"",c=Ee(s),u=[s.startTime,s.endTime].filter(Boolean).join(" \u2013 "),m=c?ze(c,ae(new Date),{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},b.ui.language(),i):"",h=c?Ne(c,i):"",y=c?`${[l,l!==p?p:"",s.startTime].filter(Boolean).join(" \xB7 ")} \u2192 ${[m,m!==h?h:"",s.endTime].filter(Boolean).join(" \xB7 ")}`:[l,l!==p?p:"",u].filter(Boolean).join(" \xB7 "),w=!!s.dueDate&&!s.completed&&qt(s)<ae(new Date),x=s.remindAt&&!s.reminderFiredAt?s.remindAt.slice(11,16):"",S=[s.filePath,...s.attachments??[]].filter(C=>!!C);return o.createElement("div",{className:"todo-properties-frame","data-plugin-widget-layout":"fill"},o.createElement(b.ui.ScrollPanel,{fill:!0},o.createElement("div",{className:"right-panel-body todo-task-card","data-todo-id":s.id},o.createElement("h2",{className:`todo-task-title${Oe().strikethrough[a]?" is-struck":""}`},s.title),y&&o.createElement("div",{className:`todo-task-line${w?" is-overdue":""}`},o.createElement(Cs,null),o.createElement("span",null,y)),x&&o.createElement("div",{className:"todo-task-line",title:d("todo.reminderSet")},o.createElement(Es,null),o.createElement("span",null,x)),s.note?.trim()&&o.createElement("p",{className:"todo-task-note"},s.note.trim()),s.source&&o.createElement("button",{type:"button",className:"todo-task-line todo-task-link",title:d("todo.sources.open",{p0:s.source.name}),onClick:C=>{Jt(s.id,b.ui.hasModKey(C)?{newTab:!0}:void 0)}},o.createElement(bt,{icon:s.source.icon}),o.createElement("span",null,d("todo.sources.open",{p0:s.source.name}))),o.createElement("div",{className:"todo-task-facts"},o.createElement(ni,{status:a}),s.priority!=="normal"&&o.createElement("span",{className:"todo-task-fact"},o.createElement(rt,{priority:s.priority}),Fe(s.priority)),s.flagged&&o.createElement("span",{className:"todo-task-fact todo-task-flag",role:"img",title:d("todo.flagged"),"aria-label":d("todo.flagged")},o.createElement(ve,null)),s.group&&o.createElement(kr,{name:s.group,groups:n})),s.location&&o.createElement(Yb,{location:s.location}),!!s.tags?.length&&o.createElement("div",{className:"todo-task-tags"},s.tags.map(C=>o.createElement("span",{key:C,className:"todo-task-tag"},"#",C))),(s.urls??[]).map(C=>o.createElement("button",{key:C,type:"button",className:"todo-task-line todo-task-link",title:C,onClick:L=>{let D=Ht(C);D?b.workspace.openFile(D,void 0,{newTab:b.ui.hasModKey(L)}):b.files.openExternalUrl(C)}},o.createElement(Mt,null),o.createElement("span",null,md(C)))),S.map(C=>o.createElement(si,{key:C,relPath:C})))))}var bd={type:"object",properties:{v:{type:"literal",value:1},view:{type:"string"},showCompleted:{type:"boolean"},statusFilter:{type:"union",anyOf:[{type:"union",anyOf:[{type:"literal",value:"all"}]},{type:"array",items:{type:"string"},maxItems:512}]},search:{type:"string"},sort:{type:"object",properties:{field:{type:"union",anyOf:[{type:"literal",value:"auto"},{type:"literal",value:"due"},{type:"literal",value:"priority"},{type:"literal",value:"flagged"},{type:"literal",value:"updated"},{type:"literal",value:"created"},{type:"literal",value:"name"}]},dir:{type:"union",anyOf:[{type:"literal",value:"asc"},{type:"literal",value:"desc"}]}},required:["field","dir"],additionalProperties:!1},todoId:{type:"string"}},required:["v","view","showCompleted","statusFilter","search","sort"],additionalProperties:!1};function Xb(){return["completed",...Eo().filter(t=>t!=="completed")].map(t=>Ae(t))}function Ct(){return b.runtime.getOrCreate("todo.surfaces",()=>({actions:null,selected:new Map,listeners:new Set}))}function zp(){for(let e of Ct().listeners)e()}function yd(e,t=""){let r=Ct();!e&&r.actionsOwner!==void 0&&r.actionsOwner!==t||(r.actions=e,r.actionsOwner=e?t:void 0,zp())}function _o(e,t){(Ct().selected.get(t)??null)!==e&&(e?Ct().selected.set(t,e):Ct().selected.delete(t),zp())}function hi(e){let t=o.useCallback(n=>{let i=Ct().listeners;return i.add(n),()=>{i.delete(n)}},[]),r=()=>Ct().selected.get(e)??null;return o.useSyncExternalStore(t,r,r)}function Zb(e,t){let r=e==="main_workspace"?Mo(t):null,n=Js(r??void 0),i=Ct().selected.get(e),s=he().find(a=>a.id===i)??nt(i);return{title:d("manifest.name"),view:n,actions:Ct().actions??[],...s?{item:{id:s.id,title:s.title,state:{...n,todoId:s.id}}}:{},...r?{}:{navigation:{...Ys(),goBack:()=>xr(-1),goForward:()=>xr(1)}}}}function Jb(e){let t=Ct().listeners;t.add(e);let r=wt(e),n=qe(e),i=gn(e),s=b.settings.subscribe(e);return()=>{t.delete(e),r(),n(),i(),s()}}async function Qb(e,t,r=!1,n){if(typeof e.todoId=="string"&&!nt(e.todoId)&&!await We(e.todoId))throw new Error("The bookmarked task no longer exists.");if(!Qs(e,t==="main_workspace"&&Mo(n)!==null))throw new Error("Unsupported To-Do bookmark.");_o(typeof e.todoId=="string"?e.todoId:null,t),!r&&typeof e.todoId=="string"&&Ge().request(e.todoId,"focus")}function ey({label:e,color:t,todos:r,sub:n}){let[i,s]=o.useState(!1);return o.createElement("section",{className:`todo-status-group${n?" todo-status-subgroup":""}${i?" expanded":""}`},o.createElement("button",{className:"todo-status-group-header",type:"button","aria-expanded":i,onClick:()=>s(a=>!a)},o.createElement("span",{className:"todo-status-group-name"},o.createElement("span",{className:"props-info-dot",style:{background:t}}),e),o.createElement("span",{className:"todo-status-group-meta"},o.createElement("span",null,r.length),o.createElement(Lo,null))),i&&o.createElement("div",{className:"todo-group-status-breakdown"},Xb().map(a=>o.createElement("div",{className:"todo-group-status-row",key:a.id},o.createElement("span",null,a.label),o.createElement("span",null,r.filter(l=>ke(l)===a.id).length)))))}function ty(){let e=o.useSyncExternalStore(wt,he,he),t=it();return o.createElement("div",{className:"todo-properties-frame","data-plugin-widget-layout":"fill"},o.createElement(b.ui.ScrollPanel,{fill:!0},o.createElement("div",{className:"right-panel-body props-info todo-groups-properties"},o.createElement("div",{className:"todo-status-groups"},[...Le(t),...e.some(r=>!r.group)?[null]:[]].map(r=>{let n=e.filter(s=>r===null?!s.group:Nt(r).has(ee(s.group??""))),i=r??d("todo.chip.noGroup");return o.createElement(ey,{key:r??"ungrouped",label:i,sub:r!==null&&es(r,t),color:r?Se(De(r,t)):"var(--text-tertiary)",todos:n})})))))}async function Gp({subject:e}){let t=e?.item?.id?nt(e.item.id)??await We(e.item.id):null;return t?Object.entries(t).map(([r,n])=>({id:r,label:d(`todo.field.${r}`),value:n??null,readOnly:!0})):[]}function Rp(e){let r=["main_workspace","left_sidebar","right_sidebar"].map(n=>Wi(e,{id:`todo.${n}`,surface:n,getSnapshot:i=>Zb(n,i),subscribe:Jb,restore:(i,s,a)=>Qb(i,n,a?.background,s)},{stateSchema:bd,itemStateSchema:{...bd,required:[...bd.required,"todoId"]},description:(i,s)=>typeof i.view.path=="string"&&i.view.path?i.view.path:d(s?"bookmark.item":"bookmark.view")}));return r.push(e.interop.extensions.provide(Nn,{id:gi,label:"Task",labelKey:"todo.task.tab",icon:Pp,pluginSurfaces:["main_workspace"],inspect:Gp,render:()=>o.createElement(_p,null)})),r.push(e.interop.extensions.provide(Nn,{id:"todo.properties",label:"Groups",labelKey:"todo.view.myLists",icon:"group",pluginSurfaces:["main_workspace"],inspect:Gp,render:()=>o.createElement(ty,null)})),r.push(pp()),()=>r.forEach(n=>n())}function Fp(e,t,r){let n=new Date().toISOString();return{id:bo("todo"),title:e.trim(),completed:!1,priority:"normal",dueDate:"",note:"",tags:[],filePath:t,group:r?.trim()||void 0,createdAt:n,updatedAt:n}}function $p(e){let t=e.split("/"),r=t[t.length-1]??"";return r.replace(/\.[^.]+$/,"")||r}function Ar(e,t,r="main_workspace"){let n=o.useRef(ye()).current,[i,s]=o.useState(he()),a=o.useSyncExternalStore(qe,Zt,Zt),l=o.useMemo(()=>a.length?[...i,...a]:i,[i,a]),[p,c]=o.useState(null),[u,m]=o.useState(null),[h,y]=o.useState(null),w=o.useRef(h);w.current=h;let[x,S]=o.useState(!0),[C,L]=o.useState(0),[D,E]=o.useState(!1),{pendingIds:N,isPending:$,setPending:j}=dp(),H=o.useRef(!1),F=o.useRef(0),B=o.useRef({sortField:e,sortDir:t});B.current={sortField:e,sortDir:t};let M=o.useRef([]),v=o.useMemo(()=>{let z=new Map(l.map(f=>[f.id,f])),O=new Set(M.current),g=[];for(let f of M.current){let k=z.get(f);k&&g.push(k)}for(let f of l)O.has(f.id)||g.push(f);return g},[l,C]),A=o.useCallback(z=>{let O=++F.current;z&&S(!0),et(n).then(g=>{if(n.assertActive(),O===F.current){if(z){let{sortField:f,sortDir:k}=B.current;M.current=lr(g,f,k).map(T=>T.id)}else{let f=new Set(g.map(ie=>ie.id)),k=M.current.filter(ie=>f.has(ie)),T=new Set(k),{sortField:_,sortDir:V}=B.current,Q=lr(g.filter(ie=>!T.has(ie.id)),_,V).map(ie=>ie.id);M.current=[...Q,...k]}Ut(g),S(!1)}}).catch(()=>{O===F.current&&S(!1)})},[n]);o.useEffect(()=>(A(!0),()=>{F.current++}),[A]),o.useEffect(()=>Xt(()=>A(!1)),[A]);let I=o.useRef(!0);o.useEffect(()=>{if(I.current){I.current=!1;return}M.current=lr(he(),e,t).map(z=>z.id),L(z=>z+1)},[e,t]),o.useEffect(()=>wt(z=>s(z)),[]);let P=o.useCallback(()=>c(null),[]),K=o.useCallback(z=>{if(Pe(z)){Jt(z);return}_o(z,r),y(z)},[r]),U=o.useCallback(()=>y(null),[]),q=o.useCallback(async(z,O,g)=>{let f=!g?.background;if(f&&H.current)return null;let k=z.trim();if(!k)return null;let T={...Fp(k,O),...g?.patch};f&&(H.current=!0,E(!0)),M.current=[T.id,...M.current],Ut([T,...he()]),c(T.id);let _=()=>{M.current=M.current.filter(V=>V!==T.id),Ut(he().filter(V=>V.id!==T.id)),c(V=>V===T.id?null:V)};try{let V=await ys(T);return V||_(),V?T:null}catch{return _(),null}finally{f&&(H.current=!1,E(!1))}},[]),Y=o.useCallback(async(z,O,g)=>{if($(z))return!1;if(Pe(z)){let T=nt(z),_=Object.keys(O).filter(V=>V!=="status"&&V!=="updatedAt");if(!T?.source?.completable||_.length!==1||_[0]!=="completed"||typeof O.completed!="boolean")return!1;j(z,!0);try{return await Qn(z,O.completed)}finally{j(z,!1)}}let f=he().find(T=>T.id===z);if(!f)return!1;let k=So(Vn(f,{...f,...O,updatedAt:new Date().toISOString()}));j(z,!0),Ut(he().map(T=>T.id===z?k:T));try{return await Po(z,k,f.updatedAt,g)?!0:(Ut(he().map(_=>_.id===z?f:_)),!1)}catch{return Ut(he().map(T=>T.id===z?f:T)),!1}finally{j(z,!1)}},[$,j]),G=o.useCallback(async z=>{if($(z)||Pe(z))return;let O=he().find(f=>f.id===z);if(!O)return;j(z,!0),M.current=M.current.filter(f=>f!==z),Ut(he().filter(f=>f.id!==z)),c(f=>f===z?null:f),w.current===z&&y(null);let g=()=>{M.current.includes(z)||M.current.push(z),he().some(f=>f.id===z)||Ut([...he(),O])};try{await ws(z)||g()}catch{g()}finally{j(z,!1)}},[$,j]),W=o.useMemo(()=>({patchTodo:Y,removeTodo:G,openDetail:K,setMenuId:m}),[Y,G,K]);return o.useMemo(()=>({todos:l,loading:x,ordered:v,lastCreatedId:p,clearLastCreated:P,menuId:u,setMenuId:m,editingId:h,openDetail:K,closeDetail:U,pendingIds:N,creating:D,create:q,patchTodo:Y,removeTodo:G,actions:W}),[l,x,v,p,P,u,h,K,U,N,D,q,Y,G,W])}function oy(e){for(let t=e;t;t=t.parentElement)if(/(auto|scroll)/.test(getComputedStyle(t).overflowY)&&(!t.clientHeight||t.scrollHeight>t.clientHeight+1))return t;return e.ownerDocument.scrollingElement??e}function ry(e,t,r=320){let n=t.top-r,i=t.top+t.height+r,s=0,a=e.length;for(;s<a;){let p=s+a>>>1;e[p].start+e[p].height<n?s=p+1:a=p}let l=s;for(a=e.length;s<a;){let p=s+a>>>1;e[p].start<=i?s=p+1:a=p}return[l,s]}function bi(e,t){let{ids:r,estimate:n,pinned:i=[],layoutKey:s}=t,a=t.enabled??r.length>80,l=e.useRef(null),p=e.useRef(new Map),[c,u]=e.useReducer(I=>I+1,0),[m,h]=e.useState({top:0,height:600}),[y,w]=e.useState(null),[x,S]=e.useState(null),C=e.useRef(null),L=e.useRef(null),D=e.useRef(null),E=e.useMemo(()=>{let I=0;return r.map((P,K)=>{let U=p.current.get(P)??(typeof n=="number"?n:n(P,K)),q={id:P,height:U,start:I};return I+=U,q})},[r,n,c]),N=E.length?E[E.length-1].start+E[E.length-1].height:0,$=e.useRef({rows:E,viewport:m});$.current={rows:E,viewport:m};let j=e.useCallback(()=>{let I=l.current,P=C.current;if(!I||!P)return;let K=I.getBoundingClientRect(),U=P.getBoundingClientRect(),q=P.clientHeight||U.height||600,Y=P===I?P.scrollTop:U.top-K.top;h(G=>G.top===Y&&G.height===q?G:{top:Y,height:q})},[]),H=e.useCallback(()=>{L.current===null&&(L.current=(D.current??window).requestAnimationFrame(()=>{L.current=null,j()}))},[j]);e.useLayoutEffect(()=>{let I=l.current;if(!I||!a)return;let P=oy(I);C.current=P;let K=I.ownerDocument.defaultView??window;D.current=K;let U=I.style.overflowAnchor;I.style.overflowAnchor="none";let q=!0,Y=()=>{if(!q)return;let O=I.ownerDocument.activeElement,g=O instanceof HTMLElement?O:null;for(;g&&g.parentElement!==I;)g=g.parentElement;w(g?.dataset.visibleKey??null)},G=()=>{queueMicrotask(Y)};P.addEventListener("scroll",H,{passive:!0}),K.addEventListener("resize",H),I.addEventListener("focusin",Y),I.addEventListener("focusout",G);let W=I.clientWidth,z=typeof ResizeObserver>"u"?void 0:new ResizeObserver(()=>{I.clientWidth!==W&&(W=I.clientWidth,p.current.clear(),u()),H()});return z?.observe(P),P!==I&&z?.observe(I),j(),()=>{q=!1,I.style.overflowAnchor==="none"&&(I.style.overflowAnchor=U),P.removeEventListener("scroll",H),K.removeEventListener("resize",H),I.removeEventListener("focusin",Y),I.removeEventListener("focusout",G),z?.disconnect(),L.current!==null&&K.cancelAnimationFrame(L.current),L.current=null,C.current=null,D.current=null}},[a,j,H]),e.useLayoutEffect(()=>{let I=new Set(r);for(let P of p.current.keys())I.has(P)||p.current.delete(P);j()},[r,j]),e.useLayoutEffect(()=>{p.current.clear(),u()},[s]),e.useLayoutEffect(()=>{let I=l.current;if(!I||!a)return;let P=q=>{let Y=0,G=!1,{rows:W,viewport:z}=$.current,O=new Map(W.map(g=>[g.id,g]));for(let g of q){let f=g.dataset.visibleKey,k=f?O.get(f):void 0,T=g.getBoundingClientRect().height;!f||!k||T<=0||Math.abs(T-k.height)<.5||(p.current.set(f,T),k.start+k.height<=z.top&&(Y+=T-k.height),G=!0)}if(G){let g=C.current,f=I.closest('[data-visible-sections="true"]'),k=I;for(;k&&k.parentElement!==f;)k=k.parentElement;let T=f&&f!==I&&k&&g&&k.getBoundingClientRect().bottom<=g.getBoundingClientRect().top;Y&&g&&!T&&(g.scrollTop+=Y),u(),H()}},K=Array.from(I.children).filter(q=>q.hasAttribute("data-visible-key")),U=typeof ResizeObserver>"u"?void 0:new ResizeObserver(q=>P(q.map(Y=>Y.target)));return K.forEach(q=>U?.observe(q)),P(K),()=>U?.disconnect()}),e.useLayoutEffect(()=>{if(!x)return;let I=Array.from(l.current?.children??[]).find(P=>P.dataset.visibleKey===x.id);I&&(I.scrollIntoView?.({block:"nearest"}),x.selector&&(I.matches(x.selector)?I:I.querySelector(x.selector))?.focus(),j(),S(null))},[x,E,j]);let F=e.useCallback((I,P)=>{S({id:I,selector:P})},[]),[B,M]=a?ry(E,m):[0,E.length],v=new Set;for(let I=B;I<M;I++)v.add(I);let A=new Set([...i,y,x?.id].filter(Boolean));return A.size&&E.forEach((I,P)=>{A.has(I.id)&&v.add(P)}),{ref:l,show:F,render(I){let P=[],K=0;for(let U of[...v].sort((q,Y)=>q-Y)){let q=E[U];q.start>K&&P.push(e.createElement("div",{key:`space:${q.id}`,"aria-hidden":!0,style:{height:q.start-K,flex:"0 0 auto",pointerEvents:"none"}})),P.push(e.createElement(e.Fragment,{key:q.id},I(U))),K=q.start+q.height}return N>K&&P.push(e.createElement("div",{key:"space:end","aria-hidden":!0,style:{height:N-K,flex:"0 0 auto",pointerEvents:"none"}})),P}}}function Up(e){return b.markdown.render(e,{inline:!0})}var ny=2;function yi(){let e=ae(new Date),t=b.getState().dateFormat,r=b.ui.language(),n=Oe(),i=bu(),s=JSON.stringify(Do());return o.useMemo(()=>({today:e,dateFormat:t,language:r,statuses:n,icons:i,groupColors:s}),[e,t,r,n,i,s])}function wd(e){let t=new WeakMap;return r=>{let n=t.get(o)??o.memo(e);return t.set(o,n),o.createElement(n,r)}}function wi(e){let t=o.useRef(null);if(t.current?.value===e)return t.current.value;let r=JSON.stringify(e);return t.current?.json!==r&&(t.current={value:e,json:r}),t.current.value}var sy=500;function Kp(){return b.runtime.getOrCreate("todo.titleHtml",()=>({html:new Map,pending:new Map}))}function jp(e){let t=Kp().html,r=t.get(e);if(r!==void 0)return t.delete(e),t.set(e,r),r}function iy(e){let t=Kp(),r=t.pending.get(e);return r||(r=Up(e).then(n=>(t.html.set(e,n),t.html.size>sy&&t.html.delete(t.html.keys().next().value),n)).finally(()=>{t.pending.delete(e)}),t.pending.set(e,r)),r}function vd(e){let[t,r]=o.useState(()=>jp(e)??"");return o.useEffect(()=>{let n=jp(e);if(n!==void 0){r(n);return}let i=!0;return r(""),iy(e).then(s=>{i&&r(s)}).catch(()=>{i&&r("")}),()=>{i=!1}},[e]),t}function xd(e,t,r){let n=ke(e),i=e.source,s=!!i&&!i.completable,a=o.useRef(null),l=o.useRef(null),p=o.useRef(!1),c=o.useCallback(()=>{l.current!=null&&(window.clearTimeout(l.current),l.current=null)},[]);return o.useEffect(()=>c,[c]),{check:o.createElement("span",{className:"todo-check-wrap"},o.createElement("input",{ref:a,className:"todo-check","data-status":n,type:"checkbox",checked:n==="completed","aria-disabled":t||s||void 0,disabled:s,onPointerDown:()=>{t||i||(p.current=!1,c(),l.current=window.setTimeout(()=>{p.current=!0;let m=a.current;m&&b.ui.openMenu(Pt().map(h=>({label:h.label,icon:o.createElement(we,{status:h.status,dotCls:h.cls,color:h.color}),type:"radio",checked:h.status===null?n==="open":h.status===n,enabled:!t,onSelect:()=>r(e.id,Ie(h.status))})),{anchor:m})},450))},onPointerUp:c,onPointerLeave:c,onClick:m=>{p.current&&m.preventDefault()},onKeyDown:()=>{p.current=!1},onChange:m=>{if(p.current){p.current=!1;return}r(e.id,i?{completed:m.target.checked}:Ie(m.target.checked?"completed":null))},"aria-label":d("auto.13816aca9c25",{p0:e.title})}),n!=="open"&&n!=="completed"&&o.createElement("span",{className:"todo-check-glyph"},o.createElement(we,{status:n,dotCls:Ae(n).cls}))),cancelHold:c}}var Vp=wd(function({todo:t,groups:r,compact:n,actions:i,pending:s,env:a,hideDate:l=!1,onMoveFocus:p}){let c=o.useRef(null);o.useEffect(()=>()=>{c.current&&clearTimeout(c.current)},[]);let u=vd(t.title),m=(g,f)=>b.workspace.openFile(g,void 0,{newTab:f}),h=tt.find(g=>g.id===t.priority)??tt[0],y=Le(r),w=ke(t),x=[t.filePath,...t.attachments??[]].filter(g=>!!g),[S,C]=o.useState(!1),L=S?x:x.slice(0,ny),D=x.length-L.length,E=t.urls?.length??0,N=n&&x.length>0,$=!!t.remindAt&&!t.reminderFiredAt,j=!!t.status&&t.status!=="open"&&!Ae(t.status,a.statuses).done,H=t.tags?.length??0,F=a.today,B=t.dueDate&&!l?ze(t.dueDate,F,{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},a.language,a.dateFormat):"",M=t.dueDate?Ne(t.dueDate,a.dateFormat):"",v=!!t.dueDate&&!t.completed&&qt(t)<F,I=Ee(t)?Bn(t,g=>ze(g,F,{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},a.language,a.dateFormat),!1):"",P=!!(B||t.startTime||$||t.group),K=!!(j||t.priority!=="normal"||t.location||E>0||N),U=o.useRef(null);o.useEffect(()=>U.current?Mn(t.id,U.current):void 0,[t.id]);let{check:q,cancelHold:Y}=xd(t,s,i.patchTodo),G=()=>{ti(t)||i.openDetail(t.id)},W=!!t.source,z=g=>i.patchTodo(t.id,g),O=o.useMemo(()=>({reschedule:g=>{i.patchTodo(t.id,{dueDate:g})},pickDate:g=>{b.ui.pickDateTime({mode:"date",value:t.dueDate?.slice(0,10)??"",ariaLabel:d("todo.swipe.date")},{anchor:g}).then(f=>{f!==null&&i.patchTodo(t.id,{dueDate:f})})},setStatus:g=>vn(g,t,z),toggleFlag:()=>{i.patchTodo(t.id,{flagged:!t.flagged})},openDetails:()=>i.openDetail(t.id),remove:()=>{no(t,i.removeTodo)}}),[t,i]);return o.createElement(Ap,{todo:t,disabled:s||W,actions:O,onEngage:Y},o.createElement("article",{ref:U,className:`todo-row todo-row-navigable${t.completed?" completed":""}${n?" compact":""}${t.flagged?" flagged":""}`,"data-todo-id":t.id,"data-status":w,tabIndex:0,onContextMenu:g=>ui(g,{todo:t,groupNames:y,setOpenId:i.setMenuId,onEdit:()=>i.openDetail(t.id),onPatch:z,onRequestDelete:()=>no(t,i.removeTodo),disabled:s}),onKeyDown:g=>{if(g.target===g.currentTarget){if(g.key==="ArrowDown"||g.key==="ArrowUp"){g.preventDefault(),p?.(t.id,g.key==="ArrowDown"?1:-1);return}if(g.key==="Escape"){g.currentTarget.blur();return}g.key==="Enter"&&(g.preventDefault(),i.openDetail(t.id))}},onClick:g=>{if(!g.target.closest('input, button, a, textarea, [contenteditable="true"], .cm-editor')&&!(g.detail>1)){if(W){i.openDetail(t.id);return}c.current&&clearTimeout(c.current),c.current=setTimeout(()=>{c.current=null,G()},220)}},onDoubleClick:g=>{c.current&&(clearTimeout(c.current),c.current=null),!(W||g.target.closest('input, button, a, textarea, [contenteditable="true"], .cm-editor'))&&i.openDetail(t.id)}},q,o.createElement("div",{className:"todo-row-main"},o.createElement("h4",null,h.symbol&&o.createElement("span",{className:`todo-priority-inline todo-priority-${t.priority}`},h.symbol," "),u?o.createElement("span",{className:"todo-title-md",dangerouslySetInnerHTML:{__html:u}}):o.createElement("span",{className:"todo-title-md"},t.title)),!n&&t.note.trim()&&o.createElement("div",{className:"todo-notes is-plain"},t.note),(P||K||!n&&H>0)&&o.createElement("div",{className:"todo-view-meta"},P&&o.createElement("div",{className:"todo-meta-line todo-meta-when"},o.createElement("span",{className:"todo-meta-cluster"},B&&o.createElement("button",{className:`todo-date${v?" is-overdue":""}`,type:"button",title:d("todo.openInCalendar",{p0:M||B}),onClick:g=>{g.stopPropagation(),G()}},o.createElement("span",{className:"todo-meta-icon"},o.createElement(ht,null)),o.createElement("span",{className:"todo-date-day"},B),M&&M!==B&&o.createElement("span",{className:"todo-date-full"},M)),(t.startTime||I)&&o.createElement("span",{className:"todo-clock-text"},!B&&o.createElement("span",{className:"todo-meta-icon"},o.createElement(Cs,null)),I||`${t.startTime}${t.endTime?`\u2013${t.endTime}`:""}`),$&&o.createElement("span",{className:"todo-meta-glyph",title:d("todo.reminderSet")},o.createElement(Es,null),t.remindAt.slice(11,16))),t.group&&o.createElement("span",{className:"todo-group-text",title:t.group,style:{color:Se(De(t.group,r))}},o.createElement("span",{className:"todo-group-dot","aria-hidden":"true"}),o.createElement("span",{className:"todo-meta-ellipsis"},t.group))),K&&o.createElement("div",{className:"todo-meta-line todo-meta-details"},j&&o.createElement(ni,{status:t.status}),t.priority!=="normal"&&o.createElement("span",{className:`todo-priority-text todo-priority-${t.priority}`},o.createElement("span",{className:"todo-meta-icon"},o.createElement(ao,null)),Tc(t.priority)),t.location&&o.createElement("button",{className:"todo-location-meta",type:"button",title:d("todo.openLocationOf",{p0:t.location.name}),onClick:g=>{g.stopPropagation(),Oo(t.location)}},o.createElement("span",{className:"todo-meta-icon"},o.createElement(je,null)),o.createElement("span",{className:"todo-meta-ellipsis"},t.location.name)),N&&o.createElement("span",{className:"todo-attach-count",title:d("todo.attachments")},o.createElement("span",{className:"todo-meta-icon"},o.createElement(lo,null)),x.length),E>0&&o.createElement("span",{className:"todo-meta-glyph",title:d("todo.url")},o.createElement(Mt,null),E>1&&E)),!n&&H>0&&o.createElement("div",{className:"todo-meta-line todo-meta-tags"},t.tags.slice(0,3).map(g=>o.createElement("button",{key:g,className:"todo-tag-text",type:"button",onClick:f=>{f.stopPropagation(),Xs(`#${g}`)}},"#",g)),H>3&&o.createElement("span",{className:"todo-tag-more",title:t.tags.slice(3).map(g=>`#${g}`).join(" ")},"+",H-3)))),o.createElement("div",{className:"todo-row-actions"},t.flagged&&o.createElement("span",{className:"todo-flag-mark",title:d("todo.flagged")},o.createElement(ve,null)),o.createElement(bp,{todo:t,groupNames:y,setOpenId:i.setMenuId,onEdit:()=>i.openDetail(t.id),onPatch:z,onRequestDelete:()=>no(t,i.removeTodo),disabled:s})),!n&&x.length>0&&o.createElement("div",{className:"todo-file-list","aria-label":d("auto.c509ffcf5b5c")},L.map(g=>o.createElement("button",{key:g,className:"todo-file-card",title:g,onClick:f=>{f.stopPropagation(),m(g,b.ui.hasModKey(f))},type:"button"},o.createElement("span",{className:"todo-file-card-icon"},g===t.filePath?o.createElement(_t,null):o.createElement(lo,null)),o.createElement("span",{className:"todo-file-card-copy"},o.createElement("span",{className:"todo-file-card-name"},$p(g)),o.createElement("span",{className:"todo-file-card-kind"},dd(g))))),(D>0||S)&&o.createElement("button",{className:`todo-file-card todo-file-card-more${S?" open":""}`,title:S?d("todo.fewerFiles"):d("todo.moreFiles",{p0:D}),"aria-expanded":S,onClick:g=>{g.stopPropagation(),C(f=>!f)},type:"button"},o.createElement("span",{className:"todo-file-card-icon"},o.createElement(Lo,null)),o.createElement("span",{className:"todo-file-card-copy"},o.createElement("span",{className:"todo-file-card-name"},S?d("todo.fewerFiles"):d("todo.moreFiles",{p0:D})))))))});var Bp=({todos:e,groups:t,compact:r,hideDate:n=!1,c:i})=>{let s=Ge(),a=o.useSyncExternalStore(s.subscribe,s.get,s.get),l=o.useMemo(()=>e.map(w=>w.id),[e]),p=bi(o,{ids:l,estimate:r?52:84,enabled:e.length>80,layoutKey:r,pinned:[i.editingId,i.menuId,i.lastCreatedId,a?.todoId]}),c=p.show;o.useLayoutEffect(()=>{a&&l.includes(a.todoId)&&c(a.todoId)},[a,l,c]);let u=yi(),m=wi(t),h=o.useRef(e);h.current=e;let y=o.useCallback((w,x)=>{let S=h.current,C=S.findIndex(D=>D.id===w),L=S[Math.max(0,Math.min(S.length-1,C+x))];L&&c(L.id,".todo-row")},[c]);return o.createElement("div",{className:"todo-list-rows",ref:p.ref},p.render(w=>o.createElement(Vp,{key:e[w].id,todo:e[w],groups:m,compact:r,actions:i.actions,pending:i.pendingIds.has(e[w].id),env:u,hideDate:n,onMoveFocus:y})))};function Hp({sections:e,c:t,compact:r=!1,className:n,estimate:i,layoutKey:s,children:a}){let l=Ge(),p=o.useSyncExternalStore(l.subscribe,l.get,l.get),c=o.useMemo(()=>e.map(C=>C.key),[e]),[u,m]=o.useState(null),h=new Set([t.editingId,t.menuId,t.lastCreatedId,p?.todoId,u].filter(Boolean)),y=e.filter(C=>C.todos.some(L=>h.has(L.id))).map(C=>C.key),w=o.useCallback((C,L)=>i?.(e[L])??32+e[L].todos.length*(r?52:84),[e,r,i]),x=bi(o,{ids:c,estimate:w,pinned:y,layoutKey:s??r}),S=x.show;return o.useLayoutEffect(()=>{if(!p)return;let C=e.find(L=>L.todos.some(D=>D.id===p.todoId));C&&S(C.key)},[p,e,S]),o.createElement("div",{className:n,"data-visible-sections":e.length>80||void 0,ref:x.ref,onDragStartCapture:C=>m(C.target.closest("[data-todo-id]")?.dataset.todoId??null),onDragEndCapture:()=>m(null)},x.render(C=>o.cloneElement(a(e[C]),{"data-visible-key":c[C]})))}function ay(e,t,r,n,i){if(e==="none")return d("todo.breakdown.noDate");if(e==="monthly")return No(`${t}-01`).toLocaleDateString(i,{month:"long",year:"numeric"});if(e==="weekly"){let s=No(t),a=new Date(s.getFullYear(),s.getMonth(),s.getDate()+6);return d("todo.breakdown.weekLabel",{count:eu(s),p0:`${ps(t,i,n)} \u2013 ${ps(St(a),i,n)}`})}return t===pt(r,-1)?d("todo.due.yesterday"):t===r?d("todo.due.today"):t===pt(r,1)?d("todo.due.tomorrow"):ps(t,i,n)}function vi({todos:e,groups:t,compact:r,controller:n,mode:i,weekStart:s,timeline:a=!1}){let l=St(),{shortDateFormat:p}=at("shortDateFormat"),c=b.ui.language(),u=o.useMemo(()=>{if(!a)return Ka(e,i,Qr(s));let m=new Map(e.map(h=>[h,Ua(h)]));return Ka(ru(e,m),i,Qr(s),{dateOf:h=>ja(m.get(h))})},[i,a,e,s]);return o.createElement(Hp,{className:"todo-panel-date-sections",sections:u,c:n,compact:r},m=>o.createElement("section",{className:"todo-panel-date-section",key:`${m.kind}:${m.key}`},o.createElement("div",{className:"todo-panel-date-head"},ay(m.kind,m.key,l,p,c)),o.createElement(Bp,{todos:m.todos,groups:t,compact:r,c:n})))}function Wp(e){return e.kind==="groups"?{names:e.names,includeUngrouped:e.includeUngrouped===!0}:{names:[],includeUngrouped:e.kind==="nogroup"}}function qp(e){return e.names.length||e.includeUngrouped?{kind:"groups",names:e.names,includeUngrouped:e.includeUngrouped}:Te}function Yp(e,t){return e.some(r=>ee(r)===ee(t))?e.filter(r=>ee(r)!==ee(t)):[...e,t]}function dy(e,t){return e==="all"?t:e.filter(r=>t.includes(r))}function Ir(e,t,r){let n=dy(e,t);return r?n:n.filter(i=>!oo(i))}function ly(){let[e,t]=Rt(),[r]=$t(),i=ft().map(u=>u.id),s=Ir(e,i,r),a=i.filter(u=>!oo(u)),l=i.filter(u=>oo(u)),p=u=>u.length===s.length&&u.every(m=>s.includes(m)),c=[{id:"all",label:d("todo.chip.all"),title:d("todo.filters.quickAll"),active:s.length===i.length,select:()=>{Ft(!0),t("all")}},{id:"done",label:d("todo.status.completed"),title:d("todo.filters.quickDone"),active:p(l),select:()=>{Ft(!0),t(l)}},{id:"open",label:d("todo.status.todo"),title:d("todo.filters.quickOpen"),active:p(a),select:()=>{Ft(!1),t(a)}}];return o.createElement("div",{className:"todo-status-quick",role:"group","aria-label":d("todo.filters.statuses")},c.map(u=>o.createElement("button",{key:u.id,type:"button",className:`todo-status-quick-btn${u.active?" active":""}`,"aria-pressed":u.active,"aria-label":u.title,title:u.title,onClick:u.select},u.label)))}function Xp(){let[e,t]=Rt(),[r]=$t(),n=ft(),i=n.map(l=>l.id),s=Ir(e,i,r),a=l=>{let p=s.includes(l)?s.filter(c=>c!==l):i.filter(c=>s.includes(c)||c===l);p.length&&(Ft(p.some(c=>oo(c))),t(p.length===i.length?"all":p))};return o.createElement("div",{className:"todo-status-filter-menu"},o.createElement(ly,null),o.createElement("div",{className:"todo-filter-divider"}),n.map(l=>{let p=s.includes(l.id);return o.createElement("button",{type:"button",className:"todo-status-filter-option","aria-pressed":p,key:l.id,onClick:()=>a(l.id)},o.createElement("span",{className:"todo-status-filter-check","aria-hidden":"true"},p?"\u2713":""),o.createElement("span",{className:"todo-status-filter-glyph"},o.createElement(we,{status:l.id==="open"?null:l.id,dotCls:l.cls})),o.createElement("span",null,l.label))}))}function xi(e,t){let{view:r,showCompleted:n,today:i,statusFilter:s,priorities:a}=t,l=t.search.trim()?Jl(t.search):null,p=t.selectedDateRange?.start??t.selectedDate,c=t.selectedDateRange?.end??t.selectedDate;return e.filter(u=>{if(!Uu(u,r,n,i)||s!=="all"&&!ss(u,s)||a?.length&&!a.includes(u.priority)||l&&!l(u))return!1;if(!p||!c)return!0;let m=u.dueDate?.slice(0,10);return!!m&&m>=p&&m<=c})}function Zp({c:e,view:t,today:r,dateFormat:n,pageActive:i}){let[s,a]=o.useState(""),[l,p]=o.useState(""),[c,u]=o.useState(""),[m,h]=o.useState({}),[y,w]=o.useState(!1),[x,S]=o.useState(!0),[C,L]=o.useState(!1),[D,E]=o.useState(!1),{DateField:N,TimeField:$}=b.ui.settings,[j,H]=o.useState(!1),F=o.useRef(null),B=o.useRef(null),M=o.useRef(null),v=t.kind==="groups"&&t.names.length===1&&!t.includeUngrouped?t.names[0]:void 0,A=async()=>{if(e.creating)return;let G=fs(s,r),W=G.title;if(!W){P();return}let z=v;if(t.kind==="groups"&&t.names.length+(t.includeUngrouped?1:0)>1){let f=await b.ui.openMenu([...t.names.map((k,T)=>({id:`group:${T}`,label:k})),...t.includeUngrouped?[{id:"ungrouped",label:d("todo.chip.noGroup")}]:[]],{anchor:F.current??M.current,align:"start"});if(f===null)return;z=f.startsWith("group:")?t.names[Number(f.slice(6))]:void 0}E(!1);let O={note:l.trim(),tags:[...new Set([...m.tags??[],...c.split(/[\s,]+/).map(f=>f.replace(/^#+/,"")).filter(Boolean)])],priority:G.priority,...z?{group:z}:{}};t.kind==="smart"&&t.id==="flagged"&&(O.flagged=!0),Object.assign(O,{...m,tags:O.tags}),G.dueDate&&(O.dueDate=G.dueDate),await e.create(W,void 0,{patch:O})?(E(!1),a(""),p(""),u(""),h({}),w(!1),S(!0),L(!1),F.current?.focus()):E(!0)},I=()=>{H(!0),window.setTimeout(()=>F.current?.focus(),0)},P=()=>{a(""),H(!1),p(""),u(""),h({}),w(!1),S(!0),L(!1),E(!1)},K=Ge(),U=o.useSyncExternalStore(K.subscribe,K.get,K.get);o.useEffect(()=>{U?.mode==="create"&&(H(!0),K.clear())},[U,K]),o.useEffect(()=>{j&&!e.creating&&F.current?.focus()},[j,i,e.creating]),o.useLayoutEffect(()=>{B.current&&(B.current.style.height="auto",B.current.style.height=`${B.current.scrollHeight}px`)},[l,j]);let q=m.dueDate??"",Y=j&&o.createElement("form",{className:"todo-compose",onSubmit:G=>{G.preventDefault(),A()},onKeyDown:G=>{G.key==="Escape"&&!G.defaultPrevented&&!e.creating&&(G.preventDefault(),P())}},o.createElement("span",{className:"todo-compose-circle","aria-hidden":"true"}),o.createElement("input",{ref:F,className:"todo-compose-title",value:s,onChange:G=>a(G.target.value),placeholder:v?d("todo.newTodoIn",{p0:v}):d("auto.c274dabfd0fe"),"aria-label":d("auto.184c39d1837f"),disabled:e.creating}),o.createElement("textarea",{ref:B,className:"todo-compose-note",rows:1,value:l,onChange:G=>p(G.target.value),placeholder:d("todo.edit.notes"),"aria-label":d("todo.edit.notes"),disabled:e.creating}),o.createElement("div",{className:"todo-compose-tags"},(m.tags??[]).map(G=>o.createElement("span",{className:"todo-compose-token",key:G},o.createElement("span",null,"#",G),o.createElement("button",{type:"button","aria-label":d("todo.compose.removeTag",{tag:G}),disabled:e.creating,onClick:()=>h(W=>({...W,tags:W.tags?.filter(z=>z!==G)}))},o.createElement(be,null)))),o.createElement("input",{value:c,onChange:G=>{let W=G.target.value;if(!("isComposing"in G.nativeEvent&&G.nativeEvent.isComposing)&&/[\s,]/.test(W)){let z=W.split(/[\s,]+/),O=z.pop()??"";h(g=>({...g,tags:[...new Set([...g.tags??[],...z.map(f=>f.replace(/^#+/,"")).filter(Boolean)])]})),u(O)}else u(W)},onKeyDown:G=>{G.nativeEvent.isComposing||(G.key==="Enter"&&c.trim()&&(G.preventDefault(),h(W=>({...W,tags:[...new Set([...W.tags??[],c.trim().replace(/^#+/,"")].filter(Boolean))]})),u("")),G.key==="Backspace"&&!c&&h(W=>({...W,tags:W.tags?.slice(0,-1)})))},placeholder:d("todo.compose.addTags"),"aria-label":d("todo.edit.tags"),disabled:e.creating})),x&&o.createElement("div",{className:"todo-compose-schedule"},o.createElement(N,{className:"todo-compose-date-field",value:q,onChange:G=>h(W=>({...W,dueDate:G})),placeholder:d("todo.compose.addDate"),ariaLabel:d("todo.field.dueDate"),disabled:e.creating}),o.createElement($,{className:"todo-compose-time-field",value:m.startTime??"",onChange:G=>h(W=>({...W,startTime:G||void 0})),placeholder:d("todo.compose.time"),ariaLabel:d("todo.field.startTime"),disabled:e.creating})),C&&o.createElement("div",{className:"todo-compose-location"},o.createElement(br,{value:m.location,disabled:e.creating,onChange:G=>h(W=>({...W,location:G}))})),(y||!!m.attachments?.length)&&o.createElement("div",{className:"todo-compose-attachments"},(m.attachments??[]).map(G=>o.createElement("span",{className:"todo-compose-token todo-compose-attachment",key:G,title:G},o.createElement(lo,null),o.createElement("span",null,G.split("/").pop()),o.createElement("button",{type:"button",disabled:e.creating,"aria-label":`${d("todo.removeAttachment")}: ${G}`,onClick:()=>h(W=>({...W,attachments:W.attachments?.filter(z=>z!==G)}))},o.createElement(be,null)))),y&&o.createElement(b.ui.ResourcePicker,{className:"todo-compose-attachment-picker",value:"",kinds:["attachment"],ariaLabel:d("todo.addAttachment"),placeholder:d("todo.addAttachment"),disabled:e.creating,onChange:G=>{G&&(h(W=>({...W,attachments:[...new Set([...W.attachments??[],G])]})),w(!1))}})),o.createElement("div",{className:"todo-compose-controls"},o.createElement("button",{type:"button",className:`todo-compose-chip${q?" has-value":""}`,"aria-pressed":x,disabled:e.creating,"aria-label":d("todo.compose.addDate"),title:d("todo.compose.addDate"),onClick:()=>S(G=>!G)},o.createElement(ht,null),q&&o.createElement("span",null,ze(q,r,{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},b.ui.language(),n),m.startTime?` ${m.startTime}`:"")),o.createElement("button",{type:"button",className:`todo-compose-chip${m.location?" has-value":""}`,"aria-pressed":C,disabled:e.creating,"aria-label":d("todo.compose.addPlace"),title:m.location?.name??d("todo.compose.addPlace"),onClick:()=>L(G=>!G)},o.createElement(je,null)),o.createElement("button",{type:"button",className:`todo-compose-chip${m.attachments?.length?" has-value":""}`,"aria-pressed":y,disabled:e.creating,"aria-label":d("todo.addAttachment"),title:d("todo.addAttachment"),onClick:()=>w(G=>!G)},o.createElement(lo,null),!!m.attachments?.length&&o.createElement("span",null,m.attachments.length)),o.createElement("button",{type:"button",className:`todo-compose-chip todo-compose-priority${m.priority&&m.priority!=="normal"?" has-value":""}`,disabled:e.creating,"aria-label":d("todo.field.priority"),title:d("todo.field.priority"),onClick:async G=>{let W=await b.ui.openMenu(tt.map(z=>({id:z.id,label:d(z.labelKey),checked:z.id===(m.priority??"normal")})),{anchor:G.currentTarget,align:"start"});W&&h(z=>({...z,priority:W}))}},o.createElement(ao,null),m.priority&&m.priority!=="normal"&&o.createElement("span",null,d(`todo.priority.${m.priority}`))),o.createElement("button",{type:"button",className:"todo-compose-chip todo-compose-flag",onClick:()=>h(G=>({...G,flagged:!(G.flagged??(t.kind==="smart"&&t.id==="flagged"))})),"aria-label":d("todo.flag"),title:d("todo.flag"),"aria-pressed":m.flagged??(t.kind==="smart"&&t.id==="flagged"),disabled:e.creating},o.createElement(ve,null)),o.createElement("button",{type:"submit",className:"todo-compose-submit",disabled:!s.trim()||e.creating},d("todo.group.add"))),D&&o.createElement("div",{className:"todo-compose-error",role:"alert"},d("todo.error.saveDraft")),o.createElement("button",{type:"button",className:"todo-menu-btn todo-compose-cancel",onClick:P,"aria-label":d("todo.group.cancel"),title:d("todo.group.cancel"),disabled:e.creating},o.createElement(be,null)));return{composing:j,open:I,form:Y,fabRef:M}}function Td({folded:e,title:t,onToggle:r}){let n=d(e?"todo.view.expandSection":"todo.view.collapseSection",{p0:t});return o.createElement("button",{type:"button",className:"panel-tool-btn todo-section-fold","aria-expanded":!e,"aria-label":n,title:n,onClick:r},e?o.createElement(nn,null):o.createElement(Lo,null))}function Jp({groups:e,row:t}){let[r,n,i]=zc(),[s,a]=ds("groupsSectionCollapsed"),l=d("todo.view.myLists"),p=o.useMemo(()=>e.filter(w=>e.some(x=>x.parent===w.id)).map(w=>w.id),[e]),c=p.length>0&&p.every(w=>r.has(w)),u=o.useRef(null),m=o.useRef(null),[h,y]=o.useState(null);return o.createElement("div",{className:"todo-navigation-groups",onDragOver:w=>{u.current&&m.current&&w.preventDefault()},onDrop:w=>{let x=u.current,S=m.current;u.current=null,m.current=null,y(null),!(!x||!S)&&(w.preventDefault(),Ra(x.id,S).catch(()=>{}))}},o.createElement("div",{className:"todo-navigation-groups-head"},o.createElement("span",{className:"todo-navigation-groups-title"},l),o.createElement("span",{className:"todo-navigation-groups-tools"},o.createElement(Td,{folded:s,title:l,onToggle:a}),p.length>0&&!s&&o.createElement("button",{type:"button",className:"panel-tool-btn todo-groups-fold-all","aria-label":d(c?"todo.view.expandAllGroups":"todo.view.collapseAllGroups"),title:d(c?"todo.view.expandAllGroups":"todo.view.collapseAllGroups"),onClick:()=>i(c?[]:p)},c?o.createElement(hr,null):o.createElement(Lu,null)))),!s&&e.filter(w=>!(w.parent&&r.has(w.parent))).map((w,x,S)=>{let C=e.some(N=>N.parent===w.id),L=C&&r.has(w.id),D=(N,$)=>{let j=N.currentTarget.getBoundingClientRect(),H=(Number.isFinite(N.clientX)?N.clientX:$.x)-$.x;return Rc($.id,w.id,N.clientY<j.top+j.height/2?"before":"after",H>20?1:H<-20?-1:0,L)},E=(N,$)=>{let j=S.filter(B=>B.id!==$&&B.parent!==$),H=N.parent!==null&&!r.has(N.parent);if(N.before!==null&&j.some(B=>B.id===N.before))return{id:N.before,position:"before",nested:H};let F=N.parent===null?j.at(-1):j.filter(B=>B.id===N.parent||B.parent===N.parent).at(-1);return F?{id:F.id,position:"after",nested:H}:null};return o.createElement("div",{key:w.id,className:`todo-group-nav-row${h?.id===w.id?` drop-${h.position}${h.nested?" drop-nested":""}`:""}`,draggable:!0,onDragStart:N=>{u.current={id:w.id,x:Number.isFinite(N.clientX)?N.clientX:0},N.dataTransfer.effectAllowed="move",N.dataTransfer.setData("text/plain",w.id)},onDragOver:N=>{let $=u.current;if(!$)return;let j=D(N,$),H=j?E(j,$.id):null;if(m.current=H?j:null,!H){h&&y(null);return}N.preventDefault(),N.dataTransfer.dropEffect="move",(h?.id!==H.id||h.position!==H.position||h.nested!==H.nested)&&y(H)},onDrop:N=>{let $=u.current,j=$?D(N,$):null;u.current=null,m.current=null,y(null),N.stopPropagation(),!(!$||!j)&&(N.preventDefault(),Ra($.id,j).catch(()=>{}))},onDragEnd:()=>{u.current=null,m.current=null,y(null)}},C&&o.createElement("button",{type:"button",className:"todo-group-toggle","aria-expanded":!L,"aria-label":d(L?"todo.view.expandGroup":"todo.view.collapseGroup",{p0:w.name}),onClick:()=>n(w.id)},L?o.createElement(nn,null):o.createElement(Lo,null)),t(w))}))}function Sd(e,t,r){let n=e.kind==="sources"?e.owners:[];if(Tr(r)){Et({kind:"sources",owners:[t]},!0);return}if(r.shiftKey){let i=n.includes(t)?n.filter(s=>s!==t):[...n,t];Et(i.length?{kind:"sources",owners:i}:Te);return}Et(n.length===1&&n[0]===t?Te:{kind:"sources",owners:[t]})}function Qp({view:e}){let t=o.useSyncExternalStore(qe,Qe,Qe),[r,n]=ds("pluginsSectionCollapsed");if(t.length===0)return null;let i=d("todo.sources.title"),s=e.kind==="sources"?e.owners:[],a=(l,p)=>Sd(e,l,p);return o.createElement("div",{className:"todo-navigation-groups todo-navigation-plugins"},o.createElement("div",{className:"todo-navigation-groups-head"},o.createElement("span",{className:"todo-navigation-groups-title"},o.createElement(sn,null),i),o.createElement("span",{className:"todo-navigation-groups-tools"},o.createElement(Td,{folded:r,title:i,onToggle:n}))),!r&&t.map(l=>{let p=s.includes(l.owner),c=d(l.hidden?"todo.sources.show":"todo.sources.hide",{p0:l.name});return o.createElement("div",{key:l.providerId,className:`todo-group-nav-row${l.hidden?" is-hidden-source":""}`},o.createElement("button",{type:"button",className:`todo-tree-row nested${p?" active":""}`,"aria-pressed":p,title:l.description,onClick:u=>a(l.owner,u),onAuxClick:u=>{u.button===1&&(u.preventDefault(),Et({kind:"sources",owners:[l.owner]},!0))}},o.createElement("span",{className:"todo-tree-icon"},o.createElement(bt,{icon:l.icon})),o.createElement("span",{className:"todo-tree-label"},l.name),o.createElement("span",{className:"todo-tree-count"},l.open)),o.createElement("button",{type:"button",className:"todo-source-eye","aria-pressed":!l.hidden,"aria-label":c,title:c,onClick:()=>er(l.owner,!l.hidden)},l.hidden?o.createElement(Rs,null):o.createElement(zs,null)))}))}function cy(){let e=o.useSyncExternalStore(qe,Qe,Qe),t=hn(),r=t.kind==="sources"?t.owners:[];return o.createElement("div",{className:"todo-status-filter-menu"},o.createElement("div",{className:"todo-table-menu-label"},d("todo.sources.title")),o.createElement("div",{className:"todo-filter-divider"}),e.length===0&&o.createElement("div",{className:"todo-table-menu-label"},d("todo.sources.empty")),e.map(n=>{let i=d(n.hidden?"todo.sources.show":"todo.sources.hide",{p0:n.name}),s=r.includes(n.owner),a=d("todo.sources.only",{p0:n.name});return o.createElement("div",{key:n.providerId,className:"todo-status-filter-option",style:n.hidden?{color:"var(--text-secondary)"}:void 0},o.createElement("button",{type:"button","aria-pressed":s,"aria-label":a,title:n.description?`${a} \xB7 ${n.description}`:a,onClick:l=>Sd(t,n.owner,l),style:{gridColumn:"1 / 3",display:"grid",gridTemplateColumns:"16px minmax(0, 1fr)",alignItems:"center",gap:8,padding:0,border:"none",background:"none",color:s?"var(--accent-color)":"inherit",font:"inherit",textAlign:"left",cursor:"pointer"}},o.createElement("span",{className:"todo-status-filter-glyph"},o.createElement(bt,{icon:n.icon})),o.createElement("span",null,n.name)),o.createElement("button",{type:"button","aria-pressed":!n.hidden,"aria-label":i,title:i,onClick:()=>er(n.owner,!n.hidden),style:{display:"grid",placeItems:"center",padding:0,border:"none",background:"none",color:n.hidden?"var(--text-tertiary)":"var(--accent-color)",cursor:"pointer"}},n.hidden?o.createElement(Rs,null):o.createElement(zs,null)))}))}function Ti({className:e="todo-page-appbar-btn"}){let t=o.useSyncExternalStore(qe,Qe,Qe),r=hn(),n=d("todo.sources.title"),i=r.kind==="sources"||t.some(s=>s.hidden);return o.createElement("button",{type:"button",className:`${e}${i?" active":""}`,"aria-label":n,title:n,onClick:s=>{b.ui.openPopover(()=>o.createElement(cy,null),{anchor:s.currentTarget,align:"end",gap:4},{className:"todo-status-filter-popover todo-compact-popover",ariaLabel:n,width:220})}},o.createElement(sn,null))}function xn(e){return e==="flagged"?o.createElement(ve,null):e==="priority"?o.createElement(ao,null):e==="due"?o.createElement(gr,null):e==="updated"?o.createElement(ku,null):e==="created"?o.createElement(Eu,null):o.createElement(Cu,null)}function Si({sortField:e,setSortField:t,sortDir:r,setSortDir:n}){let[i,s]=o.useState(e),[a,l]=o.useState(r),p=Object.entries(dr);return o.createElement("div",{className:"todo-filter-popover-body"},o.createElement("div",{className:"todo-sort-heading"},o.createElement("span",null,d("todo.filters.sort")),o.createElement("div",{className:"todo-sort-directions"},o.createElement("button",{className:`todo-sort-direction${a==="desc"?" active":""}`,type:"button","aria-label":d("auto.01e635f27ec2"),title:d("auto.01e635f27ec2"),"aria-pressed":a==="desc",onClick:()=>{l("desc"),n("desc")}},o.createElement(fr,null)),o.createElement("button",{className:`todo-sort-direction${a==="asc"?" active":""}`,type:"button","aria-label":d("auto.4fee0a06b6e4"),title:d("auto.4fee0a06b6e4"),"aria-pressed":a==="asc",onClick:()=>{l("asc"),n("asc")}},o.createElement(mr,null)))),o.createElement("div",{className:"todo-sort-options"},p.map(([c,u])=>o.createElement("button",{key:c,type:"button",className:`todo-sort-option${i===c?" active":""}`,"aria-pressed":i===c,onClick:()=>{s(c),t(c)}},xn(c),o.createElement("span",null,d(u))))))}function em({todos:e,groups:t,names:r,hasUngrouped:n,selected:i,includeUngrouped:s,onChange:a,onOpenSettings:l}){let[p,c]=o.useState(i),[u,m]=o.useState(s),h=p.length===r.length&&(!n||u),y=[...r.map(C=>p.some(L=>L.toLowerCase()===C.toLowerCase())),...n?[u]:[]],w=(C,L)=>C?` active${y[L-1]?"":" selection-run-start"}${y[L+1]?"":" selection-run-end"}`:"",x=o.useMemo(()=>js(e),[e]),S=(C,L)=>{c(C),m(L),a(C,L)};return o.createElement("div",{className:"todo-group-filter-popover"},o.createElement("div",{className:"todo-group-filter-head"},o.createElement("button",{type:"button",className:"todo-group-filter-title",onClick:l},d("todo.edit.group")),o.createElement("button",{type:"button",className:"todo-group-filter-all",onClick:()=>S(h?[]:r,h?!1:n)},d(h?"todo.group.deselectAll":"todo.group.selectAll"))),o.createElement("div",{className:"todo-group-filter-list"},r.map((C,L)=>{let D=y[L];return o.createElement("button",{key:C,type:"button",className:`todo-group-filter-row${es(C,t)?" todo-subgroup":""}${w(D,L)}`,"aria-pressed":D,onClick:()=>S(D?p.filter(E=>E.toLowerCase()!==C.toLowerCase()):[...p,C],u)},o.createElement("span",{className:"todo-group-filter-check","aria-hidden":"true"},D?"\u2713":""),o.createElement("span",{className:"todo-tree-dot",style:{background:Se(De(C,t))}}),o.createElement("span",{className:"todo-tree-label"},C),o.createElement("span",{className:"todo-tree-count"},cn(x,C)))}),n&&o.createElement("button",{type:"button",className:`todo-group-filter-row${w(u,r.length)}`,"aria-pressed":u,onClick:()=>S(p,!u)},o.createElement("span",{className:"todo-group-filter-check","aria-hidden":"true"},u?"\u2713":""),o.createElement("span",{className:"todo-tree-dot no-group"}),o.createElement("span",{className:"todo-tree-label"},d("todo.chip.noGroup")),o.createElement("span",{className:"todo-tree-count"},cn(x,null)))))}var tm={scheduled:()=>o.createElement(gr,null),today:()=>o.createElement(tn,null),week:()=>o.createElement(_s,null),flagged:()=>o.createElement(ve,null),all:()=>o.createElement(on,null),completed:()=>o.createElement(Ue,null)},uy=()=>{let{activePluginTab:e,dateFormat:t}=at("activePluginTab","dateFormat"),{selectedDate:r,selectedDateRange:n}=oi(),i=it(),s=hn(),[a,l]=Zs(),[p]=$t(),[c,u]=Ws("todo"),{sortField:m,sortDir:h,compact:y}=c,[w,x]=Rt(),S=ft(),C=qs(),L=Qu(),D=o.useMemo(()=>$u(L),[L]),E=e?.pluginId===b.pluginId,N=Ar(m,h,"left_sidebar");Uo(N.openDetail);let $=ae(new Date),j=o.useMemo(()=>ju(N.todos,$),[N.todos,$]),H=o.useMemo(()=>js(N.todos),[N.todos]),F=o.useMemo(()=>xi(N.ordered,{view:s,showCompleted:p,today:$,statusFilter:w,search:a,selectedDate:r,selectedDateRange:n}),[N.ordered,s,p,w,a,r,n,$]),B=Zp({c:N,view:s,today:$,dateFormat:t,pageActive:E}),M=S.map(T=>T.id),v=Ir(w,M,p),A=M.filter(T=>oo(T)),I=T=>T.length===v.length&&T.every(_=>v.includes(_)),P=I(M)?"all":I(A)?"completed":I(M.filter(T=>!oo(T)))?"todo":null,K={all:o.createElement(on,null),completed:o.createElement(Ue,null),todo:o.createElement(Iu,null)},U={all:d("todo.chip.all"),completed:d("todo.view.completed"),todo:d("todo.status.todo")},q=T=>{b.ui.openMenu(["all","completed","todo"].map(_=>({label:U[_],icon:K[_],type:"radio",checked:P===_,onSelect:()=>{Ft(_!=="todo"),x(_==="completed"&&A.length?A:"all")}})),{anchor:T,align:"end"})},Y=T=>{b.ui.openPopover(()=>o.createElement(Si,{sortField:m,setSortField:_=>u({sortField:_}),sortDir:h,setSortDir:_=>u({sortDir:_})}),{anchor:T,align:"end"},{className:"todo-sort-popover",ariaLabel:d("auto.63e08dc2a4e3")})},G=()=>{b.workspace.patchTimeControl({selectedDate:null,rangeStart:null,rangeEnd:null})},W=(T,_)=>{if(_.shiftKey){let V=Wp(s);Et(qp({...V,names:Yp(V.names,T)}))}else Et({kind:"groups",names:[T]})},z=(T,_,V,Q,ie,ce,te,fe,Ze)=>{let Ke=Ks(s,_),dt=_.kind==="groups"&&_.names.length===1&&!_.includeUngrouped&&s.kind==="groups"?s.names.some(Ve=>ee(Ve)===ee(_.names[0])):Ke;return o.createElement("button",{key:yt(_),type:"button",className:`todo-tree-row${ie?" nested":""}${Ze?" todo-subgroup":""}${ce?` todo-${ce}-chip`:""}${dt?" active":""}`,"aria-current":Ke?"true":void 0,"aria-label":ce?`${T} ${V}`:void 0,title:ce?T:void 0,"aria-pressed":_.kind==="groups"?dt:void 0,style:te?{"--todo-chip-color":Se(te),"--todo-chip-on":fe??Bt(te)}:void 0,onClick:Ve=>{Tr(Ve)||_.kind!=="groups"||_.names.length!==1?Et(_,Tr(Ve)):W(_.names[0],Ve)},onAuxClick:Ve=>{Ve.button===1&&(Ve.preventDefault(),Et(_,!0))}},Q&&o.createElement("span",{className:"todo-tree-icon"},Q),ie&&o.createElement("span",{className:"todo-tree-dot",style:{background:Se(ie)},"aria-hidden":"true"}),o.createElement("span",{className:"todo-tree-label"},T),o.createElement("span",{className:"todo-tree-count"},V))},g=!!(a||r||n||w!=="all")?d("auto.006b85a57ddf"):d("auto.cec28cbe4204"),f=n?`${Ne(n.start,t)} \u2013 ${Ne(n.end,t)}`:r?Ne(r,t):null,k=d("todo.fab.newTodo");return o.createElement("div",{className:"todo-panel"},o.createElement("header",{className:"panel-header"},o.createElement("span",{className:"panel-title"},d("auto.fdebf6672120")),o.createElement("div",{className:"todo-header-actions"},!E&&o.createElement(o.Fragment,null,o.createElement("button",{className:`todo-menu-btn todo-status-menu-btn${P==="todo"?"":" active"}`,"aria-label":d("todo.filters.title"),"aria-haspopup":"menu",title:P?`${d("todo.filters.title")}: ${U[P]}`:d("todo.filters.title"),type:"button",onClick:T=>q(T.currentTarget)},P?K[P]:o.createElement(Ru,null)),o.createElement(Ti,{className:"todo-menu-btn todo-sources-menu-btn"}),o.createElement("button",{className:"todo-menu-btn todo-density-menu-btn","aria-label":d("auto.e3719eae891e"),"aria-pressed":y,title:y?d("auto.e3719eae891e"):d("auto.d2f76731e1e1"),type:"button",onClick:()=>u({compact:!y})},y?o.createElement(Ts,null):o.createElement(Ss,null)),o.createElement("button",{className:"todo-menu-btn todo-sort-menu-btn","aria-label":d("auto.63e08dc2a4e3"),title:`${h==="asc"?d("auto.4fee0a06b6e4"):d("auto.01e635f27ec2")} \xB7 ${d(dr[m])}`,type:"button",onClick:T=>Y(T.currentTarget)},h==="asc"?o.createElement(mr,null):o.createElement(fr,null),xn(m))),o.createElement("button",{className:"plugin-open-page",type:"button","aria-label":d("auto.25097a85052b"),title:d("auto.25097a85052b"),onClick:T=>Tr(T)?Sr(s,!0):b.workspace.openMainTab(),onAuxClick:T=>{T.button===1&&(T.preventDefault(),Sr(s,!0))}}))),o.createElement("div",{className:"search-field-row"},o.createElement("div",{className:"todo-tree-search search-field"},o.createElement(Ot,{className:"search-field-icon"}),o.createElement("input",{className:"search-field-input",value:a,onChange:T=>l(T.target.value),onKeyDown:T=>{T.key==="Escape"&&l("")},placeholder:d("auto.7be377261c61"),"aria-label":d("auto.e0345e9d3092")}),a&&o.createElement("button",{className:"search-field-action",onClick:()=>l(""),"aria-label":d("auto.67300d0fed7c"),type:"button"},o.createElement(be,null)))),E?o.createElement("div",{className:"todo-tree todo-active-navigation"},B.form,o.createElement("nav",{className:"todo-smart-grid","aria-label":d("auto.fdebf6672120")},D.map(T=>z(d(T.labelKey),{kind:"smart",id:T.id},j[T.id],tm[T.id](),void 0,"smart",T.color,ln(T,Bt)))),o.createElement(Jp,{groups:i,row:T=>z(T.name,{kind:"groups",names:[T.name]},cn(H,T.name),void 0,De(T.name,i),void 0,void 0,void 0,T.parent!==void 0)}),o.createElement(Qp,{view:s})):o.createElement(o.Fragment,null,!a&&o.createElement("div",{className:"todo-tree"},o.createElement("nav",{className:"todo-smart-strip","aria-label":d("auto.fdebf6672120")},f?o.createElement("button",{type:"button",className:"todo-tree-row todo-smart-chip todo-calendar-selection-chip active",title:d("auto.f93fb4b1ab19"),onClick:G},o.createElement("span",{className:"todo-tree-icon"},o.createElement(tn,null)),o.createElement("span",{className:"todo-tree-label"},f),o.createElement("span",{className:"todo-chip-clear","aria-hidden":"true"},o.createElement(be,null))):D.map(T=>z(d(T.labelKey),{kind:"smart",id:T.id},j[T.id],tm[T.id](),void 0,"smart",T.color,ln(T,Bt))))),o.createElement("div",{className:"todo-list"},B.form,N.loading?o.createElement("div",{className:"right-sidebar-empty"},o.createElement("p",null,d("auto.b5868978587a"))):F.length?o.createElement(vi,{todos:F,groups:i,compact:y,controller:N,mode:C,weekStart:b.getState().weekStart,timeline:s.kind==="smart"&&s.id==="completed"}):o.createElement("div",{className:"right-sidebar-empty"},o.createElement("p",null,g)))),!B.composing&&o.createElement("button",{ref:B.fabRef,className:"todo-fab",type:"button","aria-label":k,title:k,disabled:N.creating,onClick:B.open},o.createElement(gt,null)),o.createElement(Dr,{c:N}))},om=()=>o.createElement(uy,null);function ki(){return b.workspace.openOwnSettings("groups"),Promise.resolve()}function py({showCompleted:e,setShowCompleted:t,filter:r,setFilter:n}){let i=ft(),[s,a]=o.useState(e),[l,p]=o.useState(r),c=i.map(y=>y.id),u=l==="all"?c:l,m=y=>{a(y),t(y)},h=y=>{let w=u.includes(y)?u.filter(S=>S!==y):c.filter(S=>u.includes(S)||S===y);if(!w.length)return;let x=w.length===c.length?"all":w;p(x),n(x)};return o.createElement("div",{className:"todo-filter-popover-body"},o.createElement("div",{className:"todo-completed-row"},o.createElement("span",null,d("todo.filters.completed")),o.createElement("div",{className:"todo-completed-choices"},o.createElement("button",{type:"button",className:`todo-completed-choice${s?"":" active"}`,onClick:()=>m(!1)},d("todo.completed.hide")),o.createElement("button",{type:"button",className:`todo-completed-choice${s?" active":""}`,onClick:()=>m(!0)},d("todo.completed.showAll")))),o.createElement("div",{className:"todo-status-filter-menu local"},i.map(y=>o.createElement("button",{key:y.id,type:"button",className:"todo-status-filter-option","aria-pressed":u.includes(y.id),onClick:()=>h(y.id)},o.createElement("span",{className:"todo-status-filter-check"},u.includes(y.id)?"\u2713":""),o.createElement("span",{className:"todo-status-filter-glyph"},o.createElement(we,{status:y.id==="open"?null:y.id,dotCls:y.cls})),o.createElement("span",null,y.label)))))}var rm=()=>{let{activePath:e,weekStart:t}=at("activePath","weekStart"),r=fo(e)??"",n=it(),i=qs(),[s,a]=Ws("attachment"),{showCompleted:l,statusFilter:p,compact:c,sortField:u,sortDir:m,groupNames:h,includeUngrouped:y}=s,w=F=>a({showCompleted:F}),x=F=>a({statusFilter:F}),S=F=>a({sortField:F}),C=F=>a({sortDir:F}),L=Ar(u,m,"right_sidebar");Uo(L.openDetail);let D=o.useMemo(()=>Le(n),[n]),E=o.useMemo(()=>L.todos.some(F=>!F.group),[L.todos]),N=o.useMemo(()=>L.ordered.filter(F=>!(fo(F.filePath)===r||(F.attachments??[]).some(M=>fo(M)===r))||!l&&F.completed||(h.length||y)&&(!F.group&&!y||F.group&&!h.some(M=>Nt(M).has(ee(F.group??""))))?!1:ss(F,p)),[L.ordered,r,l,p,h,y]),$=F=>{b.ui.openPopover(({close:B})=>o.createElement(em,{todos:L.todos,groups:n,names:D,hasUngrouped:E,selected:h,includeUngrouped:y,onChange:(M,v)=>a({groupNames:M,includeUngrouped:v}),onOpenSettings:()=>{B(),ki()}}),{anchor:F,align:"end"},{className:"todo-groups-popover",ariaLabel:d("todo.view.groups")})},j=F=>{b.ui.openPopover(()=>o.createElement(py,{showCompleted:l,setShowCompleted:w,filter:p,setFilter:x}),{anchor:F,align:"end"},{className:"todo-filter-popover",ariaLabel:d("todo.filters.statusAndCompleted")})},H=F=>{b.ui.openPopover(()=>o.createElement(Si,{sortField:u,setSortField:S,sortDir:m,setSortDir:C}),{anchor:F,align:"end"},{className:"todo-sort-popover",ariaLabel:d("auto.63e08dc2a4e3")})};return o.createElement("div",{className:"todo-panel note-tasks-panel"},o.createElement("header",{className:"panel-header"},o.createElement("span",{className:"panel-title"},d("todo.attachmentTasks.title")),o.createElement("div",{className:"todo-header-actions"},o.createElement("button",{className:`todo-menu-btn todo-groups-menu-btn${h.length||y?" active":""}`,type:"button","aria-label":d("todo.view.groups"),title:d("todo.view.groups"),onClick:F=>$(F.currentTarget)},o.createElement(Ds,null)),o.createElement("button",{className:`todo-menu-btn todo-status-menu-btn${l||p!=="all"?" active":""}`,type:"button","aria-label":d("todo.filters.statusAndCompleted"),title:d("todo.filters.statusAndCompleted"),onClick:F=>j(F.currentTarget)},o.createElement(Ue,null)),o.createElement("button",{className:"todo-menu-btn todo-density-menu-btn",type:"button","aria-pressed":c,"aria-label":d("auto.e3719eae891e"),onClick:()=>a({compact:!c})},c?o.createElement(Ts,null):o.createElement(Ss,null)),o.createElement("button",{className:"todo-menu-btn todo-sort-menu-btn",type:"button","aria-label":d("auto.63e08dc2a4e3"),title:`${m==="asc"?d("auto.4fee0a06b6e4"):d("auto.01e635f27ec2")} \xB7 ${d(dr[u])}`,onClick:F=>H(F.currentTarget)},m==="asc"?o.createElement(mr,null):o.createElement(fr,null),xn(u)))),o.createElement("div",{className:"todo-list"},L.loading?o.createElement("div",{className:"right-sidebar-empty"},o.createElement("p",null,d("auto.b5868978587a"))):r?N.length?o.createElement(vi,{todos:N,groups:n,compact:c,controller:L,mode:i,weekStart:t}):o.createElement("div",{className:"right-sidebar-empty"},o.createElement("p",null,d("todo.attachmentTasks.none"))):o.createElement("div",{className:"right-sidebar-empty"},o.createElement("p",null,d("todo.attachmentTasks.noFile")))),o.createElement(Dr,{c:L}))};var nm=[{id:"note",labelKey:"todo.table.note"},{id:"group",labelKey:"todo.table.group"},{id:"priority",labelKey:"todo.table.priority"},{id:"due",labelKey:"todo.table.due"},{id:"flagged",labelKey:"todo.flagged"},{id:"location",labelKey:"todo.table.location"},{id:"tags",labelKey:"todo.table.tags"}],my=["title","due","priority","group","note"],Ei=[10,20,30,40,50,100,200,500],Kt=tt.map(e=>e.id).reverse(),kd=nm.map(e=>e.id),Go={note:200,group:132,priority:104,due:156,flagged:92,location:140,tags:140};function uo(e,t,r){let n=e.ownerDocument.createElement("span");n.className=t,n.style.cssText="position:absolute;visibility:hidden;left:-9999px;top:0;max-width:none;margin:0",n.innerHTML=r,e.appendChild(n);let i=n.getBoundingClientRect().width;return n.remove(),Math.ceil(i)}var po=e=>e.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function sm(e,t=!1){let[r,n]=o.useState({due:Go.due,priority:Go.priority,flagged:Go.flagged,mins:{...Tn}}),i=b.getState().dateFormat,s=b.ui.language();return o.useLayoutEffect(()=>{let a=e.current;if(!a)return;let l=ae(new Date),p={today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},c=[p.today,p.tomorrow,p.yesterday,...Array.from({length:12},(S,C)=>ze(`2030-${String(C+1).padStart(2,"0")}-28`,l,p,s,i))],u=Math.max(...c.map(S=>uo(a,"todo-table-cell-btn is-overdue",`<span>${po(S)}</span><span class="todo-table-time">23:59</span>`)),uo(a,"todo-table-sort active",`<span>${po(d("todo.table.due"))}</span><svg width="12" height="12"></svg>`),t?uo(a,"todo-table-cell-btn is-overdue",`<span>${po(`${cr("2030-12-28",i)} 23:59 \u2192 ${cr("2030-12-29",i)} 23:59`)}</span>`):0),m=Math.max(...Kt.map(S=>uo(a,"todo-table-cell-btn",`<svg width="14" height="14"></svg><span>${po(Fe(S))}</span>`)),uo(a,"todo-table-sort active",`<span>${po(d("todo.table.priority"))}</span><svg width="12" height="12"></svg>`)),h=uo(a,"todo-table-sort active",`<span>${po(d("todo.flagged"))}</span><svg width="12" height="12"></svg>`),y=S=>uo(a,"todo-table-sort active",`<span>${po(d(S))}</span><svg width="12" height="12"></svg>`)+16,w=Object.fromEntries(Ii.map(S=>[S,Math.max(Tn[S],y(S==="title"?"todo.table.title":Ci[S]))])),x={due:Math.max(u+10,96),priority:Math.max(m+10,72),flagged:Math.max(h+10,48),mins:w};n(S=>JSON.stringify(S)===JSON.stringify(x)?S:x)},[e,i,s,t]),r}var fy=360;function im(e,t){let[r,n]=o.useState(Go.tags),i=o.useMemo(()=>[...new Set(t.map(a=>(a.tags??[]).join(`
`)).filter(Boolean))],[t]),s=i.join("\0");return o.useLayoutEffect(()=>{let a=e.current;if(!a)return;let l=Math.max(0,...i.map(p=>uo(a,"",p.split(`
`).map(c=>`<span class="todo-table-tag">#${po(c)}</span>`).join(""))));n(Math.min(fy,Math.max(Go.tags,l+12)))},[e,s]),r}var am=240,dm=82,Ci=Object.fromEntries(nm.map(e=>[e.id,e.labelKey]));function gy(e){if(!Array.isArray(e))return my;let t=[...new Set(e)].filter(r=>r==="title"||kd.includes(r));return t.includes("title")?t:["title",...t]}function hy(e){return Array.isArray(e)?Kt.filter(t=>e.includes(t)):[]}function lm(e){return Ei.includes(e)?e:Ei[0]}function Sn(e,t){let[r,n]=o.useState(()=>t(b.settings.get()[e]));o.useEffect(()=>b.settings.subscribe(()=>{let s=t(b.settings.get()[e]);n(a=>JSON.stringify(a)===JSON.stringify(s)?a:s)}),[e,t]);let i=o.useCallback(s=>{n(s),b.settings.set(e,s)},[e]);return[r,i]}var Di=()=>Sn("pageColumns",gy),Ai=e=>e==="title"?"todo.table.title":Ci[e],kn=()=>Sn("pagePriorityFilter",hy),Ii=["title","note","group","location","tags"],Tn={title:180,note:120,group:104,location:104,tags:96},Ed=900;function cm(e){let t=e&&typeof e=="object"?e:{},r={};for(let n of Ii){let i=t[n];typeof i=="number"&&Number.isFinite(i)&&(r[n]=Math.round(Math.min(Ed,Math.max(Tn[n],i))))}return r}function by({label:e,active:t,icon:r,onOpen:n}){return o.createElement("button",{type:"button",className:`todo-page-appbar-btn${t?" active":""}`,"aria-label":e,title:e,onClick:i=>n(i.currentTarget)},r)}function um(){let[e]=Rt(),[t]=$t(),n=ft().map(l=>l.id),i=Ir(e,n,t),s=e!=="all"&&i.length!==n.length,a=d("todo.filters.statuses");return o.createElement("button",{type:"button",className:`todo-table-status-filter${s?" active":""}`,"aria-label":a,title:a,onClick:l=>{b.ui.openPopover(()=>o.createElement(Xp,null),{anchor:l.currentTarget,align:"start",gap:4},{className:"todo-status-filter-popover",ariaLabel:a})}},o.createElement(Ue,null))}function yy(){let[e,t]=kn();return o.createElement("div",{className:"todo-status-filter-menu"},Kt.map(r=>{let n=e.includes(r);return o.createElement("button",{type:"button",className:"todo-status-filter-option","aria-pressed":n,key:r,onClick:()=>t(n?e.filter(i=>i!==r):Kt.filter(i=>e.includes(i)||i===r))},o.createElement("span",{className:"todo-status-filter-check","aria-hidden":"true"},n?"\u2713":""),o.createElement("span",{className:"todo-status-filter-glyph"},o.createElement(rt,{priority:r})),o.createElement("span",null,Fe(r)))}))}function pm(){let[e]=kn();return o.createElement(by,{label:d("todo.table.priority"),active:e.length>0,icon:o.createElement(ao,null),onOpen:t=>{b.ui.openPopover(()=>o.createElement(yy,null),{anchor:t,align:"start",gap:4},{className:"todo-status-filter-popover todo-compact-popover",ariaLabel:d("todo.table.priority"),width:168})}})}function wy(){let[e,t]=Di(),r=[...e,...kd.filter(p=>!e.includes(p))],[n,i]=o.useState(null),[s,a]=o.useState(null),l=(p,c,u)=>{if(p===c)return;let m=r.filter(h=>h!==p);m.splice(m.indexOf(c)+(u?1:0),0,p),t(m.filter(h=>e.includes(h)))};return o.createElement("div",{className:"todo-status-filter-menu todo-column-menu",onDragEnd:()=>{i(null),a(null)}},o.createElement("div",{className:"todo-table-menu-label"},d("todo.table.toggleColumns")),o.createElement("div",{className:"todo-filter-divider"}),r.map((p,c)=>{let u=e.includes(p),m=p==="title",h=d(Ai(p));return o.createElement("div",{key:p,className:`todo-column-option${m?" is-locked":""}${n===p?" is-dragging":""}${s?.id===p?s.after?" drop-after":" drop-before":""}`,onDragOver:y=>{if(!n)return;y.preventDefault();let w=y.currentTarget.getBoundingClientRect();a({id:p,after:y.clientY>w.top+w.height/2})},onDrop:y=>{y.preventDefault(),n&&s&&l(n,s.id,s.after),i(null),a(null)}},o.createElement("span",{className:"todo-column-grip",draggable:!0,role:"button",tabIndex:0,"aria-label":d("todo.table.reorderColumn",{p0:h}),title:d("todo.table.reorderColumn",{p0:h}),onDragStart:y=>{y.dataTransfer.effectAllowed="move",y.dataTransfer.setData("text/plain",p);let w=y.currentTarget.parentElement;w&&y.dataTransfer.setDragImage(w,12,w.offsetHeight/2),i(p)},onKeyDown:y=>{if(!y.altKey||y.key!=="ArrowUp"&&y.key!=="ArrowDown")return;y.preventDefault();let w=r[c+(y.key==="ArrowUp"?-1:1)];w&&l(p,w,y.key==="ArrowDown")}},o.createElement(so,null)),o.createElement("button",{type:"button",className:"todo-column-toggle","aria-pressed":u,disabled:m,onClick:()=>t(r.filter(y=>y===p?!u:e.includes(y)))},o.createElement("span",{className:"todo-status-filter-check","aria-hidden":"true"},u?"\u2713":""),o.createElement("span",null,h)))}))}function mm(){return o.createElement("button",{type:"button",className:"todo-page-appbar-btn","aria-label":d("todo.table.toggleColumns"),title:d("todo.table.toggleColumns"),onClick:e=>{b.ui.openPopover(()=>o.createElement(wy,null),{anchor:e.currentTarget,align:"end",gap:4},{className:"todo-status-filter-popover todo-compact-popover",ariaLabel:d("todo.table.toggleColumns"),width:196})}},o.createElement(zu,null))}function Cd({field:e,label:t,className:r,sort:n,onSort:i,width:s,resize:a,thProps:l}){let p=n.field===e,c=p?n.dir==="asc"?Ls:Os:hr;return o.createElement("th",{...l,className:r,style:s===void 0?void 0:{width:s},"aria-sort":p?n.dir==="asc"?"ascending":"descending":"none"},o.createElement("button",{type:"button",className:`todo-table-sort${p?" active":""}`,"aria-label":t,title:t,onClick:()=>i(p?n.dir==="asc"?{field:e,dir:"desc"}:{field:"auto",dir:"asc"}:{field:e,dir:"asc"})},o.createElement("span",null,t),o.createElement(c,null)),a)}function fm({id:e,label:t,min:r,onDrag:n,onCommit:i,onReset:s}){let a=o.useRef(null),l=p=>Math.round(Math.min(Ed,Math.max(r,p)));return o.createElement("span",{className:"todo-col-resize",role:"separator","aria-orientation":"vertical","aria-label":d("todo.table.resizeColumn",{p0:t}),title:d("todo.table.resizeColumn",{p0:t}),onClick:p=>p.stopPropagation(),onDoubleClick:p=>{p.stopPropagation(),s(e)},onPointerDown:p=>{if(p.button!==0)return;p.preventDefault(),p.stopPropagation();let c=p.currentTarget.parentElement,u=c?c.getBoundingClientRect().width:Tn[e];a.current={startX:p.clientX,startWidth:u,width:u},p.currentTarget.setPointerCapture?.(p.pointerId),p.currentTarget.classList.add("is-dragging")},onPointerMove:p=>{if(!a.current)return;let c=l(a.current.startWidth+p.clientX-a.current.startX);a.current.width=c,n(e,c)},onPointerUp:p=>{a.current&&(p.currentTarget.classList.remove("is-dragging"),p.currentTarget.releasePointerCapture?.(p.pointerId),i(e,a.current.width),a.current=null)},onPointerCancel:p=>{p.currentTarget.classList.remove("is-dragging"),a.current=null}})}var gm='input, button, a, textarea, [contenteditable="true"]',hm=wd(function({todo:t,groups:r,columns:n,actions:i,pending:s,env:a,selected:l,current:p,onPick:c,onSelect:u,onMove:m,onClear:h}){let y=o.useRef(null);o.useEffect(()=>y.current?Mn(t.id,y.current):void 0,[t.id]);let w=vd(t.title),x=Er(t.note),{check:S}=xd(t,s,i.patchTodo),C=ke(t),L=!!t.source,D=g=>i.patchTodo(t.id,g),E=a.today,N=a.dateFormat,$=t.dueDate?ze(t.dueDate,E,{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},a.language,N):"",j=!!t.dueDate&&!t.completed&&qt(t)<E,H=Ee(t),F=o.useRef(p);F.current=p;let[B,M]=o.useState(!1),v=o.useRef(null);o.useEffect(()=>()=>{v.current&&clearTimeout(v.current)},[]);let[A,I]=o.useState(t.title),P=()=>{let g=A.trim();M(!1),g&&g!==t.title&&D({title:g})},[K,U]=o.useState(null),q=(g,f)=>{U(g),f.catch(()=>{}).finally(()=>U(k=>k===g?null:k))},Y=(g,f,k,T,_=260)=>{L||q(g,b.ui.openPopover(T,{anchor:f,align:"start",gap:4},{className:"todo-cell-popover",ariaLabel:k,width:_}))},G=(g,f,k)=>K===g?o.createElement("span",{className:"todo-table-placeholder"},f,o.createElement("span",null,k)):null,W=g=>`todo-table-${g}${K===g?" is-editing":""}`,z=g=>{if(L)return;let f=t.note,k=()=>{f!==t.note&&D({note:f})};U("note"),b.ui.openPopover(({close:T})=>o.createElement(ai,{initial:t.note,onInput:_=>{f=_},onDone:()=>{k(),T()}}),{anchor:g,align:"start",gap:4},{className:"todo-cell-popover",ariaLabel:d("todo.edit.notes"),width:360,beforeDismiss:()=>(k(),!0)}).catch(()=>{}).finally(()=>U(T=>T==="note"?null:T))},O=g=>{switch(g){case"note":return o.createElement("td",{className:W("note"),title:x||void 0},o.createElement("button",{type:"button",className:"todo-table-edit-btn",disabled:s,"aria-label":d("todo.table.editCell",{p0:d("todo.table.note")}),onClick:f=>z(f.currentTarget)},x?o.createElement("span",{className:"todo-table-note-text"},x):G("note",null,d("todo.table.note"))));case"group":return o.createElement("td",{className:W("group")},o.createElement("button",{type:"button",className:"todo-table-edit-btn",disabled:s,"aria-label":d("todo.table.editCell",{p0:d("todo.table.group")}),onClick:f=>!L&&q("group",b.ui.openMenu([{label:d("todo.chip.noGroup"),type:"radio",checked:!t.group,onSelect:()=>D({group:void 0})},...jt(Le(r),r,k=>({label:k,type:"radio",checked:t.group===k,color:De(k,r),onSelect:()=>D({group:k})}))],{anchor:f.currentTarget,align:"start"}))},t.group?o.createElement(kr,{name:t.group,groups:r}):G("group",null,d("todo.table.group"))));case"priority":return o.createElement("td",{className:W("priority")},o.createElement("button",{type:"button",className:`todo-table-cell-btn${t.priority==="normal"?" muted":""}`,disabled:s,title:d("todo.table.priority"),onClick:f=>!L&&q("priority",b.ui.openMenu(Kt.map(k=>({label:Fe(k),icon:o.createElement(rt,{priority:k}),type:"radio",checked:t.priority===k,onSelect:()=>D({priority:k})})),{anchor:f.currentTarget}))},o.createElement(rt,{priority:t.priority}),o.createElement("span",null,Fe(t.priority))));case"due":return o.createElement("td",{className:W("due")},o.createElement("button",{type:"button",className:`todo-table-cell-btn todo-table-due-text${j?" is-overdue":""}`,disabled:s,"aria-label":d("todo.table.editCell",{p0:d("todo.table.due")}),title:t.dueDate?H?`${Ne(t.dueDate,N)}${t.startTime?` ${t.startTime}`:""} \u2192 ${Ne(H,N)}${t.endTime?` ${t.endTime}`:""}`:Ne(t.dueDate,N):d("todo.field.dueDate"),onClick:f=>Y("due",f.currentTarget,d("todo.field.dueDate"),()=>o.createElement(mi,{todo:t,onPatch:k=>{D(k)}}),272)},H?o.createElement("span",null,`${cr(t.dueDate,N)}${t.startTime?` ${t.startTime}`:""} \u2192 ${cr(H,N)}${t.endTime?` ${t.endTime}`:""}`):o.createElement(o.Fragment,null,o.createElement("span",null,$),t.startTime&&o.createElement("span",{className:"todo-table-time"},t.startTime))));case"flagged":return o.createElement("td",{className:W("flagged")},o.createElement("button",{type:"button",className:`todo-table-flag-btn${t.flagged?" on":""}`,"aria-pressed":!!t.flagged,disabled:s,"aria-label":d("todo.flag"),title:d(t.flagged?"todo.flagged":"todo.flag"),onClick:()=>{L||D({flagged:!t.flagged})}},o.createElement(ve,null)));case"location":return o.createElement("td",{className:W("location")},o.createElement("button",{type:"button",className:"todo-table-cell-btn todo-table-edit-btn",disabled:s,"aria-label":d("todo.table.editCell",{p0:d("todo.table.location")}),title:t.location?.name??d("todo.field.location"),onClick:f=>Y("location",f.currentTarget,d("todo.field.location"),()=>o.createElement(li,{todo:t,onPatch:k=>{D(k)}}),300)},t.location?o.createElement(o.Fragment,null,o.createElement(je,null),o.createElement("span",null,t.location.name)):G("location",o.createElement(je,null),d("todo.field.location"))));case"tags":return o.createElement("td",{className:W("tags"),title:t.tags?.map(f=>`#${f}`).join(" ")||void 0},o.createElement("button",{type:"button",className:"todo-table-edit-btn",disabled:s,"aria-label":d("todo.table.editCell",{p0:d("todo.table.tags")}),onClick:f=>Y("tags",f.currentTarget,d("todo.edit.tags"),()=>o.createElement(di,{todo:t,onPatch:k=>{D(k)}}),280)},t.tags?.length?t.tags.map(f=>o.createElement("span",{key:f,className:"todo-table-tag"},"#",f)):G("tags",null,d("todo.table.tags"))))}};return o.createElement("tr",{ref:y,className:`todo-table-row${t.completed?" completed":""}${l?" selected":""}${K||B?" is-editing":""}`,"data-todo-id":t.id,"data-status":C,"aria-selected":l,tabIndex:0,onContextMenu:g=>ui(g,{todo:t,groupNames:Le(r),setOpenId:i.setMenuId,onEdit:()=>i.openDetail(t.id),onPatch:D,onRequestDelete:()=>no(t,i.removeTodo),disabled:s}),onKeyDown:g=>{g.target===g.currentTarget&&(g.key==="ArrowDown"||g.key==="ArrowUp"?(g.preventDefault(),m(t.id,g.key==="ArrowDown"?1:-1)):g.key==="Enter"?(g.preventDefault(),i.openDetail(t.id)):g.key===" "?(g.preventDefault(),c(t.id,!1)):g.key==="Escape"&&(h(),g.currentTarget.blur()))},onClickCapture:g=>{p||b.ui.hasModKey(g)||g.shiftKey||g.target.closest(".todo-table-select, .todo-table-flag-btn")||(g.stopPropagation(),u(t.id),g.currentTarget.focus({preventScroll:!0}))},onClick:g=>{g.target.closest(gm)||(b.ui.hasModKey(g)||g.shiftKey)&&c(t.id,g.shiftKey)},onDoubleClick:g=>{let f=!!g.target.closest(".todo-table-title-btn");f&&v.current&&(clearTimeout(v.current),v.current=null),!(!f&&g.target.closest(gm)||b.ui.hasModKey(g)||g.shiftKey)&&i.openDetail(t.id)}},o.createElement("td",{className:"todo-table-select"},S),n.map(g=>o.createElement(o.Fragment,{key:g},g==="title"?o.createElement("td",{className:"todo-table-title"},B?o.createElement("input",{className:"todo-table-new-input todo-table-title-input",value:A,autoFocus:!0,"aria-label":d("todo.table.title"),onChange:f=>I(f.target.value),onBlur:P,onKeyDown:f=>{f.nativeEvent.isComposing||(f.key==="Enter"?(f.preventDefault(),P()):f.key==="Escape"&&(f.preventDefault(),I(t.title),M(!1)))}}):o.createElement("button",{type:"button",className:"todo-table-edit-btn todo-table-title-btn",disabled:s,"aria-label":d("todo.table.editTitle",{p0:t.title}),onClick:f=>{if(b.ui.hasModKey(f)||f.shiftKey){c(t.id,f.shiftKey);return}f.detail>1||(v.current&&clearTimeout(v.current),!L&&(v.current=setTimeout(()=>{v.current=null,F.current&&(I(t.title),M(!0))},220)))}},w?o.createElement("span",{className:"todo-table-title-text",dangerouslySetInnerHTML:{__html:w}}):o.createElement("span",{className:"todo-table-title-text"},t.title))):O(g))),o.createElement("td",{className:"todo-table-actions"},t.source&&o.createElement("span",{className:"todo-flag-mark todo-source-mark",title:d("todo.sources.from",{p0:t.source.name}),"aria-label":d("todo.sources.from",{p0:t.source.name})},o.createElement(bt,{icon:t.source.icon}))))});function vy(e){return e.split(/\r?\n/).map(t=>t.trim().replace(/^(?:[-*+•]|\d+[.)])\s+/,"").replace(/^\[[ xX]?\]\s*/,"").trim()).filter(Boolean)}function bm({order:e,groups:t,c:r,newTaskPatch:n,active:i,onActivate:s,onRemove:a}){let[l,p]=o.useState(""),[c,u]=o.useState({}),m=o.useRef(null),h=o.useRef(null),y=o.useRef(!1);o.useEffect(()=>{let M=()=>{let A=m.current;A&&(!A.ownerDocument.hasFocus()&&!/jsdom/i.test(navigator.userAgent)&&A.ownerDocument.defaultView?.focus(),A.focus())};M();let v=window.setTimeout(M,60);return()=>window.clearTimeout(v)},[]);let w=o.useRef({draft:l,draftFields:c,create:r.create,newTaskPatch:n});w.current={draft:l,draftFields:c,create:r.create,newTaskPatch:n};let x=o.useRef(!1),S=o.useRef(!1),C=async(M,v)=>{let{draftFields:A,create:I,newTaskPatch:P}=w.current,K=ae(new Date);for(let U of M){let q=fs(U,K);if(!q.title)continue;let Y=q.dueDate||A.dueDate;await I(q.title,void 0,{background:v,patch:{...P?.(),priority:q.priority!=="normal"?q.priority:A.priority??q.priority,...Y?{dueDate:Y}:{},...A.group?{group:A.group}:{},...A.flagged?{flagged:!0}:{},...A.note?.trim()?{note:A.note}:{},...A.location?{location:A.location}:{},...A.tags?.length?{tags:A.tags}:{},...A.status?Ie(A.status):{}}})}},L=async M=>{x.current=!0;try{await C(M,!1)}finally{x.current=!1}p(""),m.current?.focus()},D=()=>{S.current=!0,a()},E=()=>{if(S.current||x.current)return;S.current=!0;let M=w.current.draft;M.trim()&&C([M],!0),a()};o.useEffect(()=>()=>{S.current||x.current||!w.current.draft.trim()||(S.current=!0,C([w.current.draft],!0))},[]);let N=()=>{window.setTimeout(()=>{let M=h.current?.ownerDocument;y.current||!M||!M.hasFocus()||h.current?.contains(M.activeElement)||E()},0)};o.useEffect(()=>{let M=A=>{y.current||h.current?.contains(A.target)||E()},v=h.current?.ownerDocument;return v?.addEventListener("pointerdown",M,!0),()=>v?.removeEventListener("pointerdown",M,!0)});let $=o.useRef(i);o.useEffect(()=>{$.current&&!i&&E(),$.current=i});let j=M=>{y.current=!0,M.catch(()=>{}).finally(()=>{y.current=!1,m.current?.focus()})},H=M=>{switch(M){case"due":{let v=c.dueDate,A=v?ze(v,ae(new Date),{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},b.ui.language(),b.getState().dateFormat):"";return o.createElement("td",{key:M,className:"todo-table-due"},o.createElement("button",{type:"button",className:"todo-table-cell-btn todo-table-due-text",disabled:r.creating,"aria-label":d("todo.table.editCell",{p0:d("todo.table.due")}),onClick:I=>j(b.ui.pickDateTime({mode:"date",value:v??"",ariaLabel:d("todo.field.dueDate")},{anchor:I.currentTarget,align:"start",gap:4}).then(P=>{P!==null&&u(K=>({...K,dueDate:P||void 0}))}))},A?o.createElement("span",null,A):o.createElement("span",{className:"todo-table-new-hint"},d("todo.table.due"))))}case"priority":{let v=c.priority??"normal";return o.createElement("td",{key:M,className:"todo-table-priority"},o.createElement("button",{type:"button",className:`todo-table-cell-btn${v==="normal"?" muted":""}`,disabled:r.creating,title:d("todo.table.priority"),onClick:A=>j(b.ui.openMenu(Kt.map(I=>({label:Fe(I),icon:o.createElement(rt,{priority:I}),type:"radio",checked:v===I,onSelect:()=>u(P=>({...P,priority:I}))})),{anchor:A.currentTarget}))},o.createElement(rt,{priority:v}),o.createElement("span",null,Fe(v))))}case"group":return o.createElement("td",{key:M,className:"todo-table-group"},o.createElement("button",{type:"button",className:"todo-table-edit-btn",disabled:r.creating,"aria-label":d("todo.table.editCell",{p0:d("todo.table.group")}),onClick:v=>j(b.ui.openMenu([{label:d("todo.chip.noGroup"),type:"radio",checked:!c.group,onSelect:()=>u(A=>({...A,group:void 0}))},...jt(Le(t),t,A=>({label:A,type:"radio",checked:c.group===A,color:De(A,t),onSelect:()=>u(I=>({...I,group:A}))}))],{anchor:v.currentTarget,align:"start"}))},c.group?o.createElement(kr,{name:c.group,groups:t}):o.createElement("span",{className:"todo-table-new-hint"},d("todo.table.group"))));case"flagged":return o.createElement("td",{key:M,className:"todo-table-flagged"},o.createElement("button",{type:"button",className:`todo-table-flag-btn${c.flagged?" on":""}`,"aria-pressed":!!c.flagged,disabled:r.creating,"aria-label":d("todo.flag"),onClick:()=>u(v=>({...v,flagged:!v.flagged||void 0}))},o.createElement(ve,null)));case"note":return o.createElement("td",{key:M,className:"todo-table-note",title:c.note||void 0},o.createElement("button",{type:"button",className:"todo-table-edit-btn",disabled:r.creating,"aria-label":d("todo.table.editCell",{p0:d("todo.table.note")}),onClick:v=>{let A=c.note??"",I=()=>u(P=>({...P,note:A||void 0}));j(b.ui.openPopover(({close:P})=>o.createElement(ai,{initial:c.note??"",onInput:K=>{A=K},onDone:()=>{I(),P()}}),{anchor:v.currentTarget,align:"start",gap:4},{className:"todo-cell-popover",ariaLabel:d("todo.edit.notes"),width:360,beforeDismiss:()=>(I(),!0)}))}},c.note?o.createElement("span",{className:"todo-table-note-text"},Er(c.note)):o.createElement("span",{className:"todo-table-new-hint"},d("todo.table.note"))));case"location":return o.createElement("td",{key:M,className:"todo-table-location"},o.createElement("button",{type:"button",className:"todo-table-cell-btn todo-table-edit-btn",disabled:r.creating,"aria-label":d("todo.table.editCell",{p0:d("todo.table.location")}),onClick:v=>j(b.ui.openPopover(()=>o.createElement(li,{todo:{location:c.location},onPatch:A=>u(I=>({...I,location:A.location}))}),{anchor:v.currentTarget,align:"start",gap:4},{className:"todo-cell-popover",ariaLabel:d("todo.field.location"),width:300}))},c.location?o.createElement(o.Fragment,null,o.createElement(je,null),o.createElement("span",null,c.location.name)):o.createElement("span",{className:"todo-table-new-hint"},d("todo.field.location"))));case"tags":return o.createElement("td",{key:M,className:"todo-table-tags"},o.createElement("button",{type:"button",className:"todo-table-edit-btn",disabled:r.creating,"aria-label":d("todo.table.editCell",{p0:d("todo.table.tags")}),onClick:v=>j(b.ui.openPopover(()=>o.createElement(di,{todo:{tags:c.tags??[]},onPatch:A=>u(I=>({...I,tags:A.tags}))}),{anchor:v.currentTarget,align:"start",gap:4},{className:"todo-cell-popover",ariaLabel:d("todo.edit.tags"),width:280}))},c.tags?.length?c.tags.map(v=>o.createElement("span",{key:v,className:"todo-table-tag"},"#",v)):o.createElement("span",{className:"todo-table-new-hint"},d("todo.table.tags"))));default:return o.createElement("td",{key:M,className:`todo-table-${M}`})}},F=c.status?Pt().find(M=>M.status===c.status):void 0,B=M=>j(b.ui.openMenu(Pt().map(v=>({label:v.label,icon:o.createElement(we,{status:v.status,dotCls:v.cls,color:v.color}),type:"radio",checked:v.status===null?!c.status:v.status===c.status,onSelect:()=>u(A=>({...A,status:v.status}))})),{anchor:M}));return o.createElement("tr",{className:"todo-table-new-row",ref:h,onBlur:N,onFocus:s},o.createElement("td",{className:"todo-table-select"},o.createElement("button",{type:"button",className:"todo-table-new-status",disabled:r.creating,"aria-label":d("todo.table.status"),title:F?.label??d("todo.table.status"),onClick:M=>B(M.currentTarget)},F?o.createElement(we,{status:F.status,dotCls:F.cls}):o.createElement("span",{className:"todo-table-new-circle","aria-hidden":"true"}))),e.map(M=>M==="title"?o.createElement("td",{key:M,className:"todo-table-title"},o.createElement("input",{ref:m,className:"todo-table-new-input",value:l,disabled:r.creating,placeholder:d("todo.table.newRow"),"aria-label":d("auto.184c39d1837f"),onChange:v=>p(v.target.value),onKeyDown:v=>{v.nativeEvent.isComposing||(v.key==="Enter"?(v.preventDefault(),l.trim()?L([l]):D()):v.key==="Escape"&&(v.preventDefault(),D()))},onPaste:v=>{let A=v.clipboardData.getData("text/plain");/\r?\n/.test(A.trim())&&(v.preventDefault(),L(vy(`${l}${A}`)))}})):H(M)),o.createElement("td",{className:"todo-table-actions"}))}function ym({todos:e,groups:t,c:r,sort:n,onSort:i,resetKey:s,empty:a,sectionOf:l,composeSignal:p=0,newTaskPatch:c,instanceId:u}){let[m,h]=Di(),y=m.filter(R=>R!=="title"),[w,x]=o.useState(null),[S,C]=o.useState(null),L=R=>({className:`${w===R?" is-dragging":""}${S?.id===R?S.after?" col-drop-after":" col-drop-before":""}`,props:{draggable:!0,onDragStart:X=>{if(X.target.closest(".todo-col-resize")){X.preventDefault();return}X.dataTransfer.effectAllowed="move",X.dataTransfer.setData("text/plain",R);let se=X.currentTarget.ownerDocument,pe=se.createElement("div");pe.className="todo-col-drag-chip",pe.textContent=d(Ai(R)),se.body.appendChild(pe),X.dataTransfer.setDragImage?.(pe,Math.round(pe.offsetWidth/2),Math.round(pe.offsetHeight/2)),window.setTimeout(()=>pe.remove(),0),x(R)},onDragOver:X=>{if(!w||w===R)return;X.preventDefault(),X.dataTransfer.dropEffect="move";let se=X.currentTarget.getBoundingClientRect();C({id:R,after:X.clientX>se.left+se.width/2})},onDrop:X=>{if(X.preventDefault(),w&&S&&w!==S.id){let se=m.filter(pe=>pe!==w);se.splice(se.indexOf(S.id)+(S.after?1:0),0,w),h(se)}x(null),C(null)},onDragEnd:()=>{x(null),C(null)}}}),D=o.useRef(null),E=sm(D,e.some(R=>!!Ee(R))),[N,$]=Sn("pageColumnWidths",cm),[j,H]=o.useState({}),F=im(D,e),B=Object.fromEntries(Object.entries({tags:F,...N,...j}).map(([R,X])=>[R,Math.max(X,E.mins[R])])),M=R=>R==="due"?E.due:R==="priority"?E.priority:R==="flagged"?E.flagged:B[R]??Go[R],[v,A]=Sn("pageRowsPerPage",lm),[I,P]=o.useState([]),[K,U]=o.useState(null),q=o.useRef(1),Y=o.useRef(null);o.useEffect(()=>{if(!p)return;let R=q.current++;P(X=>[R,...X]),U(R),z(0),Y.current?.scrollTo?.({top:0})},[p]);let G=R=>P(X=>X.filter(se=>se!==R)),[W,z]=o.useState(0),[O,g]=o.useState(s);O!==s&&(g(s),z(0));let[f,k]=o.useState(()=>new Set),T=o.useRef(null),_=Math.max(1,Math.ceil(e.length/v)),V=Math.min(W,_-1),Q=e.slice(V*v,(V+1)*v),ie=o.useMemo(()=>e.filter(R=>f.has(R.id)),[e,f]),ce=o.useMemo(()=>e.reduce((R,X)=>R+(X.completed?1:0),0),[e]),te=Ge(),fe=o.useSyncExternalStore(te.subscribe,te.get,te.get),Ze=o.useCallback(R=>{let X=e.findIndex(se=>se.id===R);X>=0&&z(Math.floor(X/v))},[e,v]);o.useLayoutEffect(()=>{fe?.todoId&&Ze(fe.todoId)},[fe,Ze]),o.useLayoutEffect(()=>{r.editingId&&Ze(r.editingId)},[r.editingId]);let Ke=(R,X)=>{k(se=>{let pe=new Set(se);for(let Be of R)X?pe.add(Be):pe.delete(Be);return pe})},dt=hi("main_workspace"),Ve=o.useRef({rows:Q,selection:f,todos:e,pageSize:v,currentId:dt,instanceId:u});Ve.current={rows:Q,selection:f,todos:e,pageSize:v,currentId:dt,instanceId:u};let Nd=o.useCallback((R,X)=>{let{rows:se,selection:pe,currentId:Be}=Ve.current,Dt=se.findIndex(mo=>mo.id===R),Oi=X?se.findIndex(mo=>mo.id===T.current):-1;!pe.size&&Be&&Be!==R&&se.some(mo=>mo.id===Be)&&Ke([Be],!0),Oi>=0?Ke(se.slice(Math.min(Oi,Dt),Math.max(Oi,Dt)+1).map(mo=>mo.id),!0):Ke([R],!pe.has(R)),T.current=R},[]),Om=o.useCallback(R=>{k(X=>X.size?new Set:X),T.current=R,_o(R,"main_workspace"),b.workspace.showProperties(Ve.current.instanceId,{segmentId:gi})},[]),[Pi,Pd]=o.useState(null),Mm=o.useCallback((R,X)=>{let{todos:se,pageSize:pe}=Ve.current,Be=se[se.findIndex(Dt=>Dt.id===R)+X];!Be||!se.some(Dt=>Dt.id===R)||(k(Dt=>Dt.size?new Set:Dt),T.current=Be.id,_o(Be.id,"main_workspace"),z(Math.floor(se.indexOf(Be)/pe)),Pd(Be.id))},[]);o.useLayoutEffect(()=>{if(!Pi)return;let R=[...D.current?.querySelectorAll(".todo-table-row")??[]].find(X=>X.dataset.todoId===Pi);R&&(R.focus({preventScroll:!0}),R.scrollIntoView?.({block:"nearest"}),Pd(null))},[Pi,Q]);let Ld=o.useCallback(()=>{k(R=>R.size?new Set:R),_o(null,"main_workspace")},[]),_m=yi(),Gm=wi(t),zm=()=>{for(let R of ie)r.patchTodo(R.id,Ie("completed"));k(new Set)},Rm=async()=>{let R=ie.map(se=>se.id);await b.ui.confirm({title:d("todo.table.deleteTitle",{count:R.length}),message:d("todo.table.deleteMessage",{count:R.length}),actions:[{label:d("auto.77dfd2135f4d"),value:"cancel",variant:"ghost"},{label:d("auto.f6fdbe48dc54"),value:"delete",variant:"danger"}]})==="delete"&&(await Promise.all(R.map(se=>r.removeTodo(se))),k(new Set))},Od=(R,X)=>o.createElement(fm,{id:R,label:X,min:E.mins[R],onDrag:(se,pe)=>H(Be=>({...Be,[se]:pe})),onCommit:(se,pe)=>{H({}),$({...N,[se]:pe})},onReset:se=>{H({});let pe={...N};delete pe[se],$(pe)}}),Fm=R=>{let X=d(Ci[R]),se=Ii.includes(R);return o.createElement(Cd,{field:R==="note"?"notes":R,label:X,className:`todo-table-${R}${L(R).className}`,thProps:L(R).props,sort:n,onSort:i,width:se?B[R]:void 0,resize:se?Od(R,X):void 0})},$m=o.useMemo(()=>{if(!l)return null;let R=new Map;for(let X of e){let se=l(X);R.set(se,(R.get(se)??0)+1)}return R},[e,l]),Li=[],Md=null;for(let R of Q){let X=l?.(R)??null;X&&X!==Md&&Li.push(o.createElement("tr",{className:`todo-table-section todo-table-section-${X}`,key:`section:${X}`},o.createElement("td",{className:"todo-table-select"},o.createElement("span",{className:"todo-table-section-text"},o.createElement("span",{className:"todo-table-section-label"},d(ou[X])),o.createElement("span",{className:"todo-table-section-count"},$m?.get(X)??0))),m.map(se=>o.createElement("td",{key:se,className:`todo-table-${se}`})),o.createElement("td",{className:"todo-table-actions"}))),Md=X,Li.push(o.createElement(hm,{key:R.id,todo:R,groups:Gm,columns:m,actions:r.actions,pending:r.pendingIds.has(R.id),env:_m,selected:f.has(R.id)||dt===R.id,current:dt===R.id,onPick:Nd,onSelect:Om,onMove:Mm,onClear:Ld}))}return o.createElement("div",{className:"todo-table-shell"},o.createElement("div",{className:"todo-table-scroll",ref:Y,onClick:R=>{R.target.closest("tr, button, input")||Ld()}},o.createElement("table",{ref:D,className:"todo-table","data-dragging-col":w??void 0,style:{minWidth:dm+(B.title??am)+y.reduce((R,X)=>R+M(X),0),"--todo-due-width":`${E.due}px`,"--todo-priority-width":`${E.priority}px`,"--todo-flagged-width":`${E.flagged}px`}},o.createElement("thead",null,o.createElement("tr",null,o.createElement("th",{className:"todo-table-select"},o.createElement(um,null)),m.map(R=>o.createElement(o.Fragment,{key:R},R==="title"?o.createElement(Cd,{field:"name",label:d("todo.table.title"),className:`todo-table-title${L("title").className}`,thProps:L("title").props,sort:n,onSort:i,width:B.title,resize:Od("title",d("todo.table.title"))}):Fm(R))),o.createElement("th",{className:"todo-table-actions",style:B.title?{width:"auto",minWidth:24}:void 0}))),o.createElement("tbody",null,I.map(R=>o.createElement(bm,{key:R,order:m,groups:t,c:r,newTaskPatch:c,active:K===R,onActivate:()=>U(R),onRemove:()=>G(R)})),Li)),!Q.length&&!I.length&&o.createElement("div",{className:"todo-table-empty-state"},a)),o.createElement("div",{className:"todo-table-footer"},o.createElement("div",{className:"todo-table-selection"},o.createElement("span",null,ie.length?d("todo.table.selectedCount",{count:ie.length}):d(e.length===1?"todo.table.oneTask":"todo.table.taskCount",{count:e.length})),!ie.length&&o.createElement("span",{className:"todo-table-done-count"},d("todo.table.completedCount",{count:ce})),ie.length>0&&o.createElement(o.Fragment,null,o.createElement("button",{type:"button",className:"todo-table-bulk",onClick:zm},d("todo.table.complete")),o.createElement("button",{type:"button",className:"todo-table-bulk danger",onClick:()=>{Rm()}},d("auto.f6fdbe48dc54")))),o.createElement("div",{className:"todo-table-pagination"},o.createElement("span",{className:"todo-table-rows-label"},d("todo.table.rowsPerPage")),o.createElement("button",{type:"button",className:"todo-table-page-size","aria-label":d("todo.table.rowsPerPage"),onClick:R=>{b.ui.openMenu(Ei.map(X=>({label:String(X),type:"radio",checked:X===v,onSelect:()=>{A(X),z(0)}})),{anchor:R.currentTarget,align:"start"})}},o.createElement("span",null,v),o.createElement(hr,null)),_>1&&o.createElement("span",{className:"todo-table-page"},d("todo.table.page",{page:V+1,pages:_})),_>1&&o.createElement("div",{className:"todo-table-pager"},o.createElement("button",{type:"button",className:"todo-table-page-btn",disabled:V===0,"aria-label":d("todo.table.firstPage"),title:d("todo.table.firstPage"),onClick:()=>z(0)},o.createElement(_u,null)),o.createElement("button",{type:"button",className:"todo-table-page-btn",disabled:V===0,"aria-label":d("todo.table.previousPage"),title:d("todo.table.previousPage"),onClick:()=>z(V-1)},o.createElement(Mu,null)),o.createElement("button",{type:"button",className:"todo-table-page-btn",disabled:V>=_-1,"aria-label":d("todo.table.nextPage"),title:d("todo.table.nextPage"),onClick:()=>z(V+1)},o.createElement(nn,null)),o.createElement("button",{type:"button",className:"todo-table-page-btn",disabled:V>=_-1,"aria-label":d("todo.table.lastPage"),title:d("todo.table.lastPage"),onClick:()=>z(_-1)},o.createElement(Gu,null))))))}var xy={group:e=>e.group??void 0,notes:e=>Er(e.note)||void 0,status:e=>Eo().indexOf(ke(e)),location:e=>e.location?.name||void 0,tags:e=>e.tags?.[0]},wm=({navigation:e,instanceId:t})=>{let{dateFormat:r,activePluginTab:n}=at("dateFormat","activePluginTab"),{selectedDate:i,selectedDateRange:s}=oi(),a=it(),l=ei(),p=o.useMemo(()=>Mo(t),[t]),c=p??l,u=n?.pluginId===b.pluginId&&n.instanceId===t,m=Ys();o.useEffect(()=>{if(!p)return e.setController({canGoBack:m.canGoBack,canGoForward:m.canGoForward,goBack:()=>xr(-1),goForward:()=>xr(1)}),()=>e.setController(null)},[e,p,m.canGoBack,m.canGoForward]);let[h,y]=Zs(),[w,x]=o.useState(()=>!!h.trim()),S=o.useRef(null),C=()=>{x(!0),window.setTimeout(()=>S.current?.focus(),0)},L=()=>{y(""),x(!1)},[D,E]=tp(),{field:N,dir:$}=D,[j]=$t(),[H]=Rt(),[F]=kn(),B=Ar("due","asc");Uo(B.openDetail),o.useEffect(()=>{if(!(B.loading||p))if(c.kind==="groups"){let f=new Set(Le(a));!c.includeUngrouped&&!c.names.some(k=>f.has(k))&&ot(Te)}else c.kind==="tag"&&(B.todos.some(f=>f.tags?.includes(c.name))||ot(Te))},[B.loading,B.todos,a,c,p]);let M=St(),v=ri(c);o.useEffect(()=>{b.workspace.setMainTabTitle(v,t)},[v,t]);let A=o.useMemo(()=>xi(B.todos,{view:c,showCompleted:j,today:M,statusFilter:H,priorities:F,search:h,selectedDate:i,selectedDateRange:s}),[B.todos,c,j,H,F,h,i,s,M]),{ordered:I,sectionOf:P}=o.useMemo(()=>{let f=N==="group"?_=>_.group?ts(_.group,a):void 0:xy[N];if(f)return{ordered:Qc(A,f,$),sectionOf:void 0};if(N!=="auto")return{ordered:lr(A,N,$),sectionOf:void 0};if(c.kind==="smart"&&c.id==="completed")return{ordered:nu(A).flatMap(_=>_.todos),sectionOf:void 0};let k=ms(A,M),T=new Map;for(let _ of ur)for(let V of k[_])T.set(V.id,_);return{ordered:ur.flatMap(_=>k[_]),sectionOf:_=>T.get(_.id)??"someday"}},[A,N,$,c,M,a]),K=[yt(c),h,JSON.stringify(H),F.join(),j,N,$,i??"",s?.start??"",s?.end??""].join("|"),U=()=>{b.workspace.patchTimeControl({selectedDate:null,rangeStart:null,rangeEnd:null})},[q,Y]=o.useState(0),G=()=>Y(f=>f+1),W=()=>{let f={};return c.kind==="groups"&&c.names.length===1&&!c.includeUngrouped&&(f.group=c.names[0]),c.kind==="smart"&&(c.id==="today"||c.id==="week")&&(f.dueDate=M),c.kind==="smart"&&c.id==="flagged"&&(f.flagged=!0),f},z=Le(a),O=[{label:d("todo.fab.newTodo"),icon:o.createElement(gt,null),onSelect:G},...z.length?[{label:d("todo.fab.newTodoIn"),icon:o.createElement(ks,null),submenu:jt(z,a,f=>({label:f,onSelect:k=>{let T={kind:"groups",names:[f]};k?.newTab||p?(Sr(T,k?.newTab===!0),dl()):(ot(T),G())}}))}]:[],{type:"separator"},{label:d("todo.group.manage"),icon:o.createElement(Ds,null),onSelect:()=>{ki()}},{type:"separator"},{label:d("auto.fb3a16f382f8"),icon:o.createElement(Mt,null),onSelect:()=>{navigator.clipboard.writeText(b.workspace.buildOwnLink(Js(c)))}},{label:d("auto.c7f73bb54d92"),icon:o.createElement(Nu,null),onSelect:()=>b.workspace.openOwnSettings()}],g=t??"";return o.useEffect(()=>{(u||n?.pluginId!==b.pluginId)&&yd(O,g)}),o.useEffect(()=>()=>yd(null,g),[g]),o.createElement("div",{className:"todo-page"},o.createElement("div",{className:`todo-page-appbar${w?" is-searching":""}`},w?o.createElement("div",{className:"todo-page-search"},o.createElement(Ot,{className:"todo-page-search-icon"}),o.createElement("input",{ref:S,className:"todo-page-search-input",value:h,onChange:f=>y(f.target.value),onKeyDown:f=>{f.key==="Escape"&&(f.preventDefault(),L())},onBlur:()=>{h.trim()||x(!1)},placeholder:d("todo.table.filterPlaceholder"),"aria-label":d("auto.e0345e9d3092")})):o.createElement("span",{className:"todo-page-appbar-spacer","aria-hidden":"true"}),(s||i)&&o.createElement("button",{type:"button",className:"todo-page-date-filter",title:d("auto.f93fb4b1ab19"),onClick:U},o.createElement("span",null,s?`${Ne(s.start,r)} \u2013 ${Ne(s.end,r)}`:Ne(i,r)),o.createElement(be,null)),o.createElement("div",{className:"todo-page-appbar-actions"},o.createElement("button",{type:"button",className:`todo-page-appbar-btn${!w&&h.trim()?" active":""}`,"aria-label":w?d("auto.67300d0fed7c"):d("auto.e0345e9d3092"),title:w?d("auto.67300d0fed7c"):d("auto.e0345e9d3092"),onMouseDown:f=>{w&&f.preventDefault()},onClick:w?L:C},w?o.createElement(be,null):o.createElement(Ot,null)),o.createElement(Ti,null),o.createElement(pm,null),o.createElement(mm,null),o.createElement("button",{type:"button",className:"todo-page-appbar-btn todo-page-add","aria-label":d("todo.fab.newTodo"),title:d("todo.fab.newTodo"),onClick:G},o.createElement(gt,null)))),B.loading?o.createElement("div",{className:"right-sidebar-empty"},o.createElement("p",null,d("auto.b5868978587a"))):o.createElement(ym,{todos:I,groups:a,c:B,sort:D,onSort:E,resetKey:K,empty:d("todo.table.empty"),sectionOf:P,composeSignal:q,newTaskPatch:W,instanceId:t}),o.createElement(Dr,{c:B}))};var Tm=10080;function vm(e){let t=/^(\d{1,3}):([0-5]\d)$/.exec(e.trim());if(!t)return null;let r=Number(t[1])*60+Number(t[2]);return r<=Tm?r:null}function xm(e){return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`}function Sm(){let e=()=>{let y=b.settings.get().reminderOffsets;return Array.isArray(y)?y.filter(w=>Number.isInteger(w)&&w>=0&&w<=Tm).slice(0,1):[10]},[t,r]=o.useState(e);o.useEffect(()=>b.settings.subscribe(()=>r(e())),[]);let{Row:n,Section:i,SelectField:s}=b.ui.settings,a=t.length?"custom":"off",[l,p]=o.useState(()=>xm(t[0]??10)),[c,u]=o.useState(!1);o.useEffect(()=>{t.length&&(p(xm(t[0])),u(!1))},[t[0]]);let m=y=>{r(y),b.settings.set("reminderOffsets",y)},h=()=>{let y=vm(l);if(y===null){u(!0);return}u(!1),y!==t[0]&&m([y])};return o.createElement(i,{title:d("reminders.title")},o.createElement(n,{title:d("reminders.defaultTitle"),description:d("reminders.defaultDesc")},o.createElement(s,{className:"todo-reminder-mode",ariaLabel:d("reminders.defaultTitle"),value:a,onChange:y=>m(y==="off"?[]:[vm(l)??10]),options:[{value:"off",label:d("reminders.off")},{value:"custom",label:d("reminders.custom")}]})),a==="custom"&&o.createElement(n,{title:d("reminders.timeBefore"),description:c?o.createElement("span",{className:"todo-reminder-note is-error",role:"alert"},d("reminders.timeInvalid")):d("reminders.timeBeforeDesc")},o.createElement("input",{className:`settings-control todo-reminder-time${c?" invalid":""}`,type:"text",inputMode:"numeric",value:l,placeholder:"0:10","aria-label":d("reminders.timeBefore"),"aria-invalid":c||void 0,maxLength:6,onChange:y=>{p(y.currentTarget.value.replace(/[^\d:]/g,"").replace(/:(?=.*:)/g,"")),u(!1)},onBlur:h,onKeyDown:y=>{y.key==="Enter"&&(y.preventDefault(),h())}})))}function Ni(e){let[t,r]=o.useState(e);return o.useEffect(()=>b.settings.subscribe(()=>r(e())),[e]),[t,r]}function zo({initial:e,onCommit:t,onType:r,onEnter:n,placeholder:i,ariaLabel:s,disabled:a,className:l="todo-settings-text",invalid:p}){let c=o.useRef(!1);return o.createElement("input",{className:`settings-control ${l}${p?" invalid":""}`,"aria-invalid":p||void 0,type:"text",defaultValue:e,placeholder:i,"aria-label":s,disabled:a,autoComplete:"off",spellCheck:!1,onChange:u=>r?.(u.currentTarget.value),onBlur:u=>{if(c.current){c.current=!1;return}t(u.currentTarget.value)},onKeyDown:u=>{if(u.key==="Enter"){if(u.preventDefault(),n){t(u.currentTarget.value),n();return}u.currentTarget.blur()}else u.key==="Escape"&&(u.preventDefault(),u.currentTarget.value=e,r?.(e),c.current=!0,u.currentTarget.blur())}})}var Ty={scheduled:()=>o.createElement(gr,null),today:()=>o.createElement(tn,null),week:()=>o.createElement(_s,null),flagged:()=>o.createElement(ve,null),all:()=>o.createElement(on,null),completed:()=>o.createElement(Ue,null)};function km(){let{ColorField:e,Section:t,SelectField:r,Toggle:n,useReorderDrag:i}=b.ui.settings,[s,a]=Ni(Bs),l=[{value:"auto",label:d("todo.settings.textAuto")},{value:"white",label:d("todo.settings.textWhite"),color:"#ffffff"},{value:"black",label:d("todo.settings.textBlack"),color:"#000000"}],p=y=>{a(y),Ju(y)},c=s.order.filter(y=>!s.hidden.includes(y)).length,u=s.order.map(y=>dn(y,s)),m=i({items:u,indicatorOnly:!0,getId:y=>y.id,getLabel:y=>d(y.labelKey),onReorder:y=>p({...s,order:y.map(w=>w.id)})}),h=(y,w)=>{if(w){p({...s,hidden:s.hidden.filter(C=>C!==y)});return}if(c<=1)return;let x={...s,hidden:[...s.hidden,y]};p(x);let S=zt();S.kind==="smart"&&S.id===y&&ot({kind:"smart",id:x.order.find(C=>!x.hidden.includes(C))})};return o.createElement(t,{title:d("todo.settings.smartLists")},o.createElement("p",{className:"todo-settings-desc"},d("todo.settings.smartListsDesc")),o.createElement("div",{className:"todo-settings-list todo-smart-list-settings",role:"list"},o.createElement("div",{className:"todo-settings-item todo-settings-head","aria-hidden":"true"},o.createElement("span",null),o.createElement("span",null),o.createElement("span",{className:"todo-settings-name"},d("todo.settings.colList")),o.createElement("span",null,d("todo.settings.colColor")),o.createElement("span",null,d("todo.settings.colText")),o.createElement("span",null,d("todo.settings.colShow"))),u.map((y,w)=>{let x=s.hidden.includes(y.id),S=`${y.id}@${w}`,C=m.getHandleProps(y),L=d(y.labelKey);return o.createElement("div",{role:"listitem",className:"todo-settings-item todo-smart-list-setting-row"+(x?" is-off":"")+(m.overId===y.id?" drop-"+(m.dropPosition??"before"):""),key:y.id,...m.getItemProps(y)},o.createElement("button",{...C,className:(C.className??"")+" todo-settings-handle",title:d("todo.settings.smartListReorder")},o.createElement(so,null)),o.createElement("span",{className:"todo-settings-chip",style:{background:Se(y.color),color:ln(y,Bt)},"aria-hidden":"true"},Ty[y.id]()),o.createElement("span",{className:"todo-settings-name"},L),o.createElement(e,{key:`color:${S}`,value:y.color,onChange:D=>p({...s,colors:{...s.colors,[y.id]:D}}),ariaLabel:d("todo.settings.smartListColor",{p0:L}),allowCustom:!1}),o.createElement(r,{key:`text:${S}`,className:"todo-settings-text-select",value:y.textColor??"auto",options:l,ariaLabel:d("todo.settings.statusText",{p0:L}),onChange:D=>{let E={...s.textColors};D==="auto"?delete E[y.id]:E[y.id]=D,p({...s,textColors:E})}}),o.createElement(n,{key:`show:${S}`,checked:!x,disabled:!x&&c<=1,label:d("todo.settings.smartListShow",{p0:L}),onChange:D=>h(y.id,D)}))})),m.liveRegion)}function Sy({name:e}){let t=xs(),r=e?t[e]:void 0;return r?o.createElement("span",{className:"todo-status-menu-svg todo-status-asset","aria-hidden":"true",dangerouslySetInnerHTML:{__html:r}}):o.createElement("span",{className:"todo-status-menu-dot todo-st-open","aria-hidden":"true"})}function Em({current:e,onPick:t}){let r=xs(),n=Object.keys(r).sort((i,s)=>i.localeCompare(s));return o.createElement("div",{className:"todo-icon-picker"},o.createElement("div",{className:"todo-icon-picker-grid",role:"listbox","aria-label":d("todo.settings.statusIcon")},n.map(i=>o.createElement("button",{key:i,type:"button",role:"option","aria-selected":e===i,className:`todo-icon-picker-item${e===i?" is-active":""}`,title:i,"aria-label":i,onClick:()=>t(e===i?void 0:i)},o.createElement("span",{className:"todo-icon-picker-svg",dangerouslySetInnerHTML:{__html:r[i]}})))),o.createElement("p",{className:"todo-icon-picker-hint"},d("todo.settings.statusIconHint",{p0:Ya})))}function Cm(){let{ColorField:e,IconButton:t,Section:r,Toggle:n,useReorderDrag:i}=b.ui.settings,[s,a]=Ni(Oe);xs();let l=o.useRef(""),[p,c]=o.useState(0),[u,m]=o.useState(!1),h=v=>{let A=ns(v);a(A),Sc(A)},y=s.active.map(v=>Ae(v,s)),w=i({items:y,indicatorOnly:!0,getId:v=>v.id,getLabel:v=>v.label,onReorder:v=>h({...s,active:v.map(A=>A.id)})}),x=(v,A)=>{A!==s.active.includes(v)&&h({...s,active:A?[...s.active,v]:s.active.filter(I=>I!==v)})},S=v=>v.replace(/[\u0000-\u001f]/g," ").trim().slice(0,Wo),[C,L]=o.useState({strike:!1,color:ge("teal"),done:!1,show:!0}),D=()=>{let v=S(l.current);if(!v||s.custom.length>=zr)return;let A=aa();h({...s,custom:[...s.custom,{id:A,label:v,done:C.done}],active:C.show?[...s.active,A]:s.active,strikethrough:{...s.strikethrough,[A]:C.strike},colors:{...s.colors,[A]:C.color},icons:C.icon?{...s.icons,[A]:C.icon}:s.icons}),l.current="",m(!1),L({strike:!1,color:ge("teal"),done:!1,show:!0}),c(I=>I+1)},E=(v,A)=>{let I=S(A);if(ct(v)){if(!I)return;h({...s,custom:s.custom.map(P=>P.id===v?{...P,label:I}:P)})}else{let P={...s.labels};I&&I!==xc(v)?P[v]=I:delete P[v],h({...s,labels:P})}},N=async(v,A)=>{ct(v)?h({...s,custom:s.custom.map(P=>P.id===v?{...P,done:A}:P)}):h({...s,done:{...s.done,[v]:A}});let I=(await et()).filter(P=>P.status===v);await Promise.all(I.map(P=>Ha(P.id,v)))},$=(v,A)=>{let I=Oe(),P={...I.icons};A?P[v]=A:delete P[v],h({...I,icons:P})},j=(v,A)=>{b.ui.openPopover(({close:I})=>o.createElement(Em,{current:s.icons[A],onPick:P=>{$(A,P),I()}}),{anchor:v,align:"start",gap:4},{className:"todo-cell-popover",ariaLabel:d("todo.settings.statusIcon"),width:300})},H=async v=>{let A=Ae(v,s).label,I=(await et()).filter(U=>U.status===v);if(await b.ui.confirm({title:d("todo.settings.statusDeleteTitle",{p0:A}),message:I.length?d("todo.settings.statusDeleteMoves",{count:I.length,p0:d("todo.status.todo")}):d("todo.settings.statusDeleteUnused"),actions:[{label:d("auto.77dfd2135f4d"),value:"cancel",variant:"ghost"},{label:d("auto.f6fdbe48dc54"),value:"delete",variant:"danger"}]})!=="delete")return;await Promise.all(I.map(U=>Ha(U.id,"open")));let K=Oe();ct(v)?h({...K,custom:K.custom.filter(U=>U.id!==v),active:K.active.filter(U=>U!==v)}):h({...K,removed:[...K.removed,v],active:K.active.filter(U=>U!==v)})},F=(v,A,I)=>{let P=v.id,K=`${P}@${I}`,U=v.label,q=A==="shown"?w.getHandleProps(v):null,Y=A==="locked";return o.createElement("div",{role:"listitem",className:"todo-settings-item todo-status-setting-row"+(Y?" locked":"")+(A==="off"?" is-off":"")+(A==="shown"&&w.overId===P?" drop-"+(w.dropPosition??"before"):""),key:P,...A==="shown"?w.getItemProps(v):{}},q?o.createElement("button",{...q,className:(q.className??"")+" todo-settings-handle",title:d("todo.settings.statusReorder")},o.createElement(so,null)):o.createElement("span",{className:"todo-settings-handle is-static",title:Y?d("todo.settings.statusLocked"):void 0},Y&&o.createElement(xu,null)),Y?o.createElement("span",{className:`todo-settings-glyph ${v.cls}`},o.createElement(we,{status:P==="open"?null:P,dotCls:v.cls})):o.createElement("button",{type:"button",className:`todo-settings-glyph todo-settings-icon-btn ${v.cls}`,title:d("todo.settings.statusIconOf",{p0:U}),"aria-label":d("todo.settings.statusIconOf",{p0:U}),onClick:G=>j(G.currentTarget,P)},o.createElement(we,{status:P,dotCls:v.cls})),o.createElement("span",{className:"todo-settings-name todo-settings-name-field"},o.createElement(zo,{key:`name:${K}:${U}`,initial:U,ariaLabel:d("todo.settings.statusName"),onCommit:G=>E(P,G)})),o.createElement(t,{key:`strike:${K}`,className:"todo-settings-strike",pressed:s.strikethrough[P],"aria-pressed":s.strikethrough[P],ariaLabel:d("todo.settings.statusStrike",{p0:U}),title:d("todo.settings.statusStrike",{p0:U}),onClick:()=>h({...s,strikethrough:{...s.strikethrough,[P]:!s.strikethrough[P]}})},o.createElement(Gs,null)),o.createElement(e,{key:`color:${K}`,value:s.colors[P],onChange:G=>h({...s,colors:{...s.colors,[P]:G}}),ariaLabel:d("todo.settings.statusColor",{p0:U}),allowCustom:!1}),o.createElement(t,{key:`done:${K}`,className:"todo-settings-strike",pressed:v.done,"aria-pressed":v.done,disabled:Y,ariaLabel:d("todo.settings.statusDone",{p0:U}),title:d("todo.settings.statusDone",{p0:U}),onClick:()=>{Y||N(P,!v.done)}},o.createElement(Ue,null)),Y?o.createElement("span",null):o.createElement(n,{key:`show:${K}`,checked:A!=="off",label:d("todo.settings.statusShow",{p0:U}),onChange:G=>x(P,G)}),Y?o.createElement("span",null):o.createElement(t,{key:`delete:${K}`,ariaLabel:d("todo.settings.statusDelete",{p0:U}),title:d("todo.settings.statusDelete",{p0:U}),onClick:()=>{H(P)}},o.createElement(io,null)))},B=[...yo.filter(v=>!s.active.includes(v)&&!s.removed.includes(v)),...s.custom.map(v=>v.id).filter(v=>!s.active.includes(v))].map(v=>Ae(v,s)),M=s.custom.length>=zr;return o.createElement(r,{title:d("todo.settings.statuses")},o.createElement("p",{className:"todo-settings-desc"},d("todo.settings.statusesDescAll")),o.createElement("div",{className:"todo-settings-list todo-status-settings",role:"list"},o.createElement("div",{className:"todo-settings-item todo-settings-head","aria-hidden":"true"},o.createElement("span",null),o.createElement("span",null,d("todo.settings.colIcon")),o.createElement("span",{className:"todo-settings-name"},d("todo.settings.colStatus")),o.createElement("span",{className:"todo-settings-head-glyph",title:d("todo.settings.colStrike")},o.createElement(Gs,null)),o.createElement("span",null,d("todo.settings.colColor")),o.createElement("span",{className:"todo-settings-head-glyph",title:d("todo.settings.colDone")},o.createElement(Ue,null)),o.createElement("span",null,d("todo.settings.colShow")),o.createElement("span",null)),F(Ae("open",s),"locked",0),F(Ae("completed",s),"locked",1),y.map((v,A)=>F(v,"shown",2+A)),B.map((v,A)=>F(v,"off",2+y.length+A)),o.createElement("div",{role:"listitem",className:"todo-settings-item todo-status-setting-row todo-status-add-row"},o.createElement("span",{className:"todo-settings-handle is-static"}),o.createElement("button",{type:"button",className:"todo-settings-glyph todo-settings-icon-btn todo-status-add-icon",style:{color:Se(C.color)},disabled:M,title:d("todo.settings.statusIcon"),"aria-label":d("todo.settings.statusIcon"),onClick:v=>{b.ui.openPopover(({close:A})=>o.createElement(Em,{current:C.icon,onPick:I=>{L(P=>({...P,icon:I})),A()}}),{anchor:v.currentTarget,align:"start",gap:4},{className:"todo-cell-popover",ariaLabel:d("todo.settings.statusIcon"),width:300})}},o.createElement(Sy,{name:C.icon})),o.createElement("span",{className:"todo-settings-name todo-settings-name-field"},o.createElement(zo,{key:`add:${p}`,initial:"",placeholder:d("todo.settings.statusNewPlaceholder"),ariaLabel:d("todo.settings.statusNew"),disabled:M,onType:v=>{l.current=v,!!S(v)!==u&&m(!u)},onCommit:v=>{l.current=v},onEnter:D})),o.createElement(t,{className:"todo-settings-strike",pressed:C.strike,"aria-pressed":C.strike,disabled:M,ariaLabel:d("todo.settings.colStrike"),title:d("todo.settings.colStrike"),onClick:()=>L(v=>({...v,strike:!v.strike}))},o.createElement(Gs,null)),o.createElement(e,{key:`add-color:${p}`,value:C.color,onChange:v=>L(A=>({...A,color:v})),ariaLabel:d("todo.settings.colColor"),allowCustom:!1}),o.createElement(t,{className:"todo-settings-strike",pressed:C.done,"aria-pressed":C.done,disabled:M,ariaLabel:d("todo.settings.colDone"),title:d("todo.settings.colDone"),onClick:()=>L(v=>({...v,done:!v.done}))},o.createElement(Ue,null)),o.createElement(n,{key:`add-show:${p}`,checked:C.show,disabled:M,label:d("todo.settings.colShow"),onChange:v=>L(A=>({...A,show:v}))}),o.createElement(t,{ariaLabel:d("todo.settings.statusAdd"),title:d("todo.settings.statusAdd"),disabled:M||!u,onClick:D},o.createElement(gt,null)))),w.liveRegion,s.removed.length>0&&o.createElement("button",{type:"button",className:"todo-detail-add todo-status-restore",onClick:()=>h({...s,removed:[],active:[...s.active,...s.removed]})},d("todo.settings.statusRestore",{count:s.removed.length})))}function ky(){let{Button:e,ColorField:t,IconButton:r,Section:n,useReorderDrag:i}=b.ui.settings,s=Gc(),a=Mc(),l=Ey(),p=o.useRef(""),[c,u]=o.useState(0),[m,h]=o.useState(()=>Bo(a)),[y,w]=o.useState(!1),x=(O,g)=>a.some(f=>f.id!==g&&[f.name,...f.aliases??[]].some(k=>ee(k)===ee(O))),S=O=>{za(O)},C=O=>{let g=new Set([O.name,...O.aliases??[]].map(ee));return l.filter(f=>g.has(ee(f))).length},L=O=>ta(s,O).reduce((g,f)=>g+C(f),0),D=28,[E,N]=o.useState(!1),[$,j]=o.useState(null),[H,F]=o.useState(()=>Bo(a)),[B,M]=o.useState(!1),v=o.useRef(null);o.useEffect(()=>{$&&v.current?.querySelector("input")?.focus()},[$]);let A=(O,g)=>{if(!g)return;let f;try{f=Gr(s,O,g)}catch{return}f.every((k,T)=>k.id===s[T]?.id&&k.parent===s[T]?.parent)||S(f)},I=i({items:s,indicatorOnly:!0,getId:O=>O.id,getLabel:O=>O.name,onReorder:(O,g)=>{let f=g.position==="before"?s[0]?.id:s.at(-1)?.id;A(g.activeId,Dl(s,g.activeId,g.position,g.overId===f))}}),P=O=>O.clientX>O.currentTarget.getBoundingClientRect().left+D,K=O=>{let g=I.getItemProps(O);return{...g,onDragOver:f=>{g.onDragOver?.(f),N(P(f))},onDrop:f=>{let k=I.activeId??f.dataTransfer.getData("text/plain");if(!k)return;f.preventDefault();let T=f.currentTarget.getBoundingClientRect();A(k,Ko(s,k,O.id,f.clientY<T.top+T.height/2?"before":"after",P(f))),I.cancel()}}},U=I.activeId&&I.overId&&I.dropPosition?Ko(s,I.activeId,I.overId,I.dropPosition,E):null,q=(O,g)=>{if(!U)return"";let f=U.parent!==null?" drop-nested":"";return U.before!==null?U.before===O.id?" drop-before"+f:"":((U.parent===null?s:s.filter(_=>_.id===U.parent||_.parent===U.parent)).filter(_=>_.id!==I.activeId&&_.parent!==I.activeId).at(-1)??s[g]).id===O.id?" drop-after"+f:""},Y=()=>{M(!1),F(Bo(a))},G=O=>{let g=O.trim().slice(0,or);if(!$||!g||s.length>=Xr){j(null);return}if(x(g)){M(!0);return}let f={id:Ca(),name:g,color:H};try{S(Gr([...s,f],f.id,{parent:$,before:null}))}catch{}j(null)},W=()=>{let O=p.current.trim().slice(0,or);if(!O||s.length>=Xr)return;if(x(O)){w(!0);return}let g={id:Ca(),name:O,color:m};S([...s,g]),p.current="",w(!1),h(Bo([...a,g])),u(f=>f+1)},z=(O,g)=>{!g.trim()||g.trim()===O.name||x(g,O.id)||S(s.map(f=>f.id===O.id?Ac(f,g):f))};return o.createElement(n,null,o.createElement("div",{className:"settings-path-row settings-groups-row"},o.createElement("span",{className:"settings-toggle-text"},o.createElement("span",{className:"settings-toggle-title"},d("todo.settings.localGroups")),o.createElement("span",{className:"settings-toggle-desc"},d("todo.settings.localGroupsDesc"))),o.createElement("div",{className:"settings-colorrules settings-groups todo-local-groups",role:"list","aria-label":d("todo.settings.localGroups")},s.map((O,g)=>{let f=`${O.id}@${g}`,k=I.getHandleProps(O),T=ea(s,O.id).length,_=O.parent?C(O):L(O),V=_>0||T>0,Q=$!==null&&(s[g+1]?.parent??null)!==$&&(O.id===$||O.parent===$);return o.createElement(o.Fragment,{key:O.id},o.createElement("div",{role:"listitem",className:"settings-colorrule-row"+(O.parent?" settings-group-sub":"")+q(O,g),...K(O)},o.createElement("button",{...k,className:(k.className??"")+" settings-colorrule-grip"},o.createElement(so,null)),o.createElement(zo,{key:`name:${O.id}:${O.name}`,className:"settings-colorrule-key",initial:O.name,ariaLabel:d("todo.settings.localGroupName"),onCommit:ie=>z(O,ie)}),o.createElement(t,{key:`color:${f}`,value:O.color,onChange:ie=>S(s.map(ce=>ce.id===O.id?{...ce,color:ie}:ce)),ariaLabel:d("todo.settings.localGroupColor",{p0:O.name})}),O.parent?o.createElement("span",{"aria-hidden":"true"}):o.createElement(r,{key:`addsub:${f}`,className:"settings-group-addsub",ariaLabel:d("todo.settings.localSubgroupAddTo",{p0:O.name}),title:d("todo.settings.localSubgroupAdd"),onClick:()=>{Y(),j(O.id)}},o.createElement(gt,null)),o.createElement("span",{className:"settings-group-usage","aria-label":d("todo.settings.localGroupUsage",{count:_}),title:d("todo.settings.localGroupUsage",{count:_})},_),o.createElement(r,{key:`remove:${f}`,className:"settings-colormap-remove","aria-disabled":V||void 0,ariaLabel:d("todo.settings.localGroupDelete",{p0:O.name}),title:_>0?d("todo.settings.localGroupRemoveBlocked",{count:_}):T>0?d("todo.settings.localGroupRemoveSubgroups"):d("todo.settings.localGroupRemove"),onClick:()=>{V||S(s.filter(ie=>ie.id!==O.id))}},o.createElement(be,null))),Q&&o.createElement("div",{ref:v,className:"settings-colorrule-row settings-group-sub"},o.createElement("span",{className:"settings-colorrule-grip settings-colorrule-grip-placeholder","aria-hidden":"true"}),o.createElement(zo,{className:"settings-colorrule-key",initial:"",invalid:B,placeholder:d("todo.settings.localSubgroupNew"),ariaLabel:d("todo.settings.localSubgroupNew"),onType:()=>M(!1),onCommit:G}),o.createElement(t,{key:`sub-color:${$}`,value:H,onChange:F,ariaLabel:d("todo.settings.localGroupNewColor")})))}),I.liveRegion,o.createElement("div",{className:"settings-colorrule-row settings-colorrule-add"},o.createElement("span",{className:"settings-colorrule-grip settings-colorrule-grip-placeholder","aria-hidden":"true"}),o.createElement(zo,{key:`add:${c}`,className:"settings-colorrule-key",initial:"",invalid:y,placeholder:d("todo.settings.localGroupNew"),ariaLabel:d("todo.settings.localGroupNew"),onType:O=>{p.current=O,w(!1)},onCommit:O=>{p.current=O},onEnter:W}),o.createElement(t,{key:`add-color:${c}`,value:m,onChange:h,ariaLabel:d("todo.settings.localGroupNewColor")}),o.createElement("span",{"aria-hidden":"true"}),o.createElement("span",{className:"settings-colorrule-add-action"},o.createElement("span",{className:"settings-button settings-button--medium settings-colorrule-add-sizer","aria-hidden":"true"},d("todo.settings.localGroupAdd")),o.createElement(e,{type:"button",className:"settings-colormap-add-btn",disabled:s.length>=Xr,onClick:W},d("todo.settings.localGroupAdd")))),(y||B)&&o.createElement("span",{className:"settings-empty-text"},d("todo.settings.localGroupDuplicate")))))}function Dm(){let{GroupsEditor:e,Row:t,Section:r,Toggle:n}=b.ui.settings,i=_c();return o.createElement(o.Fragment,null,o.createElement(r,null,o.createElement(t,{title:d("todo.settings.useSharedGroups"),description:d("todo.settings.useSharedGroupsDesc")},o.createElement(n,{checked:i.shared,label:d("todo.settings.useSharedGroups"),onChange:s=>{b.settings.set(Ma,s)}})),o.createElement(t,{title:d("todo.settings.useLocalGroups"),description:d("todo.settings.useLocalGroupsDesc")},o.createElement(n,{checked:i.local,label:d("todo.settings.useLocalGroups"),onChange:s=>{b.settings.set(_a,s)}}))),i.shared&&o.createElement(r,null,o.createElement(e,null)),i.local&&o.createElement(ky,null))}function Ey(){let[e,t]=o.useState([]);return o.useEffect(()=>{let r=!0,n=()=>{et().then(s=>{r&&t(s.flatMap(a=>a.group?[a.group]:[]))}).catch(()=>{})};n();let i=Xt(n);return()=>{r=!1,i()}},[]),e}function Cy(){let[e,t]=o.useState({});return o.useEffect(()=>{let r=!0;return b.workspace.listPlugins().then(n=>{r&&t(Object.fromEntries(n.map(i=>[i.id,{version:i.version,...i.author?.length?{author:i.author.join(", ")}:{}}])))}).catch(()=>{}),()=>{r=!1}},[]),e}function Am(){let e=o.useSyncExternalStore(qe,Qe,Qe),t=Cy(),{PluginCard:r,Section:n}=b.ui.settings;return o.createElement(n,{className:"todo-plugins-settings"},o.createElement("div",{className:"todo-plugins-intro"},o.createElement("p",null,d("todo.plugins.description"))),e.length===0?o.createElement("span",{className:"settings-empty-text"},d("todo.plugins.empty")):o.createElement("div",{className:"settings-plugin-list"},e.map(i=>{let s=!i.hidden,a=t[i.owner];return o.createElement(r,{key:i.providerId,name:i.name,version:a?.version??"",versionLabel:d("todo.plugins.version"),author:a?.author,authorLabel:d("todo.plugins.by"),description:i.description,enabled:s,onChange:l=>er(i.owner,!l),toggleLabel:d(s?"todo.plugins.disable":"todo.plugins.enable",{p0:i.name}),onConfigure:()=>b.workspace.openSettings(`plugin:${i.owner}`),configureLabel:d("todo.plugins.configure",{p0:i.name})})})))}function Dy(){let{Row:e,Section:t,SelectField:r}=b.ui.settings,[n,i]=o.useState(Vs);return o.createElement(o.Fragment,null,o.createElement(t,{title:d("todo.settings.display")},o.createElement(e,{title:d("todo.settings.dateBreakdown"),description:d("todo.settings.dateBreakdownDesc")},o.createElement(r,{className:"todo-date-breakdown-select",value:n,onChange:s=>{let a=s;i(a),b.settings.set(ed,a)},ariaLabel:d("todo.settings.dateBreakdown"),options:[{value:"monthly",label:d("todo.breakdown.monthly")},{value:"weekly",label:d("todo.breakdown.weekly")},{value:"daily",label:d("todo.breakdown.daily")}]}))),o.createElement(Sm,null))}function Im({section:e}){return e==="lists"?o.createElement(o.Fragment,null,o.createElement(km,null),o.createElement(Cm,null)):e==="groups"?o.createElement(Dm,null):e==="plugins"?o.createElement(Am,null):o.createElement(Dy,null)}var Nm="reminder:";function Pm(){let e=ye();return b.notifications.onAction(({key:t,action:r,targetItemId:n})=>{if(r!=="click"||!t.startsWith(Nm))return;let i=n??t.slice(Nm.length).split(":")[0];et(e).then(s=>{e.assertActive();let a=s.find(l=>l.id===i);a?.filePath?e.api.workspace.openFile(a.filePath):e.api.commands.executeOwn("open-page",{})}).catch(()=>{})})}var Dd=(e,t=[])=>({type:"object",properties:e,required:t,additionalProperties:!1}),Ad=e=>({type:"string",description:e});async function Id(e,t,r,n){let i=await e.commands.executeOwn(t,r,{...n,autonomous:!0});if(!i.ok)throw new Error(i.error.message);return i.value}function Lm(e){return Ui([{name:"list_todos",description:"List open tasks from the Todo plugin.",parameters:Dd({}),sideEffect:"read",commandId:"list",run:async(t,r)=>{let i=(await Id(e,"list",{section:"",q:""},r)).filter(s=>s.completed!==!0&&s.status!=="completed");return i.length?i.map(s=>`- [${s.status||"open"}] ${s.title??""} (${s.id??""})`).join(`
`):"No open todos."}},{name:"add_todo",description:"Add a task to the Todo plugin.",parameters:Dd({title:Ad("Task title"),due:Ad("Optional due date YYYY-MM-DD")},["title"]),sideEffect:"write",commandId:"add",run:async(t,r)=>{let n=String(t.title??"");return`Added todo "${(await Id(e,"add",{title:n,due:String(t.due??"")},r)).title||n}".`}},{name:"complete_todo",description:"Mark a Todo task complete by id.",parameters:Dd({id:Ad("Todo id")},["id"]),sideEffect:"write",commandId:"complete",run:async(t,r)=>{let n=String(t.id??"");return`Completed "${(await Id(e,"complete",{query:n},r)).title||n}".`}}])}function Ay(e){bc(e);let t=al(e),r=kl(),n=Cc(),i=wu(),s=cp(),a=Xc(e),l=!1,p=e.backend.on("records.eventDeliveryFailed",()=>{l||(l=!0,e.ui.confirm({title:d("workflow.delivery.title"),message:d("workflow.delivery.message"),actions:[{label:d("workflow.delivery.close"),value:"close"}]}).catch(()=>{}).finally(()=>{l=!1}))});Zu();let c=e.workspace.onOpenOwnLink(E=>{Qs(E)});e.registerView("todo.panel",om),e.registerView("todo.file",rm),e.registerView("todo.page",wm),e.registerView("todo.settings",Im);let u=uu(e),m=Rp(e),h=e.interop.services.provide(ji,Lm(e)),y=hu(),w=Xl(),x=sp(),S=e.interop.services.subscribe($o,()=>{}),C=ap(e),L=Pm(),D=Fc();return()=>{p(),t(),u(),m(),h(),y(),x(),w(),S(),C(),L(),D(),c(),n(),i(),s(),a(),r()}}var Iy={register:Ay},aN=Iy;export{aN as default,Ay as register};
