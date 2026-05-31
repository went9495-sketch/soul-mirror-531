/**
 * 源镜 SoulMirror - 分享海报生成器
 * 生成可分享的灵魂档案卡/身份档案卡
 */
const ShareManager = (() => {
    /**
     * 生成前世之境海报
     * @param {Object} data - 结果数据
     * @returns {Promise<string>} base64 图片数据
     */
    async function generatePastLifePoster(data) {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        // 海报尺寸 (3:4 竖版)
        canvas.width = 750;
        canvas.height = 1000;

        // 背景渐变（墨黑）
        const bgGrad = ctx.createLinearGradient(0, 0, 0, 1000);
        bgGrad.addColorStop(0, '#0A0A0A');
        bgGrad.addColorStop(0.5, '#1A1A1A');
        bgGrad.addColorStop(1, '#0A0A0A');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, 750, 1000);

        // 顶部装饰线
        ctx.fillStyle = '#C9A86A';
        ctx.fillRect(0, 0, 750, 4);

        // Logo
        ctx.fillStyle = '#C9A86A';
        ctx.font = '600 24px "PingFang SC", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('源镜 · 前世灵魂档案', 375, 60);

        // 分割线
        ctx.strokeStyle = 'rgba(201, 168, 106, 0.3)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(100, 90);
        ctx.lineTo(650, 90);
        ctx.stroke();

        // 身份标题
        ctx.fillStyle = '#C9A86A';
        ctx.font = '700 36px "PingFang SC", sans-serif';
        ctx.fillText(data.title, 375, 160);

        // 稀有度
        const stars = '★'.repeat(data.rarity) + '☆'.repeat(5 - data.rarity);
        ctx.fillStyle = '#C9A86A';
        ctx.font = '400 24px sans-serif';
        ctx.fillText(stars, 375, 200);

        ctx.fillStyle = '#999999';
        ctx.font = '400 16px "PingFang SC", sans-serif';
        ctx.fillText(`全球仅 ${data.rarityPercent}% 的灵魂`, 375, 230);

        // 时代
        ctx.fillStyle = '#666666';
        ctx.font = '400 14px "PingFang SC", sans-serif';
        ctx.fillText(data.era, 375, 260);

        // 分割线
        ctx.fillStyle = '#8B7355';
        ctx.font = '400 14px "PingFang SC", sans-serif';
        ctx.fillText('━━━ 灵魂印记 ━━━', 375, 310);

        // 故事（自动换行）
        ctx.fillStyle = '#999999';
        ctx.font = '400 16px "PingFang SC", sans-serif';
        ctx.textAlign = 'left';
        wrapText(ctx, data.soulStory, 80, 350, 590, 28);

        // 分割线
        ctx.textAlign = 'center';
        ctx.fillStyle = '#8B7355';
        ctx.font = '400 14px "PingFang SC", sans-serif';
        ctx.fillText('━━━ 性格烙印 ━━━', 375, 550);

        // 关键词
        ctx.fillStyle = '#999999';
        ctx.font = '400 16px "PingFang SC", sans-serif';
        ctx.textAlign = 'left';
        let keywordY = 590;
        data.keywords.forEach(kw => {
            ctx.fillText(`• ${kw}`, 100, keywordY);
            keywordY += 35;
        });

        // 底部装饰符号
        ctx.fillStyle = 'rgba(201, 168, 106, 0.08)';
        ctx.font = '200px serif';
        ctx.textAlign = 'center';
        ctx.fillText('☰', 375, 800);

        // 底部 CTA
        ctx.fillStyle = '#C9A86A';
        roundRect(ctx, 200, 850, 350, 50, 25);
        ctx.fill();
        ctx.fillStyle = '#0A0A0A';
        ctx.font = '600 18px "PingFang SC", sans-serif';
        ctx.fillText('扫码探索你的前世', 375, 882);

        // 底部小字
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.font = '12px "PingFang SC", sans-serif';
        ctx.fillText('源镜 SoulMirror · 娱乐测试 · 理性参考', 375, 950);

        return canvas.toDataURL('image/jpeg', 0.9);
    }

    /**
     * 生成平行之境海报
     * @param {Object} data - 结果数据
     * @returns {Promise<string>} base64 图片数据
     */
    async function generateParallelPoster(data) {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        canvas.width = 750;
        canvas.height = 1000;

        // 背景渐变（深空蓝）
        const bgGrad = ctx.createLinearGradient(0, 0, 0, 1000);
        bgGrad.addColorStop(0, '#0D1B2A');
        bgGrad.addColorStop(0.5, '#1B263B');
        bgGrad.addColorStop(1, '#0D1B2A');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, 750, 1000);

        // 网格背景
        ctx.strokeStyle = 'rgba(181, 101, 216, 0.1)';
        ctx.lineWidth = 1;
        for (let i = 0; i < 750; i += 40) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i, 1000);
            ctx.stroke();
        }
        for (let i = 0; i < 1000; i += 40) {
            ctx.beginPath();
            ctx.moveTo(0, i);
            ctx.lineTo(750, i);
            ctx.stroke();
        }

        // 顶部装饰线
        ctx.fillStyle = '#B565D8';
        ctx.fillRect(0, 0, 750, 4);

        // Logo
        ctx.fillStyle = '#B565D8';
        ctx.font = '600 24px "PingFang SC", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('源镜 · 平行宇宙身份档案', 375, 60);

        // 分割线
        ctx.strokeStyle = 'rgba(181, 101, 216, 0.3)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(100, 90);
        ctx.lineTo(650, 90);
        ctx.stroke();

        // 宇宙编号
        ctx.fillStyle = '#00F0FF';
        ctx.font = '400 14px "Courier New", monospace';
        ctx.fillText(data.universe, 375, 130);

        // 身份标题
        ctx.fillStyle = '#B565D8';
        ctx.font = '700 36px "PingFang SC", sans-serif';
        ctx.fillText(data.title, 375, 180);

        // 稀有度
        const stars = '★'.repeat(data.rarity) + '☆'.repeat(5 - data.rarity);
        ctx.fillStyle = '#B565D8';
        ctx.font = '400 24px sans-serif';
        ctx.fillText(stars, 375, 220);

        ctx.fillStyle = '#8B9DC3';
        ctx.font = '400 16px "PingFang SC", sans-serif';
        ctx.fillText(`${data.rarityPercent}% 稀有身份`, 375, 250);

        // 分割线
        ctx.fillStyle = '#7B4FA0';
        ctx.font = '400 14px "PingFang SC", sans-serif';
        ctx.fillText('━━━ 宇宙设定 ━━━', 375, 300);

        // 故事
        ctx.fillStyle = '#8B9DC3';
        ctx.font = '400 16px "PingFang SC", sans-serif';
        ctx.textAlign = 'left';
        wrapText(ctx, data.universeStory, 80, 340, 590, 28);

        // 分割线
        ctx.textAlign = 'center';
        ctx.fillStyle = '#7B4FA0';
        ctx.font = '400 14px "PingFang SC", sans-serif';
        ctx.fillText('━━━ 核心特质 ━━━', 375, 540);

        // 关键词
        ctx.fillStyle = '#8B9DC3';
        ctx.font = '400 16px "PingFang SC", sans-serif';
        ctx.textAlign = 'left';
        let keywordY = 580;
        data.keywords.forEach(kw => {
            ctx.fillText(`▸ ${kw}`, 100, keywordY);
            keywordY += 35;
        });

        // 底部装饰符号
        ctx.fillStyle = 'rgba(181, 101, 216, 0.08)';
        ctx.font = '200px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('◈', 375, 800);

        // 底部 CTA
        ctx.fillStyle = '#B565D8';
        roundRect(ctx, 200, 850, 350, 50, 25);
        ctx.fill();
        ctx.fillStyle = '#0D1B2A';
        ctx.font = '600 18px "PingFang SC", sans-serif';
        ctx.fillText('扫码探索你的平行宇宙', 375, 882);

        // 底部小字
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.font = '12px "PingFang SC", sans-serif';
        ctx.fillText('源镜 SoulMirror · 娱乐测试 · 理性参考', 375, 950);

        return canvas.toDataURL('image/jpeg', 0.9);
    }

    /**
     * Canvas 文字自动换行
     */
    function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
        const chars = text.split('');
        let line = '';
        let currentY = y;

        for (let i = 0; i < chars.length; i++) {
            const testLine = line + chars[i];
            const metrics = ctx.measureText(testLine);
            if (metrics.width > maxWidth && line) {
                ctx.fillText(line, x, currentY);
                line = chars[i];
                currentY += lineHeight;
            } else {
                line = testLine;
            }
        }
        ctx.fillText(line, x, currentY);
    }

    /**
     * Canvas 绘制圆角矩形
     */
    function roundRect(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
    }

    /**
     * 触发分享流程
     * @param {string} type - 'past-life' 或 'parallel-world'
     * @param {Object} data - 结果数据
     */
    async function triggerShare(type, data) {
        // 生成海报
        const posterData = type === 'past-life'
            ? await generatePastLifePoster(data)
            : await generateParallelPoster(data);

        // 创建分享弹窗
        const overlay = document.createElement('div');
        overlay.id = 'share-overlay';
        overlay.innerHTML = `
            <div class="share-modal">
                <div class="share-header">
                    <h3>📤 保存并分享</h3>
                    <button class="share-close" id="share-close">✕</button>
                </div>
                <div class="share-poster-wrap">
                    <img src="${posterData}" alt="灵魂档案卡" class="share-poster-img"/>
                </div>
                <p class="share-tip">长按图片保存到相册，分享到朋友圈或微信群</p>
                <button class="share-done-btn" id="share-done">完成</button>
            </div>
        `;

        // 注入样式
        if (!document.getElementById('share-styles')) {
            const style = document.createElement('style');
            style.id = 'share-styles';
            style.textContent = `
                #share-overlay {
                    position: fixed; top: 0; left: 0; width: 100%; height: 100%;
                    background: rgba(0,0,0,0.9); z-index: 99999;
                    display: flex; align-items: center; justify-content: center;
                    animation: fadeIn 0.3s ease;
                }
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                .share-modal {
                    background: #1A1A1A; border-radius: 20px; padding: 24px;
                    width: 90%; max-width: 400px; text-align: center;
                    max-height: 90vh; overflow-y: auto;
                }
                .share-header {
                    display: flex; justify-content: space-between; align-items: center;
                    margin-bottom: 16px;
                }
                .share-header h3 { color: #E8E8E8; margin: 0; font-size: 18px; }
                .share-close {
                    background: none; border: none; color: rgba(255,255,255,0.5);
                    font-size: 24px; cursor: pointer; padding: 0; width: 32px; height: 32px;
                }
                .share-poster-wrap {
                    border-radius: 12px; overflow: hidden; margin-bottom: 16px;
                }
                .share-poster-img {
                    width: 100%; display: block; border-radius: 12px;
                }
                .share-tip {
                    color: rgba(255,255,255,0.6); font-size: 14px; margin: 12px 0;
                    line-height: 1.6;
                }
                .share-done-btn {
                    width: 100%; padding: 14px; border: none; border-radius: 12px;
                    background: linear-gradient(135deg, #C9A86A, #8B7355);
                    color: #0A0A0A; font-size: 16px; font-weight: 600;
                    cursor: pointer; margin-top: 8px;
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(overlay);

        return new Promise((resolve) => {
            document.getElementById('share-close').addEventListener('click', () => {
                overlay.remove();
                resolve(false);
            });
            document.getElementById('share-done').addEventListener('click', () => {
                overlay.remove();
                resolve(true);
            });
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    overlay.remove();
                    resolve(false);
                }
            });
        });
    }

    return {
        generatePastLifePoster,
        generateParallelPoster,
        triggerShare
    };
})();

if (typeof module !== 'undefined' && module.exports) {
    module.exports = ShareManager;
}
