'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const BASE='https://www.lebadamotors.com/', LIST=BASE+'used/2018-Jeep-Wrangler-id14768661.html';
const assets=window._media||{},file=name=>assets[name]||('assets/'+name), pad=n=>String(n).padStart(2,'0'), photo=i=>file(pad(i)+'.jpg'), at=t=>'00:'+pad(Math.floor(t));
const film=$('#film'),frame=$('#frame'),stage=$('#stage'),mode=$('#mode'),panel=$('#panel'),dialog=$('#dialog'),inside=$('#inside'),rail=$('#rail'),seek=$('#seek'),play=$('#play'),sound=$('#sound');
const paths={spot:'M12 8V16M8 12H16M21.5 12A9.5 9.5 0 1 1 2.5 12A9.5 9.5 0 1 1 21.5 12',
 play:'M6 3L21 12 6 21Z',pause:'M6 4H10V20H6ZM14 4H18V20H14Z',skip:'M4 4L16 12 4 20ZM19 4H21V20H19Z',plus:'M12 4V20M4 12H20',x:'M5 5L19 19M19 5L5 19',right:'M9 5L16 12 9 19',prev:'M15 5L8 12 15 19',ne:'M5 19L19 5M6 5H19V18',arrow:'M3 12H21M14 5L21 12 14 19',back:'M20 12H3M10 5L3 12 10 19',
 image:'M4 4H20Q22 4 22 6V18Q22 20 20 20H4Q2 20 2 18V6Q2 4 4 4ZM2 17L8 11 13 16 17 12 22 17M17 8a1.4 1.4 0 1 1-2.8 0a1.4 1.4 0 1 1 2.8 0',
 sound:'M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 5Q26 12 19 19',mute:'M3 9H7L12 5V19L7 15H3ZM16 9L22 15M16 15L22 9',
 expand:'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15',small:'M9 3V9H3M21 9H15V3M15 21V15H21M3 15H9V21',
 doc:'M5 2H14L20 8V22H5ZM14 2V8H20M9 12H16M9 16H16',spec:'M4 3H20V21H4ZM8 8H16M8 12H16M8 16H13',
 pin:'M20 10Q20 15 12 22Q4 15 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
 save:'M5 4Q5 3 6 3H18Q19 3 19 4V21L12 16 5 21Z',check:'M4 12L9 17 20 6',
 spin:'M9 5L13 8 9 11M13 8C-1 7 -2 16 8 17M16 8C24 9 25 16 12 17M15 14L11 17 15 20',
 roof:'M2 19V14L5 9H19L22 14V19M2 15H22M12 11V2M8 6L12 2 16 6M5 18H8M16 18H19',
 engine:'M6 8H16L18 10V12H20L21 10H23V18H20L18 16H17L15 19H9L6 16H4V10H6ZM8 5H14M11 5V8M1 10V16M1 13H4',
 auto:'M5 7V18M12 7V18M19 7V12H5M3 3H7V7H3ZM10 3H14V7H10ZM17 3H21V7H17ZM3 18H7V22H3ZM10 18H14V22H10Z',
 gauge:'M4 18a10 10 0 1 1 16 0ZM12 15L17 9M5 12H7M12 5V7M7 8L8 9',
 mail:'M3 5H21V19H3ZM3 6L12 13 21 6',sms:'M4 4H20Q22 4 22 6V16Q22 18 20 18H9L3 22V6Q3 4 4 4ZM8 9H17M8 13H14',sun:'M16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12M12 1V4M20 4L18 6M23 12H20M20 20L18 18M12 23V20M4 20L6 18M1 12H4M4 4L6 6',
 restore:'M4 10A8.5 8.5 0 1 1 5 17M4 4V10H10',drag:'M3 12H21M7 8L3 12 7 16M17 8L21 12 17 16',fuel:'M3 21H15M5 20V3H14V20M5 10H14M14 12Q17 12 17 15V17Q17 21 21 18V8L17 4M18 6V9H21',
 camera:'M2 6H16V18H2ZM16 10L22 6V18L16 14Z'};
