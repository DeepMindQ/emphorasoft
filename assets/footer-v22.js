(()=>{const query=matchMedia('(max-width:700px)');function sync(){document.querySelectorAll('footer.cf-next .cf-group').forEach(d=>d.open=!query.matches)}sync();query.addEventListener('change',sync)})();

/* V23: explicit playback of illustrative engineering models, never real system actions. */
(()=>{'use strict';
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),ns='http://www.w3.org/2000/svg',all=[];
const qs=(r,s)=>[...r.querySelectorAll(s)],clean=s=>s.replace(/\s+/g,' ').trim(),label=n=>clean(n.querySelector('strong,b,h3')?.textContent||n.textContent).replace(/^\d{2}\s*(?:\/\s*)?/,'').slice(0,145);
function controls(root,kind){const b=document.createElement('div');b.className='motion23-controls';b.dataset.motionKind=kind;const play=document.createElement('button');play.type='button';play.textContent='Play flow';const next=document.createElement('button');next.type='button';next.textContent='Next step';const reset=document.createElement('button');reset.type='button';reset.textContent='Replay';const status=document.createElement('span');status.className='motion23-status';status.setAttribute('role','status');status.textContent='Illustrative '+kind+' · ready';b.append(play,next,reset,status);root.after(b);return {b,play,next,reset,status}}
function playback(root,kind,getSteps,render,clear,options={}){
 if(root.dataset.motion23)return;root.dataset.motion23=kind;const ui=controls(root,kind);let index=-1,timer=null,running=false,autoRunning=false,interacted=false;const progress=document.createElement('progress');progress.className='motion25-progress';progress.max=1;progress.value=0;progress.setAttribute('aria-label','Illustrative flow progress');ui.b.append(progress);
 const stop=()=>{clearTimeout(timer);timer=null;running=false;autoRunning=false;ui.play.textContent='Play flow';ui.status.setAttribute('aria-live','polite');options.cancel?.()};
 const steps=()=>getSteps();
 function advance(){const a=steps();if(index+1>=a.length){stop();ui.status.textContent=options.end||'Illustrative flow complete · replay or review the stages.';return false}index++;progress.max=a.length;progress.value=index+1;render(a[index],index,a);ui.status.textContent=(index+1)+' / '+a.length+' · '+a[index].label;return true}
 function run(){if(!running)return;if(advance())timer=setTimeout(run,options.delay||1100)}
 function start(){if(reduce.matches){if(index+1>=steps().length){clear();index=-1}advance();return}if(index+1>=steps().length){clear();index=-1}running=true;ui.play.textContent='Pause flow';run()}
 ui.play.onclick=()=>{interacted=true;running?stop():start()};ui.next.onclick=()=>{interacted=true;stop();if(index+1>=steps().length){clear();index=-1}advance()};ui.reset.onclick=()=>{interacted=true;stop();clear();index=-1;start()};
 if(options.choices){const select=document.createElement('select');select.setAttribute('aria-label','Flow scenario');for(const [v,l] of options.choices){const o=document.createElement('option');o.value=v;o.textContent=l;select.append(o)}ui.b.prepend(select);select.onchange=()=>{stop();clear();index=-1;options.change(select.value);ui.status.textContent='Illustrative '+kind+' · ready'};}
 all.push({stop});if(!new URLSearchParams(location.search).has('manualFlow')&&'IntersectionObserver' in window&&!/AI approval|message sequence|OCI network scenario|database resilience scenario|financial accounting scenario|manufacturing batch scenario|enterprise dependency scenario/.test(kind)){let shown=false;const observer=new IntersectionObserver(entries=>{for(const e of entries){if(!e.isIntersecting){if(autoRunning)stop();continue}if(shown||interacted||reduce.matches||document.hidden||!root.getClientRects().length)continue;shown=true;autoRunning=true;ui.status.setAttribute('aria-live','off');start();}},{threshold:0,rootMargin:'0px 0px -20% 0px'});observer.observe(root);}return ui;
}
function htmlFlow(root,nodes,kind='process flow',opts={}){
 const groups=nodes.map(n=>Array.isArray(n)?n:[n]).filter(g=>g.length);if(groups.length<2||root.dataset.motion23)return;
 const flat=groups.flat();flat.forEach(n=>n.classList.add('motion23-stage'));let token,animation;
 if(!opts.noToken){if(getComputedStyle(root).position==='static')root.style.position='relative';token=document.createElement('span');token.className='motion23-token';token.setAttribute('aria-hidden','true');root.append(token)}
 function cancel(){animation?.cancel();if(token)token.style.visibility='hidden'}
 function clear(){cancel();flat.forEach(n=>n.classList.remove('motion23-current','motion23-complete'))}
 function center(n){const a=n.getBoundingClientRect(),b=root.getBoundingClientRect();return [a.left-b.left+root.scrollLeft+a.width/2-5,a.top-b.top+root.scrollTop+a.height/2-5]}
 playback(root,kind,()=>groups.map((g,i)=>({g,label:opts.labels?.[i]||g.map(label).join(' · ')})),(s,i)=>{cancel();flat.forEach(n=>n.classList.remove('motion23-current'));groups.slice(0,i).flat().forEach(n=>n.classList.add('motion23-complete'));s.g.forEach(n=>n.classList.add('motion23-current'));if(token&&i>0&&!reduce.matches){const a=center(groups[i-1][0]),b=center(s.g[0]);token.style.visibility='visible';animation=token.animate([{transform:'translate('+a[0]+'px,'+a[1]+'px)'},{transform:'translate('+b[0]+'px,'+b[1]+'px)'}],{duration:650,easing:'ease-in-out',fill:'forwards'});animation.onfinish=()=>{token.style.visibility='hidden'}}},clear,{cancel,end:opts.end,delay:opts.delay});
}
function sequence(svg){
 const paths=qs(svg,'path[marker-end]');if(paths.length<4)return;
 const actors=qs(svg,'g').filter(g=>g.querySelector(':scope > rect')&&g.querySelector(':scope > path'));
 const circle=document.createElementNS(ns,'circle');circle.setAttribute('r','5.8');circle.setAttribute('class','motion23-packet motion26-packet');circle.setAttribute('aria-hidden','true');svg.append(circle);
 const trail=Array.from({length:3},(_,i)=>{const n=document.createElementNS(ns,'circle');n.setAttribute('r',String(3-i*.6));n.setAttribute('class','motion26-trail');n.setAttribute('aria-hidden','true');svg.insertBefore(n,circle);return n});
 const dots=[circle,...trail];let scenario='normal',raf=0;const parent=svg.parentElement;
 function cancel(){cancelAnimationFrame(raf);dots.forEach(n=>n.setAttribute('visibility','hidden'))}
 function reset(){cancel();paths.forEach(p=>p.parentElement.classList.remove('motion23-svg-current','motion23-svg-complete','motion26-request','motion26-response','motion26-fault','motion26-review','motion26-recovery','motion26-muted'));actors.forEach(n=>n.classList.remove('motion26-actor'))}
 const indices=()=>scenario==='exception'?[0,1,2,4,...(paths.length>5?[5]:[])]:[0,1,2,3];
 const type=i=>i===2?(scenario==='exception'?'fault':'response'):i===3?'response':i===4?'review':i===5?'recovery':'request';
 function branch(){paths.forEach((p,i)=>p.parentElement.classList.toggle('motion26-muted',!indices().includes(i)))}
 const ui=playback(parent,'message sequence',()=>indices().filter(i=>paths[i]).map(i=>({p:paths[i],type:type(i),label:i===2?(scenario==='exception'?'Fault returned to integration':'Response returned to integration'):i===5?'Recovery authorised by operations (illustrative)':clean(paths[i].parentElement.querySelector('text')?.textContent||'Message')})),(s,i,a)=>{
 cancel();branch();paths.forEach(p=>p.parentElement.classList.remove('motion23-svg-current'));actors.forEach(n=>n.classList.remove('motion26-actor'));a.slice(0,i).forEach(x=>x.p.parentElement.classList.add('motion23-svg-complete'));s.p.parentElement.classList.add('motion23-svg-current','motion26-'+s.type);dots.forEach(n=>n.setAttribute('data-packet-type',s.type));
 const length=s.p.getTotalLength(),end=s.p.getPointAtLength(length);const receiver=actors.find(g=>{const r=g.querySelector('rect').getBBox();return Math.abs(r.x+r.width/2-end.x)<5});
 if(reduce.matches){receiver?.classList.add('motion26-actor');return}
 const start=performance.now(),duration=Math.min(1100,Math.max(700,length*2.5));function frame(t){const f=Math.min(1,(t-start)/duration);dots.forEach((n,k)=>{const v=f-k*.075;if(v<0){n.setAttribute('visibility','hidden');return}const p=s.p.getPointAtLength(length*Math.min(1,v));n.setAttribute('cx',p.x);n.setAttribute('cy',p.y);n.setAttribute('visibility','visible')});if(f<1)raf=requestAnimationFrame(frame);else{cancel();receiver?.classList.add('motion26-actor')}}raf=requestAnimationFrame(frame)
 },reset,{choices:[['normal','Successful response'],['exception','Exception and review']],change:v=>{scenario=v;branch()},cancel,delay:1450,end:'Illustrative message path complete. No live requests sent.'});
 cancel();branch();if(ui){const legend=document.createElement('div');legend.className='motion26-legend';for(const [k,l] of [['request','Request'],['response','Response'],['fault','Fault'],['review','Review'],['recovery','Recovery']]){const n=document.createElement('span');n.dataset.packetType=k;n.textContent=l;legend.append(n)}ui.b.append(legend)}
}
function theme(root){const svg=root.querySelector('svg');if(!svg)return;const nodes=qs(svg,'g').filter(g=>g.querySelector(':scope > rect')&&g.querySelector(':scope > text'));if(nodes.length<2)return;const packet=document.createElementNS(ns,'circle');packet.setAttribute('r','4.2');packet.setAttribute('class','motion23-packet');packet.setAttribute('visibility','hidden');packet.setAttribute('aria-hidden','true');svg.append(packet);let raf=0;const cancel=()=>{cancelAnimationFrame(raf);packet.setAttribute('visibility','hidden')};const clear=()=>{cancel();nodes.forEach(g=>g.classList.remove('motion23-svg-current'))};playback(svg,'business process',()=>nodes.map(g=>({g,label:clean(qs(g,'text').at(-1)?.textContent||'Stage')})),(s,i)=>{clear();s.g.classList.add('motion23-svg-current');if(i===0||reduce.matches)return;const a=nodes[i-1].querySelector('rect').getBBox(),b=s.g.querySelector('rect').getBBox();const x1=a.x+a.width,y1=a.y+a.height/2,x2=b.x,y2=b.y+b.height/2,start=performance.now();packet.setAttribute('visibility','visible');function frame(t){const f=Math.min(1,(t-start)/600);packet.setAttribute('cx',x1+(x2-x1)*f);packet.setAttribute('cy',y1+(y2-y1)*f);if(f<1)raf=requestAnimationFrame(frame);else packet.setAttribute('visibility','hidden')}raf=requestAnimationFrame(frame)},clear,{cancel,delay:1100});}
function timeline(root,selector){const bars=qs(root,selector);const ranges=bars.map(n=>{const m=n.style.gridColumn.match(/(\d+)\s*\/\s*span\s*(\d+)/);return m?{n,start:+m[1],end:+m[1]+ +m[2]-1,label:label(n.closest('.v7-gantt-row')||n.parentElement)}:null}).filter(Boolean);if(!ranges.length)return;const max=Math.max(...ranges.map(x=>x.end));const clear=()=>ranges.forEach(x=>x.n.classList.remove('motion23-gantt-active','motion23-gantt-past'));playback(root,'programme timeline',()=>Array.from({length:max},(_,i)=>({week:i+1,label:'Period '+(i+1)+' · '+(ranges.filter(x=>x.start<=i+1&&x.end>=i+1).map(x=>x.label).join(' / ')||'No scheduled workstream')})),s=>{clear();ranges.forEach(x=>{if(x.start<=s.week&&x.end>=s.week)x.n.classList.add('motion23-gantt-active');else if(x.end<s.week)x.n.classList.add('motion23-gantt-past')})},clear,{delay:850});}
function cloud27(root){
const nodes=qs(root,'[data-cloud27]');if(nodes.length!==6)return;
const grid=root.querySelector('.cloud27-nodes'),token=document.createElement('span');token.className='cloud27-packet';token.setAttribute('aria-hidden','true');grid.append(token);
let scenario='normal',anim=null;const cancel=()=>{anim?.cancel();token.hidden=true};const clear=()=>{cancel();nodes.forEach(n=>n.classList.remove('cloud27-active','cloud27-done','cloud27-denied'))};
const normal=[[0,'Enterprise request'],[1,'Private connectivity and routing'],[2,'Network policy permits traffic'],[3,'Load balancer selects a healthy backend'],[4,'Application validates request'],[5,'Authorised database access'],[4,'Database response to application'],[3,'Application response to load balancer'],[2,'Return through approved network path'],[1,'Route return traffic'],[0,'Enterprise receives response']];
const denied=[[0,'Enterprise request'],[1,'Private connectivity and routing'],[2,'Network policy denies connection — no workload or database access']];
const steps=()=> (scenario==='normal'?normal:denied).map(([n,label])=>({n,label}));
const center=n=>{const a=n.getBoundingClientRect(),b=grid.getBoundingClientRect();return [a.left-b.left+a.width/2-5,a.top-b.top+a.height/2-5]};
const ui=playback(root,'OCI network scenario',steps,(s,i,a)=>{cancel();nodes.forEach(n=>n.classList.remove('cloud27-active','cloud27-denied'));if(i===0)nodes.forEach(n=>n.classList.remove('cloud27-done'));a.slice(0,i).forEach(x=>nodes[x.n].classList.add('cloud27-done'));const target=nodes[s.n];target.classList.add('cloud27-active');if(scenario==='denied'&&s.n===2)target.classList.add('cloud27-denied');if(i===0||reduce.matches)return;const from=center(nodes[a[i-1].n]),to=center(target);token.hidden=false;anim=token.animate([{transform:'translate('+from[0]+'px,'+from[1]+'px)'},{transform:'translate('+to[0]+'px,'+to[1]+'px)'}],{duration:750,easing:'ease-in-out',fill:'forwards'});anim.onfinish=()=>{token.hidden=true};},clear,{choices:[['normal','Permitted request and response'],['denied','Denied network connection']],change:v=>{scenario=v},cancel,delay:1300,end:'Scenario complete. No live network traffic generated.'});cancel();
}
qs(document,'.cloud27:not(.db28):not(.fin29):not(.supply30):not(.enterprise31)').forEach(cloud27);
function db28(root){
 const nodes=qs(root,'[data-db28]'),grid=root.querySelector('.db28-nodes'),a=root.querySelector('[data-db28-role=a]'),b=root.querySelector('[data-db28-role=b]');if(nodes.length!==6)return;
 const token=document.createElement('span');token.className='cloud27-packet';token.setAttribute('aria-hidden','true');grid.append(token);let scenario='replicate',anim;
 const cancel=()=>{anim?.cancel();token.hidden=true};
 const clear=()=>{cancel();nodes.forEach(n=>n.classList.remove('cloud27-active','cloud27-done','cloud27-denied'));a.textContent='A: Primary';b.textContent='B: Standby'};
 const scenarios={replicate:[[0,'Application submits transaction'],[1,'Primary processes transaction and generates redo'],[2,'Redo transported to standby'],[3,'Standby applies available redo']],failover:[[1,'Primary becomes unavailable','failed'],[3,'Assess standby readiness and potential data loss'],[3,'Isolate old primary; authorise failover'],[3,'Promote standby after approval','promoted'],[0,'Reconnect application to new primary','promoted']],restore:[[4,'Select validated backup and available archived redo'],[5,'Restore backup to isolated environment'],[5,'Recover to selected consistent point'],[5,'Validate integrity and application readiness'],[0,'Release service only after acceptance']]};
 const steps=()=>scenarios[scenario].map(([n,label,state])=>({n,label,state}));
 const center=n=>{const x=n.getBoundingClientRect(),y=grid.getBoundingClientRect();return [x.left-y.left+x.width/2-5,x.top-y.top+x.height/2-5]};
 playback(root,'database resilience scenario',steps,(s,i,list)=>{cancel();if(i===0)clear();nodes.forEach(n=>n.classList.remove('cloud27-active'));list.slice(0,i).forEach(x=>nodes[x.n].classList.add('cloud27-done'));nodes[s.n].classList.add('cloud27-active');if(s.state==='failed'){nodes[1].classList.add('cloud27-denied');a.textContent='A: Unavailable'}if(s.state==='promoted'){a.textContent='A: Isolated';b.textContent='B: New primary'}if(i===0||reduce.matches||list[i-1].n===s.n||scenario==='failover'&&s.n===3)return;const from=center(nodes[list[i-1].n]),to=center(nodes[s.n]);token.hidden=false;anim=token.animate([{transform:'translate('+from[0]+'px,'+from[1]+'px)'},{transform:'translate('+to[0]+'px,'+to[1]+'px)'}],{duration:750,easing:'ease-in-out',fill:'forwards'});anim.onfinish=()=>{token.hidden=true}},clear,{choices:[['replicate','Redo replication'],['failover','Controlled failover'],['restore','Backup and recovery']],change:v=>{scenario=v},cancel,delay:1500,end:'Illustrative scenario complete. No live database changed.'});cancel();
}
qs(document,'.db28').forEach(db28);
function fin29(root){
 const nodes=qs(root,'[data-fin29]'),grid=root.querySelector('.fin29-nodes');if(nodes.length!==6)return;
 const token=document.createElement('span');token.className='cloud27-packet';token.setAttribute('aria-hidden','true');grid.append(token);let scenario='normal',anim;
 const out=(k,v)=>root.querySelector('[data-fin29-out="'+k+'"]').textContent=v;
 const cancel=()=>{anim?.cancel();token.hidden=true};
 const clear=()=>{cancel();nodes.forEach(n=>n.classList.remove('cloud27-active','cloud27-done','cloud27-denied'));out('expense','0');out('payable','0');out('gl','0');out('diff','Not assessed');out('status','Not processed')};
 const normal=[[0,'Receive illustrative USD 1,000 supplier invoice'],[1,'Validate invoice and duplicate controls'],[2,'Create balanced subledger journal: debit expense, credit payable'],[3,'Transfer and post approved journal to general ledger'],[4,'Reconcile subledger payable to posted GL payable: difference USD 0'],[5,'Review evidence before financial close']];
 const duplicate=[[0,'Receive duplicate invoice candidate'],[1,'Duplicate detected: hold invoice before accounting and posting']];
 const steps=()=> (scenario==='normal'?normal:duplicate).map(([n,label])=>({n,label}));
 const center=n=>{const a=n.getBoundingClientRect(),b=grid.getBoundingClientRect();return [a.left-b.left+a.width/2-5,a.top-b.top+a.height/2-5]};
 playback(root,'financial accounting scenario',steps,(s,i,list)=>{cancel();if(i===0)clear();nodes.forEach(n=>n.classList.remove('cloud27-active'));list.slice(0,i).forEach(x=>nodes[x.n].classList.add('cloud27-done'));nodes[s.n].classList.add('cloud27-active');if(scenario==='duplicate'&&i===1){nodes[s.n].classList.add('cloud27-denied');out('status','Held — duplicate')}else if(scenario==='normal'){out('status',['Received','Validated','Balanced subledger','Posted','Reconciled','Ready for close review'][i]);if(i>=2){out('expense','1,000');out('payable','1,000')}if(i>=3)out('gl','1,000');if(i>=4)out('diff','0');}if(i===0||reduce.matches)return;const from=center(nodes[list[i-1].n]),to=center(nodes[s.n]);token.hidden=false;anim=token.animate([{transform:'translate('+from[0]+'px,'+from[1]+'px)'},{transform:'translate('+to[0]+'px,'+to[1]+'px)'}],{duration:750,easing:'ease-in-out',fill:'forwards'});anim.onfinish=()=>{token.hidden=true}},clear,{choices:[['normal','Accepted supplier invoice'],['duplicate','Duplicate invoice hold']],change:v=>{scenario=v},cancel,delay:1500,end:'Illustrative accounting scenario complete. No live ledger changed.'});clear();
}
qs(document,'.fin29').forEach(fin29);
function supply30(root){
 const nodes=qs(root,'[data-supply30]'),grid=root.querySelector('.supply30-nodes');if(nodes.length!==8)return;
 const token=document.createElement('span');token.className='cloud27-packet';token.setAttribute('aria-hidden','true');grid.append(token);
 let scenario='accepted',anim;
 const out=(k,v)=>root.querySelector('[data-supply30-out="'+k+'"]').textContent=String(v);
 const cancel=()=>{anim?.cancel();token.hidden=true};
 const clear=()=>{cancel();nodes.forEach(n=>n.classList.remove('cloud27-active','cloud27-done','cloud27-denied'));['wip','quarantine','available','shipped'].forEach(k=>out(k,0));out('state','Awaiting scenario')};
 const accepted=['Plan demand for 100 finished units','Receive required production materials','Issue materials to work order','Complete production; 100 units awaiting quality release','Quality inspection passed; release batch','Move 100 accepted units into available stock','Dispatch 100 units against customer demand','Reconcile batch quantities: 100 produced and 100 dispatched'];
 const rejected=[...accepted.slice(0,4),'Quality inspection failed; quarantine all 100 units'];
 const steps=()=> (scenario==='accepted'?accepted:rejected).map((label,n)=>({n,label}));
 const center=n=>{const a=n.getBoundingClientRect(),b=grid.getBoundingClientRect();return [a.left-b.left+a.width/2-5,a.top-b.top+a.height/2-5]};
 playback(root,'manufacturing batch scenario',steps,(s,i,list)=>{cancel();if(i===0)clear();nodes.forEach(n=>n.classList.remove('cloud27-active'));list.slice(0,i).forEach(x=>nodes[x.n].classList.add('cloud27-done'));nodes[s.n].classList.add('cloud27-active');out('state',s.label);out('wip',i===2||i===3?100:0);if(i===4&&scenario==='rejected'){nodes[s.n].classList.add('cloud27-denied');out('quarantine',100)}if(scenario==='accepted'){if(i===4||i===5)out('available',100);if(i>=6){out('available',0);out('shipped',100)}}if(i===0||reduce.matches)return;const from=center(nodes[list[i-1].n]),to=center(nodes[s.n]);token.hidden=false;anim=token.animate([{transform:'translate('+from[0]+'px,'+from[1]+'px)'},{transform:'translate('+to[0]+'px,'+to[1]+'px)'}],{duration:750,easing:'ease-in-out',fill:'forwards'});anim.onfinish=()=>{token.hidden=true}},clear,{choices:[['accepted','Accepted production batch'],['rejected','Quality rejection / quarantine']],change:v=>{scenario=v},cancel,delay:1500,end:'Illustrative manufacturing scenario complete. No live inventory changed.'});clear();
}
qs(document,'.supply30').forEach(supply30);
function enterprise31(root){
 const nodes=qs(root,'[data-enterprise31]'),grid=root.querySelector('.enterprise31-nodes'),status=root.querySelector('[data-enterprise31-status]');if(nodes.length!==9)return;
 const map=new Map(nodes.map(n=>[n.dataset.enterprise31,n])),token=document.createElement('span');token.className='cloud27-packet';token.setAttribute('aria-hidden','true');grid.append(token);let scenario='order',anim;
 const scenarios={
 order:[['netsuite','Capture order in the designated operational ERP'],['integration','Validate and map order events using governed interfaces'],['scm','Coordinate fulfilment where a separate SCM platform is in scope'],['integration','Return dispatch confirmation and reconcile event identifiers'],['netsuite','Update the designated order system and financial records']],
 plan:[['fusion-erp','Extract approved actuals from the financial ledger'],['integration','Validate mappings and transfer approved financial data'],['epm','Reconcile actuals and update planning assumptions']],
 people:[['hcm','Approve workforce records and permitted changes'],['integration','Map authorised workforce cost data'],['epm','Apply approved workforce assumptions to planning']],
 ai:[['database','Identify curated data with authorised access'],['ai','Retrieve permitted evidence and generate a recommendation'],['ai','Stop at human review; no consequential action executed']],
 cloud:[['oci','Review identity, network and workload boundaries'],['database','Evaluate permitted database connectivity and recovery objectives'],['integration','Validate interface connectivity and access controls']]
 };
 const cancel=()=>{anim?.cancel();token.hidden=true};
 const clear=()=>{cancel();nodes.forEach(n=>n.classList.remove('cloud27-active','cloud27-done','enterprise31-unused'));status.textContent='Choose a scenario and play or step through the architecture.'};
 const steps=()=>scenarios[scenario].map(([id,label])=>({id,label}));
 const center=n=>{const a=n.getBoundingClientRect(),b=grid.getBoundingClientRect();return [a.left-b.left+a.width/2-5,a.top-b.top+a.height/2-5]};
 playback(root,'enterprise dependency scenario',steps,(s,i,list)=>{cancel();if(i===0)clear();const used=new Set(list.map(x=>x.id));nodes.forEach(n=>{n.classList.remove('cloud27-active');n.classList.toggle('enterprise31-unused',!used.has(n.dataset.enterprise31))});list.slice(0,i).forEach(x=>map.get(x.id).classList.add('cloud27-done'));const target=map.get(s.id);target.classList.add('cloud27-active');status.textContent=s.label;if(i===0||reduce.matches||list[i-1].id===s.id||scenario==='cloud')return;const from=center(map.get(list[i-1].id)),to=center(target);token.hidden=false;anim=token.animate([{transform:'translate('+from[0]+'px,'+from[1]+'px)'},{transform:'translate('+to[0]+'px,'+to[1]+'px)'}],{duration:750,easing:'ease-in-out',fill:'forwards'});anim.onfinish=()=>{token.hidden=true}},clear,{choices:[['order','Order fulfilment'],['plan','Finance to planning'],['people','Workforce planning'],['ai','Governed AI recommendation'],['cloud','Cloud dependency review']],change:v=>{scenario=v},cancel,delay:1600,end:'Illustrative dependency review complete. No live system changed.'});clear();
}
qs(document,'.enterprise31').forEach(enterprise31);



qs(document,'.v7-sequence').forEach(sequence);
qs(document,'[data-theme-art]').forEach(r=>{if(r.querySelector('svg'))theme(r);else if(r.querySelector('.gd-process'))htmlFlow(r.querySelector('.gd-process'),qs(r,'.gd-process>li'),'business process')});
for(const [selector,nodes,kind] of [['.tech-flow','.tech-node','reference architecture'],['.v7-lineage','button','data lineage'],['.v7-valuechain','button','value chain'],['.v7-swim','.v7-task','transaction swimlane'],['.p13-swim','span:not(:empty)','transaction swimlane'],['.p13-nodes,.p13-lifecycle,.p13-journey,.p13-lineage,.p13-stack','.p13-node','practice process'],['.ec14-flow','.ec14-node','delivery process'],['.f12-contract-foot','span','message contract'],['.gf-ns-path',':scope > div','order-to-cash'],['.gf-mobile-lanes','li','mobile order-to-cash'],['.gm-chain ol','li','manufacturing value chain'],['.gd-milestones','article','delivery methodology'],['.gr-figure ol','li','reconciliation hierarchy']]){
 qs(document,selector).forEach(r=>htmlFlow(r,qs(r,nodes).filter(n=>clean(n.textContent)!=='·'),kind,{noToken:false}));
}
qs(document,'.f12-fin-visual').forEach(r=>{const flow=qs(r,'.f12-fin-flow');htmlFlow(r,[qs(flow[0]||r,':scope > div'),...qs(r,'.f12-fin-wide'),qs(flow[1]||r,':scope > div')],'accounting flow',{noToken:true})});
qs(document,'.gf-ledger').forEach(r=>htmlFlow(r,[qs(r,'.gf-ledger-inputs>div'),...qs(r,'.gf-ledger-stage')],'accounting flow',{noToken:true}));
qs(document,'.f12-cloud-map').forEach(r=>{const n=qs(r,'.f12-cloud-top>span');htmlFlow(r,[n[0],n[1],qs(r,'.f12-cloud-spokes>article')].filter(Boolean),'cloud design boundaries',{noToken:true,labels:['Enterprise connectivity','Routing hub','Separate workload, network and data boundaries']})});
qs(document,'.gf-topology').forEach(r=>htmlFlow(r,[qs(r,'.gf-top-entry>span:not(.gf-top-arrow)').slice(0,1),r.querySelector('[data-cloud=connectivity]'),qs(r,'.gf-top-spokes button')].filter(Boolean),'cloud design boundaries',{noToken:true,labels:['Enterprise network','Approved routing','Workload, data and governance boundaries']}));
qs(document,'.f12-ai-visual').forEach(r=>{const gate=r.querySelector('.f12-ai-gate');if(gate)gate.dataset.motionGate='';htmlFlow(r,[qs(r,'.f12-ai-source:first-of-type span').length?qs(r,'.f12-ai-source:first-of-type span'):qs(r,'.f12-ai-source').slice(0,1),r.querySelector('.f12-ai-core'),gate].filter(Boolean),'AI approval boundary',{noToken:true,end:'Paused at policy and human review. No action authorised.'})});
qs(document,'.v7-gantt').forEach(r=>timeline(r,'.v7-timeline i'));qs(document,'.p13-roadmap').forEach(r=>timeline(r,'i'));
// Capability topology grids are not sequential data flows; animate actual selected component only.
for(const root of qs(document,'.v7-arch,.v7-topology,.v7-governance'))root.addEventListener('click',e=>{const b=e.target.closest('button[data-info]');if(!b)return;b.classList.remove('motion23-state-flash');void b.offsetWidth;b.classList.add('motion23-state-flash')});
// Actual simulated agent state controls remain authoritative. Never auto-approve or advance the underlying state.
for(const root of qs(document,'.v7-agent-flow,.e11-agent')){const nodes=qs(root,'[data-agent-stage],[data-step]');nodes.forEach(n=>n.classList.add('motion23-stage'));const update=()=>{nodes.forEach((n,i)=>{n.classList.remove('motion23-state-flash','motion23-current','motion23-complete');if(n.classList.contains('done')){n.classList.add('motion23-complete');if(!reduce.matches){n.animate([{boxShadow:'inset 0 0 0 2px #80d8e8'},{boxShadow:'inset 0 0 0 2px transparent'}],{duration:600,delay:i*220,fill:'none'})}}if(n.classList.contains('wait')||n.classList.contains('waiting')){n.dataset.motionGate='';n.classList.add('motion23-current')}})};new MutationObserver(update).observe(root,{subtree:true,childList:true,characterData:true});update()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)all.forEach(x=>x.stop())});reduce.addEventListener('change',()=>all.forEach(x=>x.stop()));
})();

