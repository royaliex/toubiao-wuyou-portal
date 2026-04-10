<template>
  <div class="space-y-6">
    <!-- 标题和操作栏 -->
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-black text-slate-900">咨询表单管理</h2>
        <p class="text-sm text-slate-500 mt-1">查看和处理来自门户的所有咨询 • 共 {{ consultForms.length }} 条记录</p>
      </div>
      <div class="flex items-center gap-3">
        <button
          @click="exportToExcel"
          class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all font-bold flex items-center gap-2"
        >
          <Download :size="16" />
          导出Excel
        </button>
        <button
          @click="refreshData"
          class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-bold flex items-center gap-2"
        >
          <RefreshCw :size="16" :class="{ 'animate-spin': refreshing }" />
          刷新
        </button>
      </div>
    </div>

    <!-- 高级筛选栏 -->
    <div class="bg-white rounded-2xl p-4 border border-slate-200">
      <div class="flex items-center gap-3 flex-wrap">
        <div class="flex items-center gap-2">
          <Search :size="18" class="text-slate-400" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="搜索企业名称、联系人、电话..."
            class="px-4 py-2 border border-slate-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none w-80"
          />
        </div>
        
        <select 
          v-model="filterStatus" 
          class="px-4 py-2 border border-slate-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
        >
          <option value="all">全部状态</option>
          <option value="pending">待处理</option>
          <option value="overdue">已超时</option>
          <option value="processed">已处理</option>
        </select>
        
        <select 
          v-model="filterSource" 
          class="px-4 py-2 border border-slate-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
        >
          <option value="all">全部来源</option>
          <option value="home">首页</option>
          <option value="pricing">价格方案</option>
          <option value="private_deployment">私有化部署</option>
          <option value="partner">招商合作</option>
        </select>

        <select 
          v-model="filterUserType" 
          class="px-4 py-2 border border-slate-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
        >
          <option value="all">全部类型</option>
          <option value="logged">登录用户</option>
          <option value="guest">游客</option>
        </select>

        <input
          v-model="filterDateRange.start"
          type="date"
          class="px-4 py-2 border border-slate-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          placeholder="开始日期"
        />
        <span class="text-slate-400">至</span>
        <input
          v-model="filterDateRange.end"
          type="date"
          class="px-4 py-2 border border-slate-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          placeholder="结束日期"
        />

        <button
          v-if="hasActiveFilters"
          @click="clearFilters"
          class="px-3 py-2 text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all flex items-center gap-1"
        >
          <X :size="14" />
          清除筛选
        </button>
      </div>
    </div>

    <!-- 统计卡片 -->
    <div class="grid grid-cols-1 md:grid-cols-5 gap-4">
      <div class="bg-white rounded-xl p-4 border border-slate-200 hover:shadow-md transition-all cursor-pointer" @click="filterStatus = 'all'">
        <div class="flex items-center justify-between mb-2">
          <div class="text-sm text-slate-500">全部咨询</div>
          <FileText :size="20" class="text-slate-400" />
        </div>
        <div class="text-2xl font-black text-slate-900">{{ consultForms.length }}</div>
        <div class="text-xs text-slate-500 mt-1">总记录数</div>
      </div>
      
      <div class="bg-blue-50 rounded-xl p-4 border border-blue-200 hover:shadow-md transition-all cursor-pointer" @click="filterStatus = 'pending'">
        <div class="flex items-center justify-between mb-2">
          <div class="text-sm text-blue-600 font-bold">待处理</div>
          <Clock :size="20" class="text-blue-400" />
        </div>
        <div class="text-2xl font-black text-blue-600">{{ pendingForms.length }}</div>
        <div class="text-xs text-blue-600 mt-1">需要尽快处理</div>
      </div>
      
      <div class="bg-red-50 rounded-xl p-4 border border-red-200 hover:shadow-md transition-all cursor-pointer" @click="filterStatus = 'overdue'">
        <div class="flex items-center justify-between mb-2">
          <div class="text-sm text-red-600 font-bold">已超时</div>
          <AlertCircle :size="20" class="text-red-400 animate-pulse" />
        </div>
        <div class="text-2xl font-black text-red-600">{{ overdueForms.length }}</div>
        <div class="text-xs text-red-600 mt-1">超过4小时</div>
      </div>
      
      <div class="bg-green-50 rounded-xl p-4 border border-green-200 hover:shadow-md transition-all cursor-pointer" @click="filterStatus = 'processed'">
        <div class="flex items-center justify-between mb-2">
          <div class="text-sm text-green-600 font-bold">已处理</div>
          <CheckCircle2 :size="20" class="text-green-400" />
        </div>
        <div class="text-2xl font-black text-green-600">{{ processedForms.length }}</div>
        <div class="text-xs text-green-600 mt-1">处理完成</div>
      </div>

      <div class="bg-purple-50 rounded-xl p-4 border border-purple-200 hover:shadow-md transition-all">
        <div class="flex items-center justify-between mb-2">
          <div class="text-sm text-purple-600 font-bold">今日新增</div>
          <TrendingUp :size="20" class="text-purple-400" />
        </div>
        <div class="text-2xl font-black text-purple-600">{{ todayForms.length }}</div>
        <div class="text-xs text-purple-600 mt-1">24小时内</div>
      </div>
    </div>

    <!-- 批量操作栏 -->
    <div v-if="selectedIds.length > 0" class="bg-blue-50 rounded-xl p-4 border border-blue-200 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <span class="text-sm font-bold text-blue-900">已选择 {{ selectedIds.length }} 条记录</span>
        <button
          @click="selectAll"
          class="text-sm text-blue-600 hover:text-blue-700 font-bold"
        >
          全选
        </button>
        <button
          @click="clearSelection"
          class="text-sm text-blue-600 hover:text-blue-700 font-bold"
        >
          清空
        </button>
      </div>
      <div class="flex items-center gap-2">
        <button
          @click="batchProcess"
          class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-bold flex items-center gap-2"
        >
          <Check :size="16" />
          批量标记处理
        </button>
        <button
          @click="batchDelete"
          class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all font-bold flex items-center gap-2"
        >
          <Trash2 :size="16" />
          批量删除
        </button>
        <button
          @click="batchExport"
          class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all font-bold flex items-center gap-2"
        >
          <Download :size="16" />
          导出选中
        </button>
      </div>
    </div>

    <!-- 表单列表 -->
    <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-slate-50 border-b border-slate-200">
            <tr>
              <th class="px-6 py-4 text-left">
                <input
                  type="checkbox"
                  :checked="isAllSelected"
                  @change="toggleSelectAll"
                  class="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
              </th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">
                <button @click="sortBy('submittedAt')" class="flex items-center gap-1 hover:text-blue-600">
                  提交时间
                  <ArrowUpDown :size="14" />
                </button>
              </th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">提交信息</th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">联系方式</th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">
                <button @click="sortBy('source')" class="flex items-center gap-1 hover:text-blue-600">
                  来源
                  <ArrowUpDown :size="14" />
                </button>
              </th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">状态</th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">优先级</th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">操作</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr 
              v-for="form in paginatedForms" 
              :key="form.id"
              class="hover:bg-slate-50 transition-colors"
              :class="{ 
                'bg-red-50/50': form.isOverdue && !form.isProcessed,
                'bg-blue-50/30': selectedIds.includes(form.id)
              }"
            >
              <td class="px-6 py-4">
                <input
                  type="checkbox"
                  :checked="selectedIds.includes(form.id)"
                  @change="toggleSelect(form.id)"
                  class="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
              </td>
              <td class="px-6 py-4">
                <div class="space-y-1">
                  <div class="text-sm font-bold text-slate-900">{{ formatDateTime(form.submittedAt) }}</div>
                  <div class="text-xs text-slate-500">{{ getTimeAgo(form.submittedAt) }}</div>
                  <div v-if="form.isOverdue && !form.isProcessed" class="text-xs text-red-600 font-bold flex items-center gap-1">
                    <AlertCircle :size="12" />
                    超时 {{ getOverdueHours(form.submittedAt) }} 小时
                  </div>
                </div>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-start gap-3">
                  <div class="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">
                    {{ form.company.charAt(0) }}
                  </div>
                  <div class="min-w-0">
                    <div class="font-bold text-slate-900 truncate">{{ form.company }}</div>
                    <div class="text-sm text-slate-500">{{ form.name }}</div>
                    <div v-if="form.userEmail" class="text-xs text-blue-600 flex items-center gap-1 mt-1">
                      <User :size="12" />
                      已登录用户
                    </div>
                    <div v-else class="text-xs text-slate-400 flex items-center gap-1 mt-1">
                      <UserX :size="12" />
                      游客
                    </div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4">
                <div class="space-y-1">
                  <div class="text-sm text-slate-900 font-mono flex items-center gap-2">
                    <Phone :size="14" class="text-slate-400" />
                    {{ form.phone }}
                    <button
                      @click="copyToClipboard(form.phone)"
                      class="p-1 hover:bg-slate-100 rounded transition-all"
                      title="复制电话"
                    >
                      <Copy :size="12" class="text-slate-400" />
                    </button>
                  </div>
                  <div v-if="form.email" class="text-xs text-slate-500 flex items-center gap-2">
                    <Mail :size="14" class="text-slate-400" />
                    {{ form.email }}
                  </div>
                  <div v-else-if="form.userEmail" class="text-xs text-slate-500 flex items-center gap-2">
                    <Mail :size="14" class="text-slate-400" />
                    {{ form.userEmail }}
                  </div>
                  <div class="text-xs text-slate-400 font-mono flex items-center gap-2">
                    <Globe :size="14" class="text-slate-400" />
                    {{ form.ip }}
                  </div>
                  <div v-if="form.message" class="text-xs text-slate-600 bg-amber-50 border border-amber-100 px-2 py-1 rounded mt-1 max-w-xs truncate" :title="form.message">
                    <MessageCircle :size="10" class="inline text-amber-500 mr-1" />{{ form.message }}
                  </div>
                </div>
              </td>
              <td class="px-6 py-4">
                <span 
                  class="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold"
                  :class="{
                    'bg-blue-100 text-blue-700': form.source === 'home',
                    'bg-purple-100 text-purple-700': form.source === 'pricing',
                    'bg-cyan-100 text-cyan-700': form.source === 'private_deployment',
                    'bg-amber-100 text-amber-700': form.source === 'partner'
                  }"
                >
                  {{ form.sourceLabel }}
                </span>
                <span v-if="form.source === 'partner' && form.cooperationType" class="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold bg-orange-50 text-orange-600 mt-1">
                  {{ form.cooperationType }}
                </span>
              </td>
              <td class="px-6 py-4">
                <div v-if="form.isProcessed" class="space-y-1">
                  <span class="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                    <Check :size="12" />
                    已处理
                  </span>
                  <div class="text-xs text-slate-500">{{ formatDateTime(form.processedAt!) }}</div>
                  <div class="text-xs text-slate-600">{{ form.processedBy }}</div>
                  <div v-if="form.note" class="text-xs text-slate-600 bg-slate-50 px-2 py-1 rounded mt-1">
                    {{ form.note }}
                  </div>
                </div>
                <span v-else class="inline-flex items-center gap-1 px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-bold">
                  <Clock :size="12" />
                  待处理
                </span>
              </td>
              <td class="px-6 py-4">
                <span 
                  class="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold"
                  :class="{
                    'bg-red-100 text-red-700': getPriority(form) === 'high',
                    'bg-orange-100 text-orange-700': getPriority(form) === 'medium',
                    'bg-slate-100 text-slate-700': getPriority(form) === 'low'
                  }"
                >
                  <Flag :size="12" />
                  {{ getPriorityLabel(form) }}
                </span>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-2">
                  <button
                    v-if="!form.isProcessed"
                    @click="handleProcess(form)"
                    class="px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all text-sm font-bold"
                  >
                    标记处理
                  </button>
                  <button
                    @click="handleViewDetail(form)"
                    class="p-1.5 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                    title="查看详情"
                  >
                    <Eye :size="18" />
                  </button>
                  <button
                    @click="handleAssign(form)"
                    class="p-1.5 text-slate-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-all"
                    title="分配客服"
                  >
                    <UserPlus :size="18" />
                  </button>
                  <button
                    @click="addToFollowUp(form)"
                    class="p-1.5 text-slate-600 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all"
                    title="添加跟进"
                  >
                    <MessageCircle :size="18" />
                  </button>
                  <button
                    @click="handleDelete(form.id)"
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

      <div v-if="filteredForms.length === 0" class="text-center py-12">
        <MessageSquare class="w-16 h-16 text-slate-300 mx-auto mb-4" />
        <p class="text-slate-500">暂无符合条件的咨询表单</p>
      </div>

      <!-- 分页 -->
      <div v-if="totalPages > 1" class="px-6 py-4 border-t border-slate-200 flex items-center justify-between">
        <div class="text-sm text-slate-600">
          显示 {{ (currentPage - 1) * pageSize + 1 }} - {{ Math.min(currentPage * pageSize, filteredForms.length) }} 条，共 {{ filteredForms.length }} 条记录
        </div>
        <div class="flex items-center gap-2">
          <button
            @click="currentPage--"
            :disabled="currentPage === 1"
            class="px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeft :size="16" />
          </button>
          <button
            v-for="page in visiblePages"
            :key="page"
            @click="currentPage = page"
            class="px-3 py-1.5 border rounded-lg transition-all"
            :class="page === currentPage ? 'bg-blue-600 text-white border-blue-600' : 'border-slate-200 hover:bg-slate-50'"
          >
            {{ page }}
          </button>
          <button
            @click="currentPage++"
            :disabled="currentPage === totalPages"
            class="px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <ChevronRight :size="16" />
          </button>
        </div>
      </div>
    </div>

    <!-- 处理弹窗 -->
    <div v-if="showProcessModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" @click.self="showProcessModal = false">
      <div class="bg-white rounded-2xl w-full max-w-md shadow-2xl animate-scale-in">
        <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 class="text-lg font-black text-slate-900">处理咨询</h3>
          <button @click="showProcessModal = false" class="p-1 text-slate-400 hover:text-slate-600 transition-colors">
            <X :size="20" />
          </button>
        </div>
        <div class="p-6 space-y-4">
          <div>
            <label class="block text-sm font-bold text-slate-700 mb-2">处理方式</label>
            <select v-model="processMethod" class="w-full px-4 py-3 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none">
              <option value="call">电话联系</option>
              <option value="email">邮件联系</option>
              <option value="wechat">微信联系</option>
              <option value="visit">上门拜访</option>
              <option value="other">其他方式</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-bold text-slate-700 mb-2">处理结果</label>
            <select v-model="processResult" class="w-full px-4 py-3 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none">
              <option value="interested">客户感兴趣</option>
              <option value="need_followup">需要跟进</option>
              <option value="not_interested">暂无需求</option>
              <option value="completed">已成交</option>
              <option value="invalid">无效信息</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-bold text-slate-700 mb-2">处理备注</label>
            <textarea
              v-model="processNote"
              rows="4"
              class="w-full px-4 py-3 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none resize-none"
              placeholder="请输入详细的处理说明..."
            ></textarea>
          </div>
          <div>
            <label class="block text-sm font-bold text-slate-700 mb-2">下次跟进时间</label>
            <input
              v-model="nextFollowUp"
              type="datetime-local"
              class="w-full px-4 py-3 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
            />
          </div>
        </div>
        <div class="px-6 py-4 border-t border-slate-100 flex items-center justify-end gap-3">
          <button
            @click="showProcessModal = false"
            class="px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-all font-bold"
          >
            取消
          </button>
          <button
            @click="confirmProcess"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-bold"
          >
            确认处理
          </button>
        </div>
      </div>
    </div>

    <!-- 分配客服弹窗 -->
    <div v-if="showAssignModal && selectedForm" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" @click.self="showAssignModal = false">
      <div class="bg-white rounded-2xl w-full max-w-2xl shadow-2xl animate-scale-in">
        <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 class="text-lg font-black text-slate-900">分配客服</h3>
            <p class="text-sm text-slate-500 mt-1">选择客服人员处理此咨询，系统将通过企业微信通知</p>
          </div>
          <button @click="showAssignModal = false" class="p-1 text-slate-400 hover:text-slate-600 transition-colors">
            <X :size="20" />
          </button>
        </div>

        <div class="px-6 py-4 space-y-4">
          <!-- 客户信息摘要 -->
          <div class="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div class="flex items-start gap-3">
              <Building2 :size="20" class="text-blue-600 mt-0.5" />
              <div class="flex-1">
                <div class="font-bold text-slate-900">{{ selectedForm.company }}</div>
                <div class="text-sm text-slate-600 mt-1">
                  {{ selectedForm.name }} · {{ selectedForm.phone }}
                </div>
                <div class="flex items-center gap-2 mt-2">
                  <span class="text-xs px-2 py-1 rounded-full" :class="{
                    'bg-blue-100 text-blue-700': selectedForm.source === 'home',
                    'bg-green-100 text-green-700': selectedForm.source === 'pricing',
                    'bg-purple-100 text-purple-700': selectedForm.source === 'private_deployment',
                    'bg-amber-100 text-amber-700': selectedForm.source === 'partner'
                  }">
                    {{ selectedForm.sourceLabel }}
                  </span>
                  <span v-if="selectedForm.cooperationType" class="text-xs px-2 py-1 bg-orange-50 text-orange-600 rounded-full">
                    {{ selectedForm.cooperationType }}
                  </span>
                  <span v-if="selectedForm.isOverdue" class="text-xs px-2 py-1 bg-red-100 text-red-700 rounded-full">
                    🔴 超时未处理
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- 智能推荐 -->
          <div v-if="getRecommendedService(selectedForm)" class="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-4">
            <div class="flex items-start gap-3">
              <Flag :size="20" class="text-purple-600 mt-0.5" />
              <div class="flex-1">
                <div class="font-bold text-slate-900 mb-1">💡 智能推荐</div>
                <div class="text-sm text-slate-600">
                  根据客户特征和客服工作负载，推荐分配给 
                  <span class="font-bold text-purple-700">{{ getRecommendedService(selectedForm)!.name }}</span>
                  （{{ getRecommendedService(selectedForm)!.department }}，当前 {{ getRecommendedService(selectedForm)!.workload }} 个待处理）
                </div>
              </div>
            </div>
          </div>

          <!-- 客服选择 -->
          <div>
            <label class="block text-sm font-bold text-slate-700 mb-3">选择客服人员</label>
            <div class="grid grid-cols-1 gap-3 max-h-60 overflow-y-auto">
              <div
                v-for="cs in customerServices"
                :key="cs.id"
                @click="selectedCustomerId = cs.id"
                class="flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition-all"
                :class="{
                  'border-blue-500 bg-blue-50': selectedCustomerId === cs.id,
                  'border-slate-200 hover:border-slate-300 hover:bg-slate-50': selectedCustomerId !== cs.id,
                  'opacity-60': cs.status === 'offline'
                }"
              >
                <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {{ cs.name.charAt(0) }}
                </div>
                <div class="flex-1">
                  <div class="flex items-center gap-2">
                    <span class="font-bold text-slate-900">{{ cs.name }}</span>
                    <span class="text-xs px-2 py-0.5 rounded-full" :class="{
                      'bg-green-100 text-green-700': cs.status === 'online',
                      'bg-orange-100 text-orange-700': cs.status === 'busy',
                      'bg-slate-100 text-slate-500': cs.status === 'offline'
                    }">
                      {{ cs.status === 'online' ? '在线' : cs.status === 'busy' ? '忙碌' : '离线' }}
                    </span>
                  </div>
                  <div class="text-sm text-slate-600 mt-1">
                    {{ cs.department }} · 当前 {{ cs.workload }} 个待处理
                  </div>
                  <div class="text-xs text-slate-500 mt-1">
                    企业微信: {{ cs.wechatId }}
                  </div>
                </div>
                <div v-if="selectedCustomerId === cs.id" class="text-blue-600">
                  <CheckCircle2 :size="24" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
          <button
            @click="autoAssign"
            :disabled="assignLoading"
            class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all font-bold disabled:opacity-50 flex items-center gap-2"
          >
            <Flag :size="16" />
            {{ assignLoading ? '分配中...' : '智能分配' }}
          </button>
          <div class="flex items-center gap-3">
            <button
              @click="showAssignModal = false"
              :disabled="assignLoading"
              class="px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-all font-bold disabled:opacity-50"
            >
              取消
            </button>
            <button
              @click="confirmAssign"
              :disabled="!selectedCustomerId || assignLoading"
              class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-bold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ assignLoading ? '分配中...' : '确认分配' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 详情弹窗 (保持原样但增加更多信息展示) -->
    <div v-if="showDetailModal && selectedForm" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" @click.self="showDetailModal = false">
      <div class="bg-white rounded-2xl w-full max-w-3xl shadow-2xl max-h-[90vh] overflow-y-auto">
        <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white">
          <h3 class="text-lg font-black text-slate-900">咨询详情</h3>
          <button @click="showDetailModal = false" class="p-1 text-slate-400 hover:text-slate-600 transition-colors">
            <X :size="20" />
          </button>
        </div>
        <div class="p-6 space-y-6">
          <!-- 基本信息 -->
          <div class="bg-slate-50 rounded-xl p-4">
            <h4 class="font-black text-slate-900 mb-3 flex items-center gap-2">
              <Building2 :size="18" />
              基本信息
            </h4>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <div class="text-sm text-slate-500 mb-1">企业名称</div>
                <div class="font-bold text-slate-900">{{ selectedForm.company }}</div>
              </div>
              <div>
                <div class="text-sm text-slate-500 mb-1">联系人</div>
                <div class="font-bold text-slate-900">{{ selectedForm.name }}</div>
              </div>
              <div>
                <div class="text-sm text-slate-500 mb-1">联系电话</div>
                <div class="font-mono text-slate-900 flex items-center gap-2">
                  {{ selectedForm.phone }}
                  <button @click="copyToClipboard(selectedForm.phone)" class="p-1 hover:bg-slate-200 rounded">
                    <Copy :size="14" />
                  </button>
                </div>
              </div>
              <div>
                <div class="text-sm text-slate-500 mb-1">来源页面</div>
                <div class="font-bold text-slate-900 flex items-center gap-2">
                  {{ selectedForm.sourceLabel }}
                  <span v-if="selectedForm.source === 'partner'" class="text-xs px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full font-bold">招商</span>
                </div>
              </div>
              <div>
                <div class="text-sm text-slate-500 mb-1">提交时间</div>
                <div class="text-slate-900">{{ formatDateTime(selectedForm.submittedAt) }}</div>
              </div>
              <div>
                <div class="text-sm text-slate-500 mb-1">IP地址</div>
                <div class="font-mono text-slate-900">{{ selectedForm.ip }}</div>
              </div>
              <div v-if="selectedForm.email">
                <div class="text-sm text-slate-500 mb-1">电子邮箱</div>
                <div class="text-slate-900">{{ selectedForm.email }}</div>
              </div>
              <div v-if="selectedForm.cooperationType">
                <div class="text-sm text-slate-500 mb-1">合作模式</div>
                <div class="font-bold text-amber-700">{{ selectedForm.cooperationType }}</div>
              </div>
            </div>
          </div>

          <!-- 合作留言 -->
          <div v-if="selectedForm.message" class="bg-amber-50 rounded-xl p-4 border border-amber-200">
            <h4 class="font-black text-amber-900 mb-3 flex items-center gap-2">
              <MessageCircle :size="18" />
              合作留言
            </h4>
            <div class="text-sm text-amber-800 leading-relaxed bg-white rounded-lg p-3">
              {{ selectedForm.message }}
            </div>
          </div>

          <!-- 用户信息 -->
          <div v-if="selectedForm.userEmail" class="bg-blue-50 rounded-xl p-4 border border-blue-200">
            <h4 class="font-black text-blue-900 mb-3 flex items-center gap-2">
              <User :size="18" />
              登录用户信息
            </h4>
            <div class="space-y-2">
              <div class="text-sm text-blue-700">邮箱: {{ selectedForm.userEmail }}</div>
              <div class="text-sm text-blue-700">用户ID: {{ selectedForm.userId }}</div>
            </div>
          </div>

          <!-- 处理信息 -->
          <div v-if="selectedForm.isProcessed" class="bg-green-50 rounded-xl p-4 border border-green-200">
            <h4 class="font-black text-green-900 mb-3 flex items-center gap-2">
              <CheckCircle2 :size="18" />
              处理信息
            </h4>
            <div class="space-y-2 text-sm text-green-700">
              <div>处理人: {{ selectedForm.processedBy }}</div>
              <div>处理时间: {{ formatDateTime(selectedForm.processedAt!) }}</div>
              <div v-if="selectedForm.note" class="bg-white p-3 rounded-lg">备注: {{ selectedForm.note }}</div>
            </div>
          </div>

          <!-- 优先级和时效 -->
          <div class="grid grid-cols-2 gap-4">
            <div class="bg-slate-50 rounded-xl p-4">
              <div class="text-sm text-slate-500 mb-2">优先级</div>
              <div class="text-lg font-black" :class="{
                'text-red-600': getPriority(selectedForm) === 'high',
                'text-orange-600': getPriority(selectedForm) === 'medium',
                'text-slate-600': getPriority(selectedForm) === 'low'
              }">
                {{ getPriorityLabel(selectedForm) }}
              </div>
            </div>
            <div class="bg-slate-50 rounded-xl p-4">
              <div class="text-sm text-slate-500 mb-2">时效状态</div>
              <div class="text-lg font-black" :class="{
                'text-red-600': selectedForm.isOverdue && !selectedForm.isProcessed,
                'text-green-600': selectedForm.isProcessed,
                'text-orange-600': !selectedForm.isProcessed && !selectedForm.isOverdue
              }">
                {{ selectedForm.isProcessed ? '已处理' : selectedForm.isOverdue ? '已超时' : '正常' }}
              </div>
            </div>
          </div>
        </div>
        <div class="px-6 py-4 border-t border-slate-100 flex items-center justify-end gap-3 sticky bottom-0 bg-white">
          <button
            v-if="!selectedForm.isProcessed"
            @click="handleProcess(selectedForm); showDetailModal = false"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-bold"
          >
            标记处理
          </button>
          <button
            @click="showDetailModal = false"
            class="px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-all font-bold"
          >
            关闭
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { 
  MessageSquare, User, Clock, Check, AlertCircle, Eye, Trash2, X, Download, RefreshCw,
  Search, FileText, CheckCircle2, TrendingUp, Phone, Mail, Globe, Copy, UserX,
  Flag, UserPlus, MessageCircle, Building2, ChevronLeft, ChevronRight, ArrowUpDown
} from 'lucide-vue-next';
import { useConsultForm } from '../../composables/useConsultForm';
import { useToast } from '../../composables/useToast';
import { useCustomerService } from '../../composables/useCustomerService';
import type { ConsultForm, CustomerService } from '../../types/admin';

