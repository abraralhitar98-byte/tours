{
const {art:A,emp:E,types:T}=DATA,$=i=>document.getElementById(i),INK='#26383d',CR='#fffaf1',NUM='#1d2c30';
const COL={o:'#3fb1ba',m:'#f08d7c',f:'#79c4a4',r:'#6f9fc4'},PALE={o:'#cfeceb',m:'#fcded6',f:'#d8efe2',r:'#d9e8f3'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let last='';
let S={type:'',name:'',pick:[],first:'',sell:'',cur:'',tone:''},shown=new Set();

/* ---------- الرسم ---------- */
const ic=(k,c)=>A.icons[k].replaceAll('#ABCDEF',c),dp=(k)=>A.dept[k].replaceAll('#ABCDEF',COL[k]);
const g=(x,y,s,c,cl='')=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="${cl}">${c}</g></g>`;
const ln=(d,c,w,e='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
const road=(d,w)=>ln(d,INK,w+7)+ln(d,'#fff',w),dash=(d,c,w=3.6)=>ln(d,c,w,'stroke-dasharray="11 12"');
const tree=(x,y,s)=>g(x,y,s,`<ellipse cx="3" cy="24" rx="20" ry="5" fill="${INK}" opacity=".13"/><path d="M0 24V-16" stroke="${INK}" stroke-width="5"/><path d="M0 -40C22 -40 26 -14 20 -4C16 8 -16 8 -20 -4C-26 -14 -22 -40 0 -40Z" fill="#79c4a4" stroke="${INK}" stroke-width="3.6"/><path d="M0 4V-16M0 -6l8 -8" stroke="${INK}" stroke-width="3" fill="none"/>`);
const pin=(x,y)=>g(x,y,.6,`<path d="M0 46C-34 6 -38 -8 -38 -20a38 38 0 0 1 76 0C38 -8 34 6 0 46Z" fill="#f08d7c" stroke="${INK}" stroke-width="6"/><circle cy="-20" r="14" fill="${CR}" stroke="${INK}" stroke-width="6"/>`);
const wave=(x,y)=>`<path d="M${x} ${y}q9 -9 18 0t18 0" fill="none" stroke="#7dbfc4" stroke-width="3.4" stroke-linecap="round"/>`;

const sc=(()=>{let r='M-1400 240C-900 180 -500 260 -40 215C120 215 120 250 260 235S470 190 600 225S830 260 960 220S1130 200 1240 225C1700 260 2100 180 2600 230';
 return `<path d="M-1400 90C-900 60 -500 130 -20 120C180 70 330 130 520 96S860 70 1010 104S1150 96 1220 80C1700 60 2100 120 2600 90V340H-1400Z" fill="${CR}" stroke="${INK}" stroke-width="4"/>`+[[60,40],[330,60],[700,34],[1080,44]].map(a=>wave(...a)).join('')+road(r,24)+dash(r,INK)+tree(395,150,1)+tree(795,150,1)+tree(30,170,.9)+tree(1175,165,.9)+tree(480,305,.8)+tree(735,300,.8)+
 g(1035,205,.86,dp('o'))+g(780,212,.8,dp('m')).replace('780 212','845 205')+g(600,190,.98,A.shop+'<text y="-105" text-anchor="middle" direction="rtl" font-family="Changa" font-weight="800" font-size="27" fill="#fff">مشروعي</text>')+g(350,208,.84,dp('f'))+g(150,205,.86,dp('r'));})();
$('scene').innerHTML=sc;

function team(){ // ترتيب الموظفين حسب الأقسام، والتقرير آخرهم
  const t=T[S.type];if(!t)return[];
  const l=[];for(const d of ['o','m','f'])for(const k of t.t[d])if(S.pick.includes(k))l.push({...E[k],dd:E[k].d,k,d});
  if(l.length>1)l.push(report(l));
  return l.map((e,i)=>({...e,num:i+1}));
}
function report(l){const n=l.map(e=>e.n).join('، ');return{k:'report',d:'r',n:'التقرير الموحد',i:'report',
  dd:'يجمع أسطر التسليم في تقرير واحد تقرؤه في دقيقة.',g:'أسطر «تسليم اليوم» من بقية الفريق.',r:'بند «يحتاج قراري». هذا هو دورك في الفريق.',
  p:`أنت موظف التقرير الموحد في مشروعي. تعمل في نهاية اليوم.

سألصق لك أسطر التسليم من الموظفين. اكتب تقريرًا واحدًا من صفحة واحدة:
1. خلاصة اليوم في جملتين.
2. جدول الأرقام التي وصلتك.
3. ثلاثة أشياء على الأكثر تحتاج قراري، مرتبة من الأهم، ومع كل واحد الخيارات المتاحة.
4. ما تأخر أو لم يُغلق.
5. أهم مهمة واحدة لصباح الغد.

قواعدك:
- استخدم الأرقام كما وصلتك، ولا تعدّلها ولا تكمل الناقص.
- إذا اختلف رقمان للبند نفسه بين موظفين فاعرض الرقمين واسألني.
- قارن الأسطر بهذه القائمة، واذكر من لم يسلّم منها: ${n}.
- المبيعات والتحصيلات والربح والرصيد أرقام مختلفة، فلا تخلط بينها.
- لا تتخذ القرار بدلًا مني.

إذا فهمت، فاطلب مني أسطر التسليم.`}}

const cx=document.createElement('canvas').getContext('2d'),fit=(s,size,w,f,max)=>{cx.font=`${w} ${size}px "${f}"`;return Math.max(12,Math.min(size,Math.floor(size*max/cx.measureText(s).width)))};
function draw(anim=true){ // يعيد {svg بلا نصوص، النصوص، الارتفاع}
  const t=T[S.type],l=team(),blank=!l.length,rows=[],lab=[];
  const D=['o','m','f','r'],nm0=S.name.trim(),head=blank?'فريقك هنا':nm0?`فريق ${nm0}`:'خريطة فريقي الرقمي',cnt=blank?(t?'اختر مهمة واحدة على الأقل ليظهر فريقك':'اختر نوع مشروعك لتبدأ الخريطة'):S.type==='other'?count(l.length):`${count(l.length)} لمشروع: ${t.n}`;
  for(const d of D){const e=l.filter(x=>x.d===d);if(e.length||blank)rows.push({d,e:blank?Array(d==='r'?1:3).fill(0):e})}
  const RH=346,Y0=356,H=Y0+rows.length*RH+64,L=(x,y,s,size,c=INK,w=800,f='Changa')=>lab.push({x,y,s,size,c,w,f});
  let b='',top='',px=360,py=330,n=0;
  b+=`<rect width="720" height="${H}" fill="#bfe3e3"/>`+[[40,40],[620,60],[90,150],[560,150],[60,H-24],[600,H-26]].map(a=>wave(...a)).join('');
  b+=`<path d="M-40 196C80 160 150 210 270 188S470 170 560 196S690 186 760 200V${H-52}C640 ${H-26} 560 ${H-66} 430 ${H-44}S190 ${H-28} 110 ${H-50}S-10 ${H-40} -40 ${H-46}Z" fill="${CR}" stroke="${INK}" stroke-width="5"/>`;
  rows.forEach((r,i)=>{const cy=Y0+RH/2+i*RH;b+=`<path d="M20 ${cy}C14 ${cy-120} 130 ${cy-164} 290 ${cy-158}S700 ${cy-150} 702 ${cy-14}S600 ${cy+160} 400 ${cy+158}S26 ${cy+140} 20 ${cy}Z" fill="${PALE[r.d]}" stroke="${COL[r.d]}" stroke-width="3.5" stroke-dasharray="3 11" stroke-linecap="round"/>`});
  const main=[],br=[];
  rows.forEach((r,i)=>{const cy=Y0+RH/2+i*RH,rt=i%2===0,ix=rt?592:128;
    main.push(i===0?`M360 330C360 372 ${ix} 340 ${ix} ${cy-60}`:`M${px} ${py+30}C${px} ${py+215} ${ix} ${cy-206} ${ix} ${cy-70}`);
    const xs=r.e.length===3?[424,268,100]:r.e.length===2?[390,190]:[330],sx=x=>rt?x:720-x,ys=r.e.length===1?[4]:[-64,-20,-72];
    let q=`M${ix} ${cy}`;r.p=xs.slice(0,r.e.length).map((x,j)=>[sx(x),cy+ys[j]]);let lx=ix,ly=cy;
    for(const [x,y] of r.p){q+=`C${(lx+x)/2} ${ly} ${(lx+x)/2} ${y} ${x} ${y}`;lx=x;ly=y}
    br.push([q,r.d]);r.ix=ix;r.cy=cy;px=ix;py=cy});
  for(const d of main)b+=road(d,24);for(const [d] of br)b+=road(d,15);
  for(const d of main)b+=dash(d,INK);for(const [d,c] of br)b+=dash(d,COL[c],4.5);
  b+=tree(80,262,.9)+tree(178,238,.8)+tree(640,250,.9)+tree(548,234,.7)+g(360,250,.8,A.shop);
  L(360,166,'مشروعي',23,'#fff');
  L(360,62,head,fit(head,50,800,'Changa',545));
  L(360,108,cnt,27,'#137f88',600,'IBM Plex Sans Arabic');
  for(const r of rows){const nm=r.d==='r'?'التقارير':t?t.d[r.d]:{o:'العمل اليومي',m:'التسويق',f:'المالية'}[r.d];
    b+=g(r.ix,r.cy-14,.82,dp(r.d));L(r.ix,r.cy+122,nm,38);
    r.e.forEach((e,j)=>{const [x,y]=r.p[j];n++;const nw=e&&!shown.has(e.k)&&anim;
      b+=g(x,y,1,`<circle cx="3" cy="5" r="51" fill="${INK}" opacity=".13"/><circle r="50" fill="#fff" stroke="${INK}" stroke-width="4"/><circle r="42" fill="none" stroke="${COL[r.d]}" stroke-width="3.5"/>${e?`<g transform="scale(1.02)">${ic(e.i,COL[r.d])}</g>`:''}<circle cx="-37" cy="-37" r="19" fill="${COL[r.d]}" stroke="${INK}" stroke-width="3.2"/>`,nw?'pop':'');
      L(x-37,y-28.5,String(n),n>9?21:25,NUM);
      if(e){const w=e.n.split(' '),h=w.length>2?2:1;(w.length>1?[w.slice(0,h).join(' '),w.slice(h).join(' ')]:w).forEach((s,z)=>L(x,y+84+z*31,s,27,INK,700,'IBM Plex Sans Arabic'));
        if(e.k===S.first)top+=pin(x+34,y-58)}})}
  shown=new Set(l.map(e=>e.k));
  return{b:b+top,lab,H};
}
const count=n=>n===1?'موظف واحد':n===2?'موظفان':n>10?`${n} موظفًا`:`${n} موظفين`;
function paint(){const m=draw();
  $('map').innerHTML=`<svg viewBox="0 0 720 ${m.H}" role="img" aria-label="${esc(m.lab.map(l=>l.s).join('، '))}">${m.b}${m.lab.map(l=>`<text x="${l.x}" y="${l.y}" text-anchor="middle" direction="rtl" font-family="${l.f},IBM Plex Sans Arabic,sans-serif" font-weight="${l.w}" font-size="${l.size}" fill="${l.c}" ${l.c==='#fff'||l.c===NUM?'':`stroke="${CR}" stroke-width="${l.y<130?0:7}" paint-order="stroke" stroke-linejoin="round"`}>${esc(l.s)}</text>`).join('')}</svg>`}

/* ---------- الأسئلة ---------- */
const chip=(name,type,v,txt,on,c,tc)=>`<label class="chip" style="${c?`--c:${c};--tc:${tc}`:''}"><input type="${type}" name="${name}" value="${v}" id="${name}-${v}" ${on?'checked':''}><span>${esc(txt)}</span></label>`;
function form(){
  $('types').innerHTML=Object.entries(T).map(([k,t])=>chip('type','radio',k,t.n,S.type===k)).join('');
  const t=T[S.type];$('s2').hidden=!t;$('name').placeholder=t?`مثل: ${t.e}`:'';
  if(t)$('tasks').innerHTML=['o','m','f'].map(d=>`<p class="dep" style="--c:${COL[d]}"><i></i>${esc(t.d[d])}</p><div class="chips">${t.t[d].map(k=>chip('task','checkbox',k,E[k].q,S.pick.includes(k),COL[d],INK)).join('')}</div>`).join('');
}
function firsts(){const l=team().filter(e=>e.k!=='report');$('s3').hidden=l.length<2;
  if(!l.some(e=>e.k===S.first))S.first=l[0]?.k||'';
  $('firsts').innerHTML=l.map(e=>chip('first','radio',e.k,e.n,S.first===e.k,COL[e.d],INK)).join('')}

/* ---------- الفريق ---------- */
function sheet(){const t=T[S.type],v=x=>x.trim()||'[ ]';
  return ['ورقة مشروعي',`المشروع ونوعه: ${S.name.trim()?S.name.trim()+'، ':''}${t.n}`,`ماذا أقدّم، وبكم: ${v(S.sell)}`,...t.x.map(x=>`${x}: [ ]`),`نبرة الكلام مع العملاء ولهجته: ${v(S.tone)}`,`العملة: ${v(S.cur)}`,'قرارات لا يتخذها أحد غيري: الخصومات، واسترجاع المبالغ، والشكاوى','إذا احتجت سطرًا فارغًا من هذه الورقة، فاسألني عنه أولًا.'].join('\n')}
const full=e=>`${sheet()}\n\n---\n\n${e.p}`;
function cards(){
  const l=team();$('team').hidden=$('under').hidden=$('bar').hidden=!l.length;if(!l.length)return;
  const f=l.find(e=>e.k===S.first),o=[f,...l.filter(e=>e!==f)];
  $('tt').textContent=`فريقك: ${count(l.length)}`;$('bn').textContent=$('tt').textContent;
  $('tl').textContent=`ابدأ بموظف «${f.n}» وحده لعدة أيام.${l.length>1?' وعندما تعتاد عليه، أضف التالي.':''}`;
  const open=last===S.first?new Set([...document.querySelectorAll('.emp[open]')].map(x=>x.dataset.k)):new Set([S.first]);last=S.first;
  $('emps').innerHTML=o.map(e=>`<details class="emp" data-k="${e.k}" style="--c:${COL[e.d]}" ${open.has(e.k)?'open':''}><summary><span class="num">${e.num}</span><span class="nm">${esc(e.n)}<small>${esc(e.dd)}</small></span>${e===f?'<span class="tag">ابدأ هنا</span>':''}</summary><div class="in"><dl><dt>يحتاج منك</dt><dd>${esc(e.g)}</dd><dt>تراجع أنت</dt><dd>${esc(e.r)}</dd></dl><button type="button" class="btn" data-copy="${e.k}">انسخ التعليمات</button><p class="hint" style="margin:10px 0 0">مرّر داخل المربع لترى التعليمات كاملة.</p><pre tabindex="0">${esc(full(e))}</pre></div></details>`).join('');
}
function all(f=true){if(f)form();firsts();paint();cards();save()}
// لا تخزين: أنواع المهام المختارة فقط تبقى في عنوان الصفحة، حتى لا تضيع الخريطة عند الرجوع من تطبيق آخر
const save=()=>{try{history.replaceState(null,'',S.type?`#${[S.type,...S.pick].join('-')}--${S.first}`:location.pathname+location.search)}catch{}};

/* ---------- الأحداث ---------- */
$('q').addEventListener('submit',e=>e.preventDefault());
$('q').addEventListener('change',e=>{const i=e.target;
  if(i.name==='type'){S.type=i.value;const ok=Object.values(T[S.type].t).flat();S.pick=S.pick.filter(k=>ok.includes(k));all();$('type-'+S.type).focus({preventScroll:true})}
  else if(i.name==='task'){S.pick=i.checked?[...S.pick,i.value]:S.pick.filter(k=>k!==i.value);all(false)}
  else if(i.name==='first'){S.first=i.value;paint();cards();save()}});
$('sug').addEventListener('click',()=>{S.pick=[...T[S.type].s];S.first=S.pick[0];all()});
for(const k of ['name','sell','cur','tone'])$(k).addEventListener('input',e=>{S[k]=e.target.value;if(k==='name')paint();if(S.pick.length)document.querySelectorAll('.emp').forEach(d=>{d.querySelector('pre').textContent=full(team().find(x=>x.k===d.dataset.k))})});
$('go').addEventListener('click',()=>$('mapbox').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}));
$('reset').addEventListener('click',()=>{const b=$('reset');if(!b.dataset.sure){b.dataset.sure=1;b.textContent='اضغط مرة ثانية للتأكيد';setTimeout(()=>{delete b.dataset.sure;b.textContent='ابدأ من جديد'},4000);return}
  delete b.dataset.sure;b.textContent='ابدأ من جديد';S={type:'',name:'',pick:[],first:'',sell:'',cur:'',tone:''};fill();all();scrollTo(0,0)});
