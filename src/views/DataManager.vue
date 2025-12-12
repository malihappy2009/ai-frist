<script setup lang="ts">
import { useDataStore } from '../stores/data'
import { ref, computed, reactive } from 'vue'
import type { DataItem } from '../stores/data'
import { ElMessage, ElMessageBox } from 'element-plus'

const dataStore = useDataStore()

// 对话框状态
const dialogVisible = ref(false)
const dialogMode = ref<'add' | 'edit'>('add')
const currentItem = ref<DataItem | null>(null)

// 表单数据
const formData = reactive({
  name: '',
  description: '',
  category: '',
  status: 'active' as DataItem['status']
})

// 新增分类的输入框
const newCategoryInput = ref('')
const showNewCategoryInput = ref(false)

// 重置表单
const resetForm = () => {
  formData.name = ''
  formData.description = ''
  formData.category = ''
  formData.status = 'active'
  newCategoryInput.value = ''
  showNewCategoryInput.value = false
}

// 打开新增对话框
const openAddDialog = () => {
  dialogMode.value = 'add'
  resetForm()
  dialogVisible.value = true
}

// 打开编辑对话框
const openEditDialog = (item: DataItem) => {
  dialogMode.value = 'edit'
  currentItem.value = item
  formData.name = item.name
  formData.description = item.description
  formData.category = item.category
  formData.status = item.status
  dialogVisible.value = true
}

// 关闭对话框
const closeDialog = () => {
  dialogVisible.value = false
  resetForm()
  currentItem.value = null
}

// 提交表单
const submitForm = async () => {
  if (!formData.name.trim()) {
    ElMessage.warning('请输入数据名称')
    return
  }

  if (!formData.description.trim()) {
    ElMessage.warning('请输入数据描述')
    return
  }

  if (!formData.category.trim()) {
    ElMessage.warning('请选择或输入分类')
    return
  }

  try {
    if (dialogMode.value === 'add') {
      dataStore.addItem({
        name: formData.name.trim(),
        description: formData.description.trim(),
        category: formData.category.trim(),
        status: formData.status
      })
      ElMessage.success('数据添加成功')
    } else {
      if (currentItem.value) {
        dataStore.updateItem(currentItem.value.id, {
          name: formData.name.trim(),
          description: formData.description.trim(),
          category: formData.category.trim(),
          status: formData.status
        })
        ElMessage.success('数据更新成功')
      }
    }
    closeDialog()
  } catch (error) {
    ElMessage.error('操作失败，请重试')
  }
}

// 删除数据
const deleteItem = async (item: DataItem) => {
  try {
    await ElMessageBox.confirm(
      `确定要删除数据 "${item.name}" 吗？此操作不可恢复。`,
      '确认删除',
      {
        type: 'warning',
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }
    )
    dataStore.deleteItem(item.id)
    ElMessage.success('数据删除成功')
  } catch {
    // 用户取消删除
  }
}

// 切换状态
const toggleStatus = (item: DataItem) => {
  dataStore.toggleStatus(item.id)
  const statusText = item.status === 'active' ? '活跃' : item.status === 'inactive' ? '非活跃' : '待处理'
  ElMessage.success(`状态已切换为: ${statusText}`)
}

// 添加新分类
const addNewCategory = () => {
  if (newCategoryInput.value.trim()) {
    formData.category = newCategoryInput.value.trim()
    newCategoryInput.value = ''
    showNewCategoryInput.value = false
  }
}

// 搜索处理
const handleSearch = (query: string) => {
  dataStore.setSearchQuery(query)
}

// 分类过滤处理
const handleCategoryFilter = (category: string) => {
  dataStore.setSelectedCategory(category)
}

// 状态过滤处理
const handleStatusFilter = (status: string) => {
  dataStore.setSelectedStatus(status)
}

// 重置所有过滤器
const resetFilters = () => {
  dataStore.resetFilters()
}

// 状态选项
const statusOptions = [
  { label: '活跃', value: 'active' },
  { label: '非活跃', value: 'inactive' },
  { label: '待处理', value: 'pending' }
]

// 状态标签类型
const getStatusTagType = (status: DataItem['status']) => {
  switch (status) {
    case 'active':
      return 'success'
    case 'inactive':
      return 'danger'
    case 'pending':
      return 'warning'
    default:
      return 'info'
  }
}

// 状态文本
const getStatusText = (status: DataItem['status']) => {
  switch (status) {
    case 'active':
      return '活跃'
    case 'inactive':
      return '非活跃'
    case 'pending':
      return '待处理'
    default:
      return '未知'
  }
}
</script>

