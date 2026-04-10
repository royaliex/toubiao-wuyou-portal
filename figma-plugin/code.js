// 投标无忧 - Figma 自动设计生成插件
// 运行方式：Figma → Plugins → Development → Import plugin from manifest → 选择此文件夹

figma.showUI(__html__, { width: 400, height: 300 });

figma.ui.onmessage = async (msg) => {
  if (msg.type === 'generate-design') {
    await generateCompleteDesign();
  }
};

async function generateCompleteDesign() {
  // 加载字体
  await figma.loadFontAsync({ family: "Inter", style: "Regular" });
  await figma.loadFontAsync({ family: "Inter", style: "Bold" });
  await figma.loadFontAsync({ family: "Inter", style: "Semi Bold" });

  // 创建页面
  const pages = ['首页', '价格方案', '登录页', '用户中心'];
  for (const pageName of pages) {
    const page = figma.createPage();
    page.name = pageName;
  }

  // ===== 1. 创建首页 =====
  const homePage = figma.root.children.find(p => p.name === '首页');
  await figma.setCurrentPageAsync(homePage);

  // 首页主框架
  const homeFrame = figma.createFrame();
  homeFrame.name = '首页完整页面';
  homeFrame.resize(1440, 5500);
  homeFrame.x = 0;
  homeFrame.y = 0;
  homeFrame.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];

  // 导航栏
  const navbar = createNavbar();
  homeFrame.appendChild(navbar);

  // Hero区域
  const hero = createHeroSection();
  hero.y = 72;
  homeFrame.appendChild(hero);

  // 公司简介区域
  const company = createCompanySection();
  company.y = 772;
  homeFrame.appendChild(company);

  // 权威背书区域
  const endorsement = createEndorsementSection();
  endorsement.y = 1222;
  homeFrame.appendChild(endorsement);

  // 核心能力区域
  const capability = createCapabilitySection();
  capability.y = 1722;
  homeFrame.appendChild(capability);

  // 数据统计区域
  const stats = createStatsSection();
  stats.y = 2422;
  homeFrame.appendChild(stats);

  // 客户案例区域
  const cases = createCasesSection();
  cases.y = 2822;
  homeFrame.appendChild(cases);

  // 操作引导区域
  const guide = createGuideSection();
  guide.y = 3322;
  homeFrame.appendChild(guide);

  // 联系方式区域
  const contact = createContactSection();
  contact.y = 3822;
  homeFrame.appendChild(contact);

  // CTA区域
  const cta = createCTASection();
  cta.y = 4322;
  homeFrame.appendChild(cta);

  // Footer
  const footer = createFooter();
  footer.y = 4722;
  homeFrame.appendChild(footer);

  // ===== 2. 创建价格方案页面 =====
  const pricingPage = figma.root.children.find(p => p.name === '价格方案');
  await figma.setCurrentPageAsync(pricingPage);

  const pricingFrame = figma.createFrame();
  pricingFrame.name = '价格方案完整页面';
  pricingFrame.resize(1440, 2000);
  pricingFrame.fills = [{ type: 'SOLID', color: { r: 0.976, g: 0.98, b: 0.984 } }];

  const pricingNavbar = createNavbar();
  pricingFrame.appendChild(pricingNavbar);

  const pricingHero = createPricingHero();
  pricingHero.y = 72;
  pricingFrame.appendChild(pricingHero);

  const pricingCards = createPricingCards();
  pricingCards.y = 352;
  pricingFrame.appendChild(pricingCards);

  const pricingCTA = createPricingCTA();
  pricingCTA.y = 1052;
  pricingFrame.appendChild(pricingCTA);

  const pricingFooter = createFooter();
  pricingFooter.y = 1252;
  pricingFrame.appendChild(pricingFooter);

  // ===== 3. 创建登录页 =====
  const loginPage = figma.root.children.find(p => p.name === '登录页');
  await figma.setCurrentPageAsync(loginPage);

  const loginFrame = figma.createFrame();
  loginFrame.name = '后台登录页';
  loginFrame.resize(1440, 900);
  loginFrame.fills = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[0, 1, 0], [-1, 0, 1]], gradientStops: [
    { position: 0, color: { r: 0.039, g: 0.086, b: 0.2 } },
    { position: 0.5, color: { r: 0.055, g: 0.12, b: 0.25 } },
    { position: 1, color: { r: 0.039, g: 0.086, b: 0.2 } }
  ]}];

  const loginCard = createLoginCard();
  loginCard.x = 520;
  loginCard.y = 200;
  loginFrame.appendChild(loginCard);

  // ===== 4. 创建用户中心页面 =====
  const userPage = figma.root.children.find(p => p.name === '用户中心');
  await figma.setCurrentPageAsync(userPage);

  const userFrame = figma.createFrame();
  userFrame.name = '用户中心控制台';
  userFrame.resize(1440, 1200);
  userFrame.fills = [{ type: 'SOLID', color: { r: 0.976, g: 0.98, b: 0.984 } }];

  const sidebar = createSidebar();
  userFrame.appendChild(sidebar);

  const dashboard = createDashboard();
  dashboard.x = 250;
  userFrame.appendChild(dashboard);

  figma.notify('✅ 所有页面设计已生成完成！');
}

// ===== 组件创建函数 =====

