// 作品集内容单一数据源。
// 每条记录同时保存中英文，事实口径以当前可核对的材料为边界：
// - 科研：负责实现与实验，论文为草稿；
// - QHJ：产品/架构/业务逻辑实践，AI 辅助实现，尚未完成三端联调上线；
// - 抽奖小程序：已上线，负责前端 UI 设计与功能开发；
// - ERP：课程作品，AI 辅助实现，不作为手写代码或算法能力证明。
export const projects = [
  {
    id: 'hydrogen-price',
    number: '01',
    tracks: ['analysis'],
    primaryTrack: 'analysis',
    featured: true,
    date: { zh: '2025.10 — 至今', en: 'Oct 2025 — Present' },
    title: {
      zh: '氢价预测：让模型理解市场结构的变化',
      en: 'Hydrogen price forecasting: helping models understand regime shifts',
    },
    shortTitle: {
      zh: '氢价时间序列预测',
      en: 'Hydrogen price forecasting',
    },
    summary: {
      zh: '参与导师氢能经济课题，负责 Python 实现与实验。围绕非平稳的氢价周度序列，用 PELT 变点检测与 Stacking 集成学习，尝试识别市场结构变化并改进预测。',
      en: 'A faculty research project on non-stationary weekly hydrogen prices. Responsible for the Python implementation and experiments, combining PELT change-point detection with Stacking to identify structural shifts and improve forecasts.',
    },
    role: {
      zh: '参与导师课题 · 负责 Python 实现与实验',
      en: 'Faculty research project · Python implementation and experiments',
    },
    type: {
      zh: '导师课题 / 时间序列研究',
      en: 'Faculty research / Time-series study',
    },
    status: {
      zh: '在研 · 论文草稿',
      en: 'In progress · Draft manuscript',
    },
    tags: ['Python', 'PELT', 'Stacking', 'Time Series'],
    proofValue: '0.0747',
    proofLabel: {
      zh: '生产侧测试集 RMSE · 基线 0.0793',
      en: 'Production test RMSE · baseline 0.0793',
    },
    metrics: [
      {
        value: '221',
        label: { zh: '个周度价格样本', en: 'weekly price observations' },
      },
      {
        value: '2',
        label: {
          zh: '生产侧 / 消费侧独立实验',
          en: 'independent experiments: supply and consumption',
        },
      },
      {
        value: '0.9285',
        label: { zh: '生产侧测试集 R²', en: 'production test R²' },
      },
    ],
    sections: [
      {
        no: '01',
        title: { zh: '问题与数据', en: 'Question and data' },
        paragraphs: [
          {
            zh: '研究对象是中国氢价的生产侧与消费侧周度序列。现有实验记录覆盖 2021-09-03 至 2025-11-26，共 221 个样本点。',
            en: 'The study examines weekly hydrogen price series on both the production and consumption sides. The current experiment records cover 3 September 2021 to 26 November 2025, with 221 weekly observations.',
          },
          {
            zh: '这类价格序列并不像平稳的随机波动。均值漂移和结构性突变，会让“历史规律”在新的市场阶段失效。因此工作重点不是再堆一个更复杂的模型，而是先让模型识别：市场处在什么状态。',
            en: 'These prices do not behave like stationary random noise. Mean shifts and structural breaks can make historical patterns fail in a new market regime. The goal was therefore not to stack yet another complex model, but to let the model recognise what regime the market is in first.',
          },
        ],
      },
      {
        no: '02',
        title: { zh: '我的工作', en: 'What I did' },
        paragraphs: [
          {
            zh: '作为导师课题的参与成员，我负责 Python 侧的模型实现与实验组织，并围绕实验结果持续迭代。',
            en: 'As a member of the faculty research project, I was responsible for the Python implementation and experiment workflow, and iterated on the models based on the results.',
          },
        ],
        bullets: [
          {
            zh: '用 PELT 在扩张窗口内检测差分序列的变点，构造市场体制标签。',
            en: 'Use PELT inside expanding windows to detect change points in differenced series and construct regime labels.',
          },
          {
            zh: '以异质基学习器生成元特征，再用分体制的 BayesianRidge 元学习器融合预测，并比较硬分配、软分配与混合策略。',
            en: 'Generate meta-features from heterogeneous base learners, then blend forecasts with regime-specific BayesianRidge meta-models; compare hard, soft and hybrid allocation.',
          },
          {
            zh: '完成生产侧与消费侧的基线对比、缓冲区 / 合并 / 混合策略的消融，以及 DM 检验等稳健性检查。',
            en: 'Run production and consumption baselines, ablations on buffering, merging and hybrid allocation, plus robustness checks such as Diebold–Mariano tests.',
          },
        ],
      },
      {
        no: '03',
        title: {
          zh: '实验结果，和它没有证明的事',
          en: 'Results, and what they do not prove',
        },
        paragraphs: [
          {
            zh: '从现有 notebook 输出看，生产侧测试集上 PELT-Stacking 的 RMSE 为 0.0747、R² 为 0.9285，相比 ARIMA 与 Holt-Winters 的 RMSE 0.0793 有改善。',
            en: 'Existing notebook outputs show that on the production-side test set, PELT-Stacking reaches RMSE 0.0747 and R² 0.9285, improving on the RMSE of 0.0793 from ARIMA and Holt-Winters.',
          },
          {
            zh: '但消费侧的结果几乎是平手：PELT-Stacking RMSE 0.2465，Holt-Winters 0.2466。方向准确率的定义也不稳定，样本量只有 221 个周度点。与其说“全面超越”，更准确的结论是：体制感知在小样本、非平稳场景里有解释价值，但收益依赖数据侧别与评价指标。',
            en: 'But the consumption side is essentially a tie: PELT-Stacking RMSE 0.2465 versus Holt-Winters 0.2466. Directional accuracy is unstable across definitions, and the sample contains only 221 weekly points. Rather than claiming across-the-board improvement, the more accurate conclusion is that regime awareness has explanatory value for small, non-stationary samples; the gain depends on the side of the market and the chosen metric.',
          },
          {
            zh: '论文目前仍是草稿，因此这里不把它列为已发表成果。',
            en: 'The manuscript is still a draft and is not presented here as a published paper.',
          },
        ],
        comparison: {
          title: {
            zh: '生产侧测试集 RMSE（越低越好）',
            en: 'Production test set RMSE (lower is better)',
          },
          items: [
            { label: 'PELT-Stacking', value: 0.0747, display: '0.0747', highlight: true },
            { label: 'ARIMA', value: 0.0793, display: '0.0793' },
            { label: 'Holt-Winters', value: 0.0793, display: '0.0793' },
          ],
          note: {
            zh: '消费侧：PELT-Stacking 0.2465 vs. Holt-Winters 0.2466，基本持平。',
            en: 'Consumption side: PELT-Stacking 0.2465 vs. Holt-Winters 0.2466 — essentially tied.',
          },
        },
      },
    ],
  },
  {
    id: 'qhj-campus',
    number: '02',
    tracks: ['product'],
    primaryTrack: 'product',
    featured: true,
    date: { zh: '2025.12 — 2026.10', en: 'Dec 2025 — Oct 2026' },
    title: {
      zh: '青航迹 QHJ：用校园内容，连接社团与商家',
      en: 'QHJ: using campus content to connect clubs and local merchants',
    },
    shortTitle: {
      zh: 'QHJ 校园内容与商户平台',
      en: 'QHJ campus content platform',
    },
    summary: {
      zh: '面向高校的内容社区与供给服务平台。用论坛、校园资讯和互助内容聚集学生注意力，再为社团活动与周边商家提供曝光、入驻和触达学生的入口。',
      en: 'A campus content community and supply-side service platform. Forums, campus news and mutual-aid content gather student attention; clubs and nearby merchants gain exposure, an onboarding path and a way to reach students.',
    },
    role: {
      zh: '产品设计 · 前后端架构 · 业务逻辑（AI 辅助实现）',
      en: 'Product design · front-end and back-end architecture · business logic (AI-assisted implementation)',
    },
    type: {
      zh: '产品与架构实践 / AI 辅助原型',
      en: 'Product and architecture practice / AI-assisted prototype',
    },
    status: {
      zh: '原型阶段 · 待完整联调部署',
      en: 'Prototype stage · awaiting full integration and deployment',
    },
    tags: ['Product', 'Business Logic', 'Architecture', 'AI Prototype', 'Flutter'],
    proofValue: { zh: '3 端', en: '3 ends' },
    proofLabel: {
      zh: 'Flutter 客户端 · 管理后台 · Spring Boot 后端（代码原型）',
      en: 'Flutter client · admin console · Spring Boot backend (code prototype)',
    },
    metrics: [
      {
        value: '3',
        label: {
          zh: '端产品原型：Flutter 客户端、Vue 管理后台、Spring Boot 后端',
          en: 'prototype ends: Flutter client, Vue admin console, Spring Boot backend',
        },
      },
      {
        value: '17',
        label: {
          zh: '个客户端业务域（代码结构）',
          en: 'client-side business domains in code',
        },
      },
      {
        value: { zh: '双边', en: '2-sided' },
        label: {
          zh: '学生内容侧 ↔ 社团 / 商家供给侧',
          en: 'student content side ↔ club and merchant supply side',
        },
      },
    ],
    sections: [
      {
        no: '01',
        title: { zh: '业务判断：先有注意力，再有入驻', en: 'The bet: attention first, onboarding second' },
        paragraphs: [
          {
            zh: 'QHJ 的起点不是“再做一个二手交易平台”，而是一个校园双边市场的假设：学生不会为了广告主动打开一个新 App，但会因为内容、同学活动和具体需求留下来。',
            en: 'QHJ did not start as another second-hand marketplace. Its product hypothesis is a two-sided campus market: students will not open a new app for ads, but they will stay for content, peer activity and concrete needs.',
          },
          {
            zh: '因此产品把论坛、校园资讯、互助与闲置内容放在获客与留存的前端；当学生注意力形成后，社团能用活动触达成员，周边商家能用推广、优惠或服务被看见，进而产生入驻与经营动力。',
            en: 'Forums, campus news, mutual aid and idle-item content therefore sit at the front of acquisition and retention. Once student attention forms, clubs can reach members through activities, and nearby merchants can be discovered through promotions, offers or services. That creates the incentive to join the platform and operate on it.',
          },
        ],
        steps: [
          {
            no: '01',
            title: { zh: '内容触达', en: 'Content reach' },
            desc: {
              zh: '论坛、资讯、互助与闲置信息提供打开理由',
              en: 'Forums, news, mutual aid and idle items give students a reason to open the app',
            },
          },
          {
            no: '02',
            title: { zh: '注意力沉淀', en: 'Attention builds' },
            desc: {
              zh: '浏览、互动与同学关系形成使用习惯',
              en: 'Browsing, interaction and peer ties build a habit',
            },
          },
          {
            no: '03',
            title: { zh: '供给被看见', en: 'Supply gets discovered' },
            desc: {
              zh: '社团活动与商家推广进入学生视野',
              en: 'Club activities and merchant offers enter the student feed',
            },
          },
          {
            no: '04',
            title: { zh: '入驻与转化', en: 'Onboard and convert' },
            desc: {
              zh: '社团 / 商家申请入驻，学生报名或咨询',
              en: 'Clubs and merchants join; students sign up or enquire',
            },
          },
        ],
      },
      {
        no: '02',
        title: { zh: '我的职责', en: 'What I owned' },
        paragraphs: [
          {
            zh: '我负责产品 UI 设计、前后端架构与业务逻辑，把角色、页面、流程与核心规则整理成可开发的方案。',
            en: 'I defined the UI, front-end and back-end architecture, and business logic, turning roles, pages, workflows and core rules into an implementable plan.',
          },
          {
            zh: '代码实现主要借助 AI 编程工具完成。我通过自然语言描述目标、规则与修改意见来迭代界面和功能，也能读懂代码：这反映的是产品拆解与 AI 协作能力，而不是我本人手写前后端的工程经历。',
            en: 'Implementation was mainly carried out with AI coding tools. I iterated on interfaces and features through natural-language goals, rules and change requests, and I can read code: this reflects product breakdown and AI collaboration, not a claim to have hand-written the full stack.',
          },
        ],
      },
      {
        no: '03',
        title: { zh: '系统拆解', en: 'How the system is put together' },
        paragraphs: [
          {
            zh: '客户端以 Flutter 实现，按 17 个业务域组织，使用 Bloc、GetIt 与 GoRouter。管理后台基于 Vue 3、Element Plus、Pinia 与 ECharts，覆盖用户、活动、审核、报表和交易等页面。',
            en: 'The client is built with Flutter across 17 business domains, using Bloc, GetIt and GoRouter. The admin console uses Vue 3, Element Plus, Pinia and ECharts for users, activities, moderation, reports and transactions.',
          },
          {
            zh: '后端代码包含 Spring Boot + MyBatis-Plus 的单体版本，也有一版 Spring Cloud 微服务探索。它们说明系统边界已经画出来，但并不等于全部模块都已稳定联调。',
            en: 'The backend includes a Spring Boot + MyBatis-Plus monolith and an exploratory Spring Cloud microservice version. They show that system boundaries were defined; they do not mean every module is integrated and stable.',
          },
        ],
      },
      {
        no: '04',
        title: { zh: '做到哪，没做到哪', en: 'Current stage and next step' },
        paragraphs: [
          {
            zh: '客户端代码与界面原型已经成型，但开发版 README 明确说明多数页面目前仍由本地 mock 数据驱动；管理后台页面已有实现，后端也有代码，但尚未验证三端完整闭环，更没有正式上线数据。',
            en: 'The client code and UI prototype are in place, but the development README states that most pages are still driven by local mock data. The admin pages and backend code also exist, yet the three ends have not completed an integrated loop, and there are no launch metrics.',
          },
          {
            zh: '因此它现在最适合作为一份产品设计与架构实践，而不是“已落地平台”的业绩证明。继续推进时，我会先收窄到一条可验证的主链路：学生浏览内容 → 进入社团 / 商家页 → 提交报名或咨询；社团 / 商家提交入驻 → 管理后台审核。',
            en: 'It is therefore best presented as product design and architecture practice, not as a launched platform. The next step is to narrow the scope to one testable journey: student browses content → opens a club or merchant page → signs up or enquires; club or merchant applies to join → admin reviews.',
          },
        ],
      },
    ],
  },
  {
    id: 'lottery-mini-program',
    number: '03',
    tracks: ['product', 'engineering'],
    primaryTrack: 'product',
    featured: true,
    date: { zh: '2025 — 2026', en: '2025 — 2026' },
    title: {
      zh: '抽奖营销小程序：把一次促销做成可用的工具',
      en: 'Lottery marketing mini-program: turning a promotion into a usable tool',
    },
    shortTitle: {
      zh: '抽奖营销小程序',
      en: 'Lottery marketing mini-program',
    },
    summary: {
      zh: '源于舍友家庭美容美业门店的真实需求。负责前端 UI 设计与功能开发，项目已上线并用于实际业务场景。',
      en: 'Started from a real need at my roommate\'s family beauty business. I was responsible for front-end UI design and feature development. The mini-program is live and used in an actual business.',
    },
    role: {
      zh: '前端 UI 设计 · 功能开发',
      en: 'Front-end UI design · feature development',
    },
    type: {
      zh: '协作项目 / 微信小程序 · 云开发',
      en: 'Collaborative project / WeChat Mini Program · Cloud Development',
    },
    status: {
      zh: '已上线 · 实际业务使用',
      en: 'Live · used in a real business',
    },
    tags: ['WeChat Mini Program', 'UI Design', 'Feature Dev', 'CloudBase'],
    proofValue: 'LIVE',
    proofLabel: {
      zh: '已上线 · 用于实际门店业务',
      en: 'Live · used in a real store business',
    },
    metrics: [
      {
        value: { zh: '已上线', en: 'LIVE' },
        label: { zh: '实际门店业务使用', en: 'used in a real store business' },
      },
      {
        value: 'C + B',
        label: {
          zh: '顾客参与端与商家管理端',
          en: 'customer participation and merchant management',
        },
      },
      {
        value: { zh: 'UI + 功能', en: 'UI + Features' },
        label: {
          zh: '从前端设计到交互功能开发',
          en: 'from front-end design to interactive features',
        },
      },
    ],
    sections: [
      {
        no: '01',
        title: { zh: '场景与需求', en: 'The context' },
        paragraphs: [
          {
            zh: '项目来自舍友家庭的美容美业门店。商家需要比纸面登记更轻量的方式做到店抽奖与活动触达，顾客则需要一眼看懂、愿意参与的界面。',
            en: 'The project came from my roommate\'s family beauty business. The store needed a lighter way to run in-store draws and campaign outreach; customers needed an interface they could understand at a glance and would want to join.',
          },
        ],
      },
      {
        no: '02',
        title: { zh: '我负责的部分', en: 'What I owned' },
        paragraphs: [
          {
            zh: '我负责前端 UI 设计与功能开发，把活动规则转成顾客能理解的轮盘、按钮与结果反馈，并参与抽奖、中奖记录、商家奖品与核销等流程的页面和交互实现。',
            en: 'I was responsible for front-end UI design and feature development. I translated campaign rules into a wheel, buttons and result feedback that customers could understand, and worked on pages and interactions for drawing, winning records, prize management and redemption.',
          },
        ],
      },
      {
        no: '03',
        title: { zh: '功能覆盖', en: 'Scope' },
        bullets: [
          {
            zh: '顾客端：活动入口、转盘抽奖、中奖结果与记录、店铺信息展示。',
            en: 'Customer side: campaign entry, wheel draw, results and winning records, store information.',
          },
          {
            zh: '商家端：奖品与库存配置、中奖记录查看与核销、活动数据统计、分享链接。',
            en: 'Merchant side: prize and inventory setup, winning-record review and redemption, campaign statistics and share links.',
          },
          {
            zh: '实现基础：微信小程序与云开发。',
            en: 'Foundation: WeChat Mini Program with Cloud Development.',
          },
        ],
      },
      {
        no: '04',
        title: { zh: '结果与边界', en: 'Outcome and boundaries' },
        paragraphs: [
          {
            zh: '项目已经上线并投入实际使用。但现有材料没有可以公开的用户数、核销量或转化率，因此这里不编造运营数字。',
            en: 'The project is live and used in a real business. The available material does not include shareable user, redemption or conversion figures, so no operational numbers are invented here.',
          },
          {
            zh: '它证明的是更具体的一件事：我能把真实业务需求转成可用的前端体验，并和其他参与者一起把项目推到上线。',
            en: 'The evidence it provides is narrower and real: I can turn a business requirement into a usable front-end experience and work with others to ship it.',
          },
        ],
      },
    ],
  },
  {
    id: 'erp-cashflow',
    number: '04',
    tracks: ['analysis'],
    primaryTrack: 'analysis',
    featured: false,
    date: { zh: '2025 — 2026 学年', en: 'Academic year 2025–2026' },
    title: {
      zh: '沙盘现金流预测工具：把“利润 ≠ 现金”演算出来',
      en: 'ERP sandbox cash-flow tool: making "profit is not cash" tangible',
    },
    shortTitle: {
      zh: 'ERP 沙盘现金流原型',
      en: 'ERP sandbox cash-flow prototype',
    },
    summary: {
      zh: '课程作品。基于 ERP 沙盘经营规则，使用 AI 编程工具实现的可运行桌面原型，用来推演广告投入、融资与投资决策对期末现金的影响。',
      en: 'A course project: using an AI coding tool to build a runnable desktop prototype based on ERP sandbox rules, so that advertising, financing and investment decisions can be tested against ending cash.',
    },
    role: {
      zh: '业务规则拆解 · 功能定义 · AI 协作实现与验收',
      en: 'Business-rule breakdown · feature definition · AI-assisted implementation and review',
    },
    type: {
      zh: '课程作品 / 商业分析 × AI 原型',
      en: 'Course project / Business analysis × AI prototype',
    },
    status: {
      zh: '课程原型 · AI 辅助实现',
      en: 'Course prototype · AI-assisted',
    },
    tags: ['ERP Sandbox', 'Cash Flow', 'Tkinter', 'AI Prototype'],
    metrics: [
      {
        value: { zh: '6 年', en: '6 yrs' },
        label: { zh: '沙盘经营数据', en: 'of sandbox operating data' },
      },
      {
        value: { zh: '4 类', en: '4 areas' },
        label: {
          zh: '数据、预测、可视化、敏感性分析',
          en: 'data, forecasting, visualisation and sensitivity analysis',
        },
      },
    ],
    sections: [
      {
        no: '01',
        title: { zh: '起点：盈利不等于有现金', en: 'Starting point: profit is not cash' },
        paragraphs: [
          {
            zh: '在 ERP 沙盘模拟中，我担任 CEO，经历过营销预算扩张、应收账款膨胀与贴现成本上升。即使账面仍有利润，现金却持续紧张。这让我意识到：利润表回答“赚没赚”，现金流才回答“能不能活下去”。',
            en: 'In the ERP sandbox simulation I served as CEO and experienced marketing budgets expanding, receivables swelling and discounting costs rising. Even with accounting profit, cash remained tight. The lesson was that the income statement answers whether we earned a profit; cash flow answers whether we can survive.',
          },
        ],
      },
      {
        no: '02',
        title: { zh: '我的贡献', en: 'My contribution' },
        paragraphs: [
          {
            zh: '我提供沙盘规则文档，明确希望得到的预测目标与界面形式，并参与业务规则拆解、功能定义与多轮修改验收。界面和功能通过自然语言与 Trae 迭代完成，我没有手写源码。',
            en: 'I supplied the sandbox rule documents, specified the forecasting goal and interface form, and took part in rule breakdown, feature definition and several rounds of review. The UI and features were iterated through natural language with Trae; I did not hand-write the source code.',
          },
          {
            zh: '因此它证明的是业务理解与 AI 协作落地，而不是 Python 工程能力。',
            en: 'The project therefore demonstrates business understanding and AI-assisted delivery, not Python engineering.',
          },
        ],
      },
      {
        no: '03',
        title: { zh: '原型能做什么', en: 'What the prototype does' },
        bullets: [
          {
            zh: '维护 6 年沙盘经营数据，支持导入与导出。',
            en: 'Maintain six years of sandbox operating data with import and export support.',
          },
          {
            zh: '根据广告费投入估算销售收入，再按沙盘规则推演成本、税费、融资与期末现金。',
            en: 'Estimate sales from advertising spend, then trace costs, taxes, financing and ending cash through sandbox rules.',
          },
          {
            zh: '提供多级现金流预警、历史与相关性视图，以及广告费、投资、融资等变量的敏感性分析。',
            en: 'Provide multi-level cash warnings, historical and correlation views, and sensitivity analysis over advertising, investment and financing variables.',
          },
        ],
      },
      {
        no: '04',
        title: { zh: '边界与反思', en: 'Boundaries and reflection' },
        paragraphs: [
          {
            zh: '它适合作为课程作品和商业分析表达：规则驱动的推演有解释力，但其中的线性回归是样本内校准，不能包装成高精度预测或算法岗作品。',
            en: 'The tool works as a course project and a way to communicate business analysis. Its rule-based projection is explainable, but the linear regression is calibrated in-sample and should not be presented as high-accuracy prediction or as an algorithms portfolio.',
          },
          {
            zh: '对我更有价值的是：先定义业务问题，再决定模型与工具；AI 能加速实现，但校验规则和结果仍然由人负责。',
            en: 'The lasting lesson is to define the business question before choosing a model or tool; AI speeds up implementation, while validating rules and outputs remains human work.',
          },
        ],
      },
    ],
  },
  {
    id: 'me-portfolio',
    number: '05',
    tracks: ['engineering'],
    primaryTrack: 'engineering',
    featured: false,
    date: { zh: '2026.08 — 至今', en: 'Aug 2026 — Present' },
    title: {
      zh: 'me：把能力证据做成一个可以浏览的作品集',
      en: 'me: turning evidence into a browsable portfolio',
    },
    shortTitle: {
      zh: 'me 求职作品集站',
      en: 'me job-seeking portfolio',
    },
    summary: {
      zh: '你正在浏览的这个网站。围绕商业分析与产品运营两条求职方向，把分散的科研、产品实践与课程作品整理成结构清晰、事实可核对的案例。',
      en: 'The site you are reading. Built around two job directions, business analysis and product operations, it turns scattered research, product practice and coursework into structured cases whose facts can be checked.',
    },
    role: {
      zh: '内容口径 · 信息架构 · 设计实现（AI 辅助）',
      en: 'Content strategy · information architecture · design and implementation with AI assistance',
    },
    type: {
      zh: '个人项目 / Vue 3 Web 应用',
      en: 'Personal project / Vue 3 web application',
    },
    status: {
      zh: '求职版 · 持续迭代',
      en: 'Job-seeking edition · ongoing',
    },
    tags: ['Vue 3', 'Vite', 'Pinia', 'vue-i18n'],
    metrics: [
      { value: '5', label: { zh: '个项目案例', en: 'project cases' } },
      { value: '2', label: { zh: '种界面语言', en: 'interface languages' } },
      { value: '2', label: { zh: '种主题模式', en: 'theme modes' } },
    ],
    links: [
      {
        label: { zh: '查看源码（Gitee）', en: 'Source on Gitee' },
        url: 'https://gitee.com/Corriorza/me',
      },
    ],
    sections: [
      {
        no: '01',
        title: { zh: '为什么重做', en: 'Why the redesign' },
        paragraphs: [
          {
            zh: '旧版更像一张会动的自我介绍：技能百分比、学习天数和“正在学习”的标签很多，但招聘方无法快速判断我能做什么。改版后不再展示自评进度条，而是用案例、角色、结果和边界来组织信息。',
            en: 'The old version read more like an animated self-introduction: skill percentages, learning-day counters and "currently learning" labels, with little for a recruiter to judge quickly. The redesign removes self-scored progress bars and organises information around cases, roles, outcomes and boundaries.',
          },
        ],
      },
      {
        no: '02',
        title: { zh: '信息架构', en: 'Information architecture' },
        bullets: [
          {
            zh: '首页：一句话定位、三条代表证据、工作方式与联系入口。',
            en: 'Home: a one-line positioning, three pieces of representative evidence, how I work and a contact entry.',
          },
          {
            zh: '项目库：按分析、产品、工程筛选；每个案例固定呈现角色、阶段、关键结果与局限。',
            en: 'Projects: filter by analysis, product or engineering; every case shows role, stage, key results and limitations.',
          },
          {
            zh: '关于页：用能力—证据矩阵替代技能进度条，并补充课程底座与求职方向。',
            en: 'About: replaces skill bars with a capability–evidence matrix, plus coursework foundations and job directions.',
          },
        ],
      },
      {
        no: '03',
        title: { zh: '前端实现', en: 'Front-end implementation' },
        paragraphs: [
          {
            zh: '使用 Vue 3、Vue Router、Pinia、vue-i18n 与 Vite，项目内容从单个时间轴数组升级为结构化的双语案例数据。保留瑞士编辑风的克制造型，同时补充顶部导航、移动端适配、键盘焦点、减弱动效偏好和主题持久化。',
            en: 'Built with Vue 3, Vue Router, Pinia, vue-i18n and Vite. Project content was upgraded from a single timeline array to structured bilingual case data. The restrained Swiss editorial look remains, with top navigation, mobile layout, visible keyboard focus, reduced-motion support and persisted themes added.',
          },
          {
            zh: '前端由 AI 编程工具辅助实现，我负责内容口径、信息取舍与验收。',
            en: 'The front end was implemented with AI coding assistance; I owned the content facts, information choices and acceptance.',
          },
        ],
      },
      {
        no: '04',
        title: { zh: '下一步', en: 'Next step' },
        paragraphs: [
          {
            zh: '在 qhj.asia 完成部署与访问验证后，会补上简历 PDF 与真实界面截图，并根据真实投递反馈调整案例顺序和文案。尚未发生的访问量、转化率或其他运营数据不会出现在这里。',
            en: 'After deployment and access checks on qhj.asia, I will add a resume PDF and real interface captures, then refine case order and copy based on real applications. Visitor, conversion and other operating metrics will not appear here until they exist.',
          },
        ],
      },
    ],
  },
]

export function findProject(id) {
  return projects.find((project) => project.id === String(id))
}