async function copy(s){try{await navigator.clipboard.writeText(s);return true}catch{const a=document.createElement('textarea');a.value=s;a.style.cssText='position:fixed;top:0;opacity:0';document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();return ok}}
$('emps').addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;
  const ok=await copy(full(team().find(x=>x.k===b.dataset.copy)));b.textContent=ok?'نُسخت، الصقها في محادثة جديدة':'حدّد النص بالأسفل وانسخه';
  if(!ok)getSelection().selectAllChildren(b.parentElement.querySelector('pre'));setTimeout(()=>b.textContent='انسخ التعليمات',3500)});
$('img').addEventListener('click',async()=>{const m=draw(false),k=1.5,c=document.createElement('canvas');c.width=720*k;c.height=m.H*k;const x=c.getContext('2d');
  const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${720*k}" height="${m.H*k}" viewBox="0 0 720 ${m.H}">${m.b}</svg>`);
  await im.decode();await document.fonts.ready;x.drawImage(im,0,0);x.scale(k,k);x.textAlign='center';x.direction='rtl';x.lineJoin='round';
  for(const l of m.lab){x.font=`${l.w} ${l.size}px ${l.f==='Changa'?'Changa':'"IBM Plex Sans Arabic"'},sans-serif`;if(l.c!=='#fff'&&l.c!==NUM&&l.y>130){x.strokeStyle=CR;x.lineWidth=7;x.strokeText(l.s,l.x,l.y)}x.fillStyle=l.c;x.fillText(l.s,l.x,l.y)}
  x.font='600 20px "IBM Plex Sans Arabic",sans-serif';x.fillStyle='#137f88';x.fillText('أبرار الهتار، AI للعمل',360,m.H-14);
  $('png').src=c.toDataURL('image/png');$('dlg').showModal()});
