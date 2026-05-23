<template>
  <div class="page">
    <header class="page-header">
      <router-link to="/meridians" class="back-btn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </router-link>
      <h1 class="page-header-title">{{ acupoint?.穴名 }}</h1>
      <span class="page-header-sub">{{ meridian?.name }}</span>
    </header>

    <div v-if="acupoint && meridian" class="acupoint-detail">
      <!-- 穴位基本信息 -->
      <div class="acupoint-info">
        <div class="info-grid">
          <div class="info-item">
            <span class="info-label">国际编号</span>
            <span class="info-value">{{ acupoint.国际编号 }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">特定穴</span>
            <span class="info-value">{{ acupoint.特定穴 }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">所属经络</span>
            <span class="info-value">{{ meridian.name }}</span>
          </div>
        </div>
      </div>

      <!-- 穴位详细信息 -->
      <div class="acupoint-details">
        <div class="section">
          <h2 class="section-title">穴位解析</h2>
          <div class="detail-item">
            <span class="detail-label">出处</span>
            <span class="detail-value">{{ acupoint.出处 }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">穴名解</span>
            <span class="detail-value">{{ acupoint.穴名解 }}</span>
          </div>
        </div>

        <div class="section">
          <h2 class="section-title">定位方法</h2>
          <div class="detail-item">
            <span class="detail-label">标准定位</span>
            <span class="detail-value">{{ acupoint.标准定位 }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">简便取穴技巧</span>
            <span class="detail-value">{{ acupoint.简便取穴技巧 }}</span>
          </div>
        </div>

        <div class="section">
          <h2 class="section-title">解剖层次</h2>
          <div class="detail-item">
            <span class="detail-value">{{ acupoint.解剖层次 }}</span>
          </div>
        </div>

        <div class="section">
          <h2 class="section-title">主治病症</h2>
          <div class="detail-item">
            <span class="detail-value">{{ acupoint.主治概述 }}</span>
          </div>
        </div>

        <div class="section">
          <h2 class="section-title">操作方法</h2>
          <div class="detail-item">
            <span class="detail-label">针刺</span>
            <span class="detail-value">{{ acupoint.操作_针刺 }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">艾灸</span>
            <span class="detail-value">{{ acupoint.操作_艾灸 }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">按摩</span>
            <span class="detail-value">{{ acupoint.操作_按摩 }}</span>
          </div>
        </div>

        <div class="section">
          <h2 class="section-title">配穴方案</h2>
          <div class="detail-item">
            <span class="detail-value">{{ acupoint.配穴方案 }}</span>
          </div>
        </div>

        <div class="section">
          <h2 class="section-title">临床应用</h2>
          <div class="detail-item">
            <span class="detail-label">经典应用</span>
            <span class="detail-value">{{ acupoint.临床经典应用 }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">应用拓展</span>
            <span class="detail-value">{{ acupoint.临床应用拓展 }}</span>
          </div>
        </div>

        <div class="section">
          <h2 class="section-title">安全警示</h2>
          <div class="detail-item">
            <span class="detail-value">{{ acupoint.安全警示 }}</span>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="empty-state">
      <div class="empty-state-icon">📚</div>
      <p class="empty-state-title">穴位信息未找到</p>
      <p class="empty-state-desc">请返回经络总览页面选择一个穴位</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getMeridianById, getAcupointById } from '@/data/medical'

const route = useRoute()
const acupoint = ref<ReturnType<typeof getAcupointById>>()
const meridian = ref<ReturnType<typeof getMeridianById>>()

onMounted(() => {
  const meridianId = route.params.meridianId
  const acupointName = route.params.acupointName
  if (meridianId && acupointName) {
    meridian.value = getMeridianById(meridianId as string)
    acupoint.value = getAcupointById(meridianId as string, acupointName as string)
  }
})
</script>

<style scoped>
/* Back button */
.back-btn {
  position: absolute;
  left: 16px;
  top: 16px;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-primary);
  opacity: 0.8;
  transition: opacity var(--transition-fast);
}

.back-btn:hover {
  opacity: 1;
}

/* Acupoint info */
.acupoint-info {
  padding: 0 16px;
  margin-bottom: 24px;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.info-item {
  padding: 16px;
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-light);
}

.info-label {
  font-size: 12px;
  color: var(--text-hint);
  display: block;
  margin-bottom: 4px;
}

.info-value {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

/* Acupoint details */
.acupoint-details {
  padding: 0 16px;
}

.section {
  margin-bottom: 24px;
}

.section-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.detail-item {
  margin-bottom: 16px;
}

.detail-label {
  font-size: 14px;
  color: var(--text-hint);
  display: block;
  margin-bottom: 4px;
}

.detail-value {
  font-size: 14px;
  color: var(--text-primary);
  line-height: 1.6;
}

/* Empty state */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 16px;
  text-align: center;
}

.empty-state-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.empty-state-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.empty-state-desc {
  font-size: 14px;
  color: var(--text-hint);
}
</style>