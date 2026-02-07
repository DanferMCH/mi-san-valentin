const btnNo = document.getElementById('btn-no');
const btnSi = document.getElementById('btn-si');
const content = document.getElementById('content');
const message = document.getElementById('message');
const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');

let hearts = [];

// --- LOGICA BOTÓN "NO" ---
function moverBoton() {
    // Calculamos el espacio disponible restando el tamaño del botón
    // El margen de 20px evita que quede pegado al borde absoluto
    const maxX = window.innerWidth - btnNo.offsetWidth - 20;
    const maxY = window.innerHeight - btnNo.offsetHeight - 20;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    btnNo.style.position = "fixed";
    btnNo.style.left = randomX + "px";
    btnNo.style.top = randomY + "px";
}

// Evento para computadoras (Mouse)
btnNo.addEventListener('mouseenter', moverBoton);

// Evento para celulares (Touch)
btnNo.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Evita que el celular intente hacer "click"
    moverBoton();
});

// --- LOGICA BOTÓN "SÍ" ---
btnSi.addEventListener('click', () => {
    content.classList.add('hidden');
    message.classList.remove('hidden');
    startHeartRain();
});

// --- SISTEMA DE LLUVIA DE CORAZONES ---
function startHeartRain() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    for (let i = 0; i < 70; i++) {
        hearts.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            size: Math.random() * 15 + 10,
            speed: Math.random() * 3 + 1.5,
            opacity: Math.random() * 0.8 + 0.2
        });
    }
    animateHearts();
}

function animateHearts() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    hearts.forEach(h => {
        ctx.globalAlpha = h.opacity;
        ctx.font = h.size + "px serif";
        ctx.fillText("❤️", h.x, h.y);
        
        h.y += h.speed;
        
        // Reiniciar corazón cuando sale por abajo
        if (h.y > canvas.height) {
            h.y = -20;
            h.x = Math.random() * canvas.width;
        }
    });
    
    requestAnimationFrame(animateHearts);
}

// Reajustar tamaño del canvas si rotan el celular o cambian ventana
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});