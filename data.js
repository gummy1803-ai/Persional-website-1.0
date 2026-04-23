// 简历数据 - 在这里修改你的个人信息
const defaultResumeData = {
    // 基本信息
    profile: {
        name: "许家铭",
        title: "电气工程及其自动化专业学生",
        email: "15860322726@163.com",
        phone: "15860322726",
        birthday: "2007年4月",
        location: "武夷学院",
        avatar: "证件照.png"
    },

    // 个人简介
    summary: "武夷学院机电工程学院电气工程及其自动化专业学生，现任科创协会AI部负责人，擅长AI工具应用和新媒体运营。",

    // 关于我
    about: {
        selfEvaluation: "1. 本人目标意识强烈，行事沉稳干练，具备极强的责任心与执行力，擅长统筹规划多项事务、合理分配时间与资源，面对复杂任务能快速梳理逻辑、拆解目标并高效落地，在校园工作与实践项目中积累了扎实的组织管理与问题处理经验，做事严谨细致、注重结果闭环。 2. 性格开朗热忱，沟通协调能力突出，同理心强且善于倾听，能够敏锐捕捉他人需求与团队氛围变化，擅长凝聚团队共识、调动成员积极性，妥善协调多方关系、化解协作矛盾，在集体中具备天然的号召力与亲和力，能有效推动团队目标高效达成。 3. 始终保持主动学习、持续精进的进取心态，思维灵活开阔，乐于接受新挑战、适应新环境，面对困难不推诿、不退缩，具备较强的抗压能力与复盘意识；兼具务实落地能力与创新思考视角，能够快速适配不同岗位需求，持续为团队创造正向价值。",
        mbti: "ENFJ",
        zodiac: "白羊座"
    },

    // 校园经历
    campusExperiences: [
        {
            id: 1,
            title: "武夷学院科创协会",
            period: "2026年1月 - 至今",
            description: "担任AI部负责人，独立运用AI工具完成协会新年宣传视频剪辑，完成视频1条，从交付到成片仅用5h。独立使用Trae、Gemini和GitHub仓库制作协会干部评分考核系统，利用Trae实现6000+代码，覆盖5个考核维度，将考核周期从月度缩短至周度，覆盖92位干部成员。100%自动计算评分规则，自动生成报表和雷达图。",
            image: ""
        },
        {
            id: 2,
            title: "晋江市星源志愿联合社",
            period: "2025年9月 - 至今",
            description: "积极参与各类志愿服务活动：在图书馆负责图书整理、读者引导与秩序维护，累计图书整理达1000次，图书整理正确率达到95%以上，帮助人次达到200+；于金井黄金沙滩开展环保清洁、文明劝导工作，帮助人次达到100+；在机场协助旅客引导、信息咨询与行李协助，累计帮助人次达到800+。总计服务时间长达90h。",
            image: ""
        }
    ],

    // 竞赛经历
    competitionExperiences: [],

    // 实习经历
    internshipExperiences: [
        {
            id: 1,
            company: "新媒体运营",
            position: "博主",
            period: "2026年1月 - 至今",
            description: "耗时1个月在CSDN网站上独立运营个人技术博客，自主完成选题、写作、排版、推广全流程。通过校园社群、技术平台多渠道分发，累计发布原创技术文章10篇，总阅读量8000+，账号排名从143148名提升至68534名。在抖音上打造校园IP，网名'阿班在飞行'。自主完成选题、文案、拍摄、剪辑全过程。累计发布原创文章10+篇，视频最高播放量达到15000+，并获赞100+。",
            image: ""
        },
        {
            id: 2,
            company: "美团AI Nocode学习社",
            position: "校园大使&福建省主管",
            period: "2026年3月 - 至今",
            description: "在校内宣传AI Nocode网站，搭建'2026-美团AI学习社-武夷学院'社群，五天时间内到达L0，两周时间内达到L1，社群招人数200+，注册数130+，创作者数120+。并通过飞书的飞书妙搭Agent每日定时为社群推送AI资讯。在省内招募美团AI Nocode校园大使，通过校园大使裂变+社群吸引，成功吸引人数10+报名参与，成功面试9人。管理并培养10+位校园大使，其中5位成功转正。",
            image: ""
        }
    ],

    // 技能
    skills: [
        {
            id: 1,
            name: "AI应用",
            level: 90,
            description: "熟练使用Trae，Gemini，Nocode等AI工具制作网页、剪辑视频、新媒体创作，完成社团成员考核系统，粒子星球手势器，切水果游戏等AI作品。"
        },
        {
            id: 2,
            name: "销售沟通",
            level: 85,
            description: "掌握客户沟通、产品介绍、基础推广与销售表达能力，并尝试用抖音宣传，每个视频平均700播放量以上。现为四川华予星辰科技有限公司的大学在职员工。"
        },
        {
            id: 3,
            name: "新媒体运营",
            level: 88,
            description: "擅长CSDN博客运营和抖音内容创作，累计发布原创技术文章10篇，总阅读量8000+，视频最高播放量达到15000+。"
        },
        {
            id: 4,
            name: "社群管理",
            level: 85,
            description: "成功搭建和运营'2026-美团AI学习社-武夷学院'社群，五天时间内到达L0，两周时间内达到L1，社群招人数200+。"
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
        school: "武夷学院",
        major: "电气工程及其自动化",
        degree: "本科",
        period: "2025年9月 - 至今"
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
}

