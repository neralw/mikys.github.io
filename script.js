// --- TERMINÁL HLAVNÍ ---
const terminalSequences = [
    { text: "-- SYSTEM_LOAD...\nlocal dev = 'neralw'\nlocal skills = {'Lua', 'JS'}\nprint('Ready.')" },
    { text: "function Compiling()\n  local res = 0.01\n  return 'Optimized'\nend\n-- Compiled OK." },
    { text: "-- FETCHING_DATA\nGET /api/v1/projects\nAUTH: mikys_secure_key\nSTATUS: 200 OK" }
];

let seqIdx = 0;
async function runInfiniteTerminal() {
    const el = document.getElementById('typewriter');
    if (!el) return;
    while(true) {
        const sequence = terminalSequences[seqIdx].text;
        el.innerHTML = "";
        for(let i=0; i<sequence.length; i++) {
            el.innerHTML += sequence.charAt(i);
            await new Promise(r => setTimeout(r, 40));
        }
        await new Promise(r => setTimeout(r, 2000));
        while(el.innerHTML.length > 0) {
            el.innerHTML = el.innerHTML.substring(0, el.innerHTML.length - 1);
            await new Promise(r => setTimeout(r, 15));
        }
        seqIdx = (seqIdx + 1) % terminalSequences.length;
    }
}

// --- POZADÍ ČÁSTICE ---
function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 1.5;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
        }
        update() {
            this.x += this.speedX; this.y += this.speedY;
            if (this.x > canvas.width) this.x = 0; if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0; if (this.y < 0) this.y = canvas.height;
        }
        draw() { ctx.fillStyle = 'rgba(0, 242, 255, 0.3)'; ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fill(); }
    }
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animate);
    }
    resize();
    for (let i = 0; i < 100; i++) particles.push(new Particle());
    animate();
    window.addEventListener('resize', resize);
}

// --- HACKER MINI-GAME (OPRAVENO A VYLEPŠENO) ---
let gameState = "idle";
const gameInput = document.getElementById('game-input');
const gameOutput = document.getElementById('game-output');

const gameCommands = {
    "help": "Dostupné: scan, exploit, decrypt, matrix, 1mikys1, clear, quit",
    "scan": "Skenování sítě... Nalezena IP: 192.168.1.137 [NERALW_NODE]",
    "exploit": "Využívám CVE-2024-MIKYS... Přístup získán.",
    "decrypt": "Dešifrování dat... HESLO: 'mikys_dev_2026'",
    "matrix": "Entering the Construct...",
    "1mikys1": "Hello, Master. System is yours.",
    "clear": ""
};

async function writeLine(text, type = "normal", delay = 20) {
    const line = document.createElement('div');
    line.className = "line " + type;
    gameOutput.appendChild(line);
    for(let i=0; i<text.length; i++) {
        line.innerHTML += text.charAt(i);
        await new Promise(r => setTimeout(r, delay));
    }
    document.getElementById('game-screen').scrollTop = document.getElementById('game-screen').scrollHeight;
}

function flashRed() {
    const screen = document.getElementById('game-screen');
    screen.classList.add('flash-red');
    setTimeout(() => screen.classList.remove('flash-red'), 200);
}

function toggleSecretGame() {
    const game = document.getElementById('game-zone');
    if (game.style.display === 'none') {
        game.style.display = 'flex';
        gameOutput.innerHTML = "";
        writeLine("SYSTEM BYPASS INITIALIZED. Type 'help' to start.", "success");
        setTimeout(() => gameInput.focus(), 200);
    } else {
        game.style.display = 'none';
        gameState = "idle";
    }
}

// Event listener pro psaní do minihry
gameInput.addEventListener('keydown', async function(e) {
    if (e.key === 'Enter') {
        const cmd = this.value.toLowerCase().trim();
        this.value = '';
        
        if (cmd === "") return;
        
        await writeLine("guest@neralw:~$ " + cmd, "normal", 5);

        if (cmd === "help") {
            await writeLine(gameCommands["help"], "normal");
        } else if (cmd === "scan") {
            await writeLine(gameCommands["scan"], "dot-yellow");
            gameState = "scanned";
        } else if (cmd === "exploit") {
            if (gameState === "scanned") {
                await writeLine(gameCommands["exploit"], "success");
                gameState = "exploited";
            } else { flashRed(); await writeLine("CHYBA: Nejdříve proveď 'scan'!", "error"); }
        } else if (cmd === "decrypt") {
            if (gameState === "exploited") {
                await writeLine(gameCommands["decrypt"], "success");
                await writeLine("MESSAGE: Sleva 10% na skripty pro hackery! Kód: HACK26", "success");
            } else { flashRed(); await writeLine("CHYBA: Nemáš data k dešifrování!", "error"); }
        } else if (cmd === "matrix") {
            for(let i=0; i<10; i++) await writeLine(Math.random().toString(36).substring(2, 15), "success", 2);
            await writeLine("Wake up, Neo.", "success");
        } else if (cmd === "1mikys1") {
            await writeLine(gameCommands["1mikys1"], "success");
        } else if (cmd === "clear") {
            gameOutput.innerHTML = "";
        } else if (cmd === "quit" || cmd === "exit") {
            toggleSecretGame();
        } else {
            flashRed();
            await writeLine("Neznámý příkaz. Zadej 'help'.", "error");
        }
    }
});

// Kliknutí kdekoli v terminálu zaostří input
document.getElementById('game-screen').addEventListener('click', () => gameInput.focus());

// --- ZBYTEK ---
function toggleDetail(id) {
    const cards = document.querySelectorAll('.card');
    const target = document.getElementById('card-' + id);
    cards.forEach(c => { if(c !== target) c.classList.remove('expanded'); });
    target.classList.toggle('expanded');
}

window.addEventListener('load', () => {
    initParticles();
    document.querySelector('.progress-fill').style.width = '100%';
    setTimeout(() => {
        document.getElementById('loader').style.opacity = '0';
        setTimeout(() => {
            document.getElementById('loader').style.display = 'none';
            document.getElementById('main-content').style.opacity = '1';
            runInfiniteTerminal();
        }, 800);
    }, 1500);
});