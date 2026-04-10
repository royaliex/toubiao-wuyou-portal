<template>
  <div class="max-w-6xl mx-auto h-full flex flex-col space-y-6">
    <div class="flex justify-between items-center">
      <div>
        <h1 class="text-2xl font-bold text-slate-900">报价策略推演室</h1>
        <p class="text-sm text-slate-500 mt-1">基于历史数据与K值分析的动态推演</p>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
      <!-- Left: Inputs -->
      <div class="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h3 class="font-bold text-slate-900 mb-4">推演参数设置</h3>
        
        <div class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">评分规则</label>
            <select class="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-brandBlue focus:border-brandBlue">
              <option>综合评分法 (K值)</option>
              <option>经评审的最低投标价法</option>
              <option>双信封制</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">控制价 (元)</label>
            <input type="text" value="10,000,000" class="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm bg-slate-50" readonly />
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">预估竞争对手数量</label>
            <div class="flex items-center space-x-4">
              <input type="range" min="3" max="15" v-model="competitors" class="flex-1 accent-brandBlue" />
              <span class="text-sm font-bold w-8">{{ competitors }}</span>
            </div>
          </div>

          <div class="pt-4 border-t border-slate-100">
             <label class="block text-sm font-medium text-slate-700 mb-2">主要对手预估报价</label>
             <div class="space-y-2">
               <div class="flex items-center space-x-2">
                 <span class="text-xs w-12 text-slate-500">A公司</span>
                 <input type="text" placeholder="9,850,000" class="flex-1 rounded border-slate-300 border px-2 py-1 text-xs" />
               </div>
               <div class="flex items-center space-x-2">
                 <span class="text-xs w-12 text-slate-500">B公司</span>
                 <input type="text" placeholder="9,920,000" class="flex-1 rounded border-slate-300 border px-2 py-1 text-xs" />
               </div>
             </div>
          </div>
        </div>

        <div class="mt-8">
          <Button variant="primary" class="w-full">开始计算</Button>
        </div>
      </div>

      <!-- Center & Right: Visualization & Outcome -->
      <div class="lg:col-span-2 flex flex-col space-y-6">
        <!-- Chart Area -->
        <div class="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex-1 relative overflow-hidden">
          <div class="absolute top-0 left-0 w-full h-1 bg-winningGold"></div>
          <div class="flex justify-between items-center mb-6">
            <h3 class="font-bold text-slate-900">报价得分模拟</h3>
            <div class="flex items-center space-x-2">
              <span class="w-3 h-3 bg-winningGold rounded-full"></span>
              <span class="text-xs text-slate-500">最佳得分区间</span>
            </div>
          </div>
          
          <div class="h-64 flex items-end justify-center space-x-1 relative">
             <!-- Simplified Chart Mockup -->
             <div class="absolute inset-0 flex items-center justify-center text-slate-300 text-sm">
                [动态折线图区域 - 显示价格与得分的关系曲线]
             </div>
             <!-- Mock Bars -->
             <div v-for="i in 20" :key="i" 
                  :class="['w-full rounded-t transition-all duration-300', i === 12 ? 'bg-winningGold' : 'bg-slate-100 hover:bg-slate-200']"
                  :style="{ height: `${30 + Math.random() * 60}%` }">
             </div>
          </div>

          <!-- Slider -->
          <div class="mt-8 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div class="flex justify-between items-center mb-4">
              <span class="text-sm font-bold text-slate-700">我的报价推演</span>
              <span class="text-2xl font-black text-brandBlue">¥ {{ myPrice.toLocaleString() }}</span>
            </div>
            <input type="range" min="9000000" max="10000000" step="1000" v-model="myPrice" class="w-full accent-brandBlue h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer" />
            <div class="flex justify-between text-xs text-slate-400 mt-2">
              <span>¥ 9,000,000</span>
              <span>¥ 10,000,000</span>
            </div>
          </div>
        </div>

        <!-- Result Stats -->
        <div class="grid grid-cols-3 gap-6">
          <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
             <div class="text-xs text-slate-500 mb-1">预计得分</div>
             <div class="text-2xl font-black text-green-600">98.5</div>
          </div>
          <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
             <div class="text-xs text-slate-500 mb-1">排名预测</div>
             <div class="text-2xl font-black text-brandBlue">NO.1</div>
          </div>
          <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
             <div class="text-xs text-slate-500 mb-1">中标概率</div>
             <div class="text-2xl font-black text-winningGold">High</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Button from '../../components/ui/Button.vue';

const competitors = ref(5);
const myPrice = ref(9850000);
</script>

