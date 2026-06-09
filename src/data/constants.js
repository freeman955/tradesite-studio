export const NAV = ['Home', 'Pricing', 'Portfolio', 'About', 'Contact']

export const WECHAT_ID = 'Lingxiao1635'
export const WECHAT_QR = '/wechat-qr.png'
export const CONTACT_EMAIL = 'elijahbuchan10@gmail.com'

export const ECOFLOW_DEMO_URL = 'https://ecoflow-water.netlify.app/'
export const ECOFLOW_SCREENSHOT = '/images/ecoflow-screenshot.png'

export const TICKER_ITEMS = [
  '🚀 快速交付 · 3-5天上线',
  '🔍 Google SEO 收录优化',
  '📈 询盘导向型设计',
  '🏭 服务工厂与外贸公司',
  '📱 移动端优先',
  '🌍 英语市场专攻',
  '💬 全程中文沟通',
  '🎯 Facebook广告追踪',
  '🔒 SSL安全证书',
  '🌐 多语言支持',
]

export const TRUST_BADGES = [
  { icon: '🔍', label: 'Google SEO' },
  { icon: '📊', label: 'GA4 Analytics' },
  { icon: '📘', label: 'Facebook Pixel' },
  { icon: '🌐', label: 'WordPress' },
  { icon: '🗣️', label: 'Multi-language' },
  { icon: '🔒', label: 'SSL Secure' },
]

export const PROCESS = [
  { n: 1, title: '需求沟通', desc: '通过微信或表单告诉我们你的产品类目、目标市场、品牌偏好。2小时内回复。' },
  { n: 2, title: '确认报价', desc: '根据需求出具明细报价单，确认后签订服务协议，支付定金启动项目。' },
  { n: 3, title: '网站制作', desc: '专业团队负责英文文案撰写、SEO优化、设计布局，全程无需你操心技术细节。' },
  { n: 4, title: '验收上线', desc: '发送预览链接供你确认，修改满意后上线。包含域名、主机、Google收录配置。' },
  { n: 5, title: '支付尾款', desc: '网站验收满意后支付尾款，交付所有账号密码和源码文件。' },
  { n: 6, title: '持续增长', desc: '可选：每月SEO报告、Google Ads / Facebook广告代投，持续带来询盘。' },
]

export const TESTIMONIALS = [
  {
    stars: 5,
    text: '网站上线两周，就收到了来自德国的第一封询盘邮件。专业的英文内容让客户觉得我们很正规，这点很关键。',
    name: '王总',
    role: '机械设备行业客户',
    avatar: '🏭',
  },
  {
    stars: 5,
    text: '我们的英文官网上线后，来自欧美的询盘量明显增加。沟通全程中文，交付又快，强烈推荐！',
    name: '陈经理',
    role: '纺织出口行业客户',
    avatar: '👔',
  },
  {
    stars: 5,
    text: '团队对我们污水处理产品理解得很准确，写的英文内容在Google上也能被搜到，物超所值。',
    name: '张总',
    role: '环保设备行业客户',
    avatar: '🌊',
  },
]

export const FAQS = [
  { q: '网站多少天能上线？', a: '标准交付周期为3-5个工作日（从收到完整资料算起）。Growth套餐客户支持加急48小时交付。' },
  { q: '域名和服务器归我自己吗？', a: '是的，域名和服务器账号全部归你持有。我们协助注册，交付时移交所有登录权限。你对网站有完全控制权。' },
  { q: '服务器放在哪里？', a: '国际版通常部署在新加坡或美国节点（SiteGround / Cloudflare CDN），确保海外访问速度和Google收录。如有特殊需求可沟通。' },
  { q: 'Google能收录吗？', a: '能。每个网站都包含：关键词优化标题/描述、sitemap提交、Google Search Console绑定、schema标记。部分关键词可在上线后2-4周内出现在Google首页。' },
  { q: '上线后我自己能修改吗？', a: '可以。网站基于WordPress搭建，后台操作类似微信公众号。我们提供中文操作手册和一次视频培训，自己更新产品图文完全没问题。' },
  { q: '网站源码给我吗？', a: '给。项目验收后我们会提供完整源码压缩包和数据库备份，你可以自由迁移或二次开发。' },
  { q: '不需要提供英文内容？', a: '不需要。我们的团队根据你的产品资料（中文即可）撰写专业外贸英文文案，包括产品描述、公司介绍、SEO文字。' },
  { q: '不满意怎么办？', a: '上线后30天内支持无限次修改。如仍不满意，全额退款，无需理由。' },
]

