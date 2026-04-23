// Light Rays特效 - 跟随鼠标的炫光效果
let raysContainer = null;
let animationId = null;
let raysRenderer = null;

function initLightRays() {
    console.log('initLightRays called');

    raysContainer = document.getElementById('light-rays-bg');
    if (!raysContainer) {
        console.error('light-rays-bg container not found');
        return;
    }

    console.log('Creating Light Rays...');

    // 创建canvas
    const canvas = document.createElement('canvas');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.pointerEvents = 'none';
    raysContainer.appendChild(canvas);

    const ctx = canvas.getContext('2d');

    let mouseX = window.innerWidth / 2;
    let mouseY = 0;
    let targetMouseX = mouseX;
    let targetMouseY = mouseY;

    // 鼠标跟随
    document.addEventListener('mousemove', (e) => {
        targetMouseX = e.clientX;
        targetMouseY = e.clientY;
    });

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener('resize', resize);

    let time = 0;

    function animate() {
        // 平滑跟随鼠标
        mouseX += (targetMouseX - mouseX) * 0.08;
        mouseY += (targetMouseY - mouseY) * 0.08;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // 鼠标周围的大范围发光效果
        const glowGradient = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 400);
        glowGradient.addColorStop(0, 'rgba(135, 206, 250, 0.4)');
        glowGradient.addColorStop(0.3, 'rgba(100, 180, 255, 0.2)');
        glowGradient.addColorStop(0.6, 'rgba(100, 180, 255, 0.1)');
        glowGradient.addColorStop(1, 'rgba(100, 180, 255, 0)');

        ctx.fillStyle = glowGradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // 中层光晕
        const midGlow = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 150);
        midGlow.addColorStop(0, 'rgba(135, 206, 250, 0.5)');
        midGlow.addColorStop(0.5, 'rgba(180, 220, 255, 0.2)');
        midGlow.addColorStop(1, 'rgba(180, 220, 255, 0)');

        ctx.fillStyle = midGlow;
        ctx.beginPath();
        ctx.arc(mouseX, mouseY, 150, 0, Math.PI * 2);
        ctx.fill();

        // 中心亮点
        const coreGradient = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 50);
        coreGradient.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
        coreGradient.addColorStop(0.3, 'rgba(200, 240, 255, 0.6)');
        coreGradient.addColorStop(1, 'rgba(135, 206, 250, 0)');

        ctx.fillStyle = coreGradient;
        ctx.beginPath();
        ctx.arc(mouseX, mouseY, 50, 0, Math.PI * 2);
        ctx.fill();

        time += 0.02;
        animationId = requestAnimationFrame(animate);
    }

    animate();
    console.log('Light Rays created successfully');
}

// 初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLightRays);
} else {
    initLightRays();
}
