const $=s=>document.querySelector(s);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const COLORS=['#ff3d9a','#2fa8ff','#ffc83d','#ff7a59','#7be0a0','#ffffff'];

// [image, name, players, sample round]
const GAMES=[
  ['crocodile','Crocodile','3–20','Act it out, no words: “A penguin late for work”.'],
  ['who-am-i','Who Am I?','2–20','Your friends see “Santa Claus”. Ask yes/no questions until you get it.'],
  ['mafia','Mafia','5–20','Close your eyes… Now point at whoever looks too innocent.'],
  ['spy','Spy','3–12','The place is a beach. Ask one question that won’t give it away to the spy.'],
  ['taboo','Forbidden Words','4–20','Explain “pizza” without saying Italy, cheese or slice.'],
  ['two-truths-and-a-lie','Two Truths and a Lie','3–20','Tell three facts about yourself. Make the fake one boring.'],
  ['draw-it','Draw It','2–20','Draw “a cat on a skateboard” with your finger in the air. 20 seconds!'],
  ['alias','Alias','4–20','Explain “umbrella” before your friend counts to ten.'],
  ['mind-dial','Mind Dial','2–20','Scale: cold ↔ hot. Give one clue that means “slightly warm”.'],
  ['would-you-rather','Would You Rather','2–20','Sing everything you say, or dance every time you walk?'],
  ['never-have-i-ever','Never Have I Ever','2–20','Never have I ever… sent a message to the wrong person.'],
  ['most-likely-to','Most Likely To','3–20','Who is most likely to fall asleep at their own party? Point!']
];
const art=g=>`../images/${g[0]}.webp`;
// same order as GAMES: [glow colour, signature move]
const LOOK=[['#3ddc97','chomp'],['#ff5a7a','ponder'],['#a56bff','sneak'],['#2fa8ff','search'],['#ff6a5a','nope'],['#7be0a0','boing'],
  ['#ffc83d','scribble'],['#ff8a2a','chat'],['#ff3d9a','dial'],['#2fd5ff','weigh'],['#ff9ec4','peek'],['#ffe04a','lol']];
const emoji=(i,cls='')=>`<img class="mv mv-${LOOK[i][1]} ${cls}" src="${art(GAMES[i])}" alt="">`;
// one-off "jump and spin" when poked
const trick=el=>{if(!still)el.animate([{scale:1,rotate:'0deg'},{scale:1.5,rotate:'200deg',offset:.5},{scale:.85,rotate:'370deg',offset:.8},{scale:1,rotate:'360deg'}],{duration:750,easing:'ease-out'})};

// ---------- Store links ----------
const STORES={
  apple:['Download on the','App Store','https://apps.apple.com/us/app/zuvy-unforgettable-moments/id6831660161','<path d="M16.4 12.7c0-2.2 1.8-3.3 1.9-3.4-1-1.5-2.6-1.7-3.2-1.7-1.3-.1-2.600.800-3.300.800s-1.700-.800-2.900-.800c-1.500 0-2.800.900-3.600 2.200-1.500 2.700-.400 6.600 1.100 8.800.700 1.100 1.600 2.200 2.700 2.200s1.500-.700 2.800-.700 1.700.700 2.800.700 1.900-1.100 2.600-2.100c.8-1.200 1.200-2.400 1.200-2.500 0 0-2.100-.800-2.100-3.500zM14.300 6.2c.6-.7 1-1.700.9-2.700-.9 0-1.900.600-2.500 1.300-.6.600-1.100 1.600-.9 2.600 1 .100 1.900-.500 2.500-1.200z"/>'],
  google:['Get it on','Google Play','https://play.google.com/store/apps/details?id=app.softsav.partygame','<path d="M4 3.600v16.800c0 .800.900 1.300 1.600.900l14-8.400c.700-.400.700-1.400 0-1.800l-14-8.400C4.900 2.300 4 2.800 4 3.600z"/>']
};
const ua=navigator.userAgent;
const mine=/iphone|ipad|ipod/i.test(ua)||(/mac/i.test(ua)&&navigator.maxTouchPoints>1)?'apple':/android/i.test(ua)?'google':'';