function ic(id){return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[id]}" ${['play','pause','skip'].includes(id)?'fill="currentColor" stroke="none"':''}/></svg>`}
$$('[data-icon]').forEach(el=>el.innerHTML=ic(el.dataset.icon));
$$('[data-file]').forEach(el=>el.src=file(el.dataset.file));
const button=(go,label,ico='',cls='btn',tail='')=>`<button class="${cls}" data-go="${go}">${ico?ic(ico):''}${label}${tail?ic(tail):''}</button>`;
const arrow=(dir,name)=>`<button class="orb" data-go="${dir}" aria-label="${name}">${ic(dir==='minus'?'prev':'right')}</button>`;
const scenes=[
 [0,0,'First look','3.6L V6','What’s under the hood?','Behind that grille is a 3.6L Pentastar V6 with Stop-Start, paired with an eight-speed automatic.','11.7 L/100 km combined · Factory rating','fuel','Estimate fuel cost','fuel'],
 [9.533,2,'Rear view','Cargo area','Pack for five. Or two.','The spare rides outside on the swing gate. Inside, the rear bench folds in a 60/40 split so longer gear can share the back with a passenger.','Full-size spare · Split rear bench','cargo','Look in the back','image'],
 [18.833,3,'Power top','Power top','The sky switch.','No roof panels to lift off. The Sky One-Touch Power Top slides back above both rows. The rear quarter windows come out, too.','$3,995 factory option when new','sky','Try the roof switch','sun'],
 [23.066,4,'Cabin','Seating','Bring the crew.','Four doors make the back seats easy to reach. Up front, the cloth buckets sit below the open roof, with automatic climate control for the drive home.','5 seats · Black cloth · 4 doors','seats','Explore the seats','image'],
 [31.433,5,'Wheels','Wheels & steps','A step up.','Look below the doors for the tubular side steps. They give you a place to plant a foot on your way in. Behind them sit 18-inch polished aluminum wheels.','255/70R18 tires · Body-colour flares','wheels','View close-ups','image'],
 [35.666,6,'Cockpit','Navigation & audio','Pick the playlist.','An 8.4-inch Uconnect screen puts GPS, Apple CarPlay and Android Auto within reach. Your music plays through Alpine premium audio.','Bluetooth · HD radio · Push-button start','dash','Explore the screen','spec'],
 [43.4,7,'4×4 system','4×4 system','Why two levers?','The tall lever controls the automatic. The short one selects the Command-Trac 4×4 modes, including low range.','2.72:1 low range · Hill Descent Control','shift','Compare the levers','auto'],
 [48.066,8,'ParkView','Backup camera','See past the spare.','ParkView puts a rear view on the 8.4-inch screen in reverse. Try the toggle to compare both displays.','ParkView · On-screen guidelines','camera','Try reverse view','camera'],
 [54.6,9,'Test drive','Test drive','Your turn.','Bring your saved features along. We’ll show you how they work on this Wrangler at Lebada Motors in Cambridge.','Stock #S4666 · 150,568 km','contact','Ask about a test drive','ne']
];
const DUR=57.733, pics=['','Front passenger side','Front driver side','Rear driver side','Rear passenger side','Front','Rear','Passenger side','Driver side','Full dashboard','Driver’s seat','Steering wheel','Uconnect 4C NAV','Cabin from the rear','Open Sky roof','Passenger view','GPS navigation','Apps','Odometer','Leather-wrapped wheel','Cruise controls','Phone and menu controls','Climate controls','Transfer case and shifter','Door and mirror controls','Driver’s bucket seat','Front seating','Rear seating','Rear bench','Cargo area','Rear glass','Overhead console','Exterior mirror','Sahara badge','Wheel and tire','Front detail','Key fob'];
const groups={spin:[1,5,2,8,3,6,4,7],cargo:[29,30,28,6],wheels:[34,33,35,8],seats:[27,28,25,26,13,14],dash:[16,17,22,11],shift:[23]};
let pinsOn=true,idx=0,view='',sub=0,started=false,muted=false,selected=new Set(),gallery=1,anim=0,af=0,roof=0,lastPins='',ended=false,notice;
function ping(s){let el=$('#toast');el.textContent=s;el.hidden=false;clearTimeout(notice);notice=setTimeout(()=>el.hidden=true,2500)}
function mark(){
 const b=$('#save');if(b){let has=selected.has(idx);b.innerHTML=ic(has?'check':'save')+(has?'Saved for test drive':'Save for test drive');b.classList.toggle('bookmark',has);b.setAttribute('aria-pressed',String(has))}
 $('#count').hidden=!selected.size;$('#count').textContent=selected.size;
}
function flip(i){selected.has(i)?selected.delete(i):selected.add(i);mark()}
function makePanel(){
 const s=scenes[idx],info=!started&&!view;
 const price='<div class="price">$21,995 <small>CAD + HST &amp; licensing</small></div>';
 const back=button('home','Wrangler overview','back','kicker');
 if(info){
 panel.innerHTML=`<div class="heading intro"><div class="eyebrow">2018 Jeep</div><h1>Wrangler</h1><div class="trim">Unlimited Sahara 4×4</div>
  <div class="stats"><span class="metric">${ic('gauge')}150,568 km</span><span class="metric">${ic('engine')}3.6L V6</span><span class="metric">${ic('auto')}8-speed</span></div></div>
  <div class="lower">${price}<div class="quick">${button('spin','8-angle exterior','spin','btn primary','right')}${button('sky','Open the roof','sun','btn','right')}</div></div>`;
 }else if(view==='spin'){
 panel.innerHTML=`<div class="heading">${back}<div class="eyebrow">Exterior · 8 angles</div><h3 id="angle"></h3><p class="desc">Drag across the Jeep or tap the arrows to turn it through eight real studio angles.</p></div><div class="lower"><div class="data">Granite Crystal Metallic<br>Unlimited Sahara 4×4</div><div class="quick">${button('return','Back to video','back','btn primary')}${button('sky','Open the roof','sun')}</div></div>`;
 }else{
 let title=s[4],desc=s[5],facts=s[6];
 if(view==='sky'){title='Let the sky in.';desc='Use the switch or drag the slider. The animated shade illustrates the opening over a real view from this Jeep. Watch the walkaround to see the roof already open.';facts='Sky One-Touch · $3,995 option when new'}
 if(view==='shift'){title=sub?'Eight speeds.':'The short lever.';desc=sub?'The larger lever on the right selects the automatic transmission’s gears. The smaller one controls the transfer case.':'The smaller lever on the left controls the transfer case. It gives this Sahara a low range for slow, demanding terrain.'}
 if(view==='dash'){title=['Built-in GPS.','Apps & audio.','Cabin climate.','At the wheel.'][sub];desc=['See the navigation map on the factory 8.4-inch Uconnect display. The Jeep also supports Apple CarPlay and Android Auto.','Open the apps view for a closer look at the factory screen. Audio runs through the Alpine premium system. Subscription services may require renewal.','Physical knobs below the screen control the temperature. The automatic setting helps keep the cabin comfortable.','Cruise and phone controls sit on the leather-wrapped wheel, in front of a configurable 7-inch cluster display.'][sub]}
 if(view==='camera'){title=sub?'In reverse.':'Before reverse.';desc='Toggle between two still frames from the walkaround. Notice how the rear view fills the screen when reverse is selected.';facts='Actual screen footage · Stock S4666'}
 const action=view?button('resume','Resume tour','play','btn primary'):button(s[7],s[8],s[9],'btn primary','right');
 panel.innerHTML=`<div class="heading">${back}<div class="eyebrow">${pad(idx+1)} / ${s[2]}</div><h3>${title}</h3><p class="desc">${desc}</p></div><div class="lower">${idx===8?price:'<div class="data">'+facts+'</div>'}<div class="quick">${action}${idx===8?button('replay','Watch again','restore'):'<button id="save" class="btn" data-go="save"></button>'}</div></div>`;
 }
 mark()
}
function syncRail(){
 $$('.chapter').forEach((e,i)=>e.setAttribute('aria-current',String(i===idx)));
 $('#chapterCount').textContent=pad(idx+1)+' / '+pad(scenes.length);
 const tile=rail.children[idx];if(tile.offsetLeft<rail.scrollLeft+rail.offsetLeft||tile.offsetLeft+tile.offsetWidth>rail.scrollLeft+rail.offsetLeft+rail.offsetWidth)rail.scrollLeft=tile.offsetLeft-rail.offsetLeft-12
}
const pinMap=[
 [0,2.5,[[43,13,42,13,'Power top','sky'],[53,36,50,36,'3.6L V6','fuel'],[37,70,34,69,'18″ wheels','wheels']]],
 [2.5,5.033,[[52,21,42,39,'3.6L V6','fuel']]],
 [5.033,7.45,[[57,72,25,74,'18″ wheels','wheels']]],
 [7.45,9.533,[[77,40,39,37,'Cabin','seats']]],
 [9.533,13.033,[[61,69,38,70,'18″ wheels','wheels']]],
 [13.033,15.833,[[63,54,42,55,'Cargo area','cargo']]],
 [15.833,18.833,[[55,70,28,71,'18″ wheels','wheels']]],
 [18.833,23.066,[[53,33,63,30,'Roof switch','sky']]],
 [23.066,26.9,[[42,26,63,30,'Cockpit','dash']]],
 [26.9,29.3,[[26,56,29,61,'Rear seats','seats']]],
 [29.3,31.433,[[40,30,29,21,'Power top','sky']]],
 [31.433,33.6,[[42,47,51,59,'Side steps','wheels']]],
 [33.6,35.666,[[39,58,40,58,'18″ wheels','wheels']]],
 [35.666,39.166,[[63,39,58,25,'Uconnect','dash']]],
 [39.166,41.5,[[81,31,69,29,'Uconnect','dash']]],
 [41.5,43.4,[[69,29,48,20,'Uconnect','dash']]],
 [43.4,46.3,[[32,46,35,61,'4×4 lever','shift']]],
 [46.3,48.066,[[40,33,42,42,'Climate controls','climate']]],
 [48.066,52,[[45,34,48,26,'ParkView','camera']]],
 [52,54.6,[[22,32,29,43,'4×4 lever','shift']]],
 [54.6,57.75,[[44,41,56,44,'Test drive','contact']]]
];
function displayPins(t){
 let n=pinMap.findIndex(x=>x[0]<=t&&t<x[1]);if(n<0)return;
 let [a,b,list]=pinMap[n],p=(t-a)/(b-a);
 const el=$('#pins');
 if(n!==lastPins){el.innerHTML=list.map(x=>`<button class="pin" data-go="${x[5]}" aria-label="${x[4]}">${ic('plus')}<label>${x[4]}</label></button>`).join('');lastPins=n}
 list.forEach(([x,y,u,v],i)=>{let pin=el.children[i],r=x+(u-x)*p;pin.style.left=r+'%';pin.style.top=(y+(v-y)*p)+'%';pin.classList.toggle('inv',r>65)})
}
function clock(){
 if(view)return;
 let t=film.currentTime||0,n=scenes.reduce((j,s,i)=>t>=s[0]?i:j,0);
 if(idx!==n){idx=n;makePanel();syncRail()}
 displayPins(t);
 seek.value=t;$('#track').style.setProperty('--v',t/DUR*100+'%');
 $('#time').textContent=at(t)+' / 00:58';seek.setAttribute('aria-valuetext',at(t));
 $('#badge').textContent=started?pad(idx+1)+' / '+scenes[idx][2]:'Interactive tour'
}
function animate(){clock();if(!film.paused&&!view)af=requestAnimationFrame(animate)}
function status(){
 play.innerHTML=film.paused?(ended?ic('restore')+'Replay':ic('play')+(started?'Resume':'Play tour')):ic('pause')+'Pause';
 $('#pinTip').hidden=started||!pinsOn;
 sound.innerHTML=ic(muted?'mute':'sound');sound.title=muted?'Turn on soundtrack':'Mute soundtrack';sound.setAttribute('aria-label',sound.title);film.muted=muted
}
function playNow(){
 if(view)clearMode();
 if(ended){film.currentTime=0;ended=false}
 if(!started){started=true;makePanel()}
 film.play().catch(e=>{if(e.name!=='AbortError')ping('Open this file in Chrome or Safari for video playback.')});status()
}
function toggle(){if(view)return;if(film.paused)playNow();else film.pause()}
function clearMode(){
 cancelAnimationFrame(anim);view='';mode.innerHTML='';mode.hidden=true;$('#pins').hidden=$('#bottom').hidden=false;sound.hidden=false;$('#hidepins').hidden=false;$('#pins').hidden=!pinsOn;$('#escape')?.remove();clock();makePanel();syncRail();status()
}
function jump(n,auto=true){
 const i=(n+scenes.length)%scenes.length;
 film.pause();started=true;ended=false;film.currentTime=scenes[i][0]+.045;clearMode();if(auto)playNow()
}
function reset(){film.pause();started=false;ended=false;film.currentTime=0;clearMode()}


