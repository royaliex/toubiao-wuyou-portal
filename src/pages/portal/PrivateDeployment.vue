<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 font-sans">
    <Navbar />
    
    <!-- Hero Section -->
    <section class="smooth-section relative min-h-screen flex items-center overflow-hidden pt-44 pb-20">
      <!-- Background Effects -->
      <div class="absolute inset-0">
        <div class="absolute inset-0 opacity-20" style="background-image: linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>
        <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slower"></div>
      </div>

      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div class="space-y-8 animate-fade-in-up">
          <div class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-black backdrop-blur-xl">
            <Shield class="w-4 h-4" />
            ENTERPRISE EDITION
          </div>
          
          <h1 class="text-5xl md:text-7xl font-black text-white leading-tight">
            数据安全
            <br/>
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 bg-[length:200%_auto] animate-gradient">
              物理隔离
            </span>
          </h1>
          
          <p class="text-xl md:text-2xl text-slate-300 leading-relaxed">
            为大型国企、集团公司及涉密单位量身定制
            <br/>
            <span class="text-blue-400 font-bold">数据完全私有化，核心业务自主可控</span>
          </p>
          
          <div class="flex flex-col sm:flex-row gap-4 pt-4">
            <Button 
              variant="primary" 
              size="lg" 
              class="shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 font-black text-lg"
              @click="handleConsult" 
              :disabled="loadingConsult"
            >
              {{ loadingConsult ? '加载中...' : '立即咨询方案' }}
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              class="border-slate-600 text-slate-300 hover:text-white hover:bg-white/10 hover:border-blue-500 font-bold"
              @click="handleDownload"
              :disabled="loadingDownload"
            >
              {{ loadingDownload ? '下载中...' : '下载技术白皮书' }}
            </Button>
          </div>

          <div class="grid grid-cols-3 gap-6 pt-4">
            <div class="text-center bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10">
              <div class="text-3xl font-black text-blue-400 mb-2">99.99%</div>
              <div class="text-sm text-slate-400 font-bold">系统可用性</div>
            </div>
            <div class="text-center bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10">
              <div class="text-3xl font-black text-cyan-400 mb-2">2-4周</div>
              <div class="text-sm text-slate-400 font-bold">部署周期</div>
            </div>
            <div class="text-center bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10">
              <div class="text-3xl font-black text-purple-400 mb-2">100%</div>
              <div class="text-sm text-slate-400 font-bold">数据隔离</div>
            </div>
          </div>
        </div>
        
        <div class="relative group hidden lg:block animate-fade-in-up animation-delay-200">
          <div class="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl blur-lg opacity-30 group-hover:opacity-50 transition duration-500"></div>
          <div class="relative bg-slate-900 border border-slate-700 rounded-3xl p-8 shadow-2xl">
            <div class="grid grid-cols-4 gap-3 mb-6">
              <div v-for="i in 4" :key="i" class="bg-slate-800 rounded-xl border border-slate-700 relative overflow-hidden h-48">
                <div class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-green-500 to-emerald-500 shadow-[0_0_10px_#22c55e]"></div>
                <div class="flex flex-col gap-1 p-3 mt-3">
                  <div v-for="j in 10" :key="j" class="h-2 w-full bg-slate-700 rounded-full flex items-center px-1.5">
                    <div class="w-1 h-1 rounded-full bg-green-500 animate-pulse" :style="{ animationDelay: `${Math.random()}s` }"></div>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="pt-4 border-t border-slate-800 flex justify-between items-center text-xs text-slate-400 font-mono">
              <div class="flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span>STATUS: <span class="text-green-400 font-bold">OPERATIONAL</span></span>
              </div>
              <div>LOCAL_IP: <span class="text-cyan-400">192.168.10.X</span></div>
            </div>
          </div>
        </div>
      </div>

      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div class="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2">
          <div class="w-1 h-2 bg-white/40 rounded-full"></div>
        </div>
      </div>
    </section>

    <!-- 核心优势 -->
    <section class="smooth-section relative min-h-screen flex items-center overflow-hidden py-20">
      <div class="absolute inset-0 bg-gradient-to-b from-slate-950 to-slate-900"></div>
      
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div class="text-center mb-12">
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-blue-400 text-sm font-black mb-4 backdrop-blur-xl">
            企业级专属能力
          </div>
          <h2 class="text-3xl md:text-4xl font-black text-white mb-3">
            不仅是部署方式的改变
            <br/>
            <span class="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              更是服务能力的全面升级
            </span>
          </h2>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="group relative">
            <div class="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl opacity-20 group-hover:opacity-40 blur-xl transition-opacity"></div>
            <div class="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 hover:border-blue-500/50 transition-all duration-300">
              <div class="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg shadow-blue-500/50">
                <Database :size="28"/>
              </div>
              <h3 class="text-xl font-black text-white mb-3">数据私有化</h3>
              <p class="text-slate-300 leading-relaxed mb-4 text-sm">
                所有业务数据、模型训练数据均存储在客户本地服务器，与外网物理隔离，彻底杜绝数据泄露风险
              </p>
              <div class="flex items-center gap-2 text-sm text-blue-400 font-bold">
                <Check class="w-4 h-4" />
                <span>100% 数据自主可控</span>
              </div>
            </div>
          </div>

          <div class="group relative">
            <div class="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-3xl opacity-20 group-hover:opacity-40 blur-xl transition-opacity"></div>
            <div class="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 hover:border-cyan-500/50 transition-all duration-300">
              <div class="w-14 h-14 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg shadow-cyan-500/50">
                <Server :size="28"/>
              </div>
              <h3 class="text-xl font-black text-white mb-3">高性能并发</h3>
              <p class="text-slate-300 leading-relaxed mb-4 text-sm">
                支持集群化部署，轻松应对数百人同时在线编标、评审的高并发场景，系统稳定性达 99.99%
              </p>
              <div class="flex items-center gap-2 text-sm text-cyan-400 font-bold">
                <Check class="w-4 h-4" />
                <span>支持 500+ 并发用户</span>
              </div>
            </div>
          </div>

          <div class="group relative">
            <div class="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl opacity-20 group-hover:opacity-40 blur-xl transition-opacity"></div>
            <div class="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300">
              <div class="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg shadow-purple-500/50">
                <Settings :size="28"/>
              </div>
              <h3 class="text-xl font-black text-white mb-3">定制化集成</h3>
              <p class="text-slate-300 leading-relaxed mb-4 text-sm">
                提供标准 API 接口，可与企业内部 OA、ERP、招投标系统无缝打通，支持 UI 界面品牌定制
              </p>
              <div class="flex items-center gap-2 text-sm text-purple-400 font-bold">
                <Check class="w-4 h-4" />
                <span>灵活的 API 对接</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 部署架构 -->
    <section class="smooth-section relative min-h-screen flex items-center overflow-hidden py-20">
      <div class="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-950"></div>
      
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div class="text-center mb-12">
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm font-black mb-4 backdrop-blur-xl">
            DEPLOYMENT ARCHITECTURE
          </div>
          <h2 class="text-3xl md:text-4xl font-black text-white mb-3">
            部署架构
            <span class="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">方案</span>
          </h2>
          <p class="text-lg text-slate-400">灵活的部署方案，满足不同安全等级要求</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- 单机部署 -->
          <div class="group relative">
            <div class="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl opacity-0 group-hover:opacity-30 blur-xl transition-opacity"></div>
            <div class="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 hover:border-blue-500/50 transition-all duration-300">
              <div class="flex items-center gap-3 mb-6">
                <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/50">
                  <Server class="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 class="text-xl font-black text-white">单机部署</h3>
                  <p class="text-xs text-slate-400">适合中小型企业</p>
                </div>
              </div>
              
              <div class="bg-white/5 backdrop-blur-xl rounded-2xl p-4 mb-4 border border-white/10">
                <div class="space-y-2">
                  <div class="flex items-center gap-2">
                    <div class="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white text-xs font-black shadow-md">
                      APP
                    </div>
                    <span class="text-slate-300 font-bold text-sm">应用服务器</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <div class="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center text-white text-xs font-black shadow-md">
                      DB
                    </div>
                    <span class="text-slate-300 font-bold text-sm">数据库服务器</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <div class="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center text-white text-xs font-black shadow-md">
                      AI
                    </div>
                    <span class="text-slate-300 font-bold text-sm">AI 模型服务</span>
                  </div>
                </div>
              </div>

              <ul class="space-y-2 text-slate-300 text-sm">
                <li class="flex items-center gap-2">
                  <Check class="w-4 h-4 text-blue-400 flex-shrink-0" />
                  <span>推荐配置：16核 32G 内存</span>
                </li>
                <li class="flex items-center gap-2">
                  <Check class="w-4 h-4 text-blue-400 flex-shrink-0" />
                  <span>支持 50+ 并发用户</span>
                </li>
                <li class="flex items-center gap-2">
                  <Check class="w-4 h-4 text-blue-400 flex-shrink-0" />
                  <span>快速部署，2周内上线</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- 集群部署 -->
          <div class="group relative">
            <div class="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full shadow-lg z-20">
              <span class="text-slate-900 text-xs font-black">推荐方案</span>
            </div>
            
            <div class="absolute -inset-1 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-3xl opacity-30 group-hover:opacity-50 blur-xl transition-opacity"></div>
            <div class="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-6 border-2 border-yellow-400/50 shadow-2xl transition-all duration-300 hover:scale-105">
              <div class="flex items-center gap-3 mb-6">
                <div class="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg shadow-yellow-400/50">
                  <Server class="w-6 h-6 text-slate-900" />
                </div>
                <div>
                  <h3 class="text-xl font-black text-white">集群部署</h3>
                  <p class="text-xs text-yellow-400">适合大型企业/集团</p>
                </div>
              </div>
              
              <div class="bg-white/5 backdrop-blur-xl rounded-2xl p-4 mb-4 border border-white/10">
                <div class="grid grid-cols-2 gap-2">
                  <div class="flex items-center gap-2">
                    <div class="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white text-xs font-black shadow-md">
                      LB
                    </div>
                    <span class="text-slate-300 text-xs font-bold">负载均衡</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <div class="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center text-white text-xs font-black shadow-md">
                      APP
                    </div>
                    <span class="text-slate-300 text-xs font-bold">应用集群</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <div class="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center text-white text-xs font-black shadow-md">
                      DB
                    </div>
                    <span class="text-slate-300 text-xs font-bold">主从库</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <div class="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white text-xs font-black shadow-md">
                      AI
                    </div>
                    <span class="text-slate-300 text-xs font-bold">AI 集群</span>
                  </div>
                </div>
              </div>

              <ul class="space-y-2 text-slate-300 text-sm">
                <li class="flex items-center gap-2">
                  <Check class="w-4 h-4 text-yellow-400 flex-shrink-0" />
                  <span>高可用架构，故障自动切换</span>
                </li>
                <li class="flex items-center gap-2">
                  <Check class="w-4 h-4 text-yellow-400 flex-shrink-0" />
                  <span>支持 500+ 并发用户</span>
                </li>
                <li class="flex items-center gap-2">
                  <Check class="w-4 h-4 text-yellow-400 flex-shrink-0" />
                  <span>定制化部署方案</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 安全保障 -->
    <section class="smooth-section relative min-h-screen flex items-center overflow-hidden py-20">
      <div class="absolute inset-0 bg-gradient-to-b from-slate-950 to-slate-900"></div>
      
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-black text-white mb-3">
            <span class="bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent">
              多层安全保障
            </span>
            体系
          </h2>
          <p class="text-lg text-slate-400 mb-8">从网络到数据，从应用到物理，全方位防护</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div class="group relative">
            <div class="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl opacity-0 group-hover:opacity-30 blur-lg transition-opacity"></div>
            <div class="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/10 hover:border-blue-500/50 transition-all">
              <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white mb-3 shadow-lg shadow-blue-500/50">
                <Shield class="w-6 h-6" />
              </div>
              <h4 class="font-black text-white mb-2 text-base">网络隔离</h4>
              <p class="text-sm text-slate-400">内网部署，外网物理隔离</p>
            </div>
          </div>

          <div class="group relative">
            <div class="absolute -inset-0.5 bg-gradient-to-r from-emerald-500 to-green-500 rounded-2xl opacity-0 group-hover:opacity-30 blur-lg transition-opacity"></div>
            <div class="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/10 hover:border-emerald-500/50 transition-all">
              <div class="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl flex items-center justify-center text-white mb-3 shadow-lg shadow-emerald-500/50">
                <Lock class="w-6 h-6" />
              </div>
              <h4 class="font-black text-white mb-2 text-base">数据加密</h4>
              <p class="text-sm text-slate-400">AES-256 加密存储</p>
            </div>
          </div>

          <div class="group relative">
            <div class="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl opacity-0 group-hover:opacity-30 blur-lg transition-opacity"></div>
            <div class="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/10 hover:border-purple-500/50 transition-all">
              <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white mb-3 shadow-lg shadow-purple-500/50">
                <UserCheck class="w-6 h-6" />
              </div>
              <h4 class="font-black text-white mb-2 text-base">权限控制</h4>
              <p class="text-sm text-slate-400">细粒度角色权限管理</p>
            </div>
          </div>

          <div class="group relative">
            <div class="absolute -inset-0.5 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl opacity-0 group-hover:opacity-30 blur-lg transition-opacity"></div>
            <div class="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/10 hover:border-orange-500/50 transition-all">
              <div class="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center text-white mb-3 shadow-lg shadow-orange-500/50">
                <FileText class="w-6 h-6" />
              </div>
              <h4 class="font-black text-white mb-2 text-base">审计日志</h4>
              <p class="text-sm text-slate-400">完整操作记录可追溯</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 服务流程 -->
    <section class="smooth-section relative min-h-screen flex items-center overflow-hidden py-20">
      <div class="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-950"></div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur-[150px] opacity-10"></div>
      
      <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-black text-white mb-3">
            <span class="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              从咨询到上线 · 全程无忧
            </span>
          </h2>
          <p class="text-lg text-slate-400">专业团队 7×24 小时支持</p>
        </div>

        <div class="relative">
          <!-- 连接线 -->
          <div class="hidden md:block absolute top-1/2 left-[12.5%] right-[12.5%] h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 -translate-y-1/2 rounded-full opacity-30"></div>

          <div class="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            <div class="text-center group">
              <div class="relative inline-block mb-4">
                <div class="absolute -inset-2 bg-blue-500 rounded-2xl blur-lg opacity-40 group-hover:opacity-60 transition-opacity"></div>
                <div class="relative w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-xl mx-auto">
                  1
                </div>
              </div>
              <h4 class="font-black text-white mb-2 text-base">需求沟通</h4>
              <p class="text-xs text-slate-400 leading-relaxed">了解业务场景和技术需求</p>
            </div>

            <div class="text-center group">
              <div class="relative inline-block mb-4">
                <div class="absolute -inset-2 bg-purple-500 rounded-2xl blur-lg opacity-40 group-hover:opacity-60 transition-opacity"></div>
                <div class="relative w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-xl mx-auto">
                  2
                </div>
              </div>
              <h4 class="font-black text-white mb-2 text-base">方案设计</h4>
              <p class="text-xs text-slate-400 leading-relaxed">定制化架构和部署方案</p>
            </div>

            <div class="text-center group">
              <div class="relative inline-block mb-4">
                <div class="absolute -inset-2 bg-cyan-500 rounded-2xl blur-lg opacity-40 group-hover:opacity-60 transition-opacity"></div>
                <div class="relative w-20 h-20 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-xl mx-auto">
                  3
                </div>
              </div>
              <h4 class="font-black text-white mb-2 text-base">实施部署</h4>
              <p class="text-xs text-slate-400 leading-relaxed">专业团队现场安装调试</p>
            </div>

            <div class="text-center group">
              <div class="relative inline-block mb-4">
                <div class="absolute -inset-2 bg-emerald-500 rounded-2xl blur-lg opacity-40 group-hover:opacity-60 transition-opacity"></div>
                <div class="relative w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-xl mx-auto">
                  4
                </div>
              </div>
              <h4 class="font-black text-white mb-2 text-base">培训上线</h4>
              <p class="text-xs text-slate-400 leading-relaxed">用户培训与持续支持</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 客户案例 -->
    <section class="smooth-section relative min-h-screen flex items-center overflow-hidden py-20">
      <div class="absolute inset-0 bg-gradient-to-b from-slate-950 to-slate-900"></div>
      
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-black text-white mb-3">
            <span class="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              客户信赖之选
            </span>
          </h2>
          <p class="text-lg text-slate-400">服务多家大型企业和政府机构</p>
        </div>

        <!-- 客户 Logo -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <div class="bg-white/5 backdrop-blur-xl rounded-2xl p-6 flex items-center justify-center border border-white/10 hover:border-blue-500/50 hover:bg-white/10 transition-all group">
            <div class="text-center">
              <div class="text-xl font-black text-slate-400 group-hover:text-white transition-colors mb-1">某央企</div>
              <div class="text-xs text-slate-500 font-bold">国资委直属</div>
            </div>
          </div>
          <div class="bg-white/5 backdrop-blur-xl rounded-2xl p-6 flex items-center justify-center border border-white/10 hover:border-cyan-500/50 hover:bg-white/10 transition-all group">
            <div class="text-center">
              <div class="text-xl font-black text-slate-400 group-hover:text-white transition-colors mb-1">某省建投</div>
              <div class="text-xs text-slate-500 font-bold">省属国企</div>
            </div>
          </div>
          <div class="bg-white/5 backdrop-blur-xl rounded-2xl p-6 flex items-center justify-center border border-white/10 hover:border-purple-500/50 hover:bg-white/10 transition-all group">
            <div class="text-center">
              <div class="text-xl font-black text-slate-400 group-hover:text-white transition-colors mb-1">某集团</div>
              <div class="text-xs text-slate-500 font-bold">世界500强</div>
            </div>
          </div>
          <div class="bg-white/5 backdrop-blur-xl rounded-2xl p-6 flex items-center justify-center border border-white/10 hover:border-orange-500/50 hover:bg-white/10 transition-all group">
            <div class="text-center">
              <div class="text-xl font-black text-slate-400 group-hover:text-white transition-colors mb-1">某研究院</div>
              <div class="text-xs text-slate-500 font-bold">科研单位</div>
            </div>
          </div>
        </div>

        <!-- 客户评价 -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="group relative">
            <div class="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity"></div>
            <div class="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10">
              <div class="flex gap-1 mb-4">
                <Star class="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <Star class="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <Star class="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <Star class="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <Star class="w-4 h-4 text-yellow-400 fill-yellow-400" />
              </div>
              <p class="text-slate-300 mb-4 leading-relaxed text-sm">
                "系统部署在我们内网后，数据安全问题得到彻底解决。投标效率提升了 <strong class="text-white">40%</strong>，废标率从 15% 降到了 <strong class="text-white">3%</strong> 以下。"
              </p>
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full"></div>
                <div>
                  <div class="font-black text-white text-sm">李总</div>
                  <div class="text-xs text-slate-400">某建筑集团 · 采购部长</div>
                </div>
              </div>
            </div>
          </div>

          <div class="group relative">
            <div class="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity"></div>
            <div class="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10">
              <div class="flex gap-1 mb-4">
                <Star class="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <Star class="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <Star class="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <Star class="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <Star class="w-4 h-4 text-yellow-400 fill-yellow-400" />
              </div>
              <p class="text-slate-300 mb-4 leading-relaxed text-sm">
                "私有化部署完全满足我们的保密要求，技术团队响应及时，培训到位。现在全公司 <strong class="text-white">200多人</strong> 都在用。"
              </p>
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full"></div>
                <div>
                  <div class="font-black text-white text-sm">张经理</div>
                  <div class="text-xs text-slate-400">某国企 · 信息中心主任</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="smooth-section relative min-h-screen flex items-center overflow-hidden py-20">
      <div class="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-950"></div>
      <div class="absolute inset-0 opacity-20">
        <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-3xl"></div>
      </div>

      <div class="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
        <h2 class="text-3xl md:text-5xl font-black text-white mb-4">
          <span class="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
            准备好部署您的专属系统了吗？
          </span>
        </h2>
        <p class="text-lg text-slate-300 mb-10 max-w-2xl mx-auto">
          联系我们的解决方案专家，获取定制化部署方案和报价
        </p>

        <div class="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <Button 
            variant="primary"
            size="lg"
            class="px-8 py-4 text-base font-black shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/50"
            @click="handleConsult"
            :disabled="loadingConsult"
          >
            {{ loadingConsult ? '加载中...' : '立即咨询方案' }}
          </Button>
          <Button 
            variant="outline"
            size="lg"
            class="px-8 py-4 text-base font-bold border-2 border-white/20 text-white hover:bg-white/10 hover:border-white/40"
            @click="handleDownload"
            :disabled="loadingDownload"
          >
            {{ loadingDownload ? '下载中...' : '下载技术白皮书' }}
          </Button>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
          <div class="flex items-center gap-2">
            <div class="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
              <Check class="w-4 h-4 text-emerald-400" />
            </div>
            <span class="font-bold">免费 POC 测试</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
              <Check class="w-4 h-4 text-emerald-400" />
            </div>
            <span class="font-bold">专业实施团队</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
              <Check class="w-4 h-4 text-emerald-400" />
            </div>
            <span class="font-bold">终身技术支持</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Form Modal -->
    <div v-if="showConsultModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" @click.self="showConsultModal = false">
      <div class="bg-white rounded-xl w-full max-w-md overflow-hidden shadow-2xl animate-scale-in">
        <div class="relative px-5 py-4 border-b border-slate-100">
          <button @click="showConsultModal = false" class="absolute top-4 right-4 w-6 h-6 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <h3 class="text-lg font-bold text-slate-900">预约咨询</h3>
          <p class="text-xs text-slate-500 mt-1">请填写您的联系方式，售前专家将在 4 小时内与您联系</p>
        </div>
        <div v-if="!submitted" class="p-5 space-y-3">
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1.5">企业名称</label>
            <input v-model="form.company" type="text" class="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 outline-none transition-all" placeholder="请输入企业全称">
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1.5">联系人</label>
            <input v-model="form.name" type="text" class="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 outline-none transition-all" placeholder="您的姓名">
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1.5">联系电话</label>
            <input v-model="form.phone" type="tel" class="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 outline-none transition-all" placeholder="手机号码">
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1.5">电子邮箱</label>
            <input v-model="form.email" type="email" class="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 outline-none transition-all" placeholder="your@email.com（选填）">
          </div>
          <button 
            @click="handleSubmit"
            :disabled="loadingSubmit"
            class="w-full mt-3 py-2.5 text-sm font-medium bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white rounded-lg transition-all"
          >
            {{ loadingSubmit ? '提交中...' : '提交申请' }}
          </button>
        </div>
        <div v-else class="p-5">
          <div class="text-center mb-4">
            <div class="w-12 h-12 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <Check :size="20"/>
            </div>
            <h3 class="text-base font-bold text-slate-900 mb-1">提交成功</h3>
            <p class="text-xs text-slate-500">我们的售前专家将尽快与您取得联系</p>
          </div>
          
          <div class="bg-gradient-to-br from-slate-50 to-blue-50/30 rounded-lg p-4 border border-slate-200/50 mb-4">
            <div class="text-xs font-medium text-slate-600 mb-3 text-center">或直接联系我们</div>
            
            <div class="flex items-center justify-center gap-2 px-3 py-2 bg-white rounded-lg border border-slate-200 mb-3">
              <span class="text-slate-400 text-sm">📞</span>
              <span class="font-mono font-bold text-slate-900 text-base tracking-wider">400-031-3366 / 13263283881（周先生）</span>
            </div>
            
            <div class="relative">
              <div class="absolute -inset-0.5 bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 rounded-xl blur-sm opacity-20"></div>
              <div class="relative bg-white rounded-lg p-3 border border-amber-200">
                <div class="flex flex-col items-center gap-2.5">
                  <div class="relative">
                    <img src="/images/qrcode/wechat-work.png" alt="企业微信" class="w-32 h-32 border border-amber-300 rounded-lg object-contain bg-white" />
                    <div class="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-md">
                      <span class="text-[10px]">🎁</span>
                    </div>
                  </div>
                  <div class="text-center">
                    <div class="text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 mb-2">
                      扫码添加企业微信
                    </div>
                    <div class="relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 shadow-lg border-2 border-amber-600/50">
                      <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent rounded-full animate-pulse"></div>
                      <span class="relative z-10 w-2 h-2 rounded-full bg-white animate-pulse"></span>
                      <span class="relative z-10 text-xs font-black text-white">
                        赠送
                        <span class="text-yellow-200 text-sm">10个</span>
                        项目试用额度
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <button 
            @click="showConsultModal = false"
            class="w-full py-2 text-sm border border-slate-200 rounded-lg hover:bg-slate-50 transition-all"
          >
            关闭
          </button>
        </div>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from 'vue';
import Navbar from '../../components/layout/Navbar.vue';
import Footer from '../../components/layout/Footer.vue';
import Button from '../../components/ui/Button.vue';
import { Database, Server, Settings, Check, QrCode, Shield, Lock, UserCheck, FileText, Star } from 'lucide-vue-next';
import { useToast } from '../../composables/useToast';
import { useConsultForm } from '../../composables/useConsultForm';
import { useUser } from '../../composables/useUser';

const toast = useToast();
const { addConsultForm } = useConsultForm();
const { user, isLoggedIn } = useUser();

let observer: IntersectionObserver | null = null;

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('is-visible');
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.smooth-section, .animate-fade-in-up').forEach(el => {
    el.classList.add('scroll-reveal');
    observer!.observe(el);
  });
});

