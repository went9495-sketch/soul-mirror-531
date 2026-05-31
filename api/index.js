require('dotenv').config();
const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const auth = require('../vercel-gemini-auth');

const app = express();

// ============================================================
// CORS：生产环境建议用环境变量收紧到自己的域名
// ============================================================
const ALLOWED_ORIGINS = process.env.ALLOWED_ORIGINS
    ? process.env.ALLOWED_ORIGINS.split(',')
    : '*';

app.use(cors({
    origin: ALLOWED_ORIGINS,
    methods: ['POST', 'GET', 'OPTIONS'],
    allowedHeaders: ['Content-Type']
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.static(__dirname + '/..'));

// ============================================================
// 请求限流：防止API滥用
// ============================================================
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15分钟
    max: 10, // 最多10次请求
    message: { success: false, error: '请求过于频繁，请稍后再试' },
    standardHeaders: true,
    legacyHeaders: false
});

// ============================================================
// 称号库：前世之境（10个精选）
// ============================================================
const PAST_LIFE_IDENTITIES = [
    { title: "唐朝乐伶·云袖", era: "盛唐·公元742年", rarity: 4, keywords: ["艺术敏感", "隐忍克制", "命运感知"] },
    { title: "宋代书生·墨痕", era: "北宋·公元1050年", rarity: 3, keywords: ["才华横溢", "清高孤傲", "怀才不遇"] },
    { title: "明朝锦衣卫·影刃", era: "明中期·公元1520年", rarity: 5, keywords: ["忠诚如铁", "冷酷果决", "守护秘密"] },
    { title: "清末镖师·铁臂", era: "晚清·公元1890年", rarity: 3, keywords: ["义薄云天", "四海为家", "一诺千金"] },
    { title: "民国戏子·红颜", era: "民国·公元1935年", rarity: 4, keywords: ["风华绝代", "悲情命运", "乱世浮萍"] },
    { title: "汉朝游侠·剑心", era: "西汉·公元前100年", rarity: 4, keywords: ["侠肝义胆", "孤独求败", "快意恩仇"] },
    { title: "唐朝道士·玄机", era: "中唐·公元800年", rarity: 5, keywords: ["修行悟道", "超脱世俗", "窥见天机"] },
    { title: "宋代商贾·富通", era: "南宋·公元1200年", rarity: 2, keywords: ["精明务实", "家族为重", "商道智慧"] },
    { title: "明朝织女·锦绣", era: "明初·公元1400年", rarity: 2, keywords: ["勤劳朴实", "温柔坚韧", "守候等待"] },
    { title: "清朝格格·兰心", era: "清中期·公元1750年", rarity: 4, keywords: ["高贵优雅", "压抑克制", "宿命枷锁"] }
];

// ============================================================
// 称号库：平行之境（10个精选）
// ============================================================
const PARALLEL_IDENTITIES = [
    { title: "数据游侠", universe: "Universe-7429-β", rarity: 5, keywords: ["信息掌控", "独行正义", "道德灰度"] },
    { title: "星际拾荒者", universe: "Universe-3301-α", rarity: 3, keywords: ["冒险精神", "生存本能", "自由至上"] },
    { title: "记忆编织师", universe: "Universe-8888-γ", rarity: 5, keywords: ["创造温柔", "守护记忆", "情感共鸣"] },
    { title: "时间修复工", universe: "Universe-0001-ω", rarity: 5, keywords: ["孤独使命", "责任重担", "时间循环"] },
    { title: "生物黑客", universe: "Universe-5566-δ", rarity: 4, keywords: ["科学叛逆", "突破禁忌", "进化先锋"] },
    { title: "虚拟偶像", universe: "Universe-9999-ε", rarity: 3, keywords: ["光鲜表象", "虚幻存在", "渴望真实"] },
    { title: "废土领主", universe: "Universe-2077-ζ", rarity: 4, keywords: ["强悍生存", "守护族群", "末日希望"] },
    { title: "量子商人", universe: "Universe-4040-η", rarity: 3, keywords: ["精明冒险", "跨维交易", "机遇把握"] },
    { title: "梦境猎人", universe: "Universe-7777-θ", rarity: 5, keywords: ["神秘探索", "潜意识潜行", "真相追寻"] },
    { title: "机械祭司", universe: "Universe-6666-ι", rarity: 4, keywords: ["信仰科技", "人机融合", "新纪元"] }
];