function createNavbar() {
  const navbar = figma.createFrame();
  navbar.name = '导航栏';
  navbar.resize(1440, 72);
  navbar.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 }, opacity: 0.95 }];
  navbar.effects = [{
    type: 'DROP_SHADOW',
    color: { r: 0, g: 0, b: 0, a: 0.08 },
    offset: { x: 0, y: 2 },
    radius: 8,
    spread: 0,
    visible: true,
    blendMode: 'NORMAL'
  }];

  // Logo
  const logoIcon = figma.createRectangle();
  logoIcon.resize(40, 40);
  logoIcon.x = 80;
  logoIcon.y = 16;
  logoIcon.fills = [{ type: 'SOLID', color: { r: 0, g: 0.322, b: 0.851 } }];
  logoIcon.topLeftRadius = 10;
  logoIcon.topRightRadius = 10;
  logoIcon.bottomLeftRadius = 10;
  logoIcon.bottomRightRadius = 10;
  navbar.appendChild(logoIcon);

  const logoText = figma.createText();
  logoText.characters = '投标无忧';
  logoText.x = 132;
  logoText.y = 22;
  logoText.fontSize = 22;
  logoText.fontName = { family: 'Inter', style: 'Bold' };
  logoText.fills = [{ type: 'SOLID', color: { r: 0.055, g: 0.09, b: 0.145 } }];
  navbar.appendChild(logoText);

  // 导航链接
  const navLinks = ['首页', '核心能力', '案例库', '价格方案', '招商合作', '关于我们'];
  let navX = 420;
  for (const link of navLinks) {
    const navLink = figma.createText();
    navLink.characters = link;
    navLink.x = navX;
    navLink.y = 26;
    navLink.fontSize = 15;
    navLink.fontName = { family: 'Inter', style: link === '首页' ? 'Bold' : 'Regular' };
    navLink.fills = [{ type: 'SOLID', color: link === '首页' ? { r: 0, g: 0.322, b: 0.851 } : { r: 0.29, g: 0.376, b: 0.475 } }];
    navbar.appendChild(navLink);
    navX += 90;
  }

  // CTA按钮
  const ctaBtn = figma.createFrame();
  ctaBtn.x = 1260;
  ctaBtn.y = 16;
  ctaBtn.resize(100, 40);
  ctaBtn.fills = [{ type: 'SOLID', color: { r: 0.851, g: 0.635, b: 0 } }];
  ctaBtn.topLeftRadius = 8;
  ctaBtn.topRightRadius = 8;
  ctaBtn.bottomLeftRadius = 8;
  ctaBtn.bottomRightRadius = 8;

  const ctaBtnText = figma.createText();
  ctaBtnText.characters = '免费试用';
  ctaBtnText.x = 22;
  ctaBtnText.y = 11;
  ctaBtnText.fontSize = 14;
  ctaBtnText.fontName = { family: 'Inter', style: 'Bold' };
  ctaBtnText.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
  ctaBtn.appendChild(ctaBtnText);
  navbar.appendChild(ctaBtn);

  return navbar;
}