const { 
  consultForms, 
  pendingForms, 
  overdueForms, 
  processedForms,
  todayForms,
  processForm,
  deleteForm
} = useConsultForm();

const toast = useToast();

const {
  customerServices,
  assignCustomerService,
  autoAssignCustomerService,
  getRecommendedService
} = useCustomerService();

// 筛选和搜索
const searchQuery = ref('');
const filterStatus = ref<'all' | 'pending' | 'overdue' | 'processed'>('all');
const filterSource = ref<'all' | 'home' | 'pricing' | 'private_deployment' | 'partner'>('all');
const filterUserType = ref<'all' | 'logged' | 'guest'>('all');
const filterDateRange = ref({ start: '', end: '' });

// 批量操作
const selectedIds = ref<string[]>([]);

// 分页
const currentPage = ref(1);
const pageSize = ref(20);

// 排序
const sortField = ref<'submittedAt' | 'source'>('submittedAt');
const sortOrder = ref<'asc' | 'desc'>('desc');

// 弹窗
const showProcessModal = ref(false);
const showDetailModal = ref(false);
const showAssignModal = ref(false);
const selectedForm = ref<ConsultForm | null>(null);
const processNote = ref('');
const processMethod = ref('call');
const processResult = ref('interested');
const nextFollowUp = ref('');
const selectedCustomerId = ref('');
const assignLoading = ref(false);

