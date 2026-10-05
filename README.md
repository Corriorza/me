# Corriorza 的个人主页

[![Gitee](https://img.shields.io/badge/Gitee-仓库-blue)](https://gitee.com/Corriorza/me)

一个基于 **Vue 3 + Vue Router + Pinia + Vite** 的个人主页，采用瑞士极简编辑风（Editorial / Swiss）设计，用来走通 **代码 → 构建 → 部署** 的完整流程。

## 相关链接

- **站点域名**：https://qhj.asia
- **源码仓库（Gitee）**：https://gitee.com/Corriorza/me
- 克隆仓库：`git clone https://gitee.com/Corriorza/me.git`
- 氢价预测研究项目：https://gitee.com/Corriorza/hydrogen-price-prediction

## 功能清单

| # | 功能 | 说明 | 实现位置 |
| --- | --- | --- | --- |
| 1 | 多页面路由 | 首页 / 关于我 / 项目 / 项目详情 / 联系我，除首页外全部路由级懒加载 | `src/router/index.js` |
| 2 | 亮/暗主题切换 | Pinia Store 管理，localStorage 持久化；`index.html` 内联脚本在首屏渲染前应用主题，无闪烁（FOUC） | `src/stores/theme.js`、`index.html` |
| 3 | 中英双语 | vue-i18n（Composition API 模式），默认中文，导航栏一键切换并持久化，同步 `<html lang>` | `src/locales/`、`src/components/NavBar.vue` |
| 4 | 项目时间轴 | 按 Store 数组顺序展示项目，含日期、简介、标签，标题可点进详情 | `src/views/ProjectsView.vue` |
| 5 | 项目详情页 | 动态路由 `/projects/:id`，含 Gitee 外链与「项目不存在」空状态 | `src/views/ProjectsDetailView.vue` |
| 6 | 项目数据管理 | Pinia Store 集中管理项目列表（state），供项目页与详情页读取 | `src/stores/projects.js` |
| 7 | 技能掌握度 | 「关于我」第 04 章的 6 条进度条，滚动进入视口后动画增长到实际值；偏好减少动效时直接显示最终值 | `src/views/AboutView.vue` |
| 8 | 学习旅程与教育背景 | 个人简介、学校专业、两阶段学习时间轴 | `src/views/AboutView.vue` |
| 9 | 联系与合作 | 无后端表单，提交时 `mailto:` 唤起邮件客户端；另有 Email / Gitee / GitHub 渠道与合作邀约 CTA | `src/views/ContactView.vue` |
| 10 | 滚动入场动画 | 自定义 `v-reveal` 指令，基于 IntersectionObserver，尊重 `prefers-reduced-motion` | `src/directives/reveal.js` |
| 11 | 首页视觉模块 | 超大背景水印字、按时段变化的问候语、滚动字幕、学习统计、服务预告、页内导航卡片 | `src/views/HomeView.vue` |
| 12 | 页面切换过渡 | `<Transition name="page" mode="out-in">` 包裹 `RouterView` | `src/App.vue` |
| 13 | SEO / 社交分享 | description/keywords、OpenGraph、Twitter Card、`sitemap.xml`、`robots.txt`、`og-image.png`；切换语言时同步更新 `<title>` 与 meta | `index.html`、`src/App.vue`、`public/` |
| 14 | PWA 基础 | `index.html` 已引用 `manifest.json`，含 `theme-color`、`apple-mobile-web-app-*` meta 与 standalone 配置；图标目前为 SVG，Android 安装如需更佳兼容可再补 192/512 PNG | `index.html`、`public/manifest.json` |
| 15 | 设计系统 | 瑞士极简编辑风：CSS 变量 + `.dark` 覆盖，无圆角、无阴影、细线分隔、等宽数字 | `src/assets/main.css` |
| 16 | 部署就绪 | Docker 多阶段构建（含 `.dockerignore`）+ Nginx（SPA 回退、`/assets/` 长缓存、gzip）；GitHub Pages workflow 在 `main` / `master` 上触发，并生成 `404.html` 做 SPA 回退；阿里云部署文档含 Docker 与宿主机 Nginx 两种方式 | `Dockerfile`、`.dockerignore`、`nginx.conf`、`.github/workflows/deploy-pages.yml`、`docs/deploy-aliyun.md` |
| 17 | 滚动位置与兜底路由 | `scrollBehavior` 换页回顶部、前进/后退还原离开时的位置；`/skills` 旧链接重定向到 `/about`，未知路径兜底回首页而非白屏 | `src/router/index.js` |

## 技术栈

- **Vue 3**：组合式 API + `<script setup>`，官方推荐写法
- **Vue Router 4**：多页面路由 + 路由级懒加载
- **Pinia 3**：状态管理，主题切换（state + action）与项目列表各用一个 Store
- **vue-i18n 11**：中英双语文案（`legacy: false`，Composition API 模式）
- **Vite**：开发服务器与生产构建

## 页面内容

| 页面 | 路径 | 内容 |
| --- | --- | --- |
| 首页 | `/` | 时段问候语、学习统计、滚动字幕、服务预告、页内导航卡片 |
| 关于我 | `/about` | 个人简介、教育背景、两阶段学习旅程时间轴、技能掌握度进度条 |
| 项目 | `/projects` | 项目发展历程时间轴（含日期、简介、标签） |
| 项目详情 | `/projects/:id` | 单项目详情、标签、Gitee 外链，找不到时显示空状态 |
| 联系我 | `/contact` | 名字 + 留言，提交后唤起邮件客户端；渠道链接与合作邀约 |

## 目录结构

```text
.
├── .github/workflows/deploy-pages.yml   # GitHub Pages 部署（main / master 触发，含 404.html 回退）
├── .dockerignore                        # 排除 node_modules / dist / .git 等，加快构建
├── .editorconfig                        # 统一缩进 / 换行 / 编码
├── .gitattributes                       # 统一换行符为 LF
├── .gitignore                           # 忽略依赖、产物与本地工具文件
├── Dockerfile                           # Docker 部署（Node 构建 + Nginx 托管）
├── nginx.conf                           # Nginx 配置（SPA 回退 + 缓存 + gzip）
├── docs/deploy-aliyun.md                # 阿里云服务器部署指南
├── 部署上线说明.md                      # 阿里云部署上线操作手册（推荐先看）
├── deploy.sh                            # 本地一键构建 + 上传到服务器
├── docker-compose.yml                   # Docker Compose 部署配置
├── index.html                           # HTML 入口（SEO/OG/PWA meta + 防 FOUC 脚本）
├── vite.config.js                       # Vite 配置（@ 别名、dev server）
├── package.json
├── jsconfig.json                        # 编辑器识别 @/ 别名（仅 IDE 提示，不参与构建）
├── LICENSE                              # Academic Free License v3.0
├── public
│   ├── favicon.svg                      # 站点图标
│   ├── og-image.png                     # 社交分享图
│   ├── manifest.json                    # PWA 清单（已在 index.html 引用）
│   ├── robots.txt
│   └── sitemap.xml
└── src
    ├── main.js                          # 应用入口：注册 Pinia / Router / i18n + v-reveal 指令
    ├── App.vue                          # 根组件：NavBar + 带过渡的 RouterView + 页脚，并同步 SEO meta
    ├── assets
    │   └── main.css                     # 全局样式（编辑风 + 亮/暗主题变量）
    ├── components
    │   └── NavBar.vue                   # 顶栏：品牌链接 + 语言切换 + 主题切换
    ├── data
    │   └── services.js                  # 首页 / 联系页共用的服务清单
    ├── directives/reveal.js             # v-reveal 指令（IntersectionObserver 淡入）
    ├── locales                          # 中英文案（vue-i18n）
    │   ├── i18n.js
    │   ├── zh-CN.js
    │   └── en.js
    ├── router/index.js                  # 路由表（含懒加载）
    ├── stores
    │   ├── theme.js                     # 主题 Store（localStorage 持久化）
    │   └── projects.js                  # 项目列表 Store
    └── views
        ├── HomeView.vue                 # 首页
        ├── AboutView.vue                # 关于我
        ├── ProjectsView.vue             # 项目
        ├── ProjectsDetailView.vue       # 项目详情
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
4. `src/stores/projects.js`：最小 Store 写法——用 `ref` 保存项目列表并 `return` 出去；想练手可以自己加 getter（按标签筛选）或 action（新增项目）。
5. `src/components/NavBar.vue`：sticky 顶栏只有品牌 `RouterLink`（指向 `/`）+ 语言切换 + 主题切换三个元素；页面跳转目前由首页的导航卡片承担，没有全站菜单，也没有 `router-link-active` 高亮样式。
6. `src/assets/main.css`：CSS 变量实现瑞士极简编辑风与亮/暗主题，`html.dark` 由 theme store 控制。
7. `src/App.vue`：用 `watch(locale)` 在切换语言时同步 `<title>` 与 description / OpenGraph / Twitter meta，避免「页面文案变了、分享摘要没变」。
8. `src/data/services.js`：把首页与联系页重复的服务清单抽成单一数据源，改一处两处同时生效。

## 构建产物

```bash
npm run build     # 生成 dist/ 静态文件
npm run preview   # 本地预览构建结果
```

`dist/` 就是可以上线的全部文件：HTML、CSS、JS、静态资源。

## 部署方案（选一种即可）

> 阿里云 ECS 的完整操作步骤（安全组、DNS、Nginx、Docker、备案、HTTPS、排错）见 [部署上线说明.md](部署上线说明.md)。

### 方案 A：GitHub Pages（免费，带自动部署）

1. 把代码推送到 GitHub 仓库。
2. 仓库 Settings → Pages → Build and deployment → Source 选 **GitHub Actions**。
3. 仓库已自带 `.github/workflows/deploy-pages.yml`，push 到 `main` 或 `master` 都会自动构建并部署。

注意：

- workflow 会在构建后把 `index.html` 复制成 `404.html`，GitHub Pages 下直接访问 `/projects/1` 等子路由也能回退到 SPA，不会 404。
- 如果你的页面地址是 `https://用户名.github.io/仓库名/` 这种子路径，需要把 `vite.config.js` 里注释掉的 `base` 取消注释，并改成你的仓库名。
- Gitee 仓库需先镜像或推送到 GitHub，才能使用这个 workflow。

### 方案 B：Vercel / Netlify（免费，零配置）

1. 在 Vercel / Netlify 上导入仓库（Gitee 仓库可先镜像到 GitHub）。
2. 构建命令填 `npm run build`，输出目录填 `dist`。
3. 平台会自动处理 SPA 回退，无需额外配置。

### 方案 C：自己的服务器（Docker + Nginx）

服务器上安装 Docker 后（完整步骤见 [部署上线说明.md](部署上线说明.md) 与 [docs/deploy-aliyun.md](docs/deploy-aliyun.md)）：

```bash
# 推荐：用仓库自带的 docker-compose.yml，一条命令完成构建与启动/更新
docker compose up -d --build

# 或手动
docker build -t corriorza-page .
docker run -d --name corriorza-page --restart unless-stopped -p 80:80 corriorza-page
```

然后访问 `http://服务器IP`（若 80 端口已被占用，可把映射改成 `-p 8080:80`）。`nginx.conf` 已经配好 SPA 回退、静态资源缓存和 gzip。

## 常见问题

- **刷新子路由 404**：History 模式下，服务器需要把所有路径都回退到 `index.html`。本项目的 Nginx（`nginx.conf` 的 `try_files`）已处理，Vercel / Netlify 自动处理；GitHub Pages 由 workflow 生成的 `404.html` 兜底。
- **部署后图片/样式 404**：多半是部署在子路径但没有设置 `base`。
- **Pinia 持久化**：本项目是手动读写 localStorage 演示原理；更复杂的项目可以了解 `pinia-plugin-persistedstate` 插件。

## 下一步练习建议

- 把项目数据从硬编码改成 `fetch` 远端 JSON 或 Markdown，练习加载态与错误处理。
- 给 `projects` store 加一个按标签筛选的 getter 和新增项目的 action，并接到页面上。
- 用 store 保存表单数据，做本地留言板。
- 接入 ESLint / 单元测试，把 CI 变成「代码检查 → 测试 → 部署」完整流水线。
