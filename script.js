/* GLOBAL AUDIO */
const audio = document.getElementById("bgMusic");

/* INDEX PAGE HEART */
const heartBtn = document.getElementById("heartBtn");
if(heartBtn){
    heartBtn.addEventListener("click", ()=>{
        window.location.href="second.html";
    });
}

/* SECOND PAGE TEDDY CLICK */
const teddy = document.querySelector(".teddy");
const stage1 = document.getElementById("stage1");
const stage2 = document.getElementById("stage2");

if(teddy){
    teddy.addEventListener("click", ()=>{
        audio.volume=0.7;
        audio.play().catch(()=>{});

        stage1.classList.add("hide");
        stage2.classList.add("show");

        const lines = stage2.querySelectorAll(".quote-line");
        lines.forEach((line,i)=>{
            setTimeout(()=>{line.style.animationPlayState="running";}, i*1200);
        });
    });
}

/* HEART RAIN SECOND PAGE */
const heartRain = document.getElementById("heartRain");
setInterval(()=>{
    for(let i=0;i<6;i++){
        const heart = document.createElement("div");
        heart.className="falling-heart";
        heart.style.left = Math.random()*100+"vw";
        heart.style.animationDuration=(2+Math.random()*2)+"s";
        heart.style.opacity=0.6 + Math.random()*0.4;
        heartRain.appendChild(heart);
        setTimeout(()=>heart.remove(),6000);
    }
},90);

/* HEART RAIN INDEX PAGE */
const rain = document.getElementById("rain");
if(rain){
    setInterval(()=>{
        const h=document.createElement("div");
        h.className="drop";
        h.style.left=Math.random()*100+"vw";
        h.style.animationDuration=(3+Math.random()*2)+"s";
        rain.appendChild(h);
        setTimeout(()=>h.remove(),6000);
    },120);
}
