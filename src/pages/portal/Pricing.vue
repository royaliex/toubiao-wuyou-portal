<template>
  <div class="min-h-screen bg-slate-50 font-sans">
    <Navbar />

    <!-- Hero + 场景导航（合并，紧凑） -->
    <section :class="['relative px-4 sm:px-6 lg:px-8 overflow-hidden bg-white transition-all duration-300', topBannerClosed ? 'pt-24 pb-10' : 'pt-40 pb-10']">
      <div class="absolute inset-0 bg-hero-mesh opacity-40"></div>
      <div class="relative max-w-5xl mx-auto text-center">
        <h1 class="text-3xl md:text-4xl font-black text-slate-900 mb-3 leading-tight">
          选择适合您的<span class="bg-gradient-to-r from-brandBlue to-brandPurple bg-clip-text text-transparent">投标解决方案</span>
        </h1>
        <p class="text-base text-slate-500 mb-6">从个人到企业，从SaaS到私有化，满足不同规模和安全需求</p>
        <div class="flex flex-wrap items-center justify-center gap-3">
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 border border-orange-200 text-sm">
            <Users class="w-4 h-4 text-orange-500" />
            <span class="text-slate-700"><strong class="text-orange-600">个人/临时</strong> → 单次或特惠套餐</span>
          </div>
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-50 border border-yellow-200 text-sm">
            <Building2 class="w-4 h-4 text-yellow-600" />
            <span class="text-slate-700"><strong class="text-yellow-700">企业/高频</strong> → 企业会员版</span>
          </div>
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-sm">
            <Shield class="w-4 h-4 text-blue-500" />
            <span class="text-slate-700"><strong class="text-blue-600">国企/涉密</strong> → 私有化部署</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 活动横幅（紧贴套餐卡片上方） -->
    <div v-if="isBannerVisible" class="relative bg-gradient-to-r from-red-600 via-orange-500 to-red-600 text-white overflow-hidden">
      <div class="absolute inset-0 opacity-20">
        <div class="absolute top-0 left-0 w-64 h-64 bg-yellow-400 rounded-full blur-3xl animate-pulse"></div>
        <div class="absolute bottom-0 right-0 w-64 h-64 bg-red-400 rounded-full blur-3xl animate-pulse" style="animation-delay:1s"></div>
      </div>
      <div class="relative max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <div class="flex items-center gap-3 flex-1 min-w-0">
          <span class="text-xl flex-shrink-0">🔥</span>
          <div class="min-w-0">
            <span class="font-black">{{ activityPackages[0].name }}</span>
            <span class="mx-2 opacity-80">·</span>
            <span class="font-black">¥{{ activityPackages[0].salePrice }}</span>
            <span class="mx-1 opacity-80">/</span>
            <span>{{ activityPackages[0].credits }}次</span>
            <span v-if="activityPackages[0].originalPrice > activityPackages[0].salePrice" class="ml-2 text-yellow-200 font-bold text-sm">
              {{ (activityPackages[0].salePrice / activityPackages[0].originalPrice * 10).toFixed(1) }}折
            </span>
          </div>
        </div>
        <div class="flex items-center gap-2 flex-shrink-0">
          <button @click="scrollToPlans" class="px-4 py-1.5 bg-white text-red-600 font-black text-sm rounded-full hover:bg-yellow-50 transition-all shadow-lg whitespace-nowrap">立即抢购</button>
          <button @click="closeBanner" class="w-7 h-7 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 rounded-full transition-all"><X :size="16" /></button>
        </div>
      </div>
    </div>

    <!-- 套餐卡片区 -->
    <section id="plans" class="py-10 px-4 sm:px-6 lg:px-8">
      <div class="max-w-7xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 items-stretch">

          <!-- 活动套餐 -->
          <div v-for="pkg in activityPackages" :key="pkg.id" class="relative group flex">
            <div class="absolute -inset-0.5 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition duration-500"></div>
            <div class="relative flex flex-col bg-white rounded-2xl p-5 shadow-lg border-2 border-orange-300 hover:shadow-xl transition-all duration-300 w-full">
              <div class="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-red-600 to-orange-500 rounded-full shadow text-white text-xs font-black whitespace-nowrap">
                {{ pkg.badge || '🔥 限时特惠' }}
              </div>
              <div v-if="pkg.originalPrice > pkg.salePrice" class="absolute top-3 right-3 w-11 h-11 bg-red-600 rounded-full flex items-center justify-center rotate-12 shadow">
                <div class="text-center leading-none"><div class="text-white text-sm font-black">{{ (pkg.salePrice / pkg.originalPrice * 10).toFixed(1) }}</div><div class="text-white text-[9px]">折</div></div>
              </div>
              <div class="mt-5 mb-3">
                <h3 class="text-lg font-black text-slate-900">{{ pkg.name }}</h3>
                <p class="text-orange-600 font-bold text-xs mt-1">{{ pkg.description }}<span v-if="pkg.purchaseLimit"> · 限购{{ pkg.purchaseLimit }}次</span></p>
              </div>
              <div class="mb-4">
                <div v-if="pkg.originalPrice > pkg.salePrice" class="flex items-center gap-2 mb-1">
                  <span class="text-xs text-slate-400 line-through">¥{{ pkg.originalPrice.toLocaleString() }}</span>
                  <span class="text-[10px] font-bold text-red-600 px-1.5 py-0.5 bg-red-50 rounded-full">省¥{{ (pkg.originalPrice - pkg.salePrice).toLocaleString() }}</span>
                </div>
                <div class="flex items-baseline gap-1">
                  <span class="text-3xl font-black bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">¥{{ pkg.salePrice.toLocaleString() }}</span>
                  <span class="text-slate-500 text-sm font-bold">/ {{ pkg.credits }}次</span>
                </div>
                <div class="text-xs text-slate-500 mt-1">≈ ¥{{ Math.round(pkg.salePrice / pkg.credits) }}/次</div>
              </div>
              <Button variant="gold" class="w-full py-2.5 text-sm font-black shadow-lg shadow-orange-500/20 mb-3" @click="handlePackagePurchase(pkg)" :disabled="loadingPayment">
                {{ loadingPayment ? '处理中...' : '立即抢购' }}
              </Button>
              <div v-if="pkg.activityEndDate && isActivityAvailable(pkg)" class="bg-gradient-to-r from-red-600 to-orange-500 text-white text-center py-2 rounded-lg mb-3 text-xs font-bold">
                ⏰ 还剩 {{ getDaysRemaining(pkg.activityEndDate) }} 天
              </div>
              <ul class="space-y-1.5 flex-1">
                <li class="flex items-center text-xs text-slate-600"><Check class="w-3.5 h-3.5 text-orange-500 mr-2 flex-shrink-0" /><span><strong>{{ pkg.credits }}次</strong>额度 · {{ pkg.duration }}天有效</span></li>
                <li v-for="(f, i) in pkg.features.slice(0, 3)" :key="i" class="flex items-center text-xs text-slate-600"><Check class="w-3.5 h-3.5 text-orange-500 mr-2 flex-shrink-0" />{{ f }}</li>
              </ul>
              <div v-if="pkg.activityEndDate" class="mt-3 pt-3 border-t border-orange-100 text-center text-[10px] text-slate-400">截止：{{ formatDate(pkg.activityEndDate) }}</div>
            </div>
          </div>

          <!-- 标准套餐 -->
          <div v-for="pkg in standardPackages" :key="pkg.id" class="relative flex" :class="pkg.badge === '推荐' ? 'lg:scale-[1.03]' : ''">
            <div v-if="pkg.badge === '推荐'" class="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full shadow z-10 text-slate-900 text-xs font-black flex items-center gap-1">
              <Crown class="w-3 h-3" />{{ pkg.badge }}
            </div>
            <div
              class="relative flex flex-col rounded-2xl p-5 shadow-lg transition-all duration-300 w-full"
              :class="pkg.badge === '推荐' ? 'bg-gradient-to-br from-slate-900 to-slate-800 border-2 border-yellow-400/50' : 'bg-white border border-slate-200 hover:shadow-xl'"
            >
              <div class="mb-3">
                <div class="flex items-center gap-2 mb-1">
                  <h3 class="text-lg font-bold" :class="pkg.badge === '推荐' ? 'text-white' : 'text-slate-900'">{{ pkg.name }}</h3>
                  <Crown v-if="pkg.badge === '推荐'" class="w-4 h-4 text-yellow-400" />
                </div>
                <p class="text-xs" :class="pkg.badge === '推荐' ? 'text-slate-400' : 'text-slate-500'">{{ pkg.description }}</p>
              </div>
              <div class="mb-4">
                <div class="flex items-baseline gap-1 mb-1">
                  <span class="text-3xl font-black" :class="pkg.badge === '推荐' ? 'text-white' : 'text-slate-900'">¥{{ pkg.salePrice.toLocaleString() }}</span>
                  <span class="text-sm font-bold" :class="pkg.badge === '推荐' ? 'text-slate-400' : 'text-slate-500'">/ {{ pkg.duration }}天</span>
                </div>
                <div class="text-xs font-bold" :class="pkg.badge === '推荐' ? 'text-yellow-400' : 'text-blue-600'">≈ ¥{{ Math.round(pkg.salePrice / pkg.credits) }}/次</div>
              </div>
              <Button
                :variant="pkg.badge === '推荐' ? 'gold' : 'outline'"
                :class="pkg.badge === '推荐' ? 'w-full py-2.5 text-sm mb-4 shadow-lg shadow-yellow-400/20' : 'w-full py-2.5 text-sm mb-4'"
                @click="handlePackagePurchase(pkg)" :disabled="loadingPayment"
              >
                {{ loadingPayment ? '处理中...' : (pkg.badge === '推荐' ? '开通会员' : '立即购买') }}
              </Button>
              <ul class="space-y-1.5 flex-1">
                <li class="flex items-center text-xs">
                  <Check class="w-3.5 h-3.5 mr-2 flex-shrink-0" :class="pkg.badge === '推荐' ? 'text-yellow-400' : 'text-emerald-500'" />
                  <span :class="pkg.badge === '推荐' ? 'text-slate-300' : 'text-slate-600'"><strong :class="pkg.badge === '推荐' ? 'text-white' : 'text-slate-900'">{{ pkg.credits }}次</strong> 检查额度</span>
                </li>
                <li v-for="(f, i) in pkg.features.slice(0, 3)" :key="i" class="flex items-center text-xs">
                  <Check class="w-3.5 h-3.5 mr-2 flex-shrink-0" :class="pkg.badge === '推荐' ? 'text-yellow-400' : 'text-emerald-500'" />
                  <span :class="pkg.badge === '推荐' ? 'text-slate-300' : 'text-slate-600'">{{ f }}</span>
                </li>
              </ul>
              <div class="mt-3 pt-3 border-t text-center text-[10px]" :class="pkg.badge === '推荐' ? 'border-slate-700 text-slate-500' : 'border-slate-100 text-slate-400'">{{ pkg.category || 'SaaS 在线版' }}</div>
            </div>
          </div>

          <!-- 私有化部署 -->
          <div class="relative flex">
            <div class="relative flex flex-col bg-white rounded-2xl p-5 shadow-lg border border-slate-200 hover:shadow-xl hover:border-blue-300 transition-all duration-300 w-full">
              <div class="mb-3">
                <h3 class="text-lg font-bold text-slate-900 mb-1">私有化部署版</h3>
                <p class="text-xs text-slate-500">数据物理隔离，安全可控</p>
              </div>
              <div class="mb-4">
                <div class="flex items-baseline gap-1 mb-1">
                  <span class="text-3xl font-black text-slate-900">498,000</span>
                  <span class="text-sm text-slate-500 font-bold">元起</span>
                </div>
                <div class="text-xs text-blue-600 font-bold">根据并发数定价</div>
              </div>
              <Button variant="outline" class="w-full py-2.5 text-sm mb-4 border-blue-600 text-blue-600 hover:bg-blue-50" @click="handleConsult" :disabled="loadingConsult">
                {{ loadingConsult ? '加载中...' : '咨询方案' }}
              </Button>
              <ul class="space-y-1.5 flex-1">
                <li class="flex items-center text-xs text-slate-600"><Check class="w-3.5 h-3.5 text-blue-500 mr-2 flex-shrink-0" /><strong class="text-slate-900">5并发</strong>许可</li>
                <li class="flex items-center text-xs text-slate-600"><Check class="w-3.5 h-3.5 text-blue-500 mr-2 flex-shrink-0" />数据物理隔离</li>
                <li class="flex items-center text-xs text-slate-600"><Check class="w-3.5 h-3.5 text-blue-500 mr-2 flex-shrink-0" />专属品牌定制</li>
                <li class="flex items-center text-xs text-slate-600"><Check class="w-3.5 h-3.5 text-blue-500 mr-2 flex-shrink-0" />本地服务器部署</li>
              </ul>
              <div class="mt-3 pt-3 border-t border-slate-100 text-center text-[10px] text-slate-400">本地私有化部署</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 功能对比 + FAQ（双栏合并） -->
    <section class="py-10 px-4 sm:px-6 lg:px-8 bg-white">
      <div class="max-w-7xl mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <!-- 左：功能对比表（3列宽） -->
          <div class="lg:col-span-3">
            <h2 class="text-xl font-black text-slate-900 mb-4 flex items-center gap-2">
              <div class="w-1 h-5 bg-brandBlue rounded-full"></div>功能对比
            </h2>
            <div class="overflow-x-auto border border-slate-200 rounded-xl">
              <table class="w-full text-sm">
                <thead>
                  <tr class="bg-slate-50 border-b border-slate-200">
                    <th class="text-left py-2.5 px-3 font-bold text-slate-700">功能</th>
                    <th class="text-center py-2.5 px-2 font-bold text-orange-600 whitespace-nowrap">特惠</th>
                    <th class="text-center py-2.5 px-2 font-bold text-slate-700 whitespace-nowrap">单次</th>
                    <th class="text-center py-2.5 px-2 font-bold text-yellow-600 whitespace-nowrap">企业</th>
                    <th class="text-center py-2.5 px-2 font-bold text-blue-600 whitespace-nowrap">私有化</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(row, i) in comparisonRows" :key="i" class="border-b border-slate-100" :class="i % 2 === 1 ? 'bg-slate-50/50' : ''">
                    <td class="py-2 px-3 text-slate-700 font-medium">{{ row.label }}</td>
                    <td class="text-center py-2 px-2">
                      <Check v-if="row.activity === true" class="w-4 h-4 text-emerald-500 mx-auto" />
                      <X v-else-if="row.activity === false" class="w-4 h-4 text-slate-300 mx-auto" />
                      <span v-else class="text-xs font-bold text-slate-900">{{ row.activity }}</span>
                    </td>
                    <td class="text-center py-2 px-2">
                      <Check v-if="row.single === true" class="w-4 h-4 text-emerald-500 mx-auto" />
                      <X v-else-if="row.single === false" class="w-4 h-4 text-slate-300 mx-auto" />
                      <span v-else class="text-xs text-slate-600">{{ row.single }}</span>
                    </td>
                    <td class="text-center py-2 px-2">
                      <Check v-if="row.enterprise === true" class="w-4 h-4 text-emerald-500 mx-auto" />
                      <X v-else-if="row.enterprise === false" class="w-4 h-4 text-slate-300 mx-auto" />
                      <span v-else class="text-xs font-bold text-slate-900">{{ row.enterprise }}</span>
                    </td>
                    <td class="text-center py-2 px-2">
                      <Check v-if="row.private === true" class="w-4 h-4 text-emerald-500 mx-auto" />
                      <X v-else-if="row.private === false" class="w-4 h-4 text-slate-300 mx-auto" />
                      <span v-else class="text-xs text-slate-600">{{ row.private }}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- 右：FAQ（2列宽） -->
          <div class="lg:col-span-2">
            <h2 class="text-xl font-black text-slate-900 mb-4 flex items-center gap-2">
              <div class="w-1 h-5 bg-brandPurple rounded-full"></div>常见问题
            </h2>
            <div class="space-y-2.5">
              <details v-for="(faq, i) in faqs" :key="i" class="group bg-slate-50 rounded-xl px-4 py-3 cursor-pointer border border-slate-100 hover:border-slate-200 transition-all">
                <summary class="font-bold text-slate-800 text-sm flex items-center justify-between">
                  <span>{{ faq.q }}</span>
                  <ChevronDown class="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform flex-shrink-0 ml-2" />
                </summary>
                <p class="text-slate-600 text-xs mt-2 leading-relaxed">{{ faq.a }}</p>
              </details>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA（极简） -->
    <section class="py-10 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-slate-900 to-slate-800">
      <div class="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 class="text-2xl font-black text-white mb-1">准备好提升中标率了吗？</h2>
          <p class="text-slate-400 text-sm">立即选择方案，让 AI 成为您的投标专家</p>
        </div>
        <div class="flex items-center gap-3 flex-shrink-0">
          <Button variant="gold" class="px-6 py-2.5 text-sm font-bold shadow-lg shadow-yellow-400/20" @click="scrollToPlans">查看方案</Button>
          <Button variant="outline" class="px-6 py-2.5 text-sm font-bold border-white/30 text-white hover:bg-white hover:text-slate-900" @click="handleConsult">联系销售</Button>
        </div>
      </div>
      <div class="max-w-4xl mx-auto mt-4 flex items-center justify-center gap-6 text-xs text-slate-500">
        <span class="flex items-center gap-1"><Check class="w-3.5 h-3.5 text-emerald-400" />30天无理由退款</span>
        <span class="flex items-center gap-1"><Check class="w-3.5 h-3.5 text-emerald-400" />7×24技术支持</span>
        <span class="flex items-center gap-1"><Check class="w-3.5 h-3.5 text-emerald-400" />数据安全保障</span>
      </div>
    </section>

    <!-- Consult Modal -->
    <div v-if="showConsultModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" @click.self="showConsultModal = false">
      <div class="bg-white rounded-xl w-full max-w-md overflow-hidden shadow-2xl animate-scale-in">
        <div class="relative px-5 py-4 border-b border-slate-100">
          <button @click="showConsultModal = false" class="absolute top-4 right-4 w-6 h-6 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors"><X :size="16" /></button>
          <h3 class="text-lg font-bold text-slate-900">预约咨询</h3>
          <p class="text-xs text-slate-500 mt-1">售前专家将在 4 小时内与您联系</p>
        </div>
        <div v-if="!submitted" class="p-5 space-y-3">
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1.5">企业名称</label>
            <input v-model="consultForm.company" type="text" class="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 outline-none transition-all" placeholder="请输入企业全称">
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1.5">联系人</label>
            <input v-model="consultForm.name" type="text" class="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 outline-none transition-all" placeholder="您的姓名">
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1.5">联系电话</label>
            <input v-model="consultForm.phone" type="tel" class="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 outline-none transition-all" placeholder="手机号码">
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1.5">电子邮箱</label>
            <input v-model="consultForm.email" type="email" class="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 outline-none transition-all" placeholder="your@email.com（选填）">
          </div>
          <button @click="submitConsult" :disabled="loadingSubmitConsult" class="w-full mt-3 py-2.5 text-sm font-medium bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white rounded-lg transition-all">
            {{ loadingSubmitConsult ? '提交中...' : '提交申请' }}
          </button>
        </div>
        <div v-else class="p-5">
          <div class="text-center mb-4">
            <div class="w-12 h-12 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-3"><Check :size="20"/></div>
            <h3 class="text-base font-bold text-slate-900 mb-1">提交成功</h3>
            <p class="text-xs text-slate-500">售前专家将尽快与您联系</p>
          </div>
          <div class="bg-slate-50 rounded-lg p-4 border border-slate-200/50 mb-4">
            <div class="flex items-center justify-center gap-2 px-3 py-2 bg-white rounded-lg border border-slate-200 mb-3">
              <span class="text-sm">📞</span>
              <span class="font-mono font-bold text-slate-900 tracking-wider">400-031-3366 / 13263283881（周先生）</span>
            </div>
            <div class="bg-white rounded-lg p-3 border border-amber-200">
              <div class="flex flex-col items-center gap-2">
                <img src="/images/qrcode/wechat-work.png" alt="企业微信" class="w-28 h-28 border border-amber-300 rounded-lg object-contain bg-white" />
                <div class="text-center">
                  <div class="text-xs font-bold text-amber-700 mb-1">扫码添加企业微信</div>
                  <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-[10px] font-black text-white">赠送 <span class="text-yellow-200">10个</span> 试用额度</span>
                </div>
              </div>
            </div>
          </div>
          <button @click="showConsultModal = false" class="w-full py-2 text-sm border border-slate-200 rounded-lg hover:bg-slate-50 transition-all">关闭</button>
        </div>
      </div>
    </div>

    <!-- 支付弹窗 -->
    <div v-if="showPaymentModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" @click.self="closePaymentModal">
      <div class="bg-white rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl animate-scale-in">
        <div class="flex flex-col md:flex-row">
          <div class="flex-1 p-5 border-b md:border-b-0 md:border-r border-slate-100">
            <div class="text-sm text-slate-500 mb-2">订单信息</div>
            <div class="bg-slate-50 rounded-lg p-3 mb-4">
              <div class="flex justify-between items-center">
                <div>
                  <div class="text-sm font-bold text-slate-900">{{ currentOrder?.title }}</div>
                  <div class="text-xs text-slate-500 mt-0.5">订单号：{{ currentOrder?.orderNo }}</div>
                </div>
                <div class="text-xl font-black text-slate-900">¥{{ currentOrder?.amount }}</div>
              </div>
            </div>
            <div class="space-y-2.5">
              <div class="text-xs font-bold text-slate-500 mb-1">支付方式</div>
              <div v-for="m in paymentMethods" :key="m.key" @click="paymentMethod = m.key" class="flex items-center justify-between p-2.5 border rounded-xl cursor-pointer transition-all hover:shadow-sm" :class="paymentMethod === m.key ? m.activeClass : 'border-slate-200 bg-white'">
                <div class="flex items-center gap-2.5">
                  <div class="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold" :class="m.iconBg">{{ m.icon }}</div>
                  <div><div class="text-sm font-bold text-slate-800">{{ m.label }}</div><div class="text-[10px] text-slate-500">{{ m.desc }}</div></div>
                </div>
                <div class="w-4 h-4 rounded-full border-2 flex items-center justify-center" :class="paymentMethod === m.key ? m.dotBorder : 'border-slate-300'">
                  <div v-if="paymentMethod === m.key" class="w-2 h-2 rounded-full" :class="m.dotFill" />
                </div>
              </div>
              <div v-if="paymentMethod === 'transfer'" class="bg-indigo-50 border border-indigo-100 rounded-xl p-3 text-xs text-slate-700 space-y-1.5">
                <div class="font-bold text-indigo-800">对公转账信息</div>
                <div class="flex justify-between"><span>户名：</span><span class="font-bold select-all">北京中宏安科技发展有限公司</span></div>
                <div class="flex justify-between"><span>账号：</span><span class="font-bold font-mono select-all">1100 1018 8000 5300 8888</span></div>
                <div class="flex justify-between"><span>开户行：</span><span>中国建设银行北京中关村支行</span></div>
                <div class="flex justify-between border-t border-indigo-200 pt-1.5 mt-1.5"><span class="text-indigo-600">备注码：</span><span class="font-bold text-indigo-700 font-mono">TBY-{{ currentOrder?.orderNo?.slice(-6) }}</span></div>
                <div class="text-[10px] text-indigo-500 mt-1">* 转账请填备注码，到账后1个工作日开通权益。</div>
              </div>
            </div>
          </div>
          <div class="w-full md:w-72 p-5 flex flex-col items-center justify-between bg-slate-50">
            <div class="text-center mb-3">
              <div class="text-sm font-bold text-slate-900 mb-0.5">{{ paymentMethod === 'alipay' ? '支付宝扫码' : paymentMethod === 'transfer' ? '手机银行扫码' : '微信扫码' }}</div>
              <div class="text-[10px] text-slate-500">{{ paymentMethod === 'transfer' ? '使用手机银行扫码完成转账' : '使用对应 App 扫码支付' }}</div>
            </div>
            <img :src="'/images/payment/' + paymentMethod + '-qr.png'" alt="支付二维码" class="w-36 h-36 rounded-xl border border-slate-200 mb-3 object-contain bg-white" />
            <div class="w-full flex gap-2">
              <button @click="closePaymentModal" :disabled="loadingConfirmPayment" class="flex-1 px-3 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50 transition-all">取消</button>
              <button @click="confirmPayment" :disabled="loadingConfirmPayment" class="flex-1 px-3 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg disabled:opacity-50 transition-all">{{ loadingConfirmPayment ? '确认中...' : '我已支付' }}</button>
            </div>
            <div class="mt-2 text-[10px] text-slate-400 text-center">支付遇到问题可联系客户经理。</div>
          </div>
        </div>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { Check, X, Crown, ChevronDown, Users, Building2, Shield, QrCode } from 'lucide-vue-next';
