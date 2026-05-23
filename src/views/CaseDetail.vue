<template>
  <div class="page" v-if="caseData">
    <!-- Header -->
    <header class="page-header">
      <router-link to="/cases" class="header-back">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
      </router-link>
      <div>
        <h1 class="page-header-title">{{ caseData.patientName }}</h1>
        <p class="page-header-sub">{{ caseData.tcmDiagnosis }}</p>
      </div>
      <span class="status-badge" :class="caseData.status">{{ statusLabel(caseData.status) }}</span>
    </header>

    <!-- Patient info -->
    <div class="patient-card">
      <div class="patient-avatar">{{ caseData.patientName.charAt(0) }}</div>
      <div class="patient-info">
        <h2 class="patient-name">{{ caseData.patientName }}</h2>
        <p class="patient-meta">{{ caseData.gender }} · {{ caseData.age }}岁 · {{ caseData.department }}</p>
        <p class="patient-meta">医师：{{ caseData.doctor }} · {{ caseData.visitDate }}</p>
      </div>
    </div>

    <!-- Detail sections -->
    <div class="detail-section">
      <div class="detail-card">
        <div class="detail-card-header">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/>
            <rect x="9" y="3" width="6" height="4" rx="1"/>
          </svg>
          主诉
        </div>
        <p class="detail-card-text">{{ caseData.chiefComplaint }}</p>
      </div>

      <div class="detail-card">
        <div class="detail-card-header">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
          </svg>
          现病史
        </div>
        <p class="detail-card-text">{{ caseData.presentIllness }}</p>
      </div>

      <div v-if="caseData.pastHistory" class="detail-card">
        <div class="detail-card-header">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
          </svg>
          既往史
        </div>
        <p class="detail-card-text">{{ caseData.pastHistory }}</p>
      </div>
    </div>

    <!-- Diagnosis section -->
    <div class="diagnosis-section">
      <h3 class="section-label">诊断信息</h3>
      <div class="diag-grid">
        <div class="diag-item">
          <span class="diag-label">西医诊断</span>
          <span class="diag-value">{{ caseData.diagnosis }}</span>
        </div>
        <div class="diag-item">
          <span class="diag-label">中医诊断</span>
          <span class="diag-value">{{ caseData.tcmDiagnosis }}</span>
        </div>
        <div class="diag-item">
          <span class="diag-label">辨证分型</span>
          <span class="diag-value">{{ caseData.syndrome }}</span>
        </div>
      </div>
    </div>

    <!-- Treatment -->
    <div class="detail-section">
      <div class="detail-card">
        <div class="detail-card-header">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
          </svg>
          治疗方案
        </div>
        <p class="detail-card-text">{{ caseData.treatmentPlan || caseData.treatment }}</p>
      </div>

      <div class="detail-card" v-if="caseData.prescription">
        <div class="detail-card-header">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="4" y="4" width="16" height="16" rx="2"/><line x1="8" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="12" y2="14"/>
          </svg>
          处方
        </div>
        <p class="detail-card-text">{{ caseData.prescription }}</p>
      </div>

      <!-- Treatment tags -->
      <div class="treatment-tags" v-if="caseData.treatmentTags && caseData.treatmentTags.length > 0">
        <h4 class="treatment-tags-title">治疗穴位</h4>
        <div class="tag-list">
          <span class="tag" v-for="tag in caseData.treatmentTags" :key="tag">{{ tag }}</span>
        </div>
      </div>
    </div>

    <!-- Notes -->
    <div class="detail-section" v-if="caseData.notes">
      <div class="detail-card" style="background: var(--accent-lighter); border-color: rgba(193, 154, 75, 0.2);">
        <div class="detail-card-header" style="color: var(--accent);">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/>
          </svg>
          备注
        </div>
        <p class="detail-card-text">{{ caseData.notes }}</p>
      </div>
    </div>

    <!-- Follow up -->
    <div class="detail-section" v-if="caseData.followUp || caseData.followUps">
      <h3 class="section-label">随访记录</h3>
      <div class="follow-up-card" v-if="caseData.followUps">
        <div class="follow-up-item" v-for="(fu, idx) in caseData.followUps" :key="idx">
          <div class="follow-up-dot"></div>
          <div class="follow-up-content">
            <span class="follow-up-date">{{ fu.date }}</span>
            <p class="follow-up-text">{{ fu.content }}</p>
          </div>
        </div>
      </div>
      <div class="detail-card" v-else-if="caseData.followUp">
        <p class="detail-card-text">{{ caseData.followUp }}</p>
      </div>
    </div>

    <div class="detail-section" style="padding-bottom: 80px;">
      <router-link to="/case/new" class="btn btn-primary" style="width: 100%; text-decoration: none; padding: 14px;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 16px; height: 16px;">
          <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
        新建病例
      </router-link>
    </div>
  </div>

  <div v-else class="page">
    <div class="empty-state">
      <div class="empty-state-icon">🔍</div>
      <p class="empty-state-title">病例未找到</p>
      <router-link to="/cases" class="btn btn-primary">返回列表</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { getMedicalCaseById } from '@/data/medical'
