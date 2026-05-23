<template>
  <div class="page">
    <header class="page-header">
      <router-link to="/meridians" class="back-btn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </router-link>
      <h1 class="page-header-title">{{ meridian?.name }}</h1>
      <span class="page-header-sub">{{ meridian?.alias }}</span>
    </header>

    <div v-if="meridian" class="meridian-detail">
      <!-- 经络基本信息 -->
      <div class="meridian-info">
        <div class="info-grid">
          <div class="info-item">
            <span class="info-label">所属脏腑</span>
            <span class="info-value">{{ meridian.organ }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">穴位数量</span>
            <span class="info-value">{{ meridian.pointCount }}个</span>
          </div>
          <div class="info-item">
            <span class="info-label">主治病症</span>
            <span class="info-value">{{ meridian.symptoms.join('、') }}</span>
          </div>
        </div>

        <!-- 循行路线 -->
        <div class="section">
          <h2 class="section-title">循行路线</h2>
          <div class="route-text">
            {{ meridian.route }}
          </div>
        </div>

        <!-- 穴位列表 -->
        <div class="section">
          <h2 class="section-title">穴位列表</h2>
          <div class="acupoint-grid">
            <div
              v-for="acupoint in meridian.points"
              :key="acupoint.穴名"
              class="acupoint-item"
              @click="navigateToAcupoint(meridian.id, acupoint.穴名)"
            >
              <div class="acupoint-header">
                <span class="acupoint-name">{{ acupoint.穴名 }}</span>
                <span class="acupoint-id">{{ acupoint.国际编号 }}</span>
              </div>
              <div class="acupoint-desc">
                {{ acupoint.主治概述.slice(0, 50) }}...
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="empty-state">
      <div class="empty-state-icon">📚</div>
      <p class="empty-state-title">经络信息未找到</p>
      <p class="empty-state-desc">请返回经络总览页面选择一个经络</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getMeridianById } from '@/data/medical'

const route = useRoute()
const router = useRouter()
const meridian = ref<ReturnType<typeof getMeridianById>>()

onMounted(() => {
  const meridianId = route.params.id
  if (meridianId) {
    meridian.value = getMeridianById(meridianId as string)
  }
})

function navigateToAcupoint(meridianId: number, acupointName: string) {
  router.push(`/meridian/${meridianId}/acupoint/${acupointName}`)
}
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

/* Meridian info */
.meridian-info {
  padding: 0 16px;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 24px;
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

/* Section */
.section {
  margin-bottom: 24px;
}

.section-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 12px;
}

/* Route text */
.route-text {
  padding: 16px;
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-light);
  line-height: 1.6;
  color: var(--text-primary);
  font-size: 14px;
}

/* Acupoint grid */
.acupoint-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

.acupoint-item {
  padding: 16px;
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-light);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.acupoint-item:hover {
  border-color: var(--primary);
  box-shadow: var(--shadow-sm);
}

.acupoint-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.acupoint-name {
  font-size: 16px;
  font-weight: 700;
  color: var(--primary);
}

.acupoint-id {
  font-size: 12px;
  color: var(--text-hint);
  background: var(--primary-lighter);
  padding: 2px 8px;
  border-radius: 4px;
}

.acupoint-desc {
  font-size: 13px;
  color: var(--text-hint);
  line-height: 1.4;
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