import Navbar from '../../components/layout/Navbar.vue';
import Footer from '../../components/layout/Footer.vue';
import Button from '../../components/ui/Button.vue';
import { useUser } from '../../composables/useUser';
import { useOrder } from '../../composables/useOrder';
import { useToast } from '../../composables/useToast';
import { useConsultForm } from '../../composables/useConsultForm';
import { usePackage } from '../../composables/usePackage';
import { getBannerClosedRef } from '../../composables/useTopBanner';

const router = useRouter();
const topBannerClosed = getBannerClosedRef();
const { user, isLoggedIn, openLogin, addQuota } = useUser();
const { addOrderRecord } = useOrder();
const toast = useToast();
const { addConsultForm } = useConsultForm();
const { enabledPackages, purchasePackage, canUserPurchase } = usePackage();

const loadingPayment = ref(false);
const loadingConsult = ref(false);
const loadingSubmitConsult = ref(false);
const showConsultModal = ref(false);
const showPaymentModal = ref(false);
const loadingConfirmPayment = ref(false);
const currentOrder = ref<any>(null);
const paymentMethod = ref<'wechat' | 'alipay' | 'transfer'>('wechat');
const submitted = ref(false);
const showBanner = ref(true);

const isBannerVisible = computed(() => showBanner.value && activityPackages.value.length > 0 && !!activityPackages.value[0]);

