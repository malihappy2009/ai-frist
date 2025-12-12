<script setup lang="ts">
import { useDataStore } from '../stores/data'
import { computed } from 'vue'

const dataStore = useDataStore()

const stats = computed(() => ({
  total: dataStore.items.length,
  active: dataStore.activeCount,
  inactive: dataStore.inactiveCount,
  pending: dataStore.pendingCount
}))
</script>

<template>
  <div class="home-container">
    <el-row :gutter="20" class="stats-row">
      <el-col :xs="24" :sm="12" :md="6">
        <el-card class="stat-card total">
          <div class="stat-content">
            <el-icon class="stat-icon"><DataAnalysis /></el-icon>
            <div class="stat-info">
              <div class="stat-number">{{ stats.total }}</div>
              <div class="stat-label">总数据量</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :md="6">
        <el-card class="stat-card active">
          <div class="stat-content">
            <el-icon class="stat-icon"><Check /></el-icon>
            <div class="stat-info">
              <div class="stat-number">{{ stats.active }}</div>
              <div class="stat-label">活跃数据</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :md="6">
        <el-card class="stat-card inactive">
          <div class="stat-content">
            <el-icon class="stat-icon"><Close /></el-icon>
            <div class="stat-info">
              <div class="stat-number">{{ stats.inactive }}</div>
              <div class="stat-label">非活跃数据</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :md="6">
        <el-card class="stat-card pending">
          <div class="stat-content">
            <el-icon class="stat-icon"><Clock /></el-icon>
            <div class="stat-info">
              <div class="stat-number">{{ stats.pending }}</div>
              <div class="stat-label">待处理数据</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20">
      <el-col :xs="24" :md="12">
        <el-card class="welcome-card">
          <template #header>
            <div class="card-header">
              <el-icon><House /></el-icon>
              欢迎使用 Vue 数据管理器
            </div>
          </template>
          <div class="welcome-content">
            <p>这是一个基于 Vue 3 + TypeScript + Element Plus 构建的现代化数据管理应用。</p>
            <div class="features">
              <h3>主要功能：</h3>
              <ul>
                <li>数据的增删改查操作</li>
                <li>分类和状态管理</li>
                <li>搜索和过滤功能</li>
                <li>响应式设计，支持移动端</li>
                <li>数据统计和可视化</li>
              </ul>
            </div>
            <div class="actions">
              <el-button type="primary" size="large" @click="$router.push('/data-manager')">
                <el-icon><DataAnalysis /></el-icon>
                开始管理数据
              </el-button>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :md="12">
        <el-card class="recent-card">
          <template #header>
            <div class="card-header">
              <el-icon><Clock /></el-icon>
              最近添加的数据
            </div>
          </template>
          <div class="recent-content">
            <div v-if="dataStore.items.length === 0" class="empty-state">
              <el-empty description="暂无数据">
                <el-button type="primary" @click="$router.push('/data-manager')">
                  添加第一条数据
                </el-button>
              </el-empty>
            </div>
            <div v-else class="recent-list">
              <div
                v-for="item in dataStore.items.slice(-5).reverse()"
                :key="item.id"
                class="recent-item"
              >
                <div class="item-header">
                  <span class="item-name">{{ item.name }}</span>
                  <el-tag :type="item.status === 'active' ? 'success' : item.status === 'inactive' ? 'danger' : 'warning'" size="small">
                    {{ item.status === 'active' ? '活跃' : item.status === 'inactive' ? '非活跃' : '待处理' }}
                  </el-tag>
                </div>
                <div class="item-description">{{ item.description }}</div>
                <div class="item-meta">
                  <el-tag type="info" size="small">{{ item.category }}</el-tag>
                  <span class="item-time">{{ item.createTime }}</span>
                </div>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
}

.stats-row {
  margin-bottom: 20px;
}

.stat-card {
  cursor: pointer;
  transition: transform 0.2s;
}

.stat-card:hover {
  transform: translateY(-2px);
}

.stat-card.total {
  border-left: 4px solid #409eff;
}

.stat-card.active {
  border-left: 4px solid #67c23a;
}

.stat-card.inactive {
  border-left: 4px solid #f56c6c;
}

.stat-card.pending {
  border-left: 4px solid #e6a23c;
}

.stat-content {
  display: flex;
  align-items: center;
  gap: 16px;
}

.stat-icon {
  font-size: 32px;
  color: #909399;
}

.stat-card.total .stat-icon {
  color: #409eff;
}

.stat-card.active .stat-icon {
  color: #67c23a;
}

.stat-card.inactive .stat-icon {
  color: #f56c6c;
}

.stat-card.pending .stat-icon {
  color: #e6a23c;
}

.stat-info {
  flex: 1;
}

.stat-number {
  font-size: 28px;
  font-weight: bold;
  color: #303133;
  line-height: 1;
}

.stat-label {
  font-size: 14px;
  color: #909399;
  margin-top: 4px;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: bold;
}

.welcome-card, .recent-card {
  height: 100%;
}

.welcome-content {
  text-align: center;
}

.welcome-content p {
  font-size: 16px;
  color: #606266;
  margin-bottom: 24px;
}

.features {
  text-align: left;
  margin-bottom: 24px;
}

.features h3 {
  color: #303133;
  margin-bottom: 12px;
}

.features ul {
  list-style: none;
  padding: 0;
}

.features li {
  padding: 4px 0;
  color: #606266;
}

.features li::before {
  content: "•";
  color: #409eff;
  font-weight: bold;
  margin-right: 8px;
}

.actions {
  margin-top: 24px;
}

.empty-state {
  text-align: center;
  padding: 20px 0;
}

.recent-list {
  max-height: 400px;
  overflow-y: auto;
}

.recent-item {
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
}

.recent-item:last-child {
  border-bottom: none;
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.item-name {
  font-weight: bold;
  color: #303133;
}

.item-description {
  color: #606266;
  font-size: 14px;
  margin-bottom: 8px;
  line-height: 1.4;
}

.item-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
}

.item-time {
  color: #909399;
}
</style>