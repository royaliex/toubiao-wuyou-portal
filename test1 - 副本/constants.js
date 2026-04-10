

import { ProjectStatus } from './types.js';
// 透出枚举，方便其它模块统一引用
export { ProjectStatus };

export const CURRENT_USER = {
  name: "张三",
  role: "高级投标专员",
  avatar: "https://picsum.photos/100/100",
  company: "北京钢之杰智控技术有限公司",
  phone: "138****8888",
  email: "zhangsan@gangzhijie.com",
  // Membership Data
  isEnterprise: true,
  enterprisePacks: 5, // Bought 5 enterprise packs
  singlePacks: 0,
  totalCredits: 250, // 5 * 50
  usedCredits: 128,
  expireDate: "2024-12-31"
};

// --- SUMMARY LIST ---
export const MOCK_PROJECTS = [
  {
    id: 'P-2023001',
    name: '北京市朝阳区智慧城市安防监控系统升级改造项目',
    code: 'BJ-CY-2023-8821',
    amount: 500,
    region: '北京市',
    uploadDate: '2023-10-25',
    status: ProjectStatus.COMPLETED,
    scoreEstimate: 92.5,
    riskCount: 0, // Changed from wasteBidProb
    tags: ['政府采购', '安防工程', '技术标重', '综合评分法']
  },
  {
    id: 'P-2023002',
    name: '上海市浦东新区教育局“数字校园”一体化平台建设',
    code: 'SH-PD-2023-1002',
    amount: 280,
    region: '上海市',
    uploadDate: '2023-11-02',
    status: ProjectStatus.ANALYZING,
    scoreEstimate: 78.5,
    riskCount: 3, // Changed from wasteBidProb
    tags: ['教育信息化', '软件开发', '信创适配']
  }
];

export const MOCK_STATS = [
  { label: '自查项目总数', value: 128, trend: 12, type: 'total' },
  { label: '正在分析', value: 3, type: 'progress' },
  { label: '分析完成', value: 115, trend: 5, type: 'completed' },
  { label: '待上传/处理', value: 10, type: 'pending' },
];