function createHeroSection() {
  const hero = figma.createFrame();
  hero.name = 'Hero区域';
  hero.resize(1440, 700);
  hero.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];

  // 背景装饰圆
  const bgCircle1 = figma.createEllipse();
  bgCircle1.x = 800;
  bgCircle1.y = -100;
  bgCircle1.resize(500, 500);
  bgCircle1.fills = [{ type: 'SOLID', color: { r: 0, g: 0.322, b: 0.851 }, opacity: 0.05 }];
  bgCircle1.effects = [{ type: 'LAYER_BLUR', radius: 120, visible: true }];
  hero.appendChild(bgCircle1);

  const bgCircle2 = figma.createEllipse();
  bgCircle2.x = 200;
  bgCircle2.y = 300;
  bgCircle2.resize(400, 400);
  bgCircle2.fills = [{ type: 'SOLID', color: { r: 0.388, g: 0.4, b: 0.945 }, opacity: 0.05 }];
  bgCircle2.effects = [{ type: 'LAYER_BLUR', radius: 100, visible: true }];
  hero.appendChild(bgCircle2);

  // AI标签
  const tag = figma.createFrame();
  tag.x = 80;
  tag.y = 100;
  tag.resize(180, 32);
  tag.fills = [{ type: 'SOLID', color: { r: 0.922, g: 0.949, b: 1 } }];
  tag.strokes = [{ type: 'SOLID', color: { r: 0, g: 0.322, b: 0.851 }, opacity: 0.1 }];
  tag.strokeWeight = 1;
  tag.topLeftRadius = 16;
  tag.topRightRadius = 16;
  tag.bottomLeftRadius = 16;
  tag.bottomRightRadius = 16;

  const tagText = figma.createText();
  tagText.characters = '● AI 智能投标决策系统';
  tagText.x = 12;
  tagText.y = 7;
  tagText.fontSize = 13;
  tagText.fontName = { family: 'Inter', style: 'Bold' };
  tagText.fills = [{ type: 'SOLID', color: { r: 0, g: 0.322, b: 0.851 } }];
  tag.appendChild(tagText);
  hero.appendChild(tag);

  // 主标题
  const heroTitle1 = figma.createText();
  heroTitle1.characters = '每一次投标';
  heroTitle1.x = 80;
  heroTitle1.y = 160;
  heroTitle1.fontSize = 60;
  heroTitle1.fontName = { family: 'Inter', style: 'Bold' };
  heroTitle1.fills = [{ type: 'SOLID', color: { r: 0.055, g: 0.09, b: 0.145 } }];
  hero.appendChild(heroTitle1);

  const heroTitle2 = figma.createText();
  heroTitle2.characters = '都不容有失';
  heroTitle2.x = 80;
  heroTitle2.y = 235;
  heroTitle2.fontSize = 60;
  heroTitle2.fontName = { family: 'Inter', style: 'Bold' };
  heroTitle2.fills = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[0, 1, 0], [-1, 0, 1]], gradientStops: [
    { position: 0, color: { r: 0, g: 0.322, b: 0.851 } },
    { position: 0.5, color: { r: 0.388, g: 0.4, b: 0.945 } },
    { position: 1, color: { r: 0.024, g: 0.714, b: 0.831 } }
  ]}];
  hero.appendChild(heroTitle2);

  // 副标题
  const subtitle = figma.createText();
  subtitle.characters = '集"合规体检、风险清洗、报价策略"于一体的智能投标\n决策系统，让每一份标书都经得起检验';
  subtitle.x = 80;
  subtitle.y = 330;
  subtitle.fontSize = 20;
  subtitle.fontName = { family: 'Inter', style: 'Regular' };
  subtitle.fills = [{ type: 'SOLID', color: { r: 0.384, g: 0.463, b: 0.553 } }];
  subtitle.lineHeight = { value: 160, unit: 'PERCENT' };
  hero.appendChild(subtitle);

  // CTA按钮
  const heroBtn1 = figma.createFrame();
  heroBtn1.x = 80;
  heroBtn1.y = 420;
  heroBtn1.resize(160, 56);
  heroBtn1.fills = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[1, 0, 0], [0, 1, 0]], gradientStops: [
    { position: 0, color: { r: 0, g: 0.322, b: 0.851 } },
    { position: 1, color: { r: 0.388, g: 0.4, b: 0.945 } }
  ]}];
  heroBtn1.topLeftRadius = 16;
  heroBtn1.topRightRadius = 16;
  heroBtn1.bottomLeftRadius = 16;
  heroBtn1.bottomRightRadius = 16;
  heroBtn1.effects = [{
    type: 'DROP_SHADOW',
    color: { r: 0, g: 0.322, b: 0.851, a: 0.25 },
    offset: { x: 0, y: 4 },
    radius: 20,
    spread: 0,
    visible: true,
    blendMode: 'NORMAL'
  }];

  const heroBtn1Text = figma.createText();
  heroBtn1Text.characters = '免费试用 →';
  heroBtn1Text.x = 38;
  heroBtn1Text.y = 18;
  heroBtn1Text.fontSize = 16;
  heroBtn1Text.fontName = { family: 'Inter', style: 'Bold' };
  heroBtn1Text.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
  heroBtn1.appendChild(heroBtn1Text);
  hero.appendChild(heroBtn1);

  const heroBtn2 = figma.createFrame();
  heroBtn2.x = 260;
  heroBtn2.y = 420;
  heroBtn2.resize(160, 56);
  heroBtn2.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
  heroBtn2.strokes = [{ type: 'SOLID', color: { r: 0.886, g: 0.91, b: 0.933 } }];
  heroBtn2.strokeWeight = 1;
  heroBtn2.topLeftRadius = 16;
  heroBtn2.topRightRadius = 16;
  heroBtn2.bottomLeftRadius = 16;
  heroBtn2.bottomRightRadius = 16;

  const heroBtn2Text = figma.createText();
  heroBtn2Text.characters = '查看演示';
  heroBtn2Text.x = 48;
  heroBtn2Text.y = 18;
  heroBtn2Text.fontSize = 16;
  heroBtn2Text.fontName = { family: 'Inter', style: 'Bold' };
  heroBtn2Text.fills = [{ type: 'SOLID', color: { r: 0.227, g: 0.318, b: 0.427 } }];
  heroBtn2.appendChild(heroBtn2Text);
  hero.appendChild(heroBtn2);

  // AI仪表盘
  const aiPanel = figma.createFrame();
  aiPanel.x = 800;
  aiPanel.y = 100;
  aiPanel.resize(560, 480);
  aiPanel.fills = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[0, 1, 0], [-1, 0, 1]], gradientStops: [
    { position: 0, color: { r: 0.055, g: 0.09, b: 0.145 } },
    { position: 0.5, color: { r: 0.039, g: 0.075, b: 0.18 } },
    { position: 1, color: { r: 0.055, g: 0.09, b: 0.145 } }
  ]}];
  aiPanel.topLeftRadius = 24;
  aiPanel.topRightRadius = 24;
  aiPanel.bottomLeftRadius = 24;
  aiPanel.bottomRightRadius = 24;
  aiPanel.strokes = [{ type: 'SOLID', color: { r: 0.227, g: 0.318, b: 0.427 }, opacity: 0.5 }];
  aiPanel.strokeWeight = 1;

  const aiTitle = figma.createText();
  aiTitle.characters = 'AI 实时分析';
  aiTitle.x = 80;
  aiTitle.y = 30;
  aiTitle.fontSize = 15;
  aiTitle.fontName = { family: 'Inter', style: 'Bold' };
  aiTitle.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
  aiPanel.appendChild(aiTitle);

  const aiStatus = figma.createText();
  aiStatus.characters = '● 解析招标文件要求';
  aiStatus.x = 80;
  aiStatus.y = 55;
  aiStatus.fontSize = 11;
  aiStatus.fontName = { family: 'Inter', style: 'Regular' };
  aiStatus.fills = [{ type: 'SOLID', color: { r: 0.204, g: 0.886, b: 0.537 } }];
  aiPanel.appendChild(aiStatus);

  hero.appendChild(aiPanel);

  return hero;
}