export const PORTFOLIO_ITEMS = [
  {
    tag: '环保设备 · Wastewater Treatment',
    title: 'EcoFlow Water Solutions',
    desc: '工业污水处理设备出口商。多语言产品目录 + 案例展示 + 询盘系统，Google已收录。',
    stats: [
      { n: '✓', l: '真实上线' },
      { n: 'Google', l: '已收录' },
      { n: '3天', l: '交付' },
    ],
    highlight: true,
    liveDemo: true,
    liveUrl: ECOFLOW_DEMO_URL,
    screenshot: ECOFLOW_SCREENSHOT,
  },
  {
    tag: '精密制造 · Demo Project',
    title: '机械零件出口商（行业演示）',
    desc: '面向欧洲汽车行业的CNC加工件出口网站。技术规格页 + PDF下载 + 询盘表单。',
    image: '/images/portfolio-cnc.jpg',
    stats: [
      { n: '行业', l: '演示站' },
      { n: 'SEO', l: '优化示范' },
      { n: '5页', l: '标准版' },
    ],
  },
  {
    tag: '纺织服装 · Demo Project',
    title: '面料出口商（行业演示）',
    desc: '面向美欧买家的B2B面料目录站。MOQ计算器 + 样品申请系统 + 多语言。',
    image: '/images/portfolio-textile.jpg',
    stats: [
      { n: '行业', l: '演示站' },
      { n: '多语言', l: '中英双语' },
      { n: '10页', l: '标准版' },
    ],
  },
]

export const PRICING_PLANS = [
  {
    name: '入门版 Starter',
    price: '¥999',
    period: '一次性付款',
    desc: '小型工厂/外贸公司的出海起步选择。',
    features: [
      [true, '5页专业外贸网站'],
      [true, '英文文案撰写'],
      [true, '移动端响应式设计'],
      [true, '联系/询盘表单'],
      [true, 'SSL证书 + 1年主机'],
      [true, '基础Google SEO配置'],
      [false, '产品目录（20款以内）'],
      [false, 'GA4 + Facebook Pixel'],
      [false, '中英双语'],
      [false, '每月SEO报告'],
    ],
    cta: '立即咨询',
    featured: false,
  },
  {
    name: '标准版 Standard',
    price: '¥2,999',
    period: '一次性付款',
    desc: '最受欢迎。适合已有出口经验、需要稳定询盘的工厂。',
    features: [
      [true, '10页专业外贸网站'],
      [true, '专业英文文案撰写'],
      [true, '精品设计模板'],
      [true, '产品目录（50款以内）'],
      [true, 'GA4 + Facebook Pixel'],
      [true, '完整Google SEO优化'],
      [true, '中英双语'],
      [true, '3个月SEO监控报告'],
      [false, '定制CRM对接'],
      [false, '广告代投服务'],
    ],
    cta: '立即咨询',
    featured: true,
  },
  {
    name: '增长版 Growth',
    price: '¥4,999',
    period: '一次性 + 3个月运营支持',
    desc: '适合有全球化野心的外贸公司，含广告代投与持续运营。',
    features: [
      [true, '不限页数专业网站'],
      [true, '人工专业文案（非模板）'],
      [true, '定制高端设计'],
      [true, '不限产品目录'],
      [true, '完整营销技术栈配置'],
      [true, '多语言（最多5种）'],
      [true, '6个月SEO + 内容营销'],
      [true, '定制CRM对接'],
      [true, '微信/WhatsApp客服挂件'],
      [true, 'Google / Facebook广告代投'],
    ],
    cta: '联系咨询',
    featured: false,
  },
]

export const TEAM = [
  {
    avatar: '👤',
    name: '创始人 Founder',
    role: '外贸增长策略',
    bio: '多年外贸数字营销经验，深度理解海外买家决策路径，专注帮助中国制造商打开海外市场。',
  },
  {
    avatar: '🎨',
    name: '设计合伙人 Designer Partner',
    role: 'UI/UX 设计',
    bio: '专注外贸B2B官网的转化率设计，每个设计决策都以「询盘」为核心目标。',
  },
  {
    avatar: '🔍',
    name: 'SEO专家网络 SEO Specialist Network',
    role: 'Google排名优化',
    bio: '覆盖机械、环保、纺织等多个出口行业的关键词库，帮助你的网站出现在买家搜索结果前列。',
  },
  {
    avatar: '📣',
    name: '广告顾问 Advertising Consultant',
    role: 'Google / Facebook 广告',
    bio: '精通外贸B2B广告投放，Facebook web2app追踪配置，将广告预算转化为真实询盘。',
  },
]

