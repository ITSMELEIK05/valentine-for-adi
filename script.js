// CONFIG: Paste your full, unbroken Base64 strings below. Do not truncate or add ...
// For GIFs, use a string starting with "data:image/gif;base64,"
// For JPEGs, use a string starting with "data:image/jpeg;base64,"
// For PNGs, use a string starting with "data:image/png;base64,"
const CONFIG = {
    // 1. Paste your WHOLE background string here (it will be huge!)
    backgroundBase64: "PASTE_YOUR_ENTIRE_BACKGROUND_STRING_HERE",

    // 2. Paste your WHOLE image/gif string here
    successImageBase64: "PASTE_YOUR_ENTIRE_GIF_OR_IMAGE_STRING_HERE",

    noMessages: ["Are you sure?", "Reconsider? 🥺", "Adi, please?", "Think again! 💙"]
};

// Elements
const bgContainer = document.getElementById('bg-container');
const successGif = document.getElementById('success-gif');
const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const music = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');

// Initialize
function init() {
    // Set background image from Base64
    if (CONFIG.backgroundBase64 && CONFIG.backgroundBase64.startsWith('data:image/')) {
        bgContainer.innerHTML = `<img src="${CONFIG.backgroundBase64}" alt="Background">`;
    } else {
        bgContainer.innerHTML = '';
    }
    // Set success image/gif from Base64
    if (successGif && CONFIG.successImageBase64 && CONFIG.successImageBase64.startsWith('data:image/')) {
        successGif.src = CONFIG.successImageBase64;
        successGif.alt = "Success Image";
    }
}

// "No" Button Logic
noBtn.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    noBtn.style.position = 'fixed';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
    noBtn.innerText = CONFIG.noMessages[Math.floor(Math.random() * CONFIG.noMessages.length)];
});

// "Yes" Button Logic
yesBtn.addEventListener('click', () => {
    document.getElementById('main-card').classList.add('hidden');
    document.getElementById('success-screen').classList.remove('hidden');
    startHearts();
});

// Music Logic
let playing = false;
musicToggle.addEventListener('click', () => {
    if (!playing) { music.play(); } else { music.pause(); }
    playing = !playing;
});

// Floating Hearts
function startHearts() {
    setInterval(() => {
        const h = document.createElement('div');
        h.classList.add('heart');
        h.innerHTML = '💙';
        h.style.left = Math.random() * 100 + 'vw';
        h.style.fontSize = (Math.random() * 20 + 20) + 'px';
        document.body.appendChild(h);
        setTimeout(() => h.remove(), 4000);
    }, 400);
}


// Save Memory (Screenshot) Logic
document.getElementById('download-btn').addEventListener('click', () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 600;
    canvas.height = 800;

    // Background (Polaroid style)
    ctx.fillStyle = "#b3d9ff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Card
    ctx.fillStyle = "white";
    if (ctx.roundRect) {
        ctx.beginPath();
        ctx.roundRect(50, 50, 500, 700, 30);
        ctx.fill();
    } else {
        // Fallback for browsers without roundRect
        ctx.fillRect(50, 50, 500, 700);
    }

    // Text
    ctx.fillStyle = "#3e4a59";
    ctx.font = "bold 24px Quicksand, sans-serif";
    ctx.textAlign = "center";
    const lines = [
        "Hello Adi!!!!",
        "Thank you for saying yes!",
        "I am always thankful to God",
        "that I have you. I love you!"
    ];
    lines.forEach((line, i) => ctx.fillText(line, 300, 150 + (i * 40)));

    // Date
    ctx.font = "18px Quicksand";
    ctx.fillText(new Date().toLocaleDateString() + " 💙", 300, 700);

    // Download
    const link = document.createElement('a');
    link.download = 'Adi-Valentine-Memory.png';
    link.href = canvas.toDataURL();
    link.click();
});

init();