/**
 * 前世之境 - 核心逻辑
 */
document.addEventListener('DOMContentLoaded', () => {
    let state = {
        imageUploaded: false,
        imageData: null
    };

    const dom = {
        uploadArea: document.getElementById('upload-area'),
        imageInput: document.getElementById('image-input'),
        previewImage: document.getElementById('preview-image'),
        uploadPlaceholder: document.getElementById('upload-placeholder'),
        btnAnalyze: document.getElementById('btn-analyze'),
        quotaTip: document.getElementById('quota-tip'),

        screens: {
            upload: document.getElementById('screen-upload'),
            loading: document.getElementById('screen-loading'),
            result: document.getElementById('screen-result')
        }
    };

    // 初始化
    init();

    function init() {
        // 简化版：暂时不做额度限制，直接可用
        dom.quotaTip.textContent = '今日可用';

        // 绑定事件
        dom.uploadArea.addEventListener('click', () => dom.imageInput.click());
        dom.imageInput.addEventListener('change', handleImageUpload);
        dom.btnAnalyze.addEventListener('click', startAnalysis);

        // 结果页按钮
        const btnShare = document.getElementById('btn-share');
        const btnRestart = document.getElementById('btn-restart');
        const btnUnlock = document.getElementById('btn-unlock');

        if (btnShare) btnShare.addEventListener('click', handleShare);
        if (btnRestart) btnRestart.addEventListener('click', handleRestart);
        if (btnUnlock) btnUnlock.addEventListener('click', handleUnlock);
    }

    function handleImageUpload(e) {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            state.imageData = e.target.result;
            dom.previewImage.src = e.target.result;
            dom.previewImage.style.display = 'block';
            dom.uploadPlaceholder.style.display = 'none';
            state.imageUploaded = true;
            dom.btnAnalyze.disabled = false;
        };
        reader.readAsDataURL(file);
    }

    async function startAnalysis() {
        if (!state.imageUploaded) return;

        // 切换到加载屏幕
        switchScreen('loading');

        // 加载文案轮播
        const loadingTexts = [
            "正在定位灵魂印记...",
            "穿越时空长河...",
            "读取前世记忆碎片...",
            "生成灵魂档案..."
        ];

        let textIndex = 0;
        const pText = document.getElementById('loading-text');
        pText.textContent = loadingTexts[0];

        const textInterval = setInterval(() => {
            textIndex = (textIndex + 1) % loadingTexts.length;
            pText.textContent = loadingTexts[textIndex];
        }, 1000);

        try {
            // 调用后端API
            const response = await fetch('/api/analyze/past-life', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ imageBase64: state.imageData })
            });

            clearInterval(textInterval);

            if (!response.ok) {
                throw new Error('分析失败，请重试');
            }

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.error || '分析失败');
            }

            // 渲染结果
            renderResult(result.data);

            // 切换到结果屏幕
            setTimeout(() => switchScreen('result'), 500);

        } catch (error) {
            clearInterval(textInterval);
            console.error('分析错误:', error);
            alert('分析失败：' + error.message + '\n\n请确保后端服务已启动（本地调试需运行 npm start）');
            switchScreen('upload');
        }
    }

    function renderResult(data) {
        // 标题和时代
        document.getElementById('r-title').textContent = data.title;
        document.getElementById('r-era').textContent = data.era;

        // 稀有度
        const stars = '★'.repeat(data.rarity) + '☆'.repeat(5 - data.rarity);
        document.getElementById('r-stars').textContent = stars;
        document.getElementById('r-percent').textContent = `全球仅 ${data.rarityPercent}% 的灵魂`;

        // 故事
        document.getElementById('r-story').textContent = data.soulStory;

        // 关键词
        const keywordsHtml = data.keywords.map(kw =>
            `<div class="keyword-item">${kw}</div>`
        ).join('');
        document.getElementById('r-keywords').innerHTML = keywordsHtml;

        // 今生映射
        document.getElementById('r-echo').textContent = data.presentEcho;

        // 未解之谜
        document.getElementById('r-mystery').textContent = data.mysteryHook;

        // 保存数据供分享使用
        state.resultData = data;
    }

    function switchScreen(screenName) {
        Object.values(dom.screens).forEach(s => s.classList.remove('active'));
        dom.screens[screenName].classList.add('active');
    }

    async function handleShare() {
        if (!state.resultData) return;
        await ShareManager.triggerShare('past-life', state.resultData);
    }

    function handleUnlock() {
        alert('广告功能开发中\n\n观看15秒广告后将解锁完整档案内容');
    }

    function handleRestart() {
        // 重置状态
        state.imageUploaded = false;
        state.imageData = null;
        dom.previewImage.style.display = 'none';
        dom.uploadPlaceholder.style.display = 'flex';
        dom.btnAnalyze.disabled = true;
        dom.imageInput.value = '';

        // 返回上传屏幕
        switchScreen('upload');
    }
});
