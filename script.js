const letter=document.getElementById('loveLetter'), envelope=document.getElementById('envelope');
function openLetter(){letter.dataset.open='true';envelope.classList.add('opened');document.getElementById('letterButton').setAttribute('aria-expanded','true');if(innerWidth<850)letter.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'center'});document.getElementById('letterTitle').focus({preventScroll:true});}
document.getElementById('letterButton').addEventListener('click',openLetter);
document.getElementById('envelopeButton').addEventListener('click',openLetter);
document.querySelectorAll('.reason').forEach(b=>b.addEventListener('click',()=>{const open=b.classList.toggle('revealed');b.setAttribute('aria-expanded',String(open));}));
const dialog=document.getElementById('surpriseDialog');
function hearts(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;for(let i=0;i<30;i++){const p=document.createElement('span');p.className='heart-particle';p.textContent=i%3?'♥':'♡';p.style.left=(Math.random()*100)+'%';p.style.bottom=(-12+Math.random()*28)+'%';p.style.fontSize=(13+Math.random()*29)+'px';p.style.animationDelay=(Math.random()*.7)+'s';p.style.color=['#f6b3b7','#e77d91','#ffd8c5'][i%3];dialog.appendChild(p);setTimeout(()=>p.remove(),3700)}}
document.getElementById('surpriseButton').addEventListener('click',()=>{dialog.showModal();hearts()});
document.getElementById('closeDialog').addEventListener('click',()=>dialog.close());
document.getElementById('again').addEventListener('click',()=>{hearts();document.getElementById('again').textContent='Sending you the biggest hug ♡'});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
