const canvas = document.getElementById('swarmCanvas');
const ctx = canvas.getContext('2d');
const intelFeed = document.getElementById('intelFeed');
const unitStats = document.getElementById('unitStats');
const clockEl = document.getElementById('clock');

// State
let units = [];
const labels = ["ALPHA", "BRAVO", "CHARLIE", "DELTA", "ECHO"];

function initUnits() {
    for (let i = 0; i < 8; i++) {
        units.push({
            id: `U-${Math.random().toString(36).substr(2, 4).toUpperCase()}`,
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            battery: 80 + Math.random() * 20,
            status: 'ACTIVE'
        });
    }
}

function updateClock() {
    const now = new Date();
    clockEl.textContent = `${now.toISOString().substr(11, 8)} UTC`;
}

function resize() {
    const rect = canvas.parentNode.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw Grid
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 1;
    for(let i=0; i<canvas.width; i+=40) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, canvas.height); ctx.stroke();
    }
    for(let i=0; i<canvas.height; i+=40) {
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(canvas.width, i); ctx.stroke();
    }

    units.forEach(u => {
        // Move
        u.x += (Math.random() - 0.5) * 2;
        u.y += (Math.random() - 0.5) * 2;
        u.battery -= 0.01;

        // Draw
        ctx.fillStyle = '#00ff41';
        ctx.beginPath();
        ctx.arc(u.x, u.y, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#00ff41';
        ctx.beginPath();
        ctx.arc(u.x, u.y, 10, 0, Math.PI * 2);
        ctx.stroke();

        ctx.font = '8px JetBrains Mono';
        ctx.fillText(u.id, u.x + 15, u.y + 5);
    });

    updateStats();
    requestAnimationFrame(draw);
}

function updateStats() {
    unitStats.innerHTML = units.slice(0, 5).map(u => `
        <div class="stat-item">
            <span>${u.id}</span>
            <span>${u.battery.toFixed(1)}%</span>
            <span>${u.status}</span>
        </div>
    `).join('');
}

function addIntel(msg) {
    const item = document.createElement('div');
    item.className = 'feed-item';
    item.textContent = `[${new Date().toLocaleTimeString()}] ${msg}`;
    intelFeed.prepend(item);
}

// Target detection simulation
setInterval(() => {
    if (Math.random() > 0.9) {
        const targets = ["RADAR", "CONVOY", "UAV"];
        addIntel(`TARGET ACQUIRED: ${targets[Math.floor(Math.random() * targets.length)]}`);
    }
}, 3000);

window.addEventListener('resize', resize);
resize();
initUnits();
draw();
setInterval(updateClock, 1000);
