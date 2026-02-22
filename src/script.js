const mCanvas = document.getElementById('matrix-canvas');
const mCtx = mCanvas.getContext('2d');
let cols, drops;

// Налаштування матриці
function init() {
    mCanvas.width = mCanvas.offsetWidth;
    mCanvas.height = mCanvas.offsetHeight;
    cols = Math.floor(mCanvas.width / 18);
    drops = Array(cols).fill(1);
}

function drawMatrix() {
    mCtx.fillStyle = "rgba(0, 0, 0, 0.1)";
    mCtx.fillRect(0, 0, mCanvas.width, mCanvas.height);
    mCtx.fillStyle = "#00FF41";
    mCtx.font = "15px monospace";
    drops.forEach((y, i) => {
        const text = String.fromCharCode(0x30A0 + Math.random() * 96);
        mCtx.fillText(text, i * 18, y * 18);
        if (y * 18 > mCanvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    });
}

// Нескінченний лог
const actions = ["DECRYPTING", "FETCHING", "UPDATING", "WIPING", "ROUTING", "SCANNING"];
const targets = ["NODE_01", "FIREWALL", "DB_ROOT", "PROXY_80", "LOCAL_SSH"];

function updateLogs() {
    const container = document.getElementById('log-container');
    const div = document.createElement('div');
    div.className = 'log-entry';

    const time = new Date().toLocaleTimeString();
    const act = actions[Math.floor(Math.random()*actions.length)];
    const trg = targets[Math.floor(Math.random()*targets.length)];
    const hex = "0x" + Math.random().toString(16).slice(2, 10).toUpperCase();

    if (Math.random() > 0.92) {
        div.className += ' red';
        div.innerText = `[${time}] !! ALERT: UNAUTHORIZED_ACCESS_AT_${hex} !!`;
    } else {
        div.innerText = `[${time}] ${act}_${trg}_STREAM ... ${hex} [OK]`;
    }

    container.prepend(div);
    if (container.childNodes.length > 50) container.lastChild.remove();
}

// Графіки та хвиля
function setupGraphs() {
    ['bars1', 'bars2', 'bars3'].forEach(id => {
        const el = document.getElementById(id);
        for(let i=0; i<15; i++) {
            let b = document.createElement('div');
            b.className = 'bar';
            el.appendChild(b);
        }
    });
}

function animGraphs() {
    document.querySelectorAll('.bar').forEach(b => {
        b.style.height = Math.floor(Math.random()*80 + 5) + '%';
    });
}

const wCanvas = document.getElementById('wave-canvas');
const wCtx = wCanvas.getContext('2d');
let off = 0;

function drawWave() {
    wCanvas.width = wCanvas.offsetWidth;
    wCanvas.height = wCanvas.offsetHeight;
    wCtx.clearRect(0, 0, wCanvas.width, wCanvas.height);
    wCtx.strokeStyle = "#00FF41";
    wCtx.lineWidth = 2;
    wCtx.beginPath();
    for(let x=0; x<wCanvas.width; x++) {
        let y = wCanvas.height/2 + Math.sin(x*0.07 + off) * 20 + Math.random()*5;
        x === 0 ? wCtx.moveTo(x, y) : wCtx.lineTo(x, y);
    }
    wCtx.stroke();
    off += 0.2;
}

window.addEventListener('resize', init);
init(); setupGraphs();
setInterval(drawMatrix, 50);
setInterval(updateLogs, 250);
setInterval(animGraphs, 150);
setInterval(drawWave, 40);