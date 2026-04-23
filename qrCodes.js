// 二维码图片链接
const qrCodes = {
    wechat: "17089d913d0abcbb6a4a6309a06a4025.jpg",
    qq: "QQ.jpg",
    douyin: "抖音.jpg",
    xiaohongshu: "小红书.jpg"
};

// 更新二维码图片
function updateQRCodes() {
    document.getElementById('wechat-qr').src = qrCodes.wechat;
    document.getElementById('qq-qr').src = qrCodes.qq;
    document.getElementById('douyin-qr').src = qrCodes.douyin;
    document.getElementById('xiaohongshu-qr').src = qrCodes.xiaohongshu;
}

// 页面加载时更新二维码
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateQRCodes);
} else {
    updateQRCodes();
}