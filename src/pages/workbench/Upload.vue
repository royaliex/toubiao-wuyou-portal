<template>
  <div class="max-w-4xl mx-auto">
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-slate-900">上传与解析中心</h1>
      <p class="text-slate-500">支持 PDF / Word 格式，系统自动识别招标文件与投标文件</p>
    </div>

    <!-- Upload Area -->
    <div 
      class="border-2 border-dashed border-slate-300 rounded-2xl bg-white p-12 text-center hover:border-brandBlue hover:bg-brandBlue/5 transition-colors cursor-pointer"
      @dragover.prevent
      @drop.prevent="handleDrop"
    >
      <div class="w-16 h-16 bg-brandBlue/10 rounded-full flex items-center justify-center mx-auto mb-6 text-brandBlue">
        <UploadCloud class="w-8 h-8" />
      </div>
      <h3 class="text-lg font-bold text-slate-900 mb-2">点击或拖拽文件到此处上传</h3>
      <p class="text-sm text-slate-500 mb-8 max-w-sm mx-auto">
        支持 .pdf, .docx 格式，单文件最大支持 100MB
      </p>
      <Button variant="primary">选择文件</Button>
    </div>

    <!-- Processing List -->
    <div class="mt-8 space-y-4">
      <h3 class="font-bold text-slate-900">正在解析</h3>
      
      <!-- Processing Item 1 -->
      <div class="bg-white rounded-xl border border-slate-200 p-4 flex items-center space-x-4">
        <div class="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center text-red-500">
          <FileText class="w-6 h-6" />
        </div>
        <div class="flex-1">
          <div class="flex justify-between items-center mb-1">
            <span class="font-medium text-slate-900">某市智慧城市建设项目招标文件.pdf</span>
            <span class="text-xs text-brandBlue font-bold">正在提取评分标准...</span>
          </div>
          <div class="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
            <div class="bg-brandBlue h-1.5 rounded-full animate-pulse" style="width: 65%"></div>
          </div>
        </div>
      </div>

      <!-- Processing Item 2 -->
      <div class="bg-white rounded-xl border border-slate-200 p-4 flex items-center space-x-4">
        <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-500">
          <FileText class="w-6 h-6" />
        </div>
        <div class="flex-1">
          <div class="flex justify-between items-center mb-1">
            <span class="font-medium text-slate-900">投标文件_技术部分_V3.docx</span>
            <span class="text-xs text-green-500 font-bold">解析完成</span>
          </div>
          <div class="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
            <div class="bg-green-500 h-1.5 rounded-full" style="width: 100%"></div>
          </div>
        </div>
        <Button size="sm" variant="outline" @click="$router.push('/workbench/report')">查看报告</Button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { UploadCloud, FileText } from 'lucide-vue-next';
import Button from '../../components/ui/Button.vue';

const handleDrop = (e: DragEvent) => {
  // Handle file drop
  console.log(e.dataTransfer?.files);
};
</script>

