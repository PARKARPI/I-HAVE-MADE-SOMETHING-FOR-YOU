const noMessages = [

"Please soch lo... ❤️",
"Ek bar aur soch lo 😢",
"Main sach me tumse pyar karta hu ❤️",
"Itni jaldi NO mat bolo 🥺",
"Mera dil toot jayega 💔",
"Please don't break my heart 😭",
"Tum meri duniya ho ❤️",
"Ek chance to do 😔",
"Main wait kar lunga ❤️",
"Pakka NO? 🥺"

];
let currentSlide = 1;

let dilrubaMusic;
let alfaazMusic;
let aakhriMusic;
let sunaraMusic;

let slideInterval;
let fireworkAudioContext;

function playCrackerBurst(intensity = 1) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!fireworkAudioContext) {
        fireworkAudioContext = new AudioContextClass();
    }

    if (fireworkAudioContext.state === "suspended") {
        fireworkAudioContext.resume();
    }

    const context = fireworkAudioContext;
    const now = context.currentTime;

    const noiseBuffer = context.createBuffer(
        1,
        context.sampleRate * 1.25,
        context.sampleRate
    );
    const noiseData = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseData.length; i++) {
        const decay = Math.pow(1 - i / noiseData.length, 2.8);
        const pop = Math.random() > 0.985
            ? (Math.random() * 1.8 - 0.9)
            : 0;
        noiseData[i] = (Math.random() * 2 - 1) * decay * 0.72 + pop * decay;
    }

    const noise = context.createBufferSource();
    noise.buffer = noiseBuffer;

    const bandpass = context.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.value = 1600;
    bandpass.Q.value = 0.62;

    const noiseGain = context.createGain();
    noiseGain.gain.setValueAtTime(0.0001, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.38 * intensity, now + 0.012);
    noiseGain.gain.exponentialRampToValueAtTime(0.025 * intensity, now + 0.42);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.18);

    noise.connect(bandpass);
    bandpass.connect(noiseGain);
    noiseGain.connect(context.destination);
    noise.start(now);
    noise.stop(now + 1.25);

    const boom = context.createOscillator();
    const boomGain = context.createGain();
    boom.type = "sine";
    boom.frequency.setValueAtTime(92, now);
    boom.frequency.exponentialRampToValueAtTime(38, now + 0.34);
    boomGain.gain.setValueAtTime(0.0001, now);
    boomGain.gain.exponentialRampToValueAtTime(0.24 * intensity, now + 0.018);
    boomGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);
    boom.connect(boomGain);
    boomGain.connect(context.destination);
    boom.start(now);
    boom.stop(now + 0.52);

    window.setTimeout(() => {
        if (!fireworkAudioContext) return;
        const crackleTime = fireworkAudioContext.currentTime;
        for (let i = 0; i < 7; i++) {
            const delay = 0.06 + Math.random() * 0.55;
            const crack = fireworkAudioContext.createOscillator();
            const crackGain = fireworkAudioContext.createGain();
            crack.type = "triangle";
            crack.frequency.value = 900 + Math.random() * 1700;
            crackGain.gain.setValueAtTime(0.0001, crackleTime + delay);
            crackGain.gain.exponentialRampToValueAtTime(0.035 * intensity, crackleTime + delay + 0.006);
            crackGain.gain.exponentialRampToValueAtTime(0.0001, crackleTime + delay + 0.045);
            crack.connect(crackGain);
            crackGain.connect(fireworkAudioContext.destination);
            crack.start(crackleTime + delay);
            crack.stop(crackleTime + delay + 0.05);
        }
    }, 70);
}
function playFullSong(audio) {
    if (!audio) return;

    audio.loop = true;
    audio.currentTime = 0;

    const playPromise = audio.play();
    if (playPromise) {
        playPromise.catch((error) => {
            console.warn("Music could not start:", error);
        });
    }
}