// 其他状态
const refreshing = ref(false);

// 计算属性
const hasActiveFilters = computed(() => {
  return searchQuery.value !== '' || 
         filterStatus.value !== 'all' || 
         filterSource.value !== 'all' || 
         filterUserType.value !== 'all' ||
         filterDateRange.value.start !== '' || 
         filterDateRange.value.end !== '';
});

const filteredForms = computed(() => {
  let forms = consultForms.value;
  
  // 搜索
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    forms = forms.filter(f => 
      f.company.toLowerCase().includes(query) || 
      f.name.toLowerCase().includes(query) ||
      f.phone.includes(query)
    );
  }
  
  // 状态筛选
  if (filterStatus.value === 'pending') {
    forms = forms.filter(f => !f.isProcessed);
  } else if (filterStatus.value === 'overdue') {
    forms = forms.filter(f => !f.isProcessed && f.isOverdue);
  } else if (filterStatus.value === 'processed') {
    forms = forms.filter(f => f.isProcessed);
  }
  
  // 来源筛选
  if (filterSource.value !== 'all') {
    forms = forms.filter(f => f.source === filterSource.value);
  }

  // 用户类型筛选
  if (filterUserType.value === 'logged') {
    forms = forms.filter(f => f.userEmail);
  } else if (filterUserType.value === 'guest') {
    forms = forms.filter(f => !f.userEmail);
  }

  // 日期范围筛选
  if (filterDateRange.value.start) {
    forms = forms.filter(f => f.submittedAt >= filterDateRange.value.start);
  }
  if (filterDateRange.value.end) {
    forms = forms.filter(f => f.submittedAt <= filterDateRange.value.end + 'T23:59:59');
  }
  
  // 排序
  forms.sort((a, b) => {
    const aVal = a[sortField.value];
    const bVal = b[sortField.value];
    const comparison = aVal > bVal ? 1 : -1;
    return sortOrder.value === 'asc' ? comparison : -comparison;
  });
  
  return forms;
});

