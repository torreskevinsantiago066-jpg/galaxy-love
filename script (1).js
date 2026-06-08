const bg = document.getElementById("bg");
const bgCtx = bg.getContext("2d");

function resize(){
    bg.width = window.innerWidth;
    bg.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

const stars = [];

for(let i=0;i<300;i++){
    stars.push({
        x:Math.random()*window.innerWidth,
        y:Math.random()*window.innerHeight,
        r:Math.random()*2,
        speed:Math.random()*0.5+0.1
    });
}

function animateGalaxy(){

    bgCtx.fillStyle="black";
    bgCtx.fillRect(0,0,bg.width,bg.height);

    stars.forEach(star=>{

        bgCtx.beginPath();
        bgCtx.fillStyle="white";
        bgCtx.arc(star.x,star.y,star.r,0,Math.PI*2);
        bgCtx.fill();

        star.y += star.speed;

        if(star.y > bg.height){
            star.y = -5;
            star.x = Math.random()*bg.width;
        }
    });

    requestAnimationFrame(animateGalaxy);
}

animateGalaxy();

const heartCanvas = document.getElementById("heart");
const ctx = heartCanvas.getContext("2d");

heartCanvas.width = 500;
heartCanvas.height = 500;

const particles = [];

for(let t=0;t<Math.PI*2;t+=0.03){

    const x = 16*Math.pow(Math.sin(t),3);
    const y =
        -(13*Math.cos(t)
        -5*Math.cos(2*t)
        -2*Math.cos(3*t)
        -Math.cos(4*t));

    particles.push({
        x:x*15,
        y:y*15
    });
}

function drawHeart(){

    ctx.clearRect(0,0,500,500);

    particles.forEach(p=>{

        const glow = Math.random()*6+2;

        ctx.beginPath();
        ctx.fillStyle="#ff2d75";
        ctx.shadowColor="#ff2d75";
        ctx.shadowBlur=15;

        ctx.arc(
            250+p.x,
            250+p.y,
            glow,
            0,
            Math.PI*2
        );

        ctx.fill();
    });

    requestAnimationFrame(drawHeart);
}

drawHeart();

const orbit = document.getElementById("orbit");
const texts = orbit.querySelectorAll("span");

function placeTexts(){

    const radius = 260;

    texts.forEach((el,index)=>{

        const angle =
        (index/texts.length)*(Math.PI*2);

        const x =
        radius*Math.cos(angle);

        const y =
        radius*Math.sin(angle);

        el.style.left =
        (260+x)+"px";

        el.style.top =
        (260+y)+"px";

        el.style.transform =
        "translate(-50%,-50%)";
    });
}

placeTexts();

function createFloatingHeart(){

    const heart =
    document.createElement("div");

    heart.className =
    "floating-heart";

    heart.innerHTML = "❤️";

    heart.style.left =
    Math.random()*100+"vw";

    heart.style.bottom =
    "-50px";

    heart.style.fontSize =
    (20+Math.random()*40)+"px";

    heart.style.animationDuration =
    (4+Math.random()*4)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },8000);
}

setInterval(createFloatingHeart,250);