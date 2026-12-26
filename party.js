const el=id=>document.getElementById(id)
showMemory(0)
el('flip').onclick=()=>{el('flip').classList.toggle('turned');rain(12,true)}
let step=0
const rounds=[
['Toolbox','Sofa','Kitaab','🧰','🛋️','📚','🪛','Pechkas','Sofa ke neeche remote mila. Jo kal se dhoondh rahe the!','Kitaab khol li, Papa. Ab padhne ko mat bolna!'],
['Kitaab','Toolbox','Sofa','📚','🧰','🛋️','🖊️','Pen','Abhi toh yahin se pechkas nikaala tha. Pen bhi yahin rakha hota toh kitna achha hota!','Sofa ke neeche phir se? Papa, ab toh dhool bhi saaf ho gayi.']]
function search(){
const r=rounds[step],order=step?[2,0,1]:[1,2,0]
el('advance').hidden=true;el('found').replaceChildren();el('spots').replaceChildren()
for(const i of order){
const b=document.createElement('button');b.className='object';b.innerHTML=r[i+3]+'<small>'+r[i]+'</small>'
b.onclick=()=>{b.classList.add('picked');if(i){el('reply').textContent=r[i+7];b.disabled=true;return}
b.innerHTML=r[6]+'<small>'+r[7]+'</small>';document.querySelectorAll('.object').forEach(o=>o.disabled=true)
el('reply').textContent=step?'Kitaab mein bookmark bana rakha tha! Papa, pen mil gaya. Ab aapke liye chitthi bhi likh di.':'Mil gaya, Papa! Toolbox mein hi tha. Haan, haan… aankhein khol ke dekhenge agli baar.'
el('advance').textContent=step?'Ab ghar chalte hain':'Papa ne phir bulaya…';el('advance').hidden=false;rain(18,false)}
el('found').append(b)}
}
search()
el('advance').onclick=()=>{if(step===0){step++;el('line').textContent='“Achha sun, mera pen bhi le aana.”';el('reply').textContent='Ishan bol raha hai Aryan ke paas hai. Aryan bol raha hai Ishan ke paas. Papa, tasveer mein ek aur jagah chhoo ke dekho!';search()}else if(step===1){step++;document.querySelector('.desk').classList.add('night');el('speaker').textContent='Raat ko, darwaaze par…';el('line').textContent='“Ye koi time hai ghar aane ka?”';el('reply').textContent='Ishan aur Aryan, ek doosre ko dekhte hue…';el('found').innerHTML='<span class="object">🚪</span><span class="object">🙋🏻‍♂️🙋🏻‍♂️</span>';el('advance').hidden=true;['Papa, traffic tha!','Aryan ko poochho!'].forEach((t,i)=>{let b=document.createElement('button');b.textContent=t;el('spots').append(b);b.onclick=()=>{el('line').textContent=i?'“Dono sudhar jao!”':'“Roz tum dono ke liye hi traffic lagta hai?”';el('reply').textContent='Papa, pehle aapki daant se bachne ki sochte the. Aaj samajh aata hai ki aap hamare aane tak jaagte kyun the.';el('spots').replaceChildren();el('advance').hidden=false;el('advance').textContent='Exam waali subah dekhein'}})}else{location.hash='bless';step=0;document.querySelector('.desk').classList.remove('night');el('speaker').textContent='Papa';el('line').textContent='“Beta, zara pechkas laana.”';el('reply').textContent='Papa, phir se dhoondhein?';search()}}
const envelope=el('open-letter')
let allowed=false
document.querySelectorAll('#scold button').forEach((b,i)=>b.onclick=()=>{allowed=true;el('answer').textContent=i?'Ji Papa, kal se pakka! Aaj toh gale laga lo. ♥':'Sorry Papa. Ab pahunchte hi phone karenge, pakka. ♥';envelope.classList.add('unlocked');envelope.querySelector('.envelope-instruction').textContent='YAHAN CHHOO KE KHOLO ♥';rain(17,true);envelope.focus({preventScroll:true});envelope.scrollIntoView({block:'nearest'})})
envelope.onclick=()=>{if(allowed){dialog.showModal();dialog.scrollTop=0}else{el('answer').textContent='Itni aasaani se nahi, Papa! Ek daant chuno, tabhi khulegi.';el('scold').scrollIntoView({block:'center'});if(!reduce)envelope.animate([{transform:'rotate(-4deg)'},{transform:'rotate(4deg)'},{transform:'none'}],{duration:350})}}
el('hug').onclick=()=>{dialog.close();location.hash='birthday';hearts();rain(40,true)}
function rain(n,love){if(reduce)return;for(let i=0;i<n;i++){const f=document.createElement('i');f.className='petal';let color=['#ffbf79','#ff9584','#f9db98','#fff2dc','#f16e70'][i%5];f.style.cssText='left:'+Math.random()*99+'%;--time:'+(3+Math.random()*4)+'s;--drift:'+(Math.random()*240-120)+'px;animation-delay:'+Math.random()*1.8+'s;color:'+color+';font:normal '+(13+Math.random()*20)+'px Georgia;';if(love)f.textContent='♥';else f.style.cssText+='width:11px;height:19px;border-radius:90% 0 90% 10%;background:'+color;f.setAttribute('aria-hidden','true');document.body.append(f);setTimeout(()=>f.remove(),9500)}}
function hearts(){if(reduce)return;let c=document.createElement('canvas');c.className='heartShow';let g=c.getContext('2d'),w=c.width=innerWidth,h=c.height=innerHeight;document.body.append(c);let start=performance.now(),pts=Array.from({length:125},(_,i)=>{let t=i*Math.PI*2/125;return [Math.random()*w,Math.random()*h,16*Math.sin(t)**3,-13*Math.cos(t)+5*Math.cos(2*t)+2*Math.cos(3*t)+Math.cos(4*t),Math.random()]})
function draw(now){let t=(now-start)/1000;g.clearRect(0,0,w,h);g.globalAlpha=Math.max(0,Math.min(1,4.3-t));for(let [x,y,a,b,j] of pts){let p=1-Math.pow(1-Math.min(1,Math.max(0,t-j*.65)/1.7),3),r=Math.min(w,h)*(.024+.0015*Math.sin(7*t))*(1+Math.max(0,t-3)**2);g.fillStyle=j<.4?'#ffc07d':j<.7?'#ff727a':'#ffdad1';g.font=(10+j*14)+'px Georgia';g.fillText('♥',x*(1-p)+(w*.5+a*r)*p,y*(1-p)+(h*.45+b*r)*p)}if(t<4.4)requestAnimationFrame(draw);else c.remove()}requestAnimationFrame(draw)}
function celebrate(){confetti();hearts();rain(70,false)}
for(let side of ['left','right']){let b=document.createElement('div');b.className='bouquet '+side;document.querySelector('.finale').append(b)}
function flowerBed(box,index){
let c=document.createElement('canvas');box.append(c);c.width=c.height=800;let ctx=c.getContext('2d');ctx.scale(2,2)
function petal(l,b,base,tip){let gradient=ctx.createLinearGradient(0,0,0,-l);gradient.addColorStop(0,base);gradient.addColorStop(1,tip);ctx.fillStyle=gradient;ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-b,-l*.42,-b,-l,0,-l);ctx.bezierCurveTo(b,-l,b,-l*.45,0,0);ctx.fill();ctx.strokeStyle='#fff8cf45';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(0,-l*.1);ctx.lineTo(0,-l*.86);ctx.stroke()}
let seed=432+index;function random(){seed=seed*16807%2147483647;return seed/2147483647}
for(let j=0;j<21;j++){ctx.save();ctx.translate(204,330);ctx.rotate((random()-.5)*2.48);let l=125+random()*177;ctx.strokeStyle='#a0b46d';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-l);ctx.stroke();for(let k=0;k<6;k++){ctx.save();ctx.translate(0,-l*(k+2)/9);ctx.rotate((k%2?1:-1)*.64);petal(28+random()*41,10+random()*9,'#114a3a',j%3?'#729969':'#b6c780');ctx.restore()}ctx.restore()}
let flowers=[[103,164,47,0],[263,130,51,1],[201,95,31,2],[305,203,39,2],[65,229,34,1],[166,183,64,1],[241,220,56,0],[148,265,46,2],[229,298,36,1]]
let palettes=[['#e59840','#ffdd79'],['#b83346','#ff9c82'],['#dfa665','#fff7dc']]
for(let [x,y,r,k] of flowers){ctx.save();ctx.translate(x,y);ctx.rotate(random()*3);for(let m=0;m<3;m++){for(let j=0;j<13;j++){ctx.rotate(Math.PI*2/13);petal(r*(1-m*.21)*(.9+random()*.14),r*.24,...palettes[k])}ctx.rotate(.24)}ctx.fillStyle='#854425';ctx.beginPath();ctx.arc(0,0,r*.24,0,7);ctx.fill();for(let d=0;d<78;d++){let t=d*2.4,v=Math.sqrt(d)*r*.029;ctx.fillStyle=d%3?'#f5b43c':'#ffe396';ctx.beginPath();ctx.arc(Math.sin(t)*v,Math.cos(t)*v,r*.026,0,7);ctx.fill()}ctx.restore()}
if(!reduce){let io=new IntersectionObserver(rows=>{if(rows[0].isIntersecting){c.animate([{scale:'.15',opacity:0,rotate:'-18deg'},{scale:'1.06',opacity:1,offset:.78},{scale:'1'}],{duration:1450});io.disconnect()}});io.observe(box)}}
document.querySelectorAll('.bouquet').forEach(flowerBed)
rain(innerWidth<760?15:29,false)
