<script setup lang="ts">
</script>

<template>
  <el-container class="app-container">
    <el-header class="app-header">
      <div class="header-content">
        <h1>
          <el-icon><Document /></el-icon>
          Vue 数据管理器
        </h1>
        <el-menu mode="horizontal" :router="true" :default-active="$route.path" class="nav-menu">
          <el-menu-item index="/">
            <el-icon><House /></el-icon>
            首页
          </el-menu-item>
          <el-menu-item index="/data-manager">
            <el-icon><DataAnalysis /></el-icon>
            数据管理
          </el-menu-item>
        </el-menu>
      </div>
    </el-header>

    <el-main class="app-main">
      <router-view />
    </el-main>
  </el-container>
</template>

<style scoped>
.app-container {
  min-height: 100vh;
}

.app-header {
  background-color: #ffffff;
  border-bottom: 1px solid #e4e7ed;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  padding: 0 20px;
}

.header-content h1 {
  color: #409eff;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 24px;
}

.nav-menu {
  border: none;
  background: transparent;
}

.app-main {
  background-color: #f5f7fa;
  padding: 20px;
}

.app-main :deep(.el-card) {
  margin-bottom: 20px;
}
</style>
