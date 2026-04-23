// 导航栏滚动效果
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 移动端菜单切换
const menuToggle = document.getElementById('menu-toggle');
const navbar = document.getElementById('navbar');

menuToggle.addEventListener('click', function() {
    navbar.classList.toggle('expanded');
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        // 关闭移动端菜单
        navbar.classList.remove('expanded');

        const targetId = this.getAttribute('href');
        if (targetId && targetId !== '#' && targetId.length > 1) {
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// 滚动时的淡入效果
const fadeElements = document.querySelectorAll('section > div.container');

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

fadeElements.forEach(element => {
    observer.observe(element);
});

// 联系表单提交
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取表单数据
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // 简单验证
        if (!name || !email || !message) {
            alert('请填写所有必填字段');
            return;
        }
        
        // 模拟表单提交
        alert('消息已发送！我们会尽快回复您。');
        contactForm.reset();
    });
}

// 技能条动画
const skillProgresses = document.querySelectorAll('.skill-progress');

const skillObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progress = entry.target;
            const width = progress.style.width;
            progress.style.width = '0';
            setTimeout(() => {
                progress.style.width = width;
            }, 100);
        }
    });
}, {
    threshold: 0.5
});

skillProgresses.forEach(progress => {
    skillObserver.observe(progress);
});

// 编辑模式功能
const editModeModal = document.getElementById('edit-mode-modal');
const enterEditModeBtn = document.getElementById('enter-edit-mode');
const cancelEditBtn = document.getElementById('cancel-edit');
const submitEditBtn = document.getElementById('submit-edit');
const editPasswordInput = document.getElementById('edit-password');
const passwordError = document.getElementById('password-error');
const editToolbar = document.getElementById('edit-toolbar');
const saveChangesBtn = document.getElementById('save-changes');
const exitEditBtn = document.getElementById('exit-edit');

// 密码
const EDIT_PASSWORD = '123456';

// 进入编辑模式按钮点击事件
enterEditModeBtn.addEventListener('click', function() {
    editModeModal.classList.add('active');
});

// 取消编辑按钮点击事件
cancelEditBtn.addEventListener('click', function() {
    editModeModal.classList.remove('active');
    editPasswordInput.value = '';
    passwordError.classList.remove('active');
});

// 提交密码按钮点击事件
submitEditBtn.addEventListener('click', function() {
    const password = editPasswordInput.value;
    if (password === EDIT_PASSWORD) {
        editModeModal.classList.remove('active');
        editToolbar.classList.add('active');
        navbar.style.top = '40px'; // 调整导航栏位置
        enableEditMode();
    } else {
        passwordError.textContent = '密码错误，请重新输入';
        passwordError.classList.add('active');
    }
});

// 退出编辑模式按钮点击事件
exitEditBtn.addEventListener('click', function() {
    editToolbar.classList.remove('active');
    navbar.style.top = '0'; // 恢复导航栏位置
    disableEditMode();
});

// 保存更改按钮点击事件
saveChangesBtn.addEventListener('click', function() {
    saveChanges();
    alert('更改已保存！');
});

// 使元素可编辑
function enableEditMode() {
    const editableElements = document.querySelectorAll('h1, h2, h3, h4, p, li, .skill-name, .tech-tag, .detail-item .value, .profile-meta span, .about-card p');
    
    editableElements.forEach(element => {
        element.classList.add('editable');
        element.contentEditable = true;
        
        element.addEventListener('click', function() {
            this.classList.add('active');
        });
        
        element.addEventListener('blur', function() {
            this.classList.remove('active');
        });
    });
}

// 禁用编辑模式
function disableEditMode() {
    const editableElements = document.querySelectorAll('.editable');
    
    editableElements.forEach(element => {
        element.classList.remove('editable', 'active');
        element.contentEditable = false;
    });
}