const totalPages = computed(() => Math.ceil(filteredForms.value.length / pageSize.value));

const paginatedForms = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  return filteredForms.value.slice(start, start + pageSize.value);
});

const visiblePages = computed(() => {
  const pages = [];
  const maxVisible = 5;
  let start = Math.max(1, currentPage.value - Math.floor(maxVisible / 2));
  let end = Math.min(totalPages.value, start + maxVisible - 1);
  
  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1);
  }
  
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  return pages;
});

const isAllSelected = computed(() => 
  paginatedForms.value.length > 0 && paginatedForms.value.every(f => selectedIds.value.includes(f.id))
);

// 方法
const formatDateTime = (dateStr: string): string => {
  return new Date(dateStr).toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const getTimeAgo = (dateStr: string): string => {
  const now = new Date();
  const date = new Date(dateStr);
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  
  if (days > 0) return `${days}天前`;
  if (hours > 0) return `${hours}小时前`;
  if (minutes > 0) return `${minutes}分钟前`;
  return '刚刚';
};

const getOverdueHours = (dateStr: string): number => {
  const now = new Date();
  const date = new Date(dateStr);
  const hours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
  return Math.max(0, hours - 4);
};

const getPriority = (form: ConsultForm): 'high' | 'medium' | 'low' => {
  if (form.isOverdue && !form.isProcessed) return 'high';
  if (form.userEmail && !form.isProcessed) return 'high';
  if (form.source === 'private_deployment' && !form.isProcessed) return 'high';
  if (!form.isProcessed) return 'medium';
  return 'low';
};

const getPriorityLabel = (form: ConsultForm): string => {
  const priority = getPriority(form);
  return priority === 'high' ? '高优先级' : priority === 'medium' ? '中优先级' : '低优先级';
};

const copyToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    toast.success('已复制到剪贴板');
  } catch (err) {
    toast.error('复制失败');
  }
};

