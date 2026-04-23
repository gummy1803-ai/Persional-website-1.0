// 登录页面动画 - 纯JavaScript版本
let loadingScreen;

function initLoginAnimation() {
    // 创建加载屏幕
    loadingScreen = document.createElement('div');
    loadingScreen.id = 'loading-screen';
    loadingScreen.innerHTML = `
        <div class="loading-container">
            <div class="logo">
                <span class="logo-char">你</span>
                <span class="logo-char">好</span>
                <span class="logo-char">，</span>
                <span class="logo-char">很</span>
                <span class="logo-char">高</span>
                <span class="logo-char">兴</span>
                <span class="logo-char">认</span>
                <span class="logo-char">识</span>
                <span class="logo-char">你</span>
            </div>
            <div class="loading-bar">
                <div class="loading-progress"></div>
            </div>
        </div>
    `;
    document.body.appendChild(loadingScreen);

    // 添加样式
    addLoadingStyles();

    // 开始动画
    startLoadingAnimation();
}

function addLoadingStyles() {
    const style = document.createElement('style');
    style.textContent = `
        #loading-screen {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: #0f0f23;
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            transition: opacity 1s ease;
        }

        .loading-container {
            text-align: center;
        }

        .logo {
            font-size: 4rem;
            font-weight: bold;
            margin-bottom: 3rem;
        }

        .logo-char {
            display: inline-block;
            color: #3182ce;
            opacity: 0;
            transform: translateY(50px);
            animation: charFadeIn 0.8s ease forwards;
        }

        .logo-char:nth-child(1) { animation-delay: 0s; }
        .logo-char:nth-child(2) { animation-delay: 0.1s; }
        .logo-char:nth-child(3) { animation-delay: 0.2s; }
        .logo-char:nth-child(4) { animation-delay: 0.3s; }
        .logo-char:nth-child(5) { animation-delay: 0.4s; }
        .logo-char:nth-child(6) { animation-delay: 0.5s; }
        .logo-char:nth-child(7) { animation-delay: 0.6s; }
        .logo-char:nth-child(8) { animation-delay: 0.7s; }
        .logo-char:nth-child(9) { animation-delay: 0.8s; }

        .loading-bar {
            width: 300px;
            height: 6px;
            background-color: #1a1a2e;
            border-radius: 3px;
            overflow: hidden;
        }

        .loading-progress {
            height: 100%;
            width: 0%;
            background-color: #3182ce;
            border-radius: 3px;
            transition: width 0.1s ease;
        }

        @keyframes charFadeIn {
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        #loading-screen.hidden {
            opacity: 0;
            pointer-events: none;
        }
    `;
    document.head.appendChild(style);
}

function startLoadingAnimation() {
    let progress = 0;
    const progressBar = loadingScreen.querySelector('.loading-progress');

    const progressInterval = setInterval(() => {
        progress += Math.random() * 10;
        if (progress > 100) progress = 100;
        progressBar.style.width = progress + '%';

        if (progress === 100) {
            clearInterval(progressInterval);
            setTimeout(() => {
                hideLoadingScreen();
            }, 500);
        }
    }, 100);
}

function hideLoadingScreen() {
    loadingScreen.classList.add('hidden');
    setTimeout(() => {
        if (loadingScreen.parentNode) {
            loadingScreen.parentNode.removeChild(loadingScreen);
        }
    }, 1000);
}

// 页面加载完成后启动动画
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLoginAnimation);
} else {
    initLoginAnimation();
}