// 保存更改
function saveChanges() {
    const savedData = {};

    // 保存首页基本信息
    const profileName = document.querySelector('.profile-info h1');
    const profileTitle = document.querySelector('.profile-info h2');
    const profileSummary = document.querySelector('.profile-info > p');
    const profileMetas = document.querySelectorAll('.profile-meta span');

    if (profileName) savedData.name = profileName.textContent;
    if (profileTitle) savedData.title = profileTitle.textContent;
    if (profileSummary) savedData.summary = profileSummary.textContent;

    // 保存联系信息
    savedData.contact = {};
    profileMetas.forEach((meta, index) => {
        const icon = meta.querySelector('i');
        const text = meta.textContent.replace(icon ? meta.querySelector('i').outerHTML : '', '').trim();
        if (index === 0) savedData.contact.email = text;
        if (index === 1) savedData.contact.phone = text;
        if (index === 2) savedData.contact.birthday = text;
        if (index === 3) savedData.contact.identity = text;
        if (index === 4) savedData.contact.location = text;
    });

    // 保存头像
    const profileImg = document.getElementById('profile-image');
    if (profileImg && profileImg.src) {
        savedData.avatar = profileImg.src;
    }

    // 保存关于我
    const aboutCards = document.querySelectorAll('.about-card p');
    if (aboutCards[0]) savedData.selfEvaluation = aboutCards[0].textContent;
    if (aboutCards[1]) savedData.mbti = aboutCards[1].textContent;
    if (aboutCards[2]) savedData.zodiac = aboutCards[2].textContent;

    // 保存到localStorage
    localStorage.setItem('resumeData', JSON.stringify(savedData));

    // 同时更新data.js文件
    updateDataFile(savedData);

    console.log('数据已保存:', savedData);
    return savedData;
}

// 更新data.js文件
function updateDataFile(data) {
    // 构建新的data.js内容
    const newDataContent = `// 简历数据 - 在这里修改你的个人信息
const defaultResumeData = {
    // 基本信息
    profile: {
        name: "${data.name || '张明'}",
        title: "${data.title || '前端开发工程师'}",
        email: "${data.contact?.email || 'zhangming@example.com'}",
        phone: "${data.contact?.phone || '138****1234'}",
        birthday: "${data.contact?.birthday || '1995年6月15日'}",
        location: "${data.contact?.location || '上海市浦东新区'}",
        avatar: "${data.avatar || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20headshot%20of%20a%20tech%20professional%2C%20clean%20background%2C%20neutral%20expression&image_size=square'}"
    },

    // 个人简介
    summary: "${data.summary || '专注于现代Web技术，拥有5年前端开发经验，擅长React、Vue等前端框架，热爱构建用户友好的界面和体验。'}",

    // 关于我
    about: {
        selfEvaluation: "${data.selfEvaluation || '我是一名充满激情的前端开发工程师，致力于创建美观、高效的Web应用。我拥有扎实的前端技术基础，包括HTML、CSS、JavaScript以及现代前端框架如React和Vue。'}",
        mbti: "${data.mbti || 'ENFJ'}",
        zodiac: "${data.zodiac || '双子座'}"
    },

    // 校园经历
    campusExperiences: [
        {
            id: 1,
            title: "计算机协会副会长",
            period: "2014年9月 - 2017年6月",
            description: "组织技术分享会，带领社团成员完成多个校园网站项目。",
            image: ""
        }
    ],

    // 竞赛经历
    competitionExperiences: [
        {
            id: 1,
            title: "全国大学生程序设计竞赛",
            period: "2018年",
            description: "获得省级二等奖",
            image: ""
        }
    ],

    // 实习经历
    internshipExperiences: [
        {
            id: 1,
            company: "某互联网公司",
            position: "前端开发实习生",
            period: "2019年6月 - 2019年9月",
            description: "参与公司官网和后台管理系统的开发。",
            image: ""
        }
    ],

    // 技能
    skills: [
        {
            id: 1,
            name: "HTML/CSS",
            level: 95,
            description: "精通响应式布局、CSS3动画、Flexbox、Grid等"
        },
        {
            id: 2,
            name: "JavaScript",
            level: 90,
            description: "熟悉ES6+、TypeScript、函数式编程"
        },
        {
            id: 3,
            name: "React",
            level: 88,
            description: "熟练使用React生态，包括Redux、Next.js"
        },
        {
            id: 4,
            name: "Vue",
            level: 85,
            description: "掌握Vue2/Vue3、Vuex、Pinia"
        }
    ],

    // 作品集
    projects: [
        {
            id: 1,
            title: "电商网站",
            type: "link",
            content: "https://example.com/shop",
            description: "使用React开发的全栈电商平台"
        },
        {
            id: 2,
            title: "后台管理系统",
            type: "image",
            content: "",
            description: "Vue3 + Element Plus 管理系统"
        }
    ],

    // 教育背景
    education: {
        school: "XX大学",
        major: "计算机科学与技术",
        degree: "本科",
        period: "2014年9月 - 2018年6月"
    }
};

// 从localStorage加载数据
let resumeData = defaultResumeData;
if (typeof localStorage !== 'undefined') {
    const savedData = localStorage.getItem('resumeData');
    if (savedData) {
        try {
            const parsedData = JSON.parse(savedData);
            // 合并默认数据和保存的数据
            resumeData = {
                ...defaultResumeData,
                ...parsedData
            };
        } catch (e) {
            console.error('加载保存数据失败:', e);
        }
    }
}

// 导出数据
if (typeof module !== 'undefined' && module.exports) {
    module.exports = resumeData;
}`;

    // 这里在浏览器环境中无法直接写入文件
    // 但我们可以提示用户手动更新data.js
    console.log('请手动更新data.js文件，内容如下:');
    console.log(newDataContent);
    alert('数据已保存到本地存储\n请将以下内容复制到data.js文件中，以确保上传到GitHub后数据不丢失:\n\n' + newDataContent);
}