const clearFilters = () => {
  searchQuery.value = '';
  filterStatus.value = 'all';
  filterSource.value = 'all';
  filterUserType.value = 'all';
  filterDateRange.value = { start: '', end: '' };
};

const sortBy = (field: 'submittedAt' | 'source') => {
  if (sortField.value === field) {
    sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc';
  } else {
    sortField.value = field;
    sortOrder.value = 'desc';
  }
};

const toggleSelect = (id: string) => {
  const index = selectedIds.value.indexOf(id);
  if (index > -1) {
    selectedIds.value.splice(index, 1);
  } else {
    selectedIds.value.push(id);
  }
};

const toggleSelectAll = () => {
  if (isAllSelected.value) {
    selectedIds.value = selectedIds.value.filter(id => !paginatedForms.value.find(f => f.id === id));
  } else {
    const newIds = paginatedForms.value.map(f => f.id).filter(id => !selectedIds.value.includes(id));
    selectedIds.value.push(...newIds);
  }
};

const selectAll = () => {
  selectedIds.value = filteredForms.value.map(f => f.id);
};

const clearSelection = () => {
  selectedIds.value = [];
};

const refreshData = () => {
  refreshing.value = true;
  setTimeout(() => {
    refreshing.value = false;
    toast.success('数据已刷新');
  }, 1000);
};

