
{
const $=id=>document.getElementById(id);
const EASE='var(--m-ease,cubic-bezier(.3,.7,.1,1))', SPR='var(--m-spring,linear(0,0.05,0.17,0.324,0.485,0.635,0.765,0.87,0.948,1.003,1.038,1.057,1.063,1.061,1.055,1.045,1.035,1.025,1.017,1.01,1.004,1.001,0.998,0.997,1))', IO='cubic-bezier(.5,0,.1,1)';
const NUM=`@property --n{syntax:'<integer>';inherits:false;initial-value:0}
.$ .num::after{--n:var(--to);counter-reset:n var(--n);content:counter(n)}
@keyframes $-count{from{--n:var(--from,0)}}`;
const KPI=`.$ .kpi b{display:block;font-size:44px;line-height:1.15;font-weight:600}
.$ .kpi span{font-size:14px;color:#C3D0E4}`;
const DUO=`.$ .duo{display:grid;grid-template-columns:1fr 1fr;gap:20px clamp(16px,6vw,48px)}
.$ .duo h4{margin:0 0 14px;font-size:14px;font-weight:400;color:#C3D0E4}`;
/* small report page used by the camera and layout moves */
const PGC=`.$ .pg{position:relative;width:440px;height:264px;background:#11295A;overflow:hidden}
.$ .side{position:absolute;left:0;top:0;bottom:0;width:48px;background:#1A3873}
.$ .bar{position:absolute;left:56px;right:8px;top:8px;height:28px;background:#1A3873}
.$ .body{position:absolute;left:56px;right:8px;top:44px;bottom:8px;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:66px 1fr;gap:8px}
.$ .body>div{background:#1A3873;padding:8px 10px;font-size:13px;line-height:1.3;color:#C3D0E4}
.$ .body b{display:block;font-size:22px;line-height:1.2;color:#fff;font-weight:600}
.$ .body .wide{grid-column:span 3;display:flex;align-items:flex-end;gap:6px}
.$ .wide i{flex:1;background:#4C8DFF}`;
const HB=[22,48,86,92,88,84,83,80,70,58,35,18].map(h=>`<i style='height:${h}%'></i>`).join('');
const PGB=`<div class='body'><div class='k1'>Requests<b>1,284</b></div><div class='k2'>Avg / Day<b>578</b></div><div class='k3'>Online<b>92%</b></div><div class='wide'>${HB}</div></div>`;
const PG=(extra='')=>`<div class='pg'><div class='side'></div><div class='bar'></div>${PGB}${extra}</div>`;
const H1=[9,22,48,86,92,88,84,83,80,70,58,35,18,12,8,6,4],H2=[14,24,30,40,44,46,60,74,66,52,40,30,22,14,10,6,4];
const hb=()=>H2.map((b,i)=>`<i class='${b===74?'pk':''}' style='--a:${H1[i]};--b:${b};--i:${i}'></i>`).join('');
const cal=f=>{let s='';for(let r=0;r<5;r++)for(let c=0;c<7;c++){const n=r*7+c+1;s+=n>30?'<i></i>':`<i class='d${n===13?' now':''}' style='--w:${f(r,c)}ms'>${n}</i>`}return s};
const ring=(p,n)=>`<figure><div class='ring'><svg viewBox='0 0 100 100'><circle cx='50' cy='50' r='43'/><circle class='arc${p===100?' done':''}' style='--p:${p}' cx='50' cy='50' r='43' pathLength='100'/></svg><b class='num' style='--to:${p}'></b>${p===100?"<svg class='tick' viewBox='0 0 26 26'><circle cx='13' cy='13' r='13'/><path d='M7.5 13.5l3.6 3.4 7.4-7.6'/></svg>":''}</div><figcaption>${n}</figcaption></figure>`;
const RING=`.$ .ring{position:relative;width:112px;height:112px;margin:auto}
.$ .ring>svg:first-child{width:100%;height:100%;transform:rotate(-90deg)}
.$ circle{fill:none;stroke:#1F3E7C;stroke-width:9}
.$ .arc{stroke:#F5C542;stroke-dasharray:var(--p) 100;animation:$-draw .7s ${EASE} backwards}
.$ .arc.done{stroke:#39C47A}
.$ .ring b{position:absolute;inset:0;display:grid;place-items:center;grid-auto-flow:column;justify-content:center;font-size:24px;font-weight:600}
.$ .num::after{animation:$-count .7s ${EASE} backwards;content:counter(n) '%'}
@keyframes $-draw{from{stroke-dasharray:0 100}}`;
const chg=(v)=>`IF(ISBLANK(${v}), "No prior comparison", SWITCH(SIGN(${v}), 1, "▲ ", -1, "▼ ", "") & FORMAT(ABS(${v}), "0%"))`;
const cls=(v)=>`SWITCH(SIGN(${v}), 1, "up", -1, "down", "flat")`;

const P=[
{g:7,id:'my-slide',name:'Converted slide',lead:'Animate it in PowerPoint, then open the file here. You get a measure that plays the same steps in Power BI.',f:{},css:'',html:'',v:{},dax:' '},
];
const G=['Built in the report','From the motion library','Covered by a built one','Video only','Numbers and levels','Trends and limits','Compare and explain','From PowerPoint'],ORD=[7,4,5,6,1,0,2,3];
const RET=['highlight-sweep','morph-button','wheel-pie'];P.sort((a,b)=>ORD.indexOf(a.g)-ORD.indexOf(b.g)||RET.includes(a.id)-RET.includes(b.id));

/* ===== PowerPoint converter: reads a .pptx in the browser, nothing is uploaded ===== */
const EF={appear:'Appear',fade:'Fade',fly:'Fly In',float:'Float In',wipe:'Wipe',split:'Split',wheel:'Wheel',zoom:'Zoom',turn:'Grow & Turn',swivel:'Swivel',bounce:'Bounce',pulse:'Pulse',grow:'Grow/Shrink',spin:'Spin',color:'Fill Color',dim:'Transparency',path:'Motion Path'};
const ENT={1:'appear',2:'fly',7:'fly',10:'fade',9:'fade',12:'wipe',16:'split',17:'zoom',19:'swivel',20:'wheel',21:'wheel',22:'wipe',23:'zoom',26:'bounce',29:'fly',30:'float',31:'turn',37:'float',42:'float',45:'swivel',47:'float',53:'zoom'};
const EMP={1:'color',19:'color',6:'grow',8:'spin',9:'dim',26:'pulse',28:'grow',32:'pulse'};
const DIRS={fly:['bottom','left','right','top'],wipe:['bottom','left','right','top'],float:['up','down'],split:['vertical','horizontal']};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const r1=n=>+n.toFixed(2);
const slug=(s,used)=>{let b=s.replace(/^!+/,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').replace(/^(\d)/,'o$1')||'object',k=b,n=2;while(used.has(k))k=b+'-'+n++;used.add(k);return k};
const PO=(name,x,y,w,h,o={})=>({id:name,name,x:x/9.6,y:y/5.4,w:w/9.6,h:h/5.4,fill:o.fill,radius:0,paras:o.t?[{t:o.t,sz:o.sz,b:o.b,c:o.c||'#FFFFFF'}]:[],anchor:'ctr',rot:0});
const ST=(o,eff,start,dur,delay=0,dir)=>({o,kind:'in',eff,start,dur,delay,dir});
const SAMPLE=(()=>{const hs=[120,112,132,150,190],bar=(i,x,y,w,h)=>PO('Bar '+(i+1),x,y,w,h,{fill:i===4?'#F5C542':'#4C8DFF'});
  return{name:'Sample slide',ratio:9/16,w:12192000,slides:[
  {bg:'#11295A',objs:[PO('Title',48,28,860,60,{t:'Friday carried the week',sz:32,b:1}),PO('Card',48,120,300,340,{fill:'#1A3873'}),PO('Value',72,200,252,90,{t:'1,284',sz:54,b:1}),PO('Label',72,290,252,40,{t:'Requests this week',sz:18,c:'#C3D0E4'}),...hs.map((h,i)=>bar(i,400+i*102,440-h*1.5,82,h*1.5)),PO('Callout',400,468,510,40,{t:'Friday was 27% above Thursday',sz:20,c:'#F5C542'})],
   steps:[ST('Title','fade','after',.4),ST('Card','wipe','after',.4,0,'left'),ST('Value','zoom','with',.4,.2),ST('Label','fade','with',.3,.4),...hs.map((h,i)=>ST('Bar '+(i+1),'wipe',i?'with':'after',.4,i*.08,'bottom')),ST('Callout','float','after',.4,0,'up')]},
  {bg:'#11295A',objs:[PO('Title',48,28,860,60,{t:'Friday carried the week',sz:32,b:1}),PO('Card',48,120,864,340,{fill:'#1A3873'}),PO('Value',72,136,200,60,{t:'1,284',sz:36,b:1}),PO('Label',240,146,300,40,{t:'Requests this week',sz:18,c:'#C3D0E4'}),...hs.map((h,i)=>bar(i,84+i*166,440-h*1.2,128,h*1.2)),PO('Callout',400,468,510,40,{t:'Friday was 27% above Thursday',sz:20,c:'#F5C542'})],steps:[],dur:1}]}})();
let deck=SAMPLE,sl=0,mode='play',smooth=true,mdur=1,note='';

const unzip=async buf=>{const v=new DataView(buf),u=new Uint8Array(buf);let e=buf.byteLength-22;while(e>=0&&v.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw Error('That file is not a .pptx. Save it as PowerPoint Presentation (.pptx) and try again.');
  const m=new Map();let p=v.getUint32(e+16,true);for(let i=v.getUint16(e+10,true);i--;){const nl=v.getUint16(p+28,true),n=new TextDecoder().decode(u.subarray(p+46,p+46+nl));m.set(n,[v.getUint16(p+10,true),v.getUint32(p+20,true),v.getUint32(p+42,true)]);p+=46+nl+v.getUint16(p+30,true)+v.getUint16(p+32,true)}
  return async n=>{const q=m.get(n);if(!q)return null;const[mt,cs,o]=q,s=o+30+v.getUint16(o+26,true)+v.getUint16(o+28,true),d=u.subarray(s,s+cs);const t=mt?await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text():new TextDecoder().decode(d);return new DOMParser().parseFromString(t,'application/xml')}};
const all=(n,t)=>n?[...n.getElementsByTagNameNS('*',t)]:[],one=(n,t)=>all(n,t)[0],kid=(n,t)=>n?[...n.children].find(c=>c.localName===t):undefined,num=(n,a,d=0)=>n&&n.hasAttribute(a)?+n.getAttribute(a):d;
const readDeck=async file=>{
  const get=await unzip(await file.arrayBuffer()),pres=await get('ppt/presentation.xml');if(!pres)throw Error('No slides were found in that file. If it is password protected, remove the password first.');
  const rels=async p=>{const d=await get(p.replace(/([^/]+)$/,'_rels/$1.rels'));return d?all(d,'Relationship').map(r=>({id:r.getAttribute('Id'),type:r.getAttribute('Type').split('/').pop(),to:new URL(r.getAttribute('Target'),'http://x/'+p).pathname.slice(1)})):[]};
  const W=num(one(pres,'sldSz'),'cx',12192000),H=num(one(pres,'sldSz'),'cy',6858000),pr=await rels('ppt/presentation.xml');
  const out={name:file.name,ratio:H/W,w:W,slides:[]};
  for(const si of all(pres,'sldId').slice(0,60)){const rid=[...si.attributes].find(a=>a.localName==='id'&&a.prefix)?.value,path=pr.find(r=>r.id===rid)?.to;if(!path)continue;
    const doc=await get(path),lp=(await rels(path)).find(r=>r.type==='slideLayout')?.to,lay=lp&&await get(lp),mp=lp&&(await rels(lp)).find(r=>r.type==='slideMaster')?.to,mas=mp&&await get(mp),tp=mp&&(await rels(mp)).find(r=>r.type==='theme')?.to,th=tp&&await get(tp);
    const sch={};for(const c of one(th,'clrScheme')?.children||[]){const x=c.firstElementChild;sch[c.localName]=x?.getAttribute('lastClr')||x?.getAttribute('val')}
    const cm=one(mas,'clrMap');const col=n=>{const c=n&&[...n.children].find(x=>/Clr$/.test(x.localName));if(!c)return;let v=c.getAttribute('val');if(c.localName==='schemeClr')v=sch[cm?.getAttribute(v)||v]||sch[v];else if(c.localName==='sysClr')v=c.getAttribute('lastClr');if(!/^[0-9a-f]{6}$/i.test(v||''))return;
      const lm=num(one(c,'lumMod'),'val',1e5)/1e5,lo=num(one(c,'lumOff'),'val',0)/1e5,al=num(one(c,'alpha'),'val',1e5)/1e5;return'#'+[0,2,4].map(i=>Math.round(Math.max(0,Math.min(255,parseInt(v.substr(i,2),16)*lm+lo*255))).toString(16).padStart(2,'0')).join('')+(al<1?Math.round(al*255).toString(16).padStart(2,'0'):'')};
    const bgOf=d=>{const b=one(d,'bg');return b&&(col(one(b,'solidFill'))||col(one(b,'bgRef')))};
    const S={bg:bgOf(doc)||bgOf(lay)||bgOf(mas)||'#ffffff',objs:[],steps:[],skip:new Set()},grp={};
    const phOf=(d,t,i)=>all(d,'sp').find(s=>{const p=one(s,'ph');return p&&(i&&p.getAttribute('idx')===i||(p.getAttribute('type')||'body')===t)});
    const walk=(node,tf,parents)=>{for(const s of node.children){if(!/^(sp|pic|graphicFrame|grpSp|cxnSp)$/.test(s.localName))continue;
      const nv=one(s,'cNvPr'),id=nv.getAttribute('id'),name=nv.getAttribute('name')||'Object';if(nv.getAttribute('hidden')==='1')continue;
      const sp=kid(s,'spPr')||kid(s,'grpSpPr');let xf=kid(sp,'xfrm')||kid(s,'xfrm');const ph=one(s,'ph'),pt=ph&&(ph.getAttribute('type')||'body');
      if(!xf&&ph)for(const d of[lay,mas]){xf=one(phOf(d,pt,d===lay?ph.getAttribute('idx'):''),'xfrm');if(xf)break}
      if(!xf)continue;const of=kid(xf,'off'),ex=kid(xf,'ext'),X=tf.x+(num(of,'x')-tf.cx)*tf.sx,Y=tf.y+(num(of,'y')-tf.cy)*tf.sy,w=num(ex,'cx')*tf.sx,h=num(ex,'cy')*tf.sy;
      if(s.localName==='grpSp'){const co=kid(xf,'chOff'),ce=kid(xf,'chExt');walk(s,{x:X,y:Y,cx:num(co,'x'),cy:num(co,'y'),sx:w/(num(ce,'cx')||1),sy:h/(num(ce,'cy')||1)},[...parents,id]);continue}
      for(const g of parents)(grp[g]=grp[g]||[]).push(id);
      const geo=one(sp,'prstGeom')?.getAttribute('prst'),style=kid(s,'style'),none=kid(sp,'noFill'),ln=kid(sp,'ln'),o={id,name,x:X/W*100,y:Y/H*100,w:w/W*100,h:h/H*100,rot:num(xf,'rot')/60000,paras:[],anchor:one(s,'bodyPr')?.getAttribute('anchor')||(/title/i.test(pt||'')?'ctr':'t')};
      o.fill=none?undefined:col(kid(sp,'solidFill'))||col(one(kid(sp,'gradFill'),'gs'))||(geo||s.localName==='sp'?col(kid(style,'fillRef')):undefined);
      o.line=ln&&col(kid(ln,'solidFill'))||(s.localName==='cxnSp'?col(kid(style,'lnRef')):undefined);o.lw=num(ln,'w',9525);
      if(geo==='ellipse')o.radius='50%';else if(/^round/.test(geo||''))o.radius=r1(Math.min(w,h)*(+(one(sp,'gd')?.getAttribute('fmla')||'val 16667').split(' ')[1]||0)/1e5/W*100)+'cqw';
      if(s.localName==='cxnSp'){o.fill=o.line;o.line=undefined;if(o.h<o.w){o.y-=o.lw/H*50;o.h=Math.max(o.h,o.lw/H*100)}else o.w=Math.max(o.w,o.lw/W*100)}
      if(s.localName==='pic'||s.localName==='graphicFrame'){o.box=s.localName==='pic'?'Picture':one(s,'tbl')?'Table':'Chart';o.fill='#8080802e';S.skip.add(o.box.toLowerCase()+'s')}
      else if(/^(blockArc|donut|arc|pie)$/.test(geo||'')){const g=k=>{const e=all(sp,'gd').find(x=>x.getAttribute('name')===k);return e?+e.getAttribute('fmla').split(' ')[1]:undefined},full=geo==='donut',a=full?0:(g('adj1')??(geo==='blockArc'?108e5:geo==='arc'?162e5:0))/6e4,b=full?360:(g('adj2')??(geo==='pie'?162e5:0))/6e4,sw=full?360:((b-a)%360+360)%360||360,hole=geo==='pie'?0:geo==='arc'?1-2*(o.lw/Math.min(w,h)):1-2*(g(full?'adj':'adj3')??25000)/1e5;const c=(geo==='arc'&&o.line)||o.fill;if(c){o.fill=undefined;o.line=undefined;o.arc=[c,r1(a+90),r1(sw),r1(Math.max(0,hole)*100)];o.radius='50%'}}
      else if(SHAPE[geo])o.clip=typeof SHAPE[geo]==='function'?SHAPE[geo](w,h):SHAPE[geo];
      else if(geo&&!/^(rect|ellipse|line|straightConnector1|round.*|flowChartProcess|snip.*)$/.test(geo)||kid(sp,'custGeom'))S.skip.add('custom shapes');
      const tb=kid(s,'txBody'),sty=one(mas,/title/i.test(pt||'')?'titleStyle':pt==='body'?'bodyStyle':'otherStyle'),d0=one(kid(sty,'lvl1pPr'),'defRPr'),ps=phOf(lay,pt,ph?.getAttribute('idx')),d1=ph&&one(ps,'defRPr'),fr=col(kid(style,'fontRef'));
      for(const p of all(tb,'p')){const t=all(p,'t').map(x=>x.textContent).join('');if(!t.trim())continue;const rp=one(p,'rPr'),pp=kid(p,'pPr');o.paras.push({t,sz:(num(rp,'sz')||num(d1,'sz')||num(d0,'sz')||1800)/100,b:(rp?.getAttribute('b')??d1?.getAttribute('b')??d0?.getAttribute('b'))==='1',c:col(kid(rp,'solidFill'))||fr||col(kid(d1,'solidFill'))||col(kid(d0,'solidFill'))||'#'+(sch.dk1||'000000'),al:{ctr:'center',r:'right'}[(pp?.getAttribute('algn'))||one(ps,'lvl1pPr')?.getAttribute('algn')||kid(sty,'lvl1pPr')?.getAttribute('algn')]})}
      if(ph&&!o.paras.length&&!o.fill&&!o.box)continue;S.objs.push(o)}};
    walk(one(doc,'spTree'),{x:0,y:0,cx:0,cy:0,sx:1,sy:1},[]);
    for(const c of all(one(doc,'timing'),'cTn')){const pc=c.getAttribute('presetClass');if(!pc)continue;const pid=num(c,'presetID'),sub=num(c,'presetSubtype'),ids=[...new Set(all(c,'spTgt').map(t=>t.getAttribute('spid')))].flatMap(i=>grp[i]||[i]).filter(i=>S.objs.some(o=>o.id===i));if(!ids.length)continue;
      const inner=all(c,'cTn').map(x=>{const d=x.getAttribute('dur'),dl=num(one(kid(x,'stCondLst'),'cond'),'delay');return /^\d+$/.test(d||'')?(+d+(dl||0))*(x.getAttribute('autoRev')==='1'?2:1):0}),st={kind:{entr:'in',exit:'out',emph:'mark',path:'mark'}[pc],start:{clickEffect:'click',withEffect:'with'}[c.getAttribute('nodeType')]||'after',dur:Math.max(1,...inner)/1000,delay:(+one(kid(c,'stCondLst'),'cond')?.getAttribute('delay')||0)/1000};
      if(!st.kind)continue;st.eff=pc==='path'?'path':pc==='emph'?EMP[pid]:ENT[pid];
      if(one(c,'animMotion')){st.path=one(c,'animMotion').getAttribute('path');if(pc!=='path'&&!st.eff)st.eff='path'}
      const by=one(one(c,'animScale'),'by');if(by)st.k=num(by,'x',1e5)/1e5;const ro=one(c,'animRot');if(ro)st.deg=num(ro,'by',216e5)/60000;st.to=col(one(one(c,'animClr'),'to'));
      if(st.eff==='color'&&!st.to||st.eff==='path'&&!st.path)st.eff=undefined;
      if(!st.eff){st.was=pc==='emph'?'emphasis '+pid:'effect '+pid;st.eff=st.kind==='mark'?'pulse':'fade'}
      st.dir=st.eff==='float'?(pid===47?'down':'up'):st.eff==='split'?(sub===26||sub===42?'horizontal':'vertical'):DIRS[st.eff]?(sub&8?'left':sub&2?'right':sub&1?'top':'bottom'):undefined;
      ids.forEach((i,k)=>S.steps.push({...st,o:i,start:k?'with':st.start}))}
    const tr=all(doc,'transition').map(t=>[...t.attributes].find(a=>a.localName==='dur')?.value).find(Boolean);S.dur=tr?+tr/1000:0;S.morph=!!one(doc,'morph');
    out.slides.push(S)}
  if(!out.slides.length)throw Error('No slides were found in that file.');return out};

const samplePath=(p,ratio)=>{if(!/^[MLCZHVmlczhvE\d.,\s+-]+$/i.test(p))return[];const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',p.replace(/E\s*$/,'').replace(/-?\d*\.?\d+(e-?\d+)?/gi,n=>+n*1000));const L=e.getTotalLength();return Array.from({length:13},(_,i)=>{const q=e.getPointAtLength(L*i/12);return[r1(q.x/10),r1(q.y/10*ratio)]})};
const WHEEL=[[0,'50% 0,50% 0,50% 0,50% 0,50% 0'],[12.5,'100% 0,100% 0,100% 0,100% 0,100% 0'],[37.5,'100% 0,100% 100%,100% 100%,100% 100%,100% 100%'],[62.5,'100% 0,100% 100%,0 100%,0 100%,0 100%'],[87.5,'100% 0,100% 100%,0 100%,0 0,0 0'],[100,'100% 0,100% 100%,0 100%,0 0,50% 0']];
const hidden=(s,o,R)=>{const y=o.y*R,H=100*R,h=o.h*R;switch(s.eff){case'fly':return'transform:translate('+({left:`${r1(-o.x-o.w)}cqw,0`,right:`${r1(100-o.x)}cqw,0`,top:`0,${r1(-y-h)}cqw`}[s.dir]||`0,${r1(H-y)}cqw`)+')';case'float':return`opacity:0;transform:translateY(${s.dir==='down'?-5:5}cqw)`;case'wipe':return'clip-path:inset('+({left:'0 100% 0 0',right:'0 0 0 100%',top:'0 0 100% 0'}[s.dir]||'100% 0 0 0')+')';case'split':return'clip-path:inset('+(s.dir==='horizontal'?'50% 0':'0 50%')+')';case'zoom':return'opacity:0;transform:scale(.01)';case'turn':return'opacity:0;transform:scale(.01) rotate(90deg)';case'swivel':return'opacity:0;transform:rotateY(90deg)';default:return'opacity:0'}};
const frames=(s,o,R)=>{const out=s.kind==='out',a=out?'to':'from',b=out?'from':'to';switch(s.eff){
  case'wheel':return WHEEL.map(([p,q])=>`${out?100-p:p}%{clip-path:polygon(50% 50%,50% 0,${q})}`).sort((x,y)=>parseFloat(x)-parseFloat(y)).join('');
  case'bounce':return out?'to{opacity:0;transform:translateY(20cqw)}':'0%{opacity:0;transform:translateY(-22cqw);animation-timing-function:ease-in}40%{opacity:1;transform:none;animation-timing-function:ease-out}58%{transform:translateY(-7cqw);animation-timing-function:ease-in}76%{transform:none;animation-timing-function:ease-out}88%{transform:translateY(-2cqw);animation-timing-function:ease-in}100%{transform:none}';
  case'pulse':return'50%{transform:scale(1.06)}';case'grow':return`to{transform:scale(${r1(s.k||1.5)})}`;case'spin':return`to{transform:rotate(${r1(s.deg||360)}deg)}`;case'color':return`to{background:${s.to}}`;case'dim':return'to{opacity:.5}';
  case'path':return samplePath(s.path,R).map(([x,y],i)=>`${r1(i/12*100)}%{transform:translate(${x}cqw,${y}cqw)}`).join('');
  case'wipe':case'split':return`${a}{${hidden(s,o,R)}}${b}{clip-path:inset(0)}`;
  default:return`${a}{${hidden(s,o,R)}}`}};
const timeline=st=>{let g=0,e=0;return st.map(s=>{if(s.start!=='with')g=e;const a=g+s.delay;e=Math.max(e,a+s.dur);return a})};
const SHAPE={triangle:'50% 0,100% 100%,0 100%',rtTriangle:'0 0,100% 100%,0 100%',diamond:'50% 0,100% 50%,50% 100%,0 50%',chevron:(w,h)=>{const k=r1(50*Math.min(w,h)/w),j=r1(100-k);return`0 0,${j}% 0,100% 50%,${j}% 100%,0 100%,${k}% 50%`},homePlate:(w,h)=>{const j=r1(100-50*Math.min(w,h)/w);return`0 0,${j}% 0,100% 50%,${j}% 100%,0 100%`},rightArrow:(w,h)=>{const j=r1(100-50*Math.min(w,h)/w);return`0 25%,${j}% 25%,${j}% 0,100% 50%,${j}% 100%,${j}% 75%,0 75%`},leftArrow:(w,h)=>{const k=r1(50*Math.min(w,h)/w);return`100% 25%,${k}% 25%,${k}% 0,0 50%,${k}% 100%,${k}% 75%,100% 75%`},upArrow:(w,h)=>{const k=r1(50*Math.min(w,h)/h);return`25% 100%,25% ${k}%,0 ${k}%,50% 0,100% ${k}%,75% ${k}%,75% 100%`},downArrow:(w,h)=>{const j=r1(100-50*Math.min(w,h)/h);return`25% 0,25% ${j}%,0 ${j}%,50% 100%,100% ${j}%,75% ${j}%,75% 0`},parallelogram:'25% 0,100% 0,75% 100%,0 100%',trapezoid:'25% 0,75% 0,100% 100%,0 100%',hexagon:'25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%'};
const arcBg=a=>`conic-gradient(from ${r1(a[1])}deg,${a[0]} 0 ${r1(a[2])}deg,#0000 0)`;
const sweep=(a,b)=>Array.from({length:31},(_,i)=>{const t=i/30,e=t<.5?4*t**3:1-(-2*t+2)**3/2;return`${r1(t*100)}%{background:${arcBg([b[0],a[1]+(b[1]-a[1])*e,a[2]+(b[2]-a[2])*e])}}`}).join('');
const boxCss=o=>`left:${r1(o.x)}%;top:${r1(o.y)}%;width:${r1(o.w)}%;height:${r1(o.h)}%;`+(o.arc?`background:conic-gradient(from ${o.arc[1]}deg,${o.arc[0]} 0 ${o.arc[2]}deg,#0000 0);mask:radial-gradient(closest-side,#0000 calc(${o.arc[3]}% - .5px),#000 ${o.arc[3]}%);`:o.fill?`background:${o.fill};`:'background:#0000;')+(o.clip?`clip-path:polygon(${o.clip});`:'')+`border-radius:${o.radius||0};`;
const txt=(o,w)=>o.paras.length?`font-size:${r1(o.paras[0].sz*12700/w*100)}cqw;color:${o.paras[0].c};`:'';
const build=()=>{
  const S=deck.slides[sl],N=deck.slides[sl+1],R=deck.ratio,morph=mode==='morph'&&N,A=S,B=morph?N:S,used=new Set(),v={},dv=[],css=[],html=[];note='';
  const key=o=>o.name.replace(/^!+/,'').trim().toLowerCase(),take=[...A.objs];
  const piece=(o,cls,hide)=>{const ps=o.paras.map((p,i)=>{const k='t'+Object.keys(v).length,n='_Text'+(Object.keys(v).length+1);v[k]=[esc(p.t),n];dv.push(`VAR ${n} = "${esc(p.t)}"${' '.repeat(Math.max(1,30-p.t.length))}// ${o.name.replace(/[\r\n]+/g,' ')}`);const s=(i&&p.sz!==o.paras[0].sz?`font-size:${r1(p.sz/o.paras[0].sz)}em;`:'')+(p.b?'font-weight:600;':'')+(p.al?`text-align:${p.al};`:'')+(i&&p.c!==o.paras[0].c?`color:${p.c};`:'');return`<p${s?` style='${s}'`:''}>{{${k}}}</p>`}).join('');
    html.push(`<div class='o ${cls}'${hide?" aria-hidden='true'":''}>${o.box?`<p>${o.box}</p>`:ps}</div>`);
    css.push(`.$ .${cls}{${boxCss(o)}${txt(o,deck.w)}${o.anchor==='ctr'?'justify-content:center;':o.anchor==='b'?'justify-content:flex-end;':''}${o.rot?`rotate:${r1(o.rot)}deg;`:''}${o.line?`box-shadow:inset 0 0 0 ${r1(o.lw/deck.w*100)}cqw ${o.line};`:''}}`)};
  if(morph){let pairs=0;for(const o of B.objs){const cls='s-'+slug(o.name,used);piece(o,cls);const i=take.findIndex(a=>key(a)===key(o));if(i>=0){const a=take.splice(i,1)[0];pairs++;if(boxCss(a)+txt(a,deck.w)!==boxCss(o)+txt(o,deck.w)||a.rot!==o.rot){const turn=a.arc&&o.arc&&(a.arc[1]!==o.arc[1]||a.arc[2]!==o.arc[2]);if(turn)css.push(`@keyframes $-${cls.slice(2)}-arc{${sweep(a.arc,o.arc)}}`);css.push(`.$ .${cls}{animation:$-${cls.slice(2)} ${mdur}s ${IO} .3s backwards${turn?`,$-${cls.slice(2)}-arc ${mdur}s linear .3s backwards`:''}}`,`@keyframes $-${cls.slice(2)}{from{${boxCss(a)}${txt(a,deck.w)}${a.rot!==o.rot?`rotate:${r1(a.rot)}deg;`:''}}}`)}}
      else css.push(`.$ .${cls}{animation:$-${cls.slice(2)} ${r1(mdur/2)}s linear ${r1(.3+mdur/2)}s backwards}`,`@keyframes $-${cls.slice(2)}{from{opacity:0}}`)}
    for(const a of take){const cls='s-'+slug(a.name+'-out',used);piece(a,cls,1);css.push(`.$ .${cls}{opacity:0;animation:$-${cls.slice(2)} ${r1(mdur/2)}s linear .3s both}`,`@keyframes $-${cls.slice(2)}{from{opacity:1}to{opacity:0}}`)}
    note=pairs?`${pairs===1?'1 object has':pairs+' objects have'} the same name on both slides, so ${pairs===1?'it moves':'they move'}. The rest fade.`:'No objects share a name across these two slides, so they fade. In PowerPoint, open the Selection Pane and give matching objects the same name.'}
  else{const T=timeline(S.steps),cl={};for(const o of S.objs){const cls=cl[o.id]='s-'+slug(o.name,used);piece(o,cls)}
    const an={};S.steps.forEach((s,i)=>{const o=S.objs.find(x=>x.id===s.o);if(!o)return;const L=an[o.id]=an[o.id]||[],n=`$-${cl[o.id].slice(2)}${L.length?'-'+(L.length+1):''}`,ez=/^(wheel|bounce)$/.test(s.eff)?'linear':s.eff==='pulse'?'ease-in-out':s.kind==='mark'?IO:smooth?EASE:'linear';
      L.push(`${n} ${r1(Math.max(.001,s.dur))}s ${ez} ${r1(T[i]+.1)}s ${s.kind==='in'?'backwards':s.eff==='pulse'?'none':'both'}`);css.push(`@keyframes ${n}{${frames(s,o,R)}}`)});
    for(const[id,L]of Object.entries(an))css.push(`.$ .${cl[id]}{animation:${L.join(',')}}`);
    const m=[];if(!S.objs.length)m.push('This slide has nothing to convert. Choose another slide.');else if(S.auto)m.push('This slide has no animations, so each object fades in order. Change any of them below.');const w=[...new Set(S.steps.filter(s=>s.was).map(s=>s.was))];if(w.length)m.push(`${w.length} effect${w.length>1?'s have':' has'} no match here and ${w.length>1?'use':'uses'} Fade or Pulse.`);if(S.steps.some(s=>s.start==='click'))m.push('On Click steps play one after another, because a visual has no slide clicks.');note=m.join(' ')}
  const sk=[...new Set([...(A.skip||[]),...(B.skip||[])])];if(sk.length)note+=` ${sk.join(', ').replace(/^./,c=>c.toUpperCase())} show as plain boxes. Rebuild those as a pattern or a native visual.`;
  const min=Math.min(...B.objs.flatMap(o=>o.paras.map(p=>p.sz)),40),mw=Math.min(1280,Math.max(320,Math.ceil(13/(min*12700/deck.w)/10)*10));
  const p=P.find(x=>x.id==='my-slide');p.size=[mw+20,Math.ceil(mw*R/10)*10+20];p.v=v;p.dax=dv.length?dv.join('\n'):' ';
  p.css=`.$ .slide{position:relative;width:100%;aspect-ratio:${r1(1/R*100)}/100;container-type:inline-size;overflow:hidden;background:${B.bg}}
.$ .o{position:absolute;display:flex;flex-direction:column;overflow:visible}
.$ p{margin:0;padding:0 .7cqw;line-height:1.2}
${css.join('\n')}`;
  p.html=`<div class='slide'>${html.join('')}</div>`};
const auto=S=>{if(!S.steps.length&&!S.auto){S.auto=true;S.steps=S.objs.map((o,i)=>({o:o.id,kind:'in',eff:'fade',start:i?'with':'after',dur:.3,delay:i*.12}))}};
const panel=()=>{
  $('p-slide').innerHTML=deck.slides.map((s,i)=>`<option value="${i}">Slide ${i+1}</option>`).join('');$('p-slide').value=sl;
  $('p-mode').options[1].disabled=!deck.slides[sl+1];$('p-mode').value=mode;$('p-file-name').textContent=deck.name;$('p-note').textContent=note;$('p-dur').value=mdur;$('p-dur-row').hidden=mode!=='morph';$('p-smooth-row').hidden=mode==='morph';
  const t=$('p-steps');t.hidden=mode==='morph';const b=t.tBodies[0];b.innerHTML='';if(mode==='morph')return;const S=deck.slides[sl];
  S.steps.forEach((s,i)=>{const o=S.objs.find(x=>x.id===s.o),r=b.insertRow(),nm=o?o.name.replace(/^!+/,''):'';r.insertCell().textContent=nm;
    const sel=(opts,val,lab,fn)=>{const e=document.createElement('select');e.setAttribute('aria-label',lab+' for '+nm);for(const[k,n]of opts){const q=document.createElement('option');q.value=k;q.textContent=n;e.append(q)}e.value=val;e.onchange=()=>{fn(e.value);redo()};r.insertCell().append(e)};
    const nmb=(val,lab,fn)=>{const e=document.createElement('input');e.type='number';e.min=0;e.max=20;e.step=.1;e.value=r1(val);e.setAttribute('aria-label',lab+' for '+nm);e.onchange=()=>{fn(Math.max(0,Math.min(20,+e.value||0)));redo()};r.insertCell().append(e)};
    const K=s.kind==='mark'?[s.eff,'pulse','grow','spin','dim'].filter((x,j,a)=>a.indexOf(x)===j):Object.keys(EF).slice(0,11),opts=[];for(const k of K){if(DIRS[k])for(const d of DIRS[k])opts.push([k+':'+d,`${EF[k]}, ${d}`]);else opts.push([k+':',EF[k]])}
    sel(opts,s.eff+':'+(s.dir||''),'Effect',x=>{[s.eff,s.dir]=x.split(':');delete s.was});sel([['click','On Click'],['with','With Previous'],['after','After Previous']],s.start,'Start',x=>s.start=x);nmb(s.dur,'Duration',x=>s.dur=x);nmb(s.delay,'Delay',x=>s.delay=x)})};
const redo=()=>{build();$('p-note').textContent=note;mount();facts();showCode();start()};
const pick=()=>{auto(deck.slides[sl]);if(mode==='morph'&&!deck.slides[sl+1])mode='play';build();panel();$('steps').hidden=mode==='morph';mount();facts();showCode();start()};
const load=async f=>{$('p-note').textContent='Reading '+f.name;try{deck=await readDeck(f);const m=deck.slides.findIndex((s,i)=>deck.slides[i+1]?.morph),a=deck.slides.findIndex(s=>s.steps.length);if(a>=0){sl=a;mode='play'}else if(m>=0){sl=m;mode='morph'}else{sl=0;mode='play'}mdur=Math.min(2,deck.slides[sl+1]?.dur||1);pick()}catch(e){$('p-note').textContent=/file|slides/.test(e.message)?e.message:'That file could not be read. Open it in PowerPoint, save a copy as .pptx and try again.'}};
build();

/* ---- code output ---- */
const fill=(s,p,dax)=>s.replace(/\{\{(\w+)\}\}/g,(_,k)=>dax?`" & ${p.v[k][1]} & "`:p.v[k][0]);
const cssOf=p=>p.css.replaceAll('$','wm-'+p.id);
const wrapOf=(p,dax)=>`<div class='wm-${p.id}'>${fill(p.html,p,dax)}</div>`;
const OFF=p=>`@media (prefers-reduced-motion:reduce){.wm-${p.id} *,.wm-${p.id} *::before,.wm-${p.id} *::after{animation:none!important}}`;
const BASE=p=>`.wm-${p.id}{color:#fff;font-family:'Segoe UI',Arial,sans-serif;font-variant-numeric:tabular-nums}
.wm-${p.id} *{box-sizing:border-box}`;
const opts={replay:'always',share:false};
const TOK={'#4C8DFF':'blue','#8CC4F5':'sky','#F5C542':'gold','#39C47A':'green','#EF6A6A':'red','#1A3873':'panel','#345596':'track','#274680':'rule','#C3D0E4':'soft'};
const share=t=>opts.share?t.replace(/(?<==['"][^'"]*|:[^;{}'"]*|^)(#[0-9A-F]{6})(?![0-9A-F])/gi,(m,h,k,all)=>TOK[h.toUpperCase()]&&!/(fill|stroke)='$/.test(all.slice(Math.max(0,k-9),k))?`var(--ml-${TOK[h.toUpperCase()]},${h})`:m).replace("font-family:'Segoe UI',Arial,sans-serif","font-family:var(--ml-font,'Segoe UI',Arial,sans-serif)"):t;
const TOKENS=`HTML - Motion Tokens =
"<style>
:root{
--ml-blue:#4C8DFF;      /* bars, active */
--ml-sky:#8CC4F5;       /* lines */
--ml-gold:#F5C542;      /* peak, focus */
--ml-green:#39C47A;     /* fewer, done */
--ml-red:#EF6A6A;       /* more, over the limit */
--ml-panel:#1A3873;     /* cards */
--ml-track:#345596;     /* empty track, dimmed bars */
--ml-rule:#274680;      /* row lines */
--ml-soft:#C3D0E4;      /* secondary text */
--ml-font:'Segoe UI',Arial,sans-serif
}
</style>"`;
const ONCE=p=>opts.replay==='always'||p.g===3?'':`\n<script>(function(){var s=window.__motionLab=window.__motionLab||{},e=document.querySelector('.wm-${p.id}'),v=${opts.replay==='change'?'e.innerHTML':"'seen'"};if(s['${p.id}']===v)e.classList.add('still');s['${p.id}']=v})()<\/script>`;
const STILL=p=>opts.replay==='always'||p.g===3?'':`\n.wm-${p.id}.still *,.wm-${p.id}.still *::before,.wm-${p.id}.still *::after{animation:none!important}`;
const bodyOf=(p,dax)=>share(`<style>\n${BASE(p)}\n${cssOf(p)}\n${OFF(p)}`)+STILL(p)+`\n</style>\n`+share(wrapOf(p,dax))+ONCE(p);
const snippet=p=>bodyOf(p);
const measure=p=>`HTML - ${p.name.replace(' / ',' or ')} =\n${p.dax.trim()?p.dax+'\nRETURN\n':''}${opts.share?'[HTML - Motion Tokens] &\n':''}"${bodyOf(p,true)}"`;

/* ---- status: change a line here when a pattern is proven ---- */
const LIVE=new Set(P.filter(p=>p.g===0).map(p=>p.id)),DESKTOP=new Set([]);
const statusOf=p=>LIVE.has(p.id)?'Live in the Service':DESKTOP.has(p.id)?'Tested in Desktop':'Demo only';
const LOUD=new Set('arrow-flip number-highlight text-highlight bar-race morph-detail color-focus exit-swap path-milestone digit-roll fill-level threshold-cross waterfall-steps route-trace target-land total-splits vital-few forecast-range overdue-cue'.split(' '));
const levelOf=p=>LOUD.has(p.id)?'Attention. Use one like this per page.':'Quiet. Safe to use alongside others.';
/* ---- live previews ---- */
const NAT={};const nat=p=>{if(p.size)return p.size;if(NAT[p.id])return NAT[p.id];const d=document.createElement('div');d.style.cssText='position:absolute;visibility:hidden;left:0;top:0;width:max-content';d.innerHTML=`<style>${BASE(p)}\n${cssOf(p)}</style>${wrapOf(p)}`;const e=d.lastElementChild;e.style.maxWidth='none';document.body.append(d);const r=[e.scrollWidth,e.scrollHeight];d.remove();return NAT[p.id]=r};
const visual=p=>nat(p).map(v=>Math.ceil((v+28)/10)*10);
const finish=el=>{for(const a of el.getAnimations({subtree:true})){try{a.effect.getComputedTiming().iterations===Infinity?a.cancel():a.finish()}catch{}}};
const thumb=(box,p)=>{const[w,h]=nat(p),z=Math.min((box.clientWidth-28)/w,(box.clientHeight-28)/h,1.5);box.innerHTML=`<style>${BASE(p)}\n${cssOf(p)}</style><div class="u-fit" inert style="width:${w+2}px;height:${h}px;transform:translate(-50%,-50%) scale(${z.toFixed(3)})">${wrapOf(p)}</div>`;finish(box)};
const replay=box=>{if(sys.matches)return;for(const a of box._an||(box._an=(()=>{const f=box.querySelector('.u-fit');f.innerHTML=f.innerHTML;return f.getAnimations({subtree:true})})())){a.currentTime=0;a.play()}};
const GI=[['g7','From PowerPoint','Slide effects rebuilt with live numbers','powerpoint'],['g4','Numbers and levels','One figure or one level, made clear','numbers'],['g5','Trends and limits','When it happened and when it became a problem','trends'],['g6','Compare and explain','Who moved, by how much and why','compare'],['g1','Motion library','General moves for any page','general'],['g0','Used in a live report','','report'],['g3','Video only','For recordings and decks','video']];
const inG=k=>P.filter(p=>p.id!=='my-slide'&&(k==='g1'?p.g===1||p.g===2:'g'+p.g===k));
const ORDER=GI.flatMap(([k])=>inG(k)),gOf=p=>GI.find(([k])=>inG(k).includes(p)),byId=id=>P.find(p=>p.id===id);
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('ml-'+k))||[];localStorage.setItem('ml-'+k,JSON.stringify(v))}catch{return[]}};
let saved=store('saved').filter(byId),recent=store('recent').filter(byId);
const tile=p=>`<article class="u-card" data-p="${p.id}"><a class="u-tile" href="#${p.id}" data-id="${p.id}"><span class="u-th"></span><b>${p.name}</b><span class="u-d">${p.lead}</span></a><div class="u-quick"><button data-copy="${p.id}" aria-label="Copy the ${p.dax?'DAX':'code'} for ${p.name}">Copy</button><button class="u-ico" data-save="${p.id}" aria-pressed="${saved.includes(p.id)}" aria-label="Save ${p.name}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5h8v11l-4-3-4 3z"/></svg></button></div></article>`;
$('groups').innerHTML=GI.map(([k,n,d,s])=>`<section class="u-group" id="${k}"><header><h2><a href="#${s}">${n}</a></h2><p>${d}</p></header><div class="u-grid">${inG(k).map(tile).join('')}</div></section>`).join('');
const thumbs=root=>{for(const t of root.querySelectorAll('.u-tile[data-id]')){const b=t.querySelector('.u-th');b._an=null;lazy.observe(b)}};
const lazy=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){lazy.unobserve(e.target);const t=e.target.closest('.u-tile');thumb(e.target,byId(t.dataset.id))}},{rootMargin:'500px'});
for(const ev of['pointerenter','focusin'])document.addEventListener(ev,e=>{const t=e.target.closest?.('.u-tile');if(t&&e.target===t&&t.querySelector('.u-fit'))replay(t.querySelector('.u-th'))},true);
let lastW=innerWidth;addEventListener('resize',()=>{if(innerWidth===lastW)return;lastW=innerWidth;clearTimeout(lazy.t);lazy.t=setTimeout(()=>{thumbs($('library'));thumbs($('more'))},150)});

/* ---- player: one clock drives every CSS animation on the stage ---- */
let size=[0,0],cur,anims=[],total=1,t=0,speed=1,playing=false,last=0,tab='dax',raf=0;
const sys=matchMedia('(prefers-reduced-motion:reduce)');$('rm').checked=sys.matches;
const seek=x=>{t=Math.max(0,Math.min(total,x));for(const a of anims)a.currentTime=t;const f=t/total;$('head').style.left=f*100+'%';$('scrub').value=f*1000;$('clock').textContent=(t/1000).toFixed(2)+' of '+(total/1000).toFixed(2)+' s'};
const setPlay=v=>{playing=v;$('play').textContent=v?'Pause':t>=total?'Replay':'Play';cancelAnimationFrame(raf);if(v){last=performance.now();raf=requestAnimationFrame(step)}};
const step=n=>{seek(t+(n-last)*speed);last=n;if(t>=total)setPlay(false);else raf=requestAnimationFrame(step)};
const mount=()=>{
  const sg=$('stage');sg.innerHTML=`<style>${BASE(cur)}\n${cssOf(cur)}</style>${wrapOf(cur)}`;size=cur.size||visual(cur);
  const el=sg.lastElementChild,ps=getComputedStyle(sg),W=sg.clientWidth-2*parseFloat(ps.paddingLeft),H=sg.clientHeight-2*parseFloat(ps.paddingTop);
  for(let z=Math.min(cur.id==='my-slide'?1.5:1.6,W/el.scrollWidth,H/el.scrollHeight),i=0;i<40;i++,z*=.96){el.style.zoom=z;const q=el.getBoundingClientRect();if(q.width<=W+2&&q.height<=H+2&&el.scrollWidth<=el.clientWidth+1)break}
  anims=sg.getAnimations({subtree:true}).filter(a=>a.animationName);anims.forEach(a=>a.pause());
  const by=new Map();total=0;
  for(const a of anims){const c=a.effect.getComputedTiming(),n=a.animationName.replace('wm-'+cur.id+'-',''),d=+c.duration,loop=c.iterations===Infinity;
    if(!by.has(n))by.set(n,[]);by.get(n).push([c.delay,d]);total=Math.max(total,c.delay+d*(loop?1:c.iterations))}
  total=Math.max(total+80,400);
  $('names').innerHTML=$('rows').innerHTML='';
  for(const[n,list]of by){const h=Math.max(20,Math.min(66,list.length*4)),ph=list.length===1?8:Math.max(1,h/list.length-1);
    const a=document.createElement('div');a.style.height=h+'px';a.style.lineHeight=h+'px';a.textContent=(n[0].toUpperCase()+n.slice(1)).replace(/-/g,' ');a.title=list.length+(list.length===1?' element':' elements');$('names').append(a);
    const r=document.createElement('div');r.className='u-row';r.style.height=h+'px';
    for(const[s,d]of list){const i=document.createElement('i');i.style.cssText=`height:${ph}px;margin-left:${s/total*100}%;width:${d/total*100}%`;r.append(i)}$('rows').append(r)}
  const st=[100,200,250,500,1000,2000,5000].find(s=>total/s<=6)||10000;let k='';for(let x=0;x<total-st*.3;x+=st)k+=`<span style="left:${x/total*100}%">${x/1000}</span>`;$('ticks').innerHTML=k;
};
const showCode=()=>{const has=!!cur.dax;$('o-row').hidden=cur.g===3;$('o-note').textContent=(opts.replay==='always'?'':'Replay control uses a short script. HTML Content Secure removes scripts, so there it plays on every redraw. ')+(opts.share?'Create the measure HTML - Motion Tokens first. Its code is in the Guide.':'');$('t-dax').hidden=!has;const w=has&&tab==='dax'?'dax':'css';$('t-dax').setAttribute('aria-selected',w==='dax');$('t-css').setAttribute('aria-selected',w==='css');
  $('code').textContent=w==='dax'?measure(cur):snippet(cur);$('code').scrollTop=0;
  $('cnote').textContent=w==='dax'&&cur.id==='my-slide'?'Paste as a new measure. Each line of slide text is its own variable at the top, so replace the typed numbers with your measures.':w==='dax'?'Paste as a new measure, then replace the measure and column names marked in the comments. They are placeholders, not names from your model.':cur.g===0?'':cur.g===3?'For recording or for a page outside Power BI.':'A standalone copy with sample values.'};
const start=()=>{const r=$('rm').checked;$('still').hidden=!r;seek(r?total:0);setPlay(!r)};
const facts=()=>{const own=cur.id==='my-slide',vid=cur.g===3,row=(o,k,v)=>{const d=document.createElement('div'),a=document.createElement('dt'),b=document.createElement('dd');a.textContent=k;b.textContent=v;d.append(a,b);o.append(d)};$('props').innerHTML=$('facts').innerHTML='';
  if(!own)row($('props'),'Status',vid?'Video only':statusOf(cur));if(!own&&!vid)row($('props'),'Motion level',LOUD.has(cur.id)?'Attention, one per page':'Quiet');
  row($('props'),'Length',((total-80)/1000).toFixed(1)+' seconds');
  if(!vid){row($('props'),'Smallest size',`${size[0]} by ${size[1]} px`);row($('props'),'Plays in',cur.css.includes('@property')?'HTML Content. The certified version shows the final number without counting.':'HTML Content and the certified HTML Content Secure')}
  for(const[k,v]of Object.entries(cur.f))row($('facts'),k,v)};

/* ---- copy, save, toast ---- */
const toast=m=>{$('toast').textContent=m;$('toast').classList.add('u-on');clearTimeout(toast.t);toast.t=setTimeout(()=>$('toast').classList.remove('u-on'),2400)};
const put=async(text,msg)=>{let ok=false;try{await navigator.clipboard.writeText(text);ok=true}catch{const f=document.activeElement,a=document.createElement('textarea');a.value=text;a.style.cssText='position:fixed;opacity:0';($('pal').open?$('pal'):document.body).append(a);a.select();try{ok=document.execCommand('copy')}catch{}a.remove();f?.focus?.()}toast(ok?msg:'The browser blocked copying. Select the code and press Ctrl+C.');return ok};
const copyOf=p=>put(p.dax?measure(p):snippet(p),p.dax?`Copied the DAX for ${p.name}`:`Copied the HTML and CSS for ${p.name}`);
const syncSaved=()=>{for(const b of document.querySelectorAll('[data-save]')){const id=b.id==='save'?cur?.id:b.dataset.save;b.setAttribute('aria-pressed',saved.includes(id))}$('n-count').textContent=saved.length||''};
const toggleSave=id=>{const on=!saved.includes(id);saved=on?[...saved,id]:saved.filter(x=>x!==id);store('saved',saved);syncSaved();toast(on?'Saved':'Removed from Saved');if(F.saved&&!$('library').hidden)filter()};

/* ---- list state ---- */
const F={col:null,saved:false,q:'',st:new Set(),lv:new Set()};
const LEVELS=['Quiet','Attention'],STATES=['Live in the Service','Tested in Desktop','Demo only'],lvl=p=>p.g===3?'':LOUD.has(p.id)?LEVELS[1]:LEVELS[0];
const text=p=>p._s||(p._s=(p.name+' '+p.lead+' '+Object.values(p.f).join(' ')+' '+p.id+' '+gOf(p)[1]).toLowerCase());
const words=q=>q.trim().toLowerCase().split(/\s+/).filter(Boolean);
const match=(p,skip)=>(!F.col||gOf(p)[0]===F.col)&&(!F.saved||saved.includes(p.id))&&words(F.q).every(w=>text(p).includes(w))&&(skip==='st'||!F.st.size||F.st.has(statusOf(p)))&&(skip==='lv'||!F.lv.size||F.lv.has(lvl(p)));
const filter=()=>{const on=!!(F.q||F.st.size||F.lv.size),plain=!on&&!F.col&&!F.saved,g=GI.find(x=>x[0]===F.col);let n=0;
  for(const[k]of GI){let m=0;for(const e of $(k).querySelectorAll('.u-card')){const ok=match(byId(e.dataset.p));e.hidden=!ok;m+=ok}$(k).hidden=!m;n+=m}
  $('library').classList.toggle('u-one',!!F.col);$('spot').hidden=!plain;
  $('l-name').textContent=g?g[1]:F.saved?'Saved':'Library';$('l-sub').textContent=g?g[2]:F.saved?'Patterns you bookmarked, kept in this browser':'Live motion for Power BI. Hover to play a pattern, open it to slow it down, then copy its DAX.';
  $('count').textContent=n+(n===1?' pattern':' patterns');
  $('chips').hidden=!on;$('chips').innerHTML=on?[...(F.q?[['q',F.q,'Matches "'+F.q.replace(/[<&"]/g,'')+'"']]:[]),...[...F.lv].map(v=>['lv',v,v]),...[...F.st].map(v=>['st',v,v])].map(([k,v,l])=>`<button data-off="${k}" data-v="${v.replace(/[<&"]/g,'')}" aria-label="Remove filter ${l.replace(/"/g,'')}">${l}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg></button>`).join('')+'<button id="b-clear">Clear all</button>':'';
  for(const[box,k,O,of]of[['f-lv','lv',LEVELS,lvl],['f-st','st',STATES,statusOf]])$(box).innerHTML=O.map(v=>{const c=ORDER.filter(p=>match(p,k)&&of(p)===v).length;return`<button data-f="${k}" data-v="${v}" aria-pressed="${F[k].has(v)}" ${c||F[k].has(v)?'':'disabled'}><i></i>${v}<span>${c}</span></button>`}).join('');
  $('none').hidden=n>0;$('none').firstElementChild.textContent=F.saved&&!on?'Nothing saved yet. Use the bookmark on any pattern to keep it here.':'No pattern fits these filters. Remove one above to see more.';requestAnimationFrame(()=>thumbs($('library')))};

/* ---- sidebar ---- */
const side=(at,g,id)=>{for(const x of['library','saved','convert','guide'])$('n-'+x).toggleAttribute('aria-current',false);$('n-'+at)?.setAttribute('aria-current','page');
  $('cols').innerHTML=GI.map(([k,n,,s])=>`<a href="#${s}" ${k===g&&!id?'aria-current="page"':k===g?'class="u-up"':''}><b style="font-weight:400">${n}</b><span class="u-n">${inG(k).length}</span></a>${k===g&&id?inG(k).map(p=>`<a class="u-sub" href="#${p.id}" title="${p.name}" ${p.id===id?'aria-current="page"':''}><b>${p.name}</b></a>`).join(''):''}`).join('');
  $('facets').hidden=$('library').hidden;$('toc').hidden=at!=='guide';drawer(false);
  const c=$('cols').querySelector('.u-sub[aria-current]');if(c){const a=$('side'),r=c.getBoundingClientRect();if(r.bottom>innerHeight-20||r.top<20)a.scrollTop+=r.top-innerHeight/2}};
$('toc').innerHTML=[['limits','Before you build'],['tokens','Colors and fonts'],['powerpoint','PowerPoint effects'],['video','Making a video'],['keys','Keyboard'],['credits','Credits']].map(([k,n])=>`<a class="u-sub" href="#guide-${k}"><b>${n}</b></a>`).join('');
const drawer=v=>{$('side').classList.toggle('u-open',v);$('b-menu').setAttribute('aria-expanded',v);if(v)$('n-library').focus()};
$('b-menu').onclick=()=>drawer(true);$('shade').onclick=()=>{drawer(false);$('b-menu').focus()};

/* ---- views ---- */
let from=null,at='library';const Y={};
const hide=()=>{if(!$('library').hidden)Y[at]=scrollY};
const view=v=>{for(const k of['library','detail','guide'])$(k).hidden=k!==v};
const run_=()=>{const L=ORDER.filter(p=>match(p));return L.includes(cur)?L:ORDER};
const open_=id=>{cur=byId(id);const own=id==='my-slide',g=own?null:gOf(cur);view('detail');side(own?'convert':'',g?.[0],own?null:id);
  document.title=(own?'Converter':cur.name)+' - Motion Lab';$('name').textContent=own?'Bring in a PowerPoint slide':cur.name;$('lead').textContent=cur.lead;$('ppt').hidden=!own;$('steps').hidden=!own||mode==='morph';$('more').hidden=own;
  for(const x of['c-s1','c-group','c-s2','c-name','prev','next','save'])$(x).hidden=own;$('c-lib').textContent=own?'Converter':'Library';$('c-lib').href=own?'#convert':'#library';$('copy-top').textContent=cur.dax?'Copy DAX':'Copy code';
  if(!own){recent=[id,...recent.filter(x=>x!==id)].slice(0,5);store('recent',recent);
    $('c-group').textContent=g[1];$('c-group').href='#'+g[3];$('c-name').textContent=cur.name;const L=run_(),i=L.indexOf(cur);
    for(const[b,p,w]of[['prev',L[i-1],'Previous'],['next',L[i+1],'Next']]){$(b).disabled=!p;$(b).title=p?w+': '+p.name:'';$(b).setAttribute('aria-label',p?w+': '+p.name:w)}
    $('save').setAttribute('aria-label','Save '+cur.name);$('save').title='Save';
    const G=inG(g[0]),j=G.indexOf(cur),R=[1,2,3,4].map(n=>G[(j+n)%G.length]).filter((p,n,q)=>p!==cur&&q.indexOf(p)===n);$('more-h').textContent='More in '+g[1].toLowerCase().replace('powerpoint','PowerPoint');$('more-g').innerHTML=R.map(tile).join('');thumbs($('more'))}
  syncSaved();mount();facts();showCode();start()};
const route=()=>{const h='convert',p=byId(h==='convert'?'my-slide':h),run=()=>{hide();
    if(p){open_(p.id);scrollTo(0,0)}
    else if(h.startsWith('guide')){view('guide');side('guide');document.title='Guide - Motion Lab';setPlay(false);const s=$(h);h!=='guide'&&s?s.scrollIntoView():scrollTo(0,0)}
    else{const g=GI.find(x=>x[3]===h),back=$('library').hidden&&at===(g||h==='saved'?h:'library');at=g||h==='saved'?h:'library';F.col=g?g[0]:null;F.saved=h==='saved';view('library');side(g?'':at,g?.[0]);filter();document.title=(g?g[1]+' - ':h==='saved'?'Saved - ':'')+'Motion Lab';setPlay(false);if(!g&&at==='library'&&!$('show')._an)hero();scrollTo(0,back?Y[at]||0:0)}};
  const el=from;from=null;
  return run();
  const toLib=!p&&!h.startsWith('guide'),old=cur&&!$('detail').hidden?cur.id:null;
  if(el)el.style.viewTransitionName='stage';else if(old&&toLib)$('stage').style.viewTransitionName='stage';
  let back;const vt=document.startViewTransition(()=>{if(el)el.style.viewTransitionName='';$('stage').style.viewTransitionName='';run();if(el)$('stage').style.viewTransitionName='stage';else if(old&&toLib){back=document.querySelector(`#groups [data-id="${old}"] .u-th`);const r=back?.getBoundingClientRect();if(r&&r.width&&r.bottom>0&&r.top<innerHeight)back.style.viewTransitionName='stage';else back=null}});
  vt.finished.finally(()=>{$('stage').style.viewTransitionName='';if(back)back.style.viewTransitionName=''}).catch(()=>{})};
const goto=id=>{if(location.hash==='#'+id)route();else location.hash=id};
const wipe=()=>{F.q='';F.st.clear();F.lv.clear()};
document.addEventListener('click',e=>{const b=e.target.closest('button');
  if(b){const d=b.dataset;if('find'in d)return ask();if(b.id==='save')return toggleSave(cur.id);if(d.save)return toggleSave(d.save);if(d.copy)return void copyOf(byId(d.copy));
    if(d.f){F[d.f].has(d.v)?F[d.f].delete(d.v):F[d.f].add(d.v);filter();$('f-'+d.f).querySelector(`[data-v="${d.v}"]`)?.focus();return scrollTo(0,0)}
    if(d.off){d.off==='q'?F.q='':F[d.off].delete(d.v);return filter()}if(b.id==='b-clear'){wipe();return filter()}return}
  const a=e.target.closest('a[href^="#"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;if(a.dataset.id)from=a.querySelector('.u-th');
  if(!byId(a.hash.slice(1))&&!a.closest('.u-crumb'))F.q='';
  if(a.hash===(location.hash||'#library')){e.preventDefault();drawer(false);if(a.hash==='#library')wipe();if(!$('library').hidden)filter();a.hash.startsWith('#guide-')?$(a.hash.slice(1)).scrollIntoView():scrollTo({top:0,behavior:sys.matches?'auto':'smooth'})}});
const hero=()=>{const s=$('show'),p=byId('waterfall-steps');s._an=null;thumb(s,p);$('s-name').textContent=p.name;$('s-lead').textContent=p.lead};
$('show').onclick=$('s-open').onclick=()=>{from=$('show');goto('waterfall-steps')};$('show').addEventListener('pointerenter',()=>replay($('show')));$('s-copy').onclick=()=>copyOf(byId('waterfall-steps'));
const hop=d=>{const L=run_(),p=L[L.indexOf(cur)+d];if(p)goto(p.id)};$('prev').onclick=()=>hop(-1);$('next').onclick=()=>hop(1);
$('copy-top').onclick=()=>copyOf(cur);

/* ---- search palette ---- */
let items=[],pick_=0;
const mac=/Mac|iPhone|iPad/.test(navigator.platform);if(mac)$('k-find').textContent='Cmd K';
const ask=()=>{drawer(false);if($('pal').open)return;$('q').value='';$('pal').showModal();$('q').focus();list()};
const PAGES=[['Library','library'],['Saved','saved'],['Converter','convert'],['Guide','guide'],...GI.map(g=>[g[1],g[3],'Collection'])];
const list=()=>{const q=words($('q').value),low=$('q').value.trim().toLowerCase();let S;
  if(!q.length)S=[['Recent',recent.map(byId).map(p=>({p}))],['Go to',PAGES.map(([n,h,t])=>({n,h,t}))]];
  else{const hit=ORDER.filter(p=>q.every(w=>text(p).includes(w))),rank=p=>{const n=p.name.toLowerCase();return n.startsWith(low)?0:q.every(w=>n.includes(w))?1:q.every(w=>(n+' '+p.lead.toLowerCase()).includes(w))?2:3};hit.sort((a,b)=>rank(a)-rank(b));
    S=[['Patterns',hit.map(p=>({p}))],['Go to',[...PAGES.filter(x=>q.every(w=>x[0].toLowerCase().includes(w))).map(([n,h,t])=>({n,h,t})),...(hit.length>1?[{n:`Show all ${hit.length} in the library`,all:$('q').value.trim()}]:[])]]]}
  items=[];pick_=0;$('res').innerHTML=S.filter(s=>s[1].length).map(([h,L])=>`<h3>${h}</h3>`+L.map(x=>{items.push(x);return`<div role="option" id="r${items.length-1}" data-i="${items.length-1}">${x.p?x.p.name:x.n}<span>${x.p?gOf(x.p)[1]:x.t||''}</span></div>`}).join('')).join('')||'<p>No match. Try a chart type, such as bar or line, or a goal, such as target.</p>';mark()};
const mark=()=>{for(const e of $('res').querySelectorAll('[role=option]'))e.setAttribute('aria-selected',+e.dataset.i===pick_);const e=$('r'+pick_);$('q').setAttribute('aria-activedescendant',e?e.id:'');if(e)pick_?e.scrollIntoView({block:'nearest'}):$('res').scrollTop=0;
  const x=items[pick_],p=x?.p||(x?.h&&(x.h==='convert'?byId('my-slide'):ORDER.find(p=>gOf(p)[3]===x.h)))||null,k=$('peek');if(!p||!k.clientWidth){k.innerHTML='';k._p=null;return}if(k._p===p&&!x.h)return;k._p=p;
  k.innerHTML='<div class="u-th"></div><b></b><p></p>';const g=x.p?null:GI.find(g=>g[3]===x.h);k.children[1].textContent=x.p?p.name:x.n;k.children[2].textContent=x.p?p.lead:g?g[2]:p.lead;thumb(k.firstChild,p);replay(k.firstChild)};
const go=(x,copy)=>{if(!x)return;if(copy&&x.p){copyOf(x.p);return $('pal').close()}$('pal').close();if(x.all){wipe();F.q=x.all;at='';goto('library')}else goto(x.p?x.p.id:x.h)};
$('q').oninput=list;$('q').onkeydown=e=>{const n=items.length;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(n){pick_=(pick_+(e.key==='ArrowDown'?1:n-1))%n;mark()}}else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();$('pal').close()}else if(e.key==='Enter'){e.preventDefault();go(items[pick_],e.ctrlKey||e.metaKey)}};
$('res').onclick=e=>{const o=e.target.closest('[role=option]');if(o)go(items[+o.dataset.i])};$('res').onpointermove=e=>{const o=e.target.closest('[role=option]');if(o&&+o.dataset.i!==pick_){pick_=+o.dataset.i;mark()}};
$('pal').onclick=e=>{if(e.target===$('pal'))$('pal').close()};$('pal').onclose=()=>{$('peek').innerHTML='';$('peek')._p=null};
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();return $('pal').open?$('pal').close():ask()}if($('pal').open)return;
  const f=/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)&&e.target.type!=='checkbox';if(e.key==='/'&&!f){e.preventDefault();return ask()}
  if(e.key==='Escape'){if($('side').classList.contains('u-open')){drawer(false);return $('b-menu').focus()}if(!$('detail').hidden&&!f)goto(at||'library');return}
  if(f||e.ctrlKey||e.metaKey||e.altKey||$('detail').hidden)return;if(e.key==='c')copyOf(cur);if(cur.id!=='my-slide'&&e.target!==$('code')){if(e.key==='s')toggleSave(cur.id);if(e.key==='ArrowRight')hop(1);if(e.key==='ArrowLeft')hop(-1)}if(e.key===' '&&!/^(BUTTON|A)$/.test(e.target.tagName)){e.preventDefault();$('play').click()}});
$('play').onclick=()=>{if(playing)return setPlay(false);if($('rm').checked){$('rm').checked=false;$('still').hidden=true;seek(0)}if(t>=total)seek(0);setPlay(true)};
$('scrub').oninput=e=>{const v=e.target.value/1000*total;setPlay(false);seek(v);$('play').textContent=t>=total?'Replay':'Play'};
document.querySelectorAll('.u-speed button').forEach(b=>b.onclick=()=>{speed=+b.dataset.s;document.querySelectorAll('.u-speed button').forEach(x=>x.setAttribute('aria-pressed',x===b));if(!$('rm').checked){seek(0);setPlay(true)}});
$('rm').onchange=start;
$('t-dax').onclick=()=>{tab='dax';showCode()};$('t-css').onclick=()=>{tab='css';showCode()};
$('o-replay').onchange=e=>{opts.replay=e.target.value;showCode()};$('o-share').onchange=e=>{opts.share=e.target.checked;showCode()};
$('tokens').textContent=TOKENS;$('copy-t').onclick=()=>put(TOKENS,'Copied the shared colors and fonts');
$('copy').onclick=async()=>{if(!await put($('code').textContent,'Copied'))getSelection().selectAllChildren($('code'))};
$('p-file').onchange=e=>{const f=e.target.files[0];if(f)load(f);e.target.value=''};$('p-slide').onchange=e=>{sl=+e.target.value;pick()};$('p-mode').onchange=e=>{mode=e.target.value;pick()};$('p-smooth').onchange=e=>{smooth=e.target.checked;redo()};$('p-dur').onchange=e=>{mdur=Math.max(.2,Math.min(5,+e.target.value||1));redo()};$('p-sample').onclick=()=>{deck=SAMPLE;sl=0;mode='play';mdur=1;pick()};
for(const ev of['dragover','dragleave','drop'])$('detail').addEventListener(ev,e=>{if(cur?.id!=='my-slide')return;e.preventDefault();$('detail').classList.toggle('u-drop',ev==='dragover');if(ev==='drop'){const f=e.dataTransfer.files[0];if(f)load(f)}});
panel();syncSaved();addEventListener('hashchange',route);route();
window.__lab={load,deck:()=>deck,set:(a,b)=>{sl=a;mode=b;pick()},P,ORDER,measure,snippet,opts,showCode,open:open_,size:()=>size};
}
