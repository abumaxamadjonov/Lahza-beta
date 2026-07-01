const stars=document.getElementById("stars");
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

for(let i=0;i<250;i++){

const star=document.createElement("div");

star.className="star";

star.style.left=Math.random()*100+"%";

star.style.top=Math.random()*100+"%";

star.style.animationDelay=Math.random()*3+"s";

star.style.opacity=Math.random();

stars.appendChild(star);

}
const shooting=document.getElementById("shooting-stars");

function createMeteor(){

const meteor=document.createElement("div");

meteor.className="meteor";

meteor.style.left=Math.random()*100+"vw";

meteor.style.top=Math.random()*40+"vh";

meteor.style.animationDuration=(Math.random()*2+2)+"s";

shooting.appendChild(meteor);

setTimeout(()=>{

meteor.remove();

},4000);

}

setInterval(createMeteor,2500);
const particles=document.getElementById("particles");

for(let i=0;i<60;i++){

const p=document.createElement("div");

p.className="particle";

p.style.left=Math.random()*100+"vw";

p.style.top=Math.random()*100+"vh";

p.style.animationDuration=(Math.random()*15+12)+"s";

p.style.animationDelay=Math.random()*12+"s";

particles.appendChild(p);

}
const button=document.getElementById("openLetter");

const overlay=document.querySelector(".overlay");

const envelope=document.getElementById("envelopeScene");

button.onclick = () => {
    
    overlay.style.opacity = "0";
    overlay.style.pointerEvents = "none";

    setTimeout(() => {
        envelope.classList.add("active");
    }, 1000);

    setTimeout(() => {
        envelope.classList.add("expand");
    }, 1800);
    setTimeout(()=>{

    typeText(title,titleText,150,()=>{

        typeText(letter,message,100,()=>{

            finishBtn.style.display="block";

            setTimeout(()=>{

                finishBtn.classList.add("show");

            },100);

        });

    });

},4200);
};
function typeSound() {

    const oscillator = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    oscillator.type = "triangle";

    oscillator.frequency.value = 900 + Math.random() * 200;

    gain.gain.value = 0.03;

    oscillator.connect(gain);
    gain.connect(audioCtx.destination);

    oscillator.start();

    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audioCtx.currentTime + 0.04
    );

    oscillator.stop(audioCtx.currentTime + 0.04);

}

const title = document.getElementById("title");
const letter = document.getElementById("letterText");
const finishBtn = document.getElementById("finishBtn");

const titleText = "Дорогой мне человек,";

const message = `Если ты сейчас читаешь эти строки, значит этот момент наконец настал.

Среди тысяч обычных дней есть те, которые остаются с нами навсегда.

Пусть сегодняшний станет одним из них.

Не торопись.
Почувствуй этот момент.
Ведь именно из таких мгновений складывается жизнь.

С любовью,
человек, который хотел подарить тебе немного счастья.
`;

function typeText(element, text, speed, callback) {

    let i = 0;

    function typing() {

        if (i >= text.length) {

            if (callback) callback();
            return;

        }

        const char = text.charAt(i);
        element.innerHTML += char;

        i++;

        let delay = speed + Math.random() * 25;

        switch (char) {

            case ".":
                delay += 650;
                break;

            case ",":
                delay += 250;
                break;

            case "!":
            case "?":
                delay += 800;
                break;

            case ":":
                delay += 450;
                break;

            case ";":
                delay += 400;
                break;

            case "\n":
                delay += 1000;
                break;
        }

        setTimeout(typing, delay);

    }

    typing();

}
const finalScreen=document.getElementById("finalScreen");
const finalText=document.getElementById("finalText");

const ending=`Возможно, однажды ты откроешь это письмо снова. И снова улыбнёшься.
`;

finishBtn.onclick=()=>{

    finalScreen.classList.add("show");

    finalText.innerHTML="";

    typeText(finalText,ending,100);

};
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let playing = false;

button.addEventListener("click", () => {

    music.play();

    playing = true;

    musicBtn.innerHTML = "🎵";

});

musicBtn.onclick = () => {

    if (playing) {

        music.pause();

        playing = false;

        musicBtn.innerHTML = "🔇";

    } else {

        music.play();

        playing = true;

        musicBtn.innerHTML = "🎵";

    }

};
window.onload = () => {
    music.play();
};