onUnmounted(() => {
  if (observer) observer.disconnect();
});
const showConsultModal = ref(false);
const submitted = ref(false);
const loadingConsult = ref(false);
const loadingSubmit = ref(false);
const loadingDownload = ref(false);

const form = reactive({
  company: '',
  name: '',
  phone: '',
  email: ''
});

const handleConsult = async () => {
  if (loadingConsult.value) return;
  loadingConsult.value = true;
  
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  showConsultModal.value = true;
  submitted.value = false;
  form.company = '';
  form.name = '';
  form.phone = '';
  form.email = '';
  loadingConsult.value = false;
};

const handleDownload = async () => {
  if (loadingDownload.value) return;
  loadingDownload.value = true;
  
  try {
    const link = document.createElement('a');
    link.href = '/security-whitepaper.pdf';
    link.download = '投标无忧安全白皮书.pdf';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success('白皮书下载已开始');
  } catch (error) {
    toast.error('下载失败，请重试');
  } finally {
    loadingDownload.value = false;
  }
};

const handleSubmit = async () => {
  if (loadingSubmit.value) return;
  
  if (!form.company || !form.name || !form.phone) {
    toast.error('请填写必要信息');
    return;
  }
  
  loadingSubmit.value = true;
  
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // 保存咨询表单到后台系统
  addConsultForm({
    source: 'private_deployment',
    sourceLabel: '私有化部署',
    company: form.company,
    name: form.name,
    phone: form.phone,
    email: form.email || undefined,
    ip: '192.168.1.' + Math.floor(Math.random() * 255),
    userEmail: isLoggedIn.value ? user.value?.email : undefined,
    userId: isLoggedIn.value ? user.value?.id : undefined
  });
  
  submitted.value = true;
  loadingSubmit.value = false;
  
  toast.success('提交成功！我们会尽快与您联系');
};
</script>

<style scoped>
html {
  scroll-behavior: auto;
  overflow-y: scroll;
}

body {
  overscroll-behavior-y: none;
}

.smooth-section {
  opacity: 1 !important;
  transform: none !important;
}

@keyframes gradient {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

.animate-gradient {
  animation: gradient 3s ease infinite;
}

@keyframes pulse-slow {
  0%, 100% {
    opacity: 0.2;
  }
  50% {
    opacity: 0.3;
  }
}

@keyframes pulse-slower {
  0%, 100% {
    opacity: 0.15;
  }
  50% {
    opacity: 0.25;
  }
}

@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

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

.animate-pulse-slow {
  animation: pulse-slow 4s ease-in-out infinite;
}

.animate-pulse-slower {
  animation: pulse-slower 6s ease-in-out infinite;
}

.animate-fade-in-up {
  animation: fade-in-up 0.8s ease-out forwards;
}

.animation-delay-200 {
  animation-delay: 200ms;
}

.animate-scale-in {
  animation: scale-in 0.2s ease-out;
}
</style>