// 加载保存的数据
function loadSavedData() {
    const savedData = localStorage.getItem('resumeData');
    if (!savedData) return null;

    const data = JSON.parse(savedData);

    // 恢复首页基本信息
    if (data.name) {
        const el = document.querySelector('.profile-info h1');
        if (el) el.textContent = data.name;
    }
    if (data.title) {
        const el = document.querySelector('.profile-info h2');
        if (el) el.textContent = data.title;
    }
    if (data.summary) {
        const el = document.querySelector('.profile-info > p');
        if (el) el.textContent = data.summary;
    }

    // 恢复联系信息
    if (data.contact) {
        const profileMetas = document.querySelectorAll('.profile-meta span');
        if (data.contact.email && profileMetas[0]) {
            profileMetas[0].innerHTML = `<i class="fas fa-envelope"></i> ${data.contact.email}`;
        }
        if (data.contact.phone && profileMetas[1]) {
            profileMetas[1].innerHTML = `<i class="fas fa-phone"></i> ${data.contact.phone}`;
        }
        if (data.contact.birthday && profileMetas[2]) {
            profileMetas[2].innerHTML = `<i class="fas fa-birthday-cake"></i> ${data.contact.birthday}`;
        }
        if (data.contact.identity && profileMetas[3]) {
            profileMetas[3].innerHTML = `<i class="fas fa-id-card"></i> ${data.contact.identity}`;
        }
        if (data.contact.location && profileMetas[4]) {
            profileMetas[4].innerHTML = `<i class="fas fa-map-marker-alt"></i> ${data.contact.location}`;
        }
    }

    // 恢复头像
    if (data.avatar) {
        const el = document.getElementById('profile-image');
        if (el) el.src = data.avatar;
    }

    // 恢复关于我
    const aboutCards = document.querySelectorAll('.about-card p');
    if (data.selfEvaluation && aboutCards[0]) {
        aboutCards[0].textContent = data.selfEvaluation;
    }
    if (data.mbti && aboutCards[1]) {
        aboutCards[1].textContent = data.mbti;
    }
    if (data.zodiac && aboutCards[2]) {
        aboutCards[2].textContent = data.zodiac;
    }

    console.log('数据已加载:', data);
    return data;
}

// 页面加载时恢复数据
document.addEventListener('DOMContentLoaded', function() {
    loadSavedData();
});

