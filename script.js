
const intro=document.getElementById('intro');
const page=document.getElementById('birthday-page');

window.addEventListener('load',()=>{
  createStars();
  createShootingStars();
  setTimeout(()=>{
    intro.style.transition='opacity 1s';
    intro.style.opacity='0';
    setTimeout(()=>{
      intro.style.display='none';
      page.classList.remove('hidden');
      page.style.display='flex';
      startFireworks();
      startBalloons();
      startConfetti();
    },1000);
  },2500);
});

function createStars(){
 const c=document.getElementById('stars-layer');
 for(let i=0;i<180;i++){
   const s=document.createElement('span');
   Object.assign(s.style,{
     position:'absolute',width:'3px',height:'3px',borderRadius:'50%',
     background:'#fff',left:Math.random()*100+'%',top:Math.random()*100+'%',
     opacity:Math.random()
   });
   s.animate([{opacity:.2},{opacity:1},{opacity:.2}],{duration:1200+Math.random()*3000,iterations:Infinity});
   c.appendChild(s);
 }
}
function createShootingStars(){
 const c=document.getElementById('shooting-stars');
 setInterval(()=>{
   const d=document.createElement('div');
   Object.assign(d.style,{position:'absolute',left:(20+Math.random()*60)+'%',top:'-20px',
   width:'2px',height:'80px',background:'linear-gradient(#fff,transparent)',transform:'rotate(35deg)'});
   d.animate([{transform:'translate(0,0) rotate(35deg)',opacity:1},{transform:'translate(250px,250px) rotate(35deg)',opacity:0}],
   {duration:1200});
   c.appendChild(d);setTimeout(()=>d.remove(),1300);
 },5000);
}
function startBalloons(){
 const b=document.getElementById('balloon-container');
 const colors=['🎈','🎈','🎈'];
 setInterval(()=>{
  const e=document.createElement('div');
  e.textContent=colors[Math.floor(Math.random()*colors.length)];
  Object.assign(e.style,{position:'absolute',left:Math.random()*100+'%',bottom:'-50px',fontSize:(35+Math.random()*25)+'px'});
  e.animate([{transform:'translateY(0)'},{transform:'translateY(-120vh) translateX(30px)'}],{duration:9000});
  b.appendChild(e);setTimeout(()=>e.remove(),9000);
 },600);
}
function startConfetti(){
 const c=document.getElementById('confetti-container');
 setInterval(()=>{
  const e=document.createElement('div');
  e.textContent='✨';
  Object.assign(e.style,{position:'absolute',left:Math.random()*100+'%',top:'-10px'});
  e.animate([{transform:'translateY(0)'},{transform:'translateY(110vh) rotate(720deg)'}],{duration:4000});
  c.appendChild(e);setTimeout(()=>e.remove(),4000);
 },150);
}
function startFireworks(){
 const canvas=document.getElementById('fireworks');
 const ctx=canvas.getContext('2d');
 function rs(){canvas.width=innerWidth;canvas.height=innerHeight}
 rs();addEventListener('resize',rs);
 setInterval(()=>{
  const x=Math.random()*canvas.width,y=80+Math.random()*canvas.height*.5;
  for(let i=0;i<80;i++){
   const a=Math.random()*Math.PI*2,v=1+Math.random()*4,color=`hsl(${Math.random()*360},100%,60%)`;
   let px=x,py=y,l=45;
   (function anim(){
    function f(){
      if(l--<=0)return;
      ctx.fillStyle='rgba(0,0,0,.08)';
      ctx.fillRect(0,0,canvas.width,canvas.height);
      px+=Math.cos(a)*v;py+=Math.sin(a)*v;
      ctx.beginPath();ctx.fillStyle=color;ctx.arc(px,py,2,0,Math.PI*2);ctx.fill();
      requestAnimationFrame(f);
    }f();
   })();
  }
 },1800);
}
