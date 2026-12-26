'use strict';
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const msg={
 menu:['Меню','Menu'],picture:['Картина','Artwork'],scenes:['Фрагменты','Scenes'],search:['Поиск деталей','Hidden details'],poster:['Плакат','Poster'],place:['Лубения','Lubenia'],
 title:['Девять зим,','Nine winters,'],subtitle:['девять жизней','nine lives'],
 one:['У кошки девять жизней. У изгнанника была одна повозка.','The cat has nine lives. The Exile had one wagon.'],
 two:['Лодка пока ещё его. Но кошка уже тасует карты…','He still has the boat. But the cat’s already shuffling…'],
 look:['Рассмотреть картину','Explore the artwork'],get:['Скачать плакат','Download poster'],gallery:['Фрагменты картины','Scenes from the artwork'],
 prev:['Предыдущая зима','Previous winter'],next:['Следующая зима','Next winter'],exit:['Закрыть','Close'],
 challenge:['По следам кошки','On the cat’s trail'],
 instructions:['В каждой из девяти зим спрятаны след лапки и ключ. А в одной — целая связка. Увеличивайте картину и нажимайте на находки. Прогресс сохранится в этом браузере.','Each winter hides a paw print and a key. One hides a whole bunch of keys. Zoom in and tap your finds. Your progress is saved in this browser.'],
 play:['Начать поиск','Start searching'],continue:['Продолжить поиск','Keep searching'],done:['Все тайники найдены!','You found them all!'],
 fromAuthor:['От автора','From the artist'],
 note:['Мне хотелось, чтобы каждый изгнанник нашёл на этой карте свою первую зиму. На картину ушло больше 250 итераций. Алтарь III я и то быстрее собрала!','I wanted every Exile to find their first winter on this map. It took over 250 iterations. Even my Level III Altar took less time to build!'],
 credit:['Grim Soul  ·  Новогодний конкурс  ·  Фан-арт с ИИ','Grim Soul  ·  Holiday Art Contest  ·  AI fan art'],
 total:['Всего на двух сайтах','Totals across both sites'],views:['Просмотры','Views'],downloads:['Скачивания','Downloads'],
 sending:['Загрузка…','Loading…'],direct:['Прямая ссылка','Direct link'],
 paper:['За партию кошка берёт 100 талеров, а плакат отдаёт бесплатно. В PDF уже есть поля. Для печати на A1 выберите «Фактический размер», на A2 — «Вписать в лист».','The cat charges 100 Thalers a game, but the poster is free. The PDF includes margins. Choose “Actual size” for A1 or “Fit to page” for A2.'],
 savePdf:['PDF для печати','Print PDF'],save:['Оригинал JPG','Original JPG'],size:['На русском · по 19,7 МБ','English · 19.7 MB each'],
 reset:['Сначала','Restart'],confirmReset:['Сбросить все находки и начать заново?','Clear your finds and play again?'],hint:['Подсказка','Hint'],all:['Вся картина','Full view'],plus:['Увеличить','Zoom in'],minus:['Уменьшить','Zoom out'],paws:['Следы','Paws'],keys:['Ключи','Keys'],
 help:['Увеличивайте и двигайте картину. Нажимайте на следы и ключи.','Zoom and drag to explore. Tap the paw prints and keys you spot.'],
 found:['След найден!','Paw print found!'],key:['Ключ найден!','Key found!'],ring:['Связка ключей найдена!','Key ring found!'],again:['Уже найдено','Already found'],
 spot:['Ищите след лапки в круге','Look for a paw print in the circle'],item:['Ищите ключ в круге','Look for a key in the circle'],
 error:['Часть деталей не загрузилась.','Some details could not load.'],
 retry:['Повторить','Retry'],
 loading:['Загружаем оригинал','Loading full resolution'],
 ready:['Оригинал загружен','Full resolution loaded']
};
const scenes=[
 // Name, story, thumbnail centre and width (reference width 1500), scene box, paw and key centres in master pixels
 [['Чумные земли','Plaguelands'],['Первый дом, первый костёр. А кто там уже поджидает у двери?','The first hut, the first fire. Who’s already lurking by the door?'],[234,191,287],[40,51,480,282],[1824,965],[2391,1137]],
 [['Лютоволки','Direwolves'],['Айзек и Привратник на страже. А кто на самом деле хранит ключ?','Isaac and the Gatekeeper stand guard. But who really holds the key?'],[767,211,254],[565,99,426,220],[5472,1218],[4485,1332]],
 [['Сопровождение купца','Merchant Escort'],['Под мостом требуют лодку и повозку. А в 2026-м продают обе ради ещё одной партии. Вот она, школа бизнеса в Лубении!','They want a boat and a wagon. By 2026, they’re selling both for one more hand of cards. Welcome to the Lubenia School of Business!'],[1170,206,334],[982,40,400,340],[6944,869],[6753,1833]],
 [['Схрон культистов','Cultist Cache'],['Трое у тайника. Кто из них носит на плаще знак кошки?','Three figures at the cache. Whose cloak bears the mark of the cat?'],[1283,453,263],[1114,320,349,270],[7020,2580],[7330,2720]],
 [['Лагерь Багряных Ангелов','Camp of Scarlet Angels'],['Пока писарь занят, кто-то устроился под его столом. Видите глаза?','While the scribe works, someone is hiding under his desk. Can you see the eyes?'],[717,436,300],[483,310,625,294],[3935,2545],[4396,2610]],
 [['Кошки и крысы','Cats & Rats'],['Пять рыбок, пять крыс. Один кот спит, другой наблюдает. За что их кормят?','Five fish, five rats. One cat naps, the other watches. What are they getting paid for?'],[223,469,255],[62,339,422,242],[1554,2492],[849,2720]],
 [['Алтарь III','Level III Altar'],['Алтарь уже построили. А лодка где? Поищите того, кто всё ещё ждёт её с 2020-го.','The altar is ready. But where’s the boat? Look for someone who’s been waiting for it since 2020.'],[195,704,274],[38,567,341,371],[1505,4650],[626,5172]],
 [['Магистр Карн','Master Karn'],['У Карна всегда есть работа. А над кем в этот раз сжалился ворон с ключом?','There’s always work for Karn. Who might the raven with the key set free?'],[611,776,249],[363,594,431,395],[2899,4471],[2880,5322]],
 [['Эпическая кошка','Epic Cat'],['У изгнанников теперь есть Короб живого огня. А у Ночного гостя — личная жизнь. С кем у него свидание? Только без факелов!','The Exiles got the Pannier of Living Fire. The Night Guest got his evenings back. Who’s his date? No torches, please!'],[1246,851,232],[890,553,583,430],[6843,4821],[5970,4533]]
];
let language=new URLSearchParams(location.search).get('lang')?.toUpperCase()==='EN'?'EN':'RU';
const t=k=>msg[k][language==='EN'?1:0],loc=a=>a[language==='EN'?1:0],map=()=> 'art/map-'+language+'.jpg',full=()=> 'art/Nine-Winters-'+language+'.jpg';
const rail=$('#rail'),viewer=$('#viewer'),printBox=$('#print'),stage=$('#stage'),world=$('#world'),hd=$('#hd');
const W=8496,H=5760,unit=W/1500,found=new Set(),storage='nine-winters.136.finds';
try{for(const n of JSON.parse(localStorage.getItem(storage)||'[]'))if(Number.isInteger(n)&&n>=0&&n<18)found.add(n)}catch{}
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
function counts(){
  $$('.counters').forEach(el=>el.innerHTML=['paw','key'].map((name,i)=>'<span aria-label="'+t(name+'s')+'">'+icon(name)+'<span class="countText">'+t(name+'s')+'</span>'+[...found].filter(n=>n%2===i).length+' / 9</span>').join(''));
  $('[data-t=play]').textContent=t(found.size===18?'done':found.size?'continue':'play');
}
const previousScene=$('#prev'),nextScene=$('#next');
function stepRail(direction){
 const first=rail.firstElementChild.getBoundingClientRect().left;
 const end=rail.scrollWidth-rail.clientWidth;
 const stops=[...rail.children].map(card=>Math.min(end,card.getBoundingClientRect().left-first));
 if(direction<0)stops.reverse();
 const target=stops.find(x=>direction*(x-rail.scrollLeft)>1);
 rail.scrollTo({left:target??(direction>0?end:0)});
 arrows()
}
function arrows(){
 previousScene.disabled=rail.scrollLeft<=1;
 nextScene.disabled=rail.scrollLeft>=rail.scrollWidth-rail.clientWidth-1;
}
function render(){
 document.documentElement.lang=language.toLowerCase();
 document.title=t('title')+' '+t('subtitle')+' · Grim Soul';
 $$('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
 $$('[data-label]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.label)));
 $$('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===language)));
 $$('.map').forEach(el=>{el.src=map();el.alt=document.title});
 $('#file').href=full();
 $('#pdfFile').href='art/Nine-Winters-'+language+'-A1.pdf';
 rail.replaceChildren();
 scenes.forEach(([title,,[x,y,w]],i)=>{
   let btn=document.createElement('button');btn.className='scene';
   btn.innerHTML='<i class="crop"></i><strong>'+(2018+i)+'</strong><span>'+loc(title)+'</span>';
   const crop=btn.firstChild;
   crop.style.backgroundImage='url('+map()+')';
   crop.style.backgroundSize=(1500/w*100)+'% auto';
   crop.style.backgroundPosition=((x-w/2)/(1500-w)*100)+'% '+((y-w/2.34)/(H/unit-w/1.17)*100)+'%';
   btn.onclick=()=>openViewer(i);rail.append(btn)
 });
 counts();arrows();drawTotals()
}
previousScene.onclick=()=>stepRail(-1);
nextScene.onclick=()=>stepRail(1);
rail.onscroll=arrows;
function menu(on){$('#nav').classList.toggle('open',on);$('#menu').setAttribute('aria-expanded',String(on))}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
$$('[data-lang]').forEach(el=>el.onclick=()=>{
 language=el.dataset.lang;render();
 try{const url=new URL(location);url.searchParams.set('lang',language.toLowerCase());history.replaceState(null,'',url)}catch{}
});
$$('[data-print]').forEach(el=>el.onclick=()=>printBox.showModal());
$$('.exit').forEach(el=>el.onclick=()=>el.closest('dialog').close());
printBox.onclick=e=>{if(e.target===printBox){const r=printBox.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)printBox.close()}};
const objects=scenes.flatMap(s=>s.slice(4));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let z=1,left=0,topY=0,min=0,max=2,sw,sh,current=-1,hint=-1,timeout;
function message(text,time=3200){
 clearTimeout(timeout);$('.status').textContent=text;
 if(time)timeout=setTimeout(()=>$('.status').textContent='',time)
}
function markers(){
 const pins=$('#markers');pins.replaceChildren();
 for(let n of [...found,...(hint<0?[]:[hint])]){
  const [x,y]=objects[n],el=document.createElement('i');
  el.className=n===hint?'pin target':'pin';
  el.style.width=el.style.height=Math.max(n===hint?80:18,(n===hint?210:116)*z)+'px';
  el.style.left=x*z+'px';el.style.top=y*z+'px';pins.append(el)
 }
}
function draw(){
 const w=W*z,h=H*z;
 left=w<=sw?(sw-w)/2:clamp(left,sw-w,0);
 topY=h<=sh?(sh-h)/2:clamp(topY,sh-h,0);
 world.style.transform='translate('+left+'px,'+topY+'px)';
 world.style.width=w+'px';world.style.height=h+'px';
 $('#percent').textContent=Math.round(z/min*100)+'%';
 $('#out').disabled=z<=min+.00001;$('#in').disabled=z>=max-.00001;
 markers();queueTiles()
}
function moveTo(x,y,s){
 z=clamp(s,min,max);left=sw/2-x*z;topY=sh/2-y*z;draw()
}
function zoom(s,x=sw/2,y=sh/2,nx=x,ny=y){
 const newZoom=clamp(s,min,max);
 left=nx-(x-left)*newZoom/z;topY=ny-(y-topY)*newZoom/z;z=newZoom;draw()
}
function resizeStage(){
 sw=stage.clientWidth;sh=stage.clientHeight;min=Math.max(.001,Math.min(sw/W,sh/H));max=Math.max(2,min*6)
}
function select(i,focusScene=true){
 current=i;hint=-1;message('');
 const scene=scenes[i];
 $('#caption').innerHTML=scene?'<b>'+(2018+i)+' · '+loc(scene[0])+'</b>'+loc(scene[1]):t('help');
 resizeStage();
 if(scene&&focusScene){
  const [x,y,w,h]=scene[3];
  moveTo((x+w/2)*unit,(y+h/2)*unit,Math.min(sw/w,sh/h)/unit)
 }else moveTo(W/2,H/2,min);
}
// Adjacent tiles overlap by a 16 px JPEG block so fractional zoom can't expose seams.
const edge=1440,overlap=16,tiles=new Map();
const loadNotice=$('#detailNotice'),loadText=$('#detailText'),retry=$('#retry');
let wanted=[],frame=0,noticeTimer=0;
function removeTile(tile){
 clearTimeout(tile.timer);
 if(tile.img){
  tile.img.onload=tile.img.onerror=null;
  tile.img.remove();
  tile.img.removeAttribute('src');
 }
 tiles.delete(tile.path)
}
function showProgress(){
 const loaded=wanted.filter(t=>t.state==='ready').length;
 const failed=wanted.some(t=>t.state==='failed');
 const pending=loaded<wanted.length;
 const finished=!pending&&wanted.length&&hd.getAttribute('aria-busy')==='true';
 retry.hidden=!failed;
 if(pending||!wanted.length||finished){
  clearTimeout(noticeTimer);
  loadNotice.hidden=!wanted.length;
  if(pending)loadText.textContent=failed?t('error'):t('loading')+' '+loaded+' / '+wanted.length;
  else if(finished){
   loadText.textContent=t('ready')+(wanted.length===24?' · 8496 × 5760':'');
   noticeTimer=setTimeout(()=>{loadNotice.hidden=true},1800)
  }
 }
 hd.setAttribute('aria-busy',String(pending))
}
function pump(){
 if(!viewer.open)return;
 let available=4-wanted.filter(t=>t.state==='loading').length;
 for(const tile of wanted){
  if(available<=0)break;
  if(tile.state==='queued'){startTile(tile);available--}
 }
 showProgress()
}
function startTile(tile){
 const img=new Image();
 tile.img=img;tile.state='loading';tile.tries++;
 img.alt='';img.draggable=false;img.decoding='async';img.referrerPolicy='no-referrer';
 Object.assign(img.style,{left:100*tile.x/W+'%',top:100*tile.y/H+'%',width:100*tile.w/W+'%',height:100*tile.h/H+'%'});
 const active=()=>tiles.get(tile.path)===tile&&tile.img===img&&tile.state==='loading';
 const fail=()=>{
  if(!active())return;
  clearTimeout(tile.timer);tile.state='failed';
  img.onload=img.onerror=null;img.removeAttribute('src');
  if(tile.tries<3){
   tile.state='waiting';
   tile.timer=setTimeout(()=>{tile.state='queued';pump()},900)
  }
  pump()
 };
 img.onerror=fail;
 img.onload=async()=>{
  if(!active())return;
  if(img.naturalWidth!==tile.w||img.naturalHeight!==tile.h)return fail();
  try{if(img.decode)await img.decode()}catch{return fail()}
  if(!active())return;
  clearTimeout(tile.timer);
  img.onload=img.onerror=null;
  tile.state='ready';hd.append(img);pump()
 };
 // A blocked mirror must never prevent a final same-origin retry.
 const mirror=location.hostname==='k0shk.github.io'?'https://grimsoul.olya-parkhimovich.chatgpt.site/':
  location.hostname==='grimsoul.olya-parkhimovich.chatgpt.site'?'https://k0shk.github.io/grimsoul/':'';
 const backup=tile.tries===2&&mirror;
 tile.timer=setTimeout(fail,backup?12000:tile.tries===1?22000:60000);
 img.src=backup?mirror+tile.path:tile.path+(tile.tries>1?'?retry='+tile.tries:'')
}
function updateTiles(){
 frame=0;
 if(!viewer.open)return;
 // Load the visible original even at 100%. The small overview is only a placeholder.
 // On tall screens the selected scene can sit above or below the viewport centre.
 let cx=(sw/2-left)/z,cy=(sh/2-topY)/z;
 if(current>=0){
  const [x,y,w,h]=scenes[current][3],fx=(x+w/2)*unit,fy=(y+h/2)*unit;
  if(Math.abs(fx-cx)*z<sw/2&&Math.abs(fy-cy)*z<sh/2){cx=fx;cy=fy}
 }
 const visible=[];
 for(let y=0;y<H;y+=edge)for(let x=0;x<W;x+=edge){
   if((x+edge)*z+left<=0||x*z+left>=sw||(y+edge)*z+topY<=0||y*z+topY>=sh)continue;
   const path='art/tiles/'+language+'-'+y/edge+'-'+x/edge+'.jpg';
   let tile=tiles.get(path);
   if(!tile){
    const x0=Math.max(0,x-overlap),y0=Math.max(0,y-overlap);
    tile={path,x:x0,y:y0,w:Math.min(W,x+edge+overlap)-x0,h:Math.min(H,y+edge+overlap)-y0,state:'queued',tries:0};
    tiles.set(path,tile)
   }
   tile.distance=Math.hypot(x+edge/2-cx,y+edge/2-cy);
   visible.push(tile)
 }
 wanted=visible.sort((a,b)=>a.distance-b.distance);
 for(const tile of tiles.values())if(!wanted.includes(tile))removeTile(tile);
 pump()
}
function queueTiles(){
 if(!frame)frame=requestAnimationFrame(updateTiles)
}
function retryDetails(){
 if(!viewer.open)return;
 for(const tile of wanted)if(tile.state==='failed'){tile.tries=0;tile.state='queued'}
 pump()
}
retry.onclick=()=>{stage.focus({preventScroll:true});retryDetails()};
window.addEventListener('online',retryDetails);
function clearDetails(){
 cancelAnimationFrame(frame);frame=0;wanted=[];
 for(const tile of tiles.values())removeTile(tile);
 showProgress()
}
$('#low').onerror=queueTiles;
function openViewer(i=-1){
 const low=$('#low');
 if(low.getAttribute('src')!==map()||(low.complete&&!low.naturalWidth))low.src=map();
 $('#tip').textContent=found.size===18?t('reset'):t('hint');
 viewer.showModal();stage.focus({preventScroll:true});select(i);
}
$$('[data-open]').forEach(el=>el.onclick=()=>openViewer());
$('#back').onclick=()=>select(current<=0?8:current-1);
$('#forward').onclick=()=>select((current+1)%9);
$('#in').onclick=()=>zoom(z*1.6);$('#out').onclick=()=>zoom(z/1.6);$('#fit').onclick=()=>select(-1);
$('#tip').onclick=()=>{
 if(found.size===18){if(confirm(t('confirmReset'))){found.clear();try{localStorage.removeItem(storage)}catch{}counts();select(-1);$('#tip').textContent=t('hint')}return}
 let i=current<0?0:current*2;
 let n=objects.map((_,j)=>(i+j)%18).find(k=>!found.has(k));
 if(n===undefined)return;
 if(current!==Math.floor(n/2))select(Math.floor(n/2));
 hint=n;moveTo(...objects[n],Math.max(z,Math.min(1,Math.min(sw,sh)/520)));message(t(n%2?'item':'spot'))
};
function tap(x,y){
 const X=(x-left)/z,Y=(y-topY)/z;
 if(X<0||X>W||Y<0||Y>H)return;
 let near=-1,d=Infinity;
 objects.forEach(([u,v],i)=>{let len=Math.hypot(X-u,Y-v);if(len<d){near=i;d=len}});
 if((z>=Math.min(.29,min*2.3)||d<36)&&d<Math.max(near%2?84:53,25/z)){
  if(found.has(near)){message(t('again'));return}
  if(hint===near)hint=-1;
  found.add(near);counts();markers();
  try{localStorage.setItem(storage,JSON.stringify([...found]))}catch{}
  $('#tip').textContent=found.size===18?t('reset'):t('hint');
  message(t(found.size===18?'done':near===17?'ring':near%2?'key':'found')+'  ·  '+(2018+Math.floor(near/2)));return
 }
 if(z<max)zoom(z*2,x,y)
}
const pointers=new Map();
let anchor=null;
const point=e=>{const r=stage.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
const mid=()=>{let [[x,y],[a,b]]=pointers.values();return [(x+a)/2,(y+b)/2,Math.max(1,Math.hypot(x-a,y-b))]};
stage.onpointerdown=e=>{
 if(e.button!==0||e.target===retry)return;
 stage.setPointerCapture(e.pointerId);const p=point(e);pointers.set(e.pointerId,p);anchor=pointers.size===1?p:null
};
stage.onpointermove=e=>{
 const old=pointers.get(e.pointerId);if(!old)return;
 const [x,y]=point(e);
 if(pointers.size===2){
  const [cx,cy,d]=mid();pointers.set(e.pointerId,[x,y]);
  const [nx,ny,l]=mid();zoom(z*l/d,cx,cy,nx,ny)
 }else{
  if(anchor&&Math.hypot(x-anchor[0],y-anchor[1])<5)return;
  anchor=null;left+=x-old[0];topY+=y-old[1];pointers.set(e.pointerId,[x,y]);draw()
 }
};
stage.onpointerup=e=>{if(pointers.has(e.pointerId)&&anchor)tap(...point(e));pointers.delete(e.pointerId);anchor=null};
stage.onpointercancel=stage.onlostpointercapture=e=>{pointers.delete(e.pointerId);anchor=null};
viewer.onclose=()=>{if(viewer.open)return;pointers.clear();anchor=null;message('');clearDetails()};
stage.addEventListener('wheel',e=>{e.preventDefault();zoom(z*Math.exp(-clamp(e.deltaY*(e.deltaMode===1?16:1),-180,180)*.0037),...point(e))},{passive:false});
viewer.onkeydown=e=>{
 if(e.key==='+'||e.key==='=')zoom(z*1.5);
 else if(e.key==='-')zoom(z/1.5);
 else if(e.key==='0')select(-1);
 else if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){
  left+=e.key==='ArrowRight'?-65:e.key==='ArrowLeft'?65:0;topY+=e.key==='ArrowUp'?65:e.key==='ArrowDown'?-65:0;draw()
 }else return;
 e.preventDefault()
};
window.addEventListener('resize',()=>{
 arrows();if(!viewer.open)return;
 const x=(sw/2-left)/z,y=(sh/2-topY)/z,f=z/min;
 resizeStage();moveTo(x,y,f*min)
});
// One anonymous event per visible page load or received file. The counter
// runs independently of the viewer, links and local search progress.
const counterURL='https://grimsoul-test.olya-parkhimovich.chatgpt.site/api/totals';
let totals=null,viewStarted=false,lastCheck=0;
function drawTotals(){
 if(!totals)return;
 for(const key of ['views','downloads'])$('#'+key).textContent=totals[key].toLocaleString(document.documentElement.lang)
}
async function syncTotals(kind){
 if(!['k0shk.github.io','grimsoul.olya-parkhimovich.chatgpt.site'].includes(location.hostname))return;
 lastCheck=Date.now();
 const id=kind?Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join(''):'';
 const url=counterURL+(kind?'?event='+kind+'&id='+id:'');
 for(let attempt=0;attempt<(kind?2:1);attempt++){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8500);
  try{
   const response=await fetch(url,{method:kind?'POST':'GET',mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',keepalive:true,signal:controller.signal});
   if(!response.ok)throw Error('Counter unavailable');
   const data=await response.json();
   if(!['views','downloads'].every(key=>Number.isSafeInteger(data[key])&&data[key]>=(totals?.[key]||0)))return;
   totals=data;drawTotals();return
  }catch{
   if(!attempt&&kind)await new Promise(resolve=>setTimeout(resolve,1800))
  }finally{clearTimeout(timer)}
 }
}
function refresh(){
 if(document.visibilityState!=='visible')return;
 if(!viewStarted){viewStarted=true;syncTotals('views')}
 else if(Date.now()-lastCheck>=60000)syncTotals()
}
document.addEventListener('visibilitychange',refresh);
window.addEventListener('online',()=>{lastCheck=0;refresh()});
setInterval(refresh,60000);

// These are the exact sizes of the four published files, in bytes.
const fileSizes={RU:{pdf:19733960,jpg:19729194},EN:{pdf:19719818,jpg:19715219}};
function posterDownload(link,kind){
 const label=link.querySelector('span');
 link.addEventListener('click',async event=>{
  if(event.button||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||!URL.createObjectURL||!window.ReadableStream||!('download' in link))return;
  if(link.dataset.direct===link.href)return;
  event.preventDefault();
  if(link.hasAttribute('aria-busy'))return;
  const url=link.href,expected=fileSizes[language][kind];
  const controller=new AbortController();
  let timer;
  const watchdog=()=>{clearTimeout(timer);timer=setTimeout(()=>controller.abort(),45000)};
  link.setAttribute('aria-busy','true');
  label.textContent=t('sending');
  try{
   watchdog();
   const response=await fetch(url,{signal:controller.signal});
   if(response.status!==200)throw Error('Missing file');
   const reader=response.body.getReader(),chunks=[];
   let bytes=0;
   while(true){
    const {value,done}=await reader.read();
    if(done)break;
    watchdog();bytes+=value.byteLength;
    if(bytes>expected)throw Error('Unexpected size');
    chunks.push(value);
    label.textContent=kind.toUpperCase()+' · '+Math.floor(100*bytes/expected)+'%'
   }
   if(bytes!==expected)throw Error('Incomplete file');
   const blob=new Blob(chunks,{type:kind==='pdf'?'application/pdf':'image/jpeg'});
   const save=document.createElement('a');
   save.href=URL.createObjectURL(blob);save.download=url.split('/').pop();
   save.hidden=true;printBox.append(save);save.click();save.remove();
   setTimeout(()=>URL.revokeObjectURL(save.href),60000);
   if(event.isTrusted)syncTotals(kind)
  }catch{
   controller.abort();
   // Keep an ordinary download available even if streaming is unsupported.
   link.dataset.direct=url
  }finally{
   clearTimeout(timer);link.removeAttribute('aria-busy');
   label.textContent=t(link.dataset.direct===link.href?'direct':label.dataset.t)
  }
 })
}
posterDownload($('#pdfFile'),'pdf');posterDownload($('#file'),'jpg');
render();refresh()