// 点击模态框外部关闭模态框
editModeModal.addEventListener('click', function(e) {
    if (e.target === editModeModal) {
        editModeModal.classList.remove('active');
        editPasswordInput.value = '';
        passwordError.classList.remove('active');
    }
});

// 头像上传功能
const imageUpload = document.getElementById('image-upload');
const profileImage = document.getElementById('profile-image');

imageUpload.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            profileImage.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
});

// 二维码上传功能
const qrCodeMappings = {
    'wechat-upload': 'wechat-qr',
    'qq-upload': 'qq-qr',
    'douyin-upload': 'douyin-qr',
    'xiaohongshu-upload': 'xiaohongshu-qr'
};

Object.keys(qrCodeMappings).forEach(uploadId => {
    const uploadInput = document.getElementById(uploadId);
    const qrImage = document.getElementById(qrCodeMappings[uploadId]);

    if (uploadInput && qrImage) {
        uploadInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    qrImage.src = e.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
    }
});

// 添加经历
function addExperience(type) {
    const container = document.getElementById(`${type}-experiences`);
    const newItem = document.createElement('div');
    newItem.className = 'experience-item editable-content';
    newItem.setAttribute('data-type', type);

    const icons = {
        campus: 'fa-graduation-cap',
        competition: 'fa-trophy',
        internship: 'fa-briefcase'
    };

    const titles = {
        campus: '校园经历',
        competition: '竞赛经历',
        internship: '实习经历'
    };

    newItem.innerHTML = `
        <div class="experience-image">
            <img src="" alt="${titles[type]}图片">
            <div class="image-upload-overlay" onclick="uploadExperienceImage(this)">
                <i class="fas fa-camera"></i>
                <span>上传图片</span>
            </div>
        </div>
        <div class="experience-details">
            <h4 contenteditable="true">新${titles[type]}</h4>
            <p class="experience-org" contenteditable="true">组织/机构名称</p>
            <p class="experience-desc" contenteditable="true">请填写详细描述...</p>
            <p class="experience-period" contenteditable="true">时间</p>
        </div>
        <button class="delete-experience-btn" onclick="deleteExperience(this)" title="删除">
            <i class="fas fa-trash"></i>
        </button>
    `;

    container.appendChild(newItem);
    newItem.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // 在编辑模式下自动启用新元素的可编辑性
    if (editToolbar.classList.contains('active')) {
        enableElementEdit(newItem);
    }
}

// 删除经历
function deleteExperience(button) {
    const item = button.closest('.experience-item');
    item.style.transform = 'translateX(100%)';
    item.style.opacity = '0';
    setTimeout(() => {
        item.remove();
    }, 300);
}

// 上传经历图片
function uploadExperienceImage(overlay) {
    const imageContainer = overlay.closest('.experience-image');
    const img = imageContainer.querySelector('img');
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';

    fileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

    fileInput.click();
}

// 启用单个元素的编辑功能
function enableElementEdit(element) {
    const editableElements = element.querySelectorAll('h4, p');
    editableElements.forEach(el => {
        el.classList.add('editable');
        el.contentEditable = true;

        el.addEventListener('click', function() {
            this.classList.add('active');
        });

        el.addEventListener('blur', function() {
            this.classList.remove('active');
        });
    });
}

// 添加技能
function addSkill(type) {
    const container = document.getElementById(`${type}-skills`);
    const newItem = document.createElement('div');
    newItem.className = 'skill-card editable-content';
    newItem.setAttribute('data-type', type);

    const icons = {
        tech: 'fa-code',
        soft: 'fa-users',
        language: 'fa-language'
    };

    const titles = {
        tech: '新技能',
        soft: '新软技能',
        language: '新语言'
    };

    newItem.innerHTML = `
        <div class="skill-icon">
            <i class="fas ${icons[type]}"></i>
        </div>
        <div class="skill-info">
            <h4 contenteditable="true">${titles[type]}</h4>
            <p contenteditable="true">请填写技能描述...</p>
        </div>
        <button class="delete-skill-btn" onclick="deleteSkill(this)" title="删除">
            <i class="fas fa-trash"></i>
        </button>
    `;

    container.appendChild(newItem);
    newItem.scrollIntoView({ behavior: 'smooth', block: 'center' });

    if (editToolbar.classList.contains('active')) {
        enableElementEdit(newItem);
    }
}

