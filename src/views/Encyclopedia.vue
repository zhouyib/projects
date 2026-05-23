<template>
  <div class="page">
    <header class="page-header">
      <h1 class="page-header-title">中医百科</h1>
      <span class="page-header-sub">传统智慧</span>
    </header>

    <div class="search-bar">
      <svg class="search-bar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
      </svg>
      <input
        v-model="searchQuery"
        type="text"
        class="search-bar-input"
        placeholder="搜索病症、药材、方剂..."
        @input="onSearch"
      />
      <button v-if="searchQuery" class="search-bar-clear" @click="clearSearch">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>
    </div>

    <!-- Search Results -->
    <div v-if="searchQuery" class="search-results">
      <div v-if="searchResults.length > 0" class="result-list">
        <div
          v-for="result in searchResults"
          :key="`${result.meridian.id}-${result.acupoint.穴名}`"
          class="result-item"
        >
          <div class="result-left">
            <span class="result-name">{{ result.acupoint.穴名 }}</span>
            <span class="result-tag">{{ result.acupoint.国际编号 }}</span>
          </div>
          <div class="result-info">
            <span class="result-meridian">{{ result.meridian.name }}</span>
            <span class="result-desc">{{ result.acupoint.主治概述.slice(0, 30) }}...</span>
          </div>
          <svg class="result-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </div>
      </div>
      <div v-else class="empty-state">
        <div class="empty-state-icon">📚</div>
        <p class="empty-state-title">未找到相关穴位</p>
        <p class="empty-state-desc">尝试其他关键词搜索</p>
      </div>
    </div>

    <!-- Categories -->
    <div v-if="!searchQuery" class="categories">
      <router-link to="/meridians" class="cat-card">
        <div class="cat-card-icon" style="background: linear-gradient(135deg, #6a1b9a, #9c27b0);">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
          </svg>
        </div>
        <span class="cat-card-name">经络总览</span>
        <span class="cat-card-count">全部经络</span>
      </router-link>

      <div class="cat-card">
        <div class="cat-card-icon" style="background: linear-gradient(135deg, #c19a4b, #d4b06a);">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
          </svg>
        </div>
        <span class="cat-card-name">中药方剂</span>
        <span class="cat-card-count">即将上线</span>
      </div>

      <div class="cat-card">
        <div class="cat-card-icon" style="background: linear-gradient(135deg, #2d8a4e, #4caf50);">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z"/>
          </svg>
        </div>
        <span class="cat-card-name">体质辨识</span>
        <span class="cat-card-count">即将上线</span>
      </div>

      <div class="cat-card">
        <div class="cat-card-icon" style="background: linear-gradient(135deg, #6a1b9a, #9c27b0);">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
        </div>
        <span class="cat-card-name">养生功法</span>
        <span class="cat-card-count">即将上线</span>
      </div>
    </div>

    <!-- Hot Searches -->
    <div v-if="!searchQuery" class="hot-section">
      <h2 class="section-title">热门穴位</h2>
      <div class="hot-grid">
        <div
          v-for="item in hotAcupoints"
          :key="item.name"
          class="hot-item"
        >
          <span class="hot-name">{{ item.name }}</span>
          <span class="hot-desc">{{ item.desc }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { searchAcupoints } from '@/data/medical'

const searchQuery = ref('')
const searchResults = ref<ReturnType<typeof searchAcupoints>>([])

function onSearch() {
  if (searchQuery.value.trim()) {
    searchResults.value = searchAcupoints(searchQuery.value.trim())
  } else {
    searchResults.value = []
  }
}

function clearSearch() {
  searchQuery.value = ''
  searchResults.value = []
}

const hotAcupoints = [
  { name: '合谷', desc: '止痛要穴', meridianId: 2 },
  { name: '足三里', desc: '保健要穴', meridianId: 3 },
  { name: '三阴交', desc: '妇科要穴', meridianId: 4 },
  { name: '百会', desc: '安神醒脑', meridianId: 13 },
  { name: '涌泉', desc: '补肾要穴', meridianId: 8 },
  { name: '太冲', desc: '疏肝解郁', meridianId: 12 },
]
</script>

<style scoped>
/* Search bar */
.search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 12px 16px;
  padding: 12px 16px;
  background: var(--bg-card);
  border-radius: var(--radius-full);
  border: 1px solid var(--border);
  transition: all var(--transition-fast);
}

.search-bar:focus-within {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(180, 59, 59, 0.1);
}

.search-bar-icon {
  width: 18px;
  height: 18px;
  color: var(--text-hint);
  flex-shrink: 0;
}

.search-bar-input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 14px;
  font-family: var(--font-cn);
  color: var(--text-primary);
  outline: none;
}

.search-bar-input::placeholder {
  color: var(--text-hint);
}

.search-bar-clear {
  width: 24px;
  height: 24px;
  border: none;
  background: var(--border-light);
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--text-hint);
  flex-shrink: 0;
}

.search-bar-clear svg {
  width: 14px;
  height: 14px;
}

/* Search results */
.search-results {
  padding: 0 16px;
}

.result-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.result-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-light);
  text-decoration: none;
  transition: all var(--transition-fast);
}

.result-item:hover {
  border-color: var(--border);
  box-shadow: var(--shadow-sm);
}

.result-left {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  min-width: 48px;
}

.result-name {
  font-size: 16px;
  font-weight: 700;
  color: var(--primary);
}

.result-tag {
  font-size: 10px;
  color: var(--primary);
  background: var(--primary-lighter);
  padding: 1px 6px;
  border-radius: 4px;
}

.result-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.result-meridian {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.result-desc {
  font-size: 12px;
  color: var(--text-hint);
  line-height: 1.4;
}

.result-arrow {
  width: 16px;
  height: 16px;
  color: var(--text-hint);
  flex-shrink: 0;
}

/* Categories grid */
.categories {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  padding: 0 16px;
}

.cat-card {
  padding: 20px 16px;
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-light);
  text-decoration: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  transition: all var(--transition-fast);
  cursor: pointer;
}

.cat-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.cat-card-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
}

.cat-card-icon svg {
  width: 24px;
  height: 24px;
}

.cat-card-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.cat-card-count {
  font-size: 12px;
  color: var(--text-hint);
}

/* Hot section */
.hot-section {
  margin-top: 8px;
}

.hot-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 10px;
  padding: 0 16px;
}

.hot-item {
  padding: 14px 10px;
  background: var(--bg-card);
  border-radius: var(--radius-md);
  border: 1px solid var(--border-light);
  text-decoration: none;
  text-align: center;
  transition: all var(--transition-fast);
}

.hot-item:hover {
  border-color: var(--primary-lighter);
  background: var(--primary-lighter);
}

.hot-name {
  display: block;
  font-size: 15px;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 4px;
}

.hot-desc {
  font-size: 11px;
  color: var(--text-hint);
}
</style>