const viewIdx={sky:2,dash:5,camera:7,shift:6,spin:0,cargo:1,seats:3,wheels:4};
function openMode(type,start=0){
 film.pause();cancelAnimationFrame(anim);view=type;sub=start;idx=viewIdx[view];
 mode.className='mode '+(view==='spin'?'spin':view==='camera'?'cc':view==='sky'?'roof':view==='dash'?'screen':'photos');
 mode.hidden=false;$('#pins').hidden=$('#bottom').hidden=true;sound.hidden=true;$('#hidepins').hidden=true;
 $('#badge').textContent=({sky:'Roof simulation',camera:'ParkView · Still frames',spin:'8-angle exterior',dash:'Cabin controls',shift:'Centre console'})[view]||scenes[idx][2];
 $('#escape')?.remove();$('#full').insertAdjacentHTML('afterend','<button class="orb" id="escape" aria-label="Back to video" data-go="return">'+ic('x')+'</button>');
 syncRail();
 if(view==='sky'){
  mode.innerHTML=`<img alt="View upward through the open roof" class="pic" src="${file('sky.jpg')}"><svg class="sunroof" viewBox="0 0 640 360" preserveAspectRatio="none" style="stroke:none"><defs>
   <linearGradient id="shade" x1="0" x2="0.15" y1="0" y2="1"><stop stop-color="#24272a"/><stop offset=".65" stop-color="#16191e"/><stop offset="1" stop-color="#0b0b0f"/></linearGradient>
   <pattern id="weave" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 3L3 0" stroke="#9b9c9d" stroke-width=".6" opacity=".24"/></pattern>
   <clipPath id="aperture"><path d="M164 -5L379 217L537 217L640 150L644 -4Z"/></clipPath></defs>
   <g clip-path="url(#aperture)"><g id="fabric"><path fill="url(#shade)" d="M0 -255H650V218H0Z"/><path fill="url(#weave)" d="M0 -255H650V218H0Z"/>
   <path d="M0 38H650M0 137H650M0 211H650M0 -88H650" stroke="#0a0c0f" stroke-width="9"/><path d="M0 33H650M0 132H650M0 207H650M0 -93H650" stroke="#3a3c40" stroke-width="1.5"/></g></g></svg>
   <div class="modefoot"><div class="roofcontrol"><button class="selected" id="switch" data-go="roofswitch"></button><input aria-label="Simulated roof opening" id="roofslider" type="range" min="0" max="100" value="0"><span id="percentage">0%</span></div></div>`;
  setRoof(0);$('#roofslider').oninput=e=>{cancelAnimationFrame(anim);setRoof(+e.target.value)};
  makePanel();moveRoof(100);return
 }
 const nav=['spin','cargo','seats','wheels'].includes(view);
 mode.innerHTML=`<img class="pic" id="pic" draggable="false"><div class="shade"></div>${nav?'<div class="mid">'+arrow('minus','Previous angle')+arrow('plus','Next angle')+'</div>':''}<div class="modefoot" id="mfoot"></div>`;
 if(view==='spin')groups.spin.forEach(i=>{const a=new Image();a.src=photo(i);a.decode?.().catch(()=>{})});
 redraw()
}
function setRoof(p){
 roof=p;$('#fabric').setAttribute('transform','translate(0 '+(-2.23*p)+')');$('#roofslider').value=p;
 $('#percentage').textContent=Math.round(p)+'%';$('#switch').innerHTML=ic(p>50?'roof':'sun')+(p>50?'Close':'Open')
}
function moveRoof(to){
 cancelAnimationFrame(anim);let start=performance.now(),from=roof,d=matchMedia('(prefers-reduced-motion: reduce)').matches?1:1700*Math.abs(to-from)/100;
 function tick(t){if(view!=='sky')return;let p=Math.min(1,(t-start)/Math.max(1,d));setRoof(from+(to-from)*(.5-.5*Math.cos(Math.PI*p)));if(p<1)anim=requestAnimationFrame(tick)}
 anim=requestAnimationFrame(tick)
}
function redraw(){
 const list=groups[view],n=list?.[sub]||list?.[0],m=$('#mfoot'),pic=$('#pic');
 pic.src=view==='camera'?file('screen'+(10+sub)+'.jpg'):photo(n);pic.alt=view==='camera'?(sub?'ParkView in reverse':'Infotainment display'):pics[n];
 makePanel();
 if(view==='spin')$('#angle').textContent=pics[n];
 if(['camera','dash','shift'].includes(view)){
 const names={camera:['Normal view','R · Reverse'],dash:['GPS','Apps','Climate','Wheel'],shift:['4×4 lever','Automatic']};
 m.innerHTML='<div class="dash">'+names[view].map((name,i)=>button('choice'+i,name,'',i===sub?'selected':'')).join('')+'</div>';
 mode.querySelector('.pin')?.remove();
 if(view==='shift')mode.insertAdjacentHTML('beforeend',`<button class="pin" aria-label="Switch lever" data-go="choice${1-sub}" style="left:${sub?54:36}%;top:${sub?27:40}%">${ic('plus')}<label>${sub?'Automatic':'4×4 lever'}</label></button>`);
 }else{
 m.innerHTML=`<div class="tag">${ic('drag')}${view==='spin'?'Drag to rotate':pics[n]} &nbsp; ${pad(sub+1)} / ${pad(list.length)}</div><div class="pips">${list.map((v,i)=>`<button data-go="choice${i}" aria-label="${pics[v]}" class="${i===sub?'sel':''}"></button>`).join('')}</div>`
 }
}
function turn(d){
 if(dialog.open&&dialog.classList.contains('gallery')){showPhoto(gallery+d);return}
 if(view==='sky'){cancelAnimationFrame(anim);setRoof(Math.min(100,Math.max(0,roof+d*10)));return}
 let n=({shift:2,camera:2})[view]||groups[view]?.length;if(!n)return;sub=(sub+d+n)%n;redraw()
}
let swipe=null;
mode.addEventListener('pointerdown',e=>{
 if(e.target.closest('button,input')||view==='sky')return;
 swipe={x:e.clientX,y:e.clientY};mode.setPointerCapture(e.pointerId)
});
mode.addEventListener('pointermove',e=>{
 if(!swipe)return;const d=e.clientX-swipe.x,limit=mode.clientWidth/(view==='spin'?9:4.5);
 if(Math.abs(d)>limit&&Math.abs(d)>Math.abs(e.clientY-swipe.y)){turn(-Math.sign(d));swipe.x=e.clientX;swipe.y=e.clientY}
});
mode.onpointerup=mode.onpointercancel=mode.onlostpointercapture=()=>swipe=null;
function expand(){
 if(document.fullscreenElement){document.exitFullscreen();return}
 if(stage.classList.contains('wide')){stage.classList.remove('wide');iconFull();return}
 const fallback=()=>{stage.classList.add('wide');iconFull()};
 if(stage.requestFullscreen)stage.requestFullscreen().catch(fallback);else fallback()
}
function iconFull(){const f=!!document.fullscreenElement||stage.classList.contains('wide'),b=$('#full');b.innerHTML=ic(f?'small':'expand');b.title=f?'Exit expanded view':'Expand view';b.setAttribute('aria-label',b.title)}
document.onfullscreenchange=iconFull;
function modal(body,cl=''){
 film.pause();dialog.className=cl;inside.innerHTML=body;if(!dialog.open)dialog.showModal();dialog.scrollTop=0
}
function sheet(head,title,body){modal(`<div class="sheet"><div class="eyebrow">${head}</div><h2>${title}</h2>${body}</div>`)}
function fuel(){
 sheet('3.6L Pentastar V6','What would a trip cost?',`<p>Try your own route and gas price. This estimate uses the 2018 factory fuel ratings.</p>
 <div class="gas">
 <label for="dist">Trip distance <output id="km"></output></label><input id="dist" type="range" min="10" max="1000" value="250" step="10">
 <label for="gasPrice">Gas price <output id="unit"></output></label><input id="gasPrice" type="range" min=".75" max="3" value="1.50" step=".01">
 <div class="row dash" id="cycle">${['City','Combined','Highway'].map((l,i)=>`<button id="rate${i}">${l}</button>`).join('')}</div>
 <div class="between"><b id="cost"></b><span id="litres"></span></div><small id="basis"></small></div>
 <small>Estimated fuel only in Canadian dollars. The starting gas price is an example. Actual consumption varies with conditions and driving style.</small>
 <div class="actionrow">${button('pdf','Factory sticker','doc')}${button('close','Back to tour','back','btn primary')}</div>`);
 let c=1;
 function update(){
  const km=+$('#dist').value,g=+$('#gasPrice').value,r=[12.9,11.7,10.2][c],L=r*km/100;
  $('#km').textContent=km+' km';$('#unit').textContent='$'+g.toFixed(2)+'/L';$('#cost').textContent='$'+(L*g).toFixed(2);$('#litres').textContent=L.toFixed(1)+' L of gas';$('#basis').textContent='Based on '+r.toFixed(1)+' L/100 km.';
  $$('#cycle button').forEach((b,i)=>{b.classList.toggle('selected',c===i);b.onclick=()=>{c=i;update()}})
 }
 $('#dist').oninput=$('#gasPrice').oninput=update;update()
}
function specs(){
 sheet('Stock #S4666 · Cambridge, ON','2018 Jeep Wrangler',`<p>Unlimited Sahara 4×4 · Granite Crystal Metallic</p>
 <div style="font-weight:700;font-size:24px">$21,995 <small style="display:inline">CAD + HST &amp; licensing</small></div>
 <dl>${[['Listed mileage','150,568 km'],['Engine','3.6L Pentastar V6 with Stop-Start'],['Drivetrain','8-speed automatic · Command-Trac part-time 4×4 · Hill Descent Control'],['Open air','Sky One-Touch Power Top · removable rear quarter windows'],['Cabin','4 doors · 5 seats · 60/40 split rear bench · cloth buckets · automatic climate control'],['Tech','8.4″ Uconnect 4C NAV · Alpine audio · Apple CarPlay · Android Auto · ParkView backup camera'],['Exterior','18″ wheels · full-size spare · heated mirrors · tubular side steps'],['VIN','1C4HJXEG8JW284121']].map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')}</dl>
 <div class="actionrow">${button('pdf','Factory sticker','doc')}${button('fuel','Trip calculator','fuel')}</div><div class="actionrow">${button('listing','Live listing','ne')}${button('contact','Test drive','ne','btn primary')}</div>
 <small>Price and mileage reflect the listing when this tour was made. Check availability and current terms with Lebada Motors. The sticker shows original factory pricing and equipment.</small>`)
}
function contact(){
 sheet('Lebada Motors · S4666','Your test drive',`<p>Choose what you’d like us to show you on this Wrangler. Edit the message before you send it.</p><div class="picks">${scenes.slice(0,8).map((s,i)=>button('pick'+i,s[3])).join('')}</div><textarea id="request" rows="4" aria-label="Your message"></textarea>
 <div class="actionrow">${button('request','Request a test drive on lebadamotors.com','ne','btn primary')}</div>
 <div class="actionrow"><a id="sms" class="btn">${ic('sms')}Text Lebada</a><a id="mail" class="btn">${ic('mail')}Email</a>${button('copy','Copy')}</div>
 <small>Opens your messaging app. No request is sent automatically. Please confirm price and availability with the dealership.</small>
 <div class="data" style="font:14px/1.6 DM;margin:18px 0 0;padding-top:14px">Lebada Motors Superstore Inc.<br>2235 Eagle St N, Cambridge, ON · <a href="tel:+15196531212">519-653-1212</a></div><div class="actionrow">${button('listing','Live listing','ne')}${button('finance','Apply for financing','ne')}</div><small>Financing is subject to credit approval.</small>`);
 const ta=$('#request');
 function links(){
 const q=encodeURIComponent(ta.value);
 $('#sms').href='sms:+15196531212'+(/iphone|ipad|ipod/i.test(navigator.userAgent)?'&':'?')+'body='+q;
 $('#mail').href='mailto:sales@lebadamotors.com?subject=Jeep%20Wrangler%20S4666%20test%20drive&body='+q
 }
 let previousAuto="";
 function fill(){
 $$('.picks button').forEach((b,i)=>{b.classList.toggle('chosen',selected.has(i));b.setAttribute('aria-pressed',String(selected.has(i)));b.innerHTML=ic(selected.has(i)?'check':'plus')+scenes[i][3];b.onclick=()=>{flip(i);fill()}});
 const edited=previousAuto&&previousAuto!==ta.value;
 const auto='Hi Lebada Motors! Is the 2018 Jeep Wrangler Unlimited Sahara (S4666) available for a test drive?'+(selected.size?' I’d like to check out these features on my visit — '+[...selected].map(i=>scenes[i][3]).join(', ')+'.':'')+' What times are open?';
 if(!edited)ta.value=auto;else{const automaticPiece=previousAuto.split('a test drive?')[1].split(' What times')[0];const newPiece=auto.split('a test drive?')[1].split(' What times')[0];if(automaticPiece&&ta.value.includes(automaticPiece))ta.value=ta.value.replace(automaticPiece,newPiece);else if(newPiece)ta.value=ta.value.trim()+' '+newPiece.trim()}
 previousAuto=auto;links()
 }
 fill();ta.oninput=links
}
async function copyDraft(){const a=$('#request');let ok=true;try{await navigator.clipboard.writeText(a.value)}catch{a.select();try{ok=document.execCommand('copy')}catch{ok=false}}$('[data-go=copy]').textContent=ok?'Copied':'Select & copy'}
function galleryOpen(){
 modal(`<div class="galleryview"><img id="enlarge" draggable="false" alt=""><div class="mid">${arrow('minus','Previous photo')}${arrow('plus','Next photo')}</div><div class="photolabel"></div></div><div class="prail">${pics.slice(1).map((e,i)=>`<button data-go="photo${i+1}" title="${e}"><img src="${photo(i+1)}" alt="${e}"></button>`).join('')}</div>`,'gallery');
 const area=$('.galleryview'),big=$('#enlarge');let x0,moved=false;
 big.onpointerdown=e=>{x0=e.clientX;moved=false;big.setPointerCapture(e.pointerId)};
 big.onpointerup=e=>{if(Math.abs(e.clientX-x0)>44){moved=true;turn(Math.sign(x0-e.clientX))}};
 big.onclick=e=>{if(!moved){big.style.transformOrigin=100*e.offsetX/big.clientWidth+'% '+100*e.offsetY/big.clientHeight+'%';area.classList.toggle('zoomed')}};
 showPhoto(gallery)
}
function showPhoto(i){
 gallery=(i+35)%36+1;$('.galleryview').classList.remove('zoomed');$('#enlarge').src=photo(gallery);$('#enlarge').alt=pics[gallery];$('.photolabel').textContent=pad(gallery)+' / 36  ·  '+pics[gallery];
 $$('.prail button').forEach((e,n)=>e.classList.toggle('sel',n===gallery-1));
 let t=$('.prail .sel');$('.prail').scrollLeft=t.offsetLeft-$('.prail').clientWidth/2+t.clientWidth/2
}
function go(g){
 if(!g)return;
 if(g.startsWith('choice')){sub=+g.slice(6);redraw();return}
 if(g.startsWith('photo')){showPhoto(+g.slice(5));return}
 if(g.startsWith('ch-')){jump(+g.slice(3));return}
 if(g in viewIdx){openMode(g);return}
 switch(g){
 case 'play':toggle();break;
 case 'climate':openMode('dash',2);break;
 case 'home':reset();break;
 case 'plus':turn(1);break;
 case 'minus':turn(-1);break;
 case 'roofswitch':moveRoof(roof>50?0:100);break;
 case 'save':flip(idx);ping(selected.has(idx)?'Added to your test-drive list':'Removed from your list');break;
 case 'prev':jump(idx-1);break;
 case 'next':jump(idx+1);break;
 case 'return':clearMode();break;
 case 'resume':jump(idx);break;
 case 'replay':jump(0);break;
 case 'contact':contact();break;
 case 'info':specs();break;
 case 'fuel':fuel();break;
 case 'copy':copyDraft();break;
 case 'gallery':galleryOpen();break;
 case 'full':expand();break;
 case 'close':dialog.close();break;
 case 'pdf':{const a=document.createElement('a');a.href=file('sticker.pdf');a.target='_blank';a.rel='noopener';a.download='Wrangler-S4666-window-sticker.pdf';a.click();break}
 case 'listing':case 'request':case 'finance':film.pause();window.open(g==='finance'?BASE+'requests/credit.html':LIST,'_blank','noopener,noreferrer');break
 }
}
rail.innerHTML=scenes.map((s,i)=>`<button class="chapter" data-go="ch-${i}"><span class="th"><img src="${file('chapter'+s[1]+'.jpg')}" alt=""><time>${at(Math.round(s[0]))}</time></span><strong><span>${pad(i+1)}</span>${s[2]}</strong></button>`).join('');
$('#ticks').innerHTML=scenes.slice(1).map(x=>`<i style="left:${x[0]*100/DUR}%"></i>`).join('');
document.addEventListener('click',e=>go(e.target.closest('[data-go]')?.dataset.go));
dialog.onclick=e=>{if(e.target===dialog&&e.target.closest('dialog')){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
document.addEventListener('keydown',e=>{
 if(e.target.matches('input,textarea,select'))return;
 const dir=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;
 if(dialog.open){if(dir&&dialog.classList.contains('gallery')){e.preventDefault();turn(dir)}return}
 if(e.key==='Escape'){if(stage.classList.contains('wide'))expand();else if(view)clearMode();return}
 if(dir){e.preventDefault();if(view)turn(dir);else jump(idx+dir);return}
 if(e.code==='Space'&&!e.target.closest('button,a')){e.preventDefault();if(view==='sky')go('roofswitch');else toggle()}
 if(e.key.toLowerCase()==='m')sound.click()
});
film.src=file('drive.mp4');film.poster=file('start.jpg');
film.onclick=play.onclick=toggle;
$('#hidepins').onclick=function(){
 pinsOn=!pinsOn;$('#pins').hidden=!pinsOn;this.title=pinsOn?'Hide feature markers':'Show feature markers';this.setAttribute('aria-label',this.title);this.setAttribute('aria-pressed',pinsOn);status()
};
sound.onclick=()=>{muted=!muted;status()};
film.onplay=()=>{status();cancelAnimationFrame(af);animate()};
film.onpause=()=>{cancelAnimationFrame(af);status();clock()};
film.onended=()=>{ended=true;status();clock()};film.onseeked=clock;film.ontimeupdate=clock;
let wasPlaying=false;
seek.onpointerdown=()=>{wasPlaying=!film.paused;film.pause()};
seek.oninput=()=>{ended=false;if(!started){started=true;makePanel()}film.currentTime=+seek.value;clock();status()};
seek.onchange=()=>{if(wasPlaying)playNow();wasPlaying=false};
seek.onpointerup=()=>{if(wasPlaying)playNow();wasPlaying=false};
window.addEventListener('resize',syncRail);
makePanel();syncRail();status();clock();

// Permanent campaign destinations. Deep links never submit a lead or autoplay audio.
function deepLink(){
 const k=location.hash.slice(1).toLowerCase();
 const routes={roof:'sky',spin:'spin',camera:'camera',cockpit:'dash','4x4':'shift',wheels:'wheels',seats:'seats',cargo:'cargo',fuel:'fuel',gallery:'gallery',specs:'info','test-drive':'contact'};
 if(dialog.open)dialog.close();
 if(!k){reset();return}
 if(Object.prototype.hasOwnProperty.call(routes,k))go(routes[k])
}
if(location.hash)deepLink();
window.addEventListener('hashchange',deepLink);
