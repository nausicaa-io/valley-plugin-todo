var Mt="valley";var Sb=`.${Mt}`,Eb=`app.${Mt}`;function Yp(e){return e.trim().replace(/\\/g,"/").replace(/\/{2,}/g,"/").replace(/^\.?\/+/,"").replace(/\/+$/,"")}var Xp=/^[a-zA-Z]:/;function ur(e){if(typeof e!="string")return"";let t=Yp(e);return!t||t==="."||Xp.test(t)||t.split("/").some(r=>r==="..")?"":t}function eo(e){if(typeof e=="string")return ur(e)||void 0}var xe=`.${Mt}`,Zp="plugins",pr=`${xe}/${Zp}`,tn=`${pr}/packages`,Cb=`${tn}/core`,Ib=`${tn}/github`,Nb=`${tn}/local`,Pb=`${tn}/community`,Lb=`${pr}/community.json`,Ob=`${pr}/data`;var Mb=`${pr}/enabled.json`,_b=`${pr}/sources.json`,Gb=`${xe}/state`,Pe=`${xe}/settings`,ed=`${xe}/data`,rs=`${xe}/recovery`;var ns=`${xe}/accounts`,Eo=`${xe}/ai`,Rb=`${Eo}/connections.json`,zb=`${Eo}/defaults.json`,Fb=`${Eo}/budgets.json`,$b=`${Eo}/usage.sqlite`,Ub=`${Eo}/security/guards.json`,Kb=`${Eo}/security/activity.sqlite`,jb=`${ns}/providers`,Vb=`${ns}/providers.lock.json`,Jp=`${xe}/trash`,Bb=`${Jp}/items`,as=`${xe}/cache`,Hb=`${as}/accounts`,td=`${as}/search`,Wb=`${as}/providers`;var qb=`${td}/index.jsonl`,Yb=`${td}/content-index.bin`,Xb=`${rs}/drafts`,Zb=`${rs}/transactions`,Jb=`${rs}/retired`;var yt="design",Qp="themes",od=`${xe}/${yt}/${Qp}`,Qb=`${od}/local`,ey=`${od}/community`;var ty={app:`${Pe}/app.json`,appearance:`${xe}/${yt}/appearance.json`,"icon-rail":`${xe}/${yt}/icon-rail.json`,"tab-rail":`${xe}/${yt}/tab-rail.json`,"footer-rail":`${xe}/${yt}/footer-rail.json`,"plugin-startup":`${xe}/${yt}/right-sidebar-startup.json`,"new-tab":`${xe}/${yt}/new-tab.json`,pallette:`${xe}/${yt}/palette.json`,group:`${ed}/groups.json`,units:`${ed}/units.json`,metadata:`${Pe}/file-viewers.json`,notification:`${Pe}/notification-types.json`,"notification-settings":`${Pe}/notification.json`,preferences:`${Pe}/preferences.json`,"link-actions":`${Pe}/link-actions.json`,markdown:`${Pe}/markdown.json`,editor:`${Pe}/editor.json`,"editor-vim":`${Pe}/editor-vim.json`,"markdown-todo":`${Pe}/markdown-todo.json`,"markdown-codeblocks":`${Pe}/markdown-codeblocks.json`,"markdown-template":`${Pe}/markdown-template.json`,"markdown-embeed":`${Pe}/markdown-embeed.json`,files:`${Pe}/file.json`,"file-sorter":`${Pe}/file-sorter.json`,search:`${Pe}/search.json`,"search-tag":`${Pe}/search-tag.json`,"search-content":`${Pe}/search-content.json`,design:`${xe}/${yt}/appearance.json`,accounts:`${ns}/connections.json`};var rd=Mt,nd="open";var em=new Set(["main_workspace","left_sidebar","right_sidebar","footer"]),ad=16384;var sd=new Set(["__proto__","prototype","constructor"]);function id(e){let t=0;for(let r of e){let n=r.codePointAt(0);t+=n<=127?1:n<=2047?2:n<=65535?3:4}return t}function on(e){let t=new WeakSet,r=0,n=(a,i)=>{if(++r>8192||i>32)throw new Error("Bookmark state is too complex");if(a===null||typeof a=="boolean")return a;if(typeof a=="string"){if(id(a)>ad)throw new Error("Bookmark state is too large");return a}if(typeof a=="number")return Number.isFinite(a)?Object.is(a,-0)?0:a:void 0;if(!a||typeof a!="object"||t.has(a))return;let l=Array.isArray(a),p=Object.getPrototypeOf(a);if(!(!l&&p!==null&&(Object.getPrototypeOf(p)!==null||typeof Object.getOwnPropertyDescriptor(p,"constructor")?.value!="function"||Function.prototype.toString.call(Object.getOwnPropertyDescriptor(p,"constructor").value)!=="function Object() { [native code] }"))){t.add(a);try{let c=Reflect.ownKeys(a);if(c.length+r>8192||c.some(h=>typeof h=="string"&&sd.has(h)))throw new Error("Invalid or excessive bookmark state keys");let u=Object.getOwnPropertyDescriptors(a);if(l){let h=u.length?.value;if(!Number.isSafeInteger(h)||h>8192)throw new Error("Bookmark state is too complex");return Array.from({length:h},(b,v)=>{let T=u[String(v)];return T&&"value"in T?n(T.value,i+1)??null:null})}let m={};for(let h of Object.keys(u).sort()){if(sd.has(h))throw new Error("Invalid bookmark state key");let b=u[h];if(!b.enumerable||!("value"in b)){r++;continue}let v=n(b.value,i+1);v!==void 0&&(m[h]=v)}return m}finally{t.delete(a)}}},s=n(e,0);if(!s||typeof s!="object"||Array.isArray(s))throw new Error("Invalid bookmark state");if(id(JSON.stringify(s))>ad)throw new Error("Bookmark state is too large");return s}function cd(e){if(typeof e!="string"||e.length>4096||/[\u0000-\u001f]/.test(e)||/^(?:[\\/]|[A-Za-z]:)/.test(e))throw new Error("Invalid bookmark path");let t=ur(e);if(!t)throw new Error("Invalid bookmark path");return t}function ss(e,t,r){if(typeof e!="string"||e.length>t||/[\u0000-\u001f]/.test(e))throw new Error(`Invalid bookmark ${r}`);return e.trim().normalize("NFC")}function dd(e){let r=(e.target?["path","filePath","file"].flatMap(s=>typeof e.target.state[s]=="string"?[e.target.state[s]]:[]):[e.folderPath]).join(" "),n=/\.[^./]+$/.exec(r)?.[0]??"";return[e.title,e.description,r,n,e.providerName,e.target?.pluginId].filter(Boolean).join(" ").normalize("NFC").toLowerCase()}function is(e){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Invalid plugin bookmark");let t=e;if(t.kind!=="plugin"||typeof t.pluginId!="string"||!/^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(t.pluginId)||!em.has(t.surface))throw new Error("Invalid plugin bookmark target");if(t.instanceId!==void 0&&(typeof t.instanceId!="string"||t.instanceId.length>512))throw new Error("Invalid bookmark instance");if(t.itemId!==void 0&&(typeof t.itemId!="string"||!t.itemId||t.itemId.length>2048||/[\u0000-\u001f]/.test(t.itemId)))throw new Error("Invalid bookmark item");if(!t.state||typeof t.state!="object"||Array.isArray(t.state))throw new Error("Invalid bookmark state");let r=on(t.state);return r.path!==void 0&&(r.path=cd(r.path)),{kind:"plugin",pluginId:t.pluginId,surface:t.surface,state:r,...t.instanceId===void 0?{}:{instanceId:t.instanceId},...t.itemId===void 0?{}:{itemId:t.itemId}}}var tm=/^[A-Za-z0-9_-]{1,64}$/;function ld(e,t){if(typeof e!="string"||!tm.test(e))throw new Error(`Invalid bookmark ${t}`);return e}function ud(e){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Invalid bookmark");let t=e,r=ss(t.title,512,"title"),n={...t.description===void 0?{}:{description:ss(t.description,1024,"description")},...t.providerName===void 0?{}:{providerName:ss(t.providerName,256,"provider name")},...typeof t.createdAt=="number"&&Number.isSafeInteger(t.createdAt)&&t.createdAt>=0?{createdAt:t.createdAt}:{}},s=t.group===void 0?{}:{group:ld(t.group,"group")};if(t.groupId!==void 0){let l=ld(t.groupId,"group id");if(!r||t.target!==void 0)throw new Error("Invalid bookmark group");return{folderPath:"",title:r,groupId:l,...n}}if(t.target!==void 0){let l={folderPath:"",title:r,target:is(t.target),...n,...s};return{...l,searchText:dd(l)}}if(typeof t.folderPath!="string")throw new Error("Invalid bookmark path");let i={folderPath:cd(t.folderPath),title:r,...n,...s};return{...i,searchText:dd(i)}}function to(e){let t=0,r=a=>!!(a&&typeof a=="object"&&!Array.isArray(a)),n=a=>a.length>0&&a.length<=256&&!["__proto__","prototype","constructor"].includes(a),s=(a,i)=>{if(++t>2048||i>32||!r(a)||typeof a.type!="string")return!1;let l=(...p)=>Object.keys(a).every(c=>c==="type"||p.includes(c));return["unknown","null","boolean","number","string","function"].includes(a.type)?l():a.type==="literal"?l("value")&&(a.value===null||["string","boolean"].includes(typeof a.value)||typeof a.value=="number"&&Number.isFinite(a.value)):a.type==="array"?l("items","maxItems")&&(a.maxItems===void 0||Number.isSafeInteger(a.maxItems)&&a.maxItems>=0&&a.maxItems<=1e5)&&s(a.items,i+1):a.type==="tuple"?l("items","minItems")&&Array.isArray(a.items)&&a.items.length<=64&&(a.minItems===void 0||Number.isSafeInteger(a.minItems)&&a.minItems>=0&&a.minItems<=a.items.length)&&a.items.every(p=>s(p,i+1)):a.type==="union"?l("anyOf")&&Array.isArray(a.anyOf)&&a.anyOf.length>0&&a.anyOf.length<=32&&a.anyOf.every(p=>s(p,i+1)):a.type==="object"?l("properties","required","additionalProperties")&&r(a.properties)&&Object.entries(a.properties).every(([p,c])=>n(p)&&s(c,i+1))&&(a.required===void 0||Array.isArray(a.required)&&a.required.every(p=>typeof p=="string"&&Object.hasOwn(a.properties,p)))&&(a.additionalProperties===void 0||typeof a.additionalProperties=="boolean"):!1};return s(e,0)}function rn(e,t,r=1e5){let n=Math.max(1,Math.min(1e6,Math.floor(r))),s=new WeakSet,a=(i,l,p)=>{if(--n<0||p>64)return!1;if(i.type==="unknown")return!0;if(i.type==="null")return l===null;if(i.type==="literal")return l===i.value;if(i.type==="union")return i.anyOf.some(c=>a(c,l,p+1));if(i.type==="number")return typeof l=="number"&&Number.isFinite(l);if(i.type==="string"||i.type==="boolean"||i.type==="function")return typeof l===i.type;if(!l||typeof l!="object"||s.has(l))return!1;s.add(l);try{return i.type==="array"?Array.isArray(l)&&l.length<=(i.maxItems??1e5)&&l.every(c=>a(i.items,c,p+1)):i.type==="tuple"?Array.isArray(l)&&l.length>=(i.minItems??i.items.length)&&l.length<=i.items.length&&l.every((c,u)=>a(i.items[u],c,p+1)):i.type==="object"?Array.isArray(l)||i.required?.some(c=>!Object.hasOwn(l,c))?!1:Object.entries(l).every(([c,u])=>Object.hasOwn(i.properties,c)?a(i.properties[c],u,p+1):i.additionalProperties===!0):!1}finally{s.delete(l)}};return a(e,t,0)}var om=new Map;function le(e,t,r,n,s,a,i,l,p="owner"){let c=Object.freeze({id:e,kind:t,version:r,cardinality:n,validate:s,identities:a,identityScope:p,serviceCalls:i,serviceMetadata:l});return om.set(`${t}:${e}@${r}`,c),c}var ls=256;function cs(e){let t=new Map(e.map(r=>[r.name,r]));return{tools:e.map(({run:r,...n})=>Object.freeze({...n})),execute:async(r,n,s)=>{let a=t.get(r);if(!a)throw new Error(`Unknown provider-owned agent tool: ${r}`);return a.run(n,s)}}}var oe=e=>!!e&&typeof e=="object"&&!Array.isArray(e),me=(e,t)=>typeof e[t]=="function",oo=e=>e===void 0,Ao=e=>typeof e=="boolean",re=e=>typeof e=="string",je=e=>e===void 0||re(e),rm=e=>e===void 0||typeof e=="number",nm=e=>e===void 0||typeof e=="boolean",de=(e,t)=>e.length===t.length&&t.every((r,n)=>r(e[n])),Le=e=>oe(e)&&typeof e.ok=="boolean"&&(e.error===void 0||typeof e.error=="string"),pd=e=>oe(e),fd=e=>oe(e)&&re(e.id)&&re(e.title)&&re(e.date)&&(e.documentRef===void 0||oe(e.documentRef)&&re(e.documentRef.pluginId)&&re(e.documentRef.sourceId)&&re(e.documentRef.itemId)),am=e=>oe(e)&&re(e.date)&&je(e.startTime)&&je(e.endTime)&&je(e.sourceId)&&je(e.itemId),sm=e=>oe(e)&&re(e.url)&&je(e.title)&&nm(e.newTab),im=e=>oe(e)&&re(e.query),gd=e=>oe(e)&&re(e.name)&&je(e.context)&&Number.isFinite(e.lng)&&Number.isFinite(e.lat),dm=e=>Array.isArray(e)&&e.every(gd),lm=e=>e===null||gd(e),cm=e=>e===void 0||oe(e)&&je(e.approvalToken)&&(e.cancellation===void 0||oe(e.cancellation)),um=e=>typeof e=="string"||oe(e)&&typeof e.text=="string",pm=e=>oe(e)&&typeof e.name=="string"&&e.name.trim().length>0&&typeof e.description=="string"&&oe(e.parameters)&&(e.sideEffect==="read"||e.sideEffect==="write")&&je(e.commandId)&&(e.commandDispatch===void 0||e.commandDispatch==="dynamic")&&(e.timeoutMs===void 0||Number.isSafeInteger(e.timeoutMs)&&Number(e.timeoutMs)>0&&Number(e.timeoutMs)<=3e5),hd=e=>oe(e)&&re(e.id)&&re(e.label)&&je(e.labelKey)&&je(e.description)&&(e.danger===void 0||typeof e.danger=="boolean")&&(e.enabled===void 0||typeof e.enabled=="boolean")&&(e.submenu===void 0||Array.isArray(e.submenu)&&e.submenu.every(hd)),bd={list:{args:e=>e.length===0,result:e=>Array.isArray(e)&&e.every(fd)},create:{args:e=>de(e,[re,pd]),result:Ao},update:{args:e=>de(e,[re,pd]),result:Ao},remove:{args:e=>de(e,[re]),result:Ao},open:{args:e=>de(e,[re]),result:oo},configure:{args:e=>e.length===0,result:oo},actions:{args:e=>de(e,[re]),result:e=>Array.isArray(e)&&e.every(hd)},runAction:{args:e=>de(e,[re,re]),result:Ao}},yd=e=>oe(e)&&re(e.name)&&re(e.version)&&je(e.description)&&je(e.author)&&(e.localized===void 0||oe(e.localized)&&Object.values(e.localized).every(t=>oe(t)&&re(t.name)&&je(t.description))),mm=le("calendar.itemSource","service","1.3.0","many",e=>oe(e)&&me(e,"list")&&(e.integration===void 0||yd(e.integration)),void 0,bd,e=>e.integration),nn=e=>typeof e=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(e)&&Number.isFinite(Date.parse(`${e}T00:00:00Z`))&&new Date(`${e}T00:00:00Z`).toISOString().slice(0,10)===e,ds=e=>typeof e=="string"&&e.length>0&&e.length<=8192,fm=e=>oe(e)&&nn(e.startDate)&&nn(e.endDate)&&e.startDate<=e.endDate&&typeof e.limit=="number"&&Number.isInteger(e.limit)&&e.limit>0&&e.limit<=ls&&(e.cursor===void 0||ds(e.cursor)),gm=e=>oe(e)&&ds(e.revision)&&(e.cursor===void 0||ds(e.cursor))&&Array.isArray(e.items)&&e.items.length<=ls&&e.items.every(t=>fd(t)&&nn(t.date)&&(t.endDate===void 0||nn(t.endDate)&&t.endDate>=t.date))&&new Set(e.items.map(t=>t.id)).size===e.items.length,Do=le("calendar.itemSource","service","2.0.0","many",e=>oe(e)&&me(e,"list")&&(e.integration===void 0||yd(e.integration)),void 0,{...bd,list:{args:e=>de(e,[fm]),result:gm}},e=>e.integration),mr=le("calendar.itemSourceRevision","state","1.0.0","many",e=>typeof e=="number"&&Number.isSafeInteger(e)&&e>=0),hm=le("calendar.navigator","service","1.0.0","one",e=>oe(e)&&me(e,"openDate"),void 0,{openDate:{args:e=>de(e,[am]),result:oo}}),an=le("calendar.panelSelection","state","1.0.0","one",e=>oe(e)&&(e.selectedDate===null||typeof e.selectedDate=="string")&&(e.rangeStart===null||typeof e.rangeStart=="string")&&(e.rangeEnd===null||typeof e.rangeEnd=="string")),bm=le("web.activeContext","state","1.0.0","one",e=>oe(e)&&typeof e.instanceId=="string"&&typeof e.url=="string"&&typeof e.title=="string");function md(e){return oe(e)&&typeof e.id=="string"&&typeof e.displayName=="string"&&(e.avatarUrl===void 0||typeof e.avatarUrl=="string")&&Array.isArray(e.emails)&&e.emails.every(t=>oe(t)&&typeof t.address=="string"&&(t.label===void 0||typeof t.label=="string"))}var ym=le("contacts.directory","service","1.0.0","one",e=>oe(e)&&["search","resolveEmails","open"].every(t=>me(e,t)),void 0,{search:{args:e=>e.length===2&&typeof e[0]=="string"&&e[0].length<=1e3&&Number.isInteger(e[1])&&Number(e[1])>0&&Number(e[1])<=50,result:e=>Array.isArray(e)&&e.length<=50&&e.every(md)},resolveEmails:{args:e=>e.length===1&&Array.isArray(e[0])&&e[0].length<=200&&e[0].every(t=>typeof t=="string"&&t.length<=1e3),result:e=>Array.isArray(e)&&e.every(t=>oe(t)&&typeof t.address=="string"&&Array.isArray(t.contacts)&&t.contacts.every(md))},open:{args:e=>e.length>=1&&e.length<=2&&typeof e[0]=="string"&&(e[1]===void 0||oe(e[1])&&(e[1].newTab===void 0||typeof e[1].newTab=="boolean")),result:oo}}),wm=le("contacts.directoryRevision","state","1.0.0","one",e=>Number.isSafeInteger(e)&&Number(e)>=0),vm=le("web.navigator","service","1.0.0","one",e=>oe(e)&&me(e,"open"),void 0,{open:{args:e=>de(e,[sm]),result:oo}}),xm=le("selection.textAction","extension","1.0.0","many",e=>oe(e)&&typeof e.id=="string"&&typeof e.labelKey=="string"&&typeof e.label=="string"&&Array.isArray(e.surfaces)&&me(e,"run"),e=>[e.id]),Tm=le("geo.navigator","service","1.0.0","one",e=>oe(e)&&me(e,"open"),void 0,{open:{args:e=>de(e,[im]),result:oo}}),km=le("geo.search","service","1.0.0","one",e=>oe(e)&&me(e,"search")&&me(e,"reverse"),void 0,{search:{args:e=>de(e,[re]),result:dm},reverse:{args:e=>de(e,[t=>Number.isFinite(t),t=>Number.isFinite(t)]),result:lm}}),us=le("agent.toolProvider","service","1.0.0","many",e=>oe(e)&&Array.isArray(e.tools)&&e.tools.every(pm)&&me(e,"execute"),e=>e.tools.map(t=>t.name),{execute:{args:e=>de(e,[re,oe,cm]),result:um}},e=>({tools:e.tools}),"global"),Sm=le("guard.runtime","service","1.0.0","one",e=>oe(e)&&["resolve","requestApproval","consumeToken","audit"].every(t=>me(e,t)),void 0,{resolve:{args:e=>de(e,[oe]),result:oe},requestApproval:{args:e=>de(e,[oe]),result:Ao},consumeToken:{args:e=>e.length>=1&&e.length<=2&&re(e[0])&&je(e[1]),result:Ao},audit:{args:e=>de(e,[oe]),result:oo}}),Em=le("browser.automation","service","1.0.0","one",e=>oe(e)&&["list","open","switch","close","snapshot","readText","readHtml","screenshot","navigate","back","forward","reload","click","type","select","scroll","pressKey"].every(t=>me(e,t)),void 0,{list:{args:e=>e.length===0,result:Le},open:{args:e=>de(e,[re]),result:Le},switch:{args:e=>de(e,[re]),result:Le},close:{args:e=>de(e,[re]),result:Le},snapshot:{args:e=>de(e,[re]),result:Le},readText:{args:e=>e.length>=1&&e.length<=2&&re(e[0])&&rm(e[1]),result:Le},readHtml:{args:e=>de(e,[re]),result:Le},screenshot:{args:e=>de(e,[re]),result:Le},click:{args:e=>de(e,[re,t=>typeof t=="number"]),result:Le},type:{args:e=>e.length>=3&&e.length<=4&&re(e[0])&&typeof e[1]=="number"&&re(e[2])&&(e[3]===void 0||typeof e[3]=="boolean"),result:Le},select:{args:e=>de(e,[re,t=>typeof t=="number",re]),result:Le},scroll:{args:e=>de(e,[re,t=>typeof t=="number",t=>typeof t=="number"]),result:Le},pressKey:{args:e=>de(e,[re,re]),result:Le},navigate:{args:e=>de(e,[re,re]),result:Le},back:{args:e=>de(e,[re]),result:Le},forward:{args:e=>de(e,[re]),result:Le},reload:{args:e=>de(e,[re]),result:Le}}),Am=le("fileTree.contextItem","extension","1.0.0","many",e=>oe(e)&&typeof e.id=="string"&&typeof e.label=="string"&&je(e.labelKey)&&me(e,"run"),e=>[e.id]),Dm=le("newTab.entry","extension","1.0.0","many",e=>oe(e)&&typeof e.id=="string"&&typeof e.labelKey=="string"&&me(e,"run"),e=>[e.id]),ps=le("search.resultAction","extension","1.0.0","many",e=>oe(e)&&typeof e.cardKind=="string"&&me(e,"open"),e=>[e.cardKind]),Cm=le("search.resultCard","extension","1.0.0","many",e=>oe(e)&&typeof e.cardKind=="string"&&me(e,"render")&&me(e,"open"),e=>[e.cardKind]),sn=le("metadataPanel.segment","extension","1.0.0","many",e=>oe(e)&&typeof e.id=="string"&&typeof e.labelKey=="string"&&me(e,"render"),e=>[e.id]),ms=le("workspace.surface","extension","1.0.0","many",e=>oe(e)&&typeof e.id=="string"&&["left_sidebar","right_sidebar","main_workspace","footer"].includes(String(e.surface))&&me(e,"getSnapshot")&&me(e,"subscribe")&&me(e,"restore"),e=>[e.id]),Im=le("metadata.plugin","extension","1.0.0","many",e=>oe(e)&&typeof e.id=="string"&&typeof e.labelKey=="string"&&me(e,"facts"),e=>[e.id]),Nm=le("workspace.viewState","extension","1.0.0","many",e=>oe(e)&&typeof e.id=="string"&&["left_sidebar","right_sidebar","main_workspace"].includes(String(e.surface))&&me(e,"capture")&&me(e,"restore")&&me(e,"subscribe"),e=>[e.id]);var dn=e=>{if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Invalid bookmark data");let t=Object.getPrototypeOf(e);if(t!==null&&(Object.getPrototypeOf(t)!==null||typeof Object.getOwnPropertyDescriptor(t,"constructor")?.value!="function"||Function.prototype.toString.call(Object.getOwnPropertyDescriptor(t,"constructor").value)!=="function Object() { [native code] }"))throw new Error("Invalid bookmark prototype");let r=Object.create(null),n=Reflect.ownKeys(e);if(n.length>32)throw new Error("Invalid bookmark descriptor");for(let s of n){if(typeof s!="string")continue;if(["__proto__","prototype","constructor"].includes(s))throw new Error("Invalid bookmark key");let a=Object.getOwnPropertyDescriptor(e,s);a?.enumerable&&"value"in a&&(r[s]=a.value)}return r},fs=e=>!!(e&&typeof e=="object"&&!Array.isArray(e)),wd=new Set(["main_workspace","left_sidebar","right_sidebar","footer"]),vd=e=>fs(e)&&typeof e.surface=="string"&&wd.has(e.surface)&&(e.instanceId===void 0||typeof e.instanceId=="string"&&e.instanceId.length<=512&&!/[\u0000-\u001f]/.test(e.instanceId));function fr(e){let t=dn(e);if(!vd(t))throw new Error("Invalid bookmark descriptor");let r=is({kind:"plugin",pluginId:"provider",surface:t.surface,instanceId:t.instanceId,itemId:t.itemId,state:t.state}),n=ud({folderPath:"",title:t.title,description:t.description,target:r});if(!n.title||typeof n.description!="string")throw new Error("Bookmark presentation is required");return{surface:r.surface,title:n.title,description:n.description,state:r.state,...r.instanceId===void 0?{}:{instanceId:r.instanceId},...r.itemId===void 0?{}:{itemId:r.itemId}}}function gs(e){try{let t=fr(e),r=dn(e);return JSON.stringify(t.state)===JSON.stringify(on(r.state))}catch{return!1}}function Pm(e){try{let t=dn(e);if(t.status==="unavailable"||t.status==="invalid")return{status:t.status};if(t.status==="ready")return{status:"ready",bookmark:fr(t.bookmark)}}catch{}return{status:"invalid"}}var Lm=e=>{try{let t=dn(e);return t.status==="unavailable"||t.status==="invalid"||t.status==="ready"&&gs(t.bookmark)}catch{return!1}},Om=e=>fs(e)&&["restored","missing","unavailable","invalid"].includes(String(e.status)),xd=le("workspace.bookmark","service","1.0.0","many",e=>fs(e)&&typeof e.id=="string"&&wd.has(String(e.surface))&&to(e.stateSchema)&&(e.itemStateSchema===void 0||to(e.itemStateSchema))&&typeof e.capture=="function"&&typeof e.restore=="function",e=>[e.surface],{capture:{args:e=>e.length===1&&vd(e[0]),result:Lm,sanitizeResult:Pm},restore:{args:e=>e.length===1&&gs(e[0]),result:Om}},e=>({surface:e.surface,stateSchema:e.stateSchema,...e.itemStateSchema?{itemStateSchema:e.itemStateSchema}:{}}));function hs(e,t,r){if(!to(r.stateSchema)||r.itemStateSchema!==void 0&&!to(r.itemStateSchema))throw new Error("Invalid bookmark state schema");let n=!0,s=(c,u,m=!1)=>rn(m&&r.itemStateSchema?r.itemStateSchema:r.stateSchema,c,8192)&&(!r.validate||r.validate(c,u)),a=(c,u,m)=>{let h=m?void 0:r.primary?r.primary(c):c.item,b=on(h?.state??c.view);if(!s(b,u,!!h))throw new Error("Invalid bookmark state");return fr({...u,title:h?.title??c.title,description:r.description(c,!!h),state:b,...h?{itemId:h.id}:{}})},i={id:t.id,surface:t.surface,stateSchema:r.stateSchema,...r.itemStateSchema?{itemStateSchema:r.itemStateSchema}:{},capture(c){if(!n||c.surface!==t.surface)return{status:"unavailable"};try{return{status:"ready",bookmark:a(t.getSnapshot(c.instanceId),c,!1)}}catch{return{status:"invalid"}}},async restore(c){if(!n||c.surface!==t.surface)return{status:"unavailable"};let u;try{if(u=fr(c),!s(u.state,u,u.itemId!==void 0))return{status:"invalid"}}catch{return{status:"invalid"}}try{return await t.restore(u.state,u.instanceId),{status:n?"restored":"unavailable"}}catch{return{status:"missing"}}}},l=e.interop.services.provide(xd,i),p;try{p=e.interop.extensions.provide(ms,{...t,getSnapshot(c){let u=t.getSnapshot(c),m={surface:t.surface,...c===void 0?{}:{instanceId:c}},h,b;try{h=a(u,m,!1)}catch{}try{b=a(u,m,!0)}catch{}return{...u,bookmark:h,bookmarkView:b}}})}catch(c){throw n=!1,l(),c}return()=>{n=!1,p(),l()}}var gr=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Td=e=>typeof e=="string"&&/^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,127}$/.test(e);function kd(e){if(!gr(e)||!Td(e.id)||typeof e.label!="string"||!e.label.trim()||e.label.length>256||e.labelKey!==void 0&&typeof e.labelKey!="string"||!Array.isArray(e.items)||e.items.length>128||!Array.isArray(e.defaultItems)||typeof e.getSnapshot!="function"||typeof e.subscribe!="function"||e.invoke!==void 0&&typeof e.invoke!="function"||e.invokeAutomation!==void 0&&typeof e.invokeAutomation!="function"||e.pluginViews!==void 0&&typeof e.pluginViews!="boolean"||e.fileExtensions!==void 0&&(!Array.isArray(e.fileExtensions)||!e.fileExtensions.every(r=>typeof r=="string"&&/^\.[a-zA-Z0-9][a-zA-Z0-9.+_-]{0,63}$/.test(r))))return!1;let t=new Set;for(let r of e.items){if(!gr(r)||!Td(r.id)||t.has(r.id)||typeof r.label!="string"||!r.label.trim()||r.label.length>256||r.labelKey!==void 0&&typeof r.labelKey!="string"||r.available!==void 0&&typeof r.available!="boolean"||!["text","badge","button","select","toggle","range","thumbnail"].includes(String(r.kind)))return!1;t.add(r.id)}if(e.automation!==void 0){if(!gr(e.automation)||Object.keys(e.automation).some(r=>r!=="actions")||!gr(e.automation.actions)||typeof e.invokeAutomation!="function"||Object.keys(e.automation.actions).length>128)return!1;for(let[r,n]of Object.entries(e.automation.actions))if(!t.has(r)||!gr(n)||!["button","number","string","boolean"].includes(String(n.type))||Object.keys(n).some(s=>!["type","integer","maxLength"].includes(s))||n.integer!==void 0&&(n.type!=="number"||typeof n.integer!="boolean")||n.maxLength!==void 0&&(n.type!=="string"||!Number.isSafeInteger(n.maxLength)||Number(n.maxLength)<1||Number(n.maxLength)>65536))return!1}return e.defaultItems.every(r=>typeof r=="string"&&t.has(r))&&new Set(e.defaultItems).size===e.defaultItems.length}var bs=le("workspace.details","extension","1.0.0","many",kd,e=>[`provider:${e.id}`,...e.items.map(t=>`item:${t.id}`)]);var Py=[xe,`${xe}/**/secrets.json`,".git","node_modules","**/.env","**/.env.*"];var qy=1024*1024;var Zy=Object.freeze({activePerBackend:8,retainedPerBackend:32,activePerClient:4,retainedPerClient:16,active:64,retained:256,valueBytes:4190208,retainedBytes:67108864,controlRequests:17,controlTimeoutMs:5e3,pollMs:1e3});var Jy=globalThis.Buffer;var Gm=Object.freeze({schemaBytes:65536,schemaNodes:4096,schemaDepth:32,valueBytes:10*1024*1024,handles:256,pending:32,timeoutMs:2e3});var o,g,ln=new Map,cn;function ye(){return cn}function un(e,t){let r=ln.get(e)??new Set;return r.add(t),ln.set(e,r),()=>{r.delete(t),r.size||ln.delete(e)}}function Sd(e){cn?.dispose(),g=e,o=e.React;let t=!0,r=new Set;return cn={api:e,assertActive:()=>{if(!t)throw new Error("To-Do read scope disposed")},onDispose:n=>(t?r.add(n):n(),()=>{r.delete(n)}),dispose:()=>{if(t){t=!1;for(let n of r)n();r.clear()}}},cn.dispose}var Rm=1800;function Co(e){let t=Oe();o.useEffect(()=>{let r=null,n=null,s=null,a=0,i=()=>{s&&s.classList.remove("todo-reveal-target"),s=null},l=u=>{if(u.mode==="create")return;a=u.nonce,u.mode==="edit"&&(t.clear(),e(u.todoId)),r!==null&&clearTimeout(r);let m=Date.now()+2500,h=()=>{if(r=null,a!==u.nonce)return;let b=[...ln.get(u.todoId)??[]].find(v=>v.isConnected);if(!b){Date.now()<m?r=setTimeout(h,40):t.get()?.nonce===u.nonce&&t.clear();return}b.scrollIntoView({behavior:"smooth",block:"center"}),n!==null&&clearTimeout(n),i(),b.classList.add("todo-reveal-target"),s=b,n=setTimeout(i,Rm),t.get()?.nonce===u.nonce&&t.clear()};r=setTimeout(h,0)},p=t.subscribe(()=>{let u=t.get();u&&l(u)}),c=t.get();return c&&l(c),()=>{p(),a=0,r!==null&&clearTimeout(r),n!==null&&clearTimeout(n),i()}},[t,e])}function Oe(){return g.runtime.getOrCreate("todo.revealRequest",()=>{let e=0,t=()=>{for(let n of[...r.listeners])n()},r={value:null,listeners:new Set,get:()=>r.value,request:(n,s)=>{e+=1,r.value={todoId:n,mode:s,nonce:e},t()},clear:()=>{r.value&&(r.value=null,t())},subscribe:n=>(r.listeners.add(n),()=>r.listeners.delete(n))};return r})}function Ed(){Oe().request("","create"),g.workspace.revealOwnPanel("left_sidebar")}var Ad=`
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

`;var Dd=`/* \u2500\u2500 Todo panel (ported from core App.css) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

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

`;var Cd=`/* \u2500\u2500 Swipe \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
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

`;var Id=`/* \u2500\u2500 Rows \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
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

`;var Nd=`/* Tint the status label by its meaning, off the --todo-st-* scale above rather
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

`;var Pd=`/* \u2500\u2500 Todo clock badge \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */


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

`;var Ld=`/* \u2500\u2500 To-Do page (main_workspace \u2014 Things-style sections) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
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

`;var Od=`/* \u2500\u2500 Detail modal body (api.ui.Modal, bodyClassName) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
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
`;var Md=`/* \u2500\u2500 Edit sheet: one column, title, notes, then every property as a chip \u2500\u2500 */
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

`;var _d=`/* \u2500\u2500 Sidebar tree \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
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
`;var Gd=`/* \u2500\u2500 Filter surfaces \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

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
`;var Rd=`/* \u2500\u2500 Settings: one bordered list per section, rows split by hairlines \u2500\u2500\u2500\u2500\u2500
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

`;var zd=`/* \u2500\u2500 Status badge \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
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

`;var Fd=`/* \u2500\u2500 Main table \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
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

`;var $d=`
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
`;var Fm=Ad+Dd+Cd+Id+Nd+Pd+Ld+Od+Md+_d+`

`+Gd+Rd+zd+Fd+$d,ys="notes-todo-styles";function Ud(){let e=document.getElementById(ys);return e||(e=document.createElement("style"),e.id=ys,document.head.appendChild(e)),e.textContent=Fm,()=>{document.getElementById(ys)===e&&e.remove()}}var ne="#12120f",ue="#ffffff",vs=[{id:"green",family:"semantic",labelKey:"color.green",light:"#549c83",dark:"#549c83",onLight:ne,onDark:ne},{id:"red",family:"semantic",labelKey:"color.red",light:"#d33542",dark:"#d33542",onLight:ue,onDark:ue},{id:"amber",family:"semantic",labelKey:"color.amber",light:"#ff9f0a",dark:"#ff9f0a",onLight:ne,onDark:ne},{id:"blue",family:"semantic",labelKey:"color.blue",light:"#0075b2",dark:"#90cfff",onLight:ue,onDark:ne},{id:"yellow",family:"semantic",labelKey:"color.yellow",light:"#ad8500",dark:"#e6c45c",onLight:ne,onDark:ne},{id:"orange",family:"semantic",labelKey:"color.orange",light:"#bf5200",dark:"#fc8c50",onLight:ue,onDark:ne},{id:"purple",family:"semantic",labelKey:"color.purple",light:"#8149c0",dark:"#c095fc",onLight:ue,onDark:ne},{id:"pink",family:"semantic",labelKey:"color.pink",light:"#c52f9a",dark:"#da3aaa",onLight:ue,onDark:ne},{id:"brown",family:"semantic",labelKey:"color.brown",light:"#78490b",dark:"#c7925c",onLight:ue,onDark:ne},{id:"black",family:"semantic",labelKey:"color.black",light:"#0d0d0f",dark:"#3a3a3c",onLight:ue,onDark:ue},{id:"white",family:"semantic",labelKey:"color.white",light:"#fbfbfd",dark:"#f4f4f6",onLight:ne,onDark:ne},{id:"gray",family:"semantic",labelKey:"color.gray",light:"#717881",dark:"#c3cbd5",onLight:ue,onDark:ne},{id:"violet",family:"semantic",labelKey:"color.violet",light:"#873aa6",dark:"#c17fde",onLight:ue,onDark:ne},{id:"cyan",family:"semantic",labelKey:"color.cyan",light:"#008e9b",dark:"#68dfed",onLight:ne,onDark:ne},{id:"magenta",family:"semantic",labelKey:"color.magenta",light:"#b02184",dark:"#ec7bc0",onLight:ue,onDark:ne},{id:"indigo",family:"semantic",labelKey:"color.indigo",light:"#5140b4",dark:"#9b97f7",onLight:ue,onDark:ne},{id:"muted-green",family:"muted",labelKey:"color.mutedGreen",light:"#325c4c",dark:"#99ccaa",onLight:ue,onDark:ne},{id:"muted-red",family:"muted",labelKey:"color.mutedRed",light:"#9f5c54",dark:"#e4a197",onLight:ue,onDark:ne},{id:"muted-gold",family:"muted",labelKey:"color.mutedGold",light:"#918349",dark:"#ddce93",onLight:ne,onDark:ne},{id:"muted-blue",family:"muted",labelKey:"color.mutedBlue",light:"#5a7ea3",dark:"#84acd6",onLight:ne,onDark:ne},{id:"muted-violet",family:"muted",labelKey:"color.mutedViolet",light:"#826299",dark:"#c7aade",onLight:ue,onDark:ne},{id:"primary-blue",family:"accent",labelKey:"color.primaryBlue",light:"#2a66db",dark:"#90b7ff",onLight:ue,onDark:ne},{id:"teal",family:"accent",labelKey:"color.teal",light:"#007066",dark:"#5dcdbf",onLight:ue,onDark:ne},{id:"gold",family:"accent",labelKey:"color.gold",light:"#866200",dark:"#d8b262",onLight:ue,onDark:ne},{id:"rose",family:"accent",labelKey:"color.rose",light:"#861a50",dark:"#dd7aa1",onLight:ue,onDark:ne},{id:"maroon",family:"categorical",labelKey:"color.maroon",light:"#75061c",dark:"#e66d71",onLight:ue,onDark:ne},{id:"coral",family:"categorical",labelKey:"color.coral",light:"#d6673f",dark:"#ffad90",onLight:ne,onDark:ne},{id:"sand",family:"categorical",labelKey:"color.sand",light:"#a8885e",dark:"#f2d6b1",onLight:ne,onDark:ne},{id:"olive",family:"categorical",labelKey:"color.olive",light:"#636d11",dark:"#b0be60",onLight:ue,onDark:ne},{id:"lime",family:"categorical",labelKey:"color.lime",light:"#5b9a25",dark:"#a8eb7a",onLight:ne,onDark:ne},{id:"forest",family:"categorical",labelKey:"color.forest",light:"#215e29",dark:"#6caa71",onLight:ue,onDark:ne},{id:"mint",family:"categorical",labelKey:"color.mint",light:"#00856d",dark:"#a4f0dc",onLight:ue,onDark:ne},{id:"sky",family:"categorical",labelKey:"color.sky",light:"#3397c7",dark:"#aae0ff",onLight:ne,onDark:ne},{id:"navy",family:"categorical",labelKey:"color.navy",light:"#223f94",dark:"#6f92e5",onLight:ue,onDark:ne},{id:"plum",family:"categorical",labelKey:"color.plum",light:"#a552a3",dark:"#f1a6ee",onLight:ue,onDark:ne},{id:"slate",family:"categorical",labelKey:"color.slate",light:"#50627a",dark:"#aab9cc",onLight:ue,onDark:ne}],$m=["semantic","muted","accent","categorical"];var vv=new Map(vs.map(e=>[e.id,e])),Um={semantic:"Semantic",muted:"Muted",accent:"Accent & brand",categorical:"Categorical"},Km=new Map(vs.map(e=>[e.id,e.labelKey.replace(/^color\./,"").replace(/([A-Z])/g," $1").replace(/^./,t=>t.toUpperCase())])),jm=/^[a-z][a-z0-9-]{0,47}$/,Vm={version:4,families:$m.map(e=>({id:e,name:Um[e]})),colors:vs.map(e=>({id:e.id,familyId:e.family,name:Km.get(e.id)??e.id,light:e.light,dark:e.dark})),archived:[]},Bm=e=>({version:4,families:e.families.map(t=>({...t})),colors:e.colors.map(t=>({...t})),archived:e.archived.map(t=>({...t}))});var Hm=Bm(Vm);function xs(){return Hm}var ws=["primary-blue","yellow","green","violet","orange","mint","rose","cyan","lime","brown","gold","blue","magenta","olive","navy","gray","teal","indigo","coral","sky","purple","forest","plum","sand","slate","pink","red"],pn="palette:",Wm=/^#[0-9a-f]{6}$/i;function mn(e){return e.startsWith(pn)&&jm.test(e.slice(pn.length))}function ge(e){return`${pn}${e}`}function hr(e){return mn(e)?e.slice(pn.length):void 0}function Kd(e){if(typeof e!="string")return;let t=e.trim();return mn(t)?t:Wm.test(t)?t.toLowerCase():void 0}function Te(e){let t=hr(e);return t?`var(--color-${t})`:e}function _t(e){let t=hr(e);return t?`var(--color-${t}-on)`:"var(--title-color)"}function Ts(e){let t=new Set(e.map(r=>hr(r)??r.toLowerCase()));return ge(ws.find(r=>!t.has(r))??ws[0])}function jd(e){let t=0;for(let n=0;n<e.length;n+=1)t=t*31+e.charCodeAt(n)|0;let r=ws;return ge(r[Math.abs(t)%r.length])}function J(e){return e.trim().toLowerCase()}function qm(e,t,r){if(!Array.isArray(e))return[];let n=[];for(let s of e){let a=typeof s=="string"?s.trim():"",i=J(a);!i||i===J(t)||r.has(i)||(r.add(i),n.push(a))}return n}function Ym(e){return`group_${J(e).replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"")||"group"}`}function Ye(e){if(!Array.isArray(e))return[];let t=[],r=new Set;for(let n of e){if(!n||typeof n!="object")continue;let s=n,a=typeof s.name=="string"?s.name.trim():"",i=J(a);if(!a||r.has(i))continue;r.add(i);let l=typeof s.id=="string"&&s.id.trim()?s.id.trim():Ym(a),p=Kd(s.color)??Ts(t.map(m=>m.color)),c=qm(s.aliases,a,r),u=typeof s.parent=="string"?s.parent.trim():"";t.push({id:l,name:a,color:p,...c.length?{aliases:c}:{},...u?{parent:u}:{}})}return Io(t)}function Io(e){let t=new Map;for(let a of e)t.has(a.id)||t.set(a.id,a);let r=a=>{let i=a.parent?t.get(a.parent):void 0;return i&&i.id!==a.id?i:void 0},n=a=>{let i=r(a);return i!==void 0&&r(i)===void 0},s=[];for(let a of e)if(!n(a)){if(a.parent===void 0)s.push(a);else{let{parent:i,...l}=a;s.push(l)}for(let i of e)i.parent===a.id&&i.id!==a.id&&n(i)&&s.push(i)}return s}function ks(e,t){return e.filter(r=>r.parent===t)}function Ss(e,t){return[t,...ks(e,t.id)]}function No(e,t,r,n,s){let a=Io(e);if(!a.find(S=>S.id===t))return null;let l=a.some(S=>S.parent===t),p=a.filter(S=>S.id!==t&&S.parent!==t),c=p.findIndex(S=>S.id===r);if(c<0)return null;let u=n==="before"?c:c+1,m=p[u-1],h=p[u],b=m?m.parent??m.id:null,v=b!==null&&h?.parent===b;return!l&&b!==null&&(v||s)?{parent:b,before:v?h.id:null}:{parent:null,before:p.slice(u).find(S=>S.parent===void 0)?.id??null}}function br(e,t,r){let n=Io(e),s=n.find(m=>m.id===t);if(!s)throw new Error("Group no longer exists");let a=n.filter(m=>m.id===t||m.parent===t),i=n.filter(m=>m.id!==t&&m.parent!==t),{parent:l,...p}=s;if(r.parent!==null){let m=i.find(S=>S.id===r.parent);if(!m||m.parent!==void 0||a.length>1)throw new Error("A subgroup cannot have subgroups");let h=i.filter(S=>S.parent===m.id),b=r.before===null?void 0:h.find(S=>S.id===r.before);if(r.before!==null&&!b)throw new Error("Groups changed; refresh before moving");let v=b??i[i.indexOf(h.at(-1)??m)+1],T=v?i.indexOf(v):i.length;return[...i.slice(0,T),{...p,parent:m.id},...i.slice(T)]}let c=r.before===null?void 0:i.find(m=>m.id===r.before&&m.parent===void 0);if(r.before!==null&&!c)throw new Error("Groups changed; refresh before moving");let u=c?i.indexOf(c):i.length;return[...i.slice(0,u),p,...a.slice(1),...i.slice(u)]}function Vd(e,t,r,n){let s=Io(e),a=s.find(u=>u.id===t);if(!a)return null;let i=s.filter(u=>u.parent===a.parent),l=i.indexOf(a),p=r==="before"?n?0:l-1:n?i.length-1:l+1;if(p===l||p<0||p>=i.length)return null;let c=i.filter(u=>u.id!==t);return{parent:a.parent??null,before:c[p]?.id??null}}function nt(e,t){let r=J(t??"");if(r)return e.find(n=>J(n.name)===r||(n.aliases??[]).some(s=>J(s)===r))}function Po(e,t){return nt(t,e)?.name}function Bd(e,t){let r=J(e??"");return r?nt(t,e)?.color??jd(r):ge("primary-blue")}function Lo(e){return Ts(e.map(t=>t.color))}function Es(e){let t={};for(let r of e){let n=J(r??"");n&&(t[n]=(t[n]??0)+1)}return t}function Hd(e,t){return new Set(Ss(e,t).flatMap(r=>[r.name,...r.aliases??[]]).map(J))}function Ge(e,t=""){return typeof e=="string"?e:t}function fn(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function gn(e){let t=Ge(e).trim();return/^([01]\d|2[0-3]):[0-5]\d$/.test(t)?t:void 0}function Wd(e){let t=Ge(e).trim().toLowerCase();return/^#[0-9a-f]{6}$/.test(t)?t:void 0}var Xm=["website","email","location","phone","sms","date","datetime","time","duration","app","subscription"],Av=Object.fromEntries(Xm.map(e=>[e,{destination:"ask",recognize:!0}]));var Zm=new Set(["javascript","vbscript","data","file","blob","about","chrome","chrome-extension","devtools","view-source",Mt]);function Jm(e){return/^([a-z][a-z\d+.-]*):/i.exec(e)?.[1].toLowerCase()??""}function As(e){if(typeof e!="string"||e.length>16384||/[\u0000-\u0020\u007f]/.test(e))return null;let t=Jm(e);if(!t||Zm.has(t)||t.startsWith(`${Mt}-`))return null;try{let n=new URL(e);if(["http","https"].includes(t)&&(!n.hostname||n.username||n.password))return null}catch{return null}return{category:["http","https"].includes(t)?"website":t==="mailto"?"email":["geo","maps"].includes(t)?"location":["tel","callto"].includes(t)?"phone":["sms","smsto"].includes(t)?"sms":["webcal","webcals"].includes(t)?"subscription":"app",value:e}}var Qm=16384,ef=/^[A-Za-z0-9][A-Za-z0-9_-]*$/;function tf(e){if(!e||e.length>Qm||!/^[A-Za-z0-9_-]+$/.test(e))return null;try{let t=e.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-e.length%4)%4),r=atob(t),n=Uint8Array.from(r,a=>a.charCodeAt(0)),s=JSON.parse(new TextDecoder().decode(n));return s.v!==1||!s.state||typeof s.state!="object"||Array.isArray(s.state)?null:s.state}catch{return null}}function of(e){try{let t=new URL(e);if(t.protocol!==`${rd}:`||t.hostname!==nd)return null;let r=t.searchParams.get("realm")??"",n=ur(t.searchParams.get("file"));if(n)return r?{kind:"file",relPath:n,realm:r}:{kind:"file",relPath:n};if(r)return{kind:"realm",realm:r};let s=t.searchParams.get("plugin")??"";if(!ef.test(s))return null;let a=tf(t.searchParams.get("state")??""),i=t.searchParams.get("surface");if(i&&!["main_workspace","left_sidebar","right_sidebar","footer"].includes(i))return null;let l=t.searchParams.get("instance");return l&&l.length>512?null:a?{kind:"plugin",pluginId:s,state:a,...i?{surface:i}:{},...l?{instanceId:l}:{}}:null}catch{return null}}function Gt(e){let t=of(e);return t?.kind==="file"?t.relPath:null}function qd(e){return As(e)!==null}function ro(e){return`${e}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`}var Ds=["auto","white","black"],yr=40,Mo=40;var Yd=["completed","canceled"],hn="statuses",wr=[{id:"open",labelKey:"todo.status.todo",color:ge("gray"),done:!1,cls:"todo-st-open",locked:!0},{id:"completed",labelKey:"todo.status.completed",color:ge("green"),done:!0,cls:"todo-st-completed",locked:!0},{id:"inprogress",labelKey:"todo.status.inProgress",color:ge("primary-blue"),done:!1,cls:"todo-st-inprogress",locked:!1},{id:"waiting",labelKey:"todo.status.waiting",color:ge("yellow"),done:!1,cls:"todo-st-waiting",locked:!1},{id:"onhold",labelKey:"todo.status.onHold",color:ge("orange"),done:!1,cls:"todo-st-onhold",locked:!1},{id:"delegated",labelKey:"todo.status.delegated",color:ge("mint"),done:!1,cls:"todo-st-delegated",locked:!1},{id:"deferred",labelKey:"todo.status.deferred",color:ge("violet"),done:!1,cls:"todo-st-deferred",locked:!1},{id:"canceled",labelKey:"todo.status.canceled",color:ge("red"),done:!0,cls:"todo-st-canceled",locked:!1}],bn=ge("teal"),Cs=wr,_o=wr.map(e=>e.id),no=wr.filter(e=>!e.locked).map(e=>e.id),rf=wr.filter(e=>e.done).map(e=>e.id),Oo=new Map(wr.map(e=>[e.id,e])),Is=new Set(no);function at(e){return typeof e=="string"&&/^custom-[a-z0-9]{1,32}$/.test(e)}function Ns(){return`custom-${crypto.randomUUID().replace(/-/g,"").slice(0,12)}`}function yn(e){if(!Array.isArray(e))return[];let t=new Set,r=[];for(let n of e){if(!n||typeof n!="object")continue;let s=n,a=typeof s.label=="string"?s.label.replace(/[\u0000-\u001f]/g," ").trim().slice(0,Mo):"";if(!(!at(s.id)||t.has(s.id)||!a)&&(t.add(s.id),r.push({id:s.id,label:a,done:s.done===!0}),r.length>=yr))break}return r}function Ps(e,t){return Oo.has(e)?t.done?.[e]??Oo.get(e).done:t.custom.some(r=>r.id===e&&r.done)}function vr(e){if(typeof e=="string")return _o.includes(e)||at(e)?e:void 0}function ke(e){return e.status??(e.completed?"completed":"open")}function Xd(e,t){return e===null||e==="open"?{completed:!1,status:void 0}:{completed:Ps(e,t),status:e}}var wt="todo.tasks",Rt="todo.task_tags",ao="todo.task_links",so="todo.task_attachments",Go="todo.focus_sessions",st="todo.status_history";async function wn(e,t,r={},n){let s=[],a=r.cursor;do{n?.();let i=await e.data.dataset(t).query(r.select?{select:r.select,where:r.where,limit:1e3,cursor:a}:{where:r.where,limit:1e3,cursor:a});n?.(),s.push(...i.rows),a=i.cursor}while(a);return s}var nf=200;function Zd(e,t=wt){let r=e?.keys;if(!Array.isArray(r)||!r.length||r.length>nf)return null;let n=t===wt?"id":"taskId",s=[];for(let a of r){let i=a?.[n];if(typeof i!="string"||!i)return null;s.push(i)}return s}var io=["normal","low","medium","high"];function vn(e){return typeof e=="string"&&io.includes(e)}function Jd(e){return/^([01]\d|2[0-3]):[0-5]\d$/.test(e)}function se(e=new Date){let t=String(e.getMonth()+1).padStart(2,"0"),r=String(e.getDate()).padStart(2,"0");return`${e.getFullYear()}-${t}-${r}`}function lo(e){let[t,r,n]=e.split("-").map(a=>parseInt(a,10));if(!t||!r||!n)return null;let s=new Date(t,r-1,n);return s.setHours(0,0,0,0),s}function it(e,t){let r=lo(e);return r?(r.setDate(r.getDate()+t),se(r)):e}var af=/^\d{4}-\d{2}-\d{2}$/;function sf(e,t){let r=lo(e),n=lo(t);return r&&n?Math.round((n.getTime()-r.getTime())/864e5):0}function Re(e){let t=e.dueDate?.slice(0,10),r=e.endDate?.slice(0,10);return t&&r&&af.test(r)&&r>t?r:void 0}function co(e){let t=Re(e),{startTime:r}=e,n=r&&e.endTime&&(t||e.endTime>r)?e.endTime:void 0;return{...e,endDate:t,endTime:n}}function xn(e,t){let r=Re(e);if(!r||t.endDate!==e.endDate)return t;let n=e.dueDate.slice(0,10),s=t.dueDate?.slice(0,10);return s?s===n?t:{...t,endDate:it(r,sf(n,s))}:{...t,endDate:void 0}}function zt(e){return Re(e)??e.dueDate?.slice(0,10)??""}function Tn(e,t,r=!0){if(!e.dueDate)return"";let n=Re(e);if(!n){let i=e.startTime?`${e.startTime}${e.endTime?`\u2013${e.endTime}`:""}`:"";return[r?t(e.dueDate.slice(0,10)):"",i].filter(Boolean).join(" ")}let s=[r?t(e.dueDate.slice(0,10)):"",e.startTime??""].filter(Boolean).join(" "),a=[t(n),e.endTime??""].filter(Boolean).join(" ");return s?`${s} \u2192 ${a}`:`\u2192 ${a}`}function Qd(e){return e===!0}function df(e){return vn(e)?e:"normal"}function kn(e){if(typeof e=="number"&&Number.isFinite(e)&&e>=0)return Math.round(e)}function lf(e){return Array.isArray(e)?e.filter(t=>fn(t)).map(t=>({startedAt:Ge(t.startedAt),endedAt:Ge(t.endedAt),activeMinutes:kn(t.activeMinutes)??0,pauseMinutes:kn(t.pauseMinutes)??0})).filter(t=>t.startedAt&&t.endedAt):[]}function Ls(e){return Array.isArray(e)?e.filter(t=>fn(t)).map(t=>({from:vr(t.from),to:vr(t.to),changedAt:Ge(t.changedAt)})).filter(t=>!!t.from&&!!t.to&&!!t.changedAt&&t.from!==t.to):[]}function cf(e){if(typeof e!="string")return;let t=e.trim();return/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/.test(t)?t:void 0}function Os(e){if(typeof e!="string")return;let t=e.trim();if(t)return Gt(t)||qd(t)?t:void 0}function uf(e){let t=Array.isArray(e)?e:[],r=[...new Set(t.map(n=>Os(n)).filter(n=>!!n))];return r.length?r:void 0}function pf(e){if(!Array.isArray(e))return;let t=[...new Set(e.map(r=>eo(r)).filter(r=>!!r))];return t.length?t:void 0}function mf(e){if(!fn(e))return;let t=Ge(e.name).trim();if(!t)return;let r=Number(e.lng),n=Number(e.lat);return Number.isFinite(r)&&Number.isFinite(n)&&Math.abs(r)<=180&&Math.abs(n)<=90?{name:t,lng:r,lat:n}:{name:t}}function Sn(e){let t=e,r=new Date().toISOString(),n=Ge(t.id,ro("todo")),s=Ge(t.createdAt,r),a=lf(t.history),i=Ls(t.statusHistory),l=vr(at(t.customStatus)?t.customStatus:t.status);return co({id:n,title:Ge(t.title).trim(),completed:Qd(t.completed)||l==="completed"||l==="canceled",priority:df(t.priority),dueDate:Ge(t.dueDate),endDate:Ge(t.endDate)||void 0,reminderOffsets:Array.isArray(t.reminderOffsets)?t.reminderOffsets:void 0,reminderTime:gn(t.reminderTime),startTime:gn(t.startTime),endTime:gn(t.endTime),color:Wd(t.color),note:Ge(t.note),tags:Array.isArray(t.tags)?t.tags.filter(p=>typeof p=="string"&&!!p.trim()).map(p=>p.trim()):[],estimatedMinutes:kn(t.estimatedMinutes),actualMinutes:kn(t.actualMinutes),history:a.length?a:void 0,statusHistory:i.length?i:void 0,status:l,filePath:eo(t.filePath),group:Ge(t.group).trim()||void 0,flagged:Qd(t.flagged)||void 0,urls:uf(t.urls),attachments:pf(t.attachments),location:mf(t.location),remindAt:cf(t.remindAt),reminderFiredAt:Ge(t.reminderFiredAt)||void 0,createdAt:s,updatedAt:Ge(t.updatedAt,s)})}function Ft(e,t,r){let n=(c,u=!1)=>{let m=new Map;for(let h of c){let b=m.get(h.taskId);b?b.push(h):m.set(h.taskId,[h])}if(u)for(let h of m.values())h.sort((b,v)=>Number(b.position)-Number(v.position));return m},s=n(t.tags),a=n(t.links,!0),i=n(t.attachments,!0),l=n(t.sessions,!0),p=n(t.statusHistory,!0);return e.map(c=>Sn({...c,tags:(s.get(c.id)??[]).map(u=>u.tag),urls:(a.get(c.id)??[]).map(u=>u.url),attachments:(i.get(c.id)??[]).map(u=>u.path),history:l.get(c.id)??[],statusHistory:p.get(c.id)??[]})).map(c=>({...c,group:Po(c.group,r)??c.group})).filter(c=>c.title)}var xr=[wt,Rt,ao,so],ff=[...xr,Go,st],En=xr;function gf(e,t){let r=ye(),n=!0,s=!1,a=()=>{s||(s=!0,queueMicrotask(()=>{s=!1,n&&t()}))},i=e.map(c=>r.api.data.dataset(c).subscribe(a)),l=()=>{n=!1,i.forEach(c=>c())},p=r.onDispose(l);return()=>{p(),l()}}function $t(e){return gf(En,e)}function ol(e){let t=xr.map(r=>g.data.dataset(r).subscribe(e));return()=>t.forEach(r=>r())}function Ms(e,t,r=ye(),n){return wn(r.api,e,{where:t,cursor:n},r.assertActive)}var hf=e=>!!e&&typeof e=="object"&&"code"in e&&e.code==="limit-exceeded";async function bf(e,t){let r=e.map(()=>[]),n=e.map((s,a)=>({...s,index:a,cursor:void 0}));for(;n.length;){t.assertActive();let s=n.map(i=>({operation:"query",dataset:i.dataset,query:{where:i.where,limit:1e3,cursor:i.cursor}})),a;try{a=(await t.api.data.snapshot(s)).values}catch(i){if(!hf(i))throw i;(await Promise.allSettled(n.map(p=>Ms(p.dataset,p.where,t,p.cursor)))).forEach((p,c)=>{if(p.status==="rejected")throw p.reason;r[n[c].index].push(...p.value)});break}t.assertActive(),n=n.flatMap((i,l)=>{r[i.index].push(...a[l].rows);let p=a[l].cursor;return p?[{...i,cursor:p}]:[]})}return r}async function _s(e,t,r){let n=r?typeof r=="string"?r:{in:r}:void 0,s=n===void 0?void 0:{taskId:n},a=[ao,so,...t?[Go,st]:[]],[i,l,p,c,u=[],m=[]]=await bf([{dataset:wt,where:n===void 0?void 0:{id:n}},{dataset:Rt,where:s},...a.map(h=>({dataset:h,where:s}))],e);return e.assertActive(),{tasks:i,relations:{tags:l,links:p,attachments:c,sessions:u,statusHistory:m}}}async function yf(e,t,r){let{tasks:n,relations:s}=await _s(e,t,r);return Ft(n,s,Ye(e.api.getState().groups))}var el=new WeakMap;function Tr(e,t,r,n,s){try{e.assertActive()}catch(p){return Promise.reject(p)}let a=el.get(e);a||(a=new Map,el.set(e,a));let i=a.get(t);if(!i){i={revision:0,pending:new Map};let p=i,c=r.map(u=>e.api.data.dataset(u).subscribe(()=>{p.revision++}));e.onDispose(()=>{c.forEach(u=>u()),a.clear()}),a.set(t,i)}let l=i.pending.get(n);return l||(l=(async()=>{for(await Promise.resolve();;){e.assertActive();let p=i.revision,c=await s();if(e.assertActive(),p===i.revision)return c}})().finally(()=>{i.pending.delete(n)}),i.pending.set(n,l)),l}function rl(e,t){let r=ye();return Tr(r,e?"full":"calendar",e?ff:xr,t??"",()=>yf(r,e,t))}var tl=new WeakMap,wf=0;function vf(e,t){let r=tl.get(e);r||(r=new Map,tl.set(e,r));let n=r.get(t);if(!n){let i={users:0,key:String(++wf),scope:{...e,assertActive:()=>{if(e.assertActive(),!i.users)throw new Error("To-Do selection disposed")}}};n=i,r.set(t,n)}n.users++;let s=n,a=!0;return{reader:n,release:()=>{a&&(a=!1,s.users--,s.users||r.delete(t))}}}function xf(e,t,r){return Tr(e,"statusHistory",[st],r.key,async()=>{let n=await Ms(st,{taskId:t},r.scope);return n.sort((s,a)=>Number(s.position)-Number(a.position)),Ls(n)})}function nl(e){let t=ye(),[r,n]=o.useState(null);return o.useEffect(()=>{let{reader:s,release:a}=vf(t,e),i=0,l=!1,p=()=>{let h=++i;xf(t,e,s).then(b=>{!l&&h===i&&n({scope:t,id:e,history:b})}).catch(()=>{})},c=t.api.data.dataset(st).subscribe(h=>{(!h.keys||h.keys.some(b=>b.taskId===e))&&p()}),u=()=>{l=!0,c(),a()},m=t.onDispose(u);return p(),()=>{m(),u()}},[e,t]),r?.id===e&&r.scope===t?r.history:[]}function Gs(){return rl(!0)}async function Ve(e){return e?(await rl(!0,e))[0]??null:null}function al(e,t,r,n){let s=ye();return Tr(s,"calendarPage",xr,JSON.stringify([e,t,r,n]),async()=>{s.assertActive();let a=await s.api.data.dataset(wt).query({where:{and:[{dueDate:{neq:""}},{dueDate:{lt:`${t}\uFFFF`}},{or:[{dueDate:{gte:e}},{endDate:{gte:e}}]}]},orderBy:[{field:"dueDate",direction:"asc"},{field:"id",direction:"asc"}],limit:r,cursor:n});s.assertActive();let i=async m=>{let h=[];for(let b=0;b<a.rows.length;b+=100)h.push(...await Ms(m,{taskId:{in:a.rows.slice(b,b+100).map(v=>String(v.id))}},s));return h},l=await Promise.allSettled([i(Rt),i(ao),i(so)]),[p,c,u]=l.map(m=>{if(m.status==="rejected")throw m.reason;return m.value});return s.assertActive(),{todos:Ft(a.rows,{tags:p,links:c,attachments:u,sessions:[],statusHistory:[]},Ye(s.api.getState().groups)),...a.cursor?{cursor:a.cursor}:{}}})}async function Ut(e){try{return await g.backend.call("records.append",{record:e})}catch{return!1}}async function Rs(e,t,r,n,s=!1){try{let a=await g.backend.call("records.update",{id:e,record:t,expectedUpdatedAt:r,documentRevision:n,...s?{exactStatusHistory:s}:{}});return a.ok&&n&&a.documentRevision&&Object.assign(n,a.documentRevision),a.ok?a:null}catch{return null}}async function zs(e,t,r,n,s=!1){let a=await Rs(e,t,r,n,s);return a?a.record??t:null}async function Fs(e,t,r,n){return await zs(e,t,r,n)!==null}function $s(e,t,r){return zs(e,t,r)}async function kr(e,t){return await zs(e,t,void 0,void 0,!0)!==null}async function Kt(e){try{return await g.backend.call("records.delete",{id:e})}catch{return!1}}function Sr(e){let t=[],r=e.replace(/#(\S+)/g,(n,s)=>(t.push(s.toLowerCase())," ")).replace(/\s+/g," ").trim().toLowerCase();return{tags:t,text:r}}function Us(e){let t=Sr(e);return!t.tags.length&&!t.text?()=>!0:(r,...n)=>{for(let s of t.tags)if(!r.some(a=>a.toLowerCase().startsWith(s)))return!1;return!t.text||n.some(s=>s.toLowerCase().includes(t.text))}}var sl=new WeakMap;function Tf(e){let t=sl.get(e);if(!t){let r=e.title.toLowerCase(),n=e.note.toLowerCase();t={tags:(e.tags??[]).map(s=>s.toLowerCase()),withGroup:[r,n,(e.group??"").toLowerCase()],withoutGroup:[r,n]},sl.set(e,t)}return t}function il(e,t=!0){let r=Sr(e);return!r.tags.length&&!r.text?()=>!0:n=>{let s=Tf(n);for(let a of r.tags)if(!s.tags.some(i=>i.startsWith(a)))return!1;return!r.text||(t?s.withGroup:s.withoutGroup).some(a=>a.includes(r.text))}}var Ks=100;function jt(e,t,r,n,s){return wn(e,t,{select:r,where:n},s)}var kf={tags:[],links:[],attachments:[],sessions:[],statusHistory:[]};async function dl(e,t,r){let[n,s]=await Promise.all([jt(e,wt,t,r.where,r.assertActive),r.withTags?jt(e,Rt,["taskId","tag"],void 0,r.assertActive):[]]);return Ft(n,{...kf,tags:s},r.groups)}async function ll(e,t,r){let n=[...new Set(t)],s=new Map;for(let a=0;a<n.length;a+=Ks){let i=n.slice(a,a+Ks),l={taskId:{in:i}},[p,c,u,m,h,b]=await Promise.all([jt(e,wt,void 0,{id:{in:i}},r.assertActive),jt(e,Rt,void 0,l,r.assertActive),jt(e,ao,void 0,l,r.assertActive),jt(e,so,void 0,l,r.assertActive),jt(e,Go,void 0,l,r.assertActive),jt(e,st,void 0,l,r.assertActive)]);for(let v of Ft(p,{tags:c,links:u,attachments:m,sessions:h,statusHistory:b},r.groups))s.set(v.id,v)}return n.flatMap(a=>s.get(a)??[])}var cl=Ks;function Ae(e=[]){return e.map(t=>Po(t.name,e)??t.name)}var ul=()=>[];function pl(e){ul=e}var ml=()=>[],fl=0,Er=null;function gl(e){ml=e,Ar()}function Ar(){Er=null,fl++}function hl(){return fl}function vt(e){if(!Er){Er=new Map;let r=ml();for(let n of r){if(n.parent||!r.some(a=>a.parent===n.id))continue;let s=Hd(r,n);for(let a of[n.name,...n.aliases??[]])Er.set(J(a),s)}}let t=J(e);return Er.get(t)??new Set([t])}function An(e,t){return nt(t,e)?.parent!==void 0}function js(e,t){let r=nt(t,e)?.parent;return r?t.find(n=>n.id===r)?.name:void 0}function Dn(e,t){let r=js(e,t);return r?`${r} \xB7 ${e}`:e}function De(e,t){return Bd(e,nt(t,e)?t:ul())}async function bl(e,t,r,n){let s=new Map,a=e.data.dataset(st);for(let i=0;i<t.length;i+=20){let l=t.slice(i,i+20),p=new Map;for(;l.length;){r();let c=await a.aggregate({where:{taskId:{in:l},or:["completed","canceled"].map(m=>({to:m,from:{in:n().filter(h=>h!==m)}})),...p.size?{and:[{or:l.map(m=>({taskId:m,position:{lt:p.get(m)}}))}]}:{}},groupBy:["taskId"],metrics:{position:{operation:"max",field:"position"}}});if(r(),!c.length)break;let u=await a.query({select:["taskId","changedAt"],where:{or:c.map(m=>({taskId:m.taskId,position:m.position}))},limit:20});r(),l=[];for(let m of u.rows){let h=String(m.taskId);if(typeof m.changedAt=="string"&&m.changedAt)s.set(h,{changedAt:m.changedAt});else{let b=c.find(v=>v.taskId===h)?.position;if(typeof b!="number"||!Number.isInteger(b))throw new Error("Invalid completion position");p.set(h,b),l.push(h)}}}}return s}function Cn(e){return"historyLoaded"in e&&e.historyLoaded===!1}var yl={"auto.006b85a57ddf":"No matching todos","auto.01e635f27ec2":"Desc","auto.0379f3c75faa":"To-Do: Edit a task","auto.047d10fd5b0e":"Todo options","auto.090ec5f560fc":"Tasks","auto.0b2982c66cec":"Task tags","auto.112f17ac556e":"To-Do: List tasks","auto.13816aca9c25":"Complete {{p0}}","auto.184c39d1837f":"New todo title","auto.25097a85052b":"Open To-Do page","auto.2fb86192bd77":"To-Do: Complete a task","auto.303631ca5c86":"Searches your todo titles, notes and tags.","auto.3218ad8a4865":"Task links","auto.33ce417454bf":"Loading\u2026","auto.34656b383dd3":"To-Do: List groups","auto.34d1bc4daccf":"To-Do: Add a task","auto.3fc72a0701ff":"To-Do: Complete a task (done)","auto.496cd6a42238":"To-Do: Search tasks","auto.4fee0a06b6e4":"Asc","auto.5301648dcf6b":"Edit","auto.584186da6898":"Task attachments","auto.63e08dc2a4e3":"Sort todos by","auto.664764d2200b":"To-Do: Set task status","auto.67300d0fed7c":"Clear search","auto.6bf5da9c080b":"Options","auto.70ceb3f38ee9":"Status history","auto.77dfd2135f4d":"Cancel","auto.798b29fa6c05":"To-Do: Delete a task","auto.7be377261c61":"Search todos\u2026 (#tag)","auto.886cbff9d9df":"Priority","auto.88d8206d586a":"Start time","auto.a93c9cdad41c":"Nothing here \u2014 all clear.","auto.b5868978587a":"Loading todos","auto.bae7d5be7082":"Status","auto.c274dabfd0fe":"New todo","auto.c509ffcf5b5c":"Todo files","auto.c5e8306a511f":"Todo title","auto.c7f73bb54d92":"Settings","auto.cd7800da7f4f":"End time","auto.cec28cbe4204":"No todos","auto.cf3d0c76d559":"To-Do: Reopen a task","auto.d2f76731e1e1":"Comfortable view","auto.e0345e9d3092":"Search todos","auto.e3719eae891e":"Compact view","auto.edbe7ad07b4a":"Open To-Do","auto.f6fdbe48dc54":"Delete","auto.f783bdbe8fa8":"Focus sessions","auto.f93fb4b1ab19":"Clear the calendar date filter","auto.fb3a16f382f8":"Copy Valley link","auto.fdebf6672120":"Todo","guard.preset.ask-for-writes":"Ask for writes","guard.preset.blocked":"Blocked","guard.preset.read-only":"Read-only","guard.preset.recommended":"Recommended","manifest.description":"Structured task manager with smart lists, multi-group filters, statuses, swipe actions, attachment-linked panels, and timestamped activity.","manifest.name":"To-Do","markdown.examples.allTasks":"All tasks","markdown.examples.completedTasks":"Completed tasks","markdown.examples.dayTasks":"Tasks due today","markdown.examples.filtered":"Filtered results","markdown.examples.openTasks":"Open tasks","markdown.examples.overdueTasks":"Overdue tasks","markdown.examples.weekTasks":"Tasks due this week","plugin.todo.notification.reminder":"Todo reminder","plugin.todo.notification.reminderDesc":"Announces a dated todo at its reminder time, including with every window closed.","todo.action.edit":"Edit","todo.action.openAttachment":"Attachment","todo.action.openInTodo":"Open in To-Do","todo.action.openLink":"Link","todo.action.openNote":"Open note","todo.action.showOnMap":"Show on map","todo.activity":"Activity","todo.addAttachment":"Add attachment","todo.attachmentTasks.noFile":"Open an attachment to see its to-dos","todo.attachmentTasks.none":"No to-dos for this attachment","todo.attachmentTasks.title":"To-Do","todo.attachments":"Attachments","todo.breakdown.daily":"Daily","todo.breakdown.monthly":"Monthly","todo.breakdown.noDate":"No date","todo.breakdown.weekLabel":"Week {{count}} \xB7 {{p0}}","todo.breakdown.weekly":"Weekly","todo.chip.all":"All","todo.chip.noGroup":"No group","todo.command.editFields":"To-Do: Edit task fields","todo.command.get":"To-Do: Get task","todo.command.openTask":"To-Do: Open task","todo.completed.hide":"Hide completed","todo.completed.show":"Show completed","todo.completed.showAll":"Show all","todo.delete.message":"will be permanently deleted.","todo.delete.title":"Delete todo?","todo.details":"Details","todo.due.overdue":"Overdue","todo.due.today":"Today","todo.due.tomorrow":"Tomorrow","todo.due.yesterday":"Yesterday","todo.edit.done":"Done","todo.edit.group":"Group","todo.edit.notes":"Notes","todo.edit.schedule":"Schedule","todo.edit.tags":"Tags","todo.edit.title":"Edit todo","todo.error.saveDraft":"Could not save the task. Your draft is preserved; edit it to retry.","todo.fab.newTodo":"New todo","todo.fab.newTodoIn":"New todo in\u2026","todo.fewerFiles":"Show less","todo.field.actualMinutes":"Tracked minutes","todo.field.attachments":"Attachments","todo.field.color":"Color","todo.field.completed":"Completed","todo.field.createdAt":"Created","todo.field.dueDate":"Due date","todo.field.endDate":"End date","todo.field.endTime":"End time","todo.field.estimatedMinutes":"Estimated minutes","todo.field.filePath":"Linked file","todo.field.flagged":"Flagged","todo.field.group":"Group","todo.field.history":"Time history","todo.field.id":"Task ID","todo.field.location":"Location","todo.field.note":"Notes","todo.field.priority":"Priority","todo.field.remindAt":"Reminder","todo.field.reminderFiredAt":"Reminder delivered","todo.field.startTime":"Start time","todo.field.status":"Status","todo.field.statusHistory":"Status history","todo.field.tags":"Tags","todo.field.title":"Title","todo.field.updatedAt":"Updated","todo.field.urls":"Links","todo.fileKind.audio":"Audio","todo.fileKind.code":"Source File","todo.fileKind.csv":"Spreadsheet","todo.fileKind.file":"File","todo.fileKind.generic":"{{p0}} File","todo.fileKind.image":"Image","todo.fileKind.json":"JSON File","todo.fileKind.model3d":"3D Model","todo.fileKind.pdf":"PDF Document","todo.fileKind.powerpoint":"Presentation","todo.fileKind.text":"Text Document","todo.fileKind.video":"Video","todo.fileKind.word":"Word Document","todo.filters":"Filters","todo.filters.completed":"Completed","todo.filters.sort":"Sort by","todo.filters.statusAndCompleted":"Status and completed","todo.filters.statuses":"Statuses","todo.flag":"Flag","todo.flagged":"Flagged","todo.group.add":"Add","todo.group.cancel":"Cancel","todo.group.deselectAll":"Deselect all","todo.group.manage":"Manage groups","todo.group.selectAll":"Select all","todo.linkedFile":"Linked file","todo.location":"Location","todo.locationPlaceholder":"Search for a place\u2026","todo.menu.moveGroup":"Move to group","todo.menu.reschedule":"Reschedule","todo.moreFiles":"+{{p0}} more","todo.newTodoIn":"New todo in {{p0}}","todo.openInCalendar":"Show {{p0}} in the calendar","todo.openLocation":"Show on map","todo.openLocationOf":"Show {{p0}} on the map","todo.priority.high":"High","todo.priority.highMeta":"High priority","todo.priority.low":"Low","todo.priority.lowMeta":"Low priority","todo.priority.medium":"Medium","todo.priority.mediumMeta":"Medium priority","todo.priority.none":"None","todo.priority.noneMeta":"No priority","todo.reminderSet":"Reminder set","todo.removeAttachment":"Remove attachment","todo.removeAttachmentOf":"Remove {{p0}}","todo.removeLocation":"Remove location","todo.removeUrl":"Remove link","todo.removeUrlOf":"Remove link {{p0}}","todo.section.someday":"Someday","todo.section.upcoming":"Upcoming","todo.settings.dateBreakdown":"Date breakdown","todo.settings.dateBreakdownDesc":"Organize the narrow To-Do panels by month, calendar week, or day.","todo.settings.display":"Display","todo.settings.smartListReorder":"Reorder smart list","todo.settings.smartLists":"Smart lists","todo.settings.smartListsDesc":"Drag to reorder, pick a color, and switch off lists you do not use.","todo.settings.statusAdd":"Add status","todo.settings.statusColor":"Color of {{p0}}","todo.settings.statusLocked":"Locked status","todo.settings.statusReorder":"Reorder status","todo.settings.statusShow":"Show {{p0}}","todo.settings.statuses":"Statuses","todo.settings.statusesDesc":"To do and Completed are always available. Drag the others to reorder them, or switch them off.","todo.sort.created":"Created","todo.sort.due":"Due","todo.sort.name":"Name","todo.sort.priority":"Priority","todo.sort.updated":"Updated","todo.status.canceled":"Canceled","todo.status.completed":"Completed","todo.status.deferred":"Deferred","todo.status.delegated":"Delegated","todo.status.inProgress":"In Progress","todo.status.onHold":"On Hold","todo.status.todo":"To do","todo.status.waiting":"Waiting","todo.swipe.date":"Date & Time","todo.swipe.delete":"Delete","todo.swipe.flag":"Flag","todo.swipe.thisWeekend":"This weekend","todo.swipe.tomorrow":"Tomorrow","todo.swipe.unflag":"Unflag","todo.undo.add":"Add todo \u201C{{title}}\u201D","todo.undo.delete":"Delete todo \u201C{{title}}\u201D","todo.undo.edit":"Edit todo \u201C{{title}}\u201D","todo.url":"URL","todo.urlPlaceholder":"https://\u2026","todo.view.all":"All","todo.view.completed":"Completed","todo.view.flagged":"Flagged","todo.view.groups":"Groups","todo.view.myLists":"Groups","todo.view.expandGroup":"Show the subgroups of {{p0}}","todo.view.collapseGroup":"Hide the subgroups of {{p0}}","todo.view.expandAllGroups":"Expand all groups","todo.view.collapseAllGroups":"Collapse all groups","todo.view.scheduled":"Scheduled","todo.view.selectedGroups":"{{count}} groups","todo.view.today":"Today","todo.compose.addTags":"Add tags","todo.compose.addDate":"Add date","todo.compose.time":"Time","todo.compose.removeTag":"Remove tag {{tag}}","workflow.delivery.title":"Workflow event unavailable","workflow.delivery.message":"Your changes were saved and can be undone. A workflow trigger could not be delivered, so automatic actions may not have run.","workflow.delivery.close":"Close","reminders.title":"Reminders","reminders.default":"Plugin default","reminders.off":"Off","reminders.custom":"Custom","reminders.time":"Reminder time","notification.open":"Open","notification.complete":"Mark complete","notification.snooze":"Snooze","notification.minutes":"{{count}} minutes","notification.reminder":"Event reminder","bookmark.view":"Tasks and filters","bookmark.item":"Selected item","auto.20202e09f4e0":"Task completed. Uses committed owner data and authenticated causation.","auto.3bf3805df678":"Attachment task presentation","auto.411ea6e526e9":"Smart lists","auto.41574d6657d9":"Reminder offsets in minutes","auto.4a1a01bd2416":"Task sort","auto.4bed336194a9":"Output","auto.4ce8cd62cc16":"Sidebar task presentation","auto.4cef5a0909e0":"Status filter","auto.50b8668b08e8":"Collapsed task groups","auto.5181762f1182":"Update task. Uses committed owner data and authenticated causation.","auto.5faa59d4bc37":"Result","auto.61b1d6d25f39":"Create task. Uses committed owner data and authenticated causation.","auto.6cc253809c2c":"List tasks","auto.765923ca8842":"Scheduled date grouping","auto.786f4e1893c2":"Delete a local task only if its reviewed modification timestamp still matches. Reuses the owning backend and its reviewed revision checks.","auto.7d5a8fd14322":"Owner-managed runtime state; change it through the owning domain operation.","auto.868f6060f001":"Task updated. Uses committed owner data and authenticated causation.","auto.8db340a4c47c":"Task statuses","auto.922ab0bc03db":"Show completed tasks","auto.9df0e9dafd9b":"Get task","auto.a760f6b812c8":"Get task. Uses committed owner data and authenticated causation.","auto.af20ec58720a":"Complete task","auto.afa852bced4d":"Selected task view","auto.b568d47f2e24":"Input","auto.bb5c306dd985":"Task created. Uses committed owner data and authenticated causation.","auto.cb5e5cd36c6e":"Task search text","auto.de64ae0d4886":"Update task","auto.f0050e6494ed":"List tasks. Uses committed owner data and authenticated causation.","auto.f1f1450ff80a":"Create task","auto.f3f8f99f026e":"Delete a local task only if its reviewed modification timestamp still matches","auto.f73559510ee1":"Complete task. Uses committed owner data and authenticated causation.","todo.table.title":"Title","todo.table.status":"Status","todo.table.priority":"Priority","todo.table.due":"Due","todo.table.group":"Group","todo.table.tags":"Tags","todo.table.note":"Notes","todo.table.location":"Location","todo.table.taskCount":"{{count}} tasks","todo.table.oneTask":"1 task","todo.table.toggleColumns":"Toggle columns","todo.table.filterPlaceholder":"Filter tasks\u2026","todo.table.selectedCount":"{{count}} selected","todo.table.complete":"Complete","todo.table.deleteTitle":"Delete {{count}} tasks?","todo.table.deleteMessage":"The {{count}} selected tasks will be permanently deleted.","todo.table.rowsPerPage":"Rows per page","todo.table.page":"Page {{page}} of {{pages}}","todo.table.firstPage":"Go to first page","todo.table.previousPage":"Go to previous page","todo.table.nextPage":"Go to next page","todo.table.lastPage":"Go to last page","todo.table.empty":"No results.","todo.settings.section.lists":"Lists and statuses","todo.settings.section.groups":"Groups","todo.settings.smartListColor":"Color of {{p0}}","todo.settings.smartListShow":"Show {{p0}}","todo.settings.statusText":"Text color of {{p0}}","todo.settings.textAuto":"Auto","todo.settings.textWhite":"White","todo.settings.textBlack":"Black","todo.settings.colStatus":"Status","todo.settings.colColor":"Color","todo.settings.colText":"Text","todo.settings.colShow":"Show","reminders.defaultTitle":"Default reminder","reminders.defaultDesc":"Used for tasks with a time unless a task sets its own.","todo.filters.title":"Filter","todo.view.week":"This Week","todo.settings.colList":"List","todo.settings.statusStrike":"Strike through {{p0}}","todo.settings.colStrike":"Strikethrough","todo.table.reorderColumn":"Reorder {{p0}}","todo.filters.quickAll":"Show every status","todo.filters.quickOpen":"Show only unfinished statuses","todo.filters.quickDone":"Show only Completed and Canceled","todo.table.resizeColumn":"Resize {{p0}} (double-click to reset)","todo.table.newRow":"New task \u2014 type, or paste several lines","todo.table.completedCount":"{{count}} completed","todo.table.editTitle":"Edit title of {{p0}}","todo.table.editCell":"Edit {{p0}}","todo.compose.addPlace":"Add place","todo.settings.statusNew":"New status name","todo.settings.statusNewPlaceholder":"New status","todo.settings.statusName":"Status name","todo.settings.statusDone":"{{p0}} counts as done","todo.settings.statusDelete":"Delete {{p0}}","todo.settings.statusDeleteTitle":"Delete the status \u201C{{p0}}\u201D?","todo.settings.statusDeleteMoves":"{{count}} tasks in this status will move to {{p0}}.","todo.settings.statusDeleteUnused":"No task uses this status.","todo.settings.localGroups":"To-Do-only groups","todo.settings.localGroupsDesc":"Private to To-Do: create, rename, colour and reorder them here.","todo.settings.useSharedGroups":"Shared groups","todo.settings.useSharedGroupsDesc":"Groups that Calendar, Contacts and Workspace use too. A change here changes them everywhere.","todo.settings.useLocalGroups":"To-Do-only groups","todo.settings.useLocalGroupsDesc":"Groups that exist only in To-Do. No other plugin sees them.","todo.settings.localGroupName":"Name","todo.settings.localGroupColor":"Color of {{p0}}","todo.settings.localGroupDelete":"Delete {{p0}}","todo.settings.localGroupRemove":"Remove group","todo.settings.localGroupRemoveBlocked":"Still used by {{count}} tasks \u2014 move them to another group to delete it","todo.settings.localGroupNew":"New To-Do group","todo.settings.localGroupAdd":"Add","todo.settings.localGroupsSetting":"Individual To-Do groups","todo.settings.collapsedGroupsSetting":"Collapsed sidebar groups","todo.settings.groupOrderSetting":"Order of the sidebar groups","todo.settings.localGroupUsage":"{{count}} tasks use this group","todo.settings.localGroupNewColor":"Color of the new group","todo.settings.localGroupDuplicate":"A group with that name already exists.","todo.settings.localSubgroupAdd":"Add subgroup","todo.settings.localSubgroupAddTo":"Add subgroup to {{p0}}","todo.settings.localSubgroupNew":"New subgroup","todo.settings.localGroupRemoveSubgroups":"Still has subgroups \u2014 remove or move them first","todo.location.searching":"Searching\u2026","todo.location.noResults":"No places found. Press Enter to keep the text.","todo.location.failed":"Place search is unavailable. Press Enter to keep the text.","todo.sheet.notesPlaceholder":"Notes","todo.sheet.date":"Date","todo.sheet.place":"Place","todo.sheet.attachment":"Attachment","todo.sheet.link":"Link","todo.sheet.unlinkFile":"Unlink file","todo.file.searchAttachment":"Find a file to attach","todo.file.searchLinked":"Find the file this task belongs to","todo.file.noResults":"No matching files.","todo.settings.statusIcon":"Status icon","todo.settings.statusIconOf":"Icon of {{p0}}","todo.settings.statusIconHint":"Click the chosen icon again to go back to the status\u2019s own icon. Add SVG files to {{p0}}; the file name is the icon name.","todo.settings.statusesDescAll":"To do and Completed always come first, keep their own icons and cannot be deleted. Every status can be renamed and recoloured; the others can also get an icon, be marked done, reordered, switched off or deleted.","todo.settings.colIcon":"Icon","todo.settings.colDone":"Counts as done","todo.settings.statusRestore":"Restore {{count}} deleted built-in statuses","reminders.timeBefore":"Time before (hh:mm)","reminders.timeBeforeDesc":"How long before the task starts, for example 00:10 or 01:30.","reminders.timeInvalid":"Enter hours and minutes like 00:10 (minutes 00\u201359, at most 168:00).","todo.info.todayTodo":"Today to do","todo.info.todayCompleted":"Today completed","todo.info.weekTodo":"This week to do","todo.info.weekCompleted":"This week completed","todo.info.allTodo":"All to do","todo.info.allCompleted":"All completed","todo.task.tab":"Task","todo.task.empty":"Select a task in the table to see it here.","todo.task.mapCredit":"\xA9 OpenStreetMap contributors","todo.task.mapOf":"Map of {{p0}}","todo.task.zoomIn":"Zoom in","todo.task.zoomOut":"Zoom out","todo.schedule.end":"End","todo.schedule.sameDay":"Same day","todo.schedule.start":"Start"};var wl={"auto.006b85a57ddf":"Keine passenden Aufgaben","auto.01e635f27ec2":"Abst.","auto.0379f3c75faa":"To-Do: Eine Aufgabe bearbeiten","auto.047d10fd5b0e":"Todo-Optionen","auto.090ec5f560fc":"Aufgaben","auto.0b2982c66cec":"Aufgaben-Tags","auto.112f17ac556e":"To-Do: Aufgaben auflisten","auto.13816aca9c25":"Schlie\xDFe {{p0}} ab","auto.184c39d1837f":"Neuer Aufgabentitel","auto.25097a85052b":"To-Do-Seite \xF6ffnen","auto.2fb86192bd77":"To-Do: Erledige eine Aufgabe","auto.303631ca5c86":"Durchsucht deine Todo-Titel, Notizen und Tags.","auto.3218ad8a4865":"Aufgabenlinks","auto.33ce417454bf":"Laden\u2026","auto.34656b383dd3":"To-Do: Gruppen auflisten","auto.34d1bc4daccf":"To-Do: Eine Aufgabe hinzuf\xFCgen","auto.3fc72a0701ff":"To-Do: Eine Aufgabe abschlie\xDFen (erledigt)","auto.496cd6a42238":"To-Do: Aufgaben suchen","auto.4fee0a06b6e4":"Aufst.","auto.5301648dcf6b":"Bearbeiten","auto.584186da6898":"Aufgabenanh\xE4nge","auto.63e08dc2a4e3":"Sortieren Sie die Aufgaben nach","auto.664764d2200b":"To-Do: Aufgabenstatus festlegen","auto.67300d0fed7c":"Suche l\xF6schen","auto.6bf5da9c080b":"Optionen","auto.70ceb3f38ee9":"Statusverlauf","auto.77dfd2135f4d":"Abbrechen","auto.798b29fa6c05":"To-Do: Eine Aufgabe l\xF6schen","auto.7be377261c61":"Todos durchsuchen\u2026 (#tag)","auto.886cbff9d9df":"Priorit\xE4t","auto.88d8206d586a":"Startzeit","auto.a93c9cdad41c":"Hier ist nichts \u2013 alles klar.","auto.b5868978587a":"Aufgaben werden geladen","auto.bae7d5be7082":"Status","auto.c274dabfd0fe":"Neue Aufgaben","auto.c509ffcf5b5c":"Dateien der Aufgabe","auto.c5e8306a511f":"Todo-Titel","auto.c7f73bb54d92":"Einstellungen","auto.cd7800da7f4f":"Endzeit","auto.cec28cbe4204":"Keine Aufgaben","auto.cf3d0c76d559":"To-Do: Eine Aufgabe erneut \xF6ffnen","auto.d2f76731e1e1":"Komfortable Aussicht","auto.e0345e9d3092":"Nach Aufgaben suchen","auto.e3719eae891e":"Kompaktansicht","auto.edbe7ad07b4a":"To-Do \xF6ffnen","auto.f6fdbe48dc54":"L\xF6schen","auto.f783bdbe8fa8":"Fokussitzungen","auto.f93fb4b1ab19":"L\xF6schen Sie den Kalenderdatumsfilter","auto.fb3a16f382f8":"Valley-Link kopieren","auto.fdebf6672120":"Todo","guard.preset.ask-for-writes":"Bei \xC4nderungen fragen","guard.preset.blocked":"Blockiert","guard.preset.read-only":"Nur lesen","guard.preset.recommended":"Empfohlen","manifest.description":"Strukturierte Aufgabenverwaltung: Browser in der linken Seitenleiste, Liste pro Datei rechts, ein Fokus-Timer in der Fu\xDFzeile und eine vollst\xE4ndige Arbeitsbereichsseite mit einklappbaren Abschnitten f\xFCr \xDCberf\xE4llig/Heute/Demn\xE4chst.","manifest.name":"Aufgaben","markdown.examples.allTasks":"Alle Aufgaben","markdown.examples.completedTasks":"Erledigte Aufgaben","markdown.examples.dayTasks":"Heute f\xE4llige Aufgaben","markdown.examples.filtered":"Gefilterte Ergebnisse","markdown.examples.openTasks":"Offene Aufgaben","markdown.examples.overdueTasks":"\xDCberf\xE4llige Aufgaben","markdown.examples.weekTasks":"Diese Woche f\xE4llige Aufgaben","plugin.todo.notification.reminder":"Todo-Erinnerung","plugin.todo.notification.reminderDesc":"Meldet ein datiertes Todo zur Erinnerungszeit, auch bei geschlossenen Fenstern.","todo.action.edit":"Bearbeiten","todo.action.openAttachment":"Anhang","todo.action.openInTodo":"In To-Do \xF6ffnen","todo.action.openLink":"Link","todo.action.openNote":"Notiz \xF6ffnen","todo.action.showOnMap":"Auf Karte anzeigen","todo.activity":"Aktivit\xE4t","todo.addAttachment":"Anhang hinzuf\xFCgen","todo.attachmentTasks.noFile":"\xD6ffne einen Anhang, um seine To-Dos zu sehen","todo.attachmentTasks.none":"Keine To-Dos f\xFCr diesen Anhang","todo.attachmentTasks.title":"Aufgaben","todo.attachments":"Anh\xE4nge","todo.breakdown.daily":"T\xE4glich","todo.breakdown.monthly":"Monatlich","todo.breakdown.noDate":"Ohne Datum","todo.breakdown.weekLabel":"Woche {{count}} \xB7 {{p0}}","todo.breakdown.weekly":"W\xF6chentlich","todo.chip.all":"Alle","todo.chip.noGroup":"Ohne Gruppe","todo.command.editFields":"To-Do: Aufgabenfelder bearbeiten","todo.command.get":"To-Do: Aufgabe abrufen","todo.command.openTask":"To-Do: Aufgabe \xF6ffnen","todo.completed.hide":"Erledigte ausblenden","todo.completed.show":"Erledigte einblenden","todo.completed.showAll":"Alle anzeigen","todo.delete.message":"wird dauerhaft gel\xF6scht.","todo.delete.title":"Todo l\xF6schen?","todo.details":"Details","todo.due.overdue":"\xDCberf\xE4llig","todo.due.today":"Heute","todo.due.tomorrow":"Morgen","todo.due.yesterday":"Gestern","todo.edit.done":"Fertig","todo.edit.group":"Gruppe","todo.edit.notes":"Notizen","todo.edit.schedule":"Termin","todo.edit.tags":"Tags","todo.edit.title":"Todo bearbeiten","todo.error.saveDraft":"Die Aufgabe konnte nicht gespeichert werden. Dein Entwurf bleibt erhalten. Bearbeite ihn, um es erneut zu versuchen.","todo.fab.newTodo":"Neue Aufgabe","todo.fab.newTodoIn":"Neue Aufgabe in\u2026","todo.fewerFiles":"Weniger anzeigen","todo.field.actualMinutes":"Erfasste Minuten","todo.field.attachments":"Anh\xE4nge","todo.field.color":"Farbe","todo.field.completed":"Abgeschlossen","todo.field.createdAt":"Erstellt","todo.field.dueDate":"F\xE4lligkeitsdatum","todo.field.endDate":"Enddatum","todo.field.endTime":"Endzeit","todo.field.estimatedMinutes":"Gesch\xE4tzte Minuten","todo.field.filePath":"Verkn\xFCpfte Datei","todo.field.flagged":"Markiert","todo.field.group":"Gruppe","todo.field.history":"Zeitverlauf","todo.field.id":"Aufgaben-ID","todo.field.location":"Ort","todo.field.note":"Notizen","todo.field.priority":"Priorit\xE4t","todo.field.remindAt":"Erinnerung","todo.field.reminderFiredAt":"Erinnerung gesendet","todo.field.startTime":"Startzeit","todo.field.status":"Status","todo.field.statusHistory":"Statusverlauf","todo.field.tags":"Tags","todo.field.title":"Titel","todo.field.updatedAt":"Aktualisiert","todo.field.urls":"Links","todo.fileKind.audio":"Audio","todo.fileKind.code":"Quelldatei","todo.fileKind.csv":"Tabelle","todo.fileKind.file":"Datei","todo.fileKind.generic":"{{p0}}-Datei","todo.fileKind.image":"Bild","todo.fileKind.json":"JSON-Datei","todo.fileKind.model3d":"3D-Modell","todo.fileKind.pdf":"PDF-Dokument","todo.fileKind.powerpoint":"Pr\xE4sentation","todo.fileKind.text":"Textdokument","todo.fileKind.video":"Video","todo.fileKind.word":"Word-Dokument","todo.filters":"Filter","todo.filters.completed":"Abgeschlossen","todo.filters.sort":"Sortieren nach","todo.filters.statusAndCompleted":"Status und Erledigte","todo.filters.statuses":"Status","todo.flag":"Markieren","todo.flagged":"Markiert","todo.group.add":"Hinzuf\xFCgen","todo.group.cancel":"Abbrechen","todo.group.deselectAll":"Auswahl aufheben","todo.group.manage":"Gruppen verwalten","todo.group.selectAll":"Alle ausw\xE4hlen","todo.linkedFile":"Verkn\xFCpfte Datei","todo.location":"Ort","todo.locationPlaceholder":"Nach einem Ort suchen\u2026","todo.menu.moveGroup":"In Gruppe verschieben","todo.menu.reschedule":"Neu planen","todo.moreFiles":"+{{p0}} weitere","todo.newTodoIn":"Neue Aufgabe in {{p0}}","todo.openInCalendar":"{{p0}} im Kalender anzeigen","todo.openLocation":"Auf Karte zeigen","todo.openLocationOf":"{{p0}} auf der Karte zeigen","todo.priority.high":"Hoch","todo.priority.highMeta":"Hohe Priorit\xE4t","todo.priority.low":"Niedrig","todo.priority.lowMeta":"Niedrige Priorit\xE4t","todo.priority.medium":"Mittel","todo.priority.mediumMeta":"Mittlere Priorit\xE4t","todo.priority.none":"Keine","todo.priority.noneMeta":"Keine Priorit\xE4t","todo.reminderSet":"Erinnerung gesetzt","todo.removeAttachment":"Anhang entfernen","todo.removeAttachmentOf":"{{p0}} entfernen","todo.removeLocation":"Ort entfernen","todo.removeUrl":"Link entfernen","todo.removeUrlOf":"Link {{p0}} entfernen","todo.section.someday":"Irgendwann","todo.section.upcoming":"Demn\xE4chst","todo.settings.dateBreakdown":"Datumsaufteilung","todo.settings.dateBreakdownDesc":"Ordnet die schmalen To-Do-Bereiche nach Monat, Kalenderwoche oder Tag.","todo.settings.display":"Darstellung","todo.settings.smartListReorder":"Intelligente Liste neu anordnen","todo.settings.smartLists":"Intelligente Listen","todo.settings.smartListsDesc":"Zum Neuordnen ziehen, eine Farbe w\xE4hlen und nicht ben\xF6tigte Listen ausschalten.","todo.settings.statusAdd":"Status hinzuf\xFCgen","todo.settings.statusColor":"Farbe von {{p0}}","todo.settings.statusLocked":"Gesperrter Status","todo.settings.statusReorder":"Status neu anordnen","todo.settings.statusShow":"{{p0}} einblenden","todo.settings.statuses":"Status","todo.settings.statusesDesc":"Zu erledigen und Abgeschlossen sind immer verf\xFCgbar. Die \xFCbrigen lassen sich per Ziehen neu ordnen oder ausschalten.","todo.sort.created":"Erstellt","todo.sort.due":"F\xE4llig","todo.sort.name":"Name","todo.sort.priority":"Priorit\xE4t","todo.sort.updated":"Aktualisiert","todo.status.canceled":"Abgebrochen","todo.status.completed":"Abgeschlossen","todo.status.deferred":"Zur\xFCckgestellt","todo.status.delegated":"Delegiert","todo.status.inProgress":"In Arbeit","todo.status.onHold":"Pausiert","todo.status.todo":"Zu erledigen","todo.status.waiting":"Wartet","todo.swipe.date":"Datum & Uhrzeit","todo.swipe.delete":"L\xF6schen","todo.swipe.flag":"Markieren","todo.swipe.thisWeekend":"Dieses Wochenende","todo.swipe.tomorrow":"Morgen","todo.swipe.unflag":"Markierung entfernen","todo.undo.add":"Aufgabe \u201E{{title}}\u201C hinzuf\xFCgen","todo.undo.delete":"Aufgabe \u201E{{title}}\u201C l\xF6schen","todo.undo.edit":"Bearbeiten Sie die Aufgabe \u201E{{title}}\u201C","todo.url":"URL","todo.urlPlaceholder":"https://\u2026","todo.view.all":"Alle","todo.view.completed":"Abgeschlossen","todo.view.flagged":"Markiert","todo.view.groups":"Gruppen","todo.view.myLists":"Gruppen","todo.view.expandGroup":"Untergruppen von {{p0}} einblenden","todo.view.collapseGroup":"Untergruppen von {{p0}} ausblenden","todo.view.expandAllGroups":"Alle Gruppen ausklappen","todo.view.collapseAllGroups":"Alle Gruppen einklappen","todo.view.scheduled":"Geplant","todo.view.selectedGroups":"{{count}} Gruppen","todo.view.today":"Heute","todo.compose.addTags":"Tags hinzuf\xFCgen","todo.compose.addDate":"Datum hinzuf\xFCgen","todo.compose.time":"Zeit","todo.compose.removeTag":"Tag {{tag}} entfernen","workflow.delivery.title":"Workflow-Ereignis nicht verf\xFCgbar","workflow.delivery.message":"Deine \xC4nderungen wurden gespeichert und k\xF6nnen r\xFCckg\xE4ngig gemacht werden. Ein Workflow-Ausl\xF6ser konnte nicht \xFCbermittelt werden. Automatische Aktionen wurden m\xF6glicherweise nicht ausgef\xFChrt.","workflow.delivery.close":"Schlie\xDFen","reminders.title":"Erinnerungen","reminders.default":"Plugin-Standard","reminders.off":"Aus","reminders.custom":"Benutzerdefiniert","reminders.time":"Erinnerungszeit","notification.open":"\xD6ffnen","notification.complete":"Als erledigt markieren","notification.snooze":"Sp\xE4ter erinnern","notification.minutes":"{{count}} Minuten","notification.reminder":"Terminerinnerung","bookmark.view":"Aufgaben und Filter","bookmark.item":"Ausgew\xE4hlter Eintrag","auto.20202e09f4e0":"Task completed. Uses committed owner data and authenticated causation.","auto.3bf3805df678":"Attachment task presentation","auto.411ea6e526e9":"Smart lists","auto.41574d6657d9":"Reminder offsets in minutes","auto.4a1a01bd2416":"Task sort","auto.4bed336194a9":"Output","auto.4ce8cd62cc16":"Sidebar task presentation","auto.4cef5a0909e0":"Status filter","auto.50b8668b08e8":"Collapsed task groups","auto.5181762f1182":"Update task. Uses committed owner data and authenticated causation.","auto.5faa59d4bc37":"Result","auto.61b1d6d25f39":"Create task. Uses committed owner data and authenticated causation.","auto.6cc253809c2c":"List tasks","auto.765923ca8842":"Scheduled date grouping","auto.786f4e1893c2":"Delete a local task only if its reviewed modification timestamp still matches. Reuses the owning backend and its reviewed revision checks.","auto.7d5a8fd14322":"Owner-managed runtime state; change it through the owning domain operation.","auto.868f6060f001":"Task updated. Uses committed owner data and authenticated causation.","auto.8db340a4c47c":"Task statuses","auto.922ab0bc03db":"Show completed tasks","auto.9df0e9dafd9b":"Get task","auto.a760f6b812c8":"Get task. Uses committed owner data and authenticated causation.","auto.af20ec58720a":"Complete task","auto.afa852bced4d":"Selected task view","auto.b568d47f2e24":"Input","auto.bb5c306dd985":"Task created. Uses committed owner data and authenticated causation.","auto.cb5e5cd36c6e":"Task search text","auto.de64ae0d4886":"Update task","auto.f0050e6494ed":"List tasks. Uses committed owner data and authenticated causation.","auto.f1f1450ff80a":"Create task","auto.f3f8f99f026e":"Delete a local task only if its reviewed modification timestamp still matches","auto.f73559510ee1":"Complete task. Uses committed owner data and authenticated causation.","todo.table.title":"Titel","todo.table.status":"Status","todo.table.priority":"Priorit\xE4t","todo.table.due":"F\xE4llig","todo.table.group":"Gruppe","todo.table.tags":"Tags","todo.table.note":"Notizen","todo.table.location":"Ort","todo.table.taskCount":"{{count}} Aufgaben","todo.table.oneTask":"1 Aufgabe","todo.table.toggleColumns":"Spalten ein- und ausblenden","todo.table.filterPlaceholder":"Aufgaben filtern \u2026","todo.table.selectedCount":"{{count}} ausgew\xE4hlt","todo.table.complete":"Erledigen","todo.table.deleteTitle":"{{count}} Aufgaben l\xF6schen?","todo.table.deleteMessage":"Die {{count}} ausgew\xE4hlten Aufgaben werden endg\xFCltig gel\xF6scht.","todo.table.rowsPerPage":"Zeilen pro Seite","todo.table.page":"Seite {{page}} von {{pages}}","todo.table.firstPage":"Zur ersten Seite","todo.table.previousPage":"Zur vorherigen Seite","todo.table.nextPage":"Zur n\xE4chsten Seite","todo.table.lastPage":"Zur letzten Seite","todo.table.empty":"Keine Ergebnisse.","todo.settings.section.lists":"Listen und Status","todo.settings.section.groups":"Gruppen","todo.settings.smartListColor":"Farbe von {{p0}}","todo.settings.smartListShow":"{{p0}} anzeigen","todo.settings.statusText":"Textfarbe von {{p0}}","todo.settings.textAuto":"Automatisch","todo.settings.textWhite":"Weiss","todo.settings.textBlack":"Schwarz","todo.settings.colStatus":"Status","todo.settings.colColor":"Farbe","todo.settings.colText":"Text","todo.settings.colShow":"Anzeigen","reminders.defaultTitle":"Standarderinnerung","reminders.defaultDesc":"Gilt f\xFCr Aufgaben mit Uhrzeit, sofern eine Aufgabe keine eigene festlegt.","todo.filters.title":"Filter","todo.view.week":"Diese Woche","todo.settings.colList":"Liste","todo.settings.statusStrike":"{{p0}} durchstreichen","todo.settings.colStrike":"Durchgestrichen","todo.table.reorderColumn":"{{p0}} verschieben","todo.filters.quickAll":"Alle Status anzeigen","todo.filters.quickOpen":"Nur offene Status anzeigen","todo.filters.quickDone":"Nur Abgeschlossen und Abgebrochen anzeigen","todo.table.resizeColumn":"Breite von {{p0}} \xE4ndern (Doppelklick setzt zur\xFCck)","todo.table.newRow":"Neue Aufgabe \u2013 tippen oder mehrere Zeilen einf\xFCgen","todo.table.completedCount":"{{count}} abgeschlossen","todo.table.editTitle":"Titel von {{p0}} bearbeiten","todo.table.editCell":"{{p0}} bearbeiten","todo.compose.addPlace":"Ort hinzuf\xFCgen","todo.settings.statusNew":"Name des neuen Status","todo.settings.statusNewPlaceholder":"Neuer Status","todo.settings.statusName":"Statusname","todo.settings.statusDone":"{{p0}} gilt als erledigt","todo.settings.statusDelete":"{{p0}} l\xF6schen","todo.settings.statusDeleteTitle":"Status \u201E{{p0}}\u201C l\xF6schen?","todo.settings.statusDeleteMoves":"{{count}} Aufgaben mit diesem Status wechseln zu {{p0}}.","todo.settings.statusDeleteUnused":"Keine Aufgabe verwendet diesen Status.","todo.settings.localGroups":"Gruppen nur f\xFCr Aufgaben","todo.settings.localGroupsDesc":"Geh\xF6ren nur zu Aufgaben: hier erstellen, umbenennen, einf\xE4rben und neu ordnen.","todo.settings.useSharedGroups":"Gemeinsame Gruppen","todo.settings.useSharedGroupsDesc":"Gruppen, die auch Kalender, Kontakte und Arbeitsbereiche verwenden. Eine \xC4nderung hier \xE4ndert sie \xFCberall.","todo.settings.useLocalGroups":"Gruppen nur f\xFCr Aufgaben","todo.settings.useLocalGroupsDesc":"Gruppen, die es nur in Aufgaben gibt. Kein anderes Plugin sieht sie.","todo.settings.localGroupName":"Name","todo.settings.localGroupColor":"Farbe von {{p0}}","todo.settings.localGroupDelete":"{{p0}} l\xF6schen","todo.settings.localGroupRemove":"Gruppe entfernen","todo.settings.localGroupRemoveBlocked":"Wird noch von {{count}} Aufgaben verwendet \u2014 Aufgaben zuerst in eine andere Gruppe verschieben","todo.settings.localGroupNew":"Neue To-Do-Gruppe","todo.settings.localGroupAdd":"Hinzuf\xFCgen","todo.settings.localGroupsSetting":"Eigene To-Do-Gruppen","todo.settings.collapsedGroupsSetting":"Eingeklappte Gruppen in der Seitenleiste","todo.settings.groupOrderSetting":"Reihenfolge der Gruppen in der Seitenleiste","todo.settings.localGroupUsage":"{{count}} Aufgaben verwenden diese Gruppe","todo.settings.localGroupNewColor":"Farbe der neuen Gruppe","todo.settings.localGroupDuplicate":"Eine Gruppe mit diesem Namen existiert bereits.","todo.settings.localSubgroupAdd":"Untergruppe hinzuf\xFCgen","todo.settings.localSubgroupAddTo":"Untergruppe zu {{p0}} hinzuf\xFCgen","todo.settings.localSubgroupNew":"Neue Untergruppe","todo.settings.localGroupRemoveSubgroups":"Hat noch Untergruppen \u2014 zuerst entfernen oder verschieben","todo.location.searching":"Suche \u2026","todo.location.noResults":"Keine Orte gefunden. Mit Enter bleibt der Text.","todo.location.failed":"Ortssuche nicht verf\xFCgbar. Mit Enter bleibt der Text.","todo.sheet.notesPlaceholder":"Notizen","todo.sheet.date":"Datum","todo.sheet.place":"Ort","todo.sheet.attachment":"Anhang","todo.sheet.link":"Link","todo.sheet.unlinkFile":"Datei l\xF6sen","todo.file.searchAttachment":"Datei zum Anh\xE4ngen suchen","todo.file.searchLinked":"Datei suchen, zu der die Aufgabe geh\xF6rt","todo.file.noResults":"Keine passenden Dateien.","todo.settings.statusIcon":"Statussymbol","todo.settings.statusIconOf":"Symbol von {{p0}}","todo.settings.statusIconHint":"Klicke das gew\xE4hlte Symbol erneut an, um zum eigenen Symbol des Status zur\xFCckzukehren. F\xFCge SVG-Dateien zu {{p0}} hinzu; der Dateiname ist der Symbolname.","todo.settings.statusesDescAll":"Zu erledigen und Abgeschlossen stehen immer zuerst, behalten ihre eigenen Symbole und lassen sich nicht l\xF6schen. Jeder Status l\xE4sst sich umbenennen und umf\xE4rben; die \xFCbrigen erhalten zudem ein Symbol und lassen sich als erledigt markieren, umsortieren, ausblenden oder l\xF6schen.","todo.settings.colIcon":"Symbol","todo.settings.colDone":"Gilt als erledigt","todo.settings.statusRestore":"{{count}} gel\xF6schte Standardstatus wiederherstellen","reminders.timeBefore":"Zeit davor (hh:mm)","reminders.timeBeforeDesc":"Wie lange vor Beginn der Aufgabe, zum Beispiel 00:10 oder 01:30.","reminders.timeInvalid":"Stunden und Minuten wie 00:10 eingeben (Minuten 00\u201359, h\xF6chstens 168:00).","todo.info.todayTodo":"Heute offen","todo.info.todayCompleted":"Heute erledigt","todo.info.weekTodo":"Diese Woche offen","todo.info.weekCompleted":"Diese Woche erledigt","todo.info.allTodo":"Alle offen","todo.info.allCompleted":"Alle erledigt","todo.task.tab":"Aufgabe","todo.task.empty":"W\xE4hle in der Tabelle eine Aufgabe aus, um sie hier zu sehen.","todo.task.mapCredit":"\xA9 OpenStreetMap-Mitwirkende","todo.task.mapOf":"Karte von {{p0}}","todo.task.zoomIn":"Vergr\xF6ssern","todo.task.zoomOut":"Verkleinern","todo.schedule.end":"Ende","todo.schedule.sameDay":"Gleicher Tag","todo.schedule.start":"Beginn"};var vl={"auto.006b85a57ddf":"No hay tareas coincidentes","auto.01e635f27ec2":"Desc.","auto.0379f3c75faa":"To-Do: editar una tarea","auto.047d10fd5b0e":"Opciones de todo","auto.090ec5f560fc":"Tareas","auto.0b2982c66cec":"Etiquetas de tarea","auto.112f17ac556e":"To-Do: enumerar tareas","auto.13816aca9c25":"Completa {{p0}}","auto.184c39d1837f":"Nuevo t\xEDtulo de tareas pendientes","auto.25097a85052b":"Abrir p\xE1gina To-Do","auto.2fb86192bd77":"To-Do: completar una tarea","auto.303631ca5c86":"Busca en los t\xEDtulos, notas y etiquetas de tus tareas.","auto.3218ad8a4865":"Enlaces de tareas","auto.33ce417454bf":"Cargando\u2026","auto.34656b383dd3":"To-Do: listar grupos","auto.34d1bc4daccf":"To-Do: agregar una tarea","auto.3fc72a0701ff":"To-Do: completar una tarea (hecha)","auto.496cd6a42238":"To-Do: tareas de b\xFAsqueda","auto.4fee0a06b6e4":"Asc.","auto.5301648dcf6b":"Editar","auto.584186da6898":"Adjuntos de tareas","auto.63e08dc2a4e3":"Ordenar tareas por","auto.664764d2200b":"To-Do: establecer el estado de la tarea","auto.67300d0fed7c":"Borrar b\xFAsqueda","auto.6bf5da9c080b":"Opciones","auto.70ceb3f38ee9":"Historial de estado","auto.77dfd2135f4d":"Cancelar","auto.798b29fa6c05":"To-Do: eliminar una tarea","auto.7be377261c61":"Buscar en todos\u2026 (#etiqueta)","auto.886cbff9d9df":"Prioridad","auto.88d8206d586a":"Hora de inicio","auto.a93c9cdad41c":"Nada aqu\xED, todo claro.","auto.b5868978587a":"Cargando tareas","auto.bae7d5be7082":"Estado","auto.c274dabfd0fe":"Nuevo todo","auto.c509ffcf5b5c":"Archivos de la tarea","auto.c5e8306a511f":"Todo t\xEDtulo","auto.c7f73bb54d92":"Configuraci\xF3n","auto.cd7800da7f4f":"Hora de finalizaci\xF3n","auto.cec28cbe4204":"No hay tareas","auto.cf3d0c76d559":"To-Do: reabrir una tarea","auto.d2f76731e1e1":"Vista c\xF3moda","auto.e0345e9d3092":"Buscar tareas","auto.e3719eae891e":"Vista compacta","auto.edbe7ad07b4a":"Abierto To-Do","auto.f6fdbe48dc54":"Eliminar","auto.f783bdbe8fa8":"Sesiones de enfoque","auto.f93fb4b1ab19":"Borrar el filtro de fecha del calendario","auto.fb3a16f382f8":"Copiar enlace de Valley","auto.fdebf6672120":"Hacer","guard.preset.ask-for-writes":"Preguntar antes de escribir","guard.preset.blocked":"Bloqueado","guard.preset.read-only":"Solo lectura","guard.preset.recommended":"Recomendado","manifest.description":"Gestor de tareas estructurado: navegador en la barra lateral izquierda, lista por archivo a la derecha, un temporizador de enfoque en el pie y una p\xE1gina completa con secciones plegables de Vencidas/Hoy/Pr\xF3ximas.","manifest.name":"Tareas","markdown.examples.allTasks":"Todas las tareas","markdown.examples.completedTasks":"Tareas completadas","markdown.examples.dayTasks":"Tareas de hoy","markdown.examples.filtered":"Resultados filtrados","markdown.examples.openTasks":"Tareas abiertas","markdown.examples.overdueTasks":"Tareas vencidas","markdown.examples.weekTasks":"Tareas de esta semana","plugin.todo.notification.reminder":"Recordatorio de tarea","plugin.todo.notification.reminderDesc":"Anuncia una tarea con fecha a su hora de recordatorio, incluso con todas las ventanas cerradas.","todo.action.edit":"Editar","todo.action.openAttachment":"Adjunto","todo.action.openInTodo":"Abrir en To-Do","todo.action.openLink":"Enlace","todo.action.openNote":"Abrir nota","todo.action.showOnMap":"Mostrar en el mapa","todo.activity":"Actividad","todo.addAttachment":"A\xF1adir adjunto","todo.attachmentTasks.noFile":"Abre un adjunto para ver sus tareas","todo.attachmentTasks.none":"No hay tareas para este adjunto","todo.attachmentTasks.title":"Tareas","todo.attachments":"Adjuntos","todo.breakdown.daily":"Diario","todo.breakdown.monthly":"Mensual","todo.breakdown.noDate":"Sin fecha","todo.breakdown.weekLabel":"Semana {{count}} \xB7 {{p0}}","todo.breakdown.weekly":"Semanal","todo.chip.all":"Todas","todo.chip.noGroup":"Sin grupo","todo.command.editFields":"To-Do: Editar campos de la tarea","todo.command.get":"To-Do: Obtener tarea","todo.command.openTask":"To-Do: Abrir tarea","todo.completed.hide":"Ocultar completadas","todo.completed.show":"Mostrar completadas","todo.completed.showAll":"Mostrar todo","todo.delete.message":"se eliminar\xE1 permanentemente.","todo.delete.title":"\xBFEliminar tarea?","todo.details":"Detalles","todo.due.overdue":"Atrasado","todo.due.today":"Hoy","todo.due.tomorrow":"Ma\xF1ana","todo.due.yesterday":"Ayer","todo.edit.done":"Listo","todo.edit.group":"Grupo","todo.edit.notes":"Notas","todo.edit.schedule":"Programaci\xF3n","todo.edit.tags":"Etiquetas","todo.edit.title":"Editar tarea","todo.error.saveDraft":"No se pudo guardar la tarea. Tu borrador se conserva; ed\xEDtalo para reintentar.","todo.fab.newTodo":"Nueva tarea","todo.fab.newTodoIn":"Nueva tarea en\u2026","todo.fewerFiles":"Mostrar menos","todo.field.actualMinutes":"Minutos registrados","todo.field.attachments":"Adjuntos","todo.field.color":"Color","todo.field.completed":"Completado","todo.field.createdAt":"Creado","todo.field.dueDate":"Fecha de vencimiento","todo.field.endDate":"Fecha de fin","todo.field.endTime":"Hora de finalizaci\xF3n","todo.field.estimatedMinutes":"Minutos estimados","todo.field.filePath":"Archivo vinculado","todo.field.flagged":"Marcado","todo.field.group":"Grupo","todo.field.history":"Historial de tiempo","todo.field.id":"ID de tarea","todo.field.location":"Ubicaci\xF3n","todo.field.note":"Notas","todo.field.priority":"Prioridad","todo.field.remindAt":"Recordatorio","todo.field.reminderFiredAt":"Recordatorio entregado","todo.field.startTime":"Hora de inicio","todo.field.status":"Estado","todo.field.statusHistory":"Historial de estado","todo.field.tags":"Etiquetas","todo.field.title":"T\xEDtulo","todo.field.updatedAt":"Actualizado","todo.field.urls":"Enlaces","todo.fileKind.audio":"Audio","todo.fileKind.code":"Archivo de c\xF3digo","todo.fileKind.csv":"Hoja de c\xE1lculo","todo.fileKind.file":"Archivo","todo.fileKind.generic":"Archivo {{p0}}","todo.fileKind.image":"Imagen","todo.fileKind.json":"Archivo JSON","todo.fileKind.model3d":"Modelo 3D","todo.fileKind.pdf":"Documento PDF","todo.fileKind.powerpoint":"Presentaci\xF3n","todo.fileKind.text":"Documento de texto","todo.fileKind.video":"V\xEDdeo","todo.fileKind.word":"Documento de Word","todo.filters":"Filtros","todo.filters.completed":"Completado","todo.filters.sort":"Ordenar por","todo.filters.statusAndCompleted":"Estados y completadas","todo.filters.statuses":"Estados","todo.flag":"Marcar","todo.flagged":"Marcada","todo.group.add":"A\xF1adir","todo.group.cancel":"Cancelar","todo.group.deselectAll":"Deseleccionar todo","todo.group.manage":"Gestionar grupos","todo.group.selectAll":"Seleccionar todo","todo.linkedFile":"Archivo vinculado","todo.location":"Ubicaci\xF3n","todo.locationPlaceholder":"Buscar un lugar\u2026","todo.menu.moveGroup":"Mover al grupo","todo.menu.reschedule":"Reprogramar","todo.moreFiles":"+{{p0}} m\xE1s","todo.newTodoIn":"Nueva tarea en {{p0}}","todo.openInCalendar":"Ver {{p0}} en el calendario","todo.openLocation":"Ver en el mapa","todo.openLocationOf":"Ver {{p0}} en el mapa","todo.priority.high":"Alta","todo.priority.highMeta":"Prioridad alta","todo.priority.low":"Baja","todo.priority.lowMeta":"Prioridad baja","todo.priority.medium":"Media","todo.priority.mediumMeta":"Prioridad media","todo.priority.none":"Ninguna","todo.priority.noneMeta":"Sin prioridad","todo.reminderSet":"Recordatorio activado","todo.removeAttachment":"Quitar adjunto","todo.removeAttachmentOf":"Quitar {{p0}}","todo.removeLocation":"Eliminar ubicaci\xF3n","todo.removeUrl":"Eliminar enlace","todo.removeUrlOf":"Eliminar el enlace {{p0}}","todo.section.someday":"Alg\xFAn d\xEDa","todo.section.upcoming":"Pr\xF3ximamente","todo.settings.dateBreakdown":"Desglose por fecha","todo.settings.dateBreakdownDesc":"Organiza los paneles estrechos por mes, semana natural o d\xEDa.","todo.settings.display":"Vista","todo.settings.smartListReorder":"Reordenar lista inteligente","todo.settings.smartLists":"Listas inteligentes","todo.settings.smartListsDesc":"Arrastra para reordenar, elige un color y desactiva las listas que no uses.","todo.settings.statusAdd":"A\xF1adir estado","todo.settings.statusColor":"Color de {{p0}}","todo.settings.statusLocked":"Estado bloqueado","todo.settings.statusReorder":"Reordenar estado","todo.settings.statusShow":"Mostrar {{p0}}","todo.settings.statuses":"Estados","todo.settings.statusesDesc":"Por hacer y Completado siempre est\xE1n disponibles. Arrastra los dem\xE1s para reordenarlos o desact\xEDvalos.","todo.sort.created":"Creado","todo.sort.due":"Pendiente","todo.sort.name":"Nombre","todo.sort.priority":"Prioridad","todo.sort.updated":"Actualizado","todo.status.canceled":"Cancelado","todo.status.completed":"Completado","todo.status.deferred":"Aplazado","todo.status.delegated":"Delegado","todo.status.inProgress":"En curso","todo.status.onHold":"En pausa","todo.status.todo":"Por hacer","todo.status.waiting":"En espera","todo.swipe.date":"Fecha y hora","todo.swipe.delete":"Eliminar","todo.swipe.flag":"Marcar","todo.swipe.thisWeekend":"Este fin de semana","todo.swipe.tomorrow":"Ma\xF1ana","todo.swipe.unflag":"Quitar marca","todo.undo.add":"Agregar todo \u201C{{title}}\u201D","todo.undo.delete":"Eliminar todo \u201C{{title}}\u201D","todo.undo.edit":'Editar todo "{{title}}"',"todo.url":"URL","todo.urlPlaceholder":"https://\u2026","todo.view.all":"Todo","todo.view.completed":"Completado","todo.view.flagged":"Marcado","todo.view.groups":"Grupos","todo.view.myLists":"Grupos","todo.view.expandGroup":"Mostrar los subgrupos de {{p0}}","todo.view.collapseGroup":"Ocultar los subgrupos de {{p0}}","todo.view.expandAllGroups":"Desplegar todos los grupos","todo.view.collapseAllGroups":"Plegar todos los grupos","todo.view.scheduled":"Programado","todo.view.selectedGroups":"{{count}} grupos","todo.view.today":"Hoy","todo.compose.addTags":"A\xF1adir etiquetas","todo.compose.addDate":"A\xF1adir fecha","todo.compose.time":"Hora","todo.compose.removeTag":"Eliminar etiqueta {{tag}}","workflow.delivery.title":"Evento de flujo no disponible","workflow.delivery.message":"Los cambios se guardaron y se pueden deshacer. No se pudo entregar un disparador del flujo, por lo que es posible que las acciones autom\xE1ticas no se hayan ejecutado.","workflow.delivery.close":"Cerrar","reminders.title":"Recordatorios","reminders.default":"Predeterminado del plugin","reminders.off":"Desactivado","reminders.custom":"Personalizado","reminders.time":"Hora del recordatorio","notification.open":"Abrir","notification.complete":"Marcar completado","notification.snooze":"Posponer","notification.minutes":"{{count}} minutos","notification.reminder":"Recordatorio de evento","bookmark.view":"Tareas y filtros","bookmark.item":"Elemento seleccionado","auto.20202e09f4e0":"Task completed. Uses committed owner data and authenticated causation.","auto.3bf3805df678":"Attachment task presentation","auto.411ea6e526e9":"Smart lists","auto.41574d6657d9":"Reminder offsets in minutes","auto.4a1a01bd2416":"Task sort","auto.4bed336194a9":"Output","auto.4ce8cd62cc16":"Sidebar task presentation","auto.4cef5a0909e0":"Status filter","auto.50b8668b08e8":"Collapsed task groups","auto.5181762f1182":"Update task. Uses committed owner data and authenticated causation.","auto.5faa59d4bc37":"Result","auto.61b1d6d25f39":"Create task. Uses committed owner data and authenticated causation.","auto.6cc253809c2c":"List tasks","auto.765923ca8842":"Scheduled date grouping","auto.786f4e1893c2":"Delete a local task only if its reviewed modification timestamp still matches. Reuses the owning backend and its reviewed revision checks.","auto.7d5a8fd14322":"Owner-managed runtime state; change it through the owning domain operation.","auto.868f6060f001":"Task updated. Uses committed owner data and authenticated causation.","auto.8db340a4c47c":"Task statuses","auto.922ab0bc03db":"Show completed tasks","auto.9df0e9dafd9b":"Get task","auto.a760f6b812c8":"Get task. Uses committed owner data and authenticated causation.","auto.af20ec58720a":"Complete task","auto.afa852bced4d":"Selected task view","auto.b568d47f2e24":"Input","auto.bb5c306dd985":"Task created. Uses committed owner data and authenticated causation.","auto.cb5e5cd36c6e":"Task search text","auto.de64ae0d4886":"Update task","auto.f0050e6494ed":"List tasks. Uses committed owner data and authenticated causation.","auto.f1f1450ff80a":"Create task","auto.f3f8f99f026e":"Delete a local task only if its reviewed modification timestamp still matches","auto.f73559510ee1":"Complete task. Uses committed owner data and authenticated causation.","todo.table.title":"T\xEDtulo","todo.table.status":"Estado","todo.table.priority":"Prioridad","todo.table.due":"Vence","todo.table.group":"Grupo","todo.table.tags":"Etiquetas","todo.table.note":"Notas","todo.table.location":"Ubicaci\xF3n","todo.table.taskCount":"{{count}} tareas","todo.table.oneTask":"1 tarea","todo.table.toggleColumns":"Mostrar u ocultar columnas","todo.table.filterPlaceholder":"Filtrar tareas\u2026","todo.table.selectedCount":"{{count}} seleccionadas","todo.table.complete":"Completar","todo.table.deleteTitle":"\xBFEliminar {{count}} tareas?","todo.table.deleteMessage":"Las {{count}} tareas seleccionadas se eliminar\xE1n de forma permanente.","todo.table.rowsPerPage":"Filas por p\xE1gina","todo.table.page":"P\xE1gina {{page}} de {{pages}}","todo.table.firstPage":"Ir a la primera p\xE1gina","todo.table.previousPage":"Ir a la p\xE1gina anterior","todo.table.nextPage":"Ir a la p\xE1gina siguiente","todo.table.lastPage":"Ir a la \xFAltima p\xE1gina","todo.table.empty":"Sin resultados.","todo.settings.section.lists":"Listas y estados","todo.settings.section.groups":"Grupos","todo.settings.smartListColor":"Color de {{p0}}","todo.settings.smartListShow":"Mostrar {{p0}}","todo.settings.statusText":"Color del texto de {{p0}}","todo.settings.textAuto":"Autom\xE1tico","todo.settings.textWhite":"Blanco","todo.settings.textBlack":"Negro","todo.settings.colStatus":"Estado","todo.settings.colColor":"Color","todo.settings.colText":"Texto","todo.settings.colShow":"Mostrar","reminders.defaultTitle":"Recordatorio predeterminado","reminders.defaultDesc":"Se usa en tareas con hora salvo que la tarea defina el suyo.","todo.filters.title":"Filtrar","todo.view.week":"Esta semana","todo.settings.colList":"Lista","todo.settings.statusStrike":"Tachar {{p0}}","todo.settings.colStrike":"Tachado","todo.table.reorderColumn":"Reordenar {{p0}}","todo.filters.quickAll":"Mostrar todos los estados","todo.filters.quickOpen":"Mostrar solo estados sin terminar","todo.filters.quickDone":"Mostrar solo Completado y Cancelado","todo.table.resizeColumn":"Cambiar el ancho de {{p0}} (doble clic para restablecer)","todo.table.newRow":"Nueva tarea: escribe o pega varias l\xEDneas","todo.table.completedCount":"{{count}} completadas","todo.table.editTitle":"Editar el t\xEDtulo de {{p0}}","todo.table.editCell":"Editar {{p0}}","todo.compose.addPlace":"A\xF1adir lugar","todo.settings.statusNew":"Nombre del nuevo estado","todo.settings.statusNewPlaceholder":"Nuevo estado","todo.settings.statusName":"Nombre del estado","todo.settings.statusDone":"{{p0}} cuenta como completada","todo.settings.statusDelete":"Eliminar {{p0}}","todo.settings.statusDeleteTitle":"\xBFEliminar el estado \xAB{{p0}}\xBB?","todo.settings.statusDeleteMoves":"{{count}} tareas con este estado pasar\xE1n a {{p0}}.","todo.settings.statusDeleteUnused":"Ninguna tarea usa este estado.","todo.settings.localGroups":"Grupos solo de Tareas","todo.settings.localGroupsDesc":"Privados de Tareas: cr\xE9alos, ren\xF3mbralos, color\xE9alos y reord\xE9nalos aqu\xED.","todo.settings.useSharedGroups":"Grupos compartidos","todo.settings.useSharedGroupsDesc":"Grupos que tambi\xE9n usan Calendario, Contactos y Espacios de trabajo. Un cambio aqu\xED los cambia en todas partes.","todo.settings.useLocalGroups":"Grupos solo de Tareas","todo.settings.useLocalGroupsDesc":"Grupos que solo existen en Tareas. Ning\xFAn otro plugin los ve.","todo.settings.localGroupName":"Nombre","todo.settings.localGroupColor":"Color de {{p0}}","todo.settings.localGroupDelete":"Eliminar {{p0}}","todo.settings.localGroupRemove":"Quitar grupo","todo.settings.localGroupRemoveBlocked":"Todav\xEDa lo usan {{count}} tareas: mu\xE9velas a otro grupo para eliminarlo","todo.settings.localGroupNew":"Nuevo grupo de To-Do","todo.settings.localGroupAdd":"A\xF1adir","todo.settings.localGroupsSetting":"Grupos individuales de To-Do","todo.settings.collapsedGroupsSetting":"Grupos plegados de la barra lateral","todo.settings.groupOrderSetting":"Orden de los grupos de la barra lateral","todo.settings.localGroupUsage":"{{count}} tareas usan este grupo","todo.settings.localGroupNewColor":"Color del nuevo grupo","todo.settings.localGroupDuplicate":"Ya existe un grupo con ese nombre.","todo.settings.localSubgroupAdd":"A\xF1adir subgrupo","todo.settings.localSubgroupAddTo":"A\xF1adir subgrupo a {{p0}}","todo.settings.localSubgroupNew":"Nuevo subgrupo","todo.settings.localGroupRemoveSubgroups":"A\xFAn tiene subgrupos \u2014 elim\xEDnalos o mu\xE9velos primero","todo.location.searching":"Buscando\u2026","todo.location.noResults":"No se encontraron lugares. Pulsa Intro para conservar el texto.","todo.location.failed":"La b\xFAsqueda de lugares no est\xE1 disponible. Pulsa Intro para conservar el texto.","todo.sheet.notesPlaceholder":"Notas","todo.sheet.date":"Fecha","todo.sheet.place":"Lugar","todo.sheet.attachment":"Adjunto","todo.sheet.link":"Enlace","todo.sheet.unlinkFile":"Desvincular archivo","todo.file.searchAttachment":"Buscar un archivo para adjuntar","todo.file.searchLinked":"Buscar el archivo de esta tarea","todo.file.noResults":"No hay archivos coincidentes.","todo.settings.statusIcon":"Icono del estado","todo.settings.statusIconOf":"Icono de {{p0}}","todo.settings.statusIconHint":"Vuelve a hacer clic en el icono elegido para recuperar el icono propio del estado. A\xF1ade archivos SVG a {{p0}}; el nombre del archivo es el nombre del icono.","todo.settings.statusesDescAll":"Por hacer y Completado van siempre primero, conservan sus propios iconos y no se pueden eliminar. Todos los estados se pueden renombrar y cambiar de color; los dem\xE1s tambi\xE9n pueden recibir un icono, marcarse como hechos, reordenarse, desactivarse o eliminarse.","todo.settings.colIcon":"Icono","todo.settings.colDone":"Cuenta como completada","todo.settings.statusRestore":"Restaurar {{count}} estados integrados eliminados","reminders.timeBefore":"Tiempo antes (hh:mm)","reminders.timeBeforeDesc":"Cu\xE1nto antes de que empiece la tarea, por ejemplo 00:10 o 01:30.","reminders.timeInvalid":"Escribe horas y minutos como 00:10 (minutos 00\u201359, como m\xE1ximo 168:00).","todo.info.todayTodo":"Hoy por hacer","todo.info.todayCompleted":"Hoy completadas","todo.info.weekTodo":"Esta semana por hacer","todo.info.weekCompleted":"Esta semana completadas","todo.info.allTodo":"Todas por hacer","todo.info.allCompleted":"Todas completadas","todo.task.tab":"Tarea","todo.task.empty":"Selecciona una tarea en la tabla para verla aqu\xED.","todo.task.mapCredit":"\xA9 Colaboradores de OpenStreetMap","todo.task.mapOf":"Mapa de {{p0}}","todo.task.zoomIn":"Acercar","todo.task.zoomOut":"Alejar","todo.schedule.end":"Fin","todo.schedule.sameDay":"Mismo d\xEDa","todo.schedule.start":"Inicio"};var xl={"auto.006b85a57ddf":"Aucune t\xE2che correspondante","auto.01e635f27ec2":"Desc.","auto.0379f3c75faa":"To-Do: Modifier une t\xE2che","auto.047d10fd5b0e":"Options de t\xE2ches","auto.090ec5f560fc":"T\xE2ches","auto.0b2982c66cec":"Balises de t\xE2che","auto.112f17ac556e":"To-Do: lister les t\xE2ches","auto.13816aca9c25":"Termin\xE9 {{p0}}","auto.184c39d1837f":"Nouveau titre de t\xE2che","auto.25097a85052b":"Ouvrir la page To-Do","auto.2fb86192bd77":"To-Do: terminer une t\xE2che","auto.303631ca5c86":"Recherche dans les titres, notes et \xE9tiquettes de vos t\xE2ches.","auto.3218ad8a4865":"Liens vers les t\xE2ches","auto.33ce417454bf":"Chargement\u2026","auto.34656b383dd3":"To-Do: lister des groupes","auto.34d1bc4daccf":"To-Do: Ajouter une t\xE2che","auto.3fc72a0701ff":"To-Do: terminer une t\xE2che (termin\xE9e)","auto.496cd6a42238":"To-Do: T\xE2ches de recherche","auto.4fee0a06b6e4":"Asc.","auto.5301648dcf6b":"Modifier","auto.584186da6898":"Pi\xE8ces jointes aux t\xE2ches","auto.63e08dc2a4e3":"Trier les t\xE2ches par","auto.664764d2200b":"To-Do: d\xE9finir le statut de la t\xE2che","auto.67300d0fed7c":"Effacer la recherche","auto.6bf5da9c080b":"Possibilit\xE9s","auto.70ceb3f38ee9":"Historique du statut","auto.77dfd2135f4d":"Annuler","auto.798b29fa6c05":"To-Do: Supprimer une t\xE2che","auto.7be377261c61":"Rechercher des t\xE2ches\u2026 (#tag)","auto.886cbff9d9df":"Priorit\xE9","auto.88d8206d586a":"Heure de d\xE9but","auto.a93c9cdad41c":"Rien ici \u2013 tout est clair.","auto.b5868978587a":"Chargement des t\xE2ches","auto.bae7d5be7082":"Statut","auto.c274dabfd0fe":"Nouvelle t\xE2che","auto.c509ffcf5b5c":"Fichiers de la t\xE2che","auto.c5e8306a511f":"Titre de la t\xE2che","auto.c7f73bb54d92":"Param\xE8tres","auto.cd7800da7f4f":"Heure de fin","auto.cec28cbe4204":"Aucune t\xE2che","auto.cf3d0c76d559":"To-Do: rouvrir une t\xE2che","auto.d2f76731e1e1":"Vue confortable","auto.e0345e9d3092":"Rechercher des t\xE2ches","auto.e3719eae891e":"Vue compacte","auto.edbe7ad07b4a":"Ouvrir To-Do","auto.f6fdbe48dc54":"Supprimer","auto.f783bdbe8fa8":"S\xE9ances de concentration","auto.f93fb4b1ab19":"Effacer le filtre de date du calendrier","auto.fb3a16f382f8":"Copier le lien Valley","auto.fdebf6672120":"\xC0 faire","guard.preset.ask-for-writes":"Demander avant d\u2019\xE9crire","guard.preset.blocked":"Bloqu\xE9","guard.preset.read-only":"Lecture seule","guard.preset.recommended":"Recommand\xE9","manifest.description":"Gestionnaire de t\xE2ches structur\xE9 : navigateur dans la barre lat\xE9rale gauche, liste par fichier \xE0 droite, minuteur de concentration en pied de page et une page compl\xE8te avec des sections repliables En retard/Aujourd\u2019hui/\xC0 venir.","manifest.name":"T\xE2ches","markdown.examples.allTasks":"Toutes les t\xE2ches","markdown.examples.completedTasks":"T\xE2ches termin\xE9es","markdown.examples.dayTasks":"T\xE2ches du jour","markdown.examples.filtered":"R\xE9sultats filtr\xE9s","markdown.examples.openTasks":"T\xE2ches ouvertes","markdown.examples.overdueTasks":"T\xE2ches en retard","markdown.examples.weekTasks":"T\xE2ches de cette semaine","plugin.todo.notification.reminder":"Rappel de t\xE2che","plugin.todo.notification.reminderDesc":"Annonce une t\xE2che dat\xE9e \xE0 l\u2019heure de son rappel, m\xEAme toutes fen\xEAtres ferm\xE9es.","todo.action.edit":"Modifier","todo.action.openAttachment":"Pi\xE8ce jointe","todo.action.openInTodo":"Ouvrir dans To-Do","todo.action.openLink":"Lien","todo.action.openNote":"Ouvrir la note","todo.action.showOnMap":"Afficher sur la carte","todo.activity":"Activit\xE9","todo.addAttachment":"Ajouter une pi\xE8ce jointe","todo.attachmentTasks.noFile":"Ouvrez une pi\xE8ce jointe pour voir ses t\xE2ches","todo.attachmentTasks.none":"Aucune t\xE2che pour cette pi\xE8ce jointe","todo.attachmentTasks.title":"T\xE2ches","todo.attachments":"Pi\xE8ces jointes","todo.breakdown.daily":"Quotidien","todo.breakdown.monthly":"Mensuel","todo.breakdown.noDate":"Sans date","todo.breakdown.weekLabel":"Semaine {{count}} \xB7 {{p0}}","todo.breakdown.weekly":"Hebdomadaire","todo.chip.all":"Toutes","todo.chip.noGroup":"Sans groupe","todo.command.editFields":"To-Do: Modifier les champs d\u2019une t\xE2che","todo.command.get":"To-Do: Lire une t\xE2che","todo.command.openTask":"To-Do: Ouvrir une t\xE2che","todo.completed.hide":"Masquer les termin\xE9es","todo.completed.show":"Afficher les termin\xE9es","todo.completed.showAll":"Tout afficher","todo.delete.message":"sera d\xE9finitivement supprim\xE9e.","todo.delete.title":"Supprimer la t\xE2che ?","todo.details":"D\xE9tails","todo.due.overdue":"En retard","todo.due.today":"Aujourd'hui","todo.due.tomorrow":"Demain","todo.due.yesterday":"Hier","todo.edit.done":"Termin\xE9","todo.edit.group":"Groupe","todo.edit.notes":"Notes","todo.edit.schedule":"Planification","todo.edit.tags":"\xC9tiquettes","todo.edit.title":"Modifier la t\xE2che","todo.error.saveDraft":"Impossible d\u2019enregistrer la t\xE2che. Votre brouillon est conserv\xE9 ; modifiez-le pour r\xE9essayer.","todo.fab.newTodo":"Nouvelle t\xE2che","todo.fab.newTodoIn":"Nouvelle t\xE2che dans\u2026","todo.fewerFiles":"Afficher moins","todo.field.actualMinutes":"Minutes suivies","todo.field.attachments":"Pi\xE8ces jointes","todo.field.color":"Couleur","todo.field.completed":"Termin\xE9","todo.field.createdAt":"Cr\xE9\xE9","todo.field.dueDate":"Date d'\xE9ch\xE9ance","todo.field.endDate":"Date de fin","todo.field.endTime":"Heure de fin","todo.field.estimatedMinutes":"Minutes estim\xE9es","todo.field.filePath":"Fichier li\xE9","todo.field.flagged":"Marqu\xE9","todo.field.group":"Groupe","todo.field.history":"Historique du temps","todo.field.id":"Identifiant de la t\xE2che","todo.field.location":"Lieu","todo.field.note":"Notes","todo.field.priority":"Priorit\xE9","todo.field.remindAt":"Rappel","todo.field.reminderFiredAt":"Rappel envoy\xE9","todo.field.startTime":"Heure de d\xE9but","todo.field.status":"Statut","todo.field.statusHistory":"Historique du statut","todo.field.tags":"\xC9tiquettes","todo.field.title":"Titre","todo.field.updatedAt":"Mis \xE0 jour","todo.field.urls":"Liens","todo.fileKind.audio":"Audio","todo.fileKind.code":"Fichier source","todo.fileKind.csv":"Feuille de calcul","todo.fileKind.file":"Fichier","todo.fileKind.generic":"Fichier {{p0}}","todo.fileKind.image":"Image","todo.fileKind.json":"Fichier JSON","todo.fileKind.model3d":"Mod\xE8le 3D","todo.fileKind.pdf":"Document PDF","todo.fileKind.powerpoint":"Pr\xE9sentation","todo.fileKind.text":"Document texte","todo.fileKind.video":"Vid\xE9o","todo.fileKind.word":"Document Word","todo.filters":"Filtres","todo.filters.completed":"Accompli","todo.filters.sort":"Trier par","todo.filters.statusAndCompleted":"Statuts et termin\xE9es","todo.filters.statuses":"Statuts","todo.flag":"Marquer","todo.flagged":"Marqu\xE9e","todo.group.add":"Ajouter","todo.group.cancel":"Annuler","todo.group.deselectAll":"Tout d\xE9s\xE9lectionner","todo.group.manage":"G\xE9rer les groupes","todo.group.selectAll":"Tout s\xE9lectionner","todo.linkedFile":"Fichier li\xE9","todo.location":"Lieu","todo.locationPlaceholder":"Rechercher un lieu\u2026","todo.menu.moveGroup":"D\xE9placer vers le groupe","todo.menu.reschedule":"Replanifier","todo.moreFiles":"+{{p0}} de plus","todo.newTodoIn":"Nouvelle t\xE2che dans {{p0}}","todo.openInCalendar":"Afficher {{p0}} dans le calendrier","todo.openLocation":"Afficher sur la carte","todo.openLocationOf":"Afficher {{p0}} sur la carte","todo.priority.high":"\xC9lev\xE9e","todo.priority.highMeta":"Priorit\xE9 \xE9lev\xE9e","todo.priority.low":"Faible","todo.priority.lowMeta":"Priorit\xE9 faible","todo.priority.medium":"Moyenne","todo.priority.mediumMeta":"Priorit\xE9 moyenne","todo.priority.none":"Aucune","todo.priority.noneMeta":"Sans priorit\xE9","todo.reminderSet":"Rappel d\xE9fini","todo.removeAttachment":"Retirer la pi\xE8ce jointe","todo.removeAttachmentOf":"Retirer {{p0}}","todo.removeLocation":"Supprimer le lieu","todo.removeUrl":"Supprimer le lien","todo.removeUrlOf":"Supprimer le lien {{p0}}","todo.section.someday":"Un jour","todo.section.upcoming":"\xC0 venir","todo.settings.dateBreakdown":"R\xE9partition par date","todo.settings.dateBreakdownDesc":"Organise les panneaux \xE9troits par mois, semaine civile ou jour.","todo.settings.display":"Affichage","todo.settings.smartListReorder":"R\xE9ordonner la liste intelligente","todo.settings.smartLists":"Listes intelligentes","todo.settings.smartListsDesc":"Faites glisser pour r\xE9ordonner, choisissez une couleur et d\xE9sactivez les listes inutilis\xE9es.","todo.settings.statusAdd":"Ajouter un statut","todo.settings.statusColor":"Couleur de {{p0}}","todo.settings.statusLocked":"Statut verrouill\xE9","todo.settings.statusReorder":"R\xE9ordonner le statut","todo.settings.statusShow":"Afficher {{p0}}","todo.settings.statuses":"Statuts","todo.settings.statusesDesc":"\xC0 faire et Accompli sont toujours disponibles. Faites glisser les autres pour les r\xE9ordonner ou d\xE9sactivez-les.","todo.sort.created":"Cr\xE9\xE9","todo.sort.due":"Exigible","todo.sort.name":"Nom","todo.sort.priority":"Priorit\xE9","todo.sort.updated":"Mis \xE0 jour","todo.status.canceled":"Annul\xE9","todo.status.completed":"Accompli","todo.status.deferred":"Report\xE9","todo.status.delegated":"D\xE9l\xE9gu\xE9","todo.status.inProgress":"En cours","todo.status.onHold":"En pause","todo.status.todo":"\xC0 faire","todo.status.waiting":"En attente","todo.swipe.date":"Date et heure","todo.swipe.delete":"Supprimer","todo.swipe.flag":"Marquer","todo.swipe.thisWeekend":"Ce week-end","todo.swipe.tomorrow":"Demain","todo.swipe.unflag":"Retirer la marque","todo.undo.add":'Ajouter la t\xE2che "{{title}}"',"todo.undo.delete":"Supprimer la t\xE2che \xAB {{title}} \xBB","todo.undo.edit":'Modifier la t\xE2che "{{title}}"',"todo.url":"URL","todo.urlPlaceholder":"https://\u2026","todo.view.all":"Tout","todo.view.completed":"Termin\xE9","todo.view.flagged":"Marqu\xE9","todo.view.groups":"Groupes","todo.view.myLists":"Groupes","todo.view.expandGroup":"Afficher les sous-groupes de {{p0}}","todo.view.collapseGroup":"Masquer les sous-groupes de {{p0}}","todo.view.expandAllGroups":"D\xE9plier tous les groupes","todo.view.collapseAllGroups":"Replier tous les groupes","todo.view.scheduled":"Planifi\xE9","todo.view.selectedGroups":"{{count}} groupes","todo.view.today":"Aujourd'hui","todo.compose.addTags":"Ajouter des tags","todo.compose.addDate":"Ajouter une date","todo.compose.time":"Heure","todo.compose.removeTag":"Supprimer le tag {{tag}}","workflow.delivery.title":"\xC9v\xE9nement du workflow indisponible","workflow.delivery.message":"Vos modifications ont \xE9t\xE9 enregistr\xE9es et peuvent \xEAtre annul\xE9es. Un d\xE9clencheur du workflow n\u2019a pas pu \xEAtre transmis ; les actions automatiques peuvent ne pas avoir \xE9t\xE9 ex\xE9cut\xE9es.","workflow.delivery.close":"Fermer","reminders.title":"Rappels","reminders.default":"Par d\xE9faut du plugin","reminders.off":"D\xE9sactiv\xE9","reminders.custom":"Personnalis\xE9","reminders.time":"Heure du rappel","notification.open":"Ouvrir","notification.complete":"Marquer termin\xE9","notification.snooze":"Reporter","notification.minutes":"{{count}} minutes","notification.reminder":"Rappel d\u2019\xE9v\xE9nement","bookmark.view":"T\xE2ches et filtres","bookmark.item":"\xC9l\xE9ment s\xE9lectionn\xE9","auto.20202e09f4e0":"Task completed. Uses committed owner data and authenticated causation.","auto.3bf3805df678":"Attachment task presentation","auto.411ea6e526e9":"Smart lists","auto.41574d6657d9":"Reminder offsets in minutes","auto.4a1a01bd2416":"Task sort","auto.4bed336194a9":"Output","auto.4ce8cd62cc16":"Sidebar task presentation","auto.4cef5a0909e0":"Status filter","auto.50b8668b08e8":"Collapsed task groups","auto.5181762f1182":"Update task. Uses committed owner data and authenticated causation.","auto.5faa59d4bc37":"Result","auto.61b1d6d25f39":"Create task. Uses committed owner data and authenticated causation.","auto.6cc253809c2c":"List tasks","auto.765923ca8842":"Scheduled date grouping","auto.786f4e1893c2":"Delete a local task only if its reviewed modification timestamp still matches. Reuses the owning backend and its reviewed revision checks.","auto.7d5a8fd14322":"Owner-managed runtime state; change it through the owning domain operation.","auto.868f6060f001":"Task updated. Uses committed owner data and authenticated causation.","auto.8db340a4c47c":"Task statuses","auto.922ab0bc03db":"Show completed tasks","auto.9df0e9dafd9b":"Get task","auto.a760f6b812c8":"Get task. Uses committed owner data and authenticated causation.","auto.af20ec58720a":"Complete task","auto.afa852bced4d":"Selected task view","auto.b568d47f2e24":"Input","auto.bb5c306dd985":"Task created. Uses committed owner data and authenticated causation.","auto.cb5e5cd36c6e":"Task search text","auto.de64ae0d4886":"Update task","auto.f0050e6494ed":"List tasks. Uses committed owner data and authenticated causation.","auto.f1f1450ff80a":"Create task","auto.f3f8f99f026e":"Delete a local task only if its reviewed modification timestamp still matches","auto.f73559510ee1":"Complete task. Uses committed owner data and authenticated causation.","todo.table.title":"Titre","todo.table.status":"Statut","todo.table.priority":"Priorit\xE9","todo.table.due":"\xC9ch\xE9ance","todo.table.group":"Groupe","todo.table.tags":"\xC9tiquettes","todo.table.note":"Notes","todo.table.location":"Lieu","todo.table.taskCount":"{{count}} t\xE2ches","todo.table.oneTask":"1 t\xE2che","todo.table.toggleColumns":"Afficher ou masquer les colonnes","todo.table.filterPlaceholder":"Filtrer les t\xE2ches\u2026","todo.table.selectedCount":"{{count}} s\xE9lectionn\xE9es","todo.table.complete":"Terminer","todo.table.deleteTitle":"Supprimer {{count}} t\xE2ches ?","todo.table.deleteMessage":"Les {{count}} t\xE2ches s\xE9lectionn\xE9es seront d\xE9finitivement supprim\xE9es.","todo.table.rowsPerPage":"Lignes par page","todo.table.page":"Page {{page}} sur {{pages}}","todo.table.firstPage":"Aller \xE0 la premi\xE8re page","todo.table.previousPage":"Aller \xE0 la page pr\xE9c\xE9dente","todo.table.nextPage":"Aller \xE0 la page suivante","todo.table.lastPage":"Aller \xE0 la derni\xE8re page","todo.table.empty":"Aucun r\xE9sultat.","todo.settings.section.lists":"Listes et statuts","todo.settings.section.groups":"Groupes","todo.settings.smartListColor":"Couleur de {{p0}}","todo.settings.smartListShow":"Afficher {{p0}}","todo.settings.statusText":"Couleur du texte de {{p0}}","todo.settings.textAuto":"Auto","todo.settings.textWhite":"Blanc","todo.settings.textBlack":"Noir","todo.settings.colStatus":"Statut","todo.settings.colColor":"Couleur","todo.settings.colText":"Texte","todo.settings.colShow":"Afficher","reminders.defaultTitle":"Rappel par d\xE9faut","reminders.defaultDesc":"Utilis\xE9 pour les t\xE2ches avec une heure, sauf si la t\xE2che d\xE9finit le sien.","todo.filters.title":"Filtrer","todo.view.week":"Cette semaine","todo.settings.colList":"Liste","todo.settings.statusStrike":"Barrer {{p0}}","todo.settings.colStrike":"Barr\xE9","todo.table.reorderColumn":"R\xE9ordonner {{p0}}","todo.filters.quickAll":"Afficher tous les statuts","todo.filters.quickOpen":"Afficher uniquement les statuts non termin\xE9s","todo.filters.quickDone":"Afficher uniquement Accompli et Annul\xE9","todo.table.resizeColumn":"Redimensionner {{p0}} (double-clic pour r\xE9initialiser)","todo.table.newRow":"Nouvelle t\xE2che \u2014 saisissez ou collez plusieurs lignes","todo.table.completedCount":"{{count}} accomplies","todo.table.editTitle":"Modifier le titre de {{p0}}","todo.table.editCell":"Modifier {{p0}}","todo.compose.addPlace":"Ajouter un lieu","todo.settings.statusNew":"Nom du nouveau statut","todo.settings.statusNewPlaceholder":"Nouveau statut","todo.settings.statusName":"Nom du statut","todo.settings.statusDone":"{{p0}} compte comme termin\xE9","todo.settings.statusDelete":"Supprimer {{p0}}","todo.settings.statusDeleteTitle":"Supprimer le statut \xAB {{p0}} \xBB ?","todo.settings.statusDeleteMoves":"{{count}} t\xE2ches avec ce statut passeront \xE0 {{p0}}.","todo.settings.statusDeleteUnused":"Aucune t\xE2che n\u2019utilise ce statut.","todo.settings.localGroups":"Groupes propres \xE0 T\xE2ches","todo.settings.localGroupsDesc":"R\xE9serv\xE9s \xE0 T\xE2ches : cr\xE9ez-les, renommez-les, colorez-les et r\xE9organisez-les ici.","todo.settings.useSharedGroups":"Groupes partag\xE9s","todo.settings.useSharedGroupsDesc":"Groupes qu\u2019utilisent aussi Calendrier, Contacts et Espaces de travail. Une modification ici les modifie partout.","todo.settings.useLocalGroups":"Groupes propres \xE0 T\xE2ches","todo.settings.useLocalGroupsDesc":"Groupes qui n\u2019existent que dans T\xE2ches. Aucun autre plugin ne les voit.","todo.settings.localGroupName":"Nom","todo.settings.localGroupColor":"Couleur de {{p0}}","todo.settings.localGroupDelete":"Supprimer {{p0}}","todo.settings.localGroupRemove":"Supprimer le groupe","todo.settings.localGroupRemoveBlocked":"Encore utilis\xE9 par {{count}} t\xE2ches \u2014 d\xE9placez-les dans un autre groupe pour le supprimer","todo.settings.localGroupNew":"Nouveau groupe To-Do","todo.settings.localGroupAdd":"Ajouter","todo.settings.localGroupsSetting":"Groupes To-Do individuels","todo.settings.collapsedGroupsSetting":"Groupes repli\xE9s de la barre lat\xE9rale","todo.settings.groupOrderSetting":"Ordre des groupes de la barre lat\xE9rale","todo.settings.localGroupUsage":"{{count}} t\xE2ches utilisent ce groupe","todo.settings.localGroupNewColor":"Couleur du nouveau groupe","todo.settings.localGroupDuplicate":"Un groupe portant ce nom existe d\xE9j\xE0.","todo.settings.localSubgroupAdd":"Ajouter un sous-groupe","todo.settings.localSubgroupAddTo":"Ajouter un sous-groupe \xE0 {{p0}}","todo.settings.localSubgroupNew":"Nouveau sous-groupe","todo.settings.localGroupRemoveSubgroups":"Contient encore des sous-groupes \u2014 supprimez-les ou d\xE9placez-les d\u2019abord","todo.location.searching":"Recherche\u2026","todo.location.noResults":"Aucun lieu trouv\xE9. Appuyez sur Entr\xE9e pour garder le texte.","todo.location.failed":"Recherche de lieux indisponible. Appuyez sur Entr\xE9e pour garder le texte.","todo.sheet.notesPlaceholder":"Notes","todo.sheet.date":"Date","todo.sheet.place":"Lieu","todo.sheet.attachment":"Pi\xE8ce jointe","todo.sheet.link":"Lien","todo.sheet.unlinkFile":"Dissocier le fichier","todo.file.searchAttachment":"Rechercher un fichier \xE0 joindre","todo.file.searchLinked":"Rechercher le fichier li\xE9 \xE0 cette t\xE2che","todo.file.noResults":"Aucun fichier correspondant.","todo.settings.statusIcon":"Ic\xF4ne du statut","todo.settings.statusIconOf":"Ic\xF4ne de {{p0}}","todo.settings.statusIconHint":"Cliquez \xE0 nouveau sur l\u2019ic\xF4ne choisie pour revenir \xE0 l\u2019ic\xF4ne propre au statut. Ajoutez des fichiers SVG dans {{p0}} ; le nom du fichier est le nom de l\u2019ic\xF4ne.","todo.settings.statusesDescAll":"\xC0 faire et Accompli viennent toujours en premier, gardent leurs propres ic\xF4nes et ne peuvent pas \xEAtre supprim\xE9s. Chaque statut peut \xEAtre renomm\xE9 et changer de couleur ; les autres peuvent aussi recevoir une ic\xF4ne, compter comme termin\xE9s, \xEAtre r\xE9ordonn\xE9s, d\xE9sactiv\xE9s ou supprim\xE9s.","todo.settings.colIcon":"Ic\xF4ne","todo.settings.colDone":"Compte comme termin\xE9","todo.settings.statusRestore":"Restaurer {{count}} statuts int\xE9gr\xE9s supprim\xE9s","reminders.timeBefore":"D\xE9lai avant (hh:mm)","reminders.timeBeforeDesc":"Combien de temps avant le d\xE9but de la t\xE2che, par exemple 00:10 ou 01:30.","reminders.timeInvalid":"Saisissez heures et minutes comme 00:10 (minutes 00\u201359, au plus 168:00).","todo.info.todayTodo":"Aujourd\u2019hui \xE0 faire","todo.info.todayCompleted":"Aujourd\u2019hui termin\xE9es","todo.info.weekTodo":"Cette semaine \xE0 faire","todo.info.weekCompleted":"Cette semaine termin\xE9es","todo.info.allTodo":"Toutes \xE0 faire","todo.info.allCompleted":"Toutes termin\xE9es","todo.task.tab":"T\xE2che","todo.task.empty":"S\xE9lectionnez une t\xE2che dans le tableau pour la voir ici.","todo.task.mapCredit":"\xA9 Contributeurs OpenStreetMap","todo.task.mapOf":"Carte de {{p0}}","todo.task.zoomIn":"Zoom avant","todo.task.zoomOut":"Zoom arri\xE8re","todo.schedule.end":"Fin","todo.schedule.sameDay":"M\xEAme jour","todo.schedule.start":"D\xE9but"};var Tl={"auto.006b85a57ddf":"\u6CA1\u6709\u5339\u914D\u7684\u5F85\u529E\u4E8B\u9879","auto.01e635f27ec2":"\u964D\u5E8F","auto.0379f3c75faa":"To-Do\uFF1A\u7F16\u8F91\u4EFB\u52A1","auto.047d10fd5b0e":"\u5F85\u529E\u4E8B\u9879\u9009\u9879","auto.090ec5f560fc":"\u4EFB\u52A1","auto.0b2982c66cec":"\u4EFB\u52A1\u6807\u7B7E","auto.112f17ac556e":"To-Do\uFF1A\u5217\u51FA\u4EFB\u52A1","auto.13816aca9c25":"\u5B8C\u6210{{p0}}","auto.184c39d1837f":"\u65B0\u5F85\u529E\u4E8B\u9879\u6807\u9898","auto.25097a85052b":"\u6253\u5F00To-Do\u9875\u9762","auto.2fb86192bd77":"To-Do\uFF1A\u5B8C\u6210\u4EFB\u52A1","auto.303631ca5c86":"\u641C\u7D22\u4F60\u7684\u5F85\u529E\u6807\u9898\u3001\u5907\u6CE8\u548C\u6807\u7B7E\u3002","auto.3218ad8a4865":"\u4EFB\u52A1\u94FE\u63A5","auto.33ce417454bf":"\u52A0\u8F7D\u4E2D\u2026","auto.34656b383dd3":"To-Do\uFF1A\u5217\u51FA\u7EC4","auto.34d1bc4daccf":"To-Do\uFF1A\u6DFB\u52A0\u4EFB\u52A1","auto.3fc72a0701ff":"To-Do\uFF1A\u5B8C\u6210\u4EFB\u52A1\uFF08\u5B8C\u6210\uFF09","auto.496cd6a42238":"To-Do\uFF1A\u641C\u7D22\u4EFB\u52A1","auto.4fee0a06b6e4":"\u5347\u5E8F","auto.5301648dcf6b":"\u7F16\u8F91","auto.584186da6898":"\u4EFB\u52A1\u9644\u4EF6","auto.63e08dc2a4e3":"\u5BF9\u5F85\u529E\u4E8B\u9879\u8FDB\u884C\u6392\u5E8F","auto.664764d2200b":"To-Do\uFF1A\u8BBE\u7F6E\u4EFB\u52A1\u72B6\u6001","auto.67300d0fed7c":"\u6E05\u9664\u641C\u7D22","auto.6bf5da9c080b":"\u9009\u9879","auto.70ceb3f38ee9":"\u72B6\u6001\u5386\u53F2\u8BB0\u5F55","auto.77dfd2135f4d":"\u53D6\u6D88","auto.798b29fa6c05":"To-Do\uFF1A\u5220\u9664\u4EFB\u52A1","auto.7be377261c61":"\u641C\u7D22\u5F85\u529E\u4E8B\u9879\u2026 (#tag)","auto.886cbff9d9df":"\u4F18\u5148\u7EA7","auto.88d8206d586a":"\u5F00\u59CB\u65F6\u95F4","auto.a93c9cdad41c":"\u8FD9\u91CC\u4EC0\u4E48\u90FD\u6CA1\u6709\u2014\u2014\u4E00\u5207\u90FD\u6E05\u695A\u4E86\u3002","auto.b5868978587a":"\u52A0\u8F7D\u5F85\u529E\u4E8B\u9879","auto.bae7d5be7082":"\u72B6\u6001","auto.c274dabfd0fe":"\u65B0\u5F85\u529E\u4E8B\u9879","auto.c509ffcf5b5c":"\u5F85\u529E\u4E8B\u9879\u6587\u4EF6","auto.c5e8306a511f":"\u5F85\u529E\u4E8B\u9879\u6807\u9898","auto.c7f73bb54d92":"\u8BBE\u7F6E","auto.cd7800da7f4f":"\u7ED3\u675F\u65F6\u95F4","auto.cec28cbe4204":"\u6CA1\u6709\u5F85\u529E\u4E8B\u9879","auto.cf3d0c76d559":"To-Do\uFF1A\u91CD\u65B0\u6253\u5F00\u4EFB\u52A1","auto.d2f76731e1e1":"\u8212\u9002\u7684\u89C6\u91CE","auto.e0345e9d3092":"\u641C\u7D22\u5F85\u529E\u4E8B\u9879","auto.e3719eae891e":"\u7D27\u51D1\u89C6\u56FE","auto.edbe7ad07b4a":"\u6253\u5F00To-Do","auto.f6fdbe48dc54":"\u5220\u9664","auto.f783bdbe8fa8":"\u7126\u70B9\u4F1A\u8BAE","auto.f93fb4b1ab19":"\u6E05\u9664\u65E5\u5386\u65E5\u671F\u8FC7\u6EE4\u5668","auto.fb3a16f382f8":"\u590D\u5236 Valley \u94FE\u63A5","auto.fdebf6672120":"\u5F85\u529E\u4E8B\u9879","guard.preset.ask-for-writes":"\u5199\u5165\u524D\u8BE2\u95EE","guard.preset.blocked":"\u5DF2\u963B\u6B62","guard.preset.read-only":"\u53EA\u8BFB","guard.preset.recommended":"\u63A8\u8350","manifest.description":"\u7ED3\u6784\u5316\u4EFB\u52A1\u7BA1\u7406\uFF1A\u5DE6\u4FA7\u680F\u6D4F\u89C8\u5668\u3001\u53F3\u4FA7\u680F\u6309\u6587\u4EF6\u5217\u8868\u3001\u9875\u811A\u4E13\u6CE8\u8BA1\u65F6\u5668\uFF0C\u4EE5\u53CA\u5E26\u53EF\u6298\u53E0\u7684\u903E\u671F/\u4ECA\u5929/\u5373\u5C06\u5230\u6765\u5206\u533A\u7684\u5B8C\u6574\u5DE5\u4F5C\u533A\u9875\u9762\u3002","manifest.name":"\u5F85\u529E\u4E8B\u9879","markdown.examples.allTasks":"\u6240\u6709\u4EFB\u52A1","markdown.examples.completedTasks":"\u5DF2\u5B8C\u6210\u4EFB\u52A1","markdown.examples.dayTasks":"\u4ECA\u65E5\u5230\u671F\u4EFB\u52A1","markdown.examples.filtered":"\u7B5B\u9009\u7ED3\u679C","markdown.examples.openTasks":"\u672A\u5B8C\u6210\u4EFB\u52A1","markdown.examples.overdueTasks":"\u903E\u671F\u4EFB\u52A1","markdown.examples.weekTasks":"\u672C\u5468\u5230\u671F\u4EFB\u52A1","plugin.todo.notification.reminder":"\u5F85\u529E\u63D0\u9192","plugin.todo.notification.reminderDesc":"\u5728\u63D0\u9192\u65F6\u95F4\u63D0\u793A\u5E26\u65E5\u671F\u7684\u5F85\u529E\uFF0C\u5373\u4F7F\u5173\u95ED\u6240\u6709\u7A97\u53E3\u4E5F\u4F1A\u89E6\u53D1\u3002","todo.action.edit":"\u7F16\u8F91","todo.action.openAttachment":"\u9644\u4EF6","todo.action.openInTodo":"\u5728\u5F85\u529E\u4E2D\u6253\u5F00","todo.action.openLink":"\u94FE\u63A5","todo.action.openNote":"\u6253\u5F00\u7B14\u8BB0","todo.action.showOnMap":"\u5728\u5730\u56FE\u4E0A\u663E\u793A","todo.activity":"\u6D3B\u52A8","todo.addAttachment":"\u6DFB\u52A0\u9644\u4EF6","todo.attachmentTasks.noFile":"\u6253\u5F00\u9644\u4EF6\u4EE5\u67E5\u770B\u5176\u5F85\u529E\u4E8B\u9879","todo.attachmentTasks.none":"\u6B64\u9644\u4EF6\u6CA1\u6709\u5F85\u529E\u4E8B\u9879","todo.attachmentTasks.title":"\u5F85\u529E\u4E8B\u9879","todo.attachments":"\u9644\u4EF6","todo.breakdown.daily":"\u6309\u65E5","todo.breakdown.monthly":"\u6309\u6708","todo.breakdown.noDate":"\u65E0\u65E5\u671F","todo.breakdown.weekLabel":"\u7B2C {{count}} \u5468 \xB7 {{p0}}","todo.breakdown.weekly":"\u6309\u5468","todo.chip.all":"\u5168\u90E8","todo.chip.noGroup":"\u65E0\u5206\u7EC4","todo.command.editFields":"\u5F85\u529E\uFF1A\u7F16\u8F91\u4EFB\u52A1\u5B57\u6BB5","todo.command.get":"\u5F85\u529E\uFF1A\u83B7\u53D6\u4EFB\u52A1","todo.command.openTask":"\u5F85\u529E\uFF1A\u6253\u5F00\u4EFB\u52A1","todo.completed.hide":"\u9690\u85CF\u5DF2\u5B8C\u6210","todo.completed.show":"\u663E\u793A\u5DF2\u5B8C\u6210","todo.completed.showAll":"\u663E\u793A\u5168\u90E8","todo.delete.message":"\u5C06\u88AB\u6C38\u4E45\u5220\u9664\u3002","todo.delete.title":"\u5220\u9664\u5F85\u529E\u4E8B\u9879\uFF1F","todo.details":"\u8BE6\u7EC6\u4FE1\u606F","todo.due.overdue":"\u903E\u671F","todo.due.today":"\u4ECA\u5929","todo.due.tomorrow":"\u660E\u5929","todo.due.yesterday":"\u6628\u5929","todo.edit.done":"\u5B8C\u6210","todo.edit.group":"\u5206\u7EC4","todo.edit.notes":"\u5907\u6CE8","todo.edit.schedule":"\u65E5\u7A0B","todo.edit.tags":"\u6807\u7B7E","todo.edit.title":"\u7F16\u8F91\u5F85\u529E\u4E8B\u9879","todo.error.saveDraft":"\u65E0\u6CD5\u4FDD\u5B58\u4EFB\u52A1\u3002\u60A8\u7684\u8349\u7A3F\u5DF2\u4FDD\u7559\uFF1B\u8BF7\u7F16\u8F91\u540E\u91CD\u8BD5\u3002","todo.fab.newTodo":"\u65B0\u5EFA\u5F85\u529E","todo.fab.newTodoIn":"\u65B0\u5EFA\u5F85\u529E\u4E8E\u2026","todo.fewerFiles":"\u6536\u8D77","todo.field.actualMinutes":"\u5DF2\u8BB0\u5F55\u5206\u949F\u6570","todo.field.attachments":"\u9644\u4EF6","todo.field.color":"\u989C\u8272","todo.field.completed":"\u5DF2\u5B8C\u6210","todo.field.createdAt":"\u5DF2\u521B\u5EFA","todo.field.dueDate":"\u622A\u6B62\u65E5\u671F","todo.field.endDate":"\u7ED3\u675F\u65E5\u671F","todo.field.endTime":"\u7ED3\u675F\u65F6\u95F4","todo.field.estimatedMinutes":"\u9884\u8BA1\u5206\u949F\u6570","todo.field.filePath":"\u94FE\u63A5\u7684\u6587\u4EF6","todo.field.flagged":"\u5DF2\u6807\u8BB0","todo.field.group":"\u5206\u7EC4","todo.field.history":"\u65F6\u95F4\u8BB0\u5F55","todo.field.id":"\u4EFB\u52A1\u6807\u8BC6","todo.field.location":"\u5730\u70B9","todo.field.note":"\u5907\u6CE8","todo.field.priority":"\u4F18\u5148\u4E8B\u9879","todo.field.remindAt":"\u63D0\u9192","todo.field.reminderFiredAt":"\u63D0\u9192\u5DF2\u53D1\u9001","todo.field.startTime":"\u5F00\u59CB\u65F6\u95F4","todo.field.status":"\u72B6\u6001","todo.field.statusHistory":"\u72B6\u6001\u5386\u53F2\u8BB0\u5F55","todo.field.tags":"\u6807\u7B7E","todo.field.title":"\u6807\u9898","todo.field.updatedAt":"\u5DF2\u66F4\u65B0","todo.field.urls":"\u94FE\u63A5","todo.fileKind.audio":"\u97F3\u9891","todo.fileKind.code":"\u6E90\u4EE3\u7801\u6587\u4EF6","todo.fileKind.csv":"\u7535\u5B50\u8868\u683C","todo.fileKind.file":"\u6587\u4EF6","todo.fileKind.generic":"{{p0}} \u6587\u4EF6","todo.fileKind.image":"\u56FE\u7247","todo.fileKind.json":"JSON \u6587\u4EF6","todo.fileKind.model3d":"3D \u6A21\u578B","todo.fileKind.pdf":"PDF \u6587\u6863","todo.fileKind.powerpoint":"\u6F14\u793A\u6587\u7A3F","todo.fileKind.text":"\u6587\u672C\u6587\u6863","todo.fileKind.video":"\u89C6\u9891","todo.fileKind.word":"Word \u6587\u6863","todo.filters":"\u7B5B\u9009","todo.filters.completed":"\u5DF2\u5B8C\u6210","todo.filters.sort":"\u6392\u5E8F\u65B9\u5F0F","todo.filters.statusAndCompleted":"\u72B6\u6001\u548C\u5DF2\u5B8C\u6210","todo.filters.statuses":"\u72B6\u6001","todo.flag":"\u6807\u8BB0","todo.flagged":"\u5DF2\u6807\u8BB0","todo.group.add":"\u6DFB\u52A0","todo.group.cancel":"\u53D6\u6D88","todo.group.deselectAll":"\u53D6\u6D88\u5168\u9009","todo.group.manage":"\u7BA1\u7406\u5206\u7EC4","todo.group.selectAll":"\u5168\u9009","todo.linkedFile":"\u94FE\u63A5\u7684\u6587\u4EF6","todo.location":"\u5730\u70B9","todo.locationPlaceholder":"\u641C\u7D22\u5730\u70B9\u2026","todo.menu.moveGroup":"\u79FB\u81F3\u5206\u7EC4","todo.menu.reschedule":"\u91CD\u65B0\u5B89\u6392","todo.moreFiles":"+{{p0}} \u4E2A","todo.newTodoIn":"\u5728 {{p0}} \u4E2D\u65B0\u5EFA\u5F85\u529E","todo.openInCalendar":"\u5728\u65E5\u5386\u4E2D\u663E\u793A {{p0}}","todo.openLocation":"\u5728\u5730\u56FE\u4E0A\u663E\u793A","todo.openLocationOf":"\u5728\u5730\u56FE\u4E0A\u663E\u793A {{p0}}","todo.priority.high":"\u9AD8","todo.priority.highMeta":"\u9AD8\u4F18\u5148\u7EA7","todo.priority.low":"\u4F4E","todo.priority.lowMeta":"\u4F4E\u4F18\u5148\u7EA7","todo.priority.medium":"\u4E2D","todo.priority.mediumMeta":"\u4E2D\u4F18\u5148\u7EA7","todo.priority.none":"\u65E0","todo.priority.noneMeta":"\u65E0\u4F18\u5148\u7EA7","todo.reminderSet":"\u5DF2\u8BBE\u7F6E\u63D0\u9192","todo.removeAttachment":"\u79FB\u9664\u9644\u4EF6","todo.removeAttachmentOf":"\u79FB\u9664 {{p0}}","todo.removeLocation":"\u79FB\u9664\u5730\u70B9","todo.removeUrl":"\u79FB\u9664\u94FE\u63A5","todo.removeUrlOf":"\u79FB\u9664\u94FE\u63A5 {{p0}}","todo.section.someday":"\u67D0\u5929","todo.section.upcoming":"\u5373\u5C06\u5230\u6765","todo.settings.dateBreakdown":"\u65E5\u671F\u5206\u7EC4","todo.settings.dateBreakdownDesc":"\u6309\u6708\u3001\u65E5\u5386\u5468\u6216\u65E5\u671F\u6574\u7406\u7A84\u7248\u5F85\u529E\u9762\u677F\u3002","todo.settings.display":"\u663E\u793A","todo.settings.smartListReorder":"\u91CD\u65B0\u6392\u5E8F\u667A\u80FD\u5217\u8868","todo.settings.smartLists":"\u667A\u80FD\u5217\u8868","todo.settings.smartListsDesc":"\u62D6\u52A8\u4EE5\u91CD\u65B0\u6392\u5E8F\uFF0C\u9009\u62E9\u989C\u8272\uFF0C\u5E76\u5173\u95ED\u4E0D\u4F7F\u7528\u7684\u5217\u8868\u3002","todo.settings.statusAdd":"\u6DFB\u52A0\u72B6\u6001","todo.settings.statusColor":"{{p0}} \u7684\u989C\u8272","todo.settings.statusLocked":"\u5DF2\u9501\u5B9A\u72B6\u6001","todo.settings.statusReorder":"\u91CD\u65B0\u6392\u5E8F\u72B6\u6001","todo.settings.statusShow":"\u663E\u793A {{p0}}","todo.settings.statuses":"\u72B6\u6001","todo.settings.statusesDesc":"\u5F85\u529E\u548C\u5DF2\u5B8C\u6210\u59CB\u7EC8\u53EF\u7528\u3002\u62D6\u52A8\u5176\u4ED6\u72B6\u6001\u4EE5\u91CD\u65B0\u6392\u5E8F\uFF0C\u6216\u5C06\u5176\u5173\u95ED\u3002","todo.sort.created":"\u5DF2\u521B\u5EFA","todo.sort.due":"\u5230\u671F\u7684","todo.sort.name":"\u59D3\u540D","todo.sort.priority":"\u4F18\u5148\u4E8B\u9879","todo.sort.updated":"\u5DF2\u66F4\u65B0","todo.status.canceled":"\u5DF2\u53D6\u6D88","todo.status.completed":"\u5DF2\u5B8C\u6210","todo.status.deferred":"\u5DF2\u63A8\u8FDF","todo.status.delegated":"\u5DF2\u59D4\u6D3E","todo.status.inProgress":"\u8FDB\u884C\u4E2D","todo.status.onHold":"\u6682\u7F13","todo.status.todo":"\u5F85\u529E","todo.status.waiting":"\u7B49\u5F85\u4E2D","todo.swipe.date":"\u65E5\u671F\u548C\u65F6\u95F4","todo.swipe.delete":"\u5220\u9664","todo.swipe.flag":"\u6807\u8BB0","todo.swipe.thisWeekend":"\u672C\u5468\u672B","todo.swipe.tomorrow":"\u660E\u5929","todo.swipe.unflag":"\u53D6\u6D88\u6807\u8BB0","todo.undo.add":"\u6DFB\u52A0\u5F85\u529E\u4E8B\u9879\u201C{{title}}\u201D","todo.undo.delete":"\u5220\u9664\u5F85\u529E\u4E8B\u9879\u201C{{title}}\u201D","todo.undo.edit":"\u7F16\u8F91\u5F85\u529E\u4E8B\u9879\u201C{{title}}\u201D","todo.url":"\u7F51\u5740","todo.urlPlaceholder":"https://\u2026","todo.view.all":"\u5168\u90E8","todo.view.completed":"\u5DF2\u5B8C\u6210","todo.view.flagged":"\u5DF2\u6807\u8BB0","todo.view.groups":"\u5206\u7EC4","todo.view.myLists":"\u5206\u7EC4","todo.view.expandGroup":"\u663E\u793A {{p0}} \u7684\u5B50\u5206\u7EC4","todo.view.collapseGroup":"\u9690\u85CF {{p0}} \u7684\u5B50\u5206\u7EC4","todo.view.expandAllGroups":"\u5C55\u5F00\u6240\u6709\u5206\u7EC4","todo.view.collapseAllGroups":"\u6298\u53E0\u6240\u6709\u5206\u7EC4","todo.view.scheduled":"\u5DF2\u8BA1\u5212","todo.view.selectedGroups":"{{count}} \u4E2A\u5206\u7EC4","todo.view.today":"\u4ECA\u5929","todo.compose.addTags":"\u6DFB\u52A0\u6807\u7B7E","todo.compose.addDate":"\u6DFB\u52A0\u65E5\u671F","todo.compose.time":"\u65F6\u95F4","todo.compose.removeTag":"\u79FB\u9664\u6807\u7B7E {{tag}}","workflow.delivery.title":"\u5DE5\u4F5C\u6D41\u4E8B\u4EF6\u4E0D\u53EF\u7528","workflow.delivery.message":"\u66F4\u6539\u5DF2\u4FDD\u5B58\uFF0C\u53EF\u4EE5\u64A4\u9500\u3002\u65E0\u6CD5\u4F20\u9012\u5DE5\u4F5C\u6D41\u89E6\u53D1\u4E8B\u4EF6\uFF0C\u56E0\u6B64\u81EA\u52A8\u64CD\u4F5C\u53EF\u80FD\u5C1A\u672A\u8FD0\u884C\u3002","workflow.delivery.close":"\u5173\u95ED","reminders.title":"\u63D0\u9192","reminders.default":"\u63D2\u4EF6\u9ED8\u8BA4\u503C","reminders.off":"\u5173\u95ED","reminders.custom":"\u81EA\u5B9A\u4E49","reminders.time":"\u63D0\u9192\u65F6\u95F4","notification.open":"\u6253\u5F00","notification.complete":"\u6807\u8BB0\u5B8C\u6210","notification.snooze":"\u7A0D\u540E\u63D0\u9192","notification.minutes":"{{count}} \u5206\u949F","notification.reminder":"\u65E5\u7A0B\u63D0\u9192","bookmark.view":"\u4EFB\u52A1\u4E0E\u7B5B\u9009","bookmark.item":"\u6240\u9009\u9879\u76EE","auto.20202e09f4e0":"Task completed. Uses committed owner data and authenticated causation.","auto.3bf3805df678":"Attachment task presentation","auto.411ea6e526e9":"Smart lists","auto.41574d6657d9":"Reminder offsets in minutes","auto.4a1a01bd2416":"Task sort","auto.4bed336194a9":"Output","auto.4ce8cd62cc16":"Sidebar task presentation","auto.4cef5a0909e0":"Status filter","auto.50b8668b08e8":"Collapsed task groups","auto.5181762f1182":"Update task. Uses committed owner data and authenticated causation.","auto.5faa59d4bc37":"Result","auto.61b1d6d25f39":"Create task. Uses committed owner data and authenticated causation.","auto.6cc253809c2c":"List tasks","auto.765923ca8842":"Scheduled date grouping","auto.786f4e1893c2":"Delete a local task only if its reviewed modification timestamp still matches. Reuses the owning backend and its reviewed revision checks.","auto.7d5a8fd14322":"Owner-managed runtime state; change it through the owning domain operation.","auto.868f6060f001":"Task updated. Uses committed owner data and authenticated causation.","auto.8db340a4c47c":"Task statuses","auto.922ab0bc03db":"Show completed tasks","auto.9df0e9dafd9b":"Get task","auto.a760f6b812c8":"Get task. Uses committed owner data and authenticated causation.","auto.af20ec58720a":"Complete task","auto.afa852bced4d":"Selected task view","auto.b568d47f2e24":"Input","auto.bb5c306dd985":"Task created. Uses committed owner data and authenticated causation.","auto.cb5e5cd36c6e":"Task search text","auto.de64ae0d4886":"Update task","auto.f0050e6494ed":"List tasks. Uses committed owner data and authenticated causation.","auto.f1f1450ff80a":"Create task","auto.f3f8f99f026e":"Delete a local task only if its reviewed modification timestamp still matches","auto.f73559510ee1":"Complete task. Uses committed owner data and authenticated causation.","todo.table.title":"\u6807\u9898","todo.table.status":"\u72B6\u6001","todo.table.priority":"\u4F18\u5148\u7EA7","todo.table.due":"\u622A\u6B62","todo.table.group":"\u5206\u7EC4","todo.table.tags":"\u6807\u7B7E","todo.table.note":"\u5907\u6CE8","todo.table.location":"\u5730\u70B9","todo.table.taskCount":"{{count}} \u4E2A\u4EFB\u52A1","todo.table.oneTask":"1 \u4E2A\u4EFB\u52A1","todo.table.toggleColumns":"\u663E\u793A\u6216\u9690\u85CF\u5217","todo.table.filterPlaceholder":"\u7B5B\u9009\u4EFB\u52A1\u2026","todo.table.selectedCount":"\u5DF2\u9009 {{count}} \u9879","todo.table.complete":"\u5B8C\u6210","todo.table.deleteTitle":"\u5220\u9664 {{count}} \u4E2A\u4EFB\u52A1\uFF1F","todo.table.deleteMessage":"\u6240\u9009\u7684 {{count}} \u4E2A\u4EFB\u52A1\u5C06\u88AB\u6C38\u4E45\u5220\u9664\u3002","todo.table.rowsPerPage":"\u6BCF\u9875\u884C\u6570","todo.table.page":"\u7B2C {{page}} \u9875\uFF0C\u5171 {{pages}} \u9875","todo.table.firstPage":"\u8F6C\u5230\u7B2C\u4E00\u9875","todo.table.previousPage":"\u8F6C\u5230\u4E0A\u4E00\u9875","todo.table.nextPage":"\u8F6C\u5230\u4E0B\u4E00\u9875","todo.table.lastPage":"\u8F6C\u5230\u6700\u540E\u4E00\u9875","todo.table.empty":"\u65E0\u7ED3\u679C\u3002","todo.settings.section.lists":"\u5217\u8868\u548C\u72B6\u6001","todo.settings.section.groups":"\u5206\u7EC4","todo.settings.smartListColor":"{{p0}} \u7684\u989C\u8272","todo.settings.smartListShow":"\u663E\u793A {{p0}}","todo.settings.statusText":"{{p0}} \u7684\u6587\u5B57\u989C\u8272","todo.settings.textAuto":"\u81EA\u52A8","todo.settings.textWhite":"\u767D\u8272","todo.settings.textBlack":"\u9ED1\u8272","todo.settings.colStatus":"\u72B6\u6001","todo.settings.colColor":"\u989C\u8272","todo.settings.colText":"\u6587\u5B57","todo.settings.colShow":"\u663E\u793A","reminders.defaultTitle":"\u9ED8\u8BA4\u63D0\u9192","reminders.defaultDesc":"\u7528\u4E8E\u6709\u65F6\u95F4\u7684\u4EFB\u52A1\uFF0C\u9664\u975E\u4EFB\u52A1\u8BBE\u7F6E\u4E86\u81EA\u5DF1\u7684\u63D0\u9192\u3002","todo.filters.title":"\u7B5B\u9009","todo.view.week":"\u672C\u5468","todo.settings.colList":"\u5217\u8868","todo.settings.statusStrike":"\u4E3A {{p0}} \u6DFB\u52A0\u5220\u9664\u7EBF","todo.settings.colStrike":"\u5220\u9664\u7EBF","todo.table.reorderColumn":"\u91CD\u65B0\u6392\u5E8F {{p0}}","todo.filters.quickAll":"\u663E\u793A\u6240\u6709\u72B6\u6001","todo.filters.quickOpen":"\u4EC5\u663E\u793A\u672A\u5B8C\u6210\u7684\u72B6\u6001","todo.filters.quickDone":"\u4EC5\u663E\u793A\u5DF2\u5B8C\u6210\u548C\u5DF2\u53D6\u6D88","todo.table.resizeColumn":"\u8C03\u6574 {{p0}} \u5BBD\u5EA6\uFF08\u53CC\u51FB\u91CD\u7F6E\uFF09","todo.table.newRow":"\u65B0\u4EFB\u52A1 \u2014 \u8F93\u5165\u6216\u7C98\u8D34\u591A\u884C","todo.table.completedCount":"{{count}} \u5DF2\u5B8C\u6210","todo.table.editTitle":"\u7F16\u8F91 {{p0}} \u7684\u6807\u9898","todo.table.editCell":"\u7F16\u8F91{{p0}}","todo.compose.addPlace":"\u6DFB\u52A0\u5730\u70B9","todo.settings.statusNew":"\u65B0\u72B6\u6001\u540D\u79F0","todo.settings.statusNewPlaceholder":"\u65B0\u72B6\u6001","todo.settings.statusName":"\u72B6\u6001\u540D\u79F0","todo.settings.statusDone":"{{p0}} \u89C6\u4E3A\u5DF2\u5B8C\u6210","todo.settings.statusDelete":"\u5220\u9664 {{p0}}","todo.settings.statusDeleteTitle":"\u5220\u9664\u72B6\u6001\u201C{{p0}}\u201D\uFF1F","todo.settings.statusDeleteMoves":"\u5904\u4E8E\u6B64\u72B6\u6001\u7684 {{count}} \u4E2A\u4EFB\u52A1\u5C06\u6539\u4E3A {{p0}}\u3002","todo.settings.statusDeleteUnused":"\u6CA1\u6709\u4EFB\u52A1\u4F7F\u7528\u6B64\u72B6\u6001\u3002","todo.settings.localGroups":"\u4EC5\u9650\u5F85\u529E\u4E8B\u9879\u7684\u5206\u7EC4","todo.settings.localGroupsDesc":"\u4EC5\u5C5E\u4E8E\u5F85\u529E\u4E8B\u9879\uFF1A\u5728\u6B64\u521B\u5EFA\u3001\u91CD\u547D\u540D\u3001\u7740\u8272\u548C\u6392\u5E8F\u3002","todo.settings.useSharedGroups":"\u5171\u4EAB\u5206\u7EC4","todo.settings.useSharedGroupsDesc":"\u65E5\u5386\u3001\u8054\u7CFB\u4EBA\u548C\u5DE5\u4F5C\u533A\u4E5F\u4F1A\u4F7F\u7528\u7684\u5206\u7EC4\u3002\u5728\u6B64\u5904\u7684\u66F4\u6539\u4F1A\u540C\u6B65\u5230\u6240\u6709\u5730\u65B9\u3002","todo.settings.useLocalGroups":"\u4EC5\u9650\u5F85\u529E\u4E8B\u9879\u7684\u5206\u7EC4","todo.settings.useLocalGroupsDesc":"\u4EC5\u5B58\u5728\u4E8E\u5F85\u529E\u4E8B\u9879\u4E2D\u7684\u5206\u7EC4\u3002\u5176\u4ED6\u63D2\u4EF6\u90FD\u770B\u4E0D\u5230\u5B83\u4EEC\u3002","todo.settings.localGroupName":"\u540D\u79F0","todo.settings.localGroupColor":"{{p0}} \u7684\u989C\u8272","todo.settings.localGroupDelete":"\u5220\u9664 {{p0}}","todo.settings.localGroupRemove":"\u79FB\u9664\u5206\u7EC4","todo.settings.localGroupRemoveBlocked":"\u4ECD\u6709 {{count}} \u4E2A\u4EFB\u52A1\u5728\u4F7F\u7528 \u2014 \u5C06\u5B83\u4EEC\u79FB\u5230\u5176\u4ED6\u5206\u7EC4\u540E\u624D\u80FD\u5220\u9664","todo.settings.localGroupNew":"\u65B0\u7684\u5F85\u529E\u5206\u7EC4","todo.settings.localGroupAdd":"\u6DFB\u52A0","todo.settings.localGroupsSetting":"\u72EC\u7ACB\u5F85\u529E\u5206\u7EC4","todo.settings.collapsedGroupsSetting":"\u4FA7\u8FB9\u680F\u4E2D\u6298\u53E0\u7684\u5206\u7EC4","todo.settings.groupOrderSetting":"\u4FA7\u8FB9\u680F\u5206\u7EC4\u7684\u987A\u5E8F","todo.settings.localGroupUsage":"{{count}} \u4E2A\u4EFB\u52A1\u4F7F\u7528\u6B64\u5206\u7EC4","todo.settings.localGroupNewColor":"\u65B0\u5206\u7EC4\u7684\u989C\u8272","todo.settings.localGroupDuplicate":"\u5DF2\u5B58\u5728\u540C\u540D\u5206\u7EC4\u3002","todo.settings.localSubgroupAdd":"\u6DFB\u52A0\u5B50\u5206\u7EC4","todo.settings.localSubgroupAddTo":"\u4E3A {{p0}} \u6DFB\u52A0\u5B50\u5206\u7EC4","todo.settings.localSubgroupNew":"\u65B0\u5B50\u5206\u7EC4","todo.settings.localGroupRemoveSubgroups":"\u4ECD\u6709\u5B50\u5206\u7EC4 \u2014 \u8BF7\u5148\u79FB\u9664\u6216\u79FB\u52A8\u5B83\u4EEC","todo.location.searching":"\u6B63\u5728\u641C\u7D22\u2026","todo.location.noResults":"\u672A\u627E\u5230\u5730\u70B9\u3002\u6309\u56DE\u8F66\u4FDD\u7559\u6587\u672C\u3002","todo.location.failed":"\u5730\u70B9\u641C\u7D22\u4E0D\u53EF\u7528\u3002\u6309\u56DE\u8F66\u4FDD\u7559\u6587\u672C\u3002","todo.sheet.notesPlaceholder":"\u5907\u6CE8","todo.sheet.date":"\u65E5\u671F","todo.sheet.place":"\u5730\u70B9","todo.sheet.attachment":"\u9644\u4EF6","todo.sheet.link":"\u94FE\u63A5","todo.sheet.unlinkFile":"\u53D6\u6D88\u5173\u8054\u6587\u4EF6","todo.file.searchAttachment":"\u67E5\u627E\u8981\u9644\u52A0\u7684\u6587\u4EF6","todo.file.searchLinked":"\u67E5\u627E\u6B64\u4EFB\u52A1\u6240\u5C5E\u7684\u6587\u4EF6","todo.file.noResults":"\u6CA1\u6709\u5339\u914D\u7684\u6587\u4EF6\u3002","todo.settings.statusIcon":"\u72B6\u6001\u56FE\u6807","todo.settings.statusIconOf":"{{p0}} \u7684\u56FE\u6807","todo.settings.statusIconHint":"\u518D\u6B21\u70B9\u51FB\u6240\u9009\u56FE\u6807\u5373\u53EF\u6062\u590D\u8BE5\u72B6\u6001\u81EA\u5E26\u7684\u56FE\u6807\u3002\u5C06 SVG \u6587\u4EF6\u6DFB\u52A0\u5230 {{p0}}\uFF1B\u6587\u4EF6\u540D\u5373\u56FE\u6807\u540D\u79F0\u3002","todo.settings.statusesDescAll":"\u201C\u5F85\u529E\u201D\u548C\u201C\u5DF2\u5B8C\u6210\u201D\u59CB\u7EC8\u6392\u5728\u6700\u524D\uFF0C\u4FDD\u7559\u5404\u81EA\u7684\u56FE\u6807\uFF0C\u4E14\u65E0\u6CD5\u5220\u9664\u3002\u6BCF\u4E2A\u72B6\u6001\u90FD\u53EF\u4EE5\u91CD\u547D\u540D\u548C\u66F4\u6539\u989C\u8272\uFF1B\u5176\u4ED6\u72B6\u6001\u8FD8\u53EF\u4EE5\u8BBE\u7F6E\u56FE\u6807\u3001\u6807\u8BB0\u4E3A\u5B8C\u6210\u3001\u91CD\u65B0\u6392\u5E8F\u3001\u5173\u95ED\u6216\u5220\u9664\u3002","todo.settings.colIcon":"\u56FE\u6807","todo.settings.colDone":"\u89C6\u4E3A\u5DF2\u5B8C\u6210","todo.settings.statusRestore":"\u6062\u590D {{count}} \u4E2A\u5DF2\u5220\u9664\u7684\u5185\u7F6E\u72B6\u6001","reminders.timeBefore":"\u63D0\u524D\u65F6\u95F4 (hh:mm)","reminders.timeBeforeDesc":"\u4EFB\u52A1\u5F00\u59CB\u524D\u591A\u4E45\uFF0C\u4F8B\u5982 00:10 \u6216 01:30\u3002","reminders.timeInvalid":"\u8BF7\u8F93\u5165\u5982 00:10 \u7684\u5C0F\u65F6\u548C\u5206\u949F\uFF08\u5206\u949F 00\u201359\uFF0C\u6700\u591A 168:00\uFF09\u3002","todo.info.todayTodo":"\u4ECA\u5929\u5F85\u529E","todo.info.todayCompleted":"\u4ECA\u5929\u5DF2\u5B8C\u6210","todo.info.weekTodo":"\u672C\u5468\u5F85\u529E","todo.info.weekCompleted":"\u672C\u5468\u5DF2\u5B8C\u6210","todo.info.allTodo":"\u5168\u90E8\u5F85\u529E","todo.info.allCompleted":"\u5168\u90E8\u5DF2\u5B8C\u6210","todo.task.tab":"\u4EFB\u52A1","todo.task.empty":"\u5728\u8868\u683C\u4E2D\u9009\u62E9\u4E00\u4E2A\u4EFB\u52A1\u5373\u53EF\u5728\u6B64\u67E5\u770B\u3002","todo.task.mapCredit":"\xA9 OpenStreetMap \u8D21\u732E\u8005","todo.task.mapOf":"{{p0}} \u7684\u5730\u56FE","todo.task.zoomIn":"\u653E\u5927","todo.task.zoomOut":"\u7F29\u5C0F","todo.schedule.end":"\u7ED3\u675F","todo.schedule.sameDay":"\u540C\u4E00\u5929","todo.schedule.start":"\u5F00\u59CB"};var kl={en:yl,de:wl,es:vl,fr:xl,"zh-CN":Tl};function Vs(e,t){return(kl.en[e]??e).replace(/\{\{([^}]+)\}\}/g,(n,s)=>String(t?.[s]??""))}var Sl=Vs,El=Vs;function Al(e){e.ui.registerCatalogs(kl),El=(t,r)=>{let n=e.ui.t(t,r);return n===t?Vs(t,r):n}}function d(e,t){return El(e,t)}var Dl={open:"todo.status.todo",inprogress:"todo.status.inProgress",waiting:"todo.status.waiting",onhold:"todo.status.onHold",delegated:"todo.status.delegated",deferred:"todo.status.deferred",completed:"todo.status.completed",canceled:"todo.status.canceled"},If={normal:"todo.priority.none",low:"todo.priority.low",medium:"todo.priority.medium",high:"todo.priority.high"},Nf={normal:"todo.priority.noneMeta",low:"todo.priority.lowMeta",medium:"todo.priority.mediumMeta",high:"todo.priority.highMeta"},Cl=()=>{};function Il(e){Cl=e}function Nl(e){let t=Dl[e];return t?d(t):e}function dt(e,t=""){if(e===null||e==="open")return d("todo.status.todo");let r=Cl(e);if(r)return r;let n=Dl[e];return n?d(n):t||e}function Me(e){return d(If[e])}function Pl(e){return d(Nf[e])}function Pf(e){if(typeof e!="string"||!mn(e))return!1;let t=hr(e);if(!t)return!1;let r=xs();return r.colors.some(n=>n.id===t)||r.archived.some(n=>n.id===t)}function Nn(e){let t=e&&typeof e=="object"?e:{},r=yn(t.custom),n=new Set(r.map(k=>k.id)),s=Array.isArray(t.active)?t.active:no,a=[];for(let k of s)typeof k!="string"||!(Is.has(k)||n.has(k))||a.includes(k)||a.push(k);let i=[..._o,...r.map(k=>k.id)],l=k=>k&&typeof k=="object"?k:{},p=l(t.colors),c=Object.fromEntries(i.map(k=>{let z=Oo.get(k)?.color??bn;return[k,Pf(p[k])?p[k]:z]})),u=l(t.textColors),m=Object.fromEntries(i.map(k=>[k,Ds.includes(u[k])?u[k]:"auto"])),h=l(t.strikethrough),b=Object.fromEntries(i.map(k=>[k,typeof h[k]=="boolean"?h[k]:Yd.includes(k)||r.some(z=>z.id===k&&z.done)])),v="text",T=(k,z)=>typeof k=="string"?k.replace(/[\u0000-\u001f]/g," ").trim().slice(0,z):"",S=(Array.isArray(t.removed)?t.removed:[]).filter(k=>typeof k=="string"&&Is.has(k)),O=Object.fromEntries(i.map(k=>[k,T(l(t.labels)[k],Mo)]).filter(([,k])=>k)),D=Object.fromEntries(i.filter(k=>k!=="open"&&k!=="completed").map(k=>[k,T(l(t.icons)[k],80)]).filter(([,k])=>k&&/^[^/\\]+$/.test(k))),E=Object.fromEntries(no.map(k=>[k,l(t.done)[k]]).filter(([k,z])=>typeof z=="boolean"&&z!==Oo.get(k)?.done));return{active:a.filter(k=>!S.includes(k)),custom:r,colors:c,textColors:m,strikethrough:b,style:v,labels:O,icons:D,done:E,removed:[...new Set(S)]}}var Dr=null;function Ce(){let e=g?.settings.get()[hn],t=xs();if(Dr&&Dr.raw===e&&Dr.palette===t)return Dr.value;let r=Nn(e);return Dr={raw:e,palette:t,value:r},r}function Ll(e){g.settings.set(hn,Nn(e))}Il(e=>{let t=Ce();return t.labels[e]??t.custom.find(r=>r.id===e)?.label});function uo(e=Ce()){return[..._o,...e.custom.map(t=>t.id)]}function Vt(e,t=Ce()){return Ps(e,t)}function Ee(e,t){return Xd(e,t??Ce())}function Lf(e){return`todo-st-${e}`}function Of(e,t=Ce()){let r=t.textColors[e];return r==="white"?"#ffffff":r==="black"?"#000000":_t(t.colors[e]??bn)}function Se(e,t=Ce()){let r=e&&at(e)?t.custom.find(s=>s.id===e):void 0;if(r)return{id:r.id,labelKey:"",label:r.label,color:t.colors[r.id]??bn,done:r.done,cls:Lf(r.id),locked:!1,custom:!0};let n=e&&Oo.get(e)||Cs[0];return{...n,label:t.labels[n.id]??dt(n.id),done:t.done[n.id]??n.done,color:t.colors[n.id],custom:!1}}function In(e=Ce()){return[Se("open",e),Se("completed",e),...e.active.map(t=>Se(t,e))]}function po(){return In().map(e=>e.id)}function Ol(e){return e==="open"||e==="completed"||Ce().active.includes(e)}function lt(){let[e,t]=o.useState(()=>In());return o.useEffect(()=>g.settings.subscribe(()=>t(In())),[]),e}function Cr(e,t=po()){if(e==="all")return"all";let r=typeof e=="string"?[e]:Array.isArray(e)?e:[],n=t.filter(s=>r.includes(s));return n.length?n:"all"}function Pn(e,t){return t==="all"||t.includes(ke(e))}function xt(){return In().map(e=>({status:e.id==="open"?null:e.id,labelKey:e.labelKey,label:e.label,cls:e.cls,color:Te(e.color)}))}function Mf(){let e=Ce();return uo(e).map(t=>{let r=Se(t,e),n=Te(r.color),s=Of(t,e),a=e.strikethrough[t]?`.todo-row[data-status="${t}"] h4 .todo-title-md,.todo-table-row[data-status="${t}"] .todo-table-title-text{text-decoration:line-through}`:"";return`.${r.cls}{color:${n}}.todo-detail-field[data-status="${t}"] .select-field-value{color:${n}}.todo-status-pill[data-status="${t}"]{background:${n};color:${s}}`+a}).join("")}function Ml(){let[e,t]=o.useState(()=>Ce().style);return o.useEffect(()=>g.settings.subscribe(()=>t(Ce().style)),[]),e}function _l(){let e="notes-todo-status-palette",t=document.getElementById(e);t||(t=document.createElement("style"),t.id=e,document.head.appendChild(t)),t.dataset.todoStatusPalette="true";let r=()=>{t.textContent=Mf()};r();let n=g.settings.subscribe(r);return()=>{n(),document.getElementById(e)===t&&t.remove()}}var _f=200,Bs=new WeakMap;function Gf(e){let t=Bs.get(e);if(t)return t;let r={dirty:new Set,full:!0},n=En.map(s=>e.api.data.dataset(s).subscribe(a=>{if(r.full)return;let i=Zd(a,s);if(!i){r.full=!0,r.dirty.clear();return}for(let l of i)r.dirty.add(l);r.dirty.size>_f&&(r.full=!0,r.dirty.clear())}));return e.onDispose(()=>{n.forEach(s=>s()),Bs.delete(e)}),Bs.set(e,r),t=r,t}var Ln=new WeakMap;function Rf(e){let t=Ln.get(e);if(!t){let r=e.api.backend.call("records.completionReady").then(n=>n===!0,()=>!1);r.then(n=>{!n&&Ln.get(e)===r&&Ln.delete(e)}),Ln.set(e,r),t=r}return t}async function Gl(e,t,r){let n=[],s=new Map,a=Ye(e.api.getState().groups);for(let p=0;p<(r?.length??1);p+=100){let{tasks:c,relations:u}=await _s(e,!1,r?.slice(p,p+100));for(let m of c)typeof m.completedAt=="string"&&m.completedAt&&s.set(String(m.id),m.completedAt);n.push(...Ft(c,u,a))}let i=t?[]:n.filter(p=>!s.has(p.id)).map(p=>p.id),l=i.length?await bl(e.api,i,e.assertActive,()=>uo()):new Map;return n.map(p=>{let c=s.get(p.id);return{...p,historyLoaded:!1,completionSummary:c?{changedAt:c}:l.get(p.id)??null}})}function Xe(e=ye()){try{e.assertActive()}catch(t){return Promise.reject(t)}return Rf(e).then(t=>zf(e,t))}function zf(e,t){let r=Gf(e);return Tr(e,"list",En,"",async()=>{let n=JSON.stringify(Ye(e.api.getState().groups));if(r.full||!r.value||r.groups!==n){r.full=!1,r.dirty.clear();try{r.value=await Gl(e,t),r.groups=n}catch(c){throw r.full=!0,c}return r.value}if(!r.dirty.size)return r.value;let s=[...r.dirty];r.dirty.clear();let a;try{a=await Gl(e,t,s)}catch(c){for(let u of s)r.dirty.add(u);throw c}let i=new Map(a.map(c=>[c.id,c])),l=new Set(s),p=[];for(let c of r.value)if(!l.has(c.id))p.push(c);else{let u=i.get(c.id);u&&(p.push(u),i.delete(c.id))}return p.push(...i.values()),r.value=p,p})}var Hs="localGroups",Ir=200,zo=60,Ro=(e,t)=>typeof e=="string"?e.replace(/[\u0000-\u001f]/g," ").trim().slice(0,t):"";function Ws(){return`local-${crypto.randomUUID().replace(/-/g,"").slice(0,12)}`}function qs(e,t=[]){if(!Array.isArray(e))return[];let r=new Set(t.flatMap(a=>[a.name,...a.aliases??[]]).map(J)),n=new Set,s=[];for(let a of e){if(!a||typeof a!="object")continue;let i=a,l=Ro(i.id,64),p=Ro(i.name,zo),c=Ro(i.color,64);if(!/^local-[a-z0-9]{1,32}$/.test(l)||n.has(l)||!p||r.has(J(p))||!c)continue;let u=Array.isArray(i.aliases)?[...new Set(i.aliases.map(h=>Ro(h,zo)).filter(h=>h&&J(h)!==J(p)&&!r.has(J(h))))].slice(0,20):[];n.add(l),r.add(J(p)),u.forEach(h=>r.add(J(h)));let m=Ro(i.parent,64);if(s.push({id:l,name:p,color:c,...u.length?{aliases:u}:{},.../^local-[a-z0-9]{1,32}$/.test(m)?{parent:m}:{}}),s.length>=Ir)break}return Io(s)}function Rl(e,t){let r=Ro(t,zo);if(!r||r===e.name)return e;let n=[...new Set([...e.aliases??[],e.name])].filter(s=>J(s)!==J(r));return{...e,name:r,...n.length?{aliases:n}:{}}}function Ys(e,t){return[...e,...t.map(r=>({id:r.id,name:r.name,color:r.color,...r.aliases?{aliases:r.aliases}:{},...r.parent?{parent:r.parent}:{}}))]}var ti="useSharedGroups",oi="useLocalGroups";function Zs(){let e=g?.settings.get()??{};return{shared:e[ti]!==!1,local:e[oi]!==!1}}function On(){return Ye(g?.getState().groups)}var $l=()=>qs(g?.settings.get()[Hs],On()),ri=null,Js=new Set;function zl(e){ri=e,Ar();for(let t of[...Js])t()}function Fo(){return ri?.groups??$l()}async function ni(e){let t={groups:qs(e,On())};zl(t);let r=()=>{ri===t&&zl(null)};try{await g.settings.set(Hs,t.groups)}catch(i){throw r(),i}if(JSON.stringify($l())===JSON.stringify(t.groups)){r();return}let n=()=>{s(),clearTimeout(a),r()},s=g.settings.subscribe(n),a=setTimeout(n,2e3)}var Ul="groupOrder";function Kl(e){let t=g?.settings.get()[Ul],r=Array.isArray(t)?t.filter(s=>typeof s=="string"):[];if(!r.length)return e;let n=new Map(r.map((s,a)=>[s,a]));return e.filter(s=>s.parent===void 0).map((s,a)=>({group:s,at:n.get(s.id)??r.length+a})).sort((s,a)=>s.at-a.at).flatMap(({group:s})=>[s,...e.filter(a=>a.parent===s.id)])}function mo(){return Kl(Ys(On(),Fo()))}function Qe(){let e=Zs();return Kl(Ys(e.shared?On():[],e.local?Fo():[]))}pl(mo);var Fl;gl(()=>(g&&Fl!==g&&(Fl=g,g.subscribe(Ar),g.settings.subscribe(Ar)),g?mo():[]));function Nr(e){let t=g.subscribe(e),r=g.settings.subscribe(e);return Js.add(e),()=>{t(),r(),Js.delete(e)}}function et(){let[e,t]=o.useState(Qe);return o.useEffect(()=>Nr(()=>t(Qe())),[]),e}function jl(){let[e,t]=o.useState(mo);return o.useEffect(()=>Nr(()=>t(mo())),[]),e}function Vl(){let[e,t]=o.useState(Zs);return o.useEffect(()=>g.settings.subscribe(()=>t(Zs())),[]),e}function Bl(){let[e,t]=o.useState(Fo);return o.useEffect(()=>Nr(()=>t(Fo())),[]),e}var Qs="collapsedGroups";function Xs(){let e=g?.settings.get()[Qs];return Array.isArray(e)?e.filter(t=>typeof t=="string"):[]}function Hl(){let[e,t]=o.useState(Xs);o.useEffect(()=>g.settings.subscribe(()=>t(s=>{let a=Xs();return a.length===s.length&&a.every((i,l)=>i===s[l])?s:a})),[]);let r=o.useCallback(s=>{let a=Xs(),i=a.includes(s)?a.filter(l=>l!==s):[...a,s];t(i),g.settings.set(Qs,i)},[]),n=o.useCallback(s=>{t(s),g.settings.set(Qs,s)},[]);return[o.useMemo(()=>new Set(e),[e]),r,n]}var ei=e=>/^local-[a-z0-9]{1,32}$/.test(e);function Wl(e,t,r,n,s=!1){let a=Qe(),i=a.find(h=>h.id===e);if(!i)return null;let l=n>0||n===0&&i.parent!==void 0,p=s&&r==="after"?a.filter(h=>h.parent===t).at(-1):void 0,c=p?No(a,e,p.id,"after",!1):No(a,e,t,r,l);if(!c||c.parent===null||ei(c.parent)===ei(e))return c;let u=a.filter(h=>h.id!==e&&h.parent!==e);return{parent:null,before:u.slice(u.findIndex(h=>h.id===c.parent)+1).find(h=>h.parent===void 0)?.id??null}}async function ai(e,t){let r=async i=>{ei(e)?await ni(br(Fo(),e,i)):await g.sharedState.mutateGroup({kind:"move",id:e,...i})};if(t.parent!==null){await r(t);return}let n=mo(),s=n.filter(i=>i.parent===void 0&&i.id!==e).map(i=>i.id),a=t.before===null?-1:s.indexOf(t.before);s.splice(a<0?s.length:a,0,e),await g.settings.set(Ul,s),n.find(i=>i.id===e)?.parent!==void 0&&await r({parent:null,before:null})}function ql(){let e=ye(),t=!1,r=()=>{Xe(e).then(s=>{if(e.assertActive(),t)return;let a=new Set(Fo().flatMap(i=>[i.name,...i.aliases??[]]).map(J));e.api.workspace.reportGroupUsage(Es(s.map(i=>i.group).filter(i=>!i||!a.has(J(i)))))}).catch(()=>{})};r();let n=$t(r);return()=>{t=!0,n(),e.api.workspace.reportGroupUsage({})}}function Ff(e){let r=e.toLowerCase().match(/^(dd|mm|yyyy)([^a-z])(dd|mm|yyyy)([^a-z])(dd|mm|yyyy)$/);if(!r)return!1;let n=[r[1],r[3],r[5]];return n.includes("dd")&&n.includes("mm")&&n.includes("yyyy")}function $f(e){let t=e.toLowerCase();return Ff(t)?t:"yyyy-mm-dd"}function Yl(e,t){let r=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e.slice(0,10));if(!r)return e;let[,n,s,a]=r;return $f(t).replace("yyyy",n).replace("mm",s).replace("dd",a)}var Uf="ddd d mmm",Kf=new Set(["d","dd","ddd","dddd","mmm","mmmm","yyyy"]);function jf(e){let t=e.trim().toLowerCase().match(/[a-z]+/g);if(!t||t.some(i=>!Kf.has(i)))return!1;let r=t.filter(i=>i==="d"||i==="dd"),n=t.filter(i=>i==="ddd"||i==="dddd"),s=t.filter(i=>i==="mmm"||i==="mmmm"),a=t.filter(i=>i==="yyyy");return r.length===1&&n.length<=1&&s.length===1&&a.length<=1&&new Set(t).size===t.length}function Vf(e){let t=e.trim().toLowerCase().replace(/\s+/g," ");return jf(t)?t:Uf}var Pr=new Map;function Bf(e,t,r){let n=`${r??""}:${t}`,s=Pr.get(n);return s||(s=new Intl.DateTimeFormat(r,t[0]==="d"?{weekday:t==="ddd"?"short":"long"}:{month:t==="mmm"?"short":"long"}),Pr.size>=64&&Pr.delete(Pr.keys().next().value),Pr.set(n,s)),s.format(e)}function Xl(e,t,r){let n=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e.slice(0,10));if(!n)return e;let[,s,a,i]=n,l=new Date(Number(s),Number(a)-1,Number(i),12);return Vf(t).replace(/dddd|ddd|dd|d|mmmm|mmm|yyyy/g,p=>p==="d"?String(Number(i)):p==="dd"?i:p==="yyyy"?s:Bf(l,p,r))}var Uo=new Intl.Collator(void 0,{sensitivity:"base"}),Ko={high:3,medium:2,low:1,normal:0},Jl=/^\d{4}-\d{2}-\d{2}$/,Hf=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/,Wf=/^\d{2}:\d{2}$/,qf=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/,Ql=(e,t)=>1+Number(e.slice(t,t+2))*100+Number(e.slice(t+3,t+5));function Mn(e){return Jl.test(e)?Number(e.slice(0,4))*1e4+Number(e.slice(5,7))*100+Number(e.slice(8,10)):NaN}function Yf(e){return e?Jl.test(e)?Mn(e)*1e4:Hf.test(e)?Mn(e.slice(0,10))*1e4+Ql(e,11):NaN:-1}function _n(e){return qf.test(e)?Date.parse(e):NaN}var Zl=new WeakMap;function ec(e){let t=Zl.get(e);if(t===void 0){let r=e.startTime?Wf.test(e.startTime)?Ql(e.startTime,0):NaN:0,n={due:Yf(e.dueDate||""),start:r,priority:Ko[e.priority],flagged:e.flagged?1:0,completed:e.completed?1:0,created:_n(e.createdAt),updated:_n(e.updatedAt)};t=typeof e.title=="string"&&Object.values(n).every(Number.isFinite)?n:null,Zl.set(e,t)}return t}var Gn=1024,Xf=64,Zf=2e5,He=[],mt=new Map,$o=0;function Jf(){He.forEach((e,t)=>{e.names.key=t*Gn})}function Qf(e){let t=0,r=He.length;for(;t<r;){let i=t+r>>>1,l=Uo.compare(e,He[i].title);if(l===0){mt.set(e,He[i].names);return}l<0?r=i:t=i+1}let n=t>0?He[t-1].names.key:null,s=t<He.length?He[t].names.key:null,a={key:n===null?s===null?0:s-Gn:s===null?n+Gn:(n+s)/2};He.splice(t,0,{title:e,names:a}),mt.set(e,a),(n!==null&&a.key<=n||s!==null&&a.key>=s)&&Jf()}function eg(e){let t=[...mt.keys(),...e].sort(Uo.compare);He=[],mt.clear(),$o++;for(let r of t){let n=He[He.length-1];if(n&&Uo.compare(n.title,r)===0)mt.set(r,n.names);else{let s={key:He.length*Gn};He.push({title:r,names:s}),mt.set(r,s)}}}function tc(e,t){mt.size>Zf&&tg();let r=null;for(let n=0;n<t.length;n++){let s=t[n];if(s.namesEpoch===$o)continue;let a=mt.get(e[n].title);a?(s.names=a,s.namesEpoch=$o):(r??(r=new Set)).add(e[n].title)}if(r){if(r.size>Xf)eg(r);else for(let n of r)Qf(n);for(let n=0;n<t.length;n++){let s=t[n];s.namesEpoch!==$o&&(s.names=mt.get(e[n].title),s.namesEpoch=$o)}}}function tg(){He=[],mt.clear(),$o++}var og={name:0,priority:1,flagged:2,due:3,created:4,updated:5,sections:6,completion:7,stamp:8},rc=9,rg=5,ng=32,ag=1e5,nc="order",sg=["order_rows","order_run","order_output","order_sections","order_reset"],si=null;function oc(e){si=e}async function ig(e){let t={},r=await e.wasm.instantiate(nc,{env:t}),n=t.memory;if(!n)throw new Error("order module memory was not handed over");for(let a of sg)if(typeof r.exports[a]!="function")throw new Error(`order module lacks ${a}`);let s=r.exports;return(a,i,l,p,c)=>{let u=s.order_rows(a);if(i(new Float64Array(n.buffer,u,a*rc)),!s.order_run(a,l,p?1:0,c))return null;let m=s.order_output(),h=s.order_sections();return{order:new Uint32Array(n.buffer,m,a),sections:new Uint32Array(n.buffer,h,rg)}}}function ac(e){let t=!1;return e.wasm?.list().some(r=>r.id===nc)&&ig(e).then(r=>{t||oc(r)},r=>console.warn("To-Do order kernel unavailable; sorting in TypeScript",r)),()=>{t=!0,oc(null)}}function jo(e,t,r={}){let n=e.length;if(!si||n<ng||n>ag)return null;let s=t==="sections"?Mn(r.today??""):0;if(Number.isNaN(s))return null;let a=new Array(n),i=r.stamp;for(let c=0;c<n;c++){let u=ec(e[c]);if(!u)return null;if(a[c]=u,!i)continue;let m=i(e[c]);if(u.stampText!==m&&(u.stampText=m,u.stamp=_n(m)),Number.isNaN(u.stamp))return null}tc(e,a);let l=si(n,c=>{for(let u=0,m=0;u<n;u++,m+=rc){let h=a[u];c[m]=h.due,c[m+1]=h.start,c[m+2]=h.priority,c[m+3]=h.flagged,c[m+4]=h.completed,c[m+5]=h.created,c[m+6]=h.updated,c[m+7]=i?h.stamp:0,c[m+8]=h.names.key}},og[t],r.descending===!0,s);if(!l)return null;let p=new Array(n);for(let c=0;c<n;c++)p[c]=e[l.order[c]];return{ordered:p,sections:[...l.sections]}}var Ze=[{id:"normal",labelKey:"todo.priority.none",symbol:""},{id:"low",labelKey:"todo.priority.low",symbol:"!"},{id:"medium",labelKey:"todo.priority.medium",symbol:"!!"},{id:"high",labelKey:"todo.priority.high",symbol:"!!!"}],Vo={due:"todo.sort.due",priority:"todo.sort.priority",flagged:"todo.flagged",updated:"todo.sort.updated",created:"todo.sort.created",name:"todo.sort.name"};function fo(e,t){return Uo.compare(e.title,t.title)}function sc(e,t,r){if(r==="name")return fo(e,t);if(r==="priority"){let a=Ko[t.priority]-Ko[e.priority];return a!==0?a:go(e,t)}if(r==="flagged"){let a=+!!t.flagged-+!!e.flagged;return a!==0?a:go(e,t)}if(r==="due")return ic(e,t);let n=r==="created"?"createdAt":"updatedAt",s=e[n].localeCompare(t[n]);return s!==0?s:fo(e,t)}function ic(e,t,r=!1){let n=e.dueDate||"",s=t.dueDate||"";if(!n&&!s)return go(e,t);if(!n)return-1;if(!s)return 1;let a=r?s.localeCompare(n):n.localeCompare(s);return a!==0?a:go(e,t)}function ii(e,t){let r=Ko[t.priority]-Ko[e.priority];return r!==0?r:fo(e,t)}function go(e,t){let r=e.startTime||"",n=t.startTime||"";if(r&&n){let s=r.localeCompare(n);if(s!==0)return s}else{if(r)return-1;if(n)return 1}return ii(e,t)}function dc(e,t,r){let n=new Map(e.map(a=>[a,t(a)])),s=a=>a===void 0||a==="";return[...e].sort((a,i)=>{let l=n.get(a),p=n.get(i);if(s(l)!==s(p))return s(l)?1:-1;let c=0;return!s(l)&&!s(p)&&(c=typeof l=="number"&&typeof p=="number"?l-p:Uo.compare(String(l),String(p))),c!==0?r==="asc"?c:-c:fo(a,i)})}function Bo(e,t,r){let n=jo(e,t,{descending:r==="desc"});return n?n.ordered:t==="due"&&r==="desc"?[...e].sort((s,a)=>ic(s,a,!0)):[...e].sort(r==="asc"?(s,a)=>sc(s,a,t):(s,a)=>-sc(s,a,t))}function _e(e,t="dd-mm-yyyy"){return e?Yl(e,t):""}function Rn(e,t,r="ddd d mmm"){return Xl(e.slice(0,10),r,t)}function Ie(e,t,r,n,s="dd-mm-yyyy"){if(!e)return"";let a=e.slice(0,10);if(a===t)return r.today;let[i,l,p]=a.split("-").map(Number),[c,u,m]=t.split("-").map(Number);if(!i||!l||!p||!c||!u||!m)return _e(e,s);let h=new Date(i,l-1,p),b=new Date(c,u-1,m),v=Math.round((h.getTime()-b.getTime())/864e5);return v===1?r.tomorrow:v===-1?r.yesterday:v>1&&v<7?h.toLocaleDateString(n,{weekday:"long"}):_e(e,s)}var l0=new Date(2023,0,1,12);var dg={sunday:0,monday:1,tuesday:2,wednesday:3,thursday:4,friday:5,saturday:6};function Lr(e){return dg[e??""]??1}function lc(e){let t=new Date(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())),r=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-r);let n=new Date(Date.UTC(t.getUTCFullYear(),0,1));return Math.ceil(((t.getTime()-n.getTime())/864e5+1)/7)}function lg(e,t){return(e.getDay()-t+7)%7}function cc(e,t){return new Date(e.getFullYear(),e.getMonth(),e.getDate()-lg(e,t))}function ho(e){let[t,r,n]=e.split("-").map(s=>parseInt(s,10));return new Date(t,(r||1)-1,n||1)}var Ho=["overdue","today","upcoming","someday","completed"],uc={overdue:"todo.due.overdue",today:"todo.due.today",upcoming:"todo.section.upcoming",someday:"todo.section.someday",completed:"todo.view.completed"},ft=(e=new Date)=>se(e);function zn(e,t=ft()){let r={overdue:[],today:[],upcoming:[],someday:[],completed:[]},n=jo(e,"sections",{today:t});if(n){let a=0;return Ho.forEach((i,l)=>{r[i]=n.ordered.slice(a,a+=n.sections[l])}),r}for(let a of e){if(a.completed){r.completed.push(a);continue}let i=a.dueDate?.slice(0,10)??"";i?i<t?r.overdue.push(a):i===t?r.today.push(a):r.upcoming.push(a):r.someday.push(a)}let s=(a,i)=>a.dueDate.localeCompare(i.dueDate)||go(a,i);return r.overdue.sort(s),r.upcoming.sort(s),r.today.sort(go),r.someday.sort(ii),r.completed.sort((a,i)=>i.updatedAt.localeCompare(a.updatedAt)||fo(a,i)),r}function di(e){if(Cn(e))return e.completionSummary?.changedAt||e.updatedAt||e.createdAt;let t=e.statusHistory??[];for(let r=t.length-1;r>=0;r--){let{to:n,changedAt:s}=t[r];if(n==="completed"||n==="canceled")return s||e.updatedAt||e.createdAt}return e.updatedAt||e.createdAt}function li(e){let t=new Date(e);return Number.isNaN(t.getTime())?e.slice(0,10):ft(t)}function pc(e,t){return jo(e,"stamp",{stamp:r=>t.get(r)})?.ordered??[...e].sort((r,n)=>t.get(n).localeCompare(t.get(r)))}function mc(e){let t=new Map(e.map(s=>[s,di(s)])),r=jo(e,"completion",{stamp:s=>t.get(s)})?.ordered??[...e].sort((s,a)=>t.get(a).localeCompare(t.get(s))||fo(s,a)),n=new Map;for(let s of r){let a=li(t.get(s)),i=n.get(a);i?i.push(s):n.set(a,[s])}return[...n.entries()].sort(([s],[a])=>a.localeCompare(s)).map(([s,a])=>({key:s,kind:"daily",todos:a}))}function ci(e,t,r=1,n){let s=n?.dateOf??(l=>l.dueDate?.slice(0,10)??""),a=l=>l?t==="monthly"?l.slice(0,7):t==="daily"?l:ft(cc(ho(l),r)):"",i=new Map;for(let l of e){let p=a(s(l)),c=i.get(p);c?c.push(l):i.set(p,[l])}return[...i.entries()].sort(([l],[p])=>l===""?-1:p===""?1:p.localeCompare(l)).map(([l,p])=>({key:l,kind:l?t:"none",todos:p}))}function Fn(e,t=ft()){let r="",n="normal";return{title:e.replace(/(^|\s)@(today|tomorrow|\d{4}-\d{2}-\d{2})(?=\s|$)/gi,(i,l,p)=>{let c=p.toLowerCase();if(c==="today")r=t;else if(c==="tomorrow"){let u=new Date(`${t}T00:00:00`);u.setDate(u.getDate()+1),r=ft(u)}else r=p;return l}).replace(/(^|\s)(!{1,3})(?=\s|$)/g,(i,l,p)=>(n=p.length>=3?"high":p.length===2?"medium":"low",l)).replace(/\s+/g," ").trim(),dueDate:r,priority:n}}var We={type:"object",properties:{id:{type:"string",maxLength:65536},title:{type:"string",maxLength:65536},dueDate:{type:"string",maxLength:65536},endDate:{type:"string",maxLength:65536},startTime:{type:"string",maxLength:65536},endTime:{type:"string",maxLength:65536},note:{type:"string",maxLength:65536},filePath:{type:"string",maxLength:65536},group:{type:"string",maxLength:65536},color:{type:"string",maxLength:65536},remindAt:{type:"string",maxLength:65536},reminderFiredAt:{type:"string",maxLength:65536},reminderTime:{type:"string",maxLength:65536},createdAt:{type:"string",maxLength:65536},updatedAt:{type:"string",maxLength:65536},completed:{type:"boolean"},flagged:{type:"boolean"},priority:{enum:["normal","low","medium","high"]},status:{type:"string",maxLength:64},tags:{type:"array",items:{type:"string",maxLength:65536},maxItems:1e3},urls:{type:"array",items:{type:"string",maxLength:65536},maxItems:1e3},attachments:{type:"array",items:{type:"string",maxLength:65536},maxItems:1e3},reminderOffsets:{type:"array",items:{type:"number"},maxItems:1e3},estimatedMinutes:{type:"number"},actualMinutes:{type:"number"},location:{type:"object",properties:{name:{type:"string",maxLength:65536},lng:{type:"number",minimum:-180,maximum:180},lat:{type:"number",minimum:-90,maximum:90}},required:["name"],additionalProperties:!1},history:{type:"array",items:{type:"object",properties:{startedAt:{type:"string",maxLength:65536},endedAt:{type:"string",maxLength:65536},activeMinutes:{type:"number"},pauseMinutes:{type:"number"}},required:["startedAt","endedAt","activeMinutes","pauseMinutes"],additionalProperties:!1},maxItems:1e4},statusHistory:{type:"array",items:{type:"object",properties:{from:{type:"string",maxLength:64},to:{type:"string",maxLength:64},changedAt:{type:"string",maxLength:65536}},required:["from","to","changedAt"],additionalProperties:!1},maxItems:1e4}},required:["id","title","completed","priority","dueDate","note","tags","createdAt","updatedAt"],additionalProperties:!1},fc={open:We,get:We,"edit-fields":We,add:We,complete:We,done:We,reopen:We,cancel:We,pause:We,status:We,edit:We,"open-page":{type:"null"},search:{type:"array",items:We,maxItems:20},list:{type:"array",items:We,maxItems:1e4},delete:{type:"object",properties:{deleted:{type:"boolean"},todo:We,deletedCount:{type:"integer",minimum:0,maximum:1}},required:["deleted","todo","deletedCount"],additionalProperties:!1},"group-list":{type:"array",items:{type:"object",properties:{name:{type:"string",maxLength:65536},count:{type:"integer",minimum:0}},required:["name","count"],additionalProperties:!1},maxItems:1e4}},Bt={type:"string"},ui={type:"object",additionalProperties:!1,properties:{...Object.fromEntries(["title","dueDate","endDate","startTime","endTime","note","filePath","group","remindAt"].map(e=>[e,Bt])),priority:{type:"string",enum:io},status:{type:"string",maxLength:64},flagged:{type:"boolean"},completed:{type:"boolean"},...Object.fromEntries(["tags","urls","attachments"].map(e=>[e,{type:"array",items:Bt}])),estimatedMinutes:{type:"number",minimum:0},location:{oneOf:[{type:"null"},{type:"object",required:["name"],additionalProperties:!1,properties:{name:Bt,lng:{type:"number",minimum:-180,maximum:180},lat:{type:"number",minimum:-90,maximum:90}}}]}}};function gc(e){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Expected task values.");let t=e;for(let[r,n]of Object.entries(t)){if(!(r in ui.properties))throw new Error(`Unsupported task property "${r}".`);if(["flagged","completed"].includes(r)){if(typeof n!="boolean")throw new Error(`Expected boolean "${r}".`)}else if(["tags","urls","attachments"].includes(r)){if(!Array.isArray(n)||!n.every(s=>typeof s=="string"))throw new Error(`Expected a text list for "${r}".`)}else if(r==="estimatedMinutes"){if(typeof n!="number"||!Number.isFinite(n)||n<0)throw new Error("Invalid duration.")}else if(r==="location"){if(n!==null){if(!n||typeof n!="object"||Array.isArray(n))throw new Error("Invalid location.");let s=n;if(typeof s.name!="string"||Object.keys(s).some(a=>!["name","lng","lat"].includes(a))||s.lng!==void 0&&(typeof s.lng!="number"||!Number.isFinite(s.lng)||Math.abs(s.lng)>180)||s.lat!==void 0&&(typeof s.lat!="number"||!Number.isFinite(s.lat)||Math.abs(s.lat)>90)||s.lng===void 0!=(s.lat===void 0))throw new Error("Invalid location.")}}else if(typeof n!="string")throw new Error(`Expected text for "${r}".`)}if(typeof t.title=="string"&&!t.title.trim())throw new Error("A task title cannot be empty.");if(t.priority!==void 0&&!io.includes(t.priority))throw new Error("Invalid priority.");if(t.status!==void 0&&!po().includes(t.status))throw new Error("This task status is disabled.");for(let r of["startTime","endTime"])if(t[r]&&!Jd(String(t[r])))throw new Error("Invalid task time.");if(t.endDate&&!/^\d{4}-\d{2}-\d{2}$/.test(String(t.endDate)))throw new Error("Invalid task end date.");if(t.remindAt&&!/^\d{4}-\d{2}-\d{2}(T([01]\d|2[0-3]):[0-5]\d)?$/.test(String(t.remindAt)))throw new Error("Invalid reminder date.");return t}var Ne=e=>typeof e=="string"?e:"",wc=e=>Ne(e?.query).trim();function Wo(){return new Date().toISOString()}function hc(e){let t=e.trim();if(!t)return;let r=nt(Qe(),t);if(!r)throw new Error(`Unknown group "${t}". Create it in the To-Do or Calendar plugin settings first.`);return r.name}function bc(e){if(typeof e!="string"||!e)return"";if(e.toLowerCase()==="today")return se();if(e.toLowerCase()==="tomorrow"){let t=new Date;return t.setDate(t.getDate()+1),se(t)}return e}function cg(e){return typeof e=="string"?e.split(",").map(t=>t.trim()).filter(Boolean):[]}function $n(e){let t=e.completed?"\u2713":e.status?`[${e.status}]`:"[ ]",r=[e.priority!=="normal"?e.priority:"",e.dueDate?`due ${e.dueDate}`:"",e.group?`group ${e.group}`:""].filter(Boolean).join(", ");return`${t} ${e.title}${r?` (${r})`:""}  [${e.id}]`}function ug(e,t){let r=t.trim();if(!r)throw new Error("Expected a todo id or title.");let n=e.find(a=>a.id===r);if(n)return n;let s=e.filter(a=>a.title.toLowerCase().includes(r.toLowerCase()));if(s.length===0)throw new Error(`No todo matching "${r}".`);if(s.length===1)return s[0];throw new Error(`Multiple todos match "${r}":
${s.map((a,i)=>`  ${i+1}. ${a.title} [${a.id}]`).join(`
`)}
Re-run with the exact id.`)}function Kn(){let e=ye(),t={groups:Ye(e.api.getState().groups),assertActive:e.assertActive};return{light:(r,n={})=>dl(e.api,r,{...t,...n}),byIds:r=>ll(e.api,r,t)}}async function pi(e){let t=e.trim();if(!t)throw new Error("Expected a todo id or title.");let r=Kn(),n=await r.light(["id","title"],{where:{id:t}}),s=ug(n.length?n:await r.light(["id","title"]),e),[a]=await r.byIds([s.id]);if(!a)throw new Error(`No todo matching "${t}".`);return a}var Un={schema:{type:"object",properties:{query:{type:"string"}},required:["query"],additionalProperties:!1},parse:e=>{let t=wc(e);if(!t)throw new Error("Expected a todo id or title.");return{query:t}},fromCli:e=>({query:e.join(" ").trim()})};async function Or(e,t,r){let n=await pi(e),s=t(n),a=await $s(n.id,s,n.updatedAt);if(!a)throw new Error("Failed to update todo.");return{value:s,revert:{label:r(n),run:async()=>{if(!await kr(n.id,n))throw new Error("Could not restore the task.")},reapply:async()=>{if(!await kr(n.id,a))throw new Error("Could not reapply the task change.")}}}}async function yc(e){return Or(e,t=>({...t,completed:!0,status:"completed",updatedAt:Wo()}),t=>`Complete \u201C${t.title}\u201D`)}async function pg(e,t,r){let n=await Ve(e);if(!n)throw new Error("The task no longer exists.");if(r!==void 0&&n.updatedAt!==r)throw new Error("This task changed elsewhere. Reload it before saving; your draft is preserved.");if(t.group&&t.group!==n.group&&!Ae(Qe()).includes(t.group))throw new Error("Unknown task group. Create it in shared group settings first.");let s=Sn({...n,...t,...t.status?Ee(t.status):t.completed!==void 0?Ee(t.completed?"completed":"open"):{},...t.remindAt!==void 0?{reminderFiredAt:void 0}:{},updatedAt:Wo()});if(t.filePath&&s.filePath!==t.filePath)throw new Error("Invalid task file path.");for(let i of["urls","attachments"])if(t[i]?.some(l=>!s[i]?.includes(l)))throw new Error(`Invalid task ${i}.`);let a=await $s(e,s,n.updatedAt);if(!a)throw new Error("Could not save the task.");return{value:s,revert:{label:`Edit \u201C${n.title}\u201D`,run:async()=>{if(!await kr(e,n))throw new Error("Could not restore the task.")},reapply:async()=>{if(!await kr(e,a))throw new Error("Could not reapply the task edit.")}}}}async function Tt(e){let t=e??{},r=t.id??t.query,n={groups:Qe(),statuses:po()};if(!r)return n;let s=await pi(r);return{...n,records:[s]}}function vc(e){let t=n=>{let s=fc[n.id];if(!s)throw new Error(`Missing result contract for ${n.id}.`);let a={...n,outputSchema:s,limits:{requestBytes:1048576,responseBytes:1048576}};return e.commands.register(a)},r=[t({id:"open",label:"To-Do: Open task",labelKey:"todo.command.openTask",paletteSafe:!1,sideEffect:"read",input:{schema:{type:"object",properties:{id:Bt,newTab:{type:"boolean"}},required:["id"],additionalProperties:!1},parse:n=>{let s=n,a=Ne(s?.id).trim();if(!a)throw new Error("Expected a task id.");if(s.newTab!==void 0&&typeof s.newTab!="boolean")throw new Error("Expected newTab to be a boolean.");return s.newTab===!0?{id:a,newTab:!0}:{id:a}}},run:async({id:n,newTab:s})=>{let a=await Ve(n);if(!a)throw new Error("The task no longer exists. Open To-Do to choose another task.");return s?e.workspace.openMainTab({newTab:!0}):e.workspace.openMainTab(),Oe().request(n,"edit"),a}}),t({id:"get",label:"To-Do: Get task",labelKey:"todo.command.get",paletteSafe:!1,sideEffect:"read",input:{schema:{type:"object",properties:{id:Bt},required:["id"],additionalProperties:!1},parse:n=>{let s=Ne(n?.id).trim();if(!s)throw new Error("Expected a task id.");return{id:s}}},run:async({id:n})=>{let s=await Ve(n);if(!s)throw new Error("The task no longer exists.");return s}}),t({id:"edit-fields",label:"To-Do: Edit task fields",labelKey:"todo.command.editFields",paletteSafe:!1,sideEffect:"write",input:{schema:{type:"object",properties:{id:Bt,values:ui,expectedUpdatedAt:Bt},required:["id","values"],additionalProperties:!1},parse:n=>{let s=n,a=Ne(s?.id).trim();if(!a||s.expectedUpdatedAt!==void 0&&typeof s.expectedUpdatedAt!="string")throw new Error("Expected a task id and revision.");return{id:a,values:gc(s.values),expectedUpdatedAt:s.expectedUpdatedAt}}},run:({id:n,values:s,expectedUpdatedAt:a})=>pg(n,s,a),revision:n=>Tt(n),preview:n=>({changes:n})}),t({id:"open-page",menu:!1,label:"Open To-Do page",labelKey:"auto.25097a85052b",sideEffect:"read",run:()=>(e.workspace.openMainTab(),null),formatCli:()=>"Opened To-Do page."}),t({id:"add",label:"To-Do: Add a task",labelKey:"auto.34d1bc4daccf",paletteSafe:!1,sideEffect:"write",input:{schema:{type:"object",properties:{title:{type:"string"},due:{type:"string"},priority:{type:"string"},status:{type:"string"},note:{type:"string"},group:{type:"string"}},required:["title"],additionalProperties:!1},parse:n=>{let s=n??{},a=Ne(s.title).trim();if(!a)throw new Error('Usage: todo add "<title>" [--due --priority --status --note --group]');return{title:a,due:Ne(s.due),priority:Ne(s.priority),status:Ne(s.status),note:Ne(s.note),group:Ne(s.group)}},fromCli:(n,s)=>({title:n.join(" ").trim(),due:s.due,priority:s.priority,status:s.status,note:s.note,group:s.group})},run:async({title:n,due:s,priority:a,status:i,note:l,group:p})=>{let c=po();if(i&&!c.includes(i))throw new Error(`Status "${i}" is not enabled. One of: ${c.join(", ")}`);let u=Sn({title:n,priority:a||"normal",status:i||void 0,dueDate:bc(s),note:l,group:hc(p)});if(!await Ut(u))throw new Error("Failed to add todo.");return{value:u,revert:{label:`Add todo \u201C${u.title}\u201D`,run:async()=>{await Kt(u.id)},reapply:async()=>{await Ut(u)}}}},formatCli:n=>`Added: ${$n(n)}`,revision:n=>Tt(n),preview:n=>({changes:n})}),t({id:"complete",label:"To-Do: Complete a task",labelKey:"auto.2fb86192bd77",paletteSafe:!1,sideEffect:"write",input:Un,run:({query:n})=>yc(n),formatCli:n=>`Completed: ${n.title}`,revision:n=>Tt(n),preview:n=>({changes:n})}),t({id:"done",label:"To-Do: Complete a task (done)",labelKey:"auto.3fc72a0701ff",paletteSafe:!1,sideEffect:"write",input:Un,run:({query:n})=>yc(n),formatCli:n=>`Completed: ${n.title}`,revision:n=>Tt(n),preview:n=>({changes:n})}),t({id:"search",label:"To-Do: Search tasks",labelKey:"auto.496cd6a42238",paletteSafe:!1,sideEffect:"read",input:{schema:{type:"object",properties:{query:{type:"string"}},required:["query"],additionalProperties:!1},parse:n=>{let s=wc(n);if(!s)throw new Error('Usage: todo search "<query>"');return{query:s}},fromCli:n=>({query:n.join(" ").trim()})},run:async({query:n})=>{let s=Us(n),a=Kn(),i=await a.light(["id","title","note"],{withTags:Sr(n).tags.length>0});return a.byIds(i.filter(l=>s(l.tags,l.title,l.note)).slice(0,20).map(l=>l.id))},formatCli:n=>n.length?n.map($n).join(`
`):"No matching todos."}),t({id:"reopen",label:"To-Do: Reopen a task",labelKey:"auto.cf3d0c76d559",paletteSafe:!1,sideEffect:"write",input:Un,run:({query:n})=>Or(n,s=>({...s,completed:!1,status:"open",updatedAt:Wo()}),s=>`Reopen \u201C${s.title}\u201D`),formatCli:n=>`Reopened: ${n.title}`,revision:n=>Tt(n),preview:n=>({changes:n})}),...["cancel","pause"].map(n=>t({id:n,label:`To-Do: ${n==="cancel"?"Cancel":"Put a task on hold"}`,paletteSafe:!1,sideEffect:"write",input:Un,run:({query:s})=>{let a=n==="cancel"?"canceled":"onhold";if(!Ol(a))throw new Error(`Status "${a}" is disabled in To-Do settings.`);return Or(s,i=>({...i,...Ee(a),updatedAt:Wo()}),i=>`${n==="cancel"?"Cancel":"Hold"} \u201C${i.title}\u201D`)},formatCli:s=>`${n==="cancel"?"Canceled":"On hold"}: ${s.title}`,revision:s=>Tt(s),preview:s=>({changes:s})})),t({id:"status",label:"To-Do: Set task status",labelKey:"auto.664764d2200b",paletteSafe:!1,sideEffect:"write",input:{schema:{type:"object",properties:{query:{type:"string"},status:{type:"string"}},required:["query","status"],additionalProperties:!1},parse:n=>{let s=n??{},a=Ne(s.query).trim(),i=Ne(s.status),l=po();if(!a||!l.includes(i))throw new Error(`Usage: todo status "<id or title>" <${l.join("|")}>`);return{query:a,status:i}},fromCli:n=>({query:n.slice(0,-1).join(" "),status:n.at(-1)})},run:({query:n,status:s})=>Or(n,a=>({...a,...Ee(s),updatedAt:Wo()}),a=>`Set status for \u201C${a.title}\u201D`),formatCli:n=>`${n.title} \u2192 ${n.status}`,revision:n=>Tt(n),preview:n=>({changes:n})}),t({id:"edit",label:"To-Do: Edit a task",labelKey:"auto.0379f3c75faa",paletteSafe:!1,sideEffect:"write",input:{schema:{type:"object",properties:{query:{type:"string"},title:{type:"string"},priority:{type:"string"},due:{type:"string"},note:{type:"string"},tags:{type:"string"},group:{type:"string"}},required:["query"],additionalProperties:!1},parse:n=>{let s=n??{},a=Ne(s.query).trim(),i=Ne(s.priority);if(!a)throw new Error("Expected a todo id or title.");if(i&&!io.includes(i))throw new Error(`Invalid priority "${i}". One of: ${io.join(", ")}`);return{query:a,title:typeof s.title=="string"?s.title:void 0,priority:i||void 0,due:typeof s.due=="string"?s.due:void 0,note:typeof s.note=="string"?s.note:void 0,tags:typeof s.tags=="string"?cg(s.tags):void 0,group:typeof s.group=="string"?s.group:void 0}},fromCli:(n,s)=>({query:n.join(" "),title:s.title,priority:s.priority,due:s.due,note:s.note,tags:s.tag,group:s.group})},run:({query:n,title:s,priority:a,due:i,note:l,tags:p,group:c})=>Or(n,u=>({...u,title:s??u.title,priority:a??u.priority,dueDate:i===void 0?u.dueDate:bc(i),note:l??u.note,tags:p??u.tags,group:c===void 0?u.group:hc(c),updatedAt:Wo()}),u=>`Edit \u201C${u.title}\u201D`),formatCli:n=>`Edited: ${$n(n)}`,revision:n=>Tt(n),preview:n=>({changes:n})}),t({id:"delete",label:"To-Do: Delete a task",labelKey:"auto.798b29fa6c05",paletteSafe:!1,sideEffect:"write",input:{schema:{type:"object",properties:{query:{type:"string"},confirm:{oneOf:[{type:"boolean"},{type:"string",enum:["true","false"]}]}},required:["query"],additionalProperties:!1},parse:n=>{let s=n??{},a=Ne(s.query).trim();if(!a)throw new Error("Expected a todo id or title.");return{query:a,confirm:s.confirm===!0||s.confirm==="true"}},fromCli:(n,s)=>({query:n.join(" "),confirm:s.confirm})},run:async({query:n,confirm:s})=>{let a=await pi(n);if(!s)return{value:{deleted:!1,todo:a,deletedCount:0},revert:null};if(!await Kt(a.id))throw new Error("Failed to delete todo.");return{value:{deleted:!0,todo:a,deletedCount:1},revert:{label:`Delete \u201C${a.title}\u201D`,run:async()=>{await Ut(a)},reapply:async()=>{await Kt(a.id)}}}},formatCli:({deleted:n,todo:s,deletedCount:a})=>n?`Deleted: ${s.title}${a>1?` (${a} tasks)`:""}`:`Would delete "${s.title}" [${s.id}]. Re-run with --confirm to delete.`,revision:n=>Tt(n),preview:n=>({changes:n})}),t({id:"list",label:"To-Do: List tasks",labelKey:"auto.112f17ac556e",paletteSafe:!1,sideEffect:"read",input:{schema:{type:"object",properties:{section:{type:"string"},q:{type:"string"}},required:[],additionalProperties:!1},parse:n=>{let s=n??{};return{section:Ne(s.section),q:Ne(s.q)}},fromCli:(n,s)=>({section:Ne(s.section),q:Ne(s.q??s.search)})},run:async({section:n,q:s})=>{let a;if(s){let i=Us(s),l=Sr(s);if(l.tags.length||l.text){let p=Kn(),c=(await p.light(["id","title","note"],{withTags:l.tags.length>0})).filter(u=>i(u.tags,u.title,u.note)).map(u=>u.id);c.length<=cl&&(a=await p.byIds(c))}a??(a=(await Gs()).filter(p=>i(p.tags,p.title,p.note)))}return a??(a=await Gs()),n&&Ho.includes(n)?zn(a)[n]:a},formatCli:n=>n.length===0?"No matching todos.":n.map($n).join(`
`)}),t({id:"group-list",label:"To-Do: List groups",labelKey:"auto.34656b383dd3",paletteSafe:!1,sideEffect:"read",run:async()=>{let n=await Kn().light(["id","title","group"]),s=Qe();return Ae(s).map(a=>({name:a,count:n.filter(i=>vt(a).has(J(i.group??""))).length}))},formatCli:n=>n.length?n.map(s=>`${s.name} (${s.count})`).join(`
`):"No groups."})];return()=>r.forEach(n=>n())}var xc={todo:[{id:"openTasks",label:"Open tasks",labelKey:"markdown.examples.openTasks",code:`status: open
limit: 10`},{id:"completedTasks",label:"Completed tasks",labelKey:"markdown.examples.completedTasks",code:`status: completed
limit: 10`},{id:"allTasks",label:"All tasks",labelKey:"markdown.examples.allTasks",code:`status: all
limit: 20`},{id:"overdueTasks",label:"Overdue tasks",labelKey:"markdown.examples.overdueTasks",code:`status: open
due: overdue`},{id:"weekTasks",label:"Tasks due this week",labelKey:"markdown.examples.weekTasks",code:`status: open
due: week`},{id:"dayTasks",label:"Tasks due today",labelKey:"markdown.examples.dayTasks",code:`status: open
due: today`},{id:"filtered",label:"Filtered results",labelKey:"markdown.examples.filtered",code:`tag: #focus
status: all
limit: 10`}]};var fg=/^([A-Za-z][\w./-]*)\s*[:=]\s*(.*)$/,gg=/^-\s+(.*)$/,hg=/^[A-Za-z][\w+.-]*:\/\//;function Tc(e){let t={bare:null,values:{},lists:{}},r=null;for(let n of e.split(`
`)){let s=n.trim();if(!s||s.startsWith("#"))continue;let a=s.match(gg);if(a){r?t.lists[r].push(a[1].trim()):t.bare===null&&(t.bare=a[1].trim());continue}let i=hg.test(s)?null:s.match(fg);if(i){let l=i[1].trim().toLowerCase(),p=i[2].trim();p===""?(r=l,t.lists[l]=t.lists[l]??[]):(r=null,t.values[l]=p);continue}r=null,t.bare===null&&(t.bare=s)}return t}function kc(e,t,r=500){let n=e.values[t];if(n===void 0)return null;let s=Number.parseInt(n,10);return!Number.isFinite(s)||s<1?null:Math.min(s,r)}async function jn(e){if(!e.id||!e.title.trim())return!1;let t=await Ut(e);return t&&g.undo.push({label:d("todo.undo.add",{title:e.title.trim()}),undo:async()=>({ok:await Kt(e.id)}),redo:async()=>({ok:await Ut(e)})}),t}async function bo(e,t,r,n){if(!e||!t.title.trim())return!1;let s=Cn(t),a=s?{...t}:t;s&&(delete a.historyLoaded,delete a.completionSummary);let i=await Rs(e,a,r,n),l=i?.previous,p=l?.title?{...l,group:Po(l.group,Ye(g.getState().groups))??l.group}:null,c=s?{...a,history:t.history===void 0?p?.history:t.history}:t,u=i!==null;return u&&p&&g.undo.push({label:d("todo.undo.edit",{title:p.title}),undo:async()=>({ok:await Fs(e,p)}),redo:async()=>({ok:await Fs(e,c)})}),u}async function Vn(e){let t=await Ve(e),r=await Kt(e);return r&&t&&g.undo.push({label:d("todo.undo.delete",{title:t.title}),undo:async()=>({ok:await Ut(t)}),redo:async()=>({ok:await Kt(e)})}),r}async function Ht(e,t){return await g.ui.confirm({title:d("todo.delete.title"),message:o.createElement("span",null,o.createElement("strong",null,e.title),` ${d("todo.delete.message")}`),actions:[{label:d("auto.77dfd2135f4d"),value:"cancel",variant:"ghost"},{label:d("auto.f6fdbe48dc54"),value:"delete",variant:"danger"}]})!=="delete"?!1:(await t(e.id),!0)}async function mi(e,t){let r=await Ve(e);return r?bo(e,{...r,...Ee(t),updatedAt:new Date().toISOString()}):!1}var fi="notes-todo-fence-styles";function bg(){if(document.getElementById(fi))return;let e=document.createElement("style");e.id=fi,e.textContent=`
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
`,document.head.appendChild(e)}var Sc=()=>{let e=new Date,t=r=>String(r).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`},yg=e=>{let t=new Date;t.setDate(t.getDate()+e);let r=n=>String(n).padStart(2,"0");return`${t.getFullYear()}-${r(t.getMonth()+1)}-${r(t.getDate())}`};function wg(e,t){let r=Sc(),n=yg(7),s=t.tag?t.tag.replace(/^#/,"").toLowerCase():null;return e.filter(a=>!(t.status==="open"&&a.completed||t.status==="completed"&&!a.completed||s&&!a.tags.some(i=>i.replace(/^#/,"").toLowerCase()===s)||t.due==="today"&&a.dueDate!==r||t.due==="week"&&(!a.dueDate||a.dueDate>n)||t.due==="overdue"&&(!a.dueDate||a.dueDate>=r||a.completed))).sort((a,i)=>(a.dueDate||"9999").localeCompare(i.dueDate||"9999")).slice(0,t.limit)}var vg=({code:e})=>{let[t,r]=o.useState(null);o.useEffect(()=>{let u=ye(),m=!0,h=()=>{Xe(u).then(v=>{u.assertActive(),m&&r(v)}).catch(()=>{})};h();let b=$t(h);return()=>{m=!1,b()}},[]);let n=Tc(e),s=(n.values.status??"open").toLowerCase(),a=(n.values.due??"").toLowerCase(),i={tag:n.values.tag??n.bare??null,status:s==="completed"?"completed":s==="all"?"all":"open",due:a==="today"||a==="week"||a==="overdue"?a:null,limit:kc(n,"limit",100)??10};if(!t)return o.createElement("div",{className:"todo-fence-empty"},d("auto.33ce417454bf"));let l=wg(t,i),p=Sc(),c=u=>{let m={...u,completed:!u.completed,status:u.completed?"open":"completed"};r(h=>h&&h.map(b=>b.id===u.id?m:b)),bo(u.id,m)};return o.createElement(o.Fragment,null,o.createElement("div",{className:"todo-fence-head",onClick:u=>g.workspace.openMainTab({newTab:g.ui.hasModKey(u)}),title:d("auto.edbe7ad07b4a")},o.createElement("span",{className:"t"},"To-Do",i.tag?` \xB7 #${i.tag.replace(/^#/,"")}`:""),o.createElement("span",{className:"c"},l.length,i.due?` \xB7 ${i.due}`:"")),l.length===0&&o.createElement("div",{className:"todo-fence-empty"},d("auto.a93c9cdad41c")),l.map(u=>o.createElement("div",{key:u.id,className:`todo-fence-row ${u.completed?"done":""}`},o.createElement("input",{type:"checkbox",checked:u.completed,onChange:()=>c(u),"aria-label":u.title}),u.priority!=="normal"&&o.createElement("span",{className:`pri pri-${u.priority}`},Ze.find(m=>m.id===u.priority)?.symbol),o.createElement("span",{className:"t"},u.title),u.tags.slice(0,2).map(m=>o.createElement("span",{key:m,className:"tag"},"#",m.replace(/^#/,""))),u.dueDate&&o.createElement("span",{className:`due ${!u.completed&&u.dueDate<p?"overdue":""}`},u.dueDate))))};function Ec(){let e=g.markdown.registerCodeBlockRenderer("todo",(t,r)=>(bg(),r.classList.add("todo-fence"),g.ui.renderReact(r,o.createElement(vg,{code:t}))),{examples:xc.todo});return()=>{e(),document.getElementById(fi)?.remove()}}var hi=".valley/assets/icons/todo-icon",xg=new Set(["svg","g","path","circle","ellipse","rect","line","polyline","polygon"]),Tg=new Set(["xmlns","viewBox","d","x","y","width","height","x1","y1","x2","y2","cx","cy","r","rx","ry","points","fill","fill-rule","clip-rule","fill-opacity","stroke","stroke-width","stroke-linecap","stroke-linejoin","stroke-opacity","opacity","transform"]);function kg(e){if(e.length>64e3||/<!DOCTYPE|<!ENTITY/i.test(e))return null;let t=new DOMParser().parseFromString(e,"image/svg+xml"),r=t.documentElement;if(r.localName!=="svg"||t.querySelector("parsererror"))return null;for(let n of[r,...r.querySelectorAll("*")]){if(!xg.has(n.tagName)){n.remove();continue}for(let s of[...n.attributes])(!Tg.has(s.name)||/url\s*\(|javascript:|expression\s*\(/i.test(s.value))&&n.removeAttribute(s.name)}return r.querySelector("path,circle,ellipse,rect,line,polyline,polygon")?(r.setAttribute("width","100%"),r.setAttribute("height","100%"),new XMLSerializer().serializeToString(r)):null}function Sg(e,t){let n=new DOMParser().parseFromString(t,"image/svg+xml").documentElement;for(let l of n.querySelectorAll("*"))for(let p of["stroke","fill"]){let c=l.getAttribute(p);c&&c!=="none"&&l.setAttribute(p,"#000")}let s=n.getAttribute("fill")==="none"?"none":"#000",a=[...n.childNodes].map(l=>new XMLSerializer().serializeToString(l)).join(""),i=`todo-icon-${e.toLowerCase().replace(/[^a-z0-9-]/g,"-")}`;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" height="100%"><defs><mask id="${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><rect width="24" height="24" fill="#fff"/><g transform="translate(12 12) scale(0.56) translate(-12 -12)" fill="${s}" stroke="#000" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${a}</g></mask></defs><circle cx="12" cy="12" r="10" fill="currentColor" mask="url(#${i})"/></svg>`}function Bn(){return g.runtime.getOrCreate("todo.taskIcons",()=>({icons:{},revision:0,listeners:new Set,pending:null}))}function gi(){let e=Bn();return e.pending||(e.pending=g.backend.call("taskIcons",{}).then(t=>{let r={};for(let[n,s]of Object.entries(t?.icons??{})){let a=kg(s);a&&(r[n]=Sg(n,a))}e.icons=r,e.loaded=!0,e.revision+=1,e.listeners.forEach(n=>n())}).catch(()=>{}).finally(()=>{e.pending=null})),e.pending}function Ac(){return Bn().revision}function Dc(e){return e?Bn().icons[e]:void 0}function Hn(){let e=Bn();return o.useEffect(()=>{e.loaded||gi()},[e]),o.useSyncExternalStore(o.useCallback(t=>(e.listeners.add(t),()=>{e.listeners.delete(t)}),[e]),()=>e.revision),e.icons}function Cc(){gi();let e,t=g.realm.onChanged(r=>{!r.full&&!r.changes.some(n=>n.relPath.startsWith(`${hi}/`))||(window.clearTimeout(e),e=window.setTimeout(()=>{gi()},150))});return()=>{window.clearTimeout(e),t()}}function Ic(e){let r=g?.settings.get().statuses?.icons?.[e];return typeof r=="string"&&r?r:void 0}var Z=e=>o.createElement("svg",{className:e.className,style:e.style,width:"1em",height:"1em",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},e.title?o.createElement("title",null,e.title):null,e.children),Wt=e=>o.createElement("svg",{className:e.className,style:e.style,width:"1em",height:"1em",viewBox:e.viewBox??"0 0 24 24",fill:"currentColor","aria-hidden":!0},e.title?o.createElement("title",null,e.title):null,e.children),Eg=e=>o.createElement(Wt,{...e},o.createElement("path",{d:"M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"})),Ag=e=>o.createElement(Wt,{...e,viewBox:"2 2 20 20"},o.createElement("circle",{cx:"12",cy:"12",r:"10",fill:"#fff"}),o.createElement("path",{d:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"})),Dg=e=>o.createElement(Wt,{...e},o.createElement("path",{d:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2a8 8 0 0 1 0 16z"})),Cg=e=>o.createElement(Wt,{...e},o.createElement("path",{d:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 5v5.3l3.6 2.1-.8 1.4L11 13V7z"})),Ig=e=>o.createElement(Wt,{...e},o.createElement("path",{d:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM7 11h5.2l-1.9-1.9 1.4-1.4L16.2 12l-4.5 4.3-1.4-1.4 1.9-1.9H7z"})),Ng=e=>o.createElement(Wt,{...e},o.createElement("path",{d:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm2.6 4.2a5.6 5.6 0 0 0 4.1 8.9 5.7 5.7 0 1 1-4.1-8.9z"})),Pg=e=>o.createElement(Wt,{...e},o.createElement("path",{d:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.2 14.3-4-4 1.4-1.4 2.6 2.6 5.6-5.6L17.8 9z"})),Lg={inprogress:Dg,waiting:Cg,onhold:Ag,delegated:Ig,deferred:Ng,completed:Pg,canceled:Eg},we=({status:e,dotCls:t,color:r})=>{let n=r?{color:r}:void 0,s=Dc(Ic(e??"open"));if(s)return o.createElement("span",{className:`todo-status-menu-svg todo-status-asset ${t}`,style:n,"aria-hidden":"true",dangerouslySetInnerHTML:{__html:s}});let a=e?Lg[e]:void 0;return a?o.createElement(a,{className:`todo-status-menu-svg ${t}`,style:n}):o.createElement("span",{className:`todo-status-menu-dot ${t}`,style:n})},ct=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M12 5v14M5 12h14"})),kt=e=>o.createElement(Z,{...e},o.createElement("circle",{cx:"11",cy:"11",r:"8"}),o.createElement("path",{d:"m21 21-4.3-4.3"})),be=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M18 6 6 18M6 6l12 12"})),qt=e=>o.createElement(Z,{...e},o.createElement("circle",{cx:"9",cy:"6",r:"1"}),o.createElement("circle",{cx:"15",cy:"6",r:"1"}),o.createElement("circle",{cx:"9",cy:"12",r:"1"}),o.createElement("circle",{cx:"15",cy:"12",r:"1"}),o.createElement("circle",{cx:"9",cy:"18",r:"1"}),o.createElement("circle",{cx:"15",cy:"18",r:"1"})),Nc=e=>o.createElement(Z,{...e},o.createElement("rect",{x:"5",y:"10",width:"14",height:"11",rx:"2"}),o.createElement("path",{d:"M8 10V7a4 4 0 0 1 8 0v3"})),Pc=e=>o.createElement(Z,{...e},o.createElement("circle",{cx:"12",cy:"12",r:"1"}),o.createElement("circle",{cx:"19",cy:"12",r:"1"}),o.createElement("circle",{cx:"5",cy:"12",r:"1"})),Lc=e=>o.createElement(Z,{...e},o.createElement("circle",{cx:"12",cy:"12",r:"9"}),o.createElement("path",{d:"M12 11v5M12 8h.01"})),Wn=e=>o.createElement(Z,{...e},o.createElement("rect",{x:"3",y:"4",width:"18",height:"3",rx:"1"}),o.createElement("rect",{x:"3",y:"10.5",width:"18",height:"3",rx:"1"}),o.createElement("rect",{x:"3",y:"17",width:"18",height:"3",rx:"1"})),qn=e=>o.createElement(Z,{...e},o.createElement("rect",{x:"3",y:"3",width:"18",height:"7",rx:"1.5"}),o.createElement("rect",{x:"3",y:"14",width:"18",height:"7",rx:"1.5"})),qo=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M5 19V5M2 8l3-3 3 3M11 7h10M11 12h7M11 17h4"})),Yo=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M5 5v14M2 16l3 3 3-3M11 7h4M11 12h7M11 17h10"})),Oc=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M20 12a8 8 0 1 1-2.3-5.7L20 8.6"}),o.createElement("path",{d:"M20 4v4.6h-4.6M12 8v4l3 2"})),Mc=e=>o.createElement(Z,{...e},o.createElement("rect",{x:"3",y:"4",width:"18",height:"17",rx:"2"}),o.createElement("path",{d:"M8 2v4M16 2v4M3 9h18M12 12v6M9 15h6"})),_c=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M3 19 9 5l6 14M5.2 14h7.6M18 8v11M16 19h4"})),Xo=e=>o.createElement(Z,{...e},o.createElement("path",{d:"m6 9 6 6 6-6"})),ve=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"}),o.createElement("path",{d:"M4 22v-7"})),Gc=e=>o.createElement(Wt,{...e,viewBox:"0 0 192 512"},o.createElement("path",{d:"M176 432c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80zM25.26 25.199l13.6 272C39.499 309.972 50.041 320 62.83 320h66.34c12.789 0 23.331-10.028 23.97-22.801l13.6-272C167.425 11.49 156.496 0 142.77 0H49.23C35.504 0 24.575 11.49 25.26 25.199z"})),Rc=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M12 20h9"}),o.createElement("path",{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"})),Yn=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M2 7h7l2 3h11v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z"}),o.createElement("path",{d:"m9 14 3 3 3-3M12 17V9"})),zc=e=>o.createElement(Z,{...e},o.createElement("circle",{cx:"12",cy:"12",r:"10"})),Be=e=>o.createElement(Z,{...e},o.createElement("circle",{cx:"12",cy:"12",r:"10"}),o.createElement("path",{d:"m8 12 3 3 5-6"})),Yt=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6"}),o.createElement("path",{d:"M10 11v6M14 11v6"})),Xn=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"}),o.createElement("path",{d:"M10.3 21a1.94 1.94 0 0 0 3.4 0"})),Zn=e=>o.createElement(Z,{...e},o.createElement("circle",{cx:"12",cy:"12",r:"9"}),o.createElement("path",{d:"M12 7v5l3 2"})),Xt=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M6 20v-4M12 20V10M18 20V4"})),St=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"}),o.createElement("path",{d:"M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"})),Fc=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.09a2 2 0 0 1-1-1.74v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2Z"}),o.createElement("circle",{cx:"12",cy:"12",r:"3"})),Jn=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M3 7V5c0-1.1.9-2 2-2h2M17 3h2c1.1 0 2 .9 2 2v2M21 17v2c0 1.1-.9 2-2 2h-2M7 21H5c-1.1 0-2-.9-2-2v-2"}),o.createElement("rect",{width:"7",height:"5",x:"7",y:"5",rx:"1"}),o.createElement("rect",{width:"7",height:"5",x:"10",y:"14",rx:"1"})),$c=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M3 11l19-9-9 19-2-8-8-2z"})),ze=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"}),o.createElement("circle",{cx:"12",cy:"10",r:"3"})),Zt=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M21.4 11.05 12.25 20.2a6 6 0 0 1-8.49-8.49l9.2-9.19a4 4 0 0 1 5.65 5.66l-9.2 9.19a2 2 0 0 1-2.82-2.83l8.49-8.48"})),Et=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"}),o.createElement("path",{d:"M14 2v6h6"})),Qn=e=>o.createElement(Z,{...e},o.createElement("rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}),o.createElement("circle",{cx:"9",cy:"9",r:"2"}),o.createElement("path",{d:"m21 15-4.6-4.6a2 2 0 0 0-2.8 0L3 21"})),ea=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M9 18V5l12-2v13"}),o.createElement("circle",{cx:"6",cy:"18",r:"3"}),o.createElement("circle",{cx:"18",cy:"16",r:"3"})),ta=e=>o.createElement(Z,{...e},o.createElement("path",{d:"m22 8-6 4 6 4V8z"}),o.createElement("rect",{width:"14",height:"12",x:"2",y:"6",rx:"2"})),Zo=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M21 12V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6"}),o.createElement("path",{d:"M16 2v4M8 2v4M3 10h18"}),o.createElement("circle",{cx:"18",cy:"18",r:"4"}),o.createElement("path",{d:"M18 16.5V18l1 1"})),Mr=e=>o.createElement(Z,{...e},o.createElement("rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}),o.createElement("path",{d:"M16 2v4M8 2v4M3 10h18"}),o.createElement("circle",{cx:"12",cy:"15",r:"2",fill:"currentColor",stroke:"none"})),gt=e=>o.createElement(Z,{...e},o.createElement("rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}),o.createElement("path",{d:"M16 2v4M8 2v4M3 10h18"}),o.createElement("path",{d:"M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"})),_r=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M22 12h-6l-2 3h-4l-2-3H2"}),o.createElement("path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"})),Gr=e=>o.createElement(Z,{...e},o.createElement("circle",{cx:"12",cy:"12",r:"10"}),o.createElement("path",{d:"M12 8l4 4-4 4M8 12h8"})),oa=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M3 18h18"}),o.createElement("path",{d:"M5 18v-3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"}),o.createElement("path",{d:"M6 13V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v6"}),o.createElement("path",{d:"M4 21v-3M20 21v-3"})),Uc=e=>o.createElement(Z,{...e},o.createElement("path",{d:"m7 20 5-5 5 5M7 4l5 5 5-5"})),Jo=e=>o.createElement(Z,{...e},o.createElement("path",{d:"m7 15 5 5 5-5M7 9l5-5 5 5"})),ra=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M12 19V5M5 12l7-7 7 7"})),na=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M12 5v14M19 12l-7 7-7-7"})),Kc=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M5 12h14M12 5l7 7-7 7"})),jc=e=>o.createElement(Z,{...e},o.createElement("path",{d:"m15 18-6-6 6-6"})),aa=e=>o.createElement(Z,{...e},o.createElement("path",{d:"m9 18 6-6-6-6"})),Vc=e=>o.createElement(Z,{...e},o.createElement("path",{d:"m11 17-5-5 5-5M18 17l-5-5 5-5"})),Bc=e=>o.createElement(Z,{...e},o.createElement("path",{d:"m6 17 5-5-5-5M13 17l5-5-5-5"})),Hc=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"})),sa=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M5 12h14"})),Wc=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M3 6h18M7 12h10M10 18h4"})),ia=e=>o.createElement(Z,{...e},o.createElement("rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}),o.createElement("path",{d:"M16 2v4M8 2v4M3 10h18M7 15h10"})),da=e=>o.createElement(Z,{...e},o.createElement("path",{d:"M16 4H9a3 3 0 0 0-2.83 4M14 12a4 4 0 0 1 0 8H6M4 12h16"}));function yo(e){let t=e.lng!==void 0&&e.lat!==void 0?`${e.lat},${e.lng}`:e.name;g.links.open({category:"location",value:t})}var Qo=({value:e,onChange:t,disabled:r=!1,autoFocus:n=!1})=>{let s=o.useRef(null),[a,i]=o.useState([]),[l,p]=o.useState("idle"),[c,u]=o.useState(-1),[m,h]=o.useState(!1),b=o.useRef(null),v=o.useRef(0),T=o.useRef(!1);o.useEffect(()=>{s.current&&document.activeElement!==s.current&&(s.current.value=e?.name??"")},[e?.name]),o.useEffect(()=>()=>{b.current!==null&&window.clearTimeout(b.current)},[]),o.useEffect(()=>{n&&s.current?.focus()},[n]);let S=E=>{b.current!==null&&window.clearTimeout(b.current);let k=++v.current;if(E.trim().length<2){i([]),p("idle"),h(!1);return}h(!0),p("searching"),b.current=window.setTimeout(()=>{g.resources.search({query:E.trim(),kinds:["place"],limit:8}).then(z=>{k===v.current&&(i(z),u(z.length?0:-1),p("done"))},()=>{k===v.current&&(i([]),u(-1),p("failed"))})},250)},O=E=>{let k=Number(E.metadata?.longitude),z=Number(E.metadata?.latitude),q=(E.value??E.label).trim();T.current=!0,v.current++,s.current&&(s.current.value=q),h(!1),i([]),t({name:q,...Number.isFinite(k)&&Number.isFinite(z)?{lng:k,lat:z}:{}})},D=()=>{let E=s.current?.value.trim()??"";if(v.current++,h(!1),T.current){T.current=!1;return}E!==(e?.name??"")&&t(E?{name:E}:void 0)};return o.createElement("div",{className:"todo-location"},o.createElement("div",{className:"todo-location-row"},o.createElement("div",{className:"todo-location-field"},o.createElement(kt,{className:"todo-location-field-icon"}),o.createElement("input",{ref:s,className:"todo-location-field-input",type:"text",defaultValue:e?.name??"",placeholder:d("todo.locationPlaceholder"),"aria-label":d("todo.location"),"aria-autocomplete":"list","aria-expanded":m,disabled:r,autoComplete:"off",spellCheck:!1,onChange:E=>{T.current=!1,S(E.currentTarget.value)},onFocus:E=>{E.currentTarget.value.trim().length>=2&&a.length&&h(!0)},onBlur:D,onKeyDown:E=>{E.nativeEvent.isComposing||(E.key==="ArrowDown"&&a.length?(E.preventDefault(),h(!0),u(k=>(k+1)%a.length)):E.key==="ArrowUp"&&a.length?(E.preventDefault(),u(k=>k<=0?a.length-1:k-1)):E.key==="Enter"?(E.preventDefault(),m&&a[c]?O(a[c]):D()):E.key==="Escape"&&m&&(E.preventDefault(),E.stopPropagation(),v.current++,h(!1)))}})),e&&o.createElement(o.Fragment,null,o.createElement("button",{className:"todo-menu-btn",disabled:r,type:"button",title:d("todo.openLocation"),"aria-label":d("todo.openLocationOf",{p0:e.name}),onClick:()=>yo(e)},o.createElement($c,null)),o.createElement("button",{className:"todo-menu-btn",disabled:r,type:"button",title:d("todo.removeLocation"),"aria-label":d("todo.removeLocation"),onMouseDown:E=>E.preventDefault(),onClick:()=>{v.current++,s.current&&(s.current.value=""),i([]),h(!1),t(void 0)}},o.createElement(be,null)))),m&&o.createElement("ul",{className:"todo-location-hits",role:"listbox","aria-label":d("todo.location")},l==="searching"&&!a.length&&o.createElement("li",{className:"todo-location-status"},d("todo.location.searching")),l==="done"&&!a.length&&o.createElement("li",{className:"todo-location-status"},d("todo.location.noResults")),l==="failed"&&o.createElement("li",{className:"todo-location-status"},d("todo.location.failed")),a.map((E,k)=>o.createElement("li",{key:E.id,role:"option","aria-selected":k===c},o.createElement("button",{type:"button",className:"todo-location-hit"+(k===c?" is-active":""),onMouseDown:z=>z.preventDefault(),onMouseEnter:()=>u(k),onClick:()=>O(E)},o.createElement("span",{className:"todo-location-hit-name"},o.createElement(ze,null),E.label),E.description&&o.createElement("span",{className:"todo-location-hit-context"},E.description))))))};function Og(){try{return Lr(g?.getState().weekStart)}catch{return 1}}function ua(e,t=Og()){if(la.today!==e||la.weekStart!==t){let r=ho(e).getDay();la={today:e,weekStart:t,end:it(e,6-(r-t+7)%7)}}return la.end}var la={today:"",weekStart:-1,end:""},Fe={kind:"smart",id:"all"},ca=[{id:"scheduled",labelKey:"todo.view.scheduled",color:ge("red"),dated:!0},{id:"today",labelKey:"todo.view.today",color:ge("primary-blue"),dated:!0},{id:"week",labelKey:"todo.view.week",color:ge("violet"),dated:!0},{id:"flagged",labelKey:"todo.view.flagged",color:ge("yellow"),dated:!1},{id:"all",labelKey:"todo.view.all",color:ge("gray"),dated:!1},{id:"completed",labelKey:"todo.view.completed",color:ge("green"),dated:!1}],Rr=ca.map(e=>e.id);function bi(e){let t=e&&typeof e=="object"?e:{},r=[];for(let c of Array.isArray(t.order)?t.order:[])typeof c=="string"&&Rr.includes(c)&&!r.includes(c)&&r.push(c);Rr.forEach((c,u)=>{if(r.includes(c))return;let m=Rr.slice(0,u).reverse().find(h=>r.includes(h));r.splice(m?r.indexOf(m)+1:0,0,c)});let n=Array.isArray(t.hidden)?t.hidden:[],s=r.filter(c=>n.includes(c));s.length===r.length&&s.shift();let a=t.colors&&typeof t.colors=="object"?t.colors:{},i={};for(let c of Rr){let u=a[c];typeof u=="string"&&/^(palette:[\w-]+|#[0-9a-f]{6})$/i.test(u)&&(i[c]=u)}let l=t.textColors&&typeof t.textColors=="object"?t.textColors:{},p={};for(let c of Rr){let u=l[c];(u==="white"||u==="black")&&(p[c]=u)}return{order:r,hidden:s,colors:i,textColors:p}}function Yc(e){return e.order.filter(t=>!e.hidden.includes(t)).map(t=>zr(t,e))}function zr(e,t){let r=ca.find(a=>a.id===e)??ca.find(a=>a.id==="all"),n=t?.colors[r.id],s=t?.textColors?.[r.id];return n||s?{...r,...n?{color:n}:{},...s?{textColor:s}:{}}:r}function Fr(e,t){return e.textColor==="white"?"#ffffff":e.textColor==="black"?"#000000":t(e.color)}var qc=new WeakMap;function Mg(e){let t=qc.get(e),r=hl();if(t&&t.names===e.names&&t.count===e.names.length&&t.revision===r)return t.keys;let n=new Set(e.names.flatMap(s=>[...vt(s)]));return qc.set(e,{names:e.names,count:e.names.length,revision:r,keys:n}),n}function _g(e,t,r=se(new Date)){if(t.kind==="groups")return e.group?Mg(t).has(J(e.group)):t.includeUngrouped===!0;if(t.kind==="tag"){let n=t.name.toLowerCase();return e.tags?.some(s=>(s.charCodeAt(0)===35?s.slice(1):s).toLowerCase()===n)===!0}if(t.kind==="nogroup")return!e.group;switch(t.id){case"scheduled":return!!e.dueDate;case"today":return!!e.dueDate&&e.dueDate.slice(0,10)<=r;case"week":return!!e.dueDate&&e.dueDate.slice(0,10)<=ua(r);case"flagged":return!!e.flagged;case"completed":return e.completed;default:return!0}}function Xc(e,t,r,n=se(new Date)){return _g(e,t,n)?t.kind==="smart"&&t.id==="completed"?e.completed:r||!e.completed:!1}function Zc(e,t=se(new Date)){let r={scheduled:0,today:0,week:0,flagged:0,all:0,completed:0},n=ua(t);for(let s of e){if(s.completed){r.completed++;continue}r.all++,s.flagged&&r.flagged++;let a=s.dueDate?.slice(0,10)??"";a&&(r.scheduled++,a<=t&&r.today++,a<=n&&r.week++)}return r}function pa(e,t=!0){let r=new Map,n=0;for(let s of e){if(t&&s.completed)continue;let a=J(s.group??"");r.set(a,(r.get(a)??0)+1),s.group||n++}return{byKey:r,ungrouped:n}}function $r(e,t){if(t===null)return e.ungrouped;let r=0;for(let n of vt(t))r+=e.byKey.get(n)??0;return r}function ut(e){switch(e.kind){case"groups":return`groups:${encodeURIComponent(JSON.stringify({names:e.names,includeUngrouped:e.includeUngrouped===!0}))}`;case"nogroup":return"nogroup";case"tag":return`tag:${e.name}`;default:return e.id}}var Gg=ca.map(e=>e.id);function Ur(e){if(typeof e!="string")return Fe;let t=e.trim();if(t==="nogroup")return{kind:"nogroup"};if(t.startsWith("tag:")){let r=t.slice(4).trim();return r?{kind:"tag",name:r}:Fe}if(t.startsWith("group:")){let r=t.slice(6).trim();return r?{kind:"groups",names:[r]}:Fe}if(t.startsWith("groups:"))try{let r=JSON.parse(decodeURIComponent(t.slice(7)));if(!r||typeof r!="object")return Fe;let n=r,s=Array.isArray(n.names)?[...new Set(n.names.filter(i=>typeof i=="string"&&!!i.trim()).map(i=>i.trim()))]:[],a=n.includeUngrouped===!0;return s.length||a?{kind:"groups",names:s,includeUngrouped:a}:Fe}catch{return Fe}return Gg.includes(t)?{kind:"smart",id:t}:t.startsWith("due:")?{kind:"smart",id:t==="due:today"?"today":"scheduled"}:Fe}function ma(e,t){return ut(e)===ut(t)}function jr(e,t,r){let n=()=>g.runtime.getOrCreate(e,()=>({value:null,listeners:new Set,...r?.()})),s=()=>{let i=n();return i.value===null&&(i.value=t()),i.value},a=i=>{let l=n();return l.listeners.add(i),()=>{l.listeners.delete(i)}};return{cell:n,get:s,peek:()=>n().value,set:i=>{let l=n();l.value=i;for(let p of l.listeners)p(i)},subscribe:a,reset:()=>{n().value=null},use:()=>{let[i,l]=o.useState(s);return o.useEffect(()=>a(l),[]),i}}}var Rg=300,zg=["group","notes","status","location","tags"],Qc="panelChip",eu="pageShowCompleted",yi="statusFilter",xi="dateBreakdown",tu="smartLists",wi="pageSearch",ou="pageSort",Fg={todo:"panelPresentation",attachment:"attachmentPanelPresentation"},ru=["due","priority","flagged","updated","created","name"];function Jc(e){let t=e&&typeof e=="object"?e:{};return{compact:t.compact!==!1,sortField:ru.includes(t.sortField)?t.sortField:"due",sortDir:t.sortDir==="asc"?"asc":"desc",showCompleted:t.showCompleted===!0,statusFilter:Cr(t.statusFilter),groupNames:Array.isArray(t.groupNames)?[...new Set(t.groupNames.filter(r=>typeof r=="string"&&r.trim().length>0).map(r=>r.trim()))]:[],includeUngrouped:t.includeUngrouped===!0}}function ba(e){let t=Fg[e],r=o.useCallback(()=>Jc(g.settings.get()[t]),[t]),[n,s]=o.useState(r);o.useEffect(()=>g.settings.subscribe(()=>s(r())),[r]);let a=o.useCallback(i=>{s(l=>{let p=Jc({...l,...i});return g.settings.set(t,p),p})},[t]);return[n,a]}function fa(){let e=g.settings.get()[xi];return e==="weekly"||e==="daily"?e:"monthly"}function ya(){let[e,t]=o.useState(fa);return o.useEffect(()=>g.settings.subscribe(()=>t(fa())),[]),e}var Vr=e=>g.settings.get()[e],nu=()=>{let e=Vr(wi);return typeof e=="string"?e.slice(0,500):""},At=jr("todo.view",()=>Ur(Vr(Qc)),()=>({history:[],historyIndex:-1})),er=jr("todo.showCompleted",()=>Vr(eu)===!0),tr=jr("todo.statusFilter",()=>{let e=Vr(yi),t=Cr(e);return typeof e=="string"&&e!=="all"&&t!=="all"&&g.settings.set(yi,t),t}),or=jr("todo.search",nu),Kr=jr("todo.pageSort",()=>Ti(Vr(ou)));function Dt(){let e=At.get(),t=At.cell();return t.historyIndex<0&&(t.history=[e],t.historyIndex=0),e}function au(e){At.set(e),g.settings.set(Qc,ut(e))}function tt(e){if(ma(Dt(),e))return;let t=At.cell();t.history=[...t.history.slice(0,t.historyIndex+1),e].slice(-20),t.historyIndex=t.history.length-1,au(e)}function wa(){Dt();let{history:e,historyIndex:t}=At.cell();return{canGoBack:t>0,canGoForward:t<e.length-1}}function rr(e){Dt();let t=At.cell(),r=t.historyIndex+e;r<0||r>=t.history.length||(t.historyIndex=r,au(t.history[r]))}var Br=At.subscribe;function su(){ha();let e=At.cell();e.history=[],e.historyIndex=-1;for(let t of[At,er,tr,or,Kr])t.reset()}function ga(){return bi(g.settings.get()[tu])}function iu(e){g.settings.set(tu,bi(e))}function du(){let[e,t]=o.useState(ga);return o.useEffect(()=>g.settings.subscribe(()=>t(ga())),[]),e}function ha(){let e=or.cell(),t=e.pending;t&&(e.pending=void 0,clearTimeout(t.timer),t.forget(),e.value!==null&&t.write(e.value))}function va(e){let t=or.cell(),r=e.slice(0,500);if(t.value===r)return;if(or.set(r),r===""){t.pending&&(clearTimeout(t.pending.timer),t.pending.forget(),t.pending=void 0),g.settings.set(wi,r);return}t.pending&&clearTimeout(t.pending.timer);let n=g,s=i=>{n.settings.set(wi,i).catch(()=>{})},a=t.pending?.forget??ye()?.onDispose(ha)??(()=>{});t.pending={timer:setTimeout(ha,Rg),write:s,forget:a}}function xa(){return[or.use(),va]}function Ti(e){let t=e&&typeof e=="object"?e:{};return{field:t.field==="auto"||zg.includes(t.field)||ru.includes(t.field)?t.field:"auto",dir:t.dir==="desc"?"desc":"asc"}}function lu(e){let t=Ti(e),r=Kr.peek();r?.field===t.field&&r.dir===t.dir||(Kr.set(t),g.settings.set(ou,t))}function cu(){return[Kr.use(),lu]}function Ta(e=Dt()){return{v:1,view:ut(e),showCompleted:er.get(),statusFilter:tr.get(),search:or.peek()??nu(),sort:Kr.get()}}function ka(e,t=!1){return e.v!==1?!1:(t||tt(Ur(e.view)),It(e.showCompleted===!0),vi(Cr(e.statusFilter)),va(typeof e.search=="string"?e.search:""),ha(),lu(Ti(e.sort)),!0)}function vi(e){let t=Cr(e),r=tr.get();r==="all"&&t==="all"||r!=="all"&&t!=="all"&&r.length===t.length&&r.every((n,s)=>n===t[s])||(tr.set(t),g.settings.set(yi,t))}function Ct(){let e=tr.use();return o.useEffect(()=>g.settings.subscribe(()=>vi(tr.get())),[]),[e,vi]}function Sa(){let[e,t]=o.useState(Dt);return o.useEffect(()=>Br(t),[]),e}function It(e){er.peek()!==e&&(er.set(e),g.settings.set(eu,e))}function Nt(){return[er.use(),()=>It(!er.get())]}function pu(e){let t=e.dueDate?.slice(0,10);if(!t)return!1;let r=g.interop.services.providers(Do).find(n=>n.owner===g.pluginId)?.providerId;return g.links.open({category:"date",value:t,context:{startTime:e.startTime,endTime:e.endTime,sourceId:r,itemId:e.id}}),!0}function mu(e,t){return vn(e)?e:t}function $g(e){let t=[];return e.filePath&&t.push("note"),e.attachments?.length&&t.push("attachment"),e.urls?.length&&t.push("link"),e.location&&t.push("location"),t.length>0?t:void 0}function Ug(e,t){return e.dueDate?{badges:$g(e),icon:"list-todo",id:e.id,documentRef:{pluginId:g.pluginId,sourceId:"tasks",itemId:e.id},title:e.title,date:e.dueDate.slice(0,10),...Re(e)?{endDate:Re(e)}:{},startTime:e.startTime,endTime:e.endTime,completed:e.completed,filePath:e.filePath,tags:e.tags,note:e.note,location:e.location,urls:e.urls,attachments:e.attachments,priority:e.priority,status:e.status,...e.group?{group:e.group}:{},...e.color?{color:e.color}:e.group?{color:De(e.group,t)}:{}}:null}function Kg(e,t){return{...e,title:t.title?.trim()||e.title,dueDate:t.date??e.dueDate,endDate:"endDate"in t?t.endDate:e.endDate,startTime:"startTime"in t?t.startTime:e.startTime,endTime:"endTime"in t?t.endTime:e.endTime,note:"note"in t?t.note??"":e.note,location:"location"in t?t.location:e.location,urls:"urls"in t?t.urls:e.urls,attachments:"attachments"in t?t.attachments:e.attachments,group:"group"in t?t.group:e.group,tags:t.tags??e.tags,priority:mu(t.priority,e.priority),filePath:"filePath"in t?t.filePath:e.filePath,...t.completed===void 0?{}:Ee(t.completed?"completed":null),updatedAt:new Date().toISOString()}}function uu(e){let t=e.lastIndexOf("/");return t===-1?e:e.slice(t+1)}var ki="attachment:",Si="url:";function jg(e){let t=[{id:"open-owner",label:"Open in To-Do",labelKey:"todo.action.openInTodo",icon:"checklist"},{id:"edit",label:"Edit",labelKey:"todo.action.edit",icon:"edit"}],r=[];e.filePath&&r.push({id:"open-note",label:"Open note",labelKey:"todo.action.openNote",description:uu(e.filePath),icon:"note"});let n=e.attachments??[];n.length>0&&r.push({id:"open-attachment",label:"Attachment",labelKey:"todo.action.openAttachment",icon:"attachment",submenu:n.map(a=>({id:`${ki}${a}`,label:uu(a),description:a,icon:"attachment"}))});let s=e.urls??[];return s.length>0&&r.push({id:"open-link",label:"Link",labelKey:"todo.action.openLink",icon:"link",submenu:s.map(a=>({id:`${Si}${a}`,label:a,icon:"link"}))}),e.location&&r.push({id:"show-on-map",label:"Show on map",labelKey:"todo.action.showOnMap",description:e.location.name,icon:"map"}),r.length>0&&t.push(...r),t}async function Vg(e,t){if(t.startsWith(ki)){let r=t.slice(ki.length);return(e.attachments??[]).includes(r)?(g.workspace.openFile(r),!0):!1}if(t.startsWith(Si)){let r=t.slice(Si.length);if(!(e.urls??[]).includes(r))return!1;let n=Gt(r);return n?g.workspace.openFile(n):g.files.openExternalUrl(r),!0}switch(t){case"open-owner":case"edit":return await g.workspace.revealOwnPanel("left_sidebar"),tt(e.completed?{kind:"smart",id:"completed"}:Fe),Oe().request(e.id,t==="edit"?"edit":"focus"),!0;case"open-note":return e.filePath?(g.workspace.openFile(e.filePath),!0):!1;case"show-on-map":return e.location?(yo(e.location),!0):!1;default:return!1}}function fu(){let e=ye(),t=ro("calendar-source"),r=0,n=!0,s={integration:{name:"To-Do",version:"2.0.0",author:"nausicaa",description:"Shows dated tasks in Calendar and its agenda. Open, edit, or complete a task directly from its calendar entry.",localized:{de:{name:"To-Do",description:"Zeigt terminierte Aufgaben im Kalender und in der Agenda. \xD6ffne, bearbeite oder erledige eine Aufgabe direkt \xFCber ihren Kalendereintrag."},es:{name:"To-Do",description:"Muestra tareas con fecha en Calendario y su agenda. Abre, edita o completa una tarea desde su entrada del calendario."},fr:{name:"To-Do",description:"Affiche les t\xE2ches dat\xE9es dans Calendrier et son agenda. Ouvrez, modifiez ou terminez une t\xE2che depuis son entr\xE9e du calendrier."},"zh-CN":{name:"To-Do",description:"\u5728\u65E5\u5386\u53CA\u5176\u65E5\u7A0B\u4E2D\u663E\u793A\u5E26\u65E5\u671F\u7684\u4EFB\u52A1\u3002\u53EF\u76F4\u63A5\u4ECE\u65E5\u5386\u6761\u76EE\u6253\u5F00\u3001\u7F16\u8F91\u6216\u5B8C\u6210\u4EFB\u52A1\u3002"}}},list:async({startDate:c,endDate:u,limit:m,cursor:h})=>{let b,v=()=>`${t}:${r}`;if(h){let E;try{E=JSON.parse(h)}catch{throw new Error("Invalid Calendar source cursor.")}if(!E||E.startDate!==c||E.endDate!==u||E.limit!==m||E.revision!==v()||typeof E.cursor!="string"||!E.cursor)throw new Error("Calendar source cursor is stale or belongs to another range.");b=E.cursor}if(e.assertActive(),!n)throw new Error("Calendar source was disposed.");let T=v(),S=await al(c,u,m,b);if(e.assertActive(),!n)throw new Error("Calendar source was disposed.");if(h&&T!==v())throw new Error("Calendar source cursor is stale; restart the range.");let O=Qe(),D=v();return{items:S.todos.map(E=>Ug(E,O)).filter(E=>!!E),revision:D,...S.cursor?{cursor:JSON.stringify({startDate:c,endDate:u,limit:m,revision:D,cursor:S.cursor})}:{}}},create:async(c,u)=>{let m=u.title?.trim();if(!m)return!1;let h=new Date().toISOString();return jn({id:ro("todo"),title:m,completed:u.completed??!1,priority:mu(u.priority,"normal"),dueDate:c,...u.endDate&&u.endDate>c?{endDate:u.endDate}:{},startTime:u.startTime,endTime:u.endTime,note:u.note??"",location:u.location,urls:u.urls,attachments:u.attachments,group:u.group,tags:u.tags??[],filePath:u.filePath,createdAt:h,updatedAt:h})},update:async(c,u)=>{let m=await Ve(c);return m?bo(m.id,Kg(m,u),m.updatedAt):!1},remove:c=>Vn(c),open:async c=>{let u=await Ve(c);await g.workspace.revealOwnPanel("left_sidebar"),u&&(tt(u.completed?{kind:"smart",id:"completed"}:Fe),Oe().request(u.id,"focus"))},configure:()=>g.workspace.openOwnSettings(),actions:async c=>{let u=await Ve(c);return u?jg(u):[]},runAction:async(c,u)=>{let m=await Ve(c);return m?Vg(m,u):!1}},a=()=>{g.interop.state.publish(mr,++r)};g.interop.state.publish(mr,r);let i=ol(a),l=Nr(a),p=g.interop.services.provide(Do,s);return()=>{n=!1,i(),l(),p(),g.interop.state.publish(mr,null)}}var Ei=e=>typeof e=="string"?e:"";function gu(e){let t=Ei(e).replace(/\\/g,"/").replace(/^\.\//,"");return t===".valley"||t.startsWith(".valley/")?"":t}function hu(e){let t={cardKind:"todo",open:async(r,n)=>{if(Ei(r.id)&&!n.newTab)return await e.documents.open({pluginId:e.pluginId,sourceId:"tasks",itemId:Ei(r.id)}),!0;let s=gu(r.filePath)||gu(n.path);return s?e.workspace.openFile(s,void 0,{newTab:n.newTab}):n.newTab?e.workspace.openMainTab({newTab:!0}):e.workspace.revealOwnPanel("left_sidebar"),!0}};return e.interop.extensions.provide(ps,t)}function ot(...e){let t=e.slice().sort().join("\0"),r=o.useMemo(()=>t.split("\0"),[t]),n=o.useCallback(s=>g.subscribeState(r,s),[r]);return o.useSyncExternalStore(n,g.getState,g.getState)}function Ea(){let e=o.useCallback(a=>g.interop.state.subscribe(an,a),[]),t=o.useCallback(()=>g.interop.state.get(an),[]),r=o.useSyncExternalStore(e,t,t),n=r?.rangeStart??null,s=r?.rangeEnd??null;return o.useMemo(()=>({selectedDate:r?.selectedDate??null,selectedDateRange:n&&s?{start:n,end:s}:null}),[s,n,r?.selectedDate])}function bu(){let[e,t]=o.useState(new Set),r=o.useRef(new Set),n=o.useCallback((a,i)=>{let l=new Set(r.current);i?l.add(a):l.delete(a),r.current=l,t(l)},[]),s=o.useCallback(a=>r.current.has(a),[]);return{pendingIds:e,isPending:s,setPending:n}}var Bg="todo.sharedTodos";function Ai(){return g.runtime.getOrCreate(Bg,()=>({todos:[],listeners:new Set}))}function he(){return Ai().todos}function Pt(e){let t=Ai();t.todos=e;for(let r of t.listeners)r(e)}function pt(e){let t=Ai();return t.listeners.add(e),()=>{t.listeners.delete(e)}}var Di="list:",Aa=e=>g.ui.hasModKey(e)||e.button===1,Hg=e=>`${Di}${ut(e)}`;function wo(e){return e?.startsWith(Di)?Ur(e.slice(Di.length)):null}var yu=e=>e?.pluginId===g.pluginId?e.instanceId:void 0;function Da(e){return e.kind==="groups"?e.names.length===1&&!e.includeUngrouped?e.names[0]:d("todo.view.selectedGroups",{count:e.names.length+(e.includeUngrouped?1:0)}):e.kind==="tag"?`#${e.name}`:e.kind==="nogroup"?d("todo.chip.noGroup"):d(zr(e.id).labelKey)}function nr(e,t){g.workspace.openMainTab({instanceId:Hg(e),title:Da(e),newTab:t})}function Hr(e,t=!1){t||wo(yu(g.getState().activePluginTab))?nr(e,t):tt(e)}function wu(){let e=Sa(),{activePluginTab:t}=ot("activePluginTab"),r=yu(t);return o.useMemo(()=>wo(r),[r])??e}function vu(){let e=t=>g.workspace.setMainTabTitle(Da(t));return e(Dt()),Br(e)}var Wg=["today","week","all"],xu=Wg.flatMap(e=>[`${e}Todo`,`${e}Completed`]),qg=e=>({id:e,label:Sl(`todo.info.${e}`),labelKey:`todo.info.${e}`,kind:"text"});function Yg(e,t){let r=ua(t),n={todayTodo:0,todayCompleted:0,weekTodo:0,weekCompleted:0,allTodo:0,allCompleted:0};for(let a of e){let i=a.completed?"Completed":"Todo";n[`all${i}`]++;let l=a.dueDate?a.dueDate.slice(0,10):"";l&&(l<=t&&n[`today${i}`]++,l<=r&&n[`week${i}`]++)}let s={};for(let a of xu){let i=n[a];s[a]={text:`${d(`todo.info.${a}`)} \xB7 ${i}`,value:i}}return s}function Tu(){let e=new Set,t=null,r={id:"todo.details",label:"To-Do",labelKey:"manifest.name",pluginViews:!0,items:[{id:"title",label:"Title",labelKey:"details.item.title",kind:"text"},...xu.map(qg)],defaultItems:["title"],subscribe:i=>(e.add(i),()=>{e.delete(i)}),getSnapshot:()=>{let i=he(),l=se(),p=g.ui.language();return(!t||t.todos!==i||t.today!==l||t.language!==p)&&(t={todos:i,today:l,language:p,snapshot:{items:Yg(i,l)}}),t.snapshot}},n=g.interop.extensions.provide(bs,r),s=()=>{for(let i of[...e])i()},a=[pt(s),g.subscribeState(["activePluginTab"],s)];return()=>{for(let i of a)i();n(),e.clear()}}function Xg({status:e,style:t}){let r=Se(e);return t==="filled"?o.createElement("span",{className:"todo-status-pill","data-status":e},dt(e)):o.createElement("span",{className:`todo-status-text ${r.cls}`},o.createElement(we,{status:e==="open"?null:e,dotCls:r.cls}),dt(e))}function Ca({status:e}){return o.createElement(Xg,{status:e,style:Ml()})}var Zg=[".ttf",".otf",".woff",".woff2"],Jg=[".csv"],Qg=[".base"],eh=[".png",".jpg",".jpeg",".gif",".webp",".bmp",".svg",".avif"],th=[".crw",".cr2",".dng",".nef",".heic",".heif",".tif",".tiff"],oh=[...eh,...th,".ico",".flavicon"];var rh=[".pdf"],nh=[".mp3",".wav",".m4a",".aac",".flac",".ogg",".oga",".opus",".m4b",".mka",".weba",".3ga"],ah=[".mp4",".mov",".m4v",".mkv",".webm",".ogv",".3gp",".3g2",".f4v"],sh=[".srt",".vtt",".ass"],ih=[".stl",".obj",".glb",".gltf"],dh=[".bin",".mtl"];function Ci(e){let t=e.split("/").pop()??e,r=t.lastIndexOf(".");return r>0?t.slice(r).toLowerCase():""}var lh={type:"core",id:"valley"},X=(e,t,r,n,s={})=>({kind:e,icon:t,viewer:r,preview:"full",information:["identity"],editable:e==="text"||e==="code",sortGroup:n,owner:lh,...s});function ch(e){let t={};for(let[r,n]of e)for(let s of r)t[s]=n;return t}var uh=ch([[[".mermaid",".mmd"],X("diagram","diagram","diagram","documents",{diagramFormat:"mermaid",editable:!0,codeLanguage:"Mermaid"})],[[".puml",".plantuml"],X("diagram","diagram","diagram","documents",{diagramFormat:"plantuml",editable:!0,codeLanguage:"PlantUML"})],[[".opml"],X("diagram","outline","diagram","documents",{diagramFormat:"opml"})],[[".mm"],X("diagram","mindmap","diagram","documents",{diagramFormat:"freemind"})],[[".xmind"],X("diagram","mindmap","diagram","documents",{diagramFormat:"xmind"})],[Zg,X("font","font","font","media")],[[".epub",".mobi",".azw3"],X("ebook","ebook","ebook","documents")],[[".djvu"],X("djvu","djvu","djvu","documents")],[[".cbz",".cbr"],X("comic","comic","comic","documents")],[[".md",".markdown"],X("text","markdown","markdown","notes",{information:["identity","properties","outline"]})],[[".txt",".text"],X("text","text","text","notes")],[[".json"],X("json","json","json","data",{editable:!0,codeLanguage:"JSON"})],[[".jsonl"],X("json","json","jsonl","data",{editable:!0,codeLanguage:"JSONL"})],[Jg,X("csv","csv","csv","data",{editable:!0,codeLanguage:"CSV"})],[Qg,X("base","base","fallback","data")],[oh,X("image","image","image","media",{information:["identity","dimensions","exif"]})],[rh,X("pdf","pdf","pdf","documents",{information:["identity","pages","outline"]})],[nh,X("audio","audio","audio","media",{information:["identity","media","audio-tags"]})],[ah,X("video","video","video","media",{information:["identity","media","video-codec"]})],[sh,X("text","subtitle","text","media")],[ih,X("model3d","model3d","model3d","models",{information:["identity","geometry"]})],[dh,X("model3d","model3d","model3d","models",{information:["identity","geometry"]})],[[".doc",".docx"],X("docx","word","docx","documents",{information:["identity","properties","pages"]})],[[".ppt",".pptx"],X("pptx","powerpoint","pptx","documents",{information:["identity","properties","pages","outline"]})],[[".odt"],X("docx","word","opendocument","documents")],[[".ods"],X("csv","excel","opendocument","data")],[[".odp"],X("pptx","powerpoint","opendocument","documents")],[[".ts",".mts",".cts"],X("code","code-ts","code","code",{codeLanguage:"TypeScript"})],[[".js",".mjs",".cjs"],X("code","code-js","code","code",{codeLanguage:"JavaScript"})],[[".tsx"],X("code","code-react","code","code",{codeLanguage:"TSX"})],[[".jsx"],X("code","code-react","code","code",{codeLanguage:"JSX"})],[[".py"],X("code","code-python","code","code",{codeLanguage:"Python"})],[[".css",".scss",".less"],X("code","code-css","code","code",{codeLanguage:"CSS"})],[[".html",".htm"],X("code","code-html","code","code",{codeLanguage:"HTML"})],[[".sh",".zsh",".bash",".fish"],X("code","code-shell","code","code",{codeLanguage:"Shell"})],[[".yaml",".yml"],X("code","code","code","code",{codeLanguage:"YAML"})],[[".toml"],X("code","code-toml","code","code",{codeLanguage:"TOML"})],[[".xml"],X("code","code-xml","code","code",{codeLanguage:"XML"})],[[".swift"],X("code","code-swift","code","code",{codeLanguage:"Swift"})],[[".rs"],X("code","code-rust","code","code",{codeLanguage:"Rust"})],[[".go"],X("code","code-go","code","code",{codeLanguage:"Go"})],[[".java"],X("code","code-java","code","code",{codeLanguage:"Java"})],[[".c"],X("code","code-c","code","code",{codeLanguage:"C"})],[[".h"],X("code","code-header","code","code",{codeLanguage:"C"})],[[".cpp"],X("code","code-cpp","code","code",{codeLanguage:"C++"})],[[".asm"],X("code","code-asm","code","code",{codeLanguage:"Assembly"})],[[".tex",".latex"],X("code","code-latex","code","code",{codeLanguage:"LaTeX",compiledPreview:"pdf"})],[[".sty",".cls"],X("code","code-latex","code","code",{codeLanguage:"LaTeX"})],[[".bib"],X("code","code-latex","code","code",{codeLanguage:"BibTeX"})],[[".typ"],X("code","code-typst","code","code",{codeLanguage:"Typst",compiledPreview:"pdf"})],[[".canvas"],X("unsupported","canvas","fallback","data",{preview:"metadata",editable:!1})],[[".excalidraw"],X("unsupported","excalidraw","fallback","documents",{preview:"metadata",editable:!1})],[[".xls",".xlsx"],X("csv","excel","csv","data",{preview:"full",editable:!1})],[[".zip",".tar",".gz",".7z",".rar"],X("unsupported","archive","fallback","other",{preview:"metadata",editable:!1})]]),ph=X("unsupported","file","fallback","other",{preview:"metadata",editable:!1});function mh(e){return uh[Ci(e)]??ph}function Wr(e){return mh(e).kind}var ku="valley-realm",Su="asset";function Eu(e){return`${ku}://${Su}/${encodeURIComponent(e)}`}var fh={pdf:"todo.fileKind.pdf",image:"todo.fileKind.image",audio:"todo.fileKind.audio",video:"todo.fileKind.video",text:"todo.fileKind.text",code:"todo.fileKind.code",csv:"todo.fileKind.csv",json:"todo.fileKind.json",docx:"todo.fileKind.word",pptx:"todo.fileKind.powerpoint",model3d:"todo.fileKind.model3d"};function gh(e){if(!Number.isFinite(e)||e<0)return"";let t=["B","KB","MB","GB","TB"],r=e,n=0;for(;r>=1024&&n<t.length-1;)r/=1024,n++;let s=n===0||r>=100?0:r>=10?1:2;return`${r.toFixed(s)} ${t[n]}`}function Ii(e){let t=fh[Wr(e)];if(t)return d(t);let r=Ci(e).replace(".","").toUpperCase();return r?d("todo.fileKind.generic",{p0:r}):d("todo.fileKind.file")}var hh={image:Qn,audio:ea,video:ta},Ia=({relPath:e,onRemove:t})=>{let[r,n]=o.useState(null),s=Wr(e),a=e.split("/").pop()??e,i=hh[s]??Et;o.useEffect(()=>{let u=!1;return g.realm.fileInfo(e).then(m=>{u||n(m?.size??null)}),()=>{u=!0}},[e]);let[l,p]=o.useState(0);o.useEffect(()=>g.realm.onChanged(()=>p(u=>u+1)),[]);let c=s==="image"?`${Eu(e)}?v=${l}`:null;return o.createElement("div",{className:"todo-attach-card"},o.createElement("button",{className:"todo-attach-open",type:"button",onClick:u=>g.workspace.openFile(e,void 0,{newTab:g.ui.hasModKey(u)}),title:e},o.createElement("span",{className:"todo-attach-copy"},o.createElement("span",{className:"todo-attach-name"},a),o.createElement("span",{className:"todo-attach-meta"},Ii(e),r!==null&&` \xB7 ${gh(r)}`)),o.createElement("span",{className:"todo-attach-thumb"},c?o.createElement("img",{src:c,alt:"",loading:"lazy"}):o.createElement(i,null))),t&&o.createElement("button",{className:"todo-attach-remove",type:"button",onClick:t,title:d("todo.removeAttachment"),"aria-label":d("todo.removeAttachmentOf",{p0:a})},o.createElement(be,null)))};function Na({value:e,onChange:t,autoFocus:r=!1,disabled:n=!1,bare:s=!1}){let a=o.useRef(null),i=l=>{let p=l.split(/[\s,]+/).map(u=>u.trim().replace(/^#+/,"")).filter(Boolean),c=[...e];for(let u of p)c.some(m=>m.toLowerCase()===u.toLowerCase())||c.push(u);return c.length===e.length?!1:(t(c),!0)};return o.useEffect(()=>{r&&a.current?.focus()},[r]),o.createElement("div",{className:`todo-tags-input${s?" is-bare":""}`,onMouseDown:l=>{l.target===l.currentTarget&&(l.preventDefault(),a.current?.focus())}},e.map(l=>o.createElement("span",{key:l,className:"todo-tags-chip"},o.createElement("span",null,"#",l),o.createElement("button",{type:"button",className:"todo-tags-chip-remove",disabled:n,"aria-label":d("todo.compose.removeTag",{tag:l}),title:d("todo.compose.removeTag",{tag:l}),onClick:()=>{t(e.filter(p=>p!==l)),a.current?.focus()}},o.createElement(be,null)))),o.createElement("input",{ref:a,className:"todo-tags-field",type:"text",disabled:n,placeholder:e.length?"":d("todo.compose.addTags"),"aria-label":d("todo.edit.tags"),autoComplete:"off",spellCheck:!1,onKeyDown:l=>{let p=l.currentTarget;l.nativeEvent.isComposing||(l.key==="Enter"||l.key===","||l.key===" "&&p.value.trim()?(l.preventDefault(),i(p.value)&&(p.value="")):l.key==="Backspace"&&!p.value&&e.length&&(l.preventDefault(),t(e.slice(0,-1))))},onBlur:l=>{i(l.currentTarget.value)&&(l.currentTarget.value="")},onPaste:l=>{let p=l.clipboardData.getData("text/plain");/[\s,]/.test(p.trim())&&(l.preventDefault(),i(l.currentTarget.value+p),l.currentTarget.value="")}}))}var Je=({priority:e})=>o.createElement(e==="high"?ra:e==="medium"?Kc:e==="low"?na:sa,{className:`todo-table-priority-icon todo-priority-${e}`});function ar({name:e,groups:t}){let r=js(e,t);return o.createElement("span",{className:"todo-table-group-pill",title:Dn(e,t),style:{"--todo-group-color":Te(De(e,t))}},o.createElement("span",{className:"todo-group-dot","aria-hidden":"true"}),o.createElement("span",{className:"todo-table-group-name"},r&&o.createElement("span",{className:"todo-table-group-parent"},r," \xB7 "),e))}function Pa({initial:e,onInput:t,onDone:r}){return o.createElement("textarea",{className:"todo-cell-notes",defaultValue:e,rows:7,autoFocus:!0,"aria-label":d("todo.edit.notes"),onChange:n=>t(n.target.value),onKeyDown:n=>{n.key==="Enter"&&g.ui.hasModKey(n)&&(n.preventDefault(),r())}})}function La({todo:e,onPatch:t}){let[r,n]=o.useState(e.tags??[]);return o.createElement("div",{className:"todo-cell-editor"},o.createElement(Na,{value:r,autoFocus:!0,onChange:s=>{n(s),t({tags:s})}}))}function Oa({todo:e,onPatch:t}){let[r,n]=o.useState(e.location);return o.createElement("div",{className:"todo-cell-editor"},o.createElement(Qo,{value:r,autoFocus:!0,onChange:s=>{n(s),t({location:s})}}))}function sr(e){return e.split(`
`).map(t=>t.trim()).find(Boolean)??""}var bh={tomorrow:"todo.swipe.tomorrow",weekend:"todo.swipe.thisWeekend",pick:"todo.swipe.date"},yh=["tomorrow","weekend","pick"];function wh(e=se(new Date)){let t=lo(e);if(!t)return e;let r=t.getDay(),n=r===6?1:(6-r+7)%7||7;return it(e,n)}function Ma(e,t=se(new Date)){let r=e.slice(0,10),n=i=>i==="tomorrow"?it(t,1):i==="weekend"?wh(t):null,s=new Set,a=[];for(let i of yh){let l=n(i);if(l!==null){if(l===r||s.has(l))continue;s.add(l)}a.push({id:i,labelKey:bh[i],date:l})}return a}function Lt(e,t,r){let n=new Set(e.map(J)),s=t.filter(i=>n.has(J(i.name)));return[...s.filter(i=>!i.parent||!s.some(l=>l.id===i.parent)).map(i=>{let l=r(i.name),p=s.filter(u=>u.parent===i.id).map(u=>r(u.name));if(!p.length)return l;let c=[l,...p];return{label:i.name,..."color"in l?{color:l.color}:{},...l.type==="radio"?{type:"radio",checked:c.some(u=>u.checked===!0)}:{},submenu:c}}),...e.filter(i=>!nt(t,i)).map(r)]}function Au(e,{todo:t,groupNames:r,setOpenId:n,onEdit:s,onPatch:a,onRequestDelete:i,disabled:l=!1}){let p=ke(t);n(t.id);let c=Ma(t.dueDate??"",se(new Date));return g.ui.openMenu([{label:d("auto.bae7d5be7082"),icon:o.createElement(Be,{className:"todo-menu-action-icon"}),enabled:!l,submenu:xt().map(u=>({label:u.label,icon:o.createElement(we,{status:u.status,dotCls:u.cls,color:u.color}),type:"radio",checked:u.status===null?p==="open":p===u.status,onSelect:()=>a(Ee(u.status))}))},{label:d("todo.menu.reschedule"),icon:o.createElement(gt,{className:"todo-menu-action-icon"}),enabled:!l,submenu:c.filter(u=>u.date).map(u=>({label:d(u.labelKey),icon:u.id==="tomorrow"?o.createElement(Gr,{className:"todo-menu-action-icon"}):u.id==="weekend"?o.createElement(oa,{className:"todo-menu-action-icon"}):void 0,onSelect:()=>a({dueDate:u.date})}))},{label:d(t.flagged?"todo.swipe.unflag":"todo.swipe.flag"),icon:o.createElement(ve,{className:"todo-menu-action-icon"}),enabled:!l,onSelect:()=>a({flagged:t.flagged?void 0:!0})},{label:d("auto.886cbff9d9df"),icon:o.createElement(Gc,{className:"todo-menu-action-icon"}),enabled:!l,submenu:Ze.map(u=>({label:Me(u.id),type:"radio",checked:t.priority===u.id,onSelect:()=>a({priority:u.id})}))},{label:d("todo.menu.moveGroup"),icon:o.createElement(Yn,{className:"todo-menu-action-icon"}),enabled:!l,submenu:[{label:d("todo.chip.noGroup"),type:"radio",checked:!t.group,onSelect:()=>a({group:void 0})},...Lt(r,Qe(),u=>({label:u,type:"radio",checked:t.group===u,onSelect:()=>a({group:u})}))]},{type:"separator"},{label:d("auto.5301648dcf6b"),icon:o.createElement(Rc,{className:"todo-menu-action-icon"}),enabled:!l,onSelect:s},{type:"separator"},{label:d("auto.f6fdbe48dc54"),icon:o.createElement(Yt,{className:"todo-menu-action-icon"}),enabled:!l,danger:!0,onSelect:i}],e).then(()=>{}).finally(()=>n(null))}function _a(e,t){e.target.closest('input, textarea, [contenteditable="true"]')||(e.preventDefault(),e.stopPropagation(),Au({x:e.clientX,y:e.clientY},t))}var Du=({todo:e,groupNames:t,setOpenId:r,onEdit:n,onPatch:s,onRequestDelete:a,disabled:i=!1})=>o.createElement("div",{className:"todo-menu-wrap"},o.createElement("button",{className:"todo-menu-btn","aria-label":d("auto.047d10fd5b0e"),title:d("auto.6bf5da9c080b"),disabled:i,onClick:l=>{l.stopPropagation(),Au({anchor:l.currentTarget,align:"end"},{todo:e,groupNames:t,setOpenId:r,onEdit:n,onPatch:s,onRequestDelete:a,disabled:i})}},o.createElement(Pc,null)));var vh={image:Qn,audio:ea,video:ta};function Ni({onPick:e,onCancel:t,placeholder:r,autoFocus:n=!0}){let s=o.useRef(null),[a,i]=o.useState([]),[l,p]=o.useState(0),[c,u]=o.useState("idle"),m=o.useRef(null),h=o.useRef(0);o.useEffect(()=>{n&&s.current?.focus()},[n]),o.useEffect(()=>()=>{m.current!==null&&window.clearTimeout(m.current)},[]);let b=T=>{m.current!==null&&window.clearTimeout(m.current);let S=++h.current;if(!T.trim()){i([]),u("idle");return}u("searching"),m.current=window.setTimeout(()=>{g.resources.search({query:T.trim(),kinds:["attachment"],limit:6}).then(O=>{S===h.current&&(i(O),p(0),u("done"))},()=>{S===h.current&&(i([]),u("done"))})},150)},v=T=>(T.value??T.id).trim();return o.createElement("div",{className:"todo-file-search"},o.createElement("div",{className:"todo-location-field"},o.createElement(kt,{className:"todo-location-field-icon"}),o.createElement("input",{ref:s,className:"todo-location-field-input",type:"text",placeholder:r,"aria-label":r,autoComplete:"off",spellCheck:!1,onChange:T=>b(T.currentTarget.value),onKeyDown:T=>{T.nativeEvent.isComposing||(T.key==="ArrowDown"&&a.length?(T.preventDefault(),p(S=>(S+1)%a.length)):T.key==="ArrowUp"&&a.length?(T.preventDefault(),p(S=>S<=0?a.length-1:S-1)):T.key==="Enter"?(T.preventDefault(),a[l]&&e(v(a[l]))):T.key==="Escape"&&(T.preventDefault(),T.stopPropagation(),t?.()))}}),t&&o.createElement("button",{type:"button",className:"todo-file-search-cancel","aria-label":d("auto.77dfd2135f4d"),title:d("auto.77dfd2135f4d"),onClick:t},o.createElement(be,null))),c!=="idle"&&o.createElement("ul",{className:"todo-file-search-hits",role:"listbox","aria-label":r},c==="searching"&&!a.length&&o.createElement("li",{className:"todo-location-status"},d("todo.location.searching")),c==="done"&&!a.length&&o.createElement("li",{className:"todo-location-status"},d("todo.file.noResults")),a.map((T,S)=>{let O=v(T),D=vh[Wr(O)]??Et,E=O.includes("/")?O.slice(0,O.lastIndexOf("/")):"";return o.createElement("li",{key:T.id,role:"option","aria-selected":S===l},o.createElement("button",{type:"button",className:"todo-file-search-hit"+(S===l?" is-active":""),onMouseDown:k=>k.preventDefault(),onMouseEnter:()=>p(S),onClick:()=>e(O)},o.createElement(D,{className:"todo-file-search-glyph"}),o.createElement("span",{className:"todo-file-search-text"},o.createElement("span",{className:"todo-file-search-name"},T.label||O.split("/").pop()),E&&o.createElement("span",{className:"todo-file-search-folder"},E))))})))}function xh(e,t,r=.55){return t<=0?0:e*t*r/(t+r*Math.abs(e))}function Th(e,t=.998){return e/1e3*t/(1-t)}function Cu(e,t=60){let r=e[e.length-1];if(!r)return 0;let n=r;for(let a=e.length-1;a>=0&&(n=e[a],!(r.t-n.t>=t));a--);let s=r.t-n.t;return s>0?(r.x-n.x)/s*1e3:0}function Iu(e,t,r){if(t<=0)return 0;let n=Math.abs(e);if(n<=t)return e;let s=Math.max(20,r-t);return Math.sign(e)*(t+xh(n-t,s,.2))}function Nu(e){if(e.committed)return{target:0,commit:!0};let t=e.openWidth;if(t<=0)return{target:0,commit:!1};let r=e.offset<0?-1:1,n=Math.abs(e.offset),s=Math.max(-t,Math.min(t,Th(e.velocity*r))),a=n+s;return{target:Math.abs(a-t)<Math.abs(a)?r*t:0,commit:!1}}function Pu(e,t,r,n,s,a){let i=Math.min(Math.max(n,.008333333333333333),.03333333333333333),l=(2*Math.PI/s)**2,p=2*a*Math.sqrt(l),c=t+(-l*(e-r)-p*t)*i,u=e+c*i,m=Math.abs(u-r)<.5&&Math.abs(c)<20;return{value:m?r:u,velocity:m?0:c,done:m}}function Pi(e,t,r){let n=t.length;if(!n)return{buttonWidth:0,labelled:!1,openWidth:0,commitPoint:0};let s=e>88,a=s?e-88:n*48,i=Math.max(56,Math.ceil(Math.max(...t))+22),l=n*i<=a+(r?24:0),p=l?i:48,c=Math.min(n*p,Math.max(a,n*32)),u=s?Math.min(Math.max(e*.8,c+56),e-24):c+56;return{buttonWidth:p,labelled:l,openWidth:c,commitPoint:u}}var Lu=.22,Ou=.18,kh=.8,Ga=.9,Sh=400,Eh=80,Ah=10,Dh=5,Ch=4,Ih=3,Nh=.5,Ph=6,Lh=["left","right"],Mu={buttonWidth:0,labelled:!1,openWidth:0,commitPoint:0};function Oh(e,t,r,n,s,a){return{kind:e,pointerId:t,originX:r,originY:n,base:s,origin:a,live:!1,distance:0,peak:0,previous:0,decay:0,crossed:!1,ended:!1}}function Mh(e,t){let r={today:o.createElement(Gr,null),tomorrow:o.createElement(Gr,null),weekend:o.createElement(oa,null),pick:o.createElement(gt,null)};return e.map(n=>({key:n.id,label:d(n.labelKey),cls:`todo-swipe-action todo-swipe-${n.id}`,icon:r[n.id],run:s=>{n.date?t.reschedule(n.date):t.pickDate(s)}}))}var Yr=null;function _u(e){if(Yr===e)return;let t=Yr;Yr=e,t?.close()}function Gu(e){Yr===e&&(Yr=null)}var ir;function Ru(e,t){if(ir===void 0)try{ir=document.createElement("canvas").getContext("2d")}catch{ir=null}return ir?(ir.font=t,ir.measureText(e).width):e.length*7}var _h=()=>typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,qr=e=>e>0?"left":e<0?"right":null,zu=({todo:e,disabled:t,actions:r,onEngage:n,children:s})=>{let a=o.useRef(null),i=o.useRef(null),l=o.useRef({left:null,right:null}),p=o.useRef(0),c=o.useRef(null),u=o.useRef(null),m=o.useRef([]),h=o.useRef(!1),b=o.useRef(null),v=o.useRef(null),T=o.useRef({velocity:0,target:0,response:Lu,damping:Ga}),S=o.useRef({left:"",right:""}),O=o.useMemo(()=>Mh(Ma(e.dueDate??"",se(new Date)),r),[e.dueDate,r]),D=o.useMemo(()=>[{key:"flag",label:d(e.flagged?"todo.swipe.unflag":"todo.swipe.flag"),cls:"todo-swipe-action todo-swipe-flag",icon:o.createElement(ve,null),run:()=>r.toggleFlag()},{key:"details",label:d("todo.details"),cls:"todo-swipe-action todo-swipe-details",icon:o.createElement(Lc,null),run:()=>r.openDetails()},{key:"delete",label:d("todo.swipe.delete"),cls:"todo-swipe-action todo-swipe-delete",icon:o.createElement(Yt,null),run:()=>r.remove()}],[r,e.flagged]),E={left:O,right:D},[k,z]=o.useState(()=>({rowWidth:0,left:Mu,right:Mu})),q=o.useRef(k);q.current=k;let W=()=>{let f=a.current?.querySelector(".todo-swipe-action");if(!f||typeof getComputedStyle!="function")return"13px sans-serif";let P=getComputedStyle(f);return`${P.fontWeight} ${P.fontSize} ${P.fontFamily}`},Q=()=>{let f=a.current?.clientWidth??0,P=W(),A=q.current,R={rowWidth:f,left:Pi(f,O.map(ee=>Ru(ee.label,P)),A.left.labelled),right:Pi(f,D.map(ee=>Ru(ee.label,P)),A.right.labelled)};q.current=R;let H=ee=>A[ee].openWidth!==R[ee].openWidth||A[ee].labelled!==R[ee].labelled;return(A.rowWidth!==f||H("left")||H("right"))&&z(R),R},F=o.useRef(Q);F.current=Q,o.useEffect(()=>{F.current()},[O,D]);let j=f=>{let P=qr(f);return!P||P!==u.current?!1:Math.abs(f)>=q.current[P].commitPoint},_=(f,P=!1)=>{p.current=f,P&&f!==0?_u(U.current):f===0&&Gu(U.current);let A=a.current,R=i.current;if(!A||!R)return;R.style.transform=f?`translate3d(${f}px, 0, 0)`:"";let H=qr(f),ee=q.current,ie=j(f);A.classList.toggle("open",f!==0),A.classList.toggle("committed",ie);for(let ce of Lh){let te=l.current[ce];if(!te)continue;let fe=H===ce;te.classList.toggle("committed",fe&&ie);let qe=fe?ie?"100%":`${Math.max(ee[ce].openWidth,Math.abs(f))}px`:`${f===0?ee[ce].openWidth:0}px`,$e=`${qe}|${fe}`;S.current[ce]!==$e&&(S.current[ce]=$e,te.style.width=qe,te.setAttribute("aria-hidden",String(!fe)))}};o.useLayoutEffect(()=>_(p.current));let x=()=>{b.current!=null&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(b.current),b.current=null},I=(f,P,A,R)=>{if(x(),f!==0&&_u(U.current),p.current===f||_h()||typeof requestAnimationFrame!="function"){_(f);return}T.current={velocity:P,target:f,response:A,damping:R};let H=0,ee=ie=>{let ce=H?(ie-H)/1e3:.016666666666666666;H=ie;let te=T.current,fe=Pu(p.current,te.velocity,te.target,ce,te.response,te.damping);te.velocity=fe.velocity,_(fe.value),b.current=fe.done?null:requestAnimationFrame(ee)};b.current=requestAnimationFrame(ee)},C=o.useRef(()=>{});C.current=()=>{c.current=null,I(0,0,Ou,Ga)};let L=o.useCallback(()=>C.current(),[]),U=o.useRef({close:()=>C.current()}),$=()=>{x(),c.current=null,v.current!=null&&window.clearTimeout(v.current),v.current=null,_(0)},V=o.useRef($);V.current=$;let B=f=>{let P=q.current,A=qr(f);if(!A)return 0;let R=c.current?.origin;if(R&&A!==R)return 0;let H=P[A],ee=A===u.current?H.commitPoint:H.openWidth;return Iu(f,ee,P.rowWidth)},N=(f,P,A,R,H)=>{x(),Q();let ee=p.current,ie=qr(ee),ce=Math.abs(ee)>8?ie:null;u.current=ie&&Math.abs(ee)>=q.current[ie].openWidth-1?ie:null,c.current=Oh(f,P,A,R,ee,ce),m.current=[{x:ee,t:H}]},K=(f,P)=>{let A=c.current;!A||A.ended||(A.live||(A.live=!0,x(),n?.()),m.current.push({x:f,t:P}),m.current.length>Ph&&m.current.shift(),_(B(f),!0),j(p.current)&&(A.crossed=!0))},M=f=>{let P=c.current;if(!P||P.ended)return;if(P.ended=!0,!P.live){c.current=null;return}let A=()=>{P.kind==="pointer"&&(c.current=null)},R=Cu(m.current),H=p.current,ee=qr(H);if(!ee){A(),_(0);return}let ie=q.current[ee],ce=f&&j(H),te=Nu({offset:H,velocity:R,openWidth:ie.openWidth,committed:ce});if(A(),te.commit){let fe=ee==="left"?".todo-swipe-tray-left button":".todo-swipe-tray-right button:last-child",qe=a.current?.querySelector(fe),$e=E[ee],rt=ee==="left"?$e[0]:$e[$e.length-1];I(0,R,Ou,Ga),rt?.run(qe??a.current);return}I(te.target,R,Lu,Math.abs(R)>Sh?kh:Ga)};o.useEffect(()=>L(),[e.dueDate,e.flagged,L]),o.useEffect(()=>{let f=U.current;return()=>{x(),v.current!=null&&window.clearTimeout(v.current),Gu(f)}},[]),o.useEffect(()=>{let f=a.current,P=f?.ownerDocument.defaultView?.ResizeObserver??globalThis.ResizeObserver;if(!f||!P)return;let A=0,R=new P(()=>{let H=f.clientWidth,ee=A!==H;A=H,F.current(),ee&&p.current!==0&&V.current()});return R.observe(f),()=>R.disconnect()},[]);let w=o.useRef({disabled:t,begin:N,move:K,end:M});w.current={disabled:t,begin:N,move:K,end:M},o.useEffect(()=>{let f=a.current;if(!f)return;let P=()=>{v.current!=null&&window.clearTimeout(v.current),v.current=null},A=()=>{v.current=null,c.current?.kind==="wheel"&&(w.current.end(!0),c.current=null)},R=H=>{let ee=w.current;if(ee.disabled||Math.abs(H.deltaX)<=Math.abs(H.deltaY)||H.deltaX===0)return;H.preventDefault();let ie=H.deltaMode===WheelEvent.DOM_DELTA_LINE?16:H.deltaMode===WheelEvent.DOM_DELTA_PAGE?f.clientWidth:1,ce=-H.deltaX*ie,te=c.current;(!te||te.kind!=="wheel")&&(ee.begin("wheel",-1,0,0,H.timeStamp),te=c.current),P(),v.current=window.setTimeout(A,Eh);let fe=Math.abs(ce),qe=te.previous;te.previous=fe;let $e=te.live&&(te.ended||te.origin!==null&&p.current===0),rt=fe>=qe+Dh,Ue=te.distance!==0&&Math.sign(ce)!==Math.sign(te.distance)&&fe>=Ch;if($e&&(rt||Ue)&&(ee.end(!1),ee.begin("wheel",-1,0,0,H.timeStamp),te=c.current,te.previous=fe),te.ended)return;if(te.decay=fe<qe?te.decay+1:0,te.peak=Math.max(te.peak,fe),te.distance+=ce,te.live&&te.peak>=Ah&&te.decay>=Ih&&fe<te.peak*Nh){ee.end(te.crossed);return}!te.live&&Math.abs(te.distance)<8||ee.move(te.base+te.distance,H.timeStamp)};return f.addEventListener("wheel",R,{passive:!1}),()=>{f.removeEventListener("wheel",R),P()}},[]);let y=(f,P)=>o.createElement("div",{ref:A=>{l.current[f]=A},className:`todo-swipe-tray todo-swipe-tray-${f} ${k[f].labelled?"labelled":"icons"}`,"aria-hidden":!0,style:{width:`${k[f].openWidth}px`}},P.map(A=>o.createElement("button",{key:A.key,type:"button",className:A.cls,tabIndex:-1,title:A.label,"aria-label":A.label,onClick:R=>{R.stopPropagation(),L(),A.run(R.currentTarget)}},A.icon,o.createElement("span",null,A.label))));return o.createElement("div",{ref:a,className:"todo-swipe","data-visible-key":e.id,onPointerDown:f=>{t||f.pointerType==="mouse"&&f.button!==0||f.target.closest(".todo-swipe-tray")||N("pointer",f.pointerId,f.clientX,f.clientY,f.timeStamp)},onPointerMove:f=>{let P=c.current;if(!P||P.kind!=="pointer"||P.pointerId!==f.pointerId)return;let A=f.clientX-P.originX,R=f.clientY-P.originY;if(!P.live){if(Math.abs(R)>Math.abs(A)){f.currentTarget.hasPointerCapture?.(f.pointerId)&&f.currentTarget.releasePointerCapture(f.pointerId),c.current=null;return}if(Math.abs(A)<8)return;h.current=!0,f.currentTarget.setPointerCapture?.(f.pointerId)}f.preventDefault(),K(P.base+A,f.timeStamp)},onPointerUp:f=>{let P=c.current;!P||P.kind!=="pointer"||P.pointerId!==f.pointerId||(f.currentTarget.hasPointerCapture?.(f.pointerId)&&f.currentTarget.releasePointerCapture(f.pointerId),P.live&&K(P.base+(f.clientX-P.originX),f.timeStamp),M(!0))},onPointerCancel:f=>{let P=c.current;!P||P.kind!=="pointer"||P.pointerId!==f.pointerId||(f.currentTarget.hasPointerCapture?.(f.pointerId)&&f.currentTarget.releasePointerCapture(f.pointerId),L())},onClickCapture:f=>{let P=!!f.target.closest(".todo-swipe-tray");if(P&&(h.current=!1),h.current&&!P){h.current=!1,f.stopPropagation(),f.preventDefault();return}p.current&&!P&&(f.stopPropagation(),f.preventDefault(),L())}},O.length>0&&y("left",O),o.createElement("div",{ref:i,className:"todo-swipe-surface"},s),D.length>0&&y("right",D))};function Xr(e,t,r){let n=ke(t);g.ui.openMenu(xt().map(s=>({label:s.label,icon:o.createElement(we,{status:s.status,dotCls:s.cls,color:s.color}),type:"radio",checked:s.status===null?n==="open":s.status===n,onSelect:()=>r(Ee(s.status))})),{anchor:e})}function Gh(e){return co({dueDate:e.dueDate?.slice(0,10)??"",endDate:e.endDate,startTime:e.startTime,endTime:e.endTime})}function Ra({todo:e,onPatch:t}){let[r,n]=o.useState(()=>Gh(e)),[s,a]=o.useState("start"),{DateTimePicker:i,TimeField:l}=g.ui.settings,p=Re(r),c=T=>{let S=co(xn(r,{...r,...T}));S.dueDate||Object.assign(S,{endDate:void 0,startTime:void 0,endTime:void 0}),n(S),t({dueDate:S.dueDate,endDate:S.endDate,startTime:S.startTime,endTime:S.endTime})},u=se(),m=T=>Ie(T,u,{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},g.ui.language(),g.getState().dateFormat),h=(T,S,O,D=!1)=>o.createElement("button",{type:"button",role:"tab",className:"todo-schedule-side","aria-selected":s===T,disabled:D,onClick:()=>a(T)},o.createElement("span",{className:"todo-schedule-side-label"},S),o.createElement("span",{className:"todo-schedule-side-day"},O||"\u2013")),b=o.createElement(l,{value:r.startTime??"",disabled:!r.dueDate,ariaLabel:d("auto.88d8206d586a"),placeholder:d("auto.88d8206d586a"),onChange:T=>c({startTime:T||void 0,...T?{}:{endTime:void 0}})}),v=o.createElement(l,{value:r.endTime??"",disabled:!r.startTime,ariaLabel:d("auto.cd7800da7f4f"),placeholder:d("auto.cd7800da7f4f"),onChange:T=>{if(T&&!p&&r.startTime&&T<=r.startTime){n({...r});return}c({endTime:T||void 0})}});return o.createElement("div",{className:"todo-cell-editor todo-schedule"},o.createElement("div",{className:"todo-schedule-ends",role:"tablist","aria-label":d("todo.edit.schedule")},h("start",d("todo.schedule.start"),r.dueDate?m(r.dueDate):""),h("end",d("todo.schedule.end"),p?m(p):r.dueDate?d("todo.schedule.sameDay"):"",!r.dueDate),b,v),s==="start"?o.createElement(i,{key:"start",mode:"date",value:r.dueDate,ariaLabel:d("todo.field.dueDate"),autoFocus:!0,onChange:T=>c({dueDate:T})}):o.createElement(i,{key:"end",mode:"date",value:p??r.dueDate,min:r.dueDate,clearable:!!p,ariaLabel:d("todo.field.endDate"),autoFocus:!0,onChange:T=>c({endDate:T&&T>r.dueDate?T:void 0})}))}function Oi(e,t=500,r){let n=o.useRef(e);n.current=e;let s=o.useRef(null),a=o.useRef(!1),i=o.useRef(null),l=o.useRef(0),p=o.useRef(r);p.current=r;let c=o.useCallback(async()=>{if(a.current)return;let u=s.current;if(u!==null){s.current=null,a.current=!0;try{let m=await n.current(u);!m&&s.current===null&&(s.current=u),m?l.current=0:l.current+=1}catch{s.current===null&&(s.current=u),l.current+=1}finally{a.current=!1,s.current!==null&&l.current<3?i.current=window.setTimeout(()=>{c()},250):s.current!==null&&p.current?.()}}},[]);return o.useEffect(()=>()=>{i.current!=null&&window.clearTimeout(i.current),c()},[c]),o.useCallback(u=>{s.current=u,l.current=0,i.current!=null&&window.clearTimeout(i.current),i.current=window.setTimeout(()=>{i.current=null,c()},t)},[c,t])}function Rh({value:e,onCommit:t,ariaLabel:r,placeholder:n,type:s="text",className:a}){let[i,l]=o.useState(e),p=o.useRef(!1);o.useEffect(()=>{p.current||l(e)},[e]);let c=()=>{i!==e&&t(i)};return o.createElement("input",{className:a,type:s,value:i,"aria-label":r,placeholder:n,onFocus:()=>{p.current=!0},onChange:u=>l(u.target.value),onBlur:()=>{p.current=!1,c()},onKeyDown:u=>{u.key==="Enter"&&u.currentTarget.blur(),u.key==="Escape"&&(l(e),u.currentTarget.blur())}})}function zh(e){let t=g.runtime.getOrCreate("todo.detailDrafts",()=>new Map),r=t.get(e);return r||(r={value:{title:null,note:null,tags:null,error:""},listeners:new Set},t.set(e,r)),r}var Fh=({todoId:e,c:t,close:r})=>{let[n,s]=o.useState(he);o.useEffect(()=>pt(s),[]);let a=n.find(y=>y.id===e),i=nl(e),l=et(),[p,c]=o.useState(!1),[u,m]=o.useState(!1),[h,b]=o.useState(!1),[v,T]=o.useState(!1),S=o.useRef(null),[O,D]=o.useState(""),E=zh(e),k=o.useSyncExternalStore(o.useCallback(y=>(E.listeners.add(y),()=>{E.listeners.delete(y)}),[E]),()=>E.value,()=>E.value),z=o.useCallback(y=>{E.value={...E.value,...y};for(let f of E.listeners)f()},[E]),q=k.title,W=y=>z({title:y}),Q=()=>z({error:d("todo.error.saveDraft")});o.useEffect(()=>{E.revision||E.loadingRevision||(E.loadingRevision=g.documents.read({pluginId:"todo",sourceId:"tasks",itemId:e}).then(y=>{y&&!E.revision&&(E.revision={expectedRevision:y.revision,realmGeneration:y.realmGeneration})}).catch(()=>{z({error:d("todo.error.saveDraft")})}).finally(()=>{E.loadingRevision=void 0}))},[E,e,z]);let F=async y=>(E.revision||await E.loadingRevision,E.revision?t.patchTodo(e,y,E.revision):!1),j=Oi(async y=>{let f=y.trim()?await F({title:y}):!0;return f&&E.value.title===y&&z({title:null,error:""}),f},500,Q),_=Oi(async y=>{let f=await F({note:y});return f&&E.value.note===y&&z({note:null,error:""}),f},500,Q),x=Oi(async y=>{let f=JSON.parse(y),P=await F({tags:f});return P&&JSON.stringify(E.value.tags)===y&&z({tags:null,error:""}),P},0,Q);if(o.useEffect(()=>{!a&&!t.loading&&r()},[a,t.loading,r]),!a)return null;let I=y=>{F(y).then(f=>{f||Q()})},C=y=>{z({tags:y}),x(JSON.stringify(y))},L=y=>I({attachments:y.length?y:void 0}),U=y=>I({urls:y.length?y:void 0}),$=Ae(l);S.current||(S.current=structuredClone(a));let V=()=>{let y=S.current;y&&(j(y.title),_(y.note),I({tags:y.tags,status:y.status,completed:y.completed,priority:y.priority,dueDate:y.dueDate,endDate:y.endDate,startTime:y.startTime,endTime:y.endTime,group:y.group,location:y.location,flagged:y.flagged,attachments:y.attachments,urls:y.urls,filePath:y.filePath})),z({title:null,note:null,tags:null,error:""}),r()},B=ke(a),N=se(),K=Tn(a,y=>Ie(y,N,{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},g.ui.language(),g.getState().dateFormat)),M=(y,f,P,A=300)=>{g.ui.openPopover(P,{anchor:y,align:"start",gap:4},{className:"todo-cell-popover",ariaLabel:f,width:A})},w=(y,f,P,A,R,H="")=>o.createElement("button",{key:y,type:"button",className:`todo-sheet-chip${P?"":" is-empty"}${H?` ${H}`:""}`,"aria-label":P?`${A}: ${P}`:A,title:y==="place"&&a.location?a.location.name:void 0,onClick:ee=>R(ee.currentTarget)},f,o.createElement("span",null,P||A));return o.createElement(g.ui.Modal,{title:d("todo.edit.title"),size:"medium",bodyClassName:"todo-detail-body todo-sheet-body",onClose:r,footer:o.createElement("div",{className:"todo-detail-footer"},o.createElement("button",{type:"button",className:"todo-sheet-delete",onClick:()=>{r(),Ht(a,t.removeTodo).then(y=>{y||t.openDetail(a.id)})}},o.createElement(Yt,null),d("auto.f6fdbe48dc54")),o.createElement("button",{type:"button",className:"todo-sheet-cancel",onClick:V},d("auto.77dfd2135f4d")),o.createElement("button",{type:"button",className:"btn-primary",onClick:r},d("todo.edit.done")))},o.createElement("div",{className:"todo-sheet"},k.error&&o.createElement("p",{role:"alert"},k.error),o.createElement("div",{className:"todo-sheet-head"},o.createElement("button",{type:"button",className:"todo-sheet-status","data-status":B,title:dt(B),"aria-label":`${d("auto.bae7d5be7082")}: ${dt(B)}`,onClick:y=>Xr(y.currentTarget,a,f=>I(f))},o.createElement(we,{status:B==="open"?null:B,dotCls:Se(B).cls})),o.createElement("input",{className:"todo-sheet-title","data-modal-initial-focus":"true",value:q??a.title,"aria-label":d("auto.c5e8306a511f"),onChange:y=>{W(y.target.value),j(y.target.value)},onBlur:()=>{q===a.title&&W(null)},onKeyDown:y=>{y.key==="Enter"&&r()}}),o.createElement("button",{className:`todo-sheet-flag${a.flagged?" on":""}`,type:"button",onClick:()=>I({flagged:a.flagged?void 0:!0}),"aria-pressed":!!a.flagged,title:d("todo.flag"),"aria-label":d("todo.flag")},o.createElement(ve,null))),o.createElement("textarea",{className:"todo-sheet-notes",value:k.note??a.note,"aria-label":d("todo.edit.notes"),placeholder:d("todo.sheet.notesPlaceholder"),rows:3,onChange:y=>{let f=y.target.value;z({note:f}),_(f)}}),o.createElement("div",{className:"todo-sheet-chips"},w("status",o.createElement(we,{status:B==="open"?null:B,dotCls:Se(B).cls}),B==="open"?"":dt(B),d("auto.bae7d5be7082"),y=>Xr(y,a,f=>I(f))),w("due",o.createElement(gt,null),K,d("todo.sheet.date"),y=>M(y,d("todo.edit.schedule"),()=>o.createElement(Ra,{todo:a,onPatch:I}),280),a.dueDate&&zt(a)<N&&!a.completed?"is-overdue":""),w("group",o.createElement("span",{className:"todo-sheet-dot",style:a.group?{background:Te(De(a.group,l))}:void 0}),a.group??"",d("todo.edit.group"),y=>{g.ui.openMenu([{label:d("todo.chip.noGroup"),type:"radio",checked:!a.group,onSelect:()=>I({group:void 0})},...Lt($,l,f=>({label:f,type:"radio",checked:a.group===f,color:De(f,l),onSelect:()=>I({group:f})}))],{anchor:y,align:"start"})}),w("place",o.createElement(ze,null),a.location?.name.split(",")[0].trim()??"",d("todo.sheet.place"),y=>M(y,d("todo.location"),()=>o.createElement($h,{todo:a,onPatch:I}),320)),w("priority",o.createElement(Je,{priority:a.priority}),a.priority==="normal"?"":Me(a.priority),d("auto.886cbff9d9df"),y=>{g.ui.openMenu(Ze.map(f=>({label:Me(f.id),icon:o.createElement(Je,{priority:f.id}),type:"radio",checked:a.priority===f.id,onSelect:()=>I({priority:f.id})})),{anchor:y,align:"start"})})),o.createElement(Na,{value:k.tags??a.tags??[],onChange:C,bare:!0}),((a.attachments??[]).length>0||p)&&o.createElement("div",{className:"todo-sheet-section todo-sheet-attachments"},(a.attachments??[]).map(y=>o.createElement(Ia,{key:y,relPath:y,onRemove:()=>L((a.attachments??[]).filter(f=>f!==y))})),p&&o.createElement(Ni,{placeholder:d("todo.file.searchAttachment"),onCancel:()=>c(!1),onPick:y=>{(a.attachments??[]).includes(y)||L([...a.attachments??[],y]),c(!1)}})),((a.urls??[]).length>0||u||a.filePath||h)&&o.createElement("div",{className:"todo-sheet-section"},a.filePath&&o.createElement("div",{className:"todo-detail-url-card"},o.createElement("button",{className:"todo-detail-url-open",type:"button",title:a.filePath,onClick:y=>g.workspace.openFile(a.filePath,void 0,{newTab:g.ui.hasModKey(y)})},o.createElement(Et,null),o.createElement("span",null,a.filePath.split("/").pop()),o.createElement("span",{className:"todo-sheet-muted"},d("todo.linkedFile"))),o.createElement("button",{className:"todo-detail-url-remove",type:"button",title:d("todo.sheet.unlinkFile"),"aria-label":d("todo.sheet.unlinkFile"),onClick:()=>I({filePath:void 0})},o.createElement(be,null))),h&&!a.filePath&&o.createElement(Ni,{placeholder:d("todo.file.searchLinked"),onCancel:()=>b(!1),onPick:y=>{I({filePath:y}),b(!1)}}),(a.urls??[]).map(y=>o.createElement("div",{className:"todo-detail-url-card",key:y},o.createElement("button",{className:"todo-detail-url-open",type:"button",title:y,onClick:f=>{let P=Gt(y);P?g.workspace.openFile(P,void 0,{newTab:g.ui.hasModKey(f)}):g.files.openExternalUrl(y)}},o.createElement(St,null),o.createElement("span",null,Mi(y))),o.createElement("button",{className:"todo-detail-url-remove",type:"button",title:d("todo.removeUrl"),"aria-label":d("todo.removeUrlOf",{p0:y}),onClick:()=>U((a.urls??[]).filter(f=>f!==y))},o.createElement(be,null)))),u&&o.createElement(Rh,{className:"todo-detail-link-input todo-detail-url",value:O,onCommit:y=>{let f=Os(y);f&&!(a.urls??[]).includes(f)&&U([...a.urls??[],f]),D(""),m(!1)},placeholder:d("todo.urlPlaceholder"),ariaLabel:d("todo.url")})),v&&i.length>0&&o.createElement("ol",{className:"todo-activity-list todo-sheet-section"},[...i].reverse().map((y,f)=>o.createElement("li",{key:`${y.changedAt}:${f}`},o.createElement("span",null,dt(y.from)," \u2192 ",dt(y.to)),o.createElement("time",{dateTime:y.changedAt},new Date(y.changedAt).toLocaleString(g.ui.language()))))),o.createElement("div",{className:"todo-sheet-adds"},o.createElement("button",{className:"todo-detail-add",type:"button",onClick:()=>c(!0)},o.createElement(Zt,null)," ",d("todo.sheet.attachment")),o.createElement("button",{className:"todo-detail-add",type:"button",onClick:()=>m(!0)},o.createElement(St,null)," ",d("todo.sheet.link")),!a.filePath&&o.createElement("button",{className:"todo-detail-add",type:"button",onClick:()=>b(!0)},o.createElement(Et,null)," ",d("todo.linkedFile")),i.length>0&&o.createElement("button",{className:"todo-detail-add todo-sheet-activity",type:"button","aria-expanded":v,onClick:()=>T(y=>!y)},d("todo.activity")," (",i.length,")"))))};function $h({todo:e,onPatch:t}){let[r,n]=o.useState(e.location);return o.createElement("div",{className:"todo-cell-editor"},o.createElement(Qo,{value:r,autoFocus:!0,onChange:s=>{n(s),t({location:s})}}))}function Mi(e){try{let t=new URL(e),r=`${t.pathname==="/"?"":t.pathname}${t.search}${t.hash}`;return`${t.hostname.replace(/^www\./,"")}${r}`}catch{return e}}var dr=({c:e})=>e.editingId?o.createElement(Fh,{key:e.editingId,todoId:e.editingId,c:e,close:e.closeDetail}):null;var Fa="todo.task",Uu=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22ZM17.4571 9.45711L11 15.9142L6.79289 11.7071L8.20711 10.2929L11 13.0858L16.0429 8.04289L17.4571 9.45711Z"/></svg>')}`,Jt=256,za=15,Ku=2,ju=19,Fu=180,$u=330;function Vu(){return g.runtime.getOrCreate("todo.taskMap",()=>({tiles:new Map,places:new Map}))}function Uh(e,t,r){let{tiles:n}=Vu(),s=`${e}/${t}/${r}`,a=n.get(s);return a||(a=g.backend.call("map.tile",{z:e,x:t,y:r}).then(i=>`data:image/png;base64,${i}`),a.catch(()=>{n.get(s)===a&&n.delete(s)}),n.set(s,a),n.size>160&&n.delete(n.keys().next().value)),a}function Kh(e){let{places:t}=Vu(),r=t.get(e);return r||(r=g.resources.search({query:e,kinds:["place"],limit:1}).then(n=>{let s=Number(n[0]?.metadata?.longitude),a=Number(n[0]?.metadata?.latitude);return Number.isFinite(s)&&Number.isFinite(a)?{lat:a,lng:s}:null},()=>null),t.set(e,r)),r}function _i({lat:e,lng:t},r){let n=Jt*2**r,s=Math.max(-85.0511,Math.min(85.0511,e))*Math.PI/180;return{x:(t+180)/360*n,y:(1-Math.log(Math.tan(s)+1/Math.cos(s))/Math.PI)/2*n}}function Gi(e){let t=e.documentElement,r=t.style.colorScheme.trim()||t.getAttribute("data-theme")||"";return r==="dark"||r==="light"?r==="dark":e.defaultView?.matchMedia?.("(prefers-color-scheme: dark)").matches===!0}function jh({z:e,x:t,y:r,style:n}){let[s,a]=o.useState("");return o.useEffect(()=>{let i=!0;return a(""),Uh(e,t,r).then(l=>{i&&a(l)},()=>{}),()=>{i=!1}},[e,t,r]),s?o.createElement("img",{className:"todo-task-map-tile",src:s,alt:"",draggable:!1,style:n}):null}function Ri(e,t){let r=Math.max(Ku,Math.min(ju,e.zoom+t)),n=2**(r-e.zoom);return{zoom:r,x:e.x*n,y:e.y*n}}function Vh({location:e,point:t}){let r=o.useRef(null),[n,s]=o.useState(()=>Gi(document)),[a,i]=o.useState(()=>({zoom:za,..._i(t,za)}));o.useEffect(()=>i({zoom:za,..._i(t,za)}),[t.lat,t.lng]),o.useLayoutEffect(()=>{let v=r.current?.ownerDocument;if(!v)return;s(Gi(v));let T=v.defaultView?.MutationObserver??MutationObserver,S=new T(()=>s(Gi(v)));return S.observe(v.documentElement,{attributes:!0,attributeFilter:["style","data-theme"]}),()=>S.disconnect()},[]),o.useEffect(()=>{let v=r.current;if(!v)return;let T=0,S=O=>{if(!O.ctrlKey||(O.preventDefault(),T+=O.deltaY,Math.abs(T)<12))return;let D=T<0?1:-1;T=0,i(E=>Ri(E,D))};return v.addEventListener("wheel",S,{passive:!1}),()=>v.removeEventListener("wheel",S)},[]);let l=o.useRef(null),[p,c]=o.useState(!1),u=Jt*2**a.zoom,m=2**a.zoom,h=_i(t,a.zoom),b=[];for(let v=Math.floor((a.y-Fu/2)/Jt);v<=Math.floor((a.y+Fu/2)/Jt);v++)if(!(v<0||v>=m))for(let T=Math.floor((a.x-$u)/Jt);T<=Math.floor((a.x+$u)/Jt);T++){let S=(T%m+m)%m;b.push(o.createElement(jh,{key:`${a.zoom}/${T}/${v}`,z:a.zoom,x:S,y:v,style:{left:`calc(50% + ${Math.round(T*Jt-a.x)}px)`,top:`calc(50% + ${Math.round(v*Jt-a.y)}px)`}}))}return o.createElement("div",{ref:r,className:`todo-task-map${n?" is-dark":""}${p?" is-dragging":""}`,role:"group","aria-label":d("todo.task.mapOf",{p0:e.name}),onPointerDown:v=>{v.button!==0||v.target.closest("button")||(l.current={pointer:v.pointerId,x:v.clientX,y:v.clientY},v.currentTarget.setPointerCapture?.(v.pointerId),c(!0))},onPointerMove:v=>{let T=l.current;if(!T||T.pointer!==v.pointerId)return;let S=v.clientX-T.x,O=v.clientY-T.y;l.current={...T,x:v.clientX,y:v.clientY},i(D=>({...D,x:D.x-S,y:Math.max(0,Math.min(u,D.y-O))}))},onPointerUp:()=>{l.current=null,c(!1)},onPointerCancel:()=>{l.current=null,c(!1)}},b,o.createElement("span",{className:"todo-task-map-pin","aria-hidden":"true",style:{left:`calc(50% + ${Math.round(h.x-a.x)}px)`,top:`calc(50% + ${Math.round(h.y-a.y)}px)`}},o.createElement(ze,null)),o.createElement("div",{className:"todo-task-map-zoom"},o.createElement("button",{type:"button",className:"todo-task-map-zoom-btn",disabled:a.zoom>=ju,title:d("todo.task.zoomIn"),"aria-label":d("todo.task.zoomIn"),onClick:()=>i(v=>Ri(v,1))},o.createElement(ct,null)),o.createElement("button",{type:"button",className:"todo-task-map-zoom-btn",disabled:a.zoom<=Ku,title:d("todo.task.zoomOut"),"aria-label":d("todo.task.zoomOut"),onClick:()=>i(v=>Ri(v,-1))},o.createElement(sa,null))),o.createElement("span",{className:"todo-task-map-credit"},d("todo.task.mapCredit")))}function Bh({location:e}){let t=e.lat!==void 0&&e.lng!==void 0?{lat:e.lat,lng:e.lng}:null,[r,n]=o.useState(null);o.useEffect(()=>{if(n(null),t)return;let a=!0;return Kh(e.name).then(i=>{a&&n(i)}),()=>{a=!1}},[e.name,t?.lat,t?.lng]);let s=t??r;return o.createElement(o.Fragment,null,o.createElement("button",{type:"button",className:"todo-task-line todo-task-link",title:d("todo.openLocation"),"aria-label":d("todo.openLocationOf",{p0:e.name}),onClick:()=>yo({...e,...s??{}})},o.createElement(ze,null),o.createElement("span",null,e.name)),s&&o.createElement(Vh,{location:e,point:s}))}function Bu(){let e=$a("main_workspace"),t=o.useSyncExternalStore(pt,he,he),r=et();lt();let{dateFormat:n}=ot("dateFormat"),s=e?t.find(S=>S.id===e):void 0;if(!s)return o.createElement("div",{className:"right-sidebar-empty"},o.createElement("p",null,d("todo.task.empty")));let a=ke(s),i=s.dueDate?Ie(s.dueDate,se(new Date),{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},g.ui.language(),n):"",l=s.dueDate?_e(s.dueDate,n):"",p=Re(s),c=[s.startTime,s.endTime].filter(Boolean).join(" \u2013 "),u=p?Ie(p,se(new Date),{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},g.ui.language(),n):"",m=p?_e(p,n):"",h=p?`${[i,i!==l?l:"",s.startTime].filter(Boolean).join(" \xB7 ")} \u2192 ${[u,u!==m?m:"",s.endTime].filter(Boolean).join(" \xB7 ")}`:[i,i!==l?l:"",c].filter(Boolean).join(" \xB7 "),b=!!s.dueDate&&!s.completed&&zt(s)<se(new Date),v=s.remindAt&&!s.reminderFiredAt?s.remindAt.slice(11,16):"",T=[s.filePath,...s.attachments??[]].filter(S=>!!S);return o.createElement("div",{className:"todo-properties-frame","data-plugin-widget-layout":"fill"},o.createElement(g.ui.ScrollPanel,{fill:!0},o.createElement("div",{className:"right-panel-body todo-task-card","data-todo-id":s.id},o.createElement("h2",{className:`todo-task-title${Ce().strikethrough[a]?" is-struck":""}`},s.title),h&&o.createElement("div",{className:`todo-task-line${b?" is-overdue":""}`},o.createElement(Zn,null),o.createElement("span",null,h)),v&&o.createElement("div",{className:"todo-task-line",title:d("todo.reminderSet")},o.createElement(Xn,null),o.createElement("span",null,v)),s.note?.trim()&&o.createElement("p",{className:"todo-task-note"},s.note.trim()),o.createElement("div",{className:"todo-task-facts"},o.createElement(Ca,{status:a}),s.priority!=="normal"&&o.createElement("span",{className:"todo-task-fact"},o.createElement(Je,{priority:s.priority}),Me(s.priority)),s.flagged&&o.createElement("span",{className:"todo-task-fact todo-task-flag",role:"img",title:d("todo.flagged"),"aria-label":d("todo.flagged")},o.createElement(ve,null)),s.group&&o.createElement(ar,{name:s.group,groups:r})),s.location&&o.createElement(Bh,{location:s.location}),!!s.tags?.length&&o.createElement("div",{className:"todo-task-tags"},s.tags.map(S=>o.createElement("span",{key:S,className:"todo-task-tag"},"#",S))),(s.urls??[]).map(S=>o.createElement("button",{key:S,type:"button",className:"todo-task-line todo-task-link",title:S,onClick:O=>{let D=Gt(S);D?g.workspace.openFile(D,void 0,{newTab:g.ui.hasModKey(O)}):g.files.openExternalUrl(S)}},o.createElement(St,null),o.createElement("span",null,Mi(S)))),T.map(S=>o.createElement(Ia,{key:S,relPath:S})))))}var zi={type:"object",properties:{v:{type:"literal",value:1},view:{type:"string"},showCompleted:{type:"boolean"},statusFilter:{type:"union",anyOf:[{type:"union",anyOf:[{type:"literal",value:"all"}]},{type:"array",items:{type:"string"},maxItems:512}]},search:{type:"string"},sort:{type:"object",properties:{field:{type:"union",anyOf:[{type:"literal",value:"auto"},{type:"literal",value:"due"},{type:"literal",value:"priority"},{type:"literal",value:"flagged"},{type:"literal",value:"updated"},{type:"literal",value:"created"},{type:"literal",value:"name"}]},dir:{type:"union",anyOf:[{type:"literal",value:"asc"},{type:"literal",value:"desc"}]}},required:["field","dir"],additionalProperties:!1},todoId:{type:"string"}},required:["v","view","showCompleted","statusFilter","search","sort"],additionalProperties:!1};function Hh(){return["completed",...uo().filter(t=>t!=="completed")].map(t=>Se(t))}function ht(){return g.runtime.getOrCreate("todo.surfaces",()=>({actions:null,selected:new Map,listeners:new Set}))}function Wu(){for(let e of ht().listeners)e()}function Fi(e,t=""){let r=ht();!e&&r.actionsOwner!==void 0&&r.actionsOwner!==t||(r.actions=e,r.actionsOwner=e?t:void 0,Wu())}function vo(e,t){(ht().selected.get(t)??null)!==e&&(e?ht().selected.set(t,e):ht().selected.delete(t),Wu())}function $a(e){let t=o.useCallback(n=>{let s=ht().listeners;return s.add(n),()=>{s.delete(n)}},[]),r=()=>ht().selected.get(e)??null;return o.useSyncExternalStore(t,r,r)}function Wh(e,t){let r=e==="main_workspace"?wo(t):null,n=Ta(r??void 0),s=he().find(a=>a.id===ht().selected.get(e));return{title:d("manifest.name"),view:n,actions:ht().actions??[],...s?{item:{id:s.id,title:s.title,state:{...n,todoId:s.id}}}:{},...r?{}:{navigation:{...wa(),goBack:()=>rr(-1),goForward:()=>rr(1)}}}}function qh(e){let t=ht().listeners;t.add(e);let r=pt(e),n=Br(e),s=g.settings.subscribe(e);return()=>{t.delete(e),r(),n(),s()}}async function Yh(e,t,r=!1,n){if(typeof e.todoId=="string"&&!await Ve(e.todoId))throw new Error("The bookmarked task no longer exists.");if(!ka(e,t==="main_workspace"&&wo(n)!==null))throw new Error("Unsupported To-Do bookmark.");vo(typeof e.todoId=="string"?e.todoId:null,t),!r&&typeof e.todoId=="string"&&Oe().request(e.todoId,"focus")}function Xh({label:e,color:t,todos:r,sub:n}){let[s,a]=o.useState(!1);return o.createElement("section",{className:`todo-status-group${n?" todo-status-subgroup":""}${s?" expanded":""}`},o.createElement("button",{className:"todo-status-group-header",type:"button","aria-expanded":s,onClick:()=>a(i=>!i)},o.createElement("span",{className:"todo-status-group-name"},o.createElement("span",{className:"props-info-dot",style:{background:t}}),e),o.createElement("span",{className:"todo-status-group-meta"},o.createElement("span",null,r.length),o.createElement(Xo,null))),s&&o.createElement("div",{className:"todo-group-status-breakdown"},Hh().map(i=>o.createElement("div",{className:"todo-group-status-row",key:i.id},o.createElement("span",null,i.label),o.createElement("span",null,r.filter(l=>ke(l)===i.id).length)))))}function Zh(){let e=o.useSyncExternalStore(pt,he,he),t=et();return o.createElement("div",{className:"todo-properties-frame","data-plugin-widget-layout":"fill"},o.createElement(g.ui.ScrollPanel,{fill:!0},o.createElement("div",{className:"right-panel-body props-info todo-groups-properties"},o.createElement("div",{className:"todo-status-groups"},[...Ae(t),...e.some(r=>!r.group)?[null]:[]].map(r=>{let n=e.filter(a=>r===null?!a.group:vt(r).has(J(a.group??""))),s=r??d("todo.chip.noGroup");return o.createElement(Xh,{key:r??"ungrouped",label:s,sub:r!==null&&An(r,t),color:r?Te(De(r,t)):"var(--text-tertiary)",todos:n})})))))}async function Hu({subject:e}){let t=e?.item?.id?await Ve(e.item.id):null;return t?Object.entries(t).map(([r,n])=>({id:r,label:d(`todo.field.${r}`),value:n??null,readOnly:!0})):[]}function qu(e){let r=["main_workspace","left_sidebar","right_sidebar"].map(n=>hs(e,{id:`todo.${n}`,surface:n,getSnapshot:s=>Wh(n,s),subscribe:qh,restore:(s,a,i)=>Yh(s,n,i?.background,a)},{stateSchema:zi,itemStateSchema:{...zi,required:[...zi.required,"todoId"]},description:(s,a)=>typeof s.view.path=="string"&&s.view.path?s.view.path:d(a?"bookmark.item":"bookmark.view")}));return r.push(e.interop.extensions.provide(sn,{id:Fa,label:"Task",labelKey:"todo.task.tab",icon:Uu,pluginSurfaces:["main_workspace"],inspect:Hu,render:()=>o.createElement(Bu,null)})),r.push(e.interop.extensions.provide(sn,{id:"todo.properties",label:"Groups",labelKey:"todo.view.myLists",icon:"group",pluginSurfaces:["main_workspace"],inspect:Hu,render:()=>o.createElement(Zh,null)})),r.push(Tu()),()=>r.forEach(n=>n())}function Yu(e,t,r){let n=new Date().toISOString();return{id:ro("todo"),title:e.trim(),completed:!1,priority:"normal",dueDate:"",note:"",tags:[],filePath:t,group:r?.trim()||void 0,createdAt:n,updatedAt:n}}function Xu(e){let t=e.split("/"),r=t[t.length-1]??"";return r.replace(/\.[^.]+$/,"")||r}function lr(e,t,r="main_workspace"){let n=o.useRef(ye()).current,[s,a]=o.useState(he()),[i,l]=o.useState(null),[p,c]=o.useState(null),[u,m]=o.useState(null),h=o.useRef(u);h.current=u;let[b,v]=o.useState(!0),[T,S]=o.useState(0),[O,D]=o.useState(!1),{pendingIds:E,isPending:k,setPending:z}=bu(),q=o.useRef(!1),W=o.useRef(0),Q=o.useRef({sortField:e,sortDir:t});Q.current={sortField:e,sortDir:t};let F=o.useRef([]),j=o.useMemo(()=>{let N=new Map(s.map(w=>[w.id,w])),K=new Set(F.current),M=[];for(let w of F.current){let y=N.get(w);y&&M.push(y)}for(let w of s)K.has(w.id)||M.push(w);return M},[s,T]),_=o.useCallback(N=>{let K=++W.current;N&&v(!0),Xe(n).then(M=>{if(n.assertActive(),K===W.current){if(N){let{sortField:w,sortDir:y}=Q.current;F.current=Bo(M,w,y).map(f=>f.id)}else{let w=new Set(M.map(H=>H.id)),y=F.current.filter(H=>w.has(H)),f=new Set(y),{sortField:P,sortDir:A}=Q.current,R=Bo(M.filter(H=>!f.has(H.id)),P,A).map(H=>H.id);F.current=[...R,...y]}Pt(M),v(!1)}}).catch(()=>{K===W.current&&v(!1)})},[n]);o.useEffect(()=>(_(!0),()=>{W.current++}),[_]),o.useEffect(()=>$t(()=>_(!1)),[_]);let x=o.useRef(!0);o.useEffect(()=>{if(x.current){x.current=!1;return}F.current=Bo(he(),e,t).map(N=>N.id),S(N=>N+1)},[e,t]),o.useEffect(()=>pt(N=>a(N)),[]);let I=o.useCallback(()=>l(null),[]),C=o.useCallback(N=>{vo(N,r),m(N)},[r]),L=o.useCallback(()=>m(null),[]),U=o.useCallback(async(N,K,M)=>{let w=!M?.background;if(w&&q.current)return null;let y=N.trim();if(!y)return null;let f={...Yu(y,K),...M?.patch};w&&(q.current=!0,D(!0)),F.current=[f.id,...F.current],Pt([f,...he()]),l(f.id);let P=()=>{F.current=F.current.filter(A=>A!==f.id),Pt(he().filter(A=>A.id!==f.id)),l(A=>A===f.id?null:A)};try{let A=await jn(f);return A||P(),A?f:null}catch{return P(),null}finally{w&&(q.current=!1,D(!1))}},[]),$=o.useCallback(async(N,K,M)=>{if(k(N))return!1;let w=he().find(f=>f.id===N);if(!w)return!1;let y=co(xn(w,{...w,...K,updatedAt:new Date().toISOString()}));z(N,!0),Pt(he().map(f=>f.id===N?y:f));try{return await bo(N,y,w.updatedAt,M)?!0:(Pt(he().map(P=>P.id===N?w:P)),!1)}catch{return Pt(he().map(f=>f.id===N?w:f)),!1}finally{z(N,!1)}},[k,z]),V=o.useCallback(async N=>{if(k(N))return;let K=he().find(w=>w.id===N);if(!K)return;z(N,!0),F.current=F.current.filter(w=>w!==N),Pt(he().filter(w=>w.id!==N)),l(w=>w===N?null:w),h.current===N&&m(null);let M=()=>{F.current.includes(N)||F.current.push(N),he().some(w=>w.id===N)||Pt([...he(),K])};try{await Vn(N)||M()}catch{M()}finally{z(N,!1)}},[k,z]),B=o.useMemo(()=>({patchTodo:$,removeTodo:V,openDetail:C,setMenuId:c}),[$,V,C]);return o.useMemo(()=>({todos:s,loading:b,ordered:j,lastCreatedId:i,clearLastCreated:I,menuId:p,setMenuId:c,editingId:u,openDetail:C,closeDetail:L,pendingIds:E,creating:O,create:U,patchTodo:$,removeTodo:V,actions:B}),[s,b,j,i,I,p,u,C,L,E,O,U,$,V,B])}function Jh(e){for(let t=e;t;t=t.parentElement)if(/(auto|scroll)/.test(getComputedStyle(t).overflowY)&&(!t.clientHeight||t.scrollHeight>t.clientHeight+1))return t;return e.ownerDocument.scrollingElement??e}function Qh(e,t,r=320){let n=t.top-r,s=t.top+t.height+r,a=0,i=e.length;for(;a<i;){let p=a+i>>>1;e[p].start+e[p].height<n?a=p+1:i=p}let l=a;for(i=e.length;a<i;){let p=a+i>>>1;e[p].start<=s?a=p+1:i=p}return[l,a]}function Ua(e,t){let{ids:r,estimate:n,pinned:s=[],layoutKey:a}=t,i=t.enabled??r.length>80,l=e.useRef(null),p=e.useRef(new Map),[c,u]=e.useReducer(C=>C+1,0),[m,h]=e.useState({top:0,height:600}),[b,v]=e.useState(null),[T,S]=e.useState(null),O=e.useRef(null),D=e.useRef(null),E=e.useRef(null),k=e.useMemo(()=>{let C=0;return r.map((L,U)=>{let $=p.current.get(L)??(typeof n=="number"?n:n(L,U)),V={id:L,height:$,start:C};return C+=$,V})},[r,n,c]),z=k.length?k[k.length-1].start+k[k.length-1].height:0,q=e.useRef({rows:k,viewport:m});q.current={rows:k,viewport:m};let W=e.useCallback(()=>{let C=l.current,L=O.current;if(!C||!L)return;let U=C.getBoundingClientRect(),$=L.getBoundingClientRect(),V=L.clientHeight||$.height||600,B=L===C?L.scrollTop:$.top-U.top;h(N=>N.top===B&&N.height===V?N:{top:B,height:V})},[]),Q=e.useCallback(()=>{D.current===null&&(D.current=(E.current??window).requestAnimationFrame(()=>{D.current=null,W()}))},[W]);e.useLayoutEffect(()=>{let C=l.current;if(!C||!i)return;let L=Jh(C);O.current=L;let U=C.ownerDocument.defaultView??window;E.current=U;let $=C.style.overflowAnchor;C.style.overflowAnchor="none";let V=!0,B=()=>{if(!V)return;let w=C.ownerDocument.activeElement,y=w instanceof HTMLElement?w:null;for(;y&&y.parentElement!==C;)y=y.parentElement;v(y?.dataset.visibleKey??null)},N=()=>{queueMicrotask(B)};L.addEventListener("scroll",Q,{passive:!0}),U.addEventListener("resize",Q),C.addEventListener("focusin",B),C.addEventListener("focusout",N);let K=C.clientWidth,M=typeof ResizeObserver>"u"?void 0:new ResizeObserver(()=>{C.clientWidth!==K&&(K=C.clientWidth,p.current.clear(),u()),Q()});return M?.observe(L),L!==C&&M?.observe(C),W(),()=>{V=!1,C.style.overflowAnchor==="none"&&(C.style.overflowAnchor=$),L.removeEventListener("scroll",Q),U.removeEventListener("resize",Q),C.removeEventListener("focusin",B),C.removeEventListener("focusout",N),M?.disconnect(),D.current!==null&&U.cancelAnimationFrame(D.current),D.current=null,O.current=null,E.current=null}},[i,W,Q]),e.useLayoutEffect(()=>{let C=new Set(r);for(let L of p.current.keys())C.has(L)||p.current.delete(L);W()},[r,W]),e.useLayoutEffect(()=>{p.current.clear(),u()},[a]),e.useLayoutEffect(()=>{let C=l.current;if(!C||!i)return;let L=V=>{let B=0,N=!1,{rows:K,viewport:M}=q.current,w=new Map(K.map(y=>[y.id,y]));for(let y of V){let f=y.dataset.visibleKey,P=f?w.get(f):void 0,A=y.getBoundingClientRect().height;!f||!P||A<=0||Math.abs(A-P.height)<.5||(p.current.set(f,A),P.start+P.height<=M.top&&(B+=A-P.height),N=!0)}if(N){let y=O.current,f=C.closest('[data-visible-sections="true"]'),P=C;for(;P&&P.parentElement!==f;)P=P.parentElement;let A=f&&f!==C&&P&&y&&P.getBoundingClientRect().bottom<=y.getBoundingClientRect().top;B&&y&&!A&&(y.scrollTop+=B),u(),Q()}},U=Array.from(C.children).filter(V=>V.hasAttribute("data-visible-key")),$=typeof ResizeObserver>"u"?void 0:new ResizeObserver(V=>L(V.map(B=>B.target)));return U.forEach(V=>$?.observe(V)),L(U),()=>$?.disconnect()}),e.useLayoutEffect(()=>{if(!T)return;let C=Array.from(l.current?.children??[]).find(L=>L.dataset.visibleKey===T.id);C&&(C.scrollIntoView?.({block:"nearest"}),T.selector&&(C.matches(T.selector)?C:C.querySelector(T.selector))?.focus(),W(),S(null))},[T,k,W]);let F=e.useCallback((C,L)=>{S({id:C,selector:L})},[]),[j,_]=i?Qh(k,m):[0,k.length],x=new Set;for(let C=j;C<_;C++)x.add(C);let I=new Set([...s,b,T?.id].filter(Boolean));return I.size&&k.forEach((C,L)=>{I.has(C.id)&&x.add(L)}),{ref:l,show:F,render(C){let L=[],U=0;for(let $ of[...x].sort((V,B)=>V-B)){let V=k[$];V.start>U&&L.push(e.createElement("div",{key:`space:${V.id}`,"aria-hidden":!0,style:{height:V.start-U,flex:"0 0 auto",pointerEvents:"none"}})),L.push(e.createElement(e.Fragment,{key:V.id},C($))),U=V.start+V.height}return z>U&&L.push(e.createElement("div",{key:"space:end","aria-hidden":!0,style:{height:z-U,flex:"0 0 auto",pointerEvents:"none"}})),L}}}function Zu(e){return g.markdown.render(e,{inline:!0})}var eb=2;function Ka(){let e=se(new Date),t=g.getState().dateFormat,r=g.ui.language(),n=Ce(),s=Ac(),a=JSON.stringify(mo());return o.useMemo(()=>({today:e,dateFormat:t,language:r,statuses:n,icons:s,groupColors:a}),[e,t,r,n,s,a])}function $i(e){let t=new WeakMap;return r=>{let n=t.get(o)??o.memo(e);return t.set(o,n),o.createElement(n,r)}}function ja(e){let t=o.useRef(null);if(t.current?.value===e)return t.current.value;let r=JSON.stringify(e);return t.current?.json!==r&&(t.current={value:e,json:r}),t.current.value}var tb=500;function Qu(){return g.runtime.getOrCreate("todo.titleHtml",()=>({html:new Map,pending:new Map}))}function Ju(e){let t=Qu().html,r=t.get(e);if(r!==void 0)return t.delete(e),t.set(e,r),r}function ob(e){let t=Qu(),r=t.pending.get(e);return r||(r=Zu(e).then(n=>(t.html.set(e,n),t.html.size>tb&&t.html.delete(t.html.keys().next().value),n)).finally(()=>{t.pending.delete(e)}),t.pending.set(e,r)),r}function Ui(e){let[t,r]=o.useState(()=>Ju(e)??"");return o.useEffect(()=>{let n=Ju(e);if(n!==void 0){r(n);return}let s=!0;return r(""),ob(e).then(a=>{s&&r(a)}).catch(()=>{s&&r("")}),()=>{s=!1}},[e]),t}function Ki(e,t,r){let n=ke(e),s=o.useRef(null),a=o.useRef(null),i=o.useRef(!1),l=o.useCallback(()=>{a.current!=null&&(window.clearTimeout(a.current),a.current=null)},[]);return o.useEffect(()=>l,[l]),{check:o.createElement("span",{className:"todo-check-wrap"},o.createElement("input",{ref:s,className:"todo-check","data-status":n,type:"checkbox",checked:n==="completed","aria-disabled":t||void 0,onPointerDown:()=>{t||(i.current=!1,l(),a.current=window.setTimeout(()=>{i.current=!0;let c=s.current;c&&g.ui.openMenu(xt().map(u=>({label:u.label,icon:o.createElement(we,{status:u.status,dotCls:u.cls,color:u.color}),type:"radio",checked:u.status===null?n==="open":u.status===n,enabled:!t,onSelect:()=>r(e.id,Ee(u.status))})),{anchor:c})},450))},onPointerUp:l,onPointerLeave:l,onClick:c=>{i.current&&c.preventDefault()},onKeyDown:()=>{i.current=!1},onChange:c=>{if(i.current){i.current=!1;return}r(e.id,Ee(c.target.checked?"completed":null))},"aria-label":d("auto.13816aca9c25",{p0:e.title})}),n!=="open"&&n!=="completed"&&o.createElement("span",{className:"todo-check-glyph"},o.createElement(we,{status:n,dotCls:Se(n).cls}))),cancelHold:l}}var ep=$i(function({todo:t,groups:r,compact:n,actions:s,pending:a,env:i,hideDate:l=!1,onMoveFocus:p}){let c=o.useRef(null);o.useEffect(()=>()=>{c.current&&clearTimeout(c.current)},[]);let u=Ui(t.title),m=(w,y)=>g.workspace.openFile(w,void 0,{newTab:y}),h=Ze.find(w=>w.id===t.priority)??Ze[0],b=Ae(r),v=ke(t),T=[t.filePath,...t.attachments??[]].filter(w=>!!w),[S,O]=o.useState(!1),D=S?T:T.slice(0,eb),E=T.length-D.length,k=t.urls?.length??0,z=n&&T.length>0,q=!!t.remindAt&&!t.reminderFiredAt,W=!!t.status&&t.status!=="open"&&!Se(t.status,i.statuses).done,Q=t.tags?.length??0,F=i.today,j=t.dueDate&&!l?Ie(t.dueDate,F,{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},i.language,i.dateFormat):"",_=t.dueDate?_e(t.dueDate,i.dateFormat):"",x=!!t.dueDate&&!t.completed&&zt(t)<F,C=Re(t)?Tn(t,w=>Ie(w,F,{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},i.language,i.dateFormat),!1):"",L=!!(j||t.startTime||q||t.group),U=!!(W||t.priority!=="normal"||t.location||k>0||z),$=o.useRef(null);o.useEffect(()=>$.current?un(t.id,$.current):void 0,[t.id]);let{check:V,cancelHold:B}=Ki(t,a,s.patchTodo),N=()=>{pu(t)||s.openDetail(t.id)},K=w=>s.patchTodo(t.id,w),M=o.useMemo(()=>({reschedule:w=>{s.patchTodo(t.id,{dueDate:w})},pickDate:w=>{g.ui.pickDateTime({mode:"date",value:t.dueDate?.slice(0,10)??"",ariaLabel:d("todo.swipe.date")},{anchor:w}).then(y=>{y!==null&&s.patchTodo(t.id,{dueDate:y})})},setStatus:w=>Xr(w,t,K),toggleFlag:()=>{s.patchTodo(t.id,{flagged:!t.flagged})},openDetails:()=>s.openDetail(t.id),remove:()=>{Ht(t,s.removeTodo)}}),[t,s]);return o.createElement(zu,{todo:t,disabled:a,actions:M,onEngage:B},o.createElement("article",{ref:$,className:`todo-row todo-row-navigable${t.completed?" completed":""}${n?" compact":""}${t.flagged?" flagged":""}`,"data-todo-id":t.id,"data-status":v,tabIndex:0,onContextMenu:w=>_a(w,{todo:t,groupNames:b,setOpenId:s.setMenuId,onEdit:()=>s.openDetail(t.id),onPatch:K,onRequestDelete:()=>Ht(t,s.removeTodo),disabled:a}),onKeyDown:w=>{if(w.target===w.currentTarget){if(w.key==="ArrowDown"||w.key==="ArrowUp"){w.preventDefault(),p?.(t.id,w.key==="ArrowDown"?1:-1);return}if(w.key==="Escape"){w.currentTarget.blur();return}w.key==="Enter"&&(w.preventDefault(),s.openDetail(t.id))}},onClick:w=>{w.target.closest('input, button, a, textarea, [contenteditable="true"], .cm-editor')||w.detail>1||(c.current&&clearTimeout(c.current),c.current=setTimeout(()=>{c.current=null,N()},220))},onDoubleClick:w=>{c.current&&(clearTimeout(c.current),c.current=null),!w.target.closest('input, button, a, textarea, [contenteditable="true"], .cm-editor')&&s.openDetail(t.id)}},V,o.createElement("div",{className:"todo-row-main"},o.createElement("h4",null,h.symbol&&o.createElement("span",{className:`todo-priority-inline todo-priority-${t.priority}`},h.symbol," "),u?o.createElement("span",{className:"todo-title-md",dangerouslySetInnerHTML:{__html:u}}):o.createElement("span",{className:"todo-title-md"},t.title)),!n&&t.note.trim()&&o.createElement("div",{className:"todo-notes is-plain"},t.note),(L||U||!n&&Q>0)&&o.createElement("div",{className:"todo-view-meta"},L&&o.createElement("div",{className:"todo-meta-line todo-meta-when"},o.createElement("span",{className:"todo-meta-cluster"},j&&o.createElement("button",{className:`todo-date${x?" is-overdue":""}`,type:"button",title:d("todo.openInCalendar",{p0:_||j}),onClick:w=>{w.stopPropagation(),N()}},o.createElement("span",{className:"todo-meta-icon"},o.createElement(gt,null)),o.createElement("span",{className:"todo-date-day"},j),_&&_!==j&&o.createElement("span",{className:"todo-date-full"},_)),(t.startTime||C)&&o.createElement("span",{className:"todo-clock-text"},!j&&o.createElement("span",{className:"todo-meta-icon"},o.createElement(Zn,null)),C||`${t.startTime}${t.endTime?`\u2013${t.endTime}`:""}`),q&&o.createElement("span",{className:"todo-meta-glyph",title:d("todo.reminderSet")},o.createElement(Xn,null),t.remindAt.slice(11,16))),t.group&&o.createElement("span",{className:"todo-group-text",title:t.group,style:{color:Te(De(t.group,r))}},o.createElement("span",{className:"todo-group-dot","aria-hidden":"true"}),o.createElement("span",{className:"todo-meta-ellipsis"},t.group))),U&&o.createElement("div",{className:"todo-meta-line todo-meta-details"},W&&o.createElement(Ca,{status:t.status}),t.priority!=="normal"&&o.createElement("span",{className:`todo-priority-text todo-priority-${t.priority}`},o.createElement("span",{className:"todo-meta-icon"},o.createElement(Xt,null)),Pl(t.priority)),t.location&&o.createElement("button",{className:"todo-location-meta",type:"button",title:d("todo.openLocationOf",{p0:t.location.name}),onClick:w=>{w.stopPropagation(),yo(t.location)}},o.createElement("span",{className:"todo-meta-icon"},o.createElement(ze,null)),o.createElement("span",{className:"todo-meta-ellipsis"},t.location.name)),z&&o.createElement("span",{className:"todo-attach-count",title:d("todo.attachments")},o.createElement("span",{className:"todo-meta-icon"},o.createElement(Zt,null)),T.length),k>0&&o.createElement("span",{className:"todo-meta-glyph",title:d("todo.url")},o.createElement(St,null),k>1&&k)),!n&&Q>0&&o.createElement("div",{className:"todo-meta-line todo-meta-tags"},t.tags.slice(0,3).map(w=>o.createElement("button",{key:w,className:"todo-tag-text",type:"button",onClick:y=>{y.stopPropagation(),va(`#${w}`)}},"#",w)),Q>3&&o.createElement("span",{className:"todo-tag-more",title:t.tags.slice(3).map(w=>`#${w}`).join(" ")},"+",Q-3)))),o.createElement("div",{className:"todo-row-actions"},t.flagged&&o.createElement("span",{className:"todo-flag-mark",title:d("todo.flagged")},o.createElement(ve,null)),o.createElement(Du,{todo:t,groupNames:b,setOpenId:s.setMenuId,onEdit:()=>s.openDetail(t.id),onPatch:K,onRequestDelete:()=>Ht(t,s.removeTodo),disabled:a})),!n&&T.length>0&&o.createElement("div",{className:"todo-file-list","aria-label":d("auto.c509ffcf5b5c")},D.map(w=>o.createElement("button",{key:w,className:"todo-file-card",title:w,onClick:y=>{y.stopPropagation(),m(w,g.ui.hasModKey(y))},type:"button"},o.createElement("span",{className:"todo-file-card-icon"},w===t.filePath?o.createElement(Et,null):o.createElement(Zt,null)),o.createElement("span",{className:"todo-file-card-copy"},o.createElement("span",{className:"todo-file-card-name"},Xu(w)),o.createElement("span",{className:"todo-file-card-kind"},Ii(w))))),(E>0||S)&&o.createElement("button",{className:`todo-file-card todo-file-card-more${S?" open":""}`,title:S?d("todo.fewerFiles"):d("todo.moreFiles",{p0:E}),"aria-expanded":S,onClick:w=>{w.stopPropagation(),O(y=>!y)},type:"button"},o.createElement("span",{className:"todo-file-card-icon"},o.createElement(Xo,null)),o.createElement("span",{className:"todo-file-card-copy"},o.createElement("span",{className:"todo-file-card-name"},S?d("todo.fewerFiles"):d("todo.moreFiles",{p0:E})))))))});var tp=({todos:e,groups:t,compact:r,hideDate:n=!1,c:s})=>{let a=Oe(),i=o.useSyncExternalStore(a.subscribe,a.get,a.get),l=o.useMemo(()=>e.map(v=>v.id),[e]),p=Ua(o,{ids:l,estimate:r?52:84,enabled:e.length>80,layoutKey:r,pinned:[s.editingId,s.menuId,s.lastCreatedId,i?.todoId]}),c=p.show;o.useLayoutEffect(()=>{i&&l.includes(i.todoId)&&c(i.todoId)},[i,l,c]);let u=Ka(),m=ja(t),h=o.useRef(e);h.current=e;let b=o.useCallback((v,T)=>{let S=h.current,O=S.findIndex(E=>E.id===v),D=S[Math.max(0,Math.min(S.length-1,O+T))];D&&c(D.id,".todo-row")},[c]);return o.createElement("div",{className:"todo-list-rows",ref:p.ref},p.render(v=>o.createElement(ep,{key:e[v].id,todo:e[v],groups:m,compact:r,actions:s.actions,pending:s.pendingIds.has(e[v].id),env:u,hideDate:n,onMoveFocus:b})))};function op({sections:e,c:t,compact:r=!1,className:n,estimate:s,layoutKey:a,children:i}){let l=Oe(),p=o.useSyncExternalStore(l.subscribe,l.get,l.get),c=o.useMemo(()=>e.map(O=>O.key),[e]),[u,m]=o.useState(null),h=new Set([t.editingId,t.menuId,t.lastCreatedId,p?.todoId,u].filter(Boolean)),b=e.filter(O=>O.todos.some(D=>h.has(D.id))).map(O=>O.key),v=o.useCallback((O,D)=>s?.(e[D])??32+e[D].todos.length*(r?52:84),[e,r,s]),T=Ua(o,{ids:c,estimate:v,pinned:b,layoutKey:a??r}),S=T.show;return o.useLayoutEffect(()=>{if(!p)return;let O=e.find(D=>D.todos.some(E=>E.id===p.todoId));O&&S(O.key)},[p,e,S]),o.createElement("div",{className:n,"data-visible-sections":e.length>80||void 0,ref:T.ref,onDragStartCapture:O=>m(O.target.closest("[data-todo-id]")?.dataset.todoId??null),onDragEndCapture:()=>m(null)},T.render(O=>o.cloneElement(i(e[O]),{"data-visible-key":c[O]})))}function rb(e,t,r,n,s){if(e==="none")return d("todo.breakdown.noDate");if(e==="monthly")return ho(`${t}-01`).toLocaleDateString(s,{month:"long",year:"numeric"});if(e==="weekly"){let a=ho(t),i=new Date(a.getFullYear(),a.getMonth(),a.getDate()+6);return d("todo.breakdown.weekLabel",{count:lc(a),p0:`${Rn(t,s,n)} \u2013 ${Rn(ft(i),s,n)}`})}return t===it(r,-1)?d("todo.due.yesterday"):t===r?d("todo.due.today"):t===it(r,1)?d("todo.due.tomorrow"):Rn(t,s,n)}function Va({todos:e,groups:t,compact:r,controller:n,mode:s,weekStart:a,timeline:i=!1}){let l=ft(),{shortDateFormat:p}=ot("shortDateFormat"),c=g.ui.language(),u=o.useMemo(()=>{if(!i)return ci(e,s,Lr(a));let m=new Map(e.map(h=>[h,di(h)]));return ci(pc(e,m),s,Lr(a),{dateOf:h=>li(m.get(h))})},[s,i,e,a]);return o.createElement(op,{className:"todo-panel-date-sections",sections:u,c:n,compact:r},m=>o.createElement("section",{className:"todo-panel-date-section",key:`${m.kind}:${m.key}`},o.createElement("div",{className:"todo-panel-date-head"},rb(m.kind,m.key,l,p,c)),o.createElement(tp,{todos:m.todos,groups:t,compact:r,c:n})))}function rp(e){return e.kind==="groups"?{names:e.names,includeUngrouped:e.includeUngrouped===!0}:{names:[],includeUngrouped:e.kind==="nogroup"}}function np(e){return e.names.length||e.includeUngrouped?{kind:"groups",names:e.names,includeUngrouped:e.includeUngrouped}:Fe}function ap(e,t){return e.some(r=>J(r)===J(t))?e.filter(r=>J(r)!==J(t)):[...e,t]}function nb(e,t){return e==="all"?t:e.filter(r=>t.includes(r))}function cr(e,t,r){let n=nb(e,t);return r?n:n.filter(s=>!Vt(s))}function ab(){let[e,t]=Ct(),[r]=Nt(),s=lt().map(u=>u.id),a=cr(e,s,r),i=s.filter(u=>!Vt(u)),l=s.filter(u=>Vt(u)),p=u=>u.length===a.length&&u.every(m=>a.includes(m)),c=[{id:"all",label:d("todo.chip.all"),title:d("todo.filters.quickAll"),active:a.length===s.length,select:()=>{It(!0),t("all")}},{id:"done",label:d("todo.status.completed"),title:d("todo.filters.quickDone"),active:p(l),select:()=>{It(!0),t(l)}},{id:"open",label:d("todo.status.todo"),title:d("todo.filters.quickOpen"),active:p(i),select:()=>{It(!1),t(i)}}];return o.createElement("div",{className:"todo-status-quick",role:"group","aria-label":d("todo.filters.statuses")},c.map(u=>o.createElement("button",{key:u.id,type:"button",className:`todo-status-quick-btn${u.active?" active":""}`,"aria-pressed":u.active,"aria-label":u.title,title:u.title,onClick:u.select},u.label)))}function sp(){let[e,t]=Ct(),[r]=Nt(),n=lt(),s=n.map(l=>l.id),a=cr(e,s,r),i=l=>{let p=a.includes(l)?a.filter(c=>c!==l):s.filter(c=>a.includes(c)||c===l);p.length&&(It(p.some(c=>Vt(c))),t(p.length===s.length?"all":p))};return o.createElement("div",{className:"todo-status-filter-menu"},o.createElement(ab,null),o.createElement("div",{className:"todo-filter-divider"}),n.map(l=>{let p=a.includes(l.id);return o.createElement("button",{type:"button",className:"todo-status-filter-option","aria-pressed":p,key:l.id,onClick:()=>i(l.id)},o.createElement("span",{className:"todo-status-filter-check","aria-hidden":"true"},p?"\u2713":""),o.createElement("span",{className:"todo-status-filter-glyph"},o.createElement(we,{status:l.id==="open"?null:l.id,dotCls:l.cls})),o.createElement("span",null,l.label))}))}function Ba(e,t){let{view:r,showCompleted:n,today:s,statusFilter:a,priorities:i}=t,l=t.search.trim()?il(t.search):null,p=t.selectedDateRange?.start??t.selectedDate,c=t.selectedDateRange?.end??t.selectedDate;return e.filter(u=>{if(!Xc(u,r,n,s)||a!=="all"&&!Pn(u,a)||i?.length&&!i.includes(u.priority)||l&&!l(u))return!1;if(!p||!c)return!0;let m=u.dueDate?.slice(0,10);return!!m&&m>=p&&m<=c})}function ip({c:e,view:t,today:r,dateFormat:n,pageActive:s}){let[a,i]=o.useState(""),[l,p]=o.useState(""),[c,u]=o.useState(""),[m,h]=o.useState({}),[b,v]=o.useState(!1),[T,S]=o.useState(!0),[O,D]=o.useState(!1),[E,k]=o.useState(!1),{DateField:z,TimeField:q}=g.ui.settings,[W,Q]=o.useState(!1),F=o.useRef(null),j=o.useRef(null),_=o.useRef(null),x=t.kind==="groups"&&t.names.length===1&&!t.includeUngrouped?t.names[0]:void 0,I=async()=>{if(e.creating)return;let N=Fn(a,r),K=N.title;if(!K){L();return}let M=x;if(t.kind==="groups"&&t.names.length+(t.includeUngrouped?1:0)>1){let f=await g.ui.openMenu([...t.names.map((P,A)=>({id:`group:${A}`,label:P})),...t.includeUngrouped?[{id:"ungrouped",label:d("todo.chip.noGroup")}]:[]],{anchor:F.current??_.current,align:"start"});if(f===null)return;M=f.startsWith("group:")?t.names[Number(f.slice(6))]:void 0}k(!1);let w={note:l.trim(),tags:[...new Set([...m.tags??[],...c.split(/[\s,]+/).map(f=>f.replace(/^#+/,"")).filter(Boolean)])],priority:N.priority,...M?{group:M}:{}};t.kind==="smart"&&t.id==="flagged"&&(w.flagged=!0),Object.assign(w,{...m,tags:w.tags}),N.dueDate&&(w.dueDate=N.dueDate),await e.create(K,void 0,{patch:w})?(k(!1),i(""),p(""),u(""),h({}),v(!1),S(!0),D(!1),F.current?.focus()):k(!0)},C=()=>{Q(!0),window.setTimeout(()=>F.current?.focus(),0)},L=()=>{i(""),Q(!1),p(""),u(""),h({}),v(!1),S(!0),D(!1),k(!1)},U=Oe(),$=o.useSyncExternalStore(U.subscribe,U.get,U.get);o.useEffect(()=>{$?.mode==="create"&&(Q(!0),U.clear())},[$,U]),o.useEffect(()=>{W&&!e.creating&&F.current?.focus()},[W,s,e.creating]),o.useLayoutEffect(()=>{j.current&&(j.current.style.height="auto",j.current.style.height=`${j.current.scrollHeight}px`)},[l,W]);let V=m.dueDate??"",B=W&&o.createElement("form",{className:"todo-compose",onSubmit:N=>{N.preventDefault(),I()},onKeyDown:N=>{N.key==="Escape"&&!N.defaultPrevented&&!e.creating&&(N.preventDefault(),L())}},o.createElement("span",{className:"todo-compose-circle","aria-hidden":"true"}),o.createElement("input",{ref:F,className:"todo-compose-title",value:a,onChange:N=>i(N.target.value),placeholder:x?d("todo.newTodoIn",{p0:x}):d("auto.c274dabfd0fe"),"aria-label":d("auto.184c39d1837f"),disabled:e.creating}),o.createElement("textarea",{ref:j,className:"todo-compose-note",rows:1,value:l,onChange:N=>p(N.target.value),placeholder:d("todo.edit.notes"),"aria-label":d("todo.edit.notes"),disabled:e.creating}),o.createElement("div",{className:"todo-compose-tags"},(m.tags??[]).map(N=>o.createElement("span",{className:"todo-compose-token",key:N},o.createElement("span",null,"#",N),o.createElement("button",{type:"button","aria-label":d("todo.compose.removeTag",{tag:N}),disabled:e.creating,onClick:()=>h(K=>({...K,tags:K.tags?.filter(M=>M!==N)}))},o.createElement(be,null)))),o.createElement("input",{value:c,onChange:N=>{let K=N.target.value;if(!("isComposing"in N.nativeEvent&&N.nativeEvent.isComposing)&&/[\s,]/.test(K)){let M=K.split(/[\s,]+/),w=M.pop()??"";h(y=>({...y,tags:[...new Set([...y.tags??[],...M.map(f=>f.replace(/^#+/,"")).filter(Boolean)])]})),u(w)}else u(K)},onKeyDown:N=>{N.nativeEvent.isComposing||(N.key==="Enter"&&c.trim()&&(N.preventDefault(),h(K=>({...K,tags:[...new Set([...K.tags??[],c.trim().replace(/^#+/,"")].filter(Boolean))]})),u("")),N.key==="Backspace"&&!c&&h(K=>({...K,tags:K.tags?.slice(0,-1)})))},placeholder:d("todo.compose.addTags"),"aria-label":d("todo.edit.tags"),disabled:e.creating})),T&&o.createElement("div",{className:"todo-compose-schedule"},o.createElement(z,{className:"todo-compose-date-field",value:V,onChange:N=>h(K=>({...K,dueDate:N})),placeholder:d("todo.compose.addDate"),ariaLabel:d("todo.field.dueDate"),disabled:e.creating}),o.createElement(q,{className:"todo-compose-time-field",value:m.startTime??"",onChange:N=>h(K=>({...K,startTime:N||void 0})),placeholder:d("todo.compose.time"),ariaLabel:d("todo.field.startTime"),disabled:e.creating})),O&&o.createElement("div",{className:"todo-compose-location"},o.createElement(Qo,{value:m.location,disabled:e.creating,onChange:N=>h(K=>({...K,location:N}))})),(b||!!m.attachments?.length)&&o.createElement("div",{className:"todo-compose-attachments"},(m.attachments??[]).map(N=>o.createElement("span",{className:"todo-compose-token todo-compose-attachment",key:N,title:N},o.createElement(Zt,null),o.createElement("span",null,N.split("/").pop()),o.createElement("button",{type:"button",disabled:e.creating,"aria-label":`${d("todo.removeAttachment")}: ${N}`,onClick:()=>h(K=>({...K,attachments:K.attachments?.filter(M=>M!==N)}))},o.createElement(be,null)))),b&&o.createElement(g.ui.ResourcePicker,{className:"todo-compose-attachment-picker",value:"",kinds:["attachment"],ariaLabel:d("todo.addAttachment"),placeholder:d("todo.addAttachment"),disabled:e.creating,onChange:N=>{N&&(h(K=>({...K,attachments:[...new Set([...K.attachments??[],N])]})),v(!1))}})),o.createElement("div",{className:"todo-compose-controls"},o.createElement("button",{type:"button",className:`todo-compose-chip${V?" has-value":""}`,"aria-pressed":T,disabled:e.creating,"aria-label":d("todo.compose.addDate"),title:d("todo.compose.addDate"),onClick:()=>S(N=>!N)},o.createElement(gt,null),V&&o.createElement("span",null,Ie(V,r,{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},g.ui.language(),n),m.startTime?` ${m.startTime}`:"")),o.createElement("button",{type:"button",className:`todo-compose-chip${m.location?" has-value":""}`,"aria-pressed":O,disabled:e.creating,"aria-label":d("todo.compose.addPlace"),title:m.location?.name??d("todo.compose.addPlace"),onClick:()=>D(N=>!N)},o.createElement(ze,null)),o.createElement("button",{type:"button",className:`todo-compose-chip${m.attachments?.length?" has-value":""}`,"aria-pressed":b,disabled:e.creating,"aria-label":d("todo.addAttachment"),title:d("todo.addAttachment"),onClick:()=>v(N=>!N)},o.createElement(Zt,null),!!m.attachments?.length&&o.createElement("span",null,m.attachments.length)),o.createElement("button",{type:"button",className:`todo-compose-chip todo-compose-priority${m.priority&&m.priority!=="normal"?" has-value":""}`,disabled:e.creating,"aria-label":d("todo.field.priority"),title:d("todo.field.priority"),onClick:async N=>{let K=await g.ui.openMenu(Ze.map(M=>({id:M.id,label:d(M.labelKey),checked:M.id===(m.priority??"normal")})),{anchor:N.currentTarget,align:"start"});K&&h(M=>({...M,priority:K}))}},o.createElement(Xt,null),m.priority&&m.priority!=="normal"&&o.createElement("span",null,d(`todo.priority.${m.priority}`))),o.createElement("button",{type:"button",className:"todo-compose-chip todo-compose-flag",onClick:()=>h(N=>({...N,flagged:!(N.flagged??(t.kind==="smart"&&t.id==="flagged"))})),"aria-label":d("todo.flag"),title:d("todo.flag"),"aria-pressed":m.flagged??(t.kind==="smart"&&t.id==="flagged"),disabled:e.creating},o.createElement(ve,null)),o.createElement("button",{type:"submit",className:"todo-compose-submit",disabled:!a.trim()||e.creating},d("todo.group.add"))),E&&o.createElement("div",{className:"todo-compose-error",role:"alert"},d("todo.error.saveDraft")),o.createElement("button",{type:"button",className:"todo-menu-btn todo-compose-cancel",onClick:L,"aria-label":d("todo.group.cancel"),title:d("todo.group.cancel"),disabled:e.creating},o.createElement(be,null)));return{composing:W,open:C,form:B,fabRef:_}}function dp({groups:e,row:t}){let[r,n,s]=Hl(),a=o.useMemo(()=>e.filter(m=>e.some(h=>h.parent===m.id)).map(m=>m.id),[e]),i=a.length>0&&a.every(m=>r.has(m)),l=o.useRef(null),p=o.useRef(null),[c,u]=o.useState(null);return o.createElement("div",{className:"todo-navigation-groups",onDragOver:m=>{l.current&&p.current&&m.preventDefault()},onDrop:m=>{let h=l.current,b=p.current;l.current=null,p.current=null,u(null),!(!h||!b)&&(m.preventDefault(),ai(h.id,b).catch(()=>{}))}},o.createElement("div",{className:"todo-navigation-groups-head"},o.createElement("span",{className:"todo-navigation-groups-title"},d("todo.view.myLists")),a.length>0&&o.createElement("button",{type:"button",className:"panel-tool-btn todo-groups-fold-all","aria-label":d(i?"todo.view.expandAllGroups":"todo.view.collapseAllGroups"),title:d(i?"todo.view.expandAllGroups":"todo.view.collapseAllGroups"),onClick:()=>s(i?[]:a)},i?o.createElement(Jo,null):o.createElement(Uc,null))),e.filter(m=>!(m.parent&&r.has(m.parent))).map((m,h,b)=>{let v=e.some(D=>D.parent===m.id),T=v&&r.has(m.id),S=(D,E)=>{let k=D.currentTarget.getBoundingClientRect(),z=(Number.isFinite(D.clientX)?D.clientX:E.x)-E.x;return Wl(E.id,m.id,D.clientY<k.top+k.height/2?"before":"after",z>20?1:z<-20?-1:0,T)},O=(D,E)=>{let k=b.filter(W=>W.id!==E&&W.parent!==E),z=D.parent!==null&&!r.has(D.parent);if(D.before!==null&&k.some(W=>W.id===D.before))return{id:D.before,position:"before",nested:z};let q=D.parent===null?k.at(-1):k.filter(W=>W.id===D.parent||W.parent===D.parent).at(-1);return q?{id:q.id,position:"after",nested:z}:null};return o.createElement("div",{key:m.id,className:`todo-group-nav-row${c?.id===m.id?` drop-${c.position}${c.nested?" drop-nested":""}`:""}`,draggable:!0,onDragStart:D=>{l.current={id:m.id,x:Number.isFinite(D.clientX)?D.clientX:0},D.dataTransfer.effectAllowed="move",D.dataTransfer.setData("text/plain",m.id)},onDragOver:D=>{let E=l.current;if(!E)return;let k=S(D,E),z=k?O(k,E.id):null;if(p.current=z?k:null,!z){c&&u(null);return}D.preventDefault(),D.dataTransfer.dropEffect="move",(c?.id!==z.id||c.position!==z.position||c.nested!==z.nested)&&u(z)},onDrop:D=>{let E=l.current,k=E?S(D,E):null;l.current=null,p.current=null,u(null),D.stopPropagation(),!(!E||!k)&&(D.preventDefault(),ai(E.id,k).catch(()=>{}))},onDragEnd:()=>{l.current=null,p.current=null,u(null)}},v&&o.createElement("button",{type:"button",className:"todo-group-toggle","aria-expanded":!T,"aria-label":d(T?"todo.view.expandGroup":"todo.view.collapseGroup",{p0:m.name}),onClick:()=>n(m.id)},T?o.createElement(aa,null):o.createElement(Xo,null)),t(m))}))}function Zr(e){return e==="flagged"?o.createElement(ve,null):e==="priority"?o.createElement(Xt,null):e==="due"?o.createElement(Zo,null):e==="updated"?o.createElement(Oc,null):e==="created"?o.createElement(Mc,null):o.createElement(_c,null)}function Ha({sortField:e,setSortField:t,sortDir:r,setSortDir:n}){let[s,a]=o.useState(e),[i,l]=o.useState(r),p=Object.entries(Vo);return o.createElement("div",{className:"todo-filter-popover-body"},o.createElement("div",{className:"todo-sort-heading"},o.createElement("span",null,d("todo.filters.sort")),o.createElement("div",{className:"todo-sort-directions"},o.createElement("button",{className:`todo-sort-direction${i==="desc"?" active":""}`,type:"button","aria-label":d("auto.01e635f27ec2"),title:d("auto.01e635f27ec2"),"aria-pressed":i==="desc",onClick:()=>{l("desc"),n("desc")}},o.createElement(Yo,null)),o.createElement("button",{className:`todo-sort-direction${i==="asc"?" active":""}`,type:"button","aria-label":d("auto.4fee0a06b6e4"),title:d("auto.4fee0a06b6e4"),"aria-pressed":i==="asc",onClick:()=>{l("asc"),n("asc")}},o.createElement(qo,null)))),o.createElement("div",{className:"todo-sort-options"},p.map(([c,u])=>o.createElement("button",{key:c,type:"button",className:`todo-sort-option${s===c?" active":""}`,"aria-pressed":s===c,onClick:()=>{a(c),t(c)}},Zr(c),o.createElement("span",null,d(u))))))}function lp({todos:e,groups:t,names:r,hasUngrouped:n,selected:s,includeUngrouped:a,onChange:i,onOpenSettings:l}){let[p,c]=o.useState(s),[u,m]=o.useState(a),h=p.length===r.length&&(!n||u),b=[...r.map(O=>p.some(D=>D.toLowerCase()===O.toLowerCase())),...n?[u]:[]],v=(O,D)=>O?` active${b[D-1]?"":" selection-run-start"}${b[D+1]?"":" selection-run-end"}`:"",T=o.useMemo(()=>pa(e),[e]),S=(O,D)=>{c(O),m(D),i(O,D)};return o.createElement("div",{className:"todo-group-filter-popover"},o.createElement("div",{className:"todo-group-filter-head"},o.createElement("button",{type:"button",className:"todo-group-filter-title",onClick:l},d("todo.edit.group")),o.createElement("button",{type:"button",className:"todo-group-filter-all",onClick:()=>S(h?[]:r,h?!1:n)},d(h?"todo.group.deselectAll":"todo.group.selectAll"))),o.createElement("div",{className:"todo-group-filter-list"},r.map((O,D)=>{let E=b[D];return o.createElement("button",{key:O,type:"button",className:`todo-group-filter-row${An(O,t)?" todo-subgroup":""}${v(E,D)}`,"aria-pressed":E,onClick:()=>S(E?p.filter(k=>k.toLowerCase()!==O.toLowerCase()):[...p,O],u)},o.createElement("span",{className:"todo-group-filter-check","aria-hidden":"true"},E?"\u2713":""),o.createElement("span",{className:"todo-tree-dot",style:{background:Te(De(O,t))}}),o.createElement("span",{className:"todo-tree-label"},O),o.createElement("span",{className:"todo-tree-count"},$r(T,O)))}),n&&o.createElement("button",{type:"button",className:`todo-group-filter-row${v(u,r.length)}`,"aria-pressed":u,onClick:()=>S(p,!u)},o.createElement("span",{className:"todo-group-filter-check","aria-hidden":"true"},u?"\u2713":""),o.createElement("span",{className:"todo-tree-dot no-group"}),o.createElement("span",{className:"todo-tree-label"},d("todo.chip.noGroup")),o.createElement("span",{className:"todo-tree-count"},$r(T,null)))))}var cp={scheduled:()=>o.createElement(Zo,null),today:()=>o.createElement(Mr,null),week:()=>o.createElement(ia,null),flagged:()=>o.createElement(ve,null),all:()=>o.createElement(_r,null),completed:()=>o.createElement(Be,null)},sb=()=>{let{activePluginTab:e,dateFormat:t}=ot("activePluginTab","dateFormat"),{selectedDate:r,selectedDateRange:n}=Ea(),s=et(),a=wu(),[i,l]=xa(),[p]=Nt(),[c,u]=ba("todo"),{sortField:m,sortDir:h,compact:b}=c,[v,T]=Ct(),S=lt(),O=ya(),D=du(),E=o.useMemo(()=>Yc(D),[D]),k=e?.pluginId===g.pluginId,z=lr(m,h,"left_sidebar");Co(z.openDetail);let q=se(new Date),W=o.useMemo(()=>Zc(z.todos,q),[z.todos,q]),Q=o.useMemo(()=>pa(z.todos),[z.todos]),F=o.useMemo(()=>Ba(z.ordered,{view:a,showCompleted:p,today:q,statusFilter:v,search:i,selectedDate:r,selectedDateRange:n}),[z.ordered,a,p,v,i,r,n,q]),j=ip({c:z,view:a,today:q,dateFormat:t,pageActive:k}),_=S.map(A=>A.id),x=cr(v,_,p),I=_.filter(A=>Vt(A)),C=A=>A.length===x.length&&A.every(R=>x.includes(R)),L=C(_)?"all":C(I)?"completed":C(_.filter(A=>!Vt(A)))?"todo":null,U={all:o.createElement(_r,null),completed:o.createElement(Be,null),todo:o.createElement(zc,null)},$={all:d("todo.chip.all"),completed:d("todo.view.completed"),todo:d("todo.status.todo")},V=A=>{g.ui.openMenu(["all","completed","todo"].map(R=>({label:$[R],icon:U[R],type:"radio",checked:L===R,onSelect:()=>{It(R!=="todo"),T(R==="completed"&&I.length?I:"all")}})),{anchor:A,align:"end"})},B=A=>{g.ui.openPopover(()=>o.createElement(Ha,{sortField:m,setSortField:R=>u({sortField:R}),sortDir:h,setSortDir:R=>u({sortDir:R})}),{anchor:A,align:"end"},{className:"todo-sort-popover",ariaLabel:d("auto.63e08dc2a4e3")})},N=()=>{g.workspace.patchTimeControl({selectedDate:null,rangeStart:null,rangeEnd:null})},K=(A,R)=>{if(R.shiftKey){let H=rp(a);Hr(np({...H,names:ap(H.names,A)}))}else Hr({kind:"groups",names:[A]})},M=(A,R,H,ee,ie,ce,te,fe,qe)=>{let $e=ma(a,R),rt=R.kind==="groups"&&R.names.length===1&&!R.includeUngrouped&&a.kind==="groups"?a.names.some(Ue=>J(Ue)===J(R.names[0])):$e;return o.createElement("button",{key:ut(R),type:"button",className:`todo-tree-row${ie?" nested":""}${qe?" todo-subgroup":""}${ce?` todo-${ce}-chip`:""}${rt?" active":""}`,"aria-current":$e?"true":void 0,"aria-label":ce?`${A} ${H}`:void 0,title:ce?A:void 0,"aria-pressed":R.kind==="groups"?rt:void 0,style:te?{"--todo-chip-color":Te(te),"--todo-chip-on":fe??_t(te)}:void 0,onClick:Ue=>{Aa(Ue)||R.kind!=="groups"||R.names.length!==1?Hr(R,Aa(Ue)):K(R.names[0],Ue)},onAuxClick:Ue=>{Ue.button===1&&(Ue.preventDefault(),Hr(R,!0))}},ee&&o.createElement("span",{className:"todo-tree-icon"},ee),ie&&o.createElement("span",{className:"todo-tree-dot",style:{background:Te(ie)},"aria-hidden":"true"}),o.createElement("span",{className:"todo-tree-label"},A),o.createElement("span",{className:"todo-tree-count"},H))},y=!!(i||r||n||v!=="all")?d("auto.006b85a57ddf"):d("auto.cec28cbe4204"),f=n?`${_e(n.start,t)} \u2013 ${_e(n.end,t)}`:r?_e(r,t):null,P=d("todo.fab.newTodo");return o.createElement("div",{className:"todo-panel"},o.createElement("header",{className:"panel-header"},o.createElement("span",{className:"panel-title"},d("auto.fdebf6672120")),o.createElement("div",{className:"todo-header-actions"},!k&&o.createElement(o.Fragment,null,o.createElement("button",{className:`todo-menu-btn todo-status-menu-btn${L==="todo"?"":" active"}`,"aria-label":d("todo.filters.title"),"aria-haspopup":"menu",title:L?`${d("todo.filters.title")}: ${$[L]}`:d("todo.filters.title"),type:"button",onClick:A=>V(A.currentTarget)},L?U[L]:o.createElement(Wc,null)),o.createElement("button",{className:"todo-menu-btn todo-density-menu-btn","aria-label":d("auto.e3719eae891e"),"aria-pressed":b,title:b?d("auto.e3719eae891e"):d("auto.d2f76731e1e1"),type:"button",onClick:()=>u({compact:!b})},b?o.createElement(Wn,null):o.createElement(qn,null)),o.createElement("button",{className:"todo-menu-btn todo-sort-menu-btn","aria-label":d("auto.63e08dc2a4e3"),title:`${h==="asc"?d("auto.4fee0a06b6e4"):d("auto.01e635f27ec2")} \xB7 ${d(Vo[m])}`,type:"button",onClick:A=>B(A.currentTarget)},h==="asc"?o.createElement(qo,null):o.createElement(Yo,null),Zr(m))),o.createElement("button",{className:"plugin-open-page",type:"button","aria-label":d("auto.25097a85052b"),title:d("auto.25097a85052b"),onClick:A=>Aa(A)?nr(a,!0):g.workspace.openMainTab(),onAuxClick:A=>{A.button===1&&(A.preventDefault(),nr(a,!0))}}))),o.createElement("div",{className:"search-field-row"},o.createElement("div",{className:"todo-tree-search search-field"},o.createElement(kt,{className:"search-field-icon"}),o.createElement("input",{className:"search-field-input",value:i,onChange:A=>l(A.target.value),onKeyDown:A=>{A.key==="Escape"&&l("")},placeholder:d("auto.7be377261c61"),"aria-label":d("auto.e0345e9d3092")}),i&&o.createElement("button",{className:"search-field-action",onClick:()=>l(""),"aria-label":d("auto.67300d0fed7c"),type:"button"},o.createElement(be,null)))),k?o.createElement("div",{className:"todo-tree todo-active-navigation"},j.form,o.createElement("nav",{className:"todo-smart-grid","aria-label":d("auto.fdebf6672120")},E.map(A=>M(d(A.labelKey),{kind:"smart",id:A.id},W[A.id],cp[A.id](),void 0,"smart",A.color,Fr(A,_t)))),o.createElement(dp,{groups:s,row:A=>M(A.name,{kind:"groups",names:[A.name]},$r(Q,A.name),void 0,De(A.name,s),void 0,void 0,void 0,A.parent!==void 0)})):o.createElement(o.Fragment,null,!i&&o.createElement("div",{className:"todo-tree"},o.createElement("nav",{className:"todo-smart-strip","aria-label":d("auto.fdebf6672120")},f?o.createElement("button",{type:"button",className:"todo-tree-row todo-smart-chip todo-calendar-selection-chip active",title:d("auto.f93fb4b1ab19"),onClick:N},o.createElement("span",{className:"todo-tree-icon"},o.createElement(Mr,null)),o.createElement("span",{className:"todo-tree-label"},f),o.createElement("span",{className:"todo-chip-clear","aria-hidden":"true"},o.createElement(be,null))):E.map(A=>M(d(A.labelKey),{kind:"smart",id:A.id},W[A.id],cp[A.id](),void 0,"smart",A.color,Fr(A,_t))))),o.createElement("div",{className:"todo-list"},j.form,z.loading?o.createElement("div",{className:"right-sidebar-empty"},o.createElement("p",null,d("auto.b5868978587a"))):F.length?o.createElement(Va,{todos:F,groups:s,compact:b,controller:z,mode:O,weekStart:g.getState().weekStart,timeline:a.kind==="smart"&&a.id==="completed"}):o.createElement("div",{className:"right-sidebar-empty"},o.createElement("p",null,y)))),!j.composing&&o.createElement("button",{ref:j.fabRef,className:"todo-fab",type:"button","aria-label":P,title:P,disabled:z.creating,onClick:j.open},o.createElement(ct,null)),o.createElement(dr,{c:z}))},up=()=>o.createElement(sb,null);function Wa(){return g.workspace.openOwnSettings("groups"),Promise.resolve()}function ib({showCompleted:e,setShowCompleted:t,filter:r,setFilter:n}){let s=lt(),[a,i]=o.useState(e),[l,p]=o.useState(r),c=s.map(b=>b.id),u=l==="all"?c:l,m=b=>{i(b),t(b)},h=b=>{let v=u.includes(b)?u.filter(S=>S!==b):c.filter(S=>u.includes(S)||S===b);if(!v.length)return;let T=v.length===c.length?"all":v;p(T),n(T)};return o.createElement("div",{className:"todo-filter-popover-body"},o.createElement("div",{className:"todo-completed-row"},o.createElement("span",null,d("todo.filters.completed")),o.createElement("div",{className:"todo-completed-choices"},o.createElement("button",{type:"button",className:`todo-completed-choice${a?"":" active"}`,onClick:()=>m(!1)},d("todo.completed.hide")),o.createElement("button",{type:"button",className:`todo-completed-choice${a?" active":""}`,onClick:()=>m(!0)},d("todo.completed.showAll")))),o.createElement("div",{className:"todo-status-filter-menu local"},s.map(b=>o.createElement("button",{key:b.id,type:"button",className:"todo-status-filter-option","aria-pressed":u.includes(b.id),onClick:()=>h(b.id)},o.createElement("span",{className:"todo-status-filter-check"},u.includes(b.id)?"\u2713":""),o.createElement("span",{className:"todo-status-filter-glyph"},o.createElement(we,{status:b.id==="open"?null:b.id,dotCls:b.cls})),o.createElement("span",null,b.label)))))}var pp=()=>{let{activePath:e,weekStart:t}=ot("activePath","weekStart"),r=eo(e)??"",n=et(),s=ya(),[a,i]=ba("attachment"),{showCompleted:l,statusFilter:p,compact:c,sortField:u,sortDir:m,groupNames:h,includeUngrouped:b}=a,v=F=>i({showCompleted:F}),T=F=>i({statusFilter:F}),S=F=>i({sortField:F}),O=F=>i({sortDir:F}),D=lr(u,m,"right_sidebar");Co(D.openDetail);let E=o.useMemo(()=>Ae(n),[n]),k=o.useMemo(()=>D.todos.some(F=>!F.group),[D.todos]),z=o.useMemo(()=>D.ordered.filter(F=>!(eo(F.filePath)===r||(F.attachments??[]).some(_=>eo(_)===r))||!l&&F.completed||(h.length||b)&&(!F.group&&!b||F.group&&!h.some(_=>vt(_).has(J(F.group??""))))?!1:Pn(F,p)),[D.ordered,r,l,p,h,b]),q=F=>{g.ui.openPopover(({close:j})=>o.createElement(lp,{todos:D.todos,groups:n,names:E,hasUngrouped:k,selected:h,includeUngrouped:b,onChange:(_,x)=>i({groupNames:_,includeUngrouped:x}),onOpenSettings:()=>{j(),Wa()}}),{anchor:F,align:"end"},{className:"todo-groups-popover",ariaLabel:d("todo.view.groups")})},W=F=>{g.ui.openPopover(()=>o.createElement(ib,{showCompleted:l,setShowCompleted:v,filter:p,setFilter:T}),{anchor:F,align:"end"},{className:"todo-filter-popover",ariaLabel:d("todo.filters.statusAndCompleted")})},Q=F=>{g.ui.openPopover(()=>o.createElement(Ha,{sortField:u,setSortField:S,sortDir:m,setSortDir:O}),{anchor:F,align:"end"},{className:"todo-sort-popover",ariaLabel:d("auto.63e08dc2a4e3")})};return o.createElement("div",{className:"todo-panel note-tasks-panel"},o.createElement("header",{className:"panel-header"},o.createElement("span",{className:"panel-title"},d("todo.attachmentTasks.title")),o.createElement("div",{className:"todo-header-actions"},o.createElement("button",{className:`todo-menu-btn todo-groups-menu-btn${h.length||b?" active":""}`,type:"button","aria-label":d("todo.view.groups"),title:d("todo.view.groups"),onClick:F=>q(F.currentTarget)},o.createElement(Jn,null)),o.createElement("button",{className:`todo-menu-btn todo-status-menu-btn${l||p!=="all"?" active":""}`,type:"button","aria-label":d("todo.filters.statusAndCompleted"),title:d("todo.filters.statusAndCompleted"),onClick:F=>W(F.currentTarget)},o.createElement(Be,null)),o.createElement("button",{className:"todo-menu-btn todo-density-menu-btn",type:"button","aria-pressed":c,"aria-label":d("auto.e3719eae891e"),onClick:()=>i({compact:!c})},c?o.createElement(Wn,null):o.createElement(qn,null)),o.createElement("button",{className:"todo-menu-btn todo-sort-menu-btn",type:"button","aria-label":d("auto.63e08dc2a4e3"),title:`${m==="asc"?d("auto.4fee0a06b6e4"):d("auto.01e635f27ec2")} \xB7 ${d(Vo[u])}`,onClick:F=>Q(F.currentTarget)},m==="asc"?o.createElement(qo,null):o.createElement(Yo,null),Zr(u)))),o.createElement("div",{className:"todo-list"},D.loading?o.createElement("div",{className:"right-sidebar-empty"},o.createElement("p",null,d("auto.b5868978587a"))):r?z.length?o.createElement(Va,{todos:z,groups:n,compact:c,controller:D,mode:s,weekStart:t}):o.createElement("div",{className:"right-sidebar-empty"},o.createElement("p",null,d("todo.attachmentTasks.none"))):o.createElement("div",{className:"right-sidebar-empty"},o.createElement("p",null,d("todo.attachmentTasks.noFile")))),o.createElement(dr,{c:D}))};var mp=[{id:"note",labelKey:"todo.table.note"},{id:"group",labelKey:"todo.table.group"},{id:"priority",labelKey:"todo.table.priority"},{id:"due",labelKey:"todo.table.due"},{id:"flagged",labelKey:"todo.flagged"},{id:"location",labelKey:"todo.table.location"},{id:"tags",labelKey:"todo.table.tags"}],db=["title","due","priority","group","note"],qa=[10,20,30,40,50,100,200,500],Ot=Ze.map(e=>e.id).reverse(),ji=mp.map(e=>e.id),ko={note:200,group:132,priority:104,due:156,flagged:92,location:140,tags:140};function xo(e,t,r){let n=e.ownerDocument.createElement("span");n.className=t,n.style.cssText="position:absolute;visibility:hidden;left:-9999px;top:0;max-width:none;margin:0",n.innerHTML=r,e.appendChild(n);let s=n.getBoundingClientRect().width;return n.remove(),Math.ceil(s)}var To=e=>e.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function fp(e){let[t,r]=o.useState({due:ko.due,priority:ko.priority,flagged:ko.flagged,mins:{...Jr}}),n=g.getState().dateFormat,s=g.ui.language();return o.useLayoutEffect(()=>{let a=e.current;if(!a)return;let i=se(new Date),l={today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},p=[l.today,l.tomorrow,l.yesterday,...Array.from({length:12},(T,S)=>Ie(`2030-${String(S+1).padStart(2,"0")}-28`,i,l,s,n))],c=Math.max(...p.map(T=>xo(a,"todo-table-cell-btn is-overdue",`<span>${To(T)}</span><span class="todo-table-time">23:59</span>`)),xo(a,"todo-table-sort active",`<span>${To(d("todo.table.due"))}</span><svg width="12" height="12"></svg>`)),u=Math.max(...Ot.map(T=>xo(a,"todo-table-cell-btn",`<svg width="14" height="14"></svg><span>${To(Me(T))}</span>`)),xo(a,"todo-table-sort active",`<span>${To(d("todo.table.priority"))}</span><svg width="12" height="12"></svg>`)),m=xo(a,"todo-table-sort active",`<span>${To(d("todo.flagged"))}</span><svg width="12" height="12"></svg>`),h=T=>xo(a,"todo-table-sort active",`<span>${To(d(T))}</span><svg width="12" height="12"></svg>`)+16,b=Object.fromEntries(Ja.map(T=>[T,Math.max(Jr[T],h(T==="title"?"todo.table.title":Ya[T]))])),v={due:Math.max(c+10,96),priority:Math.max(u+10,72),flagged:Math.max(m+10,48),mins:b};r(T=>JSON.stringify(T)===JSON.stringify(v)?T:v)},[e,n,s]),t}var lb=360;function gp(e,t){let[r,n]=o.useState(ko.tags),s=o.useMemo(()=>[...new Set(t.map(i=>(i.tags??[]).join(`
`)).filter(Boolean))],[t]),a=s.join("\0");return o.useLayoutEffect(()=>{let i=e.current;if(!i)return;let l=Math.max(0,...s.map(p=>xo(i,"",p.split(`
`).map(c=>`<span class="todo-table-tag">#${To(c)}</span>`).join(""))));n(Math.min(lb,Math.max(ko.tags,l+12)))},[e,a]),r}var hp=240,bp=82,Ya=Object.fromEntries(mp.map(e=>[e.id,e.labelKey]));function cb(e){if(!Array.isArray(e))return db;let t=[...new Set(e)].filter(r=>r==="title"||ji.includes(r));return t.includes("title")?t:["title",...t]}function ub(e){return Array.isArray(e)?Ot.filter(t=>e.includes(t)):[]}function yp(e){return qa.includes(e)?e:qa[0]}function Qr(e,t){let[r,n]=o.useState(()=>t(g.settings.get()[e]));o.useEffect(()=>g.settings.subscribe(()=>{let a=t(g.settings.get()[e]);n(i=>JSON.stringify(i)===JSON.stringify(a)?i:a)}),[e,t]);let s=o.useCallback(a=>{n(a),g.settings.set(e,a)},[e]);return[r,s]}var Xa=()=>Qr("pageColumns",cb),Za=e=>e==="title"?"todo.table.title":Ya[e],en=()=>Qr("pagePriorityFilter",ub),Ja=["title","note","group","location","tags"],Jr={title:180,note:120,group:104,location:104,tags:96},Vi=900;function wp(e){let t=e&&typeof e=="object"?e:{},r={};for(let n of Ja){let s=t[n];typeof s=="number"&&Number.isFinite(s)&&(r[n]=Math.round(Math.min(Vi,Math.max(Jr[n],s))))}return r}function pb({label:e,active:t,icon:r,onOpen:n}){return o.createElement("button",{type:"button",className:`todo-page-appbar-btn${t?" active":""}`,"aria-label":e,title:e,onClick:s=>n(s.currentTarget)},r)}function vp(){let[e]=Ct(),[t]=Nt(),n=lt().map(l=>l.id),s=cr(e,n,t),a=e!=="all"&&s.length!==n.length,i=d("todo.filters.statuses");return o.createElement("button",{type:"button",className:`todo-table-status-filter${a?" active":""}`,"aria-label":i,title:i,onClick:l=>{g.ui.openPopover(()=>o.createElement(sp,null),{anchor:l.currentTarget,align:"start",gap:4},{className:"todo-status-filter-popover",ariaLabel:i})}},o.createElement(Be,null))}function mb(){let[e,t]=en();return o.createElement("div",{className:"todo-status-filter-menu"},Ot.map(r=>{let n=e.includes(r);return o.createElement("button",{type:"button",className:"todo-status-filter-option","aria-pressed":n,key:r,onClick:()=>t(n?e.filter(s=>s!==r):Ot.filter(s=>e.includes(s)||s===r))},o.createElement("span",{className:"todo-status-filter-check","aria-hidden":"true"},n?"\u2713":""),o.createElement("span",{className:"todo-status-filter-glyph"},o.createElement(Je,{priority:r})),o.createElement("span",null,Me(r)))}))}function xp(){let[e]=en();return o.createElement(pb,{label:d("todo.table.priority"),active:e.length>0,icon:o.createElement(Xt,null),onOpen:t=>{g.ui.openPopover(()=>o.createElement(mb,null),{anchor:t,align:"start",gap:4},{className:"todo-status-filter-popover todo-compact-popover",ariaLabel:d("todo.table.priority"),width:168})}})}function fb(){let[e,t]=Xa(),r=[...e,...ji.filter(p=>!e.includes(p))],[n,s]=o.useState(null),[a,i]=o.useState(null),l=(p,c,u)=>{if(p===c)return;let m=r.filter(h=>h!==p);m.splice(m.indexOf(c)+(u?1:0),0,p),t(m.filter(h=>e.includes(h)))};return o.createElement("div",{className:"todo-status-filter-menu todo-column-menu",onDragEnd:()=>{s(null),i(null)}},o.createElement("div",{className:"todo-table-menu-label"},d("todo.table.toggleColumns")),o.createElement("div",{className:"todo-filter-divider"}),r.map((p,c)=>{let u=e.includes(p),m=p==="title",h=d(Za(p));return o.createElement("div",{key:p,className:`todo-column-option${m?" is-locked":""}${n===p?" is-dragging":""}${a?.id===p?a.after?" drop-after":" drop-before":""}`,onDragOver:b=>{if(!n)return;b.preventDefault();let v=b.currentTarget.getBoundingClientRect();i({id:p,after:b.clientY>v.top+v.height/2})},onDrop:b=>{b.preventDefault(),n&&a&&l(n,a.id,a.after),s(null),i(null)}},o.createElement("span",{className:"todo-column-grip",draggable:!0,role:"button",tabIndex:0,"aria-label":d("todo.table.reorderColumn",{p0:h}),title:d("todo.table.reorderColumn",{p0:h}),onDragStart:b=>{b.dataTransfer.effectAllowed="move",b.dataTransfer.setData("text/plain",p);let v=b.currentTarget.parentElement;v&&b.dataTransfer.setDragImage(v,12,v.offsetHeight/2),s(p)},onKeyDown:b=>{if(!b.altKey||b.key!=="ArrowUp"&&b.key!=="ArrowDown")return;b.preventDefault();let v=r[c+(b.key==="ArrowUp"?-1:1)];v&&l(p,v,b.key==="ArrowDown")}},o.createElement(qt,null)),o.createElement("button",{type:"button",className:"todo-column-toggle","aria-pressed":u,disabled:m,onClick:()=>t(r.filter(b=>b===p?!u:e.includes(b)))},o.createElement("span",{className:"todo-status-filter-check","aria-hidden":"true"},u?"\u2713":""),o.createElement("span",null,h)))}))}function Tp(){return o.createElement("button",{type:"button",className:"todo-page-appbar-btn","aria-label":d("todo.table.toggleColumns"),title:d("todo.table.toggleColumns"),onClick:e=>{g.ui.openPopover(()=>o.createElement(fb,null),{anchor:e.currentTarget,align:"end",gap:4},{className:"todo-status-filter-popover todo-compact-popover",ariaLabel:d("todo.table.toggleColumns"),width:196})}},o.createElement(Hc,null))}function Bi({field:e,label:t,className:r,sort:n,onSort:s,width:a,resize:i,thProps:l}){let p=n.field===e,c=p?n.dir==="asc"?ra:na:Jo;return o.createElement("th",{...l,className:r,style:a===void 0?void 0:{width:a},"aria-sort":p?n.dir==="asc"?"ascending":"descending":"none"},o.createElement("button",{type:"button",className:`todo-table-sort${p?" active":""}`,"aria-label":t,title:t,onClick:()=>s(p?n.dir==="asc"?{field:e,dir:"desc"}:{field:"auto",dir:"asc"}:{field:e,dir:"asc"})},o.createElement("span",null,t),o.createElement(c,null)),i)}function kp({id:e,label:t,min:r,onDrag:n,onCommit:s,onReset:a}){let i=o.useRef(null),l=p=>Math.round(Math.min(Vi,Math.max(r,p)));return o.createElement("span",{className:"todo-col-resize",role:"separator","aria-orientation":"vertical","aria-label":d("todo.table.resizeColumn",{p0:t}),title:d("todo.table.resizeColumn",{p0:t}),onClick:p=>p.stopPropagation(),onDoubleClick:p=>{p.stopPropagation(),a(e)},onPointerDown:p=>{if(p.button!==0)return;p.preventDefault(),p.stopPropagation();let c=p.currentTarget.parentElement,u=c?c.getBoundingClientRect().width:Jr[e];i.current={startX:p.clientX,startWidth:u,width:u},p.currentTarget.setPointerCapture?.(p.pointerId),p.currentTarget.classList.add("is-dragging")},onPointerMove:p=>{if(!i.current)return;let c=l(i.current.startWidth+p.clientX-i.current.startX);i.current.width=c,n(e,c)},onPointerUp:p=>{i.current&&(p.currentTarget.classList.remove("is-dragging"),p.currentTarget.releasePointerCapture?.(p.pointerId),s(e,i.current.width),i.current=null)},onPointerCancel:p=>{p.currentTarget.classList.remove("is-dragging"),i.current=null}})}var Sp='input, button, a, textarea, [contenteditable="true"]',Ep=$i(function({todo:t,groups:r,columns:n,actions:s,pending:a,env:i,selected:l,current:p,onPick:c,onSelect:u,onMove:m,onClear:h}){let b=o.useRef(null);o.useEffect(()=>b.current?un(t.id,b.current):void 0,[t.id]);let v=Ui(t.title),T=sr(t.note),{check:S}=Ki(t,a,s.patchTodo),O=ke(t),D=M=>s.patchTodo(t.id,M),E=i.today,k=i.dateFormat,z=t.dueDate?Ie(t.dueDate,E,{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},i.language,k):"",q=!!t.dueDate&&!t.completed&&zt(t)<E,W=o.useRef(p);W.current=p;let[Q,F]=o.useState(!1),j=o.useRef(null);o.useEffect(()=>()=>{j.current&&clearTimeout(j.current)},[]);let[_,x]=o.useState(t.title),I=()=>{let M=_.trim();F(!1),M&&M!==t.title&&D({title:M})},[C,L]=o.useState(null),U=(M,w)=>{L(M),w.catch(()=>{}).finally(()=>L(y=>y===M?null:y))},$=(M,w,y,f,P=260)=>{U(M,g.ui.openPopover(f,{anchor:w,align:"start",gap:4},{className:"todo-cell-popover",ariaLabel:y,width:P}))},V=(M,w,y)=>C===M?o.createElement("span",{className:"todo-table-placeholder"},w,o.createElement("span",null,y)):null,B=M=>`todo-table-${M}${C===M?" is-editing":""}`,N=M=>{let w=t.note,y=()=>{w!==t.note&&D({note:w})};L("note"),g.ui.openPopover(({close:f})=>o.createElement(Pa,{initial:t.note,onInput:P=>{w=P},onDone:()=>{y(),f()}}),{anchor:M,align:"start",gap:4},{className:"todo-cell-popover",ariaLabel:d("todo.edit.notes"),width:360,beforeDismiss:()=>(y(),!0)}).catch(()=>{}).finally(()=>L(f=>f==="note"?null:f))},K=M=>{switch(M){case"note":return o.createElement("td",{className:B("note"),title:T||void 0},o.createElement("button",{type:"button",className:"todo-table-edit-btn",disabled:a,"aria-label":d("todo.table.editCell",{p0:d("todo.table.note")}),onClick:w=>N(w.currentTarget)},T?o.createElement("span",{className:"todo-table-note-text"},T):V("note",null,d("todo.table.note"))));case"group":return o.createElement("td",{className:B("group")},o.createElement("button",{type:"button",className:"todo-table-edit-btn",disabled:a,"aria-label":d("todo.table.editCell",{p0:d("todo.table.group")}),onClick:w=>U("group",g.ui.openMenu([{label:d("todo.chip.noGroup"),type:"radio",checked:!t.group,onSelect:()=>D({group:void 0})},...Lt(Ae(r),r,y=>({label:y,type:"radio",checked:t.group===y,color:De(y,r),onSelect:()=>D({group:y})}))],{anchor:w.currentTarget,align:"start"}))},t.group?o.createElement(ar,{name:t.group,groups:r}):V("group",null,d("todo.table.group"))));case"priority":return o.createElement("td",{className:B("priority")},o.createElement("button",{type:"button",className:`todo-table-cell-btn${t.priority==="normal"?" muted":""}`,disabled:a,title:d("todo.table.priority"),onClick:w=>U("priority",g.ui.openMenu(Ot.map(y=>({label:Me(y),icon:o.createElement(Je,{priority:y}),type:"radio",checked:t.priority===y,onSelect:()=>D({priority:y})})),{anchor:w.currentTarget}))},o.createElement(Je,{priority:t.priority}),o.createElement("span",null,Me(t.priority))));case"due":return o.createElement("td",{className:B("due")},o.createElement("button",{type:"button",className:`todo-table-cell-btn todo-table-due-text${q?" is-overdue":""}`,disabled:a,"aria-label":d("todo.table.editCell",{p0:d("todo.table.due")}),title:t.dueDate?_e(t.dueDate,k):d("todo.field.dueDate"),onClick:w=>$("due",w.currentTarget,d("todo.field.dueDate"),()=>o.createElement(Ra,{todo:t,onPatch:y=>{D(y)}}),272)},o.createElement("span",null,z),t.startTime&&o.createElement("span",{className:"todo-table-time"},t.startTime),Re(t)&&o.createElement("span",{className:"todo-table-time"},"\u2192 ",Ie(Re(t),E,{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},i.language,k),t.endTime?` ${t.endTime}`:"")));case"flagged":return o.createElement("td",{className:B("flagged")},o.createElement("button",{type:"button",className:`todo-table-flag-btn${t.flagged?" on":""}`,"aria-pressed":!!t.flagged,disabled:a,"aria-label":d("todo.flag"),title:d(t.flagged?"todo.flagged":"todo.flag"),onClick:()=>D({flagged:!t.flagged})},o.createElement(ve,null)));case"location":return o.createElement("td",{className:B("location")},o.createElement("button",{type:"button",className:"todo-table-cell-btn todo-table-edit-btn",disabled:a,"aria-label":d("todo.table.editCell",{p0:d("todo.table.location")}),title:t.location?.name??d("todo.field.location"),onClick:w=>$("location",w.currentTarget,d("todo.field.location"),()=>o.createElement(Oa,{todo:t,onPatch:y=>{D(y)}}),300)},t.location?o.createElement(o.Fragment,null,o.createElement(ze,null),o.createElement("span",null,t.location.name)):V("location",o.createElement(ze,null),d("todo.field.location"))));case"tags":return o.createElement("td",{className:B("tags"),title:t.tags?.map(w=>`#${w}`).join(" ")||void 0},o.createElement("button",{type:"button",className:"todo-table-edit-btn",disabled:a,"aria-label":d("todo.table.editCell",{p0:d("todo.table.tags")}),onClick:w=>$("tags",w.currentTarget,d("todo.edit.tags"),()=>o.createElement(La,{todo:t,onPatch:y=>{D(y)}}),280)},t.tags?.length?t.tags.map(w=>o.createElement("span",{key:w,className:"todo-table-tag"},"#",w)):V("tags",null,d("todo.table.tags"))))}};return o.createElement("tr",{ref:b,className:`todo-table-row${t.completed?" completed":""}${l?" selected":""}${C||Q?" is-editing":""}`,"data-todo-id":t.id,"data-status":O,"aria-selected":l,tabIndex:0,onContextMenu:M=>_a(M,{todo:t,groupNames:Ae(r),setOpenId:s.setMenuId,onEdit:()=>s.openDetail(t.id),onPatch:D,onRequestDelete:()=>Ht(t,s.removeTodo),disabled:a}),onKeyDown:M=>{M.target===M.currentTarget&&(M.key==="ArrowDown"||M.key==="ArrowUp"?(M.preventDefault(),m(t.id,M.key==="ArrowDown"?1:-1)):M.key==="Enter"?(M.preventDefault(),s.openDetail(t.id)):M.key===" "?(M.preventDefault(),c(t.id,!1)):M.key==="Escape"&&(h(),M.currentTarget.blur()))},onClickCapture:M=>{p||g.ui.hasModKey(M)||M.shiftKey||M.target.closest(".todo-table-select, .todo-table-flag-btn")||(M.stopPropagation(),u(t.id),M.currentTarget.focus({preventScroll:!0}))},onClick:M=>{M.target.closest(Sp)||(g.ui.hasModKey(M)||M.shiftKey)&&c(t.id,M.shiftKey)},onDoubleClick:M=>{let w=!!M.target.closest(".todo-table-title-btn");w&&j.current&&(clearTimeout(j.current),j.current=null),!(!w&&M.target.closest(Sp)||g.ui.hasModKey(M)||M.shiftKey)&&s.openDetail(t.id)}},o.createElement("td",{className:"todo-table-select"},S),n.map(M=>o.createElement(o.Fragment,{key:M},M==="title"?o.createElement("td",{className:"todo-table-title"},Q?o.createElement("input",{className:"todo-table-new-input todo-table-title-input",value:_,autoFocus:!0,"aria-label":d("todo.table.title"),onChange:w=>x(w.target.value),onBlur:I,onKeyDown:w=>{w.nativeEvent.isComposing||(w.key==="Enter"?(w.preventDefault(),I()):w.key==="Escape"&&(w.preventDefault(),x(t.title),F(!1)))}}):o.createElement("button",{type:"button",className:"todo-table-edit-btn todo-table-title-btn",disabled:a,"aria-label":d("todo.table.editTitle",{p0:t.title}),onClick:w=>{if(g.ui.hasModKey(w)||w.shiftKey){c(t.id,w.shiftKey);return}w.detail>1||(j.current&&clearTimeout(j.current),j.current=setTimeout(()=>{j.current=null,W.current&&(x(t.title),F(!0))},220))}},v?o.createElement("span",{className:"todo-table-title-text",dangerouslySetInnerHTML:{__html:v}}):o.createElement("span",{className:"todo-table-title-text"},t.title))):K(M))),o.createElement("td",{className:"todo-table-actions"}))});function gb(e){return e.split(/\r?\n/).map(t=>t.trim().replace(/^(?:[-*+•]|\d+[.)])\s+/,"").replace(/^\[[ xX]?\]\s*/,"").trim()).filter(Boolean)}function Ap({order:e,groups:t,c:r,newTaskPatch:n,active:s,onActivate:a,onRemove:i}){let[l,p]=o.useState(""),[c,u]=o.useState({}),m=o.useRef(null),h=o.useRef(null),b=o.useRef(!1);o.useEffect(()=>{let _=()=>{let I=m.current;I&&(!I.ownerDocument.hasFocus()&&!/jsdom/i.test(navigator.userAgent)&&I.ownerDocument.defaultView?.focus(),I.focus())};_();let x=window.setTimeout(_,60);return()=>window.clearTimeout(x)},[]);let v=o.useRef({draft:l,draftFields:c,create:r.create,newTaskPatch:n});v.current={draft:l,draftFields:c,create:r.create,newTaskPatch:n};let T=o.useRef(!1),S=o.useRef(!1),O=async(_,x)=>{let{draftFields:I,create:C,newTaskPatch:L}=v.current,U=se(new Date);for(let $ of _){let V=Fn($,U);if(!V.title)continue;let B=V.dueDate||I.dueDate;await C(V.title,void 0,{background:x,patch:{...L?.(),priority:V.priority!=="normal"?V.priority:I.priority??V.priority,...B?{dueDate:B}:{},...I.group?{group:I.group}:{},...I.flagged?{flagged:!0}:{},...I.note?.trim()?{note:I.note}:{},...I.location?{location:I.location}:{},...I.tags?.length?{tags:I.tags}:{},...I.status?Ee(I.status):{}}})}},D=async _=>{T.current=!0;try{await O(_,!1)}finally{T.current=!1}p(""),m.current?.focus()},E=()=>{S.current=!0,i()},k=()=>{if(S.current||T.current)return;S.current=!0;let _=v.current.draft;_.trim()&&O([_],!0),i()};o.useEffect(()=>()=>{S.current||T.current||!v.current.draft.trim()||(S.current=!0,O([v.current.draft],!0))},[]);let z=()=>{window.setTimeout(()=>{let _=h.current?.ownerDocument;b.current||!_||!_.hasFocus()||h.current?.contains(_.activeElement)||k()},0)};o.useEffect(()=>{let _=I=>{b.current||h.current?.contains(I.target)||k()},x=h.current?.ownerDocument;return x?.addEventListener("pointerdown",_,!0),()=>x?.removeEventListener("pointerdown",_,!0)});let q=o.useRef(s);o.useEffect(()=>{q.current&&!s&&k(),q.current=s});let W=_=>{b.current=!0,_.catch(()=>{}).finally(()=>{b.current=!1,m.current?.focus()})},Q=_=>{switch(_){case"due":{let x=c.dueDate,I=x?Ie(x,se(new Date),{today:d("todo.due.today"),tomorrow:d("todo.due.tomorrow"),yesterday:d("todo.due.yesterday")},g.ui.language(),g.getState().dateFormat):"";return o.createElement("td",{key:_,className:"todo-table-due"},o.createElement("button",{type:"button",className:"todo-table-cell-btn todo-table-due-text",disabled:r.creating,"aria-label":d("todo.table.editCell",{p0:d("todo.table.due")}),onClick:C=>W(g.ui.pickDateTime({mode:"date",value:x??"",ariaLabel:d("todo.field.dueDate")},{anchor:C.currentTarget,align:"start",gap:4}).then(L=>{L!==null&&u(U=>({...U,dueDate:L||void 0}))}))},I?o.createElement("span",null,I):o.createElement("span",{className:"todo-table-new-hint"},d("todo.table.due"))))}case"priority":{let x=c.priority??"normal";return o.createElement("td",{key:_,className:"todo-table-priority"},o.createElement("button",{type:"button",className:`todo-table-cell-btn${x==="normal"?" muted":""}`,disabled:r.creating,title:d("todo.table.priority"),onClick:I=>W(g.ui.openMenu(Ot.map(C=>({label:Me(C),icon:o.createElement(Je,{priority:C}),type:"radio",checked:x===C,onSelect:()=>u(L=>({...L,priority:C}))})),{anchor:I.currentTarget}))},o.createElement(Je,{priority:x}),o.createElement("span",null,Me(x))))}case"group":return o.createElement("td",{key:_,className:"todo-table-group"},o.createElement("button",{type:"button",className:"todo-table-edit-btn",disabled:r.creating,"aria-label":d("todo.table.editCell",{p0:d("todo.table.group")}),onClick:x=>W(g.ui.openMenu([{label:d("todo.chip.noGroup"),type:"radio",checked:!c.group,onSelect:()=>u(I=>({...I,group:void 0}))},...Lt(Ae(t),t,I=>({label:I,type:"radio",checked:c.group===I,color:De(I,t),onSelect:()=>u(C=>({...C,group:I}))}))],{anchor:x.currentTarget,align:"start"}))},c.group?o.createElement(ar,{name:c.group,groups:t}):o.createElement("span",{className:"todo-table-new-hint"},d("todo.table.group"))));case"flagged":return o.createElement("td",{key:_,className:"todo-table-flagged"},o.createElement("button",{type:"button",className:`todo-table-flag-btn${c.flagged?" on":""}`,"aria-pressed":!!c.flagged,disabled:r.creating,"aria-label":d("todo.flag"),onClick:()=>u(x=>({...x,flagged:!x.flagged||void 0}))},o.createElement(ve,null)));case"note":return o.createElement("td",{key:_,className:"todo-table-note",title:c.note||void 0},o.createElement("button",{type:"button",className:"todo-table-edit-btn",disabled:r.creating,"aria-label":d("todo.table.editCell",{p0:d("todo.table.note")}),onClick:x=>{let I=c.note??"",C=()=>u(L=>({...L,note:I||void 0}));W(g.ui.openPopover(({close:L})=>o.createElement(Pa,{initial:c.note??"",onInput:U=>{I=U},onDone:()=>{C(),L()}}),{anchor:x.currentTarget,align:"start",gap:4},{className:"todo-cell-popover",ariaLabel:d("todo.edit.notes"),width:360,beforeDismiss:()=>(C(),!0)}))}},c.note?o.createElement("span",{className:"todo-table-note-text"},sr(c.note)):o.createElement("span",{className:"todo-table-new-hint"},d("todo.table.note"))));case"location":return o.createElement("td",{key:_,className:"todo-table-location"},o.createElement("button",{type:"button",className:"todo-table-cell-btn todo-table-edit-btn",disabled:r.creating,"aria-label":d("todo.table.editCell",{p0:d("todo.table.location")}),onClick:x=>W(g.ui.openPopover(()=>o.createElement(Oa,{todo:{location:c.location},onPatch:I=>u(C=>({...C,location:I.location}))}),{anchor:x.currentTarget,align:"start",gap:4},{className:"todo-cell-popover",ariaLabel:d("todo.field.location"),width:300}))},c.location?o.createElement(o.Fragment,null,o.createElement(ze,null),o.createElement("span",null,c.location.name)):o.createElement("span",{className:"todo-table-new-hint"},d("todo.field.location"))));case"tags":return o.createElement("td",{key:_,className:"todo-table-tags"},o.createElement("button",{type:"button",className:"todo-table-edit-btn",disabled:r.creating,"aria-label":d("todo.table.editCell",{p0:d("todo.table.tags")}),onClick:x=>W(g.ui.openPopover(()=>o.createElement(La,{todo:{tags:c.tags??[]},onPatch:I=>u(C=>({...C,tags:I.tags}))}),{anchor:x.currentTarget,align:"start",gap:4},{className:"todo-cell-popover",ariaLabel:d("todo.edit.tags"),width:280}))},c.tags?.length?c.tags.map(x=>o.createElement("span",{key:x,className:"todo-table-tag"},"#",x)):o.createElement("span",{className:"todo-table-new-hint"},d("todo.table.tags"))));default:return o.createElement("td",{key:_,className:`todo-table-${_}`})}},F=c.status?xt().find(_=>_.status===c.status):void 0,j=_=>W(g.ui.openMenu(xt().map(x=>({label:x.label,icon:o.createElement(we,{status:x.status,dotCls:x.cls,color:x.color}),type:"radio",checked:x.status===null?!c.status:x.status===c.status,onSelect:()=>u(I=>({...I,status:x.status}))})),{anchor:_}));return o.createElement("tr",{className:"todo-table-new-row",ref:h,onBlur:z,onFocus:a},o.createElement("td",{className:"todo-table-select"},o.createElement("button",{type:"button",className:"todo-table-new-status",disabled:r.creating,"aria-label":d("todo.table.status"),title:F?.label??d("todo.table.status"),onClick:_=>j(_.currentTarget)},F?o.createElement(we,{status:F.status,dotCls:F.cls}):o.createElement("span",{className:"todo-table-new-circle","aria-hidden":"true"}))),e.map(_=>_==="title"?o.createElement("td",{key:_,className:"todo-table-title"},o.createElement("input",{ref:m,className:"todo-table-new-input",value:l,disabled:r.creating,placeholder:d("todo.table.newRow"),"aria-label":d("auto.184c39d1837f"),onChange:x=>p(x.target.value),onKeyDown:x=>{x.nativeEvent.isComposing||(x.key==="Enter"?(x.preventDefault(),l.trim()?D([l]):E()):x.key==="Escape"&&(x.preventDefault(),E()))},onPaste:x=>{let I=x.clipboardData.getData("text/plain");/\r?\n/.test(I.trim())&&(x.preventDefault(),D(gb(`${l}${I}`)))}})):Q(_)),o.createElement("td",{className:"todo-table-actions"}))}function Dp({todos:e,groups:t,c:r,sort:n,onSort:s,resetKey:a,empty:i,sectionOf:l,composeSignal:p=0,newTaskPatch:c,instanceId:u}){let[m,h]=Xa(),b=m.filter(G=>G!=="title"),[v,T]=o.useState(null),[S,O]=o.useState(null),D=G=>({className:`${v===G?" is-dragging":""}${S?.id===G?S.after?" col-drop-after":" col-drop-before":""}`,props:{draggable:!0,onDragStart:Y=>{if(Y.target.closest(".todo-col-resize")){Y.preventDefault();return}Y.dataTransfer.effectAllowed="move",Y.dataTransfer.setData("text/plain",G);let ae=Y.currentTarget.ownerDocument,pe=ae.createElement("div");pe.className="todo-col-drag-chip",pe.textContent=d(Za(G)),ae.body.appendChild(pe),Y.dataTransfer.setDragImage?.(pe,Math.round(pe.offsetWidth/2),Math.round(pe.offsetHeight/2)),window.setTimeout(()=>pe.remove(),0),T(G)},onDragOver:Y=>{if(!v||v===G)return;Y.preventDefault(),Y.dataTransfer.dropEffect="move";let ae=Y.currentTarget.getBoundingClientRect();O({id:G,after:Y.clientX>ae.left+ae.width/2})},onDrop:Y=>{if(Y.preventDefault(),v&&S&&v!==S.id){let ae=m.filter(pe=>pe!==v);ae.splice(ae.indexOf(S.id)+(S.after?1:0),0,v),h(ae)}T(null),O(null)},onDragEnd:()=>{T(null),O(null)}}}),E=o.useRef(null),k=fp(E),[z,q]=Qr("pageColumnWidths",wp),[W,Q]=o.useState({}),F=gp(E,e),j=Object.fromEntries(Object.entries({tags:F,...z,...W}).map(([G,Y])=>[G,Math.max(Y,k.mins[G])])),_=G=>G==="due"?k.due:G==="priority"?k.priority:G==="flagged"?k.flagged:j[G]??ko[G],[x,I]=Qr("pageRowsPerPage",yp),[C,L]=o.useState([]),[U,$]=o.useState(null),V=o.useRef(1),B=o.useRef(null);o.useEffect(()=>{if(!p)return;let G=V.current++;L(Y=>[G,...Y]),$(G),M(0),B.current?.scrollTo?.({top:0})},[p]);let N=G=>L(Y=>Y.filter(ae=>ae!==G)),[K,M]=o.useState(0),[w,y]=o.useState(a);w!==a&&(y(a),M(0));let[f,P]=o.useState(()=>new Set),A=o.useRef(null),R=Math.max(1,Math.ceil(e.length/x)),H=Math.min(K,R-1),ee=e.slice(H*x,(H+1)*x),ie=o.useMemo(()=>e.filter(G=>f.has(G.id)),[e,f]),ce=o.useMemo(()=>e.reduce((G,Y)=>G+(Y.completed?1:0),0),[e]),te=Oe(),fe=o.useSyncExternalStore(te.subscribe,te.get,te.get),qe=o.useCallback(G=>{let Y=e.findIndex(ae=>ae.id===G);Y>=0&&M(Math.floor(Y/x))},[e,x]);o.useLayoutEffect(()=>{fe?.todoId&&qe(fe.todoId)},[fe,qe]),o.useLayoutEffect(()=>{r.editingId&&qe(r.editingId)},[r.editingId]);let $e=(G,Y)=>{P(ae=>{let pe=new Set(ae);for(let Ke of G)Y?pe.add(Ke):pe.delete(Ke);return pe})},rt=$a("main_workspace"),Ue=o.useRef({rows:ee,selection:f,todos:e,pageSize:x,currentId:rt,instanceId:u});Ue.current={rows:ee,selection:f,todos:e,pageSize:x,currentId:rt,instanceId:u};let Yi=o.useCallback((G,Y)=>{let{rows:ae,selection:pe,currentId:Ke}=Ue.current,bt=ae.findIndex(Qt=>Qt.id===G),os=Y?ae.findIndex(Qt=>Qt.id===A.current):-1;!pe.size&&Ke&&Ke!==G&&ae.some(Qt=>Qt.id===Ke)&&$e([Ke],!0),os>=0?$e(ae.slice(Math.min(os,bt),Math.max(os,bt)+1).map(Qt=>Qt.id),!0):$e([G],!pe.has(G)),A.current=G},[]),Up=o.useCallback(G=>{P(Y=>Y.size?new Set:Y),A.current=G,vo(G,"main_workspace"),g.workspace.showProperties(Ue.current.instanceId,{segmentId:Fa})},[]),[es,Xi]=o.useState(null),Kp=o.useCallback((G,Y)=>{let{todos:ae,pageSize:pe}=Ue.current,Ke=ae[ae.findIndex(bt=>bt.id===G)+Y];!Ke||!ae.some(bt=>bt.id===G)||(P(bt=>bt.size?new Set:bt),A.current=Ke.id,vo(Ke.id,"main_workspace"),M(Math.floor(ae.indexOf(Ke)/pe)),Xi(Ke.id))},[]);o.useLayoutEffect(()=>{if(!es)return;let G=[...E.current?.querySelectorAll(".todo-table-row")??[]].find(Y=>Y.dataset.todoId===es);G&&(G.focus({preventScroll:!0}),G.scrollIntoView?.({block:"nearest"}),Xi(null))},[es,ee]);let Zi=o.useCallback(()=>{P(G=>G.size?new Set:G),vo(null,"main_workspace")},[]),jp=Ka(),Vp=ja(t),Bp=()=>{for(let G of ie)r.patchTodo(G.id,Ee("completed"));P(new Set)},Hp=async()=>{let G=ie.map(ae=>ae.id);await g.ui.confirm({title:d("todo.table.deleteTitle",{count:G.length}),message:d("todo.table.deleteMessage",{count:G.length}),actions:[{label:d("auto.77dfd2135f4d"),value:"cancel",variant:"ghost"},{label:d("auto.f6fdbe48dc54"),value:"delete",variant:"danger"}]})==="delete"&&(await Promise.all(G.map(ae=>r.removeTodo(ae))),P(new Set))},Ji=(G,Y)=>o.createElement(kp,{id:G,label:Y,min:k.mins[G],onDrag:(ae,pe)=>Q(Ke=>({...Ke,[ae]:pe})),onCommit:(ae,pe)=>{Q({}),q({...z,[ae]:pe})},onReset:ae=>{Q({});let pe={...z};delete pe[ae],q(pe)}}),Wp=G=>{let Y=d(Ya[G]),ae=Ja.includes(G);return o.createElement(Bi,{field:G==="note"?"notes":G,label:Y,className:`todo-table-${G}${D(G).className}`,thProps:D(G).props,sort:n,onSort:s,width:ae?j[G]:void 0,resize:ae?Ji(G,Y):void 0})},qp=o.useMemo(()=>{if(!l)return null;let G=new Map;for(let Y of e){let ae=l(Y);G.set(ae,(G.get(ae)??0)+1)}return G},[e,l]),ts=[],Qi=null;for(let G of ee){let Y=l?.(G)??null;Y&&Y!==Qi&&ts.push(o.createElement("tr",{className:`todo-table-section todo-table-section-${Y}`,key:`section:${Y}`},o.createElement("td",{className:"todo-table-select"},o.createElement("span",{className:"todo-table-section-text"},o.createElement("span",{className:"todo-table-section-label"},d(uc[Y])),o.createElement("span",{className:"todo-table-section-count"},qp?.get(Y)??0))),m.map(ae=>o.createElement("td",{key:ae,className:`todo-table-${ae}`})),o.createElement("td",{className:"todo-table-actions"}))),Qi=Y,ts.push(o.createElement(Ep,{key:G.id,todo:G,groups:Vp,columns:m,actions:r.actions,pending:r.pendingIds.has(G.id),env:jp,selected:f.has(G.id)||rt===G.id,current:rt===G.id,onPick:Yi,onSelect:Up,onMove:Kp,onClear:Zi}))}return o.createElement("div",{className:"todo-table-shell"},o.createElement("div",{className:"todo-table-scroll",ref:B,onClick:G=>{G.target.closest("tr, button, input")||Zi()}},o.createElement("table",{ref:E,className:"todo-table","data-dragging-col":v??void 0,style:{minWidth:bp+(j.title??hp)+b.reduce((G,Y)=>G+_(Y),0),"--todo-due-width":`${k.due}px`,"--todo-priority-width":`${k.priority}px`,"--todo-flagged-width":`${k.flagged}px`}},o.createElement("thead",null,o.createElement("tr",null,o.createElement("th",{className:"todo-table-select"},o.createElement(vp,null)),m.map(G=>o.createElement(o.Fragment,{key:G},G==="title"?o.createElement(Bi,{field:"name",label:d("todo.table.title"),className:`todo-table-title${D("title").className}`,thProps:D("title").props,sort:n,onSort:s,width:j.title,resize:Ji("title",d("todo.table.title"))}):Wp(G))),o.createElement("th",{className:"todo-table-actions",style:j.title?{width:"auto",minWidth:24}:void 0}))),o.createElement("tbody",null,C.map(G=>o.createElement(Ap,{key:G,order:m,groups:t,c:r,newTaskPatch:c,active:U===G,onActivate:()=>$(G),onRemove:()=>N(G)})),ts)),!ee.length&&!C.length&&o.createElement("div",{className:"todo-table-empty-state"},i)),o.createElement("div",{className:"todo-table-footer"},o.createElement("div",{className:"todo-table-selection"},o.createElement("span",null,ie.length?d("todo.table.selectedCount",{count:ie.length}):d(e.length===1?"todo.table.oneTask":"todo.table.taskCount",{count:e.length})),!ie.length&&o.createElement("span",{className:"todo-table-done-count"},d("todo.table.completedCount",{count:ce})),ie.length>0&&o.createElement(o.Fragment,null,o.createElement("button",{type:"button",className:"todo-table-bulk",onClick:Bp},d("todo.table.complete")),o.createElement("button",{type:"button",className:"todo-table-bulk danger",onClick:()=>{Hp()}},d("auto.f6fdbe48dc54")))),o.createElement("div",{className:"todo-table-pagination"},o.createElement("span",{className:"todo-table-rows-label"},d("todo.table.rowsPerPage")),o.createElement("button",{type:"button",className:"todo-table-page-size","aria-label":d("todo.table.rowsPerPage"),onClick:G=>{g.ui.openMenu(qa.map(Y=>({label:String(Y),type:"radio",checked:Y===x,onSelect:()=>{I(Y),M(0)}})),{anchor:G.currentTarget,align:"start"})}},o.createElement("span",null,x),o.createElement(Jo,null)),R>1&&o.createElement("span",{className:"todo-table-page"},d("todo.table.page",{page:H+1,pages:R})),R>1&&o.createElement("div",{className:"todo-table-pager"},o.createElement("button",{type:"button",className:"todo-table-page-btn",disabled:H===0,"aria-label":d("todo.table.firstPage"),title:d("todo.table.firstPage"),onClick:()=>M(0)},o.createElement(Vc,null)),o.createElement("button",{type:"button",className:"todo-table-page-btn",disabled:H===0,"aria-label":d("todo.table.previousPage"),title:d("todo.table.previousPage"),onClick:()=>M(H-1)},o.createElement(jc,null)),o.createElement("button",{type:"button",className:"todo-table-page-btn",disabled:H>=R-1,"aria-label":d("todo.table.nextPage"),title:d("todo.table.nextPage"),onClick:()=>M(H+1)},o.createElement(aa,null)),o.createElement("button",{type:"button",className:"todo-table-page-btn",disabled:H>=R-1,"aria-label":d("todo.table.lastPage"),title:d("todo.table.lastPage"),onClick:()=>M(R-1)},o.createElement(Bc,null))))))}var hb={group:e=>e.group??void 0,notes:e=>sr(e.note)||void 0,status:e=>uo().indexOf(ke(e)),location:e=>e.location?.name||void 0,tags:e=>e.tags?.[0]},Cp=({navigation:e,instanceId:t})=>{let{dateFormat:r,activePluginTab:n}=ot("dateFormat","activePluginTab"),{selectedDate:s,selectedDateRange:a}=Ea(),i=et(),l=Sa(),p=o.useMemo(()=>wo(t),[t]),c=p??l,u=n?.pluginId===g.pluginId&&n.instanceId===t,m=wa();o.useEffect(()=>{if(!p)return e.setController({canGoBack:m.canGoBack,canGoForward:m.canGoForward,goBack:()=>rr(-1),goForward:()=>rr(1)}),()=>e.setController(null)},[e,p,m.canGoBack,m.canGoForward]);let[h,b]=xa(),[v,T]=o.useState(()=>!!h.trim()),S=o.useRef(null),O=()=>{T(!0),window.setTimeout(()=>S.current?.focus(),0)},D=()=>{b(""),T(!1)},[E,k]=cu(),{field:z,dir:q}=E,[W]=Nt(),[Q]=Ct(),[F]=en(),j=lr("due","asc");Co(j.openDetail),o.useEffect(()=>{if(!(j.loading||p))if(c.kind==="groups"){let f=new Set(Ae(i));!c.includeUngrouped&&!c.names.some(P=>f.has(P))&&tt(Fe)}else c.kind==="tag"&&(j.todos.some(f=>f.tags?.includes(c.name))||tt(Fe))},[j.loading,j.todos,i,c,p]);let _=ft(),x=Da(c);o.useEffect(()=>{g.workspace.setMainTabTitle(x,t)},[x,t]);let I=o.useMemo(()=>Ba(j.todos,{view:c,showCompleted:W,today:_,statusFilter:Q,priorities:F,search:h,selectedDate:s,selectedDateRange:a}),[j.todos,c,W,Q,F,h,s,a,_]),{ordered:C,sectionOf:L}=o.useMemo(()=>{let f=z==="group"?R=>R.group?Dn(R.group,i):void 0:hb[z];if(f)return{ordered:dc(I,f,q),sectionOf:void 0};if(z!=="auto")return{ordered:Bo(I,z,q),sectionOf:void 0};if(c.kind==="smart"&&c.id==="completed")return{ordered:mc(I).flatMap(R=>R.todos),sectionOf:void 0};let P=zn(I,_),A=new Map;for(let R of Ho)for(let H of P[R])A.set(H.id,R);return{ordered:Ho.flatMap(R=>P[R]),sectionOf:R=>A.get(R.id)??"someday"}},[I,z,q,c,_,i]),U=[ut(c),h,JSON.stringify(Q),F.join(),W,z,q,s??"",a?.start??"",a?.end??""].join("|"),$=()=>{g.workspace.patchTimeControl({selectedDate:null,rangeStart:null,rangeEnd:null})},[V,B]=o.useState(0),N=()=>B(f=>f+1),K=()=>{let f={};return c.kind==="groups"&&c.names.length===1&&!c.includeUngrouped&&(f.group=c.names[0]),c.kind==="smart"&&(c.id==="today"||c.id==="week")&&(f.dueDate=_),c.kind==="smart"&&c.id==="flagged"&&(f.flagged=!0),f},M=Ae(i),w=[{label:d("todo.fab.newTodo"),icon:o.createElement(ct,null),onSelect:N},...M.length?[{label:d("todo.fab.newTodoIn"),icon:o.createElement(Yn,null),submenu:Lt(M,i,f=>({label:f,onSelect:P=>{let A={kind:"groups",names:[f]};P?.newTab||p?(nr(A,P?.newTab===!0),Ed()):(tt(A),N())}}))}]:[],{type:"separator"},{label:d("todo.group.manage"),icon:o.createElement(Jn,null),onSelect:()=>{Wa()}},{type:"separator"},{label:d("auto.fb3a16f382f8"),icon:o.createElement(St,null),onSelect:()=>{navigator.clipboard.writeText(g.workspace.buildOwnLink(Ta(c)))}},{label:d("auto.c7f73bb54d92"),icon:o.createElement(Fc,null),onSelect:()=>g.workspace.openOwnSettings()}],y=t??"";return o.useEffect(()=>{(u||n?.pluginId!==g.pluginId)&&Fi(w,y)}),o.useEffect(()=>()=>Fi(null,y),[y]),o.createElement("div",{className:"todo-page"},o.createElement("div",{className:`todo-page-appbar${v?" is-searching":""}`},v?o.createElement("div",{className:"todo-page-search"},o.createElement(kt,{className:"todo-page-search-icon"}),o.createElement("input",{ref:S,className:"todo-page-search-input",value:h,onChange:f=>b(f.target.value),onKeyDown:f=>{f.key==="Escape"&&(f.preventDefault(),D())},onBlur:()=>{h.trim()||T(!1)},placeholder:d("todo.table.filterPlaceholder"),"aria-label":d("auto.e0345e9d3092")})):o.createElement("span",{className:"todo-page-appbar-spacer","aria-hidden":"true"}),(a||s)&&o.createElement("button",{type:"button",className:"todo-page-date-filter",title:d("auto.f93fb4b1ab19"),onClick:$},o.createElement("span",null,a?`${_e(a.start,r)} \u2013 ${_e(a.end,r)}`:_e(s,r)),o.createElement(be,null)),o.createElement("div",{className:"todo-page-appbar-actions"},o.createElement("button",{type:"button",className:`todo-page-appbar-btn${!v&&h.trim()?" active":""}`,"aria-label":v?d("auto.67300d0fed7c"):d("auto.e0345e9d3092"),title:v?d("auto.67300d0fed7c"):d("auto.e0345e9d3092"),onMouseDown:f=>{v&&f.preventDefault()},onClick:v?D:O},v?o.createElement(be,null):o.createElement(kt,null)),o.createElement(xp,null),o.createElement(Tp,null),o.createElement("button",{type:"button",className:"todo-page-appbar-btn todo-page-add","aria-label":d("todo.fab.newTodo"),title:d("todo.fab.newTodo"),onClick:N},o.createElement(ct,null)))),j.loading?o.createElement("div",{className:"right-sidebar-empty"},o.createElement("p",null,d("auto.b5868978587a"))):o.createElement(Dp,{todos:C,groups:i,c:j,sort:E,onSort:k,resetKey:U,empty:d("todo.table.empty"),sectionOf:L,composeSignal:V,newTaskPatch:K,instanceId:t}),o.createElement(dr,{c:j}))};var Pp=10080;function Ip(e){let t=/^(\d{1,3}):([0-5]\d)$/.exec(e.trim());if(!t)return null;let r=Number(t[1])*60+Number(t[2]);return r<=Pp?r:null}function Np(e){return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`}function Lp(){let e=()=>{let b=g.settings.get().reminderOffsets;return Array.isArray(b)?b.filter(v=>Number.isInteger(v)&&v>=0&&v<=Pp).slice(0,1):[10]},[t,r]=o.useState(e);o.useEffect(()=>g.settings.subscribe(()=>r(e())),[]);let{Row:n,Section:s,SelectField:a}=g.ui.settings,i=t.length?"custom":"off",[l,p]=o.useState(()=>Np(t[0]??10)),[c,u]=o.useState(!1);o.useEffect(()=>{t.length&&(p(Np(t[0])),u(!1))},[t[0]]);let m=b=>{r(b),g.settings.set("reminderOffsets",b)},h=()=>{let b=Ip(l);if(b===null){u(!0);return}u(!1),b!==t[0]&&m([b])};return o.createElement(s,{title:d("reminders.title")},o.createElement(n,{title:d("reminders.defaultTitle"),description:d("reminders.defaultDesc")},o.createElement(a,{className:"todo-reminder-mode",ariaLabel:d("reminders.defaultTitle"),value:i,onChange:b=>m(b==="off"?[]:[Ip(l)??10]),options:[{value:"off",label:d("reminders.off")},{value:"custom",label:d("reminders.custom")}]})),i==="custom"&&o.createElement(n,{title:d("reminders.timeBefore"),description:c?o.createElement("span",{className:"todo-reminder-note is-error",role:"alert"},d("reminders.timeInvalid")):d("reminders.timeBeforeDesc")},o.createElement("input",{className:`settings-control todo-reminder-time${c?" invalid":""}`,type:"text",inputMode:"numeric",value:l,placeholder:"0:10","aria-label":d("reminders.timeBefore"),"aria-invalid":c||void 0,maxLength:6,onChange:b=>{p(b.currentTarget.value.replace(/[^\d:]/g,"").replace(/:(?=.*:)/g,"")),u(!1)},onBlur:h,onKeyDown:b=>{b.key==="Enter"&&(b.preventDefault(),h())}})))}function Qa(e){let[t,r]=o.useState(e);return o.useEffect(()=>g.settings.subscribe(()=>r(e())),[e]),[t,r]}function So({initial:e,onCommit:t,onType:r,onEnter:n,placeholder:s,ariaLabel:a,disabled:i,className:l="todo-settings-text",invalid:p}){let c=o.useRef(!1);return o.createElement("input",{className:`settings-control ${l}${p?" invalid":""}`,"aria-invalid":p||void 0,type:"text",defaultValue:e,placeholder:s,"aria-label":a,disabled:i,autoComplete:"off",spellCheck:!1,onChange:u=>r?.(u.currentTarget.value),onBlur:u=>{if(c.current){c.current=!1;return}t(u.currentTarget.value)},onKeyDown:u=>{if(u.key==="Enter"){if(u.preventDefault(),n){t(u.currentTarget.value),n();return}u.currentTarget.blur()}else u.key==="Escape"&&(u.preventDefault(),u.currentTarget.value=e,r?.(e),c.current=!0,u.currentTarget.blur())}})}var bb={scheduled:()=>o.createElement(Zo,null),today:()=>o.createElement(Mr,null),week:()=>o.createElement(ia,null),flagged:()=>o.createElement(ve,null),all:()=>o.createElement(_r,null),completed:()=>o.createElement(Be,null)};function Op(){let{ColorField:e,Section:t,SelectField:r,Toggle:n,useReorderDrag:s}=g.ui.settings,[a,i]=Qa(ga),l=[{value:"auto",label:d("todo.settings.textAuto")},{value:"white",label:d("todo.settings.textWhite"),color:"#ffffff"},{value:"black",label:d("todo.settings.textBlack"),color:"#000000"}],p=b=>{i(b),iu(b)},c=a.order.filter(b=>!a.hidden.includes(b)).length,u=a.order.map(b=>zr(b,a)),m=s({items:u,indicatorOnly:!0,getId:b=>b.id,getLabel:b=>d(b.labelKey),onReorder:b=>p({...a,order:b.map(v=>v.id)})}),h=(b,v)=>{if(v){p({...a,hidden:a.hidden.filter(O=>O!==b)});return}if(c<=1)return;let T={...a,hidden:[...a.hidden,b]};p(T);let S=Dt();S.kind==="smart"&&S.id===b&&tt({kind:"smart",id:T.order.find(O=>!T.hidden.includes(O))})};return o.createElement(t,{title:d("todo.settings.smartLists")},o.createElement("p",{className:"todo-settings-desc"},d("todo.settings.smartListsDesc")),o.createElement("div",{className:"todo-settings-list todo-smart-list-settings",role:"list"},o.createElement("div",{className:"todo-settings-item todo-settings-head","aria-hidden":"true"},o.createElement("span",null),o.createElement("span",null),o.createElement("span",{className:"todo-settings-name"},d("todo.settings.colList")),o.createElement("span",null,d("todo.settings.colColor")),o.createElement("span",null,d("todo.settings.colText")),o.createElement("span",null,d("todo.settings.colShow"))),u.map((b,v)=>{let T=a.hidden.includes(b.id),S=`${b.id}@${v}`,O=m.getHandleProps(b),D=d(b.labelKey);return o.createElement("div",{role:"listitem",className:"todo-settings-item todo-smart-list-setting-row"+(T?" is-off":"")+(m.overId===b.id?" drop-"+(m.dropPosition??"before"):""),key:b.id,...m.getItemProps(b)},o.createElement("button",{...O,className:(O.className??"")+" todo-settings-handle",title:d("todo.settings.smartListReorder")},o.createElement(qt,null)),o.createElement("span",{className:"todo-settings-chip",style:{background:Te(b.color),color:Fr(b,_t)},"aria-hidden":"true"},bb[b.id]()),o.createElement("span",{className:"todo-settings-name"},D),o.createElement(e,{key:`color:${S}`,value:b.color,onChange:E=>p({...a,colors:{...a.colors,[b.id]:E}}),ariaLabel:d("todo.settings.smartListColor",{p0:D}),allowCustom:!1}),o.createElement(r,{key:`text:${S}`,className:"todo-settings-text-select",value:b.textColor??"auto",options:l,ariaLabel:d("todo.settings.statusText",{p0:D}),onChange:E=>{let k={...a.textColors};E==="auto"?delete k[b.id]:k[b.id]=E,p({...a,textColors:k})}}),o.createElement(n,{key:`show:${S}`,checked:!T,disabled:!T&&c<=1,label:d("todo.settings.smartListShow",{p0:D}),onChange:E=>h(b.id,E)}))})),m.liveRegion)}function yb({name:e}){let t=Hn(),r=e?t[e]:void 0;return r?o.createElement("span",{className:"todo-status-menu-svg todo-status-asset","aria-hidden":"true",dangerouslySetInnerHTML:{__html:r}}):o.createElement("span",{className:"todo-status-menu-dot todo-st-open","aria-hidden":"true"})}function Mp({current:e,onPick:t}){let r=Hn(),n=Object.keys(r).sort((s,a)=>s.localeCompare(a));return o.createElement("div",{className:"todo-icon-picker"},o.createElement("div",{className:"todo-icon-picker-grid",role:"listbox","aria-label":d("todo.settings.statusIcon")},n.map(s=>o.createElement("button",{key:s,type:"button",role:"option","aria-selected":e===s,className:`todo-icon-picker-item${e===s?" is-active":""}`,title:s,"aria-label":s,onClick:()=>t(e===s?void 0:s)},o.createElement("span",{className:"todo-icon-picker-svg",dangerouslySetInnerHTML:{__html:r[s]}})))),o.createElement("p",{className:"todo-icon-picker-hint"},d("todo.settings.statusIconHint",{p0:hi})))}function _p(){let{ColorField:e,IconButton:t,Section:r,Toggle:n,useReorderDrag:s}=g.ui.settings,[a,i]=Qa(Ce);Hn();let l=o.useRef(""),[p,c]=o.useState(0),[u,m]=o.useState(!1),h=x=>{let I=Nn(x);i(I),Ll(I)},b=a.active.map(x=>Se(x,a)),v=s({items:b,indicatorOnly:!0,getId:x=>x.id,getLabel:x=>x.label,onReorder:x=>h({...a,active:x.map(I=>I.id)})}),T=(x,I)=>{I!==a.active.includes(x)&&h({...a,active:I?[...a.active,x]:a.active.filter(C=>C!==x)})},S=x=>x.replace(/[\u0000-\u001f]/g," ").trim().slice(0,Mo),[O,D]=o.useState({strike:!1,color:ge("teal"),done:!1,show:!0}),E=()=>{let x=S(l.current);if(!x||a.custom.length>=yr)return;let I=Ns();h({...a,custom:[...a.custom,{id:I,label:x,done:O.done}],active:O.show?[...a.active,I]:a.active,strikethrough:{...a.strikethrough,[I]:O.strike},colors:{...a.colors,[I]:O.color},icons:O.icon?{...a.icons,[I]:O.icon}:a.icons}),l.current="",m(!1),D({strike:!1,color:ge("teal"),done:!1,show:!0}),c(C=>C+1)},k=(x,I)=>{let C=S(I);if(at(x)){if(!C)return;h({...a,custom:a.custom.map(L=>L.id===x?{...L,label:C}:L)})}else{let L={...a.labels};C&&C!==Nl(x)?L[x]=C:delete L[x],h({...a,labels:L})}},z=async(x,I)=>{at(x)?h({...a,custom:a.custom.map(L=>L.id===x?{...L,done:I}:L)}):h({...a,done:{...a.done,[x]:I}});let C=(await Xe()).filter(L=>L.status===x);await Promise.all(C.map(L=>mi(L.id,x)))},q=(x,I)=>{let C=Ce(),L={...C.icons};I?L[x]=I:delete L[x],h({...C,icons:L})},W=(x,I)=>{g.ui.openPopover(({close:C})=>o.createElement(Mp,{current:a.icons[I],onPick:L=>{q(I,L),C()}}),{anchor:x,align:"start",gap:4},{className:"todo-cell-popover",ariaLabel:d("todo.settings.statusIcon"),width:300})},Q=async x=>{let I=Se(x,a).label,C=(await Xe()).filter($=>$.status===x);if(await g.ui.confirm({title:d("todo.settings.statusDeleteTitle",{p0:I}),message:C.length?d("todo.settings.statusDeleteMoves",{count:C.length,p0:d("todo.status.todo")}):d("todo.settings.statusDeleteUnused"),actions:[{label:d("auto.77dfd2135f4d"),value:"cancel",variant:"ghost"},{label:d("auto.f6fdbe48dc54"),value:"delete",variant:"danger"}]})!=="delete")return;await Promise.all(C.map($=>mi($.id,"open")));let U=Ce();at(x)?h({...U,custom:U.custom.filter($=>$.id!==x),active:U.active.filter($=>$!==x)}):h({...U,removed:[...U.removed,x],active:U.active.filter($=>$!==x)})},F=(x,I,C)=>{let L=x.id,U=`${L}@${C}`,$=x.label,V=I==="shown"?v.getHandleProps(x):null,B=I==="locked";return o.createElement("div",{role:"listitem",className:"todo-settings-item todo-status-setting-row"+(B?" locked":"")+(I==="off"?" is-off":"")+(I==="shown"&&v.overId===L?" drop-"+(v.dropPosition??"before"):""),key:L,...I==="shown"?v.getItemProps(x):{}},V?o.createElement("button",{...V,className:(V.className??"")+" todo-settings-handle",title:d("todo.settings.statusReorder")},o.createElement(qt,null)):o.createElement("span",{className:"todo-settings-handle is-static",title:B?d("todo.settings.statusLocked"):void 0},B&&o.createElement(Nc,null)),B?o.createElement("span",{className:`todo-settings-glyph ${x.cls}`},o.createElement(we,{status:L==="open"?null:L,dotCls:x.cls})):o.createElement("button",{type:"button",className:`todo-settings-glyph todo-settings-icon-btn ${x.cls}`,title:d("todo.settings.statusIconOf",{p0:$}),"aria-label":d("todo.settings.statusIconOf",{p0:$}),onClick:N=>W(N.currentTarget,L)},o.createElement(we,{status:L,dotCls:x.cls})),o.createElement("span",{className:"todo-settings-name todo-settings-name-field"},o.createElement(So,{key:`name:${U}:${$}`,initial:$,ariaLabel:d("todo.settings.statusName"),onCommit:N=>k(L,N)})),o.createElement(t,{key:`strike:${U}`,className:"todo-settings-strike",pressed:a.strikethrough[L],"aria-pressed":a.strikethrough[L],ariaLabel:d("todo.settings.statusStrike",{p0:$}),title:d("todo.settings.statusStrike",{p0:$}),onClick:()=>h({...a,strikethrough:{...a.strikethrough,[L]:!a.strikethrough[L]}})},o.createElement(da,null)),o.createElement(e,{key:`color:${U}`,value:a.colors[L],onChange:N=>h({...a,colors:{...a.colors,[L]:N}}),ariaLabel:d("todo.settings.statusColor",{p0:$}),allowCustom:!1}),o.createElement(t,{key:`done:${U}`,className:"todo-settings-strike",pressed:x.done,"aria-pressed":x.done,disabled:B,ariaLabel:d("todo.settings.statusDone",{p0:$}),title:d("todo.settings.statusDone",{p0:$}),onClick:()=>{B||z(L,!x.done)}},o.createElement(Be,null)),B?o.createElement("span",null):o.createElement(n,{key:`show:${U}`,checked:I!=="off",label:d("todo.settings.statusShow",{p0:$}),onChange:N=>T(L,N)}),B?o.createElement("span",null):o.createElement(t,{key:`delete:${U}`,ariaLabel:d("todo.settings.statusDelete",{p0:$}),title:d("todo.settings.statusDelete",{p0:$}),onClick:()=>{Q(L)}},o.createElement(Yt,null)))},j=[...no.filter(x=>!a.active.includes(x)&&!a.removed.includes(x)),...a.custom.map(x=>x.id).filter(x=>!a.active.includes(x))].map(x=>Se(x,a)),_=a.custom.length>=yr;return o.createElement(r,{title:d("todo.settings.statuses")},o.createElement("p",{className:"todo-settings-desc"},d("todo.settings.statusesDescAll")),o.createElement("div",{className:"todo-settings-list todo-status-settings",role:"list"},o.createElement("div",{className:"todo-settings-item todo-settings-head","aria-hidden":"true"},o.createElement("span",null),o.createElement("span",null,d("todo.settings.colIcon")),o.createElement("span",{className:"todo-settings-name"},d("todo.settings.colStatus")),o.createElement("span",{className:"todo-settings-head-glyph",title:d("todo.settings.colStrike")},o.createElement(da,null)),o.createElement("span",null,d("todo.settings.colColor")),o.createElement("span",{className:"todo-settings-head-glyph",title:d("todo.settings.colDone")},o.createElement(Be,null)),o.createElement("span",null,d("todo.settings.colShow")),o.createElement("span",null)),F(Se("open",a),"locked",0),F(Se("completed",a),"locked",1),b.map((x,I)=>F(x,"shown",2+I)),j.map((x,I)=>F(x,"off",2+b.length+I)),o.createElement("div",{role:"listitem",className:"todo-settings-item todo-status-setting-row todo-status-add-row"},o.createElement("span",{className:"todo-settings-handle is-static"}),o.createElement("button",{type:"button",className:"todo-settings-glyph todo-settings-icon-btn todo-status-add-icon",style:{color:Te(O.color)},disabled:_,title:d("todo.settings.statusIcon"),"aria-label":d("todo.settings.statusIcon"),onClick:x=>{g.ui.openPopover(({close:I})=>o.createElement(Mp,{current:O.icon,onPick:C=>{D(L=>({...L,icon:C})),I()}}),{anchor:x.currentTarget,align:"start",gap:4},{className:"todo-cell-popover",ariaLabel:d("todo.settings.statusIcon"),width:300})}},o.createElement(yb,{name:O.icon})),o.createElement("span",{className:"todo-settings-name todo-settings-name-field"},o.createElement(So,{key:`add:${p}`,initial:"",placeholder:d("todo.settings.statusNewPlaceholder"),ariaLabel:d("todo.settings.statusNew"),disabled:_,onType:x=>{l.current=x,!!S(x)!==u&&m(!u)},onCommit:x=>{l.current=x},onEnter:E})),o.createElement(t,{className:"todo-settings-strike",pressed:O.strike,"aria-pressed":O.strike,disabled:_,ariaLabel:d("todo.settings.colStrike"),title:d("todo.settings.colStrike"),onClick:()=>D(x=>({...x,strike:!x.strike}))},o.createElement(da,null)),o.createElement(e,{key:`add-color:${p}`,value:O.color,onChange:x=>D(I=>({...I,color:x})),ariaLabel:d("todo.settings.colColor"),allowCustom:!1}),o.createElement(t,{className:"todo-settings-strike",pressed:O.done,"aria-pressed":O.done,disabled:_,ariaLabel:d("todo.settings.colDone"),title:d("todo.settings.colDone"),onClick:()=>D(x=>({...x,done:!x.done}))},o.createElement(Be,null)),o.createElement(n,{key:`add-show:${p}`,checked:O.show,disabled:_,label:d("todo.settings.colShow"),onChange:x=>D(I=>({...I,show:x}))}),o.createElement(t,{ariaLabel:d("todo.settings.statusAdd"),title:d("todo.settings.statusAdd"),disabled:_||!u,onClick:E},o.createElement(ct,null)))),v.liveRegion,a.removed.length>0&&o.createElement("button",{type:"button",className:"todo-detail-add todo-status-restore",onClick:()=>h({...a,removed:[],active:[...a.active,...a.removed]})},d("todo.settings.statusRestore",{count:a.removed.length})))}function wb(){let{Button:e,ColorField:t,IconButton:r,Section:n,useReorderDrag:s}=g.ui.settings,a=Bl(),i=jl(),l=vb(),p=o.useRef(""),[c,u]=o.useState(0),[m,h]=o.useState(()=>Lo(i)),[b,v]=o.useState(!1),T=(w,y)=>i.some(f=>f.id!==y&&[f.name,...f.aliases??[]].some(P=>J(P)===J(w))),S=w=>{ni(w)},O=w=>{let y=new Set([w.name,...w.aliases??[]].map(J));return l.filter(f=>y.has(J(f))).length},D=w=>Ss(a,w).reduce((y,f)=>y+O(f),0),E=28,[k,z]=o.useState(!1),[q,W]=o.useState(null),[Q,F]=o.useState(()=>Lo(i)),[j,_]=o.useState(!1),x=o.useRef(null);o.useEffect(()=>{q&&x.current?.querySelector("input")?.focus()},[q]);let I=(w,y)=>{if(!y)return;let f;try{f=br(a,w,y)}catch{return}f.every((P,A)=>P.id===a[A]?.id&&P.parent===a[A]?.parent)||S(f)},C=s({items:a,indicatorOnly:!0,getId:w=>w.id,getLabel:w=>w.name,onReorder:(w,y)=>{let f=y.position==="before"?a[0]?.id:a.at(-1)?.id;I(y.activeId,Vd(a,y.activeId,y.position,y.overId===f))}}),L=w=>w.clientX>w.currentTarget.getBoundingClientRect().left+E,U=w=>{let y=C.getItemProps(w);return{...y,onDragOver:f=>{y.onDragOver?.(f),z(L(f))},onDrop:f=>{let P=C.activeId??f.dataTransfer.getData("text/plain");if(!P)return;f.preventDefault();let A=f.currentTarget.getBoundingClientRect();I(P,No(a,P,w.id,f.clientY<A.top+A.height/2?"before":"after",L(f))),C.cancel()}}},$=C.activeId&&C.overId&&C.dropPosition?No(a,C.activeId,C.overId,C.dropPosition,k):null,V=(w,y)=>{if(!$)return"";let f=$.parent!==null?" drop-nested":"";return $.before!==null?$.before===w.id?" drop-before"+f:"":(($.parent===null?a:a.filter(R=>R.id===$.parent||R.parent===$.parent)).filter(R=>R.id!==C.activeId&&R.parent!==C.activeId).at(-1)??a[y]).id===w.id?" drop-after"+f:""},B=()=>{_(!1),F(Lo(i))},N=w=>{let y=w.trim().slice(0,zo);if(!q||!y||a.length>=Ir){W(null);return}if(T(y)){_(!0);return}let f={id:Ws(),name:y,color:Q};try{S(br([...a,f],f.id,{parent:q,before:null}))}catch{}W(null)},K=()=>{let w=p.current.trim().slice(0,zo);if(!w||a.length>=Ir)return;if(T(w)){v(!0);return}let y={id:Ws(),name:w,color:m};S([...a,y]),p.current="",v(!1),h(Lo([...i,y])),u(f=>f+1)},M=(w,y)=>{!y.trim()||y.trim()===w.name||T(y,w.id)||S(a.map(f=>f.id===w.id?Rl(f,y):f))};return o.createElement(n,null,o.createElement("div",{className:"settings-path-row settings-groups-row"},o.createElement("span",{className:"settings-toggle-text"},o.createElement("span",{className:"settings-toggle-title"},d("todo.settings.localGroups")),o.createElement("span",{className:"settings-toggle-desc"},d("todo.settings.localGroupsDesc"))),o.createElement("div",{className:"settings-colorrules settings-groups todo-local-groups",role:"list","aria-label":d("todo.settings.localGroups")},a.map((w,y)=>{let f=`${w.id}@${y}`,P=C.getHandleProps(w),A=ks(a,w.id).length,R=w.parent?O(w):D(w),H=R>0||A>0,ee=q!==null&&(a[y+1]?.parent??null)!==q&&(w.id===q||w.parent===q);return o.createElement(o.Fragment,{key:w.id},o.createElement("div",{role:"listitem",className:"settings-colorrule-row"+(w.parent?" settings-group-sub":"")+V(w,y),...U(w)},o.createElement("button",{...P,className:(P.className??"")+" settings-colorrule-grip"},o.createElement(qt,null)),o.createElement(So,{key:`name:${w.id}:${w.name}`,className:"settings-colorrule-key",initial:w.name,ariaLabel:d("todo.settings.localGroupName"),onCommit:ie=>M(w,ie)}),o.createElement(t,{key:`color:${f}`,value:w.color,onChange:ie=>S(a.map(ce=>ce.id===w.id?{...ce,color:ie}:ce)),ariaLabel:d("todo.settings.localGroupColor",{p0:w.name})}),w.parent?o.createElement("span",{"aria-hidden":"true"}):o.createElement(r,{key:`addsub:${f}`,className:"settings-group-addsub",ariaLabel:d("todo.settings.localSubgroupAddTo",{p0:w.name}),title:d("todo.settings.localSubgroupAdd"),onClick:()=>{B(),W(w.id)}},o.createElement(ct,null)),o.createElement("span",{className:"settings-group-usage","aria-label":d("todo.settings.localGroupUsage",{count:R}),title:d("todo.settings.localGroupUsage",{count:R})},R),o.createElement(r,{key:`remove:${f}`,className:"settings-colormap-remove","aria-disabled":H||void 0,ariaLabel:d("todo.settings.localGroupDelete",{p0:w.name}),title:R>0?d("todo.settings.localGroupRemoveBlocked",{count:R}):A>0?d("todo.settings.localGroupRemoveSubgroups"):d("todo.settings.localGroupRemove"),onClick:()=>{H||S(a.filter(ie=>ie.id!==w.id))}},o.createElement(be,null))),ee&&o.createElement("div",{ref:x,className:"settings-colorrule-row settings-group-sub"},o.createElement("span",{className:"settings-colorrule-grip settings-colorrule-grip-placeholder","aria-hidden":"true"}),o.createElement(So,{className:"settings-colorrule-key",initial:"",invalid:j,placeholder:d("todo.settings.localSubgroupNew"),ariaLabel:d("todo.settings.localSubgroupNew"),onType:()=>_(!1),onCommit:N}),o.createElement(t,{key:`sub-color:${q}`,value:Q,onChange:F,ariaLabel:d("todo.settings.localGroupNewColor")})))}),C.liveRegion,o.createElement("div",{className:"settings-colorrule-row settings-colorrule-add"},o.createElement("span",{className:"settings-colorrule-grip settings-colorrule-grip-placeholder","aria-hidden":"true"}),o.createElement(So,{key:`add:${c}`,className:"settings-colorrule-key",initial:"",invalid:b,placeholder:d("todo.settings.localGroupNew"),ariaLabel:d("todo.settings.localGroupNew"),onType:w=>{p.current=w,v(!1)},onCommit:w=>{p.current=w},onEnter:K}),o.createElement(t,{key:`add-color:${c}`,value:m,onChange:h,ariaLabel:d("todo.settings.localGroupNewColor")}),o.createElement("span",{"aria-hidden":"true"}),o.createElement("span",{className:"settings-colorrule-add-action"},o.createElement("span",{className:"settings-button settings-button--medium settings-colorrule-add-sizer","aria-hidden":"true"},d("todo.settings.localGroupAdd")),o.createElement(e,{type:"button",className:"settings-colormap-add-btn",disabled:a.length>=Ir,onClick:K},d("todo.settings.localGroupAdd")))),(b||j)&&o.createElement("span",{className:"settings-empty-text"},d("todo.settings.localGroupDuplicate")))))}function Gp(){let{GroupsEditor:e,Row:t,Section:r,Toggle:n}=g.ui.settings,s=Vl();return o.createElement(o.Fragment,null,o.createElement(r,null,o.createElement(t,{title:d("todo.settings.useSharedGroups"),description:d("todo.settings.useSharedGroupsDesc")},o.createElement(n,{checked:s.shared,label:d("todo.settings.useSharedGroups"),onChange:a=>{g.settings.set(ti,a)}})),o.createElement(t,{title:d("todo.settings.useLocalGroups"),description:d("todo.settings.useLocalGroupsDesc")},o.createElement(n,{checked:s.local,label:d("todo.settings.useLocalGroups"),onChange:a=>{g.settings.set(oi,a)}}))),s.shared&&o.createElement(r,null,o.createElement(e,null)),s.local&&o.createElement(wb,null))}function vb(){let[e,t]=o.useState([]);return o.useEffect(()=>{let r=!0,n=()=>{Xe().then(a=>{r&&t(a.flatMap(i=>i.group?[i.group]:[]))}).catch(()=>{})};n();let s=$t(n);return()=>{r=!1,s()}},[]),e}function xb(){let{Row:e,Section:t,SelectField:r}=g.ui.settings,[n,s]=o.useState(fa);return o.createElement(o.Fragment,null,o.createElement(t,{title:d("todo.settings.display")},o.createElement(e,{title:d("todo.settings.dateBreakdown"),description:d("todo.settings.dateBreakdownDesc")},o.createElement(r,{className:"todo-date-breakdown-select",value:n,onChange:a=>{let i=a;s(i),g.settings.set(xi,i)},ariaLabel:d("todo.settings.dateBreakdown"),options:[{value:"monthly",label:d("todo.breakdown.monthly")},{value:"weekly",label:d("todo.breakdown.weekly")},{value:"daily",label:d("todo.breakdown.daily")}]}))),o.createElement(Lp,null))}function Rp({section:e}){return e==="lists"?o.createElement(o.Fragment,null,o.createElement(Op,null),o.createElement(_p,null)):e==="groups"?o.createElement(Gp,null):o.createElement(xb,null)}var zp="reminder:";function Fp(){let e=ye();return g.notifications.onAction(({key:t,action:r,targetItemId:n})=>{if(r!=="click"||!t.startsWith(zp))return;let s=n??t.slice(zp.length).split(":")[0];Xe(e).then(a=>{e.assertActive();let i=a.find(l=>l.id===s);i?.filePath?e.api.workspace.openFile(i.filePath):e.api.commands.executeOwn("open-page",{})}).catch(()=>{})})}var Hi=(e,t=[])=>({type:"object",properties:e,required:t,additionalProperties:!1}),Wi=e=>({type:"string",description:e});async function qi(e,t,r,n){let s=await e.commands.executeOwn(t,r,{...n,autonomous:!0});if(!s.ok)throw new Error(s.error.message);return s.value}function $p(e){return cs([{name:"list_todos",description:"List open tasks from the Todo plugin.",parameters:Hi({}),sideEffect:"read",commandId:"list",run:async(t,r)=>{let s=(await qi(e,"list",{section:"",q:""},r)).filter(a=>a.completed!==!0&&a.status!=="completed");return s.length?s.map(a=>`- [${a.status||"open"}] ${a.title??""} (${a.id??""})`).join(`
`):"No open todos."}},{name:"add_todo",description:"Add a task to the Todo plugin.",parameters:Hi({title:Wi("Task title"),due:Wi("Optional due date YYYY-MM-DD")},["title"]),sideEffect:"write",commandId:"add",run:async(t,r)=>{let n=String(t.title??"");return`Added todo "${(await qi(e,"add",{title:n,due:String(t.due??"")},r)).title||n}".`}},{name:"complete_todo",description:"Mark a Todo task complete by id.",parameters:Hi({id:Wi("Todo id")},["id"]),sideEffect:"write",commandId:"complete",run:async(t,r)=>{let n=String(t.id??"");return`Completed "${(await qi(e,"complete",{query:n},r)).title||n}".`}}])}function Tb(e){Al(e);let t=Sd(e),r=Ud(),n=_l(),s=Cc(),a=vu(),i=ac(e),l=!1,p=e.backend.on("records.eventDeliveryFailed",()=>{l||(l=!0,e.ui.confirm({title:d("workflow.delivery.title"),message:d("workflow.delivery.message"),actions:[{label:d("workflow.delivery.close"),value:"close"}]}).catch(()=>{}).finally(()=>{l=!1}))});su();let c=e.workspace.onOpenOwnLink(E=>{ka(E)});e.registerView("todo.panel",up),e.registerView("todo.file",pp),e.registerView("todo.page",Cp),e.registerView("todo.settings",Rp);let u=vc(e),m=qu(e),h=e.interop.services.provide(us,$p(e)),b=Ec(),v=fu(),T=e.interop.services.subscribe(Do,()=>{}),S=hu(e),O=Fp(),D=ql();return()=>{p(),t(),u(),m(),h(),b(),v(),T(),S(),O(),D(),c(),n(),s(),a(),i(),r()}}var kb={register:Tb},gI=kb;export{gI as default,Tb as register};
