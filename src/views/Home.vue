<template>
  <div class="page home-page">
    <!-- Hero Banner -->
    <header class="hero">
      <div class="hero-bg">
        <div class="hero-pattern"></div>
      </div>
      <div class="hero-content">
        <div class="hero-top">
          <div class="hero-text">
            <h1 class="hero-title">中医诊疗助手</h1>
            <p class="hero-subtitle">传承千年智慧 · 守护健康生活</p>
          </div>
          <router-link to="/profile" class="hero-avatar">
            <span class="avatar-text">医</span>
          </router-link>
        </div>
        <div class="hero-search" @click="router.push('/encyclopedia')">
          <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
          </svg>
          <span class="search-placeholder">搜索穴位、病症、药材...</span>
          <span class="search-hint">百科</span>
        </div>
      </div>
    </header>

    <!-- Quick Actions -->
    <div class="quick-actions">
      <router-link to="/meridians" class="action-card tertiary">
        <div class="action-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
          </svg>
        </div>
        <div class="action-info">
          <span class="action-label">经络总览</span>
          <span class="action-desc">十四经脉 · 穴位查询</span>
        </div>
        <svg class="action-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="9 18 15 12 9 6"/>
        </svg>
      </router-link>

      <router-link to="/ai-chat" class="action-card primary">
        <div class="action-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2a4 4 0 014 4v1a1 1 0 001 1h1a4 4 0 010 8h-1a1 1 0 00-1 1v1a4 4 0 01-8 0v-1a1 1 0 00-1-1H6a4 4 0 010-8h1a1 1 0 001-1V6a4 4 0 014-4z"/>
            <circle cx="9" cy="10" r="1" fill="currentColor" stroke="none"/>
            <circle cx="15" cy="10" r="1" fill="currentColor" stroke="none"/>
          </svg>
        </div>
        <div class="action-info">
          <span class="action-label">AI 智能问诊</span>
          <span class="action-desc">症状分析 · 体质辨识</span>
        </div>
        <svg class="action-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="9 18 15 12 9 6"/>
        </svg>
      </router-link>

      <router-link to="/cases" class="action-card secondary">
        <div class="action-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2"/>
            <rect x="8" y="2" width="8" height="4" rx="1"/>
          </svg>
        </div>
        <div class="action-info">
          <span class="action-label">病例管理</span>
          <span class="action-desc">记录与跟踪病情</span>
        </div>
        <svg class="action-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="9 18 15 12 9 6"/>
        </svg>
      </router-link>
    </div>

    <!-- Health Tip -->
    <div class="section-header">
      <h2 class="section-title">养生小贴士</h2>
    </div>

    <div class="health-tips">
      <div class="tip-card" v-for="(tip, idx) in healthTips" :key="idx">
        <div class="tip-dot" :style="{ background: tip.color }"></div>
        <div class="tip-content">
          <h4 class="tip-title">{{ tip.title }}</h4>
          <p class="tip-text">{{ tip.desc }}</p>
        </div>
      </div>
    </div>

    <!-- Recent Cases -->
    <div class="section-header">
      <h2 class="section-title">最近病例</h2>
      <router-link to="/cases" class="section-more" v-if="recentCases.length > 0">查看全部</router-link>
    </div>

    <div class="recent-cases" v-if="recentCases.length > 0">
      <router-link
        v-for="c in recentCases"
        :key="c.id"
        :to="`/case/${c.id}`"
        class="case-mini-card"
      >
        <div class="case-mini-left">
          <div class="case-mini-avatar">{{ c.patientName.charAt(0) }}</div>
        </div>
        <div class="case-mini-info">
          <span class="case-mini-name">{{ c.patientName }}</span>
          <span class="case-mini-condition">{{ c.chiefComplaint }}</span>
        </div>
        <span class="case-mini-date">{{ formatDate(c.visitDate) }}</span>
      </router-link>
    </div>

    <div class="empty-cases" v-else>
      <div class="empty-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
        </svg>
      </div>
      <p class="empty-text">暂无病例记录</p>
      <router-link to="/case/new" class="btn btn-outline">新增病例</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { medicalCases } from '@/data/medical'

const router = useRouter()
const recentCases = medicalCases.slice(-3).reverse()

const healthTips = [
  { title: '春养肝', desc: '春气通肝，宜疏肝理气，多吃绿色蔬菜，保持心情舒畅。', color: '#4caf50' },
  { title: '夏养心', desc: '夏气通心，宜清热降火，午间小憩，避免暴晒大汗。', color: '#f44336' },
  { title: '秋养肺', desc: '秋气通肺，宜润肺生津，适当食用梨、百合等白色食物。', color: '#ff9800' },
  { title: '冬养肾', desc: '冬气通肾，宜温补藏精，早卧晚起，避寒就温。', color: '#2196f3' },
]

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return `${d.getMonth() + 1}/${d.getDate()}`
}
</script>

