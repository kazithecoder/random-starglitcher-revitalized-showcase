const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
}
resize();
addEventListener("resize", resize);

// ========================================
// ALL MODES — CANON + CUSTOM
// ========================================
const modes = {

    // -----------------------
    // Canon SG~R modes
    // -----------------------
    "Basic":       { color:"#FFFFFF", flash:false },
    "Shinobi":     { color:"#FF6347", flash:true },
    "Anti-Void":   { color:"#00C8FF", flash:true },
    "Limit Breaker": { color:"#FF0090", flash:true },
    "Astral":      { color:"#7E5CFF", flash:true },
    "Galactic":    { color:"#12FFF5", flash:true },
    "Singularity": { color:"#000000", flash:false },
    "Eternal":     { color:"#FFD700", flash:true },
    "Godspeed":    { color:"#00FF85", flash:true },
    "Oblivion":    { color:"#4A007F", flash:true },
    "Binary":      { color:"#00FFFF", flash:true },
    "Overdrive":   { color:"#FF3C3C", flash:true },
    "Destruction": { color:"#990000", flash:true },
    "Anomaly":     { color:"#FF00FF", flash:true },
    "Corruption":  { color:"#7B00E6", flash:true },
    "Purified":    { color:"#FFFFFF", flash:false },
    "Aether":      { color:"#6EFFEA", flash:true },
    "Voidwalker":  { color:"#1A0029", flash:false },
    "Shatterstar": { color:"#00E1FF", flash:true },
    "Ultra Shatterstar": { color:"#008CFF", flash:true },
    "Eclipse":     { color:"#2D2D2D", flash:false },

    // -----------------------
    // YOUR custom modes
    // -----------------------
    "Apollyon": {
        color:"#FF2F2F",
        flash:true
    },
    "Chaos Obliterator": {
        color:"#7A00FF",
        flash:true
    },
    "Freedom (FREEDOM DIVE)": {
        color:"#00E0FF",
        flash:true
    },
    "Heaven's Chosen Ascension": {
        color:"#FFD76E",
        flash:true
    },
    "Fly of Beelzebub": {       // NO FLASH
        color:"#00FF4A",
        flash:false
    },
    "The Big Black": {          // NO FLASH
        color:"#000000",
        flash:false
    }
};

// ========================================
// BUILD SCROLLABLE GUI
// ========================================
const modeList = document.getElementById("modeList");

Object.keys(modes).forEach(name => {
    const btn = document.createElement("div");
    btn.className = "modeButton";
    btn.textContent = name;
    btn.style.background = modes[name].color + "55";

    btn.onclick = () => setMode(name);
    modeList.appendChild(btn);
});

// ========================================
// MODE LOGIC
// ========================================
let currentMode = null;

function setMode(name) {
    currentMode = modes[name];

    const warn = document.getElementById("flashWarning");
    if (currentMode.flash)
        warn.style.display = "block";
    else
        warn.style.display = "none";
}

// ========================================
// PARTICLE ENGINE
// ========================================
let particles = [];
for (let i = 0; i < 260; i++) particles.push(makeParticle());

function makeParticle() {
    return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        s: Math.random() * 2 + 0.5
    };
}

function loop() {
    requestAnimationFrame(loop);

    ctx.fillStyle = "rgba(2,2,15,0.25)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    if (!currentMode) return;

    for (let p of particles) {
        p.y -= p.s * 0.7;
        if (p.y < -10) p.y = canvas.height + 10;

        if (currentMode.flash)
            ctx.globalAlpha = Math.random() * 0.9;
        else
            ctx.globalAlpha = 1;

        ctx.fillStyle = currentMode.color;
        ctx.fillRect(p.x, p.y, p.s * 2, p.s * 2);
    }

    ctx.globalAlpha = 1;
}

setMode("Basic");
loop();
