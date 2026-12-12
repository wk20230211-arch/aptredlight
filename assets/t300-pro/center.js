(()=>{
const source='https://aptredlight-wellness.wk20230211.chatgpt.site',admin=location.hash==='#factory'&&location.origin===source;
const $=id=>document.getElementById(id),app=$('app'),err=$('error'),e=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let id,secret,p,stages,types,busy=false;
async function api(op,data={},file){
 const args={op,id,secret,rev:p?.rev,...data};
 let body=JSON.stringify(args),headers={'Content-Type':'application/json'};
 if(file?.size){const f=new FormData();f.set('meta',body);f.set('file',file);body=f;headers={}}
 const res=await fetch(source+'/api/t300-project',{method:'POST',credentials:admin?'same-origin':'omit',cache:'no-store',body,headers});
 if(res.ok&&op==='download')return res.blob();
 const result=await res.json();
 if(!res.ok)throw Error(result.error||'Unable to open project');
 return result;
}
async function run(fn){
 if(busy)return;busy=true;err.textContent='';
 try{await fn()}catch(x){err.textContent=x.message}finally{busy=false}
}
async function list(cursor){
 const {rows,cursor:next}=await api('list',{cursor});
 app.innerHTML=`<h1>Factory projects</h1><details><summary>四周上线计划 · 内部</summary><ol><li>第 1 周 · Yin 和工程核对配置、波长配比、阶梯价与成本，美工和前端复核外壳、开机图与包装样稿。</li><li>第 2 周 · 开发和业务核对询价编号与 ERP 字段映射。工程和业务验证报价、改稿和签样流程。</li><li>第 3 周 · 生产和品质按批次及序列号关联生产影像、老化和测试报告，逐项核对工厂记录。</li><li>第 4 周 · 运营和 Yin 邀请客户试用，跟踪配置提交率、有效询盘率、样品确认率和满意度，再分批扩展型号。</li></ol>当前为人工更新，未同步 ERP。上传前核对客户、型号、版本和隐私信息。</details><p>Only quotes submitted through the T300 PRO configurator appear here.</p><section>${rows.map(r=>`<article>${e(r.company)} · ${e(r.last)} · ${e(r.owner)} · ${e(r.updated.slice(0,10))}<br><button data-id="${e(r.id)}">Open ${e(r.id)}</button></article>`).join('')||'No projects yet.'}<button id="first">Refresh list</button>${next?'<button id="next">Next page</button>':''}</section>`;
 $('first').onclick=()=>run(()=>list());if(next)$('next').onclick=()=>run(()=>list(next));
 app.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>run(()=>{id=b.dataset.id;return load()}))
}
const money=x=>x.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
function card(r){
 return `<article><small>${e(r.at.slice(0,16).replace('T',' '))} UTC · ${e(stages[r.stage])}</small><h3>${e(r.title||r.action)} ${r.kind?'· '+e(r.kind)+' v'+r.version:''}</h3>${r.kind?e(r.action):''} ${e(r.reference)} ${e(r.serial)} ${e(r.owner)} ${e(r.eta)}<p>${e(r.note)}</p>
 ${r.tiers?`<b>Quoted amounts in USD</b><div class="scroll"><table><tr><th>Qty</th><th>Base / unit</th><th>Custom / unit</th><th>Setup</th><th>Freight</th><th>Total</th></tr>${r.tiers.map(([n,b,c,t,f])=>`<tr><td>${n}</td>${[b,c,t,f,n*(b+c)+t+f].map(x=>'<td>'+money(x)+'</td>').join('')}</tr>`).join('')}</table></div>`:''}
 ${r.file?`<button class="light" data-file="${e(r.file)}">Download ${e(r.mime.split('/')[1])}</button>`:''}
 ${r.link?`<a href="${e(r.link)}" target="_blank" rel="noopener noreferrer">Track shipment ↗</a>`:''}</article>`
}
function factory(){return `<section><h2>Factory updates</h2>
<form id="progress"><label>Owner<input required name="owner" maxlength="90" value="${e(p.owner)}"></label><label>Stage ETA<input name="eta" type="date" value="${e(p.eta)}"></label><label>Customer update<input name="note" maxlength="900"></label>${p.stage<11?`<label><input type="checkbox" name="advance"> Advance to ${e(stages[p.stage+1])}</label>`:''}<button>Save progress</button></form>
<details><summary>Publish a version or report</summary><form id="publish"><select aria-label="Type" name="kind">${types.map(x=>'<option>'+e(x)+'</option>').join('')}</select><input name="title" required maxlength="120" placeholder="Document title"><input name="serial" maxlength="120" placeholder="Serial, order or lot number"><textarea name="note" maxlength="1400" placeholder="Customer-visible terms, cost details or notes"></textarea><label id="tiers" hidden>USD · one tier per line. Quantity, base/unit, customization/unit, setup, freight. Enter all five figures.<textarea name="tiers"></textarea></label><label id="link" hidden>Carrier tracking URL<input type="url" name="link"></label><input type="file" name="asset" accept=".pdf,.jpg,.jpeg,.png,.webp,.mp4"><label><input type="checkbox" name="review"> Request approval for this version</label>Publishing replaces any pending review and reopens a completed review at this stage. Upload supporting files first, then submit the final version for approval.<br><button>Publish to customer</button></form></details>
<details><summary>Replace lost access code</summary>Verify the original requester first. The old code will expire immediately.<br><button id="rotate">Replace code</button></details></section>`}
async function load(op=admin?'manage':'read',data={},file){
 ({project:p,stages,types}=await api(op,data,file));
 app.innerHTML=`<div class="bar"><small>T300 PRO / ${e(id)}</small><div><button id="refresh" class="light">Refresh</button> <button id="exit">${admin?'All projects':'Close project'}</button></div></div>
 <h1>${e(p.company||'My Project')}</h1><section><small>STEP ${p.stage+1} / 12</small><h2>${e(stages[p.stage])}</h2><progress value="${p.stage+1}" max="12"></progress><div class="bar"><span>Owner · ${e(p.owner||'Awaiting assignment')}</span><span>Stage ETA · ${e(p.eta||'To confirm')}</span><span>${p.pending!==null?'Review pending':p.approved?'Approved':'Updated '+e(p.updated.slice(0,10))}</span></div></section>
 ${p.pending!==null?`<aside><h2>For your review</h2>${card(p.events[p.pending])}${admin?'Waiting for customer':`<textarea id="decision" placeholder="Describe any changes here" maxlength="800"></textarea><button id="approve">Approve this version</button> <button class="light" id="revise">Request changes</button>`}</aside>`:''}
 <div class="grid"><div><section><b>Project journey</b><ol>${stages.map((s,i)=>`<li class="${i===p.stage?'active':''}">${e(s)} ${i<p.stage?'✓':''}</li>`).join('')}</ol></section>
 ${admin?'':`<section class="hide"><b>Contact your project team</b><textarea id="note" maxlength="800" placeholder="Add a question or reorder details"></textarea><button id="support">Request support</button>${p.stage===11?'<button id="reorder">Request repeat order</button>':''}<p>Requests appear in your project. No payment is taken.</p></section>`}</div>
 <div>${admin?factory():''}<section><h2>Configuration</h2><pre>${e(p.brief)}</pre><button id="print">Print / PDF</button> <button id="duplicate" class="light">Copy to new quote</button></section>
 <section><h2>Project history</h2><input id="filter" placeholder="Find a report, serial number or version" aria-label="Search records"><div id="records">${p.events.slice().reverse().map(card).join('')}</div></section></div></div>`;
 scrollTo(0,0);
 $('refresh').onclick=()=>run(()=>load());$('exit').onclick=()=>admin?run(()=>list()):location.reload();
 $('print').onclick=()=>print();$('duplicate').onclick=()=>{sessionStorage.setItem('t300-copy',JSON.stringify(p.fields));location.href='/products/t300.html#t3request'};
 $('filter').oninput=()=>{for(const a of $('records').children)a.hidden=!a.textContent.toLowerCase().includes($('filter').value.toLowerCase())};
 app.querySelectorAll('[data-file]').forEach(b=>b.onclick=()=>run(async()=>{const blob=await api('download',{file:b.dataset.file}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='T300-'+b.dataset.file+'.'+blob.type.split('/')[1];a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}));
 for(const action of ['approve','revise','support','reorder'])if($(action))$(action).onclick=()=>run(()=>{
 const note=$(['approve','revise'].includes(action)?'decision':'note').value.trim();
 if(!note&&['revise','support'].includes(action))throw Error('Please add a note first.');
 if(action==='approve'&&!confirm('Confirm approval of '+p.events[p.pending].title+' v'+p.events[p.pending].version+'?'))return;
 return load(action,{index:p.pending,note:note||(action==='reorder'?'Please requote the same order.':'')})});
 if(!admin)return;
 $('rotate').onclick=()=>run(async()=>{if(!confirm('Replace the current access code?'))return;const key=Array.from(crypto.getRandomValues(new Uint8Array(24)),v=>v.toString(16).padStart(2,'0')).join('');await load('rotate',{secret:key});prompt('Copy and deliver privately',id+'.'+key)});
 const pub=$('publish');pub.elements.kind.onchange=()=>{$('tiers').hidden=pub.elements.kind.value!=='Quote';$('link').hidden=pub.elements.kind.value!=='Tracking'};
 for(const f of [pub,$('progress')])f.onsubmit=ev=>{ev.preventDefault();run(()=>{
 const d=Object.fromEntries(new FormData(f)),asset=d.asset;delete d.asset;
 if(f===pub){
 if(d.kind!=='Tracking')delete d.link;
 if(d.kind==='Quote'&&d.tiers.trim())d.tiers=d.tiers.trim().split(/\n/).map(row=>row.split(',').map(v=>v.trim()?Number(v):null));else delete d.tiers;
 if(!confirm('Publish this record to the customer?'))return;
 }return load(asset?.size?'file':f.id,d,asset)})}
}
if(admin){app.innerHTML='<a href="/signin-with-chatgpt?return_to=%2Fmy-project.html%23factory">Sign in as factory administrator</a>';run(()=>list())}
else $('unlock').onsubmit=ev=>{ev.preventDefault();[id,secret]=$('unlock').elements.code.value.trim().split('.');run(()=>load())};
addEventListener('pagehide',()=>{app.replaceChildren();secret=p=null});addEventListener('pageshow',ev=>{if(ev.persisted)location.reload()})
})();
