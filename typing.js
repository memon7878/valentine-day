function typeText(id,text,speed=70){
 let i=0, el=document.getElementById(id);
 el.innerHTML="";
 function typing(){
  if(i<text.length){
    el.innerHTML+=text.charAt(i);
    i++; setTimeout(typing,speed);
  }
 }
 typing();
}
