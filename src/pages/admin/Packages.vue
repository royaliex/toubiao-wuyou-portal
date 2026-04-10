<template>
  <div class="space-y-6">
    <!-- 页头 -->
    <div class="flex justify-between items-center">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">套餐管理</h1>
        <p class="text-sm text-gray-600 mt-1">管理系统套餐配置、活动设置</p>
      </div>
      <button
        @click="showAddModal = true"
        class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
      >
        <Plus :size="20" />
        新增套餐
      </button>
    </div>

    <!-- 统计卡片 -->
    <div class="grid grid-cols-1 md:grid-cols-5 gap-6">
      <div class="bg-white p-6 rounded-lg shadow-sm">
        <div class="flex items-center gap-4">
          <div class="p-3 bg-blue-50 rounded-lg">
            <Package :size="24" class="text-blue-600" />
          </div>
          <div>
            <p class="text-sm text-gray-600">全部套餐</p>
            <p class="text-2xl font-bold text-gray-900">{{ packageStats.total }}</p>
          </div>
        </div>
      </div>

      <div class="bg-white p-6 rounded-lg shadow-sm">
        <div class="flex items-center gap-4">
          <div class="p-3 bg-green-50 rounded-lg">
            <CheckCircle :size="24" class="text-green-600" />
          </div>
          <div>
            <p class="text-sm text-gray-600">已启用</p>
            <p class="text-2xl font-bold text-gray-900">{{ packageStats.enabled }}</p>
          </div>
        </div>
      </div>

      <div class="bg-white p-6 rounded-lg shadow-sm">
        <div class="flex items-center gap-4">
          <div class="p-3 bg-red-50 rounded-lg">
            <XCircle :size="24" class="text-red-600" />
          </div>
          <div>
            <p class="text-sm text-gray-600">已停用</p>
            <p class="text-2xl font-bold text-gray-900">{{ packageStats.disabled }}</p>
          </div>
        </div>
      </div>

      <div class="bg-white p-6 rounded-lg shadow-sm">
        <div class="flex items-center gap-4">
          <div class="p-3 bg-purple-50 rounded-lg">
            <Star :size="24" class="text-purple-600" />
          </div>
          <div>
            <p class="text-sm text-gray-600">标准版</p>
            <p class="text-2xl font-bold text-gray-900">{{ packageStats.standard }}</p>
          </div>
        </div>
      </div>

      <div class="bg-white p-6 rounded-lg shadow-sm">
        <div class="flex items-center gap-4">
          <div class="p-3 bg-orange-50 rounded-lg">
            <Gift :size="24" class="text-orange-600" />
          </div>
          <div>
            <p class="text-sm text-gray-600">活动版</p>
            <p class="text-2xl font-bold text-gray-900">{{ packageStats.activity }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 筛选和搜索 -->
    <div class="bg-white p-4 rounded-lg shadow-sm">
      <div class="flex flex-wrap gap-4">
        <div class="flex-1 min-w-[200px]">
          <input
            v-model="searchKeyword"
            type="text"
            placeholder="搜索套餐名称..."
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <select
          v-model="filterType"
          class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value="">全部类型</option>
          <option value="standard">标准版</option>
          <option value="activity">活动版</option>
        </select>
        
        <select
          v-model="filterStatus"
          class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value="">全部状态</option>
          <option value="enabled">已启用</option>
          <option value="disabled">已停用</option>
        </select>
      </div>
    </div>

    <!-- 套餐列表 -->
    <div class="bg-white rounded-lg shadow-sm overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              套餐信息
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              类型/分类
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              权益配置
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              价格
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              活动时间
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              状态
            </th>
            <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
              操作
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="pkg in filteredPackages" :key="pkg.id" class="hover:bg-gray-50">
            <td class="px-6 py-4">
              <div class="flex items-center gap-3">
                <div class="flex-shrink-0">
                  <div class="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                    <Package :size="20" class="text-white" />
                  </div>
                </div>
                <div>
                  <div class="flex items-center gap-2">
                    <p class="text-sm font-medium text-gray-900">{{ pkg.name }}</p>
                    <span
                      v-if="pkg.badge"
                      :class="getBadgeClass(pkg.badge)"
                      class="px-2 py-0.5 text-xs rounded"
                    >
                      {{ pkg.badge }}
                    </span>
                  </div>
                  <p class="text-xs text-gray-500 mt-1">{{ pkg.description }}</p>
                  <p class="text-xs text-gray-400 mt-1">序号: {{ pkg.displayOrder }}</p>
                </div>
              </div>
            </td>
            <td class="px-6 py-4">
              <div class="space-y-1">
                <span
                  :class="pkg.type === 'activity' ? 'bg-orange-100 text-orange-800' : 'bg-purple-100 text-purple-800'"
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                >
                  {{ pkg.type === 'activity' ? '活动版' : '标准版' }}
                </span>
                <p class="text-xs text-gray-600">{{ pkg.category }}</p>
              </div>
            </td>
            <td class="px-6 py-4">
              <div class="text-sm">
                <p class="text-gray-900 font-medium">{{ pkg.credits }} 次</p>
                <p class="text-gray-500 text-xs">有效期 {{ pkg.duration }} 天</p>
                <p v-if="pkg.purchaseLimit" class="text-orange-600 text-xs mt-1">
                  限购 {{ pkg.purchaseLimit }} 次
                </p>
                <!-- 新增：显示用户限制 -->
                <p v-if="pkg.userRegisterStartDate && pkg.userRegisterEndDate" class="text-indigo-600 text-xs mt-1">
                  📅 仅限特定注册时间用户
                </p>
                <!-- 新增：显示延迟发放 -->
                <p v-if="pkg.immediateDelivery === false && pkg.benefitDeliveryDate" class="text-pink-600 text-xs mt-1">
                  ⏰ {{ pkg.benefitDeliveryDate }} 发放
                </p>
              </div>
            </td>
            <td class="px-6 py-4">
              <div class="text-sm space-y-1">
                <p class="text-lg font-bold text-green-600">¥{{ pkg.salePrice.toLocaleString() }}</p>
                <p v-if="pkg.discountPrice && pkg.discountPrice !== pkg.salePrice" class="text-xs line-through text-gray-400">
                  ¥{{ pkg.originalPrice.toLocaleString() }}
                </p>
              </div>
            </td>
            <td class="px-6 py-4">
              <div v-if="pkg.type === 'activity'" class="text-xs text-gray-600">
                <p>{{ pkg.activityStartDate }}</p>
                <p>至</p>
                <p>{{ pkg.activityEndDate }}</p>
              </div>
              <div v-else class="text-xs text-gray-400">
                长期有效
              </div>
            </td>
            <td class="px-6 py-4">
              <span
                v-if="isPackageExpired(pkg)"
                class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800"
              >
                已过期（已自动下架）
              </span>
              <span
                v-else
                :class="pkg.isEnabled ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'"
                class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
              >
                {{ pkg.isEnabled ? '已启用' : '已停用' }}
              </span>
            </td>
            <td class="px-6 py-4 text-right text-sm space-x-2">
              <button
                @click="handleToggleStatus(pkg)"
                :class="pkg.isEnabled ? 'text-orange-600 hover:text-orange-900' : 'text-green-600 hover:text-green-900'"
                class="font-medium"
              >
                {{ pkg.isEnabled ? '停用' : '启用' }}
              </button>
              <button
                @click="handleEdit(pkg)"
                class="text-blue-600 hover:text-blue-900 font-medium"
              >
                编辑
              </button>
              <button
                @click="handleDelete(pkg)"
                class="text-red-600 hover:text-red-900 font-medium"
              >
                删除
              </button>
            </td>
          </tr>
        </tbody>
      </table>
      
      <div v-if="filteredPackages.length === 0" class="text-center py-12 text-gray-500">
        <Package :size="48" class="mx-auto mb-4 opacity-50" />
        <p>暂无套餐数据</p>
      </div>
    </div>

    <!-- 新增/编辑套餐模态框 -->
    <div v-if="showAddModal || showEditModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 class="text-xl font-bold text-gray-900">
            {{ showAddModal ? '新增套餐' : '编辑套餐' }}
          </h2>
          <button @click="closeModal" class="text-gray-400 hover:text-gray-600">
            <X :size="24" />
          </button>
        </div>

        <form @submit.prevent="handleSubmit" class="p-6 space-y-6">
          <!-- 基本信息 -->
          <div class="space-y-4">
            <h3 class="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Info :size="20" class="text-blue-600" />
              基本信息
            </h3>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  套餐名称 <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.name"
                  type="text"
                  required
                  placeholder="例如：企业年费会员"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  套餐类型 <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="formData.type"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="standard">标准版</option>
                  <option value="activity">活动版</option>
                </select>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  套餐分类 <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.category"
                  type="text"
                  required
                  placeholder="例如：单次/月度/年度"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  显示顺序 <span class="text-red-500">*</span>
                </label>
                <input
                  v-model.number="formData.displayOrder"
                  type="number"
                  required
                  min="1"
                  placeholder="数字越小越靠前"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                套餐描述
              </label>
              <textarea
                v-model="formData.description"
                rows="2"
                placeholder="简短描述套餐特点和适用场景"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                标签徽章
              </label>
              <input
                v-model="formData.badge"
                type="text"
                placeholder="例如：热销/推荐/限时/新人"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <!-- 权益配置 -->
          <div class="space-y-4">
            <h3 class="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Settings :size="20" class="text-purple-600" />
              权益配置
            </h3>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  权益次数 <span class="text-red-500">*</span>
                </label>
                <input
                  v-model.number="formData.credits"
                  type="number"
                  required
                  min="1"
                  placeholder="可使用次数"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  有效期（天） <span class="text-red-500">*</span>
                </label>
                <input
                  v-model.number="formData.duration"
                  type="number"
                  required
                  min="1"
                  placeholder="套餐有效天数"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  购买限制
                </label>
                <input
                  v-model.number="formData.purchaseLimit"
                  type="number"
                  min="1"
                  placeholder="留空表示不限制"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <p class="text-xs text-gray-500 mt-1">活动版建议限购1次</p>
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                权益列表（每行一个）
              </label>
              <textarea
                v-model="featuresText"
                rows="4"
                placeholder="例如：&#10;基础清标分析&#10;标书上传&#10;在线客服支持"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <!-- 价格设置 -->
          <div class="space-y-4">
            <h3 class="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <DollarSign :size="20" class="text-green-600" />
              价格设置
            </h3>

            <div class="grid grid-cols-3 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  原价（元） <span class="text-red-500">*</span>
                </label>
                <input
                  v-model.number="formData.originalPrice"
                  type="number"
                  required
                  min="0"
                  step="0.01"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  折扣价（元）
                </label>
                <input
                  v-model.number="formData.discountPrice"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="可选"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  销售价（元） <span class="text-red-500">*</span>
                </label>
                <input
                  v-model.number="formData.salePrice"
                  type="number"
                  required
                  min="0"
                  step="0.01"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          <!-- 活动时间（活动版必填） -->
          <div v-if="formData.type === 'activity'" class="space-y-4">
            <h3 class="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Calendar :size="20" class="text-orange-600" />
              活动时间
            </h3>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  活动开始日期 <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.activityStartDate"
                  type="date"
                  :required="formData.type === 'activity'"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  活动结束日期 <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.activityEndDate"
                  type="date"
                  :required="formData.type === 'activity'"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          <!-- ===== 新增：用户注册时间限制 ===== -->
          <div class="space-y-4 border-t pt-4">
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Calendar :size="20" class="text-indigo-600" />
                用户注册时间限制
              </h3>
              <label class="flex items-center gap-2">
                <input
                  v-model="enableUserRegisterLimit"
                  type="checkbox"
                  class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span class="text-sm text-gray-700">启用限制</span>
              </label>
            </div>

            <p class="text-sm text-gray-600">
              📌 启用后，仅限在指定时间区间注册的用户可以购买此套餐（适用于新用户专属活动）
            </p>

            <div v-if="enableUserRegisterLimit" class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  注册开始日期 <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.userRegisterStartDate"
                  type="date"
                  :required="enableUserRegisterLimit"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <p class="text-xs text-gray-500 mt-1">用户需在此日期或之后注册</p>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  注册结束日期 <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.userRegisterEndDate"
                  type="date"
                  :required="enableUserRegisterLimit"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <p class="text-xs text-gray-500 mt-1">用户需在此日期或之前注册</p>
              </div>
            </div>

            <div v-if="enableUserRegisterLimit" class="bg-amber-50 border border-amber-200 rounded-lg p-3">
              <p class="text-sm text-amber-800">
                ⚠️ 注意：不符合注册时间限制的用户将无法看到该套餐，也无法购买
              </p>
            </div>
          </div>

          <!-- ===== 新增：权益延迟发放 ===== -->
          <div class="space-y-4 border-t pt-4">
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Calendar :size="20" class="text-pink-600" />
                权益发放设置
              </h3>
              <label class="flex items-center gap-2">
                <input
                  v-model="enableDelayedDelivery"
                  type="checkbox"
                  class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span class="text-sm text-gray-700">延迟发放</span>
              </label>
            </div>

            <p class="text-sm text-gray-600">
              📌 默认购买后立即发放权益。启用延迟发放后，权益将在指定日期自动发放
            </p>

            <div v-if="enableDelayedDelivery" class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  权益发放日期 <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.benefitDeliveryDate"
                  type="date"
                  :required="enableDelayedDelivery"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <p class="text-xs text-gray-500 mt-1">用户在此日期后可以使用套餐权益</p>
              </div>

              <div class="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p class="text-sm text-blue-800">
                  💡 提示：用户购买后套餐状态为"待发放"，到达发放日期后系统自动激活，用户才可使用
                </p>
              </div>
            </div>
          </div>

          <!-- 启用状态 -->
          <div class="flex items-center">
            <input
              v-model="formData.isEnabled"
              type="checkbox"
              id="isEnabled"
              class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label for="isEnabled" class="ml-2 block text-sm text-gray-900">
              立即启用该套餐
            </label>
          </div>

          <!-- 按钮组 -->
          <div class="flex justify-end gap-3 pt-4 border-t">
            <button
              type="button"
              @click="closeModal"
              class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              取消
            </button>
            <button
              type="submit"
              :disabled="saving"
              class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {{ saving ? '保存中...' : (showAddModal ? '创建套餐' : '保存修改') }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Toast 通知 -->
    <div
      v-if="showToast"
      class="fixed bottom-4 right-4 bg-gray-900 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center gap-2"
    >
      <CheckCircle :size="20" class="text-green-400" />
      {{ toastMessage }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { 
  Plus, X, Package, CheckCircle, XCircle, Star, Gift, 
  Settings, DollarSign, Calendar, Info
} from 'lucide-vue-next';
import { usePackage } from '../../composables/usePackage';
import type { Package as PackageType } from '../../types/admin';

const { 
  packages, 
  packageStats,
  addPackage, 
  updatePackage, 
  deletePackage, 
  togglePackageStatus 
} = usePackage();

// 筛选和搜索
const searchKeyword = ref('');
const filterType = ref('');
const filterStatus = ref('');

// 模态框控制
const showAddModal = ref(false);
const showEditModal = ref(false);
const editingPackage = ref<PackageType | null>(null);
const saving = ref(false);

// ===== 新增：控制开关 =====
const enableUserRegisterLimit = ref(false); // 是否启用用户注册时间限制
const enableDelayedDelivery = ref(false); // 是否启用延迟发放

// 表单数据
const formData = ref({
  name: '',
  type: 'standard' as 'standard' | 'activity',
  category: '',
  credits: 1,
  duration: 30,
  originalPrice: 0,
  discountPrice: undefined as number | undefined,
  salePrice: 0,
  activityStartDate: '',
  activityEndDate: '',
  displayOrder: 1,
  isEnabled: true,
  purchaseLimit: undefined as number | undefined,
  description: '',
  badge: '',
  features: [] as string[],
  // ===== 新增字段 =====
  userRegisterStartDate: undefined as string | undefined,
  userRegisterEndDate: undefined as string | undefined,
  immediateDelivery: undefined as boolean | undefined,
  benefitDeliveryDate: undefined as string | undefined
});

const featuresText = ref('');

// Toast
const showToast = ref(false);
const toastMessage = ref('');

// 筛选后的套餐列表
const filteredPackages = computed(() => {
  return packages.value.filter(pkg => {
    // 搜索过滤
    if (searchKeyword.value) {
      const keyword = searchKeyword.value.toLowerCase();
      if (!pkg.name.toLowerCase().includes(keyword) && 
          !pkg.description.toLowerCase().includes(keyword)) {
        return false;
      }
    }
    
    // 类型过滤
    if (filterType.value && pkg.type !== filterType.value) {
      return false;
    }
    
    // 状态过滤
    if (filterStatus.value === 'enabled' && !pkg.isEnabled) {
      return false;
    }
    if (filterStatus.value === 'disabled' && pkg.isEnabled) {
      return false;
    }
    
    return true;
  });
});

// 是否有活动结束日期且已过期（用于显示“已过期”状态）
const isPackageExpired = (pkg: PackageType) => {
  const end = pkg.activityEndDate;
  if (!end) return false;
  const today = new Date();
  today.setHours(23, 59, 59, 999);
  return new Date(end) < today;
};

// 获取标签样式
const getBadgeClass = (badge: string) => {
  const map: Record<string, string> = {
    '热销': 'bg-red-100 text-red-800',
    '推荐': 'bg-blue-100 text-blue-800',
    '限时': 'bg-orange-100 text-orange-800',
    '新人': 'bg-green-100 text-green-800',
    '体验': 'bg-purple-100 text-purple-800'
  };
  return map[badge] || 'bg-gray-100 text-gray-800';
};

// 重置表单
const resetForm = () => {
  formData.value = {
    name: '',
    type: 'standard',
    category: '',
    credits: 1,
    duration: 30,
    originalPrice: 0,
    discountPrice: undefined,
    salePrice: 0,
    activityStartDate: '',
    activityEndDate: '',
    displayOrder: 1,
    isEnabled: true,
    purchaseLimit: undefined,
    description: '',
    badge: '',
    features: [],
    // 重置新字段
    userRegisterStartDate: undefined,
    userRegisterEndDate: undefined,
    immediateDelivery: undefined,
    benefitDeliveryDate: undefined
  };
  featuresText.value = '';
  // 重置开关状态
  enableUserRegisterLimit.value = false;
  enableDelayedDelivery.value = false;
};

// 关闭模态框
const closeModal = () => {
  showAddModal.value = false;
  showEditModal.value = false;
  editingPackage.value = null;
  resetForm();
};

// 编辑套餐
const handleEdit = (pkg: PackageType) => {
  editingPackage.value = pkg;
  formData.value = {
    name: pkg.name,
    type: pkg.type,
    category: pkg.category,
    credits: pkg.credits,
    duration: pkg.duration,
    originalPrice: pkg.originalPrice,
    discountPrice: pkg.discountPrice,
    salePrice: pkg.salePrice,
    activityStartDate: pkg.activityStartDate || '',
    activityEndDate: pkg.activityEndDate || '',
    displayOrder: pkg.displayOrder,
    isEnabled: pkg.isEnabled,
    purchaseLimit: pkg.purchaseLimit,
    description: pkg.description,
    badge: pkg.badge || '',
    features: [...pkg.features],
    // 新字段
    userRegisterStartDate: pkg.userRegisterStartDate || undefined,
    userRegisterEndDate: pkg.userRegisterEndDate || undefined,
    immediateDelivery: pkg.immediateDelivery,
    benefitDeliveryDate: pkg.benefitDeliveryDate || undefined
  };
  featuresText.value = pkg.features.join('\n');
  
  // 设置开关状态
  enableUserRegisterLimit.value = !!(pkg.userRegisterStartDate && pkg.userRegisterEndDate);
  enableDelayedDelivery.value = pkg.immediateDelivery === false;
  
  showEditModal.value = true;
};

// 删除套餐
const handleDelete = (pkg: PackageType) => {
  if (confirm(`确定要删除套餐"${pkg.name}"吗？此操作不可恢复。`)) {
    deletePackage(pkg.id);
    toast('套餐已删除');
  }
};

// 切换状态
const handleToggleStatus = (pkg: PackageType) => {
  const newStatus = togglePackageStatus(pkg.id);
  toast(newStatus ? '套餐已启用' : '套餐已停用');
};

// 提交表单
const handleSubmit = () => {
  saving.value = true;
  
  // 解析权益列表
  const features = featuresText.value
    .split('\n')
    .map(f => f.trim())
    .filter(f => f.length > 0);
  
  const packageData = {
    ...formData.value,
    features,
    discountPrice: formData.value.discountPrice || undefined,
    purchaseLimit: formData.value.purchaseLimit || undefined,
    badge: formData.value.badge || undefined,
    activityStartDate: formData.value.type === 'activity' ? formData.value.activityStartDate : undefined,
    activityEndDate: formData.value.type === 'activity' ? formData.value.activityEndDate : undefined,
    // ===== 新增：根据开关设置新字段 =====
    userRegisterStartDate: enableUserRegisterLimit.value ? formData.value.userRegisterStartDate : undefined,
    userRegisterEndDate: enableUserRegisterLimit.value ? formData.value.userRegisterEndDate : undefined,
    immediateDelivery: enableDelayedDelivery.value ? false : undefined, // 启用延迟发放则设为false，否则默认true
    benefitDeliveryDate: enableDelayedDelivery.value ? formData.value.benefitDeliveryDate : undefined
  };
  
  try {
    if (showAddModal.value) {
      // 新增
      addPackage(packageData);
      toast('套餐创建成功');
    } else if (showEditModal.value && editingPackage.value) {
      // 编辑
      updatePackage(editingPackage.value.id, packageData);
      toast('套餐更新成功');
    }
    
    closeModal();
  } catch (error) {
    console.error('保存套餐失败:', error);
    alert('保存失败，请重试');
  } finally {
    saving.value = false;
  }
};

// Toast 提示
const toast = (message: string) => {
  toastMessage.value = message;
  showToast.value = true;
  setTimeout(() => {
    showToast.value = false;
  }, 3000);
};
</script>
