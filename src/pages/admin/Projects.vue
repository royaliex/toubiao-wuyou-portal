<template>
  <div class="space-y-6">
    <!-- 页头 -->
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-black text-slate-900">项目管理</h2>
        <p class="text-sm text-slate-500 mt-1">查看用户上传的所有投标项目</p>
      </div>
      <div class="flex items-center gap-3">
        <button
          v-if="selectedProjects.length > 0"
          @click="showBatchActions = !showBatchActions"
          class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center gap-2"
        >
          <CheckSquare :size="20" />
          批量操作 ({{ selectedProjects.length }})
        </button>
        <button
          @click="exportProjects"
          class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
        >
          <Download :size="20" />
          导出数据
        </button>
        <button
          @click="showStatsModal = true"
          class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <BarChart3 :size="20" />
          统计分析
        </button>
      </div>
    </div>

    <!-- 统计卡片 -->
    <div class="grid grid-cols-1 md:grid-cols-5 gap-4">
      <div class="bg-white rounded-xl p-4 border border-slate-200">
        <div class="flex items-center gap-3">
          <div class="p-2 bg-slate-100 rounded-lg">
            <FolderKanban :size="20" class="text-slate-600" />
          </div>
          <div>
            <div class="text-sm text-slate-500">总项目数</div>
            <div class="text-2xl font-black text-slate-900">{{ mockProjects.length }}</div>
          </div>
        </div>
      </div>
      <div class="bg-blue-50 rounded-xl p-4 border border-blue-200">
        <div class="flex items-center gap-3">
          <div class="p-2 bg-blue-100 rounded-lg">
            <Loader :size="20" class="text-blue-600" />
          </div>
          <div>
            <div class="text-sm text-blue-600">处理中</div>
            <div class="text-2xl font-black text-blue-600">{{ processingCount }}</div>
          </div>
        </div>
      </div>
      <div class="bg-green-50 rounded-xl p-4 border border-green-200">
        <div class="flex items-center gap-3">
          <div class="p-2 bg-green-100 rounded-lg">
            <CheckCircle :size="20" class="text-green-600" />
          </div>
          <div>
            <div class="text-sm text-green-600">已完成</div>
            <div class="text-2xl font-black text-green-600">{{ completedCount }}</div>
          </div>
        </div>
      </div>
      <div class="bg-red-50 rounded-xl p-4 border border-red-200">
        <div class="flex items-center gap-3">
          <div class="p-2 bg-red-100 rounded-lg">
            <XCircle :size="20" class="text-red-600" />
          </div>
          <div>
            <div class="text-sm text-red-600">失败</div>
            <div class="text-2xl font-black text-red-600">{{ failedCount }}</div>
          </div>
        </div>
      </div>
      <div class="bg-purple-50 rounded-xl p-4 border border-purple-200">
        <div class="flex items-center gap-3">
          <div class="p-2 bg-purple-100 rounded-lg">
            <TrendingUp :size="20" class="text-purple-600" />
          </div>
          <div>
            <div class="text-sm text-purple-600">今日项目</div>
            <div class="text-2xl font-black text-purple-600">{{ todayProjects }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 搜索和筛选 -->
    <div class="bg-white rounded-xl p-4 border border-slate-200">
      <div class="flex items-center gap-3">
        <div class="relative flex-1 max-w-md">
          <Search :size="20" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="搜索项目名称、用户..."
            class="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>
        <select 
          v-model="filterStatus" 
          class="px-4 py-2 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
        >
          <option value="all">全部状态</option>
          <option value="processing">处理中</option>
          <option value="completed">已完成</option>
          <option value="failed">失败</option>
        </select>
      </div>
    </div>

    <!-- 批量操作面板 -->
    <div v-if="showBatchActions && selectedProjects.length > 0" class="bg-purple-50 rounded-xl p-4 border border-purple-200">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2 text-purple-900">
          <CheckSquare :size="20" />
          <span class="font-bold">已选择 {{ selectedProjects.length }} 个项目</span>
        </div>
        <div class="flex items-center gap-2">
          <button
            @click="batchDelete"
            class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2"
          >
            <Trash2 :size="18" />
            批量删除
          </button>
          <button
            @click="batchExport"
            class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
          >
            <Download :size="18" />
            导出选中
          </button>
          <button
            @click="clearSelection"
            class="px-4 py-2 border border-purple-300 rounded-lg hover:bg-white"
          >
            取消选择
          </button>
        </div>
      </div>
    </div>

    <!-- 项目列表 -->
    <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-slate-50 border-b border-slate-200">
            <tr>
              <th class="px-6 py-4">
                <input
                  type="checkbox"
                  :checked="allSelected"
                  @change="toggleSelectAll"
                  class="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-2 focus:ring-blue-500"
                />
              </th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">项目信息</th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">用户</th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">文件信息</th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">状态</th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">处理时长</th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">创建时间</th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">操作</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr 
              v-for="project in paginatedProjects" 
              :key="project.id"
              class="hover:bg-slate-50 transition-colors"
              :class="{ 'bg-blue-50': isSelected(project.id) }"
            >
              <td class="px-6 py-4">
                <input
                  type="checkbox"
                  :checked="isSelected(project.id)"
                  @change="toggleSelect(project.id)"
                  class="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-2 focus:ring-blue-500"
                />
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white">
                    <FileText :size="20" />
                  </div>
                  <div>
                    <div class="font-bold text-slate-900">{{ project.projectName }}</div>
                    <div class="text-xs text-slate-500 font-mono">{{ project.id }}</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4">
                <div class="font-bold text-slate-900">{{ project.userName }}</div>
                <div class="text-sm text-slate-500">{{ project.userEmail }}</div>
              </td>
              <td class="px-6 py-4">
                <div class="text-sm text-slate-900">{{ project.fileName }}</div>
                <div class="text-xs text-slate-500">{{ formatFileSize(project.fileSize) }}</div>
              </td>
              <td class="px-6 py-4">
                <span 
                  class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold"
                  :class="{
                    'bg-blue-100 text-blue-700': project.status === 'processing',
                    'bg-green-100 text-green-700': project.status === 'completed',
                    'bg-red-100 text-red-700': project.status === 'failed'
                  }"
                >
                  <Loader v-if="project.status === 'processing'" :size="12" class="animate-spin" />
                  <CheckCircle v-else-if="project.status === 'completed'" :size="12" />
                  <XCircle v-else :size="12" />
                  {{ getStatusLabel(project.status) }}
                </span>
              </td>
              <td class="px-6 py-4">
                <div class="text-sm text-slate-900">{{ getProcessTime(project) }}</div>
              </td>
              <td class="px-6 py-4">
                <div class="text-sm text-slate-900">{{ formatDateTime(project.createdAt) }}</div>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-2">
                  <button
                    @click="viewProjectDetail(project)"
                    class="p-1.5 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                    title="查看详情"
                  >
                    <Eye :size="18" />
                  </button>
                  <button
                    @click="changeStatus(project)"
                    class="p-1.5 text-slate-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-all"
                    title="更改状态"
                  >
                    <RefreshCw :size="18" />
                  </button>
                  <button
                    @click="deleteProject(project.id)"
                    class="p-1.5 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                    title="删除"
                  >
                    <Trash2 :size="18" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- 分页 -->
      <div class="border-t border-slate-200 px-6 py-4 flex items-center justify-between">
        <div class="text-sm text-slate-600">
          显示 {{ (currentPage - 1) * pageSize + 1 }} 到 {{ Math.min(currentPage * pageSize, filteredProjects.length) }} 条，共 {{ filteredProjects.length }} 条
        </div>
        <div class="flex items-center gap-2">
          <button
            @click="currentPage--"
            :disabled="currentPage === 1"
            class="px-3 py-1 border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            上一页
          </button>
          <div class="flex items-center gap-1">
            <button
              v-for="page in visiblePages"
              :key="page"
              @click="currentPage = page"
              class="w-8 h-8 rounded-lg font-medium"
              :class="page === currentPage ? 'bg-blue-600 text-white' : 'hover:bg-slate-100 text-slate-700'"
            >
              {{ page }}
            </button>
          </div>
          <button
            @click="currentPage++"
            :disabled="currentPage === totalPages"
            class="px-3 py-1 border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            下一页
          </button>
        </div>
      </div>
    </div>

    <!-- 项目详情模态框 -->
    <div v-if="showDetailModal && selectedProject" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div class="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center">
          <h2 class="text-xl font-bold text-slate-900">项目详情</h2>
          <button @click="showDetailModal = false" class="text-slate-400 hover:text-slate-600">
            <X :size="24" />
          </button>
        </div>

        <div class="p-6 space-y-6">
          <!-- 项目概览 -->
          <div class="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
            <div class="flex items-start justify-between mb-4">
              <div>
                <div class="text-sm opacity-90 mb-2">项目名称</div>
                <div class="text-2xl font-black">{{ selectedProject.projectName }}</div>
              </div>
              <span 
                class="px-4 py-2 bg-white/20 rounded-lg backdrop-blur-sm text-sm font-bold"
              >
                {{ getStatusLabel(selectedProject.status) }}
              </span>
            </div>
            <div class="grid grid-cols-3 gap-4 text-sm">
              <div>
                <div class="opacity-90 mb-1">项目ID</div>
                <div class="font-mono font-bold">{{ selectedProject.id }}</div>
              </div>
              <div>
                <div class="opacity-90 mb-1">创建时间</div>
                <div class="font-bold">{{ formatDateTime(selectedProject.createdAt) }}</div>
              </div>
              <div>
                <div class="opacity-90 mb-1">处理时长</div>
                <div class="font-bold">{{ getProcessTime(selectedProject) }}</div>
              </div>
            </div>
          </div>

          <!-- 文件信息 -->
          <div class="space-y-4">
            <h3 class="font-bold text-slate-900 flex items-center gap-2">
              <FileText :size="20" class="text-blue-600" />
              文件信息
            </h3>
            <div class="bg-slate-50 rounded-xl p-4 space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-sm text-slate-600">文件名称</span>
                <span class="font-bold text-slate-900">{{ selectedProject.fileName }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-sm text-slate-600">文件大小</span>
                <span class="text-sm text-slate-900">{{ formatFileSize(selectedProject.fileSize) }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-sm text-slate-600">文件类型</span>
                <span class="text-sm text-slate-900">{{ getFileType(selectedProject.fileName) }}</span>
              </div>
            </div>
          </div>

          <!-- 用户信息 -->
          <div class="space-y-4">
            <h3 class="font-bold text-slate-900 flex items-center gap-2">
              <User :size="20" class="text-purple-600" />
              用户信息
            </h3>
            <div class="bg-slate-50 rounded-xl p-4 space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-sm text-slate-600">用户姓名</span>
                <span class="font-bold text-slate-900">{{ selectedProject.userName }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-sm text-slate-600">用户邮箱</span>
                <span class="text-sm text-slate-900">{{ selectedProject.userEmail }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-sm text-slate-600">用户ID</span>
                <span class="text-sm font-mono text-slate-900">{{ selectedProject.userId }}</span>
              </div>
            </div>
          </div>

          <!-- 项目进度 -->
          <div v-if="selectedProject.status === 'completed'" class="space-y-4">
            <h3 class="font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle :size="20" class="text-green-600" />
              分析结果
            </h3>
            <div class="bg-green-50 rounded-xl p-6 border border-green-200">
              <div class="text-center">
                <CheckCircle :size="48" class="mx-auto mb-3 text-green-600" />
                <div class="text-lg font-bold text-green-900 mb-2">分析完成</div>
                <div class="text-sm text-green-700">
                  项目分析已完成，用户可以查看完整的清标报告
                </div>
              </div>
            </div>
          </div>

          <div v-else-if="selectedProject.status === 'processing'" class="space-y-4">
            <h3 class="font-bold text-slate-900 flex items-center gap-2">
              <Loader :size="20" class="text-blue-600 animate-spin" />
              处理进度
            </h3>
            <div class="bg-blue-50 rounded-xl p-6 border border-blue-200">
              <div class="text-center">
                <Loader :size="48" class="mx-auto mb-3 text-blue-600 animate-spin" />
                <div class="text-lg font-bold text-blue-900 mb-2">正在分析中...</div>
                <div class="text-sm text-blue-700 mb-4">
                  系统正在处理项目文件，预计还需要 2-5 分钟
                </div>
                <div class="w-full h-2 bg-white rounded-full overflow-hidden">
                  <div class="h-full bg-blue-600 rounded-full animate-pulse" style="width: 60%"></div>
                </div>
              </div>
            </div>
          </div>

          <div v-else class="space-y-4">
            <h3 class="font-bold text-slate-900 flex items-center gap-2">
              <XCircle :size="20" class="text-red-600" />
              处理失败
            </h3>
            <div class="bg-red-50 rounded-xl p-6 border border-red-200">
              <div class="text-center">
                <XCircle :size="48" class="mx-auto mb-3 text-red-600" />
                <div class="text-lg font-bold text-red-900 mb-2">分析失败</div>
                <div class="text-sm text-red-700">
                  文件格式不支持或内容无法解析，请联系用户重新上传
                </div>
              </div>
            </div>
          </div>

          <!-- 操作按钮 -->
          <div class="flex gap-3">
            <button
              @click="changeStatus(selectedProject)"
              class="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center justify-center gap-2"
            >
              <RefreshCw :size="18" />
              更改状态
            </button>
            <button
              @click="downloadProject(selectedProject)"
              class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
            >
              <Download :size="18" />
              下载报告
            </button>
            <button
              @click="deleteProject(selectedProject.id)"
              class="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center justify-center gap-2"
            >
              <Trash2 :size="18" />
              删除项目
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 统计分析模态框 -->
    <div v-if="showStatsModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div class="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center">
          <h2 class="text-xl font-bold text-slate-900">项目统计分析</h2>
          <button @click="showStatsModal = false" class="text-slate-400 hover:text-slate-600">
            <X :size="24" />
          </button>
        </div>

        <div class="p-6 space-y-6">
          <!-- 核心指标 -->
          <div class="grid grid-cols-3 gap-4">
            <div class="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
              <div class="text-sm opacity-90 mb-2">完成率</div>
              <div class="text-3xl font-black">{{ completionRate }}%</div>
              <div class="text-xs opacity-75 mt-1">已完成/总项目</div>
            </div>
            <div class="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
              <div class="text-sm opacity-90 mb-2">平均处理时长</div>
              <div class="text-3xl font-black">{{ avgProcessTime }}</div>
              <div class="text-xs opacity-75 mt-1">小时</div>
            </div>
            <div class="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
              <div class="text-sm opacity-90 mb-2">失败率</div>
              <div class="text-3xl font-black">{{ failureRate }}%</div>
              <div class="text-xs opacity-75 mt-1">失败/总项目</div>
            </div>
          </div>

          <!-- 状态分布 -->
          <div class="bg-slate-50 rounded-xl p-6">
            <h3 class="font-bold text-slate-900 mb-4">项目状态分布</h3>
            <div class="space-y-3">
              <div class="flex items-center gap-4">
                <div class="w-24 text-sm text-slate-700 font-medium">已完成</div>
                <div class="flex-1 h-8 bg-white rounded-lg overflow-hidden">
                  <div 
                    class="h-full bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-end pr-3 text-white text-sm font-bold"
                    :style="{ width: `${(completedCount / mockProjects.length * 100)}%` }"
                  >
                    {{ completedCount }}
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-4">
                <div class="w-24 text-sm text-slate-700 font-medium">处理中</div>
                <div class="flex-1 h-8 bg-white rounded-lg overflow-hidden">
                  <div 
                    class="h-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-end pr-3 text-white text-sm font-bold"
                    :style="{ width: `${(processingCount / mockProjects.length * 100)}%` }"
                  >
                    {{ processingCount }}
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-4">
                <div class="w-24 text-sm text-slate-700 font-medium">失败</div>
                <div class="flex-1 h-8 bg-white rounded-lg overflow-hidden">
                  <div 
                    class="h-full bg-gradient-to-r from-red-500 to-red-600 flex items-center justify-end pr-3 text-white text-sm font-bold"
                    :style="{ width: `${(failedCount / mockProjects.length * 100)}%` }"
                  >
                    {{ failedCount }}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 用户活跃度 -->
          <div class="bg-slate-50 rounded-xl p-6">
            <h3 class="font-bold text-slate-900 mb-4">用户活跃度（Top 5）</h3>
            <div class="space-y-3">
              <div v-for="(userStat, index) in topUsers" :key="userStat.userId" class="flex items-center gap-4">
                <div class="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
                  {{ index + 1 }}
                </div>
                <div class="flex-1">
                  <div class="text-sm font-bold text-slate-900">{{ userStat.userName }}</div>
                  <div class="text-xs text-slate-500">{{ userStat.userEmail }}</div>
                </div>
                <div class="text-right">
                  <div class="text-lg font-black text-purple-600">{{ userStat.count }}</div>
                  <div class="text-xs text-slate-500">个项目</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Toast 通知 -->
    <div
      v-if="showToast"
      class="fixed bottom-4 right-4 bg-slate-900 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center gap-2"
    >
      <CheckCircle :size="20" class="text-green-400" />
      {{ toastMessage }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { 
  Eye, CheckCircle, Loader, XCircle, Download, Trash2, X, 
  Search, FileText, User, FolderKanban, TrendingUp, BarChart3,
  RefreshCw, CheckSquare
} from 'lucide-vue-next';

// 模拟项目数据
const mockProjects = ref([
  {
    id: 'proj_001',
    userId: '1',
    userName: '王经理',
    userEmail: 'wang@company.com',
    projectName: '某市政道路建设项目',
    fileName: '招标文件_20260208.pdf',
    fileSize: 5242880,
    status: 'completed' as const,
    createdAt: '2026-02-08T10:30:00',
    completedAt: '2026-02-08T10:35:00'
  },
  {
    id: 'proj_002',
    userId: '2',
    userName: '张总监',
    userEmail: 'zhang@example.com',
    projectName: '办公楼装修工程',
    fileName: '招标公告.docx',
    fileSize: 2097152,
    status: 'processing' as const,
    createdAt: '2026-02-08T11:20:00'
  },
  {
    id: 'proj_003',
    userId: '1',
    userName: '王经理',
    userEmail: 'wang@company.com',
    projectName: '设备采购项目',
    fileName: '采购文件.pdf',
    fileSize: 3145728,
    status: 'failed' as const,
    createdAt: '2026-02-07T15:10:00'
  },
  {
    id: 'proj_004',
    userId: '4',
    userName: '赵主管',
    userEmail: 'zhao@corp.com',
    projectName: '大楼弱电系统工程',
    fileName: '技术标书.pdf',
    fileSize: 8388608,
    status: 'completed' as const,
    createdAt: '2026-02-07T09:00:00',
    completedAt: '2026-02-07T09:15:00'
  },
  {
    id: 'proj_005',
    userId: '2',
    userName: '张总监',
    userEmail: 'zhang@example.com',
    projectName: '园林绿化项目',
    fileName: '投标文件.pdf',
    fileSize: 4194304,
    status: 'completed' as const,
    createdAt: '2026-02-06T14:30:00',
    completedAt: '2026-02-06T14:45:00'
  }
]);

// 搜索和筛选
const searchQuery = ref('');
const filterStatus = ref<'all' | 'processing' | 'completed' | 'failed'>('all');

// 批量操作
const selectedProjects = ref<string[]>([]);
const showBatchActions = ref(false);

// 分页
const currentPage = ref(1);
const pageSize = ref(10);

// 模态框
const showDetailModal = ref(false);
const showStatsModal = ref(false);
const selectedProject = ref<any>(null);

// Toast
const showToast = ref(false);
const toastMessage = ref('');

// 计算属性
const filteredProjects = computed(() => {
  let filtered = mockProjects.value;
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    filtered = filtered.filter(p => 
      p.projectName.toLowerCase().includes(query) ||
      p.userName.toLowerCase().includes(query) ||
      p.userEmail.toLowerCase().includes(query)
    );
  }
  
  if (filterStatus.value !== 'all') {
    filtered = filtered.filter(p => p.status === filterStatus.value);
  }
  
  return filtered;
});

const totalPages = computed(() => 
  Math.ceil(filteredProjects.value.length / pageSize.value)
);

const paginatedProjects = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return filteredProjects.value.slice(start, end);
});

const visiblePages = computed(() => {
  const pages = [];
  const start = Math.max(1, currentPage.value - 2);
  const end = Math.min(totalPages.value, currentPage.value + 2);
  
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  
  return pages;
});

const allSelected = computed(() => 
  paginatedProjects.value.length > 0 && 
  paginatedProjects.value.every(p => selectedProjects.value.includes(p.id))
);

const processingCount = computed(() => 
  mockProjects.value.filter(p => p.status === 'processing').length
);

const completedCount = computed(() => 
  mockProjects.value.filter(p => p.status === 'completed').length
);

const failedCount = computed(() => 
  mockProjects.value.filter(p => p.status === 'failed').length
);

const todayProjects = computed(() => {
  const today = new Date().toDateString();
  return mockProjects.value.filter(p => new Date(p.createdAt).toDateString() === today).length;
});

const completionRate = computed(() => {
  if (mockProjects.value.length === 0) return 0;
  return Math.round((completedCount.value / mockProjects.value.length) * 100);
});

const failureRate = computed(() => {
  if (mockProjects.value.length === 0) return 0;
  return Math.round((failedCount.value / mockProjects.value.length) * 100);
});

const avgProcessTime = computed(() => {
  const completedProjects = mockProjects.value.filter(p => p.status === 'completed' && p.completedAt);
  if (completedProjects.length === 0) return '0';
  
  const totalMinutes = completedProjects.reduce((sum, p) => {
    const start = new Date(p.createdAt).getTime();
    const end = new Date(p.completedAt!).getTime();
    return sum + (end - start) / 1000 / 60;
  }, 0);
  
  return (totalMinutes / completedProjects.length / 60).toFixed(1);
});

const topUsers = computed(() => {
  const userMap = new Map<string, { userId: string; userName: string; userEmail: string; count: number }>();
  
  mockProjects.value.forEach(p => {
    if (userMap.has(p.userId)) {
      userMap.get(p.userId)!.count++;
    } else {
      userMap.set(p.userId, {
        userId: p.userId,
        userName: p.userName,
        userEmail: p.userEmail,
        count: 1
      });
    }
  });
  
  return Array.from(userMap.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
});

// 方法
const getStatusLabel = (status: string): string => {
  const labels: Record<string, string> = {
    processing: '处理中',
    completed: '已完成',
    failed: '失败'
  };
  return labels[status] || status;
};

const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
};

const formatDateTime = (dateStr: string): string => {
  return new Date(dateStr).toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const getProcessTime = (project: any): string => {
  if (project.status === 'completed' && project.completedAt) {
    const start = new Date(project.createdAt).getTime();
    const end = new Date(project.completedAt).getTime();
    const minutes = Math.round((end - start) / 1000 / 60);
    return `${minutes} 分钟`;
  }
  if (project.status === 'processing') {
    const start = new Date(project.createdAt).getTime();
    const now = Date.now();
    const minutes = Math.round((now - start) / 1000 / 60);
    return `${minutes} 分钟`;
  }
  return '-';
};

const getFileType = (fileName: string): string => {
  const ext = fileName.split('.').pop()?.toUpperCase();
  return ext || '未知';
};

const isSelected = (projectId: string) => {
  return selectedProjects.value.includes(projectId);
};

const toggleSelect = (projectId: string) => {
  const index = selectedProjects.value.indexOf(projectId);
  if (index > -1) {
    selectedProjects.value.splice(index, 1);
  } else {
    selectedProjects.value.push(projectId);
  }
};

const toggleSelectAll = () => {
  if (allSelected.value) {
    selectedProjects.value = selectedProjects.value.filter(
      id => !paginatedProjects.value.some(p => p.id === id)
    );
  } else {
    const currentPageIds = paginatedProjects.value.map(p => p.id);
    selectedProjects.value = [...new Set([...selectedProjects.value, ...currentPageIds])];
  }
};

const clearSelection = () => {
  selectedProjects.value = [];
  showBatchActions.value = false;
};

const viewProjectDetail = (project: any) => {
  selectedProject.value = project;
  showDetailModal.value = true;
};

const changeStatus = (project: any) => {
  const statusOptions = ['processing', 'completed', 'failed'];
  const currentIndex = statusOptions.indexOf(project.status);
  const nextIndex = (currentIndex + 1) % statusOptions.length;
  
  project.status = statusOptions[nextIndex];
  
  if (project.status === 'completed' && !project.completedAt) {
    project.completedAt = new Date().toISOString();
  }
  
  toast(`项目状态已更改为：${getStatusLabel(project.status)}`);
};

const deleteProject = (projectId: string) => {
  if (confirm('确定要删除该项目吗？')) {
    const index = mockProjects.value.findIndex(p => p.id === projectId);
    if (index > -1) {
      mockProjects.value.splice(index, 1);
      toast('项目已删除');
      showDetailModal.value = false;
    }
  }
};

const batchDelete = () => {
  if (confirm(`确定要删除选中的 ${selectedProjects.value.length} 个项目吗？`)) {
    mockProjects.value = mockProjects.value.filter(p => !selectedProjects.value.includes(p.id));
    toast(`已删除 ${selectedProjects.value.length} 个项目`);
    clearSelection();
  }
};

const downloadProject = (project: any) => {
  toast('报告下载功能开发中...');
};

const exportProjects = () => {
  const csv = generateCSV(filteredProjects.value);
  downloadCSV(csv, '项目数据导出.csv');
  toast('项目数据已导出');
};

const batchExport = () => {
  const selectedData = mockProjects.value.filter(p => selectedProjects.value.includes(p.id));
  const csv = generateCSV(selectedData);
  downloadCSV(csv, '选中项目数据.csv');
  toast(`已导出 ${selectedProjects.value.length} 个项目数据`);
};

const generateCSV = (projectsList: any[]) => {
  const headers = ['项目ID', '项目名称', '用户姓名', '用户邮箱', '文件名', '文件大小', '状态', '创建时间', '完成时间'];
  const rows = projectsList.map(p => [
    p.id,
    p.projectName,
    p.userName,
    p.userEmail,
    p.fileName,
    formatFileSize(p.fileSize),
    getStatusLabel(p.status),
    formatDateTime(p.createdAt),
    p.completedAt ? formatDateTime(p.completedAt) : '-'
  ]);
  
  return [headers, ...rows].map(row => row.join(',')).join('\n');
};

const downloadCSV = (csv: string, filename: string) => {
  const BOM = '\uFEFF';
  const blob = new Blob([BOM + csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
};

const toast = (message: string) => {
  toastMessage.value = message;
  showToast.value = true;
  setTimeout(() => {
    showToast.value = false;
  }, 3000);
};
</script>