function createCompanySection() {
  const section = figma.createFrame();
  section.name = '公司简介';
  section.resize(1440, 450);
  section.fills = [{ type: 'SOLID', color: { r: 0.976, g: 0.98, b: 0.984 } }];

  const title = figma.createText();
  title.characters = '北京中宏安科技发展有限公司';
  title.x = 520;
  title.y = 80;
  title.fontSize = 36;
  title.fontName = { family: 'Inter', style: 'Bold' };
  title.fills = [{ type: 'SOLID', color: { r: 0.055, g: 0.09, b: 0.145 } }];
  section.appendChild(title);

  const stats = [
    { value: '10+', label: '年行业深耕', desc: '深耕审计、财评、招投标领域' },
    { value: '1万+', label: '服务客户', desc: '覆盖政企、国企、会计师事务所' },
    { value: '24万+', label: '项目数据', desc: '海量行业数据沉淀与智能建模' }
  ];

  let cardX = 80;
  for (const stat of stats) {
    const card = figma.createFrame();
    card.x = cardX;
    card.y = 200;
    card.resize(400, 180);
    card.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
    card.strokes = [{ type: 'SOLID', color: { r: 0.886, g: 0.91, b: 0.933 } }];
    card.strokeWeight = 1;
    card.topLeftRadius = 16;
    card.topRightRadius = 16;
    card.bottomLeftRadius = 16;
    card.bottomRightRadius = 16;
    card.layoutMode = 'VERTICAL';
    card.primaryAxisAlignItems = 'CENTER';
    card.counterAxisAlignItems = 'CENTER';
    card.itemSpacing = 8;

    const value = figma.createText();
    value.characters = stat.value;
    value.fontSize = 48;
    value.fontName = { family: 'Inter', style: 'Bold' };
    value.fills = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[1, 0, 0], [0, 1, 0]], gradientStops: [
      { position: 0, color: { r: 0, g: 0.322, b: 0.851 } },
      { position: 1, color: { r: 0.024, g: 0.714, b: 0.831 } }
    ]}];
    card.appendChild(value);

    const label = figma.createText();
    label.characters = stat.label;
    label.fontSize = 18;
    label.fontName = { family: 'Inter', style: 'Bold' };
    label.fills = [{ type: 'SOLID', color: { r: 0.055, g: 0.09, b: 0.145 } }];
    card.appendChild(label);

    const desc = figma.createText();
    desc.characters = stat.desc;
    desc.fontSize = 13;
    desc.fontName = { family: 'Inter', style: 'Regular' };
    desc.fills = [{ type: 'SOLID', color: { r: 0.384, g: 0.463, b: 0.553 } }];
    card.appendChild(desc);

    section.appendChild(card);
    cardX += 440;
  }

  return section;
}

function createEndorsementSection() {
  const section = figma.createFrame();
  section.name = '权威背书';
  section.resize(1440, 500);
  section.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];

  const title = figma.createText();
  title.characters = '值得信赖的合作伙伴';
  title.x = 540;
  title.y = 110;
  title.fontSize = 36;
  title.fontName = { family: 'Inter', style: 'Bold' };
  title.fills = [{ type: 'SOLID', color: { r: 0.055, g: 0.09, b: 0.145 } }];
  section.appendChild(title);

  const subtitle = figma.createText();
  subtitle.characters = '多方权威认可，品质有保障';
  subtitle.x = 620;
  subtitle.y = 160;
  subtitle.fontSize = 16;
  subtitle.fontName = { family: 'Inter', style: 'Regular' };
  subtitle.fills = [{ type: 'SOLID', color: { r: 0.384, g: 0.463, b: 0.553 } }];
  section.appendChild(subtitle);

  const endorsements = [
    { name: '张总', title: '某大型建筑集团 · 副总裁', tag: '战略合作', quote: '投标无忧帮助我们实现了投标流程的全面数字化升级，中标率提升了30%以上。', color: { r: 0, g: 0.322, b: 0.851 } },
    { name: '李院长', title: '某省级审计事务所 · 所长', tag: '行业伙伴', quote: '中宏安的AI智能体库彻底改变了我们的工作方式，效率提升显著。', color: { r: 0.024, g: 0.714, b: 0.831 } },
    { name: '王处长', title: '某省财政厅 · 采购处', tag: '政府合作', quote: '系统的合规性检测能力非常强，有效降低了项目风险，值得信赖。', color: { r: 0.388, g: 0.4, b: 0.945 } }
  ];

  let cardX = 80;
  for (const e of endorsements) {
    const card = figma.createFrame();
    card.x = cardX;
    card.y = 220;
    card.resize(400, 220);
    card.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
    card.strokes = [{ type: 'SOLID', color: { r: 0.886, g: 0.91, b: 0.933 } }];
    card.strokeWeight = 1;
    card.topLeftRadius = 16;
    card.topRightRadius = 16;
    card.bottomLeftRadius = 16;
    card.bottomRightRadius = 16;
    card.effects = [{
      type: 'DROP_SHADOW',
      color: { r: 0, g: 0, b: 0, a: 0.05 },
      offset: { x: 0, y: 2 },
      radius: 8,
      spread: 0,
      visible: true,
      blendMode: 'NORMAL'
    }];

    const avatar = figma.createRectangle();
    avatar.x = 20;
    avatar.y = 20;
    avatar.resize(48, 48);
    avatar.fills = [{ type: 'SOLID', color: e.color }];
    avatar.topLeftRadius = 12;
    avatar.topRightRadius = 12;
    avatar.bottomLeftRadius = 12;
    avatar.bottomRightRadius = 12;
    card.appendChild(avatar);

    const name = figma.createText();
    name.characters = e.name;
    name.x = 80;
    name.y = 20;
    name.fontSize = 16;
    name.fontName = { family: 'Inter', style: 'Bold' };
    name.fills = [{ type: 'SOLID', color: { r: 0.055, g: 0.09, b: 0.145 } }];
    card.appendChild(name);

    const title = figma.createText();
    title.characters = e.title;
    title.x = 80;
    title.y = 42;
    title.fontSize = 12;
    title.fontName = { family: 'Inter', style: 'Regular' };
    title.fills = [{ type: 'SOLID', color: { r: 0.384, g: 0.463, b: 0.553 } }];
    card.appendChild(title);

    const quote = figma.createText();
    quote.characters = '"' + e.quote + '"';
    quote.x = 20;
    quote.y = 90;
    quote.resize(360, 80);
    quote.fontSize = 14;
    quote.fontName = { family: 'Inter', style: 'Regular' };
    quote.fills = [{ type: 'SOLID', color: { r: 0.384, g: 0.463, b: 0.553 } }];
    quote.lineHeight = { value: 150, unit: 'PERCENT' };
    card.appendChild(quote);

    section.appendChild(card);
    cardX += 440;
  }

  return section;
}