// ==================================================================================
// DATA P-2023001: 北京安防项目 (Hardware/Engineering Focused)
// ==================================================================================
const DATA_P_2023001 = {
  bidFile: {
    name: '投标文件_北京安防项目.pdf',
    size: 5242880, // 5MB
    uploadTime: '2023-10-25T10:00:00.000Z'
  }, // 投标文件（可选），如果有则启用所有功能模块
  tenderInfo: {
    projectName: '北京市朝阳区智慧城市安防监控系统升级改造项目',
    maxPrice: '500.00 万元',
    evaluationMethod: 'COMPREHENSIVE', // 'COMPREHENSIVE' | 'LOWEST_PRICE'
    isSMEOnly: false,
    allowJointVenture: false,
    bidSecurity: '10.00 万元',
    contractPeriod: '180 日历天',
    
    bidFormatRequirements: [
      { id: 'F-01', content: '投标文件应采用A4幅面纸张格式进行排版，所有字体应当清晰可辨，正文建议使用宋体或仿宋小四号字。', page: 18 },
      { id: 'F-02', content: '投标文件应编制目录，并编写页码。页码应从目录后一页开始连续编码。', page: 18 },
      { id: 'F-03', content: '电子投标文件必须使用CA数字证书进行电子签章。未签章或签章不完整的将被视为无效投标。', page: 19 },
      { id: 'F-04', content: '投标文件应按“资格审查文件”、“商务标”、“技术标”分册编制和上传。', page: 19 },
      { id: 'F-05', content: '技术标部分（暗标）不得出现任何能够识别投标人身份的字符、徽标（LOGO）、人员姓名等，否则将导致废标。', page: 20 },
      { id: 'F-06', content: '投标报价文件应包含分项报价表，且分项报价合计必须与投标总价一致。', page: 21 },
      { id: 'F-07', content: '所有扫描件（如资质证书、合同）必须清晰，且方向端正，建议分辨率不低于200dpi。', page: 21 }
    ],

    qualifications: [
      { id: 'Q-001', content: '投标人须具备建设行政主管部门颁发的电子与智能化工程专业承包二级及以上资质，且证书在有效期内。', page: 8 },
      { id: 'Q-002', content: '投标人须具备有效的安全生产许可证，且证书载明的企业名称与营业执照一致，无暂扣或吊销情形。', page: 8 },
      { id: 'Q-003', content: '拟派项目经理须具备机电工程专业一级注册建造师执业资格，并提供在本单位缴纳的社保证明。', page: 9 },
      { id: 'Q-004', content: '拟派项目经理须具备有效的安全生产考核合格证书（B本），且该证书必须在有效期内方为有效。', page: 9 },
      { id: 'Q-005', content: '拟派项目经理不得担任其他在施建设工程项目的项目经理，需提供无在建项目承诺书并加盖公章。', page: 9 },
      { id: 'Q-006', content: '投标人近三年（2020年1月1日至今）至少具有一个合同金额在400万元及以上的类似安防监控工程业绩。', page: 12 },
      { id: 'Q-007', content: '投标人须提供2020-2022年度经第三方会计师事务所审计的财务审计报告（包含资产负债表、利润表、现金流量表及附注）。', page: 13 },
      { id: 'Q-008', content: '投标人须提供开标前近6个月内任意1个月的依法缴纳税收的银行回单或税务部门出具的完税证明。', page: 14 },
      { id: 'Q-009', content: '投标人须提供开标前近6个月内任意1个月的依法缴纳社会保障资金的银行缴费回单或社保中心证明。', page: 14 },
      { id: 'Q-010', content: '投标人未被列入“信用中国”网站失信被执行人、重大税收违法失信主体名单、政府采购严重违法失信行为记录名单。', page: 15 },
      { id: 'Q-011', content: '本项目不接受联合体投标，法定代表人为同一人的两个及两个以上法人，不得同时参加本项目投标。', page: 16 }
    ],

    invalidBidClauses: [
      { id: 'INV-001', content: '投标函及投标函附录未按招标文件规定加盖投标人公章及法定代表人签字或盖章的（签字章无效，必须手签或人名章）。', page: 22 },
      { id: 'INV-002', content: '未按招标文件要求提交投标保证金的（以投标截止时间前到达招标代理机构指定账户为准，逾期视为未缴纳）。', page: 23 },
      { id: 'INV-003', content: '投标报价超过最高投标限价（500万元人民币）的，或投标报价低于成本价且无法提供合理说明的。', page: 24 },
      { id: 'INV-004', content: '投标文件未按招标文件要求密封和标记的，或者外层包装未加盖骑缝章导致密封不完整的。', page: 24 },
      { id: 'INV-005', content: '投标人递交两份或多份内容不同的投标文件，或在一份投标文件中对同一招标项目报有两个或多个报价，且未声明哪一个有效的。', page: 25 },
      { id: 'INV-006', content: '技术规格书中带“★”号的实质性要求出现负偏离的，或者未能提供相关证明材料证明技术指标响应情况的。', page: 25 },
      { id: 'INV-007', content: '同一品牌同一型号产品由两家及以上投标人参加投标的，且未提供原厂唯一授权证明文件的。', page: 25 },
      { id: 'INV-008', content: '不同投标人的投标文件由同一单位或者个人编制的，或投标文件制作机器码（MAC地址、硬盘序列号等）一致的。', page: 26 },
      { id: 'INV-009', content: '不同投标人的投标文件异常一致或者投标报价呈规律性差异的，经评标委员会认定为串通投标的。', page: 26 },
      { id: 'INV-010', content: '不同投标人的投标保证金从同一单位或者个人的账户转出的，或从同一IP地址上传电子投标文件的。', page: 26 },
      { id: 'INV-011', content: '投标有效期短于招标文件规定期限（90日历天）的，或未在投标函中承诺响应投标有效期的。', page: 27 }
    ],

    substantiveRequirements: [
      { id: 'SUB-001', content: '★前端摄像机必须支持H.265/H.264/MJPEG编码格式，最低照度要求彩色模式下不高于0.001Lux。', page: 45 },
      { id: 'SUB-002', content: '★前端摄像机防护等级不低于IP67，防暴等级不低于IK10，需提供CNAS认可的第三方检测报告复印件。', page: 45 },
      { id: 'SUB-003', content: '★集中存储服务器必须支持RAID 0,1,5,6,10,50,60多种RAID模式，且支持硬盘热插拔和全局热备功能。', page: 46 },
      { id: 'SUB-004', content: '★存储系统总有效容量不得低于500TB，且必须配置企业级监控专用硬盘（7200转以上）。', page: 46 },
      { id: 'SUB-005', content: '★视频综合平台必须支持GB/T 28181-2016标准，支持与上级公安视频平台进行级联对接。', page: 47 },
      { id: 'SUB-006', content: '★核心交换机交换容量≥25.6Tbps，包转发率≥5000Mpps，需提供工信部进网许可证复印件。', page: 48 },
      { id: 'SUB-007', content: '★必须提供针对本项目的3年7×24小时原厂免费上门质保服务承诺函原件（加盖设备制造厂商公章）。', page: 49 },
      { id: 'SUB-008', content: '★系统必须具备人脸识别功能，支持黑名单报警，人脸库容量不小于10万张，识别准确率≥99.5%。', page: 50 },
      { id: 'SUB-009', content: '★室外光缆必须采用G.652D单模光纤，PE护套，衰减系数≤0.36dB/km (1310nm波长)。', page: 52 },
      { id: 'SUB-010', content: '★施工期间必须保证原有监控系统正常运行，新旧系统割接期间停机时间累计不超过4小时，并提供应急预案。', page: 55 }
    ]
  },

  historicalQuotes: [
    { name: '通州区智慧平安小区建设工程', winner: '北京xx科技有限公司', maxPrice: 420, bidPrice: 395.6, rate: 94.2, date: '2023-07' },
    { name: '海淀区视频汇聚共享平台项目', winner: '太极计算机股份有限公司', maxPrice: 1200, bidPrice: 1146.0, rate: 95.5, date: '2022-12' },
    { name: '丰台区雪亮工程一期项目', winner: '中电科xx集团', maxPrice: 850, bidPrice: 790.5, rate: 93.0, date: '2023-05' },
    { name: '大兴区智能交通系统维护', winner: '千方科技', maxPrice: 600, bidPrice: 576.0, rate: 96.0, date: '2023-01' },
    { name: '朝阳区老旧小区安防改造', winner: '北京xx智能工程有限公司', maxPrice: 380, bidPrice: 353.4, rate: 93.0, date: '2023-02' },
  ],

  riskIssues: [
    {
      id: 'RISK-01',
      riskCategory: 'QUALIFICATION',
      title: '财务审计报告年份缺失风险',
      description: '【对应条款 Q-007】招标文件明确要求提供 2020-2022 三年完整审计报告，我方资格标文件中仅识别到 2021 和 2022 年度的报告扫描件，缺少 2020 年度报告，这将导致资格审查不通过。',
      suggestion: '请务必补充 2020 年度财务审计报告！若公司成立于 2020 年之后，需提供成立以来的报告并附说明函。',
      tenderRequirement: '投标人须提供2020-2022年度经第三方会计师事务所审计的财务审计报告（包含资产负债表、利润表、现金流量表及附注）。',
      bidResponse: '资格标 P.58-80：仅包含 2021、2022 年度报告，缺失 2020 年度。',
      severity: 'high',
      pageRef: { docName: '资格标.pdf', page: 58 }
    },
    {
      id: 'RISK-02',
      riskCategory: 'COMPLIANCE_SUBSTANTIVE',
      title: '技术参数正偏离提示',
      description: '【对应条款 SUB-001】招标文件实质性条款要求摄像机最低照度≤0.001Lux，我方选用海康威视型号实测照度为0.0005Lux（优于指标要求），此为正偏离。',
      suggestion: '正偏离符合招标要求，建议在《技术规格偏离表》中明确注明“正偏离”字样，以争取技术评审专家的好感分。',
      tenderRequirement: '★前端摄像机必须支持H.265/H.264/MJPEG编码格式，最低照度要求彩色模式下不高于0.001Lux。',
      bidResponse: '海康威视 DS-2CD7xxx，最低照度 0.0005Lux (正偏离)',
      severity: 'low',
      pageRef: { docName: '技术标.pdf', page: 45 }
    },
    {
      id: 'RISK-03',
      riskCategory: 'FORMAT',
      title: '目录页码对应性检查',
      description: '【对应条款 INV-004】AI 自动校验发现，技术标目录中“第三章 系统架构设计”索引页码为 P.15，但实际内容位于 P.16，存在 1 页偏差，可能被评委认定为制作粗糙。',
      suggestion: '建议在封标前重新生成自动目录，确保页码精准对应，体现标书编制的严谨性。',
      tenderRequirement: '投标文件应编制清晰的目录，页码与内容对应。',
      bidResponse: '目录页码：15；实际页码：16',
      severity: 'low',
      pageRef: { docName: '技术标.pdf', page: 3 }
    }
  ],

  scoreDetails: [
    { 
      id: 'S-PRICE', 
      category: 'PRICE', 
      name: '投标报价', 
      fullScore: 40, 
      myScore: 38.5, 
      isObjective: true, 
      tenderRequirement: '采用基准价法：以有效投标人平均价为基准价，偏差±1%扣0.5分。最低价不一定得分最高。', 
      tenderPage: 32,
      bidResponse: '488.00万元', 
      bidPage: 1,
      analysisReason: '报价略高于预测基准价，预计扣1.5分。', 
      pageRef: '商务标 P.1' 
    },
    { 
      id: 'S-TECH-01', 
      category: 'TECHNICAL', 
      name: '总体技术方案', 
      fullScore: 10, 
      myScore: 8.5, 
      isObjective: false, 
      tenderRequirement: '方案科学合理、逻辑清晰，针对性强。优得9-10分，良7-8分，一般4-6分。重点考察对“老旧小区线路改造”难点的分析与应对。', 
      tenderPage: 36,
      bidResponse: '提供了详细的拓扑图与点位部署图，包含AI分析专项设计。对老旧小区线路改造有专项章节。', 
      bidPage: 88,
      analysisReason: '方案完整度高，结构清晰。对“老旧小区线路改造”的应对措施较具体，但现场勘察图片的丰富度稍逊。', 
      pageRef: '技术标 P.88' 
    },
    { 
      id: 'S-TECH-02', 
      category: 'TECHNICAL', 
      name: '关键设备选型', 
      fullScore: 10, 
      myScore: 10, 
      isObjective: true, 
      tenderRequirement: '前端摄像机、存储服务器、综合平台等核心设备性能指标优于招标要求。优得9-10分，良6-8分。提供CNAS检测报告得满分。', 
      tenderPage: 37,
      bidResponse: '选用海康威视最新系列，核心参数均为正偏离，且附带了全套CNAS检测报告。', 
      bidPage: 105,
      analysisReason: '所有关键设备参数均为正偏离，且检测报告齐全有效，预计满分。', 
      pageRef: '技术标 P.105' 
    },
    { 
      id: 'S-TECH-03', 
      category: 'TECHNICAL', 
      name: '系统功能演示', 
      fullScore: 5, 
      myScore: 4, 
      isObjective: false, 
      tenderRequirement: '针对本项目的人脸识别、车辆检索功能进行实机演示或视频演示。演示流畅、功能完备得5分。', 
      tenderPage: 37,
      bidResponse: '提供了系统功能演示视频（U盘形式提交），涵盖了人脸布控、轨迹回放等功能。', 
      bidPage: 12,
      analysisReason: '演示视频清晰，功能覆盖率90%。但在“跨摄像机追踪”场景下演示稍显卡顿。', 
      pageRef: '技术标 P.12' 
    },
    { 
      id: 'S-TECH-04', 
      category: 'TECHNICAL', 
      name: '施工组织设计', 
      fullScore: 5, 
      myScore: 4.5, 
      isObjective: false, 
      tenderRequirement: '施工进度计划合理（横道图/网络图），劳动力安排充足，安全文明施工措施得力。', 
      tenderPage: 38,
      bidResponse: '提供了详细的Project进度计划，精确到天。安全员配置足额。', 
      bidPage: 150,
      analysisReason: '计划周密，包含雨季施工措施。横道图逻辑清晰。', 
      pageRef: '技术标 P.150' 
    },
    { 
      id: 'S-TECH-05', 
      category: 'TECHNICAL', 
      name: '售后服务承诺', 
      fullScore: 5, 
      myScore: 5, 
      isObjective: true, 
      tenderRequirement: '提供3年及以上原厂质保承诺函得3分；提供本地化服务团队（2小时响应）得2分。', 
      tenderPage: 38,
      bidResponse: '承诺5年质保（正偏离），并在本区设有办事处，承诺30分钟到场。', 
      bidPage: 200,
      analysisReason: '服务承诺大幅优于招标要求，具备本地团队，满分无疑。', 
      pageRef: '技术标 P.200' 
    },
    { 
      id: 'S-BIZ-01', 
      category: 'BUSINESS', 
      name: '企业业绩', 
      fullScore: 10, 
      myScore: 10, 
      isObjective: true, 
      tenderRequirement: '近三年每提供1个500万以上类似安防业绩得2分，满分10分。需提供合同及验收证明复印件。', 
      tenderPage: 39,
      bidResponse: '已提供5个符合条件的合同复印件及验收证明（金额分别为850万、620万、1200万、550万、900万）。', 
      bidPage: 210,
      analysisReason: '业绩数量充足，金额均超过500万，材料完整，预计满分。', 
      pageRef: '商务标 P.210' 
    },
    { 
      id: 'S-BIZ-02', 
      category: 'BUSINESS', 
      name: '项目团队配置', 
      fullScore: 6, 
      myScore: 5, 
      isObjective: true, 
      tenderRequirement: '项目经理具备一级注册建造师得3分；技术负责人具备高级工程师职称得2分；安全员具备C本得1分。', 
      tenderPage: 39,
      bidResponse: '项目经理李四（一级一建），技术负责人（高级工程师），安全员（C本）。', 
      bidPage: 230,
      analysisReason: '人员证书齐全，但安全员C本证书有效期距离截止日仅剩2个月，存在微小风险，暂按满分计算。', 
      pageRef: '商务标 P.230' 
    },
    { 
      id: 'S-BIZ-03', 
      category: 'BUSINESS', 
      name: '企业认证体系', 
      fullScore: 4, 
      myScore: 4, 
      isObjective: true, 
      tenderRequirement: '具备ISO9001质量管理体系、ISO14001环境管理体系、ISO45001职业健康安全管理体系认证得3分；具备CMMI5级认证得1分。', 
      tenderPage: 40,
      bidResponse: '提供了上述三体系认证证书及CMMI5级证书扫描件。', 
      bidPage: 245,
      analysisReason: '证书齐全且在有效期内，满分。', 
      pageRef: '商务标 P.245' 
    },
    { 
      id: 'S-BIZ-04', 
      category: 'BUSINESS', 
      name: '财务状况', 
      fullScore: 5, 
      myScore: 5, 
      isObjective: true, 
      tenderRequirement: '近三年财务状况良好，无亏损。2022年度营业收入大于1亿元得3分，0.5-1亿元得1分。', 
      tenderPage: 40,
      bidResponse: '提供了2022年度审计报告，营业收入为1.2亿元，净利润为盈利。', 
      bidPage: 260,
      analysisReason: '营收指标满足大于1亿元的要求，满分。', 
      pageRef: '商务标 P.260' 
    },
    { 
      id: 'S-PATENT', 
      category: 'TECHNICAL', 
      name: '技术创新(专利)', 
      fullScore: 0, 
      myScore: 0, 
      isObjective: true, 
      tenderRequirement: '(此项包含在技术方案评分中)', 
      tenderPage: 35,
      bidResponse: '...', 
      bidPage: 112,
      analysisReason: '...', 
      pageRef: '技术标 P.112' 
    },
  ],

  similarWaste: [
    { 
      id: 'SW-1', 
      projectName: '北京市丰台区雪亮工程一期建设项目', 
      reason: '技术标中未按招标文件要求提供“发明专利证书”原件的扫描件，仅提供了复印件，导致技术客观分被判无效。', 
      similarity: 92, region: '北京', amount: '850.00万元', date: '2023-05' 
    },
    { 
      id: 'SW-2', 
      projectName: '通州区智慧平安小区安防设施建设工程', 
      reason: '提供的专利证书为“外观设计专利”，不满足招标文件“发明专利”的实质性要求，导致技术分大幅落后而未中标。', 
      similarity: 88, region: '北京', amount: '420.00万元', date: '2023-07' 
    },
    { 
      id: 'SW-3', 
      projectName: '朝阳区老旧小区安防设施升级改造项目', 
      reason: '拟派项目经理的安全生产考核合格证书（B本）在开标当天已过期，导致资格审查直接不通过，遗憾废标。', 
      similarity: 95, region: '北京', amount: '380.00万元', date: '2023-02' 
    },
    { 
      id: 'SW-4', 
      projectName: '海淀区城市视频汇聚共享平台建设项目', 
      reason: '核心交换机包转发率参数出现负偏离（招标文件要求≥3000Mpps，投标响应为2800Mpps），触犯了★号实质性条款。', 
      similarity: 85, region: '北京', amount: '1200.00万元', date: '2022-12' 
    },
    { 
      id: 'SW-5', 
      projectName: '大兴区智能交通信号控制系统维护项目', 
      reason: '商务标中未按招标文件要求提供连续三年的财务审计报告，仅提供了两年的报告，被评标委员会认定为资格不符。', 
      similarity: 80, region: '北京', amount: '600.00万元', date: '2023-01' 
    }
  ],

  credit: [
    { id: 'CR-1', type: '工商经营异常名录', entity: '北京钢之杰智控', status: 'PASS', detail: '经查询国家企业信用信息公示系统，该公司未被列入经营异常名录。' },
    { id: 'CR-2', type: '失信被执行人查询', entity: '北京钢之杰智控', status: 'PASS', detail: '经查询中国执行信息公开网，该公司及法定代表人均无失信被执行记录。' },
    { id: 'CR-3', type: '重大税收违法案件', entity: '北京钢之杰智控', status: 'PASS', detail: '经查询国家税务总局网站，该公司未被列入重大税收违法失信主体名单。' },
    { id: 'CR-4', type: '政府采购严重违法', entity: '北京钢之杰智控', status: 'PASS', detail: '经查询中国政府采购网，该公司三年内无政府采购严重违法失信行为记录。' },
    { id: 'CR-5', type: '行政处罚记录', entity: '北京钢之杰智控', status: 'WARNING', detail: '发现 1 条 2021 年的简易程序行政处罚（已结案），罚款 2000 元，不影响本次投标资格。' },
    { id: 'CR-6', type: '关联企业风险排查', entity: '子公司A (控股51%)', status: 'PASS', detail: '对关联控股子公司进行了穿透式核查，未发现严重的失信或违约记录。' }
  ],
  
  timeline: [],
  collusionWarnings: []
};

