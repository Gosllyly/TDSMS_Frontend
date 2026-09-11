<template>
  <!-- 已运行时间：唯一每秒变化的字段，抽为独立组件隔离秒级重渲染，
       父页面不再依赖 solveElapsed，避免整页（日志/配置概览等）每秒重复 diff -->
  <div class="time-item">
    <div class="time-label">已运行时间</div>
    <div class="time-value">
      <template v-if="schedulingStore.syncingElapsed">
        <el-icon class="is-loading"><Loading /></el-icon>
        <span class="syncing-hint">校准中...</span>
      </template>
      <template v-else>
        {{ formatElapsed(schedulingStore.solveElapsed) }}
      </template>
    </div>
  </div>
</template>

<script setup>
import { Loading } from '@element-plus/icons-vue'
import { useSchedulingStore } from '@/stores/scheduling'

const schedulingStore = useSchedulingStore()

// 秒数 → HH:MM:SS 格式化（仅本组件使用）
function formatElapsed(sec) {
  const h = Math.floor(sec / 3600)
  const m = Math.floor((sec % 3600) / 60)
  const s = sec % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}
</script>

<style lang="less" scoped>
// 时间列样式与 modelSolve.less 中 .status-time-grid 内保持一致：
// 父组件 scoped 样式无法命中子组件内部元素，此处自带样式保证视觉一致
.time-item {
  text-align: center;
  padding: 0 8px;
  border-right: 1px dashed #ebeef5;
}

.time-label {
  color: #909399;
  font-size: 1rem;
  margin-bottom: 8px;
}

.time-value {
  font-size: 20px;
  font-weight: bold;
  color: #303133;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  line-height: 1.2;

  .syncing-hint {
    font-size: 1rem;
    font-weight: normal;
    color: #909399;
  }
}
</style>