const handleProcess = (form: ConsultForm) => {
  selectedForm.value = form;
  processNote.value = '';
  processMethod.value = 'call';
  processResult.value = 'interested';
  nextFollowUp.value = '';
  showProcessModal.value = true;
};

const confirmProcess = () => {
  if (selectedForm.value) {
    const note = `${processMethod.value === 'call' ? '电话' : processMethod.value === 'email' ? '邮件' : '其他'}联系，${processResult.value === 'interested' ? '客户感兴趣' : processResult.value === 'need_followup' ? '需要跟进' : '暂无需求'}。${processNote.value}`;
    processForm(selectedForm.value.id, note);
    showProcessModal.value = false;
    selectedForm.value = null;
    toast.success('处理成功');
  }
};

const handleViewDetail = (form: ConsultForm) => {
  selectedForm.value = form;
  showDetailModal.value = true;
};

const handleDelete = (id: string) => {
  if (confirm('确定要删除这条咨询记录吗？')) {
    deleteForm(id);
    toast.success('删除成功');
  }
};

const handleAssign = (form: ConsultForm) => {
  selectedForm.value = form;
  // 获取推荐的客服
  const recommended = getRecommendedService(form);
  selectedCustomerId.value = recommended?.id || '';
  showAssignModal.value = true;
};