// Give each blogger their own link: /zuvy/party/?ref=name
const ref=(new URLSearchParams(location.search).get('ref')||'').replace(/[^\w.-]/g,'').slice(0,50);
const storeUrl=k=>k==='google'&&ref?`${STORES.google[2]}&referrer=${encodeURIComponent(`utm_source=${ref}&utm_medium=blogger&utm_campaign=zuvy_party`)}`:STORES[k][2];

document.querySelectorAll('[data-stores]').forEach(box=>box.innerHTML=Object.entries(STORES).map(([k,[small,name,,icon]])=>
  `<a class="store${k===mine?' mine':''}" data-store="${k}" href="${storeUrl(k)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${icon}</svg><span><small>${small}</small>${name}</span></a>`).join(''));

// Bottom bar: phones jump to their own store, desktops to the buttons
const dockGet=$('#dockGet');
if(mine){dockGet.dataset.store=mine;dockGet.href=storeUrl(mine)}
else{delete dockGet.dataset.store;dockGet.href='#card'}
new IntersectionObserver(([e])=>{
  $('#dock').classList.toggle('show',!e.isIntersecting);
  $('#floaters').classList.toggle('faded',!e.isIntersecting);
}).observe($('#card .stores'));

addEventListener('click',e=>{
  const a=e.target.closest('a[data-store]');
  if(a)(window.dataLayer=window.dataLayer||[]).push({event:'store_click',store:a.dataset.store,ref:ref||'none'});
});

// ---------- Confetti ----------
const cv=$('#fx'),ctx=cv.getContext('2d');
let bits=[],running=false;
function size(){const d=Math.min(devicePixelRatio||1,2);cv.width=innerWidth*d;cv.height=innerHeight*d;ctx.setTransform(d,0,0,d,0,0)}
addEventListener('resize',size);size();
function burst(x,y,n=60,power=11){
  if(still)return;
  for(let i=0;i<n;i++){
    const a=Math.random()*Math.PI*2,v=Math.random()*power+2;
    bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-power*.55,r:Math.random()*6,s:(Math.random()-.5)*.4,w:6+Math.random()*7,c:COLORS[i%COLORS.length],life:90+Math.random()*60});
  }
  if(!running){running=true;requestAnimationFrame(tick)}
}
function tick(){
  ctx.clearRect(0,0,innerWidth,innerHeight);
  bits=bits.filter(p=>p.life-->0&&p.y<innerHeight+30);
  for(const p of bits){
    p.vx*=.97;p.vy=p.vy*.97+.34;p.x+=p.vx;p.y+=p.vy;p.r+=p.s;
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.globalAlpha=Math.min(1,p.life/30);ctx.fillStyle=p.c;
    ctx.fillRect(-p.w/2,-3,p.w*Math.abs(Math.cos(p.r*1.7))+2,6);ctx.restore();
  }
  if(bits.length)requestAnimationFrame(tick);else{running=false;ctx.clearRect(0,0,innerWidth,innerHeight)}
}
const cannons=()=>{burst(0,innerHeight*.7,80,18);burst(innerWidth,innerHeight*.7,80,18)};
setTimeout(cannons,500);
addEventListener('pointerdown',e=>{if(!e.target.closest('a,.spin,.shots,.crew'))burst(e.clientX,e.clientY,36,9)});
$('#logo').addEventListener('click',cannons); // also covers keyboard activation

// ---------- Floating game icons + card tilt ----------
const spots=[[6,7],[84,9],[11,41],[86,44],[5,76],[83,79],[20,21],[72,27],[17,61],[76,63]];
$('#floaters').innerHTML=spots.map(([l,t],i)=>`<span style="left:${l}%;top:${t}%;--d:${(i%2?-1:1)*(14+i*3)}px"><b class="bubble" style="--c:${LOOK[i][0]};--s:${78+(i*23)%44}px;--t:${3.4+(i%4)*.8}s;animation-delay:-${i*.7}s">${emoji(i)}</b></span>`).join('');
// floaters sit behind the content, so hit-test pokes by position
addEventListener('pointerdown',e=>{
  if(e.target.closest('a,button,li,.card,.result,.wheel-wrap'))return;
  document.querySelectorAll('.bubble').forEach(b=>{
    const r=b.getBoundingClientRect();
    if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)trick(b);
  });
});