function createCapabilitySection() {
  const section = figma.createFrame();
  section.name = '核心能力';
  section.resize(1440, 700);
  section.fills = [{ type: 'SOLID', color: { r: 0.976, g: 0.98, b: 0.984 } }];

  const title = figma.createText();
  title.characters = '全流程智能投标解决方案';
  title.x = 500;
  title.y = 110;
  title.fontSize = 36;
  title.fontName = { family: 'Inter', style: 'Bold' };
  title.fills = [{ type: 'SOLID', color: { r: 0.055, g: 0.09, b: 0.145 } }];
  section.appendChild(title);

  const subtitle = figma.createText();
  subtitle.characters = '从标书解析到风险检测，从报价策略到合规审查，AI 全程护航';
  subtitle.x = 520;
  subtitle.y = 160;
  subtitle.fontSize = 16;
  subtitle.fontName = { family: 'Inter', style: 'Regular' };
  subtitle.fills = [{ type: 'SOLID', color: { r: 0.384, g: 0.463, b: 0.553 } }];
  section.appendChild(subtitle);

  return section;
}

function createStatsSection() {
  const section = figma.createFrame();
  section.name = '数据统计';
  section.resize(1440, 400);
  section.fills = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[0, 1, 0], [-1, 0, 1]], gradientStops: [
    { position: 0, color: { r: 0.055, g: 0.09, b: 0.145 } },
    { position: 0.5, color: { r: 0.039, g: 0.075, b: 0.18 } },
    { position: 1, color: { r: 0.055, g: 0.09, b: 0.145 } }
  ]}];

  const stats = [
    { value: '98%', label: '准确率' },
    { value: '3分钟', label: '平均检测' },
    { value: '24万+', label: '服务项目' },
    { value: '7×24h', label: '全天候服务' }
  ];

  let statX = 200;
  for (const stat of stats) {
    const value = figma.createText();
    value.characters = stat.value;
    value.x = statX;
    value.y = 150;
    value.fontSize = 48;
    value.fontName = { family: 'Inter', style: 'Bold' };
    value.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
    section.appendChild(value);

    const label = figma.createText();
    label.characters = stat.label;
    label.x = statX;
    label.y = 210;
    label.fontSize = 16;
    label.fontName = { family: 'Inter', style: 'Regular' };
    label.fills = [{ type: 'SOLID', color: { r: 0.612, g: 0.757, b: 1 } }];
    section.appendChild(label);

    statX += 280;
  }

  return section;
}

function createCasesSection() {
  const section = figma.createFrame();
  section.name = '客户案例';
  section.resize(1440, 500);
  section.fills = [{ type: 'SOLID', color: { r: 0.976, g: 0.98, b: 0.984 } }];

  const title = figma.createText();
  title.characters = '他们都在使用投标无忧';
  title.x = 540;
  title.y = 80;
  title.fontSize = 36;
  title.fontName = { family: 'Inter', style: 'Bold' };
  title.fills = [{ type: 'SOLID', color: { r: 0.055, g: 0.09, b: 0.145 } }];
  section.appendChild(title);

  return section;
}

function createGuideSection() {
  const section = figma.createFrame();
  section.name = '操作引导';
  section.resize(1440, 500);
  section.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];

  const title = figma.createText();
  title.characters = '三步开始使用';
  title.x = 620;
  title.y = 80;
  title.fontSize = 36;
  title.fontName = { family: 'Inter', style: 'Bold' };
  title.fills = [{ type: 'SOLID', color: { r: 0.055, g: 0.09, b: 0.145 } }];
  section.appendChild(title);

  const steps = [
    { num: '1', title: '注册账号', desc: '填写基本信息完成注册' },
    { num: '2', title: '上传标书', desc: '上传招标文件和投标文件' },
    { num: '3', title: '获取报告', desc: '3分钟内获得AI智能体检报告' }
  ];

  let stepX = 200;
  for (const step of steps) {
    const num = figma.createText();
    num.characters = step.num;
    num.x = stepX;
    num.y = 180;
    num.fontSize = 64;
    num.fontName = { family: 'Inter', style: 'Bold' };
    num.fills = [{ type: 'SOLID', color: { r: 0, g: 0.322, b: 0.851 } }];
    section.appendChild(num);

    const title = figma.createText();
    title.characters = step.title;
    title.x = stepX;
    title.y = 260;
    title.fontSize = 20;
    title.fontName = { family: 'Inter', style: 'Bold' };
    title.fills = [{ type: 'SOLID', color: { r: 0.055, g: 0.09, b: 0.145 } }];
    section.appendChild(title);

    const desc = figma.createText();
    desc.characters = step.desc;
    desc.x = stepX;
    desc.y = 290;
    desc.fontSize = 14;
    desc.fontName = { family: 'Inter', style: 'Regular' };
    desc.fills = [{ type: 'SOLID', color: { r: 0.384, g: 0.463, b: 0.553 } }];
    section.appendChild(desc);

    stepX += 400;
  }

  return section;
}

function createContactSection() {
  const section = figma.createFrame();
  section.name = '联系方式';
  section.resize(1440, 500);
  section.fills = [{ type: 'SOLID', color: { r: 0.976, g: 0.98, b: 0.984 } }];

  const title = figma.createText();
  title.characters = '随时联系我们';
  title.x = 620;
  title.y = 80;
  title.fontSize = 36;
  title.fontName = { family: 'Inter', style: 'Bold' };
  title.fills = [{ type: 'SOLID', color: { r: 0.055, g: 0.09, b: 0.145 } }];
  section.appendChild(title);

  return section;
}