$('close').addEventListener('click',()=>$('dlg').close());
$('keep').addEventListener('click',async()=>{ // على الجوال: قائمة المشاركة وفيها «حفظ الصورة»، وعلى الكمبيوتر: تنزيل
  const src=$('png').src,bin=atob(src.split(',')[1]),file=new File([Uint8Array.from(bin,c=>c.charCodeAt(0))],'khareeta.png',{type:'image/png'});
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});return}catch(e){if(e.name==='AbortError')return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download='khareeta.png';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)});

function fill(){for(const k of ['name','sell','cur','tone'])$(k).value=S[k]}
{const [a,f='']=location.hash.slice(1).split('--'),[t,...p]=a.split('-');
 if(Object.hasOwn(T,t)){const ok=Object.values(T[t].t).flat();S.type=t;S.pick=ok.filter(k=>p.includes(k));S.first=S.pick.includes(f)?f:''}}
fill();all();
document.fonts.ready.then(()=>paint());
addEventListener('pageshow',()=>setTimeout(()=>{let c=false;for(const k of ['name','sell','cur','tone'])if($(k).value!==S[k]){S[k]=$(k).value;c=true}if(c){paint();cards()}},0)); // ما أعاده المتصفح إلى الخانات يدخل في التعليمات أيضًا
}