// Emojis circling the logo
$('#orbit').innerHTML=[0,3,2,6,9,11].map((g,i)=>`<span style="--i:${i}"><b>${emoji(g)}</b></span>`).join('');

// The crew
$('#crew').innerHTML=GAMES.map((g,i)=>`<li style="--c:${LOOK[i][0]};--n:${i%4}"><button type="button">${emoji(i)}<b>${g[1]}</b><small>${g[2]} players</small></button></li>`).join('');
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');seen.unobserve(e.target)}}),{threshold:.2});
document.querySelectorAll('#crew li').forEach(li=>seen.observe(li));
$('#crew').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  trick(b.querySelector('img'));
  const r=b.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/3,30,9);
});
const card=$('#card');
addEventListener('pointermove',e=>{
  if(still||e.pointerType!=='mouse')return;
  const root=document.documentElement.style;
  root.setProperty('--px',e.clientX/innerWidth-.5);root.setProperty('--py',e.clientY/innerHeight-.5);
  const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  const inside=x>=0&&x<=1&&y>=0&&y<=1;
  card.style.setProperty('--ry',(inside?(x-.5)*10:0)+'deg');
  card.style.setProperty('--rx',(inside?(.5-y)*8:0)+'deg');
  card.style.setProperty('--mx',x*100+'%');card.style.setProperty('--my',y*100+'%');
});

// ---------- Marquee ----------
const line=`<span>${GAMES.map((g,i)=>`${emoji(i)} ${g[1]}`).join('')}</span>`;
$('#marquee').innerHTML=line+line;

// ---------- Wheel ----------
const wheel=$('#wheel'),spin=$('#spin'),result=$('#result'),step=360/GAMES.length;
const slice=['#c3204e','#800020','#6a35b8','#1f6fc4'];
wheel.style.background=`conic-gradient(from ${-step/2}deg,${GAMES.map((_,i)=>`${slice[i%4]} ${i*step}deg ${(i+1)*step}deg`).join(',')})`;
wheel.innerHTML=GAMES.map((g,i)=>`<span style="transform:rotate(${i*step}deg)"><img src="${art(g)}" alt=""></span>`).join('');
let turned=0,last=-1;
spin.addEventListener('click',()=>{
  let i;do{i=Math.floor(Math.random()*GAMES.length)}while(i===last);
  last=i;spin.disabled=true;
  turned+=360*5+((360-i*step-turned%360)+360)%360; // bring slice i under the pointer
  wheel.style.transform=`rotate(${turned}deg)`;
  result.classList.remove('pop');
  result.innerHTML='<p class="muted drum">Drumroll… <i class="e drumming">🥁</i></p>';
  setTimeout(()=>{
    const [,name,players,round]=GAMES[i];
    result.innerHTML=`<b class="bubble hero-emoji" style="--c:${LOOK[i][0]}">${emoji(i)}</b><h3>${name}</h3><p class="muted">${players} players</p><p class="try">${round}</p>`;
    result.classList.add('pop');spin.disabled=false;spin.textContent='AGAIN';
    const r=wheel.parentElement.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/3,110,13);
  },still?0:4300);
});

// ---------- Share ----------
$('#share').addEventListener('click',async e=>{
  const b=e.currentTarget,data={title:'Zuvy',text:'12 party games on one phone 🎉',url:location.href};
  try{
    if(navigator.share)await navigator.share(data);
    else{await navigator.clipboard.writeText(data.url);b.textContent='✅ Link copied!'}
  }catch(err){if(err.name!=='AbortError')b.textContent=data.url}
});