function stopMusic(audio) {
    if (!audio) return;

    audio.pause();
    audio.loop = false;
    audio.currentTime = 0;
}
function hideAllPages() {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });
}

function showPasswordPage() {
    hideAllPages();
    document.getElementById("passwordPage").classList.add("active");
}

function checkPassword() {
    const password = document.getElementById("passwordInput").value;

    if (password === "A0203S1712") {
        hideAllPages();
        document.getElementById("successPage").classList.add("active");
    } else {
        alert("Wrong Password ❤️");
    }
}

function showHeartPage() {
    hideAllPages();
    document.getElementById("heartPage").classList.add("active");
}

function showSlideshowPage() {
    hideAllPages();
    document.getElementById("slideshowPage").classList.add("active");

    if (dilrubaMusic) {
        playFullSong(dilrubaMusic);
    }

    startSlideshow();
}

function startSlideshow() {
    clearInterval(slideInterval);

    const effects = [
        "cinematic1",
        "cinematic2",
        "cinematic3",
        "cinematic4"
    ];

    slideInterval = setInterval(() => {
        currentSlide++;

        if (currentSlide > 15) {
            currentSlide = 1;
        }

        const img = document.getElementById("slideImage");
        if (!img) return;

        img.className = "";
        img.src = `images/photo${currentSlide}.jpg`;

        img.classList.add(
            effects[Math.floor(Math.random() * effects.length)]
        );

    }, 3000);
}

function showLoveLetterPage() {
    clearInterval(slideInterval);

    stopMusic(dilrubaMusic);

    if (alfaazMusic) {
        playFullSong(alfaazMusic);
    }

    hideAllPages();
    document.getElementById("loveLetterPage").classList.add("active");
}

function showProposalPage() {
    stopMusic(alfaazMusic);

    if (aakhriMusic) {
        playFullSong(aakhriMusic);
    }

    hideAllPages();
    document.getElementById("proposalPage").classList.add("active");
}