function createCTASection() {
  const section = figma.createFrame();
  section.name = 'CTA号召';
  section.resize(1440, 400);
  section.fills = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[0, 1, 0], [-1, 0, 1]], gradientStops: [
    { position: 0, color: { r: 0, g: 0.322, b: 0.851 } },
    { position: 0.5, color: { r: 0.388, g: 0.4, b: 0.945 } },
    { position: 1, color: { r: 0, g: 0.322, b: 0.851 } }
  ]}];

  const title = figma.createText();
  title.characters = '准备好提升中标率了吗？';
  title.x = 480;
  title.y = 100;
  title.fontSize = 48;
  title.fontName = { family: 'Inter', style: 'Bold' };
  title.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
  section.appendChild(title);

  const subtitle = figma.createText();
  subtitle.characters = '立即开始使用投标无忧，让 AI 成为您的投标专家';
  subtitle.x = 500;
  subtitle.y = 170;
  subtitle.fontSize = 20;
  subtitle.fontName = { family: 'Inter', style: 'Regular' };
  subtitle.fills = [{ type: 'SOLID', color: { r: 0.8, g: 0.9, b: 1 } }];
  section.appendChild(subtitle);

  const btn = figma.createFrame();
  btn.x = 580;
  btn.y = 230;
  btn.resize(160, 56);
  btn.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
  btn.topLeftRadius = 16;
  btn.topRightRadius = 16;
  btn.bottomLeftRadius = 16;
  btn.bottomRightRadius = 16;
  btn.effects = [{
    type: 'DROP_SHADOW',
    color: { r: 0, g: 0, b: 0, a: 0.2 },
    offset: { x: 0, y: 8 },
    radius: 30,
    spread: 0,
    visible: true,
    blendMode: 'NORMAL'
  }];

  const btnText = figma.createText();
  btnText.characters = '免费开始使用';
  btnText.x = 30;
  btnText.y = 18;
  btnText.fontSize = 16;
  btnText.fontName = { family: 'Inter', style: 'Bold' };
  btnText.fills = [{ type: 'SOLID', color: { r: 0, g: 0.322, b: 0.851 } }];
  btn.appendChild(btnText);
  section.appendChild(btn);

  return section;
}

function createFooter() {
  const footer = figma.createFrame();
  footer.name = 'Footer';
  footer.resize(1440, 400);
  footer.fills = [{ type: 'SOLID', color: { r: 0.039, g: 0.086, b: 0.2 } }];

  const logo = figma.createText();
  logo.characters = '投标无忧';
  logo.x = 80;
  logo.y = 60;
  logo.fontSize = 24;
  logo.fontName = { family: 'Inter', style: 'Bold' };
  logo.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
  footer.appendChild(logo);

  const desc = figma.createText();
  desc.characters = '北京中宏安科技发展有限公司 — 咨询行业的数字化赋能专家';
  desc.x = 80;
  desc.y = 100;
  desc.fontSize = 13;
  desc.fontName = { family: 'Inter', style: 'Regular' };
  desc.fills = [{ type: 'SOLID', color: { r: 0.58, g: 0.647, b: 0.722 } }];
  footer.appendChild(desc);

  const copyright = figma.createText();
  copyright.characters = '© 2025 北京中宏安科技发展有限公司. All rights reserved.';
  copyright.x = 80;
  copyright.y = 350;
  copyright.fontSize = 12;
  copyright.fontName = { family: 'Inter', style: 'Regular' };
  copyright.fills = [{ type: 'SOLID', color: { r: 0.58, g: 0.647, b: 0.722 } }];
  footer.appendChild(copyright);

  return footer;
}

function createPricingHero() {
  const hero = figma.createFrame();
  hero.name = '价格方案Hero';
  hero.resize(1440, 280);
  hero.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];

  const title = figma.createText();
  title.characters = '选择适合您的投标解决方案';
  title.x = 500;
  title.y = 60;
  title.fontSize = 40;
  title.fontName = { family: 'Inter', style: 'Bold' };
  title.fills = [{ type: 'SOLID', color: { r: 0.055, g: 0.09, b: 0.145 } }];
  hero.appendChild(title);

  return hero;
}

function createPricingCards() {
  const cards = figma.createFrame();
  cards.name = '套餐卡片';
  cards.resize(1440, 700);
  cards.fills = [{ type: 'SOLID', color: { r: 0.976, g: 0.98, b: 0.984 } }];

  return cards;
}

function createPricingCTA() {
  const cta = figma.createFrame();
  cta.name = '价格方案CTA';
  cta.resize(1440, 200);
  cta.fills = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[0, 1, 0], [-1, 0, 1]], gradientStops: [
    { position: 0, color: { r: 0.055, g: 0.09, b: 0.145 } },
    { position: 1, color: { r: 0.086, g: 0.137, b: 0.212 } }
  ]}];

  return cta;
}