const consultForm = reactive({ company: '', name: '', phone: '', email: '' });

const comparisonRows = [
  { label: '项目额度', activity: '20次', single: '1次', enterprise: '50次/年', private: '不限' },
  { label: '并发数', activity: '1', single: '1', enterprise: '1', private: '5+' },
  { label: '标书解析', activity: true, single: true, enterprise: true, private: true },
  { label: '废标条款分析', activity: true, single: true, enterprise: true, private: true },
  { label: '历史数据存储', activity: true, single: false, enterprise: true, private: true },
  { label: '专属客户经理', activity: false, single: false, enterprise: true, private: true },
  { label: '数据物理隔离', activity: false, single: false, enterprise: false, private: true },
  { label: '品牌定制', activity: false, single: false, enterprise: false, private: true },
];

const faqs = [
  { q: '单次版支持哪些功能？', a: '支持招标文件解析、编制指引、废标条款分析、模拟评分等核心功能。历史数据存储等高级功能需升级到企业版。' },
  { q: '企业版用完了怎么办？', a: '可直接续费或购买流量包。使用频率高建议升级更高规格套餐，我们也提供按需充值服务。' },
  { q: '特惠套餐只能购买一次？', a: '是的，活动套餐每人限购1次。购买后还可选择其他常规套餐，限时优惠错过不再有。' },
  { q: '私有化部署需要多长时间？', a: '标准配置约2-4周从签约到上线，取决于服务器环境和定制需求，提供全程技术支持。' },
  { q: '是否支持发票和合同？', a: '支持正规增值税发票和正式采购合同。企业版和私有化用户可享受对公转账服务。' },
];

