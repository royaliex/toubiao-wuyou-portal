# 图片资源说明

请按照以下路径放入对应图片，放入后页面将自动显示。

## 📁 目录结构

```
public/images/
├── logo/
│   └── logo.png                  # 公司Logo（建议 200x200px，透明背景PNG）
│                                  # 用于：导航栏、首页公司简介、页脚
│
├── qrcode/
│   ├── wechat-official.png       # 微信公众号二维码（建议 400x400px）
│   │                              # 用于：首页、关于我们、页脚
│   ├── wechat-work.png           # 企业微信二维码（建议 400x400px）
│   │                              # 用于：首页、关于我们、页脚、价格方案、
│   │                              #       私有化部署、特惠套餐弹窗
│   └── wechat-login.png          # 微信登录二维码（建议 400x400px）
│                                  # 用于：登录弹窗、登录页面
│
├── cases/
│   ├── case-1.png                # 案例1封面截图（建议 800x500px）
│   ├── case-2.png                # 案例2封面截图
│   ├── case-3.png                # 案例3封面截图
│   ├── case-4.png                # 案例4封面截图
│   ├── case-5.png                # 案例5封面截图
│   ├── case-6.png                # 案例6封面截图
│   ├── case-7.png                # 案例7封面截图
│   ├── case-8.png                # 案例8封面截图
│   ├── case-1-proof-1.png        # 案例1检查报告证明图1（建议 600x400px）
│   ├── case-1-proof-2.png        # 案例1检查报告证明图2
│   ├── case-2-proof-1.png        # 案例2检查报告证明图1
│   ├── case-2-proof-2.png        # 案例2检查报告证明图2
│   └── ...                       # 其他案例的证明图（格式：case-{id}-proof-{1|2}.png）
│
├── partners/
│   ├── partner-1.png             # 合作伙伴1 Logo（建议 300x120px，透明背景）
│   ├── partner-2.png             # 合作伙伴2 Logo
│   ├── partner-3.png             # 合作伙伴3 Logo
│   ├── partner-4.png             # 合作伙伴4 Logo
│   ├── partner-5.png             # 合作伙伴5 Logo
│   └── partner-6.png             # 合作伙伴6 Logo
│
└── payment/
    ├── wechat-qr.png             # 微信支付二维码（建议 400x400px）
    ├── alipay-qr.png             # 支付宝支付二维码（建议 400x400px）
    └── transfer-qr.png           # 银行转账二维码（建议 400x400px）
```

## 🔗 使用位置汇总

| 图片文件 | 使用页面 |
|---------|---------|
| `logo/logo.png` | Navbar、Home.vue（公司简介）、Footer |
| `qrcode/wechat-official.png` | Home.vue、About.vue、Footer |
| `qrcode/wechat-work.png` | Home.vue、About.vue、Footer、Pricing.vue、PrivateDeployment.vue、DiscountPackageModal |
| `qrcode/wechat-login.png` | LoginModal.vue、Login.vue |
| `cases/case-{id}.png` | Home.vue（轮播）、Cases.vue（列表+详情弹窗） |
| `cases/case-{id}-proof-{1\|2}.png` | Cases.vue（详情弹窗-问题检查证明） |
| `partners/partner-{1-6}.png` | Home.vue（合作伙伴Logo墙） |
| `payment/wechat-qr.png` | Pricing.vue、Assets.vue、Orders.vue、PaymentModal.vue |
| `payment/alipay-qr.png` | Pricing.vue、Assets.vue |
| `payment/transfer-qr.png` | Pricing.vue、Assets.vue |

## ⚠️ 注意事项

- 所有图片推荐使用 PNG 格式（支持透明背景）
- 图片放入后无需修改任何代码，页面自动加载
- 在图片未放入前，页面会优雅降级显示占位文本
- 文件名必须严格匹配上述命名（区分大小写）