<style scoped>
/* Hero */
.hero {
  position: relative;
  padding: 0 0 16px;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(165deg, #b43b3b 0%, #d4544a 40%, #c19a4b 100%);
  border-radius: 0 0 32px 32px;
}

.hero-pattern {
  position: absolute;
  inset: 0;
  opacity: 0.08;
  background-image:
    radial-gradient(circle at 20% 50%, white 1px, transparent 1px),
    radial-gradient(circle at 80% 30%, white 1px, transparent 1px);
  background-size: 40px 40px;
}

.hero-content {
  position: relative;
  padding: 20px 20px 24px;
}

.hero-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}

.hero-title {
  font-size: 26px;
  font-weight: 700;
  color: white;
  letter-spacing: 1px;
}

.hero-subtitle {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.8);
  margin-top: 4px;
  letter-spacing: 2px;
}

.hero-avatar {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all var(--transition-fast);
  text-decoration: none;
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.hero-avatar:hover {
  background: rgba(255, 255, 255, 0.3);
}

.avatar-text {
  font-size: 20px;
  color: white;
  font-weight: 600;
}

/* Search bar */
.hero-search {
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: var(--radius-full);
  padding: 12px 18px;
  cursor: pointer;
  transition: all var(--transition-fast);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.hero-search:hover {
  background: white;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  transform: translateY(-1px);
}

.search-icon {
  width: 20px;
  height: 20px;
  color: var(--text-hint);
  flex-shrink: 0;
}

.search-placeholder {
  flex: 1;
  font-size: 14px;
  color: var(--text-hint);
}

.search-hint {
  font-size: 11px;
  color: var(--primary);
  background: var(--primary-lighter);
  padding: 3px 10px;
  border-radius: var(--radius-full);
  font-weight: 500;
}

/* Quick actions */
.quick-actions {
  padding: 0 16px;
  margin-top: -8px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  position: relative;
  z-index: 2;
}

.action-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 18px;
  border-radius: var(--radius-lg);
  text-decoration: none;
  transition: all var(--transition-fast);
}

.action-card.primary {
  background: linear-gradient(135deg, #fce8e6, #fff5f0);
  border: 1px solid rgba(180, 59, 59, 0.1);
}

.action-card.secondary {
  background: linear-gradient(135deg, #faf3e0, #fffbf5);
  border: 1px solid rgba(193, 154, 75, 0.1);
}

.action-card.tertiary {
  background: linear-gradient(135deg, #f3e8ff, #f5f0ff);
  border: 1px solid rgba(106, 27, 154, 0.1);
}

.action-card.tertiary .action-icon {
  background: #6a1b9a;
  color: white;
}

.action-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.action-icon {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.action-card.primary .action-icon {
  background: var(--primary);
  color: white;
}

.action-card.secondary .action-icon {
  background: var(--accent);
  color: white;
}

.action-icon svg {
  width: 22px;
  height: 22px;
}

.action-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.action-label {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
}

.action-desc {
  font-size: 12px;
  color: var(--text-hint);
}

.action-arrow {
  width: 18px;
  height: 18px;
  color: var(--text-hint);
  flex-shrink: 0;
}

/* Section header */
.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 20px 12px;
}

.section-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 8px;
}

.section-more {
  font-size: 13px;
  color: var(--text-hint);
  text-decoration: none;
  padding: 4px 12px;
  border-radius: var(--radius-full);
  transition: all var(--transition-fast);
}

.section-more:hover {
  background: var(--border-light);
  color: var(--primary);
}

/* Health tips */
.health-tips {
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tip-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 16px;
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-light);
  transition: all var(--transition-fast);
}

.tip-card:hover {
  box-shadow: var(--shadow-sm);
}

.tip-dot {
  width: 10px;
  height: 10px;
  border-radius: var(--radius-full);
  margin-top: 5px;
  flex-shrink: 0;
}

.tip-content {
  flex: 1;
}

.tip-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.tip-text {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.6;
}

/* Recent cases */
.recent-cases {
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.case-mini-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-light);
  text-decoration: none;
  transition: all var(--transition-fast);
}

.case-mini-card:hover {
  box-shadow: var(--shadow-sm);
  border-color: var(--border);
}

.case-mini-left {
  flex-shrink: 0;
}

.case-mini-avatar {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  background: linear-gradient(135deg, var(--primary-lighter), var(--accent-lighter));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 600;
  color: var(--primary);
}

.case-mini-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.case-mini-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.case-mini-condition {
  font-size: 12px;
  color: var(--text-hint);
}

.case-mini-date {
  font-size: 12px;
  color: var(--text-hint);
  flex-shrink: 0;
}

/* Empty state */
.empty-cases {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 40px 20px;
}

.empty-icon {
  width: 56px;
  height: 56px;
  border-radius: var(--radius-full);
  background: var(--border-light);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-hint);
}

.empty-icon svg {
  width: 28px;
  height: 28px;
}

.empty-text {
  font-size: 14px;
  color: var(--text-hint);
}
</style>