/* V33: one-shot, non-blocking editorial reveals. Content is never hidden. */
(()=>{'use strict';
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 if(!('IntersectionObserver' in window)||!Element.prototype.animate)return;
 const selector='main .v7-heading,main .f12-heading,main .tech-intro,main .es-intro,main .e11-trust-head,main .arch32-figure,main .related-grid,main .cd-grid,main .es-capabilities';
 const targets=[...document.querySelectorAll(selector)].filter(n=>!n.closest('[hidden],footer,.motion23-controls,.client-marquee'));
 const animations=new Set(),seen=new WeakSet();let observer;
 const cancel=()=>{animations.forEach(a=>a.cancel());animations.clear()};
 function reveal(n){
   if(seen.has(n)||reduce.matches||document.hidden)return;
   seen.add(n);n.dataset.reveal33='seen';observer.unobserve(n);
   const items=n.matches('.related-grid,.cd-grid,.es-capabilities')?[...n.children].slice(0,6):[n];
   items.forEach((el,i)=>{if(el.getBoundingClientRect().width===0)return;
     const a=el.animate([{opacity:.78,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:460,delay:i*55,easing:'cubic-bezier(.2,.65,.3,1)',fill:'none'});animations.add(a);a.onfinish=a.oncancel=()=>animations.delete(a);
   });
 }
 observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)reveal(e.target)}),{threshold:0,rootMargin:'0px 0px -8% 0px'});
 function sync(){cancel();observer.disconnect();if(!reduce.matches)targets.filter(n=>!seen.has(n)).forEach(n=>observer.observe(n))}
 reduce.addEventListener('change',sync);document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel();else sync()});
 document.addEventListener('focusin',e=>{const n=e.target.closest(selector);if(n){seen.add(n);observer.unobserve(n);cancel()}});
 sync();
})();