function createLoginCard() {
  const card = figma.createFrame();
  card.name = '登录卡片';
  card.resize(400, 500);
  card.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
  card.topLeftRadius = 16;
  card.topRightRadius = 16;
  card.bottomLeftRadius = 16;
  card.bottomRightRadius = 16;

  const title = figma.createText();
  title.characters = '后台管理系统';
  title.x = 120;
  title.y = 80;
  title.fontSize = 24;
  title.fontName = { family: 'Inter', style: 'Bold' };
  title.fills = [{ type: 'SOLID', color: { r: 0.055, g: 0.09, b: 0.145 } }];
  card.appendChild(title);

  const subtitle = figma.createText();
  subtitle.characters = '投标无忧管理平台';
  subtitle.x = 135;
  subtitle.y = 115;
  subtitle.fontSize = 14;
  subtitle.fontName = { family: 'Inter', style: 'Regular' };
  subtitle.fills = [{ type: 'SOLID', color: { r: 0.384, g: 0.463, b: 0.553 } }];
  card.appendChild(subtitle);

  // 账号输入框
  const accountLabel = figma.createText();
  accountLabel.characters = '账号';
  accountLabel.x = 40;
  accountLabel.y = 170;
  accountLabel.fontSize = 14;
  accountLabel.fontName = { family: 'Inter', style: 'Bold' };
  accountLabel.fills = [{ type: 'SOLID', color: { r: 0.055, g: 0.09, b: 0.145 } }];
  card.appendChild(accountLabel);

  const accountInput = figma.createRectangle();
  accountInput.x = 40;
  accountInput.y = 195;
  accountInput.resize(320, 48);
  accountInput.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
  accountInput.strokes = [{ type: 'SOLID', color: { r: 0.886, g: 0.91, b: 0.933 } }];
  accountInput.strokeWeight = 1;
  accountInput.topLeftRadius = 8;
  accountInput.topRightRadius = 8;
  accountInput.bottomLeftRadius = 8;
  accountInput.bottomRightRadius = 8;
  card.appendChild(accountInput);

  const accountPlaceholder = figma.createText();
  accountPlaceholder.characters = '请输入管理员账号';
  accountPlaceholder.x = 56;
  accountPlaceholder.y = 210;
  accountPlaceholder.fontSize = 14;
  accountPlaceholder.fontName = { family: 'Inter', style: 'Regular' };
  accountPlaceholder.fills = [{ type: 'SOLID', color: { r: 0.58, g: 0.647, b: 0.722 } }];
  card.appendChild(accountPlaceholder);

  // 密码输入框
  const pwdLabel = figma.createText();
  pwdLabel.characters = '密码';
  pwdLabel.x = 40;
  pwdLabel.y = 263;
  pwdLabel.fontSize = 14;
  pwdLabel.fontName = { family: 'Inter', style: 'Bold' };
  pwdLabel.fills = [{ type: 'SOLID', color: { r: 0.055, g: 0.09, b: 0.145 } }];
  card.appendChild(pwdLabel);

  const pwdInput = figma.createRectangle();
  pwdInput.x = 40;
  pwdInput.y = 288;
  pwdInput.resize(320, 48);
  pwdInput.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
  pwdInput.strokes = [{ type: 'SOLID', color: { r: 0.886, g: 0.91, b: 0.933 } }];
  pwdInput.strokeWeight = 1;
  pwdInput.topLeftRadius = 8;
  pwdInput.topRightRadius = 8;
  pwdInput.bottomLeftRadius = 8;
  pwdInput.bottomRightRadius = 8;
  card.appendChild(pwdInput);

  const pwdPlaceholder = figma.createText();
  pwdPlaceholder.characters = '请输入密码';
  pwdPlaceholder.x = 56;
  pwdPlaceholder.y = 303;
  pwdPlaceholder.fontSize = 14;
  pwdPlaceholder.fontName = { family: 'Inter', style: 'Regular' };
  pwdPlaceholder.fills = [{ type: 'SOLID', color: { r: 0.58, g: 0.647, b: 0.722 } }];
  card.appendChild(pwdPlaceholder);

  // 登录按钮
  const loginBtn = figma.createFrame();
  loginBtn.x = 40;
  loginBtn.y = 360;
  loginBtn.resize(320, 48);
  loginBtn.fills = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[1, 0, 0], [0, 1, 0]], gradientStops: [
    { position: 0, color: { r: 0, g: 0.322, b: 0.851 } },
    { position: 1, color: { r: 0.388, g: 0.4, b: 0.945 } }
  ]}];
  loginBtn.topLeftRadius = 8;
  loginBtn.topRightRadius = 8;
  loginBtn.bottomLeftRadius = 8;
  loginBtn.bottomRightRadius = 8;

  const loginBtnText = figma.createText();
  loginBtnText.characters = '登录';
  loginBtnText.x = 145;
  loginBtnText.y = 14;
  loginBtnText.fontSize = 16;
  loginBtnText.fontName = { family: 'Inter', style: 'Bold' };
  loginBtnText.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
  loginBtn.appendChild(loginBtnText);
  card.appendChild(loginBtn);

  const hint = figma.createText();
  hint.characters = '默认账号: admin / 密码: admin123';
  hint.x = 100;
  hint.y = 430;
  hint.fontSize = 12;
  hint.fontName = { family: 'Inter', style: 'Regular' };
  hint.fills = [{ type: 'SOLID', color: { r: 0.384, g: 0.463, b: 0.553 } }];
  card.appendChild(hint);

  return card;
}

function createSidebar() {
  const sidebar = figma.createFrame();
  sidebar.name = '侧边栏';
  sidebar.resize(250, 1200);
  sidebar.fills = [{ type: 'SOLID', color: { r: 0.039, g: 0.086, b: 0.2 } }];

  const logo = figma.createText();
  logo.characters = '投标无忧';
  logo.x = 70;
  logo.y = 30;
  logo.fontSize = 18;
  logo.fontName = { family: 'Inter', style: 'Bold' };
  logo.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
  sidebar.appendChild(logo);

  const menuItems = ['概览', '资产与支付', '我的订单', '团队管理'];
  let menuY = 120;
  for (const item of menuItems) {
    const menuItem = figma.createFrame();
    menuItem.x = 16;
    menuItem.y = menuY;
    menuItem.resize(218, 44);
    menuItem.fills = item === '概览' ? [{ type: 'SOLID', color: { r: 0, g: 0.322, b: 0.851 } }] : [];
    menuItem.topLeftRadius = 8;
    menuItem.topRightRadius = 8;
    menuItem.bottomLeftRadius = 8;
    menuItem.bottomRightRadius = 8;

    const itemText = figma.createText();
    itemText.characters = item;
    itemText.x = 16;
    itemText.y = 12;
    itemText.fontSize = 14;
    itemText.fontName = { family: 'Inter', style: item === '概览' ? 'Bold' : 'Regular' };
    itemText.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
    menuItem.appendChild(itemText);
    sidebar.appendChild(menuItem);

    menuY += 56;
  }

  return sidebar;
}

