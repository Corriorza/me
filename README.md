# Corriorza · 求职作品集（me）

一个基于 **Vue 3 + Vue Router + Pinia + vue-i18n + Vite** 的个人求职作品集。

它不是按“技能百分比”展示自己，而是围绕 **AI 产品应用 / 数据分析 / 产品运营 / 数据化运营（主投）** 与 **商业分析 / 业务分析（备选）**，用案例讲清：我承担了什么、做了什么、结果是什么、边界在哪里。

## 相关链接

- 站点域名：https://qhj.asia （已部署上线，HTTPS 已启用）
- 源码仓库（Gitee）：https://gitee.com/Corriorza/me
- 克隆仓库：`git clone https://gitee.com/Corriorza/me.git`

## 页面与功能

| 页面 | 路径 | 内容 |
| --- | --- | --- |
| 首页 | `/` | 求职定位、候选人档案卡、三条代表证据、工作方式、联系入口 |
| 项目档案 | `/projects` | 五个项目，可按「分析与建模 / 产品与运营 / 工程与实现」筛选 |
| 案例详情 | `/projects/:id` | 角色、项目阶段、关键指标、结构化正文、局限说明与相关链接 |
| 关于我 | `/about` | 求职方向、能力—证据矩阵、教育背景与课程底座 |
| 联系我 | `/contact` | 邮箱（`mailto:`）、代码平台链接与优先关注方向 |

通用能力：

- **中英双语**：界面文案与项目正文均可切换，语言写入 `localStorage`。
- **亮 / 暗主题**：Pinia 管理状态；`index.html` 在首屏前应用主题，减少闪烁。
- **响应式布局**：桌面三列证据卡在移动端转为纵向阅读；顶部导航在窄屏重排。
- **无障碍细节**：键盘焦点可见、导航 `aria-current`、筛选按钮 `aria-pressed`、尊重 `prefers-reduced-motion`。
- **SEO / PWA 基础**：动态标题与描述、OpenGraph、Twitter Card、`sitemap.xml`、`robots.txt`、`manifest.json`。
- **部署与上线**：已部署至 https://qhj.asia（阿里云 ECS + 宿主机 Nginx，SPA 回退、静态资源缓存、gzip、Let's Encrypt HTTPS 与 HTTP 自动跳转）；仓库保留 Dockerfile、docker-compose 与部署说明。

## 五个案例与事实口径

项目内容集中在 [`src/data/projects.js`](src/data/projects.js)，页面不重复硬编码文案。

| id | 项目 | 展示重点 | 必须保留的事实边界 |
| --- | --- | --- | --- |
| `hydrogen-price` | 氢价时间序列预测 | 导师课题；负责 Python 实现与实验；生产侧测试 RMSE 0.0747、R² 0.9285；消费侧与 Holt-Winters 基本持平 | 论文仍是草稿，不写作者身份、投稿或录用；不宣称全面超越基线 |
| `qhj-campus` | 青航迹 QHJ | 校园内容引流 → 社团 / 商家入驻；产品 UI、前后端架构、业务逻辑 | AI 辅助实现，不是手写全栈；客户端多数页面仍为本地 mock，三端未完整联调，未正式上线 |
| `lottery-mini-program` | 抽奖营销小程序 | 实际业务需求；前端 UI 设计与功能开发；已上线 | 协作项目；没有可公开的用户数、核销量或转化率，不编造运营数字 |
| `erp-cashflow` | ERP 沙盘现金流原型 | 业务规则拆解、功能定义、AI 协作迭代；把“利润 ≠ 现金”做成可演示工具 | 课程作品、AI 辅助实现；回归是样本内校准，不作为手写 Python 或算法能力证明 |
| `me-portfolio` | me 求职作品集 | 信息架构与前端实现；用证据替代自评；已部署上线至 https://qhj.asia | 不虚构访问量、转化率或运营数据 |

### 新增或修改项目

1. 在 `src/data/projects.js` 的 `projects` 数组新增或修改记录；
2. 文案字段使用 `{ zh: '中文', en: 'English' }`，技术标签可直接使用字符串数组；
3. 更新 `public/sitemap.xml`；
4. 运行 `npm run build`，重新预览并检查桌面、移动端、中英文与暗色模式。

## 技术栈

- Vue 3（`<script setup>`）
- Vue Router 4（路由级懒加载、HTML5 History）
- Pinia 3（主题状态、项目数据访问）
- vue-i18n 11（Composition API、双语项目内容）
- Vite 6

## 目录结构

```text
.
├── docs/deploy-aliyun.md          # 阿里云部署参考
├── public/                        # 图标、PWA manifest、robots、sitemap、分享图
├── src
│   ├── assets/main.css            # 编辑设计系统与响应式样式
│   ├── components/NavBar.vue      # 品牌、页面导航、语言、主题
│   ├── data/projects.js           # 五个项目的双语结构化内容
│   ├── directives/reveal.js       # IntersectionObserver 入场动效
│   ├── locales/                   # 界面文案 zh-CN / en
│   ├── router/index.js            # 路由表
│   ├── stores/                    # theme / projects
│   ├── utils/localize.js          # 双语字段读取
│   └── views/                     # Home / Projects / Detail / About / Contact
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
└── vite.config.js
```

## 本地开发

需要 Node.js 20+。

```bash
npm install
npm run dev       # 本地开发
npm run build     # 生成 dist/
npm run preview   # 本地预览构建产物
```

部署参考：[部署上线说明](部署上线说明.md) 与 [docs/deploy-aliyun.md](docs/deploy-aliyun.md)。当前线上为宿主机 Nginx 方式，更新时在 Git Bash 执行 `bash deploy.sh root@39.96.166.16` 即可重新构建并上传 `dist/`。

## 下一步

- 简历定稿后，在 `public/` 放置单页 PDF 并在首页与导航加入下载入口；
- 抽奖小程序如已获商家授权，可补充脱敏的真实界面截图；
- QHJ 先收窄一条完整业务链路并完成联调后，再更新项目阶段与主页证据。
