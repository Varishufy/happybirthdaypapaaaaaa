document.documentElement.classList.add('js');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if('IntersectionObserver' in window&&!reduce){
 const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}})},{threshold:.10});
 document.querySelectorAll('.reveal').forEach(x=>observer.observe(x));
}else{document.querySelectorAll('.reveal').forEach(x=>x.classList.add('visible'))}
const progress=document.querySelector('.progress>div');
function updateScroll(){let max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%'}
window.addEventListener('scroll',updateScroll,{passive:true});updateScroll();
const music=document.querySelector('#music'), toggle=document.querySelector('#audio-toggle'), audioLabel=toggle.querySelector('.audio-label');
music.volume=.68;
function setAudioState(playing){toggle.classList.toggle('playing',playing);toggle.setAttribute('aria-pressed',String(playing));toggle.setAttribute('aria-label',playing?'Pause background music':'Play background music');audioLabel.textContent=playing?'Gaana rokein':'Gaana bajao'}
const galleries=[
['river.webp','Nadi ke paas family selfie','Bachpan ka bharosa','Humein lagta tha duniya ki har cheez mil sakti hai. Bas ek baar “Papa, please” bolne ki der hai. Aapne kabhi hamari koi maang adhoori nahi rehne di.'],
['snow.webp','Teenon baraf mein','Bade cool the hum!','Teeno ne chashme laga liye aur ban gaye hero. Par Papa, iss photo mein sabse achhi cheez hai aapke dono haath, hum dono ke kandhon par.'],
['Image1.jpeg','Papa by the river','Hamare asli hero','Aaj jab khud mehnat karte hain toh samajh aata hai, aapne kitni raaton ki neend aur kitne din ka aaraam hum par laga diya.'],
['Image2.jpeg','Pahadon mein saath','Gaadi chalana yaad hai?','Steering hamare haath mein thi, par himmat bagal waali seat se aa rahi thi. Papa, aap saath hote ho toh darr thoda kam lagta hai.'],
['Image3.jpeg','A day in the hills','Ek aur trip pakki?','Raaste mein khaane ke liye rukna, chhoti chhoti ladaaiyaan, phir ek saath hasna. Papa, agli baar bhi trip aapke saath hi chahiye.'],
['Image6.jpeg','Mummy aur Papa ke saath','Mummy aur aap','Purani selfie se iss photo tak, dekho kitne bade ho gaye. Phir bhi aap dono ke beech khade hote hi bachche ban jaate hain.'],
['Image4.jpeg','Papa and his sons','Wahi dono kandhe','Baraf waali photo aur ye waali saath dekhna. Hum dono ka kad badh gaya. Aapke haath aaj bhi wahin hain.'],
['Image5.jpeg','Our whole family','Hamari poori duniya','Papa, hum bhi aap jaise banna chahte hain. Aisa insaan jiske hone se poore ghar ko lage ki sab sambhal jaayega.']
].map(([file,alt,title,caption])=>({src:'assets/'+file,alt,title,caption}));
let current=0,changeTimer;const galleryImage=document.querySelector('#gallery-image'),title=document.querySelector('#gallery-title'),caption=document.querySelector('#gallery-caption'),count=document.querySelector('#count'),thumbs=[...document.querySelectorAll('.thumbnail-row button')];
function showMemory(index){current=(index+galleries.length)%galleries.length;const x=galleries[current];clearTimeout(changeTimer);galleryImage.style.opacity=reduce?1:0;const render=()=>{galleryImage.classList.toggle('snow',current===1);galleryImage.src=x.src;galleryImage.alt=x.alt;galleryImage.style.opacity=1;title.textContent=x.title;title.style.whiteSpace='pre-line';caption.textContent=x.caption;count.textContent=String(current+1).padStart(2,'0');thumbs.forEach((b,i)=>{b.classList.toggle('selected',i===current);b.setAttribute('aria-pressed',String(i===current))})};if(reduce)render();else changeTimer=setTimeout(render,140)}
document.querySelector('#previous').onclick=()=>showMemory(current-1);document.querySelector('#next').onclick=()=>showMemory(current+1);thumbs.forEach((b,i)=>b.addEventListener('click',()=>showMemory(i)));thumbs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===0)));
const dialog=document.querySelector('#letter-dialog');document.querySelector('#close-letter').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
const dust=document.querySelector('.dust'),dctx=dust.getContext('2d');let points=[],w=0,h=0;
function resize(){const d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;dust.width=w*d;dust.height=h*d;dctx.setTransform(d,0,0,d,0,0);points=Array.from({length:Math.min(70,Math.floor(w*h/23000))},()=>({x:Math.random()*w,y:Math.random()*h,r:.4+Math.random()*1.3,s:.08+Math.random()*.25,a:.1+Math.random()*.35}))}
function dustFrame(){dctx.clearRect(0,0,w,h);points.forEach(p=>{p.y-=p.s;p.x+=Math.sin(p.y*.014)*.08;if(p.y<0)p.y=h;dctx.fillStyle='rgba(218,182,117,'+p.a+')';dctx.beginPath();dctx.arc(p.x,p.y,p.r,0,Math.PI*2);dctx.fill()});requestAnimationFrame(dustFrame)}
if(!reduce){resize();addEventListener('resize',resize);dustFrame()}
let celebrated=false;
function confetti(){if(reduce)return;const canvas=document.createElement('canvas');canvas.className='confetti';canvas.setAttribute('aria-hidden','true');document.body.append(canvas);const ctx=canvas.getContext('2d');canvas.width=innerWidth;canvas.height=innerHeight;const colors=['#f5dfb0','#b88742','#d1a76c','#fff4db','#fff'];const start=performance.now();const fragments=Array.from({length:150},()=>({x:canvas.width*.5+(Math.random()-.5)*80,y:canvas.height*.55,vx:(Math.random()-.5)*18,vy:-5-Math.random()*16,r:Math.random()*4+2,rot:Math.random()*6.28,spin:(Math.random()-.5)*.26,color:colors[Math.floor(Math.random()*colors.length)]}));function frame(ts){ctx.clearRect(0,0,canvas.width,canvas.height);let fade=Math.min(1,Math.max(0,(4600-(ts-start))/1300));fragments.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.16;p.rot+=p.spin;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.globalAlpha=fade;ctx.fillStyle=p.color;ctx.fillRect(-p.r/2,-p.r/2,p.r*1.8,p.r*.6);ctx.restore()});if(ts-start<4600)requestAnimationFrame(frame);else canvas.remove()}requestAnimationFrame(frame)}
const wish=document.querySelector('#wish');wish.onclick=()=>{if(!celebrated){celebrated=true;document.querySelector('#flame').classList.add('out');document.querySelector('#wish-result').textContent='We love you, Papa! ♥';wish.textContent='Phir se celebrate karein';celebrate()}else{celebrate()}};
