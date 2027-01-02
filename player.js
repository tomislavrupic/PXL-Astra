'use strict';
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const player=new Audio(), viewer=$('#viewer'), movie=$('#viewer video'), big=$('#viewer img');
const order=[149,150,151,152,153,154,155,156,157,158,159,160,21,16,12,8,27,19,10,23,7,18,25,13].map(n=>sounds[n-1]);
order.push(...sounds.filter(s=>!order.includes(s)));
const state={sound:order[0],items:order,page:0,per:12};
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const fmt=id=>String(id).padStart(3,'0');
function setup(c){
 const size=c.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2);
 c.width=Math.floor(size.width*d);c.height=Math.floor(size.height*d);
 const ctx=c.getContext('2d');ctx.scale(d,d);return [ctx,size.width,size.height];
}
function sky(){
 const c=$('#sky'),[g,w,h]=setup(c);
 let seed=501;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 const panel=$('.panel').getBoundingClientRect(),bb=c.getBoundingClientRect();
 const x=panel.left+panel.width*.5-bb.left,y=panel.top+panel.height*.52-bb.top;
 for(let i=0;i<w*h/1400;i++){
   const a=rand()*w,b=rand()*h,r=rand()**5;
   g.fillStyle='rgba(255,244,215,'+((.1+r*.75)*(a<w*.47&&b<y?.47:1))+')';
   g.beginPath();g.arc(a,b,.36+.88*r,0,Math.PI*2);g.fill();
 }
 g.translate(x,y);
 const scale=panel.width/450;g.scale(scale,scale);
 for(const [angle,rx,ry,col,planet] of [[-.83,520,234,'#ffb977',2.52],[.71,503,205,'#62ecdf',5.48],[-.27,412,307,'#ffe695',.28],[.1,337,344,'#91c7fa',3.08]]){
   g.save();g.rotate(angle);g.lineWidth=.85;g.strokeStyle=col+'49';
   g.beginPath();g.ellipse(0,0,rx,ry,0,0,Math.PI*2);g.stroke();
   for(let j=0;j<20;j++){
     let t=j*Math.PI/10;
     g.fillStyle=col+'77';g.fillRect(rx*Math.cos(t)-.9,ry*Math.sin(t)-.9,1.8,1.8);
   }
   const px=rx*Math.cos(planet),py=ry*Math.sin(planet);
   g.strokeStyle=col+'64';g.beginPath();g.arc(px,py,9,0,Math.PI*2);g.stroke();
   g.shadowColor=col;g.shadowBlur=14;g.fillStyle=col;g.beginPath();g.arc(px,py,4,0,Math.PI*2);g.fill();g.restore();
 }
}
let graph;
function draw(){
 const [g,w,h]=graph, bars=state.sound.bars, t=player.currentTime/6;
 g.clearRect(0,0,w,h);
 for(let c=0;c<2;c++)for(let i=0;i<96;i++){
   const a=i/96,level=Math.max(1,bars[c][i]*.0048*h);
   g.fillStyle=a<t?'#fff5df':c?'#65f0df':'#ff7059';
   g.fillRect(w*a,c?h/2+1:h/2-1,Math.max(1,w/96-.85),c?level:-level);
 }
 if(t){g.fillStyle='white';g.fillRect(t*w,0,1.5,h)}
 $('#scrub').value=player.currentTime;$('#counter').textContent='0:0'+Math.floor(player.currentTime);
}
function resize(){sky();graph=setup($('#waveform'));draw()}
new ResizeObserver(resize).observe($('.universe'));window.addEventListener('resize',resize);
function update(){
 const s=state.sound,playing=!player.paused;
 $('#name').textContent=s.name;$('#number').textContent=fmt(s.id);
 for(let b of all('.audition')){b.innerHTML=icon(playing?'pause':'play');b.setAttribute('aria-label',(playing?'Pause ':'Play ')+s.name)}
 $('#dock span').textContent=s.name;
 $('#dock').hidden=!playing||$('.screen').getBoundingClientRect().bottom>0;
 for(let b of all('#grid button, .listen')){
   const active=Number(b.dataset.id)===s.id;
   b.classList.toggle('isOn',active);b.querySelector('use').setAttribute('href',active&&playing?'#pause':'#play');
   b.setAttribute('aria-pressed',active&&playing?'true':'false');
 }
 draw();
}
let errorTimer;
function play(){
 player.play().catch(e=>{
    if(e.name==='AbortError')return;
    const alert=$('#error');alert.hidden=false;alert.textContent='Audio unavailable. Please try again.';
    clearTimeout(errorTimer);errorTimer=setTimeout(()=>alert.hidden=true,3200);
 });
}
function load(s,start=true){
 if(!s)return;
 state.sound=s;player.src='media/'+s.id+'.m4a';update();if(start)play();
}
function toggle(){if(!player.paused)player.pause();else play()}
function step(by){
 const arr=state.items.length?state.items:order;
 const i=arr.indexOf(state.sound);
 const next=i<0?0:(i+by+arr.length)%arr.length;
 if(state.items.length){state.page=Math.floor(next/state.per);render()}
 load(arr[next]);
}
player.addEventListener('play',update);player.addEventListener('pause',update);
player.addEventListener('timeupdate',draw);player.addEventListener('ended',()=>{player.currentTime=0;update()});
window.addEventListener('scroll',()=>$('#dock').hidden=player.paused||$('.screen').getBoundingClientRect().bottom>0,{passive:true});
$('#scrub').oninput=e=>{player.currentTime=+e.target.value;draw()};
all('.audition').forEach(b=>b.onclick=toggle);
$('#prevSound').onclick=()=>step(-1);$('#nextSound').onclick=$('#dockNext').onclick=()=>step(1);
for(const k of ['family','field']){
 for(const v of [...new Set(sounds.map(s=>s[k]))].sort())$('#'+k).add(new Option(v,v));
 $('#'+k).onchange=filter;
}
$('#collection').onchange=filter;
function filter(){
 const q=$('#query').value.toLowerCase().trim();
 state.items=order.filter(s=>(!$('#collection').value||$('#collection').value===(s.pack?'after':s.slot?'bank':'original'))&&(!$('#family').value||s.family===$('#family').value)&&(!$('#field').value||s.field===$('#field').value)
 &&[fmt(s.id),s.name.toLowerCase(),s.slot.toLowerCase(),(s.pack||'').toLowerCase()].some(v=>v.includes(q)));
 state.page=0;render();
}
function render(){
 const first=state.page*state.per,arr=state.items.slice(first,first+state.per);
 $('#grid').innerHTML=arr.map(s=>'<button data-id="'+s.id+'">'+icon('play')+'<em>'+fmt(s.id)+'</em><span><b>'+s.name+'</b><small>'+s.family+' · '+s.field+(s.slot?' · '+s.slot:'')+'</small></span></button>').join('');
 all('#grid button, .listen').forEach(b=>b.onclick=()=>+b.dataset.id===state.sound.id?toggle():load(sounds[+b.dataset.id-1]));
 const n=state.items.length;
 $('#total').textContent=n?(first+1)+'–'+(first+arr.length)+' of '+n:'No sounds found';
 $('#page').textContent=n?(state.page+1)+' / '+Math.ceil(n/state.per):'';
 $('#back').disabled=first===0;$('#more').disabled=first+state.per>=n;
 update();
}
$('#back').onclick=()=>{state.page--;render();$('#sounds').scrollIntoView()};
$('#more').onclick=()=>{state.page++;render();$('#sounds').scrollIntoView()};
$('#query').oninput=filter;
$('#clear').onclick=()=>{$('#collection').value=$('#field').value=$('#family').value=$('#query').value='';filter()};
for(let b of all('.tabs button'))b.onclick=()=>{
 const id=b.dataset.panel;
 $('.panel img').src='media/'+id+'.png';
 $('.panel img').alt='PXL ASTRA '+b.textContent+' view';
 all('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));
};
const films={
 flight:{title:'Two engines in orbit.',chapters:[[0,8],[7,12],[16,16]],cues:[
  [0,'Vocalis plays in your left ear and Prism in your right.'],
  [2,'Left Colour rises while the right engine loses upper harmonics.'],
  [7,'Each engine changes the other’s tone.'],
  [8.5,'Both modulation routes switch off.'],
  [10,'Prism shifts the phase of Pulsar.'],
  [12.5,'Pulsar sends ring modulation back.'],
  [16,'Follow the coral and mint discs around your head.'],
  [19,'The engines now move independently.'],
  [21.5,'Each engine starts steering the other again.'],
  [24,'The coral engine speeds up as BLOOD movement recedes on the right.'],
  [28,'The drone fades out.']
 ]},
 pads:{title:'One chord, five pads.',chapters:[[0,21],[10,22],[20,23],[30,24],[40,25]],cues:[
  [0,'A wide square stack blooms around the upper octave. Listen for the two chorus taps.'],
  [10,'The soft triangle attack leaves a long, gentle tail.'],
  [20,'The filter opens a moment after the chord begins.'],
  [30,'A lower octave fills out the saw stack. Both chorus controls are off.'],
  [40,'A lighter saw layer comes in quickly, then the filter rounds off the edges.']
 ]}
};
let film;
const cinema=$('.cinema');
function syncStory(){
 if(!film)return;
 let t=movie.currentTime, cue=film.cues.filter(([time])=>time<=t).pop()[1];
 if($('#moment').textContent!==cue)$('#moment').textContent=cue;
 all('#chapters button').forEach((b,i)=>{
   const next=film.chapters[i+1];
   b.setAttribute('aria-pressed',String(t>=film.chapters[i][0]&&(!next||t<next[0])));
 });
}
movie.addEventListener('timeupdate',syncStory);
$('.story a').onclick=()=>viewer.close();
for(let b of all('[data-film]'))b.onclick=()=>{
 player.pause();film=films[b.dataset.film];movie.src='media/'+b.dataset.film+'.mp4';
 $('#storyTitle').textContent=film.title;
 $('#chapters').innerHTML=film.chapters.map(([t,n])=>'<button><small>0:'+String(t).padStart(2,'0')+'</small>'+sounds[n-1].name+'</button>').join('');
 all('#chapters button').forEach((btn,i)=>btn.onclick=()=>{movie.currentTime=film.chapters[i][0];movie.play().catch(()=>{});syncStory()});
 big.hidden=true;cinema.hidden=false;viewer.showModal();syncStory();movie.play().catch(()=>{});
};
$('.panel').onclick=()=>{
 cinema.hidden=true;big.src=$('.panel img').src;big.hidden=false;big.classList.remove('zoomed');viewer.showModal()
};
big.onclick=()=>big.classList.toggle('zoomed');
viewer.addEventListener('close',()=>{film=null;movie.pause();movie.removeAttribute('src');movie.load()});
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
resize();load(state.sound,false);render();

const launch=$('#launch'),trailer=$('#launch video');
for(const button of all('[data-launch]'))button.onclick=()=>{
 player.pause(); launch.showModal(); trailer.currentTime=0;
 trailer.play().catch(()=>{});
};
launch.onclose=()=>trailer.pause();
launch.onclick=e=>{if(e.target===launch)launch.close()};

// Full tracks have their own timelines. Only one preview, film or song plays at a time.
const sources=[player,movie,trailer,...all('.demo audio')];
for(const source of sources)source.addEventListener('play',()=>{
 if(!source.paused)for(const other of sources)if(other!==source)other.pause();
});
function demoTime(s){return Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')}
for(const card of all('.demo')){
 const find=q=>card.querySelector(q);
 const audio=find('audio'),btn=find('.demoToggle'),range=find('input'),wave=find('canvas');
 const title=find('h3').textContent,clock=find('.clock span');
 const levels=wave.dataset.bars.split(' ').map(Number);
 const accent=getComputedStyle(card).getPropertyValue('--accent').trim();
 let graph;
 function paint(){
   const current=audio.currentTime;
   clock.textContent=demoTime(current);
   range.value=current;
   range.setAttribute('aria-valuetext',demoTime(current)+' of '+demoTime(+range.max));
   if(!graph)return;
   const [ctx,w,h]=graph,step=w/(levels.length/2),x=w*current/Number(range.max);
   ctx.clearRect(0,0,w,h);
   for(let i=0;i<levels.length;i+=2){
     const left=i/2*step,top=levels[i]*.47*h/100,bottom=levels[i+1]*.47*h/100;
     ctx.fillStyle=left<x?'#fff5e0':accent;
     ctx.fillRect(left,h/2-top,step*.68,Math.max(1,top+bottom));
   }
   ctx.fillStyle='#fff5e0';ctx.fillRect(x,0,1.5,h);
 }
 new ResizeObserver(()=>{graph=setup(wave);paint()}).observe(wave);
 function updateDemo(){
   const action=audio.paused?'Play':'Pause';
   btn.setAttribute('aria-label',action+' '+title);
   btn.innerHTML=icon(audio.paused?'play':'pause');
   paint();
 }
 function start(){
   audio.play().catch(e=>{
     if(e.name==='AbortError')return;
     const alert=$('#error');alert.hidden=false;alert.textContent='Could not play '+title+'. Try the MP3 link.';
     clearTimeout(errorTimer);errorTimer=setTimeout(()=>alert.hidden=true,4500);
   });
 }
 btn.onclick=()=>audio.paused?start():audio.pause();
 for(const event of ['play','pause','ended'])audio.addEventListener(event,updateDemo);
 audio.addEventListener('timeupdate',paint);
 range.oninput=()=>{audio.currentTime=+range.value;paint()};
 for(const cue of card.querySelectorAll('[data-cue]'))cue.onclick=()=>{
   audio.currentTime=+cue.dataset.cue;start();
 };
}
