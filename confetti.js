function startConfetti(){
 for(let i=0;i<200;i++){
  let c=document.createElement("div");
  c.innerHTML="✦";
  c.style.position="fixed";
  c.style.left=Math.random()*100+"vw";
  c.style.top="-10px";
  c.style.fontSize="18px";
  c.style.animation="fall 3s linear forwards";
  c.style.color="white";
  document.body.appendChild(c);
  setTimeout(()=>c.remove(),3000);
 }
}

const s=document.createElement("style");
s.innerHTML="@keyframes fall{to{transform:translateY(100vh);opacity:0;}}";
document.head.appendChild(s);
