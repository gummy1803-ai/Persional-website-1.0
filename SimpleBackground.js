// 简单的3D背景效果 - 不需要复杂的库

let scene, camera, renderer;

function initSimpleBackground() {
    console.log('initSimpleBackground called');
    const container = document.getElementById('hyperspeed-bg');

    if (!container) {
        console.error('hyperspeed-bg container not found');
        return;
    }

    console.log('Creating simple background...');

    // 创建场景
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f0f23);

    // 创建相机
    const width = window.innerWidth;
    const height = window.innerHeight;
    camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 5;

    // 创建渲染器
    renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // 添加简单的道路效果
    const roadGeometry = new THREE.PlaneGeometry(20, 1000);
    const roadMaterial = new THREE.MeshBasicMaterial({
        color: 0x151525,
        side: THREE.DoubleSide
    });
    const road = new THREE.Mesh(roadGeometry, roadMaterial);
    road.rotation.x = -Math.PI / 2;
    road.position.z = -400;
    scene.add(road);

    // 添加线
    const lineGeometry = new THREE.PlaneGeometry(0.1, 1000);
    const lineMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });

    for (let i = 0; i < 3; i++) {
        const line = new THREE.Mesh(lineGeometry, lineMaterial);
        line.rotation.x = -Math.PI / 2;
        line.position.x = -5 + i * 5;
        line.position.z = -400;
        scene.add(line);
    }

    // 添加一些点来模拟车灯
    const particlesGeometry = new THREE.BufferGeometry();
    const particleCount = 200;
    const positions = [];

    for (let i = 0; i < particleCount; i++) {
        positions.push(
            (Math.random() - 0.5) * 20,
            0,
            -Math.random() * 800
        );
    }

    particlesGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        color: 0x3182ce,
        size: 0.5
    });

    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // 动画循环
    function animate() {
        requestAnimationFrame(animate);

        const positions = particles.geometry.attributes.position.array;
        for (let i = 0; i < positions.length; i += 3) {
            positions[i + 2] += 2;
            if (positions[i + 2] > 10) {
                positions[i + 2] = -800;
            }
        }
        particles.geometry.attributes.position.needsUpdate = true;

        renderer.render(scene, camera);
    }

    animate();

    // 窗口大小变化
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    console.log('Simple background created successfully');
}

// 初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSimpleBackground);
} else {
    initSimpleBackground();
}