// ==================================================================================
// DATA P-2023002: 上海教育项目 (Software/Platform Focused)
// ==================================================================================
const DATA_P_2023002 = {
  bidFile: {
    name: '投标文件_上海教育项目.pdf',
    size: 4194304, // 4MB
    uploadTime: '2023-11-02T14:30:00.000Z'
  }, // 投标文件（可选），如果有则启用所有功能模块
  tenderInfo: {
    projectName: '上海市浦东新区教育局“数字校园”一体化平台建设',
    maxPrice: '280.00 万元',
    evaluationMethod: 'COMPREHENSIVE',
    isSMEOnly: true,
    allowJointVenture: false,
    bidSecurity: '5.00 万元',
    contractPeriod: '12 个月',
    
    bidFormatRequirements: [
      { id: 'F-01', content: '电子投标文件格式必须为PDF，且文件大小不超过300MB。', page: 5 },
      { id: 'F-02', content: '技术部分必须提供软件原型截图或演示链接。', page: 6 },
      { id: 'F-03', content: '所有软件著作权证书必须加盖公章，并提供查询网页截图。', page: 7 }
    ],

    qualifications: [
      { id: 'Q-001', content: '投标人须具备CMMI 3级及以上认证证书。', page: 10 },
      { id: 'Q-002', content: '投标人须具备有效的软件企业证书（双软认证）。', page: 10 },
      { id: 'Q-003', content: '项目负责人必须具备PMP项目管理专业人士资格证书。', page: 11 },
      { id: 'Q-004', content: '投标人近三年至少完成过一个200万以上的教育信息化平台项目。', page: 12 },
      { id: 'Q-005', content: '本项目专门面向中小微企业采购，需提供《中小企业声明函》。', page: 13 }
    ],

    invalidBidClauses: [
      { id: 'INV-001', content: '未提供软件原型演示视频或演示链接无法访问的。', page: 20 },
      { id: 'INV-002', content: '未按要求提供《中小企业声明函》或声明内容不实的。', page: 21 },
      { id: 'INV-003', content: '技术方案中未涉及信创适配方案（国产数据库/操作系统兼容性）的。', page: 22 },
      { id: 'INV-004', content: '投标报价超过最高限价280万元的。', page: 23 }
    ],

    substantiveRequirements: [
      { id: 'SUB-001', content: '★平台必须基于微服务架构开发，支持Docker容器化部署。', page: 30 },
      { id: 'SUB-002', content: '★必须支持国产数据库（达梦、人大金仓）和国产操作系统（麒麟、统信）。', page: 31 },
      { id: 'SUB-003', content: '★须提供不少于3年的免费软件维护服务。', page: 32 },
      { id: 'SUB-004', content: '★系统必须通过等保三级测评，并提供第三方测评报告。', page: 33 }
    ]
  },

  historicalQuotes: [
    { name: '静安区教育云平台二期', winner: '上海xx软件公司', maxPrice: 300, bidPrice: 285.0, rate: 95.0, date: '2023-08' },
    { name: '徐汇区智慧校园管理系统', winner: '万达信息', maxPrice: 500, bidPrice: 465.0, rate: 93.0, date: '2023-05' },
    { name: '闵行区数字教材平台', winner: '科大讯飞', maxPrice: 400, bidPrice: 388.0, rate: 97.0, date: '2023-02' }
  ],

  riskIssues: [
    {
      id: 'RISK-SH-01',
      riskCategory: 'QUALIFICATION',
      title: 'PMP证书有效期过期风险',
      description: '【对应条款 Q-003】系统检测到拟派项目负责人“王五”的PMP证书有效期截止至 2023-10-30，而本项目开标时间为 2023-11-15，证书在开标时已失效，将直接导致资格审查不通过。',
      suggestion: '这是致命废标项！请立即更换其他持有有效PMP证书的项目经理，或上传最新的续证成功证明文件。',
      tenderRequirement: '项目负责人必须具备PMP项目管理专业人士资格证书，且在有效期内。',
      bidResponse: '证书扫描件有效期至 2023-10-30 (已过期)',
      severity: 'high',
      pageRef: { docName: '商务标.pdf', page: 45 }
    },
    {
      id: 'RISK-SH-02',
      riskCategory: 'COMPLIANCE_SUBSTANTIVE',
      title: '信创国产化适配报告缺失',
      description: '【对应条款 SUB-002】招标文件实质性条款要求必须支持国产操作系统（麒麟、统信），并提供兼容性测试报告。技术标中仅承诺了支持，但未附上相应的第三方测试报告或厂商互认证书。',
      suggestion: '请务必补充针对麒麟或统信操作系统的兼容性测试报告扫描件，否则极大概率被判定为实质性条款响应不全。',
      tenderRequirement: '★必须支持国产数据库和国产操作系统，并提供相关证明材料。',
      bidResponse: '技术方案 P.90：文字承诺支持，未见测试报告附件。',
      severity: 'high',
      pageRef: { docName: '技术标.pdf', page: 90 }
    },
    {
      id: 'RISK-SH-03',
      riskCategory: 'FORMAT',
      title: '原型演示链接无法访问',
      description: '【对应条款 INV-001】AI 自动访问了技术标中提供的原型演示链接 (http://demo.xxx.com/campus)，返回状态码 404 Not Found。演示链接失效将被视为未提供演示。',
      suggestion: '请检查演示服务器状态及链接地址是否正确，确保外网可无障碍访问，或提供备用的演示视频文件。',
      tenderRequirement: '技术部分必须提供软件原型截图或演示链接，链接需保持畅通。',
      bidResponse: '演示链接：http://demo.xxx.com/campus (无法访问)',
      severity: 'high',
      pageRef: { docName: '技术标.pdf', page: 12 }
    },
    {
      id: 'RISK-SH-04',
      riskCategory: 'COMPLIANCE',
      title: '投标有效期响应偏差',
      description: '【对应条款 F-01】招标文件要求投标有效期为90天，但投标函中写的是“60天”。虽然不是资格条件，但属于符合性审查的重要内容。',
      suggestion: '请将投标函中的有效期修改为“90日历天”或“响应招标文件要求”，避免因低级错误导致符合性审查扣分或废标。',
      tenderRequirement: '投标有效期：90日历天。',
      bidResponse: '投标函：承诺投标有效期为60日历天。',
      severity: 'high',
      pageRef: { docName: '商务标.pdf', page: 3 }
    }
  ],

  scoreDetails: [
    { 
      id: 'S-PRICE-SH', 
      category: 'PRICE', 
      name: '投标报价', 
      fullScore: 30, 
      myScore: 28.5, 
      isObjective: true, 
      tenderRequirement: '采用综合评分法，最低价得满分30分，每高于最低价1%扣0.5分。', 
      tenderPage: 40,
      bidResponse: '265.00万元', 
      bidPage: 1,
      analysisReason: '报价具有一定竞争力，但在预测中略高于可能的最低价（约258万），预计扣1.5分。', 
      pageRef: '商务标 P.1' 
    },
    { 
      id: 'S-TECH-SH-01', 
      category: 'TECHNICAL', 
      name: '微服务架构设计', 
      fullScore: 10, 
      myScore: 9, 
      isObjective: false, 
      tenderRequirement: '架构设计科学合理，采用微服务架构，具备高可用、高并发处理能力。', 
      tenderPage: 45,
      bidResponse: '采用 Spring Cloud Alibaba 微服务技术栈，设计了完善的服务注册、配置中心及熔断机制。', 
      bidPage: 50,
      analysisReason: '架构选型主流且成熟，对高并发场景下的限流降级策略描述详细，得分较高。', 
      pageRef: '技术标 P.50' 
    },
    { 
      id: 'S-TECH-SH-02', 
      category: 'TECHNICAL', 
      name: '功能模块实现', 
      fullScore: 15, 
      myScore: 14, 
      isObjective: false, 
      tenderRequirement: '对教务管理、学生成长档案、排课选课等核心功能的实现程度及UI交互设计。', 
      tenderPage: 46,
      bidResponse: '核心功能全覆盖，提供了详细的UI高保真原型图，界面设计现代简洁。', 
      bidPage: 65,
      analysisReason: '功能响应点对点应答完善，UI设计是亮点，预计能获得评委好感。', 
      pageRef: '技术标 P.65' 
    },
    { 
      id: 'S-TECH-SH-03', 
      category: 'TECHNICAL', 
      name: '信创适配能力', 
      fullScore: 5, 
      myScore: 0, 
      isObjective: true, 
      tenderRequirement: '提供国产操作系统（麒麟/统信）和国产数据库（达梦/人大金仓）的兼容性适配报告。缺一项扣2.5分。', 
      tenderPage: 47,
      bidResponse: '仅提供了达梦数据库的兼容性说明，缺失操作系统适配报告。', 
      bidPage: 90,
      analysisReason: '缺少关键的操作系统适配报告，此项客观分直接扣除，且引发合规风险。', 
      pageRef: '技术标 P.90' 
    },
    { 
      id: 'S-TECH-SH-04', 
      category: 'TECHNICAL', 
      name: '数据迁移方案', 
      fullScore: 5, 
      myScore: 4, 
      isObjective: false, 
      tenderRequirement: '针对旧系统历史数据的清洗、迁移及校验方案。', 
      tenderPage: 48,
      bidResponse: '制定了详细的ETL数据迁移流程，包含数据映射规则和回滚机制。', 
      bidPage: 110,
      analysisReason: '方案逻辑严密，考虑到数据清洗的复杂性，是一个加分项。', 
      pageRef: '技术标 P.110' 
    },
    { 
      id: 'S-TECH-SH-05', 
      category: 'TECHNICAL', 
      name: '信息安全保障', 
      fullScore: 5, 
      myScore: 5, 
      isObjective: true, 
      tenderRequirement: '系统设计需符合等保三级要求，提供相关的安全设计专篇。', 
      tenderPage: 49,
      bidResponse: '包含完整的等保三级安全设计，涉及身份鉴别、访问控制、安全审计等层面。', 
      bidPage: 125,
      analysisReason: '安全设计规范，完全响应等保三级要求。', 
      pageRef: '技术标 P.125' 
    },
    { 
      id: 'S-BIZ-SH-01', 
      category: 'BUSINESS', 
      name: '企业资质', 
      fullScore: 10, 
      myScore: 10, 
      isObjective: true, 
      tenderRequirement: '具备CMMI 5级认证得5分；具备ISO27001信息安全管理体系认证得5分。', 
      tenderPage: 50,
      bidResponse: '已提供CMMI 5级证书及ISO27001证书扫描件，均在有效期内。', 
      bidPage: 130,
      analysisReason: '资质证书齐全且等级最高，满分。', 
      pageRef: '商务标 P.130' 
    },
    { 
      id: 'S-BIZ-SH-02', 
      category: 'BUSINESS', 
      name: '类似项目业绩', 
      fullScore: 10, 
      myScore: 6, 
      isObjective: true, 
      tenderRequirement: '近三年每个200万以上的教育信息化平台案例得2分，满分10分。', 
      tenderPage: 51,
      bidResponse: '提供了3个符合要求的合同业绩（金额分别为220万、350万、280万）。', 
      bidPage: 140,
      analysisReason: '业绩数量为3个，按标准得6分，距离满分还有差距。', 
      pageRef: '商务标 P.140' 
    },
    { 
      id: 'S-BIZ-SH-03', 
      category: 'BUSINESS', 
      name: '项目团队实力', 
      fullScore: 10, 
      myScore: 2, 
      isObjective: true, 
      tenderRequirement: '项目经理具备PMP得4分；技术负责人具备高级系统分析师得3分；核心开发人员具备高级程序员得3分。', 
      tenderPage: 52,
      bidResponse: '项目经理PMP证书已过期（不得分）；技术负责人证书齐全；核心开发人员证书齐全。', 
      bidPage: 150,
      analysisReason: '因项目经理证书过期，不仅面临废标风险，该项评分也直接扣除4分。', 
      pageRef: '商务标 P.150' 
    }
  ],

  similarWaste: [
    { 
      id: 'SW-SH-1', 
      projectName: '上海市虹口区教育局“智慧校园”信息化项目', 
      reason: '技术演示环节崩溃：评标现场进行系统功能演示时，关键的“排课系统”模块无法加载，导致技术演示分归零，最终综合得分过低落标。', 
      similarity: 95, region: '上海', amount: '250.00万元', date: '2023-06' 
    },
    { 
      id: 'SW-SH-2', 
      projectName: '杨浦区数字化课程资源建设平台', 
      reason: '未响应信创要求：技术方案中采用的数据库为Oracle，不符合招标文件中“必须支持国产数据库”的实质性要求，被判未响应实质性条款而废标。', 
      similarity: 90, region: '上海', amount: '320.00万元', date: '2023-04' 
    },
    { 
      id: 'SW-SH-3', 
      projectName: '松江区中小学质量监测数据平台', 
      reason: '源代码交付争议：商务偏离表中拒绝提供软件源代码，与招标文件“必须提供全部源代码及知识产权”的要求冲突，被认定为负偏离废标。', 
      similarity: 85, region: '上海', amount: '180.00万元', date: '2022-11' 
    }
  ],

  preTenderChecks: [
    { id: 'CK-SH-01', item: '文件大小检查', status: 'pass', detail: '电子标书总大小 150MB，符合招标文件不超过300MB的要求。' },
    { id: 'CK-SH-02', item: 'PMP证书有效性', status: 'fail', detail: '【严重】检测到拟派项目经理PMP证书已于 2023-10-30 过期，请立即处理！' },
    { id: 'CK-SH-03', item: '中小企业声明函', status: 'pass', detail: '已按照工信部最新格式填写并加盖公章，可享受价格扣除优惠。' },
    { id: 'CK-SH-04', item: '演示链接可用性', status: 'fail', detail: '【严重】系统自动拨测发现技术标中的原型演示链接无法访问 (HTTP 404)。' },
    { id: 'CK-SH-05', item: '软件著作权扫描件', status: 'pass', detail: '已识别到5份软件著作权证书扫描件，清晰度合格。' }
  ],

  credit: [
    { id: 'CR-SH-1', type: '工商经营异常名录', entity: '上海xx软件公司', status: 'PASS', detail: '经查询国家企业信用信息公示系统，该公司未被列入经营异常名录。' },
    { id: 'CR-SH-2', type: '失信被执行人查询', entity: '上海xx软件公司', status: 'PASS', detail: '经查询中国执行信息公开网，该公司及法定代表人均无失信被执行记录。' },
    { id: 'CR-SH-3', type: '重大税收违法案件', entity: '上海xx软件公司', status: 'PASS', detail: '经查询国家税务总局网站，该公司未被列入重大税收违法失信主体名单。' },
    { id: 'CR-SH-4', type: '政府采购严重违法', entity: '上海xx软件公司', status: 'PASS', detail: '经查询中国政府采购网，该公司三年内无政府采购严重违法失信行为记录。' },
    { id: 'CR-SH-5', type: '行政处罚记录', entity: '上海xx软件公司', status: 'PASS', detail: '经查询信用中国，该公司近三年无行政处罚记录。' },
    { id: 'CR-SH-6', type: '关联企业风险排查', entity: '子公司B (控股100%)', status: 'PASS', detail: '对关联全资子公司进行了风险排查，经营状态正常。' }
  ],
  
  timeline: [],
  collusionWarnings: []
};

