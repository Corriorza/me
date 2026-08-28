# AZ 的个人主页

[![Gitee](https://img.shields.io/badge/Gitee-仓库-blue)](https://gitee.com/Corriorza/me)

一个基于 **Vue 3 + Vue Router + Pinia + Vite** 的个人主页，采用瑞士极简编辑风（Editorial / Swiss）设计，用来走通 **代码 → 构建 → 部署** 的完整流程。

## 相关链接

- **站点域名**：https://qhj.asia
- **源码仓库（Gitee）**：https://gitee.com/Corriorza/me
- 克隆仓库：`git clone https://gitee.com/Corriorza/me.git`
- 氢价预测研究项目：https://gitee.com/Corriorza/hydrogen-price-prediction

## 功能特性

- **亮/暗主题切换**：Pinia Store + localStorage 持久化，首屏渲染前应用主题，无闪烁（FOUC）
- **中英双语**：vue-i18n，默认中文，导航栏一键切换并持久化
- **路由懒加载**：`() => import(...)` 按需加载页面组件，首屏更快
- **项目时间轴 + 详情页**：项目数据由 Pinia Store 管理，每条项目可进入详情页查看简介、标签与外链
- **证书成就页**：独立页面，数据由 Store 管理，内容待补充
- **联系与合作**：mailto 表单发送到 1147730081@qq.com，另有 Gitee / GitHub 渠道与合作邀约板块
- **SEO / 社交分享**：OpenGraph、Twitter Card、sitemap.xml、robots.txt、og-image
- **部署就绪**：阿里云服务器部署文档（Docker + Nginx）、GitHub Actions 自动部署

## 技术栈

- **Vue 3**：组合式 API + `<script setup>`，官方推荐写法
- **Vue Router 4**：多页面路由 + 路由级懒加载
- **Pinia 3**：状态管理，用主题切换和项目列表演示 state / getter / action
- **Vite**：开发服务器与生产构建

## 页面内容

| 页面 | 内容 |
| --- | --- |
| 首页 | 问候语、学习统计、社交链接 |
| 关于我 | 学习旅程时间轴、技能掌握度 |
| 项目 | 项目发展历程 + 项目详情页（含 Gitee 外链） |
| 证书成就 | 证书与获奖记录（内容待补充） |
| 联系我 | 名字 + 留言，提交后唤起邮件客户端 |

## 目录结构

```text
.
├── .github/workflows/deploy-pages.yml   # GitHub Pages 自动部署
├── Dockerfile                           # Docker 部署（Node 构建 + Nginx 托管）
├── nginx.conf                           # Nginx 配置（SPA 回退 + 缓存 + gzip）
├── docs/deploy-aliyun.md                # 阿里云服务器部署指南
├── index.html                           # HTML 入口（SEO/OG/PWA meta + 防 FOUC 脚本）
├── vite.config.js                       # Vite 配置（@ 别名、dev server）
├── package.json
├── public
│   ├── favicon.svg                      # 站点图标
│   ├── og-image.png                     # 社交分享图
│   ├── manifest.json                    # PWA manifest
│   ├── robots.txt
│   └── sitemap.xml
└── src
    ├── main.js                          # 应用入口：注册 Pinia 和 Router
    ├── App.vue                          # 根组件：导航 + 页面出口 + 页脚
    ├── assets/main.css                  # 全局样式（编辑风 + 亮/暗主题变量）
    ├── components/NavBar.vue            # 顶部导航 + 主题切换按钮
    ├── locales                          # 中英文案（vue-i18n）
    │   ├── i18n.js
    │   ├── zh-CN.js
    │   └── en.js
    ├── router/index.js                  # 路由表（含懒加载）
    ├── stores
    │   ├── theme.js                     # 主题 Store（localStorage 持久化）
    │   └── projects.js                  # 项目列表 Store
    │   └── certificates.js              # 证书成就 Store
    └── views
        ├── HomeView.vue                 # 首页
        ├── AboutView.vue                # 关于我
        ├── ProjectsView.vue             # 项目
        ├── ProjectsDetailView.vue       # 项目详情
        ├── CertificatesView.vue         # 证书成就
        └── ContactView.vue              # 联系我（mailto 邮件表单）
```

## 本地运行

前置条件：安装 [Node.js](https://nodejs.org/)（推荐 20 LTS），自带 npm。

```bash
npm install      # 安装依赖
npm run dev      # 启动开发服务器
```

浏览器打开 http://localhost:5173 即可看到页面，改代码会热更新。

## 从代码里学什么

1. `src/main.js`：应用从哪里开始，如何把 Pinia、Router 挂到 Vue 应用上。
2. `src/router/index.js`：路由表怎么定义；`() => import(...)` 是懒加载，页面多时首屏更快。
3. `src/stores/theme.js`：Pinia 的 state（`isDark`）、action（`toggle`），以及用 `watch` 把状态持久化到 localStorage。
4. `src/stores/projects.js`：getter（`featured`）和 action（`addProject`），在控制台可以试 `projectsStore.addProject({...})`。
5. `src/components/NavBar.vue`：`RouterLink` 导航 + `router-link-exact-active` 高亮当前页。
6. `src/assets/main.css`：CSS 变量实现瑞士极简编辑风与亮/暗主题，`html.dark` 由 theme store 控制。

## 构建产物

```bash
npm run build     # 生成 dist/ 静态文件
npm run preview   # 本地预览构建结果
```

`dist/` 就是可以上线的全部文件：HTML、CSS、JS、静态资源。

## 部署方案（选一种即可）

### 方案 A：GitHub Pages（免费，带自动部署）

1. 把代码推送到 GitHub 仓库（分支名 `main`）。
2. 仓库 Settings → Pages → Build and deployment → Source 选 **GitHub Actions**。
3. 仓库已自带 `.github/workflows/deploy-pages.yml`，每次 push 到 `main` 会自动构建并部署。

注意：如果你的页面地址是 `https://用户名.github.io/仓库名/` 这种子路径，需要把 `vite.config.js` 里注释掉的 `base` 取消注释，并改成你的仓库名。

### 方案 B：Vercel / Netlify（免费，零配置）

1. 在 Vercel / Netlify 上导入仓库（Gitee 仓库可先镜像到 GitHub）。
2. 构建命令填 `npm run build`，输出目录填 `dist`。
3. 平台会自动处理 SPA 回退，无需额外配置。

### 方案 C：自己的服务器（Docker + Nginx）

服务器上安装 Docker 后（完整步骤见 [docs/deploy-aliyun.md](docs/deploy-aliyun.md)，含 DNS 解析与 HTTPS 配置）：

```bash
docker build -t my-page .
docker run -d -p 8080:80 my-page
```

然后访问 `http://服务器IP:8080`。`nginx.conf` 已经配好 SPA 回退、静态资源缓存和 gzip。

## 常见问题

- **刷新子路由 404**：History 模式下，服务器需要把所有路径都回退到 `index.html`。本项目的 Nginx 和 GitHub Actions 方案已处理；Vercel / Netlify 自动处理。
- **部署后图片/样式 404**：多半是部署在子路径但没有设置 `base`。
- **Pinia 持久化**：本项目是手动读写 localStorage 演示原理；更复杂的项目可以了解 `pinia-plugin-persistedstate` 插件。

## 下一步练习建议

- 增加动态路由（如 `/projects/:id`）并读取路由参数。
- 用 store 保存表单数据，做本地留言板。
- 用 `fetch` 请求一个公开 API，练习加载态与错误处理。
- 接入 ESLint / 单元测试，把 CI 变成「代码检查 → 测试 → 部署」完整流水线。
