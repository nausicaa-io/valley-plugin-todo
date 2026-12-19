var jt="valley";var Dy=`.${jt}`,Ay=`app.${jt}`;function $m(e){return e.trim().replace(/\\/g,"/").replace(/\/{2,}/g,"/").replace(/^\.?\/+/,"").replace(/\/+$/,"")}var Um=/^[a-zA-Z]:/;function Sr(e){if(typeof e!="string")return"";let t=$m(e);return!t||t==="."||Um.test(t)||t.split("/").some(r=>r==="..")?"":t}function vi(e){if(typeof e=="string")return Sr(e)||void 0}var ve=`.${jt}`,Km="plugins",kr=`${ve}/${Km}`,gn=`${kr}/packages`,Py=`${gn}/core`,Ly=`${gn}/github`,Oy=`${gn}/local`,My=`${gn}/community`,_y=`${kr}/community.json`,Gy=`${kr}/data`;var Ry=`${kr}/enabled.json`,zy=`${kr}/sources.json`,Fy=`${ve}/state`,Le=`${ve}/settings`,Sd=`${ve}/data`,xi=`${ve}/recovery`;var Ti=`${ve}/accounts`,Ro=`${ve}/ai`,$y=`${Ro}/connections.json`,Uy=`${Ro}/defaults.json`,Ky=`${Ro}/budgets.json`,jy=`${Ro}/usage.sqlite`,Vy=`${Ro}/security/guards.json`,By=`${Ro}/security/activity.sqlite`,Hy=`${Ti}/providers`,Wy=`${Ti}/providers.lock.json`,jm=`${ve}/trash`,qy=`${jm}/items`,Si=`${ve}/cache`,Yy=`${Si}/accounts`,kd=`${Si}/search`,Xy=`${Si}/providers`;var Zy=`${kd}/index.jsonl`,Jy=`${kd}/content-index.bin`,Qy=`${xi}/drafts`,ew=`${xi}/transactions`,tw=`${xi}/retired`;var Dt="design",Vm="themes",Ed=`${ve}/${Dt}/${Vm}`,ow=`${Ed}/local`,rw=`${Ed}/community`;var nw={app:`${Le}/app.json`,appearance:`${ve}/${Dt}/appearance.json`,"icon-rail":`${ve}/${Dt}/icon-rail.json`,"tab-rail":`${ve}/${Dt}/tab-rail.json`,"footer-rail":`${ve}/${Dt}/footer-rail.json`,"plugin-startup":`${ve}/${Dt}/right-sidebar-startup.json`,"new-tab":`${ve}/${Dt}/new-tab.json`,pallette:`${ve}/${Dt}/palette.json`,group:`${Sd}/groups.json`,units:`${Sd}/units.json`,metadata:`${Le}/file-viewers.json`,notification:`${Le}/notification-types.json`,"notification-settings":`${Le}/notification.json`,preferences:`${Le}/preferences.json`,"link-actions":`${Le}/link-actions.json`,markdown:`${Le}/markdown.json`,editor:`${Le}/editor.json`,"editor-vim":`${Le}/editor-vim.json`,"markdown-todo":`${Le}/markdown-todo.json`,"markdown-codeblocks":`${Le}/markdown-codeblocks.json`,"markdown-template":`${Le}/markdown-template.json`,"markdown-embeed":`${Le}/markdown-embeed.json`,files:`${Le}/file.json`,"file-sorter":`${Le}/file-sorter.json`,search:`${Le}/search.json`,"search-tag":`${Le}/search-tag.json`,"search-content":`${Le}/search-content.json`,design:`${ve}/${Dt}/appearance.json`,accounts:`${Ti}/connections.json`};var Cd=jt,Dd="open";var Bm=new Set(["main_workspace","left_sidebar","right_sidebar","footer"]),Ad=16384;var Id=new Set(["__proto__","prototype","constructor"]);function Nd(e){let t=0;for(let r of e){let n=r.codePointAt(0);t+=n<=127?1:n<=2047?2:n<=65535?3:4}return t}function hn(e){let t=new WeakSet,r=0,n=(s,a)=>{if(++r>8192||a>32)throw new Error("Bookmark state is too complex");if(s===null||typeof s=="boolean")return s;if(typeof s=="string"){if(Nd(s)>Ad)throw new Error("Bookmark state is too large");return s}if(typeof s=="number")return Number.isFinite(s)?Object.is(s,-0)?0:s:void 0;if(!s||typeof s!="object"||t.has(s))return;let l=Array.isArray(s),p=Object.getPrototypeOf(s);if(!(!l&&p!==null&&(Object.getPrototypeOf(p)!==null||typeof Object.getOwnPropertyDescriptor(p,"constructor")?.value!="function"||Function.prototype.toString.call(Object.getOwnPropertyDescriptor(p,"constructor").value)!=="function Object() { [native code] }"))){t.add(s);try{let c=Reflect.ownKeys(s);if(c.length+r>8192||c.some(b=>typeof b=="string"&&Id.has(b)))throw new Error("Invalid or excessive bookmark state keys");let u=Object.getOwnPropertyDescriptors(s);if(l){let b=u.length?.value;if(!Number.isSafeInteger(b)||b>8192)throw new Error("Bookmark state is too complex");return Array.from({length:b},(w,y)=>{let x=u[String(y)];return x&&"value"in x?n(x.value,a+1)??null:null})}let m={};for(let b of Object.keys(u).sort()){if(Id.has(b))throw new Error("Invalid bookmark state key");let w=u[b];if(!w.enumerable||!("value"in w)){r++;continue}let y=n(w.value,a+1);y!==void 0&&(m[b]=y)}return m}finally{t.delete(s)}}},i=n(e,0);if(!i||typeof i!="object"||Array.isArray(i))throw new Error("Invalid bookmark state");if(Nd(JSON.stringify(i))>Ad)throw new Error("Bookmark state is too large");return i}function Od(e){if(typeof e!="string"||e.length>4096||/[\u0000-\u001f]/.test(e)||/^(?:[\\/]|[A-Za-z]:)/.test(e))throw new Error("Invalid bookmark path");let t=Sr(e);if(!t)throw new Error("Invalid bookmark path");return t}function ki(e,t,r){if(typeof e!="string"||e.length>t||/[\u0000-\u001f]/.test(e))throw new Error(`Invalid bookmark ${r}`);return e.trim().normalize("NFC")}function Pd(e){let r=(e.target?["path","filePath","file"].flatMap(i=>typeof e.target.state[i]=="string"?[e.target.state[i]]:[]):[e.folderPath]).join(" "),n=/\.[^./]+$/.exec(r)?.[0]??"";return[e.title,e.description,r,n,e.providerName,e.target?.pluginId].filter(Boolean).join(" ").normalize("NFC").toLowerCase()}function Ei(e){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Invalid plugin bookmark");let t=e;if(t.kind!=="plugin"||typeof t.pluginId!="string"||!/^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(t.pluginId)||!Bm.has(t.surface))throw new Error("Invalid plugin bookmark target");if(t.instanceId!==void 0&&(typeof t.instanceId!="string"||t.instanceId.length>512))throw new Error("Invalid bookmark instance");if(t.itemId!==void 0&&(typeof t.itemId!="string"||!t.itemId||t.itemId.length>2048||/[\u0000-\u001f]/.test(t.itemId)))throw new Error("Invalid bookmark item");if(!t.state||typeof t.state!="object"||Array.isArray(t.state))throw new Error("Invalid bookmark state");let r=hn(t.state);return r.path!==void 0&&(r.path=Od(r.path)),{kind:"plugin",pluginId:t.pluginId,surface:t.surface,state:r,...t.instanceId===void 0?{}:{instanceId:t.instanceId},...t.itemId===void 0?{}:{itemId:t.itemId}}}var Hm=/^[A-Za-z0-9_-]{1,64}$/;function Ld(e,t){if(typeof e!="string"||!Hm.test(e))throw new Error(`Invalid bookmark ${t}`);return e}function Md(e){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Invalid bookmark");let t=e,r=ki(t.title,512,"title"),n={...t.description===void 0?{}:{description:ki(t.description,1024,"description")},...t.providerName===void 0?{}:{providerName:ki(t.providerName,256,"provider name")},...typeof t.createdAt=="number"&&Number.isSafeInteger(t.createdAt)&&t.createdAt>=0?{createdAt:t.createdAt}:{}},i=t.group===void 0?{}:{group:Ld(t.group,"group")};if(t.groupId!==void 0){let l=Ld(t.groupId,"group id");if(!r||t.target!==void 0)throw new Error("Invalid bookmark group");return{folderPath:"",title:r,groupId:l,...n}}if(t.target!==void 0){let l={folderPath:"",title:r,target:Ei(t.target),...n,...i};return{...l,searchText:Pd(l)}}if(typeof t.folderPath!="string")throw new Error("Invalid bookmark path");let a={folderPath:Od(t.folderPath),title:r,...n,...i};return{...a,searchText:Pd(a)}}function bt(e){let t=0,r=s=>!!(s&&typeof s=="object"&&!Array.isArray(s)),n=s=>s.length>0&&s.length<=256&&!["__proto__","prototype","constructor"].includes(s),i=(s,a)=>{if(++t>2048||a>32||!r(s)||typeof s.type!="string")return!1;let l=(...p)=>Object.keys(s).every(c=>c==="type"||p.includes(c));return["unknown","null","boolean","number","string","function"].includes(s.type)?l():s.type==="literal"?l("value")&&(s.value===null||["string","boolean"].includes(typeof s.value)||typeof s.value=="number"&&Number.isFinite(s.value)):s.type==="array"?l("items","maxItems")&&(s.maxItems===void 0||Number.isSafeInteger(s.maxItems)&&s.maxItems>=0&&s.maxItems<=1e5)&&i(s.items,a+1):s.type==="tuple"?l("items","minItems")&&Array.isArray(s.items)&&s.items.length<=64&&(s.minItems===void 0||Number.isSafeInteger(s.minItems)&&s.minItems>=0&&s.minItems<=s.items.length)&&s.items.every(p=>i(p,a+1)):s.type==="union"?l("anyOf")&&Array.isArray(s.anyOf)&&s.anyOf.length>0&&s.anyOf.length<=32&&s.anyOf.every(p=>i(p,a+1)):s.type==="object"?l("properties","required","additionalProperties")&&r(s.properties)&&Object.entries(s.properties).every(([p,c])=>n(p)&&i(c,a+1))&&(s.required===void 0||Array.isArray(s.required)&&s.required.every(p=>typeof p=="string"&&Object.hasOwn(s.properties,p)))&&(s.additionalProperties===void 0||typeof s.additionalProperties=="boolean"):!1};return i(e,0)}function mo(e,t,r=1e5){let n=Math.max(1,Math.min(1e6,Math.floor(r))),i=new WeakSet,s=(a,l,p)=>{if(--n<0||p>64)return!1;if(a.type==="unknown")return!0;if(a.type==="null")return l===null;if(a.type==="literal")return l===a.value;if(a.type==="union")return a.anyOf.some(c=>s(c,l,p+1));if(a.type==="number")return typeof l=="number"&&Number.isFinite(l);if(a.type==="string"||a.type==="boolean"||a.type==="function")return typeof l===a.type;if(!l||typeof l!="object"||i.has(l))return!1;i.add(l);try{return a.type==="array"?Array.isArray(l)&&l.length<=(a.maxItems??1e5)&&l.every(c=>s(a.items,c,p+1)):a.type==="tuple"?Array.isArray(l)&&l.length>=(a.minItems??a.items.length)&&l.length<=a.items.length&&l.every((c,u)=>s(a.items[u],c,p+1)):a.type==="object"?Array.isArray(l)||a.required?.some(c=>!Object.hasOwn(l,c))?!1:Object.entries(l).every(([c,u])=>Object.hasOwn(a.properties,c)?s(a.properties[c],u,p+1):a.additionalProperties===!0):!1}finally{i.delete(l)}};return s(e,t,0)}var Gd=new Map;function le(e,t,r,n,i,s,a,l,p="owner"){let c=Object.freeze({id:e,kind:t,version:r,cardinality:n,validate:i,identities:s,identityScope:p,serviceCalls:a,serviceMetadata:l});return Gd.set(`${t}:${e}@${r}`,c),c}var _d=new Map,Wm=e=>JSON.stringify(e,(t,r)=>r&&typeof r=="object"&&!Array.isArray(r)?Object.fromEntries(Object.entries(r).sort(([n],[i])=>n.localeCompare(i))):r);function bn(e){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Invalid interop contract");let t=e;if(typeof t.id!="string"||!/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,127}$/.test(t.id)||!["service","extension","state"].includes(t.kind??"")||!/^\d+\.\d+\.\d+$/.test(t.version??"")||!["one","many"].includes(t.cardinality??""))throw new Error("Invalid interop contract identity");let r=Gd.get(`${t.kind}:${t.id}@${t.version}`);if(r){if(r.cardinality!==t.cardinality)throw new Error("Interop cardinality does not match the contract");return r}if(!t.wire||!bt(t.wire.value))throw new Error("Custom interop contracts require a declarative wire schema");let n=structuredClone(t.wire),i=u=>u===void 0||Array.isArray(u)&&u.length<=128&&u.every(m=>typeof m=="string"&&/^[a-zA-Z0-9_][a-zA-Z0-9_.-]{0,127}$/.test(m)&&!["__proto__","constructor","prototype"].includes(m));if(!i(n.identityKeys)||!i(n.metadataKeys))throw new Error("Invalid interop metadata fields");let s=n.serviceCalls??{};if(Object.keys(s).length>64||!i(Object.keys(s)))throw new Error("Invalid interop service methods");for(let u of Object.values(s))if(!bt(u.args)||!bt(u.result))throw new Error("Invalid interop service schema");let a=`${t.kind}:${t.id}@${t.version}`,l=Wm({wire:n,cardinality:t.cardinality,identityScope:t.identityScope??"owner"}),p=_d.get(a);if(p){if(p.signature!==l)throw new Error("Interop schema conflicts with this contract version");return p.contract}let c=Object.freeze({id:t.id,kind:t.kind,version:t.version,cardinality:t.cardinality,wire:n,validate:u=>mo(n.value,u),identityScope:t.identityScope==="global"?"global":"owner",identities:n.identityKeys?u=>n.identityKeys.map(m=>String(u?.[m]??"")):void 0,serviceMetadata:n.metadataKeys?u=>Object.fromEntries(n.metadataKeys.map(m=>[m,u?.[m]])):void 0,serviceCalls:Object.fromEntries(Object.entries(s).map(([u,m])=>[u,{args:b=>mo(m.args,b),result:b=>mo(m.result,b)}]))});return _d.set(a,{signature:l,contract:c}),c}var Di=256;function Ai(e){let t=new Map(e.map(r=>[r.name,r]));return{tools:e.map(({run:r,...n})=>Object.freeze({...n})),execute:async(r,n,i)=>{let s=t.get(r);if(!s)throw new Error(`Unknown provider-owned agent tool: ${r}`);return s.run(n,i)}}}var oe=e=>!!e&&typeof e=="object"&&!Array.isArray(e),me=(e,t)=>typeof e[t]=="function",fo=e=>e===void 0,zo=e=>typeof e=="boolean",re=e=>typeof e=="string",Be=e=>e===void 0||re(e),qm=e=>e===void 0||typeof e=="number",Ym=e=>e===void 0||typeof e=="boolean",de=(e,t)=>e.length===t.length&&t.every((r,n)=>r(e[n])),Re=e=>oe(e)&&typeof e.ok=="boolean"&&(e.error===void 0||typeof e.error=="string"),Rd=e=>oe(e),Fd=e=>oe(e)&&re(e.id)&&re(e.title)&&re(e.date)&&(e.documentRef===void 0||oe(e.documentRef)&&re(e.documentRef.pluginId)&&re(e.documentRef.sourceId)&&re(e.documentRef.itemId)),Xm=e=>oe(e)&&re(e.date)&&Be(e.startTime)&&Be(e.endTime)&&Be(e.sourceId)&&Be(e.itemId),Zm=e=>oe(e)&&re(e.url)&&Be(e.title)&&Ym(e.newTab),Jm=e=>oe(e)&&re(e.query),$d=e=>oe(e)&&re(e.name)&&Be(e.context)&&Number.isFinite(e.lng)&&Number.isFinite(e.lat),Qm=e=>Array.isArray(e)&&e.every($d),ef=e=>e===null||$d(e),tf=e=>e===void 0||oe(e)&&Be(e.approvalToken)&&(e.cancellation===void 0||oe(e.cancellation)),of=e=>typeof e=="string"||oe(e)&&typeof e.text=="string",rf=e=>oe(e)&&typeof e.name=="string"&&e.name.trim().length>0&&typeof e.description=="string"&&oe(e.parameters)&&(e.sideEffect==="read"||e.sideEffect==="write")&&Be(e.commandId)&&(e.commandDispatch===void 0||e.commandDispatch==="dynamic")&&(e.timeoutMs===void 0||Number.isSafeInteger(e.timeoutMs)&&Number(e.timeoutMs)>0&&Number(e.timeoutMs)<=3e5),Ud=e=>oe(e)&&re(e.id)&&re(e.label)&&Be(e.labelKey)&&Be(e.description)&&(e.danger===void 0||typeof e.danger=="boolean")&&(e.enabled===void 0||typeof e.enabled=="boolean")&&(e.submenu===void 0||Array.isArray(e.submenu)&&e.submenu.every(Ud)),Kd={list:{args:e=>e.length===0,result:e=>Array.isArray(e)&&e.every(Fd)},create:{args:e=>de(e,[re,Rd]),result:zo},update:{args:e=>de(e,[re,Rd]),result:zo},remove:{args:e=>de(e,[re]),result:zo},open:{args:e=>de(e,[re]),result:fo},configure:{args:e=>e.length===0,result:fo},actions:{args:e=>de(e,[re]),result:e=>Array.isArray(e)&&e.every(Ud)},runAction:{args:e=>de(e,[re,re]),result:zo}},jd=e=>oe(e)&&re(e.name)&&re(e.version)&&Be(e.description)&&Be(e.author)&&(e.localized===void 0||oe(e.localized)&&Object.values(e.localized).every(t=>oe(t)&&re(t.name)&&Be(t.description))),nf=le("calendar.itemSource","service","1.3.0","many",e=>oe(e)&&me(e,"list")&&(e.integration===void 0||jd(e.integration)),void 0,Kd,e=>e.integration),yn=e=>typeof e=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(e)&&Number.isFinite(Date.parse(`${e}T00:00:00Z`))&&new Date(`${e}T00:00:00Z`).toISOString().slice(0,10)===e,Ci=e=>typeof e=="string"&&e.length>0&&e.length<=8192,sf=e=>oe(e)&&yn(e.startDate)&&yn(e.endDate)&&e.startDate<=e.endDate&&typeof e.limit=="number"&&Number.isInteger(e.limit)&&e.limit>0&&e.limit<=Di&&(e.cursor===void 0||Ci(e.cursor)),af=e=>oe(e)&&Ci(e.revision)&&(e.cursor===void 0||Ci(e.cursor))&&Array.isArray(e.items)&&e.items.length<=Di&&e.items.every(t=>Fd(t)&&yn(t.date)&&(t.endDate===void 0||yn(t.endDate)&&t.endDate>=t.date))&&new Set(e.items.map(t=>t.id)).size===e.items.length,Fo=le("calendar.itemSource","service","2.0.0","many",e=>oe(e)&&me(e,"list")&&(e.integration===void 0||jd(e.integration)),void 0,{...Kd,list:{args:e=>de(e,[sf]),result:af}},e=>e.integration),Er=le("calendar.itemSourceRevision","state","1.0.0","many",e=>typeof e=="number"&&Number.isSafeInteger(e)&&e>=0),df=le("calendar.navigator","service","1.0.0","one",e=>oe(e)&&me(e,"openDate"),void 0,{openDate:{args:e=>de(e,[Xm]),result:fo}}),wn=le("calendar.panelSelection","state","1.0.0","one",e=>oe(e)&&(e.selectedDate===null||typeof e.selectedDate=="string")&&(e.rangeStart===null||typeof e.rangeStart=="string")&&(e.rangeEnd===null||typeof e.rangeEnd=="string")),lf=le("web.activeContext","state","1.0.0","one",e=>oe(e)&&typeof e.instanceId=="string"&&typeof e.url=="string"&&typeof e.title=="string");function zd(e){return oe(e)&&typeof e.id=="string"&&typeof e.displayName=="string"&&(e.avatarUrl===void 0||typeof e.avatarUrl=="string")&&Array.isArray(e.emails)&&e.emails.every(t=>oe(t)&&typeof t.address=="string"&&(t.label===void 0||typeof t.label=="string"))}var cf=le("contacts.directory","service","1.0.0","one",e=>oe(e)&&["search","resolveEmails","open"].every(t=>me(e,t)),void 0,{search:{args:e=>e.length===2&&typeof e[0]=="string"&&e[0].length<=1e3&&Number.isInteger(e[1])&&Number(e[1])>0&&Number(e[1])<=50,result:e=>Array.isArray(e)&&e.length<=50&&e.every(zd)},resolveEmails:{args:e=>e.length===1&&Array.isArray(e[0])&&e[0].length<=200&&e[0].every(t=>typeof t=="string"&&t.length<=1e3),result:e=>Array.isArray(e)&&e.every(t=>oe(t)&&typeof t.address=="string"&&Array.isArray(t.contacts)&&t.contacts.every(zd))},open:{args:e=>e.length>=1&&e.length<=2&&typeof e[0]=="string"&&(e[1]===void 0||oe(e[1])&&(e[1].newTab===void 0||typeof e[1].newTab=="boolean")),result:fo}}),uf=le("contacts.directoryRevision","state","1.0.0","one",e=>Number.isSafeInteger(e)&&Number(e)>=0),pf=le("web.navigator","service","1.0.0","one",e=>oe(e)&&me(e,"open"),void 0,{open:{args:e=>de(e,[Zm]),result:fo}}),mf=le("selection.textAction","extension","1.0.0","many",e=>oe(e)&&typeof e.id=="string"&&typeof e.labelKey=="string"&&typeof e.label=="string"&&Array.isArray(e.surfaces)&&me(e,"run"),e=>[e.id]),ff=le("geo.navigator","service","1.0.0","one",e=>oe(e)&&me(e,"open"),void 0,{open:{args:e=>de(e,[Jm]),result:fo}}),gf=le("geo.search","service","1.0.0","one",e=>oe(e)&&me(e,"search")&&me(e,"reverse"),void 0,{search:{args:e=>de(e,[re]),result:Qm},reverse:{args:e=>de(e,[t=>Number.isFinite(t),t=>Number.isFinite(t)]),result:ef}}),Ii=le("agent.toolProvider","service","1.0.0","many",e=>oe(e)&&Array.isArray(e.tools)&&e.tools.every(rf)&&me(e,"execute"),e=>e.tools.map(t=>t.name),{execute:{args:e=>de(e,[re,oe,tf]),result:of}},e=>({tools:e.tools}),"global"),hf=le("guard.runtime","service","1.0.0","one",e=>oe(e)&&["resolve","requestApproval","consumeToken","audit"].every(t=>me(e,t)),void 0,{resolve:{args:e=>de(e,[oe]),result:oe},requestApproval:{args:e=>de(e,[oe]),result:zo},consumeToken:{args:e=>e.length>=1&&e.length<=2&&re(e[0])&&Be(e[1]),result:zo},audit:{args:e=>de(e,[oe]),result:fo}}),bf=le("browser.automation","service","1.0.0","one",e=>oe(e)&&["list","open","switch","close","snapshot","readText","readHtml","screenshot","navigate","back","forward","reload","click","type","select","scroll","pressKey"].every(t=>me(e,t)),void 0,{list:{args:e=>e.length===0,result:Re},open:{args:e=>de(e,[re]),result:Re},switch:{args:e=>de(e,[re]),result:Re},close:{args:e=>de(e,[re]),result:Re},snapshot:{args:e=>de(e,[re]),result:Re},readText:{args:e=>e.length>=1&&e.length<=2&&re(e[0])&&qm(e[1]),result:Re},readHtml:{args:e=>de(e,[re]),result:Re},screenshot:{args:e=>de(e,[re]),result:Re},click:{args:e=>de(e,[re,t=>typeof t=="number"]),result:Re},type:{args:e=>e.length>=3&&e.length<=4&&re(e[0])&&typeof e[1]=="number"&&re(e[2])&&(e[3]===void 0||typeof e[3]=="boolean"),result:Re},select:{args:e=>de(e,[re,t=>typeof t=="number",re]),result:Re},scroll:{args:e=>de(e,[re,t=>typeof t=="number",t=>typeof t=="number"]),result:Re},pressKey:{args:e=>de(e,[re,re]),result:Re},navigate:{args:e=>de(e,[re,re]),result:Re},back:{args:e=>de(e,[re]),result:Re},forward:{args:e=>de(e,[re]),result:Re},reload:{args:e=>de(e,[re]),result:Re}}),yf=le("fileTree.contextItem","extension","1.0.0","many",e=>oe(e)&&typeof e.id=="string"&&typeof e.label=="string"&&Be(e.labelKey)&&me(e,"run"),e=>[e.id]),wf=le("newTab.entry","extension","1.0.0","many",e=>oe(e)&&typeof e.id=="string"&&typeof e.labelKey=="string"&&me(e,"run"),e=>[e.id]),Ni=le("search.resultAction","extension","1.0.0","many",e=>oe(e)&&typeof e.cardKind=="string"&&me(e,"open"),e=>[e.cardKind]),vf=le("search.resultCard","extension","1.0.0","many",e=>oe(e)&&typeof e.cardKind=="string"&&me(e,"render")&&me(e,"open"),e=>[e.cardKind]),vn=le("metadataPanel.segment","extension","1.0.0","many",e=>oe(e)&&typeof e.id=="string"&&typeof e.labelKey=="string"&&me(e,"render"),e=>[e.id]),Pi=le("workspace.surface","extension","1.0.0","many",e=>oe(e)&&typeof e.id=="string"&&["left_sidebar","right_sidebar","main_workspace","footer"].includes(String(e.surface))&&me(e,"getSnapshot")&&me(e,"subscribe")&&me(e,"restore"),e=>[e.id]),xf=le("metadata.plugin","extension","1.0.0","many",e=>oe(e)&&typeof e.id=="string"&&typeof e.labelKey=="string"&&me(e,"facts"),e=>[e.id]),Tf=le("workspace.viewState","extension","1.0.0","many",e=>oe(e)&&typeof e.id=="string"&&["left_sidebar","right_sidebar","main_workspace"].includes(String(e.surface))&&me(e,"capture")&&me(e,"restore")&&me(e,"subscribe"),e=>[e.id]);var xn=e=>{if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Invalid bookmark data");let t=Object.getPrototypeOf(e);if(t!==null&&(Object.getPrototypeOf(t)!==null||typeof Object.getOwnPropertyDescriptor(t,"constructor")?.value!="function"||Function.prototype.toString.call(Object.getOwnPropertyDescriptor(t,"constructor").value)!=="function Object() { [native code] }"))throw new Error("Invalid bookmark prototype");let r=Object.create(null),n=Reflect.ownKeys(e);if(n.length>32)throw new Error("Invalid bookmark descriptor");for(let i of n){if(typeof i!="string")continue;if(["__proto__","prototype","constructor"].includes(i))throw new Error("Invalid bookmark key");let s=Object.getOwnPropertyDescriptor(e,i);s?.enumerable&&"value"in s&&(r[i]=s.value)}return r},Li=e=>!!(e&&typeof e=="object"&&!Array.isArray(e)),Vd=new Set(["main_workspace","left_sidebar","right_sidebar","footer"]),Bd=e=>Li(e)&&typeof e.surface=="string"&&Vd.has(e.surface)&&(e.instanceId===void 0||typeof e.instanceId=="string"&&e.instanceId.length<=512&&!/[\u0000-\u001f]/.test(e.instanceId));function Cr(e){let t=xn(e);if(!Bd(t))throw new Error("Invalid bookmark descriptor");let r=Ei({kind:"plugin",pluginId:"provider",surface:t.surface,instanceId:t.instanceId,itemId:t.itemId,state:t.state}),n=Md({folderPath:"",title:t.title,description:t.description,target:r});if(!n.title||typeof n.description!="string")throw new Error("Bookmark presentation is required");return{surface:r.surface,title:n.title,description:n.description,state:r.state,...r.instanceId===void 0?{}:{instanceId:r.instanceId},...r.itemId===void 0?{}:{itemId:r.itemId}}}function Oi(e){try{let t=Cr(e),r=xn(e);return JSON.stringify(t.state)===JSON.stringify(hn(r.state))}catch{return!1}}function Sf(e){try{let t=xn(e);if(t.status==="unavailable"||t.status==="invalid")return{status:t.status};if(t.status==="ready")return{status:"ready",bookmark:Cr(t.bookmark)}}catch{}return{status:"invalid"}}var kf=e=>{try{let t=xn(e);return t.status==="unavailable"||t.status==="invalid"||t.status==="ready"&&Oi(t.bookmark)}catch{return!1}},Ef=e=>Li(e)&&["restored","missing","unavailable","invalid"].includes(String(e.status)),Hd=le("workspace.bookmark","service","1.0.0","many",e=>Li(e)&&typeof e.id=="string"&&Vd.has(String(e.surface))&&bt(e.stateSchema)&&(e.itemStateSchema===void 0||bt(e.itemStateSchema))&&typeof e.capture=="function"&&typeof e.restore=="function",e=>[e.surface],{capture:{args:e=>e.length===1&&Bd(e[0]),result:kf,sanitizeResult:Sf},restore:{args:e=>e.length===1&&Oi(e[0]),result:Ef}},e=>({surface:e.surface,stateSchema:e.stateSchema,...e.itemStateSchema?{itemStateSchema:e.itemStateSchema}:{}}));function Mi(e,t,r){if(!bt(r.stateSchema)||r.itemStateSchema!==void 0&&!bt(r.itemStateSchema))throw new Error("Invalid bookmark state schema");let n=!0,i=(c,u,m=!1)=>mo(m&&r.itemStateSchema?r.itemStateSchema:r.stateSchema,c,8192)&&(!r.validate||r.validate(c,u)),s=(c,u,m)=>{let b=m?void 0:r.primary?r.primary(c):c.item,w=hn(b?.state??c.view);if(!i(w,u,!!b))throw new Error("Invalid bookmark state");return Cr({...u,title:b?.title??c.title,description:r.description(c,!!b),state:w,...b?{itemId:b.id}:{}})},a={id:t.id,surface:t.surface,stateSchema:r.stateSchema,...r.itemStateSchema?{itemStateSchema:r.itemStateSchema}:{},capture(c){if(!n||c.surface!==t.surface)return{status:"unavailable"};try{return{status:"ready",bookmark:s(t.getSnapshot(c.instanceId),c,!1)}}catch{return{status:"invalid"}}},async restore(c){if(!n||c.surface!==t.surface)return{status:"unavailable"};let u;try{if(u=Cr(c),!i(u.state,u,u.itemId!==void 0))return{status:"invalid"}}catch{return{status:"invalid"}}try{return await t.restore(u.state,u.instanceId),{status:n?"restored":"unavailable"}}catch{return{status:"missing"}}}},l=e.interop.services.provide(Hd,a),p;try{p=e.interop.extensions.provide(Pi,{...t,getSnapshot(c){let u=t.getSnapshot(c),m={surface:t.surface,...c===void 0?{}:{instanceId:c}},b,w;try{b=s(u,m,!1)}catch{}try{w=s(u,m,!0)}catch{}return{...u,bookmark:b,bookmarkView:w}}})}catch(c){throw n=!1,l(),c}return()=>{n=!1,p(),l()}}var Dr=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Wd=e=>typeof e=="string"&&/^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,127}$/.test(e);function qd(e){if(!Dr(e)||!Wd(e.id)||typeof e.label!="string"||!e.label.trim()||e.label.length>256||e.labelKey!==void 0&&typeof e.labelKey!="string"||!Array.isArray(e.items)||e.items.length>128||!Array.isArray(e.defaultItems)||typeof e.getSnapshot!="function"||typeof e.subscribe!="function"||e.invoke!==void 0&&typeof e.invoke!="function"||e.invokeAutomation!==void 0&&typeof e.invokeAutomation!="function"||e.pluginViews!==void 0&&typeof e.pluginViews!="boolean"||e.fileExtensions!==void 0&&(!Array.isArray(e.fileExtensions)||!e.fileExtensions.every(r=>typeof r=="string"&&/^\.[a-zA-Z0-9][a-zA-Z0-9.+_-]{0,63}$/.test(r))))return!1;let t=new Set;for(let r of e.items){if(!Dr(r)||!Wd(r.id)||t.has(r.id)||typeof r.label!="string"||!r.label.trim()||r.label.length>256||r.labelKey!==void 0&&typeof r.labelKey!="string"||r.available!==void 0&&typeof r.available!="boolean"||!["text","badge","button","select","toggle","range","thumbnail"].includes(String(r.kind)))return!1;t.add(r.id)}if(e.automation!==void 0){if(!Dr(e.automation)||Object.keys(e.automation).some(r=>r!=="actions")||!Dr(e.automation.actions)||typeof e.invokeAutomation!="function"||Object.keys(e.automation.actions).length>128)return!1;for(let[r,n]of Object.entries(e.automation.actions))if(!t.has(r)||!Dr(n)||!["button","number","string","boolean"].includes(String(n.type))||Object.keys(n).some(i=>!["type","integer","maxLength"].includes(i))||n.integer!==void 0&&(n.type!=="number"||typeof n.integer!="boolean")||n.maxLength!==void 0&&(n.type!=="string"||!Number.isSafeInteger(n.maxLength)||Number(n.maxLength)<1||Number(n.maxLength)>65536))return!1}return e.defaultItems.every(r=>typeof r=="string"&&t.has(r))&&new Set(e.defaultItems).size===e.defaultItems.length}var _i=le("workspace.details","extension","1.0.0","many",qd,e=>[`provider:${e.id}`,...e.items.map(t=>`item:${t.id}`)]);var Mw=[ve,`${ve}/**/secrets.json`,".git","node_modules","**/.env","**/.env.*"];var Zw=1024*1024;var ev=Object.freeze({activePerBackend:8,retainedPerBackend:32,activePerClient:4,retainedPerClient:16,active:64,retained:256,valueBytes:4190208,retainedBytes:67108864,controlRequests:17,controlTimeoutMs:5e3,pollMs:1e3});var tv=globalThis.Buffer;var Af=Object.freeze({schemaBytes:65536,schemaNodes:4096,schemaDepth:32,valueBytes:10*1024*1024,handles:256,pending:32,timeoutMs:2e3});var o,h,Tn=new Map,Sn;function ye(){return Sn}function kn(e,t){let r=Tn.get(e)??new Set;return r.add(t),Tn.set(e,r),()=>{r.delete(t),r.size||Tn.delete(e)}}function Yd(e){Sn?.dispose(),h=e,o=e.React;let t=!0,r=new Set;return Sn={api:e,assertActive:()=>{if(!t)throw new Error("To-Do read scope disposed")},onDispose:n=>(t?r.add(n):n(),()=>{r.delete(n)}),dispose:()=>{if(t){t=!1;for(let n of r)n();r.clear()}}},Sn.dispose}var If=1800;function En(e){let t=Oe();o.useEffect(()=>{let r=null,n=null,i=null,s=0,a=()=>{i&&i.classList.remove("todo-reveal-target"),i=null},l=u=>{if(u.mode==="create")return;s=u.nonce,u.mode==="edit"&&(t.clear(),e(u.todoId)),r!==null&&clearTimeout(r);let m=Date.now()+2500,b=()=>{if(r=null,s!==u.nonce)return;let w=[...Tn.get(u.todoId)??[]].find(y=>y.isConnected);if(!w){Date.now()<m?r=setTimeout(b,40):t.get()?.nonce===u.nonce&&t.clear();return}w.scrollIntoView({behavior:"smooth",block:"center"}),n!==null&&clearTimeout(n),a(),w.classList.add("todo-reveal-target"),i=w,n=setTimeout(a,If),t.get()?.nonce===u.nonce&&t.clear()};r=setTimeout(b,0)},p=t.subscribe(()=>{let u=t.get();u&&l(u)}),c=t.get();return c&&l(c),()=>{p(),s=0,r!==null&&clearTimeout(r),n!==null&&clearTimeout(n),a()}},[t,e])}function Oe(){return h.runtime.getOrCreate("todo.revealRequest",()=>{let e=0,t=()=>{for(let n of[...r.listeners])n()},r={value:null,listeners:new Set,get:()=>r.value,request:(n,i)=>{e+=1,r.value={todoId:n,mode:i,nonce:e},t()},clear:()=>{r.value&&(r.value=null,t())},subscribe:n=>(r.listeners.add(n),()=>r.listeners.delete(n))};return r})}function Xd(){Oe().request("","create"),h.workspace.revealOwnPanel("left_sidebar")}var Zd=`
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

`;var Jd=`/* \u2500\u2500 Todo panel (ported from core App.css) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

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

`;var Qd=`/* \u2500\u2500 Swipe \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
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

`;var el=`/* \u2500\u2500 Rows \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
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

`;var tl=`/* Tint the status label by its meaning, off the --todo-st-* scale above rather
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

`;var ol=`/* \u2500\u2500 Todo clock badge \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */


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

`;var rl=`/* \u2500\u2500 To-Do page (main_workspace \u2014 Things-style sections) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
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
  color: var(--accent-button-text, #fff);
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

`;var nl=`/* \u2500\u2500 Detail modal body (api.ui.Modal, bodyClassName) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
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
`;var sl=`/* \u2500\u2500 Edit sheet: one column, title, notes, then every property as a chip \u2500\u2500 */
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

`;var il=`/* \u2500\u2500 Sidebar tree \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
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
.todo-tree-row.todo-subgroup .todo-tree-dot {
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
`;var al=`/* \u2500\u2500 Filter surfaces \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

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
`;var dl=`/* \u2500\u2500 Settings: one bordered list per section, rows split by hairlines \u2500\u2500\u2500\u2500\u2500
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
`;var ll=`/* \u2500\u2500 Status badge \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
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

`;var cl=`/* \u2500\u2500 Main table \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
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

`;var ul=`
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
`;var Pf=Zd+Jd+Qd+el+tl+ol+rl+nl+sl+il+`

`+al+dl+ll+cl+ul,Gi="notes-todo-styles";function pl(){let e=document.getElementById(Gi);return e||(e=document.createElement("style"),e.id=Gi,document.head.appendChild(e)),e.textContent=Pf,()=>{document.getElementById(Gi)===e&&e.remove()}}var ne="#12120f",ue="#ffffff",zi=[{id:"green",family:"semantic",labelKey:"color.green",light:"#549c83",dark:"#549c83",onLight:ne,onDark:ne},{id:"red",family:"semantic",labelKey:"color.red",light:"#d33542",dark:"#d33542",onLight:ue,onDark:ue},{id:"amber",family:"semantic",labelKey:"color.amber",light:"#ff9f0a",dark:"#ff9f0a",onLight:ne,onDark:ne},{id:"blue",family:"semantic",labelKey:"color.blue",light:"#0075b2",dark:"#90cfff",onLight:ue,onDark:ne},{id:"yellow",family:"semantic",labelKey:"color.yellow",light:"#ad8500",dark:"#e6c45c",onLight:ne,onDark:ne},{id:"orange",family:"semantic",labelKey:"color.orange",light:"#bf5200",dark:"#fc8c50",onLight:ue,onDark:ne},{id:"purple",family:"semantic",labelKey:"color.purple",light:"#8149c0",dark:"#c095fc",onLight:ue,onDark:ne},{id:"pink",family:"semantic",labelKey:"color.pink",light:"#c52f9a",dark:"#da3aaa",onLight:ue,onDark:ne},{id:"brown",family:"semantic",labelKey:"color.brown",light:"#78490b",dark:"#c7925c",onLight:ue,onDark:ne},{id:"black",family:"semantic",labelKey:"color.black",light:"#0d0d0f",dark:"#3a3a3c",onLight:ue,onDark:ue},{id:"white",family:"semantic",labelKey:"color.white",light:"#fbfbfd",dark:"#f4f4f6",onLight:ne,onDark:ne},{id:"gray",family:"semantic",labelKey:"color.gray",light:"#717881",dark:"#c3cbd5",onLight:ue,onDark:ne},{id:"violet",family:"semantic",labelKey:"color.violet",light:"#873aa6",dark:"#c17fde",onLight:ue,onDark:ne},{id:"cyan",family:"semantic",labelKey:"color.cyan",light:"#008e9b",dark:"#68dfed",onLight:ne,onDark:ne},{id:"magenta",family:"semantic",labelKey:"color.magenta",light:"#b02184",dark:"#ec7bc0",onLight:ue,onDark:ne},{id:"indigo",family:"semantic",labelKey:"color.indigo",light:"#5140b4",dark:"#9b97f7",onLight:ue,onDark:ne},{id:"muted-green",family:"muted",labelKey:"color.mutedGreen",light:"#325c4c",dark:"#99ccaa",onLight:ue,onDark:ne},{id:"muted-red",family:"muted",labelKey:"color.mutedRed",light:"#9f5c54",dark:"#e4a197",onLight:ue,onDark:ne},{id:"muted-gold",family:"muted",labelKey:"color.mutedGold",light:"#918349",dark:"#ddce93",onLight:ne,onDark:ne},{id:"muted-blue",family:"muted",labelKey:"color.mutedBlue",light:"#5a7ea3",dark:"#84acd6",onLight:ne,onDark:ne},{id:"muted-violet",family:"muted",labelKey:"color.mutedViolet",light:"#826299",dark:"#c7aade",onLight:ue,onDark:ne},{id:"primary-blue",family:"accent",labelKey:"color.primaryBlue",light:"#2a66db",dark:"#90b7ff",onLight:ue,onDark:ne},{id:"teal",family:"accent",labelKey:"color.teal",light:"#007066",dark:"#5dcdbf",onLight:ue,onDark:ne},{id:"gold",family:"accent",labelKey:"color.gold",light:"#866200",dark:"#d8b262",onLight:ue,onDark:ne},{id:"rose",family:"accent",labelKey:"color.rose",light:"#861a50",dark:"#dd7aa1",onLight:ue,onDark:ne},{id:"maroon",family:"categorical",labelKey:"color.maroon",light:"#75061c",dark:"#e66d71",onLight:ue,onDark:ne},{id:"coral",family:"categorical",labelKey:"color.coral",light:"#d6673f",dark:"#ffad90",onLight:ne,onDark:ne},{id:"sand",family:"categorical",labelKey:"color.sand",light:"#a8885e",dark:"#f2d6b1",onLight:ne,onDark:ne},{id:"olive",family:"categorical",labelKey:"color.olive",light:"#636d11",dark:"#b0be60",onLight:ue,onDark:ne},{id:"lime",family:"categorical",labelKey:"color.lime",light:"#5b9a25",dark:"#a8eb7a",onLight:ne,onDark:ne},{id:"forest",family:"categorical",labelKey:"color.forest",light:"#215e29",dark:"#6caa71",onLight:ue,onDark:ne},{id:"mint",family:"categorical",labelKey:"color.mint",light:"#00856d",dark:"#a4f0dc",onLight:ue,onDark:ne},{id:"sky",family:"categorical",labelKey:"color.sky",light:"#3397c7",dark:"#aae0ff",onLight:ne,onDark:ne},{id:"navy",family:"categorical",labelKey:"color.navy",light:"#223f94",dark:"#6f92e5",onLight:ue,onDark:ne},{id:"plum",family:"categorical",labelKey:"color.plum",light:"#a552a3",dark:"#f1a6ee",onLight:ue,onDark:ne},{id:"slate",family:"categorical",labelKey:"color.slate",light:"#50627a",dark:"#aab9cc",onLight:ue,onDark:ne}],Lf=["semantic","muted","accent","categorical"];var Tx=new Map(zi.map(e=>[e.id,e])),Of={semantic:"Semantic",muted:"Muted",accent:"Accent & brand",categorical:"Categorical"},Mf=new Map(zi.map(e=>[e.id,e.labelKey.replace(/^color\./,"").replace(/([A-Z])/g," $1").replace(/^./,t=>t.toUpperCase())])),_f=/^[a-z][a-z0-9-]{0,47}$/,Gf={version:4,families:Lf.map(e=>({id:e,name:Of[e]})),colors:zi.map(e=>({id:e.id,familyId:e.family,name:Mf.get(e.id)??e.id,light:e.light,dark:e.dark})),archived:[]},Rf=e=>({version:4,families:e.families.map(t=>({...t})),colors:e.colors.map(t=>({...t})),archived:e.archived.map(t=>({...t}))});var zf=Rf(Gf);function Fi(){return zf}var Ri=["primary-blue","yellow","green","violet","orange","mint","rose","cyan","lime","brown","gold","blue","magenta","olive","navy","gray","teal","indigo","coral","sky","purple","forest","plum","sand","slate","pink","red"],Cn="palette:",Ff=/^#[0-9a-f]{6}$/i;function Dn(e){return e.startsWith(Cn)&&_f.test(e.slice(Cn.length))}function ge(e){return`${Cn}${e}`}function Ar(e){return Dn(e)?e.slice(Cn.length):void 0}function ml(e){if(typeof e!="string")return;let t=e.trim();return Dn(t)?t:Ff.test(t)?t.toLowerCase():void 0}function Me(e){let t=Ar(e);return t?`var(--color-${t})`:e}function Vt(e){let t=Ar(e);return t?`var(--color-${t}-on)`:"var(--title-color)"}function $i(e){let t=new Set(e.map(r=>Ar(r)??r.toLowerCase()));return ge(Ri.find(r=>!t.has(r))??Ri[0])}function fl(e){let t=0;for(let n=0;n<e.length;n+=1)t=t*31+e.charCodeAt(n)|0;let r=Ri;return ge(r[Math.abs(t)%r.length])}function ee(e){return e.trim().toLowerCase()}function $f(e,t,r){if(!Array.isArray(e))return[];let n=[];for(let i of e){let s=typeof i=="string"?i.trim():"",a=ee(s);!a||a===ee(t)||r.has(a)||(r.add(a),n.push(s))}return n}function Uf(e){return`group_${ee(e).replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"")||"group"}`}function Je(e){if(!Array.isArray(e))return[];let t=[],r=new Set;for(let n of e){if(!n||typeof n!="object")continue;let i=n,s=typeof i.name=="string"?i.name.trim():"",a=ee(s);if(!s||r.has(a))continue;r.add(a);let l=typeof i.id=="string"&&i.id.trim()?i.id.trim():Uf(s),p=ml(i.color)??$i(t.map(m=>m.color)),c=$f(i.aliases,s,r),u=typeof i.parent=="string"?i.parent.trim():"";t.push({id:l,name:s,color:p,...c.length?{aliases:c}:{},...u?{parent:u}:{}})}return $o(t)}function $o(e){let t=new Map;for(let s of e)t.has(s.id)||t.set(s.id,s);let r=s=>{let a=s.parent?t.get(s.parent):void 0;return a&&a.id!==s.id?a:void 0},n=s=>{let a=r(s);return a!==void 0&&r(a)===void 0},i=[];for(let s of e)if(!n(s)){if(s.parent===void 0)i.push(s);else{let{parent:a,...l}=s;i.push(l)}for(let a of e)a.parent===s.id&&a.id!==s.id&&n(a)&&i.push(a)}return i}function Ui(e,t){return e.filter(r=>r.parent===t)}function Ki(e,t){return[t,...Ui(e,t.id)]}function Uo(e,t,r,n,i){let s=$o(e);if(!s.find(k=>k.id===t))return null;let l=s.some(k=>k.parent===t),p=s.filter(k=>k.id!==t&&k.parent!==t),c=p.findIndex(k=>k.id===r);if(c<0)return null;let u=n==="before"?c:c+1,m=p[u-1],b=p[u],w=m?m.parent??m.id:null,y=w!==null&&b?.parent===w;return!l&&w!==null&&(y||i)?{parent:w,before:y?b.id:null}:{parent:null,before:p.slice(u).find(k=>k.parent===void 0)?.id??null}}function Ir(e,t,r){let n=$o(e),i=n.find(m=>m.id===t);if(!i)throw new Error("Group no longer exists");let s=n.filter(m=>m.id===t||m.parent===t),a=n.filter(m=>m.id!==t&&m.parent!==t),{parent:l,...p}=i;if(r.parent!==null){let m=a.find(k=>k.id===r.parent);if(!m||m.parent!==void 0||s.length>1)throw new Error("A subgroup cannot have subgroups");let b=a.filter(k=>k.parent===m.id),w=r.before===null?void 0:b.find(k=>k.id===r.before);if(r.before!==null&&!w)throw new Error("Groups changed; refresh before moving");let y=w??a[a.indexOf(b.at(-1)??m)+1],x=y?a.indexOf(y):a.length;return[...a.slice(0,x),{...p,parent:m.id},...a.slice(x)]}let c=r.before===null?void 0:a.find(m=>m.id===r.before&&m.parent===void 0);if(r.before!==null&&!c)throw new Error("Groups changed; refresh before moving");let u=c?a.indexOf(c):a.length;return[...a.slice(0,u),p,...s.slice(1),...a.slice(u)]}function gl(e,t,r,n){let i=$o(e),s=i.find(u=>u.id===t);if(!s)return null;let a=i.filter(u=>u.parent===s.parent),l=a.indexOf(s),p=r==="before"?n?0:l-1:n?a.length-1:l+1;if(p===l||p<0||p>=a.length)return null;let c=a.filter(u=>u.id!==t);return{parent:s.parent??null,before:c[p]?.id??null}}function at(e,t){let r=ee(t??"");if(r)return e.find(n=>ee(n.name)===r||(n.aliases??[]).some(i=>ee(i)===r))}function Ko(e,t){return at(t,e)?.name}function hl(e,t){let r=ee(e??"");return r?at(t,e)?.color??fl(r):ge("primary-blue")}function jo(e){return $i(e.map(t=>t.color))}function ji(e){let t={};for(let r of e){let n=ee(r??"");n&&(t[n]=(t[n]??0)+1)}return t}function bl(e,t){return new Set(Ki(e,t).flatMap(r=>[r.name,...r.aliases??[]]).map(ee))}function $e(e,t=""){return typeof e=="string"?e:t}function An(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function In(e){let t=$e(e).trim();return/^([01]\d|2[0-3]):[0-5]\d$/.test(t)?t:void 0}function yl(e){let t=$e(e).trim().toLowerCase();return/^#[0-9a-f]{6}$/.test(t)?t:void 0}var Kf=["website","email","location","phone","sms","date","datetime","time","duration","app","subscription"],Ax=Object.fromEntries(Kf.map(e=>[e,{destination:"ask",recognize:!0}]));var jf=new Set(["javascript","vbscript","data","file","blob","about","chrome","chrome-extension","devtools","view-source",jt]);function Vf(e){return/^([a-z][a-z\d+.-]*):/i.exec(e)?.[1].toLowerCase()??""}function Vi(e){if(typeof e!="string"||e.length>16384||/[\u0000-\u0020\u007f]/.test(e))return null;let t=Vf(e);if(!t||jf.has(t)||t.startsWith(`${jt}-`))return null;try{let n=new URL(e);if(["http","https"].includes(t)&&(!n.hostname||n.username||n.password))return null}catch{return null}return{category:["http","https"].includes(t)?"website":t==="mailto"?"email":["geo","maps"].includes(t)?"location":["tel","callto"].includes(t)?"phone":["sms","smsto"].includes(t)?"sms":["webcal","webcals"].includes(t)?"subscription":"app",value:e}}var Bf=16384,Hf=/^[A-Za-z0-9][A-Za-z0-9_-]*$/;function Wf(e){if(!e||e.length>Bf||!/^[A-Za-z0-9_-]+$/.test(e))return null;try{let t=e.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-e.length%4)%4),r=atob(t),n=Uint8Array.from(r,s=>s.charCodeAt(0)),i=JSON.parse(new TextDecoder().decode(n));return i.v!==1||!i.state||typeof i.state!="object"||Array.isArray(i.state)?null:i.state}catch{return null}}function qf(e){try{let t=new URL(e);if(t.protocol!==`${Cd}:`||t.hostname!==Dd)return null;let r=t.searchParams.get("realm")??"",n=Sr(t.searchParams.get("file"));if(n)return r?{kind:"file",relPath:n,realm:r}:{kind:"file",relPath:n};if(r)return{kind:"realm",realm:r};let i=t.searchParams.get("plugin")??"";if(!Hf.test(i))return null;let s=Wf(t.searchParams.get("state")??""),a=t.searchParams.get("surface");if(a&&!["main_workspace","left_sidebar","right_sidebar","footer"].includes(a))return null;let l=t.searchParams.get("instance");return l&&l.length>512?null:s?{kind:"plugin",pluginId:i,state:s,...a?{surface:a}:{},...l?{instanceId:l}:{}}:null}catch{return null}}function Bt(e){let t=qf(e);return t?.kind==="file"?t.relPath:null}function wl(e){return Vi(e)!==null}function go(e){return`${e}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`}var Bi=["auto","white","black"],Nr=40,Bo=40;var vl=["completed","canceled"],Nn="statuses",Pr=[{id:"open",labelKey:"todo.status.todo",color:ge("gray"),done:!1,cls:"todo-st-open",locked:!0},{id:"completed",labelKey:"todo.status.completed",color:ge("green"),done:!0,cls:"todo-st-completed",locked:!0},{id:"inprogress",labelKey:"todo.status.inProgress",color:ge("primary-blue"),done:!1,cls:"todo-st-inprogress",locked:!1},{id:"waiting",labelKey:"todo.status.waiting",color:ge("yellow"),done:!1,cls:"todo-st-waiting",locked:!1},{id:"onhold",labelKey:"todo.status.onHold",color:ge("orange"),done:!1,cls:"todo-st-onhold",locked:!1},{id:"delegated",labelKey:"todo.status.delegated",color:ge("mint"),done:!1,cls:"todo-st-delegated",locked:!1},{id:"deferred",labelKey:"todo.status.deferred",color:ge("violet"),done:!1,cls:"todo-st-deferred",locked:!1},{id:"canceled",labelKey:"todo.status.canceled",color:ge("red"),done:!0,cls:"todo-st-canceled",locked:!1}],Pn=ge("teal"),Hi=Pr,Ho=Pr.map(e=>e.id),ho=Pr.filter(e=>!e.locked).map(e=>e.id),Yf=Pr.filter(e=>e.done).map(e=>e.id),Vo=new Map(Pr.map(e=>[e.id,e])),Wi=new Set(ho);function dt(e){return typeof e=="string"&&/^custom-[a-z0-9]{1,32}$/.test(e)}function qi(){return`custom-${crypto.randomUUID().replace(/-/g,"").slice(0,12)}`}function Ln(e){if(!Array.isArray(e))return[];let t=new Set,r=[];for(let n of e){if(!n||typeof n!="object")continue;let i=n,s=typeof i.label=="string"?i.label.replace(/[\u0000-\u001f]/g," ").trim().slice(0,Bo):"";if(!(!dt(i.id)||t.has(i.id)||!s)&&(t.add(i.id),r.push({id:i.id,label:s,done:i.done===!0}),r.length>=Nr))break}return r}function Yi(e,t){return Vo.has(e)?t.done?.[e]??Vo.get(e).done:t.custom.some(r=>r.id===e&&r.done)}function Lr(e){if(typeof e=="string")return Ho.includes(e)||dt(e)?e:void 0}function Te(e){return e.status??(e.completed?"completed":"open")}function xl(e,t){return e===null||e==="open"?{completed:!1,status:void 0}:{completed:Yi(e,t),status:e}}var At="todo.tasks",Ht="todo.task_tags",bo="todo.task_links",yo="todo.task_attachments",Wo="todo.focus_sessions",lt="todo.status_history";async function On(e,t,r={},n){let i=[],s=r.cursor;do{n?.();let a=await e.data.dataset(t).query(r.select?{select:r.select,where:r.where,limit:1e3,cursor:s}:{where:r.where,limit:1e3,cursor:s});n?.(),i.push(...a.rows),s=a.cursor}while(s);return i}var Xf=200;function Tl(e,t=At){let r=e?.keys;if(!Array.isArray(r)||!r.length||r.length>Xf)return null;let n=t===At?"id":"taskId",i=[];for(let s of r){let a=s?.[n];if(typeof a!="string"||!a)return null;i.push(a)}return i}var wo=["normal","low","medium","high"];function Mn(e){return typeof e=="string"&&wo.includes(e)}function Sl(e){return/^([01]\d|2[0-3]):[0-5]\d$/.test(e)}function ae(e=new Date){let t=String(e.getMonth()+1).padStart(2,"0"),r=String(e.getDate()).padStart(2,"0");return`${e.getFullYear()}-${t}-${r}`}function vo(e){let[t,r,n]=e.split("-").map(s=>parseInt(s,10));if(!t||!r||!n)return null;let i=new Date(t,r-1,n);return i.setHours(0,0,0,0),i}function ct(e,t){let r=vo(e);return r?(r.setDate(r.getDate()+t),ae(r)):e}var Zf=/^\d{4}-\d{2}-\d{2}$/;function Jf(e,t){let r=vo(e),n=vo(t);return r&&n?Math.round((n.getTime()-r.getTime())/864e5):0}function Se(e){let t=e.dueDate?.slice(0,10),r=e.endDate?.slice(0,10);return t&&r&&Zf.test(r)&&r>t?r:void 0}function xo(e){let t=Se(e),{startTime:r}=e,n=r&&e.endTime&&(t||e.endTime>r)?e.endTime:void 0;return{...e,endDate:t,endTime:n}}function _n(e,t){let r=Se(e);if(!r||t.endDate!==e.endDate)return t;let n=e.dueDate.slice(0,10),i=t.dueDate?.slice(0,10);return i?i===n?t:{...t,endDate:ct(r,Jf(n,i))}:{...t,endDate:void 0}}function Wt(e){return Se(e)??e.dueDate?.slice(0,10)??""}function Gn(e,t,r=!0){if(!e.dueDate)return"";let n=Se(e);if(!n){let a=e.startTime?`${e.startTime}${e.endTime?`\u2013${e.endTime}`:""}`:"";return[r?t(e.dueDate.slice(0,10)):"",a].filter(Boolean).join(" ")}let i=[r?t(e.dueDate.slice(0,10)):"",e.startTime??""].filter(Boolean).join(" "),s=[t(n),e.endTime??""].filter(Boolean).join(" ");return i?`${i} \u2192 ${s}`:`\u2192 ${s}`}function kl(e){return e===!0}function Qf(e){return Mn(e)?e:"normal"}function Rn(e){if(typeof e=="number"&&Number.isFinite(e)&&e>=0)return Math.round(e)}function eg(e){return Array.isArray(e)?e.filter(t=>An(t)).map(t=>({startedAt:$e(t.startedAt),endedAt:$e(t.endedAt),activeMinutes:Rn(t.activeMinutes)??0,pauseMinutes:Rn(t.pauseMinutes)??0})).filter(t=>t.startedAt&&t.endedAt):[]}function Xi(e){return Array.isArray(e)?e.filter(t=>An(t)).map(t=>({from:Lr(t.from),to:Lr(t.to),changedAt:$e(t.changedAt)})).filter(t=>!!t.from&&!!t.to&&!!t.changedAt&&t.from!==t.to):[]}function tg(e){if(typeof e!="string")return;let t=e.trim();return/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/.test(t)?t:void 0}function Zi(e){if(typeof e!="string")return;let t=e.trim();if(t)return Bt(t)||wl(t)?t:void 0}function og(e){let t=Array.isArray(e)?e:[],r=[...new Set(t.map(n=>Zi(n)).filter(n=>!!n))];return r.length?r:void 0}function rg(e){if(!Array.isArray(e))return;let t=[...new Set(e.map(r=>vi(r)).filter(r=>!!r))];return t.length?t:void 0}function ng(e){if(!An(e))return;let t=$e(e.name).trim();if(!t)return;let r=Number(e.lng),n=Number(e.lat);return Number.isFinite(r)&&Number.isFinite(n)&&Math.abs(r)<=180&&Math.abs(n)<=90?{name:t,lng:r,lat:n}:{name:t}}function zn(e){let t=e,r=new Date().toISOString(),n=$e(t.id,go("todo")),i=$e(t.createdAt,r),s=eg(t.history),a=Xi(t.statusHistory),l=Lr(dt(t.customStatus)?t.customStatus:t.status);return xo({id:n,title:$e(t.title).trim(),completed:kl(t.completed)||l==="completed"||l==="canceled",priority:Qf(t.priority),dueDate:$e(t.dueDate),endDate:$e(t.endDate)||void 0,reminderOffsets:Array.isArray(t.reminderOffsets)?t.reminderOffsets:void 0,reminderTime:In(t.reminderTime),startTime:In(t.startTime),endTime:In(t.endTime),color:yl(t.color),note:$e(t.note),tags:Array.isArray(t.tags)?t.tags.filter(p=>typeof p=="string"&&!!p.trim()).map(p=>p.trim()):[],estimatedMinutes:Rn(t.estimatedMinutes),actualMinutes:Rn(t.actualMinutes),history:s.length?s:void 0,statusHistory:a.length?a:void 0,status:l,filePath:vi(t.filePath),group:$e(t.group).trim()||void 0,flagged:kl(t.flagged)||void 0,urls:og(t.urls),attachments:rg(t.attachments),location:ng(t.location),remindAt:tg(t.remindAt),reminderFiredAt:$e(t.reminderFiredAt)||void 0,createdAt:i,updatedAt:$e(t.updatedAt,i)})}function qt(e,t,r){let n=(c,u=!1)=>{let m=new Map;for(let b of c){let w=m.get(b.taskId);w?w.push(b):m.set(b.taskId,[b])}if(u)for(let b of m.values())b.sort((w,y)=>Number(w.position)-Number(y.position));return m},i=n(t.tags),s=n(t.links,!0),a=n(t.attachments,!0),l=n(t.sessions,!0),p=n(t.statusHistory,!0);return e.map(c=>zn({...c,tags:(i.get(c.id)??[]).map(u=>u.tag),urls:(s.get(c.id)??[]).map(u=>u.url),attachments:(a.get(c.id)??[]).map(u=>u.path),history:l.get(c.id)??[],statusHistory:p.get(c.id)??[]})).map(c=>({...c,group:Ko(c.group,r)??c.group})).filter(c=>c.title)}var Or=[At,Ht,bo,yo],sg=[...Or,Wo,lt],Fn=Or;function ig(e,t){let r=ye(),n=!0,i=!1,s=()=>{i||(i=!0,queueMicrotask(()=>{i=!1,n&&t()}))},a=e.map(c=>r.api.data.dataset(c).subscribe(s)),l=()=>{n=!1,a.forEach(c=>c())},p=r.onDispose(l);return()=>{p(),l()}}function Yt(e){return ig(Fn,e)}function Dl(e){let t=Or.map(r=>h.data.dataset(r).subscribe(e));return()=>t.forEach(r=>r())}function Ji(e,t,r=ye(),n){return On(r.api,e,{where:t,cursor:n},r.assertActive)}var ag=e=>!!e&&typeof e=="object"&&"code"in e&&e.code==="limit-exceeded";async function dg(e,t){let r=e.map(()=>[]),n=e.map((i,s)=>({...i,index:s,cursor:void 0}));for(;n.length;){t.assertActive();let i=n.map(a=>({operation:"query",dataset:a.dataset,query:{where:a.where,limit:1e3,cursor:a.cursor}})),s;try{s=(await t.api.data.snapshot(i)).values}catch(a){if(!ag(a))throw a;(await Promise.allSettled(n.map(p=>Ji(p.dataset,p.where,t,p.cursor)))).forEach((p,c)=>{if(p.status==="rejected")throw p.reason;r[n[c].index].push(...p.value)});break}t.assertActive(),n=n.flatMap((a,l)=>{r[a.index].push(...s[l].rows);let p=s[l].cursor;return p?[{...a,cursor:p}]:[]})}return r}async function Qi(e,t,r){let n=r?typeof r=="string"?r:{in:r}:void 0,i=n===void 0?void 0:{taskId:n},s=[bo,yo,...t?[Wo,lt]:[]],[a,l,p,c,u=[],m=[]]=await dg([{dataset:At,where:n===void 0?void 0:{id:n}},{dataset:Ht,where:i},...s.map(b=>({dataset:b,where:i}))],e);return e.assertActive(),{tasks:a,relations:{tags:l,links:p,attachments:c,sessions:u,statusHistory:m}}}async function lg(e,t,r){let{tasks:n,relations:i}=await Qi(e,t,r);return qt(n,i,Je(e.api.getState().groups))}var El=new WeakMap;function Mr(e,t,r,n,i){try{e.assertActive()}catch(p){return Promise.reject(p)}let s=El.get(e);s||(s=new Map,El.set(e,s));let a=s.get(t);if(!a){a={revision:0,pending:new Map};let p=a,c=r.map(u=>e.api.data.dataset(u).subscribe(()=>{p.revision++}));e.onDispose(()=>{c.forEach(u=>u()),s.clear()}),s.set(t,a)}let l=a.pending.get(n);return l||(l=(async()=>{for(await Promise.resolve();;){e.assertActive();let p=a.revision,c=await i();if(e.assertActive(),p===a.revision)return c}})().finally(()=>{a.pending.delete(n)}),a.pending.set(n,l)),l}function Al(e,t){let r=ye();return Mr(r,e?"full":"calendar",e?sg:Or,t??"",()=>lg(r,e,t))}var Cl=new WeakMap,cg=0;function ug(e,t){let r=Cl.get(e);r||(r=new Map,Cl.set(e,r));let n=r.get(t);if(!n){let a={users:0,key:String(++cg),scope:{...e,assertActive:()=>{if(e.assertActive(),!a.users)throw new Error("To-Do selection disposed")}}};n=a,r.set(t,n)}n.users++;let i=n,s=!0;return{reader:n,release:()=>{s&&(s=!1,i.users--,i.users||r.delete(t))}}}function pg(e,t,r){return Mr(e,"statusHistory",[lt],r.key,async()=>{let n=await Ji(lt,{taskId:t},r.scope);return n.sort((i,s)=>Number(i.position)-Number(s.position)),Xi(n)})}function Il(e){let t=ye(),[r,n]=o.useState(null);return o.useEffect(()=>{let{reader:i,release:s}=ug(t,e),a=0,l=!1,p=()=>{let b=++a;pg(t,e,i).then(w=>{!l&&b===a&&n({scope:t,id:e,history:w})}).catch(()=>{})},c=t.api.data.dataset(lt).subscribe(b=>{(!b.keys||b.keys.some(w=>w.taskId===e))&&p()}),u=()=>{l=!0,c(),s()},m=t.onDispose(u);return p(),()=>{m(),u()}},[e,t]),r?.id===e&&r.scope===t?r.history:[]}function ea(){return Al(!0)}async function He(e){return e?(await Al(!0,e))[0]??null:null}function Nl(e,t,r,n){let i=ye();return Mr(i,"calendarPage",Or,JSON.stringify([e,t,r,n]),async()=>{i.assertActive();let s=await i.api.data.dataset(At).query({where:{and:[{dueDate:{neq:""}},{dueDate:{lt:`${t}\uFFFF`}},{or:[{dueDate:{gte:e}},{endDate:{gte:e}}]}]},orderBy:[{field:"dueDate",direction:"asc"},{field:"id",direction:"asc"}],limit:r,cursor:n});i.assertActive();let a=async m=>{let b=[];for(let w=0;w<s.rows.length;w+=100)b.push(...await Ji(m,{taskId:{in:s.rows.slice(w,w+100).map(y=>String(y.id))}},i));return b},l=await Promise.allSettled([a(Ht),a(bo),a(yo)]),[p,c,u]=l.map(m=>{if(m.status==="rejected")throw m.reason;return m.value});return i.assertActive(),{todos:qt(s.rows,{tags:p,links:c,attachments:u,sessions:[],statusHistory:[]},Je(i.api.getState().groups)),...s.cursor?{cursor:s.cursor}:{}}})}var Yo={items:2e3,text:512,note:4e3,iconPath:8192},ke={type:"string"},qo={type:"boolean"},Pl={type:"object",required:["viewBox","path"],properties:{viewBox:ke,path:ke}},mg={type:"object",required:["id","title","date"],properties:{id:ke,title:ke,date:ke,endDate:ke,startTime:ke,endTime:ke,completed:qo,note:ke,group:ke,icon:Pl,readOnly:qo,schedule:ke}},fg={type:"object",required:["name"],properties:{name:ke,description:ke,icon:Pl,localized:{type:"object",properties:{},additionalProperties:!0}}},$n=bn({id:"todo.itemSource",kind:"service",version:"1.1.0",cardinality:"many",wire:{metadataKeys:["integration"],value:{type:"object",required:["integration","list","open"],properties:{integration:fg,list:{type:"function"},update:{type:"function"},open:{type:"function"}}},serviceCalls:{list:{args:{type:"tuple",items:[{type:"object",required:["limit"],properties:{limit:{type:"number"}}}]},result:{type:"object",required:["items","revision"],properties:{items:{type:"array",items:mg,maxItems:Yo.items},revision:ke}}},update:{args:{type:"tuple",items:[ke,{type:"object",properties:{completed:qo,date:ke,endDate:ke,startTime:ke,endTime:ke}}]},result:qo},open:{args:{type:"tuple",minItems:1,items:[ke,{type:"object",properties:{newTab:qo}}]},result:qo}}}}),Ll=bn({id:"todo.itemSourceRevision",kind:"state",version:"1.0.0",cardinality:"many",wire:{value:{type:"number"}}});var Ol="ext:",Ml="hiddenItemSources",Ie=e=>typeof e=="string"&&e.startsWith(Ol),Zo=e=>!!e&&(!!e.source||Ie(e.id)),gg=(e,t)=>`${Ol}${e}:${t}`,ta=JSON.stringify([[],[]]);function yt(){return h.runtime.getOrCreate("todo.itemSources",()=>({all:[],visible:[],sources:[],listeners:new Set,generation:0,signature:ta}))}function _l(){for(let e of[...yt().listeners])e()}function Xt(){return yt().visible}function Qe(){return yt().sources}function We(e){let t=yt().listeners;return t.add(e),()=>{t.delete(e)}}function nt(e){return e&&Ie(e)?yt().all.find(t=>t.id===e):void 0}function Un(){let e=h.settings.get()[Ml];return Array.isArray(e)?e.filter(t=>typeof t=="string"):[]}function Jo(e,t){let r=Un(),n=t?[...new Set([...r,e])]:r.filter(i=>i!==e);Gr(n),h.settings.set(Ml,n)}function Gr(e=Un()){let t=yt(),r=new Set(e),n=t.all.filter(a=>!r.has(a.source.owner)),i=t.sources.map(a=>({...a,open:t.all.filter(l=>l.source.owner===a.owner&&!l.completed).length,hidden:r.has(a.owner)})),s=JSON.stringify([n,i]);s!==t.signature&&(t.signature=s,t.visible=n,t.sources=i,_l())}var Kn=/^\d{4}-\d{2}-\d{2}$/,jn=/^([01]\d|2[0-3]):[0-5]\d$/,_r=(e,t=Yo.text)=>e.slice(0,t),Gl=e=>e&&e.path.length<=Yo.iconPath&&e.viewBox.length<=64?{viewBox:e.viewBox,path:e.path}:void 0;function hg(e,t){let r=h.ui.language(),n=e?.localized?.[r]??e?.localized?.[r.split("-")[0]],i=typeof n?.name=="string"&&n.name.trim()?n.name:e?.name?.trim()||t,s=typeof n?.description=="string"&&n.description.trim()?n.description:e?.description;return{name:_r(i,80),...s?{description:_r(s)}:{}}}var bg=["date","datetime","range"];function yg(e,t,r){let n=e.title.trim();if(!e.id||!n||!Kn.test(e.date))return null;let i=e.startTime&&jn.test(e.startTime)?e.startTime:void 0,s=i&&e.endTime&&jn.test(e.endTime)?e.endTime:void 0,a=e.endDate&&Kn.test(e.endDate)&&e.endDate>e.date?e.endDate:void 0,l=Gl(e.icon)??t.icon,p=e.completed===!0;return{id:gg(t.owner,e.id),title:_r(n),completed:p,...p?{status:"completed"}:{},priority:"normal",dueDate:e.date,...a?{endDate:a}:{},...i?{startTime:i}:{},...s?{endTime:s}:{},note:e.note?_r(e.note,Yo.note):"",tags:[],...e.group?.trim()?{group:_r(e.group.trim(),120)}:{},createdAt:"1970-01-01T00:00:00.000Z",updatedAt:"1970-01-01T00:00:00.000Z",source:{owner:t.owner,providerId:t.providerId,itemId:e.id,name:t.name,...l?{icon:l}:{},completable:r&&e.completed!==void 0&&e.readOnly!==!0,...r&&e.schedule&&bg.includes(e.schedule)?{schedule:e.schedule}:{}}}}async function wg(){let e=yt(),t=++e.generation,r=h.interop.services.providers($n),n=await Promise.all(r.map(async a=>{let l=await a.invoke("list",[{limit:Yo.items}]).catch(()=>null);return{provider:a,page:l?.ok?l.value:null}}));if(t!==e.generation)return;let i=[],s=[];for(let{provider:a,page:l}of n){let p=a.metadata?.integration,{name:c,description:u}=hg(p,a.owner),m=Gl(p?.icon),b=a.methods.includes("update"),w=(l?.items??[]).map(x=>yg(x,{owner:a.owner,providerId:a.providerId,name:c,...m?{icon:m}:{}},b)).filter(x=>!!x),y=new Set;for(let x of w)y.has(x.id)||(y.add(x.id),i.push(x));s.push({owner:a.owner,providerId:a.providerId,name:c,...u?{description:u}:{},...m?{icon:m}:{},count:y.size,open:0,hidden:!1})}e.all=i,e.sources=s,Gr()}var To=null;function Xo(){To&&clearTimeout(To),To=setTimeout(()=>{To=null,wg()},30)}function oa(e){return h.interop.services.providers($n).find(t=>t.providerId===e.source?.providerId)}async function Vn(e,t){let r=nt(e),n=r?oa(r):void 0;if(!r?.source?.completable||!n)return!1;let i=yt(),s=u=>{i.all=i.all.map(m=>m.id===e?u:m),Gr()},{status:a,...l}=r;s({...l,completed:t,...t?{status:"completed"}:{}});let p=await n.invoke("update",[r.source.itemId,{completed:t}]).catch(()=>null),c=!!p?.ok&&p.value===!0;return c||s(r),Xo(),c}async function Rl(e,t){let r=nt(e),n=r?oa(r):void 0;if(!r?.source?.schedule||!n||!Kn.test(t.date))return!1;let i={date:t.date,...t.endDate&&Kn.test(t.endDate)&&t.endDate>t.date?{endDate:t.endDate}:{},...t.startTime&&jn.test(t.startTime)?{startTime:t.startTime}:{},...t.startTime&&t.endTime&&jn.test(t.endTime)?{endTime:t.endTime}:{}},s=yt(),a=w=>{s.all=s.all.map(y=>y.id===e?w:y),Gr()},{endDate:l,startTime:p,endTime:c,...u}=r;a({...u,dueDate:i.date,...i.endDate?{endDate:i.endDate}:{},...i.startTime?{startTime:i.startTime}:{},...i.endTime?{endTime:i.endTime}:{}});let m=await n.invoke("update",[r.source.itemId,i]).catch(()=>null),b=!!m?.ok&&m.value===!0;return b||a(r),Xo(),b}async function Zt(e,t){let r=nt(e),n=r?oa(r):void 0;if(!r?.source||!n)return!1;let i=await n.invoke("open",t?[r.source.itemId,t]:[r.source.itemId]).catch(()=>null);return!!i?.ok&&i.value===!0}function zl(){let e=h.interop.services.subscribe($n,Xo),t=h.interop.state.subscribe(Ll,Xo),r=Un().join(`
`),n=h.settings.subscribe(()=>{let s=Un().join(`
`);s!==r&&(r=s,Gr())}),i=h.ui.onLanguageChanged(Xo);return Xo(),()=>{e(),t(),n(),i(),To&&(clearTimeout(To),To=null);let s=yt();s.generation++,s.all=[],s.visible=[],s.sources=[],s.signature!==ta&&_l(),s.signature=ta}}async function Jt(e){if(Zo(e))return!1;try{return await h.backend.call("records.append",{record:e})}catch{return!1}}async function ra(e,t,r,n,i=!1){if(Ie(e)||Zo(t))return null;try{let s=await h.backend.call("records.update",{id:e,record:t,expectedUpdatedAt:r,documentRevision:n,...i?{exactStatusHistory:i}:{}});return s.ok&&n&&s.documentRevision&&Object.assign(n,s.documentRevision),s.ok?s:null}catch{return null}}async function na(e,t,r,n,i=!1){let s=await ra(e,t,r,n,i);return s?s.record??t:null}async function sa(e,t,r,n){return await na(e,t,r,n)!==null}function ia(e,t,r){return na(e,t,r)}async function Rr(e,t){return await na(e,t,void 0,void 0,!0)!==null}async function Qt(e){if(Ie(e))return!1;try{return await h.backend.call("records.delete",{id:e})}catch{return!1}}function zr(e){let t=[],r=e.replace(/#(\S+)/g,(n,i)=>(t.push(i.toLowerCase())," ")).replace(/\s+/g," ").trim().toLowerCase();return{tags:t,text:r}}function aa(e){let t=zr(e);return!t.tags.length&&!t.text?()=>!0:(r,...n)=>{for(let i of t.tags)if(!r.some(s=>s.toLowerCase().startsWith(i)))return!1;return!t.text||n.some(i=>i.toLowerCase().includes(t.text))}}var Fl=new WeakMap;function vg(e){let t=Fl.get(e);if(!t){let r=e.title.toLowerCase(),n=e.note.toLowerCase();t={tags:(e.tags??[]).map(i=>i.toLowerCase()),withGroup:[r,n,(e.group??"").toLowerCase()],withoutGroup:[r,n]},Fl.set(e,t)}return t}function $l(e,t=!0){let r=zr(e);return!r.tags.length&&!r.text?()=>!0:n=>{let i=vg(n);for(let s of r.tags)if(!i.tags.some(a=>a.startsWith(s)))return!1;return!r.text||(t?i.withGroup:i.withoutGroup).some(s=>s.includes(r.text))}}var da=100;function eo(e,t,r,n,i){return On(e,t,{select:r,where:n},i)}var xg={tags:[],links:[],attachments:[],sessions:[],statusHistory:[]};async function Ul(e,t,r){let[n,i]=await Promise.all([eo(e,At,t,r.where,r.assertActive),r.withTags?eo(e,Ht,["taskId","tag"],void 0,r.assertActive):[]]);return qt(n,{...xg,tags:i},r.groups)}async function Kl(e,t,r){let n=[...new Set(t)],i=new Map;for(let s=0;s<n.length;s+=da){let a=n.slice(s,s+da),l={taskId:{in:a}},[p,c,u,m,b,w]=await Promise.all([eo(e,At,void 0,{id:{in:a}},r.assertActive),eo(e,Ht,void 0,l,r.assertActive),eo(e,bo,void 0,l,r.assertActive),eo(e,yo,void 0,l,r.assertActive),eo(e,Wo,void 0,l,r.assertActive),eo(e,lt,void 0,l,r.assertActive)]);for(let y of qt(p,{tags:c,links:u,attachments:m,sessions:b,statusHistory:w},r.groups))i.set(y.id,y)}return n.flatMap(s=>i.get(s)??[])}var jl=da;function ze(e=[]){return e.map(t=>Ko(t.name,e)??t.name)}var Vl=()=>[];function Bl(e){Vl=e}var Hl=()=>[],Wl=0,Fr=null;function ql(e){Hl=e,$r()}function $r(){Fr=null,Wl++}function Yl(){return Wl}function So(e){if(!Fr){Fr=new Map;let r=Hl();for(let n of r){if(n.parent||!r.some(s=>s.parent===n.id))continue;let i=bl(r,n);for(let s of[n.name,...n.aliases??[]])Fr.set(ee(s),i)}}let t=ee(e);return Fr.get(t)??new Set([t])}function Xl(e,t){return at(t,e)?.parent!==void 0}function la(e,t){let r=at(t,e)?.parent;return r?t.find(n=>n.id===r)?.name:void 0}function Bn(e,t){let r=la(e,t);return r?`${r} \xB7 ${e}`:e}function _e(e,t){return hl(e,at(t,e)?t:Vl())}async function Zl(e,t,r,n){let i=new Map,s=e.data.dataset(lt);for(let a=0;a<t.length;a+=20){let l=t.slice(a,a+20),p=new Map;for(;l.length;){r();let c=await s.aggregate({where:{taskId:{in:l},or:["completed","canceled"].map(m=>({to:m,from:{in:n().filter(b=>b!==m)}})),...p.size?{and:[{or:l.map(m=>({taskId:m,position:{lt:p.get(m)}}))}]}:{}},groupBy:["taskId"],metrics:{position:{operation:"max",field:"position"}}});if(r(),!c.length)break;let u=await s.query({select:["taskId","changedAt"],where:{or:c.map(m=>({taskId:m.taskId,position:m.position}))},limit:20});r(),l=[];for(let m of u.rows){let b=String(m.taskId);if(typeof m.changedAt=="string"&&m.changedAt)i.set(b,{changedAt:m.changedAt});else{let w=c.find(y=>y.taskId===b)?.position;if(typeof w!="number"||!Number.isInteger(w))throw new Error("Invalid completion position");p.set(b,w),l.push(b)}}}}return i}function Hn(e){return"historyLoaded"in e&&e.historyLoaded===!1}var Jl={"auto.006b85a57ddf":"No matching todos","auto.01e635f27ec2":"Desc","auto.0379f3c75faa":"To-Do: Edit a task","auto.047d10fd5b0e":"Todo options","auto.090ec5f560fc":"Tasks","auto.0b2982c66cec":"Task tags","auto.112f17ac556e":"To-Do: List tasks","auto.13816aca9c25":"Complete {{p0}}","auto.184c39d1837f":"New todo title","auto.25097a85052b":"Open To-Do page","auto.2fb86192bd77":"To-Do: Complete a task","auto.303631ca5c86":"Searches your todo titles, notes and tags.","auto.3218ad8a4865":"Task links","auto.33ce417454bf":"Loading\u2026","auto.34656b383dd3":"To-Do: List groups","auto.34d1bc4daccf":"To-Do: Add a task","auto.3fc72a0701ff":"To-Do: Complete a task (done)","auto.496cd6a42238":"To-Do: Search tasks","auto.4fee0a06b6e4":"Asc","auto.5301648dcf6b":"Edit","auto.584186da6898":"Task attachments","auto.63e08dc2a4e3":"Sort todos by","auto.664764d2200b":"To-Do: Set task status","auto.67300d0fed7c":"Clear search","auto.6bf5da9c080b":"Options","auto.70ceb3f38ee9":"Status history","auto.77dfd2135f4d":"Cancel","auto.798b29fa6c05":"To-Do: Delete a task","auto.7be377261c61":"Search todos\u2026 (#tag)","auto.886cbff9d9df":"Priority","auto.88d8206d586a":"Start time","auto.a93c9cdad41c":"Nothing here \u2014 all clear.","auto.b5868978587a":"Loading todos","auto.bae7d5be7082":"Status","auto.c274dabfd0fe":"New todo","auto.c509ffcf5b5c":"Todo files","auto.c5e8306a511f":"Todo title","auto.c7f73bb54d92":"Settings","auto.cd7800da7f4f":"End time","auto.cec28cbe4204":"No todos","auto.cf3d0c76d559":"To-Do: Reopen a task","auto.d2f76731e1e1":"Comfortable view","auto.e0345e9d3092":"Search todos","auto.e3719eae891e":"Compact view","auto.edbe7ad07b4a":"Open To-Do","auto.f6fdbe48dc54":"Delete","auto.f783bdbe8fa8":"Focus sessions","auto.f93fb4b1ab19":"Clear the calendar date filter","auto.fb3a16f382f8":"Copy Valley link","auto.fdebf6672120":"Todo","guard.preset.ask-for-writes":"Ask for writes","guard.preset.blocked":"Blocked","guard.preset.read-only":"Read-only","guard.preset.recommended":"Recommended","manifest.description":"Structured task manager with smart lists, multi-group filters, statuses, swipe actions, and timestamped activity.","manifest.name":"To-Do","markdown.examples.allTasks":"All tasks","markdown.examples.completedTasks":"Completed tasks","markdown.examples.dayTasks":"Tasks due today","markdown.examples.filtered":"Filtered results","markdown.examples.openTasks":"Open tasks","markdown.examples.overdueTasks":"Overdue tasks","markdown.examples.weekTasks":"Tasks due this week","plugin.todo.notification.reminder":"Todo reminder","plugin.todo.notification.reminderDesc":"Announces a dated todo at its reminder time, including with every window closed.","todo.action.edit":"Edit","todo.action.openAttachment":"Attachment","todo.action.openInTodo":"Open in To-Do","todo.action.openLink":"Link","todo.action.openNote":"Open note","todo.action.showOnMap":"Show on map","todo.activity":"Activity","todo.addAttachment":"Add attachment","todo.attachments":"Attachments","todo.breakdown.daily":"Daily","todo.breakdown.monthly":"Monthly","todo.breakdown.noDate":"No date","todo.breakdown.weekLabel":"Week {{count}} \xB7 {{p0}}","todo.breakdown.weekly":"Weekly","todo.chip.all":"All","todo.chip.noGroup":"No group","todo.command.editFields":"To-Do: Edit task fields","todo.command.get":"To-Do: Get task","todo.command.openTask":"To-Do: Open task","todo.completed.show":"Show completed","todo.delete.message":"will be permanently deleted.","todo.delete.title":"Delete todo?","todo.details":"Details","todo.due.overdue":"Overdue","todo.due.today":"Today","todo.due.tomorrow":"Tomorrow","todo.due.yesterday":"Yesterday","todo.edit.done":"Done","todo.edit.group":"Group","todo.edit.notes":"Notes","todo.edit.schedule":"Schedule","todo.edit.tags":"Tags","todo.edit.title":"Edit todo","todo.error.saveDraft":"Could not save the task. Your draft is preserved; edit it to retry.","todo.fab.newTodo":"New todo","todo.fab.newTodoIn":"New todo in\u2026","todo.fewerFiles":"Show less","todo.field.actualMinutes":"Tracked minutes","todo.field.attachments":"Attachments","todo.field.color":"Color","todo.field.completed":"Completed","todo.field.createdAt":"Created","todo.field.dueDate":"Due date","todo.field.endDate":"End date","todo.field.endTime":"End time","todo.field.estimatedMinutes":"Estimated minutes","todo.field.filePath":"Linked file","todo.field.flagged":"Flagged","todo.field.group":"Group","todo.field.history":"Time history","todo.field.id":"Task ID","todo.field.location":"Location","todo.field.note":"Notes","todo.field.priority":"Priority","todo.field.remindAt":"Reminder","todo.field.reminderFiredAt":"Reminder delivered","todo.field.startTime":"Start time","todo.field.status":"Status","todo.field.statusHistory":"Status history","todo.field.tags":"Tags","todo.field.title":"Title","todo.field.updatedAt":"Updated","todo.field.urls":"Links","todo.fileKind.audio":"Audio","todo.fileKind.code":"Source File","todo.fileKind.csv":"Spreadsheet","todo.fileKind.file":"File","todo.fileKind.generic":"{{p0}} File","todo.fileKind.image":"Image","todo.fileKind.json":"JSON File","todo.fileKind.model3d":"3D Model","todo.fileKind.pdf":"PDF Document","todo.fileKind.powerpoint":"Presentation","todo.fileKind.text":"Text Document","todo.fileKind.video":"Video","todo.fileKind.word":"Word Document","todo.filters":"Filters","todo.filters.sort":"Sort by","todo.filters.statuses":"Statuses","todo.flag":"Flag","todo.flagged":"Flagged","todo.group.add":"Add","todo.group.cancel":"Cancel","todo.group.manage":"Manage groups","todo.linkedFile":"Linked file","todo.location":"Location","todo.locationPlaceholder":"Search for a place\u2026","todo.menu.moveGroup":"Move to group","todo.menu.reschedule":"Reschedule","todo.moreFiles":"+{{p0}} more","todo.newTodoIn":"New todo in {{p0}}","todo.openInCalendar":"Show {{p0}} in the calendar","todo.openLocation":"Show on map","todo.openLocationOf":"Show {{p0}} on the map","todo.priority.high":"High","todo.priority.highMeta":"High priority","todo.priority.low":"Low","todo.priority.lowMeta":"Low priority","todo.priority.medium":"Medium","todo.priority.mediumMeta":"Medium priority","todo.priority.none":"None","todo.priority.noneMeta":"No priority","todo.reminderSet":"Reminder set","todo.removeAttachment":"Remove attachment","todo.removeAttachmentOf":"Remove {{p0}}","todo.removeLocation":"Remove location","todo.removeUrl":"Remove link","todo.removeUrlOf":"Remove link {{p0}}","todo.section.someday":"Someday","todo.section.upcoming":"Upcoming","todo.settings.dateBreakdown":"Date breakdown","todo.settings.dateBreakdownDesc":"Organize the narrow To-Do panels by month, calendar week, or day.","todo.settings.display":"Display","todo.settings.smartListReorder":"Reorder smart list","todo.settings.smartLists":"Smart lists","todo.settings.smartListsDesc":"Drag to reorder, pick a color, and switch off lists you do not use.","todo.settings.statusAdd":"Add status","todo.settings.statusColor":"Color of {{p0}}","todo.settings.statusLocked":"Locked status","todo.settings.statusReorder":"Reorder status","todo.settings.statusShow":"Show {{p0}}","todo.settings.statuses":"Statuses","todo.settings.statusesDesc":"To do and Completed are always available. Drag the others to reorder them, or switch them off.","todo.sort.created":"Created","todo.sort.due":"Due","todo.sort.name":"Name","todo.sort.priority":"Priority","todo.sort.updated":"Updated","todo.status.canceled":"Canceled","todo.status.completed":"Completed","todo.status.deferred":"Deferred","todo.status.delegated":"Delegated","todo.status.inProgress":"In Progress","todo.status.onHold":"On Hold","todo.status.todo":"To do","todo.status.waiting":"Waiting","todo.swipe.date":"Date & Time","todo.swipe.delete":"Delete","todo.swipe.flag":"Flag","todo.swipe.thisWeekend":"This weekend","todo.swipe.tomorrow":"Tomorrow","todo.swipe.unflag":"Unflag","todo.undo.add":"Add todo \u201C{{title}}\u201D","todo.undo.delete":"Delete todo \u201C{{title}}\u201D","todo.undo.edit":"Edit todo \u201C{{title}}\u201D","todo.url":"URL","todo.urlPlaceholder":"https://\u2026","todo.view.all":"All","todo.view.completed":"Completed","todo.view.flagged":"Flagged","todo.view.myLists":"Groups","todo.view.expandGroup":"Show the subgroups of {{p0}}","todo.view.collapseGroup":"Hide the subgroups of {{p0}}","todo.view.expandAllGroups":"Expand all groups","todo.view.collapseAllGroups":"Collapse all groups","todo.view.scheduled":"Scheduled","todo.view.selectedGroups":"{{count}} groups","todo.view.today":"Today","todo.compose.addTags":"Add tags","todo.compose.addDate":"Add date","todo.compose.time":"Time","todo.compose.removeTag":"Remove tag {{tag}}","workflow.delivery.title":"Workflow event unavailable","workflow.delivery.message":"Your changes were saved and can be undone. A workflow trigger could not be delivered, so automatic actions may not have run.","workflow.delivery.close":"Close","reminders.title":"Reminders","reminders.default":"Plugin default","reminders.off":"Off","reminders.custom":"Custom","reminders.time":"Reminder time","notification.open":"Open","notification.complete":"Mark complete","notification.snooze":"Snooze","notification.minutes":"{{count}} minutes","notification.reminder":"Event reminder","bookmark.view":"Tasks and filters","bookmark.item":"Selected item","auto.20202e09f4e0":"Task completed. Uses committed owner data and authenticated causation.","auto.411ea6e526e9":"Smart lists","auto.41574d6657d9":"Reminder offsets in minutes","auto.4a1a01bd2416":"Task sort","auto.4bed336194a9":"Output","auto.4ce8cd62cc16":"Sidebar task presentation","auto.4cef5a0909e0":"Status filter","auto.50b8668b08e8":"Collapsed task groups","auto.5181762f1182":"Update task. Uses committed owner data and authenticated causation.","auto.5faa59d4bc37":"Result","auto.61b1d6d25f39":"Create task. Uses committed owner data and authenticated causation.","auto.6cc253809c2c":"List tasks","auto.765923ca8842":"Scheduled date grouping","auto.786f4e1893c2":"Delete a local task only if its reviewed modification timestamp still matches. Reuses the owning backend and its reviewed revision checks.","auto.7d5a8fd14322":"Owner-managed runtime state; change it through the owning domain operation.","auto.868f6060f001":"Task updated. Uses committed owner data and authenticated causation.","auto.8db340a4c47c":"Task statuses","auto.922ab0bc03db":"Show completed tasks","auto.9df0e9dafd9b":"Get task","auto.a760f6b812c8":"Get task. Uses committed owner data and authenticated causation.","auto.af20ec58720a":"Complete task","auto.afa852bced4d":"Selected task view","auto.b568d47f2e24":"Input","auto.bb5c306dd985":"Task created. Uses committed owner data and authenticated causation.","auto.cb5e5cd36c6e":"Task search text","auto.de64ae0d4886":"Update task","auto.f0050e6494ed":"List tasks. Uses committed owner data and authenticated causation.","auto.f1f1450ff80a":"Create task","auto.f3f8f99f026e":"Delete a local task only if its reviewed modification timestamp still matches","auto.f73559510ee1":"Complete task. Uses committed owner data and authenticated causation.","todo.table.title":"Title","todo.table.status":"Status","todo.table.priority":"Priority","todo.table.due":"Due","todo.table.group":"Group","todo.table.tags":"Tags","todo.table.note":"Notes","todo.table.location":"Location","todo.table.taskCount":"{{count}} tasks","todo.table.oneTask":"1 task","todo.table.toggleColumns":"Toggle columns","todo.table.filterPlaceholder":"Filter tasks\u2026","todo.table.selectedCount":"{{count}} selected","todo.table.complete":"Complete","todo.table.deleteTitle":"Delete {{count}} tasks?","todo.table.deleteMessage":"The {{count}} selected tasks will be permanently deleted.","todo.table.rowsPerPage":"Rows per page","todo.table.page":"Page {{page}} of {{pages}}","todo.table.firstPage":"Go to first page","todo.table.previousPage":"Go to previous page","todo.table.nextPage":"Go to next page","todo.table.lastPage":"Go to last page","todo.table.empty":"No results.","todo.settings.section.lists":"Lists and statuses","todo.settings.section.groups":"Groups","todo.settings.smartListColor":"Color of {{p0}}","todo.settings.smartListShow":"Show {{p0}}","todo.settings.statusText":"Text color of {{p0}}","todo.settings.textAuto":"Auto","todo.settings.textWhite":"White","todo.settings.textBlack":"Black","todo.settings.colStatus":"Status","todo.settings.colColor":"Color","todo.settings.colText":"Text","todo.settings.colShow":"Show","reminders.defaultTitle":"Default reminder","reminders.defaultDesc":"Used for tasks with a time unless a task sets its own.","todo.filters.title":"Filter","todo.view.week":"This Week","todo.settings.colList":"List","todo.settings.statusStrike":"Strike through {{p0}}","todo.settings.colStrike":"Strikethrough","todo.table.reorderColumn":"Reorder {{p0}}","todo.filters.quickAll":"Show every status","todo.filters.quickOpen":"Show only unfinished statuses","todo.filters.quickDone":"Show only Completed and Canceled","todo.table.resizeColumn":"Resize {{p0}} (double-click to reset)","todo.table.newRow":"New task \u2014 type, or paste several lines","todo.table.completedCount":"{{count}} completed","todo.table.editTitle":"Edit title of {{p0}}","todo.table.editCell":"Edit {{p0}}","todo.compose.addPlace":"Add place","todo.settings.statusNew":"New status name","todo.settings.statusNewPlaceholder":"New status","todo.settings.statusName":"Status name","todo.settings.statusDone":"{{p0}} counts as done","todo.settings.statusDelete":"Delete {{p0}}","todo.settings.statusDeleteTitle":"Delete the status \u201C{{p0}}\u201D?","todo.settings.statusDeleteMoves":"{{count}} tasks in this status will move to {{p0}}.","todo.settings.statusDeleteUnused":"No task uses this status.","todo.settings.localGroups":"To-Do-only groups","todo.settings.localGroupsDesc":"Private to To-Do: create, rename, colour and reorder them here.","todo.settings.useSharedGroups":"Shared groups","todo.settings.useSharedGroupsDesc":"Groups that Calendar, Contacts and Workspace use too. A change here changes them everywhere.","todo.settings.useLocalGroups":"To-Do-only groups","todo.settings.useLocalGroupsDesc":"Groups that exist only in To-Do. No other plugin sees them.","todo.settings.localGroupName":"Name","todo.settings.localGroupColor":"Color of {{p0}}","todo.settings.localGroupDelete":"Delete {{p0}}","todo.settings.localGroupRemove":"Remove group","todo.settings.localGroupRemoveBlocked":"Still used by {{count}} tasks \u2014 move them to another group to delete it","todo.settings.localGroupNew":"New To-Do group","todo.settings.localGroupAdd":"Add","todo.settings.localGroupsSetting":"Individual To-Do groups","todo.settings.collapsedGroupsSetting":"Collapsed sidebar groups","todo.settings.groupOrderSetting":"Order of the sidebar groups","todo.settings.localGroupUsage":"{{count}} tasks use this group","todo.settings.localGroupNewColor":"Color of the new group","todo.settings.localGroupDuplicate":"A group with that name already exists.","todo.settings.localSubgroupAdd":"Add subgroup","todo.settings.localSubgroupAddTo":"Add subgroup to {{p0}}","todo.settings.localSubgroupNew":"New subgroup","todo.settings.localGroupRemoveSubgroups":"Still has subgroups \u2014 remove or move them first","todo.location.searching":"Searching\u2026","todo.location.noResults":"No places found. Press Enter to keep the text.","todo.location.failed":"Place search is unavailable. Press Enter to keep the text.","todo.sheet.notesPlaceholder":"Notes","todo.sheet.date":"Date","todo.sheet.place":"Place","todo.sheet.attachment":"Attachment","todo.sheet.link":"Link","todo.sheet.unlinkFile":"Unlink file","todo.file.searchAttachment":"Find a file to attach","todo.file.searchLinked":"Find the file this task belongs to","todo.file.noResults":"No matching files.","todo.settings.statusIcon":"Status icon","todo.settings.statusIconOf":"Icon of {{p0}}","todo.settings.statusIconHint":"Click the chosen icon again to go back to the status\u2019s own icon. Add SVG files to {{p0}}; the file name is the icon name.","todo.settings.statusesDescAll":"To do and Completed always come first, keep their own icons and cannot be deleted. Every status can be renamed and recoloured; the others can also get an icon, be marked done, reordered, switched off or deleted.","todo.settings.colIcon":"Icon","todo.settings.colDone":"Counts as done","todo.settings.statusRestore":"Restore {{count}} deleted built-in statuses","reminders.timeBefore":"Time before (hh:mm)","reminders.timeBeforeDesc":"How long before the task starts, for example 00:10 or 01:30.","reminders.timeInvalid":"Enter hours and minutes like 00:10 (minutes 00\u201359, at most 168:00).","todo.info.todayTodo":"Today to do","todo.info.todayCompleted":"Today completed","todo.info.weekTodo":"This week to do","todo.info.weekCompleted":"This week completed","todo.info.allTodo":"All to do","todo.info.allCompleted":"All completed","todo.task.tab":"Task","todo.task.empty":"Select a task in the table to see it here.","todo.task.mapCredit":"\xA9 OpenStreetMap contributors","todo.task.mapOf":"Map of {{p0}}","todo.task.zoomIn":"Zoom in","todo.task.zoomOut":"Zoom out","todo.schedule.end":"End","todo.schedule.sameDay":"Same day","todo.schedule.start":"Start","todo.sources.title":"Plugins","todo.sources.empty":"No plugin lists items in To-Do.","todo.sources.show":"Show {{p0}}","todo.sources.hide":"Hide {{p0}}","todo.sources.from":"From {{p0}}","todo.sources.open":"Open in {{p0}}","todo.settings.hiddenItemSourcesSetting":"Hidden plugins in the lists","todo.view.collapseSection":"Fold {{p0}}","todo.view.expandSection":"Unfold {{p0}}","todo.sources.selected":"{{count}} plugins","todo.settings.groupsSectionCollapsedSetting":"Groups section folded","todo.settings.pluginsSectionCollapsedSetting":"Plugins section folded","todo.sources.only":"Only {{p0}}","todo.sources.openInCalendar":"Open in Calendar","todo.settings.section.plugins":"Plugins","todo.plugins.description":"Choose which plugin items appear in To-Do. These sources add dated items from other plugins alongside your tasks.","todo.plugins.empty":"No plugin lists items in To-Do.","todo.plugins.version":"Version:","todo.plugins.by":"By","todo.plugins.enable":"Show {{p0}} in To-Do","todo.plugins.disable":"Hide {{p0}} in To-Do","todo.plugins.configure":"Configure {{p0}}"};var Ql={"auto.006b85a57ddf":"Keine passenden Aufgaben","auto.01e635f27ec2":"Abst.","auto.0379f3c75faa":"To-Do: Eine Aufgabe bearbeiten","auto.047d10fd5b0e":"Todo-Optionen","auto.090ec5f560fc":"Aufgaben","auto.0b2982c66cec":"Aufgaben-Tags","auto.112f17ac556e":"To-Do: Aufgaben auflisten","auto.13816aca9c25":"Schlie\xDFe {{p0}} ab","auto.184c39d1837f":"Neuer Aufgabentitel","auto.25097a85052b":"To-Do-Seite \xF6ffnen","auto.2fb86192bd77":"To-Do: Erledige eine Aufgabe","auto.303631ca5c86":"Durchsucht deine Todo-Titel, Notizen und Tags.","auto.3218ad8a4865":"Aufgabenlinks","auto.33ce417454bf":"Laden\u2026","auto.34656b383dd3":"To-Do: Gruppen auflisten","auto.34d1bc4daccf":"To-Do: Eine Aufgabe hinzuf\xFCgen","auto.3fc72a0701ff":"To-Do: Eine Aufgabe abschlie\xDFen (erledigt)","auto.496cd6a42238":"To-Do: Aufgaben suchen","auto.4fee0a06b6e4":"Aufst.","auto.5301648dcf6b":"Bearbeiten","auto.584186da6898":"Aufgabenanh\xE4nge","auto.63e08dc2a4e3":"Sortieren Sie die Aufgaben nach","auto.664764d2200b":"To-Do: Aufgabenstatus festlegen","auto.67300d0fed7c":"Suche l\xF6schen","auto.6bf5da9c080b":"Optionen","auto.70ceb3f38ee9":"Statusverlauf","auto.77dfd2135f4d":"Abbrechen","auto.798b29fa6c05":"To-Do: Eine Aufgabe l\xF6schen","auto.7be377261c61":"Todos durchsuchen\u2026 (#tag)","auto.886cbff9d9df":"Priorit\xE4t","auto.88d8206d586a":"Startzeit","auto.a93c9cdad41c":"Hier ist nichts \u2013 alles klar.","auto.b5868978587a":"Aufgaben werden geladen","auto.bae7d5be7082":"Status","auto.c274dabfd0fe":"Neue Aufgaben","auto.c509ffcf5b5c":"Dateien der Aufgabe","auto.c5e8306a511f":"Todo-Titel","auto.c7f73bb54d92":"Einstellungen","auto.cd7800da7f4f":"Endzeit","auto.cec28cbe4204":"Keine Aufgaben","auto.cf3d0c76d559":"To-Do: Eine Aufgabe erneut \xF6ffnen","auto.d2f76731e1e1":"Komfortable Aussicht","auto.e0345e9d3092":"Nach Aufgaben suchen","auto.e3719eae891e":"Kompaktansicht","auto.edbe7ad07b4a":"To-Do \xF6ffnen","auto.f6fdbe48dc54":"L\xF6schen","auto.f783bdbe8fa8":"Fokussitzungen","auto.f93fb4b1ab19":"L\xF6schen Sie den Kalenderdatumsfilter","auto.fb3a16f382f8":"Valley-Link kopieren","auto.fdebf6672120":"Todo","guard.preset.ask-for-writes":"Bei \xC4nderungen fragen","guard.preset.blocked":"Blockiert","guard.preset.read-only":"Nur lesen","guard.preset.recommended":"Empfohlen","manifest.description":"Strukturierte Aufgabenverwaltung mit intelligenten Listen, Filtern f\xFCr mehrere Gruppen, Status, Wischaktionen und Aktivit\xE4tsverlauf mit Zeitstempeln.","manifest.name":"Aufgaben","markdown.examples.allTasks":"Alle Aufgaben","markdown.examples.completedTasks":"Erledigte Aufgaben","markdown.examples.dayTasks":"Heute f\xE4llige Aufgaben","markdown.examples.filtered":"Gefilterte Ergebnisse","markdown.examples.openTasks":"Offene Aufgaben","markdown.examples.overdueTasks":"\xDCberf\xE4llige Aufgaben","markdown.examples.weekTasks":"Diese Woche f\xE4llige Aufgaben","plugin.todo.notification.reminder":"Todo-Erinnerung","plugin.todo.notification.reminderDesc":"Meldet ein datiertes Todo zur Erinnerungszeit, auch bei geschlossenen Fenstern.","todo.action.edit":"Bearbeiten","todo.action.openAttachment":"Anhang","todo.action.openInTodo":"In To-Do \xF6ffnen","todo.action.openLink":"Link","todo.action.openNote":"Notiz \xF6ffnen","todo.action.showOnMap":"Auf Karte anzeigen","todo.activity":"Aktivit\xE4t","todo.addAttachment":"Anhang hinzuf\xFCgen","todo.attachments":"Anh\xE4nge","todo.breakdown.daily":"T\xE4glich","todo.breakdown.monthly":"Monatlich","todo.breakdown.noDate":"Ohne Datum","todo.breakdown.weekLabel":"Woche {{count}} \xB7 {{p0}}","todo.breakdown.weekly":"W\xF6chentlich","todo.chip.all":"Alle","todo.chip.noGroup":"Ohne Gruppe","todo.command.editFields":"To-Do: Aufgabenfelder bearbeiten","todo.command.get":"To-Do: Aufgabe abrufen","todo.command.openTask":"To-Do: Aufgabe \xF6ffnen","todo.completed.show":"Erledigte einblenden","todo.delete.message":"wird dauerhaft gel\xF6scht.","todo.delete.title":"Todo l\xF6schen?","todo.details":"Details","todo.due.overdue":"\xDCberf\xE4llig","todo.due.today":"Heute","todo.due.tomorrow":"Morgen","todo.due.yesterday":"Gestern","todo.edit.done":"Fertig","todo.edit.group":"Gruppe","todo.edit.notes":"Notizen","todo.edit.schedule":"Termin","todo.edit.tags":"Tags","todo.edit.title":"Todo bearbeiten","todo.error.saveDraft":"Die Aufgabe konnte nicht gespeichert werden. Dein Entwurf bleibt erhalten. Bearbeite ihn, um es erneut zu versuchen.","todo.fab.newTodo":"Neue Aufgabe","todo.fab.newTodoIn":"Neue Aufgabe in\u2026","todo.fewerFiles":"Weniger anzeigen","todo.field.actualMinutes":"Erfasste Minuten","todo.field.attachments":"Anh\xE4nge","todo.field.color":"Farbe","todo.field.completed":"Abgeschlossen","todo.field.createdAt":"Erstellt","todo.field.dueDate":"F\xE4lligkeitsdatum","todo.field.endDate":"Enddatum","todo.field.endTime":"Endzeit","todo.field.estimatedMinutes":"Gesch\xE4tzte Minuten","todo.field.filePath":"Verkn\xFCpfte Datei","todo.field.flagged":"Markiert","todo.field.group":"Gruppe","todo.field.history":"Zeitverlauf","todo.field.id":"Aufgaben-ID","todo.field.location":"Ort","todo.field.note":"Notizen","todo.field.priority":"Priorit\xE4t","todo.field.remindAt":"Erinnerung","todo.field.reminderFiredAt":"Erinnerung gesendet","todo.field.startTime":"Startzeit","todo.field.status":"Status","todo.field.statusHistory":"Statusverlauf","todo.field.tags":"Tags","todo.field.title":"Titel","todo.field.updatedAt":"Aktualisiert","todo.field.urls":"Links","todo.fileKind.audio":"Audio","todo.fileKind.code":"Quelldatei","todo.fileKind.csv":"Tabelle","todo.fileKind.file":"Datei","todo.fileKind.generic":"{{p0}}-Datei","todo.fileKind.image":"Bild","todo.fileKind.json":"JSON-Datei","todo.fileKind.model3d":"3D-Modell","todo.fileKind.pdf":"PDF-Dokument","todo.fileKind.powerpoint":"Pr\xE4sentation","todo.fileKind.text":"Textdokument","todo.fileKind.video":"Video","todo.fileKind.word":"Word-Dokument","todo.filters":"Filter","todo.filters.sort":"Sortieren nach","todo.filters.statuses":"Status","todo.flag":"Markieren","todo.flagged":"Markiert","todo.group.add":"Hinzuf\xFCgen","todo.group.cancel":"Abbrechen","todo.group.manage":"Gruppen verwalten","todo.linkedFile":"Verkn\xFCpfte Datei","todo.location":"Ort","todo.locationPlaceholder":"Nach einem Ort suchen\u2026","todo.menu.moveGroup":"In Gruppe verschieben","todo.menu.reschedule":"Neu planen","todo.moreFiles":"+{{p0}} weitere","todo.newTodoIn":"Neue Aufgabe in {{p0}}","todo.openInCalendar":"{{p0}} im Kalender anzeigen","todo.openLocation":"Auf Karte zeigen","todo.openLocationOf":"{{p0}} auf der Karte zeigen","todo.priority.high":"Hoch","todo.priority.highMeta":"Hohe Priorit\xE4t","todo.priority.low":"Niedrig","todo.priority.lowMeta":"Niedrige Priorit\xE4t","todo.priority.medium":"Mittel","todo.priority.mediumMeta":"Mittlere Priorit\xE4t","todo.priority.none":"Keine","todo.priority.noneMeta":"Keine Priorit\xE4t","todo.reminderSet":"Erinnerung gesetzt","todo.removeAttachment":"Anhang entfernen","todo.removeAttachmentOf":"{{p0}} entfernen","todo.removeLocation":"Ort entfernen","todo.removeUrl":"Link entfernen","todo.removeUrlOf":"Link {{p0}} entfernen","todo.section.someday":"Irgendwann","todo.section.upcoming":"Demn\xE4chst","todo.settings.dateBreakdown":"Datumsaufteilung","todo.settings.dateBreakdownDesc":"Ordnet die schmalen To-Do-Bereiche nach Monat, Kalenderwoche oder Tag.","todo.settings.display":"Darstellung","todo.settings.smartListReorder":"Intelligente Liste neu anordnen","todo.settings.smartLists":"Intelligente Listen","todo.settings.smartListsDesc":"Zum Neuordnen ziehen, eine Farbe w\xE4hlen und nicht ben\xF6tigte Listen ausschalten.","todo.settings.statusAdd":"Status hinzuf\xFCgen","todo.settings.statusColor":"Farbe von {{p0}}","todo.settings.statusLocked":"Gesperrter Status","todo.settings.statusReorder":"Status neu anordnen","todo.settings.statusShow":"{{p0}} einblenden","todo.settings.statuses":"Status","todo.settings.statusesDesc":"Zu erledigen und Abgeschlossen sind immer verf\xFCgbar. Die \xFCbrigen lassen sich per Ziehen neu ordnen oder ausschalten.","todo.sort.created":"Erstellt","todo.sort.due":"F\xE4llig","todo.sort.name":"Name","todo.sort.priority":"Priorit\xE4t","todo.sort.updated":"Aktualisiert","todo.status.canceled":"Abgebrochen","todo.status.completed":"Abgeschlossen","todo.status.deferred":"Zur\xFCckgestellt","todo.status.delegated":"Delegiert","todo.status.inProgress":"In Arbeit","todo.status.onHold":"Pausiert","todo.status.todo":"Zu erledigen","todo.status.waiting":"Wartet","todo.swipe.date":"Datum & Uhrzeit","todo.swipe.delete":"L\xF6schen","todo.swipe.flag":"Markieren","todo.swipe.thisWeekend":"Dieses Wochenende","todo.swipe.tomorrow":"Morgen","todo.swipe.unflag":"Markierung entfernen","todo.undo.add":"Aufgabe \u201E{{title}}\u201C hinzuf\xFCgen","todo.undo.delete":"Aufgabe \u201E{{title}}\u201C l\xF6schen","todo.undo.edit":"Bearbeiten Sie die Aufgabe \u201E{{title}}\u201C","todo.url":"URL","todo.urlPlaceholder":"https://\u2026","todo.view.all":"Alle","todo.view.completed":"Abgeschlossen","todo.view.flagged":"Markiert","todo.view.myLists":"Gruppen","todo.view.expandGroup":"Untergruppen von {{p0}} einblenden","todo.view.collapseGroup":"Untergruppen von {{p0}} ausblenden","todo.view.expandAllGroups":"Alle Gruppen ausklappen","todo.view.collapseAllGroups":"Alle Gruppen einklappen","todo.view.scheduled":"Geplant","todo.view.selectedGroups":"{{count}} Gruppen","todo.view.today":"Heute","todo.compose.addTags":"Tags hinzuf\xFCgen","todo.compose.addDate":"Datum hinzuf\xFCgen","todo.compose.time":"Zeit","todo.compose.removeTag":"Tag {{tag}} entfernen","workflow.delivery.title":"Workflow-Ereignis nicht verf\xFCgbar","workflow.delivery.message":"Deine \xC4nderungen wurden gespeichert und k\xF6nnen r\xFCckg\xE4ngig gemacht werden. Ein Workflow-Ausl\xF6ser konnte nicht \xFCbermittelt werden. Automatische Aktionen wurden m\xF6glicherweise nicht ausgef\xFChrt.","workflow.delivery.close":"Schlie\xDFen","reminders.title":"Erinnerungen","reminders.default":"Plugin-Standard","reminders.off":"Aus","reminders.custom":"Benutzerdefiniert","reminders.time":"Erinnerungszeit","notification.open":"\xD6ffnen","notification.complete":"Als erledigt markieren","notification.snooze":"Sp\xE4ter erinnern","notification.minutes":"{{count}} Minuten","notification.reminder":"Terminerinnerung","bookmark.view":"Aufgaben und Filter","bookmark.item":"Ausgew\xE4hlter Eintrag","auto.20202e09f4e0":"Task completed. Uses committed owner data and authenticated causation.","auto.411ea6e526e9":"Smart lists","auto.41574d6657d9":"Reminder offsets in minutes","auto.4a1a01bd2416":"Task sort","auto.4bed336194a9":"Output","auto.4ce8cd62cc16":"Sidebar task presentation","auto.4cef5a0909e0":"Status filter","auto.50b8668b08e8":"Collapsed task groups","auto.5181762f1182":"Update task. Uses committed owner data and authenticated causation.","auto.5faa59d4bc37":"Result","auto.61b1d6d25f39":"Create task. Uses committed owner data and authenticated causation.","auto.6cc253809c2c":"List tasks","auto.765923ca8842":"Scheduled date grouping","auto.786f4e1893c2":"Delete a local task only if its reviewed modification timestamp still matches. Reuses the owning backend and its reviewed revision checks.","auto.7d5a8fd14322":"Owner-managed runtime state; change it through the owning domain operation.","auto.868f6060f001":"Task updated. Uses committed owner data and authenticated causation.","auto.8db340a4c47c":"Task statuses","auto.922ab0bc03db":"Show completed tasks","auto.9df0e9dafd9b":"Get task","auto.a760f6b812c8":"Get task. Uses committed owner data and authenticated causation.","auto.af20ec58720a":"Complete task","auto.afa852bced4d":"Selected task view","auto.b568d47f2e24":"Input","auto.bb5c306dd985":"Task created. Uses committed owner data and authenticated causation.","auto.cb5e5cd36c6e":"Task search text","auto.de64ae0d4886":"Update task","auto.f0050e6494ed":"List tasks. Uses committed owner data and authenticated causation.","auto.f1f1450ff80a":"Create task","auto.f3f8f99f026e":"Delete a local task only if its reviewed modification timestamp still matches","auto.f73559510ee1":"Complete task. Uses committed owner data and authenticated causation.","todo.table.title":"Titel","todo.table.status":"Status","todo.table.priority":"Priorit\xE4t","todo.table.due":"F\xE4llig","todo.table.group":"Gruppe","todo.table.tags":"Tags","todo.table.note":"Notizen","todo.table.location":"Ort","todo.table.taskCount":"{{count}} Aufgaben","todo.table.oneTask":"1 Aufgabe","todo.table.toggleColumns":"Spalten ein- und ausblenden","todo.table.filterPlaceholder":"Aufgaben filtern \u2026","todo.table.selectedCount":"{{count}} ausgew\xE4hlt","todo.table.complete":"Erledigen","todo.table.deleteTitle":"{{count}} Aufgaben l\xF6schen?","todo.table.deleteMessage":"Die {{count}} ausgew\xE4hlten Aufgaben werden endg\xFCltig gel\xF6scht.","todo.table.rowsPerPage":"Zeilen pro Seite","todo.table.page":"Seite {{page}} von {{pages}}","todo.table.firstPage":"Zur ersten Seite","todo.table.previousPage":"Zur vorherigen Seite","todo.table.nextPage":"Zur n\xE4chsten Seite","todo.table.lastPage":"Zur letzten Seite","todo.table.empty":"Keine Ergebnisse.","todo.settings.section.lists":"Listen und Status","todo.settings.section.groups":"Gruppen","todo.settings.smartListColor":"Farbe von {{p0}}","todo.settings.smartListShow":"{{p0}} anzeigen","todo.settings.statusText":"Textfarbe von {{p0}}","todo.settings.textAuto":"Automatisch","todo.settings.textWhite":"Weiss","todo.settings.textBlack":"Schwarz","todo.settings.colStatus":"Status","todo.settings.colColor":"Farbe","todo.settings.colText":"Text","todo.settings.colShow":"Anzeigen","reminders.defaultTitle":"Standarderinnerung","reminders.defaultDesc":"Gilt f\xFCr Aufgaben mit Uhrzeit, sofern eine Aufgabe keine eigene festlegt.","todo.filters.title":"Filter","todo.view.week":"Diese Woche","todo.settings.colList":"Liste","todo.settings.statusStrike":"{{p0}} durchstreichen","todo.settings.colStrike":"Durchgestrichen","todo.table.reorderColumn":"{{p0}} verschieben","todo.filters.quickAll":"Alle Status anzeigen","todo.filters.quickOpen":"Nur offene Status anzeigen","todo.filters.quickDone":"Nur Abgeschlossen und Abgebrochen anzeigen","todo.table.resizeColumn":"Breite von {{p0}} \xE4ndern (Doppelklick setzt zur\xFCck)","todo.table.newRow":"Neue Aufgabe \u2013 tippen oder mehrere Zeilen einf\xFCgen","todo.table.completedCount":"{{count}} abgeschlossen","todo.table.editTitle":"Titel von {{p0}} bearbeiten","todo.table.editCell":"{{p0}} bearbeiten","todo.compose.addPlace":"Ort hinzuf\xFCgen","todo.settings.statusNew":"Name des neuen Status","todo.settings.statusNewPlaceholder":"Neuer Status","todo.settings.statusName":"Statusname","todo.settings.statusDone":"{{p0}} gilt als erledigt","todo.settings.statusDelete":"{{p0}} l\xF6schen","todo.settings.statusDeleteTitle":"Status \u201E{{p0}}\u201C l\xF6schen?","todo.settings.statusDeleteMoves":"{{count}} Aufgaben mit diesem Status wechseln zu {{p0}}.","todo.settings.statusDeleteUnused":"Keine Aufgabe verwendet diesen Status.","todo.settings.localGroups":"Gruppen nur f\xFCr Aufgaben","todo.settings.localGroupsDesc":"Geh\xF6ren nur zu Aufgaben: hier erstellen, umbenennen, einf\xE4rben und neu ordnen.","todo.settings.useSharedGroups":"Gemeinsame Gruppen","todo.settings.useSharedGroupsDesc":"Gruppen, die auch Kalender, Kontakte und Arbeitsbereiche verwenden. Eine \xC4nderung hier \xE4ndert sie \xFCberall.","todo.settings.useLocalGroups":"Gruppen nur f\xFCr Aufgaben","todo.settings.useLocalGroupsDesc":"Gruppen, die es nur in Aufgaben gibt. Kein anderes Plugin sieht sie.","todo.settings.localGroupName":"Name","todo.settings.localGroupColor":"Farbe von {{p0}}","todo.settings.localGroupDelete":"{{p0}} l\xF6schen","todo.settings.localGroupRemove":"Gruppe entfernen","todo.settings.localGroupRemoveBlocked":"Wird noch von {{count}} Aufgaben verwendet \u2014 Aufgaben zuerst in eine andere Gruppe verschieben","todo.settings.localGroupNew":"Neue To-Do-Gruppe","todo.settings.localGroupAdd":"Hinzuf\xFCgen","todo.settings.localGroupsSetting":"Eigene To-Do-Gruppen","todo.settings.collapsedGroupsSetting":"Eingeklappte Gruppen in der Seitenleiste","todo.settings.groupOrderSetting":"Reihenfolge der Gruppen in der Seitenleiste","todo.settings.localGroupUsage":"{{count}} Aufgaben verwenden diese Gruppe","todo.settings.localGroupNewColor":"Farbe der neuen Gruppe","todo.settings.localGroupDuplicate":"Eine Gruppe mit diesem Namen existiert bereits.","todo.settings.localSubgroupAdd":"Untergruppe hinzuf\xFCgen","todo.settings.localSubgroupAddTo":"Untergruppe zu {{p0}} hinzuf\xFCgen","todo.settings.localSubgroupNew":"Neue Untergruppe","todo.settings.localGroupRemoveSubgroups":"Hat noch Untergruppen \u2014 zuerst entfernen oder verschieben","todo.location.searching":"Suche \u2026","todo.location.noResults":"Keine Orte gefunden. Mit Enter bleibt der Text.","todo.location.failed":"Ortssuche nicht verf\xFCgbar. Mit Enter bleibt der Text.","todo.sheet.notesPlaceholder":"Notizen","todo.sheet.date":"Datum","todo.sheet.place":"Ort","todo.sheet.attachment":"Anhang","todo.sheet.link":"Link","todo.sheet.unlinkFile":"Datei l\xF6sen","todo.file.searchAttachment":"Datei zum Anh\xE4ngen suchen","todo.file.searchLinked":"Datei suchen, zu der die Aufgabe geh\xF6rt","todo.file.noResults":"Keine passenden Dateien.","todo.settings.statusIcon":"Statussymbol","todo.settings.statusIconOf":"Symbol von {{p0}}","todo.settings.statusIconHint":"Klicke das gew\xE4hlte Symbol erneut an, um zum eigenen Symbol des Status zur\xFCckzukehren. F\xFCge SVG-Dateien zu {{p0}} hinzu; der Dateiname ist der Symbolname.","todo.settings.statusesDescAll":"Zu erledigen und Abgeschlossen stehen immer zuerst, behalten ihre eigenen Symbole und lassen sich nicht l\xF6schen. Jeder Status l\xE4sst sich umbenennen und umf\xE4rben; die \xFCbrigen erhalten zudem ein Symbol und lassen sich als erledigt markieren, umsortieren, ausblenden oder l\xF6schen.","todo.settings.colIcon":"Symbol","todo.settings.colDone":"Gilt als erledigt","todo.settings.statusRestore":"{{count}} gel\xF6schte Standardstatus wiederherstellen","reminders.timeBefore":"Zeit davor (hh:mm)","reminders.timeBeforeDesc":"Wie lange vor Beginn der Aufgabe, zum Beispiel 00:10 oder 01:30.","reminders.timeInvalid":"Stunden und Minuten wie 00:10 eingeben (Minuten 00\u201359, h\xF6chstens 168:00).","todo.info.todayTodo":"Heute offen","todo.info.todayCompleted":"Heute erledigt","todo.info.weekTodo":"Diese Woche offen","todo.info.weekCompleted":"Diese Woche erledigt","todo.info.allTodo":"Alle offen","todo.info.allCompleted":"Alle erledigt","todo.task.tab":"Aufgabe","todo.task.empty":"W\xE4hle in der Tabelle eine Aufgabe aus, um sie hier zu sehen.","todo.task.mapCredit":"\xA9 OpenStreetMap-Mitwirkende","todo.task.mapOf":"Karte von {{p0}}","todo.task.zoomIn":"Vergr\xF6ssern","todo.task.zoomOut":"Verkleinern","todo.schedule.end":"Ende","todo.schedule.sameDay":"Gleicher Tag","todo.schedule.start":"Beginn","todo.sources.title":"Plugins","todo.sources.empty":"Kein Plugin zeigt Eintr\xE4ge in To-Do.","todo.sources.show":"{{p0}} einblenden","todo.sources.hide":"{{p0}} ausblenden","todo.sources.from":"Aus {{p0}}","todo.sources.open":"In {{p0}} \xF6ffnen","todo.settings.hiddenItemSourcesSetting":"Ausgeblendete Plugins in den Listen","todo.view.collapseSection":"{{p0}} zuklappen","todo.view.expandSection":"{{p0}} aufklappen","todo.sources.selected":"{{count}} Plugins","todo.settings.groupsSectionCollapsedSetting":"Bereich Gruppen zugeklappt","todo.settings.pluginsSectionCollapsedSetting":"Bereich Plugins zugeklappt","todo.sources.only":"Nur {{p0}}","todo.sources.openInCalendar":"Im Kalender \xF6ffnen","todo.settings.section.plugins":"Plugins","todo.plugins.description":"W\xE4hle, welche Plugin-Eintr\xE4ge in To-Do erscheinen. Diese Quellen f\xFCgen datierte Eintr\xE4ge aus anderen Plugins neben deinen Aufgaben hinzu.","todo.plugins.empty":"Kein Plugin zeigt Eintr\xE4ge in To-Do.","todo.plugins.version":"Version:","todo.plugins.by":"Von","todo.plugins.enable":"{{p0}} in To-Do einblenden","todo.plugins.disable":"{{p0}} in To-Do ausblenden","todo.plugins.configure":"{{p0}} konfigurieren"};var ec={"auto.006b85a57ddf":"No hay tareas coincidentes","auto.01e635f27ec2":"Desc.","auto.0379f3c75faa":"To-Do: editar una tarea","auto.047d10fd5b0e":"Opciones de todo","auto.090ec5f560fc":"Tareas","auto.0b2982c66cec":"Etiquetas de tarea","auto.112f17ac556e":"To-Do: enumerar tareas","auto.13816aca9c25":"Completa {{p0}}","auto.184c39d1837f":"Nuevo t\xEDtulo de tareas pendientes","auto.25097a85052b":"Abrir p\xE1gina To-Do","auto.2fb86192bd77":"To-Do: completar una tarea","auto.303631ca5c86":"Busca en los t\xEDtulos, notas y etiquetas de tus tareas.","auto.3218ad8a4865":"Enlaces de tareas","auto.33ce417454bf":"Cargando\u2026","auto.34656b383dd3":"To-Do: listar grupos","auto.34d1bc4daccf":"To-Do: agregar una tarea","auto.3fc72a0701ff":"To-Do: completar una tarea (hecha)","auto.496cd6a42238":"To-Do: tareas de b\xFAsqueda","auto.4fee0a06b6e4":"Asc.","auto.5301648dcf6b":"Editar","auto.584186da6898":"Adjuntos de tareas","auto.63e08dc2a4e3":"Ordenar tareas por","auto.664764d2200b":"To-Do: establecer el estado de la tarea","auto.67300d0fed7c":"Borrar b\xFAsqueda","auto.6bf5da9c080b":"Opciones","auto.70ceb3f38ee9":"Historial de estado","auto.77dfd2135f4d":"Cancelar","auto.798b29fa6c05":"To-Do: eliminar una tarea","auto.7be377261c61":"Buscar en todos\u2026 (#etiqueta)","auto.886cbff9d9df":"Prioridad","auto.88d8206d586a":"Hora de inicio","auto.a93c9cdad41c":"Nada aqu\xED, todo claro.","auto.b5868978587a":"Cargando tareas","auto.bae7d5be7082":"Estado","auto.c274dabfd0fe":"Nuevo todo","auto.c509ffcf5b5c":"Archivos de la tarea","auto.c5e8306a511f":"Todo t\xEDtulo","auto.c7f73bb54d92":"Configuraci\xF3n","auto.cd7800da7f4f":"Hora de finalizaci\xF3n","auto.cec28cbe4204":"No hay tareas","auto.cf3d0c76d559":"To-Do: reabrir una tarea","auto.d2f76731e1e1":"Vista c\xF3moda","auto.e0345e9d3092":"Buscar tareas","auto.e3719eae891e":"Vista compacta","auto.edbe7ad07b4a":"Abierto To-Do","auto.f6fdbe48dc54":"Eliminar","auto.f783bdbe8fa8":"Sesiones de enfoque","auto.f93fb4b1ab19":"Borrar el filtro de fecha del calendario","auto.fb3a16f382f8":"Copiar enlace de Valley","auto.fdebf6672120":"Hacer","guard.preset.ask-for-writes":"Preguntar antes de escribir","guard.preset.blocked":"Bloqueado","guard.preset.read-only":"Solo lectura","guard.preset.recommended":"Recomendado","manifest.description":"Gestor de tareas estructurado con listas inteligentes, filtros por varios grupos, estados, acciones de deslizamiento y actividad con marca de tiempo.","manifest.name":"Tareas","markdown.examples.allTasks":"Todas las tareas","markdown.examples.completedTasks":"Tareas completadas","markdown.examples.dayTasks":"Tareas de hoy","markdown.examples.filtered":"Resultados filtrados","markdown.examples.openTasks":"Tareas abiertas","markdown.examples.overdueTasks":"Tareas vencidas","markdown.examples.weekTasks":"Tareas de esta semana","plugin.todo.notification.reminder":"Recordatorio de tarea","plugin.todo.notification.reminderDesc":"Anuncia una tarea con fecha a su hora de recordatorio, incluso con todas las ventanas cerradas.","todo.action.edit":"Editar","todo.action.openAttachment":"Adjunto","todo.action.openInTodo":"Abrir en To-Do","todo.action.openLink":"Enlace","todo.action.openNote":"Abrir nota","todo.action.showOnMap":"Mostrar en el mapa","todo.activity":"Actividad","todo.addAttachment":"A\xF1adir adjunto","todo.attachments":"Adjuntos","todo.breakdown.daily":"Diario","todo.breakdown.monthly":"Mensual","todo.breakdown.noDate":"Sin fecha","todo.breakdown.weekLabel":"Semana {{count}} \xB7 {{p0}}","todo.breakdown.weekly":"Semanal","todo.chip.all":"Todas","todo.chip.noGroup":"Sin grupo","todo.command.editFields":"To-Do: Editar campos de la tarea","todo.command.get":"To-Do: Obtener tarea","todo.command.openTask":"To-Do: Abrir tarea","todo.completed.show":"Mostrar completadas","todo.delete.message":"se eliminar\xE1 permanentemente.","todo.delete.title":"\xBFEliminar tarea?","todo.details":"Detalles","todo.due.overdue":"Atrasado","todo.due.today":"Hoy","todo.due.tomorrow":"Ma\xF1ana","todo.due.yesterday":"Ayer","todo.edit.done":"Listo","todo.edit.group":"Grupo","todo.edit.notes":"Notas","todo.edit.schedule":"Programaci\xF3n","todo.edit.tags":"Etiquetas","todo.edit.title":"Editar tarea","todo.error.saveDraft":"No se pudo guardar la tarea. Tu borrador se conserva; ed\xEDtalo para reintentar.","todo.fab.newTodo":"Nueva tarea","todo.fab.newTodoIn":"Nueva tarea en\u2026","todo.fewerFiles":"Mostrar menos","todo.field.actualMinutes":"Minutos registrados","todo.field.attachments":"Adjuntos","todo.field.color":"Color","todo.field.completed":"Completado","todo.field.createdAt":"Creado","todo.field.dueDate":"Fecha de vencimiento","todo.field.endDate":"Fecha de fin","todo.field.endTime":"Hora de finalizaci\xF3n","todo.field.estimatedMinutes":"Minutos estimados","todo.field.filePath":"Archivo vinculado","todo.field.flagged":"Marcado","todo.field.group":"Grupo","todo.field.history":"Historial de tiempo","todo.field.id":"ID de tarea","todo.field.location":"Ubicaci\xF3n","todo.field.note":"Notas","todo.field.priority":"Prioridad","todo.field.remindAt":"Recordatorio","todo.field.reminderFiredAt":"Recordatorio entregado","todo.field.startTime":"Hora de inicio","todo.field.status":"Estado","todo.field.statusHistory":"Historial de estado","todo.field.tags":"Etiquetas","todo.field.title":"T\xEDtulo","todo.field.updatedAt":"Actualizado","todo.field.urls":"Enlaces","todo.fileKind.audio":"Audio","todo.fileKind.code":"Archivo de c\xF3digo","todo.fileKind.csv":"Hoja de c\xE1lculo","todo.fileKind.file":"Archivo","todo.fileKind.generic":"Archivo {{p0}}","todo.fileKind.image":"Imagen","todo.fileKind.json":"Archivo JSON","todo.fileKind.model3d":"Modelo 3D","todo.fileKind.pdf":"Documento PDF","todo.fileKind.powerpoint":"Presentaci\xF3n","todo.fileKind.text":"Documento de texto","todo.fileKind.video":"V\xEDdeo","todo.fileKind.word":"Documento de Word","todo.filters":"Filtros","todo.filters.sort":"Ordenar por","todo.filters.statuses":"Estados","todo.flag":"Marcar","todo.flagged":"Marcada","todo.group.add":"A\xF1adir","todo.group.cancel":"Cancelar","todo.group.manage":"Gestionar grupos","todo.linkedFile":"Archivo vinculado","todo.location":"Ubicaci\xF3n","todo.locationPlaceholder":"Buscar un lugar\u2026","todo.menu.moveGroup":"Mover al grupo","todo.menu.reschedule":"Reprogramar","todo.moreFiles":"+{{p0}} m\xE1s","todo.newTodoIn":"Nueva tarea en {{p0}}","todo.openInCalendar":"Ver {{p0}} en el calendario","todo.openLocation":"Ver en el mapa","todo.openLocationOf":"Ver {{p0}} en el mapa","todo.priority.high":"Alta","todo.priority.highMeta":"Prioridad alta","todo.priority.low":"Baja","todo.priority.lowMeta":"Prioridad baja","todo.priority.medium":"Media","todo.priority.mediumMeta":"Prioridad media","todo.priority.none":"Ninguna","todo.priority.noneMeta":"Sin prioridad","todo.reminderSet":"Recordatorio activado","todo.removeAttachment":"Quitar adjunto","todo.removeAttachmentOf":"Quitar {{p0}}","todo.removeLocation":"Eliminar ubicaci\xF3n","todo.removeUrl":"Eliminar enlace","todo.removeUrlOf":"Eliminar el enlace {{p0}}","todo.section.someday":"Alg\xFAn d\xEDa","todo.section.upcoming":"Pr\xF3ximamente","todo.settings.dateBreakdown":"Desglose por fecha","todo.settings.dateBreakdownDesc":"Organiza los paneles estrechos por mes, semana natural o d\xEDa.","todo.settings.display":"Vista","todo.settings.smartListReorder":"Reordenar lista inteligente","todo.settings.smartLists":"Listas inteligentes","todo.settings.smartListsDesc":"Arrastra para reordenar, elige un color y desactiva las listas que no uses.","todo.settings.statusAdd":"A\xF1adir estado","todo.settings.statusColor":"Color de {{p0}}","todo.settings.statusLocked":"Estado bloqueado","todo.settings.statusReorder":"Reordenar estado","todo.settings.statusShow":"Mostrar {{p0}}","todo.settings.statuses":"Estados","todo.settings.statusesDesc":"Por hacer y Completado siempre est\xE1n disponibles. Arrastra los dem\xE1s para reordenarlos o desact\xEDvalos.","todo.sort.created":"Creado","todo.sort.due":"Pendiente","todo.sort.name":"Nombre","todo.sort.priority":"Prioridad","todo.sort.updated":"Actualizado","todo.status.canceled":"Cancelado","todo.status.completed":"Completado","todo.status.deferred":"Aplazado","todo.status.delegated":"Delegado","todo.status.inProgress":"En curso","todo.status.onHold":"En pausa","todo.status.todo":"Por hacer","todo.status.waiting":"En espera","todo.swipe.date":"Fecha y hora","todo.swipe.delete":"Eliminar","todo.swipe.flag":"Marcar","todo.swipe.thisWeekend":"Este fin de semana","todo.swipe.tomorrow":"Ma\xF1ana","todo.swipe.unflag":"Quitar marca","todo.undo.add":"Agregar todo \u201C{{title}}\u201D","todo.undo.delete":"Eliminar todo \u201C{{title}}\u201D","todo.undo.edit":'Editar todo "{{title}}"',"todo.url":"URL","todo.urlPlaceholder":"https://\u2026","todo.view.all":"Todo","todo.view.completed":"Completado","todo.view.flagged":"Marcado","todo.view.myLists":"Grupos","todo.view.expandGroup":"Mostrar los subgrupos de {{p0}}","todo.view.collapseGroup":"Ocultar los subgrupos de {{p0}}","todo.view.expandAllGroups":"Desplegar todos los grupos","todo.view.collapseAllGroups":"Plegar todos los grupos","todo.view.scheduled":"Programado","todo.view.selectedGroups":"{{count}} grupos","todo.view.today":"Hoy","todo.compose.addTags":"A\xF1adir etiquetas","todo.compose.addDate":"A\xF1adir fecha","todo.compose.time":"Hora","todo.compose.removeTag":"Eliminar etiqueta {{tag}}","workflow.delivery.title":"Evento de flujo no disponible","workflow.delivery.message":"Los cambios se guardaron y se pueden deshacer. No se pudo entregar un disparador del flujo, por lo que es posible que las acciones autom\xE1ticas no se hayan ejecutado.","workflow.delivery.close":"Cerrar","reminders.title":"Recordatorios","reminders.default":"Predeterminado del plugin","reminders.off":"Desactivado","reminders.custom":"Personalizado","reminders.time":"Hora del recordatorio","notification.open":"Abrir","notification.complete":"Marcar completado","notification.snooze":"Posponer","notification.minutes":"{{count}} minutos","notification.reminder":"Recordatorio de evento","bookmark.view":"Tareas y filtros","bookmark.item":"Elemento seleccionado","auto.20202e09f4e0":"Task completed. Uses committed owner data and authenticated causation.","auto.411ea6e526e9":"Smart lists","auto.41574d6657d9":"Reminder offsets in minutes","auto.4a1a01bd2416":"Task sort","auto.4bed336194a9":"Output","auto.4ce8cd62cc16":"Sidebar task presentation","auto.4cef5a0909e0":"Status filter","auto.50b8668b08e8":"Collapsed task groups","auto.5181762f1182":"Update task. Uses committed owner data and authenticated causation.","auto.5faa59d4bc37":"Result","auto.61b1d6d25f39":"Create task. Uses committed owner data and authenticated causation.","auto.6cc253809c2c":"List tasks","auto.765923ca8842":"Scheduled date grouping","auto.786f4e1893c2":"Delete a local task only if its reviewed modification timestamp still matches. Reuses the owning backend and its reviewed revision checks.","auto.7d5a8fd14322":"Owner-managed runtime state; change it through the owning domain operation.","auto.868f6060f001":"Task updated. Uses committed owner data and authenticated causation.","auto.8db340a4c47c":"Task statuses","auto.922ab0bc03db":"Show completed tasks","auto.9df0e9dafd9b":"Get task","auto.a760f6b812c8":"Get task. Uses committed owner data and authenticated causation.","auto.af20ec58720a":"Complete task","auto.afa852bced4d":"Selected task view","auto.b568d47f2e24":"Input","auto.bb5c306dd985":"Task created. Uses committed owner data and authenticated causation.","auto.cb5e5cd36c6e":"Task search text","auto.de64ae0d4886":"Update task","auto.f0050e6494ed":"List tasks. Uses committed owner data and authenticated causation.","auto.f1f1450ff80a":"Create task","auto.f3f8f99f026e":"Delete a local task only if its reviewed modification timestamp still matches","auto.f73559510ee1":"Complete task. Uses committed owner data and authenticated causation.","todo.table.title":"T\xEDtulo","todo.table.status":"Estado","todo.table.priority":"Prioridad","todo.table.due":"Vence","todo.table.group":"Grupo","todo.table.tags":"Etiquetas","todo.table.note":"Notas","todo.table.location":"Ubicaci\xF3n","todo.table.taskCount":"{{count}} tareas","todo.table.oneTask":"1 tarea","todo.table.toggleColumns":"Mostrar u ocultar columnas","todo.table.filterPlaceholder":"Filtrar tareas\u2026","todo.table.selectedCount":"{{count}} seleccionadas","todo.table.complete":"Completar","todo.table.deleteTitle":"\xBFEliminar {{count}} tareas?","todo.table.deleteMessage":"Las {{count}} tareas seleccionadas se eliminar\xE1n de forma permanente.","todo.table.rowsPerPage":"Filas por p\xE1gina","todo.table.page":"P\xE1gina {{page}} de {{pages}}","todo.table.firstPage":"Ir a la primera p\xE1gina","todo.table.previousPage":"Ir a la p\xE1gina anterior","todo.table.nextPage":"Ir a la p\xE1gina siguiente","todo.table.lastPage":"Ir a la \xFAltima p\xE1gina","todo.table.empty":"Sin resultados.","todo.settings.section.lists":"Listas y estados","todo.settings.section.groups":"Grupos","todo.settings.smartListColor":"Color de {{p0}}","todo.settings.smartListShow":"Mostrar {{p0}}","todo.settings.statusText":"Color del texto de {{p0}}","todo.settings.textAuto":"Autom\xE1tico","todo.settings.textWhite":"Blanco","todo.settings.textBlack":"Negro","todo.settings.colStatus":"Estado","todo.settings.colColor":"Color","todo.settings.colText":"Texto","todo.settings.colShow":"Mostrar","reminders.defaultTitle":"Recordatorio predeterminado","reminders.defaultDesc":"Se usa en tareas con hora salvo que la tarea defina el suyo.","todo.filters.title":"Filtrar","todo.view.week":"Esta semana","todo.settings.colList":"Lista","todo.settings.statusStrike":"Tachar {{p0}}","todo.settings.colStrike":"Tachado","todo.table.reorderColumn":"Reordenar {{p0}}","todo.filters.quickAll":"Mostrar todos los estados","todo.filters.quickOpen":"Mostrar solo estados sin terminar","todo.filters.quickDone":"Mostrar solo Completado y Cancelado","todo.table.resizeColumn":"Cambiar el ancho de {{p0}} (doble clic para restablecer)","todo.table.newRow":"Nueva tarea: escribe o pega varias l\xEDneas","todo.table.completedCount":"{{count}} completadas","todo.table.editTitle":"Editar el t\xEDtulo de {{p0}}","todo.table.editCell":"Editar {{p0}}","todo.compose.addPlace":"A\xF1adir lugar","todo.settings.statusNew":"Nombre del nuevo estado","todo.settings.statusNewPlaceholder":"Nuevo estado","todo.settings.statusName":"Nombre del estado","todo.settings.statusDone":"{{p0}} cuenta como completada","todo.settings.statusDelete":"Eliminar {{p0}}","todo.settings.statusDeleteTitle":"\xBFEliminar el estado \xAB{{p0}}\xBB?","todo.settings.statusDeleteMoves":"{{count}} tareas con este estado pasar\xE1n a {{p0}}.","todo.settings.statusDeleteUnused":"Ninguna tarea usa este estado.","todo.settings.localGroups":"Grupos solo de Tareas","todo.settings.localGroupsDesc":"Privados de Tareas: cr\xE9alos, ren\xF3mbralos, color\xE9alos y reord\xE9nalos aqu\xED.","todo.settings.useSharedGroups":"Grupos compartidos","todo.settings.useSharedGroupsDesc":"Grupos que tambi\xE9n usan Calendario, Contactos y Espacios de trabajo. Un cambio aqu\xED los cambia en todas partes.","todo.settings.useLocalGroups":"Grupos solo de Tareas","todo.settings.useLocalGroupsDesc":"Grupos que solo existen en Tareas. Ning\xFAn otro plugin los ve.","todo.settings.localGroupName":"Nombre","todo.settings.localGroupColor":"Color de {{p0}}","todo.settings.localGroupDelete":"Eliminar {{p0}}","todo.settings.localGroupRemove":"Quitar grupo","todo.settings.localGroupRemoveBlocked":"Todav\xEDa lo usan {{count}} tareas: mu\xE9velas a otro grupo para eliminarlo","todo.settings.localGroupNew":"Nuevo grupo de To-Do","todo.settings.localGroupAdd":"A\xF1adir","todo.settings.localGroupsSetting":"Grupos individuales de To-Do","todo.settings.collapsedGroupsSetting":"Grupos plegados de la barra lateral","todo.settings.groupOrderSetting":"Orden de los grupos de la barra lateral","todo.settings.localGroupUsage":"{{count}} tareas usan este grupo","todo.settings.localGroupNewColor":"Color del nuevo grupo","todo.settings.localGroupDuplicate":"Ya existe un grupo con ese nombre.","todo.settings.localSubgroupAdd":"A\xF1adir subgrupo","todo.settings.localSubgroupAddTo":"A\xF1adir subgrupo a {{p0}}","todo.settings.localSubgroupNew":"Nuevo subgrupo","todo.settings.localGroupRemoveSubgroups":"A\xFAn tiene subgrupos \u2014 elim\xEDnalos o mu\xE9velos primero","todo.location.searching":"Buscando\u2026","todo.location.noResults":"No se encontraron lugares. Pulsa Intro para conservar el texto.","todo.location.failed":"La b\xFAsqueda de lugares no est\xE1 disponible. Pulsa Intro para conservar el texto.","todo.sheet.notesPlaceholder":"Notas","todo.sheet.date":"Fecha","todo.sheet.place":"Lugar","todo.sheet.attachment":"Adjunto","todo.sheet.link":"Enlace","todo.sheet.unlinkFile":"Desvincular archivo","todo.file.searchAttachment":"Buscar un archivo para adjuntar","todo.file.searchLinked":"Buscar el archivo de esta tarea","todo.file.noResults":"No hay archivos coincidentes.","todo.settings.statusIcon":"Icono del estado","todo.settings.statusIconOf":"Icono de {{p0}}","todo.settings.statusIconHint":"Vuelve a hacer clic en el icono elegido para recuperar el icono propio del estado. A\xF1ade archivos SVG a {{p0}}; el nombre del archivo es el nombre del icono.","todo.settings.statusesDescAll":"Por hacer y Completado van siempre primero, conservan sus propios iconos y no se pueden eliminar. Todos los estados se pueden renombrar y cambiar de color; los dem\xE1s tambi\xE9n pueden recibir un icono, marcarse como hechos, reordenarse, desactivarse o eliminarse.","todo.settings.colIcon":"Icono","todo.settings.colDone":"Cuenta como completada","todo.settings.statusRestore":"Restaurar {{count}} estados integrados eliminados","reminders.timeBefore":"Tiempo antes (hh:mm)","reminders.timeBeforeDesc":"Cu\xE1nto antes de que empiece la tarea, por ejemplo 00:10 o 01:30.","reminders.timeInvalid":"Escribe horas y minutos como 00:10 (minutos 00\u201359, como m\xE1ximo 168:00).","todo.info.todayTodo":"Hoy por hacer","todo.info.todayCompleted":"Hoy completadas","todo.info.weekTodo":"Esta semana por hacer","todo.info.weekCompleted":"Esta semana completadas","todo.info.allTodo":"Todas por hacer","todo.info.allCompleted":"Todas completadas","todo.task.tab":"Tarea","todo.task.empty":"Selecciona una tarea en la tabla para verla aqu\xED.","todo.task.mapCredit":"\xA9 Colaboradores de OpenStreetMap","todo.task.mapOf":"Mapa de {{p0}}","todo.task.zoomIn":"Acercar","todo.task.zoomOut":"Alejar","todo.schedule.end":"Fin","todo.schedule.sameDay":"Mismo d\xEDa","todo.schedule.start":"Inicio","todo.sources.title":"Plugins","todo.sources.empty":"Ning\xFAn plugin muestra elementos en To-Do.","todo.sources.show":"Mostrar {{p0}}","todo.sources.hide":"Ocultar {{p0}}","todo.sources.from":"De {{p0}}","todo.sources.open":"Abrir en {{p0}}","todo.settings.hiddenItemSourcesSetting":"Plugins ocultos en las listas","todo.view.collapseSection":"Contraer {{p0}}","todo.view.expandSection":"Desplegar {{p0}}","todo.sources.selected":"{{count}} plugins","todo.settings.groupsSectionCollapsedSetting":"Secci\xF3n Grupos contra\xEDda","todo.settings.pluginsSectionCollapsedSetting":"Secci\xF3n Plugins contra\xEDda","todo.sources.only":"Solo {{p0}}","todo.sources.openInCalendar":"Abrir en Calendario","todo.settings.section.plugins":"Plugins","todo.plugins.description":"Elige qu\xE9 elementos de plugins aparecen en To-Do. Estas fuentes a\xF1aden elementos con fecha de otros plugins junto a tus tareas.","todo.plugins.empty":"Ning\xFAn plugin muestra elementos en To-Do.","todo.plugins.version":"Versi\xF3n:","todo.plugins.by":"De","todo.plugins.enable":"Mostrar {{p0}} en To-Do","todo.plugins.disable":"Ocultar {{p0}} en To-Do","todo.plugins.configure":"Configurar {{p0}}"};var tc={"auto.006b85a57ddf":"Aucune t\xE2che correspondante","auto.01e635f27ec2":"Desc.","auto.0379f3c75faa":"To-Do: Modifier une t\xE2che","auto.047d10fd5b0e":"Options de t\xE2ches","auto.090ec5f560fc":"T\xE2ches","auto.0b2982c66cec":"Balises de t\xE2che","auto.112f17ac556e":"To-Do: lister les t\xE2ches","auto.13816aca9c25":"Termin\xE9 {{p0}}","auto.184c39d1837f":"Nouveau titre de t\xE2che","auto.25097a85052b":"Ouvrir la page To-Do","auto.2fb86192bd77":"To-Do: terminer une t\xE2che","auto.303631ca5c86":"Recherche dans les titres, notes et \xE9tiquettes de vos t\xE2ches.","auto.3218ad8a4865":"Liens vers les t\xE2ches","auto.33ce417454bf":"Chargement\u2026","auto.34656b383dd3":"To-Do: lister des groupes","auto.34d1bc4daccf":"To-Do: Ajouter une t\xE2che","auto.3fc72a0701ff":"To-Do: terminer une t\xE2che (termin\xE9e)","auto.496cd6a42238":"To-Do: T\xE2ches de recherche","auto.4fee0a06b6e4":"Asc.","auto.5301648dcf6b":"Modifier","auto.584186da6898":"Pi\xE8ces jointes aux t\xE2ches","auto.63e08dc2a4e3":"Trier les t\xE2ches par","auto.664764d2200b":"To-Do: d\xE9finir le statut de la t\xE2che","auto.67300d0fed7c":"Effacer la recherche","auto.6bf5da9c080b":"Possibilit\xE9s","auto.70ceb3f38ee9":"Historique du statut","auto.77dfd2135f4d":"Annuler","auto.798b29fa6c05":"To-Do: Supprimer une t\xE2che","auto.7be377261c61":"Rechercher des t\xE2ches\u2026 (#tag)","auto.886cbff9d9df":"Priorit\xE9","auto.88d8206d586a":"Heure de d\xE9but","auto.a93c9cdad41c":"Rien ici \u2013 tout est clair.","auto.b5868978587a":"Chargement des t\xE2ches","auto.bae7d5be7082":"Statut","auto.c274dabfd0fe":"Nouvelle t\xE2che","auto.c509ffcf5b5c":"Fichiers de la t\xE2che","auto.c5e8306a511f":"Titre de la t\xE2che","auto.c7f73bb54d92":"Param\xE8tres","auto.cd7800da7f4f":"Heure de fin","auto.cec28cbe4204":"Aucune t\xE2che","auto.cf3d0c76d559":"To-Do: rouvrir une t\xE2che","auto.d2f76731e1e1":"Vue confortable","auto.e0345e9d3092":"Rechercher des t\xE2ches","auto.e3719eae891e":"Vue compacte","auto.edbe7ad07b4a":"Ouvrir To-Do","auto.f6fdbe48dc54":"Supprimer","auto.f783bdbe8fa8":"S\xE9ances de concentration","auto.f93fb4b1ab19":"Effacer le filtre de date du calendrier","auto.fb3a16f382f8":"Copier le lien Valley","auto.fdebf6672120":"\xC0 faire","guard.preset.ask-for-writes":"Demander avant d\u2019\xE9crire","guard.preset.blocked":"Bloqu\xE9","guard.preset.read-only":"Lecture seule","guard.preset.recommended":"Recommand\xE9","manifest.description":"Gestionnaire de t\xE2ches structur\xE9 avec listes intelligentes, filtres multi-groupes, statuts, actions par balayage et activit\xE9 horodat\xE9e.","manifest.name":"T\xE2ches","markdown.examples.allTasks":"Toutes les t\xE2ches","markdown.examples.completedTasks":"T\xE2ches termin\xE9es","markdown.examples.dayTasks":"T\xE2ches du jour","markdown.examples.filtered":"R\xE9sultats filtr\xE9s","markdown.examples.openTasks":"T\xE2ches ouvertes","markdown.examples.overdueTasks":"T\xE2ches en retard","markdown.examples.weekTasks":"T\xE2ches de cette semaine","plugin.todo.notification.reminder":"Rappel de t\xE2che","plugin.todo.notification.reminderDesc":"Annonce une t\xE2che dat\xE9e \xE0 l\u2019heure de son rappel, m\xEAme toutes fen\xEAtres ferm\xE9es.","todo.action.edit":"Modifier","todo.action.openAttachment":"Pi\xE8ce jointe","todo.action.openInTodo":"Ouvrir dans To-Do","todo.action.openLink":"Lien","todo.action.openNote":"Ouvrir la note","todo.action.showOnMap":"Afficher sur la carte","todo.activity":"Activit\xE9","todo.addAttachment":"Ajouter une pi\xE8ce jointe","todo.attachments":"Pi\xE8ces jointes","todo.breakdown.daily":"Quotidien","todo.breakdown.monthly":"Mensuel","todo.breakdown.noDate":"Sans date","todo.breakdown.weekLabel":"Semaine {{count}} \xB7 {{p0}}","todo.breakdown.weekly":"Hebdomadaire","todo.chip.all":"Toutes","todo.chip.noGroup":"Sans groupe","todo.command.editFields":"To-Do: Modifier les champs d\u2019une t\xE2che","todo.command.get":"To-Do: Lire une t\xE2che","todo.command.openTask":"To-Do: Ouvrir une t\xE2che","todo.completed.show":"Afficher les termin\xE9es","todo.delete.message":"sera d\xE9finitivement supprim\xE9e.","todo.delete.title":"Supprimer la t\xE2che ?","todo.details":"D\xE9tails","todo.due.overdue":"En retard","todo.due.today":"Aujourd'hui","todo.due.tomorrow":"Demain","todo.due.yesterday":"Hier","todo.edit.done":"Termin\xE9","todo.edit.group":"Groupe","todo.edit.notes":"Notes","todo.edit.schedule":"Planification","todo.edit.tags":"\xC9tiquettes","todo.edit.title":"Modifier la t\xE2che","todo.error.saveDraft":"Impossible d\u2019enregistrer la t\xE2che. Votre brouillon est conserv\xE9 ; modifiez-le pour r\xE9essayer.","todo.fab.newTodo":"Nouvelle t\xE2che","todo.fab.newTodoIn":"Nouvelle t\xE2che dans\u2026","todo.fewerFiles":"Afficher moins","todo.field.actualMinutes":"Minutes suivies","todo.field.attachments":"Pi\xE8ces jointes","todo.field.color":"Couleur","todo.field.completed":"Termin\xE9","todo.field.createdAt":"Cr\xE9\xE9","todo.field.dueDate":"Date d'\xE9ch\xE9ance","todo.field.endDate":"Date de fin","todo.field.endTime":"Heure de fin","todo.field.estimatedMinutes":"Minutes estim\xE9es","todo.field.filePath":"Fichier li\xE9","todo.field.flagged":"Marqu\xE9","todo.field.group":"Groupe","todo.field.history":"Historique du temps","todo.field.id":"Identifiant de la t\xE2che","todo.field.location":"Lieu","todo.field.note":"Notes","todo.field.priority":"Priorit\xE9","todo.field.remindAt":"Rappel","todo.field.reminderFiredAt":"Rappel envoy\xE9","todo.field.startTime":"Heure de d\xE9but","todo.field.status":"Statut","todo.field.statusHistory":"Historique du statut","todo.field.tags":"\xC9tiquettes","todo.field.title":"Titre","todo.field.updatedAt":"Mis \xE0 jour","todo.field.urls":"Liens","todo.fileKind.audio":"Audio","todo.fileKind.code":"Fichier source","todo.fileKind.csv":"Feuille de calcul","todo.fileKind.file":"Fichier","todo.fileKind.generic":"Fichier {{p0}}","todo.fileKind.image":"Image","todo.fileKind.json":"Fichier JSON","todo.fileKind.model3d":"Mod\xE8le 3D","todo.fileKind.pdf":"Document PDF","todo.fileKind.powerpoint":"Pr\xE9sentation","todo.fileKind.text":"Document texte","todo.fileKind.video":"Vid\xE9o","todo.fileKind.word":"Document Word","todo.filters":"Filtres","todo.filters.sort":"Trier par","todo.filters.statuses":"Statuts","todo.flag":"Marquer","todo.flagged":"Marqu\xE9e","todo.group.add":"Ajouter","todo.group.cancel":"Annuler","todo.group.manage":"G\xE9rer les groupes","todo.linkedFile":"Fichier li\xE9","todo.location":"Lieu","todo.locationPlaceholder":"Rechercher un lieu\u2026","todo.menu.moveGroup":"D\xE9placer vers le groupe","todo.menu.reschedule":"Replanifier","todo.moreFiles":"+{{p0}} de plus","todo.newTodoIn":"Nouvelle t\xE2che dans {{p0}}","todo.openInCalendar":"Afficher {{p0}} dans le calendrier","todo.openLocation":"Afficher sur la carte","todo.openLocationOf":"Afficher {{p0}} sur la carte","todo.priority.high":"\xC9lev\xE9e","todo.priority.highMeta":"Priorit\xE9 \xE9lev\xE9e","todo.priority.low":"Faible","todo.priority.lowMeta":"Priorit\xE9 faible","todo.priority.medium":"Moyenne","todo.priority.mediumMeta":"Priorit\xE9 moyenne","todo.priority.none":"Aucune","todo.priority.noneMeta":"Sans priorit\xE9","todo.reminderSet":"Rappel d\xE9fini","todo.removeAttachment":"Retirer la pi\xE8ce jointe","todo.removeAttachmentOf":"Retirer {{p0}}","todo.removeLocation":"Supprimer le lieu","todo.removeUrl":"Supprimer le lien","todo.removeUrlOf":"Supprimer le lien {{p0}}","todo.section.someday":"Un jour","todo.section.upcoming":"\xC0 venir","todo.settings.dateBreakdown":"R\xE9partition par date","todo.settings.dateBreakdownDesc":"Organise les panneaux \xE9troits par mois, semaine civile ou jour.","todo.settings.display":"Affichage","todo.settings.smartListReorder":"R\xE9ordonner la liste intelligente","todo.settings.smartLists":"Listes intelligentes","todo.settings.smartListsDesc":"Faites glisser pour r\xE9ordonner, choisissez une couleur et d\xE9sactivez les listes inutilis\xE9es.","todo.settings.statusAdd":"Ajouter un statut","todo.settings.statusColor":"Couleur de {{p0}}","todo.settings.statusLocked":"Statut verrouill\xE9","todo.settings.statusReorder":"R\xE9ordonner le statut","todo.settings.statusShow":"Afficher {{p0}}","todo.settings.statuses":"Statuts","todo.settings.statusesDesc":"\xC0 faire et Accompli sont toujours disponibles. Faites glisser les autres pour les r\xE9ordonner ou d\xE9sactivez-les.","todo.sort.created":"Cr\xE9\xE9","todo.sort.due":"Exigible","todo.sort.name":"Nom","todo.sort.priority":"Priorit\xE9","todo.sort.updated":"Mis \xE0 jour","todo.status.canceled":"Annul\xE9","todo.status.completed":"Accompli","todo.status.deferred":"Report\xE9","todo.status.delegated":"D\xE9l\xE9gu\xE9","todo.status.inProgress":"En cours","todo.status.onHold":"En pause","todo.status.todo":"\xC0 faire","todo.status.waiting":"En attente","todo.swipe.date":"Date et heure","todo.swipe.delete":"Supprimer","todo.swipe.flag":"Marquer","todo.swipe.thisWeekend":"Ce week-end","todo.swipe.tomorrow":"Demain","todo.swipe.unflag":"Retirer la marque","todo.undo.add":'Ajouter la t\xE2che "{{title}}"',"todo.undo.delete":"Supprimer la t\xE2che \xAB {{title}} \xBB","todo.undo.edit":'Modifier la t\xE2che "{{title}}"',"todo.url":"URL","todo.urlPlaceholder":"https://\u2026","todo.view.all":"Tout","todo.view.completed":"Termin\xE9","todo.view.flagged":"Marqu\xE9","todo.view.myLists":"Groupes","todo.view.expandGroup":"Afficher les sous-groupes de {{p0}}","todo.view.collapseGroup":"Masquer les sous-groupes de {{p0}}","todo.view.expandAllGroups":"D\xE9plier tous les groupes","todo.view.collapseAllGroups":"Replier tous les groupes","todo.view.scheduled":"Planifi\xE9","todo.view.selectedGroups":"{{count}} groupes","todo.view.today":"Aujourd'hui","todo.compose.addTags":"Ajouter des tags","todo.compose.addDate":"Ajouter une date","todo.compose.time":"Heure","todo.compose.removeTag":"Supprimer le tag {{tag}}","workflow.delivery.title":"\xC9v\xE9nement du workflow indisponible","workflow.delivery.message":"Vos modifications ont \xE9t\xE9 enregistr\xE9es et peuvent \xEAtre annul\xE9es. Un d\xE9clencheur du workflow n\u2019a pas pu \xEAtre transmis ; les actions automatiques peuvent ne pas avoir \xE9t\xE9 ex\xE9cut\xE9es.","workflow.delivery.close":"Fermer","reminders.title":"Rappels","reminders.default":"Par d\xE9faut du plugin","reminders.off":"D\xE9sactiv\xE9","reminders.custom":"Personnalis\xE9","reminders.time":"Heure du rappel","notification.open":"Ouvrir","notification.complete":"Marquer termin\xE9","notification.snooze":"Reporter","notification.minutes":"{{count}} minutes","notification.reminder":"Rappel d\u2019\xE9v\xE9nement","bookmark.view":"T\xE2ches et filtres","bookmark.item":"\xC9l\xE9ment s\xE9lectionn\xE9","auto.20202e09f4e0":"Task completed. Uses committed owner data and authenticated causation.","auto.411ea6e526e9":"Smart lists","auto.41574d6657d9":"Reminder offsets in minutes","auto.4a1a01bd2416":"Task sort","auto.4bed336194a9":"Output","auto.4ce8cd62cc16":"Sidebar task presentation","auto.4cef5a0909e0":"Status filter","auto.50b8668b08e8":"Collapsed task groups","auto.5181762f1182":"Update task. Uses committed owner data and authenticated causation.","auto.5faa59d4bc37":"Result","auto.61b1d6d25f39":"Create task. Uses committed owner data and authenticated causation.","auto.6cc253809c2c":"List tasks","auto.765923ca8842":"Scheduled date grouping","auto.786f4e1893c2":"Delete a local task only if its reviewed modification timestamp still matches. Reuses the owning backend and its reviewed revision checks.","auto.7d5a8fd14322":"Owner-managed runtime state; change it through the owning domain operation.","auto.868f6060f001":"Task updated. Uses committed owner data and authenticated causation.","auto.8db340a4c47c":"Task statuses","auto.922ab0bc03db":"Show completed tasks","auto.9df0e9dafd9b":"Get task","auto.a760f6b812c8":"Get task. Uses committed owner data and authenticated causation.","auto.af20ec58720a":"Complete task","auto.afa852bced4d":"Selected task view","auto.b568d47f2e24":"Input","auto.bb5c306dd985":"Task created. Uses committed owner data and authenticated causation.","auto.cb5e5cd36c6e":"Task search text","auto.de64ae0d4886":"Update task","auto.f0050e6494ed":"List tasks. Uses committed owner data and authenticated causation.","auto.f1f1450ff80a":"Create task","auto.f3f8f99f026e":"Delete a local task only if its reviewed modification timestamp still matches","auto.f73559510ee1":"Complete task. Uses committed owner data and authenticated causation.","todo.table.title":"Titre","todo.table.status":"Statut","todo.table.priority":"Priorit\xE9","todo.table.due":"\xC9ch\xE9ance","todo.table.group":"Groupe","todo.table.tags":"\xC9tiquettes","todo.table.note":"Notes","todo.table.location":"Lieu","todo.table.taskCount":"{{count}} t\xE2ches","todo.table.oneTask":"1 t\xE2che","todo.table.toggleColumns":"Afficher ou masquer les colonnes","todo.table.filterPlaceholder":"Filtrer les t\xE2ches\u2026","todo.table.selectedCount":"{{count}} s\xE9lectionn\xE9es","todo.table.complete":"Terminer","todo.table.deleteTitle":"Supprimer {{count}} t\xE2ches ?","todo.table.deleteMessage":"Les {{count}} t\xE2ches s\xE9lectionn\xE9es seront d\xE9finitivement supprim\xE9es.","todo.table.rowsPerPage":"Lignes par page","todo.table.page":"Page {{page}} sur {{pages}}","todo.table.firstPage":"Aller \xE0 la premi\xE8re page","todo.table.previousPage":"Aller \xE0 la page pr\xE9c\xE9dente","todo.table.nextPage":"Aller \xE0 la page suivante","todo.table.lastPage":"Aller \xE0 la derni\xE8re page","todo.table.empty":"Aucun r\xE9sultat.","todo.settings.section.lists":"Listes et statuts","todo.settings.section.groups":"Groupes","todo.settings.smartListColor":"Couleur de {{p0}}","todo.settings.smartListShow":"Afficher {{p0}}","todo.settings.statusText":"Couleur du texte de {{p0}}","todo.settings.textAuto":"Auto","todo.settings.textWhite":"Blanc","todo.settings.textBlack":"Noir","todo.settings.colStatus":"Statut","todo.settings.colColor":"Couleur","todo.settings.colText":"Texte","todo.settings.colShow":"Afficher","reminders.defaultTitle":"Rappel par d\xE9faut","reminders.defaultDesc":"Utilis\xE9 pour les t\xE2ches avec une heure, sauf si la t\xE2che d\xE9finit le sien.","todo.filters.title":"Filtrer","todo.view.week":"Cette semaine","todo.settings.colList":"Liste","todo.settings.statusStrike":"Barrer {{p0}}","todo.settings.colStrike":"Barr\xE9","todo.table.reorderColumn":"R\xE9ordonner {{p0}}","todo.filters.quickAll":"Afficher tous les statuts","todo.filters.quickOpen":"Afficher uniquement les statuts non termin\xE9s","todo.filters.quickDone":"Afficher uniquement Accompli et Annul\xE9","todo.table.resizeColumn":"Redimensionner {{p0}} (double-clic pour r\xE9initialiser)","todo.table.newRow":"Nouvelle t\xE2che \u2014 saisissez ou collez plusieurs lignes","todo.table.completedCount":"{{count}} accomplies","todo.table.editTitle":"Modifier le titre de {{p0}}","todo.table.editCell":"Modifier {{p0}}","todo.compose.addPlace":"Ajouter un lieu","todo.settings.statusNew":"Nom du nouveau statut","todo.settings.statusNewPlaceholder":"Nouveau statut","todo.settings.statusName":"Nom du statut","todo.settings.statusDone":"{{p0}} compte comme termin\xE9","todo.settings.statusDelete":"Supprimer {{p0}}","todo.settings.statusDeleteTitle":"Supprimer le statut \xAB {{p0}} \xBB ?","todo.settings.statusDeleteMoves":"{{count}} t\xE2ches avec ce statut passeront \xE0 {{p0}}.","todo.settings.statusDeleteUnused":"Aucune t\xE2che n\u2019utilise ce statut.","todo.settings.localGroups":"Groupes propres \xE0 T\xE2ches","todo.settings.localGroupsDesc":"R\xE9serv\xE9s \xE0 T\xE2ches : cr\xE9ez-les, renommez-les, colorez-les et r\xE9organisez-les ici.","todo.settings.useSharedGroups":"Groupes partag\xE9s","todo.settings.useSharedGroupsDesc":"Groupes qu\u2019utilisent aussi Calendrier, Contacts et Espaces de travail. Une modification ici les modifie partout.","todo.settings.useLocalGroups":"Groupes propres \xE0 T\xE2ches","todo.settings.useLocalGroupsDesc":"Groupes qui n\u2019existent que dans T\xE2ches. Aucun autre plugin ne les voit.","todo.settings.localGroupName":"Nom","todo.settings.localGroupColor":"Couleur de {{p0}}","todo.settings.localGroupDelete":"Supprimer {{p0}}","todo.settings.localGroupRemove":"Supprimer le groupe","todo.settings.localGroupRemoveBlocked":"Encore utilis\xE9 par {{count}} t\xE2ches \u2014 d\xE9placez-les dans un autre groupe pour le supprimer","todo.settings.localGroupNew":"Nouveau groupe To-Do","todo.settings.localGroupAdd":"Ajouter","todo.settings.localGroupsSetting":"Groupes To-Do individuels","todo.settings.collapsedGroupsSetting":"Groupes repli\xE9s de la barre lat\xE9rale","todo.settings.groupOrderSetting":"Ordre des groupes de la barre lat\xE9rale","todo.settings.localGroupUsage":"{{count}} t\xE2ches utilisent ce groupe","todo.settings.localGroupNewColor":"Couleur du nouveau groupe","todo.settings.localGroupDuplicate":"Un groupe portant ce nom existe d\xE9j\xE0.","todo.settings.localSubgroupAdd":"Ajouter un sous-groupe","todo.settings.localSubgroupAddTo":"Ajouter un sous-groupe \xE0 {{p0}}","todo.settings.localSubgroupNew":"Nouveau sous-groupe","todo.settings.localGroupRemoveSubgroups":"Contient encore des sous-groupes \u2014 supprimez-les ou d\xE9placez-les d\u2019abord","todo.location.searching":"Recherche\u2026","todo.location.noResults":"Aucun lieu trouv\xE9. Appuyez sur Entr\xE9e pour garder le texte.","todo.location.failed":"Recherche de lieux indisponible. Appuyez sur Entr\xE9e pour garder le texte.","todo.sheet.notesPlaceholder":"Notes","todo.sheet.date":"Date","todo.sheet.place":"Lieu","todo.sheet.attachment":"Pi\xE8ce jointe","todo.sheet.link":"Lien","todo.sheet.unlinkFile":"Dissocier le fichier","todo.file.searchAttachment":"Rechercher un fichier \xE0 joindre","todo.file.searchLinked":"Rechercher le fichier li\xE9 \xE0 cette t\xE2che","todo.file.noResults":"Aucun fichier correspondant.","todo.settings.statusIcon":"Ic\xF4ne du statut","todo.settings.statusIconOf":"Ic\xF4ne de {{p0}}","todo.settings.statusIconHint":"Cliquez \xE0 nouveau sur l\u2019ic\xF4ne choisie pour revenir \xE0 l\u2019ic\xF4ne propre au statut. Ajoutez des fichiers SVG dans {{p0}} ; le nom du fichier est le nom de l\u2019ic\xF4ne.","todo.settings.statusesDescAll":"\xC0 faire et Accompli viennent toujours en premier, gardent leurs propres ic\xF4nes et ne peuvent pas \xEAtre supprim\xE9s. Chaque statut peut \xEAtre renomm\xE9 et changer de couleur ; les autres peuvent aussi recevoir une ic\xF4ne, compter comme termin\xE9s, \xEAtre r\xE9ordonn\xE9s, d\xE9sactiv\xE9s ou supprim\xE9s.","todo.settings.colIcon":"Ic\xF4ne","todo.settings.colDone":"Compte comme termin\xE9","todo.settings.statusRestore":"Restaurer {{count}} statuts int\xE9gr\xE9s supprim\xE9s","reminders.timeBefore":"D\xE9lai avant (hh:mm)","reminders.timeBeforeDesc":"Combien de temps avant le d\xE9but de la t\xE2che, par exemple 00:10 ou 01:30.","reminders.timeInvalid":"Saisissez heures et minutes comme 00:10 (minutes 00\u201359, au plus 168:00).","todo.info.todayTodo":"Aujourd\u2019hui \xE0 faire","todo.info.todayCompleted":"Aujourd\u2019hui termin\xE9es","todo.info.weekTodo":"Cette semaine \xE0 faire","todo.info.weekCompleted":"Cette semaine termin\xE9es","todo.info.allTodo":"Toutes \xE0 faire","todo.info.allCompleted":"Toutes termin\xE9es","todo.task.tab":"T\xE2che","todo.task.empty":"S\xE9lectionnez une t\xE2che dans le tableau pour la voir ici.","todo.task.mapCredit":"\xA9 Contributeurs OpenStreetMap","todo.task.mapOf":"Carte de {{p0}}","todo.task.zoomIn":"Zoom avant","todo.task.zoomOut":"Zoom arri\xE8re","todo.schedule.end":"Fin","todo.schedule.sameDay":"M\xEAme jour","todo.schedule.start":"D\xE9but","todo.sources.title":"Plugins","todo.sources.empty":"Aucun plugin n\u2019affiche d\u2019\xE9l\xE9ments dans To-Do.","todo.sources.show":"Afficher {{p0}}","todo.sources.hide":"Masquer {{p0}}","todo.sources.from":"De {{p0}}","todo.sources.open":"Ouvrir dans {{p0}}","todo.settings.hiddenItemSourcesSetting":"Plugins masqu\xE9s dans les listes","todo.view.collapseSection":"Replier {{p0}}","todo.view.expandSection":"D\xE9plier {{p0}}","todo.sources.selected":"{{count}} plugins","todo.settings.groupsSectionCollapsedSetting":"Section Groupes repli\xE9e","todo.settings.pluginsSectionCollapsedSetting":"Section Plugins repli\xE9e","todo.sources.only":"Seulement {{p0}}","todo.sources.openInCalendar":"Ouvrir dans Calendrier","todo.settings.section.plugins":"Plugins","todo.plugins.description":"Choisissez quels \xE9l\xE9ments de plugins apparaissent dans To-Do. Ces sources ajoutent des \xE9l\xE9ments dat\xE9s d\u2019autres plugins \xE0 c\xF4t\xE9 de vos t\xE2ches.","todo.plugins.empty":"Aucun plugin n\u2019affiche d\u2019\xE9l\xE9ments dans To-Do.","todo.plugins.version":"Version :","todo.plugins.by":"Par","todo.plugins.enable":"Afficher {{p0}} dans To-Do","todo.plugins.disable":"Masquer {{p0}} dans To-Do","todo.plugins.configure":"Configurer {{p0}}"};var oc={"auto.006b85a57ddf":"\u6CA1\u6709\u5339\u914D\u7684\u5F85\u529E\u4E8B\u9879","auto.01e635f27ec2":"\u964D\u5E8F","auto.0379f3c75faa":"To-Do\uFF1A\u7F16\u8F91\u4EFB\u52A1","auto.047d10fd5b0e":"\u5F85\u529E\u4E8B\u9879\u9009\u9879","auto.090ec5f560fc":"\u4EFB\u52A1","auto.0b2982c66cec":"\u4EFB\u52A1\u6807\u7B7E","auto.112f17ac556e":"To-Do\uFF1A\u5217\u51FA\u4EFB\u52A1","auto.13816aca9c25":"\u5B8C\u6210{{p0}}","auto.184c39d1837f":"\u65B0\u5F85\u529E\u4E8B\u9879\u6807\u9898","auto.25097a85052b":"\u6253\u5F00To-Do\u9875\u9762","auto.2fb86192bd77":"To-Do\uFF1A\u5B8C\u6210\u4EFB\u52A1","auto.303631ca5c86":"\u641C\u7D22\u4F60\u7684\u5F85\u529E\u6807\u9898\u3001\u5907\u6CE8\u548C\u6807\u7B7E\u3002","auto.3218ad8a4865":"\u4EFB\u52A1\u94FE\u63A5","auto.33ce417454bf":"\u52A0\u8F7D\u4E2D\u2026","auto.34656b383dd3":"To-Do\uFF1A\u5217\u51FA\u7EC4","auto.34d1bc4daccf":"To-Do\uFF1A\u6DFB\u52A0\u4EFB\u52A1","auto.3fc72a0701ff":"To-Do\uFF1A\u5B8C\u6210\u4EFB\u52A1\uFF08\u5B8C\u6210\uFF09","auto.496cd6a42238":"To-Do\uFF1A\u641C\u7D22\u4EFB\u52A1","auto.4fee0a06b6e4":"\u5347\u5E8F","auto.5301648dcf6b":"\u7F16\u8F91","auto.584186da6898":"\u4EFB\u52A1\u9644\u4EF6","auto.63e08dc2a4e3":"\u5BF9\u5F85\u529E\u4E8B\u9879\u8FDB\u884C\u6392\u5E8F","auto.664764d2200b":"To-Do\uFF1A\u8BBE\u7F6E\u4EFB\u52A1\u72B6\u6001","auto.67300d0fed7c":"\u6E05\u9664\u641C\u7D22","auto.6bf5da9c080b":"\u9009\u9879","auto.70ceb3f38ee9":"\u72B6\u6001\u5386\u53F2\u8BB0\u5F55","auto.77dfd2135f4d":"\u53D6\u6D88","auto.798b29fa6c05":"To-Do\uFF1A\u5220\u9664\u4EFB\u52A1","auto.7be377261c61":"\u641C\u7D22\u5F85\u529E\u4E8B\u9879\u2026 (#tag)","auto.886cbff9d9df":"\u4F18\u5148\u7EA7","auto.88d8206d586a":"\u5F00\u59CB\u65F6\u95F4","auto.a93c9cdad41c":"\u8FD9\u91CC\u4EC0\u4E48\u90FD\u6CA1\u6709\u2014\u2014\u4E00\u5207\u90FD\u6E05\u695A\u4E86\u3002","auto.b5868978587a":"\u52A0\u8F7D\u5F85\u529E\u4E8B\u9879","auto.bae7d5be7082":"\u72B6\u6001","auto.c274dabfd0fe":"\u65B0\u5F85\u529E\u4E8B\u9879","auto.c509ffcf5b5c":"\u5F85\u529E\u4E8B\u9879\u6587\u4EF6","auto.c5e8306a511f":"\u5F85\u529E\u4E8B\u9879\u6807\u9898","auto.c7f73bb54d92":"\u8BBE\u7F6E","auto.cd7800da7f4f":"\u7ED3\u675F\u65F6\u95F4","auto.cec28cbe4204":"\u6CA1\u6709\u5F85\u529E\u4E8B\u9879","auto.cf3d0c76d559":"To-Do\uFF1A\u91CD\u65B0\u6253\u5F00\u4EFB\u52A1","auto.d2f76731e1e1":"\u8212\u9002\u7684\u89C6\u91CE","auto.e0345e9d3092":"\u641C\u7D22\u5F85\u529E\u4E8B\u9879","auto.e3719eae891e":"\u7D27\u51D1\u89C6\u56FE","auto.edbe7ad07b4a":"\u6253\u5F00To-Do","auto.f6fdbe48dc54":"\u5220\u9664","auto.f783bdbe8fa8":"\u7126\u70B9\u4F1A\u8BAE","auto.f93fb4b1ab19":"\u6E05\u9664\u65E5\u5386\u65E5\u671F\u8FC7\u6EE4\u5668","auto.fb3a16f382f8":"\u590D\u5236 Valley \u94FE\u63A5","auto.fdebf6672120":"\u5F85\u529E\u4E8B\u9879","guard.preset.ask-for-writes":"\u5199\u5165\u524D\u8BE2\u95EE","guard.preset.blocked":"\u5DF2\u963B\u6B62","guard.preset.read-only":"\u53EA\u8BFB","guard.preset.recommended":"\u63A8\u8350","manifest.description":"\u7ED3\u6784\u5316\u4EFB\u52A1\u7BA1\u7406\uFF1A\u667A\u80FD\u5217\u8868\u3001\u591A\u5206\u7EC4\u7B5B\u9009\u3001\u72B6\u6001\u3001\u6ED1\u52A8\u64CD\u4F5C\u4EE5\u53CA\u5E26\u65F6\u95F4\u6233\u7684\u6D3B\u52A8\u8BB0\u5F55\u3002","manifest.name":"\u5F85\u529E\u4E8B\u9879","markdown.examples.allTasks":"\u6240\u6709\u4EFB\u52A1","markdown.examples.completedTasks":"\u5DF2\u5B8C\u6210\u4EFB\u52A1","markdown.examples.dayTasks":"\u4ECA\u65E5\u5230\u671F\u4EFB\u52A1","markdown.examples.filtered":"\u7B5B\u9009\u7ED3\u679C","markdown.examples.openTasks":"\u672A\u5B8C\u6210\u4EFB\u52A1","markdown.examples.overdueTasks":"\u903E\u671F\u4EFB\u52A1","markdown.examples.weekTasks":"\u672C\u5468\u5230\u671F\u4EFB\u52A1","plugin.todo.notification.reminder":"\u5F85\u529E\u63D0\u9192","plugin.todo.notification.reminderDesc":"\u5728\u63D0\u9192\u65F6\u95F4\u63D0\u793A\u5E26\u65E5\u671F\u7684\u5F85\u529E\uFF0C\u5373\u4F7F\u5173\u95ED\u6240\u6709\u7A97\u53E3\u4E5F\u4F1A\u89E6\u53D1\u3002","todo.action.edit":"\u7F16\u8F91","todo.action.openAttachment":"\u9644\u4EF6","todo.action.openInTodo":"\u5728\u5F85\u529E\u4E2D\u6253\u5F00","todo.action.openLink":"\u94FE\u63A5","todo.action.openNote":"\u6253\u5F00\u7B14\u8BB0","todo.action.showOnMap":"\u5728\u5730\u56FE\u4E0A\u663E\u793A","todo.activity":"\u6D3B\u52A8","todo.addAttachment":"\u6DFB\u52A0\u9644\u4EF6","todo.attachments":"\u9644\u4EF6","todo.breakdown.daily":"\u6309\u65E5","todo.breakdown.monthly":"\u6309\u6708","todo.breakdown.noDate":"\u65E0\u65E5\u671F","todo.breakdown.weekLabel":"\u7B2C {{count}} \u5468 \xB7 {{p0}}","todo.breakdown.weekly":"\u6309\u5468","todo.chip.all":"\u5168\u90E8","todo.chip.noGroup":"\u65E0\u5206\u7EC4","todo.command.editFields":"\u5F85\u529E\uFF1A\u7F16\u8F91\u4EFB\u52A1\u5B57\u6BB5","todo.command.get":"\u5F85\u529E\uFF1A\u83B7\u53D6\u4EFB\u52A1","todo.command.openTask":"\u5F85\u529E\uFF1A\u6253\u5F00\u4EFB\u52A1","todo.completed.show":"\u663E\u793A\u5DF2\u5B8C\u6210","todo.delete.message":"\u5C06\u88AB\u6C38\u4E45\u5220\u9664\u3002","todo.delete.title":"\u5220\u9664\u5F85\u529E\u4E8B\u9879\uFF1F","todo.details":"\u8BE6\u7EC6\u4FE1\u606F","todo.due.overdue":"\u903E\u671F","todo.due.today":"\u4ECA\u5929","todo.due.tomorrow":"\u660E\u5929","todo.due.yesterday":"\u6628\u5929","todo.edit.done":"\u5B8C\u6210","todo.edit.group":"\u5206\u7EC4","todo.edit.notes":"\u5907\u6CE8","todo.edit.schedule":"\u65E5\u7A0B","todo.edit.tags":"\u6807\u7B7E","todo.edit.title":"\u7F16\u8F91\u5F85\u529E\u4E8B\u9879","todo.error.saveDraft":"\u65E0\u6CD5\u4FDD\u5B58\u4EFB\u52A1\u3002\u60A8\u7684\u8349\u7A3F\u5DF2\u4FDD\u7559\uFF1B\u8BF7\u7F16\u8F91\u540E\u91CD\u8BD5\u3002","todo.fab.newTodo":"\u65B0\u5EFA\u5F85\u529E","todo.fab.newTodoIn":"\u65B0\u5EFA\u5F85\u529E\u4E8E\u2026","todo.fewerFiles":"\u6536\u8D77","todo.field.actualMinutes":"\u5DF2\u8BB0\u5F55\u5206\u949F\u6570","todo.field.attachments":"\u9644\u4EF6","todo.field.color":"\u989C\u8272","todo.field.completed":"\u5DF2\u5B8C\u6210","todo.field.createdAt":"\u5DF2\u521B\u5EFA","todo.field.dueDate":"\u622A\u6B62\u65E5\u671F","todo.field.endDate":"\u7ED3\u675F\u65E5\u671F","todo.field.endTime":"\u7ED3\u675F\u65F6\u95F4","todo.field.estimatedMinutes":"\u9884\u8BA1\u5206\u949F\u6570","todo.field.filePath":"\u94FE\u63A5\u7684\u6587\u4EF6","todo.field.flagged":"\u5DF2\u6807\u8BB0","todo.field.group":"\u5206\u7EC4","todo.field.history":"\u65F6\u95F4\u8BB0\u5F55","todo.field.id":"\u4EFB\u52A1\u6807\u8BC6","todo.field.location":"\u5730\u70B9","todo.field.note":"\u5907\u6CE8","todo.field.priority":"\u4F18\u5148\u4E8B\u9879","todo.field.remindAt":"\u63D0\u9192","todo.field.reminderFiredAt":"\u63D0\u9192\u5DF2\u53D1\u9001","todo.field.startTime":"\u5F00\u59CB\u65F6\u95F4","todo.field.status":"\u72B6\u6001","todo.field.statusHistory":"\u72B6\u6001\u5386\u53F2\u8BB0\u5F55","todo.field.tags":"\u6807\u7B7E","todo.field.title":"\u6807\u9898","todo.field.updatedAt":"\u5DF2\u66F4\u65B0","todo.field.urls":"\u94FE\u63A5","todo.fileKind.audio":"\u97F3\u9891","todo.fileKind.code":"\u6E90\u4EE3\u7801\u6587\u4EF6","todo.fileKind.csv":"\u7535\u5B50\u8868\u683C","todo.fileKind.file":"\u6587\u4EF6","todo.fileKind.generic":"{{p0}} \u6587\u4EF6","todo.fileKind.image":"\u56FE\u7247","todo.fileKind.json":"JSON \u6587\u4EF6","todo.fileKind.model3d":"3D \u6A21\u578B","todo.fileKind.pdf":"PDF \u6587\u6863","todo.fileKind.powerpoint":"\u6F14\u793A\u6587\u7A3F","todo.fileKind.text":"\u6587\u672C\u6587\u6863","todo.fileKind.video":"\u89C6\u9891","todo.fileKind.word":"Word \u6587\u6863","todo.filters":"\u7B5B\u9009","todo.filters.sort":"\u6392\u5E8F\u65B9\u5F0F","todo.filters.statuses":"\u72B6\u6001","todo.flag":"\u6807\u8BB0","todo.flagged":"\u5DF2\u6807\u8BB0","todo.group.add":"\u6DFB\u52A0","todo.group.cancel":"\u53D6\u6D88","todo.group.manage":"\u7BA1\u7406\u5206\u7EC4","todo.linkedFile":"\u94FE\u63A5\u7684\u6587\u4EF6","todo.location":"\u5730\u70B9","todo.locationPlaceholder":"\u641C\u7D22\u5730\u70B9\u2026","todo.menu.moveGroup":"\u79FB\u81F3\u5206\u7EC4","todo.menu.reschedule":"\u91CD\u65B0\u5B89\u6392","todo.moreFiles":"+{{p0}} \u4E2A","todo.newTodoIn":"\u5728 {{p0}} \u4E2D\u65B0\u5EFA\u5F85\u529E","todo.openInCalendar":"\u5728\u65E5\u5386\u4E2D\u663E\u793A {{p0}}","todo.openLocation":"\u5728\u5730\u56FE\u4E0A\u663E\u793A","todo.openLocationOf":"\u5728\u5730\u56FE\u4E0A\u663E\u793A {{p0}}","todo.priority.high":"\u9AD8","todo.priority.highMeta":"\u9AD8\u4F18\u5148\u7EA7","todo.priority.low":"\u4F4E","todo.priority.lowMeta":"\u4F4E\u4F18\u5148\u7EA7","todo.priority.medium":"\u4E2D","todo.priority.mediumMeta":"\u4E2D\u4F18\u5148\u7EA7","todo.priority.none":"\u65E0","todo.priority.noneMeta":"\u65E0\u4F18\u5148\u7EA7","todo.reminderSet":"\u5DF2\u8BBE\u7F6E\u63D0\u9192","todo.removeAttachment":"\u79FB\u9664\u9644\u4EF6","todo.removeAttachmentOf":"\u79FB\u9664 {{p0}}","todo.removeLocation":"\u79FB\u9664\u5730\u70B9","todo.removeUrl":"\u79FB\u9664\u94FE\u63A5","todo.removeUrlOf":"\u79FB\u9664\u94FE\u63A5 {{p0}}","todo.section.someday":"\u67D0\u5929","todo.section.upcoming":"\u5373\u5C06\u5230\u6765","todo.settings.dateBreakdown":"\u65E5\u671F\u5206\u7EC4","todo.settings.dateBreakdownDesc":"\u6309\u6708\u3001\u65E5\u5386\u5468\u6216\u65E5\u671F\u6574\u7406\u7A84\u7248\u5F85\u529E\u9762\u677F\u3002","todo.settings.display":"\u663E\u793A","todo.settings.smartListReorder":"\u91CD\u65B0\u6392\u5E8F\u667A\u80FD\u5217\u8868","todo.settings.smartLists":"\u667A\u80FD\u5217\u8868","todo.settings.smartListsDesc":"\u62D6\u52A8\u4EE5\u91CD\u65B0\u6392\u5E8F\uFF0C\u9009\u62E9\u989C\u8272\uFF0C\u5E76\u5173\u95ED\u4E0D\u4F7F\u7528\u7684\u5217\u8868\u3002","todo.settings.statusAdd":"\u6DFB\u52A0\u72B6\u6001","todo.settings.statusColor":"{{p0}} \u7684\u989C\u8272","todo.settings.statusLocked":"\u5DF2\u9501\u5B9A\u72B6\u6001","todo.settings.statusReorder":"\u91CD\u65B0\u6392\u5E8F\u72B6\u6001","todo.settings.statusShow":"\u663E\u793A {{p0}}","todo.settings.statuses":"\u72B6\u6001","todo.settings.statusesDesc":"\u5F85\u529E\u548C\u5DF2\u5B8C\u6210\u59CB\u7EC8\u53EF\u7528\u3002\u62D6\u52A8\u5176\u4ED6\u72B6\u6001\u4EE5\u91CD\u65B0\u6392\u5E8F\uFF0C\u6216\u5C06\u5176\u5173\u95ED\u3002","todo.sort.created":"\u5DF2\u521B\u5EFA","todo.sort.due":"\u5230\u671F\u7684","todo.sort.name":"\u59D3\u540D","todo.sort.priority":"\u4F18\u5148\u4E8B\u9879","todo.sort.updated":"\u5DF2\u66F4\u65B0","todo.status.canceled":"\u5DF2\u53D6\u6D88","todo.status.completed":"\u5DF2\u5B8C\u6210","todo.status.deferred":"\u5DF2\u63A8\u8FDF","todo.status.delegated":"\u5DF2\u59D4\u6D3E","todo.status.inProgress":"\u8FDB\u884C\u4E2D","todo.status.onHold":"\u6682\u7F13","todo.status.todo":"\u5F85\u529E","todo.status.waiting":"\u7B49\u5F85\u4E2D","todo.swipe.date":"\u65E5\u671F\u548C\u65F6\u95F4","todo.swipe.delete":"\u5220\u9664","todo.swipe.flag":"\u6807\u8BB0","todo.swipe.thisWeekend":"\u672C\u5468\u672B","todo.swipe.tomorrow":"\u660E\u5929","todo.swipe.unflag":"\u53D6\u6D88\u6807\u8BB0","todo.undo.add":"\u6DFB\u52A0\u5F85\u529E\u4E8B\u9879\u201C{{title}}\u201D","todo.undo.delete":"\u5220\u9664\u5F85\u529E\u4E8B\u9879\u201C{{title}}\u201D","todo.undo.edit":"\u7F16\u8F91\u5F85\u529E\u4E8B\u9879\u201C{{title}}\u201D","todo.url":"\u7F51\u5740","todo.urlPlaceholder":"https://\u2026","todo.view.all":"\u5168\u90E8","todo.view.completed":"\u5DF2\u5B8C\u6210","todo.view.flagged":"\u5DF2\u6807\u8BB0","todo.view.myLists":"\u5206\u7EC4","todo.view.expandGroup":"\u663E\u793A {{p0}} \u7684\u5B50\u5206\u7EC4","todo.view.collapseGroup":"\u9690\u85CF {{p0}} \u7684\u5B50\u5206\u7EC4","todo.view.expandAllGroups":"\u5C55\u5F00\u6240\u6709\u5206\u7EC4","todo.view.collapseAllGroups":"\u6298\u53E0\u6240\u6709\u5206\u7EC4","todo.view.scheduled":"\u5DF2\u8BA1\u5212","todo.view.selectedGroups":"{{count}} \u4E2A\u5206\u7EC4","todo.view.today":"\u4ECA\u5929","todo.compose.addTags":"\u6DFB\u52A0\u6807\u7B7E","todo.compose.addDate":"\u6DFB\u52A0\u65E5\u671F","todo.compose.time":"\u65F6\u95F4","todo.compose.removeTag":"\u79FB\u9664\u6807\u7B7E {{tag}}","workflow.delivery.title":"\u5DE5\u4F5C\u6D41\u4E8B\u4EF6\u4E0D\u53EF\u7528","workflow.delivery.message":"\u66F4\u6539\u5DF2\u4FDD\u5B58\uFF0C\u53EF\u4EE5\u64A4\u9500\u3002\u65E0\u6CD5\u4F20\u9012\u5DE5\u4F5C\u6D41\u89E6\u53D1\u4E8B\u4EF6\uFF0C\u56E0\u6B64\u81EA\u52A8\u64CD\u4F5C\u53EF\u80FD\u5C1A\u672A\u8FD0\u884C\u3002","workflow.delivery.close":"\u5173\u95ED","reminders.title":"\u63D0\u9192","reminders.default":"\u63D2\u4EF6\u9ED8\u8BA4\u503C","reminders.off":"\u5173\u95ED","reminders.custom":"\u81EA\u5B9A\u4E49","reminders.time":"\u63D0\u9192\u65F6\u95F4","notification.open":"\u6253\u5F00","notification.complete":"\u6807\u8BB0\u5B8C\u6210","notification.snooze":"\u7A0D\u540E\u63D0\u9192","notification.minutes":"{{count}} \u5206\u949F","notification.reminder":"\u65E5\u7A0B\u63D0\u9192","bookmark.view":"\u4EFB\u52A1\u4E0E\u7B5B\u9009","bookmark.item":"\u6240\u9009\u9879\u76EE","auto.20202e09f4e0":"Task completed. Uses committed owner data and authenticated causation.","auto.411ea6e526e9":"Smart lists","auto.41574d6657d9":"Reminder offsets in minutes","auto.4a1a01bd2416":"Task sort","auto.4bed336194a9":"Output","auto.4ce8cd62cc16":"Sidebar task presentation","auto.4cef5a0909e0":"Status filter","auto.50b8668b08e8":"Collapsed task groups","auto.5181762f1182":"Update task. Uses committed owner data and authenticated causation.","auto.5faa59d4bc37":"Result","auto.61b1d6d25f39":"Create task. Uses committed owner data and authenticated causation.","auto.6cc253809c2c":"List tasks","auto.765923ca8842":"Scheduled date grouping","auto.786f4e1893c2":"Delete a local task only if its reviewed modification timestamp still matches. Reuses the owning backend and its reviewed revision checks.","auto.7d5a8fd14322":"Owner-managed runtime state; change it through the owning domain operation.","auto.868f6060f001":"Task updated. Uses committed owner data and authenticated causation.","auto.8db340a4c47c":"Task statuses","auto.922ab0bc03db":"Show completed tasks","auto.9df0e9dafd9b":"Get task","auto.a760f6b812c8":"Get task. Uses committed owner data and authenticated causation.","auto.af20ec58720a":"Complete task","auto.afa852bced4d":"Selected task view","auto.b568d47f2e24":"Input","auto.bb5c306dd985":"Task created. Uses committed owner data and authenticated causation.","auto.cb5e5cd36c6e":"Task search text","auto.de64ae0d4886":"Update task","auto.f0050e6494ed":"List tasks. Uses committed owner data and authenticated causation.","auto.f1f1450ff80a":"Create task","auto.f3f8f99f026e":"Delete a local task only if its reviewed modification timestamp still matches","auto.f73559510ee1":"Complete task. Uses committed owner data and authenticated causation.","todo.table.title":"\u6807\u9898","todo.table.status":"\u72B6\u6001","todo.table.priority":"\u4F18\u5148\u7EA7","todo.table.due":"\u622A\u6B62","todo.table.group":"\u5206\u7EC4","todo.table.tags":"\u6807\u7B7E","todo.table.note":"\u5907\u6CE8","todo.table.location":"\u5730\u70B9","todo.table.taskCount":"{{count}} \u4E2A\u4EFB\u52A1","todo.table.oneTask":"1 \u4E2A\u4EFB\u52A1","todo.table.toggleColumns":"\u663E\u793A\u6216\u9690\u85CF\u5217","todo.table.filterPlaceholder":"\u7B5B\u9009\u4EFB\u52A1\u2026","todo.table.selectedCount":"\u5DF2\u9009 {{count}} \u9879","todo.table.complete":"\u5B8C\u6210","todo.table.deleteTitle":"\u5220\u9664 {{count}} \u4E2A\u4EFB\u52A1\uFF1F","todo.table.deleteMessage":"\u6240\u9009\u7684 {{count}} \u4E2A\u4EFB\u52A1\u5C06\u88AB\u6C38\u4E45\u5220\u9664\u3002","todo.table.rowsPerPage":"\u6BCF\u9875\u884C\u6570","todo.table.page":"\u7B2C {{page}} \u9875\uFF0C\u5171 {{pages}} \u9875","todo.table.firstPage":"\u8F6C\u5230\u7B2C\u4E00\u9875","todo.table.previousPage":"\u8F6C\u5230\u4E0A\u4E00\u9875","todo.table.nextPage":"\u8F6C\u5230\u4E0B\u4E00\u9875","todo.table.lastPage":"\u8F6C\u5230\u6700\u540E\u4E00\u9875","todo.table.empty":"\u65E0\u7ED3\u679C\u3002","todo.settings.section.lists":"\u5217\u8868\u548C\u72B6\u6001","todo.settings.section.groups":"\u5206\u7EC4","todo.settings.smartListColor":"{{p0}} \u7684\u989C\u8272","todo.settings.smartListShow":"\u663E\u793A {{p0}}","todo.settings.statusText":"{{p0}} \u7684\u6587\u5B57\u989C\u8272","todo.settings.textAuto":"\u81EA\u52A8","todo.settings.textWhite":"\u767D\u8272","todo.settings.textBlack":"\u9ED1\u8272","todo.settings.colStatus":"\u72B6\u6001","todo.settings.colColor":"\u989C\u8272","todo.settings.colText":"\u6587\u5B57","todo.settings.colShow":"\u663E\u793A","reminders.defaultTitle":"\u9ED8\u8BA4\u63D0\u9192","reminders.defaultDesc":"\u7528\u4E8E\u6709\u65F6\u95F4\u7684\u4EFB\u52A1\uFF0C\u9664\u975E\u4EFB\u52A1\u8BBE\u7F6E\u4E86\u81EA\u5DF1\u7684\u63D0\u9192\u3002","todo.filters.title":"\u7B5B\u9009","todo.view.week":"\u672C\u5468","todo.settings.colList":"\u5217\u8868","todo.settings.statusStrike":"\u4E3A {{p0}} \u6DFB\u52A0\u5220\u9664\u7EBF","todo.settings.colStrike":"\u5220\u9664\u7EBF","todo.table.reorderColumn":"\u91CD\u65B0\u6392\u5E8F {{p0}}","todo.filters.quickAll":"\u663E\u793A\u6240\u6709\u72B6\u6001","todo.filters.quickOpen":"\u4EC5\u663E\u793A\u672A\u5B8C\u6210\u7684\u72B6\u6001","todo.filters.quickDone":"\u4EC5\u663E\u793A\u5DF2\u5B8C\u6210\u548C\u5DF2\u53D6\u6D88","todo.table.resizeColumn":"\u8C03\u6574 {{p0}} \u5BBD\u5EA6\uFF08\u53CC\u51FB\u91CD\u7F6E\uFF09","todo.table.newRow":"\u65B0\u4EFB\u52A1 \u2014 \u8F93\u5165\u6216\u7C98\u8D34\u591A\u884C","todo.table.completedCount":"{{count}} \u5DF2\u5B8C\u6210","todo.table.editTitle":"\u7F16\u8F91 {{p0}} \u7684\u6807\u9898","todo.table.editCell":"\u7F16\u8F91{{p0}}","todo.compose.addPlace":"\u6DFB\u52A0\u5730\u70B9","todo.settings.statusNew":"\u65B0\u72B6\u6001\u540D\u79F0","todo.settings.statusNewPlaceholder":"\u65B0\u72B6\u6001","todo.settings.statusName":"\u72B6\u6001\u540D\u79F0","todo.settings.statusDone":"{{p0}} \u89C6\u4E3A\u5DF2\u5B8C\u6210","todo.settings.statusDelete":"\u5220\u9664 {{p0}}","todo.settings.statusDeleteTitle":"\u5220\u9664\u72B6\u6001\u201C{{p0}}\u201D\uFF1F","todo.settings.statusDeleteMoves":"\u5904\u4E8E\u6B64\u72B6\u6001\u7684 {{count}} \u4E2A\u4EFB\u52A1\u5C06\u6539\u4E3A {{p0}}\u3002","todo.settings.statusDeleteUnused":"\u6CA1\u6709\u4EFB\u52A1\u4F7F\u7528\u6B64\u72B6\u6001\u3002","todo.settings.localGroups":"\u4EC5\u9650\u5F85\u529E\u4E8B\u9879\u7684\u5206\u7EC4","todo.settings.localGroupsDesc":"\u4EC5\u5C5E\u4E8E\u5F85\u529E\u4E8B\u9879\uFF1A\u5728\u6B64\u521B\u5EFA\u3001\u91CD\u547D\u540D\u3001\u7740\u8272\u548C\u6392\u5E8F\u3002","todo.settings.useSharedGroups":"\u5171\u4EAB\u5206\u7EC4","todo.settings.useSharedGroupsDesc":"\u65E5\u5386\u3001\u8054\u7CFB\u4EBA\u548C\u5DE5\u4F5C\u533A\u4E5F\u4F1A\u4F7F\u7528\u7684\u5206\u7EC4\u3002\u5728\u6B64\u5904\u7684\u66F4\u6539\u4F1A\u540C\u6B65\u5230\u6240\u6709\u5730\u65B9\u3002","todo.settings.useLocalGroups":"\u4EC5\u9650\u5F85\u529E\u4E8B\u9879\u7684\u5206\u7EC4","todo.settings.useLocalGroupsDesc":"\u4EC5\u5B58\u5728\u4E8E\u5F85\u529E\u4E8B\u9879\u4E2D\u7684\u5206\u7EC4\u3002\u5176\u4ED6\u63D2\u4EF6\u90FD\u770B\u4E0D\u5230\u5B83\u4EEC\u3002","todo.settings.localGroupName":"\u540D\u79F0","todo.settings.localGroupColor":"{{p0}} \u7684\u989C\u8272","todo.settings.localGroupDelete":"\u5220\u9664 {{p0}}","todo.settings.localGroupRemove":"\u79FB\u9664\u5206\u7EC4","todo.settings.localGroupRemoveBlocked":"\u4ECD\u6709 {{count}} \u4E2A\u4EFB\u52A1\u5728\u4F7F\u7528 \u2014 \u5C06\u5B83\u4EEC\u79FB\u5230\u5176\u4ED6\u5206\u7EC4\u540E\u624D\u80FD\u5220\u9664","todo.settings.localGroupNew":"\u65B0\u7684\u5F85\u529E\u5206\u7EC4","todo.settings.localGroupAdd":"\u6DFB\u52A0","todo.settings.localGroupsSetting":"\u72EC\u7ACB\u5F85\u529E\u5206\u7EC4","todo.settings.collapsedGroupsSetting":"\u4FA7\u8FB9\u680F\u4E2D\u6298\u53E0\u7684\u5206\u7EC4","todo.settings.groupOrderSetting":"\u4FA7\u8FB9\u680F\u5206\u7EC4\u7684\u987A\u5E8F","todo.settings.localGroupUsage":"{{count}} \u4E2A\u4EFB\u52A1\u4F7F\u7528\u6B64\u5206\u7EC4","todo.settings.localGroupNewColor":"\u65B0\u5206\u7EC4\u7684\u989C\u8272","todo.settings.localGroupDuplicate":"\u5DF2\u5B58\u5728\u540C\u540D\u5206\u7EC4\u3002","todo.settings.localSubgroupAdd":"\u6DFB\u52A0\u5B50\u5206\u7EC4","todo.settings.localSubgroupAddTo":"\u4E3A {{p0}} \u6DFB\u52A0\u5B50\u5206\u7EC4","todo.settings.localSubgroupNew":"\u65B0\u5B50\u5206\u7EC4","todo.settings.localGroupRemoveSubgroups":"\u4ECD\u6709\u5B50\u5206\u7EC4 \u2014 \u8BF7\u5148\u79FB\u9664\u6216\u79FB\u52A8\u5B83\u4EEC","todo.location.searching":"\u6B63\u5728\u641C\u7D22\u2026","todo.location.noResults":"\u672A\u627E\u5230\u5730\u70B9\u3002\u6309\u56DE\u8F66\u4FDD\u7559\u6587\u672C\u3002","todo.location.failed":"\u5730\u70B9\u641C\u7D22\u4E0D\u53EF\u7528\u3002\u6309\u56DE\u8F66\u4FDD\u7559\u6587\u672C\u3002","todo.sheet.notesPlaceholder":"\u5907\u6CE8","todo.sheet.date":"\u65E5\u671F","todo.sheet.place":"\u5730\u70B9","todo.sheet.attachment":"\u9644\u4EF6","todo.sheet.link":"\u94FE\u63A5","todo.sheet.unlinkFile":"\u53D6\u6D88\u5173\u8054\u6587\u4EF6","todo.file.searchAttachment":"\u67E5\u627E\u8981\u9644\u52A0\u7684\u6587\u4EF6","todo.file.searchLinked":"\u67E5\u627E\u6B64\u4EFB\u52A1\u6240\u5C5E\u7684\u6587\u4EF6","todo.file.noResults":"\u6CA1\u6709\u5339\u914D\u7684\u6587\u4EF6\u3002","todo.settings.statusIcon":"\u72B6\u6001\u56FE\u6807","todo.settings.statusIconOf":"{{p0}} \u7684\u56FE\u6807","todo.settings.statusIconHint":"\u518D\u6B21\u70B9\u51FB\u6240\u9009\u56FE\u6807\u5373\u53EF\u6062\u590D\u8BE5\u72B6\u6001\u81EA\u5E26\u7684\u56FE\u6807\u3002\u5C06 SVG \u6587\u4EF6\u6DFB\u52A0\u5230 {{p0}}\uFF1B\u6587\u4EF6\u540D\u5373\u56FE\u6807\u540D\u79F0\u3002","todo.settings.statusesDescAll":"\u201C\u5F85\u529E\u201D\u548C\u201C\u5DF2\u5B8C\u6210\u201D\u59CB\u7EC8\u6392\u5728\u6700\u524D\uFF0C\u4FDD\u7559\u5404\u81EA\u7684\u56FE\u6807\uFF0C\u4E14\u65E0\u6CD5\u5220\u9664\u3002\u6BCF\u4E2A\u72B6\u6001\u90FD\u53EF\u4EE5\u91CD\u547D\u540D\u548C\u66F4\u6539\u989C\u8272\uFF1B\u5176\u4ED6\u72B6\u6001\u8FD8\u53EF\u4EE5\u8BBE\u7F6E\u56FE\u6807\u3001\u6807\u8BB0\u4E3A\u5B8C\u6210\u3001\u91CD\u65B0\u6392\u5E8F\u3001\u5173\u95ED\u6216\u5220\u9664\u3002","todo.settings.colIcon":"\u56FE\u6807","todo.settings.colDone":"\u89C6\u4E3A\u5DF2\u5B8C\u6210","todo.settings.statusRestore":"\u6062\u590D {{count}} \u4E2A\u5DF2\u5220\u9664\u7684\u5185\u7F6E\u72B6\u6001","reminders.timeBefore":"\u63D0\u524D\u65F6\u95F4 (hh:mm)","reminders.timeBeforeDesc":"\u4EFB\u52A1\u5F00\u59CB\u524D\u591A\u4E45\uFF0C\u4F8B\u5982 00:10 \u6216 01:30\u3002","reminders.timeInvalid":"\u8BF7\u8F93\u5165\u5982 00:10 \u7684\u5C0F\u65F6\u548C\u5206\u949F\uFF08\u5206\u949F 00\u201359\uFF0C\u6700\u591A 168:00\uFF09\u3002","todo.info.todayTodo":"\u4ECA\u5929\u5F85\u529E","todo.info.todayCompleted":"\u4ECA\u5929\u5DF2\u5B8C\u6210","todo.info.weekTodo":"\u672C\u5468\u5F85\u529E","todo.info.weekCompleted":"\u672C\u5468\u5DF2\u5B8C\u6210","todo.info.allTodo":"\u5168\u90E8\u5F85\u529E","todo.info.allCompleted":"\u5168\u90E8\u5DF2\u5B8C\u6210","todo.task.tab":"\u4EFB\u52A1","todo.task.empty":"\u5728\u8868\u683C\u4E2D\u9009\u62E9\u4E00\u4E2A\u4EFB\u52A1\u5373\u53EF\u5728\u6B64\u67E5\u770B\u3002","todo.task.mapCredit":"\xA9 OpenStreetMap \u8D21\u732E\u8005","todo.task.mapOf":"{{p0}} \u7684\u5730\u56FE","todo.task.zoomIn":"\u653E\u5927","todo.task.zoomOut":"\u7F29\u5C0F","todo.schedule.end":"\u7ED3\u675F","todo.schedule.sameDay":"\u540C\u4E00\u5929","todo.schedule.start":"\u5F00\u59CB","todo.sources.title":"\u63D2\u4EF6","todo.sources.empty":"\u6CA1\u6709\u63D2\u4EF6\u5728\u5F85\u529E\u4E2D\u5217\u51FA\u6761\u76EE\u3002","todo.sources.show":"\u663E\u793A {{p0}}","todo.sources.hide":"\u9690\u85CF {{p0}}","todo.sources.from":"\u6765\u81EA {{p0}}","todo.sources.open":"\u5728 {{p0}} \u4E2D\u6253\u5F00","todo.settings.hiddenItemSourcesSetting":"\u5217\u8868\u4E2D\u9690\u85CF\u7684\u63D2\u4EF6","todo.view.collapseSection":"\u6298\u53E0{{p0}}","todo.view.expandSection":"\u5C55\u5F00{{p0}}","todo.sources.selected":"{{count}} \u4E2A\u63D2\u4EF6","todo.settings.groupsSectionCollapsedSetting":"\u5206\u7EC4\u533A\u57DF\u5DF2\u6298\u53E0","todo.settings.pluginsSectionCollapsedSetting":"\u63D2\u4EF6\u533A\u57DF\u5DF2\u6298\u53E0","todo.sources.only":"\u4EC5 {{p0}}","todo.sources.openInCalendar":"\u5728\u65E5\u5386\u4E2D\u6253\u5F00","todo.settings.section.plugins":"\u63D2\u4EF6","todo.plugins.description":"\u9009\u62E9\u54EA\u4E9B\u63D2\u4EF6\u6761\u76EE\u663E\u793A\u5728\u5F85\u529E\u4E2D\u3002\u8FD9\u4E9B\u6765\u6E90\u4F1A\u5728\u4F60\u7684\u4EFB\u52A1\u65C1\u6DFB\u52A0\u6765\u81EA\u5176\u4ED6\u63D2\u4EF6\u7684\u5E26\u65E5\u671F\u6761\u76EE\u3002","todo.plugins.empty":"\u6CA1\u6709\u63D2\u4EF6\u5728\u5F85\u529E\u4E2D\u5217\u51FA\u6761\u76EE\u3002","todo.plugins.version":"\u7248\u672C\uFF1A","todo.plugins.by":"\u4F5C\u8005","todo.plugins.enable":"\u5728\u5F85\u529E\u4E2D\u663E\u793A {{p0}}","todo.plugins.disable":"\u5728\u5F85\u529E\u4E2D\u9690\u85CF {{p0}}","todo.plugins.configure":"\u914D\u7F6E {{p0}}"};var rc={en:Jl,de:Ql,es:ec,fr:tc,"zh-CN":oc};function ca(e,t){return(rc.en[e]??e).replace(/\{\{([^}]+)\}\}/g,(n,i)=>String(t?.[i]??""))}var nc=ca,sc=ca;function ic(e){e.ui.registerCatalogs(rc),sc=(t,r)=>{let n=e.ui.t(t,r);return n===t?ca(t,r):n}}function d(e,t){return sc(e,t)}var ac={open:"todo.status.todo",inprogress:"todo.status.inProgress",waiting:"todo.status.waiting",onhold:"todo.status.onHold",delegated:"todo.status.delegated",deferred:"todo.status.deferred",completed:"todo.status.completed",canceled:"todo.status.canceled"},Dg={normal:"todo.priority.none",low:"todo.priority.low",medium:"todo.priority.medium",high:"todo.priority.high"},Ag={normal:"todo.priority.noneMeta",low:"todo.priority.lowMeta",medium:"todo.priority.mediumMeta",high:"todo.priority.highMeta"},dc=()=>{};function lc(e){dc=e}function cc(e){let t=ac[e];return t?d(t):e}function ut(e,t=""){if(e===null||e==="open")return d("todo.status.todo");let r=dc(e);if(r)return r;let n=ac[e];return n?d(n):t||e}function Fe(e){return d(Dg[e])}function uc(e){return d(Ag[e])}function Ig(e){if(typeof e!="string"||!Dn(e))return!1;let t=Ar(e);if(!t)return!1;let r=Fi();return r.colors.some(n=>n.id===t)||r.archived.some(n=>n.id===t)}function qn(e){let t=e&&typeof e=="object"?e:{},r=Ln(t.custom),n=new Set(r.map(E=>E.id)),i=Array.isArray(t.active)?t.active:ho,s=[];for(let E of i)typeof E!="string"||!(Wi.has(E)||n.has(E))||s.includes(E)||s.push(E);let a=[...Ho,...r.map(E=>E.id)],l=E=>E&&typeof E=="object"?E:{},p=l(t.colors),c=Object.fromEntries(a.map(E=>{let P=Vo.get(E)?.color??Pn;return[E,Ig(p[E])?p[E]:P]})),u=l(t.textColors),m=Object.fromEntries(a.map(E=>[E,Bi.includes(u[E])?u[E]:"auto"])),b=l(t.strikethrough),w=Object.fromEntries(a.map(E=>[E,typeof b[E]=="boolean"?b[E]:vl.includes(E)||r.some(P=>P.id===E&&P.done)])),y="text",x=(E,P)=>typeof E=="string"?E.replace(/[\u0000-\u001f]/g," ").trim().slice(0,P):"",k=(Array.isArray(t.removed)?t.removed:[]).filter(E=>typeof E=="string"&&Wi.has(E)),I=Object.fromEntries(a.map(E=>[E,x(l(t.labels)[E],Bo)]).filter(([,E])=>E)),z=Object.fromEntries(a.filter(E=>E!=="open"&&E!=="completed").map(E=>[E,x(l(t.icons)[E],80)]).filter(([,E])=>E&&/^[^/\\]+$/.test(E))),A=Object.fromEntries(ho.map(E=>[E,l(t.done)[E]]).filter(([E,P])=>typeof P=="boolean"&&P!==Vo.get(E)?.done));return{active:s.filter(E=>!k.includes(E)),custom:r,colors:c,textColors:m,strikethrough:w,style:y,labels:I,icons:z,done:A,removed:[...new Set(k)]}}var Ur=null;function Ne(){let e=h?.settings.get()[Nn],t=Fi();if(Ur&&Ur.raw===e&&Ur.palette===t)return Ur.value;let r=qn(e);return Ur={raw:e,palette:t,value:r},r}function pc(e){h.settings.set(Nn,qn(e))}lc(e=>{let t=Ne();return t.labels[e]??t.custom.find(r=>r.id===e)?.label});function ko(e=Ne()){return[...Ho,...e.custom.map(t=>t.id)]}function to(e,t=Ne()){return Yi(e,t)}function Ce(e,t){return xl(e,t??Ne())}function Ng(e){return`todo-st-${e}`}function Pg(e,t=Ne()){let r=t.textColors[e];return r==="white"?"#ffffff":r==="black"?"#000000":Vt(t.colors[e]??Pn)}function Ee(e,t=Ne()){let r=e&&dt(e)?t.custom.find(i=>i.id===e):void 0;if(r)return{id:r.id,labelKey:"",label:r.label,color:t.colors[r.id]??Pn,done:r.done,cls:Ng(r.id),locked:!1,custom:!0};let n=e&&Vo.get(e)||Hi[0];return{...n,label:t.labels[n.id]??ut(n.id),done:t.done[n.id]??n.done,color:t.colors[n.id],custom:!1}}function Wn(e=Ne()){return[Ee("open",e),Ee("completed",e),...e.active.map(t=>Ee(t,e))]}function Eo(){return Wn().map(e=>e.id)}function mc(e){return e==="open"||e==="completed"||Ne().active.includes(e)}function It(){let[e,t]=o.useState(()=>Wn());return o.useEffect(()=>h.settings.subscribe(()=>t(Wn())),[]),e}function Yn(e,t=Eo()){if(e==="all")return"all";let r=typeof e=="string"?[e]:Array.isArray(e)?e:[],n=t.filter(i=>r.includes(i));return n.length?n:"all"}function fc(e,t){return t==="all"||t.includes(Te(e))}function Nt(){return Wn().map(e=>({status:e.id==="open"?null:e.id,labelKey:e.labelKey,label:e.label,cls:e.cls,color:Me(e.color)}))}function Lg(){let e=Ne();return ko(e).map(t=>{let r=Ee(t,e),n=Me(r.color),i=Pg(t,e),s=e.strikethrough[t]?`.todo-row[data-status="${t}"] h4 .todo-title-md,.todo-table-row[data-status="${t}"] .todo-table-title-text{text-decoration:line-through}`:"";return`.${r.cls}{color:${n}}.todo-detail-field[data-status="${t}"] .select-field-value{color:${n}}.todo-status-pill[data-status="${t}"]{background:${n};color:${i}}`+s}).join("")}function gc(){let[e,t]=o.useState(()=>Ne().style);return o.useEffect(()=>h.settings.subscribe(()=>t(Ne().style)),[]),e}function hc(){let e="notes-todo-status-palette",t=document.getElementById(e);t||(t=document.createElement("style"),t.id=e,document.head.appendChild(t)),t.dataset.todoStatusPalette="true";let r=()=>{t.textContent=Lg()};r();let n=h.settings.subscribe(r);return()=>{n(),document.getElementById(e)===t&&t.remove()}}var Og=200,ua=new WeakMap;function Mg(e){let t=ua.get(e);if(t)return t;let r={dirty:new Set,full:!0},n=Fn.map(i=>e.api.data.dataset(i).subscribe(s=>{if(r.full)return;let a=Tl(s,i);if(!a){r.full=!0,r.dirty.clear();return}for(let l of a)r.dirty.add(l);r.dirty.size>Og&&(r.full=!0,r.dirty.clear())}));return e.onDispose(()=>{n.forEach(i=>i()),ua.delete(e)}),ua.set(e,r),t=r,t}var Xn=new WeakMap;function _g(e){let t=Xn.get(e);if(!t){let r=e.api.backend.call("records.completionReady").then(n=>n===!0,()=>!1);r.then(n=>{!n&&Xn.get(e)===r&&Xn.delete(e)}),Xn.set(e,r),t=r}return t}async function bc(e,t,r){let n=[],i=new Map,s=Je(e.api.getState().groups);for(let p=0;p<(r?.length??1);p+=100){let{tasks:c,relations:u}=await Qi(e,!1,r?.slice(p,p+100));for(let m of c)typeof m.completedAt=="string"&&m.completedAt&&i.set(String(m.id),m.completedAt);n.push(...qt(c,u,s))}let a=t?[]:n.filter(p=>!i.has(p.id)).map(p=>p.id),l=a.length?await Zl(e.api,a,e.assertActive,()=>ko()):new Map;return n.map(p=>{let c=i.get(p.id);return{...p,historyLoaded:!1,completionSummary:c?{changedAt:c}:l.get(p.id)??null}})}function et(e=ye()){try{e.assertActive()}catch(t){return Promise.reject(t)}return _g(e).then(t=>Gg(e,t))}function Gg(e,t){let r=Mg(e);return Mr(e,"list",Fn,"",async()=>{let n=JSON.stringify(Je(e.api.getState().groups));if(r.full||!r.value||r.groups!==n){r.full=!1,r.dirty.clear();try{r.value=await bc(e,t),r.groups=n}catch(c){throw r.full=!0,c}return r.value}if(!r.dirty.size)return r.value;let i=[...r.dirty];r.dirty.clear();let s;try{s=await bc(e,t,i)}catch(c){for(let u of i)r.dirty.add(u);throw c}let a=new Map(s.map(c=>[c.id,c])),l=new Set(i),p=[];for(let c of r.value)if(!l.has(c.id))p.push(c);else{let u=a.get(c.id);u&&(p.push(u),a.delete(c.id))}return p.push(...a.values()),r.value=p,p})}var pa="localGroups",Kr=200,er=60,Qo=(e,t)=>typeof e=="string"?e.replace(/[\u0000-\u001f]/g," ").trim().slice(0,t):"";function ma(){return`local-${crypto.randomUUID().replace(/-/g,"").slice(0,12)}`}function fa(e,t=[]){if(!Array.isArray(e))return[];let r=new Set(t.flatMap(s=>[s.name,...s.aliases??[]]).map(ee)),n=new Set,i=[];for(let s of e){if(!s||typeof s!="object")continue;let a=s,l=Qo(a.id,64),p=Qo(a.name,er),c=Qo(a.color,64);if(!/^local-[a-z0-9]{1,32}$/.test(l)||n.has(l)||!p||r.has(ee(p))||!c)continue;let u=Array.isArray(a.aliases)?[...new Set(a.aliases.map(b=>Qo(b,er)).filter(b=>b&&ee(b)!==ee(p)&&!r.has(ee(b))))].slice(0,20):[];n.add(l),r.add(ee(p)),u.forEach(b=>r.add(ee(b)));let m=Qo(a.parent,64);if(i.push({id:l,name:p,color:c,...u.length?{aliases:u}:{},.../^local-[a-z0-9]{1,32}$/.test(m)?{parent:m}:{}}),i.length>=Kr)break}return $o(i)}function yc(e,t){let r=Qo(t,er);if(!r||r===e.name)return e;let n=[...new Set([...e.aliases??[],e.name])].filter(i=>ee(i)!==ee(r));return{...e,name:r,...n.length?{aliases:n}:{}}}function ga(e,t){return[...e,...t.map(r=>({id:r.id,name:r.name,color:r.color,...r.aliases?{aliases:r.aliases}:{},...r.parent?{parent:r.parent}:{}}))]}var xa="useSharedGroups",Ta="useLocalGroups";function ba(){let e=h?.settings.get()??{};return{shared:e[xa]!==!1,local:e[Ta]!==!1}}function Zn(){return Je(h?.getState().groups)}var xc=()=>fa(h?.settings.get()[pa],Zn()),Sa=null,ya=new Set;function wc(e){Sa=e,$r();for(let t of[...ya])t()}function tr(){return Sa?.groups??xc()}async function ka(e){let t={groups:fa(e,Zn())};wc(t);let r=()=>{Sa===t&&wc(null)};try{await h.settings.set(pa,t.groups)}catch(a){throw r(),a}if(JSON.stringify(xc())===JSON.stringify(t.groups)){r();return}let n=()=>{i(),clearTimeout(s),r()},i=h.settings.subscribe(n),s=setTimeout(n,2e3)}var Tc="groupOrder";function Sc(e){let t=h?.settings.get()[Tc],r=Array.isArray(t)?t.filter(i=>typeof i=="string"):[];if(!r.length)return e;let n=new Map(r.map((i,s)=>[i,s]));return e.filter(i=>i.parent===void 0).map((i,s)=>({group:i,at:n.get(i.id)??r.length+s})).sort((i,s)=>i.at-s.at).flatMap(({group:i})=>[i,...e.filter(s=>s.parent===i.id)])}function Co(){return Sc(ga(Zn(),tr()))}function st(){let e=ba();return Sc(ga(e.shared?Zn():[],e.local?tr():[]))}Bl(Co);var vc;ql(()=>(h&&vc!==h&&(vc=h,h.subscribe($r),h.settings.subscribe($r)),h?Co():[]));function jr(e){let t=h.subscribe(e),r=h.settings.subscribe(e);return ya.add(e),()=>{t(),r(),ya.delete(e)}}function wt(){let[e,t]=o.useState(st);return o.useEffect(()=>jr(()=>t(st())),[]),e}function kc(){let[e,t]=o.useState(Co);return o.useEffect(()=>jr(()=>t(Co())),[]),e}function Ec(){let[e,t]=o.useState(ba);return o.useEffect(()=>h.settings.subscribe(()=>t(ba())),[]),e}function Cc(){let[e,t]=o.useState(tr);return o.useEffect(()=>jr(()=>t(tr())),[]),e}var wa="collapsedGroups";function ha(){let e=h?.settings.get()[wa];return Array.isArray(e)?e.filter(t=>typeof t=="string"):[]}function Dc(){let[e,t]=o.useState(ha);o.useEffect(()=>h.settings.subscribe(()=>t(i=>{let s=ha();return s.length===i.length&&s.every((a,l)=>a===i[l])?i:s})),[]);let r=o.useCallback(i=>{let s=ha(),a=s.includes(i)?s.filter(l=>l!==i):[...s,i];t(a),h.settings.set(wa,a)},[]),n=o.useCallback(i=>{t(i),h.settings.set(wa,i)},[]);return[o.useMemo(()=>new Set(e),[e]),r,n]}function Jn(e){let t=()=>h?.settings.get()[e]===!0,[r,n]=o.useState(t);o.useEffect(()=>h.settings.subscribe(()=>n(t())),[]);let i=o.useCallback(()=>{let s=!t();n(s),h.settings.set(e,s)},[]);return[r,i]}var va=e=>/^local-[a-z0-9]{1,32}$/.test(e);function Ac(e,t,r,n,i=!1){let s=st(),a=s.find(b=>b.id===e);if(!a)return null;let l=n>0||n===0&&a.parent!==void 0,p=i&&r==="after"?s.filter(b=>b.parent===t).at(-1):void 0,c=p?Uo(s,e,p.id,"after",!1):Uo(s,e,t,r,l);if(!c||c.parent===null||va(c.parent)===va(e))return c;let u=s.filter(b=>b.id!==e&&b.parent!==e);return{parent:null,before:u.slice(u.findIndex(b=>b.id===c.parent)+1).find(b=>b.parent===void 0)?.id??null}}async function Ea(e,t){let r=async a=>{va(e)?await ka(Ir(tr(),e,a)):await h.sharedState.mutateGroup({kind:"move",id:e,...a})};if(t.parent!==null){await r(t);return}let n=Co(),i=n.filter(a=>a.parent===void 0&&a.id!==e).map(a=>a.id),s=t.before===null?-1:i.indexOf(t.before);i.splice(s<0?i.length:s,0,e),await h.settings.set(Tc,i),n.find(a=>a.id===e)?.parent!==void 0&&await r({parent:null,before:null})}function Ic(){let e=ye(),t=!1,r=()=>{et(e).then(i=>{if(e.assertActive(),t)return;let s=new Set(tr().flatMap(a=>[a.name,...a.aliases??[]]).map(ee));e.api.workspace.reportGroupUsage(ji(i.map(a=>a.group).filter(a=>!a||!s.has(ee(a)))))}).catch(()=>{})};r();let n=Yt(r);return()=>{t=!0,n(),e.api.workspace.reportGroupUsage({})}}function Rg(e){let r=e.toLowerCase().match(/^(dd|mm|yyyy)([^a-z])(dd|mm|yyyy)([^a-z])(dd|mm|yyyy)$/);if(!r)return!1;let n=[r[1],r[3],r[5]];return n.includes("dd")&&n.includes("mm")&&n.includes("yyyy")}function zg(e){let t=e.toLowerCase();return Rg(t)?t:"yyyy-mm-dd"}function Nc(e,t){let r=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e.slice(0,10));if(!r)return e;let[,n,i,s]=r;return zg(t).replace("yyyy",n).replace("mm",i).replace("dd",s)}var Fg="ddd d mmm",$g=new Set(["d","dd","ddd","dddd","mmm","mmmm","yyyy"]);function Ug(e){let t=e.trim().toLowerCase().match(/[a-z]+/g);if(!t||t.some(a=>!$g.has(a)))return!1;let r=t.filter(a=>a==="d"||a==="dd"),n=t.filter(a=>a==="ddd"||a==="dddd"),i=t.filter(a=>a==="mmm"||a==="mmmm"),s=t.filter(a=>a==="yyyy");return r.length===1&&n.length<=1&&i.length===1&&s.length<=1&&new Set(t).size===t.length}function Kg(e){let t=e.trim().toLowerCase().replace(/\s+/g," ");return Ug(t)?t:Fg}var Vr=new Map;function jg(e,t,r){let n=`${r??""}:${t}`,i=Vr.get(n);return i||(i=new Intl.DateTimeFormat(r,t[0]==="d"?{weekday:t==="ddd"?"short":"long"}:{month:t==="mmm"?"short":"long"}),Vr.size>=64&&Vr.delete(Vr.keys().next().value),Vr.set(n,i)),i.format(e)}function Pc(e,t,r){let n=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e.slice(0,10));if(!n)return e;let[,i,s,a]=n,l=new Date(Number(i),Number(s)-1,Number(a),12);return Kg(t).replace(/dddd|ddd|dd|d|mmmm|mmm|yyyy/g,p=>p==="d"?String(Number(a)):p==="dd"?a:p==="yyyy"?i:jg(l,p,r))}var rr=new Intl.Collator(void 0,{sensitivity:"base"}),nr={high:3,medium:2,low:1,normal:0},Oc=/^\d{4}-\d{2}-\d{2}$/,Vg=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/,Bg=/^\d{2}:\d{2}$/,Hg=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/,Mc=(e,t)=>1+Number(e.slice(t,t+2))*100+Number(e.slice(t+3,t+5));function Qn(e){return Oc.test(e)?Number(e.slice(0,4))*1e4+Number(e.slice(5,7))*100+Number(e.slice(8,10)):NaN}function Wg(e){return e?Oc.test(e)?Qn(e)*1e4:Vg.test(e)?Qn(e.slice(0,10))*1e4+Mc(e,11):NaN:-1}function es(e){return Hg.test(e)?Date.parse(e):NaN}var Lc=new WeakMap;function _c(e){let t=Lc.get(e);if(t===void 0){let r=e.startTime?Bg.test(e.startTime)?Mc(e.startTime,0):NaN:0,n={due:Wg(e.dueDate||""),start:r,priority:nr[e.priority],flagged:e.flagged?1:0,completed:e.completed?1:0,created:es(e.createdAt),updated:es(e.updatedAt)};t=typeof e.title=="string"&&Object.values(n).every(Number.isFinite)?n:null,Lc.set(e,t)}return t}var ts=1024,qg=64,Yg=2e5,qe=[],vt=new Map,or=0;function Xg(){qe.forEach((e,t)=>{e.names.key=t*ts})}function Zg(e){let t=0,r=qe.length;for(;t<r;){let a=t+r>>>1,l=rr.compare(e,qe[a].title);if(l===0){vt.set(e,qe[a].names);return}l<0?r=a:t=a+1}let n=t>0?qe[t-1].names.key:null,i=t<qe.length?qe[t].names.key:null,s={key:n===null?i===null?0:i-ts:i===null?n+ts:(n+i)/2};qe.splice(t,0,{title:e,names:s}),vt.set(e,s),(n!==null&&s.key<=n||i!==null&&s.key>=i)&&Xg()}function Jg(e){let t=[...vt.keys(),...e].sort(rr.compare);qe=[],vt.clear(),or++;for(let r of t){let n=qe[qe.length-1];if(n&&rr.compare(n.title,r)===0)vt.set(r,n.names);else{let i={key:qe.length*ts};qe.push({title:r,names:i}),vt.set(r,i)}}}function Gc(e,t){vt.size>Yg&&Qg();let r=null;for(let n=0;n<t.length;n++){let i=t[n];if(i.namesEpoch===or)continue;let s=vt.get(e[n].title);s?(i.names=s,i.namesEpoch=or):(r??(r=new Set)).add(e[n].title)}if(r){if(r.size>qg)Jg(r);else for(let n of r)Zg(n);for(let n=0;n<t.length;n++){let i=t[n];i.namesEpoch!==or&&(i.names=vt.get(e[n].title),i.namesEpoch=or)}}}function Qg(){qe=[],vt.clear(),or++}var eh={name:0,priority:1,flagged:2,due:3,created:4,updated:5,sections:6,completion:7,stamp:8},zc=9,th=5,oh=32,rh=1e5,Fc="order",nh=["order_rows","order_run","order_output","order_sections","order_reset"],Ca=null;function Rc(e){Ca=e}async function sh(e){let t={},r=await e.wasm.instantiate(Fc,{env:t}),n=t.memory;if(!n)throw new Error("order module memory was not handed over");for(let s of nh)if(typeof r.exports[s]!="function")throw new Error(`order module lacks ${s}`);let i=r.exports;return(s,a,l,p,c)=>{let u=i.order_rows(s);if(a(new Float64Array(n.buffer,u,s*zc)),!i.order_run(s,l,p?1:0,c))return null;let m=i.order_output(),b=i.order_sections();return{order:new Uint32Array(n.buffer,m,s),sections:new Uint32Array(n.buffer,b,th)}}}function $c(e){let t=!1;return e.wasm?.list().some(r=>r.id===Fc)&&sh(e).then(r=>{t||Rc(r)},r=>console.warn("To-Do order kernel unavailable; sorting in TypeScript",r)),()=>{t=!0,Rc(null)}}function sr(e,t,r={}){let n=e.length;if(!Ca||n<oh||n>rh)return null;let i=t==="sections"?Qn(r.today??""):0;if(Number.isNaN(i))return null;let s=new Array(n),a=r.stamp;for(let c=0;c<n;c++){let u=_c(e[c]);if(!u)return null;if(s[c]=u,!a)continue;let m=a(e[c]);if(u.stampText!==m&&(u.stampText=m,u.stamp=es(m)),Number.isNaN(u.stamp))return null}Gc(e,s);let l=Ca(n,c=>{for(let u=0,m=0;u<n;u++,m+=zc){let b=s[u];c[m]=b.due,c[m+1]=b.start,c[m+2]=b.priority,c[m+3]=b.flagged,c[m+4]=b.completed,c[m+5]=b.created,c[m+6]=b.updated,c[m+7]=a?b.stamp:0,c[m+8]=b.names.key}},eh[t],r.descending===!0,i);if(!l)return null;let p=new Array(n);for(let c=0;c<n;c++)p[c]=e[l.order[c]];return{ordered:p,sections:[...l.sections]}}var tt=[{id:"normal",labelKey:"todo.priority.none",symbol:""},{id:"low",labelKey:"todo.priority.low",symbol:"!"},{id:"medium",labelKey:"todo.priority.medium",symbol:"!!"},{id:"high",labelKey:"todo.priority.high",symbol:"!!!"}],os={due:"todo.sort.due",priority:"todo.sort.priority",flagged:"todo.flagged",updated:"todo.sort.updated",created:"todo.sort.created",name:"todo.sort.name"};function Do(e,t){return rr.compare(e.title,t.title)}function Uc(e,t,r){if(r==="name")return Do(e,t);if(r==="priority"){let s=nr[t.priority]-nr[e.priority];return s!==0?s:Ao(e,t)}if(r==="flagged"){let s=+!!t.flagged-+!!e.flagged;return s!==0?s:Ao(e,t)}if(r==="due")return Kc(e,t);let n=r==="created"?"createdAt":"updatedAt",i=e[n].localeCompare(t[n]);return i!==0?i:Do(e,t)}function Kc(e,t,r=!1){let n=e.dueDate||"",i=t.dueDate||"";if(!n&&!i)return Ao(e,t);if(!n)return-1;if(!i)return 1;let s=r?i.localeCompare(n):n.localeCompare(i);return s!==0?s:Ao(e,t)}function Da(e,t){let r=nr[t.priority]-nr[e.priority];return r!==0?r:Do(e,t)}function Ao(e,t){let r=e.startTime||"",n=t.startTime||"";if(r&&n){let i=r.localeCompare(n);if(i!==0)return i}else{if(r)return-1;if(n)return 1}return Da(e,t)}function jc(e,t,r){let n=new Map(e.map(s=>[s,t(s)])),i=s=>s===void 0||s==="";return[...e].sort((s,a)=>{let l=n.get(s),p=n.get(a);if(i(l)!==i(p))return i(l)?1:-1;let c=0;return!i(l)&&!i(p)&&(c=typeof l=="number"&&typeof p=="number"?l-p:rr.compare(String(l),String(p))),c!==0?r==="asc"?c:-c:Do(s,a)})}function ir(e,t,r){let n=sr(e,t,{descending:r==="desc"});return n?n.ordered:t==="due"&&r==="desc"?[...e].sort((i,s)=>Kc(i,s,!0)):[...e].sort(r==="asc"?(i,s)=>Uc(i,s,t):(i,s)=>-Uc(i,s,t))}function De(e,t="dd-mm-yyyy"){return e?Nc(e,t):""}function ar(e,t){let r=De(e,t),n=e.slice(0,4);return r.replace(new RegExp(`[^0-9]?${n}[^0-9]?`),i=>i.length===n.length+2?i[0]:"")}function rs(e,t,r="ddd d mmm"){return Pc(e.slice(0,10),r,t)}function Ge(e,t,r,n,i="dd-mm-yyyy"){if(!e)return"";let s=e.slice(0,10);if(s===t)return r.today;let[a,l,p]=s.split("-").map(Number),[c,u,m]=t.split("-").map(Number);if(!a||!l||!p||!c||!u||!m)return De(e,i);let b=new Date(a,l-1,p),w=new Date(c,u-1,m),y=Math.round((b.getTime()-w.getTime())/864e5);return y===1?r.tomorrow:y===-1?r.yesterday:y>1&&y<7?b.toLocaleDateString(n,{weekday:"long"}):De(e,i)}var bT=new Date(2023,0,1,12);var ih={sunday:0,monday:1,tuesday:2,wednesday:3,thursday:4,friday:5,saturday:6};function Br(e){return ih[e??""]??1}function Vc(e){let t=new Date(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())),r=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-r);let n=new Date(Date.UTC(t.getUTCFullYear(),0,1));return Math.ceil(((t.getTime()-n.getTime())/864e5+1)/7)}function ah(e,t){return(e.getDay()-t+7)%7}function Bc(e,t){return new Date(e.getFullYear(),e.getMonth(),e.getDate()-ah(e,t))}function Io(e){let[t,r,n]=e.split("-").map(i=>parseInt(i,10));return new Date(t,(r||1)-1,n||1)}var dr=["overdue","today","upcoming","someday","completed"],Hc={overdue:"todo.due.overdue",today:"todo.due.today",upcoming:"todo.section.upcoming",someday:"todo.section.someday",completed:"todo.view.completed"},xt=(e=new Date)=>ae(e);function ns(e,t=xt()){let r={overdue:[],today:[],upcoming:[],someday:[],completed:[]},n=sr(e,"sections",{today:t});if(n){let s=0;return dr.forEach((a,l)=>{r[a]=n.ordered.slice(s,s+=n.sections[l])}),r}for(let s of e){if(s.completed){r.completed.push(s);continue}let a=s.dueDate?.slice(0,10)??"";a?a<t?r.overdue.push(s):a===t?r.today.push(s):r.upcoming.push(s):r.someday.push(s)}let i=(s,a)=>s.dueDate.localeCompare(a.dueDate)||Ao(s,a);return r.overdue.sort(i),r.upcoming.sort(i),r.today.sort(Ao),r.someday.sort(Da),r.completed.sort((s,a)=>a.updatedAt.localeCompare(s.updatedAt)||Do(s,a)),r}function Aa(e){if(Hn(e))return e.completionSummary?.changedAt||e.updatedAt||e.createdAt;let t=e.statusHistory??[];for(let r=t.length-1;r>=0;r--){let{to:n,changedAt:i}=t[r];if(n==="completed"||n==="canceled")return i||e.updatedAt||e.createdAt}return e.updatedAt||e.createdAt}function Ia(e){let t=new Date(e);return Number.isNaN(t.getTime())?e.slice(0,10):xt(t)}function Wc(e,t){return sr(e,"stamp",{stamp:r=>t.get(r)})?.ordered??[...e].sort((r,n)=>t.get(n).localeCompare(t.get(r)))}function qc(e){let t=new Map(e.map(i=>[i,Aa(i)])),r=sr(e,"completion",{stamp:i=>t.get(i)})?.ordered??[...e].sort((i,s)=>t.get(s).localeCompare(t.get(i))||Do(i,s)),n=new Map;for(let i of r){let s=Ia(t.get(i)),a=n.get(s);a?a.push(i):n.set(s,[i])}return[...n.entries()].sort(([i],[s])=>s.localeCompare(i)).map(([i,s])=>({key:i,kind:"daily",todos:s}))}function Na(e,t,r=1,n){let i=n?.dateOf??(l=>l.dueDate?.slice(0,10)??""),s=l=>l?t==="monthly"?l.slice(0,7):t==="daily"?l:xt(Bc(Io(l),r)):"",a=new Map;for(let l of e){let p=s(i(l)),c=a.get(p);c?c.push(l):a.set(p,[l])}return[...a.entries()].sort(([l],[p])=>l===""?-1:p===""?1:p.localeCompare(l)).map(([l,p])=>({key:l,kind:l?t:"none",todos:p}))}function ss(e,t=xt()){let r="",n="normal";return{title:e.replace(/(^|\s)@(today|tomorrow|\d{4}-\d{2}-\d{2})(?=\s|$)/gi,(a,l,p)=>{let c=p.toLowerCase();if(c==="today")r=t;else if(c==="tomorrow"){let u=new Date(`${t}T00:00:00`);u.setDate(u.getDate()+1),r=xt(u)}else r=p;return l}).replace(/(^|\s)(!{1,3})(?=\s|$)/g,(a,l,p)=>(n=p.length>=3?"high":p.length===2?"medium":"low",l)).replace(/\s+/g," ").trim(),dueDate:r,priority:n}}var Ye={type:"object",properties:{id:{type:"string",maxLength:65536},title:{type:"string",maxLength:65536},dueDate:{type:"string",maxLength:65536},endDate:{type:"string",maxLength:65536},startTime:{type:"string",maxLength:65536},endTime:{type:"string",maxLength:65536},note:{type:"string",maxLength:65536},filePath:{type:"string",maxLength:65536},group:{type:"string",maxLength:65536},color:{type:"string",maxLength:65536},remindAt:{type:"string",maxLength:65536},reminderFiredAt:{type:"string",maxLength:65536},reminderTime:{type:"string",maxLength:65536},createdAt:{type:"string",maxLength:65536},updatedAt:{type:"string",maxLength:65536},completed:{type:"boolean"},flagged:{type:"boolean"},priority:{enum:["normal","low","medium","high"]},status:{type:"string",maxLength:64},tags:{type:"array",items:{type:"string",maxLength:65536},maxItems:1e3},urls:{type:"array",items:{type:"string",maxLength:65536},maxItems:1e3},attachments:{type:"array",items:{type:"string",maxLength:65536},maxItems:1e3},reminderOffsets:{type:"array",items:{type:"number"},maxItems:1e3},estimatedMinutes:{type:"number"},actualMinutes:{type:"number"},location:{type:"object",properties:{name:{type:"string",maxLength:65536},lng:{type:"number",minimum:-180,maximum:180},lat:{type:"number",minimum:-90,maximum:90}},required:["name"],additionalProperties:!1},history:{type:"array",items:{type:"object",properties:{startedAt:{type:"string",maxLength:65536},endedAt:{type:"string",maxLength:65536},activeMinutes:{type:"number"},pauseMinutes:{type:"number"}},required:["startedAt","endedAt","activeMinutes","pauseMinutes"],additionalProperties:!1},maxItems:1e4},statusHistory:{type:"array",items:{type:"object",properties:{from:{type:"string",maxLength:64},to:{type:"string",maxLength:64},changedAt:{type:"string",maxLength:65536}},required:["from","to","changedAt"],additionalProperties:!1},maxItems:1e4}},required:["id","title","completed","priority","dueDate","note","tags","createdAt","updatedAt"],additionalProperties:!1},Yc={open:Ye,get:Ye,"edit-fields":Ye,add:Ye,complete:Ye,done:Ye,reopen:Ye,cancel:Ye,pause:Ye,status:Ye,edit:Ye,"open-page":{type:"null"},search:{type:"array",items:Ye,maxItems:20},list:{type:"array",items:Ye,maxItems:1e4},delete:{type:"object",properties:{deleted:{type:"boolean"},todo:Ye,deletedCount:{type:"integer",minimum:0,maximum:1}},required:["deleted","todo","deletedCount"],additionalProperties:!1},"group-list":{type:"array",items:{type:"object",properties:{name:{type:"string",maxLength:65536},count:{type:"integer",minimum:0}},required:["name","count"],additionalProperties:!1},maxItems:1e4}},oo={type:"string"},Pa={type:"object",additionalProperties:!1,properties:{...Object.fromEntries(["title","dueDate","endDate","startTime","endTime","note","filePath","group","remindAt"].map(e=>[e,oo])),priority:{type:"string",enum:wo},status:{type:"string",maxLength:64},flagged:{type:"boolean"},completed:{type:"boolean"},...Object.fromEntries(["tags","urls","attachments"].map(e=>[e,{type:"array",items:oo}])),estimatedMinutes:{type:"number",minimum:0},location:{oneOf:[{type:"null"},{type:"object",required:["name"],additionalProperties:!1,properties:{name:oo,lng:{type:"number",minimum:-180,maximum:180},lat:{type:"number",minimum:-90,maximum:90}}}]}}};function Xc(e){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Expected task values.");let t=e;for(let[r,n]of Object.entries(t)){if(!(r in Pa.properties))throw new Error(`Unsupported task property "${r}".`);if(["flagged","completed"].includes(r)){if(typeof n!="boolean")throw new Error(`Expected boolean "${r}".`)}else if(["tags","urls","attachments"].includes(r)){if(!Array.isArray(n)||!n.every(i=>typeof i=="string"))throw new Error(`Expected a text list for "${r}".`)}else if(r==="estimatedMinutes"){if(typeof n!="number"||!Number.isFinite(n)||n<0)throw new Error("Invalid duration.")}else if(r==="location"){if(n!==null){if(!n||typeof n!="object"||Array.isArray(n))throw new Error("Invalid location.");let i=n;if(typeof i.name!="string"||Object.keys(i).some(s=>!["name","lng","lat"].includes(s))||i.lng!==void 0&&(typeof i.lng!="number"||!Number.isFinite(i.lng)||Math.abs(i.lng)>180)||i.lat!==void 0&&(typeof i.lat!="number"||!Number.isFinite(i.lat)||Math.abs(i.lat)>90)||i.lng===void 0!=(i.lat===void 0))throw new Error("Invalid location.")}}else if(typeof n!="string")throw new Error(`Expected text for "${r}".`)}if(typeof t.title=="string"&&!t.title.trim())throw new Error("A task title cannot be empty.");if(t.priority!==void 0&&!wo.includes(t.priority))throw new Error("Invalid priority.");if(t.status!==void 0&&!Eo().includes(t.status))throw new Error("This task status is disabled.");for(let r of["startTime","endTime"])if(t[r]&&!Sl(String(t[r])))throw new Error("Invalid task time.");if(t.endDate&&!/^\d{4}-\d{2}-\d{2}$/.test(String(t.endDate)))throw new Error("Invalid task end date.");if(t.remindAt&&!/^\d{4}-\d{2}-\d{2}(T([01]\d|2[0-3]):[0-5]\d)?$/.test(String(t.remindAt)))throw new Error("Invalid reminder date.");return t}var Pe=e=>typeof e=="string"?e:"",eu=e=>Pe(e?.query).trim();function lr(){return new Date().toISOString()}function Zc(e){let t=e.trim();if(!t)return;let r=at(st(),t);if(!r)throw new Error(`Unknown group "${t}". Create it in the To-Do or Calendar plugin settings first.`);return r.name}function Jc(e){if(typeof e!="string"||!e)return"";if(e.toLowerCase()==="today")return ae();if(e.toLowerCase()==="tomorrow"){let t=new Date;return t.setDate(t.getDate()+1),ae(t)}return e}function dh(e){return typeof e=="string"?e.split(",").map(t=>t.trim()).filter(Boolean):[]}function is(e){let t=e.completed?"\u2713":e.status?`[${e.status}]`:"[ ]",r=[e.priority!=="normal"?e.priority:"",e.dueDate?`due ${e.dueDate}`:"",e.group?`group ${e.group}`:""].filter(Boolean).join(", ");return`${t} ${e.title}${r?` (${r})`:""}  [${e.id}]`}function lh(e,t){let r=t.trim();if(!r)throw new Error("Expected a todo id or title.");let n=e.find(s=>s.id===r);if(n)return n;let i=e.filter(s=>s.title.toLowerCase().includes(r.toLowerCase()));if(i.length===0)throw new Error(`No todo matching "${r}".`);if(i.length===1)return i[0];throw new Error(`Multiple todos match "${r}":
${i.map((s,a)=>`  ${a+1}. ${s.title} [${s.id}]`).join(`
`)}
Re-run with the exact id.`)}function ds(){let e=ye(),t={groups:Je(e.api.getState().groups),assertActive:e.assertActive};return{light:(r,n={})=>Ul(e.api,r,{...t,...n}),byIds:r=>Kl(e.api,r,t)}}async function La(e){let t=e.trim();if(!t)throw new Error("Expected a todo id or title.");let r=ds(),n=await r.light(["id","title"],{where:{id:t}}),i=lh(n.length?n:await r.light(["id","title"]),e),[s]=await r.byIds([i.id]);if(!s)throw new Error(`No todo matching "${t}".`);return s}var as={schema:{type:"object",properties:{query:{type:"string"}},required:["query"],additionalProperties:!1},parse:e=>{let t=eu(e);if(!t)throw new Error("Expected a todo id or title.");return{query:t}},fromCli:e=>({query:e.join(" ").trim()})};async function Hr(e,t,r){let n=await La(e),i=t(n),s=await ia(n.id,i,n.updatedAt);if(!s)throw new Error("Failed to update todo.");return{value:i,revert:{label:r(n),run:async()=>{if(!await Rr(n.id,n))throw new Error("Could not restore the task.")},reapply:async()=>{if(!await Rr(n.id,s))throw new Error("Could not reapply the task change.")}}}}async function Qc(e){return Hr(e,t=>({...t,completed:!0,status:"completed",updatedAt:lr()}),t=>`Complete \u201C${t.title}\u201D`)}async function ch(e,t,r){let n=await He(e);if(!n)throw new Error("The task no longer exists.");if(r!==void 0&&n.updatedAt!==r)throw new Error("This task changed elsewhere. Reload it before saving; your draft is preserved.");if(t.group&&t.group!==n.group&&!ze(st()).includes(t.group))throw new Error("Unknown task group. Create it in shared group settings first.");let i=zn({...n,...t,...t.status?Ce(t.status):t.completed!==void 0?Ce(t.completed?"completed":"open"):{},...t.remindAt!==void 0?{reminderFiredAt:void 0}:{},updatedAt:lr()});if(t.filePath&&i.filePath!==t.filePath)throw new Error("Invalid task file path.");for(let a of["urls","attachments"])if(t[a]?.some(l=>!i[a]?.includes(l)))throw new Error(`Invalid task ${a}.`);let s=await ia(e,i,n.updatedAt);if(!s)throw new Error("Could not save the task.");return{value:i,revert:{label:`Edit \u201C${n.title}\u201D`,run:async()=>{if(!await Rr(e,n))throw new Error("Could not restore the task.")},reapply:async()=>{if(!await Rr(e,s))throw new Error("Could not reapply the task edit.")}}}}async function Pt(e){let t=e??{},r=t.id??t.query,n={groups:st(),statuses:Eo()};if(!r)return n;let i=await La(r);return{...n,records:[i]}}function tu(e){let t=n=>{let i=Yc[n.id];if(!i)throw new Error(`Missing result contract for ${n.id}.`);let s={...n,outputSchema:i,limits:{requestBytes:1048576,responseBytes:1048576}};return e.commands.register(s)},r=[t({id:"open",label:"To-Do: Open task",labelKey:"todo.command.openTask",paletteSafe:!1,sideEffect:"read",input:{schema:{type:"object",properties:{id:oo,newTab:{type:"boolean"}},required:["id"],additionalProperties:!1},parse:n=>{let i=n,s=Pe(i?.id).trim();if(!s)throw new Error("Expected a task id.");if(i.newTab!==void 0&&typeof i.newTab!="boolean")throw new Error("Expected newTab to be a boolean.");return i.newTab===!0?{id:s,newTab:!0}:{id:s}}},run:async({id:n,newTab:i})=>{let s=await He(n);if(!s)throw new Error("The task no longer exists. Open To-Do to choose another task.");return i?e.workspace.openMainTab({newTab:!0}):e.workspace.openMainTab(),Oe().request(n,"edit"),s}}),t({id:"get",label:"To-Do: Get task",labelKey:"todo.command.get",paletteSafe:!1,sideEffect:"read",input:{schema:{type:"object",properties:{id:oo},required:["id"],additionalProperties:!1},parse:n=>{let i=Pe(n?.id).trim();if(!i)throw new Error("Expected a task id.");return{id:i}}},run:async({id:n})=>{let i=await He(n);if(!i)throw new Error("The task no longer exists.");return i}}),t({id:"edit-fields",label:"To-Do: Edit task fields",labelKey:"todo.command.editFields",paletteSafe:!1,sideEffect:"write",input:{schema:{type:"object",properties:{id:oo,values:Pa,expectedUpdatedAt:oo},required:["id","values"],additionalProperties:!1},parse:n=>{let i=n,s=Pe(i?.id).trim();if(!s||i.expectedUpdatedAt!==void 0&&typeof i.expectedUpdatedAt!="string")throw new Error("Expected a task id and revision.");return{id:s,values:Xc(i.values),expectedUpdatedAt:i.expectedUpdatedAt}}},run:({id:n,values:i,expectedUpdatedAt:s})=>ch(n,i,s),revision:n=>Pt(n),preview:n=>({changes:n})}),t({id:"open-page",menu:!1,label:"Open To-Do page",labelKey:"auto.25097a85052b",sideEffect:"read",run:()=>(e.workspace.openMainTab(),null),formatCli:()=>"Opened To-Do page."}),t({id:"add",label:"To-Do: Add a task",labelKey:"auto.34d1bc4daccf",paletteSafe:!1,sideEffect:"write",input:{schema:{type:"object",properties:{title:{type:"string"},due:{type:"string"},priority:{type:"string"},status:{type:"string"},note:{type:"string"},group:{type:"string"}},required:["title"],additionalProperties:!1},parse:n=>{let i=n??{},s=Pe(i.title).trim();if(!s)throw new Error('Usage: todo add "<title>" [--due --priority --status --note --group]');return{title:s,due:Pe(i.due),priority:Pe(i.priority),status:Pe(i.status),note:Pe(i.note),group:Pe(i.group)}},fromCli:(n,i)=>({title:n.join(" ").trim(),due:i.due,priority:i.priority,status:i.status,note:i.note,group:i.group})},run:async({title:n,due:i,priority:s,status:a,note:l,group:p})=>{let c=Eo();if(a&&!c.includes(a))throw new Error(`Status "${a}" is not enabled. One of: ${c.join(", ")}`);let u=zn({title:n,priority:s||"normal",status:a||void 0,dueDate:Jc(i),note:l,group:Zc(p)});if(!await Jt(u))throw new Error("Failed to add todo.");return{value:u,revert:{label:`Add todo \u201C${u.title}\u201D`,run:async()=>{await Qt(u.id)},reapply:async()=>{await Jt(u)}}}},formatCli:n=>`Added: ${is(n)}`,revision:n=>Pt(n),preview:n=>({changes:n})}),t({id:"complete",label:"To-Do: Complete a task",labelKey:"auto.2fb86192bd77",paletteSafe:!1,sideEffect:"write",input:as,run:({query:n})=>Qc(n),formatCli:n=>`Completed: ${n.title}`,revision:n=>Pt(n),preview:n=>({changes:n})}),t({id:"done",label:"To-Do: Complete a task (done)",labelKey:"auto.3fc72a0701ff",paletteSafe:!1,sideEffect:"write",input:as,run:({query:n})=>Qc(n),formatCli:n=>`Completed: ${n.title}`,revision:n=>Pt(n),preview:n=>({changes:n})}),t({id:"search",label:"To-Do: Search tasks",labelKey:"auto.496cd6a42238",paletteSafe:!1,sideEffect:"read",input:{schema:{type:"object",properties:{query:{type:"string"}},required:["query"],additionalProperties:!1},parse:n=>{let i=eu(n);if(!i)throw new Error('Usage: todo search "<query>"');return{query:i}},fromCli:n=>({query:n.join(" ").trim()})},run:async({query:n})=>{let i=aa(n),s=ds(),a=await s.light(["id","title","note"],{withTags:zr(n).tags.length>0});return s.byIds(a.filter(l=>i(l.tags,l.title,l.note)).slice(0,20).map(l=>l.id))},formatCli:n=>n.length?n.map(is).join(`
`):"No matching todos."}),t({id:"reopen",label:"To-Do: Reopen a task",labelKey:"auto.cf3d0c76d559",paletteSafe:!1,sideEffect:"write",input:as,run:({query:n})=>Hr(n,i=>({...i,completed:!1,status:"open",updatedAt:lr()}),i=>`Reopen \u201C${i.title}\u201D`),formatCli:n=>`Reopened: ${n.title}`,revision:n=>Pt(n),preview:n=>({changes:n})}),...["cancel","pause"].map(n=>t({id:n,label:`To-Do: ${n==="cancel"?"Cancel":"Put a task on hold"}`,paletteSafe:!1,sideEffect:"write",input:as,run:({query:i})=>{let s=n==="cancel"?"canceled":"onhold";if(!mc(s))throw new Error(`Status "${s}" is disabled in To-Do settings.`);return Hr(i,a=>({...a,...Ce(s),updatedAt:lr()}),a=>`${n==="cancel"?"Cancel":"Hold"} \u201C${a.title}\u201D`)},formatCli:i=>`${n==="cancel"?"Canceled":"On hold"}: ${i.title}`,revision:i=>Pt(i),preview:i=>({changes:i})})),t({id:"status",label:"To-Do: Set task status",labelKey:"auto.664764d2200b",paletteSafe:!1,sideEffect:"write",input:{schema:{type:"object",properties:{query:{type:"string"},status:{type:"string"}},required:["query","status"],additionalProperties:!1},parse:n=>{let i=n??{},s=Pe(i.query).trim(),a=Pe(i.status),l=Eo();if(!s||!l.includes(a))throw new Error(`Usage: todo status "<id or title>" <${l.join("|")}>`);return{query:s,status:a}},fromCli:n=>({query:n.slice(0,-1).join(" "),status:n.at(-1)})},run:({query:n,status:i})=>Hr(n,s=>({...s,...Ce(i),updatedAt:lr()}),s=>`Set status for \u201C${s.title}\u201D`),formatCli:n=>`${n.title} \u2192 ${n.status}`,revision:n=>Pt(n),preview:n=>({changes:n})}),t({id:"edit",label:"To-Do: Edit a task",labelKey:"auto.0379f3c75faa",paletteSafe:!1,sideEffect:"write",input:{schema:{type:"object",properties:{query:{type:"string"},title:{type:"string"},priority:{type:"string"},due:{type:"string"},note:{type:"string"},tags:{type:"string"},group:{type:"string"}},required:["query"],additionalProperties:!1},parse:n=>{let i=n??{},s=Pe(i.query).trim(),a=Pe(i.priority);if(!s)throw new Error("Expected a todo id or title.");if(a&&!wo.includes(a))throw new Error(`Invalid priority "${a}". One of: ${wo.join(", ")}`);return{query:s,title:typeof i.title=="string"?i.title:void 0,priority:a||void 0,due:typeof i.due=="string"?i.due:void 0,note:typeof i.note=="string"?i.note:void 0,tags:typeof i.tags=="string"?dh(i.tags):void 0,group:typeof i.group=="string"?i.group:void 0}},fromCli:(n,i)=>({query:n.join(" "),title:i.title,priority:i.priority,due:i.due,note:i.note,tags:i.tag,group:i.group})},run:({query:n,title:i,priority:s,due:a,note:l,tags:p,group:c})=>Hr(n,u=>({...u,title:i??u.title,priority:s??u.priority,dueDate:a===void 0?u.dueDate:Jc(a),note:l??u.note,tags:p??u.tags,group:c===void 0?u.group:Zc(c),updatedAt:lr()}),u=>`Edit \u201C${u.title}\u201D`),formatCli:n=>`Edited: ${is(n)}`,revision:n=>Pt(n),preview:n=>({changes:n})}),t({id:"delete",label:"To-Do: Delete a task",labelKey:"auto.798b29fa6c05",paletteSafe:!1,sideEffect:"write",input:{schema:{type:"object",properties:{query:{type:"string"},confirm:{oneOf:[{type:"boolean"},{type:"string",enum:["true","false"]}]}},required:["query"],additionalProperties:!1},parse:n=>{let i=n??{},s=Pe(i.query).trim();if(!s)throw new Error("Expected a todo id or title.");return{query:s,confirm:i.confirm===!0||i.confirm==="true"}},fromCli:(n,i)=>({query:n.join(" "),confirm:i.confirm})},run:async({query:n,confirm:i})=>{let s=await La(n);if(!i)return{value:{deleted:!1,todo:s,deletedCount:0},revert:null};if(!await Qt(s.id))throw new Error("Failed to delete todo.");return{value:{deleted:!0,todo:s,deletedCount:1},revert:{label:`Delete \u201C${s.title}\u201D`,run:async()=>{await Jt(s)},reapply:async()=>{await Qt(s.id)}}}},formatCli:({deleted:n,todo:i,deletedCount:s})=>n?`Deleted: ${i.title}${s>1?` (${s} tasks)`:""}`:`Would delete "${i.title}" [${i.id}]. Re-run with --confirm to delete.`,revision:n=>Pt(n),preview:n=>({changes:n})}),t({id:"list",label:"To-Do: List tasks",labelKey:"auto.112f17ac556e",paletteSafe:!1,sideEffect:"read",input:{schema:{type:"object",properties:{section:{type:"string"},q:{type:"string"}},required:[],additionalProperties:!1},parse:n=>{let i=n??{};return{section:Pe(i.section),q:Pe(i.q)}},fromCli:(n,i)=>({section:Pe(i.section),q:Pe(i.q??i.search)})},run:async({section:n,q:i})=>{let s;if(i){let a=aa(i),l=zr(i);if(l.tags.length||l.text){let p=ds(),c=(await p.light(["id","title","note"],{withTags:l.tags.length>0})).filter(u=>a(u.tags,u.title,u.note)).map(u=>u.id);c.length<=jl&&(s=await p.byIds(c))}s??(s=(await ea()).filter(p=>a(p.tags,p.title,p.note)))}return s??(s=await ea()),n&&dr.includes(n)?ns(s)[n]:s},formatCli:n=>n.length===0?"No matching todos.":n.map(is).join(`
`)}),t({id:"group-list",label:"To-Do: List groups",labelKey:"auto.34656b383dd3",paletteSafe:!1,sideEffect:"read",run:async()=>{let n=await ds().light(["id","title","group"]),i=st();return ze(i).map(s=>({name:s,count:n.filter(a=>So(s).has(ee(a.group??""))).length}))},formatCli:n=>n.length?n.map(i=>`${i.name} (${i.count})`).join(`
`):"No groups."})];return()=>r.forEach(n=>n())}var ou={todo:[{id:"openTasks",label:"Open tasks",labelKey:"markdown.examples.openTasks",code:`status: open
limit: 10`},{id:"completedTasks",label:"Completed tasks",labelKey:"markdown.examples.completedTasks",code:`status: completed
limit: 10`},{id:"allTasks",label:"All tasks",labelKey:"markdown.examples.allTasks",code:`status: all
limit: 20`},{id:"overdueTasks",label:"Overdue tasks",labelKey:"markdown.examples.overdueTasks",code:`status: open
due: overdue`},{id:"weekTasks",label:"Tasks due this week",labelKey:"markdown.examples.weekTasks",code:`status: open
due: week`},{id:"dayTasks",label:"Tasks due today",labelKey:"markdown.examples.dayTasks",code:`status: open
due: today`},{id:"filtered",label:"Filtered results",labelKey:"markdown.examples.filtered",code:`tag: #focus
status: all
limit: 10`}]};var ph=/^([A-Za-z][\w./-]*)\s*[:=]\s*(.*)$/,mh=/^-\s+(.*)$/,fh=/^[A-Za-z][\w+.-]*:\/\//;function ru(e){let t={bare:null,values:{},lists:{}},r=null;for(let n of e.split(`
`)){let i=n.trim();if(!i||i.startsWith("#"))continue;let s=i.match(mh);if(s){r?t.lists[r].push(s[1].trim()):t.bare===null&&(t.bare=s[1].trim());continue}let a=fh.test(i)?null:i.match(ph);if(a){let l=a[1].trim().toLowerCase(),p=a[2].trim();p===""?(r=l,t.lists[l]=t.lists[l]??[]):(r=null,t.values[l]=p);continue}r=null,t.bare===null&&(t.bare=i)}return t}function nu(e,t,r=500){let n=e.values[t];if(n===void 0)return null;let i=Number.parseInt(n,10);return!Number.isFinite(i)||i<1?null:Math.min(i,r)}async function ls(e){if(!e.id||!e.title.trim()||Zo(e))return!1;let t=await Jt(e);return t&&h.undo.push({label:d("todo.undo.add",{title:e.title.trim()}),undo:async()=>({ok:await Qt(e.id)}),redo:async()=>({ok:await Jt(e)})}),t}async function No(e,t,r,n){if(!e||!t.title.trim()||Ie(e)||Zo(t))return!1;let i=Hn(t),s=i?{...t}:t;i&&(delete s.historyLoaded,delete s.completionSummary);let a=await ra(e,s,r,n),l=a?.previous,p=l?.title?{...l,group:Ko(l.group,Je(h.getState().groups))??l.group}:null,c=i?{...s,history:t.history===void 0?p?.history:t.history}:t,u=a!==null;return u&&p&&h.undo.push({label:d("todo.undo.edit",{title:p.title}),undo:async()=>({ok:await sa(e,p)}),redo:async()=>({ok:await sa(e,c)})}),u}async function cs(e){if(Ie(e))return!1;let t=await He(e),r=await Qt(e);return r&&t&&h.undo.push({label:d("todo.undo.delete",{title:t.title}),undo:async()=>({ok:await Jt(t)}),redo:async()=>({ok:await Qt(e)})}),r}async function ro(e,t){return await h.ui.confirm({title:d("todo.delete.title"),message:o.createElement("span",null,o.createElement("strong",null,e.title),` ${d("todo.delete.message")}`),actions:[{label:d("auto.77dfd2135f4d"),value:"cancel",variant:"ghost"},{label:d("auto.f6fdbe48dc54"),value:"delete",variant:"danger"}]})!=="delete"?!1:(await t(e.id),!0)}async function Oa(e,t){if(Ie(e))return!1;let r=await He(e);return r?No(e,{...r,...Ce(t),updatedAt:new Date().toISOString()}):!1}var Ma="notes-todo-fence-styles";function gh(){if(document.getElementById(Ma))return;let e=document.createElement("style");e.id=Ma,e.textContent=`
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
`,document.head.appendChild(e)}var su=()=>{let e=new Date,t=r=>String(r).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`},hh=e=>{let t=new Date;t.setDate(t.getDate()+e);let r=n=>String(n).padStart(2,"0");return`${t.getFullYear()}-${r(t.getMonth()+1)}-${r(t.getDate())}`};function bh(e,t){let r=su(),n=hh(7),i=t.tag?t.tag.replace(/^#/,"").toLowerCase():null;return e.filter(s=>!(t.status==="open"&&s.completed||t.status==="completed"&&!s.completed||i&&!s.tags.some(a=>a.replace(/^#/,"").toLowerCase()===i)||t.due==="today"&&s.dueDate!==r||t.due==="week"&&(!s.dueDate||s.dueDate>n)||t.due==="overdue"&&(!s.dueDate||s.dueDate>=r||s.completed))).sort((s,a)=>(s.dueDate||"9999").localeCompare(a.dueDate||"9999")).slice(0,t.limit)}var yh=({code:e})=>{let[t,r]=o.useState(null);o.useEffect(()=>{let u=ye(),m=!0,b=()=>{et(u).then(y=>{u.assertActive(),m&&r(y)}).catch(()=>{})};b();let w=Yt(b);return()=>{m=!1,w()}},[]);let n=ru(e),i=(n.values.status??"open").toLowerCase(),s=(n.values.due??"").toLowerCase(),a={tag:n.values.tag??n.bare??null,status:i==="completed"?"completed":i==="all"?"all":"open",due:s==="today"||s==="week"||s==="overdue"?s:null,limit:nu(n,"limit",100)??10};if(!t)return o.createElement("div",{className:"todo-fence-empty"},d("auto.33ce417454bf"));let l=bh(t,a),p=su(),c=u=>{let m={...u,completed:!u.completed,status:u.completed?"open":"completed"};r(b=>b&&b.map(w=>w.id===u.id?m:w)),No(u.id,m)};return o.createElement(o.Fragment,null,o.createElement("div",{className:"todo-fence-head",onClick:u=>h.workspace.openMainTab({newTab:h.ui.hasModKey(u)}),title:d("auto.edbe7ad07b4a")},o.createElement("span",{className:"t"},"To-Do",a.tag?` \xB7 #${a.tag.replace(/^#/,"")}`:""),o.createElement("span",{className:"c"},l.length,a.due?` \xB7 ${a.due}`:"")),l.length===0&&o.createElement("div",{className:"todo-fence-empty"},d("auto.a93c9cdad41c")),l.map(u=>o.createElement("div",{key:u.id,className:`todo-fence-row ${u.completed?"done":""}`},o.createElement("input",{type:"checkbox",checked:u.completed,onChange:()=>c(u),"aria-label":u.title}),u.priority!=="normal"&&o.createElement("span",{className:`pri pri-${u.priority}`},tt.find(m=>m.id===u.priority)?.symbol),o.createElement("span",{className:"t"},u.title),u.tags.slice(0,2).map(m=>o.createElement("span",{key:m,className:"tag"},"#",m.replace(/^#/,""))),u.dueDate&&o.createElement("span",{className:`due ${!u.completed&&u.dueDate<p?"overdue":""}`},u.dueDate))))};function iu(){let e=h.markdown.registerCodeBlockRenderer("todo",(t,r)=>(gh(),r.classList.add("todo-fence"),h.ui.renderReact(r,o.createElement(yh,{code:t}))),{examples:ou.todo});return()=>{e(),document.getElementById(Ma)?.remove()}}var Ga=".valley/assets/icons/todo-icon",wh=new Set(["svg","g","path","circle","ellipse","rect","line","polyline","polygon"]),vh=new Set(["xmlns","viewBox","d","x","y","width","height","x1","y1","x2","y2","cx","cy","r","rx","ry","points","fill","fill-rule","clip-rule","fill-opacity","stroke","stroke-width","stroke-linecap","stroke-linejoin","stroke-opacity","opacity","transform"]);function xh(e){if(e.length>64e3||/<!DOCTYPE|<!ENTITY/i.test(e))return null;let t=new DOMParser().parseFromString(e,"image/svg+xml"),r=t.documentElement;if(r.localName!=="svg"||t.querySelector("parsererror"))return null;for(let n of[r,...r.querySelectorAll("*")]){if(!wh.has(n.tagName)){n.remove();continue}for(let i of[...n.attributes])(!vh.has(i.name)||/url\s*\(|javascript:|expression\s*\(/i.test(i.value))&&n.removeAttribute(i.name)}return r.querySelector("path,circle,ellipse,rect,line,polyline,polygon")?(r.setAttribute("width","100%"),r.setAttribute("height","100%"),new XMLSerializer().serializeToString(r)):null}function Th(e,t){let n=new DOMParser().parseFromString(t,"image/svg+xml").documentElement;for(let l of n.querySelectorAll("*"))for(let p of["stroke","fill"]){let c=l.getAttribute(p);c&&c!=="none"&&l.setAttribute(p,"#000")}let i=n.getAttribute("fill")==="none"?"none":"#000",s=[...n.childNodes].map(l=>new XMLSerializer().serializeToString(l)).join(""),a=`todo-icon-${e.toLowerCase().replace(/[^a-z0-9-]/g,"-")}`;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" height="100%"><defs><mask id="${a}" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><rect width="24" height="24" fill="#fff"/><g transform="translate(12 12) scale(0.56) translate(-12 -12)" fill="${i}" stroke="#000" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${s}</g></mask></defs><circle cx="12" cy="12" r="10" fill="currentColor" mask="url(#${a})"/></svg>`}function us(){return h.runtime.getOrCreate("todo.taskIcons",()=>({icons:{},revision:0,listeners:new Set,pending:null}))}function _a(){let e=us();return e.pending||(e.pending=h.backend.call("taskIcons",{}).then(t=>{let r={};for(let[n,i]of Object.entries(t?.icons??{})){let s=xh(i);s&&(r[n]=Th(n,s))}e.icons=r,e.loaded=!0,e.revision+=1,e.listeners.forEach(n=>n())}).catch(()=>{}).finally(()=>{e.pending=null})),e.pending}function au(){return us().revision}function du(e){return e?us().icons[e]:void 0}function ps(){let e=us();return o.useEffect(()=>{e.loaded||_a()},[e]),o.useSyncExternalStore(o.useCallback(t=>(e.listeners.add(t),()=>{e.listeners.delete(t)}),[e]),()=>e.revision),e.icons}function lu(){_a();let e,t=h.realm.onChanged(r=>{!r.full&&!r.changes.some(n=>n.relPath.startsWith(`${Ga}/`))||(window.clearTimeout(e),e=window.setTimeout(()=>{_a()},150))});return()=>{window.clearTimeout(e),t()}}function cu(e){let r=h?.settings.get().statuses?.icons?.[e];return typeof r=="string"&&r?r:void 0}var X=e=>o.createElement("svg",{className:e.className,style:e.style,width:"1em",height:"1em",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},e.title?o.createElement("title",null,e.title):null,e.children),Tt=e=>o.createElement("svg",{className:e.className,style:e.style,width:"1em",height:"1em",viewBox:e.viewBox??"0 0 24 24",fill:"currentColor","aria-hidden":!0},e.title?o.createElement("title",null,e.title):null,e.children),Sh=e=>o.createElement(Tt,{...e},o.createElement("path",{d:"M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"})),kh=e=>o.createElement(Tt,{...e,viewBox:"2 2 20 20"},o.createElement("circle",{cx:"12",cy:"12",r:"10",fill:"#fff"}),o.createElement("path",{d:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"})),Eh=e=>o.createElement(Tt,{...e},o.createElement("path",{d:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2a8 8 0 0 1 0 16z"})),Ch=e=>o.createElement(Tt,{...e},o.createElement("path",{d:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 5v5.3l3.6 2.1-.8 1.4L11 13V7z"})),Dh=e=>o.createElement(Tt,{...e},o.createElement("path",{d:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM7 11h5.2l-1.9-1.9 1.4-1.4L16.2 12l-4.5 4.3-1.4-1.4 1.9-1.9H7z"})),Ah=e=>o.createElement(Tt,{...e},o.createElement("path",{d:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm2.6 4.2a5.6 5.6 0 0 0 4.1 8.9 5.7 5.7 0 1 1-4.1-8.9z"})),Ih=e=>o.createElement(Tt,{...e},o.createElement("path",{d:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.2 14.3-4-4 1.4-1.4 2.6 2.6 5.6-5.6L17.8 9z"})),Nh={inprogress:Eh,waiting:Ch,onhold:kh,delegated:Dh,deferred:Ah,completed:Ih,canceled:Sh},Ae=({status:e,dotCls:t,color:r})=>{let n=r?{color:r}:void 0,i=du(cu(e??"open"));if(i)return o.createElement("span",{className:`todo-status-menu-svg todo-status-asset ${t}`,style:n,"aria-hidden":"true",dangerouslySetInnerHTML:{__html:i}});let s=e?Nh[e]:void 0;return s?o.createElement(s,{className:`todo-status-menu-svg ${t}`,style:n}):o.createElement("span",{className:`todo-status-menu-dot ${t}`,style:n})},pt=e=>o.createElement(X,{...e},o.createElement("path",{d:"M12 5v14M5 12h14"})),Lt=e=>o.createElement(X,{...e},o.createElement("circle",{cx:"11",cy:"11",r:"8"}),o.createElement("path",{d:"m21 21-4.3-4.3"})),be=e=>o.createElement(X,{...e},o.createElement("path",{d:"M18 6 6 18M6 6l12 12"})),no=e=>o.createElement(X,{...e},o.createElement("circle",{cx:"9",cy:"6",r:"1"}),o.createElement("circle",{cx:"15",cy:"6",r:"1"}),o.createElement("circle",{cx:"9",cy:"12",r:"1"}),o.createElement("circle",{cx:"15",cy:"12",r:"1"}),o.createElement("circle",{cx:"9",cy:"18",r:"1"}),o.createElement("circle",{cx:"15",cy:"18",r:"1"})),uu=e=>o.createElement(X,{...e},o.createElement("rect",{x:"5",y:"10",width:"14",height:"11",rx:"2"}),o.createElement("path",{d:"M8 10V7a4 4 0 0 1 8 0v3"})),pu=e=>o.createElement(X,{...e},o.createElement("circle",{cx:"12",cy:"12",r:"1"}),o.createElement("circle",{cx:"19",cy:"12",r:"1"}),o.createElement("circle",{cx:"5",cy:"12",r:"1"})),mu=e=>o.createElement(X,{...e},o.createElement("circle",{cx:"12",cy:"12",r:"9"}),o.createElement("path",{d:"M12 11v5M12 8h.01"})),fu=e=>o.createElement(X,{...e},o.createElement("rect",{x:"3",y:"4",width:"18",height:"3",rx:"1"}),o.createElement("rect",{x:"3",y:"10.5",width:"18",height:"3",rx:"1"}),o.createElement("rect",{x:"3",y:"17",width:"18",height:"3",rx:"1"})),gu=e=>o.createElement(X,{...e},o.createElement("rect",{x:"3",y:"3",width:"18",height:"7",rx:"1.5"}),o.createElement("rect",{x:"3",y:"14",width:"18",height:"7",rx:"1.5"})),ms=e=>o.createElement(X,{...e},o.createElement("path",{d:"M5 19V5M2 8l3-3 3 3M11 7h10M11 12h7M11 17h4"})),fs=e=>o.createElement(X,{...e},o.createElement("path",{d:"M5 5v14M2 16l3 3 3-3M11 7h4M11 12h7M11 17h10"})),hu=e=>o.createElement(X,{...e},o.createElement("path",{d:"M20 12a8 8 0 1 1-2.3-5.7L20 8.6"}),o.createElement("path",{d:"M20 4v4.6h-4.6M12 8v4l3 2"})),bu=e=>o.createElement(X,{...e},o.createElement("rect",{x:"3",y:"4",width:"18",height:"17",rx:"2"}),o.createElement("path",{d:"M8 2v4M16 2v4M3 9h18M12 12v6M9 15h6"})),yu=e=>o.createElement(X,{...e},o.createElement("path",{d:"M3 19 9 5l6 14M5.2 14h7.6M18 8v11M16 19h4"})),Po=e=>o.createElement(X,{...e},o.createElement("path",{d:"m6 9 6 6 6-6"})),we=e=>o.createElement(X,{...e},o.createElement("path",{d:"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"}),o.createElement("path",{d:"M4 22v-7"})),wu=e=>o.createElement(Tt,{...e,viewBox:"0 0 192 512"},o.createElement("path",{d:"M176 432c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80zM25.26 25.199l13.6 272C39.499 309.972 50.041 320 62.83 320h66.34c12.789 0 23.331-10.028 23.97-22.801l13.6-272C167.425 11.49 156.496 0 142.77 0H49.23C35.504 0 24.575 11.49 25.26 25.199z"})),vu=e=>o.createElement(X,{...e},o.createElement("path",{d:"M12 20h9"}),o.createElement("path",{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"})),gs=e=>o.createElement(X,{...e},o.createElement("path",{d:"M2 7h7l2 3h11v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z"}),o.createElement("path",{d:"m9 14 3 3 3-3M12 17V9"})),xu=e=>o.createElement(X,{...e},o.createElement("circle",{cx:"12",cy:"12",r:"10"})),Xe=e=>o.createElement(X,{...e},o.createElement("circle",{cx:"12",cy:"12",r:"10"}),o.createElement("path",{d:"m8 12 3 3 5-6"})),so=e=>o.createElement(X,{...e},o.createElement("path",{d:"M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6"}),o.createElement("path",{d:"M10 11v6M14 11v6"})),hs=e=>o.createElement(X,{...e},o.createElement("path",{d:"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"}),o.createElement("path",{d:"M10.3 21a1.94 1.94 0 0 0 3.4 0"})),bs=e=>o.createElement(X,{...e},o.createElement("circle",{cx:"12",cy:"12",r:"9"}),o.createElement("path",{d:"M12 7v5l3 2"})),io=e=>o.createElement(X,{...e},o.createElement("path",{d:"M6 20v-4M12 20V10M18 20V4"})),Ot=e=>o.createElement(X,{...e},o.createElement("path",{d:"M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"}),o.createElement("path",{d:"M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"})),Tu=e=>o.createElement(X,{...e},o.createElement("path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.09a2 2 0 0 1-1-1.74v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2Z"}),o.createElement("circle",{cx:"12",cy:"12",r:"3"})),Su=e=>o.createElement(X,{...e},o.createElement("path",{d:"M3 7V5c0-1.1.9-2 2-2h2M17 3h2c1.1 0 2 .9 2 2v2M21 17v2c0 1.1-.9 2-2 2h-2M7 21H5c-1.1 0-2-.9-2-2v-2"}),o.createElement("rect",{width:"7",height:"5",x:"7",y:"5",rx:"1"}),o.createElement("rect",{width:"7",height:"5",x:"10",y:"14",rx:"1"})),ku=e=>o.createElement(X,{...e},o.createElement("path",{d:"M3 11l19-9-9 19-2-8-8-2z"})),Ue=e=>o.createElement(X,{...e},o.createElement("path",{d:"M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"}),o.createElement("circle",{cx:"12",cy:"10",r:"3"})),ao=e=>o.createElement(X,{...e},o.createElement("path",{d:"M21.4 11.05 12.25 20.2a6 6 0 0 1-8.49-8.49l9.2-9.19a4 4 0 0 1 5.65 5.66l-9.2 9.19a2 2 0 0 1-2.82-2.83l8.49-8.48"})),Mt=e=>o.createElement(X,{...e},o.createElement("path",{d:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"}),o.createElement("path",{d:"M14 2v6h6"})),ys=e=>o.createElement(X,{...e},o.createElement("rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}),o.createElement("circle",{cx:"9",cy:"9",r:"2"}),o.createElement("path",{d:"m21 15-4.6-4.6a2 2 0 0 0-2.8 0L3 21"})),ws=e=>o.createElement(X,{...e},o.createElement("path",{d:"M9 18V5l12-2v13"}),o.createElement("circle",{cx:"6",cy:"18",r:"3"}),o.createElement("circle",{cx:"18",cy:"16",r:"3"})),vs=e=>o.createElement(X,{...e},o.createElement("path",{d:"m22 8-6 4 6 4V8z"}),o.createElement("rect",{width:"14",height:"12",x:"2",y:"6",rx:"2"})),cr=e=>o.createElement(X,{...e},o.createElement("path",{d:"M21 12V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6"}),o.createElement("path",{d:"M16 2v4M8 2v4M3 10h18"}),o.createElement("circle",{cx:"18",cy:"18",r:"4"}),o.createElement("path",{d:"M18 16.5V18l1 1"})),Wr=e=>o.createElement(X,{...e},o.createElement("rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}),o.createElement("path",{d:"M16 2v4M8 2v4M3 10h18"}),o.createElement("circle",{cx:"12",cy:"15",r:"2",fill:"currentColor",stroke:"none"})),mt=e=>o.createElement(X,{...e},o.createElement("rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}),o.createElement("path",{d:"M16 2v4M8 2v4M3 10h18"}),o.createElement("path",{d:"M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"})),qr=e=>o.createElement(X,{...e},o.createElement("path",{d:"M22 12h-6l-2 3h-4l-2-3H2"}),o.createElement("path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"})),Yr=e=>o.createElement(X,{...e},o.createElement("circle",{cx:"12",cy:"12",r:"10"}),o.createElement("path",{d:"M12 8l4 4-4 4M8 12h8"})),xs=e=>o.createElement(X,{...e},o.createElement("path",{d:"M3 18h18"}),o.createElement("path",{d:"M5 18v-3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"}),o.createElement("path",{d:"M6 13V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v6"}),o.createElement("path",{d:"M4 21v-3M20 21v-3"})),Eu=e=>o.createElement(X,{...e},o.createElement("path",{d:"m7 20 5-5 5 5M7 4l5 5 5-5"})),ur=e=>o.createElement(X,{...e},o.createElement("path",{d:"m7 15 5 5 5-5M7 9l5-5 5 5"})),Ts=e=>o.createElement(X,{...e},o.createElement("path",{d:"M12 19V5M5 12l7-7 7 7"})),Ss=e=>o.createElement(X,{...e},o.createElement("path",{d:"M12 5v14M19 12l-7 7-7-7"})),Cu=e=>o.createElement(X,{...e},o.createElement("path",{d:"M5 12h14M12 5l7 7-7 7"})),Du=e=>o.createElement(X,{...e},o.createElement("path",{d:"m15 18-6-6 6-6"})),Xr=e=>o.createElement(X,{...e},o.createElement("path",{d:"m9 18 6-6-6-6"})),Au=e=>o.createElement(X,{...e},o.createElement("path",{d:"m11 17-5-5 5-5M18 17l-5-5 5-5"})),Iu=e=>o.createElement(X,{...e},o.createElement("path",{d:"m6 17 5-5-5-5M13 17l5-5-5-5"})),Nu=e=>o.createElement(X,{...e},o.createElement("path",{d:"M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"})),ks=e=>o.createElement(X,{...e},o.createElement("path",{d:"M5 12h14"})),Pu=e=>o.createElement(X,{...e},o.createElement("path",{d:"M3 6h18M7 12h10M10 18h4"})),Es=e=>o.createElement(X,{...e},o.createElement("rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}),o.createElement("path",{d:"M16 2v4M8 2v4M3 10h18M7 15h10"})),Cs=e=>o.createElement(X,{...e},o.createElement("path",{d:"M16 4H9a3 3 0 0 0-2.83 4M14 12a4 4 0 0 1 0 8H6M4 12h16"})),Zr=e=>o.createElement(Tt,{...e},o.createElement("path",{d:"M5.67 13.43L1 21.53L10.35 21.53ZM12 19.99L16.42 12.33L7.58 12.33ZM13.65 21.53L23 21.53L18.33 13.43ZM7.58 10.13L16.42 10.13L12 2.47Z"})),Ds=e=>o.createElement(X,{...e},o.createElement("path",{d:"M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"}),o.createElement("circle",{cx:"12",cy:"12",r:"3"})),As=e=>o.createElement(X,{...e},o.createElement("path",{d:"M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"}),o.createElement("path",{d:"M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"}),o.createElement("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),o.createElement("path",{d:"m2 2 20 20"})),ft=({icon:e,...t})=>e?o.createElement(Tt,{...t,viewBox:e.viewBox},o.createElement("path",{d:e.path})):o.createElement(Zr,{...t});function Lo(e){let t=e.lng!==void 0&&e.lat!==void 0?`${e.lat},${e.lng}`:e.name;h.links.open({category:"location",value:t})}var pr=({value:e,onChange:t,disabled:r=!1,autoFocus:n=!1})=>{let i=o.useRef(null),[s,a]=o.useState([]),[l,p]=o.useState("idle"),[c,u]=o.useState(-1),[m,b]=o.useState(!1),w=o.useRef(null),y=o.useRef(0),x=o.useRef(!1);o.useEffect(()=>{i.current&&document.activeElement!==i.current&&(i.current.value=e?.name??"")},[e?.name]),o.useEffect(()=>()=>{w.current!==null&&window.clearTimeout(w.current)},[]),o.useEffect(()=>{n&&i.current?.focus()},[n]);let k=A=>{w.current!==null&&window.clearTimeout(w.current);let E=++y.current;if(A.trim().length<2){a([]),p("idle"),b(!1);return}b(!0),p("searching"),w.current=window.setTimeout(()=>{h.resources.search({query:A.trim(),kinds:["place"],limit:8}).then(P=>{E===y.current&&(a(P),u(P.length?0:-1),p("done"))},()=>{E===y.current&&(a([]),u(-1),p("failed"))})},250)},I=A=>{let E=Number(A.metadata?.longitude),P=Number(A.metadata?.latitude),F=(A.value??A.label).trim();x.current=!0,y.current++,i.current&&(i.current.value=F),b(!1),a([]),t({name:F,...Number.isFinite(E)&&Number.isFinite(P)?{lng:E,lat:P}:{}})},z=()=>{let A=i.current?.value.trim()??"";if(y.current++,b(!1),x.current){x.current=!1;return}A!==(e?.name??"")&&t(A?{name:A}:void 0)};return o.createElement("div",{className:"todo-location"},o.createElement("div",{className:"todo-location-row"},o.createElement("div",{className:"todo-location-field"},o.createElement(Lt,{className:"todo-location-field-icon"}),o.createElement("input",{ref:i,className:"todo-location-field-input",type:"text",defaultValue:e?.name??"",placeholder:d("todo.locationPlaceholder"),"aria-label":d("todo.location"),"aria-autocomplete":"list","aria-expanded":m,disabled:r,autoComplete:"off",spellCheck:!1,onChange:A=>{x.current=!1,k(A.currentTarget.value)},onFocus:A=>{A.currentTarget.value.trim().length>=2&&s.length&&b(!0)},onBlur:z,onKeyDown:A=>{A.nativeEvent.isComposing||(A.key==="ArrowDown"&&s.length?(A.preventDefault(),b(!0),u(E=>(E+1)%s.length)):A.key==="ArrowUp"&&s.length?(A.preventDefault(),u(E=>E<=0?s.length-1:E-1)):A.key==="Enter"?(A.preventDefault(),m&&s[c]?I(s[c]):z()):A.key==="Escape"&&m&&(A.preventDefault(),A.stopPropagation(),y.current++,b(!1)))}})),e&&o.createElement(o.Fragment,null,o.createElement("button",{className:"todo-menu-btn",disabled:r,type:"button",title:d("todo.openLocation"),"aria-label":d("todo.openLocationOf",{p0:e.name}),onClick:()=>Lo(e)},o.createElement(ku,null)),o.createElement("button",{className:"todo-menu-btn",disabled:r,type:"button",title:d("todo.removeLocation"),"aria-label":d("todo.removeLocation"),onMouseDown:A=>A.preventDefault(),onClick:()=>{y.current++,i.current&&(i.current.value=""),a([]),b(!1),t(void 0)}},o.createElement(be,null)))),m&&o.createElement("ul",{className:"todo-location-hits",role:"listbox","aria-label":d("todo.location")},l==="searching"&&!s.length&&o.createElement("li",{className:"todo-location-status"},d("todo.location.searching")),l==="done"&&!s.length&&o.createElement("li",{className:"todo-location-status"},d("todo.location.noResults")),l==="failed"&&o.createElement("li",{className:"todo-location-status"},d("todo.location.failed")),s.map((A,E)=>o.createElement("li",{key:A.id,role:"option","aria-selected":E===c},o.createElement("button",{type:"button",className:"todo-location-hit"+(E===c?" is-active":""),onMouseDown:P=>P.preventDefault(),onMouseEnter:()=>u(E),onClick:()=>I(A)},o.createElement("span",{className:"todo-location-hit-name"},o.createElement(Ue,null),A.label),A.description&&o.createElement("span",{className:"todo-location-hit-context"},A.description))))))};function Ph(){try{return Br(h?.getState().weekStart)}catch{return 1}}function Ps(e,t=Ph()){if(Is.today!==e||Is.weekStart!==t){let r=Io(e).getDay();Is={today:e,weekStart:t,end:ct(e,6-(r-t+7)%7)}}return Is.end}var Is={today:"",weekStart:-1,end:""},xe={kind:"smart",id:"all"},Ns=[{id:"scheduled",labelKey:"todo.view.scheduled",color:ge("red"),dated:!0},{id:"today",labelKey:"todo.view.today",color:ge("primary-blue"),dated:!0},{id:"week",labelKey:"todo.view.week",color:ge("violet"),dated:!0},{id:"flagged",labelKey:"todo.view.flagged",color:ge("yellow"),dated:!1},{id:"all",labelKey:"todo.view.all",color:ge("gray"),dated:!1},{id:"completed",labelKey:"todo.view.completed",color:ge("green"),dated:!1}],Jr=Ns.map(e=>e.id);function Ra(e){let t=e&&typeof e=="object"?e:{},r=[];for(let c of Array.isArray(t.order)?t.order:[])typeof c=="string"&&Jr.includes(c)&&!r.includes(c)&&r.push(c);Jr.forEach((c,u)=>{if(r.includes(c))return;let m=Jr.slice(0,u).reverse().find(b=>r.includes(b));r.splice(m?r.indexOf(m)+1:0,0,c)});let n=Array.isArray(t.hidden)?t.hidden:[],i=r.filter(c=>n.includes(c));i.length===r.length&&i.shift();let s=t.colors&&typeof t.colors=="object"?t.colors:{},a={};for(let c of Jr){let u=s[c];typeof u=="string"&&/^(palette:[\w-]+|#[0-9a-f]{6})$/i.test(u)&&(a[c]=u)}let l=t.textColors&&typeof t.textColors=="object"?t.textColors:{},p={};for(let c of Jr){let u=l[c];(u==="white"||u==="black")&&(p[c]=u)}return{order:r,hidden:i,colors:a,textColors:p}}function Ou(e){return e.order.filter(t=>!e.hidden.includes(t)).map(t=>Qr(t,e))}function Qr(e,t){let r=Ns.find(s=>s.id===e)??Ns.find(s=>s.id==="all"),n=t?.colors[r.id],i=t?.textColors?.[r.id];return n||i?{...r,...n?{color:n}:{},...i?{textColor:i}:{}}:r}function en(e,t){return e.textColor==="white"?"#ffffff":e.textColor==="black"?"#000000":t(e.color)}var Lu=new WeakMap;function Lh(e){let t=Lu.get(e),r=Yl();if(t&&t.names===e.names&&t.count===e.names.length&&t.revision===r)return t.keys;let n=new Set(e.names.flatMap(i=>[...So(i)]));return Lu.set(e,{names:e.names,count:e.names.length,revision:r,keys:n}),n}function Oh(e,t,r=ae(new Date)){if(t.kind==="groups")return e.group?Lh(t).has(ee(e.group)):t.includeUngrouped===!0;if(t.kind==="tag"){let n=t.name.toLowerCase();return e.tags?.some(i=>(i.charCodeAt(0)===35?i.slice(1):i).toLowerCase()===n)===!0}if(t.kind==="nogroup")return!e.group;if(t.kind==="sources")return!!e.source&&t.owners.includes(e.source.owner);switch(t.id){case"scheduled":return!!e.dueDate;case"today":return!!e.dueDate&&e.dueDate.slice(0,10)<=r;case"week":return!!e.dueDate&&e.dueDate.slice(0,10)<=Ps(r);case"flagged":return!!e.flagged;case"completed":return e.completed;default:return!0}}function Mu(e,t,r,n=ae(new Date)){return Oh(e,t,n)?t.kind==="smart"&&t.id==="completed"?e.completed:r||!e.completed:!1}function _u(e,t=ae(new Date)){let r={scheduled:0,today:0,week:0,flagged:0,all:0,completed:0},n=Ps(t);for(let i of e){if(i.completed){r.completed++;continue}r.all++,i.flagged&&r.flagged++;let s=i.dueDate?.slice(0,10)??"";s&&(r.scheduled++,s<=t&&r.today++,s<=n&&r.week++)}return r}function Gu(e,t=!0){let r=new Map,n=0;for(let i of e){if(t&&i.completed)continue;let s=ee(i.group??"");r.set(s,(r.get(s)??0)+1),i.group||n++}return{byKey:r,ungrouped:n}}function Ru(e,t){if(t===null)return e.ungrouped;let r=0;for(let n of So(t))r+=e.byKey.get(n)??0;return r}function gt(e){switch(e.kind){case"groups":return`groups:${encodeURIComponent(JSON.stringify({names:e.names,includeUngrouped:e.includeUngrouped===!0}))}`;case"nogroup":return"nogroup";case"tag":return`tag:${e.name}`;case"sources":return`sources:${encodeURIComponent(JSON.stringify(e.owners))}`;default:return e.id}}var Mh=Ns.map(e=>e.id);function tn(e){if(typeof e!="string")return xe;let t=e.trim();if(t==="nogroup")return{kind:"nogroup"};if(t.startsWith("sources:"))try{let r=JSON.parse(decodeURIComponent(t.slice(8))),n=Array.isArray(r)?[...new Set(r.filter(i=>typeof i=="string"&&!!i.trim()))]:[];return n.length?{kind:"sources",owners:n}:xe}catch{return xe}if(t.startsWith("tag:")){let r=t.slice(4).trim();return r?{kind:"tag",name:r}:xe}if(t.startsWith("group:")){let r=t.slice(6).trim();return r?{kind:"groups",names:[r]}:xe}if(t.startsWith("groups:"))try{let r=JSON.parse(decodeURIComponent(t.slice(7)));if(!r||typeof r!="object")return xe;let n=r,i=Array.isArray(n.names)?[...new Set(n.names.filter(a=>typeof a=="string"&&!!a.trim()).map(a=>a.trim()))]:[],s=n.includeUngrouped===!0;return i.length||s?{kind:"groups",names:i,includeUngrouped:s}:xe}catch{return xe}return Mh.includes(t)?{kind:"smart",id:t}:t.startsWith("due:")?{kind:"smart",id:t==="due:today"?"today":"scheduled"}:xe}function Ls(e,t){return gt(e)===gt(t)}function rn(e,t,r){let n=()=>h.runtime.getOrCreate(e,()=>({value:null,listeners:new Set,...r?.()})),i=()=>{let a=n();return a.value===null&&(a.value=t()),a.value},s=a=>{let l=n();return l.listeners.add(a),()=>{l.listeners.delete(a)}};return{cell:n,get:i,peek:()=>n().value,set:a=>{let l=n();l.value=a;for(let p of l.listeners)p(a)},subscribe:s,reset:()=>{n().value=null},use:()=>{let[a,l]=o.useState(i);return o.useEffect(()=>s(l),[]),a}}}var _h=300,Gh=["group","notes","status","location","tags"],$u="panelChip",Uu="pageShowCompleted",za="statusFilter",Ua="dateBreakdown",Ku="smartLists",Fa="pageSearch",ju="pageSort",zu="panelPresentation",Vu=["due","priority","flagged","updated","created","name"];function Fu(e){let t=e&&typeof e=="object"?e:{};return{compact:t.compact!==!1,sortField:Vu.includes(t.sortField)?t.sortField:"due",sortDir:t.sortDir==="asc"?"asc":"desc"}}function Bu(){let e=o.useCallback(()=>Fu(h.settings.get()[zu]),[]),[t,r]=o.useState(e);o.useEffect(()=>h.settings.subscribe(()=>r(e())),[e]);let n=o.useCallback(i=>{r(s=>{let a=Fu({...s,...i});return h.settings.set(zu,a),a})},[]);return[t,n]}function Os(){let e=h.settings.get()[Ua];return e==="weekly"||e==="daily"?e:"monthly"}function Hu(){let[e,t]=o.useState(Os);return o.useEffect(()=>h.settings.subscribe(()=>t(Os())),[]),e}var nn=e=>h.settings.get()[e],Wu=()=>{let e=nn(Fa);return typeof e=="string"?e.slice(0,500):""},_t=rn("todo.view",()=>tn(nn($u)),()=>({history:[],historyIndex:-1})),mr=rn("todo.showCompleted",()=>nn(Uu)===!0),fr=rn("todo.statusFilter",()=>{let e=nn(za),t=Yn(e);return typeof e=="string"&&e!=="all"&&t!=="all"&&h.settings.set(za,t),t}),gr=rn("todo.search",Wu),on=rn("todo.pageSort",()=>Ka(nn(ju)));function Gt(){let e=_t.get(),t=_t.cell();return t.historyIndex<0&&(t.history=[e],t.historyIndex=0),e}function qu(e){_t.set(e),h.settings.set($u,gt(e))}function ot(e){if(Ls(Gt(),e))return;let t=_t.cell();t.history=[...t.history.slice(0,t.historyIndex+1),e].slice(-20),t.historyIndex=t.history.length-1,qu(e)}function Gs(){Gt();let{history:e,historyIndex:t}=_t.cell();return{canGoBack:t>0,canGoForward:t<e.length-1}}function hr(e){Gt();let t=_t.cell(),r=t.historyIndex+e;r<0||r>=t.history.length||(t.historyIndex=r,qu(t.history[r]))}var sn=_t.subscribe;function Yu(){_s();let e=_t.cell();e.history=[],e.historyIndex=-1;for(let t of[_t,mr,fr,gr,on])t.reset()}function Ms(){return Ra(h.settings.get()[Ku])}function Xu(e){h.settings.set(Ku,Ra(e))}function Zu(){let[e,t]=o.useState(Ms);return o.useEffect(()=>h.settings.subscribe(()=>t(Ms())),[]),e}function _s(){let e=gr.cell(),t=e.pending;t&&(e.pending=void 0,clearTimeout(t.timer),t.forget(),e.value!==null&&t.write(e.value))}function Rs(e){let t=gr.cell(),r=e.slice(0,500);if(t.value===r)return;if(gr.set(r),r===""){t.pending&&(clearTimeout(t.pending.timer),t.pending.forget(),t.pending=void 0),h.settings.set(Fa,r);return}t.pending&&clearTimeout(t.pending.timer);let n=h,i=a=>{n.settings.set(Fa,a).catch(()=>{})},s=t.pending?.forget??ye()?.onDispose(_s)??(()=>{});t.pending={timer:setTimeout(_s,_h),write:i,forget:s}}function zs(){return[gr.use(),Rs]}function Ka(e){let t=e&&typeof e=="object"?e:{};return{field:t.field==="auto"||Gh.includes(t.field)||Vu.includes(t.field)?t.field:"auto",dir:t.dir==="desc"?"desc":"asc"}}function Ju(e){let t=Ka(e),r=on.peek();r?.field===t.field&&r.dir===t.dir||(on.set(t),h.settings.set(ju,t))}function Qu(){return[on.use(),Ju]}function Fs(e=Gt()){return{v:1,view:gt(e),showCompleted:mr.get(),statusFilter:fr.get(),search:gr.peek()??Wu(),sort:on.get()}}function $s(e,t=!1){return e.v!==1?!1:(t||ot(tn(e.view)),zt(e.showCompleted===!0),$a(Yn(e.statusFilter)),Rs(typeof e.search=="string"?e.search:""),_s(),Ju(Ka(e.sort)),!0)}function $a(e){let t=Yn(e),r=fr.get();r==="all"&&t==="all"||r!=="all"&&t!=="all"&&r.length===t.length&&r.every((n,i)=>n===t[i])||(fr.set(t),h.settings.set(za,t))}function Rt(){let e=fr.use();return o.useEffect(()=>h.settings.subscribe(()=>$a(fr.get())),[]),[e,$a]}function Us(){let[e,t]=o.useState(Gt);return o.useEffect(()=>sn(t),[]),e}function zt(e){mr.peek()!==e&&(mr.set(e),h.settings.set(Uu,e))}function Ft(){return[mr.use(),()=>zt(!mr.get())]}function Ks(e){let t=e.dueDate?.slice(0,10);if(!t)return!1;let r=h.interop.services.providers(Fo).find(n=>n.owner===h.pluginId)?.providerId;return h.links.open({category:"date",value:t,context:{startTime:e.startTime,endTime:e.endTime,sourceId:r,itemId:e.id}}),!0}function tp(e,t){return Mn(e)?e:t}function Rh(e){let t=[];return e.filePath&&t.push("note"),e.attachments?.length&&t.push("attachment"),e.urls?.length&&t.push("link"),e.location&&t.push("location"),t.length>0?t:void 0}function zh(e,t){return e.dueDate?{badges:Rh(e),icon:"list-todo",id:e.id,documentRef:{pluginId:h.pluginId,sourceId:"tasks",itemId:e.id},title:e.title,date:e.dueDate.slice(0,10),...Se(e)?{endDate:Se(e)}:{},startTime:e.startTime,endTime:e.endTime,completed:e.completed,filePath:e.filePath,tags:e.tags,note:e.note,location:e.location,urls:e.urls,attachments:e.attachments,priority:e.priority,status:e.status,...e.group?{group:e.group}:{},...e.color?{color:e.color}:e.group?{color:_e(e.group,t)}:{}}:null}function op(e){if(!e)return"list-todo";let t=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${e.viewBox.replace(/[^0-9 .-]/g,"")}"><path fill="currentColor" d="${e.path.replace(/[^0-9a-zA-Z .,-]/g,"")}"/></svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(t)}`}var Fh={date:"day",datetime:"start",range:"range"};function $h(e,t){let r=e.source?.schedule;return{icon:op(e.source?.icon),id:e.id,title:e.title,date:e.dueDate.slice(0,10),...Se(e)?{endDate:Se(e)}:{},...e.startTime?{startTime:e.startTime}:{},...e.endTime?{endTime:e.endTime}:{},...e.source?.completable?{completed:e.completed}:{},...e.note?{note:e.note}:{},...e.group?{group:e.group,color:_e(e.group,t)}:{},readOnly:!r,...r?{editableTimes:Fh[r]}:{}}}function Uh(e,t,r){return Xt().filter(n=>n.dueDate&&n.dueDate.slice(0,10)<=t&&(Se(n)??n.dueDate.slice(0,10))>=e).map(n=>$h(n,r))}var Kh=new Set(["date","endDate","startTime","endTime"]);function jh(e,t){return{...e,title:t.title?.trim()||e.title,dueDate:t.date??e.dueDate,endDate:"endDate"in t?t.endDate:e.endDate,startTime:"startTime"in t?t.startTime:e.startTime,endTime:"endTime"in t?t.endTime:e.endTime,note:"note"in t?t.note??"":e.note,location:"location"in t?t.location:e.location,urls:"urls"in t?t.urls:e.urls,attachments:"attachments"in t?t.attachments:e.attachments,group:"group"in t?t.group:e.group,tags:t.tags??e.tags,priority:tp(t.priority,e.priority),filePath:"filePath"in t?t.filePath:e.filePath,...t.completed===void 0?{}:Ce(t.completed?"completed":null),updatedAt:new Date().toISOString()}}function ep(e){let t=e.lastIndexOf("/");return t===-1?e:e.slice(t+1)}var ja="attachment:",Va="url:";function Vh(e){let t=[{id:"open-owner",label:"Open in To-Do",labelKey:"todo.action.openInTodo",icon:"checklist"},{id:"edit",label:"Edit",labelKey:"todo.action.edit",icon:"edit"}],r=[];e.filePath&&r.push({id:"open-note",label:"Open note",labelKey:"todo.action.openNote",description:ep(e.filePath),icon:"note"});let n=e.attachments??[];n.length>0&&r.push({id:"open-attachment",label:"Attachment",labelKey:"todo.action.openAttachment",icon:"attachment",submenu:n.map(s=>({id:`${ja}${s}`,label:ep(s),description:s,icon:"attachment"}))});let i=e.urls??[];return i.length>0&&r.push({id:"open-link",label:"Link",labelKey:"todo.action.openLink",icon:"link",submenu:i.map(s=>({id:`${Va}${s}`,label:s,icon:"link"}))}),e.location&&r.push({id:"show-on-map",label:"Show on map",labelKey:"todo.action.showOnMap",description:e.location.name,icon:"map"}),r.length>0&&t.push(...r),t}async function Bh(e,t){if(t.startsWith(ja)){let r=t.slice(ja.length);return(e.attachments??[]).includes(r)?(h.workspace.openFile(r),!0):!1}if(t.startsWith(Va)){let r=t.slice(Va.length);if(!(e.urls??[]).includes(r))return!1;let n=Bt(r);return n?h.workspace.openFile(n):h.files.openExternalUrl(r),!0}switch(t){case"open-owner":case"edit":return await h.workspace.revealOwnPanel("left_sidebar"),ot(e.completed?{kind:"smart",id:"completed"}:xe),Oe().request(e.id,t==="edit"?"edit":"focus"),!0;case"open-note":return e.filePath?(h.workspace.openFile(e.filePath),!0):!1;case"show-on-map":return e.location?(Lo(e.location),!0):!1;default:return!1}}function rp(){let e=ye(),t=go("calendar-source"),r=0,n=!0,i={integration:{name:"To-Do",version:"2.0.0",author:"nausicaa",description:"Shows dated tasks in Calendar and its agenda. Open, edit, or complete a task directly from its calendar entry.",localized:{de:{name:"To-Do",description:"Zeigt terminierte Aufgaben im Kalender und in der Agenda. \xD6ffne, bearbeite oder erledige eine Aufgabe direkt \xFCber ihren Kalendereintrag."},es:{name:"To-Do",description:"Muestra tareas con fecha en Calendario y su agenda. Abre, edita o completa una tarea desde su entrada del calendario."},fr:{name:"To-Do",description:"Affiche les t\xE2ches dat\xE9es dans Calendrier et son agenda. Ouvrez, modifiez ou terminez une t\xE2che depuis son entr\xE9e du calendrier."},"zh-CN":{name:"To-Do",description:"\u5728\u65E5\u5386\u53CA\u5176\u65E5\u7A0B\u4E2D\u663E\u793A\u5E26\u65E5\u671F\u7684\u4EFB\u52A1\u3002\u53EF\u76F4\u63A5\u4ECE\u65E5\u5386\u6761\u76EE\u6253\u5F00\u3001\u7F16\u8F91\u6216\u5B8C\u6210\u4EFB\u52A1\u3002"}}},list:async({startDate:u,endDate:m,limit:b,cursor:w})=>{let y,x=()=>`${t}:${r}`;if(w){let P;try{P=JSON.parse(w)}catch{throw new Error("Invalid Calendar source cursor.")}if(!P||P.startDate!==u||P.endDate!==m||P.limit!==b||P.revision!==x()||typeof P.cursor!="string"||!P.cursor)throw new Error("Calendar source cursor is stale or belongs to another range.");y=P.cursor}if(e.assertActive(),!n)throw new Error("Calendar source was disposed.");let k=x(),I=await Nl(u,m,b,y);if(e.assertActive(),!n)throw new Error("Calendar source was disposed.");if(w&&k!==x())throw new Error("Calendar source cursor is stale; restart the range.");let z=st(),A=x(),E=I.todos.map(P=>zh(P,z)).filter(P=>!!P);return{items:I.cursor?E:[...E,...Uh(u,m,z)],revision:A,...I.cursor?{cursor:JSON.stringify({startDate:u,endDate:m,limit:b,revision:A,cursor:I.cursor})}:{}}},create:async(u,m)=>{let b=m.title?.trim();if(!b)return!1;let w=new Date().toISOString();return ls({id:go("todo"),title:b,completed:m.completed??!1,priority:tp(m.priority,"normal"),dueDate:u,...m.endDate&&m.endDate>u?{endDate:m.endDate}:{},startTime:m.startTime,endTime:m.endTime,note:m.note??"",location:m.location,urls:m.urls,attachments:m.attachments,group:m.group,tags:m.tags??[],filePath:m.filePath,createdAt:w,updatedAt:w})},update:async(u,m)=>{if(Ie(u)){let w=Object.keys(m).filter(y=>m[y]!==void 0);return w.length===1&&typeof m.completed=="boolean"?Vn(u,m.completed):typeof m.date=="string"&&w.every(y=>Kh.has(y))?Rl(u,{date:m.date,endDate:m.endDate,startTime:m.startTime,endTime:m.endTime}):!1}let b=await He(u);return b?No(b.id,jh(b,m),b.updatedAt):!1},remove:async u=>Ie(u)?!1:cs(u),open:async u=>{let m=nt(u);if(m?.source){await h.workspace.revealOwnPanel("left_sidebar"),ot(m.completed?{kind:"smart",id:"completed"}:{kind:"sources",owners:[m.source.owner]}),Oe().request(m.id,"focus");return}if(Ie(u))return;let b=await He(u);await h.workspace.revealOwnPanel("left_sidebar"),b&&(ot(b.completed?{kind:"smart",id:"completed"}:xe),Oe().request(b.id,"focus"))},configure:()=>h.workspace.openOwnSettings(),actions:async u=>{let m=nt(u);if(m?.source)return[{id:"open-source",label:d("todo.sources.open",{p0:m.source.name}),icon:m.source.icon?op(m.source.icon):"open"}];if(Ie(u))return[];let b=await He(u);return b?Vh(b):[]},runAction:async(u,m)=>{if(Ie(u))return m==="open-source"||m==="edit"?Zt(u):!1;let b=await He(u);return b?Bh(b,m):!1}},s=()=>{h.interop.state.publish(Er,++r)};h.interop.state.publish(Er,r);let a=Dl(s),l=jr(s),p=We(s),c=h.interop.services.provide(Fo,i);return()=>{n=!1,a(),l(),p(),c(),h.interop.state.publish(Er,null)}}var Ba=e=>typeof e=="string"?e:"";function np(e){let t=Ba(e).replace(/\\/g,"/").replace(/^\.\//,"");return t===".valley"||t.startsWith(".valley/")?"":t}function sp(e){let t={cardKind:"todo",open:async(r,n)=>{if(Ba(r.id)&&!n.newTab)return await e.documents.open({pluginId:e.pluginId,sourceId:"tasks",itemId:Ba(r.id)}),!0;let i=np(r.filePath)||np(n.path);return i?e.workspace.openFile(i,void 0,{newTab:n.newTab}):n.newTab?e.workspace.openMainTab({newTab:!0}):e.workspace.revealOwnPanel("left_sidebar"),!0}};return e.interop.extensions.provide(Ni,t)}function St(...e){let t=e.slice().sort().join("\0"),r=o.useMemo(()=>t.split("\0"),[t]),n=o.useCallback(i=>h.subscribeState(r,i),[r]);return o.useSyncExternalStore(n,h.getState,h.getState)}function js(){let e=o.useCallback(s=>h.interop.state.subscribe(wn,s),[]),t=o.useCallback(()=>h.interop.state.get(wn),[]),r=o.useSyncExternalStore(e,t,t),n=r?.rangeStart??null,i=r?.rangeEnd??null;return o.useMemo(()=>({selectedDate:r?.selectedDate??null,selectedDateRange:n&&i?{start:n,end:i}:null}),[i,n,r?.selectedDate])}function ip(){let[e,t]=o.useState(new Set),r=o.useRef(new Set),n=o.useCallback((s,a)=>{let l=new Set(r.current);a?l.add(s):l.delete(s),r.current=l,t(l)},[]),i=o.useCallback(s=>r.current.has(s),[]);return{pendingIds:e,isPending:i,setPending:n}}var Hh="todo.sharedTodos";function Ha(){return h.runtime.getOrCreate(Hh,()=>({todos:[],listeners:new Set}))}function he(){return Ha().todos}function $t(e){let t=Ha();t.todos=e;for(let r of t.listeners)r(e)}function ht(e){let t=Ha();return t.listeners.add(e),()=>{t.listeners.delete(e)}}var Wa="list:",br=e=>h.ui.hasModKey(e)||e.button===1,Wh=e=>`${Wa}${gt(e)}`;function Oo(e){return e?.startsWith(Wa)?tn(e.slice(Wa.length)):null}var ap=e=>e?.pluginId===h.pluginId?e.instanceId:void 0;function Vs(e){if(e.kind==="groups")return e.names.length===1&&!e.includeUngrouped?e.names[0]:d("todo.view.selectedGroups",{count:e.names.length+(e.includeUngrouped?1:0)});if(e.kind==="tag")return`#${e.name}`;if(e.kind==="nogroup")return d("todo.chip.noGroup");if(e.kind==="sources"){let t=e.owners.map(r=>Qe().find(n=>n.owner===r)?.name??r);return t.length===1?t[0]:d("todo.sources.selected",{count:t.length})}return d(Qr(e.id).labelKey)}function yr(e,t){h.workspace.openMainTab({instanceId:Wh(e),title:Vs(e),newTab:t})}function kt(e,t=!1){t||Oo(ap(h.getState().activePluginTab))?yr(e,t):ot(e)}function an(){let e=Us(),{activePluginTab:t}=St("activePluginTab"),r=ap(t);return o.useMemo(()=>Oo(r),[r])??e}function dp(){let e=t=>h.workspace.setMainTabTitle(Vs(t));return e(Gt()),sn(e)}var qh=["today","week","all"],lp=qh.flatMap(e=>[`${e}Todo`,`${e}Completed`]),Yh=e=>({id:e,label:nc(`todo.info.${e}`),labelKey:`todo.info.${e}`,kind:"text"});function Xh(e,t){let r=Ps(t),n={todayTodo:0,todayCompleted:0,weekTodo:0,weekCompleted:0,allTodo:0,allCompleted:0};for(let s of e){let a=s.completed?"Completed":"Todo";n[`all${a}`]++;let l=s.dueDate?s.dueDate.slice(0,10):"";l&&(l<=t&&n[`today${a}`]++,l<=r&&n[`week${a}`]++)}let i={};for(let s of lp){let a=n[s];i[s]={text:`${d(`todo.info.${s}`)} \xB7 ${a}`,value:a}}return i}function cp(){let e=new Set,t=null,r={id:"todo.details",label:"To-Do",labelKey:"manifest.name",pluginViews:!0,items:[{id:"title",label:"Title",labelKey:"details.item.title",kind:"text"},...lp.map(Yh)],defaultItems:["title"],subscribe:a=>(e.add(a),()=>{e.delete(a)}),getSnapshot:()=>{let a=he(),l=ae(),p=h.ui.language();return(!t||t.todos!==a||t.today!==l||t.language!==p)&&(t={todos:a,today:l,language:p,snapshot:{items:Xh(a,l)}}),t.snapshot}},n=h.interop.extensions.provide(_i,r),i=()=>{for(let a of[...e])a()},s=[ht(i),h.subscribeState(["activePluginTab"],i)];return()=>{for(let a of s)a();n(),e.clear()}}function Zh({status:e,style:t}){let r=Ee(e);return t==="filled"?o.createElement("span",{className:"todo-status-pill","data-status":e},ut(e)):o.createElement("span",{className:`todo-status-text ${r.cls}`},o.createElement(Ae,{status:e==="open"?null:e,dotCls:r.cls}),ut(e))}function Bs({status:e}){return o.createElement(Zh,{status:e,style:gc()})}var Jh=[".ttf",".otf",".woff",".woff2"],Qh=[".csv"],eb=[".base"],tb=[".png",".jpg",".jpeg",".gif",".webp",".bmp",".svg",".avif"],ob=[".crw",".cr2",".dng",".nef",".heic",".heif",".tif",".tiff"],rb=[...tb,...ob,".ico",".flavicon"];var nb=[".pdf"],sb=[".mp3",".wav",".m4a",".aac",".flac",".ogg",".oga",".opus",".m4b",".mka",".weba",".3ga"],ib=[".mp4",".mov",".m4v",".mkv",".webm",".ogv",".3gp",".3g2",".f4v"],ab=[".srt",".vtt",".ass"],db=[".stl",".obj",".glb",".gltf"],lb=[".bin",".mtl"];function qa(e){let t=e.split("/").pop()??e,r=t.lastIndexOf(".");return r>0?t.slice(r).toLowerCase():""}var cb={type:"core",id:"valley"},Z=(e,t,r,n,i={})=>({kind:e,icon:t,viewer:r,preview:"full",information:["identity"],editable:e==="text"||e==="code",sortGroup:n,owner:cb,...i});function ub(e){let t={};for(let[r,n]of e)for(let i of r)t[i]=n;return t}var pb=ub([[[".mermaid",".mmd"],Z("diagram","diagram","diagram","documents",{diagramFormat:"mermaid",editable:!0,codeLanguage:"Mermaid"})],[[".puml",".plantuml"],Z("diagram","diagram","diagram","documents",{diagramFormat:"plantuml",editable:!0,codeLanguage:"PlantUML"})],[[".opml"],Z("diagram","outline","diagram","documents",{diagramFormat:"opml"})],[[".mm"],Z("diagram","mindmap","diagram","documents",{diagramFormat:"freemind"})],[[".xmind"],Z("diagram","mindmap","diagram","documents",{diagramFormat:"xmind"})],[Jh,Z("font","font","font","media")],[[".epub",".mobi",".azw3"],Z("ebook","ebook","ebook","documents")],[[".djvu"],Z("djvu","djvu","djvu","documents")],[[".cbz",".cbr"],Z("comic","comic","comic","documents")],[[".md",".markdown"],Z("text","markdown","markdown","notes",{information:["identity","properties","outline"]})],[[".txt",".text"],Z("text","text","text","notes")],[[".json"],Z("json","json","json","data",{editable:!0,codeLanguage:"JSON"})],[[".jsonl"],Z("json","json","jsonl","data",{editable:!0,codeLanguage:"JSONL"})],[Qh,Z("csv","csv","csv","data",{editable:!0,codeLanguage:"CSV"})],[eb,Z("base","base","fallback","data")],[rb,Z("image","image","image","media",{information:["identity","dimensions","exif"]})],[nb,Z("pdf","pdf","pdf","documents",{information:["identity","pages","outline"]})],[sb,Z("audio","audio","audio","media",{information:["identity","media","audio-tags"]})],[ib,Z("video","video","video","media",{information:["identity","media","video-codec"]})],[ab,Z("text","subtitle","text","media")],[db,Z("model3d","model3d","model3d","models",{information:["identity","geometry"]})],[lb,Z("model3d","model3d","model3d","models",{information:["identity","geometry"]})],[[".doc",".docx"],Z("docx","word","docx","documents",{information:["identity","properties","pages"]})],[[".ppt",".pptx"],Z("pptx","powerpoint","pptx","documents",{information:["identity","properties","pages","outline"]})],[[".odt"],Z("docx","word","opendocument","documents")],[[".ods"],Z("csv","excel","opendocument","data")],[[".odp"],Z("pptx","powerpoint","opendocument","documents")],[[".ts",".mts",".cts"],Z("code","code-ts","code","code",{codeLanguage:"TypeScript"})],[[".js",".mjs",".cjs"],Z("code","code-js","code","code",{codeLanguage:"JavaScript"})],[[".tsx"],Z("code","code-react","code","code",{codeLanguage:"TSX"})],[[".jsx"],Z("code","code-react","code","code",{codeLanguage:"JSX"})],[[".py"],Z("code","code-python","code","code",{codeLanguage:"Python"})],[[".css",".scss",".less"],Z("code","code-css","code","code",{codeLanguage:"CSS"})],[[".html",".htm"],Z("code","code-html","code","code",{codeLanguage:"HTML"})],[[".sh",".zsh",".bash",".fish"],Z("code","code-shell","code","code",{codeLanguage:"Shell"})],[[".yaml",".yml"],Z("code","code","code","code",{codeLanguage:"YAML"})],[[".toml"],Z("code","code-toml","code","code",{codeLanguage:"TOML"})],[[".xml"],Z("code","code-xml","code","code",{codeLanguage:"XML"})],[[".swift"],Z("code","code-swift","code","code",{codeLanguage:"Swift"})],[[".rs"],Z("code","code-rust","code","code",{codeLanguage:"Rust"})],[[".go"],Z("code","code-go","code","code",{codeLanguage:"Go"})],[[".java"],Z("code","code-java","code","code",{codeLanguage:"Java"})],[[".c"],Z("code","code-c","code","code",{codeLanguage:"C"})],[[".h"],Z("code","code-header","code","code",{codeLanguage:"C"})],[[".cpp"],Z("code","code-cpp","code","code",{codeLanguage:"C++"})],[[".asm"],Z("code","code-asm","code","code",{codeLanguage:"Assembly"})],[[".tex",".latex"],Z("code","code-latex","code","code",{codeLanguage:"LaTeX",compiledPreview:"pdf"})],[[".sty",".cls"],Z("code","code-latex","code","code",{codeLanguage:"LaTeX"})],[[".bib"],Z("code","code-latex","code","code",{codeLanguage:"BibTeX"})],[[".typ"],Z("code","code-typst","code","code",{codeLanguage:"Typst",compiledPreview:"pdf"})],[[".canvas"],Z("unsupported","canvas","fallback","data",{preview:"metadata",editable:!1})],[[".excalidraw"],Z("unsupported","excalidraw","fallback","documents",{preview:"metadata",editable:!1})],[[".xls",".xlsx"],Z("csv","excel","csv","data",{preview:"full",editable:!1})],[[".zip",".tar",".gz",".7z",".rar"],Z("unsupported","archive","fallback","other",{preview:"metadata",editable:!1})]]),mb=Z("unsupported","file","fallback","other",{preview:"metadata",editable:!1});function fb(e){return pb[qa(e)]??mb}function dn(e){return fb(e).kind}var up="valley-realm",pp="asset";function mp(e){return`${up}://${pp}/${encodeURIComponent(e)}`}var gb={pdf:"todo.fileKind.pdf",image:"todo.fileKind.image",audio:"todo.fileKind.audio",video:"todo.fileKind.video",text:"todo.fileKind.text",code:"todo.fileKind.code",csv:"todo.fileKind.csv",json:"todo.fileKind.json",docx:"todo.fileKind.word",pptx:"todo.fileKind.powerpoint",model3d:"todo.fileKind.model3d"};function hb(e){if(!Number.isFinite(e)||e<0)return"";let t=["B","KB","MB","GB","TB"],r=e,n=0;for(;r>=1024&&n<t.length-1;)r/=1024,n++;let i=n===0||r>=100?0:r>=10?1:2;return`${r.toFixed(i)} ${t[n]}`}function Ya(e){let t=gb[dn(e)];if(t)return d(t);let r=qa(e).replace(".","").toUpperCase();return r?d("todo.fileKind.generic",{p0:r}):d("todo.fileKind.file")}var bb={image:ys,audio:ws,video:vs},Hs=({relPath:e,onRemove:t})=>{let[r,n]=o.useState(null),i=dn(e),s=e.split("/").pop()??e,a=bb[i]??Mt;o.useEffect(()=>{let u=!1;return h.realm.fileInfo(e).then(m=>{u||n(m?.size??null)}),()=>{u=!0}},[e]);let[l,p]=o.useState(0);o.useEffect(()=>h.realm.onChanged(()=>p(u=>u+1)),[]);let c=i==="image"?`${mp(e)}?v=${l}`:null;return o.createElement("div",{className:"todo-attach-card"},o.createElement("button",{className:"todo-attach-open",type:"button",onClick:u=>h.workspace.openFile(e,void 0,{newTab:h.ui.hasModKey(u)}),title:e},o.createElement("span",{className:"todo-attach-copy"},o.createElement("span",{className:"todo-attach-name"},s),o.createElement("span",{className:"todo-attach-meta"},Ya(e),r!==null&&` \xB7 ${hb(r)}`)),o.createElement("span",{className:"todo-attach-thumb"},c?o.createElement("img",{src:c,alt:"",loading:"lazy"}):o.createElement(a,null))),t&&o.createElement("button",{className:"todo-attach-remove",type:"button",onClick:t,title:d("todo.removeAttachment"),"aria-label":d("todo.removeAttachmentOf",{p0:s})},o.createElement(be,null)))};function Ws({value:e,onChange:t,autoFocus:r=!1,disabled:n=!1,bare:i=!1}){let s=o.useRef(null),a=l=>{let p=l.split(/[\s,]+/).map(u=>u.trim().replace(/^#+/,"")).filter(Boolean),c=[...e];for(let u of p)c.some(m=>m.toLowerCase()===u.toLowerCase())||c.push(u);return c.length===e.length?!1:(t(c),!0)};return o.useEffect(()=>{r&&s.current?.focus()},[r]),o.createElement("div",{className:`todo-tags-input${i?" is-bare":""}`,onMouseDown:l=>{l.target===l.currentTarget&&(l.preventDefault(),s.current?.focus())}},e.map(l=>o.createElement("span",{key:l,className:"todo-tags-chip"},o.createElement("span",null,"#",l),o.createElement("button",{type:"button",className:"todo-tags-chip-remove",disabled:n,"aria-label":d("todo.compose.removeTag",{tag:l}),title:d("todo.compose.removeTag",{tag:l}),onClick:()=>{t(e.filter(p=>p!==l)),s.current?.focus()}},o.createElement(be,null)))),o.createElement("input",{ref:s,className:"todo-tags-field",type:"text",disabled:n,placeholder:e.length?"":d("todo.compose.addTags"),"aria-label":d("todo.edit.tags"),autoComplete:"off",spellCheck:!1,onKeyDown:l=>{let p=l.currentTarget;l.nativeEvent.isComposing||(l.key==="Enter"||l.key===","||l.key===" "&&p.value.trim()?(l.preventDefault(),a(p.value)&&(p.value="")):l.key==="Backspace"&&!p.value&&e.length&&(l.preventDefault(),t(e.slice(0,-1))))},onBlur:l=>{a(l.currentTarget.value)&&(l.currentTarget.value="")},onPaste:l=>{let p=l.clipboardData.getData("text/plain");/[\s,]/.test(p.trim())&&(l.preventDefault(),a(l.currentTarget.value+p),l.currentTarget.value="")}}))}var rt=({priority:e})=>o.createElement(e==="high"?Ts:e==="medium"?Cu:e==="low"?Ss:ks,{className:`todo-table-priority-icon todo-priority-${e}`});function wr({name:e,groups:t}){let r=la(e,t);return o.createElement("span",{className:"todo-table-group-pill",title:Bn(e,t),style:{"--todo-group-color":Me(_e(e,t))}},o.createElement("span",{className:"todo-group-dot","aria-hidden":"true"}),o.createElement("span",{className:"todo-table-group-name"},r&&o.createElement("span",{className:"todo-table-group-parent"},r," \xB7 "),e))}function qs({initial:e,onInput:t,onDone:r}){return o.createElement("textarea",{className:"todo-cell-notes",defaultValue:e,rows:7,autoFocus:!0,"aria-label":d("todo.edit.notes"),onChange:n=>t(n.target.value),onKeyDown:n=>{n.key==="Enter"&&h.ui.hasModKey(n)&&(n.preventDefault(),r())}})}function Ys({todo:e,onPatch:t}){let[r,n]=o.useState(e.tags??[]);return o.createElement("div",{className:"todo-cell-editor"},o.createElement(Ws,{value:r,autoFocus:!0,onChange:i=>{n(i),t({tags:i})}}))}function Xs({todo:e,onPatch:t}){let[r,n]=o.useState(e.location);return o.createElement("div",{className:"todo-cell-editor"},o.createElement(pr,{value:r,autoFocus:!0,onChange:i=>{n(i),t({location:i})}}))}function vr(e){return e.split(`
`).map(t=>t.trim()).find(Boolean)??""}var yb={tomorrow:"todo.swipe.tomorrow",weekend:"todo.swipe.thisWeekend",pick:"todo.swipe.date"},wb=["tomorrow","weekend","pick"];function vb(e=ae(new Date)){let t=vo(e);if(!t)return e;let r=t.getDay(),n=r===6?1:(6-r+7)%7||7;return ct(e,n)}function Zs(e,t=ae(new Date)){let r=e.slice(0,10),n=a=>a==="tomorrow"?ct(t,1):a==="weekend"?vb(t):null,i=new Set,s=[];for(let a of wb){let l=n(a);if(l!==null){if(l===r||i.has(l))continue;i.add(l)}s.push({id:a,labelKey:yb[a],date:l})}return s}function Ut(e,t,r){let n=new Set(e.map(ee)),i=t.filter(a=>n.has(ee(a.name)));return[...i.filter(a=>!a.parent||!i.some(l=>l.id===a.parent)).map(a=>{let l=r(a.name),p=i.filter(u=>u.parent===a.id).map(u=>r(u.name));if(!p.length)return l;let c=[l,...p];return{label:a.name,..."color"in l?{color:l.color}:{},...l.type==="radio"?{type:"radio",checked:c.some(u=>u.checked===!0)}:{},submenu:c}}),...e.filter(a=>!at(t,a)).map(r)]}function xb(e,t,r,n){let i=t.source;return h.ui.openMenu([{label:d("todo.sources.open",{p0:i.name}),icon:o.createElement(ft,{icon:i.icon}),onSelect:s=>{Zt(t.id,s?.newTab?{newTab:!0}:void 0)}},...t.dueDate?[{label:d("todo.sources.openInCalendar"),icon:o.createElement(mt,null),onSelect:()=>{Ks(t)}}]:[],...r===null?[]:[{label:d("todo.status.completed"),icon:o.createElement(Xe,null),type:"checkbox",checked:r,onSelect:()=>n({completed:!r})}]],e).then(()=>{})}function fp(e,{todo:t,groupNames:r,setOpenId:n,onEdit:i,onPatch:s,onRequestDelete:a,disabled:l=!1}){if(t.source)return xb(e,t,t.source.completable?t.completed:null,s);let p=Te(t);n(t.id);let c=Zs(t.dueDate??"",ae(new Date));return h.ui.openMenu([{label:d("auto.bae7d5be7082"),icon:o.createElement(Xe,{className:"todo-menu-action-icon"}),enabled:!l,submenu:Nt().map(u=>({label:u.label,icon:o.createElement(Ae,{status:u.status,dotCls:u.cls,color:u.color}),type:"radio",checked:u.status===null?p==="open":p===u.status,onSelect:()=>s(Ce(u.status))}))},{label:d("todo.menu.reschedule"),icon:o.createElement(mt,{className:"todo-menu-action-icon"}),enabled:!l,submenu:c.filter(u=>u.date).map(u=>({label:d(u.labelKey),icon:u.id==="tomorrow"?o.createElement(Yr,{className:"todo-menu-action-icon"}):u.id==="weekend"?o.createElement(xs,{className:"todo-menu-action-icon"}):void 0,onSelect:()=>s({dueDate:u.date})}))},{label:d(t.flagged?"todo.swipe.unflag":"todo.swipe.flag"),icon:o.createElement(we,{className:"todo-menu-action-icon"}),enabled:!l,onSelect:()=>s({flagged:t.flagged?void 0:!0})},{label:d("auto.886cbff9d9df"),icon:o.createElement(wu,{className:"todo-menu-action-icon"}),enabled:!l,submenu:tt.map(u=>({label:Fe(u.id),type:"radio",checked:t.priority===u.id,onSelect:()=>s({priority:u.id})}))},{label:d("todo.menu.moveGroup"),icon:o.createElement(gs,{className:"todo-menu-action-icon"}),enabled:!l,submenu:[{label:d("todo.chip.noGroup"),type:"radio",checked:!t.group,onSelect:()=>s({group:void 0})},...Ut(r,st(),u=>({label:u,type:"radio",checked:t.group===u,onSelect:()=>s({group:u})}))]},{type:"separator"},{label:d("auto.5301648dcf6b"),icon:o.createElement(vu,{className:"todo-menu-action-icon"}),enabled:!l,onSelect:i},{type:"separator"},{label:d("auto.f6fdbe48dc54"),icon:o.createElement(so,{className:"todo-menu-action-icon"}),enabled:!l,danger:!0,onSelect:a}],e).then(()=>{}).finally(()=>n(null))}function Js(e,t){e.target.closest('input, textarea, [contenteditable="true"]')||(e.preventDefault(),e.stopPropagation(),fp({x:e.clientX,y:e.clientY},t))}var gp=({todo:e,groupNames:t,setOpenId:r,onEdit:n,onPatch:i,onRequestDelete:s,disabled:a=!1})=>e.source?o.createElement("span",{className:"todo-flag-mark todo-source-mark",title:d("todo.sources.from",{p0:e.source.name}),"aria-label":d("todo.sources.from",{p0:e.source.name})},o.createElement(ft,{icon:e.source.icon})):o.createElement("div",{className:"todo-menu-wrap"},o.createElement("button",{className:"todo-menu-btn","aria-label":d("auto.047d10fd5b0e"),title:d("auto.6bf5da9c080b"),disabled:a,onClick:l=>{l.stopPropagation(),fp({anchor:l.currentTarget,align:"end"},{todo:e,groupNames:t,setOpenId:r,onEdit:n,onPatch:i,onRequestDelete:s,disabled:a})}},o.createElement(pu,null)));var Tb={image:ys,audio:ws,video:vs};function Xa({onPick:e,onCancel:t,placeholder:r,autoFocus:n=!0}){let i=o.useRef(null),[s,a]=o.useState([]),[l,p]=o.useState(0),[c,u]=o.useState("idle"),m=o.useRef(null),b=o.useRef(0);o.useEffect(()=>{n&&i.current?.focus()},[n]),o.useEffect(()=>()=>{m.current!==null&&window.clearTimeout(m.current)},[]);let w=x=>{m.current!==null&&window.clearTimeout(m.current);let k=++b.current;if(!x.trim()){a([]),u("idle");return}u("searching"),m.current=window.setTimeout(()=>{h.resources.search({query:x.trim(),kinds:["attachment"],limit:6}).then(I=>{k===b.current&&(a(I),p(0),u("done"))},()=>{k===b.current&&(a([]),u("done"))})},150)},y=x=>(x.value??x.id).trim();return o.createElement("div",{className:"todo-file-search"},o.createElement("div",{className:"todo-location-field"},o.createElement(Lt,{className:"todo-location-field-icon"}),o.createElement("input",{ref:i,className:"todo-location-field-input",type:"text",placeholder:r,"aria-label":r,autoComplete:"off",spellCheck:!1,onChange:x=>w(x.currentTarget.value),onKeyDown:x=>{x.nativeEvent.isComposing||(x.key==="ArrowDown"&&s.length?(x.preventDefault(),p(k=>(k+1)%s.length)):x.key==="ArrowUp"&&s.length?(x.preventDefault(),p(k=>k<=0?s.length-1:k-1)):x.key==="Enter"?(x.preventDefault(),s[l]&&e(y(s[l]))):x.key==="Escape"&&(x.preventDefault(),x.stopPropagation(),t?.()))}}),t&&o.createElement("button",{type:"button",className:"todo-file-search-cancel","aria-label":d("auto.77dfd2135f4d"),title:d("auto.77dfd2135f4d"),onClick:t},o.createElement(be,null))),c!=="idle"&&o.createElement("ul",{className:"todo-file-search-hits",role:"listbox","aria-label":r},c==="searching"&&!s.length&&o.createElement("li",{className:"todo-location-status"},d("todo.location.searching")),c==="done"&&!s.length&&o.createElement("li",{className:"todo-location-status"},d("todo.file.noResults")),s.map((x,k)=>{let I=y(x),z=Tb[dn(I)]??Mt,A=I.includes("/")?I.slice(0,I.lastIndexOf("/")):"";return o.createElement("li",{key:x.id,role:"option","aria-selected":k===l},o.createElement("button",{type:"button",className:"todo-file-search-hit"+(k===l?" is-active":""),onMouseDown:E=>E.preventDefault(),onMouseEnter:()=>p(k),onClick:()=>e(I)},o.createElement(z,{className:"todo-file-search-glyph"}),o.createElement("span",{className:"todo-file-search-text"},o.createElement("span",{className:"todo-file-search-name"},x.label||I.split("/").pop()),A&&o.createElement("span",{className:"todo-file-search-folder"},A))))})))}function Sb(e,t,r=.55){return t<=0?0:e*t*r/(t+r*Math.abs(e))}function kb(e,t=.998){return e/1e3*t/(1-t)}function hp(e,t=60){let r=e[e.length-1];if(!r)return 0;let n=r;for(let s=e.length-1;s>=0&&(n=e[s],!(r.t-n.t>=t));s--);let i=r.t-n.t;return i>0?(r.x-n.x)/i*1e3:0}function bp(e,t,r){if(t<=0)return 0;let n=Math.abs(e);if(n<=t)return e;let i=Math.max(20,r-t);return Math.sign(e)*(t+Sb(n-t,i,.2))}function yp(e){if(e.committed)return{target:0,commit:!0};let t=e.openWidth;if(t<=0)return{target:0,commit:!1};let r=e.offset<0?-1:1,n=Math.abs(e.offset),i=Math.max(-t,Math.min(t,kb(e.velocity*r))),s=n+i;return{target:Math.abs(s-t)<Math.abs(s)?r*t:0,commit:!1}}function wp(e,t,r,n,i,s){let a=Math.min(Math.max(n,.008333333333333333),.03333333333333333),l=(2*Math.PI/i)**2,p=2*s*Math.sqrt(l),c=t+(-l*(e-r)-p*t)*a,u=e+c*a,m=Math.abs(u-r)<.5&&Math.abs(c)<20;return{value:m?r:u,velocity:m?0:c,done:m}}function Za(e,t,r){let n=t.length;if(!n)return{buttonWidth:0,labelled:!1,openWidth:0,commitPoint:0};let i=e>88,s=i?e-88:n*48,a=Math.max(56,Math.ceil(Math.max(...t))+22),l=n*a<=s+(r?24:0),p=l?a:48,c=Math.min(n*p,Math.max(s,n*32)),u=i?Math.min(Math.max(e*.8,c+56),e-24):c+56;return{buttonWidth:p,labelled:l,openWidth:c,commitPoint:u}}var vp=.22,xp=.18,Eb=.8,Qs=.9,Cb=400,Db=80,Ab=10,Ib=5,Nb=4,Pb=3,Lb=.5,Ob=6,Mb=["left","right"],Tp={buttonWidth:0,labelled:!1,openWidth:0,commitPoint:0};function _b(e,t,r,n,i,s){return{kind:e,pointerId:t,originX:r,originY:n,base:i,origin:s,live:!1,distance:0,peak:0,previous:0,decay:0,crossed:!1,ended:!1}}function Gb(e,t){let r={today:o.createElement(Yr,null),tomorrow:o.createElement(Yr,null),weekend:o.createElement(xs,null),pick:o.createElement(mt,null)};return e.map(n=>({key:n.id,label:d(n.labelKey),cls:`todo-swipe-action todo-swipe-${n.id}`,icon:r[n.id],run:i=>{n.date?t.reschedule(n.date):t.pickDate(i)}}))}var cn=null;function Sp(e){if(cn===e)return;let t=cn;cn=e,t?.close()}function kp(e){cn===e&&(cn=null)}var xr;function Ep(e,t){if(xr===void 0)try{xr=document.createElement("canvas").getContext("2d")}catch{xr=null}return xr?(xr.font=t,xr.measureText(e).width):e.length*7}var Rb=()=>typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,ln=e=>e>0?"left":e<0?"right":null,Cp=({todo:e,disabled:t,actions:r,onEngage:n,children:i})=>{let s=o.useRef(null),a=o.useRef(null),l=o.useRef({left:null,right:null}),p=o.useRef(0),c=o.useRef(null),u=o.useRef(null),m=o.useRef([]),b=o.useRef(!1),w=o.useRef(null),y=o.useRef(null),x=o.useRef({velocity:0,target:0,response:vp,damping:Qs}),k=o.useRef({left:"",right:""}),I=o.useMemo(()=>Gb(Zs(e.dueDate??"",ae(new Date)),r),[e.dueDate,r]),z=o.useMemo(()=>[{key:"flag",label:d(e.flagged?"todo.swipe.unflag":"todo.swipe.flag"),cls:"todo-swipe-action todo-swipe-flag",icon:o.createElement(we,null),run:()=>r.toggleFlag()},{key:"details",label:d("todo.details"),cls:"todo-swipe-action todo-swipe-details",icon:o.createElement(mu,null),run:()=>r.openDetails()},{key:"delete",label:d("todo.swipe.delete"),cls:"todo-swipe-action todo-swipe-delete",icon:o.createElement(so,null),run:()=>r.remove()}],[r,e.flagged]),A={left:I,right:z},[E,P]=o.useState(()=>({rowWidth:0,left:Tp,right:Tp})),F=o.useRef(E);F.current=E;let j=()=>{let f=s.current?.querySelector(".todo-swipe-action");if(!f||typeof getComputedStyle!="function")return"13px sans-serif";let S=getComputedStyle(f);return`${S.fontWeight} ${S.fontSize} ${S.fontFamily}`},H=()=>{let f=s.current?.clientWidth??0,S=j(),T=F.current,O={rowWidth:f,left:Za(f,I.map(Q=>Ep(Q.label,S)),T.left.labelled),right:Za(f,z.map(Q=>Ep(Q.label,S)),T.right.labelled)};F.current=O;let K=Q=>T[Q].openWidth!==O[Q].openWidth||T[Q].labelled!==O[Q].labelled;return(T.rowWidth!==f||K("left")||K("right"))&&P(O),O},J=o.useRef(H);J.current=H,o.useEffect(()=>{J.current()},[I,z]);let V=f=>{let S=ln(f);return!S||S!==u.current?!1:Math.abs(f)>=F.current[S].commitPoint},M=(f,S=!1)=>{p.current=f,S&&f!==0?Sp(U.current):f===0&&kp(U.current);let T=s.current,O=a.current;if(!T||!O)return;O.style.transform=f?`translate3d(${f}px, 0, 0)`:"";let K=ln(f),Q=F.current,ie=V(f);T.classList.toggle("open",f!==0),T.classList.toggle("committed",ie);for(let ce of Mb){let te=l.current[ce];if(!te)continue;let fe=K===ce;te.classList.toggle("committed",fe&&ie);let Ze=fe?ie?"100%":`${Math.max(Q[ce].openWidth,Math.abs(f))}px`:`${f===0?Q[ce].openWidth:0}px`,Ke=`${Ze}|${fe}`;k.current[ce]!==Ke&&(k.current[ce]=Ke,te.style.width=Ze,te.setAttribute("aria-hidden",String(!fe)))}};o.useLayoutEffect(()=>M(p.current));let v=()=>{w.current!=null&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(w.current),w.current=null},C=(f,S,T,O)=>{if(v(),f!==0&&Sp(U.current),p.current===f||Rb()||typeof requestAnimationFrame!="function"){M(f);return}x.current={velocity:S,target:f,response:T,damping:O};let K=0,Q=ie=>{let ce=K?(ie-K)/1e3:.016666666666666666;K=ie;let te=x.current,fe=wp(p.current,te.velocity,te.target,ce,te.response,te.damping);te.velocity=fe.velocity,M(fe.value),w.current=fe.done?null:requestAnimationFrame(Q)};w.current=requestAnimationFrame(Q)},D=o.useRef(()=>{});D.current=()=>{c.current=null,C(0,0,xp,Qs)};let N=o.useCallback(()=>D.current(),[]),U=o.useRef({close:()=>D.current()}),$=()=>{v(),c.current=null,y.current!=null&&window.clearTimeout(y.current),y.current=null,M(0)},W=o.useRef($);W.current=$;let q=f=>{let S=F.current,T=ln(f);if(!T)return 0;let O=c.current?.origin;if(O&&T!==O)return 0;let K=S[T],Q=T===u.current?K.commitPoint:K.openWidth;return bp(f,Q,S.rowWidth)},_=(f,S,T,O,K)=>{v(),H();let Q=p.current,ie=ln(Q),ce=Math.abs(Q)>8?ie:null;u.current=ie&&Math.abs(Q)>=F.current[ie].openWidth-1?ie:null,c.current=_b(f,S,T,O,Q,ce),m.current=[{x:Q,t:K}]},B=(f,S)=>{let T=c.current;!T||T.ended||(T.live||(T.live=!0,v(),n?.()),m.current.push({x:f,t:S}),m.current.length>Ob&&m.current.shift(),M(q(f),!0),V(p.current)&&(T.crossed=!0))},G=f=>{let S=c.current;if(!S||S.ended)return;if(S.ended=!0,!S.live){c.current=null;return}let T=()=>{S.kind==="pointer"&&(c.current=null)},O=hp(m.current),K=p.current,Q=ln(K);if(!Q){T(),M(0);return}let ie=F.current[Q],ce=f&&V(K),te=yp({offset:K,velocity:O,openWidth:ie.openWidth,committed:ce});if(T(),te.commit){let fe=Q==="left"?".todo-swipe-tray-left button":".todo-swipe-tray-right button:last-child",Ze=s.current?.querySelector(fe),Ke=A[Q],it=Q==="left"?Ke[0]:Ke[Ke.length-1];C(0,O,xp,Qs),it?.run(Ze??s.current);return}C(te.target,O,vp,Math.abs(O)>Cb?Eb:Qs)};o.useEffect(()=>N(),[e.dueDate,e.flagged,N]),o.useEffect(()=>{let f=U.current;return()=>{v(),y.current!=null&&window.clearTimeout(y.current),kp(f)}},[]),o.useEffect(()=>{let f=s.current,S=f?.ownerDocument.defaultView?.ResizeObserver??globalThis.ResizeObserver;if(!f||!S)return;let T=0,O=new S(()=>{let K=f.clientWidth,Q=T!==K;T=K,J.current(),Q&&p.current!==0&&W.current()});return O.observe(f),()=>O.disconnect()},[]);let L=o.useRef({disabled:t,begin:_,move:B,end:G});L.current={disabled:t,begin:_,move:B,end:G},o.useEffect(()=>{let f=s.current;if(!f)return;let S=()=>{y.current!=null&&window.clearTimeout(y.current),y.current=null},T=()=>{y.current=null,c.current?.kind==="wheel"&&(L.current.end(!0),c.current=null)},O=K=>{let Q=L.current;if(Q.disabled||Math.abs(K.deltaX)<=Math.abs(K.deltaY)||K.deltaX===0)return;K.preventDefault();let ie=K.deltaMode===WheelEvent.DOM_DELTA_LINE?16:K.deltaMode===WheelEvent.DOM_DELTA_PAGE?f.clientWidth:1,ce=-K.deltaX*ie,te=c.current;(!te||te.kind!=="wheel")&&(Q.begin("wheel",-1,0,0,K.timeStamp),te=c.current),S(),y.current=window.setTimeout(T,Db);let fe=Math.abs(ce),Ze=te.previous;te.previous=fe;let Ke=te.live&&(te.ended||te.origin!==null&&p.current===0),it=fe>=Ze+Ib,je=te.distance!==0&&Math.sign(ce)!==Math.sign(te.distance)&&fe>=Nb;if(Ke&&(it||je)&&(Q.end(!1),Q.begin("wheel",-1,0,0,K.timeStamp),te=c.current,te.previous=fe),te.ended)return;if(te.decay=fe<Ze?te.decay+1:0,te.peak=Math.max(te.peak,fe),te.distance+=ce,te.live&&te.peak>=Ab&&te.decay>=Pb&&fe<te.peak*Lb){Q.end(te.crossed);return}!te.live&&Math.abs(te.distance)<8||Q.move(te.base+te.distance,K.timeStamp)};return f.addEventListener("wheel",O,{passive:!1}),()=>{f.removeEventListener("wheel",O),S()}},[]);let g=(f,S)=>o.createElement("div",{ref:T=>{l.current[f]=T},className:`todo-swipe-tray todo-swipe-tray-${f} ${E[f].labelled?"labelled":"icons"}`,"aria-hidden":!0,style:{width:`${E[f].openWidth}px`}},S.map(T=>o.createElement("button",{key:T.key,type:"button",className:T.cls,tabIndex:-1,title:T.label,"aria-label":T.label,onClick:O=>{O.stopPropagation(),N(),T.run(O.currentTarget)}},T.icon,o.createElement("span",null,T.label))));return o.createElement("div",{ref:s,className:"todo-swipe","data-visible-key":e.id,onPointerDown:f=>{t||f.pointerType==="mouse"&&f.button!==0||f.target.closest(".todo-swipe-tray")||_("pointer",f.pointerId,f.clientX,f.clientY,f.timeStamp)},onPointerMove:f=>{let S=c.current;if(!S||S.kind!=="pointer"||S.pointerId!==f.pointerId)return;let T=f.clientX-S.originX,O=f.clientY-S.originY;if(!S.live){if(Math.abs(O)>Math.abs(T)){f.currentTarget.hasPointerCapture?.(f.pointerId)&&f.currentTarget.releasePointerCapture(f.pointerId),c.current=null;return}if(Math.abs(T)<8)return;b.current=!0,f.currentTarget.setPointerCapture?.(f.pointerId)}f.preventDefault(),B(S.base+T,f.timeStamp)},onPointerUp:f=>{let S=c.current;!S||S.kind!=="pointer"||S.pointerId!==f.pointerId||(f.currentTarget.hasPointerCapture?.(f.pointerId)&&f.currentTarget.releasePointerCapture(f.pointerId),S.live&&B(S.base+(f.clientX-S.originX),f.timeStamp),G(!0))},onPointerCancel:f=>{let S=c.current;!S||S.kind!=="pointer"||S.pointerId!==f.pointerId||(f.currentTarget.hasPointerCapture?.(f.pointerId)&&f.currentTarget.releasePointerCapture(f.pointerId),N())},onClickCapture:f=>{let S=!!f.target.closest(".todo-swipe-tray");if(S&&(b.current=!1),b.current&&!S){b.current=!1,f.stopPropagation(),f.preventDefault();return}p.current&&!S&&(f.stopPropagation(),f.preventDefault(),N())}},I.length>0&&g("left",I),o.createElement("div",{ref:a,className:"todo-swipe-surface"},i),z.length>0&&g("right",z))};function un(e,t,r){let n=Te(t);h.ui.openMenu(Nt().map(i=>({label:i.label,icon:o.createElement(Ae,{status:i.status,dotCls:i.cls,color:i.color}),type:"radio",checked:i.status===null?n==="open":i.status===n,onSelect:()=>r(Ce(i.status))})),{anchor:e})}function zb(e){return xo({dueDate:e.dueDate?.slice(0,10)??"",endDate:e.endDate,startTime:e.startTime,endTime:e.endTime})}function ei({todo:e,onPatch:t}){let[r,n]=o.useState(()=>zb(e)),[i,s]=o.useState("start"),{DateTimePicker:a,TimeField:l}=h.ui.settings,p=Se(r),c=x=>{let k=xo(_n(r,{...r,...x}));k.dueDate||Object.assign(k,{endDate:void 0,startTime:void 0,endTime:void 0}),n(k),t({dueDate:k.dueDate,endDate:k.endDate,startTime:k.startTime,endTime:k.endTime})},u=ae(),m=x=>Ge(x,u,{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},h.ui.language(),h.getState().dateFormat),b=(x,k,I,z=!1)=>o.createElement("button",{type:"button",role:"tab",className:"todo-schedule-side","aria-selected":i===x,disabled:z,onClick:()=>s(x)},o.createElement("span",{className:"todo-schedule-side-label"},k),o.createElement("span",{className:"todo-schedule-side-day"},I||"\u2013")),w=o.createElement(l,{value:r.startTime??"",disabled:!r.dueDate,ariaLabel:d("auto.88d8206d586a"),placeholder:d("auto.88d8206d586a"),onChange:x=>c({startTime:x||void 0,...x?{}:{endTime:void 0}})}),y=o.createElement(l,{value:r.endTime??"",disabled:!r.startTime,ariaLabel:d("auto.cd7800da7f4f"),placeholder:d("auto.cd7800da7f4f"),onChange:x=>{if(x&&!p&&r.startTime&&x<=r.startTime){n({...r});return}c({endTime:x||void 0})}});return o.createElement("div",{className:"todo-cell-editor todo-schedule"},o.createElement("div",{className:"todo-schedule-ends",role:"tablist","aria-label":d("todo.edit.schedule")},b("start",d("todo.schedule.start"),r.dueDate?m(r.dueDate):""),b("end",d("todo.schedule.end"),p?m(p):r.dueDate?d("todo.schedule.sameDay"):"",!r.dueDate),w,y),i==="start"?o.createElement(a,{key:"start",mode:"date",value:r.dueDate,ariaLabel:d("todo.field.dueDate"),autoFocus:!0,onChange:x=>c({dueDate:x})}):o.createElement(a,{key:"end",mode:"date",value:p??r.dueDate,min:r.dueDate,clearable:!!p,ariaLabel:d("todo.field.endDate"),autoFocus:!0,onChange:x=>c({endDate:x&&x>r.dueDate?x:void 0})}))}function Qa(e,t=500,r){let n=o.useRef(e);n.current=e;let i=o.useRef(null),s=o.useRef(!1),a=o.useRef(null),l=o.useRef(0),p=o.useRef(r);p.current=r;let c=o.useCallback(async()=>{if(s.current)return;let u=i.current;if(u!==null){i.current=null,s.current=!0;try{let m=await n.current(u);!m&&i.current===null&&(i.current=u),m?l.current=0:l.current+=1}catch{i.current===null&&(i.current=u),l.current+=1}finally{s.current=!1,i.current!==null&&l.current<3?a.current=window.setTimeout(()=>{c()},250):i.current!==null&&p.current?.()}}},[]);return o.useEffect(()=>()=>{a.current!=null&&window.clearTimeout(a.current),c()},[c]),o.useCallback(u=>{i.current=u,l.current=0,a.current!=null&&window.clearTimeout(a.current),a.current=window.setTimeout(()=>{a.current=null,c()},t)},[c,t])}function Fb({value:e,onCommit:t,ariaLabel:r,placeholder:n,type:i="text",className:s}){let[a,l]=o.useState(e),p=o.useRef(!1);o.useEffect(()=>{p.current||l(e)},[e]);let c=()=>{a!==e&&t(a)};return o.createElement("input",{className:s,type:i,value:a,"aria-label":r,placeholder:n,onFocus:()=>{p.current=!0},onChange:u=>l(u.target.value),onBlur:()=>{p.current=!1,c()},onKeyDown:u=>{u.key==="Enter"&&u.currentTarget.blur(),u.key==="Escape"&&(l(e),u.currentTarget.blur())}})}function $b(e){let t=h.runtime.getOrCreate("todo.detailDrafts",()=>new Map),r=t.get(e);return r||(r={value:{title:null,note:null,tags:null,error:""},listeners:new Set},t.set(e,r)),r}var Ub=({todoId:e,c:t,close:r})=>{let[n,i]=o.useState(he);o.useEffect(()=>ht(i),[]);let s=n.find(g=>g.id===e),a=Il(e),l=wt(),[p,c]=o.useState(!1),[u,m]=o.useState(!1),[b,w]=o.useState(!1),[y,x]=o.useState(!1),k=o.useRef(null),[I,z]=o.useState(""),A=$b(e),E=o.useSyncExternalStore(o.useCallback(g=>(A.listeners.add(g),()=>{A.listeners.delete(g)}),[A]),()=>A.value,()=>A.value),P=o.useCallback(g=>{A.value={...A.value,...g};for(let f of A.listeners)f()},[A]),F=E.title,j=g=>P({title:g}),H=()=>P({error:d("todo.error.saveDraft")});o.useEffect(()=>{A.revision||A.loadingRevision||(A.loadingRevision=h.documents.read({pluginId:"todo",sourceId:"tasks",itemId:e}).then(g=>{g&&!A.revision&&(A.revision={expectedRevision:g.revision,realmGeneration:g.realmGeneration})}).catch(()=>{P({error:d("todo.error.saveDraft")})}).finally(()=>{A.loadingRevision=void 0}))},[A,e,P]);let J=async g=>(A.revision||await A.loadingRevision,A.revision?t.patchTodo(e,g,A.revision):!1),V=Qa(async g=>{let f=g.trim()?await J({title:g}):!0;return f&&A.value.title===g&&P({title:null,error:""}),f},500,H),M=Qa(async g=>{let f=await J({note:g});return f&&A.value.note===g&&P({note:null,error:""}),f},500,H),v=Qa(async g=>{let f=JSON.parse(g),S=await J({tags:f});return S&&JSON.stringify(A.value.tags)===g&&P({tags:null,error:""}),S},0,H);if(o.useEffect(()=>{!s&&!t.loading&&r()},[s,t.loading,r]),!s)return null;let C=g=>{J(g).then(f=>{f||H()})},D=g=>{P({tags:g}),v(JSON.stringify(g))},N=g=>C({attachments:g.length?g:void 0}),U=g=>C({urls:g.length?g:void 0}),$=ze(l);k.current||(k.current=structuredClone(s));let W=()=>{let g=k.current;g&&(V(g.title),M(g.note),C({tags:g.tags,status:g.status,completed:g.completed,priority:g.priority,dueDate:g.dueDate,endDate:g.endDate,startTime:g.startTime,endTime:g.endTime,group:g.group,location:g.location,flagged:g.flagged,attachments:g.attachments,urls:g.urls,filePath:g.filePath})),P({title:null,note:null,tags:null,error:""}),r()},q=Te(s),_=ae(),B=Gn(s,g=>Ge(g,_,{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},h.ui.language(),h.getState().dateFormat)),G=(g,f,S,T=300)=>{h.ui.openPopover(S,{anchor:g,align:"start",gap:4},{className:"todo-cell-popover",ariaLabel:f,width:T})},L=(g,f,S,T,O,K="")=>o.createElement("button",{key:g,type:"button",className:`todo-sheet-chip${S?"":" is-empty"}${K?` ${K}`:""}`,"aria-label":S?`${T}: ${S}`:T,title:g==="place"&&s.location?s.location.name:void 0,onClick:Q=>O(Q.currentTarget)},f,o.createElement("span",null,S||T));return o.createElement(h.ui.Modal,{title:d("todo.edit.title"),size:"medium",bodyClassName:"todo-detail-body todo-sheet-body",onClose:r,footer:o.createElement("div",{className:"todo-detail-footer"},o.createElement("button",{type:"button",className:"todo-sheet-delete",onClick:()=>{r(),ro(s,t.removeTodo).then(g=>{g||t.openDetail(s.id)})}},o.createElement(so,null),d("auto.f6fdbe48dc54")),o.createElement("button",{type:"button",className:"todo-sheet-cancel",onClick:W},d("auto.77dfd2135f4d")),o.createElement("button",{type:"button",className:"btn-primary",onClick:r},d("todo.edit.done")))},o.createElement("div",{className:"todo-sheet"},E.error&&o.createElement("p",{role:"alert"},E.error),o.createElement("div",{className:"todo-sheet-head"},o.createElement("button",{type:"button",className:"todo-sheet-status","data-status":q,title:ut(q),"aria-label":`${d("auto.bae7d5be7082")}: ${ut(q)}`,onClick:g=>un(g.currentTarget,s,f=>C(f))},o.createElement(Ae,{status:q==="open"?null:q,dotCls:Ee(q).cls})),o.createElement("input",{className:"todo-sheet-title","data-modal-initial-focus":"true",value:F??s.title,"aria-label":d("auto.c5e8306a511f"),onChange:g=>{j(g.target.value),V(g.target.value)},onBlur:()=>{F===s.title&&j(null)},onKeyDown:g=>{g.key==="Enter"&&r()}}),o.createElement("button",{className:`todo-sheet-flag${s.flagged?" on":""}`,type:"button",onClick:()=>C({flagged:s.flagged?void 0:!0}),"aria-pressed":!!s.flagged,title:d("todo.flag"),"aria-label":d("todo.flag")},o.createElement(we,null))),o.createElement("textarea",{className:"todo-sheet-notes",value:E.note??s.note,"aria-label":d("todo.edit.notes"),placeholder:d("todo.sheet.notesPlaceholder"),rows:3,onChange:g=>{let f=g.target.value;P({note:f}),M(f)}}),o.createElement("div",{className:"todo-sheet-chips"},L("status",o.createElement(Ae,{status:q==="open"?null:q,dotCls:Ee(q).cls}),q==="open"?"":ut(q),d("auto.bae7d5be7082"),g=>un(g,s,f=>C(f))),L("due",o.createElement(mt,null),B,d("todo.sheet.date"),g=>G(g,d("todo.edit.schedule"),()=>o.createElement(ei,{todo:s,onPatch:C}),280),s.dueDate&&Wt(s)<_&&!s.completed?"is-overdue":""),L("group",o.createElement("span",{className:"todo-sheet-dot",style:s.group?{background:Me(_e(s.group,l))}:void 0}),s.group??"",d("todo.edit.group"),g=>{h.ui.openMenu([{label:d("todo.chip.noGroup"),type:"radio",checked:!s.group,onSelect:()=>C({group:void 0})},...Ut($,l,f=>({label:f,type:"radio",checked:s.group===f,color:_e(f,l),onSelect:()=>C({group:f})}))],{anchor:g,align:"start"})}),L("place",o.createElement(Ue,null),s.location?.name.split(",")[0].trim()??"",d("todo.sheet.place"),g=>G(g,d("todo.location"),()=>o.createElement(Kb,{todo:s,onPatch:C}),320)),L("priority",o.createElement(rt,{priority:s.priority}),s.priority==="normal"?"":Fe(s.priority),d("auto.886cbff9d9df"),g=>{h.ui.openMenu(tt.map(f=>({label:Fe(f.id),icon:o.createElement(rt,{priority:f.id}),type:"radio",checked:s.priority===f.id,onSelect:()=>C({priority:f.id})})),{anchor:g,align:"start"})})),o.createElement(Ws,{value:E.tags??s.tags??[],onChange:D,bare:!0}),((s.attachments??[]).length>0||p)&&o.createElement("div",{className:"todo-sheet-section todo-sheet-attachments"},(s.attachments??[]).map(g=>o.createElement(Hs,{key:g,relPath:g,onRemove:()=>N((s.attachments??[]).filter(f=>f!==g))})),p&&o.createElement(Xa,{placeholder:d("todo.file.searchAttachment"),onCancel:()=>c(!1),onPick:g=>{(s.attachments??[]).includes(g)||N([...s.attachments??[],g]),c(!1)}})),((s.urls??[]).length>0||u||s.filePath||b)&&o.createElement("div",{className:"todo-sheet-section"},s.filePath&&o.createElement("div",{className:"todo-detail-url-card"},o.createElement("button",{className:"todo-detail-url-open",type:"button",title:s.filePath,onClick:g=>h.workspace.openFile(s.filePath,void 0,{newTab:h.ui.hasModKey(g)})},o.createElement(Mt,null),o.createElement("span",null,s.filePath.split("/").pop()),o.createElement("span",{className:"todo-sheet-muted"},d("todo.linkedFile"))),o.createElement("button",{className:"todo-detail-url-remove",type:"button",title:d("todo.sheet.unlinkFile"),"aria-label":d("todo.sheet.unlinkFile"),onClick:()=>C({filePath:void 0})},o.createElement(be,null))),b&&!s.filePath&&o.createElement(Xa,{placeholder:d("todo.file.searchLinked"),onCancel:()=>w(!1),onPick:g=>{C({filePath:g}),w(!1)}}),(s.urls??[]).map(g=>o.createElement("div",{className:"todo-detail-url-card",key:g},o.createElement("button",{className:"todo-detail-url-open",type:"button",title:g,onClick:f=>{let S=Bt(g);S?h.workspace.openFile(S,void 0,{newTab:h.ui.hasModKey(f)}):h.files.openExternalUrl(g)}},o.createElement(Ot,null),o.createElement("span",null,ed(g))),o.createElement("button",{className:"todo-detail-url-remove",type:"button",title:d("todo.removeUrl"),"aria-label":d("todo.removeUrlOf",{p0:g}),onClick:()=>U((s.urls??[]).filter(f=>f!==g))},o.createElement(be,null)))),u&&o.createElement(Fb,{className:"todo-detail-link-input todo-detail-url",value:I,onCommit:g=>{let f=Zi(g);f&&!(s.urls??[]).includes(f)&&U([...s.urls??[],f]),z(""),m(!1)},placeholder:d("todo.urlPlaceholder"),ariaLabel:d("todo.url")})),y&&a.length>0&&o.createElement("ol",{className:"todo-activity-list todo-sheet-section"},[...a].reverse().map((g,f)=>o.createElement("li",{key:`${g.changedAt}:${f}`},o.createElement("span",null,ut(g.from)," \u2192 ",ut(g.to)),o.createElement("time",{dateTime:g.changedAt},new Date(g.changedAt).toLocaleString(h.ui.language()))))),o.createElement("div",{className:"todo-sheet-adds"},o.createElement("button",{className:"todo-detail-add",type:"button",onClick:()=>c(!0)},o.createElement(ao,null)," ",d("todo.sheet.attachment")),o.createElement("button",{className:"todo-detail-add",type:"button",onClick:()=>m(!0)},o.createElement(Ot,null)," ",d("todo.sheet.link")),!s.filePath&&o.createElement("button",{className:"todo-detail-add",type:"button",onClick:()=>w(!0)},o.createElement(Mt,null)," ",d("todo.linkedFile")),a.length>0&&o.createElement("button",{className:"todo-detail-add todo-sheet-activity",type:"button","aria-expanded":y,onClick:()=>x(g=>!g)},d("todo.activity")," (",a.length,")"))))};function Kb({todo:e,onPatch:t}){let[r,n]=o.useState(e.location);return o.createElement("div",{className:"todo-cell-editor"},o.createElement(pr,{value:r,autoFocus:!0,onChange:i=>{n(i),t({location:i})}}))}function ed(e){try{let t=new URL(e),r=`${t.pathname==="/"?"":t.pathname}${t.search}${t.hash}`;return`${t.hostname.replace(/^www\./,"")}${r}`}catch{return e}}var ti=({c:e})=>e.editingId?o.createElement(Ub,{key:e.editingId,todoId:e.editingId,c:e,close:e.closeDetail}):null;var ri="todo.task",Ip=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22ZM17.4571 9.45711L11 15.9142L6.79289 11.7071L8.20711 10.2929L11 13.0858L16.0429 8.04289L17.4571 9.45711Z"/></svg>')}`,lo=256,oi=15,Np=2,Pp=19,Dp=180,Ap=330;function Lp(){return h.runtime.getOrCreate("todo.taskMap",()=>({tiles:new Map,places:new Map}))}function jb(e,t,r){let{tiles:n}=Lp(),i=`${e}/${t}/${r}`,s=n.get(i);return s||(s=h.backend.call("map.tile",{z:e,x:t,y:r}).then(a=>`data:image/png;base64,${a}`),s.catch(()=>{n.get(i)===s&&n.delete(i)}),n.set(i,s),n.size>160&&n.delete(n.keys().next().value)),s}function Vb(e){let{places:t}=Lp(),r=t.get(e);return r||(r=h.resources.search({query:e,kinds:["place"],limit:1}).then(n=>{let i=Number(n[0]?.metadata?.longitude),s=Number(n[0]?.metadata?.latitude);return Number.isFinite(i)&&Number.isFinite(s)?{lat:s,lng:i}:null},()=>null),t.set(e,r)),r}function td({lat:e,lng:t},r){let n=lo*2**r,i=Math.max(-85.0511,Math.min(85.0511,e))*Math.PI/180;return{x:(t+180)/360*n,y:(1-Math.log(Math.tan(i)+1/Math.cos(i))/Math.PI)/2*n}}function od(e){let t=e.documentElement,r=t.style.colorScheme.trim()||t.getAttribute("data-theme")||"";return r==="dark"||r==="light"?r==="dark":e.defaultView?.matchMedia?.("(prefers-color-scheme: dark)").matches===!0}function Bb({z:e,x:t,y:r,style:n}){let[i,s]=o.useState("");return o.useEffect(()=>{let a=!0;return s(""),jb(e,t,r).then(l=>{a&&s(l)},()=>{}),()=>{a=!1}},[e,t,r]),i?o.createElement("img",{className:"todo-task-map-tile",src:i,alt:"",draggable:!1,style:n}):null}function rd(e,t){let r=Math.max(Np,Math.min(Pp,e.zoom+t)),n=2**(r-e.zoom);return{zoom:r,x:e.x*n,y:e.y*n}}function Hb({location:e,point:t}){let r=o.useRef(null),[n,i]=o.useState(()=>od(document)),[s,a]=o.useState(()=>({zoom:oi,...td(t,oi)}));o.useEffect(()=>a({zoom:oi,...td(t,oi)}),[t.lat,t.lng]),o.useLayoutEffect(()=>{let y=r.current?.ownerDocument;if(!y)return;i(od(y));let x=y.defaultView?.MutationObserver??MutationObserver,k=new x(()=>i(od(y)));return k.observe(y.documentElement,{attributes:!0,attributeFilter:["style","data-theme"]}),()=>k.disconnect()},[]),o.useEffect(()=>{let y=r.current;if(!y)return;let x=0,k=I=>{if(!I.ctrlKey||(I.preventDefault(),x+=I.deltaY,Math.abs(x)<12))return;let z=x<0?1:-1;x=0,a(A=>rd(A,z))};return y.addEventListener("wheel",k,{passive:!1}),()=>y.removeEventListener("wheel",k)},[]);let l=o.useRef(null),[p,c]=o.useState(!1),u=lo*2**s.zoom,m=2**s.zoom,b=td(t,s.zoom),w=[];for(let y=Math.floor((s.y-Dp/2)/lo);y<=Math.floor((s.y+Dp/2)/lo);y++)if(!(y<0||y>=m))for(let x=Math.floor((s.x-Ap)/lo);x<=Math.floor((s.x+Ap)/lo);x++){let k=(x%m+m)%m;w.push(o.createElement(Bb,{key:`${s.zoom}/${x}/${y}`,z:s.zoom,x:k,y,style:{left:`calc(50% + ${Math.round(x*lo-s.x)}px)`,top:`calc(50% + ${Math.round(y*lo-s.y)}px)`}}))}return o.createElement("div",{ref:r,className:`todo-task-map${n?" is-dark":""}${p?" is-dragging":""}`,role:"group","aria-label":d("todo.task.mapOf",{p0:e.name}),onPointerDown:y=>{y.button!==0||y.target.closest("button")||(l.current={pointer:y.pointerId,x:y.clientX,y:y.clientY},y.currentTarget.setPointerCapture?.(y.pointerId),c(!0))},onPointerMove:y=>{let x=l.current;if(!x||x.pointer!==y.pointerId)return;let k=y.clientX-x.x,I=y.clientY-x.y;l.current={...x,x:y.clientX,y:y.clientY},a(z=>({...z,x:z.x-k,y:Math.max(0,Math.min(u,z.y-I))}))},onPointerUp:()=>{l.current=null,c(!1)},onPointerCancel:()=>{l.current=null,c(!1)}},w,o.createElement("span",{className:"todo-task-map-pin","aria-hidden":"true",style:{left:`calc(50% + ${Math.round(b.x-s.x)}px)`,top:`calc(50% + ${Math.round(b.y-s.y)}px)`}},o.createElement(Ue,null)),o.createElement("div",{className:"todo-task-map-zoom"},o.createElement("button",{type:"button",className:"todo-task-map-zoom-btn",disabled:s.zoom>=Pp,title:d("todo.task.zoomIn"),"aria-label":d("todo.task.zoomIn"),onClick:()=>a(y=>rd(y,1))},o.createElement(pt,null)),o.createElement("button",{type:"button",className:"todo-task-map-zoom-btn",disabled:s.zoom<=Np,title:d("todo.task.zoomOut"),"aria-label":d("todo.task.zoomOut"),onClick:()=>a(y=>rd(y,-1))},o.createElement(ks,null))),o.createElement("span",{className:"todo-task-map-credit"},d("todo.task.mapCredit")))}function Wb({location:e}){let t=e.lat!==void 0&&e.lng!==void 0?{lat:e.lat,lng:e.lng}:null,[r,n]=o.useState(null);o.useEffect(()=>{if(n(null),t)return;let s=!0;return Vb(e.name).then(a=>{s&&n(a)}),()=>{s=!1}},[e.name,t?.lat,t?.lng]);let i=t??r;return o.createElement(o.Fragment,null,o.createElement("button",{type:"button",className:"todo-task-line todo-task-link",title:d("todo.openLocation"),"aria-label":d("todo.openLocationOf",{p0:e.name}),onClick:()=>Lo({...e,...i??{}})},o.createElement(Ue,null),o.createElement("span",null,e.name)),i&&o.createElement(Hb,{location:e,point:i}))}function Op(){let e=ni("main_workspace"),t=o.useSyncExternalStore(ht,he,he),r=o.useSyncExternalStore(We,Xt,Xt),n=wt();It();let{dateFormat:i}=St("dateFormat"),s=e?t.find(I=>I.id===e)??r.find(I=>I.id===e):void 0;if(!s)return o.createElement("div",{className:"right-sidebar-empty"},o.createElement("p",null,d("todo.task.empty")));let a=Te(s),l=s.dueDate?Ge(s.dueDate,ae(new Date),{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},h.ui.language(),i):"",p=s.dueDate?De(s.dueDate,i):"",c=Se(s),u=[s.startTime,s.endTime].filter(Boolean).join(" \u2013 "),m=c?Ge(c,ae(new Date),{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},h.ui.language(),i):"",b=c?De(c,i):"",w=c?`${[l,l!==p?p:"",s.startTime].filter(Boolean).join(" \xB7 ")} \u2192 ${[m,m!==b?b:"",s.endTime].filter(Boolean).join(" \xB7 ")}`:[l,l!==p?p:"",u].filter(Boolean).join(" \xB7 "),y=!!s.dueDate&&!s.completed&&Wt(s)<ae(new Date),x=s.remindAt&&!s.reminderFiredAt?s.remindAt.slice(11,16):"",k=[s.filePath,...s.attachments??[]].filter(I=>!!I);return o.createElement("div",{className:"todo-properties-frame","data-plugin-widget-layout":"fill"},o.createElement(h.ui.ScrollPanel,{fill:!0},o.createElement("div",{className:"right-panel-body todo-task-card","data-todo-id":s.id},o.createElement("h2",{className:`todo-task-title${Ne().strikethrough[a]?" is-struck":""}`},s.title),w&&o.createElement("div",{className:`todo-task-line${y?" is-overdue":""}`},o.createElement(bs,null),o.createElement("span",null,w)),x&&o.createElement("div",{className:"todo-task-line",title:d("todo.reminderSet")},o.createElement(hs,null),o.createElement("span",null,x)),s.note?.trim()&&o.createElement("p",{className:"todo-task-note"},s.note.trim()),s.source&&o.createElement("button",{type:"button",className:"todo-task-line todo-task-link",title:d("todo.sources.open",{p0:s.source.name}),onClick:I=>{Zt(s.id,h.ui.hasModKey(I)?{newTab:!0}:void 0)}},o.createElement(ft,{icon:s.source.icon}),o.createElement("span",null,d("todo.sources.open",{p0:s.source.name}))),o.createElement("div",{className:"todo-task-facts"},o.createElement(Bs,{status:a}),s.priority!=="normal"&&o.createElement("span",{className:"todo-task-fact"},o.createElement(rt,{priority:s.priority}),Fe(s.priority)),s.flagged&&o.createElement("span",{className:"todo-task-fact todo-task-flag",role:"img",title:d("todo.flagged"),"aria-label":d("todo.flagged")},o.createElement(we,null)),s.group&&o.createElement(wr,{name:s.group,groups:n})),s.location&&o.createElement(Wb,{location:s.location}),!!s.tags?.length&&o.createElement("div",{className:"todo-task-tags"},s.tags.map(I=>o.createElement("span",{key:I,className:"todo-task-tag"},"#",I))),(s.urls??[]).map(I=>o.createElement("button",{key:I,type:"button",className:"todo-task-line todo-task-link",title:I,onClick:z=>{let A=Bt(I);A?h.workspace.openFile(A,void 0,{newTab:h.ui.hasModKey(z)}):h.files.openExternalUrl(I)}},o.createElement(Ot,null),o.createElement("span",null,ed(I)))),k.map(I=>o.createElement(Hs,{key:I,relPath:I})))))}var nd={type:"object",properties:{v:{type:"literal",value:1},view:{type:"string"},showCompleted:{type:"boolean"},statusFilter:{type:"union",anyOf:[{type:"union",anyOf:[{type:"literal",value:"all"}]},{type:"array",items:{type:"string"},maxItems:512}]},search:{type:"string"},sort:{type:"object",properties:{field:{type:"union",anyOf:[{type:"literal",value:"auto"},{type:"literal",value:"due"},{type:"literal",value:"priority"},{type:"literal",value:"flagged"},{type:"literal",value:"updated"},{type:"literal",value:"created"},{type:"literal",value:"name"}]},dir:{type:"union",anyOf:[{type:"literal",value:"asc"},{type:"literal",value:"desc"}]}},required:["field","dir"],additionalProperties:!1},todoId:{type:"string"}},required:["v","view","showCompleted","statusFilter","search","sort"],additionalProperties:!1};function qb(){return["completed",...ko().filter(t=>t!=="completed")].map(t=>Ee(t))}function Et(){return h.runtime.getOrCreate("todo.surfaces",()=>({actions:null,selected:new Map,listeners:new Set}))}function _p(){for(let e of Et().listeners)e()}function sd(e,t=""){let r=Et();!e&&r.actionsOwner!==void 0&&r.actionsOwner!==t||(r.actions=e,r.actionsOwner=e?t:void 0,_p())}function Mo(e,t){(Et().selected.get(t)??null)!==e&&(e?Et().selected.set(t,e):Et().selected.delete(t),_p())}function ni(e){let t=o.useCallback(n=>{let i=Et().listeners;return i.add(n),()=>{i.delete(n)}},[]),r=()=>Et().selected.get(e)??null;return o.useSyncExternalStore(t,r,r)}function Yb(e,t){let r=e==="main_workspace"?Oo(t):null,n=Fs(r??void 0),i=Et().selected.get(e),s=he().find(a=>a.id===i)??nt(i);return{title:d("manifest.name"),view:n,actions:Et().actions??[],...s?{item:{id:s.id,title:s.title,state:{...n,todoId:s.id}}}:{},...r?{}:{navigation:{...Gs(),goBack:()=>hr(-1),goForward:()=>hr(1)}}}}function Xb(e){let t=Et().listeners;t.add(e);let r=ht(e),n=We(e),i=sn(e),s=h.settings.subscribe(e);return()=>{t.delete(e),r(),n(),i(),s()}}async function Zb(e,t,r=!1,n){if(typeof e.todoId=="string"&&!nt(e.todoId)&&!await He(e.todoId))throw new Error("The bookmarked task no longer exists.");if(!$s(e,t==="main_workspace"&&Oo(n)!==null))throw new Error("Unsupported To-Do bookmark.");Mo(typeof e.todoId=="string"?e.todoId:null,t),!r&&typeof e.todoId=="string"&&Oe().request(e.todoId,"focus")}function Jb({label:e,color:t,todos:r,sub:n}){let[i,s]=o.useState(!1);return o.createElement("section",{className:`todo-status-group${n?" todo-status-subgroup":""}${i?" expanded":""}`},o.createElement("button",{className:"todo-status-group-header",type:"button","aria-expanded":i,onClick:()=>s(a=>!a)},o.createElement("span",{className:"todo-status-group-name"},o.createElement("span",{className:"props-info-dot",style:{background:t}}),e),o.createElement("span",{className:"todo-status-group-meta"},o.createElement("span",null,r.length),o.createElement(Po,null))),i&&o.createElement("div",{className:"todo-group-status-breakdown"},qb().map(a=>o.createElement("div",{className:"todo-group-status-row",key:a.id},o.createElement("span",null,a.label),o.createElement("span",null,r.filter(l=>Te(l)===a.id).length)))))}function Qb(){let e=o.useSyncExternalStore(ht,he,he),t=wt();return o.createElement("div",{className:"todo-properties-frame","data-plugin-widget-layout":"fill"},o.createElement(h.ui.ScrollPanel,{fill:!0},o.createElement("div",{className:"right-panel-body props-info todo-groups-properties"},o.createElement("div",{className:"todo-status-groups"},[...ze(t),...e.some(r=>!r.group)?[null]:[]].map(r=>{let n=e.filter(s=>r===null?!s.group:So(r).has(ee(s.group??""))),i=r??d("todo.chip.noGroup");return o.createElement(Jb,{key:r??"ungrouped",label:i,sub:r!==null&&Xl(r,t),color:r?Me(_e(r,t)):"var(--text-tertiary)",todos:n})})))))}async function Mp({subject:e}){let t=e?.item?.id?nt(e.item.id)??await He(e.item.id):null;return t?Object.entries(t).map(([r,n])=>({id:r,label:d(`todo.field.${r}`),value:n??null,readOnly:!0})):[]}function Gp(e){let r=["main_workspace","left_sidebar"].map(n=>Mi(e,{id:`todo.${n}`,surface:n,getSnapshot:i=>Yb(n,i),subscribe:Xb,restore:(i,s,a)=>Zb(i,n,a?.background,s)},{stateSchema:nd,itemStateSchema:{...nd,required:[...nd.required,"todoId"]},description:(i,s)=>typeof i.view.path=="string"&&i.view.path?i.view.path:d(s?"bookmark.item":"bookmark.view")}));return r.push(e.interop.extensions.provide(vn,{id:ri,label:"Task",labelKey:"todo.task.tab",icon:Ip,pluginSurfaces:["main_workspace"],inspect:Mp,render:()=>o.createElement(Op,null)})),r.push(e.interop.extensions.provide(vn,{id:"todo.properties",label:"Groups",labelKey:"todo.view.myLists",icon:"group",pluginSurfaces:["main_workspace"],inspect:Mp,render:()=>o.createElement(Qb,null)})),r.push(cp()),()=>r.forEach(n=>n())}function Rp(e,t,r){let n=new Date().toISOString();return{id:go("todo"),title:e.trim(),completed:!1,priority:"normal",dueDate:"",note:"",tags:[],filePath:t,group:r?.trim()||void 0,createdAt:n,updatedAt:n}}function zp(e){let t=e.split("/"),r=t[t.length-1]??"";return r.replace(/\.[^.]+$/,"")||r}function si(e,t,r="main_workspace"){let n=o.useRef(ye()).current,[i,s]=o.useState(he()),a=o.useSyncExternalStore(We,Xt,Xt),l=o.useMemo(()=>a.length?[...i,...a]:i,[i,a]),[p,c]=o.useState(null),[u,m]=o.useState(null),[b,w]=o.useState(null),y=o.useRef(b);y.current=b;let[x,k]=o.useState(!0),[I,z]=o.useState(0),[A,E]=o.useState(!1),{pendingIds:P,isPending:F,setPending:j}=ip(),H=o.useRef(!1),J=o.useRef(0),V=o.useRef({sortField:e,sortDir:t});V.current={sortField:e,sortDir:t};let M=o.useRef([]),v=o.useMemo(()=>{let G=new Map(l.map(f=>[f.id,f])),L=new Set(M.current),g=[];for(let f of M.current){let S=G.get(f);S&&g.push(S)}for(let f of l)L.has(f.id)||g.push(f);return g},[l,I]),C=o.useCallback(G=>{let L=++J.current;G&&k(!0),et(n).then(g=>{if(n.assertActive(),L===J.current){if(G){let{sortField:f,sortDir:S}=V.current;M.current=ir(g,f,S).map(T=>T.id)}else{let f=new Set(g.map(ie=>ie.id)),S=M.current.filter(ie=>f.has(ie)),T=new Set(S),{sortField:O,sortDir:K}=V.current,Q=ir(g.filter(ie=>!T.has(ie.id)),O,K).map(ie=>ie.id);M.current=[...Q,...S]}$t(g),k(!1)}}).catch(()=>{L===J.current&&k(!1)})},[n]);o.useEffect(()=>(C(!0),()=>{J.current++}),[C]),o.useEffect(()=>Yt(()=>C(!1)),[C]);let D=o.useRef(!0);o.useEffect(()=>{if(D.current){D.current=!1;return}M.current=ir(he(),e,t).map(G=>G.id),z(G=>G+1)},[e,t]),o.useEffect(()=>ht(G=>s(G)),[]);let N=o.useCallback(()=>c(null),[]),U=o.useCallback(G=>{if(Ie(G)){Zt(G);return}Mo(G,r),w(G)},[r]),$=o.useCallback(()=>w(null),[]),W=o.useCallback(async(G,L,g)=>{let f=!g?.background;if(f&&H.current)return null;let S=G.trim();if(!S)return null;let T={...Rp(S,L),...g?.patch};f&&(H.current=!0,E(!0)),M.current=[T.id,...M.current],$t([T,...he()]),c(T.id);let O=()=>{M.current=M.current.filter(K=>K!==T.id),$t(he().filter(K=>K.id!==T.id)),c(K=>K===T.id?null:K)};try{let K=await ls(T);return K||O(),K?T:null}catch{return O(),null}finally{f&&(H.current=!1,E(!1))}},[]),q=o.useCallback(async(G,L,g)=>{if(F(G))return!1;if(Ie(G)){let T=nt(G),O=Object.keys(L).filter(K=>K!=="status"&&K!=="updatedAt");if(!T?.source?.completable||O.length!==1||O[0]!=="completed"||typeof L.completed!="boolean")return!1;j(G,!0);try{return await Vn(G,L.completed)}finally{j(G,!1)}}let f=he().find(T=>T.id===G);if(!f)return!1;let S=xo(_n(f,{...f,...L,updatedAt:new Date().toISOString()}));j(G,!0),$t(he().map(T=>T.id===G?S:T));try{return await No(G,S,f.updatedAt,g)?!0:($t(he().map(O=>O.id===G?f:O)),!1)}catch{return $t(he().map(T=>T.id===G?f:T)),!1}finally{j(G,!1)}},[F,j]),_=o.useCallback(async G=>{if(F(G)||Ie(G))return;let L=he().find(f=>f.id===G);if(!L)return;j(G,!0),M.current=M.current.filter(f=>f!==G),$t(he().filter(f=>f.id!==G)),c(f=>f===G?null:f),y.current===G&&w(null);let g=()=>{M.current.includes(G)||M.current.push(G),he().some(f=>f.id===G)||$t([...he(),L])};try{await cs(G)||g()}catch{g()}finally{j(G,!1)}},[F,j]),B=o.useMemo(()=>({patchTodo:q,removeTodo:_,openDetail:U,setMenuId:m}),[q,_,U]);return o.useMemo(()=>({todos:l,loading:x,ordered:v,lastCreatedId:p,clearLastCreated:N,menuId:u,setMenuId:m,editingId:b,openDetail:U,closeDetail:$,pendingIds:P,creating:A,create:W,patchTodo:q,removeTodo:_,actions:B}),[l,x,v,p,N,u,b,U,$,P,A,W,q,_,B])}function ey(e){for(let t=e;t;t=t.parentElement)if(/(auto|scroll)/.test(getComputedStyle(t).overflowY)&&(!t.clientHeight||t.scrollHeight>t.clientHeight+1))return t;return e.ownerDocument.scrollingElement??e}function ty(e,t,r=320){let n=t.top-r,i=t.top+t.height+r,s=0,a=e.length;for(;s<a;){let p=s+a>>>1;e[p].start+e[p].height<n?s=p+1:a=p}let l=s;for(a=e.length;s<a;){let p=s+a>>>1;e[p].start<=i?s=p+1:a=p}return[l,s]}function ii(e,t){let{ids:r,estimate:n,pinned:i=[],layoutKey:s}=t,a=t.enabled??r.length>80,l=e.useRef(null),p=e.useRef(new Map),[c,u]=e.useReducer(D=>D+1,0),[m,b]=e.useState({top:0,height:600}),[w,y]=e.useState(null),[x,k]=e.useState(null),I=e.useRef(null),z=e.useRef(null),A=e.useRef(null),E=e.useMemo(()=>{let D=0;return r.map((N,U)=>{let $=p.current.get(N)??(typeof n=="number"?n:n(N,U)),W={id:N,height:$,start:D};return D+=$,W})},[r,n,c]),P=E.length?E[E.length-1].start+E[E.length-1].height:0,F=e.useRef({rows:E,viewport:m});F.current={rows:E,viewport:m};let j=e.useCallback(()=>{let D=l.current,N=I.current;if(!D||!N)return;let U=D.getBoundingClientRect(),$=N.getBoundingClientRect(),W=N.clientHeight||$.height||600,q=N===D?N.scrollTop:$.top-U.top;b(_=>_.top===q&&_.height===W?_:{top:q,height:W})},[]),H=e.useCallback(()=>{z.current===null&&(z.current=(A.current??window).requestAnimationFrame(()=>{z.current=null,j()}))},[j]);e.useLayoutEffect(()=>{let D=l.current;if(!D||!a)return;let N=ey(D);I.current=N;let U=D.ownerDocument.defaultView??window;A.current=U;let $=D.style.overflowAnchor;D.style.overflowAnchor="none";let W=!0,q=()=>{if(!W)return;let L=D.ownerDocument.activeElement,g=L instanceof HTMLElement?L:null;for(;g&&g.parentElement!==D;)g=g.parentElement;y(g?.dataset.visibleKey??null)},_=()=>{queueMicrotask(q)};N.addEventListener("scroll",H,{passive:!0}),U.addEventListener("resize",H),D.addEventListener("focusin",q),D.addEventListener("focusout",_);let B=D.clientWidth,G=typeof ResizeObserver>"u"?void 0:new ResizeObserver(()=>{D.clientWidth!==B&&(B=D.clientWidth,p.current.clear(),u()),H()});return G?.observe(N),N!==D&&G?.observe(D),j(),()=>{W=!1,D.style.overflowAnchor==="none"&&(D.style.overflowAnchor=$),N.removeEventListener("scroll",H),U.removeEventListener("resize",H),D.removeEventListener("focusin",q),D.removeEventListener("focusout",_),G?.disconnect(),z.current!==null&&U.cancelAnimationFrame(z.current),z.current=null,I.current=null,A.current=null}},[a,j,H]),e.useLayoutEffect(()=>{let D=new Set(r);for(let N of p.current.keys())D.has(N)||p.current.delete(N);j()},[r,j]),e.useLayoutEffect(()=>{p.current.clear(),u()},[s]),e.useLayoutEffect(()=>{let D=l.current;if(!D||!a)return;let N=W=>{let q=0,_=!1,{rows:B,viewport:G}=F.current,L=new Map(B.map(g=>[g.id,g]));for(let g of W){let f=g.dataset.visibleKey,S=f?L.get(f):void 0,T=g.getBoundingClientRect().height;!f||!S||T<=0||Math.abs(T-S.height)<.5||(p.current.set(f,T),S.start+S.height<=G.top&&(q+=T-S.height),_=!0)}if(_){let g=I.current,f=D.closest('[data-visible-sections="true"]'),S=D;for(;S&&S.parentElement!==f;)S=S.parentElement;let T=f&&f!==D&&S&&g&&S.getBoundingClientRect().bottom<=g.getBoundingClientRect().top;q&&g&&!T&&(g.scrollTop+=q),u(),H()}},U=Array.from(D.children).filter(W=>W.hasAttribute("data-visible-key")),$=typeof ResizeObserver>"u"?void 0:new ResizeObserver(W=>N(W.map(q=>q.target)));return U.forEach(W=>$?.observe(W)),N(U),()=>$?.disconnect()}),e.useLayoutEffect(()=>{if(!x)return;let D=Array.from(l.current?.children??[]).find(N=>N.dataset.visibleKey===x.id);D&&(D.scrollIntoView?.({block:"nearest"}),x.selector&&(D.matches(x.selector)?D:D.querySelector(x.selector))?.focus(),j(),k(null))},[x,E,j]);let J=e.useCallback((D,N)=>{k({id:D,selector:N})},[]),[V,M]=a?ty(E,m):[0,E.length],v=new Set;for(let D=V;D<M;D++)v.add(D);let C=new Set([...i,w,x?.id].filter(Boolean));return C.size&&E.forEach((D,N)=>{C.has(D.id)&&v.add(N)}),{ref:l,show:J,render(D){let N=[],U=0;for(let $ of[...v].sort((W,q)=>W-q)){let W=E[$];W.start>U&&N.push(e.createElement("div",{key:`space:${W.id}`,"aria-hidden":!0,style:{height:W.start-U,flex:"0 0 auto",pointerEvents:"none"}})),N.push(e.createElement(e.Fragment,{key:W.id},D($))),U=W.start+W.height}return P>U&&N.push(e.createElement("div",{key:"space:end","aria-hidden":!0,style:{height:P-U,flex:"0 0 auto",pointerEvents:"none"}})),N}}}function Fp(e){return h.markdown.render(e,{inline:!0})}var oy=2;function ai(){let e=ae(new Date),t=h.getState().dateFormat,r=h.ui.language(),n=Ne(),i=au(),s=JSON.stringify(Co());return o.useMemo(()=>({today:e,dateFormat:t,language:r,statuses:n,icons:i,groupColors:s}),[e,t,r,n,i,s])}function id(e){let t=new WeakMap;return r=>{let n=t.get(o)??o.memo(e);return t.set(o,n),o.createElement(n,r)}}function di(e){let t=o.useRef(null);if(t.current?.value===e)return t.current.value;let r=JSON.stringify(e);return t.current?.json!==r&&(t.current={value:e,json:r}),t.current.value}var ry=500;function Up(){return h.runtime.getOrCreate("todo.titleHtml",()=>({html:new Map,pending:new Map}))}function $p(e){let t=Up().html,r=t.get(e);if(r!==void 0)return t.delete(e),t.set(e,r),r}function ny(e){let t=Up(),r=t.pending.get(e);return r||(r=Fp(e).then(n=>(t.html.set(e,n),t.html.size>ry&&t.html.delete(t.html.keys().next().value),n)).finally(()=>{t.pending.delete(e)}),t.pending.set(e,r)),r}function ad(e){let[t,r]=o.useState(()=>$p(e)??"");return o.useEffect(()=>{let n=$p(e);if(n!==void 0){r(n);return}let i=!0;return r(""),ny(e).then(s=>{i&&r(s)}).catch(()=>{i&&r("")}),()=>{i=!1}},[e]),t}function dd(e,t,r){let n=Te(e),i=e.source,s=!!i&&!i.completable,a=o.useRef(null),l=o.useRef(null),p=o.useRef(!1),c=o.useCallback(()=>{l.current!=null&&(window.clearTimeout(l.current),l.current=null)},[]);return o.useEffect(()=>c,[c]),{check:o.createElement("span",{className:"todo-check-wrap"},o.createElement("input",{ref:a,className:"todo-check","data-status":n,type:"checkbox",checked:n==="completed","aria-disabled":t||s||void 0,disabled:s,onPointerDown:()=>{t||i||(p.current=!1,c(),l.current=window.setTimeout(()=>{p.current=!0;let m=a.current;m&&h.ui.openMenu(Nt().map(b=>({label:b.label,icon:o.createElement(Ae,{status:b.status,dotCls:b.cls,color:b.color}),type:"radio",checked:b.status===null?n==="open":b.status===n,enabled:!t,onSelect:()=>r(e.id,Ce(b.status))})),{anchor:m})},450))},onPointerUp:c,onPointerLeave:c,onClick:m=>{p.current&&m.preventDefault()},onKeyDown:()=>{p.current=!1},onChange:m=>{if(p.current){p.current=!1;return}r(e.id,i?{completed:m.target.checked}:Ce(m.target.checked?"completed":null))},"aria-label":d("auto.13816aca9c25",{p0:e.title})}),n!=="open"&&n!=="completed"&&o.createElement("span",{className:"todo-check-glyph"},o.createElement(Ae,{status:n,dotCls:Ee(n).cls}))),cancelHold:c}}var Kp=id(function({todo:t,groups:r,compact:n,actions:i,pending:s,env:a,hideDate:l=!1,onMoveFocus:p}){let c=o.useRef(null);o.useEffect(()=>()=>{c.current&&clearTimeout(c.current)},[]);let u=ad(t.title),m=(g,f)=>h.workspace.openFile(g,void 0,{newTab:f}),b=tt.find(g=>g.id===t.priority)??tt[0],w=ze(r),y=Te(t),x=[t.filePath,...t.attachments??[]].filter(g=>!!g),[k,I]=o.useState(!1),z=k?x:x.slice(0,oy),A=x.length-z.length,E=t.urls?.length??0,P=n&&x.length>0,F=!!t.remindAt&&!t.reminderFiredAt,j=!!t.status&&t.status!=="open"&&!Ee(t.status,a.statuses).done,H=t.tags?.length??0,J=a.today,V=t.dueDate&&!l?Ge(t.dueDate,J,{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},a.language,a.dateFormat):"",M=t.dueDate?De(t.dueDate,a.dateFormat):"",v=!!t.dueDate&&!t.completed&&Wt(t)<J,D=Se(t)?Gn(t,g=>Ge(g,J,{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},a.language,a.dateFormat),!1):"",N=!!(V||t.startTime||F||t.group),U=!!(j||t.priority!=="normal"||t.location||E>0||P),$=o.useRef(null);o.useEffect(()=>$.current?kn(t.id,$.current):void 0,[t.id]);let{check:W,cancelHold:q}=dd(t,s,i.patchTodo),_=()=>{Ks(t)||i.openDetail(t.id)},B=!!t.source,G=g=>i.patchTodo(t.id,g),L=o.useMemo(()=>({reschedule:g=>{i.patchTodo(t.id,{dueDate:g})},pickDate:g=>{h.ui.pickDateTime({mode:"date",value:t.dueDate?.slice(0,10)??"",ariaLabel:d("todo.swipe.date")},{anchor:g}).then(f=>{f!==null&&i.patchTodo(t.id,{dueDate:f})})},setStatus:g=>un(g,t,G),toggleFlag:()=>{i.patchTodo(t.id,{flagged:!t.flagged})},openDetails:()=>i.openDetail(t.id),remove:()=>{ro(t,i.removeTodo)}}),[t,i]);return o.createElement(Cp,{todo:t,disabled:s||B,actions:L,onEngage:q},o.createElement("article",{ref:$,className:`todo-row todo-row-navigable${t.completed?" completed":""}${n?" compact":""}${t.flagged?" flagged":""}`,"data-todo-id":t.id,"data-status":y,tabIndex:0,onContextMenu:g=>Js(g,{todo:t,groupNames:w,setOpenId:i.setMenuId,onEdit:()=>i.openDetail(t.id),onPatch:G,onRequestDelete:()=>ro(t,i.removeTodo),disabled:s}),onKeyDown:g=>{if(g.target===g.currentTarget){if(g.key==="ArrowDown"||g.key==="ArrowUp"){g.preventDefault(),p?.(t.id,g.key==="ArrowDown"?1:-1);return}if(g.key==="Escape"){g.currentTarget.blur();return}g.key==="Enter"&&(g.preventDefault(),i.openDetail(t.id))}},onClick:g=>{if(!g.target.closest('input, button, a, textarea, [contenteditable="true"], .cm-editor')&&!(g.detail>1)){if(B){i.openDetail(t.id);return}c.current&&clearTimeout(c.current),c.current=setTimeout(()=>{c.current=null,_()},220)}},onDoubleClick:g=>{c.current&&(clearTimeout(c.current),c.current=null),!(B||g.target.closest('input, button, a, textarea, [contenteditable="true"], .cm-editor'))&&i.openDetail(t.id)}},W,o.createElement("div",{className:"todo-row-main"},o.createElement("h4",null,b.symbol&&o.createElement("span",{className:`todo-priority-inline todo-priority-${t.priority}`},b.symbol," "),u?o.createElement("span",{className:"todo-title-md",dangerouslySetInnerHTML:{__html:u}}):o.createElement("span",{className:"todo-title-md"},t.title)),!n&&t.note.trim()&&o.createElement("div",{className:"todo-notes is-plain"},t.note),(N||U||!n&&H>0)&&o.createElement("div",{className:"todo-view-meta"},N&&o.createElement("div",{className:"todo-meta-line todo-meta-when"},o.createElement("span",{className:"todo-meta-cluster"},V&&o.createElement("button",{className:`todo-date${v?" is-overdue":""}`,type:"button",title:d("todo.openInCalendar",{p0:M||V}),onClick:g=>{g.stopPropagation(),_()}},o.createElement("span",{className:"todo-meta-icon"},o.createElement(mt,null)),o.createElement("span",{className:"todo-date-day"},V),M&&M!==V&&o.createElement("span",{className:"todo-date-full"},M)),(t.startTime||D)&&o.createElement("span",{className:"todo-clock-text"},!V&&o.createElement("span",{className:"todo-meta-icon"},o.createElement(bs,null)),D||`${t.startTime}${t.endTime?`\u2013${t.endTime}`:""}`),F&&o.createElement("span",{className:"todo-meta-glyph",title:d("todo.reminderSet")},o.createElement(hs,null),t.remindAt.slice(11,16))),t.group&&o.createElement("span",{className:"todo-group-text",title:t.group,style:{color:Me(_e(t.group,r))}},o.createElement("span",{className:"todo-group-dot","aria-hidden":"true"}),o.createElement("span",{className:"todo-meta-ellipsis"},t.group))),U&&o.createElement("div",{className:"todo-meta-line todo-meta-details"},j&&o.createElement(Bs,{status:t.status}),t.priority!=="normal"&&o.createElement("span",{className:`todo-priority-text todo-priority-${t.priority}`},o.createElement("span",{className:"todo-meta-icon"},o.createElement(io,null)),uc(t.priority)),t.location&&o.createElement("button",{className:"todo-location-meta",type:"button",title:d("todo.openLocationOf",{p0:t.location.name}),onClick:g=>{g.stopPropagation(),Lo(t.location)}},o.createElement("span",{className:"todo-meta-icon"},o.createElement(Ue,null)),o.createElement("span",{className:"todo-meta-ellipsis"},t.location.name)),P&&o.createElement("span",{className:"todo-attach-count",title:d("todo.attachments")},o.createElement("span",{className:"todo-meta-icon"},o.createElement(ao,null)),x.length),E>0&&o.createElement("span",{className:"todo-meta-glyph",title:d("todo.url")},o.createElement(Ot,null),E>1&&E)),!n&&H>0&&o.createElement("div",{className:"todo-meta-line todo-meta-tags"},t.tags.slice(0,3).map(g=>o.createElement("button",{key:g,className:"todo-tag-text",type:"button",onClick:f=>{f.stopPropagation(),Rs(`#${g}`)}},"#",g)),H>3&&o.createElement("span",{className:"todo-tag-more",title:t.tags.slice(3).map(g=>`#${g}`).join(" ")},"+",H-3)))),o.createElement("div",{className:"todo-row-actions"},t.flagged&&o.createElement("span",{className:"todo-flag-mark",title:d("todo.flagged")},o.createElement(we,null)),o.createElement(gp,{todo:t,groupNames:w,setOpenId:i.setMenuId,onEdit:()=>i.openDetail(t.id),onPatch:G,onRequestDelete:()=>ro(t,i.removeTodo),disabled:s})),!n&&x.length>0&&o.createElement("div",{className:"todo-file-list","aria-label":d("auto.c509ffcf5b5c")},z.map(g=>o.createElement("button",{key:g,className:"todo-file-card",title:g,onClick:f=>{f.stopPropagation(),m(g,h.ui.hasModKey(f))},type:"button"},o.createElement("span",{className:"todo-file-card-icon"},g===t.filePath?o.createElement(Mt,null):o.createElement(ao,null)),o.createElement("span",{className:"todo-file-card-copy"},o.createElement("span",{className:"todo-file-card-name"},zp(g)),o.createElement("span",{className:"todo-file-card-kind"},Ya(g))))),(A>0||k)&&o.createElement("button",{className:`todo-file-card todo-file-card-more${k?" open":""}`,title:k?d("todo.fewerFiles"):d("todo.moreFiles",{p0:A}),"aria-expanded":k,onClick:g=>{g.stopPropagation(),I(f=>!f)},type:"button"},o.createElement("span",{className:"todo-file-card-icon"},o.createElement(Po,null)),o.createElement("span",{className:"todo-file-card-copy"},o.createElement("span",{className:"todo-file-card-name"},k?d("todo.fewerFiles"):d("todo.moreFiles",{p0:A})))))))});var jp=({todos:e,groups:t,compact:r,hideDate:n=!1,c:i})=>{let s=Oe(),a=o.useSyncExternalStore(s.subscribe,s.get,s.get),l=o.useMemo(()=>e.map(y=>y.id),[e]),p=ii(o,{ids:l,estimate:r?52:84,enabled:e.length>80,layoutKey:r,pinned:[i.editingId,i.menuId,i.lastCreatedId,a?.todoId]}),c=p.show;o.useLayoutEffect(()=>{a&&l.includes(a.todoId)&&c(a.todoId)},[a,l,c]);let u=ai(),m=di(t),b=o.useRef(e);b.current=e;let w=o.useCallback((y,x)=>{let k=b.current,I=k.findIndex(A=>A.id===y),z=k[Math.max(0,Math.min(k.length-1,I+x))];z&&c(z.id,".todo-row")},[c]);return o.createElement("div",{className:"todo-list-rows",ref:p.ref},p.render(y=>o.createElement(Kp,{key:e[y].id,todo:e[y],groups:m,compact:r,actions:i.actions,pending:i.pendingIds.has(e[y].id),env:u,hideDate:n,onMoveFocus:w})))};function Vp({sections:e,c:t,compact:r=!1,className:n,estimate:i,layoutKey:s,children:a}){let l=Oe(),p=o.useSyncExternalStore(l.subscribe,l.get,l.get),c=o.useMemo(()=>e.map(I=>I.key),[e]),[u,m]=o.useState(null),b=new Set([t.editingId,t.menuId,t.lastCreatedId,p?.todoId,u].filter(Boolean)),w=e.filter(I=>I.todos.some(z=>b.has(z.id))).map(I=>I.key),y=o.useCallback((I,z)=>i?.(e[z])??32+e[z].todos.length*(r?52:84),[e,r,i]),x=ii(o,{ids:c,estimate:y,pinned:w,layoutKey:s??r}),k=x.show;return o.useLayoutEffect(()=>{if(!p)return;let I=e.find(z=>z.todos.some(A=>A.id===p.todoId));I&&k(I.key)},[p,e,k]),o.createElement("div",{className:n,"data-visible-sections":e.length>80||void 0,ref:x.ref,onDragStartCapture:I=>m(I.target.closest("[data-todo-id]")?.dataset.todoId??null),onDragEndCapture:()=>m(null)},x.render(I=>o.cloneElement(a(e[I]),{"data-visible-key":c[I]})))}function sy(e,t,r,n,i){if(e==="none")return d("todo.breakdown.noDate");if(e==="monthly")return Io(`${t}-01`).toLocaleDateString(i,{month:"long",year:"numeric"});if(e==="weekly"){let s=Io(t),a=new Date(s.getFullYear(),s.getMonth(),s.getDate()+6);return d("todo.breakdown.weekLabel",{count:Vc(s),p0:`${rs(t,i,n)} \u2013 ${rs(xt(a),i,n)}`})}return t===ct(r,-1)?d("todo.due.yesterday"):t===r?d("todo.due.today"):t===ct(r,1)?d("todo.due.tomorrow"):rs(t,i,n)}function Bp({todos:e,groups:t,compact:r,controller:n,mode:i,weekStart:s,timeline:a=!1}){let l=xt(),{shortDateFormat:p}=St("shortDateFormat"),c=h.ui.language(),u=o.useMemo(()=>{if(!a)return Na(e,i,Br(s));let m=new Map(e.map(b=>[b,Aa(b)]));return Na(Wc(e,m),i,Br(s),{dateOf:b=>Ia(m.get(b))})},[i,a,e,s]);return o.createElement(Vp,{className:"todo-panel-date-sections",sections:u,c:n,compact:r},m=>o.createElement("section",{className:"todo-panel-date-section",key:`${m.kind}:${m.key}`},o.createElement("div",{className:"todo-panel-date-head"},sy(m.kind,m.key,l,p,c)),o.createElement(jp,{todos:m.todos,groups:t,compact:r,c:n})))}function Hp(e){return e.kind==="groups"?{names:e.names,includeUngrouped:e.includeUngrouped===!0}:{names:[],includeUngrouped:e.kind==="nogroup"}}function Wp(e){return e.names.length||e.includeUngrouped?{kind:"groups",names:e.names,includeUngrouped:e.includeUngrouped}:xe}function qp(e,t){return e.some(r=>ee(r)===ee(t))?e.filter(r=>ee(r)!==ee(t)):[...e,t]}function iy(e,t){return e==="all"?t:e.filter(r=>t.includes(r))}function Tr(e,t,r){let n=iy(e,t);return r?n:n.filter(i=>!to(i))}function ay(){let[e,t]=Rt(),[r]=Ft(),i=It().map(u=>u.id),s=Tr(e,i,r),a=i.filter(u=>!to(u)),l=i.filter(u=>to(u)),p=u=>u.length===s.length&&u.every(m=>s.includes(m)),c=[{id:"all",label:d("todo.chip.all"),title:d("todo.filters.quickAll"),active:s.length===i.length,select:()=>{zt(!0),t("all")}},{id:"done",label:d("todo.status.completed"),title:d("todo.filters.quickDone"),active:p(l),select:()=>{zt(!0),t(l)}},{id:"open",label:d("todo.status.todo"),title:d("todo.filters.quickOpen"),active:p(a),select:()=>{zt(!1),t(a)}}];return o.createElement("div",{className:"todo-status-quick",role:"group","aria-label":d("todo.filters.statuses")},c.map(u=>o.createElement("button",{key:u.id,type:"button",className:`todo-status-quick-btn${u.active?" active":""}`,"aria-pressed":u.active,"aria-label":u.title,title:u.title,onClick:u.select},u.label)))}function Yp(){let[e,t]=Rt(),[r]=Ft(),n=It(),i=n.map(l=>l.id),s=Tr(e,i,r),a=l=>{let p=s.includes(l)?s.filter(c=>c!==l):i.filter(c=>s.includes(c)||c===l);p.length&&(zt(p.some(c=>to(c))),t(p.length===i.length?"all":p))};return o.createElement("div",{className:"todo-status-filter-menu"},o.createElement(ay,null),o.createElement("div",{className:"todo-filter-divider"}),n.map(l=>{let p=s.includes(l.id);return o.createElement("button",{type:"button",className:"todo-status-filter-option","aria-pressed":p,key:l.id,onClick:()=>a(l.id)},o.createElement("span",{className:"todo-status-filter-check","aria-hidden":"true"},p?"\u2713":""),o.createElement("span",{className:"todo-status-filter-glyph"},o.createElement(Ae,{status:l.id==="open"?null:l.id,dotCls:l.cls})),o.createElement("span",null,l.label))}))}function li(e,t){let{view:r,showCompleted:n,today:i,statusFilter:s,priorities:a}=t,l=t.search.trim()?$l(t.search):null,p=t.selectedDateRange?.start??t.selectedDate,c=t.selectedDateRange?.end??t.selectedDate;return e.filter(u=>{if(!Mu(u,r,n,i)||s!=="all"&&!fc(u,s)||a?.length&&!a.includes(u.priority)||l&&!l(u))return!1;if(!p||!c)return!0;let m=u.dueDate?.slice(0,10);return!!m&&m>=p&&m<=c})}function Xp({c:e,view:t,today:r,dateFormat:n,pageActive:i}){let[s,a]=o.useState(""),[l,p]=o.useState(""),[c,u]=o.useState(""),[m,b]=o.useState({}),[w,y]=o.useState(!1),[x,k]=o.useState(!0),[I,z]=o.useState(!1),[A,E]=o.useState(!1),{DateField:P,TimeField:F}=h.ui.settings,[j,H]=o.useState(!1),J=o.useRef(null),V=o.useRef(null),M=o.useRef(null),v=t.kind==="groups"&&t.names.length===1&&!t.includeUngrouped?t.names[0]:void 0,C=async()=>{if(e.creating)return;let _=ss(s,r),B=_.title;if(!B){N();return}let G=v;if(t.kind==="groups"&&t.names.length+(t.includeUngrouped?1:0)>1){let f=await h.ui.openMenu([...t.names.map((S,T)=>({id:`group:${T}`,label:S})),...t.includeUngrouped?[{id:"ungrouped",label:d("todo.chip.noGroup")}]:[]],{anchor:J.current??M.current,align:"start"});if(f===null)return;G=f.startsWith("group:")?t.names[Number(f.slice(6))]:void 0}E(!1);let L={note:l.trim(),tags:[...new Set([...m.tags??[],...c.split(/[\s,]+/).map(f=>f.replace(/^#+/,"")).filter(Boolean)])],priority:_.priority,...G?{group:G}:{}};t.kind==="smart"&&t.id==="flagged"&&(L.flagged=!0),Object.assign(L,{...m,tags:L.tags}),_.dueDate&&(L.dueDate=_.dueDate),await e.create(B,void 0,{patch:L})?(E(!1),a(""),p(""),u(""),b({}),y(!1),k(!0),z(!1),J.current?.focus()):E(!0)},D=()=>{H(!0),window.setTimeout(()=>J.current?.focus(),0)},N=()=>{a(""),H(!1),p(""),u(""),b({}),y(!1),k(!0),z(!1),E(!1)},U=Oe(),$=o.useSyncExternalStore(U.subscribe,U.get,U.get);o.useEffect(()=>{$?.mode==="create"&&(H(!0),U.clear())},[$,U]),o.useEffect(()=>{j&&!e.creating&&J.current?.focus()},[j,i,e.creating]),o.useLayoutEffect(()=>{V.current&&(V.current.style.height="auto",V.current.style.height=`${V.current.scrollHeight}px`)},[l,j]);let W=m.dueDate??"",q=j&&o.createElement("form",{className:"todo-compose",onSubmit:_=>{_.preventDefault(),C()},onKeyDown:_=>{_.key==="Escape"&&!_.defaultPrevented&&!e.creating&&(_.preventDefault(),N())}},o.createElement("span",{className:"todo-compose-circle","aria-hidden":"true"}),o.createElement("input",{ref:J,className:"todo-compose-title",value:s,onChange:_=>a(_.target.value),placeholder:v?d("todo.newTodoIn",{p0:v}):d("auto.c274dabfd0fe"),"aria-label":d("auto.184c39d1837f"),disabled:e.creating}),o.createElement("textarea",{ref:V,className:"todo-compose-note",rows:1,value:l,onChange:_=>p(_.target.value),placeholder:d("todo.edit.notes"),"aria-label":d("todo.edit.notes"),disabled:e.creating}),o.createElement("div",{className:"todo-compose-tags"},(m.tags??[]).map(_=>o.createElement("span",{className:"todo-compose-token",key:_},o.createElement("span",null,"#",_),o.createElement("button",{type:"button","aria-label":d("todo.compose.removeTag",{tag:_}),disabled:e.creating,onClick:()=>b(B=>({...B,tags:B.tags?.filter(G=>G!==_)}))},o.createElement(be,null)))),o.createElement("input",{value:c,onChange:_=>{let B=_.target.value;if(!("isComposing"in _.nativeEvent&&_.nativeEvent.isComposing)&&/[\s,]/.test(B)){let G=B.split(/[\s,]+/),L=G.pop()??"";b(g=>({...g,tags:[...new Set([...g.tags??[],...G.map(f=>f.replace(/^#+/,"")).filter(Boolean)])]})),u(L)}else u(B)},onKeyDown:_=>{_.nativeEvent.isComposing||(_.key==="Enter"&&c.trim()&&(_.preventDefault(),b(B=>({...B,tags:[...new Set([...B.tags??[],c.trim().replace(/^#+/,"")].filter(Boolean))]})),u("")),_.key==="Backspace"&&!c&&b(B=>({...B,tags:B.tags?.slice(0,-1)})))},placeholder:d("todo.compose.addTags"),"aria-label":d("todo.edit.tags"),disabled:e.creating})),x&&o.createElement("div",{className:"todo-compose-schedule"},o.createElement(P,{className:"todo-compose-date-field",value:W,onChange:_=>b(B=>({...B,dueDate:_})),placeholder:d("todo.compose.addDate"),ariaLabel:d("todo.field.dueDate"),disabled:e.creating}),o.createElement(F,{className:"todo-compose-time-field",value:m.startTime??"",onChange:_=>b(B=>({...B,startTime:_||void 0})),placeholder:d("todo.compose.time"),ariaLabel:d("todo.field.startTime"),disabled:e.creating})),I&&o.createElement("div",{className:"todo-compose-location"},o.createElement(pr,{value:m.location,disabled:e.creating,onChange:_=>b(B=>({...B,location:_}))})),(w||!!m.attachments?.length)&&o.createElement("div",{className:"todo-compose-attachments"},(m.attachments??[]).map(_=>o.createElement("span",{className:"todo-compose-token todo-compose-attachment",key:_,title:_},o.createElement(ao,null),o.createElement("span",null,_.split("/").pop()),o.createElement("button",{type:"button",disabled:e.creating,"aria-label":`${d("todo.removeAttachment")}: ${_}`,onClick:()=>b(B=>({...B,attachments:B.attachments?.filter(G=>G!==_)}))},o.createElement(be,null)))),w&&o.createElement(h.ui.ResourcePicker,{className:"todo-compose-attachment-picker",value:"",kinds:["attachment"],ariaLabel:d("todo.addAttachment"),placeholder:d("todo.addAttachment"),disabled:e.creating,onChange:_=>{_&&(b(B=>({...B,attachments:[...new Set([...B.attachments??[],_])]})),y(!1))}})),o.createElement("div",{className:"todo-compose-controls"},o.createElement("button",{type:"button",className:`todo-compose-chip${W?" has-value":""}`,"aria-pressed":x,disabled:e.creating,"aria-label":d("todo.compose.addDate"),title:d("todo.compose.addDate"),onClick:()=>k(_=>!_)},o.createElement(mt,null),W&&o.createElement("span",null,Ge(W,r,{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},h.ui.language(),n),m.startTime?` ${m.startTime}`:"")),o.createElement("button",{type:"button",className:`todo-compose-chip${m.location?" has-value":""}`,"aria-pressed":I,disabled:e.creating,"aria-label":d("todo.compose.addPlace"),title:m.location?.name??d("todo.compose.addPlace"),onClick:()=>z(_=>!_)},o.createElement(Ue,null)),o.createElement("button",{type:"button",className:`todo-compose-chip${m.attachments?.length?" has-value":""}`,"aria-pressed":w,disabled:e.creating,"aria-label":d("todo.addAttachment"),title:d("todo.addAttachment"),onClick:()=>y(_=>!_)},o.createElement(ao,null),!!m.attachments?.length&&o.createElement("span",null,m.attachments.length)),o.createElement("button",{type:"button",className:`todo-compose-chip todo-compose-priority${m.priority&&m.priority!=="normal"?" has-value":""}`,disabled:e.creating,"aria-label":d("todo.field.priority"),title:d("todo.field.priority"),onClick:async _=>{let B=await h.ui.openMenu(tt.map(G=>({id:G.id,label:d(G.labelKey),checked:G.id===(m.priority??"normal")})),{anchor:_.currentTarget,align:"start"});B&&b(G=>({...G,priority:B}))}},o.createElement(io,null),m.priority&&m.priority!=="normal"&&o.createElement("span",null,d(`todo.priority.${m.priority}`))),o.createElement("button",{type:"button",className:"todo-compose-chip todo-compose-flag",onClick:()=>b(_=>({..._,flagged:!(_.flagged??(t.kind==="smart"&&t.id==="flagged"))})),"aria-label":d("todo.flag"),title:d("todo.flag"),"aria-pressed":m.flagged??(t.kind==="smart"&&t.id==="flagged"),disabled:e.creating},o.createElement(we,null)),o.createElement("button",{type:"submit",className:"todo-compose-submit",disabled:!s.trim()||e.creating},d("todo.group.add"))),A&&o.createElement("div",{className:"todo-compose-error",role:"alert"},d("todo.error.saveDraft")),o.createElement("button",{type:"button",className:"todo-menu-btn todo-compose-cancel",onClick:N,"aria-label":d("todo.group.cancel"),title:d("todo.group.cancel"),disabled:e.creating},o.createElement(be,null)));return{composing:j,open:D,form:q,fabRef:M}}function ld({folded:e,title:t,onToggle:r}){let n=d(e?"todo.view.expandSection":"todo.view.collapseSection",{p0:t});return o.createElement("button",{type:"button",className:"panel-tool-btn todo-section-fold","aria-expanded":!e,"aria-label":n,title:n,onClick:r},e?o.createElement(Xr,null):o.createElement(Po,null))}function Zp({groups:e,row:t}){let[r,n,i]=Dc(),[s,a]=Jn("groupsSectionCollapsed"),l=d("todo.view.myLists"),p=o.useMemo(()=>e.filter(y=>e.some(x=>x.parent===y.id)).map(y=>y.id),[e]),c=p.length>0&&p.every(y=>r.has(y)),u=o.useRef(null),m=o.useRef(null),[b,w]=o.useState(null);return o.createElement("div",{className:"todo-navigation-groups",onDragOver:y=>{u.current&&m.current&&y.preventDefault()},onDrop:y=>{let x=u.current,k=m.current;u.current=null,m.current=null,w(null),!(!x||!k)&&(y.preventDefault(),Ea(x.id,k).catch(()=>{}))}},o.createElement("div",{className:"todo-navigation-groups-head"},o.createElement("span",{className:"todo-navigation-groups-title"},l),o.createElement("span",{className:"todo-navigation-groups-tools"},o.createElement(ld,{folded:s,title:l,onToggle:a}),p.length>0&&!s&&o.createElement("button",{type:"button",className:"panel-tool-btn todo-groups-fold-all","aria-label":d(c?"todo.view.expandAllGroups":"todo.view.collapseAllGroups"),title:d(c?"todo.view.expandAllGroups":"todo.view.collapseAllGroups"),onClick:()=>i(c?[]:p)},c?o.createElement(ur,null):o.createElement(Eu,null)))),!s&&e.filter(y=>!(y.parent&&r.has(y.parent))).map((y,x,k)=>{let I=e.some(P=>P.parent===y.id),z=I&&r.has(y.id),A=(P,F)=>{let j=P.currentTarget.getBoundingClientRect(),H=(Number.isFinite(P.clientX)?P.clientX:F.x)-F.x;return Ac(F.id,y.id,P.clientY<j.top+j.height/2?"before":"after",H>20?1:H<-20?-1:0,z)},E=(P,F)=>{let j=k.filter(V=>V.id!==F&&V.parent!==F),H=P.parent!==null&&!r.has(P.parent);if(P.before!==null&&j.some(V=>V.id===P.before))return{id:P.before,position:"before",nested:H};let J=P.parent===null?j.at(-1):j.filter(V=>V.id===P.parent||V.parent===P.parent).at(-1);return J?{id:J.id,position:"after",nested:H}:null};return o.createElement("div",{key:y.id,className:`todo-group-nav-row${b?.id===y.id?` drop-${b.position}${b.nested?" drop-nested":""}`:""}`,draggable:!0,onDragStart:P=>{u.current={id:y.id,x:Number.isFinite(P.clientX)?P.clientX:0},P.dataTransfer.effectAllowed="move",P.dataTransfer.setData("text/plain",y.id)},onDragOver:P=>{let F=u.current;if(!F)return;let j=A(P,F),H=j?E(j,F.id):null;if(m.current=H?j:null,!H){b&&w(null);return}P.preventDefault(),P.dataTransfer.dropEffect="move",(b?.id!==H.id||b.position!==H.position||b.nested!==H.nested)&&w(H)},onDrop:P=>{let F=u.current,j=F?A(P,F):null;u.current=null,m.current=null,w(null),P.stopPropagation(),!(!F||!j)&&(P.preventDefault(),Ea(F.id,j).catch(()=>{}))},onDragEnd:()=>{u.current=null,m.current=null,w(null)}},I&&o.createElement("button",{type:"button",className:"todo-group-toggle","aria-expanded":!z,"aria-label":d(z?"todo.view.expandGroup":"todo.view.collapseGroup",{p0:y.name}),onClick:()=>n(y.id)},z?o.createElement(Xr,null):o.createElement(Po,null)),t(y))}))}function cd(e,t,r){let n=e.kind==="sources"?e.owners:[];if(br(r)){kt({kind:"sources",owners:[t]},!0);return}if(r.shiftKey){let i=n.includes(t)?n.filter(s=>s!==t):[...n,t];kt(i.length?{kind:"sources",owners:i}:xe);return}kt(n.length===1&&n[0]===t?xe:{kind:"sources",owners:[t]})}function Jp({view:e}){let t=o.useSyncExternalStore(We,Qe,Qe),[r,n]=Jn("pluginsSectionCollapsed");if(t.length===0)return null;let i=d("todo.sources.title"),s=e.kind==="sources"?e.owners:[],a=(l,p)=>cd(e,l,p);return o.createElement("div",{className:"todo-navigation-groups todo-navigation-plugins"},o.createElement("div",{className:"todo-navigation-groups-head"},o.createElement("span",{className:"todo-navigation-groups-title"},o.createElement(Zr,null),i),o.createElement("span",{className:"todo-navigation-groups-tools"},o.createElement(ld,{folded:r,title:i,onToggle:n}))),!r&&t.map(l=>{let p=s.includes(l.owner),c=d(l.hidden?"todo.sources.show":"todo.sources.hide",{p0:l.name});return o.createElement("div",{key:l.providerId,className:`todo-group-nav-row${l.hidden?" is-hidden-source":""}`},o.createElement("button",{type:"button",className:`todo-tree-row nested${p?" active":""}`,"aria-pressed":p,title:l.description,onClick:u=>a(l.owner,u),onAuxClick:u=>{u.button===1&&(u.preventDefault(),kt({kind:"sources",owners:[l.owner]},!0))}},o.createElement("span",{className:"todo-tree-icon"},o.createElement(ft,{icon:l.icon})),o.createElement("span",{className:"todo-tree-label"},l.name),o.createElement("span",{className:"todo-tree-count"},l.open)),o.createElement("button",{type:"button",className:"todo-source-eye","aria-pressed":!l.hidden,"aria-label":c,title:c,onClick:()=>Jo(l.owner,!l.hidden)},l.hidden?o.createElement(As,null):o.createElement(Ds,null)))}))}function dy(){let e=o.useSyncExternalStore(We,Qe,Qe),t=an(),r=t.kind==="sources"?t.owners:[];return o.createElement("div",{className:"todo-status-filter-menu"},o.createElement("div",{className:"todo-table-menu-label"},d("todo.sources.title")),o.createElement("div",{className:"todo-filter-divider"}),e.length===0&&o.createElement("div",{className:"todo-table-menu-label"},d("todo.sources.empty")),e.map(n=>{let i=d(n.hidden?"todo.sources.show":"todo.sources.hide",{p0:n.name}),s=r.includes(n.owner),a=d("todo.sources.only",{p0:n.name});return o.createElement("div",{key:n.providerId,className:"todo-status-filter-option",style:n.hidden?{color:"var(--text-secondary)"}:void 0},o.createElement("button",{type:"button","aria-pressed":s,"aria-label":a,title:n.description?`${a} \xB7 ${n.description}`:a,onClick:l=>cd(t,n.owner,l),style:{gridColumn:"1 / 3",display:"grid",gridTemplateColumns:"16px minmax(0, 1fr)",alignItems:"center",gap:8,padding:0,border:"none",background:"none",color:s?"var(--accent-color)":"inherit",font:"inherit",textAlign:"left",cursor:"pointer"}},o.createElement("span",{className:"todo-status-filter-glyph"},o.createElement(ft,{icon:n.icon})),o.createElement("span",null,n.name)),o.createElement("button",{type:"button","aria-pressed":!n.hidden,"aria-label":i,title:i,onClick:()=>Jo(n.owner,!n.hidden),style:{display:"grid",placeItems:"center",padding:0,border:"none",background:"none",color:n.hidden?"var(--text-tertiary)":"var(--accent-color)",cursor:"pointer"}},n.hidden?o.createElement(As,null):o.createElement(Ds,null)))}))}function ci({className:e="todo-page-appbar-btn"}){let t=o.useSyncExternalStore(We,Qe,Qe),r=an(),n=d("todo.sources.title"),i=r.kind==="sources"||t.some(s=>s.hidden);return o.createElement("button",{type:"button",className:`${e}${i?" active":""}`,"aria-label":n,title:n,onClick:s=>{h.ui.openPopover(()=>o.createElement(dy,null),{anchor:s.currentTarget,align:"end",gap:4},{className:"todo-status-filter-popover todo-compact-popover",ariaLabel:n,width:220})}},o.createElement(Zr,null))}function ud(e){return e==="flagged"?o.createElement(we,null):e==="priority"?o.createElement(io,null):e==="due"?o.createElement(cr,null):e==="updated"?o.createElement(hu,null):e==="created"?o.createElement(bu,null):o.createElement(yu,null)}function Qp({sortField:e,setSortField:t,sortDir:r,setSortDir:n}){let[i,s]=o.useState(e),[a,l]=o.useState(r),p=Object.entries(os);return o.createElement("div",{className:"todo-filter-popover-body"},o.createElement("div",{className:"todo-sort-heading"},o.createElement("span",null,d("todo.filters.sort")),o.createElement("div",{className:"todo-sort-directions"},o.createElement("button",{className:`todo-sort-direction${a==="desc"?" active":""}`,type:"button","aria-label":d("auto.01e635f27ec2"),title:d("auto.01e635f27ec2"),"aria-pressed":a==="desc",onClick:()=>{l("desc"),n("desc")}},o.createElement(fs,null)),o.createElement("button",{className:`todo-sort-direction${a==="asc"?" active":""}`,type:"button","aria-label":d("auto.4fee0a06b6e4"),title:d("auto.4fee0a06b6e4"),"aria-pressed":a==="asc",onClick:()=>{l("asc"),n("asc")}},o.createElement(ms,null)))),o.createElement("div",{className:"todo-sort-options"},p.map(([c,u])=>o.createElement("button",{key:c,type:"button",className:`todo-sort-option${i===c?" active":""}`,"aria-pressed":i===c,onClick:()=>{s(c),t(c)}},ud(c),o.createElement("span",null,d(u))))))}var em={scheduled:()=>o.createElement(cr,null),today:()=>o.createElement(Wr,null),week:()=>o.createElement(Es,null),flagged:()=>o.createElement(we,null),all:()=>o.createElement(qr,null),completed:()=>o.createElement(Xe,null)},ly=()=>{let{activePluginTab:e,dateFormat:t}=St("activePluginTab","dateFormat"),{selectedDate:r,selectedDateRange:n}=js(),i=wt(),s=an(),[a,l]=zs(),[p]=Ft(),[c,u]=Bu(),{sortField:m,sortDir:b,compact:w}=c,[y,x]=Rt(),k=It(),I=Hu(),z=Zu(),A=o.useMemo(()=>Ou(z),[z]),E=e?.pluginId===h.pluginId,P=si(m,b,"left_sidebar");En(P.openDetail);let F=ae(new Date),j=o.useMemo(()=>_u(P.todos,F),[P.todos,F]),H=o.useMemo(()=>Gu(P.todos),[P.todos]),J=o.useMemo(()=>li(P.ordered,{view:s,showCompleted:p,today:F,statusFilter:y,search:a,selectedDate:r,selectedDateRange:n}),[P.ordered,s,p,y,a,r,n,F]),V=Xp({c:P,view:s,today:F,dateFormat:t,pageActive:E}),M=k.map(T=>T.id),v=Tr(y,M,p),C=M.filter(T=>to(T)),D=T=>T.length===v.length&&T.every(O=>v.includes(O)),N=D(M)?"all":D(C)?"completed":D(M.filter(T=>!to(T)))?"todo":null,U={all:o.createElement(qr,null),completed:o.createElement(Xe,null),todo:o.createElement(xu,null)},$={all:d("todo.chip.all"),completed:d("todo.view.completed"),todo:d("todo.status.todo")},W=T=>{h.ui.openMenu(["all","completed","todo"].map(O=>({label:$[O],icon:U[O],type:"radio",checked:N===O,onSelect:()=>{zt(O!=="todo"),x(O==="completed"&&C.length?C:"all")}})),{anchor:T,align:"end"})},q=T=>{h.ui.openPopover(()=>o.createElement(Qp,{sortField:m,setSortField:O=>u({sortField:O}),sortDir:b,setSortDir:O=>u({sortDir:O})}),{anchor:T,align:"end"},{className:"todo-sort-popover",ariaLabel:d("auto.63e08dc2a4e3")})},_=()=>{h.workspace.patchTimeControl({selectedDate:null,rangeStart:null,rangeEnd:null})},B=(T,O)=>{if(O.shiftKey){let K=Hp(s);kt(Wp({...K,names:qp(K.names,T)}))}else kt({kind:"groups",names:[T]})},G=(T,O,K,Q,ie,ce,te,fe,Ze)=>{let Ke=Ls(s,O),it=O.kind==="groups"&&O.names.length===1&&!O.includeUngrouped&&s.kind==="groups"?s.names.some(je=>ee(je)===ee(O.names[0])):Ke;return o.createElement("button",{key:gt(O),type:"button",className:`todo-tree-row${ie?" nested":""}${Ze?" todo-subgroup":""}${ce?` todo-${ce}-chip`:""}${it?" active":""}`,"aria-current":Ke?"true":void 0,"aria-label":ce?`${T} ${K}`:void 0,title:ce?T:void 0,"aria-pressed":O.kind==="groups"?it:void 0,style:te?{"--todo-chip-color":Me(te),"--todo-chip-on":fe??Vt(te)}:void 0,onClick:je=>{br(je)||O.kind!=="groups"||O.names.length!==1?kt(O,br(je)):B(O.names[0],je)},onAuxClick:je=>{je.button===1&&(je.preventDefault(),kt(O,!0))}},Q&&o.createElement("span",{className:"todo-tree-icon"},Q),ie&&o.createElement("span",{className:"todo-tree-dot",style:{background:Me(ie)},"aria-hidden":"true"}),o.createElement("span",{className:"todo-tree-label"},T),o.createElement("span",{className:"todo-tree-count"},K))},g=!!(a||r||n||y!=="all")?d("auto.006b85a57ddf"):d("auto.cec28cbe4204"),f=n?`${De(n.start,t)} \u2013 ${De(n.end,t)}`:r?De(r,t):null,S=d("todo.fab.newTodo");return o.createElement("div",{className:"todo-panel"},o.createElement("header",{className:"panel-header"},o.createElement("span",{className:"panel-title"},d("auto.fdebf6672120")),o.createElement("div",{className:"todo-header-actions"},!E&&o.createElement(o.Fragment,null,o.createElement("button",{className:`todo-menu-btn todo-status-menu-btn${N==="todo"?"":" active"}`,"aria-label":d("todo.filters.title"),"aria-haspopup":"menu",title:N?`${d("todo.filters.title")}: ${$[N]}`:d("todo.filters.title"),type:"button",onClick:T=>W(T.currentTarget)},N?U[N]:o.createElement(Pu,null)),o.createElement(ci,{className:"todo-menu-btn todo-sources-menu-btn"}),o.createElement("button",{className:"todo-menu-btn todo-density-menu-btn","aria-label":d("auto.e3719eae891e"),"aria-pressed":w,title:w?d("auto.e3719eae891e"):d("auto.d2f76731e1e1"),type:"button",onClick:()=>u({compact:!w})},w?o.createElement(fu,null):o.createElement(gu,null)),o.createElement("button",{className:"todo-menu-btn todo-sort-menu-btn","aria-label":d("auto.63e08dc2a4e3"),title:`${b==="asc"?d("auto.4fee0a06b6e4"):d("auto.01e635f27ec2")} \xB7 ${d(os[m])}`,type:"button",onClick:T=>q(T.currentTarget)},b==="asc"?o.createElement(ms,null):o.createElement(fs,null),ud(m))),o.createElement("button",{className:"plugin-open-page",type:"button","aria-label":d("auto.25097a85052b"),title:d("auto.25097a85052b"),onClick:T=>br(T)?yr(s,!0):h.workspace.openMainTab(),onAuxClick:T=>{T.button===1&&(T.preventDefault(),yr(s,!0))}}))),o.createElement("div",{className:"search-field-row"},o.createElement("div",{className:"todo-tree-search search-field"},o.createElement(Lt,{className:"search-field-icon"}),o.createElement("input",{className:"search-field-input",value:a,onChange:T=>l(T.target.value),onKeyDown:T=>{T.key==="Escape"&&l("")},placeholder:d("auto.7be377261c61"),"aria-label":d("auto.e0345e9d3092")}),a&&o.createElement("button",{className:"search-field-action",onClick:()=>l(""),"aria-label":d("auto.67300d0fed7c"),type:"button"},o.createElement(be,null)))),E?o.createElement("div",{className:"todo-tree todo-active-navigation"},V.form,o.createElement("nav",{className:"todo-smart-grid","aria-label":d("auto.fdebf6672120")},A.map(T=>G(d(T.labelKey),{kind:"smart",id:T.id},j[T.id],em[T.id](),void 0,"smart",T.color,en(T,Vt)))),o.createElement(Zp,{groups:i,row:T=>G(T.name,{kind:"groups",names:[T.name]},Ru(H,T.name),void 0,_e(T.name,i),void 0,void 0,void 0,T.parent!==void 0)}),o.createElement(Jp,{view:s})):o.createElement(o.Fragment,null,!a&&o.createElement("div",{className:"todo-tree"},o.createElement("nav",{className:"todo-smart-strip","aria-label":d("auto.fdebf6672120")},f?o.createElement("button",{type:"button",className:"todo-tree-row todo-smart-chip todo-calendar-selection-chip active",title:d("auto.f93fb4b1ab19"),onClick:_},o.createElement("span",{className:"todo-tree-icon"},o.createElement(Wr,null)),o.createElement("span",{className:"todo-tree-label"},f),o.createElement("span",{className:"todo-chip-clear","aria-hidden":"true"},o.createElement(be,null))):A.map(T=>G(d(T.labelKey),{kind:"smart",id:T.id},j[T.id],em[T.id](),void 0,"smart",T.color,en(T,Vt))))),o.createElement("div",{className:"todo-list"},V.form,P.loading?o.createElement("div",{className:"right-sidebar-empty"},o.createElement("p",null,d("auto.b5868978587a"))):J.length?o.createElement(Bp,{todos:J,groups:i,compact:w,controller:P,mode:I,weekStart:h.getState().weekStart,timeline:s.kind==="smart"&&s.id==="completed"}):o.createElement("div",{className:"right-sidebar-empty"},o.createElement("p",null,g)))),!V.composing&&o.createElement("button",{ref:V.fabRef,className:"todo-fab",type:"button","aria-label":S,title:S,disabled:P.creating,onClick:V.open},o.createElement(pt,null)),o.createElement(ti,{c:P}))},tm=()=>o.createElement(ly,null);function om(){return h.workspace.openOwnSettings("groups"),Promise.resolve()}var rm=[{id:"note",labelKey:"todo.table.note"},{id:"group",labelKey:"todo.table.group"},{id:"priority",labelKey:"todo.table.priority"},{id:"due",labelKey:"todo.table.due"},{id:"flagged",labelKey:"todo.flagged"},{id:"location",labelKey:"todo.table.location"},{id:"tags",labelKey:"todo.table.tags"}],cy=["title","due","priority","group","note"],ui=[10,20,30,40,50,100,200,500],Kt=tt.map(e=>e.id).reverse(),pd=rm.map(e=>e.id),_o={note:200,group:132,priority:104,due:156,flagged:92,location:140,tags:140};function co(e,t,r){let n=e.ownerDocument.createElement("span");n.className=t,n.style.cssText="position:absolute;visibility:hidden;left:-9999px;top:0;max-width:none;margin:0",n.innerHTML=r,e.appendChild(n);let i=n.getBoundingClientRect().width;return n.remove(),Math.ceil(i)}var uo=e=>e.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function nm(e,t=!1){let[r,n]=o.useState({due:_o.due,priority:_o.priority,flagged:_o.flagged,mins:{...pn}}),i=h.getState().dateFormat,s=h.ui.language();return o.useLayoutEffect(()=>{let a=e.current;if(!a)return;let l=ae(new Date),p={today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},c=[p.today,p.tomorrow,p.yesterday,...Array.from({length:12},(k,I)=>Ge(`2030-${String(I+1).padStart(2,"0")}-28`,l,p,s,i))],u=Math.max(...c.map(k=>co(a,"todo-table-cell-btn is-overdue",`<span>${uo(k)}</span><span class="todo-table-time">23:59</span>`)),co(a,"todo-table-sort active",`<span>${uo(d("todo.table.due"))}</span><svg width="12" height="12"></svg>`),t?co(a,"todo-table-cell-btn is-overdue",`<span>${uo(`${ar("2030-12-28",i)} 23:59 \u2192 ${ar("2030-12-29",i)} 23:59`)}</span>`):0),m=Math.max(...Kt.map(k=>co(a,"todo-table-cell-btn",`<svg width="14" height="14"></svg><span>${uo(Fe(k))}</span>`)),co(a,"todo-table-sort active",`<span>${uo(d("todo.table.priority"))}</span><svg width="12" height="12"></svg>`)),b=co(a,"todo-table-sort active",`<span>${uo(d("todo.flagged"))}</span><svg width="12" height="12"></svg>`),w=k=>co(a,"todo-table-sort active",`<span>${uo(d(k))}</span><svg width="12" height="12"></svg>`)+16,y=Object.fromEntries(gi.map(k=>[k,Math.max(pn[k],w(k==="title"?"todo.table.title":pi[k]))])),x={due:Math.max(u+10,96),priority:Math.max(m+10,72),flagged:Math.max(b+10,48),mins:y};n(k=>JSON.stringify(k)===JSON.stringify(x)?k:x)},[e,i,s,t]),r}var uy=360;function sm(e,t){let[r,n]=o.useState(_o.tags),i=o.useMemo(()=>[...new Set(t.map(a=>(a.tags??[]).join(`
`)).filter(Boolean))],[t]),s=i.join("\0");return o.useLayoutEffect(()=>{let a=e.current;if(!a)return;let l=Math.max(0,...i.map(p=>co(a,"",p.split(`
`).map(c=>`<span class="todo-table-tag">#${uo(c)}</span>`).join(""))));n(Math.min(uy,Math.max(_o.tags,l+12)))},[e,s]),r}var im=240,am=82,pi=Object.fromEntries(rm.map(e=>[e.id,e.labelKey]));function py(e){if(!Array.isArray(e))return cy;let t=[...new Set(e)].filter(r=>r==="title"||pd.includes(r));return t.includes("title")?t:["title",...t]}function my(e){return Array.isArray(e)?Kt.filter(t=>e.includes(t)):[]}function dm(e){return ui.includes(e)?e:ui[0]}function mn(e,t){let[r,n]=o.useState(()=>t(h.settings.get()[e]));o.useEffect(()=>h.settings.subscribe(()=>{let s=t(h.settings.get()[e]);n(a=>JSON.stringify(a)===JSON.stringify(s)?a:s)}),[e,t]);let i=o.useCallback(s=>{n(s),h.settings.set(e,s)},[e]);return[r,i]}var mi=()=>mn("pageColumns",py),fi=e=>e==="title"?"todo.table.title":pi[e],fn=()=>mn("pagePriorityFilter",my),gi=["title","note","group","location","tags"],pn={title:180,note:120,group:104,location:104,tags:96},md=900;function lm(e){let t=e&&typeof e=="object"?e:{},r={};for(let n of gi){let i=t[n];typeof i=="number"&&Number.isFinite(i)&&(r[n]=Math.round(Math.min(md,Math.max(pn[n],i))))}return r}function fy({label:e,active:t,icon:r,onOpen:n}){return o.createElement("button",{type:"button",className:`todo-page-appbar-btn${t?" active":""}`,"aria-label":e,title:e,onClick:i=>n(i.currentTarget)},r)}function cm(){let[e]=Rt(),[t]=Ft(),n=It().map(l=>l.id),i=Tr(e,n,t),s=e!=="all"&&i.length!==n.length,a=d("todo.filters.statuses");return o.createElement("button",{type:"button",className:`todo-table-status-filter${s?" active":""}`,"aria-label":a,title:a,onClick:l=>{h.ui.openPopover(()=>o.createElement(Yp,null),{anchor:l.currentTarget,align:"start",gap:4},{className:"todo-status-filter-popover",ariaLabel:a})}},o.createElement(Xe,null))}function gy(){let[e,t]=fn();return o.createElement("div",{className:"todo-status-filter-menu"},Kt.map(r=>{let n=e.includes(r);return o.createElement("button",{type:"button",className:"todo-status-filter-option","aria-pressed":n,key:r,onClick:()=>t(n?e.filter(i=>i!==r):Kt.filter(i=>e.includes(i)||i===r))},o.createElement("span",{className:"todo-status-filter-check","aria-hidden":"true"},n?"\u2713":""),o.createElement("span",{className:"todo-status-filter-glyph"},o.createElement(rt,{priority:r})),o.createElement("span",null,Fe(r)))}))}function um(){let[e]=fn();return o.createElement(fy,{label:d("todo.table.priority"),active:e.length>0,icon:o.createElement(io,null),onOpen:t=>{h.ui.openPopover(()=>o.createElement(gy,null),{anchor:t,align:"start",gap:4},{className:"todo-status-filter-popover todo-compact-popover",ariaLabel:d("todo.table.priority"),width:168})}})}function hy(){let[e,t]=mi(),r=[...e,...pd.filter(p=>!e.includes(p))],[n,i]=o.useState(null),[s,a]=o.useState(null),l=(p,c,u)=>{if(p===c)return;let m=r.filter(b=>b!==p);m.splice(m.indexOf(c)+(u?1:0),0,p),t(m.filter(b=>e.includes(b)))};return o.createElement("div",{className:"todo-status-filter-menu todo-column-menu",onDragEnd:()=>{i(null),a(null)}},o.createElement("div",{className:"todo-table-menu-label"},d("todo.table.toggleColumns")),o.createElement("div",{className:"todo-filter-divider"}),r.map((p,c)=>{let u=e.includes(p),m=p==="title",b=d(fi(p));return o.createElement("div",{key:p,className:`todo-column-option${m?" is-locked":""}${n===p?" is-dragging":""}${s?.id===p?s.after?" drop-after":" drop-before":""}`,onDragOver:w=>{if(!n)return;w.preventDefault();let y=w.currentTarget.getBoundingClientRect();a({id:p,after:w.clientY>y.top+y.height/2})},onDrop:w=>{w.preventDefault(),n&&s&&l(n,s.id,s.after),i(null),a(null)}},o.createElement("span",{className:"todo-column-grip",draggable:!0,role:"button",tabIndex:0,"aria-label":d("todo.table.reorderColumn",{p0:b}),title:d("todo.table.reorderColumn",{p0:b}),onDragStart:w=>{w.dataTransfer.effectAllowed="move",w.dataTransfer.setData("text/plain",p);let y=w.currentTarget.parentElement;y&&w.dataTransfer.setDragImage(y,12,y.offsetHeight/2),i(p)},onKeyDown:w=>{if(!w.altKey||w.key!=="ArrowUp"&&w.key!=="ArrowDown")return;w.preventDefault();let y=r[c+(w.key==="ArrowUp"?-1:1)];y&&l(p,y,w.key==="ArrowDown")}},o.createElement(no,null)),o.createElement("button",{type:"button",className:"todo-column-toggle","aria-pressed":u,disabled:m,onClick:()=>t(r.filter(w=>w===p?!u:e.includes(w)))},o.createElement("span",{className:"todo-status-filter-check","aria-hidden":"true"},u?"\u2713":""),o.createElement("span",null,b)))}))}function pm(){return o.createElement("button",{type:"button",className:"todo-page-appbar-btn","aria-label":d("todo.table.toggleColumns"),title:d("todo.table.toggleColumns"),onClick:e=>{h.ui.openPopover(()=>o.createElement(hy,null),{anchor:e.currentTarget,align:"end",gap:4},{className:"todo-status-filter-popover todo-compact-popover",ariaLabel:d("todo.table.toggleColumns"),width:196})}},o.createElement(Nu,null))}function fd({field:e,label:t,className:r,sort:n,onSort:i,width:s,resize:a,thProps:l}){let p=n.field===e,c=p?n.dir==="asc"?Ts:Ss:ur;return o.createElement("th",{...l,className:r,style:s===void 0?void 0:{width:s},"aria-sort":p?n.dir==="asc"?"ascending":"descending":"none"},o.createElement("button",{type:"button",className:`todo-table-sort${p?" active":""}`,"aria-label":t,title:t,onClick:()=>i(p?n.dir==="asc"?{field:e,dir:"desc"}:{field:"auto",dir:"asc"}:{field:e,dir:"asc"})},o.createElement("span",null,t),o.createElement(c,null)),a)}function mm({id:e,label:t,min:r,onDrag:n,onCommit:i,onReset:s}){let a=o.useRef(null),l=p=>Math.round(Math.min(md,Math.max(r,p)));return o.createElement("span",{className:"todo-col-resize",role:"separator","aria-orientation":"vertical","aria-label":d("todo.table.resizeColumn",{p0:t}),title:d("todo.table.resizeColumn",{p0:t}),onClick:p=>p.stopPropagation(),onDoubleClick:p=>{p.stopPropagation(),s(e)},onPointerDown:p=>{if(p.button!==0)return;p.preventDefault(),p.stopPropagation();let c=p.currentTarget.parentElement,u=c?c.getBoundingClientRect().width:pn[e];a.current={startX:p.clientX,startWidth:u,width:u},p.currentTarget.setPointerCapture?.(p.pointerId),p.currentTarget.classList.add("is-dragging")},onPointerMove:p=>{if(!a.current)return;let c=l(a.current.startWidth+p.clientX-a.current.startX);a.current.width=c,n(e,c)},onPointerUp:p=>{a.current&&(p.currentTarget.classList.remove("is-dragging"),p.currentTarget.releasePointerCapture?.(p.pointerId),i(e,a.current.width),a.current=null)},onPointerCancel:p=>{p.currentTarget.classList.remove("is-dragging"),a.current=null}})}var fm='input, button, a, textarea, [contenteditable="true"]',gm=id(function({todo:t,groups:r,columns:n,actions:i,pending:s,env:a,selected:l,current:p,onPick:c,onSelect:u,onMove:m,onClear:b}){let w=o.useRef(null);o.useEffect(()=>w.current?kn(t.id,w.current):void 0,[t.id]);let y=ad(t.title),x=vr(t.note),{check:k}=dd(t,s,i.patchTodo),I=Te(t),z=!!t.source,A=g=>i.patchTodo(t.id,g),E=a.today,P=a.dateFormat,F=t.dueDate?Ge(t.dueDate,E,{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},a.language,P):"",j=!!t.dueDate&&!t.completed&&Wt(t)<E,H=Se(t),J=o.useRef(p);J.current=p;let[V,M]=o.useState(!1),v=o.useRef(null);o.useEffect(()=>()=>{v.current&&clearTimeout(v.current)},[]);let[C,D]=o.useState(t.title),N=()=>{let g=C.trim();M(!1),g&&g!==t.title&&A({title:g})},[U,$]=o.useState(null),W=(g,f)=>{$(g),f.catch(()=>{}).finally(()=>$(S=>S===g?null:S))},q=(g,f,S,T,O=260)=>{z||W(g,h.ui.openPopover(T,{anchor:f,align:"start",gap:4},{className:"todo-cell-popover",ariaLabel:S,width:O}))},_=(g,f,S)=>U===g?o.createElement("span",{className:"todo-table-placeholder"},f,o.createElement("span",null,S)):null,B=g=>`todo-table-${g}${U===g?" is-editing":""}`,G=g=>{if(z)return;let f=t.note,S=()=>{f!==t.note&&A({note:f})};$("note"),h.ui.openPopover(({close:T})=>o.createElement(qs,{initial:t.note,onInput:O=>{f=O},onDone:()=>{S(),T()}}),{anchor:g,align:"start",gap:4},{className:"todo-cell-popover",ariaLabel:d("todo.edit.notes"),width:360,beforeDismiss:()=>(S(),!0)}).catch(()=>{}).finally(()=>$(T=>T==="note"?null:T))},L=g=>{switch(g){case"note":return o.createElement("td",{className:B("note"),title:x||void 0},o.createElement("button",{type:"button",className:"todo-table-edit-btn",disabled:s,"aria-label":d("todo.table.editCell",{p0:d("todo.table.note")}),onClick:f=>G(f.currentTarget)},x?o.createElement("span",{className:"todo-table-note-text"},x):_("note",null,d("todo.table.note"))));case"group":return o.createElement("td",{className:B("group")},o.createElement("button",{type:"button",className:"todo-table-edit-btn",disabled:s,"aria-label":d("todo.table.editCell",{p0:d("todo.table.group")}),onClick:f=>!z&&W("group",h.ui.openMenu([{label:d("todo.chip.noGroup"),type:"radio",checked:!t.group,onSelect:()=>A({group:void 0})},...Ut(ze(r),r,S=>({label:S,type:"radio",checked:t.group===S,color:_e(S,r),onSelect:()=>A({group:S})}))],{anchor:f.currentTarget,align:"start"}))},t.group?o.createElement(wr,{name:t.group,groups:r}):_("group",null,d("todo.table.group"))));case"priority":return o.createElement("td",{className:B("priority")},o.createElement("button",{type:"button",className:`todo-table-cell-btn${t.priority==="normal"?" muted":""}`,disabled:s,title:d("todo.table.priority"),onClick:f=>!z&&W("priority",h.ui.openMenu(Kt.map(S=>({label:Fe(S),icon:o.createElement(rt,{priority:S}),type:"radio",checked:t.priority===S,onSelect:()=>A({priority:S})})),{anchor:f.currentTarget}))},o.createElement(rt,{priority:t.priority}),o.createElement("span",null,Fe(t.priority))));case"due":return o.createElement("td",{className:B("due")},o.createElement("button",{type:"button",className:`todo-table-cell-btn todo-table-due-text${j?" is-overdue":""}`,disabled:s,"aria-label":d("todo.table.editCell",{p0:d("todo.table.due")}),title:t.dueDate?H?`${De(t.dueDate,P)}${t.startTime?` ${t.startTime}`:""} \u2192 ${De(H,P)}${t.endTime?` ${t.endTime}`:""}`:De(t.dueDate,P):d("todo.field.dueDate"),onClick:f=>q("due",f.currentTarget,d("todo.field.dueDate"),()=>o.createElement(ei,{todo:t,onPatch:S=>{A(S)}}),272)},H?o.createElement("span",null,`${ar(t.dueDate,P)}${t.startTime?` ${t.startTime}`:""} \u2192 ${ar(H,P)}${t.endTime?` ${t.endTime}`:""}`):o.createElement(o.Fragment,null,o.createElement("span",null,F),t.startTime&&o.createElement("span",{className:"todo-table-time"},t.startTime))));case"flagged":return o.createElement("td",{className:B("flagged")},o.createElement("button",{type:"button",className:`todo-table-flag-btn${t.flagged?" on":""}`,"aria-pressed":!!t.flagged,disabled:s,"aria-label":d("todo.flag"),title:d(t.flagged?"todo.flagged":"todo.flag"),onClick:()=>{z||A({flagged:!t.flagged})}},o.createElement(we,null)));case"location":return o.createElement("td",{className:B("location")},o.createElement("button",{type:"button",className:"todo-table-cell-btn todo-table-edit-btn",disabled:s,"aria-label":d("todo.table.editCell",{p0:d("todo.table.location")}),title:t.location?.name??d("todo.field.location"),onClick:f=>q("location",f.currentTarget,d("todo.field.location"),()=>o.createElement(Xs,{todo:t,onPatch:S=>{A(S)}}),300)},t.location?o.createElement(o.Fragment,null,o.createElement(Ue,null),o.createElement("span",null,t.location.name)):_("location",o.createElement(Ue,null),d("todo.field.location"))));case"tags":return o.createElement("td",{className:B("tags"),title:t.tags?.map(f=>`#${f}`).join(" ")||void 0},o.createElement("button",{type:"button",className:"todo-table-edit-btn",disabled:s,"aria-label":d("todo.table.editCell",{p0:d("todo.table.tags")}),onClick:f=>q("tags",f.currentTarget,d("todo.edit.tags"),()=>o.createElement(Ys,{todo:t,onPatch:S=>{A(S)}}),280)},t.tags?.length?t.tags.map(f=>o.createElement("span",{key:f,className:"todo-table-tag"},"#",f)):_("tags",null,d("todo.table.tags"))))}};return o.createElement("tr",{ref:w,className:`todo-table-row${t.completed?" completed":""}${l?" selected":""}${U||V?" is-editing":""}`,"data-todo-id":t.id,"data-status":I,"aria-selected":l,tabIndex:0,onContextMenu:g=>Js(g,{todo:t,groupNames:ze(r),setOpenId:i.setMenuId,onEdit:()=>i.openDetail(t.id),onPatch:A,onRequestDelete:()=>ro(t,i.removeTodo),disabled:s}),onKeyDown:g=>{g.target===g.currentTarget&&(g.key==="ArrowDown"||g.key==="ArrowUp"?(g.preventDefault(),m(t.id,g.key==="ArrowDown"?1:-1)):g.key==="Enter"?(g.preventDefault(),i.openDetail(t.id)):g.key===" "?(g.preventDefault(),c(t.id,!1)):g.key==="Escape"&&(b(),g.currentTarget.blur()))},onClickCapture:g=>{p||h.ui.hasModKey(g)||g.shiftKey||g.target.closest(".todo-table-select, .todo-table-flag-btn")||(g.stopPropagation(),u(t.id),g.currentTarget.focus({preventScroll:!0}))},onClick:g=>{g.target.closest(fm)||(h.ui.hasModKey(g)||g.shiftKey)&&c(t.id,g.shiftKey)},onDoubleClick:g=>{let f=!!g.target.closest(".todo-table-title-btn");f&&v.current&&(clearTimeout(v.current),v.current=null),!(!f&&g.target.closest(fm)||h.ui.hasModKey(g)||g.shiftKey)&&i.openDetail(t.id)}},o.createElement("td",{className:"todo-table-select"},k),n.map(g=>o.createElement(o.Fragment,{key:g},g==="title"?o.createElement("td",{className:"todo-table-title"},V?o.createElement("input",{className:"todo-table-new-input todo-table-title-input",value:C,autoFocus:!0,"aria-label":d("todo.table.title"),onChange:f=>D(f.target.value),onBlur:N,onKeyDown:f=>{f.nativeEvent.isComposing||(f.key==="Enter"?(f.preventDefault(),N()):f.key==="Escape"&&(f.preventDefault(),D(t.title),M(!1)))}}):o.createElement("button",{type:"button",className:"todo-table-edit-btn todo-table-title-btn",disabled:s,"aria-label":d("todo.table.editTitle",{p0:t.title}),onClick:f=>{if(h.ui.hasModKey(f)||f.shiftKey){c(t.id,f.shiftKey);return}f.detail>1||(v.current&&clearTimeout(v.current),!z&&(v.current=setTimeout(()=>{v.current=null,J.current&&(D(t.title),M(!0))},220)))}},y?o.createElement("span",{className:"todo-table-title-text",dangerouslySetInnerHTML:{__html:y}}):o.createElement("span",{className:"todo-table-title-text"},t.title))):L(g))),o.createElement("td",{className:"todo-table-actions"},t.source&&o.createElement("span",{className:"todo-flag-mark todo-source-mark",title:d("todo.sources.from",{p0:t.source.name}),"aria-label":d("todo.sources.from",{p0:t.source.name})},o.createElement(ft,{icon:t.source.icon}))))});function by(e){return e.split(/\r?\n/).map(t=>t.trim().replace(/^(?:[-*+•]|\d+[.)])\s+/,"").replace(/^\[[ xX]?\]\s*/,"").trim()).filter(Boolean)}function hm({order:e,groups:t,c:r,newTaskPatch:n,active:i,onActivate:s,onRemove:a}){let[l,p]=o.useState(""),[c,u]=o.useState({}),m=o.useRef(null),b=o.useRef(null),w=o.useRef(!1);o.useEffect(()=>{let M=()=>{let C=m.current;C&&(!C.ownerDocument.hasFocus()&&!/jsdom/i.test(navigator.userAgent)&&C.ownerDocument.defaultView?.focus(),C.focus())};M();let v=window.setTimeout(M,60);return()=>window.clearTimeout(v)},[]);let y=o.useRef({draft:l,draftFields:c,create:r.create,newTaskPatch:n});y.current={draft:l,draftFields:c,create:r.create,newTaskPatch:n};let x=o.useRef(!1),k=o.useRef(!1),I=async(M,v)=>{let{draftFields:C,create:D,newTaskPatch:N}=y.current,U=ae(new Date);for(let $ of M){let W=ss($,U);if(!W.title)continue;let q=W.dueDate||C.dueDate;await D(W.title,void 0,{background:v,patch:{...N?.(),priority:W.priority!=="normal"?W.priority:C.priority??W.priority,...q?{dueDate:q}:{},...C.group?{group:C.group}:{},...C.flagged?{flagged:!0}:{},...C.note?.trim()?{note:C.note}:{},...C.location?{location:C.location}:{},...C.tags?.length?{tags:C.tags}:{},...C.status?Ce(C.status):{}}})}},z=async M=>{x.current=!0;try{await I(M,!1)}finally{x.current=!1}p(""),m.current?.focus()},A=()=>{k.current=!0,a()},E=()=>{if(k.current||x.current)return;k.current=!0;let M=y.current.draft;M.trim()&&I([M],!0),a()};o.useEffect(()=>()=>{k.current||x.current||!y.current.draft.trim()||(k.current=!0,I([y.current.draft],!0))},[]);let P=()=>{window.setTimeout(()=>{let M=b.current?.ownerDocument;w.current||!M||!M.hasFocus()||b.current?.contains(M.activeElement)||E()},0)};o.useEffect(()=>{let M=C=>{w.current||b.current?.contains(C.target)||E()},v=b.current?.ownerDocument;return v?.addEventListener("pointerdown",M,!0),()=>v?.removeEventListener("pointerdown",M,!0)});let F=o.useRef(i);o.useEffect(()=>{F.current&&!i&&E(),F.current=i});let j=M=>{w.current=!0,M.catch(()=>{}).finally(()=>{w.current=!1,m.current?.focus()})},H=M=>{switch(M){case"due":{let v=c.dueDate,C=v?Ge(v,ae(new Date),{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},h.ui.language(),h.getState().dateFormat):"";return o.createElement("td",{key:M,className:"todo-table-due"},o.createElement("button",{type:"button",className:"todo-table-cell-btn todo-table-due-text",disabled:r.creating,"aria-label":d("todo.table.editCell",{p0:d("todo.table.due")}),onClick:D=>j(h.ui.pickDateTime({mode:"date",value:v??"",ariaLabel:d("todo.field.dueDate")},{anchor:D.currentTarget,align:"start",gap:4}).then(N=>{N!==null&&u(U=>({...U,dueDate:N||void 0}))}))},C?o.createElement("span",null,C):o.createElement("span",{className:"todo-table-new-hint"},d("todo.table.due"))))}case"priority":{let v=c.priority??"normal";return o.createElement("td",{key:M,className:"todo-table-priority"},o.createElement("button",{type:"button",className:`todo-table-cell-btn${v==="normal"?" muted":""}`,disabled:r.creating,title:d("todo.table.priority"),onClick:C=>j(h.ui.openMenu(Kt.map(D=>({label:Fe(D),icon:o.createElement(rt,{priority:D}),type:"radio",checked:v===D,onSelect:()=>u(N=>({...N,priority:D}))})),{anchor:C.currentTarget}))},o.createElement(rt,{priority:v}),o.createElement("span",null,Fe(v))))}case"group":return o.createElement("td",{key:M,className:"todo-table-group"},o.createElement("button",{type:"button",className:"todo-table-edit-btn",disabled:r.creating,"aria-label":d("todo.table.editCell",{p0:d("todo.table.group")}),onClick:v=>j(h.ui.openMenu([{label:d("todo.chip.noGroup"),type:"radio",checked:!c.group,onSelect:()=>u(C=>({...C,group:void 0}))},...Ut(ze(t),t,C=>({label:C,type:"radio",checked:c.group===C,color:_e(C,t),onSelect:()=>u(D=>({...D,group:C}))}))],{anchor:v.currentTarget,align:"start"}))},c.group?o.createElement(wr,{name:c.group,groups:t}):o.createElement("span",{className:"todo-table-new-hint"},d("todo.table.group"))));case"flagged":return o.createElement("td",{key:M,className:"todo-table-flagged"},o.createElement("button",{type:"button",className:`todo-table-flag-btn${c.flagged?" on":""}`,"aria-pressed":!!c.flagged,disabled:r.creating,"aria-label":d("todo.flag"),onClick:()=>u(v=>({...v,flagged:!v.flagged||void 0}))},o.createElement(we,null)));case"note":return o.createElement("td",{key:M,className:"todo-table-note",title:c.note||void 0},o.createElement("button",{type:"button",className:"todo-table-edit-btn",disabled:r.creating,"aria-label":d("todo.table.editCell",{p0:d("todo.table.note")}),onClick:v=>{let C=c.note??"",D=()=>u(N=>({...N,note:C||void 0}));j(h.ui.openPopover(({close:N})=>o.createElement(qs,{initial:c.note??"",onInput:U=>{C=U},onDone:()=>{D(),N()}}),{anchor:v.currentTarget,align:"start",gap:4},{className:"todo-cell-popover",ariaLabel:d("todo.edit.notes"),width:360,beforeDismiss:()=>(D(),!0)}))}},c.note?o.createElement("span",{className:"todo-table-note-text"},vr(c.note)):o.createElement("span",{className:"todo-table-new-hint"},d("todo.table.note"))));case"location":return o.createElement("td",{key:M,className:"todo-table-location"},o.createElement("button",{type:"button",className:"todo-table-cell-btn todo-table-edit-btn",disabled:r.creating,"aria-label":d("todo.table.editCell",{p0:d("todo.table.location")}),onClick:v=>j(h.ui.openPopover(()=>o.createElement(Xs,{todo:{location:c.location},onPatch:C=>u(D=>({...D,location:C.location}))}),{anchor:v.currentTarget,align:"start",gap:4},{className:"todo-cell-popover",ariaLabel:d("todo.field.location"),width:300}))},c.location?o.createElement(o.Fragment,null,o.createElement(Ue,null),o.createElement("span",null,c.location.name)):o.createElement("span",{className:"todo-table-new-hint"},d("todo.field.location"))));case"tags":return o.createElement("td",{key:M,className:"todo-table-tags"},o.createElement("button",{type:"button",className:"todo-table-edit-btn",disabled:r.creating,"aria-label":d("todo.table.editCell",{p0:d("todo.table.tags")}),onClick:v=>j(h.ui.openPopover(()=>o.createElement(Ys,{todo:{tags:c.tags??[]},onPatch:C=>u(D=>({...D,tags:C.tags}))}),{anchor:v.currentTarget,align:"start",gap:4},{className:"todo-cell-popover",ariaLabel:d("todo.edit.tags"),width:280}))},c.tags?.length?c.tags.map(v=>o.createElement("span",{key:v,className:"todo-table-tag"},"#",v)):o.createElement("span",{className:"todo-table-new-hint"},d("todo.table.tags"))));default:return o.createElement("td",{key:M,className:`todo-table-${M}`})}},J=c.status?Nt().find(M=>M.status===c.status):void 0,V=M=>j(h.ui.openMenu(Nt().map(v=>({label:v.label,icon:o.createElement(Ae,{status:v.status,dotCls:v.cls,color:v.color}),type:"radio",checked:v.status===null?!c.status:v.status===c.status,onSelect:()=>u(C=>({...C,status:v.status}))})),{anchor:M}));return o.createElement("tr",{className:"todo-table-new-row",ref:b,onBlur:P,onFocus:s},o.createElement("td",{className:"todo-table-select"},o.createElement("button",{type:"button",className:"todo-table-new-status",disabled:r.creating,"aria-label":d("todo.table.status"),title:J?.label??d("todo.table.status"),onClick:M=>V(M.currentTarget)},J?o.createElement(Ae,{status:J.status,dotCls:J.cls}):o.createElement("span",{className:"todo-table-new-circle","aria-hidden":"true"}))),e.map(M=>M==="title"?o.createElement("td",{key:M,className:"todo-table-title"},o.createElement("input",{ref:m,className:"todo-table-new-input",value:l,disabled:r.creating,placeholder:d("todo.table.newRow"),"aria-label":d("auto.184c39d1837f"),onChange:v=>p(v.target.value),onKeyDown:v=>{v.nativeEvent.isComposing||(v.key==="Enter"?(v.preventDefault(),l.trim()?z([l]):A()):v.key==="Escape"&&(v.preventDefault(),A()))},onPaste:v=>{let C=v.clipboardData.getData("text/plain");/\r?\n/.test(C.trim())&&(v.preventDefault(),z(by(`${l}${C}`)))}})):H(M)),o.createElement("td",{className:"todo-table-actions"}))}function bm({todos:e,groups:t,c:r,sort:n,onSort:i,resetKey:s,empty:a,sectionOf:l,composeSignal:p=0,newTaskPatch:c,instanceId:u}){let[m,b]=mi(),w=m.filter(R=>R!=="title"),[y,x]=o.useState(null),[k,I]=o.useState(null),z=R=>({className:`${y===R?" is-dragging":""}${k?.id===R?k.after?" col-drop-after":" col-drop-before":""}`,props:{draggable:!0,onDragStart:Y=>{if(Y.target.closest(".todo-col-resize")){Y.preventDefault();return}Y.dataTransfer.effectAllowed="move",Y.dataTransfer.setData("text/plain",R);let se=Y.currentTarget.ownerDocument,pe=se.createElement("div");pe.className="todo-col-drag-chip",pe.textContent=d(fi(R)),se.body.appendChild(pe),Y.dataTransfer.setDragImage?.(pe,Math.round(pe.offsetWidth/2),Math.round(pe.offsetHeight/2)),window.setTimeout(()=>pe.remove(),0),x(R)},onDragOver:Y=>{if(!y||y===R)return;Y.preventDefault(),Y.dataTransfer.dropEffect="move";let se=Y.currentTarget.getBoundingClientRect();I({id:R,after:Y.clientX>se.left+se.width/2})},onDrop:Y=>{if(Y.preventDefault(),y&&k&&y!==k.id){let se=m.filter(pe=>pe!==y);se.splice(se.indexOf(k.id)+(k.after?1:0),0,y),b(se)}x(null),I(null)},onDragEnd:()=>{x(null),I(null)}}}),A=o.useRef(null),E=nm(A,e.some(R=>!!Se(R))),[P,F]=mn("pageColumnWidths",lm),[j,H]=o.useState({}),J=sm(A,e),V=Object.fromEntries(Object.entries({tags:J,...P,...j}).map(([R,Y])=>[R,Math.max(Y,E.mins[R])])),M=R=>R==="due"?E.due:R==="priority"?E.priority:R==="flagged"?E.flagged:V[R]??_o[R],[v,C]=mn("pageRowsPerPage",dm),[D,N]=o.useState([]),[U,$]=o.useState(null),W=o.useRef(1),q=o.useRef(null);o.useEffect(()=>{if(!p)return;let R=W.current++;N(Y=>[R,...Y]),$(R),G(0),q.current?.scrollTo?.({top:0})},[p]);let _=R=>N(Y=>Y.filter(se=>se!==R)),[B,G]=o.useState(0),[L,g]=o.useState(s);L!==s&&(g(s),G(0));let[f,S]=o.useState(()=>new Set),T=o.useRef(null),O=Math.max(1,Math.ceil(e.length/v)),K=Math.min(B,O-1),Q=e.slice(K*v,(K+1)*v),ie=o.useMemo(()=>e.filter(R=>f.has(R.id)),[e,f]),ce=o.useMemo(()=>e.reduce((R,Y)=>R+(Y.completed?1:0),0),[e]),te=Oe(),fe=o.useSyncExternalStore(te.subscribe,te.get,te.get),Ze=o.useCallback(R=>{let Y=e.findIndex(se=>se.id===R);Y>=0&&G(Math.floor(Y/v))},[e,v]);o.useLayoutEffect(()=>{fe?.todoId&&Ze(fe.todoId)},[fe,Ze]),o.useLayoutEffect(()=>{r.editingId&&Ze(r.editingId)},[r.editingId]);let Ke=(R,Y)=>{S(se=>{let pe=new Set(se);for(let Ve of R)Y?pe.add(Ve):pe.delete(Ve);return pe})},it=ni("main_workspace"),je=o.useRef({rows:Q,selection:f,todos:e,pageSize:v,currentId:it,instanceId:u});je.current={rows:Q,selection:f,todos:e,pageSize:v,currentId:it,instanceId:u};let yd=o.useCallback((R,Y)=>{let{rows:se,selection:pe,currentId:Ve}=je.current,Ct=se.findIndex(po=>po.id===R),wi=Y?se.findIndex(po=>po.id===T.current):-1;!pe.size&&Ve&&Ve!==R&&se.some(po=>po.id===Ve)&&Ke([Ve],!0),wi>=0?Ke(se.slice(Math.min(wi,Ct),Math.max(wi,Ct)+1).map(po=>po.id),!0):Ke([R],!pe.has(R)),T.current=R},[]),Lm=o.useCallback(R=>{S(Y=>Y.size?new Set:Y),T.current=R,Mo(R,"main_workspace"),h.workspace.showProperties(je.current.instanceId,{segmentId:ri})},[]),[bi,wd]=o.useState(null),Om=o.useCallback((R,Y)=>{let{todos:se,pageSize:pe}=je.current,Ve=se[se.findIndex(Ct=>Ct.id===R)+Y];!Ve||!se.some(Ct=>Ct.id===R)||(S(Ct=>Ct.size?new Set:Ct),T.current=Ve.id,Mo(Ve.id,"main_workspace"),G(Math.floor(se.indexOf(Ve)/pe)),wd(Ve.id))},[]);o.useLayoutEffect(()=>{if(!bi)return;let R=[...A.current?.querySelectorAll(".todo-table-row")??[]].find(Y=>Y.dataset.todoId===bi);R&&(R.focus({preventScroll:!0}),R.scrollIntoView?.({block:"nearest"}),wd(null))},[bi,Q]);let vd=o.useCallback(()=>{S(R=>R.size?new Set:R),Mo(null,"main_workspace")},[]),Mm=ai(),_m=di(t),Gm=()=>{for(let R of ie)r.patchTodo(R.id,Ce("completed"));S(new Set)},Rm=async()=>{let R=ie.map(se=>se.id);await h.ui.confirm({title:d("todo.table.deleteTitle",{count:R.length}),message:d("todo.table.deleteMessage",{count:R.length}),actions:[{label:d("auto.77dfd2135f4d"),value:"cancel",variant:"ghost"},{label:d("auto.f6fdbe48dc54"),value:"delete",variant:"danger"}]})==="delete"&&(await Promise.all(R.map(se=>r.removeTodo(se))),S(new Set))},xd=(R,Y)=>o.createElement(mm,{id:R,label:Y,min:E.mins[R],onDrag:(se,pe)=>H(Ve=>({...Ve,[se]:pe})),onCommit:(se,pe)=>{H({}),F({...P,[se]:pe})},onReset:se=>{H({});let pe={...P};delete pe[se],F(pe)}}),zm=R=>{let Y=d(pi[R]),se=gi.includes(R);return o.createElement(fd,{field:R==="note"?"notes":R,label:Y,className:`todo-table-${R}${z(R).className}`,thProps:z(R).props,sort:n,onSort:i,width:se?V[R]:void 0,resize:se?xd(R,Y):void 0})},Fm=o.useMemo(()=>{if(!l)return null;let R=new Map;for(let Y of e){let se=l(Y);R.set(se,(R.get(se)??0)+1)}return R},[e,l]),yi=[],Td=null;for(let R of Q){let Y=l?.(R)??null;Y&&Y!==Td&&yi.push(o.createElement("tr",{className:`todo-table-section todo-table-section-${Y}`,key:`section:${Y}`},o.createElement("td",{className:"todo-table-select"},o.createElement("span",{className:"todo-table-section-text"},o.createElement("span",{className:"todo-table-section-label"},d(Hc[Y])),o.createElement("span",{className:"todo-table-section-count"},Fm?.get(Y)??0))),m.map(se=>o.createElement("td",{key:se,className:`todo-table-${se}`})),o.createElement("td",{className:"todo-table-actions"}))),Td=Y,yi.push(o.createElement(gm,{key:R.id,todo:R,groups:_m,columns:m,actions:r.actions,pending:r.pendingIds.has(R.id),env:Mm,selected:f.has(R.id)||it===R.id,current:it===R.id,onPick:yd,onSelect:Lm,onMove:Om,onClear:vd}))}return o.createElement("div",{className:"todo-table-shell"},o.createElement("div",{className:"todo-table-scroll",ref:q,onClick:R=>{R.target.closest("tr, button, input")||vd()}},o.createElement("table",{ref:A,className:"todo-table","data-dragging-col":y??void 0,style:{minWidth:am+(V.title??im)+w.reduce((R,Y)=>R+M(Y),0),"--todo-due-width":`${E.due}px`,"--todo-priority-width":`${E.priority}px`,"--todo-flagged-width":`${E.flagged}px`}},o.createElement("thead",null,o.createElement("tr",null,o.createElement("th",{className:"todo-table-select"},o.createElement(cm,null)),m.map(R=>o.createElement(o.Fragment,{key:R},R==="title"?o.createElement(fd,{field:"name",label:d("todo.table.title"),className:`todo-table-title${z("title").className}`,thProps:z("title").props,sort:n,onSort:i,width:V.title,resize:xd("title",d("todo.table.title"))}):zm(R))),o.createElement("th",{className:"todo-table-actions",style:V.title?{width:"auto",minWidth:24}:void 0}))),o.createElement("tbody",null,D.map(R=>o.createElement(hm,{key:R,order:m,groups:t,c:r,newTaskPatch:c,active:U===R,onActivate:()=>$(R),onRemove:()=>_(R)})),yi)),!Q.length&&!D.length&&o.createElement("div",{className:"todo-table-empty-state"},a)),o.createElement("div",{className:"todo-table-footer"},o.createElement("div",{className:"todo-table-selection"},o.createElement("span",null,ie.length?d("todo.table.selectedCount",{count:ie.length}):d(e.length===1?"todo.table.oneTask":"todo.table.taskCount",{count:e.length})),!ie.length&&o.createElement("span",{className:"todo-table-done-count"},d("todo.table.completedCount",{count:ce})),ie.length>0&&o.createElement(o.Fragment,null,o.createElement("button",{type:"button",className:"todo-table-bulk",onClick:Gm},d("todo.table.complete")),o.createElement("button",{type:"button",className:"todo-table-bulk danger",onClick:()=>{Rm()}},d("auto.f6fdbe48dc54")))),o.createElement("div",{className:"todo-table-pagination"},o.createElement("span",{className:"todo-table-rows-label"},d("todo.table.rowsPerPage")),o.createElement("button",{type:"button",className:"todo-table-page-size","aria-label":d("todo.table.rowsPerPage"),onClick:R=>{h.ui.openMenu(ui.map(Y=>({label:String(Y),type:"radio",checked:Y===v,onSelect:()=>{C(Y),G(0)}})),{anchor:R.currentTarget,align:"start"})}},o.createElement("span",null,v),o.createElement(ur,null)),O>1&&o.createElement("span",{className:"todo-table-page"},d("todo.table.page",{page:K+1,pages:O})),O>1&&o.createElement("div",{className:"todo-table-pager"},o.createElement("button",{type:"button",className:"todo-table-page-btn",disabled:K===0,"aria-label":d("todo.table.firstPage"),title:d("todo.table.firstPage"),onClick:()=>G(0)},o.createElement(Au,null)),o.createElement("button",{type:"button",className:"todo-table-page-btn",disabled:K===0,"aria-label":d("todo.table.previousPage"),title:d("todo.table.previousPage"),onClick:()=>G(K-1)},o.createElement(Du,null)),o.createElement("button",{type:"button",className:"todo-table-page-btn",disabled:K>=O-1,"aria-label":d("todo.table.nextPage"),title:d("todo.table.nextPage"),onClick:()=>G(K+1)},o.createElement(Xr,null)),o.createElement("button",{type:"button",className:"todo-table-page-btn",disabled:K>=O-1,"aria-label":d("todo.table.lastPage"),title:d("todo.table.lastPage"),onClick:()=>G(O-1)},o.createElement(Iu,null))))))}var yy={group:e=>e.group??void 0,notes:e=>vr(e.note)||void 0,status:e=>ko().indexOf(Te(e)),location:e=>e.location?.name||void 0,tags:e=>e.tags?.[0]},ym=({navigation:e,instanceId:t})=>{let{dateFormat:r,activePluginTab:n}=St("dateFormat","activePluginTab"),{selectedDate:i,selectedDateRange:s}=js(),a=wt(),l=Us(),p=o.useMemo(()=>Oo(t),[t]),c=p??l,u=n?.pluginId===h.pluginId&&n.instanceId===t,m=Gs();o.useEffect(()=>{if(!p)return e.setController({canGoBack:m.canGoBack,canGoForward:m.canGoForward,goBack:()=>hr(-1),goForward:()=>hr(1)}),()=>e.setController(null)},[e,p,m.canGoBack,m.canGoForward]);let[b,w]=zs(),[y,x]=o.useState(()=>!!b.trim()),k=o.useRef(null),I=()=>{x(!0),window.setTimeout(()=>k.current?.focus(),0)},z=()=>{w(""),x(!1)},[A,E]=Qu(),{field:P,dir:F}=A,[j]=Ft(),[H]=Rt(),[J]=fn(),V=si("due","asc");En(V.openDetail),o.useEffect(()=>{if(!(V.loading||p))if(c.kind==="groups"){let f=new Set(ze(a));!c.includeUngrouped&&!c.names.some(S=>f.has(S))&&ot(xe)}else c.kind==="tag"&&(V.todos.some(f=>f.tags?.includes(c.name))||ot(xe))},[V.loading,V.todos,a,c,p]);let M=xt(),v=Vs(c);o.useEffect(()=>{h.workspace.setMainTabTitle(v,t)},[v,t]);let C=o.useMemo(()=>li(V.todos,{view:c,showCompleted:j,today:M,statusFilter:H,priorities:J,search:b,selectedDate:i,selectedDateRange:s}),[V.todos,c,j,H,J,b,i,s,M]),{ordered:D,sectionOf:N}=o.useMemo(()=>{let f=P==="group"?O=>O.group?Bn(O.group,a):void 0:yy[P];if(f)return{ordered:jc(C,f,F),sectionOf:void 0};if(P!=="auto")return{ordered:ir(C,P,F),sectionOf:void 0};if(c.kind==="smart"&&c.id==="completed")return{ordered:qc(C).flatMap(O=>O.todos),sectionOf:void 0};let S=ns(C,M),T=new Map;for(let O of dr)for(let K of S[O])T.set(K.id,O);return{ordered:dr.flatMap(O=>S[O]),sectionOf:O=>T.get(O.id)??"someday"}},[C,P,F,c,M,a]),U=[gt(c),b,JSON.stringify(H),J.join(),j,P,F,i??"",s?.start??"",s?.end??""].join("|"),$=()=>{h.workspace.patchTimeControl({selectedDate:null,rangeStart:null,rangeEnd:null})},[W,q]=o.useState(0),_=()=>q(f=>f+1),B=()=>{let f={};return c.kind==="groups"&&c.names.length===1&&!c.includeUngrouped&&(f.group=c.names[0]),c.kind==="smart"&&(c.id==="today"||c.id==="week")&&(f.dueDate=M),c.kind==="smart"&&c.id==="flagged"&&(f.flagged=!0),f},G=ze(a),L=[{label:d("todo.fab.newTodo"),icon:o.createElement(pt,null),onSelect:_},...G.length?[{label:d("todo.fab.newTodoIn"),icon:o.createElement(gs,null),submenu:Ut(G,a,f=>({label:f,onSelect:S=>{let T={kind:"groups",names:[f]};S?.newTab||p?(yr(T,S?.newTab===!0),Xd()):(ot(T),_())}}))}]:[],{type:"separator"},{label:d("todo.group.manage"),icon:o.createElement(Su,null),onSelect:()=>{om()}},{type:"separator"},{label:d("auto.fb3a16f382f8"),icon:o.createElement(Ot,null),onSelect:()=>{navigator.clipboard.writeText(h.workspace.buildOwnLink(Fs(c)))}},{label:d("auto.c7f73bb54d92"),icon:o.createElement(Tu,null),onSelect:()=>h.workspace.openOwnSettings()}],g=t??"";return o.useEffect(()=>{(u||n?.pluginId!==h.pluginId)&&sd(L,g)}),o.useEffect(()=>()=>sd(null,g),[g]),o.createElement("div",{className:"todo-page"},o.createElement("div",{className:`todo-page-appbar${y?" is-searching":""}`},y?o.createElement("div",{className:"todo-page-search"},o.createElement(Lt,{className:"todo-page-search-icon"}),o.createElement("input",{ref:k,className:"todo-page-search-input",value:b,onChange:f=>w(f.target.value),onKeyDown:f=>{f.key==="Escape"&&(f.preventDefault(),z())},onBlur:()=>{b.trim()||x(!1)},placeholder:d("todo.table.filterPlaceholder"),"aria-label":d("auto.e0345e9d3092")})):o.createElement("span",{className:"todo-page-appbar-spacer","aria-hidden":"true"}),(s||i)&&o.createElement("button",{type:"button",className:"todo-page-date-filter",title:d("auto.f93fb4b1ab19"),onClick:$},o.createElement("span",null,s?`${De(s.start,r)} \u2013 ${De(s.end,r)}`:De(i,r)),o.createElement(be,null)),o.createElement("div",{className:"todo-page-appbar-actions"},o.createElement("button",{type:"button",className:`todo-page-appbar-btn${!y&&b.trim()?" active":""}`,"aria-label":y?d("auto.67300d0fed7c"):d("auto.e0345e9d3092"),title:y?d("auto.67300d0fed7c"):d("auto.e0345e9d3092"),onMouseDown:f=>{y&&f.preventDefault()},onClick:y?z:I},y?o.createElement(be,null):o.createElement(Lt,null)),o.createElement(ci,null),o.createElement(um,null),o.createElement(pm,null),o.createElement("button",{type:"button",className:"todo-page-appbar-btn todo-page-add","aria-label":d("todo.fab.newTodo"),title:d("todo.fab.newTodo"),onClick:_},o.createElement(pt,null)))),V.loading?o.createElement("div",{className:"right-sidebar-empty"},o.createElement("p",null,d("auto.b5868978587a"))):o.createElement(bm,{todos:D,groups:a,c:V,sort:A,onSort:E,resetKey:U,empty:d("todo.table.empty"),sectionOf:N,composeSignal:W,newTaskPatch:B,instanceId:t}),o.createElement(ti,{c:V}))};var xm=10080;function wm(e){let t=/^(\d{1,3}):([0-5]\d)$/.exec(e.trim());if(!t)return null;let r=Number(t[1])*60+Number(t[2]);return r<=xm?r:null}function vm(e){return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`}function Tm(){let e=()=>{let w=h.settings.get().reminderOffsets;return Array.isArray(w)?w.filter(y=>Number.isInteger(y)&&y>=0&&y<=xm).slice(0,1):[10]},[t,r]=o.useState(e);o.useEffect(()=>h.settings.subscribe(()=>r(e())),[]);let{Row:n,Section:i,SelectField:s}=h.ui.settings,a=t.length?"custom":"off",[l,p]=o.useState(()=>vm(t[0]??10)),[c,u]=o.useState(!1);o.useEffect(()=>{t.length&&(p(vm(t[0])),u(!1))},[t[0]]);let m=w=>{r(w),h.settings.set("reminderOffsets",w)},b=()=>{let w=wm(l);if(w===null){u(!0);return}u(!1),w!==t[0]&&m([w])};return o.createElement(i,{title:d("reminders.title")},o.createElement(n,{title:d("reminders.defaultTitle"),description:d("reminders.defaultDesc")},o.createElement(s,{className:"todo-reminder-mode",ariaLabel:d("reminders.defaultTitle"),value:a,onChange:w=>m(w==="off"?[]:[wm(l)??10]),options:[{value:"off",label:d("reminders.off")},{value:"custom",label:d("reminders.custom")}]})),a==="custom"&&o.createElement(n,{title:d("reminders.timeBefore"),description:c?o.createElement("span",{className:"todo-reminder-note is-error",role:"alert"},d("reminders.timeInvalid")):d("reminders.timeBeforeDesc")},o.createElement("input",{className:`settings-control todo-reminder-time${c?" invalid":""}`,type:"text",inputMode:"numeric",value:l,placeholder:"0:10","aria-label":d("reminders.timeBefore"),"aria-invalid":c||void 0,maxLength:6,onChange:w=>{p(w.currentTarget.value.replace(/[^\d:]/g,"").replace(/:(?=.*:)/g,"")),u(!1)},onBlur:b,onKeyDown:w=>{w.key==="Enter"&&(w.preventDefault(),b())}})))}function hi(e){let[t,r]=o.useState(e);return o.useEffect(()=>h.settings.subscribe(()=>r(e())),[e]),[t,r]}function Go({initial:e,onCommit:t,onType:r,onEnter:n,placeholder:i,ariaLabel:s,disabled:a,className:l="todo-settings-text",invalid:p}){let c=o.useRef(!1);return o.createElement("input",{className:`settings-control ${l}${p?" invalid":""}`,"aria-invalid":p||void 0,type:"text",defaultValue:e,placeholder:i,"aria-label":s,disabled:a,autoComplete:"off",spellCheck:!1,onChange:u=>r?.(u.currentTarget.value),onBlur:u=>{if(c.current){c.current=!1;return}t(u.currentTarget.value)},onKeyDown:u=>{if(u.key==="Enter"){if(u.preventDefault(),n){t(u.currentTarget.value),n();return}u.currentTarget.blur()}else u.key==="Escape"&&(u.preventDefault(),u.currentTarget.value=e,r?.(e),c.current=!0,u.currentTarget.blur())}})}var wy={scheduled:()=>o.createElement(cr,null),today:()=>o.createElement(Wr,null),week:()=>o.createElement(Es,null),flagged:()=>o.createElement(we,null),all:()=>o.createElement(qr,null),completed:()=>o.createElement(Xe,null)};function Sm(){let{ColorField:e,Section:t,SelectField:r,Toggle:n,useReorderDrag:i}=h.ui.settings,[s,a]=hi(Ms),l=[{value:"auto",label:d("todo.settings.textAuto")},{value:"white",label:d("todo.settings.textWhite"),color:"#ffffff"},{value:"black",label:d("todo.settings.textBlack"),color:"#000000"}],p=w=>{a(w),Xu(w)},c=s.order.filter(w=>!s.hidden.includes(w)).length,u=s.order.map(w=>Qr(w,s)),m=i({items:u,indicatorOnly:!0,getId:w=>w.id,getLabel:w=>d(w.labelKey),onReorder:w=>p({...s,order:w.map(y=>y.id)})}),b=(w,y)=>{if(y){p({...s,hidden:s.hidden.filter(I=>I!==w)});return}if(c<=1)return;let x={...s,hidden:[...s.hidden,w]};p(x);let k=Gt();k.kind==="smart"&&k.id===w&&ot({kind:"smart",id:x.order.find(I=>!x.hidden.includes(I))})};return o.createElement(t,{title:d("todo.settings.smartLists")},o.createElement("p",{className:"todo-settings-desc"},d("todo.settings.smartListsDesc")),o.createElement("div",{className:"todo-settings-list todo-smart-list-settings",role:"list"},o.createElement("div",{className:"todo-settings-item todo-settings-head","aria-hidden":"true"},o.createElement("span",null),o.createElement("span",null),o.createElement("span",{className:"todo-settings-name"},d("todo.settings.colList")),o.createElement("span",null,d("todo.settings.colColor")),o.createElement("span",null,d("todo.settings.colText")),o.createElement("span",null,d("todo.settings.colShow"))),u.map((w,y)=>{let x=s.hidden.includes(w.id),k=`${w.id}@${y}`,I=m.getHandleProps(w),z=d(w.labelKey);return o.createElement("div",{role:"listitem",className:"todo-settings-item todo-smart-list-setting-row"+(x?" is-off":"")+(m.overId===w.id?" drop-"+(m.dropPosition??"before"):""),key:w.id,...m.getItemProps(w)},o.createElement("button",{...I,className:(I.className??"")+" todo-settings-handle",title:d("todo.settings.smartListReorder")},o.createElement(no,null)),o.createElement("span",{className:"todo-settings-chip",style:{background:Me(w.color),color:en(w,Vt)},"aria-hidden":"true"},wy[w.id]()),o.createElement("span",{className:"todo-settings-name"},z),o.createElement(e,{key:`color:${k}`,value:w.color,onChange:A=>p({...s,colors:{...s.colors,[w.id]:A}}),ariaLabel:d("todo.settings.smartListColor",{p0:z}),allowCustom:!1}),o.createElement(r,{key:`text:${k}`,className:"todo-settings-text-select",value:w.textColor??"auto",options:l,ariaLabel:d("todo.settings.statusText",{p0:z}),onChange:A=>{let E={...s.textColors};A==="auto"?delete E[w.id]:E[w.id]=A,p({...s,textColors:E})}}),o.createElement(n,{key:`show:${k}`,checked:!x,disabled:!x&&c<=1,label:d("todo.settings.smartListShow",{p0:z}),onChange:A=>b(w.id,A)}))})),m.liveRegion)}function vy({name:e}){let t=ps(),r=e?t[e]:void 0;return r?o.createElement("span",{className:"todo-status-menu-svg todo-status-asset","aria-hidden":"true",dangerouslySetInnerHTML:{__html:r}}):o.createElement("span",{className:"todo-status-menu-dot todo-st-open","aria-hidden":"true"})}function km({current:e,onPick:t}){let r=ps(),n=Object.keys(r).sort((i,s)=>i.localeCompare(s));return o.createElement("div",{className:"todo-icon-picker"},o.createElement("div",{className:"todo-icon-picker-grid",role:"listbox","aria-label":d("todo.settings.statusIcon")},n.map(i=>o.createElement("button",{key:i,type:"button",role:"option","aria-selected":e===i,className:`todo-icon-picker-item${e===i?" is-active":""}`,title:i,"aria-label":i,onClick:()=>t(e===i?void 0:i)},o.createElement("span",{className:"todo-icon-picker-svg",dangerouslySetInnerHTML:{__html:r[i]}})))),o.createElement("p",{className:"todo-icon-picker-hint"},d("todo.settings.statusIconHint",{p0:Ga})))}function Em(){let{ColorField:e,IconButton:t,Section:r,Toggle:n,useReorderDrag:i}=h.ui.settings,[s,a]=hi(Ne);ps();let l=o.useRef(""),[p,c]=o.useState(0),[u,m]=o.useState(!1),b=v=>{let C=qn(v);a(C),pc(C)},w=s.active.map(v=>Ee(v,s)),y=i({items:w,indicatorOnly:!0,getId:v=>v.id,getLabel:v=>v.label,onReorder:v=>b({...s,active:v.map(C=>C.id)})}),x=(v,C)=>{C!==s.active.includes(v)&&b({...s,active:C?[...s.active,v]:s.active.filter(D=>D!==v)})},k=v=>v.replace(/[\u0000-\u001f]/g," ").trim().slice(0,Bo),[I,z]=o.useState({strike:!1,color:ge("teal"),done:!1,show:!0}),A=()=>{let v=k(l.current);if(!v||s.custom.length>=Nr)return;let C=qi();b({...s,custom:[...s.custom,{id:C,label:v,done:I.done}],active:I.show?[...s.active,C]:s.active,strikethrough:{...s.strikethrough,[C]:I.strike},colors:{...s.colors,[C]:I.color},icons:I.icon?{...s.icons,[C]:I.icon}:s.icons}),l.current="",m(!1),z({strike:!1,color:ge("teal"),done:!1,show:!0}),c(D=>D+1)},E=(v,C)=>{let D=k(C);if(dt(v)){if(!D)return;b({...s,custom:s.custom.map(N=>N.id===v?{...N,label:D}:N)})}else{let N={...s.labels};D&&D!==cc(v)?N[v]=D:delete N[v],b({...s,labels:N})}},P=async(v,C)=>{dt(v)?b({...s,custom:s.custom.map(N=>N.id===v?{...N,done:C}:N)}):b({...s,done:{...s.done,[v]:C}});let D=(await et()).filter(N=>N.status===v);await Promise.all(D.map(N=>Oa(N.id,v)))},F=(v,C)=>{let D=Ne(),N={...D.icons};C?N[v]=C:delete N[v],b({...D,icons:N})},j=(v,C)=>{h.ui.openPopover(({close:D})=>o.createElement(km,{current:s.icons[C],onPick:N=>{F(C,N),D()}}),{anchor:v,align:"start",gap:4},{className:"todo-cell-popover",ariaLabel:d("todo.settings.statusIcon"),width:300})},H=async v=>{let C=Ee(v,s).label,D=(await et()).filter($=>$.status===v);if(await h.ui.confirm({title:d("todo.settings.statusDeleteTitle",{p0:C}),message:D.length?d("todo.settings.statusDeleteMoves",{count:D.length,p0:d("todo.status.todo")}):d("todo.settings.statusDeleteUnused"),actions:[{label:d("auto.77dfd2135f4d"),value:"cancel",variant:"ghost"},{label:d("auto.f6fdbe48dc54"),value:"delete",variant:"danger"}]})!=="delete")return;await Promise.all(D.map($=>Oa($.id,"open")));let U=Ne();dt(v)?b({...U,custom:U.custom.filter($=>$.id!==v),active:U.active.filter($=>$!==v)}):b({...U,removed:[...U.removed,v],active:U.active.filter($=>$!==v)})},J=(v,C,D)=>{let N=v.id,U=`${N}@${D}`,$=v.label,W=C==="shown"?y.getHandleProps(v):null,q=C==="locked";return o.createElement("div",{role:"listitem",className:"todo-settings-item todo-status-setting-row"+(q?" locked":"")+(C==="off"?" is-off":"")+(C==="shown"&&y.overId===N?" drop-"+(y.dropPosition??"before"):""),key:N,...C==="shown"?y.getItemProps(v):{}},W?o.createElement("button",{...W,className:(W.className??"")+" todo-settings-handle",title:d("todo.settings.statusReorder")},o.createElement(no,null)):o.createElement("span",{className:"todo-settings-handle is-static",title:q?d("todo.settings.statusLocked"):void 0},q&&o.createElement(uu,null)),q?o.createElement("span",{className:`todo-settings-glyph ${v.cls}`},o.createElement(Ae,{status:N==="open"?null:N,dotCls:v.cls})):o.createElement("button",{type:"button",className:`todo-settings-glyph todo-settings-icon-btn ${v.cls}`,title:d("todo.settings.statusIconOf",{p0:$}),"aria-label":d("todo.settings.statusIconOf",{p0:$}),onClick:_=>j(_.currentTarget,N)},o.createElement(Ae,{status:N,dotCls:v.cls})),o.createElement("span",{className:"todo-settings-name todo-settings-name-field"},o.createElement(Go,{key:`name:${U}:${$}`,initial:$,ariaLabel:d("todo.settings.statusName"),onCommit:_=>E(N,_)})),o.createElement(t,{key:`strike:${U}`,className:"todo-settings-strike",pressed:s.strikethrough[N],"aria-pressed":s.strikethrough[N],ariaLabel:d("todo.settings.statusStrike",{p0:$}),title:d("todo.settings.statusStrike",{p0:$}),onClick:()=>b({...s,strikethrough:{...s.strikethrough,[N]:!s.strikethrough[N]}})},o.createElement(Cs,null)),o.createElement(e,{key:`color:${U}`,value:s.colors[N],onChange:_=>b({...s,colors:{...s.colors,[N]:_}}),ariaLabel:d("todo.settings.statusColor",{p0:$}),allowCustom:!1}),o.createElement(t,{key:`done:${U}`,className:"todo-settings-strike",pressed:v.done,"aria-pressed":v.done,disabled:q,ariaLabel:d("todo.settings.statusDone",{p0:$}),title:d("todo.settings.statusDone",{p0:$}),onClick:()=>{q||P(N,!v.done)}},o.createElement(Xe,null)),q?o.createElement("span",null):o.createElement(n,{key:`show:${U}`,checked:C!=="off",label:d("todo.settings.statusShow",{p0:$}),onChange:_=>x(N,_)}),q?o.createElement("span",null):o.createElement(t,{key:`delete:${U}`,ariaLabel:d("todo.settings.statusDelete",{p0:$}),title:d("todo.settings.statusDelete",{p0:$}),onClick:()=>{H(N)}},o.createElement(so,null)))},V=[...ho.filter(v=>!s.active.includes(v)&&!s.removed.includes(v)),...s.custom.map(v=>v.id).filter(v=>!s.active.includes(v))].map(v=>Ee(v,s)),M=s.custom.length>=Nr;return o.createElement(r,{title:d("todo.settings.statuses")},o.createElement("p",{className:"todo-settings-desc"},d("todo.settings.statusesDescAll")),o.createElement("div",{className:"todo-settings-list todo-status-settings",role:"list"},o.createElement("div",{className:"todo-settings-item todo-settings-head","aria-hidden":"true"},o.createElement("span",null),o.createElement("span",null,d("todo.settings.colIcon")),o.createElement("span",{className:"todo-settings-name"},d("todo.settings.colStatus")),o.createElement("span",{className:"todo-settings-head-glyph",title:d("todo.settings.colStrike")},o.createElement(Cs,null)),o.createElement("span",null,d("todo.settings.colColor")),o.createElement("span",{className:"todo-settings-head-glyph",title:d("todo.settings.colDone")},o.createElement(Xe,null)),o.createElement("span",null,d("todo.settings.colShow")),o.createElement("span",null)),J(Ee("open",s),"locked",0),J(Ee("completed",s),"locked",1),w.map((v,C)=>J(v,"shown",2+C)),V.map((v,C)=>J(v,"off",2+w.length+C)),o.createElement("div",{role:"listitem",className:"todo-settings-item todo-status-setting-row todo-status-add-row"},o.createElement("span",{className:"todo-settings-handle is-static"}),o.createElement("button",{type:"button",className:"todo-settings-glyph todo-settings-icon-btn todo-status-add-icon",style:{color:Me(I.color)},disabled:M,title:d("todo.settings.statusIcon"),"aria-label":d("todo.settings.statusIcon"),onClick:v=>{h.ui.openPopover(({close:C})=>o.createElement(km,{current:I.icon,onPick:D=>{z(N=>({...N,icon:D})),C()}}),{anchor:v.currentTarget,align:"start",gap:4},{className:"todo-cell-popover",ariaLabel:d("todo.settings.statusIcon"),width:300})}},o.createElement(vy,{name:I.icon})),o.createElement("span",{className:"todo-settings-name todo-settings-name-field"},o.createElement(Go,{key:`add:${p}`,initial:"",placeholder:d("todo.settings.statusNewPlaceholder"),ariaLabel:d("todo.settings.statusNew"),disabled:M,onType:v=>{l.current=v,!!k(v)!==u&&m(!u)},onCommit:v=>{l.current=v},onEnter:A})),o.createElement(t,{className:"todo-settings-strike",pressed:I.strike,"aria-pressed":I.strike,disabled:M,ariaLabel:d("todo.settings.colStrike"),title:d("todo.settings.colStrike"),onClick:()=>z(v=>({...v,strike:!v.strike}))},o.createElement(Cs,null)),o.createElement(e,{key:`add-color:${p}`,value:I.color,onChange:v=>z(C=>({...C,color:v})),ariaLabel:d("todo.settings.colColor"),allowCustom:!1}),o.createElement(t,{className:"todo-settings-strike",pressed:I.done,"aria-pressed":I.done,disabled:M,ariaLabel:d("todo.settings.colDone"),title:d("todo.settings.colDone"),onClick:()=>z(v=>({...v,done:!v.done}))},o.createElement(Xe,null)),o.createElement(n,{key:`add-show:${p}`,checked:I.show,disabled:M,label:d("todo.settings.colShow"),onChange:v=>z(C=>({...C,show:v}))}),o.createElement(t,{ariaLabel:d("todo.settings.statusAdd"),title:d("todo.settings.statusAdd"),disabled:M||!u,onClick:A},o.createElement(pt,null)))),y.liveRegion,s.removed.length>0&&o.createElement("button",{type:"button",className:"todo-detail-add todo-status-restore",onClick:()=>b({...s,removed:[],active:[...s.active,...s.removed]})},d("todo.settings.statusRestore",{count:s.removed.length})))}function xy(){let{Button:e,ColorField:t,IconButton:r,Section:n,useReorderDrag:i}=h.ui.settings,s=Cc(),a=kc(),l=Ty(),p=o.useRef(""),[c,u]=o.useState(0),[m,b]=o.useState(()=>jo(a)),[w,y]=o.useState(!1),x=(L,g)=>a.some(f=>f.id!==g&&[f.name,...f.aliases??[]].some(S=>ee(S)===ee(L))),k=L=>{ka(L)},I=L=>{let g=new Set([L.name,...L.aliases??[]].map(ee));return l.filter(f=>g.has(ee(f))).length},z=L=>Ki(s,L).reduce((g,f)=>g+I(f),0),A=28,[E,P]=o.useState(!1),[F,j]=o.useState(null),[H,J]=o.useState(()=>jo(a)),[V,M]=o.useState(!1),v=o.useRef(null);o.useEffect(()=>{F&&v.current?.querySelector("input")?.focus()},[F]);let C=(L,g)=>{if(!g)return;let f;try{f=Ir(s,L,g)}catch{return}f.every((S,T)=>S.id===s[T]?.id&&S.parent===s[T]?.parent)||k(f)},D=i({items:s,indicatorOnly:!0,getId:L=>L.id,getLabel:L=>L.name,onReorder:(L,g)=>{let f=g.position==="before"?s[0]?.id:s.at(-1)?.id;C(g.activeId,gl(s,g.activeId,g.position,g.overId===f))}}),N=L=>L.clientX>L.currentTarget.getBoundingClientRect().left+A,U=L=>{let g=D.getItemProps(L);return{...g,onDragOver:f=>{g.onDragOver?.(f),P(N(f))},onDrop:f=>{let S=D.activeId??f.dataTransfer.getData("text/plain");if(!S)return;f.preventDefault();let T=f.currentTarget.getBoundingClientRect();C(S,Uo(s,S,L.id,f.clientY<T.top+T.height/2?"before":"after",N(f))),D.cancel()}}},$=D.activeId&&D.overId&&D.dropPosition?Uo(s,D.activeId,D.overId,D.dropPosition,E):null,W=(L,g)=>{if(!$)return"";let f=$.parent!==null?" drop-nested":"";return $.before!==null?$.before===L.id?" drop-before"+f:"":(($.parent===null?s:s.filter(O=>O.id===$.parent||O.parent===$.parent)).filter(O=>O.id!==D.activeId&&O.parent!==D.activeId).at(-1)??s[g]).id===L.id?" drop-after"+f:""},q=()=>{M(!1),J(jo(a))},_=L=>{let g=L.trim().slice(0,er);if(!F||!g||s.length>=Kr){j(null);return}if(x(g)){M(!0);return}let f={id:ma(),name:g,color:H};try{k(Ir([...s,f],f.id,{parent:F,before:null}))}catch{}j(null)},B=()=>{let L=p.current.trim().slice(0,er);if(!L||s.length>=Kr)return;if(x(L)){y(!0);return}let g={id:ma(),name:L,color:m};k([...s,g]),p.current="",y(!1),b(jo([...a,g])),u(f=>f+1)},G=(L,g)=>{!g.trim()||g.trim()===L.name||x(g,L.id)||k(s.map(f=>f.id===L.id?yc(f,g):f))};return o.createElement(n,null,o.createElement("div",{className:"settings-path-row settings-groups-row"},o.createElement("span",{className:"settings-toggle-text"},o.createElement("span",{className:"settings-toggle-title"},d("todo.settings.localGroups")),o.createElement("span",{className:"settings-toggle-desc"},d("todo.settings.localGroupsDesc"))),o.createElement("div",{className:"settings-colorrules settings-groups todo-local-groups",role:"list","aria-label":d("todo.settings.localGroups")},s.map((L,g)=>{let f=`${L.id}@${g}`,S=D.getHandleProps(L),T=Ui(s,L.id).length,O=L.parent?I(L):z(L),K=O>0||T>0,Q=F!==null&&(s[g+1]?.parent??null)!==F&&(L.id===F||L.parent===F);return o.createElement(o.Fragment,{key:L.id},o.createElement("div",{role:"listitem",className:"settings-colorrule-row"+(L.parent?" settings-group-sub":"")+W(L,g),...U(L)},o.createElement("button",{...S,className:(S.className??"")+" settings-colorrule-grip"},o.createElement(no,null)),o.createElement(Go,{key:`name:${L.id}:${L.name}`,className:"settings-colorrule-key",initial:L.name,ariaLabel:d("todo.settings.localGroupName"),onCommit:ie=>G(L,ie)}),o.createElement(t,{key:`color:${f}`,value:L.color,onChange:ie=>k(s.map(ce=>ce.id===L.id?{...ce,color:ie}:ce)),ariaLabel:d("todo.settings.localGroupColor",{p0:L.name})}),L.parent?o.createElement("span",{"aria-hidden":"true"}):o.createElement(r,{key:`addsub:${f}`,className:"settings-group-addsub",ariaLabel:d("todo.settings.localSubgroupAddTo",{p0:L.name}),title:d("todo.settings.localSubgroupAdd"),onClick:()=>{q(),j(L.id)}},o.createElement(pt,null)),o.createElement("span",{className:"settings-group-usage","aria-label":d("todo.settings.localGroupUsage",{count:O}),title:d("todo.settings.localGroupUsage",{count:O})},O),o.createElement(r,{key:`remove:${f}`,className:"settings-colormap-remove","aria-disabled":K||void 0,ariaLabel:d("todo.settings.localGroupDelete",{p0:L.name}),title:O>0?d("todo.settings.localGroupRemoveBlocked",{count:O}):T>0?d("todo.settings.localGroupRemoveSubgroups"):d("todo.settings.localGroupRemove"),onClick:()=>{K||k(s.filter(ie=>ie.id!==L.id))}},o.createElement(be,null))),Q&&o.createElement("div",{ref:v,className:"settings-colorrule-row settings-group-sub"},o.createElement("span",{className:"settings-colorrule-grip settings-colorrule-grip-placeholder","aria-hidden":"true"}),o.createElement(Go,{className:"settings-colorrule-key",initial:"",invalid:V,placeholder:d("todo.settings.localSubgroupNew"),ariaLabel:d("todo.settings.localSubgroupNew"),onType:()=>M(!1),onCommit:_}),o.createElement(t,{key:`sub-color:${F}`,value:H,onChange:J,ariaLabel:d("todo.settings.localGroupNewColor")})))}),D.liveRegion,o.createElement("div",{className:"settings-colorrule-row settings-colorrule-add"},o.createElement("span",{className:"settings-colorrule-grip settings-colorrule-grip-placeholder","aria-hidden":"true"}),o.createElement(Go,{key:`add:${c}`,className:"settings-colorrule-key",initial:"",invalid:w,placeholder:d("todo.settings.localGroupNew"),ariaLabel:d("todo.settings.localGroupNew"),onType:L=>{p.current=L,y(!1)},onCommit:L=>{p.current=L},onEnter:B}),o.createElement(t,{key:`add-color:${c}`,value:m,onChange:b,ariaLabel:d("todo.settings.localGroupNewColor")}),o.createElement("span",{"aria-hidden":"true"}),o.createElement("span",{className:"settings-colorrule-add-action"},o.createElement("span",{className:"settings-button settings-button--medium settings-colorrule-add-sizer","aria-hidden":"true"},d("todo.settings.localGroupAdd")),o.createElement(e,{type:"button",className:"settings-colormap-add-btn",disabled:s.length>=Kr,onClick:B},d("todo.settings.localGroupAdd")))),(w||V)&&o.createElement("span",{className:"settings-empty-text"},d("todo.settings.localGroupDuplicate")))))}function Cm(){let{GroupsEditor:e,Row:t,Section:r,Toggle:n}=h.ui.settings,i=Ec();return o.createElement(o.Fragment,null,o.createElement(r,null,o.createElement(t,{title:d("todo.settings.useSharedGroups"),description:d("todo.settings.useSharedGroupsDesc")},o.createElement(n,{checked:i.shared,label:d("todo.settings.useSharedGroups"),onChange:s=>{h.settings.set(xa,s)}})),o.createElement(t,{title:d("todo.settings.useLocalGroups"),description:d("todo.settings.useLocalGroupsDesc")},o.createElement(n,{checked:i.local,label:d("todo.settings.useLocalGroups"),onChange:s=>{h.settings.set(Ta,s)}}))),i.shared&&o.createElement(r,null,o.createElement(e,null)),i.local&&o.createElement(xy,null))}function Ty(){let[e,t]=o.useState([]);return o.useEffect(()=>{let r=!0,n=()=>{et().then(s=>{r&&t(s.flatMap(a=>a.group?[a.group]:[]))}).catch(()=>{})};n();let i=Yt(n);return()=>{r=!1,i()}},[]),e}function Sy(){let[e,t]=o.useState({});return o.useEffect(()=>{let r=!0;return h.workspace.listPlugins().then(n=>{r&&t(Object.fromEntries(n.map(i=>[i.id,{version:i.version,...i.author?.length?{author:i.author.join(", ")}:{}}])))}).catch(()=>{}),()=>{r=!1}},[]),e}function Dm(){let e=o.useSyncExternalStore(We,Qe,Qe),t=Sy(),{PluginCard:r,Section:n}=h.ui.settings;return o.createElement(n,{className:"todo-plugins-settings"},o.createElement("div",{className:"todo-plugins-intro"},o.createElement("p",null,d("todo.plugins.description"))),e.length===0?o.createElement("span",{className:"settings-empty-text"},d("todo.plugins.empty")):o.createElement("div",{className:"settings-plugin-list"},e.map(i=>{let s=!i.hidden,a=t[i.owner];return o.createElement(r,{key:i.providerId,name:i.name,version:a?.version??"",versionLabel:d("todo.plugins.version"),author:a?.author,authorLabel:d("todo.plugins.by"),description:i.description,enabled:s,onChange:l=>Jo(i.owner,!l),toggleLabel:d(s?"todo.plugins.disable":"todo.plugins.enable",{p0:i.name}),onConfigure:()=>h.workspace.openSettings(`plugin:${i.owner}`),configureLabel:d("todo.plugins.configure",{p0:i.name})})})))}function ky(){let{Row:e,Section:t,SelectField:r}=h.ui.settings,[n,i]=o.useState(Os);return o.createElement(o.Fragment,null,o.createElement(t,{title:d("todo.settings.display")},o.createElement(e,{title:d("todo.settings.dateBreakdown"),description:d("todo.settings.dateBreakdownDesc")},o.createElement(r,{className:"todo-date-breakdown-select",value:n,onChange:s=>{let a=s;i(a),h.settings.set(Ua,a)},ariaLabel:d("todo.settings.dateBreakdown"),options:[{value:"monthly",label:d("todo.breakdown.monthly")},{value:"weekly",label:d("todo.breakdown.weekly")},{value:"daily",label:d("todo.breakdown.daily")}]}))),o.createElement(Tm,null))}function Am({section:e}){return e==="lists"?o.createElement(o.Fragment,null,o.createElement(Sm,null),o.createElement(Em,null)):e==="groups"?o.createElement(Cm,null):e==="plugins"?o.createElement(Dm,null):o.createElement(ky,null)}var Im="reminder:";function Nm(){let e=ye();return h.notifications.onAction(({key:t,action:r,targetItemId:n})=>{if(r!=="click"||!t.startsWith(Im))return;let i=n??t.slice(Im.length).split(":")[0];et(e).then(s=>{e.assertActive();let a=s.find(l=>l.id===i);a?.filePath?e.api.workspace.openFile(a.filePath):e.api.commands.executeOwn("open-page",{})}).catch(()=>{})})}var gd=(e,t=[])=>({type:"object",properties:e,required:t,additionalProperties:!1}),hd=e=>({type:"string",description:e});async function bd(e,t,r,n){let i=await e.commands.executeOwn(t,r,{...n,autonomous:!0});if(!i.ok)throw new Error(i.error.message);return i.value}function Pm(e){return Ai([{name:"list_todos",description:"List open tasks from the Todo plugin.",parameters:gd({}),sideEffect:"read",commandId:"list",run:async(t,r)=>{let i=(await bd(e,"list",{section:"",q:""},r)).filter(s=>s.completed!==!0&&s.status!=="completed");return i.length?i.map(s=>`- [${s.status||"open"}] ${s.title??""} (${s.id??""})`).join(`
`):"No open todos."}},{name:"add_todo",description:"Add a task to the Todo plugin.",parameters:gd({title:hd("Task title"),due:hd("Optional due date YYYY-MM-DD")},["title"]),sideEffect:"write",commandId:"add",run:async(t,r)=>{let n=String(t.title??"");return`Added todo "${(await bd(e,"add",{title:n,due:String(t.due??"")},r)).title||n}".`}},{name:"complete_todo",description:"Mark a Todo task complete by id.",parameters:gd({id:hd("Todo id")},["id"]),sideEffect:"write",commandId:"complete",run:async(t,r)=>{let n=String(t.id??"");return`Completed "${(await bd(e,"complete",{query:n},r)).title||n}".`}}])}function Ey(e){ic(e);let t=Yd(e),r=pl(),n=hc(),i=lu(),s=dp(),a=$c(e),l=!1,p=e.backend.on("records.eventDeliveryFailed",()=>{l||(l=!0,e.ui.confirm({title:d("workflow.delivery.title"),message:d("workflow.delivery.message"),actions:[{label:d("workflow.delivery.close"),value:"close"}]}).catch(()=>{}).finally(()=>{l=!1}))});Yu();let c=e.workspace.onOpenOwnLink(E=>{$s(E)});e.registerView("todo.panel",tm),e.registerView("todo.page",ym),e.registerView("todo.settings",Am);let u=tu(e),m=Gp(e),b=e.interop.services.provide(Ii,Pm(e)),w=iu(),y=zl(),x=rp(),k=e.interop.services.subscribe(Fo,()=>{}),I=sp(e),z=Nm(),A=Ic();return()=>{p(),t(),u(),m(),b(),w(),x(),y(),k(),I(),z(),A(),c(),n(),i(),s(),a(),r()}}var Cy={register:Ey},z2=Cy;export{z2 as default,Ey as register};