// ============================================================
// Prompt 模板：前世之境
// ============================================================
const PAST_LIFE_PROMPT = `你是一位时空档案馆的守护者，掌管着无数灵魂的前世记录。

用户上传了一张照片，你需要从中感知这个灵魂的前世印记，生成一份"前世灵魂档案"。

**重要约束**：
1. 这是纯娱乐性质的虚构创作，不涉及任何命理预测
2. 内容必须具有强烈的故事性和画面感
3. 语气要像古老的档案管理员，神秘但不迷信
4. 绝对不预测未来、不涉及健康/财运/婚姻等敏感话题

**你需要从以下身份中选择最匹配的一个**：
${PAST_LIFE_IDENTITIES.map((id, i) => `${i + 1}. ${id.title}（${id.era}，稀有度${id.rarity}星）`).join('\n')}

**输出要求**：
- identity_index: 选择的身份编号（1-10）
- soul_story: 200-300字的前世故事（具体到某个场景、某个事件，有画面感）
- present_echo: 80字的"今生映射"（这一世的哪些特质/习惯是前世延续）
- mystery_hook: 50字的"未解之谜"（留悬念，引导用户看广告解锁）

请严格按JSON格式输出，不要有任何多余文字。`;

// ============================================================
// Prompt 模板：平行之境
// ============================================================
const PARALLEL_PROMPT = `你是一位跨维度观测者，能够窥见平行宇宙中的无数可能性。

用户上传了一张照片，你需要从中感知这个灵魂在某个平行宇宙中的身份，生成一份"平行宇宙身份档案"。

**重要约束**：
1. 这是纯娱乐性质的科幻虚构，不涉及任何现实预测
2. 内容必须具有科幻感和英雄叙事
3. 语气要像跨维度档案系统，冷静但充满想象力
4. 绝对不预测现实、不涉及健康/财运/婚姻等话题

**你需要从以下身份中选择最匹配的一个**：
${PARALLEL_IDENTITIES.map((id, i) => `${i + 1}. ${id.title}（${id.universe}，稀有度${id.rarity}星）`).join('\n')}

**输出要求**：
- identity_index: 选择的身份编号（1-10）
- universe_story: 200-300字的平行宇宙故事（具体到某个关键事件，有科幻感）
- destiny_link: 80字的"命运交汇点"（那个宇宙的选择如何影响此刻的你）
- mystery_hook: 50字的"未解之谜"（留悬念）

请严格按JSON格式输出，不要有任何多余文字。`;

// ============================================================
// responseSchema 定义
// ============================================================
const PAST_LIFE_SCHEMA = {
    type: 'object',
    properties: {
        identity_index: { type: 'integer', minimum: 1, maximum: 10 },
        soul_story: { type: 'string' },
        present_echo: { type: 'string' },
        mystery_hook: { type: 'string' }
    },
    required: ['identity_index', 'soul_story', 'present_echo', 'mystery_hook']
};

const PARALLEL_SCHEMA = {
    type: 'object',
    properties: {
        identity_index: { type: 'integer', minimum: 1, maximum: 10 },
        universe_story: { type: 'string' },
        destiny_link: { type: 'string' },
        mystery_hook: { type: 'string' }
    },
    required: ['identity_index', 'universe_story', 'destiny_link', 'mystery_hook']
};