export const MILESTONES = [
  { year: '第1步', event: '通过微信或表单发来你的产品资料（中文即可）。' },
  { year: '第2步', event: '2小时内回复，确认需求范围和报价，签协议支付定金。' },
  { year: '第3步', event: '专业团队开始建站：文案撰写、设计、SEO优化同步进行。' },
  { year: '第4步', event: '3-5个工作日交付预览链接，按你意见修改直到满意。' },
  { year: '第5步', event: '网站正式上线，支付尾款，移交所有账号和源码文件。' },
  { year: '可选', event: '选择运营套餐：每月SEO报告 / Google广告代投 / Facebook广告追踪配置。' },
]

export const AD_PROMO_ITEMS = [
  { plan: '极速引流版 ¥999/月', save: '立减 ¥500', label: '首月广告代投优惠' },
  { plan: '外贸标准版 ¥2,999/月', save: '立减 ¥1,000', label: '首月广告代投优惠' },
  { plan: '营销增长版 ¥4,999/月', save: '立减 ¥1,000', label: '首月广告代投优惠' },
]

export const OPS_SERVICES = [
  {
    icon: '🛠️',
    name: '网站维护托管',
    price: '¥500',
    unit: '/月',
    items: ['网站安全维护', '插件升级', '数据备份', '内容更新', '技术咨询支持'],
    tag: '适合：不想自己维护网站的企业',
  },
  {
    icon: '🔍',
    name: 'SEO内容托管',
    price: '¥1,000–3,000',
    unit: '/月',
    items: ['AI行业文章持续发布', 'Google关键词布局', 'Search Console监控', 'Sitemap优化', '月度SEO报告'],
    tag: '适合：希望通过Google获取长期询盘',
  },
  {
    icon: '📣',
    name: '广告代投服务',
    price: '¥3,500',
    unit: '/月起',
    items: ['Facebook / Google广告', 'Pixel + CAPI部署', '转化追踪配置', '数据分析报告', '再营销策略', '双渠道套餐 ¥5,000/月'],
    tag: '适合：有预算、希望快速获取询盘',
  },
]

export const ADDONS = [
  ['AI全站英文文案', '¥500'],
  ['AI产品场景图', '¥50–100 / 张'],
  ['Logo设计', '¥300'],
  ['增加小语种', '¥800 / 种'],
  ['服务器代买维护', '¥1,000 / 年'],
  ['超出免费修改次数（按时计费）', '¥100 / 小时'],
]

export const ADDONS_MOBILE = [
  ['AI全站英文文案', '¥500'],
  ['AI产品场景图', '¥50–100 / 张'],
  ['Logo设计', '¥300'],
  ['增加小语种', '¥800 / 种'],
  ['服务器代买维护', '¥1,000 / 年'],
  ['超出免费修改次数', '¥100 / 小时'],
]

export const COLLAB_STEPS = [
  { n: 1, title: '沟通需求', desc: '微信或表单告知产品类目、目标市场。2小时内回复。' },
  { n: 2, title: '确认报价', desc: '出具明细报价，签订服务协议。' },
  { n: 3, title: '支付50%定金', desc: '定金到账即启动项目，预付50%，验收后付尾款。' },
  { n: 4, title: '网站上线验收', desc: '3-5天交付预览，修改满意后正式上线，结清尾款交接账号。' },
]

export const DISCLAIMER_ITEMS = [
  '建站与SEO服务不承诺具体排名与询盘数量，搜索引擎排名受多重因素影响。',
  '广告代投服务不承诺销售额，承诺过程指标优化（展示量、点击率、转化率等）。',
  '广告费由客户自行向平台充值，代投服务费单独计算。',
  '客户需确保提供的图片、文字等素材具有合法版权，由此引发的法律责任由客户自行承担。',
  '套餐内含免费修改次数，超出部分按 ¥100/小时 计费，修改前确认报价。',
]