// Requirement 2: Guidance Outline > 15 items, REAL Content from Tender Doc
export const MOCK_BID_REQUIREMENTS_LIST = [
  { id: 'G-01', title: '一、投标函及投标函附录', content: '必须按照第六章投标文件格式中的“投标函”格式填写，不得修改固定条款。需明确承诺投标有效期及投标总价。', page: 22, required: true },
  { id: 'G-02', title: '二、法定代表人身份证明', content: '附法定代表人身份证正反面扫描件，并加盖公章。', page: 23, required: true },
  { id: 'G-03', title: '三、授权委托书', content: '如由代理人投标，需提供授权委托书，附法人及被授权人身份证复印件，并加盖法人签字或人名章。', page: 23, required: true },
  { id: 'G-04', title: '四、投标保证金缴纳凭证', content: '提供银行转账回单或保函扫描件。转账备注需注明项目编号。', page: 24, required: true },
  { id: 'G-05', title: '五、联合体协议书', content: '本项目不接受联合体，此页可标注“不适用”或留空。', page: 24, required: false },
  { id: 'G-06', title: '六、投标人基本情况表', content: '填写公司成立日期、注册资本、注册地址等信息，并附营业执照扫描件。', page: 25, required: true },
  { id: 'G-07', title: '七、近年财务状况表', content: '提供2020-2022年度经审计的财务报告，包括资产负债表、利润表、现金流量表。', page: 26, required: true },
  { id: 'G-08', title: '八、近年业绩情况表', content: '列出近三年同类安防项目业绩，每项业绩需附合同关键页及验收证明。', page: 28, required: true },
  { id: 'G-09', title: '九、拟配备项目管理机构', content: '提供项目团队组织架构图，并列出主要人员名单。', page: 30, required: true },
  { id: 'G-10', title: '十、主要人员简历表', content: '项目经理需提供一级建造师证书及B本，技术负责人需提供职称证书。', page: 31, required: true },
  { id: 'G-11', title: '十一、技术方案：背景分析', content: '阐述对本项目建设背景、目标及现状的理解，分析项目重难点。', page: 33, required: true },
  { id: 'G-12', title: '十二、技术方案：总体设计', content: '提供系统总体架构图、拓扑图，并详细说明设计思路。', page: 35, required: true },
  { id: 'G-13', title: '十三、技术方案：设备选型', content: '提供关键设备的技术参数响应表，标注正负偏离情况。', page: 38, required: true },
  { id: 'G-14', title: '十四、技术方案：施工组织', content: '制定详细的施工进度计划（横道图）及劳动力安排计划。', page: 40, required: true },
  { id: 'G-15', title: '十五、技术方案：质量保障', content: '描述质量管理体系及具体的质量保证措施。', page: 42, required: true },
  { id: 'G-16', title: '十六、技术方案：售后服务', content: '承诺质保期（3年），提供培训计划及应急响应方案。', page: 44, required: true },
  { id: 'G-17', title: '十七、中小企业声明函', content: '如为中小企业，需按工信部格式填写声明函，否则无法享受价格扣除。', page: 46, required: true },
  { id: 'G-18', title: '十八、其他承诺书', content: '签署反商业贿赂承诺书及廉洁投标承诺书。', page: 47, required: true }
];

export const MOCK_PROJECT_DATA = {
  'P-2023001': DATA_P_2023001,
  'P-2023002': DATA_P_2023002, 
};

export const DEFAULT_PROJECT_DATA = DATA_P_2023001;
export const MOCK_BID_GUIDANCE = [];