function acceptLove() {
    stopMusic(aakhriMusic);
    stopMusic(dilrubaMusic);
    stopMusic(alfaazMusic);

    if (sunaraMusic) {
        sunaraMusic.volume = 1;
        playFullSong(sunaraMusic);
    }

    if (window.AudioContext || window.webkitAudioContext) {
        if (!fireworkAudioContext) {
            fireworkAudioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (fireworkAudioContext.state === "suspended") {
            fireworkAudioContext.resume();
        }
    }

    hideAllPages();
    document.getElementById("yesPage").classList.add("active");
    localStorage.setItem("arpitaAnswer", "YES ❤️");
    setTimeout(startFireworks, 300);
}

function openWhatsAppLove() {
    const phoneNumber = "919178790821";
    const message = "I LOVE YOU TOO ❤️";
    window.location.href =
        `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

function moveNoButton(){

    let btn =
    document.getElementById("noBtn");

    let msg =
    document.getElementById("noMessage");

    btn.style.position = "absolute";

    btn.style.top =
    Math.random() * 500 + "px";

    btn.style.left =
    Math.random() * 900 + "px";

    msg.innerText =
    noMessages[
        Math.floor(
        Math.random()*noMessages.length
        )
    ];

}

window.addEventListener("load", () => {
    dilrubaMusic = document.getElementById("dilrubaMusic");
    alfaazMusic = document.getElementById("alfaazMusic");
    aakhriMusic = document.getElementById("aakhriMusic");
    sunaraMusic = document.getElementById("sunaraMusic");

    localStorage.removeItem("arpitaAnswer");
    hideAllPages();
    document.getElementById("welcomePage").classList.add("active");

    console.log("Music Loaded ❤️");
});


/* =====================================
   FIREWORKS ANIMATION
   ===================================== */

function startFireworks() {

    const canvas = document.getElementById("fireworksCanvas");
    if (!canvas) return;

    if (window.fireworksAnimation) {
        cancelAnimationFrame(window.fireworksAnimation);
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;

    function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();

        width = Math.max(1, rect.width || window.innerWidth);
        height = Math.max(1, rect.height || window.innerHeight);

        dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeCanvas();

    const rockets = [];
    const particles = [];

    let phase = "firstLaunch";
    let phaseTime = 0;
    let lastTime = 0;
    let randomBurstTimer = 0;
    let coupleProgress = 0;
    let pairExplosions = 0;

    const randomColors = [
        "#ffcf5c",
        "#ff6b8a",
        "#8be9fd",
        "#c7a6ff",
        "#ffffff",
        "#7dffb3"
    ];

    function launchRocket(type) {
        let startX = width * (0.5 + (Math.random() - 0.5) * 0.12);
        let targetY = height * (type === "heart" ? 0.14: 0.28);
        let color = type === "heart" ? "#ff4d8d" : "#ffd166";

        if (type === "coupleLeft") {
            startX = width * 0.34;
            targetY = height * 0.30;
            color = "#8be9fd";
        } else if (type === "coupleRight") {
            startX = width * 0.66;
            targetY = height * 0.30;
            color = "#ff83b0";
        }

        rockets.push({
            x: startX,
            y: height + 8,
            targetY: targetY,
            speed: Math.max(7, Math.min(12, height / 65)),
            color: color,
            type: type
        });
    }

    /* RANDOM SIMPLE FIREWORK BURSTS */

    function addSimpleBurst(x, y, color, count = 38, size = 1.7) {
        playCrackerBurst(Math.min(1.35, 0.62 + size * 0.18));

        for (let i = 0; i < count; i++) {

            const angle = Math.random() * Math.PI * 2;
            const speed = 1.2 + Math.random() * 3.5;

            particles.push({
                x: x,
                y: y,

                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,

                life: 38 + Math.random() * 28,
                maxLife: 66,

                size: size * (0.65 + Math.random() * 0.8),

                color: Math.random() < 0.18 ? "#ffffff" : color,

                gravity: 0.025,
                drag: 0.985,

                kind: "dot"
            });
        }
    }


    /* FIRST ROCKET:
       GOLDEN PARTICLES FORM THE NAME */

    function makeNameFromParticles(originX, originY) {

        const offscreen = document.createElement("canvas");
        const off = offscreen.getContext("2d");

        const message = "SANTOSH LOVE ARPITA";

        const maxTextWidth = Math.max(220, width * 0.92);

        let fontSize = Math.min(42, Math.max(17, width / 19));

        off.font = `900 ${fontSize}px Arial, sans-serif`;

        while (
            off.measureText(message).width > maxTextWidth &&
            fontSize > 13
        ) {
            fontSize--;
            off.font = `900 ${fontSize}px Arial, sans-serif`;
        }

        const textWidth = Math.min(
            maxTextWidth,
            off.measureText(message).width
        );

        const textHeight = fontSize * 1.65;

        offscreen.width = Math.ceil(textWidth + 12);
        offscreen.height = Math.ceil(textHeight + 12);

        off.font = `900 ${fontSize}px Arial, sans-serif`;
        off.textAlign = "center";
        off.textBaseline = "middle";
        off.fillStyle = "#ffffff";

        off.fillText(
            message,
            offscreen.width / 2,
            offscreen.height / 2
        );

        const pixels = off.getImageData(
            0,
            0,
            offscreen.width,
            offscreen.height
        ).data;

        const step = width < 480 ? 3 : 4;

        const points = [];

        for (let y = 0; y < offscreen.height; y += step) {

            for (let x = 0; x < offscreen.width; x += step) {

                const alpha = pixels[
                    (y * offscreen.width + x) * 4 + 3
                ];

                if (alpha > 100) {

                    points.push({
                        x: width / 2 - offscreen.width / 2 + x,
                        y: height * 0.24 - offscreen.height / 2 + y
                    });
                }
            }
        }

        const maxPoints = width < 480 ? 650 : 1050;

        const stride = Math.max(
            1,
            Math.ceil(points.length / maxPoints)
        );

        for (let i = 0; i < points.length; i += stride) {

            const target = points[i];

            const dx = target.x - originX;
            const dy = target.y - originY;

            const distance = Math.hypot(dx, dy) || 1;

            const travelTime = 34 + Math.random() * 18;

            particles.push({

                x: originX + (Math.random() - 0.5) * 5,
                y: originY + (Math.random() - 0.5) * 5,

                targetX: target.x,
                targetY: target.y,

                vx: (dx / distance) * (distance / travelTime),
                vy: (dy / distance) * (distance / travelTime),

                life: 180 + Math.random() * 35,
                maxLife:180,

                size: width < 480 ? 1.35 : 1.65,

                color: Math.random() < 0.13
                    ? "#fff4c2"
                    : "#ffd166",

                gravity: 0,
                drag: 1,

                kind: "letter",
                age: 0
            });
        }

        addSimpleBurst(
            originX,
            originY,
            "#ffd166",
            55,
            1.5
        );
    }


    /* SECOND ROCKET:
       HEART-SHAPED PARTICLE BURST */

    function makeHeartBurst(x, y) {

        const count = 280;

        for (let i = 0; i < count; i++) {

            const t = (Math.PI * 2 * i) / count;

            const hx = 16 * Math.pow(Math.sin(t), 3);

            const hy =
                13 * Math.cos(t)
                - 5 * Math.cos(2 * t)
                - 2 * Math.cos(3 * t)
                - Math.cos(4 * t);

           const scale =
Math.min(
9,
Math.max(
6,
width / 85
)
);

const targetX =
x + hx * scale;

const targetY =
y - hy * scale;

            particles.push({

                x: x,
                y: y,

                targetX: targetX,
                targetY: targetY,

                vx: (targetX - x) / 25,
                vy: (targetY - y) / 25,

                life: 210 + Math.random() * 35,
                maxLife: 245,

                size: 2,

                color: i % 3 === 0
                    ? "#ffd166"
                    : "#ff4d8d",

                gravity: 0,
                drag: 1,

                kind: "heart",
                age: 0
            });
        }

        addSimpleBurst(x, y, "#ff83b0", 42, 1.5);
    }

    function addCoupleFigures() {
        const maleStartX = width * 0.40;
        const femaleStartX = width * 0.60;
        const groundY = height * 0.51;

        function addFigurePoint(targetX, targetY, side, color, size = 2.2) {
            const originX = side === "male"
                ? width * 0.34
                : width * 0.66;
            const originY = height * 0.30;
            particles.push({
                x: originX + (Math.random() - 0.5) * 28,
                y: originY + (Math.random() - 0.5) * 28,
                targetX: targetX,
                targetY: targetY,
                initialTargetX: targetX,
                initialTargetY: targetY,
                vx: 0,
                vy: 0,
                life: 320,
                maxLife: 320,
                size: size,
                color: color,
                gravity: 0,
                drag: 1,
                kind: "couple",
                coupleSide: side,
                age: 0
            });
        }

        const scale = Math.min(1.22, Math.max(0.68, width / 680));
        const maleHeadY = height * 0.64;
        const femaleHeadY = height * 0.64;

        function addEllipse(cx, cy, rx, ry, step, side, color, size) {
            for (let y = -ry; y <= ry; y += step) {
                const rowWidth = Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry))) * rx;
                for (let x = -rowWidth; x <= rowWidth; x += step) {
                    addFigurePoint(cx + x * scale, cy + y * scale, side, color, size);
                }
            }
        }

        function addLine(x1, y1, x2, y2, step, side, color, size = 2.4) {
            const dx = x2 - x1;
            const dy = y2 - y1;
            const length = Math.sqrt(dx * dx + dy * dy);
            for (let d = 0; d <= length; d += step) {
                const t = d / length;
                addFigurePoint(
                    x1 + dx * t,
                    y1 + dy * t,
                    side,
                    color,
                    size
                );
            }
        }

        // Male: realistic skin/face, styled hair, shirt and trousers.
        addEllipse(maleStartX, maleHeadY, 20, 23, 5, "male", "#f0b98c", 2.4);
        addEllipse(maleStartX - 2 * scale, maleHeadY - 18 * scale, 20, 8, 4, "male", "#35251f", 2.6);
        addFigurePoint(maleStartX - 7 * scale, maleHeadY - 1 * scale, "male", "#263238", 2.1);
        addFigurePoint(maleStartX + 7 * scale, maleHeadY - 1 * scale, "male", "#263238", 2.1);
        addFigurePoint(maleStartX - 3 * scale, maleHeadY + 8 * scale, "male", "#a96d64", 1.7);
        addFigurePoint(maleStartX + 3 * scale, maleHeadY + 8 * scale, "male", "#a96d64", 1.7);
        addLine(maleStartX - 5 * scale, maleHeadY + 13 * scale,
            maleStartX + 5 * scale, maleHeadY + 13 * scale,
            3, "male", "#9d5f58", 1.6);

        addEllipse(maleStartX, height * 0.73, 19, 33, 5, "male", "#5db7d5", 2.6);
        addEllipse(maleStartX - 14 * scale, height * 0.725, 6, 26, 5, "male", "#f0b98c", 2.2);
        addEllipse(maleStartX + 14 * scale, height * 0.725, 6, 26, 5, "male", "#f0b98c", 2.2);
        addLine(maleStartX + 14 * scale, height * 0.745,
            maleStartX + 43 * scale, height * 0.69,
            4, "male", "#f0b98c", 2.3);
        addEllipse(maleStartX - 8 * scale, height * 0.79, 8, 30, 5, "male", "#3d5c78", 2.5);
        addEllipse(maleStartX + 8 * scale, height * 0.79, 8, 30, 5, "male", "#3d5c78", 2.5);

        // Female: long hair, face, dress and outward details.
        addEllipse(femaleStartX, femaleHeadY - 2 * scale, 19, 26, 5, "female", "#3a1f27", 2.5);
        addEllipse(femaleStartX, femaleHeadY, 17, 21, 5, "female", "#dfaa87", 2.4);
        addEllipse(femaleStartX - 17 * scale, femaleHeadY + 7 * scale, 6, 25, 4, "female", "#3a1f27", 2.5);
        addEllipse(femaleStartX + 17 * scale, femaleHeadY + 7 * scale, 6, 25, 4, "female", "#3a1f27", 2.5);
        addEllipse(femaleStartX - 2 * scale, femaleHeadY - 19 * scale, 18, 7, 4, "female", "#4b282f", 2.5);
        addFigurePoint(femaleStartX - 6 * scale, femaleHeadY - 1 * scale, "female", "#263238", 2.1);
        addFigurePoint(femaleStartX + 6 * scale, femaleHeadY - 1 * scale, "female", "#263238", 2.1);
        addFigurePoint(femaleStartX, femaleHeadY + 8 * scale, "female", "#c06d75", 1.8);
        addLine(femaleStartX - 5 * scale, femaleHeadY + 13 * scale,
            femaleStartX + 5 * scale, femaleHeadY + 13 * scale,
            3, "female", "#b85f68", 1.7);

        addEllipse(femaleStartX, height * 0.725, 18, 28, 5, "female", "#ff83b0", 2.6);
        addEllipse(femaleStartX - 14 * scale, height * 0.725, 6, 25, 5, "female", "#dfaa87", 2.2);
        addEllipse(femaleStartX + 14 * scale, height * 0.725, 6, 25, 5, "female", "#dfaa87", 2.2);
        addLine(femaleStartX - 14 * scale, height * 0.745,
            femaleStartX - 43 * scale, height * 0.69,
            4, "female", "#dfaa87", 2.3);
        for (let y = height * 0.748; y < height * 0.82; y += 5) {
            const spread = (13 + (y - height * 0.748) * 0.15) * scale;
            addLine(femaleStartX - spread, y, femaleStartX + spread, y,
                5, "female", y % 10 > 2 ? "#ff83b0" : "#ffc1d3", 2.4);
        }

        // Hands meet near the face and a kiss glow heart appears between them.
        addEllipse(width * 0.495, height * 0.69, 6, 6, 3, "male", "#f0b98c", 2.8);
        addEllipse(width * 0.505, height * 0.69, 6, 6, 3, "female", "#dfaa87", 2.8);
        for (let i = 0; i < 38; i++) {
            const angle = i * Math.PI * 2 / 38;
            const heartX = 16 * Math.pow(Math.sin(angle), 3);
            const heartY = 13 * Math.cos(angle) - 5 * Math.cos(2 * angle) -
                2 * Math.cos(3 * angle) - Math.cos(4 * angle);
            addFigurePoint(
                width * 0.50 + heartX * scale,
                height * 0.66 - heartY * scale,
                i % 2 === 0 ? "male" : "female",
                i % 3 === 0 ? "#ffd1e1" : "#ff5d7d",
                2.5
            );
        }
    }


    /* PARTICLE MOVEMENT AND DRAWING */

    function drawParticle(p, delta) {

        p.age = (p.age || 0) + delta;

        if (p.kind === "letter" || p.kind === "heart") {

            const ease = p.kind === "letter" ? 0.095 : 0.12;

            p.x += (p.targetX - p.x) * Math.min(1, ease * delta);
            p.y += (p.targetY - p.y) * Math.min(1, ease * delta);

            if (p.age > (p.kind === "letter" ? 190 : 175)) {
                p.life -= delta * (p.kind === "letter" ? 1.9 : 1.5);
            }

        } else if (p.kind === "couple") {

            const shift = width * 0.10 * coupleProgress;
            if (p.coupleSide === "male") {
                p.targetX = p.initialTargetX + shift;
            } else {
                p.targetX = p.initialTargetX - shift;
            }

            p.targetY = p.initialTargetY +
                (coupleProgress < 0.9
                    ? Math.sin(p.age * 0.12) * 2.2
                    : 0);

            const ease = 0.035;
            p.x += (p.targetX - p.x) * Math.min(1, ease * delta);
            p.y += (p.targetY - p.y) * Math.min(1, ease * delta);
            p.life -= delta * 0.12;

        } else {

            p.x += p.vx * delta;
            p.y += p.vy * delta;

            p.vx *= p.drag;
            p.vy = p.vy * p.drag + p.gravity * delta;

            p.life -= delta;
        }

        const alpha = Math.max(
            0,
            Math.min(1, p.life / p.maxLife)
        );

        ctx.globalAlpha = alpha;

        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = p.kind === "letter" ? 9 : 6;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
    }


    /* RANDOM BACKGROUND BURSTS */

    function maybeRandomBurst(delta) {

        randomBurstTimer -= delta;

        if (randomBurstTimer <= 0) {

            const margin = Math.min(55, width * 0.12);

            const x = margin + Math.random() *
                Math.max(1, width - margin * 2);

            const y = height * (0.12 + Math.random() * 0.62);

            const color = randomColors[
                Math.floor(Math.random() * randomColors.length)
            ];

            addSimpleBurst(
                x,
                y,
                color,
                28 + Math.floor(Math.random() * 20),
                1.4
            );

            randomBurstTimer = 22 + Math.random() * 28;
        }
    }


    /* MAIN ANIMATION LOOP */

    function animate(time) {

        window.fireworksAnimation = requestAnimationFrame(animate);

        const delta = lastTime
            ? Math.min((time - lastTime) / 16.67, 2)
            : 1;

        lastTime = time;

        ctx.fillStyle = "rgba(0, 0, 0, 0.16)";
        ctx.fillRect(0, 0, width, height);

        maybeRandomBurst(delta);


        /* ROCKETS */

        for (let i = rockets.length - 1; i >= 0; i--) {

            const r = rockets[i];

            r.y -= r.speed * delta;

            ctx.beginPath();
            ctx.arc(r.x, r.y, 3, 0, Math.PI * 2);

            ctx.fillStyle = r.color;
            ctx.shadowBlur = 14;
            ctx.shadowColor = r.color;

            ctx.fill();

            ctx.shadowBlur = 0;

            const trailGradient =
ctx.createLinearGradient(
r.x,
r.y,
r.x,
r.y + 75
);

trailGradient.addColorStop(0,"#fff7c2");
trailGradient.addColorStop(0.4,"#ffd700");
trailGradient.addColorStop(1,"rgba(255,215,0,0)");

ctx.beginPath();
ctx.moveTo(r.x,r.y);
ctx.lineTo(r.x,r.y + 45);

ctx.strokeStyle = trailGradient;
ctx.lineWidth = 5;
ctx.stroke();

ctx.beginPath();
ctx.arc(
r.x,
r.y,
5,
0,
Math.PI*2
);

ctx.fillStyle="#ffffff";
ctx.shadowColor="#ffd700";
ctx.shadowBlur=18;
ctx.fill();
ctx.shadowBlur=0;

            if (r.y <= r.targetY) {

                if (r.type === "name") {

                    makeNameFromParticles(r.x, r.y);

                    phase = "showName";
                    phaseTime = time;

                } else if (r.type === "heart") {

                    makeHeartBurst(r.x, r.y);

                    phase = "showHeart";
                    phaseTime = time;

                } else if (
                    r.type === "coupleLeft" ||
                    r.type === "coupleRight"
                ) {
                    addSimpleBurst(r.x, r.y, r.color, 70, 1.8);
                    pairExplosions++;

                    if (pairExplosions >= 2) {
                        addCoupleFigures();
                        pairExplosions = 0;
                        phase = "showCouple";
                        phaseTime = time;
                        coupleProgress = 0;
                    }
                }

                rockets.splice(i, 1);
            }
        }


        /* DRAW ALL PARTICLES */

        for (let i = particles.length - 1; i >= 0; i--) {

            const p = particles[i];

            drawParticle(p, delta);

            if (p.life <= 0) {
                particles.splice(i, 1);
            }
        }


        /* NAME PARTICLES FINISH */

        if (
            phase === "showName" &&
            time - phaseTime > 4300
        ) {
            phase = "waitingHeart";
            phaseTime = time;
        }


        /* LAUNCH SECOND ROCKET */

        if (
            phase === "waitingHeart" &&
            time - phaseTime > 900
        ) {
            launchRocket("heart");
            phase = "secondLaunch";
        }


        /* TWO ROCKETS, THEN THE COUPLE */

        if (
            phase === "showHeart" &&
            time - phaseTime > 1800
        ) {
            launchRocket("coupleLeft");
            launchRocket("coupleRight");
            phase = "pairLaunch";
        }

        if (phase === "showCouple") {
            coupleProgress = Math.min(
                1,
                coupleProgress + delta * 0.012
            );
        }

        if (
            phase === "showCouple" &&
            time - phaseTime > 4200
        ) {
            makeHeartBurst(width * 0.50, height * 0.40);
            phase = "coupleHeart";
            phaseTime = time;
        }

        if (
            phase === "coupleHeart" &&
            time - phaseTime > 5000
        ) {
            phase = "finished";
        }
    }


    /* START FIRST SPECIAL ROCKET */

    ctx.clearRect(0, 0, width, height);

    launchRocket("name");

    randomBurstTimer = 10;

    animate(performance.now());

    window.addEventListener("resize", resizeCanvas, {
        passive: true
    });
}