const confirmAssign = async () => {
  if (!selectedForm.value || !selectedCustomerId.value) {
    toast.error('请选择客服');
    return;
  }
  
  assignLoading.value = true;
  
  try {
    const result = await assignCustomerService(
      selectedForm.value,
      selectedCustomerId.value
    );
    
    if (result.success) {
      // 更新表单的分配信息
      const customer = customerServices.value.find(cs => cs.id === selectedCustomerId.value);
      if (customer && selectedForm.value) {
        selectedForm.value.assignedTo = customer.id;
        selectedForm.value.assignedToName = customer.name;
        selectedForm.value.assignedAt = new Date().toISOString();
      }
      
      showAssignModal.value = false;
      selectedForm.value = null;
      toast.success(result.message);
    } else {
      toast.error(result.message);
    }
  } catch (error) {
    toast.error('分配失败，请重试');
  } finally {
    assignLoading.value = false;
  }
};

const autoAssign = async () => {
  if (!selectedForm.value) return;
  
  assignLoading.value = true;
  
  try {
    const result = await autoAssignCustomerService(selectedForm.value);
    
    if (result.success && result.customerId) {
      // 更新表单的分配信息
      const customer = customerServices.value.find(cs => cs.id === result.customerId);
      if (customer && selectedForm.value) {
        selectedForm.value.assignedTo = customer.id;
        selectedForm.value.assignedToName = customer.name;
        selectedForm.value.assignedAt = new Date().toISOString();
      }
      
      showAssignModal.value = false;
      selectedForm.value = null;
      toast.success(result.message);
    } else {
      toast.error(result.message);
    }
  } catch (error) {
    toast.error('自动分配失败，请重试');
  } finally {
    assignLoading.value = false;
  }
};

const addToFollowUp = (form: ConsultForm) => {
  toast.info('添加跟进功能开发中...');
};

const batchProcess = () => {
  if (confirm(`确定要批量标记这 ${selectedIds.value.length} 条记录为已处理吗？`)) {
    selectedIds.value.forEach(id => processForm(id, '批量处理'));
    clearSelection();
    toast.success('批量处理成功');
  }
};

const batchDelete = () => {
  if (confirm(`确定要批量删除这 ${selectedIds.value.length} 条记录吗？此操作不可恢复！`)) {
    selectedIds.value.forEach(id => deleteForm(id));
    clearSelection();
    toast.success('批量删除成功');
  }
};

const batchExport = () => {
  toast.info('批量导出功能开发中...');
};

const exportToExcel = () => {
  toast.info('Excel导出功能开发中...');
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
</style>