<template>
  <div class="data-manager">
    <!-- 搜索和过滤器区域 -->
    <el-card class="filter-card">
      <el-row :gutter="20">
        <el-col :xs="24" :sm="8">
          <el-input
            v-model="dataStore.searchQuery"
            placeholder="搜索数据名称或描述..."
            clearable
            @input="handleSearch"
          >
            <template #prefix>
              <el-icon><Search /></el-icon>
            </template>
          </el-input>
        </el-col>
        <el-col :xs="24" :sm="5">
          <el-select
            v-model="dataStore.selectedCategory"
            placeholder="选择分类"
            clearable
            @change="handleCategoryFilter"
          >
            <el-option
              v-for="category in dataStore.categories"
              :key="category"
              :label="category"
              :value="category"
            />
          </el-select>
        </el-col>
        <el-col :xs="24" :sm="5">
          <el-select
            v-model="dataStore.selectedStatus"
            placeholder="选择状态"
            clearable
            @change="handleStatusFilter"
          >
            <el-option
              v-for="option in statusOptions"
              :key="option.value"
              :label="option.label"
              :value="option.value"
            />
          </el-select>
        </el-col>
        <el-col :xs="24" :sm="6">
          <el-button @click="resetFilters">重置</el-button>
          <el-button type="primary" @click="openAddDialog">
            <el-icon><Plus /></el-icon>
            添加数据
          </el-button>
        </el-col>
      </el-row>
    </el-card>

    <!-- 数据列表 -->
    <el-card class="data-list-card">
      <template #header>
        <div class="card-header">
          <span>数据列表 ({{ dataStore.filteredItems.length }})</span>
          <el-tag type="info">共 {{ dataStore.items.length }} 条数据</el-tag>
        </div>
      </template>

      <div v-if="dataStore.filteredItems.length === 0" class="empty-state">
        <el-empty :description="dataStore.items.length === 0 ? '暂无数据，点击上方按钮添加第一条数据' : '没有符合条件的数据'">
          <el-button v-if="dataStore.items.length === 0" type="primary" @click="openAddDialog">
            添加数据
          </el-button>
        </el-empty>
      </div>

      <el-table v-else :data="dataStore.filteredItems" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="名称" min-width="150" />
        <el-table-column prop="description" label="描述" min-width="200" show-overflow-tooltip />
        <el-table-column prop="category" label="分类" width="120">
          <template #default="{ row }">
            <el-tag type="info" size="small">{{ row.category }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusTagType(row.status)" size="small">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="160" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button size="small" @click="openEditDialog(row)">
              <el-icon><Edit /></el-icon>
              编辑
            </el-button>
            <el-button size="small" @click="toggleStatus(row)">
              <el-icon><Refresh /></el-icon>
              切换
            </el-button>
            <el-button size="small" type="danger" @click="deleteItem(row)">
              <el-icon><Delete /></el-icon>
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 添加/编辑对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogMode === 'add' ? '添加数据' : '编辑数据'"
      width="500px"
      @close="closeDialog"
    >
      <el-form :model="formData" label-width="80px">
        <el-form-item label="数据名称" required>
          <el-input v-model="formData.name" placeholder="请输入数据名称" />
        </el-form-item>
        <el-form-item label="数据描述" required>
          <el-input
            v-model="formData.description"
            type="textarea"
            :rows="3"
            placeholder="请输入数据描述"
          />
        </el-form-item>
        <el-form-item label="分类" required>
          <div class="category-input">
            <el-select
              v-if="!showNewCategoryInput"
              v-model="formData.category"
              placeholder="选择分类"
              style="flex: 1"
            >
              <el-option
                v-for="category in dataStore.categories"
                :key="category"
                :label="category"
                :value="category"
              />
            </el-select>
            <el-input
              v-else
              v-model="newCategoryInput"
              placeholder="输入新分类名称"
              @keyup.enter="addNewCategory"
              @blur="addNewCategory"
            />
            <el-button
              v-if="!showNewCategoryInput"
              @click="showNewCategoryInput = true"
            >
              新建
            </el-button>
          </div>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="formData.status" placeholder="选择状态">
            <el-option
              v-for="option in statusOptions"
              :key="option.value"
              :label="option.label"
              :value="option.value"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeDialog">取消</el-button>
          <el-button type="primary" @click="submitForm">
            {{ dialogMode === 'add' ? '添加' : '更新' }}
          </el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.data-manager {
  max-width: 1200px;
  margin: 0 auto;
}

.filter-card {
  margin-bottom: 20px;
}

.filter-card .el-select {
  width: 100%;
}

.data-list-card {
  min-height: 400px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.empty-state {
  padding: 40px 0;
}

.category-input {
  display: flex;
  gap: 8px;
  align-items: center;
}

.category-input .el-select {
  flex: 1;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

@media (max-width: 768px) {
  .filter-card .el-row .el-col {
    margin-bottom: 10px;
  }

  .el-table {
    font-size: 14px;
  }

  .el-table .el-button {
    padding: 4px 8px;
  }
}
</style>