function createDashboard() {
  const dashboard = figma.createFrame();
  dashboard.name = '控制台内容区';
  dashboard.x = 250;
  dashboard.resize(1190, 1200);
  dashboard.fills = [{ type: 'SOLID', color: { r: 0.976, g: 0.98, b: 0.984 } }];

  const header = figma.createFrame();
  header.name = '顶部栏';
  header.resize(1190, 64);
  header.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
  header.strokes = [{ type: 'SOLID', color: { r: 0.886, g: 0.91, b: 0.933 } }];
  header.strokeWeight = 1;

  const headerTitle = figma.createText();
  headerTitle.characters = '控制台';
  headerTitle.x = 24;
  headerTitle.y = 20;
  headerTitle.fontSize = 18;
  headerTitle.fontName = { family: 'Inter', style: 'Bold' };
  headerTitle.fills = [{ type: 'SOLID', color: { r: 0.055, g: 0.09, b: 0.145 } }];
  header.appendChild(headerTitle);
  dashboard.appendChild(header);

  // 资产卡片
  const assetCards = figma.createFrame();
  assetCards.name = '资产卡片';
  assetCards.x = 24;
  assetCards.y = 88;
  assetCards.resize(1142, 160);
  assetCards.layoutMode = 'HORIZONTAL';
  assetCards.itemSpacing = 24;
  assetCards.fills = [];

  // 会员卡片
  const memberCard = figma.createFrame();
  memberCard.resize(360, 160);
  memberCard.fills = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[0, 1, 0], [-1, 0, 1]], gradientStops: [
    { position: 0, color: { r: 0.039, g: 0.086, b: 0.2 } },
    { position: 1, color: { r: 0.086, g: 0.137, b: 0.212 } }
  ]}];
  memberCard.topLeftRadius = 16;
  memberCard.topRightRadius = 16;
  memberCard.bottomLeftRadius = 16;
  memberCard.bottomRightRadius = 16;

  const memberTitle = figma.createText();
  memberTitle.characters = '当前套餐';
  memberTitle.x = 24;
  memberTitle.y = 24;
  memberTitle.fontSize = 13;
  memberTitle.fontName = { family: 'Inter', style: 'Regular' };
  memberTitle.fills = [{ type: 'SOLID', color: { r: 0.58, g: 0.647, b: 0.722 } }];
  memberCard.appendChild(memberTitle);

  const memberPlan = figma.createText();
  memberPlan.characters = '企业年度版';
  memberPlan.x = 24;
  memberPlan.y = 55;
  memberPlan.fontSize = 24;
  memberPlan.fontName = { family: 'Inter', style: 'Bold' };
  memberPlan.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
  memberCard.appendChild(memberPlan);

  assetCards.appendChild(memberCard);

  // 额度卡片
  const quotaCard = figma.createFrame();
  quotaCard.resize(360, 160);
  quotaCard.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
  quotaCard.strokes = [{ type: 'SOLID', color: { r: 0.886, g: 0.91, b: 0.933 } }];
  quotaCard.strokeWeight = 1;
  quotaCard.topLeftRadius = 16;
  quotaCard.topRightRadius = 16;
  quotaCard.bottomLeftRadius = 16;
  quotaCard.bottomRightRadius = 16;

  const quotaTitle = figma.createText();
  quotaTitle.characters = '剩余权益';
  quotaTitle.x = 24;
  quotaTitle.y = 24;
  quotaTitle.fontSize = 13;
  quotaTitle.fontName = { family: 'Inter', style: 'Regular' };
  quotaTitle.fills = [{ type: 'SOLID', color: { r: 0.384, g: 0.463, b: 0.553 } }];
  quotaCard.appendChild(quotaTitle);

  const quotaValue = figma.createText();
  quotaValue.characters = '48 / 50次';
  quotaValue.x = 24;
  quotaValue.y = 55;
  quotaValue.fontSize = 36;
  quotaValue.fontName = { family: 'Inter', style: 'Bold' };
  quotaValue.fills = [{ type: 'SOLID', color: { r: 0.055, g: 0.09, b: 0.145 } }];
  quotaCard.appendChild(quotaValue);

  assetCards.appendChild(quotaCard);

  // 余额卡片
  const balanceCard = figma.createFrame();
  balanceCard.resize(360, 160);
  balanceCard.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
  balanceCard.strokes = [{ type: 'SOLID', color: { r: 0.886, g: 0.91, b: 0.933 } }];
  balanceCard.strokeWeight = 1;
  balanceCard.topLeftRadius = 16;
  balanceCard.topRightRadius = 16;
  balanceCard.bottomLeftRadius = 16;
  balanceCard.bottomRightRadius = 16;

  const balanceTitle = figma.createText();
  balanceTitle.characters = '账户余额';
  balanceTitle.x = 24;
  balanceTitle.y = 24;
  balanceTitle.fontSize = 13;
  balanceTitle.fontName = { family: 'Inter', style: 'Regular' };
  balanceTitle.fills = [{ type: 'SOLID', color: { r: 0.384, g: 0.463, b: 0.553 } }];
  balanceCard.appendChild(balanceTitle);

  const balanceValue = figma.createText();
  balanceValue.characters = '¥ 1,250.00';
  balanceValue.x = 24;
  balanceValue.y = 55;
  balanceValue.fontSize = 36;
  balanceValue.fontName = { family: 'Inter', style: 'Bold' };
  balanceValue.fills = [{ type: 'SOLID', color: { r: 0.055, g: 0.09, b: 0.145 } }];
  balanceCard.appendChild(balanceValue);

  assetCards.appendChild(balanceCard);

  dashboard.appendChild(assetCards);

  return dashboard;
}

// 导出函数供 UI 调用
figma.ui.postMessage({ type: 'plugin-ready' });
