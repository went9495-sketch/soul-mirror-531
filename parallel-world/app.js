/**
 * 平行之境 - 核心逻辑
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

        switchScreen('loading');

        const loadingTexts = [
            "正在扫描多元宇宙...",
            "定位平行时空坐标...",
            "读取维度身份信息...",
            "生成身份档案..."
        ];

        let textIndex = 0;
        const pText = document.getElementById('loading-text');
        pText.textContent = loadingTexts[0];

        const textInterval = setInterval(() => {
            textIndex = (textIndex + 1) % loadingTexts.length;
            pText.textContent = loadingTexts[textIndex];
        }, 1000);

        try {
            const response = await fetch('/api/analyze/parallel-world', {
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

            renderResult(result.data);
            setTimeout(() => switchScreen('result'), 500);

        } catch (error) {
            clearInterval(textInterval);
            console.error('分析错误:', error);
            alert('分析失败：' + error.message + '\n\n请确保后端服务已启动（本地调试需运行 npm start）');
            switchScreen('upload');
        }
    }

    function renderResult(data) {
        document.getElementById('r-universe').textContent = data.universe;
        document.getElementById('r-title').textContent = data.title;

        const stars = '★'.repeat(data.rarity) + '☆'.repeat(5 - data.rarity);
        document.getElementById('r-stars').textContent = stars;
        document.getElementById('r-percent').textContent = `${data.rarityPercent}% 稀有身份`;

        document.getElementById('r-story').textContent = data.universeStory;

        const keywordsHtml = data.keywords.map(kw =>
            `<div class="keyword-item">${kw}</div>`
        ).join('');
        document.getElementById('r-keywords').innerHTML = keywordsHtml;

        document.getElementById('r-echo').textContent = data.destinyLink;
        document.getElementById('r-mystery').textContent = data.mysteryHook;

        state.resultData = data;
    }

    function switchScreen(screenName) {
        Object.values(dom.screens).forEach(s => s.classList.remove('active'));
        dom.screens[screenName].classList.add('active');
    }

    async function handleShare() {
        if (!state.resultData) return;
        await ShareManager.triggerShare('parallel-world', state.resultData);
    }

    function handleUnlock() {
        alert('广告功能开发中\n\n观看15秒广告后将解锁完整档案内容');
    }

    function handleRestart() {
        state.imageUploaded = false;
        state.imageData = null;
        dom.previewImage.style.display = 'none';
        dom.uploadPlaceholder.style.display = 'flex';
        dom.btnAnalyze.disabled = true;
        dom.imageInput.value = '';
        switchScreen('upload');
    }
});
