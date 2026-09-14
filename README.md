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
| 6 | 项目数据管理 | Pinia Store 演示 state / getter（`featured`）/ action（`addProject`） | `src/stores/projects.js` |
| 7 | 技能掌握度 | 「关于我」第 04 章的 6 条进度条，挂载后动画增长到实际值；偏好减少动效时直接显示最终值 | `src/views/AboutView.vue` |
| 8 | 学习旅程与教育背景 | 个人简介、学校专业、两阶段学习时间轴 | `src/views/AboutView.vue` |
| 9 | 联系与合作 | 无后端表单，提交时 `mailto:` 唤起邮件客户端；另有 Email / Gitee / GitHub 渠道与合作邀约 CTA | `src/views/ContactView.vue` |
| 10 | 滚动入场动画 | 自定义 `v-reveal` 指令，基于 IntersectionObserver，尊重 `prefers-reduced-motion` | `src/directives/reveal.js` |
| 11 | 首页视觉模块 | 超大背景水印字、按时段变化的问候语、滚动字幕、学习统计、服务预告、页内导航卡片 | `src/views/HomeView.vue` |
| 12 | 页面切换过渡 | `<Transition name="page" mode="out-in">` 包裹 `RouterView` | `src/App.vue` |
| 13 | SEO / 社交分享 | description/keywords、OpenGraph、Twitter Card、`sitemap.xml`、`robots.txt`、`og-image.png` | `index.html`、`public/` |
| 14 | PWA 素材（未接入） | `theme-color`、`apple-mobile-web-app-*` meta 已写在 `index.html`；`public/manifest.json` 会随构建产物输出，但 `index.html` 未写 `<link rel="manifest">`，浏览器不会加载 | `index.html`、`public/manifest.json` |
| 15 | 设计系统 | 瑞士极简编辑风：CSS 变量 + `.dark` 覆盖，无圆角、无阴影、细线分隔、等宽数字 | `src/assets/main.css` |
| 16 | 部署就绪 | Docker 多阶段构建 + Nginx（SPA 回退、`/assets/` 长缓存、gzip）已配好；阿里云部署文档齐全。另有一份 GitHub Pages 的 workflow，但触发分支为 `main`，与当前 `master` 分支不一致，需调整后才会运行 | `Dockerfile`、`nginx.conf`、`.github/workflows/deploy-pages.yml`、`docs/deploy-aliyun.md` |
| 17 | 滚动位置与兜底路由 | `scrollBehavior` 换页回顶部、前进/后退还原离开时的位置；`/skills` 旧链接重定向到 `/about`，未知路径兜底回首页而非白屏 | `src/router/index.js` |
| 18 | 社团经历 | 「关于我」05 章时间轴：大一（部员）、大二（实践部部长 · 基金会副部长），每条可配多张活动照 | `src/views/AboutView.vue`、`src/data/clubs.js` |
| 19 | 荣誉证书 | 「关于我」06 章横向条目：左侧证书名、右侧证书图，目前为 CET-4 / CET-6 | `src/views/AboutView.vue`、`src/data/certificates.js` |
| 20 | 图片占位与懒加载 | `MediaFrame` 组件：图片缺失时显示虚线占位框（不出现破图），有图时按原比例展示并懒加载 | `src/components/MediaFrame.vue` |

## 技术栈

- **Vue 3**：组合式 API + `<script setup>`，官方推荐写法
- **Vue Router 4**：多页面路由 + 路由级懒加载
- **Pinia 3**：状态管理，用主题切换和项目列表演示 state / getter / action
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
├── .github/workflows/deploy-pages.yml   # GitHub Pages 部署（触发分支为 main）
├── Dockerfile                           # Docker 部署（Node 构建 + Nginx 托管）
├── nginx.conf                           # Nginx 配置（SPA 回退 + 缓存 + gzip）
├── docs/deploy-aliyun.md                # 阿里云服务器部署指南
├── index.html                           # HTML 入口（SEO/OG/PWA meta + 防 FOUC 脚本）
├── vite.config.js                       # Vite 配置（@ 别名、dev server）
├── package.json
├── jsconfig.json                        # 编辑器识别 @/ 别名（仅 IDE 提示，不参与构建）
├── public
│   ├── favicon.svg                      # 站点图标
│   ├── og-image.png                     # 社交分享图
│   ├── manifest.json                    # PWA 清单（尚未在 index.html 中引用）
│   ├── robots.txt
│   └── sitemap.xml
└── src
    ├── main.js                          # 应用入口：注册 Pinia / Router / i18n + v-reveal 指令
    ├── App.vue                          # 根组件：NavBar + 带过渡的 RouterView + 页脚
    ├── assets
    │   ├── main.css                     # 全局样式（编辑风 + 亮/暗主题变量）
    │   ├── clubs                        # 社团活动照（year1-*、year2-*、org-*）
    │   └── certificates                 # 证书照片（cet4.jpg、cet6.jpg）
    ├── components
    │   ├── NavBar.vue                   # 顶栏：品牌链接 + 语言切换 + 主题切换
    │   └── MediaFrame.vue               # 图片框：有图等比展示，缺图显示占位框
    ├── data
    │   ├── clubs.js                     # 社团经历清单（时间段/职务/描述 key + 图片文件名）
    │   └── certificates.js              # 证书清单（名称 key + 图片文件名）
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

