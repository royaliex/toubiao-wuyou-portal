<template>
  <div class="max-w-6xl mx-auto h-full flex flex-col">
    <!-- Header / Dashboard -->
    <div class="bg-white rounded-xl border border-slate-200 p-6 mb-6 shadow-sm">
      <div class="flex justify-between items-start mb-6">
        <div>
          <h1 class="text-2xl font-bold text-slate-900">投标文件_技术部分_V3.docx</h1>
          <p class="text-sm text-slate-500 mt-1">体检时间：2024-03-21 14:30</p>
        </div>
        <div class="flex space-x-3">
          <Button variant="outline" size="sm">导出报告</Button>
          <Button variant="primary" size="sm">再次检测</Button>
        </div>
      </div>

      <div class="grid grid-cols-3 gap-8">
        <div class="text-center p-4 bg-slate-50 rounded-lg">
          <div class="text-sm text-slate-500 mb-1">综合得分</div>
          <div class="text-4xl font-black text-brandBlue">85<span class="text-lg">分</span></div>
        </div>
        <div class="text-center p-4 bg-red-50 rounded-lg border border-red-100">
          <div class="text-sm text-red-500 mb-1">废标红线</div>
          <div class="text-4xl font-black text-red-500">1<span class="text-lg">项</span></div>
        </div>
        <div class="text-center p-4 bg-orange-50 rounded-lg border border-orange-100">
          <div class="text-sm text-orange-500 mb-1">风险提示</div>
          <div class="text-4xl font-black text-orange-500">3<span class="text-lg">项</span></div>
        </div>
      </div>
    </div>

    <!-- Details -->
    <div class="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      <div class="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
        <h3 class="font-bold text-slate-900">检测详情</h3>
        <div class="flex space-x-2">
          <span class="px-2 py-1 bg-red-100 text-red-600 rounded text-xs font-bold">只看红线</span>
          <span class="px-2 py-1 bg-orange-100 text-orange-600 rounded text-xs font-bold">只看风险</span>
        </div>
      </div>
      
      <div class="flex-1 overflow-y-auto p-0">
        <!-- Issue Item 1 (Red) -->
        <div class="border-b border-slate-100 last:border-0 flex">
          <!-- Left: Original Text Slice -->
          <div class="w-1/2 p-6 border-r border-slate-100 bg-slate-50/50">
            <div class="text-xs font-mono text-slate-400 mb-2">P.45 资质证明文件</div>
            <div class="text-sm text-slate-600 bg-white p-3 rounded border border-slate-200">
              ...公司具备ISO9001质量管理体系认证证书，<span class="bg-red-200 text-red-800 px-1 rounded">有效期至2023年12月31日</span>。附件如下：...
            </div>
          </div>
          <!-- Right: AI Analysis -->
          <div class="w-1/2 p-6 bg-white">
            <div class="flex items-center space-x-2 text-red-500 font-bold mb-2">
              <AlertTriangle class="w-4 h-4" />
              <span>废标风险：资质已过期</span>
            </div>
            <p class="text-sm text-slate-600 mb-4">
              检测到项目要求的ISO9001证书有效期已过。根据招标文件第2.3条，资质文件必须在有效期内，否则视为无效投标。
            </p>
            <div class="flex space-x-3">
              <button class="text-xs text-brandBlue hover:underline">查看招标文件原文</button>
              <button class="text-xs text-slate-400 hover:text-slate-600">忽略此项</button>
            </div>
          </div>
        </div>

        <!-- Issue Item 2 (Orange) -->
        <div class="border-b border-slate-100 last:border-0 flex">
          <div class="w-1/2 p-6 border-r border-slate-100 bg-slate-50/50">
            <div class="text-xs font-mono text-slate-400 mb-2">P.12 项目经理简历</div>
            <div class="text-sm text-slate-600 bg-white p-3 rounded border border-slate-200">
              ...项目经理张三，具备一级建造师资格，<span class="bg-orange-200 text-orange-800 px-1 rounded">近6个月社保缴纳证明</span>...
            </div>
          </div>
          <div class="w-1/2 p-6 bg-white">
            <div class="flex items-center space-x-2 text-orange-500 font-bold mb-2">
              <AlertCircle class="w-4 h-4" />
              <span>风险提示：社保期限存疑</span>
            </div>
            <p class="text-sm text-slate-600 mb-4">
              招标文件要求提供"近12个月"社保缴纳证明，当前仅检测到6个月记录。建议核实并补充完整社保单据。
            </p>
            <div class="flex space-x-3">
              <button class="text-xs text-brandBlue hover:underline">查看招标文件原文</button>
              <button class="text-xs text-slate-400 hover:text-slate-600">忽略此项</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { AlertTriangle, AlertCircle } from 'lucide-vue-next';
import Button from '../../components/ui/Button.vue';
</script>