const paymentMethods = [
  { key: 'wechat' as const, label: '微信支付', desc: '推荐微信扫码支付', icon: '微', iconBg: 'bg-[#09BB07]', activeClass: 'border-green-500 bg-green-50/40', dotBorder: 'border-green-500', dotFill: 'bg-green-500' },
  { key: 'alipay' as const, label: '支付宝', desc: '支持个人及企业支付宝', icon: '支', iconBg: 'bg-[#1677FF]', activeClass: 'border-blue-500 bg-blue-50/40', dotBorder: 'border-blue-500', dotFill: 'bg-blue-500' },
  { key: 'transfer' as const, label: '对公转账', desc: '企业财务对公打款', icon: '公', iconBg: 'bg-indigo-600', activeClass: 'border-indigo-500 bg-indigo-50/40', dotBorder: 'border-indigo-500', dotFill: 'bg-indigo-500' },
];

// 套餐相关计算属性
const activityPackages = computed(() => 
  enabledPackages.value
    .filter(p => p.type === 'activity')
    .sort((a, b) => a.displayOrder - b.displayOrder)
);

const standardPackages = computed(() => 
  enabledPackages.value
    .filter(p => p.type === 'standard')
    .sort((a, b) => a.displayOrder - b.displayOrder)
);

const selectedPackageForPurchase = ref<any>(null);

