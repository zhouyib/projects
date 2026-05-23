<template>
  <div class="page">
    <!-- Profile header -->
    <header class="profile-hero">
      <div class="profile-hero-bg"></div>
      <div class="profile-hero-content">
        <div class="profile-avatar">
          <span>医</span>
        </div>
        <h2 class="profile-name">中医师</h2>
        <p class="profile-desc">传承中医智慧，守护健康人生</p>
        <div class="profile-stats">
          <div class="profile-stat">
            <span class="profile-stat-value">{{ caseCount }}</span>
            <span class="profile-stat-label">病例</span>
          </div>
          <div class="profile-stat">
            <span class="profile-stat-value">0</span>
            <span class="profile-stat-label">收藏</span>
          </div>
          <div class="profile-stat">
            <span class="profile-stat-value">--</span>
            <span class="profile-stat-label">学习</span>
          </div>
        </div>
      </div>
    </header>

    <!-- Menu list -->
    <div class="menu-section">
      <div class="menu-card">
        <router-link to="/cases" class="menu-item">
          <div class="menu-item-left">
            <div class="menu-item-icon" style="background: linear-gradient(135deg, #b43b3b, #d4544a);">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/>
                <rect x="9" y="3" width="6" height="4" rx="1"/>
                <path d="M9 14l2 2 4-4"/>
              </svg>
            </div>
            <span class="menu-item-label">我的病例</span>
          </div>
          <div class="menu-item-right">
            <span class="menu-item-value">{{ caseCount }} 份</span>
            <svg class="menu-item-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </div>
        </router-link>

        <div class="menu-divider"></div>

        <div class="menu-item">
          <div class="menu-item-left">
            <div class="menu-item-icon" style="background: linear-gradient(135deg, #c19a4b, #d4b06a);">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
            </div>
            <span class="menu-item-label">收藏穴位</span>
          </div>
          <div class="menu-item-right">
            <span class="menu-item-value">0 个</span>
            <svg class="menu-item-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </div>
        </div>

        <div class="menu-divider"></div>

        <div class="menu-item">
          <div class="menu-item-left">
            <div class="menu-item-icon" style="background: linear-gradient(135deg, #4caf50, #66bb6a);">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
              </svg>
            </div>
            <span class="menu-item-label">学习记录</span>
          </div>
          <div class="menu-item-right">
            <span class="menu-item-value">查看</span>
            <svg class="menu-item-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </div>
        </div>
      </div>

      <div class="menu-card">
        <div class="menu-item">
          <div class="menu-item-left">
            <div class="menu-item-icon" style="background: linear-gradient(135deg, #607d8b, #78909c);">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>
              </svg>
            </div>
            <span class="menu-item-label">设置</span>
          </div>
          <div class="menu-item-right">
            <svg class="menu-item-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </div>
        </div>

        <div class="menu-divider"></div>

        <div class="menu-item">
          <div class="menu-item-left">
            <div class="menu-item-icon" style="background: linear-gradient(135deg, #9c27b0, #ab47bc);">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>
              </svg>
            </div>
            <span class="menu-item-label">帮助与反馈</span>
          </div>
          <div class="menu-item-right">
            <svg class="menu-item-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </div>
        </div>

        <div class="menu-divider"></div>

        <div class="menu-item">
          <div class="menu-item-left">
            <div class="menu-item-icon" style="background: linear-gradient(135deg, #888, #aaa);">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
              </svg>
            </div>
            <span class="menu-item-label">关于</span>
          </div>
          <div class="menu-item-right">
            <span class="menu-item-value" style="font-size: 12px;">v1.0.0</span>
            <svg class="menu-item-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </div>
        </div>
      </div>
    </div>

    <div class="version-info">中医诊疗助手 v1.0.0</div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { medicalCases } from '@/data/medical'

const caseCount = computed(() => medicalCases.length)
</script>

<style scoped>
.profile-hero {
  position: relative;
  overflow: hidden;
}

.profile-hero-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(165deg, #b43b3b 0%, #d4544a 40%, #c19a4b 100%);
  border-radius: 0 0 32px 32px;
}

.profile-hero-content {
  position: relative;
  padding: 40px 20px 24px;
  text-align: center;
}

.profile-avatar {
  width: 72px;
  height: 72px;
  margin: 0 auto 12px;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.2);
  border: 3px solid rgba(255, 255, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  color: white;
  font-weight: 700;
}

.profile-name {
  font-size: 22px;
  font-weight: 700;
  color: white;
  margin-bottom: 4px;
}

.profile-desc {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 20px;
  letter-spacing: 1px;
}

.profile-stats {
  display: flex;
  justify-content: center;
  gap: 32px;
}

.profile-stat {
  text-align: center;
}

.profile-stat-value {
  display: block;
  font-size: 20px;
  font-weight: 700;
  color: white;
}

.profile-stat-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
  margin-top: 2px;
}

/* Menu section */
.menu-section {
  padding: 0 16px;
  margin-top: 0;
  position: relative;
  z-index: 2;
}

.menu-card {
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-light);
  overflow: hidden;
  box-shadow: var(--shadow-md);
  margin-top: 10px;
}

.menu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 18px;
  cursor: pointer;
  transition: all var(--transition-fast);
  text-decoration: none;
  color: inherit;
}

.menu-item:hover {
  background: var(--bg-card-hover);
}

.menu-item-left {
  display: flex;
  align-items: center;
  gap: 14px;
}

.menu-item-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.menu-item-icon svg {
  width: 20px;
  height: 20px;
}

.menu-item-label {
  font-size: 15px;
  font-weight: 500;
  color: var(--text-primary);
}

.menu-item-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.menu-item-value {
  font-size: 13px;
  color: var(--text-hint);
}

.menu-item-arrow {
  width: 16px;
  height: 16px;
  color: var(--text-hint);
}

.menu-divider {
  height: 1px;
  background: var(--border-light);
  margin: 0 18px;
}

.version-info {
  text-align: center;
  padding: 32px 0 80px;
  font-size: 12px;
  color: var(--text-hint);
}
</style>
