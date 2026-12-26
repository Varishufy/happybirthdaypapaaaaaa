const $=selector=>document.querySelector(selector)
el('blessBtn').onclick=()=>{el('blessBtn').hidden=true;el('blessed').hidden=false;rain(37,false);el('blessed').scrollIntoView({block:'center'})}
const names=['Ghar ki ek shaam','Mummy ka double thumbs up','Pattharon par bachpan','Papa aur pahaad','Chaaron ki selfie','Matching suits','Mummy ki jhappi','Dhoop mein Mummy Papa','Saath baith ke khaana','Nadi ke paas','Papa ke saath','Tyohar ki yaad','Mummy ke kandhe par','Ghar ki selfie']
let list=[5,7,8,6,11,9,12,10,14,3,4,13,2,1],at=0
function openPic(i){
 at=i;const n=list[i],img=new Image();img.src='assets/p'+n+'.webp';img.alt=names[n-1];el('large').className=n===9?'turnedPic':'';el('large').replaceChildren(img);if(!el('viewer').open)el('viewer').showModal()
}
list.forEach((n,i)=>{let b=document.createElement('button');b.className='snap'+([5,9,14,13].includes(n)?' wide':'')+(n===9?' turnedPic':'');const img=new Image();img.src='assets/p'+n+'.webp';img.alt=names[n-1];img.style.objectPosition='50% '+(n===13?59:n===6?31:50)+'%';b.append(img);b.onclick=()=>openPic(i);el('tiles').append(b)})
el('closePic').onclick=()=>el('viewer').close()
el('nextPic').onclick=()=>openPic((at+1)%list.length)
el('wish').addEventListener('click',()=>{el('album').hidden=false;if(!el('goAlbum')){let a=document.createElement('a');a.href='#album';a.id='goAlbum';a.className='gold-button';a.textContent='Family collage dekhein';el('wish-result').after(a);setTimeout(()=>{if(a.getBoundingClientRect().top<innerHeight+200&&!document.querySelector('dialog[open]'))el('album').scrollIntoView({block:'start'})},4600)}})
const cue=el('nudge')
let clock,target
function guide(){
 if(el('viewer').open)return
 let section=[...document.querySelectorAll('main>section:not([hidden])')].sort((a,b)=>span(b)-span(a))[0]
 function span(s){let r=s.getBoundingClientRect();return Math.min(innerHeight,r.bottom)-Math.max(70,r.top)}
 if(!section)return
 let t
 switch(section.id){
 case 'home':t=el('start');break
 case 'fun':t=!el('advance').hidden?el('advance'):step===2?$('#spots button'):Array.from(document.querySelectorAll('.object')).find(b=>b.innerText.includes(step?'Kitaab':'Toolbox'));break
 case 'bless':t=el('blessBtn').hidden?$('#blessed a'):el('blessBtn');break
 case 'memories':t=current===0?el('next'):$('.gallery-panel a');break
 case 'letter':t=allowed?envelope:$('#scold button');break
 case 'birthday':t=el('goAlbum')||el('wish');break
 case 'album':t=[...document.querySelectorAll('.snap')].find(b=>b.getBoundingClientRect().top>95&&b.getBoundingClientRect().bottom<innerHeight)||$('#album a');break
 }
 if(dialog.open){if(el('hug').getBoundingClientRect().bottom>dialog.getBoundingClientRect().bottom)return;t=el('hug')}
 if(!t||!t.getClientRects().length)return
 target=t;target.classList.add('guided')
 ;(dialog.open?dialog:document.body).append(cue)
 let r=t.getBoundingClientRect(),below=r.top>innerHeight-38,above=r.bottom<95
 cue.classList.toggle("pointer",!below&&!above);if(!below&&!above){cue.textContent="↙";cue.setAttribute("aria-label","Yahan dabayein");cue.hidden=false;cue.style.top=Math.max(69,r.top-22)+"px";cue.style.left=Math.max(4,Math.min(innerWidth-42,r.right-16))+"px";return}cue.removeAttribute("aria-label")
 cue.textContent=below?'Neeche dekhein ↓':above?'Upar dekhein ↑':r.top>148?'Yahan dabayein ↓':'Yahan dabayein ↑'
 cue.hidden=false
 cue.style.top=(below?innerHeight-74:above?92:r.top>148?r.top-66:r.bottom+10)+'px'
 cue.style.left=Math.max(8,Math.min(innerWidth-cue.offsetWidth-8,r.left+r.width/2-cue.offsetWidth/2))+'px'
}
function resetGuide(){cue.hidden=true;target?.classList.remove('guided');clearTimeout(clock);clock=setTimeout(guide,10000)}
cue.onclick=()=>{if(!target)return;let r=target.getBoundingClientRect();if(r.top>innerHeight-38||r.bottom<95)target.scrollIntoView({block:'center'});else target.click()}
for(let evt of ['scroll','click','keydown','resize','touchmove'])window.addEventListener(evt,resetGuide,{capture:true,passive:true})
dialog.addEventListener('close',resetGuide);el('viewer').addEventListener('close',resetGuide);resetGuide()