const getDaysRemaining = (endDate: string) => {
  const end = new Date(endDate).getTime();
  const now = new Date().getTime();
  const days = Math.ceil((end - now) / (1000 * 60 * 60 * 24));
  return days > 0 ? days : 0;
};

const isActivityAvailable = (pkg: any) => {
  if (pkg.type !== 'activity') return true;
  
  const now = new Date();
  if (pkg.activityStartDate && new Date(pkg.activityStartDate) > now) {
    return false;
  }
  if (pkg.activityEndDate && new Date(pkg.activityEndDate) < now) {
    return false;
  }
  
  return true;
};

const scrollToPlans = () => {
  document.getElementById('plans')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const closeBanner = () => {
  showBanner.value = false;
};

const formatDate = (dateStr: string) => {
  return new Date(dateStr).toLocaleDateString('zh-CN');
};

// 处理动态套餐购买
const handlePackagePurchase = async (pkg: any) => {
  if (loadingPayment.value) return;
  
  // 检查登录状态
  if (!isLoggedIn.value) {
    openLogin();
    return;
  }
  
  if (!user.value?.id) {
    toast.error('请先登录');
    return;
  }
  
  loadingPayment.value = true;
  
  try {
    // 检查购买资格
    const checkResult = canUserPurchase(user.value.id, pkg.id);
    if (!checkResult.canPurchase) {
      toast.error(checkResult.message);
      loadingPayment.value = false;
      return;
    }
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // 创建订单
    const now = new Date();
    const order = {
      id: `ORD${Date.now()}`,
      userId: user.value.id,
      userName: user.value.name,
      userEmail: user.value.email,
      packageId: pkg.id,
      title: pkg.name,
      planType: pkg.category || 'standard',
      amount: pkg.salePrice.toString(),
      status: '待支付',
      statusLabel: '待支付',
      paymentMethod: 'wechat',
      createdAt: now.toISOString()
    };
    
    currentOrder.value = order;
    selectedPackageForPurchase.value = pkg;
    addOrderRecord(order);
    showPaymentModal.value = true;
    loadingPayment.value = false;
  } catch (error) {
    console.error('创建订单失败:', error);
    toast.error('创建订单失败，请重试');
    loadingPayment.value = false;
  }
};

const closePaymentModal = () => {
  showPaymentModal.value = false;
  // 不修改订单状态，保持为"待支付"
};

const confirmPayment = async () => {
  if (!currentOrder.value || loadingConfirmPayment.value) return;
  
  if (!user.value?.id) {
    toast.error('用户信息错误');
    return;
  }
  
  loadingConfirmPayment.value = true;

  try {
    await new Promise(resolve => setTimeout(resolve, 1000));

    // 如果订单有关联的套餐ID，使用新的套餐系统
    if (currentOrder.value.packageId) {
      const result = purchasePackage(user.value.id, currentOrder.value.packageId);
      
      if (result.success) {
        // 添加订单记录（状态为已支付）
        addOrderRecord({
          ...currentOrder.value,
          status: 'paid'
        });
        
        toast.success(`🎉 ${result.message}`);
        loadingConfirmPayment.value = false;
        closePaymentModal();
        router.push('/user/assets');
      } else {
        toast.error(result.message);
        loadingConfirmPayment.value = false;
      }
    } else {
      // 兼容旧的订单系统
      let quotaAmount = 1;
      const planType = currentOrder.value.planType;
      
      if (planType === 'discount') {
        quotaAmount = 20;
        if (user.value) {
          user.value.hasPurchasedDiscountPackage = true;
        }
      } else if (planType === 'single') {
        quotaAmount = 1;
      } else if (planType === 'enterprise') {
        quotaAmount = 50;
      }

      // 添加订单记录
      addOrderRecord({
        title: currentOrder.value.title,
        amount: currentOrder.value.amount,
        planType,
        status: 'paid',
        expireAt: currentOrder.value.expireAt,
        validity: currentOrder.value.validity
      });

      // 增加额度
      addQuota(quotaAmount, planType as any);

      toast.success(`🎉 支付成功！已增加 ${quotaAmount} 次项目额度。`);
      loadingConfirmPayment.value = false;
      closePaymentModal();
      router.push('/user/orders');
    }
  } catch (error) {
    console.error('支付确认失败:', error);
    toast.error('支付确认失败，请重试');
    loadingConfirmPayment.value = false;
  }
};

const handleConsult = () => {
  if (!isLoggedIn.value) {
    openLogin();
    return;
  }
  showConsultModal.value = true;
  submitted.value = false;
  consultForm.company = '';
  consultForm.name = '';
  consultForm.phone = '';
  consultForm.email = '';
};

const submitConsult = async () => {
  if (loadingSubmitConsult.value) return;
  
  if (!consultForm.company || !consultForm.name || !consultForm.phone) {
    toast.error('请填写必要信息');
    return;
  }
  
  loadingSubmitConsult.value = true;
  
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // 保存咨询表单到后台系统
  addConsultForm({
    source: 'pricing',
    sourceLabel: '价格方案',
    company: consultForm.company,
    name: consultForm.name,
    phone: consultForm.phone,
    email: consultForm.email || undefined,
    ip: '192.168.1.' + Math.floor(Math.random() * 255),
    userEmail: isLoggedIn.value ? user.value?.email : undefined,
    userId: isLoggedIn.value ? user.value?.id : undefined
  });
  
  submitted.value = true;
  loadingSubmitConsult.value = false;
  
  toast.success('提交成功！我们会尽快与您联系');
};
</script>

<style scoped>
@keyframes scale-in {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.animate-scale-in {
  animation: scale-in 0.2s ease-out;
}

details summary::-webkit-details-marker {
  display: none;
}
</style>