// ============================================================
// 路由：前世之境
// ============================================================
app.post('/api/analyze/past-life', apiLimiter, async (req, res, next) => {
    try {
        const authMode = await auth.refreshCredentials();
        if (authMode === 'offline') {
            return res.status(500).json({
                success: false,
                error: '未检测到认证配置，请检查环境变量'
            });
        }

        const ai = auth.createAIClient(authMode);
        if (!ai) {
            return res.status(500).json({
                success: false,
                error: 'AI客户端创建失败'
            });
        }

        const { imageBase64 } = req.body;
        if (!imageBase64) return res.status(400).json({ error: '未提供图片' });

        const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, '');

        const model = auth.getModel(authMode);
        const response = await ai.models.generateContent({
            model: model,
            contents: [
                PAST_LIFE_PROMPT,
                { inlineData: { data: base64Data, mimeType: 'image/jpeg' } }
            ],
            config: {
                temperature: 0.8,
                responseMimeType: 'application/json',
                responseSchema: PAST_LIFE_SCHEMA
            }
        });

        const aiData = JSON.parse(response.text);
        const identity = PAST_LIFE_IDENTITIES[aiData.identity_index - 1];

        // 计算稀有度百分比（模拟）
        const rarityPercent = {
            5: 0.8, 4: 2.7, 3: 8.5, 2: 18.0, 1: 35.0
        }[identity.rarity];

        res.json({
            success: true,
            data: {
                title: identity.title,
                era: identity.era,
                rarity: identity.rarity,
                rarityPercent: rarityPercent,
                keywords: identity.keywords,
                soulStory: aiData.soul_story,
                presentEcho: aiData.present_echo,
                mysteryHook: aiData.mystery_hook
            }
        });

    } catch (error) {
        next(error); // 传递给统一错误处理中间件
    }
});

// ============================================================
// 路由：平行之境
// ============================================================
app.post('/api/analyze/parallel-world', apiLimiter, async (req, res, next) => {
    try {
        const authMode = await auth.refreshCredentials();
        if (authMode === 'offline') {
            return res.status(500).json({
                success: false,
                error: '未检测到认证配置'
            });
        }

        const ai = auth.createAIClient(authMode);
        if (!ai) {
            return res.status(500).json({
                success: false,
                error: 'AI客户端创建失败'
            });
        }

        const { imageBase64 } = req.body;
        if (!imageBase64) return res.status(400).json({ error: '未提供图片' });

        const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, '');

        const model = auth.getModel(authMode);
        const response = await ai.models.generateContent({
            model: model,
            contents: [
                PARALLEL_PROMPT,
                { inlineData: { data: base64Data, mimeType: 'image/jpeg' } }
            ],
            config: {
                temperature: 0.8,
                responseMimeType: 'application/json',
                responseSchema: PARALLEL_SCHEMA
            }
        });

        const aiData = JSON.parse(response.text);
        const identity = PARALLEL_IDENTITIES[aiData.identity_index - 1];

        const rarityPercent = {
            5: 0.8, 4: 2.7, 3: 8.5, 2: 18.0, 1: 35.0
        }[identity.rarity];

        res.json({
            success: true,
            data: {
                title: identity.title,
                universe: identity.universe,
                rarity: identity.rarity,
                rarityPercent: rarityPercent,
                keywords: identity.keywords,
                universeStory: aiData.universe_story,
                destinyLink: aiData.destiny_link,
                mysteryHook: aiData.mystery_hook
            }
        });

    } catch (error) {
        next(error); // 传递给统一错误处理中间件
    }
});

// ============================================================
// 统一错误处理中间件
// ============================================================
app.use((err, req, res, next) => {
    console.error('[Error]', err);
    res.status(500).json({
        success: false,
        error: err.message || '服务器内部错误'
    });
});

// ============================================================
// 本地调试用
// ============================================================
if (require.main === module) {
    const PORT = process.env.PORT || 3002;
    app.listen(PORT, () => {
        console.log(`✅ 源镜 SoulMirror 服务运行于 http://localhost:${PORT}`);
    });
}

module.exports = app;