// 删除技能
function deleteSkill(button) {
    const item = button.closest('.skill-card');
    item.style.transform = 'scale(0.8)';
    item.style.opacity = '0';
    setTimeout(() => {
        item.remove();
    }, 300);
}

// 显示添加作品选项
function showAddProjectOptions() {
    const options = document.getElementById('addProjectOptions');
    options.classList.toggle('show');
}

// 添加作品
function addProject(type) {
    const container = document.getElementById('projects-list');
    const newItem = document.createElement('div');
    newItem.className = 'project-card editable-content';
    newItem.setAttribute('data-type', type);

    let mediaHTML = '';
    let infoHTML = '';

    if (type === 'image') {
        mediaHTML = `
            <div class="project-media">
                <img class="project-image" src="" alt="项目图片">
                <div class="image-upload-overlay" onclick="uploadProjectImage(this)">
                    <i class="fas fa-camera"></i>
                    <span>上传图片</span>
                </div>
                <div class="project-type-badge">
                    <i class="fas fa-image"></i>
                </div>
            </div>
        `;
        infoHTML = `
            <h3 contenteditable="true">新图片作品</h3>
            <p contenteditable="true">请输入作品描述...</p>
            <div class="project-tech">
                <span class="tech-tag">标签1</span>
            </div>
        `;
    } else if (type === 'link') {
        mediaHTML = `
            <div class="project-media project-link-preview">
                <i class="fas fa-link"></i>
                <input type="url" class="project-link-input" placeholder="输入链接地址" value="">
                <div class="project-type-badge">
                    <i class="fas fa-link"></i>
                </div>
            </div>
        `;
        infoHTML = `
            <h3 contenteditable="true">新链接作品</h3>
            <p contenteditable="true">请输入作品描述...</p>
            <div class="project-tech">
                <span class="tech-tag">标签1</span>
            </div>
            <a href="#" class="project-link-btn" target="_blank">
                <i class="fas fa-external-link-alt"></i> 访问链接
            </a>
        `;
    } else if (type === 'ppt') {
        mediaHTML = `
            <div class="project-media project-ppt-preview">
                <i class="fas fa-file-powerpoint"></i>
                <span class="ppt-label">PPT</span>
                <div class="project-type-badge">
                    <i class="fas fa-file-powerpoint"></i>
                </div>
            </div>
        `;
        infoHTML = `
            <h3 contenteditable="true">新PPT作品</h3>
            <p contenteditable="true">请输入作品描述...</p>
            <div class="project-tech">
                <span class="tech-tag">标签1</span>
            </div>
            <button class="project-ppt-btn" onclick="uploadPPT(this)">
                <i class="fas fa-upload"></i> 上传PPT
            </button>
        `;
    }

    newItem.innerHTML = `
        ${mediaHTML}
        <div class="project-info">
            ${infoHTML}
        </div>
        <button class="delete-project-btn" onclick="deleteProject(this)" title="删除">
            <i class="fas fa-trash"></i>
        </button>
    `;

    container.appendChild(newItem);
    newItem.scrollIntoView({ behavior: 'smooth', block: 'center' });

    document.getElementById('addProjectOptions').classList.remove('show');

    if (editToolbar.classList.contains('active')) {
        enableElementEdit(newItem);
    }
}

// 删除作品
function deleteProject(button) {
    const item = button.closest('.project-card');
    item.style.transform = 'scale(0.8)';
    item.style.opacity = '0';
    setTimeout(() => {
        item.remove();
    }, 300);
}

// 上传项目图片
function uploadProjectImage(overlay) {
    const imageContainer = overlay.closest('.project-media');
    const img = imageContainer.querySelector('.project-image');
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';

    fileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

    fileInput.click();
}

// 上传PPT
function uploadPPT(button) {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.ppt,.pptx,.pdf';

    fileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            alert('已选择文件: ' + file.name + '\n实际项目中这里会上传到服务器');
        }
    });

    fileInput.click();
}

