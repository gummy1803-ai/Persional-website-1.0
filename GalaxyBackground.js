// Galaxy星空背景特效
let galaxyContainer = null;
let animationId = null;

function initGalaxy() {
    console.log('initGalaxy called');

    galaxyContainer = document.getElementById('galaxy-bg');
    if (!galaxyContainer) {
        console.error('galaxy-bg container not found');
        return;
    }

    console.log('Creating Galaxy...');

    const canvas = document.createElement('canvas');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    galaxyContainer.appendChild(canvas);

    const ctx = canvas.getContext('2d');

    let mouseX = 0.5;
    let mouseY = 0.5;
    let targetMouseX = 0.5;
    let targetMouseY = 0.5;
    let mouseActive = 0;
    let targetMouseActive = 0;

    document.addEventListener('mousemove', (e) => {
        targetMouseX = e.clientX / window.innerWidth;
        targetMouseY = e.clientY / window.innerHeight;
        targetMouseActive = 1;
    });

    document.addEventListener('mouseleave', () => {
        targetMouseActive = 0;
    });

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener('resize', resize);

    // 创建星星层
    const stars = [];
    const starCount = 300;
    const layers = 4;

    for (let i = 0; i < starCount; i++) {
        const layer = Math.floor(Math.random() * layers);
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 0.5,
            speed: 0.2 + layer * 0.3,
            layer: layer,
            brightness: Math.random(),
            twinkleSpeed: Math.random() * 0.05 + 0.01,
            twinkleOffset: Math.random() * Math.PI * 2,
            hue: Math.random() * 60 + 200 // 蓝色到紫色范围
        });
    }

    let time = 0;

    function randomHash(x, y) {
        return Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
    }

    function animate() {
        // 平滑鼠标跟随
        mouseX += (targetMouseX - mouseX) * 0.05;
        mouseY += (targetMouseY - mouseY) * 0.05;
        mouseActive += (targetMouseActive - mouseActive) * 0.05;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // 绘制银河背景
        const gradient = ctx.createRadialGradient(
            canvas.width * mouseX,
            canvas.height * mouseY,
            0,
            canvas.width * mouseX,
            canvas.height * mouseY,
            Math.max(canvas.width, canvas.height) * 0.8
        );
        gradient.addColorStop(0, 'rgba(100, 80, 180, 0.3)');
        gradient.addColorStop(0.3, 'rgba(60, 40, 120, 0.2)');
        gradient.addColorStop(0.6, 'rgba(30, 20, 60, 0.1)');
        gradient.addColorStop(1, 'rgba(10, 10, 30, 0)');

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // 绘制星星
        stars.forEach((star, index) => {
            const offsetX = (mouseX - 0.5) * 50 * mouseActive * (star.layer + 1);
            const offsetY = (mouseY - 0.5) * 50 * mouseActive * (star.layer + 1);

            let x = star.x + offsetX * star.speed;
            let y = star.y + offsetY * star.speed;

            // 循环星星位置
            if (x < -10) x += canvas.width + 20;
            if (x > canvas.width + 10) x -= canvas.width + 20;
            if (y < -10) y += canvas.height + 20;
            if (y > canvas.height + 10) y -= canvas.height + 20;

            star.x = x;
            star.y = y;

            // 闪烁效果
            const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.5 + 0.5;
            const brightness = star.brightness * (0.5 + twinkle * 0.5);

            // 星星光晕
            const glowGradient = ctx.createRadialGradient(x, y, 0, x, y, star.size * 4);
            glowGradient.addColorStop(0, `hsla(${star.hue}, 80%, 90%, ${brightness * 0.8})`);
            glowGradient.addColorStop(0.3, `hsla(${star.hue}, 70%, 70%, ${brightness * 0.4})`);
            glowGradient.addColorStop(1, `hsla(${star.hue}, 60%, 50%, 0)`);

            ctx.fillStyle = glowGradient;
            ctx.beginPath();
            ctx.arc(x, y, star.size * 4, 0, Math.PI * 2);
            ctx.fill();

            // 星星核心
            ctx.fillStyle = `hsla(${star.hue}, 50%, 95%, ${brightness})`;
            ctx.beginPath();
            ctx.arc(x, y, star.size, 0, Math.PI * 2);
            ctx.fill();

            // 大星星的十字光芒
            if (star.size > 1.5 && brightness > 0.7) {
                ctx.strokeStyle = `hsla(${star.hue}, 60%, 80%, ${brightness * 0.5})`;
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(x - star.size * 3, y);
                ctx.lineTo(x + star.size * 3, y);
                ctx.moveTo(x, y - star.size * 3);
                ctx.lineTo(x, y + star.size * 3);
                ctx.stroke();
            }
        });

        time += 1;
        animationId = requestAnimationFrame(animate);
    }

    animate();
    console.log('Galaxy created successfully');
}

// 初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGalaxy);
} else {
    initGalaxy();
}