## 如何添加社团活动照与证书图片

「关于我」页的 05 社团经历、06 荣誉证书两章采用**清单约定式**管理图片：代码里已经写好条目，只要把图片按下面的文件名放进对应目录（支持 `.jpg` / `.jpeg` / `.png` / `.webp`），页面就会自动显示；没放图片的位置显示虚线占位框，不会出现破图。

| 板块 | 目录 | 文件名 | 对应内容 |
| --- | --- | --- | --- |
| 社团经历 | `src/assets/clubs/` | `year1-sports-meet.jpg` | 大一 · 部员（院运会） |
| 社团经历 | `src/assets/clubs/` | `year2-appointment-letter.jpg` | 大二 · 实践部部长（副部长聘书） |
| 社团经历 | `src/assets/clubs/` | `org-training.jpg` | 大二 · 团学组织培训 |
| 社团经历 | `src/assets/clubs/` | `org-annual-assessment.jpg` | 大二 · 团学组织年度考核 |
| 荣誉证书 | `src/assets/certificates/` | `cet4.jpg` | CET-4 四级证书 |
| 荣誉证书 | `src/assets/certificates/` | `cet6.jpg` | CET-6 六级证书 |

注意事项：

- 文件名必须完全一致（区分大小写），格式不同请改文件名而不是改扩展名以外的部分，例如统一用 `.jpg`。
- 图片放在 `src/assets/` 下，会随构建打包并带上哈希文件名，天然获得长期缓存。
- 一条经历可以配多张图：把文件名加进 `src/data/clubs.js` 里对应条目的 `files` 数组即可（多图自动排成两列）；调整某张图属于大一还是大二，只需在两条的 `files` 之间移动文件名。
- 想新增一条经历或证书，改 `src/data/clubs.js` / `src/data/certificates.js` 里的清单即可；文案写在 `src/locales/zh-CN.js` 与 `src/locales/en.js`。
- 上传前请自行压缩并打码（证书照片含姓名、准考证号等个人信息），建议单张宽边不超过 1600px、体积小于 500KB。
- 图片放进目录后需要重新运行 `npm run dev` 或重新构建才会生效（清单在构建时扫描目录）。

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
4. `src/stores/projects.js`：getter（`featured`）和 action（`addProject`）作为 state/getter/action 的完整写法演示，目前没有任何组件调用它们，改动不会反映到页面上。
5. `src/components/NavBar.vue`：sticky 顶栏只有品牌 `RouterLink`（指向 `/`）+ 语言切换 + 主题切换三个元素；页面跳转目前由首页的导航卡片承担，没有全站菜单，也没有 `router-link-active` 高亮样式。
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

注意：

- workflow 的触发分支写的是 `main`，而本仓库当前分支是 `master`，不改 `branches` 或分支名的话这个 workflow 不会被触发。
- 如果你的页面地址是 `https://用户名.github.io/仓库名/` 这种子路径，需要把 `vite.config.js` 里注释掉的 `base` 取消注释，并改成你的仓库名。
- GitHub Pages 不会自动做 SPA History 回退，直接访问 `/projects/1` 会 404，需要额外处理（例如复制 `index.html` 为 `404.html`）。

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

- **刷新子路由 404**：History 模式下，服务器需要把所有路径都回退到 `index.html`。本项目的 Nginx（`nginx.conf` 的 `try_files`）已处理，Vercel / Netlify 自动处理；GitHub Pages 不会自动回退，需自行添加 `404.html` 之类的方案。
- **部署后图片/样式 404**：多半是部署在子路径但没有设置 `base`。
- **Pinia 持久化**：本项目是手动读写 localStorage 演示原理；更复杂的项目可以了解 `pinia-plugin-persistedstate` 插件。

## 下一步练习建议

- 把项目数据从硬编码改成 `fetch` 远端 JSON 或 Markdown，练习加载态与错误处理。
- 用 store 保存表单数据，做本地留言板。
- 接入 ESLint / 单元测试，把 CI 变成「代码检查 → 测试 → 部署」完整流水线。
