# 源镜 SoulMirror - 部署指南

## 📦 项目已完成的内容

✅ **后端 API**（`api/index.js`）
- WIF 无密钥认证（沿用你已跑通的方案）
- 两个分析接口：`/api/analyze/past-life` 和 `/api/analyze/parallel-world`
- responseSchema 强制结构化输出
- 10个前世身份 + 10个平行宇宙身份
- 时空档案管理员人设 Prompt

✅ **前端页面**
- 落地页（`index.html`）：墨金配色，两个玩法入口
- 前世之境（`past-life/`）：东方神秘风，完整上传→分析→结果流程
- 平行之境（`parallel-world/`）：赛博科幻风，完整流程

✅ **视觉设计**
- 去 AI 感：用"时空档案""维度跃迁"等神秘化文案
- 双主题：墨金东方 + 霓虹赛博
- 动画：时空回溯仪式 + 维度跃迁特效

✅ **监管合规**
- 明确娱乐声明
- 不涉及算命/预测/健康/财运等敏感词
- 纯虚构故事 + 身份生成器定位

---

## 🚀 本地运行（测试用）

### 1. 安装依赖

```bash
cd D:\xy\soul-mirror
npm install
```

### 2. 配置环境变量（本地调试可选）

如果你想本地测试，可以复用原项目的 `.env`：

```bash
# 复制原项目的 .env 到新项目
copy ..\xiaoxiaodong-fortune\server\.env .env
```

或者创建新的 `.env`：

```
HTTPS_PROXY=http://127.0.0.1:7897
HTTP_PROXY=http://127.0.0.1:7897
GCP_PROJECT_ID=project-e3177fe6-42e6-4e28-9e1
```

### 3. 启动服务

```bash
npm start
```

访问 `http://localhost:3000`

---

## ☁️ Vercel 部署（生产环境）

### 1. 推送到 GitHub

```bash
cd D:\xy\soul-mirror
git init
git add .
git commit -m "Initial commit: 源镜 SoulMirror"
git remote add origin <你的GitHub仓库地址>
git push -u origin main
```

### 2. 导入到 Vercel

1. 登录 Vercel → Import Project
2. 选择你的 GitHub 仓库
3. 配置环境变量（与原项目相同的5个）：
   - `GCP_PROJECT_ID`
   - `GCP_PROJECT_NUMBER`
   - `GCP_SERVICE_ACCOUNT_EMAIL`
   - `GCP_WORKLOAD_IDENTITY_POOL_ID`
   - `GCP_WORKLOAD_IDENTITY_POOL_PROVIDER_ID`

### 3. 部署

点击 Deploy，等待完成。

### 4. 绑定 Cloudflare 域名

在 Vercel 项目设置中添加你的域名，然后在 Cloudflare DNS 中添加 CNAME 记录指向 Vercel。

---

## 🔒 安全配置（上线前必做）

### 1. GCP 预算告警

进入 GCP 控制台 → Billing → Budgets & alerts：
- 设置每月预算上限（如 $50）
- 超过 80% 发邮件告警
- 超过 100% 自动停止服务

### 2. Cloudflare WAF 限流

进入 Cloudflare 控制台 → Security → WAF：
- 创建规则：`URI Path contains /api/`
- 条件：同一 IP 每分钟超过 10 次请求
- 动作：Block

### 3. 收紧 CORS（可选）

在 Vercel 环境变量中添加：
```
ALLOWED_ORIGINS=https://你的域名.com
```

---

## 🎨 后续优化方向

### 短期（1-2周内）

1. **共享模块**（`shared/` 文件夹）
   - `quota.js`：额度管理（目前前端暂时不限制）
   - `share.js`：生成灵魂档案卡海报
   - `ad.js`：接入激励视频广告

2. **图片压缩**
   - 前端上传前压缩到 1024px，降低 token 消耗

3. **更多身份**
   - 扩展到 30 个前世身份 + 30 个平行宇宙身份

### 中期（1个月内）

1. **付费深度档案**
   - 9.9元解锁"完整档案"（含更多故事细节）
   - 接入微信支付/虎皮椒

2. **私域导流**
   - 结果页底部加企业微信二维码
   - 引导关注公众号

3. **数据统计**
   - 接入 Google Analytics 或百度统计
   - 追踪用户行为和转化率

### 长期（2-3个月）

1. **小程序版本**
   - 微信小程序（需重新审核，强调娱乐性质）
   - 抖音小程序

2. **实体周边**
   - 精美实体"灵魂档案卡"
   - 淘宝/拼多多售卖

---

## 🐛 常见问题

### Q1: 本地运行报错 "Could not load the default credentials"

**A**: 这是正常的，因为本地没有 Vercel OIDC 环境。有两个解决方案：
1. 使用原项目的 `.env`（包含 `GOOGLE_PRIVATE_KEY`），走 legacy 模式
2. 直接部署到 Vercel 测试（推荐）

### Q2: 前端显示"分析失败"

**A**: 检查：
1. 后端是否启动（`npm start`）
2. 浏览器控制台是否有 CORS 错误
3. 后端日志是否有报错

### Q3: Gemini 返回的身份不够准确

**A**: 调整 `api/index.js` 中的 `temperature` 参数：
- 当前是 `0.8`（较随机）
- 改成 `0.5` 会更稳定
- 改成 `1.0` 会更天马行空

### Q4: 想换品牌名怎么办？

**A**: 全局搜索替换：
- "源镜" → 你的新名字
- "SoulMirror" → 你的新英文名
- 修改 `docs/CONCEPT.md` 中的品牌定义

---

## 📊 与原项目的对比

| 维度 | 原项目（xiaoxiaodong-fortune） | 新项目（soul-mirror） |
|------|-------------------------------|---------------------|
| **品牌** | 小小东算命 | 源镜 SoulMirror |
| **定位** | AI 算命工具 | AI 趣味身份生成器 |
| **内容** | 手相/面相分析 | 前世身份/平行宇宙身份 |
| **监管风险** | 高（算命类） | 低（娱乐测试类） |
| **分享动力** | 中 | 高（稀有度+身份标签） |
| **视觉** | 赛博科技风 | 东方神秘+赛博双主题 |
| **技术架构** | 完全相同（WIF+Gemini） | 完全相同 |

---

## ✅ 验收清单

在正式上线前，请确认：

- [ ] 本地能正常运行（或 Vercel 部署成功）
- [ ] 上传图片后能看到结果
- [ ] 结果包含：称号、稀有度、故事、关键词、钩子
- [ ] 两个玩法（前世/平行）都能正常工作
- [ ] 娱乐声明清晰可见
- [ ] GCP 预算告警已设置
- [ ] Cloudflare WAF 限流已配置（可选）

---

## 🎉 下一步

1. **先本地测试**：`npm start` 看看效果
2. **给我反馈**：哪里需要调整（文案/颜色/逻辑）
3. **部署上线**：推到 Vercel，绑定域名
4. **开始推广**：生成几个测试结果，发到朋友圈试水

有任何问题随时找我！
