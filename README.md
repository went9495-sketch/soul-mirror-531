# 源镜 SoulMirror

AI 趣味灵魂实验室 —— 探索你的千面灵魂

## 产品定位

纯娱乐性质的AI身份生成器，提供两种趣味体验：
- **前世之境**：生成你的前世灵魂档案
- **平行之境**：生成你的平行宇宙身份

## 技术栈

- **前端**：Vanilla HTML/CSS/JavaScript
- **后端**：Node.js + Express (Vercel Serverless)
- **AI引擎**：Google Gemini 3.1 Flash-Lite
- **认证**：Vercel OIDC + GCP Workload Identity Federation

## 本地运行

```bash
npm install
npm start
```

访问 `http://localhost:3000`

## Vercel 部署

需要配置以下环境变量：
- `GCP_PROJECT_ID`
- `GCP_PROJECT_NUMBER`
- `GCP_SERVICE_ACCOUNT_EMAIL`
- `GCP_WORKLOAD_IDENTITY_POOL_ID`
- `GCP_WORKLOAD_IDENTITY_POOL_PROVIDER_ID`

详见 `docs/CONCEPT.md`

## 监管合规

本应用为纯娱乐性质，不涉及算命、占卜、预测等内容。
所有身份档案均为AI虚构创作，仅供娱乐参考。

---

© 2026 SoulMirror · 娱乐测试 · 理性参考
