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
    cover: ['hydrogen/production-fit', 'hydrogen/consumption-fit'],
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
            zh: '研究对象是氢界官网的生产侧与消费侧周度序列公开数据。现有实验记录覆盖 2021‑09‑03 至 2025‑11‑26，共 221 个样本点。',
            en: 'The study examines public weekly hydrogen price series on the production and consumption sides, sourced from the official 氢界 website. The current experiment records cover 3 September 2021 to 26 November 2025, with 221 weekly observations.',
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
        figures: [
          {
            media: 'hydrogen/change-points',
            caption: {
              zh: 'PELT 变点检测结果（生产侧训练集）：原始序列、体制标签随时间的划分与一阶差分序列',
              en: 'PELT change-point detection on the production training set: raw series, regime labels over time and the differenced series',
            },
            alt: {
              zh: '三联图：上方为氢价训练序列与变点虚线，中间为四个体制标签随时间的分布，下方为一阶差分序列与变点位置',
              en: 'Three stacked panels: hydrogen price training series with change-point lines, four regime labels over time, and the differenced series with change points',
            },
          },
          {
            media: 'hydrogen/regime-weights',
            caption: {
              zh: '各体制下基学习器（SVR / ARIMA / Huber / Holt-Winters）的权重分布：不同体制给出的组合明显不同',
              en: 'Base-learner weights (SVR, ARIMA, Huber, Holt-Winters) by regime: the blend differs markedly across regimes',
            },
            alt: {
              zh: '分组柱状图：四个体制下四种基学习器的权重，体制2、3中 ARIMA 与 Holt-Winters 权重显著更高',
              en: 'Grouped bar chart of four base-learner weights per regime; ARIMA and Holt-Winters dominate in regimes 2 and 3',
            },
          },
        ],
      },
      {
        no: '03',
        layout: 'stacked-side',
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
            { label: { zh: '标准 Stacking', en: 'Standard Stacking' }, value: 0.0916, display: '0.0916' },
            { label: { zh: '简单加权平均', en: 'Simple weighted average' }, value: 0.1575, display: '0.1575' },
            { label: 'SVR', value: 0.1618, display: '0.1618' },
          ],
          note: {
            zh: '消费侧：PELT-Stacking 0.2465 vs. Holt-Winters 0.2466，基本持平。',
            en: 'Consumption side: PELT-Stacking 0.2465 vs. Holt-Winters 0.2466 — essentially tied.',
          },
        },
        figures: [
          {
            media: 'hydrogen/production-fit',
            caption: {
              zh: '生产侧完整样本期：序列与预测、误差分布、训练集与测试集散点（图内为 notebook 四舍五入数值：测试 RMSE 0.075、R² 0.929）',
              en: 'Production side over the full sample: series and forecasts, error distributions, train and test scatter (rounded notebook values: test RMSE 0.075, R² 0.929)',
            },
            alt: {
              zh: '四联图：完整序列与预测、误差直方图、训练集与测试集的预测值对实际值散点图',
              en: 'Four panels: full series and forecasts, error histograms, and predicted-versus-actual scatter plots for train and test sets',
            },
          },
          {
            media: 'hydrogen/production-test',
            caption: {
              zh: '生产侧测试集 45 个点的实际值与 PELT-Stacking 预测对比',
              en: 'Production test set (45 points): actual values versus PELT-Stacking forecasts',
            },
            alt: {
              zh: '折线图：测试集实际值（蓝色实线）与 PELT-Stacking 预测值（红色虚线），预测在两次台阶式下跌处存在滞后',
              en: 'Line chart of test-set actual values (blue) versus PELT-Stacking forecasts (red dashed); forecasts lag at two step declines',
            },
          },
          {
            media: 'hydrogen/consumption-fit',
            caption: {
              zh: '消费侧对照组：测试集 RMSE 0.247、R² 0.921，与 Holt-Winters 基本持平——收益依赖市场侧别',
              en: 'Consumption-side comparison: test RMSE 0.247, R² 0.921, essentially tied with Holt-Winters — gains depend on the side of the market',
            },
            alt: {
              zh: '四联图：消费侧完整序列与预测、误差直方图、训练集与测试集散点图',
              en: 'Four panels for the consumption side: full series and forecasts, error histograms and train/test scatter plots',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'qhj-campus',
    number: '02',
    tracks: ['product'],
    primaryTrack: 'product',
    featured: true,
    cover: 'qhj/feed',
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
        layout: 'stacked',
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
        figures: [
          {
            items: [
              {
                media: 'qhj/feed',
                label: { zh: '内容首页 · 内容获客', en: 'Feed · content acquisition' },
              },
              {
                media: 'qhj/books',
                label: { zh: '图书交易页 · 闲置内容', en: 'Book marketplace · idle items' },
              },
              {
                media: 'qhj/event',
                label: { zh: '活动详情页 · 社团供给', en: 'Event detail · club supply' },
              },
            ],
            caption: {
              zh: 'Flutter 客户端界面原型：内容瀑布流、闲置交易与社团活动详情（本地 mock 数据）',
              en: 'Flutter client UI prototype: content feed, second-hand books and club event detail (local mock data)',
            },
          },
        ],
      },
      {
        no: '02',
        layout: 'stacked',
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
        layout: 'stacked',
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
        figures: [
          {
            items: [
              {
                media: 'qhj/map',
                label: { zh: '校内地图 · 地点与安全区域', en: 'Campus map · places and safe zones' },
              },
              {
                media: 'qhj/profile',
                label: { zh: '个人主页 · 评价与内容沉淀', en: 'Profile · reviews and posts' },
              },
            ],
            caption: {
              zh: '地图域与用户主页原型界面：对应 17 个客户端业务域中的地图、交易点与个人中心（本地 mock 数据）',
              en: 'Campus-map and profile prototype screens, corresponding to the map, trading-point and personal-centre domains among the 17 client domains (local mock data)',
            },
          },
        ],
      },
      {
        no: '04',
        layout: 'stacked-side',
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
        figures: [
          {
            items: [
              {
                media: 'qhj/ambassador',
                label: { zh: '校园大使申请页', en: 'Campus ambassador application' },
              },
            ],
            caption: {
              zh: '入驻 / 申请链路的原型页面：对应下一步要收窄验证的“提交入驻 → 后台审核”主链路（本地 mock 数据）',
              en: 'A prototype screen from the apply-to-join journey, corresponding to the "apply → admin review" path to be validated next (local mock data)',
            },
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
    cover: 'lottery/wheel',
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
        layout: 'stacked',
        title: { zh: '场景与需求', en: 'The context' },
        paragraphs: [
          {
            zh: '项目来自舍友家庭的美容美业门店。商家需要比纸面登记更轻量的方式做到店抽奖与活动触达，顾客则需要一眼看懂、愿意参与的界面。',
            en: 'The project came from my roommate\'s family beauty business. The store needed a lighter way to run in-store draws and campaign outreach; customers needed an interface they could understand at a glance and would want to join.',
          },
          {
            zh: '门店的促销通常是阶段性的：节日活动、到店礼或老客回馈。纸面登记难核对、难统计，也不方便后续跟进；而微信小程序扫码或点开分享卡片就能参与，不需要下载安装，对到店顾客的打扰也最小。',
            en: 'In-store promotions tend to be episodic: holiday campaigns, walk-in gifts or regulars\' rewards. Paper logs are hard to verify or count and awkward to follow up on; a WeChat mini-program, opened by scanning a code or tapping a shared card, needs no installation and adds the least friction for customers in the store.',
          },
          {
            zh: '因此需求从一开始就不只是“一个转盘”：顾客要能顺利参与并看到中奖记录，商家要能自己配置奖品与概率、查看中奖记录，平台侧还要能管理多家门店。这也是后来把入口拆成顾客端、商家端与平台管理端的原因。',
            en: 'So the requirement was never just "a lucky wheel". Customers needed to take part smoothly and see their winning records; the merchant needed to configure prizes and probabilities and review winning records; the platform side needed to manage multiple stores. That is why the app was split into three entry points: customer, merchant and platform admin.',
          },
        ],
      },
      {
        no: '02',
        layout: 'stacked-side',
        title: { zh: '我负责的部分', en: 'What I owned' },
        paragraphs: [
          {
            zh: '我负责前端 UI 设计与功能开发，把活动规则转成顾客能理解的轮盘、按钮与结果反馈，并参与抽奖、中奖记录、商家奖品与核销等流程的页面和交互实现。',
            en: 'I was responsible for front-end UI design and feature development. I translated campaign rules into a wheel, buttons and result feedback that customers could understand, and worked on pages and interactions for drawing, winning records, prize management and redemption.',
          },
          {
            zh: '顾客端的重点是“看懂”和“敢点”：页面先展示门店标识与剩余次数，转盘按奖品分成扇区，中心按钮在可抽、抽奖中、已用完三种状态间切换；抽中后弹出结果层，非空奖带彩屑效果，“谢谢参与”也会给出明确反馈。首次参与只需填写会员昵称，之后再进入会自动带入，中奖记录同步展示在页面下方。',
            en: 'On the customer side the priority was clarity and confidence: the page opens with the store logo and remaining draws, the wheel is split into prize sectors, and the centre button switches between ready, drawing and used-up states. A result opens an overlay with confetti for prizes and a clear response for "thanks for participating". First-time participants only enter a member nickname, which is remembered on later visits, with winning records listed below.',
          },
          {
            zh: '商家端的重点是把活动配置做得不需要培训：在“奖品区”添加或编辑奖品名称、库存与中奖概率，页面实时提示概率总和是否控制在 100% 以内；在“中奖记录”按时间查看会员、奖品与时间并可删除；“用户管理”用于查看和解除会员绑定。分享入口直接生成门店小程序码与专属短链接，可保存后贴在店里或发到群里。',
            en: 'On the merchant side the goal was configuration that needs no training: add or edit a prize\'s name, stock and probability under Prizes, with a live hint on whether the total stays within 100%; review the member, prize and time under Winning records and delete entries; view or unbind members under Users. The share panel generates a store mini-program code to save and a dedicated short link for in-store posters or chats.',
          },
          {
            zh: '视觉与实现上，界面基于微信小程序原生框架与 Vant Weapp 组件库搭建，表单、弹窗、列表和状态提示保持统一的组件语汇；数据通过云开发接口读写，加载过程用骨架屏占位，避免出现整页空白。',
            en: 'Visually the app is built on the native WeChat Mini Program framework with Vant Weapp, so forms, popups, lists and status hints share one component language. Data is read and written through Cloud Development, and skeletons hold the layout while pages load instead of showing a blank screen.',
          },
          {
            zh: '视觉上采用柔和的粉色系与圆角卡片，更贴近美容门店的调性；奖品扇区用浅色而不是高饱和色，避免抢过转盘中心按钮和门店标识，让“还能不能抽、点了会怎样”一眼可见。',
            en: 'Visually it uses a soft pink palette and rounded cards that suit a beauty store; prize sectors stay light rather than saturated so they do not compete with the centre button or the store logo, making "can I still draw and what happens next" clear at a glance.',
          },
          {
            zh: '因为项目由多人协作，我负责的页面需要和云开发接口以及店家端、管理端对齐字段与状态：剩余次数、奖品库存、中奖记录展示的都是同一份数据，改动一个字段前要先确认另外两端是否受影响。',
            en: 'Because the project was built by several contributors, the pages I owned had to stay aligned with the Cloud Development APIs and with the merchant and admin ends: remaining draws, prize stock and winning records all read the same data, so a field change had to be checked against the other two sides first.',
          },
        ],
        figures: [
          {
            items: [
              {
                media: 'lottery/wheel',
                label: { zh: '抽奖转盘 · 顾客端', en: 'Lucky wheel · customer side' },
              },
            ],
            caption: {
              zh: '顾客端抽奖转盘界面：活动入口、剩余次数与中奖记录（已上线门店业务使用，品牌信息已打码）',
              en: 'Customer-side lucky wheel: campaign entry, remaining draws and winning records (live in the store business; brand names pixelated)',
            },
          },
        ],
      },
      {
        no: '03',
        layout: 'stacked',
        title: { zh: '功能覆盖', en: 'Scope' },
        bullets: [
          {
            zh: '顾客端 · 参与：门店标识与名称、会员昵称验证、剩余抽奖次数、转盘抽奖、结果弹窗与彩屑反馈、中奖记录列表。',
            en: 'Customer · participation: store logo and name, member nickname verification, remaining draws, wheel draw, result popup with confetti, winning records.',
          },
          {
            zh: '顾客端 · 次数与绑定：抽奖次数用完后中心按钮显示“已用完”；一个微信用户绑定到一家门店后，不能同时到其他门店参与，避免跨店重复抽奖。',
            en: 'Customer · limits: once draws run out the centre button reads "used up"; a WeChat user bound to one store cannot also draw at another, preventing repeat participation across stores.',
          },
          {
            zh: '商家端 · 奖品：添加、编辑、删除奖品，设置名称、库存与 0–100 的整型概率，页面实时显示总奖品数与概率总和，并提示概率总和不应超过 100%。',
            en: 'Merchant · prizes: add, edit and delete prizes with a name, stock and an integer probability from 0 to 100; the page shows the prize count and running probability total with a reminder that it should stay within 100%.',
          },
          {
            zh: '商家端 · 记录与用户：查看中奖会员、奖品与时间，删除单条或全部记录；查看已绑定的会员及其绑定时间，并可解除绑定。',
            en: 'Merchant · records and users: view the winning member, prize and time, delete one or all records, and review bound members and their binding time or unbind them.',
          },
          {
            zh: '商家端 · 分享：在后台生成门店小程序码并保存，同时提供专属短链接，方便线下张贴或线上转发。',
            en: 'Merchant · sharing: generate and save a store mini-program code in the backend, plus a dedicated short link for offline posters or online forwarding.',
          },
          {
            zh: '平台管理端：店铺的新增、修改与删除，客户数量与店家数量统计；商家端与管理端入口均需密码验证。',
            en: 'Platform admin: create, edit and delete stores, see customer and store counts; both merchant and admin entries require password verification.',
          },
          {
            zh: '实现基础：微信小程序原生开发、Vant Weapp 组件库与微信云开发（云函数 + 云数据库），无需自建服务器。',
            en: 'Foundation: native WeChat Mini Program development with Vant Weapp and WeChat Cloud Development (cloud functions and cloud database); no self-hosted server required.',
          },
        ],
        figures: [
          {
            items: [
              {
                media: 'lottery/store-admin',
                label: { zh: '店铺后台 · 奖品与概率配置', en: 'Store admin · prizes and probabilities' },
              },
              {
                media: 'lottery/promo',
                label: { zh: '店铺后台 · 分享与中奖记录', en: 'Store admin · sharing and winning records' },
              },
              {
                media: 'lottery/admin',
                label: { zh: '平台管理后台 · 门店与用户', en: 'Platform admin · stores and users' },
              },
            ],
            caption: {
              zh: '商家端与平台管理端界面：奖品概率与库存配置、分享入口、中奖记录与门店管理（已上线，界面数据为真实业务数据，品牌信息已打码）',
              en: 'Merchant and platform admin screens: prize, probability and stock setup, sharing entry, winning records and store management (live; real business data in the UI, brand names pixelated)',
            },
          },
        ],
      },
      {
        no: '04',
        layout: 'stacked',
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
          {
            zh: '上线也不是终点。从更新日志看，之后仍围绕真实使用持续修改：调整底部入口与抽奖页的按钮、补充短链接生成、修复店铺图片在部分设备上不显示等。这些改动都不大，但都来自具体的使用问题，也让我熟悉了在已上线的小程序上做增量修改的节奏。',
            en: 'Going live was not the end. The changelog shows continued fixes driven by actual use: adjusting the bottom entry and lottery-page buttons, adding short link generation, and fixing store images not showing on some devices. None of these are large changes, but each came from a concrete usage issue, and they taught me what incremental work on a live mini-program actually feels like.',
          },
          {
            zh: '项目由多人协作完成，我的贡献集中在前端 UI 设计与交互功能，后端与数据部分在协作中完成，因此这里不把它描述成独立全栈作品。页面截图均来自上线版本，界面内为真实业务数据，品牌信息已打码。',
            en: 'The project was built by several contributors, and my contribution is concentrated on front-end UI design and interactive features, with the backend and data side handled collaboratively; I therefore do not present it as a solo full-stack piece. Screenshots on this page come from the live version, showing real business data with brand names pixelated.',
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
    cover: 'erp/board',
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
        layout: 'stacked-side',
        title: { zh: '起点：盈利不等于有现金', en: 'Starting point: profit is not cash' },
        paragraphs: [
          {
            zh: '在 ERP 沙盘模拟中，我担任 CEO，经历过营销预算扩张、应收账款膨胀与贴现成本上升。即使账面仍有利润，现金却持续紧张。这让我意识到：利润表回答“赚没赚”，现金流才回答“能不能活下去”。',
            en: 'In the ERP sandbox simulation I served as CEO and experienced marketing budgets expanding, receivables swelling and discounting costs rising. Even with accounting profit, cash remained tight. The lesson was that the income statement answers whether we earned a profit; cash flow answers whether we can survive.',
          },
          {
            zh: '沙盘规则把这件事体现得很直接：广告费要在年初用现金支付，订单回款却按 1Q–4Q 的账期分批收回；扩产、研发、认证和市场开拓都是先花钱、后见效。节奏一旦判断失误，利润表还好看，现金已经接近见底。',
            en: 'The sandbox rules make this very concrete: advertising must be paid in cash at the start of the year, while order receipts return in instalments over 1Q–4Q terms; capacity, R&D, certification and market development all cost money before they pay off. Misjudge the timing and the income statement can still look fine while cash is nearly gone.',
          },
          {
            zh: '这个课程原型就是把当时的教训做成可以反复推演的工具：录入 6 年经营数据，按沙盘规则把广告投入、生产线投资、融资与贴现对期末现金的影响逐步算出来，在决策前先看一遍现金会不会断。',
            en: 'This course prototype turns that lesson into a tool that can be rehearsed: enter six years of operating data, trace advertising, production-line investment, financing and discounting through sandbox rules to ending cash, and see whether cash breaks before committing to a decision.',
          },
        ],
        figures: [
          {
            media: 'erp/board',
            caption: {
              zh: '沙盘模拟现场：生产线、订单与采购中心共同决定现金的进出节奏',
              en: 'The sandbox simulation: production lines, orders and the procurement centre together set the rhythm of cash in and out',
            },
            alt: {
              zh: '俯拍的实物沙盘盘面照片，可见营销中心、生产线、产品与订单区、采购中心以及供应商区域',
              en: 'Top-down photo of the physical sandbox board showing the marketing centre, production lines, product and order areas, procurement centre and supplier area',
            },
          },
        ],
      },
      {
        no: '02',
        layout: 'stacked',
        title: { zh: '我的贡献', en: 'My contribution' },
        paragraphs: [
          {
            zh: '我提供沙盘规则文档，明确希望得到的预测目标与界面形式，并参与业务规则拆解、功能定义与多轮修改验收。界面和功能通过自然语言与 Trae 迭代完成，我没有手写源码。',
            en: 'I supplied the sandbox rule documents, specified the forecasting goal and interface form, and took part in rule breakdown, feature definition and several rounds of review. The UI and features were iterated through natural language with Trae; I did not hand-write the source code.',
          },
          {
            zh: '动手前我先整理了一份建模设计文档：把沙盘里的利润表、资产负债表与费用投资项拆成 32 个字段（含年份），明确“广告费 → 销售收入 → 成本费用 → 净利润 → 期末现金”的分步预测链，以及安全、紧张、断裂三级预警的判定条件。没有直接用广告费端到端预测现金，是因为中间变量太多，误差大而且不可解释。',
            en: 'Before building anything I wrote a modelling design document: the sandbox income statement, balance sheet and cost/investment items were broken into 32 fields (including year), defining a stepwise chain from advertising to sales to costs to net profit to ending cash, plus the conditions for the safe, tight and critical warning levels. I did not predict cash from advertising in one step because too many intermediate variables make the error large and the result hard to explain.',
          },
          {
            zh: '界面被定义成四个页签：历史数据管理、现金流预测、可视化分析、敏感性分析，每个页签先写清输入项、结果项与图表类型，再让 AI 生成界面和代码。生成之后，我逐项对照沙盘规则检查字段含义、公式和边界情况，并经历多轮修补再定稿。',
            en: 'The interface was specified as four tabs: historical data, cash-flow forecast, visual analysis and sensitivity analysis. For each tab I defined the inputs, outputs and chart types before asking the AI to generate the UI and code. Afterwards I checked field meanings, formulas and edge cases against the sandbox rules item by item, and went through several rounds of fixes before settling the build.',
          },
          {
            zh: '因此它证明的是业务理解与 AI 协作落地，而不是 Python 工程能力。',
            en: 'The project therefore demonstrates business understanding and AI-assisted delivery, not Python engineering.',
          },
        ],
      },
      {
        no: '03',
        layout: 'stacked',
        title: { zh: '原型能做什么', en: 'What the prototype does' },
        bullets: [
          {
            zh: '历史数据管理：维护 6 年经营数据，支持添加或删除年份、双击编辑单元格、加载示例数据、导入导出 CSV 与 Excel、导出文本报告，退出时自动保存到本地 CSV。',
            en: 'Historical data: maintain six years of operating data with add/remove year, in-cell editing, sample data, CSV and Excel import/export, a text report export, and autosave to a local CSV on exit.',
          },
          {
            zh: '现金流预测 · 输入：计划广告费、累计订单应收、生产线变更与新增投资（手工 / 半自动 / 全自动 / 柔性）、厂房类型、P2–P4 研发、ISO 认证、区域至国际四个市场开拓、长短期贷款与高利贷、应收账款贴现与账期、所有者权益等。',
            en: 'Forecast · inputs: planned advertising, cumulative order receivables, production-line changes and investment (manual, semi-auto, auto, flexible), factory type, P2–P4 R&D, ISO certification, four new markets from regional to international, long/short-term and high-interest loans, receivables discounting and terms, owner equity and more.',
          },
          {
            zh: '现金流预测 · 输出：先用历史数据拟合“广告费 → 销售收入”线性回归，再按历史比率与沙盘规则推演原材料、加工费、综合费用、折旧、按 33% 计提的所得税、利息与融资，得到预测销售收入、净利润、期末现金及构成明细；历史数据不足 3 年或拟合度 R² 低于 0.3 时会提示结果仅供参考。',
            en: 'Forecast · outputs: fit a linear regression from advertising to sales on the historical data, then derive materials, processing, overhead, depreciation, income tax at 33%, interest and financing from historical ratios and sandbox rules, producing predicted sales, net profit, ending cash and a breakdown; with fewer than three years of data or R² below 0.3 it warns that results are indicative only.',
          },
          {
            zh: '三级预警：期末现金 ≤ 0 为断裂，叠加最大可贷额度（所有者权益 × 2 − 已贷）后仍为负会额外提示超出融资能力；期末现金 < 20M 或贷款使用率 > 80% 为紧张；其余为安全。',
            en: 'Three-level warnings: ending cash ≤ 0 is critical, with an extra notice when it stays negative even after the maximum loanable amount (owner equity × 2 minus loans held); ending cash < 20M or loan utilisation above 80% is tight; otherwise it is safe.',
          },
          {
            zh: '可视化分析：可在历史现金流趋势、广告费 vs 销售收入散点与回归线、现金流构成堆积柱状图、相关性热力图四种图表间切换。',
            en: 'Visual analysis: switch among four charts — historical cash-flow trend, advertising versus sales scatter with regression line, stacked cash-flow composition bars, and a correlation heatmap.',
          },
          {
            zh: '敏感性分析：可选择广告费、生产线投资、长期贷款或短期贷款，自定义最小值、最大值与步长，逐点输出期末现金与预警状态并绘制折线，默认演示为广告费 0–30、步长 2。',
            en: 'Sensitivity analysis: pick advertising, production-line investment, long-term or short-term loans, set min, max and step, then list ending cash and warning status per point with a line chart; the default run varies advertising from 0 to 30 in steps of 2.',
          },
          {
            zh: '实现基础：Python + Tkinter 桌面界面，pandas、numpy、scikit-learn 与 matplotlib 负责数据、模型与图表，PyInstaller 打包为可执行文件。',
            en: 'Foundation: a Python + Tkinter desktop UI with pandas, numpy, scikit-learn and matplotlib for data, models and charts, packaged with PyInstaller into a runnable executable.',
          },
        ],
        figures: [
          {
            media: 'erp/trend',
            caption: {
              zh: '「可视化分析」页：示例数据下期末现金与净利润的走势并不一致',
              en: '"Visualisation" tab: with the sample data, ending cash and net profit do not move together',
            },
            alt: {
              zh: '折线图：横轴为第 1 至第 6 年，三条折线分别是期末现金、销售收入与净利润',
              en: 'Line chart over years 1 to 6 with three series: ending cash, sales revenue and net profit',
            },
          },
          {
            media: 'erp/history',
            caption: {
              zh: '「历史数据管理」页：6 年沙盘经营示例数据，从广告费到期末现金余额逐项可查',
              en: '"Historical data" tab: six years of sandbox sample data, traceable from advertising spend to ending cash',
            },
            alt: {
              zh: '桌面应用截图：工具栏与第 1 至第 6 年的经营数据表，列包括广告费总额、销售额、原材料采购额、净利润与期末现金余额',
              en: 'Desktop app screenshot: a toolbar and a table of years 1 to 6 with advertising spend, sales, raw-material purchases, net profit and ending cash',
            },
          },
          {
            media: 'erp/sensitivity',
            caption: {
              zh: '「敏感性分析」页：广告费在 5–30 区间变动时，示例数据下的期末现金始终处于“紧张”预警',
              en: '"Sensitivity analysis" tab: as advertising spend varies from 5 to 30, ending cash stays in the "tight" warning band on the sample data',
            },
            alt: {
              zh: '左侧为分析变量与区间设置，下方为变量值、期末现金与预警状态的结果表，右侧为对应的折线图',
              en: 'Analysis variable and range settings on the left, a results table of variable value, ending cash and warning status below, and the matching line chart on the right',
            },
          },
        ],
      },
      {
        no: '04',
        layout: 'stacked',
        title: { zh: '边界与反思', en: 'Boundaries and reflection' },
        paragraphs: [
          {
            zh: '它适合作为课程作品和商业分析表达：规则驱动的推演有解释力，但其中的线性回归是样本内校准，不能包装成高精度预测或算法岗作品。',
            en: 'The tool works as a course project and a way to communicate business analysis. Its rule-based projection is explainable, but the linear regression is calibrated in-sample and should not be presented as high-accuracy prediction or as an algorithms portfolio.',
          },
          {
            zh: '模型本身也做了明显简化：成本费用按历史平均比率推演，广告费到销售只用一个线性回归，既没有模拟同行竞价，也不包含订单随机性与多期产能约束。因此它适合课堂推演和解释“利润 ≠ 现金”的机制，不能当作真实经营决策系统。',
            en: 'The model itself is deliberately simplified: costs follow historical average ratios, advertising reaches sales through a single linear regression, and competitor bidding, order randomness and multi-period capacity constraints are not simulated. It is therefore suited to classroom rehearsal and explaining the "profit is not cash" mechanism, not to real operating decisions.',
          },
          {
            zh: '验证过程也说明 AI 结果必须由人把关：原型生成后我逐项对照沙盘规则检查字段、公式和边界，并经历了多轮修补（如预测按钮无响应、结果区与输入区不对应）。界面中的 6 年数据是示例数据，不代表任何真实企业。',
            en: 'The verification process also showed that AI output has to be checked by a person: after the prototype was generated I checked fields, formulas and edge cases against the sandbox rules item by item, and went through several rounds of fixes such as an unresponsive predict button and result labels that did not match the inputs. The six years of data shown in the UI are sample data, not any real company.',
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
      zh: '已上线 · 持续迭代',
      en: 'Live · ongoing',
    },
    tags: ['Vue 3', 'Vite', 'Pinia', 'vue-i18n'],
    metrics: [
      { value: '5', label: { zh: '个项目案例', en: 'project cases' } },
      { value: '2', label: { zh: '种界面语言', en: 'interface languages' } },
      { value: '2', label: { zh: '种主题模式', en: 'theme modes' } },
    ],
    links: [
      {
        label: { zh: '访问线上站点', en: 'Visit live site' },
        url: 'https://qhj.asia',
      },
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
            zh: '站点已在 https://qhj.asia 部署上线并启用 HTTPS，各案例已补上界面截图与实验输出图；后续还会补上简历 PDF，并根据真实投递反馈调整案例顺序和文案。尚未发生的访问量、转化率或其他运营数据不会出现在这里。',
            en: 'The site is live at https://qhj.asia with HTTPS enabled, and interface captures and experiment outputs have been added to the cases. A resume PDF will follow, and case order and copy will be refined based on real applications. Visitor, conversion and other operating metrics will not appear here until they exist.',
          },
        ],
      },
    ],
  },
]

export function findProject(id) {
  return projects.find((project) => project.id === String(id))
}
