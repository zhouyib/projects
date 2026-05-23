<template>
  <div class="page">
    <header class="page-header">
      <h1 class="page-header-title">病例管理</h1>
      <router-link to="/case/new" class="btn btn-primary" style="padding: 7px 16px; font-size: 13px; text-decoration: none;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 14px; height: 14px;">
          <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
        新增
      </router-link>
    </header>

    <!-- Stats -->
    <div class="stats-row">
      <div class="stat-item">
        <span class="stat-value">{{ cases.length }}</span>
        <span class="stat-label">总病例</span>
      </div>
      <div class="stat-item">
        <span class="stat-value">{{ treatingCount }}</span>
        <span class="stat-label">治疗中</span>
      </div>
      <div class="stat-item">
        <span class="stat-value">{{ recoveredCount }}</span>
        <span class="stat-label">已康复</span>
      </div>
      <div class="stat-item">
        <span class="stat-value">{{ followUpCount }}</span>
        <span class="stat-label">随访中</span>
      </div>
    </div>

    <!-- Filter tabs -->
    <div class="filter-tabs">
      <button
        v-for="tab in filterTabs"
        :key="tab.key"
        class="filter-tab"
        :class="{ active: activeFilter === tab.key }"
        @click="activeFilter = tab.key"
      >{{ tab.label }}</button>
    </div>

    <!-- Case list -->
    <div class="case-list" v-if="filteredCases.length > 0">
      <router-link
        v-for="c in filteredCases"
        :key="c.id"
        :to="`/case/${c.id}`"
        class="case-card"
      >
        <div class="case-card-top">
          <div class="case-card-avatar" :style="{ background: statusColor(c.status) }">
            {{ c.patientName.charAt(0) }}
          </div>
          <div class="case-card-info">
            <h3 class="case-card-name">{{ c.patientName }}</h3>
            <span class="case-card-meta">{{ c.gender }} · {{ c.age }}岁 · {{ c.department }}</span>
          </div>
          <span class="status-badge" :class="c.status">
            {{ statusLabel(c.status) }}
          </span>
        </div>
        <div class="case-card-body">
          <div class="case-card-diagnosis">
            <span class="case-card-label">中医诊断</span>
            <span>{{ c.tcmDiagnosis }}</span>
          </div>
          <div class="case-card-diagnosis">
            <span class="case-card-label">辨证</span>
            <span>{{ c.syndrome }}</span>
          </div>
        </div>
        <div class="case-card-footer">
          <span class="case-card-doctor">{{ c.doctor }}</span>
          <span class="case-card-date">{{ c.visitDate }}</span>
        </div>
      </router-link>
    </div>

    <div v-else class="empty-state">
      <div class="empty-state-icon">📋</div>
      <p class="empty-state-title">暂无病例</p>
      <p class="empty-state-desc">开始记录你的第一个病例吧</p>
      <router-link to="/case/new" class="btn btn-primary" style="margin-top: 12px; text-decoration: none;">
        新增病例
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { medicalCases } from '@/data/medical'
import type { MedicalCase } from '@/types'

const activeFilter = ref<'all' | 'treating' | 'recovered' | 'follow_up'>('all')

const filterTabs = [
  { key: 'all' as const, label: '全部' },
  { key: 'treating' as const, label: '治疗中' },
  { key: 'recovered' as const, label: '已康复' },
  { key: 'follow_up' as const, label: '随访中' },
]

const cases = medicalCases

const filteredCases = computed(() => {
  if (activeFilter.value === 'all') return cases
  return cases.filter(c => c.status === activeFilter.value)
})

const treatingCount = computed(() => cases.filter(c => c.status === 'treating').length)
const recoveredCount = computed(() => cases.filter(c => c.status === 'recovered').length)
const followUpCount = computed(() => cases.filter(c => c.status === 'follow_up').length)

function statusColor(status: MedicalCase['status']): string {
  const map = { treating: '#b43b3b', recovered: '#4caf50', follow_up: '#c19a4b' }
  return map[status]
}

function statusLabel(status: MedicalCase['status']): string {
  const map = { treating: '治疗中', recovered: '已康复', follow_up: '随访中' }
  return map[status]
}
</script>

<style scoped>
.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  padding: 12px 16px;
}

.stat-item {
  text-align: center;
  padding: 12px 6px;
  background: var(--bg-card);
  border-radius: var(--radius-md);
  border: 1px solid var(--border-light);
}

.stat-value {
  display: block;
  font-size: 20px;
  font-weight: 700;
  color: var(--primary);
}

.stat-label {
  font-size: 12px;
  color: var(--text-hint);
  margin-top: 2px;
}

.filter-tabs {
  display: flex;
  gap: 8px;
  padding: 8px 16px 12px;
  overflow-x: auto;
}

.filter-tab {
  padding: 6px 16px;
  border-radius: var(--radius-full);
  border: 1.5px solid var(--border);
  background: var(--bg-card);
  font-size: 13px;
  font-weight: 500;
  font-family: var(--font-cn);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
  white-space: nowrap;
}

.filter-tab:hover {
  border-color: var(--primary-lighter);
  color: var(--primary);
}

.filter-tab.active {
  background: var(--primary);
  border-color: var(--primary);
  color: white;
}

/* Case list */
.case-list {
  padding: 0 16px 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.case-card {
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-light);
  text-decoration: none;
  overflow: hidden;
  transition: all var(--transition-fast);
}

.case-card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-1px);
}

.case-card-top {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 16px 0;
}

.case-card-avatar {
  width: 42px;
  height: 42px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 17px;
  font-weight: 600;
  flex-shrink: 0;
}

.case-card-info {
  flex: 1;
}

.case-card-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
}

.case-card-meta {
  font-size: 12px;
  color: var(--text-hint);
}

.status-badge {
  font-size: 11px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: var(--radius-full);
}

.status-badge.treating {
  background: #fce8e6;
  color: #b43b3b;
}

.status-badge.recovered {
  background: #e8f5e9;
  color: #2e7d32;
}

.status-badge.follow_up {
  background: #faf3e0;
  color: #c19a4b;
}

.case-card-body {
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.case-card-diagnosis {
  display: flex;
  gap: 8px;
  font-size: 13px;
  color: var(--text-secondary);
}

.case-card-label {
  color: var(--text-hint);
  min-width: 56px;
  flex-shrink: 0;
}

.case-card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 16px;
  border-top: 1px solid var(--border-light);
  font-size: 12px;
  color: var(--text-hint);
}

.case-card-doctor {
  font-weight: 500;
  color: var(--text-secondary);
}
</style>
