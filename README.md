# AI 人机协同模型库

以人的目标和主体性为中心，整理 AI 人机协同的 7 个层面、28 个模型，以及每个模型对应的网页演示稿和实战案例库。

## 本地查看

直接用浏览器打开 `index.html`，或在当前目录启动静态服务器：

```bash
python3 -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 目录结构

```text
.
├── index.html              # 首页：搜索、领域筛选、7 层框架
├── assets/                 # 公共样式和脚本
├── models/<slug>/          # 每个模型的详情页和案例库
├── slides/<slug>/          # 每个模型的网页 PPT
└── .github/workflows/      # GitHub Pages 自动部署
```

## 发布到 GitHub Pages

1. 在 GitHub 创建一个公开仓库，例如 `ai-model-site`。
2. 推送本目录到仓库 `main` 分支。
3. 在仓库 `Settings > Pages` 中把 Source 设置为 `Deploy from a branch`，分支选择 `main`，目录选择 `/ (root)`。
4. 首次推送后，Actions 会自动构建并发布，访问地址为：

```text
https://<你的用户名>.github.io/ai-model-site/
```

以后每次 `git push` 到 `main`，网站都会自动更新。
