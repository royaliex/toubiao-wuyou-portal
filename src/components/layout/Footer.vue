<template>
  <footer class="bg-slate-900 text-slate-300">
    <!-- 主内容区 -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
        <!-- 公司信息 -->
        <div class="lg:col-span-2">
          <div class="flex items-center space-x-3 mb-6">
            <img src="/images/logo/logo.png" alt="投标无忧" class="w-24 h-24 rounded-2xl object-contain" />
            <span class="text-2xl font-black text-white tracking-wider">投标无忧</span>
          </div>
          <p class="text-sm text-slate-400 leading-relaxed max-w-xs mb-6">
            北京中宏安科技发展有限公司 — 咨询行业的数字化赋能专家，为政企客户提供AI智能投标决策系统。
          </p>

          <!-- 二维码 -->
          <div class="flex gap-6 mb-6">
            <div class="text-center">
              <img src="/images/qrcode/wechat-official.png" alt="微信公众号" class="w-24 h-24 rounded-xl border border-slate-700 mb-2 object-cover bg-white" />
              <span class="text-xs text-slate-500">微信公众号</span>
            </div>
            <div class="text-center">
              <img src="/images/qrcode/wechat-work.png" alt="企业微信" class="w-24 h-24 rounded-xl border border-slate-700 mb-2 object-cover bg-white" />
              <span class="text-xs text-slate-500">企业微信</span>
            </div>
          </div>
        </div>

        <!-- 导航链接 -->
        <div>
          <h4 class="text-white font-bold mb-5 text-sm uppercase tracking-wider">产品服务</h4>
          <ul class="space-y-3 text-sm">
            <li><router-link to="/" class="text-slate-400 hover:text-brandCyan-light transition-colors">首页</router-link></li>
            <li><router-link to="/solution" class="text-slate-400 hover:text-brandCyan-light transition-colors">核心能力</router-link></li>
            <li><router-link to="/cases" class="text-slate-400 hover:text-brandCyan-light transition-colors">案例库</router-link></li>
            <li><router-link to="/pricing" class="text-slate-400 hover:text-brandCyan-light transition-colors">价格方案</router-link></li>
            <li><router-link to="/private-deployment" class="text-slate-400 hover:text-brandCyan-light transition-colors">私有化部署</router-link></li>
          </ul>
        </div>

        <div>
          <h4 class="text-white font-bold mb-5 text-sm uppercase tracking-wider">合作交流</h4>
          <ul class="space-y-3 text-sm">
            <li><router-link to="/partner" class="text-slate-400 hover:text-brandCyan-light transition-colors">招商合作</router-link></li>
            <li><router-link to="/about" class="text-slate-400 hover:text-brandCyan-light transition-colors">关于我们</router-link></li>
            <li><a href="#" class="text-slate-400 hover:text-brandCyan-light transition-colors">隐私政策</a></li>
            <li><a href="#" class="text-slate-400 hover:text-brandCyan-light transition-colors">服务条款</a></li>
          </ul>
        </div>

        <!-- 联系信息 -->
        <div>
          <h4 class="text-white font-bold mb-5 text-sm uppercase tracking-wider">联系我们</h4>
          <ul class="space-y-4 text-sm">
            <li class="flex items-start gap-2">
              <Phone class="w-4 h-4 text-brandCyan mt-0.5 flex-shrink-0" />
              <div>
                <div class="text-white font-bold font-mono">400-031-3366</div>
                <div class="text-xs text-slate-500">咨询电话 周一至周五 9:00-18:00</div>
              </div>
            </li>
            <li class="flex items-start gap-2">
              <Smartphone class="w-4 h-4 text-brandCyan mt-0.5 flex-shrink-0" />
              <div>
                <div class="text-slate-300 font-mono">132-6328-3881</div>
                <div class="text-xs text-slate-500">13263283881（周先生）</div>
              </div>
            </li>
            <li class="flex items-start gap-2">
              <Mail class="w-4 h-4 text-brandCyan mt-0.5 flex-shrink-0" />
              <div class="text-slate-300">stevenzhou0321@163.com</div>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- 地址区 -->
    <div class="border-t border-slate-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="flex items-start gap-2">
            <MapPin class="w-4 h-4 text-brandBlue mt-0.5 flex-shrink-0" />
            <div>
              <div class="text-xs text-brandBlue font-bold uppercase tracking-wider mb-1">总部</div>
              <div class="text-sm text-slate-400">北京市丰台区南苑路5号</div>
            </div>
          </div>
          <!-- TODO: 替换为实际分公司地址 -->
          <div class="flex items-start gap-2">
            <MapPin class="w-4 h-4 text-slate-600 mt-0.5 flex-shrink-0" />
            <div>
              <div class="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">华东分部</div>
              <div class="text-sm text-slate-400">上海市浦东新区XX路XX号</div>
            </div>
          </div>
          <div class="flex items-start gap-2">
            <MapPin class="w-4 h-4 text-slate-600 mt-0.5 flex-shrink-0" />
            <div>
              <div class="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">华南分部</div>
              <div class="text-sm text-slate-400">深圳市南山区XX路XX号</div>
            </div>
          </div>
          <div class="flex items-start gap-2">
            <MapPin class="w-4 h-4 text-slate-600 mt-0.5 flex-shrink-0" />
            <div>
              <div class="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">西南分部</div>
              <div class="text-sm text-slate-400">成都市高新区XX路XX号</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部版权 -->
    <div class="border-t border-slate-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-slate-500">
        <p>&copy; {{ new Date().getFullYear() }} 北京中宏安科技发展有限公司. All rights reserved.</p>
        <div class="flex items-center gap-4">
          <span>京ICP备XXXXXXXX号</span>
          <span>·</span>
          <span>京公网安备XXXXXXXX号</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { Phone, Smartphone, Mail, MapPin } from 'lucide-vue-next';
</script>