import type { MedicalCase } from '@/types'

const route = useRoute()
const caseData = getMedicalCaseById(Number(route.params.id))

function statusLabel(status: MedicalCase['status']): string {
  const map = { treating: '治疗中', recovered: '已康复', follow_up: '随访中' }
  return map[status]
}
</script>

<style scoped>
.page-header {
  display: flex;
  align-items: center;
  gap: 12px;
}

.page-header-title {
  font-size: 18px;
}

.status-badge {
  font-size: 11px;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: var(--radius-full);
  margin-left: auto;
  flex-shrink: 0;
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

/* Patient card */
.patient-card {
  display: flex;
  align-items: center;
  gap: 16px;
  margin: 8px 16px 0;
  padding: 20px;
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);
}

.patient-avatar {
  width: 52px;
  height: 52px;
  border-radius: var(--radius-full);
  background: linear-gradient(135deg, var(--primary-lighter), var(--accent-lighter));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  font-weight: 700;
  color: var(--primary);
  flex-shrink: 0;
}

.patient-info {
  flex: 1;
}

.patient-name {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.patient-meta {
  font-size: 13px;
  color: var(--text-hint);
  line-height: 1.6;
}

/* Sections */
.detail-section {
  padding: 0 16px;
  margin-top: 12px;
}

.section-label {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 10px;
  padding: 0 4px;
}

.detail-card {
  padding: 18px;
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-light);
  margin-bottom: 10px;
}

.detail-card-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.detail-card-header svg {
  width: 16px;
  height: 16px;
  color: var(--primary);
}

.detail-card-text {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.8;
}

/* Diagnosis grid */
.diagnosis-section {
  margin: 16px 16px 0;
  padding: 18px;
  background: linear-gradient(135deg, #fce8e6, var(--bg));
  border-radius: var(--radius-lg);
  border: 1px solid rgba(180, 59, 59, 0.1);
}

.diag-grid {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.diag-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.diag-label {
  font-size: 12px;
  color: var(--text-hint);
}

.diag-value {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

/* Treatment tags */
.treatment-tags {
  padding: 16px 18px;
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-light);
  margin-top: 10px;
}

.treatment-tags-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 10px;
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

/* Follow up */
.follow-up-card {
  padding: 18px;
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-light);
}

.follow-up-item {
  display: flex;
  gap: 12px;
  padding: 10px 0;
}

.follow-up-item + .follow-up-item {
  border-top: 1px solid var(--border-light);
}

.follow-up-dot {
  width: 10px;
  height: 10px;
  border-radius: var(--radius-full);
  background: var(--primary);
  margin-top: 5px;
  flex-shrink: 0;
}

.follow-up-content {
  flex: 1;
}

.follow-up-date {
  font-size: 12px;
  font-weight: 600;
  color: var(--primary);
  display: block;
  margin-bottom: 4px;
}

.follow-up-text {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.6;
}
</style>
