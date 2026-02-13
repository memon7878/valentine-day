function createBgHeart(){
    const heart = document.createElement("div");
    heart.className = "bg-heart";
    heart.innerHTML = "❤";

    heart.style.left = Math.random()*100 + "vw";
    heart.style.fontSize = (14 + Math.random()*30) + "px";
    heart.style.animationDuration = (4 + Math.random()*6) + "s";

    document.querySelector(".hearts-bg").appendChild(heart);
    setTimeout(()=>heart.remove(),10000);
}

/* hearts spawn MUCH FASTER */
setInterval(createBgHeart, 250);
