<template>
  <div class="page">
    <header class="page-header">
      <h1 class="page-header-title">经络总览</h1>
      <span class="page-header-sub">十四经脉</span>
    </header>

    <!-- 搜索栏 -->
    <div class="search-bar">
      <svg class="search-bar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
      </svg>
      <input
        v-model="searchQuery"
        type="text"
        class="search-bar-input"
        placeholder="搜索经络、穴位..."
        @input="onSearch"
      />
      <button v-if="searchQuery" class="search-bar-clear" @click="clearSearch">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>
    </div>

    <!-- 搜索结果 -->
    <div v-if="searchQuery" class="search-results">
      <div v-if="searchResults.length > 0" class="result-list">
        <div
          v-for="result in searchResults"
          :key="`${result.meridian.id}-${result.acupoint.穴名}`"
          class="result-item"
          @click="navigateToAcupoint(result.meridian.id, result.acupoint.穴名)"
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

    <!-- 经络分类 -->
    <div v-if="!searchQuery" class="meridian-categories">
      <div class="category-header">
        <h2 class="category-title">经络分类</h2>
        <div class="category-filters">
          <button
            v-for="category in categories"
            :key="category.id"
            class="filter-btn"
            :class="{ active: selectedCategory === category.id }"
            @click="selectCategory(category.id)"
          >
            {{ category.name }}
          </button>
        </div>
      </div>

      <!-- 全部经络 -->
      <div v-if="selectedCategory === 'all'" class="meridian-grid">
        <div
          v-for="meridian in allMeridians"
          :key="meridian.id"
          class="meridian-card"
          @click="navigateToMeridianDetail(meridian.id)"
        >
          <div class="meridian-card-header">
            <div class="meridian-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
              </svg>
            </div>
            <div class="meridian-info">
              <h3 class="meridian-name">{{ meridian.name }}</h3>
              <p class="meridian-alias">{{ meridian.alias }}</p>
            </div>
          </div>
          <div class="meridian-stats">
            <div class="stat-item">
              <span class="stat-label">穴位数</span>
              <span class="stat-value">{{ meridian.pointCount }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-label">主治</span>
              <span class="stat-value">{{ meridian.symptoms[0] }}</span>
            </div>
          </div>
          <div class="meridian-footer">
            <span class="meridian-organ">{{ meridian.organ }}</span>
            <svg class="meridian-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- 十二经脉 -->
      <div v-if="selectedCategory === 'twelve'" class="meridian-grid">
        <div
          v-for="meridian in twelveMeridians"
          :key="meridian.id"
          class="meridian-card"
          @click="navigateToMeridianDetail(meridian.id)"
        >
          <div class="meridian-card-header">
            <div class="meridian-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
              </svg>
            </div>
            <div class="meridian-info">
              <h3 class="meridian-name">{{ meridian.name }}</h3>
              <p class="meridian-alias">{{ meridian.alias }}</p>
            </div>
          </div>
          <div class="meridian-stats">
            <div class="stat-item">
              <span class="stat-label">穴位数</span>
              <span class="stat-value">{{ meridian.pointCount }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-label">主治</span>
              <span class="stat-value">{{ meridian.symptoms[0] }}</span>
            </div>
          </div>
          <div class="meridian-footer">
            <span class="meridian-organ">{{ meridian.organ }}</span>
            <svg class="meridian-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- 奇经八脉 -->
      <div v-if="selectedCategory === 'extra'" class="meridian-grid">
        <div
          v-for="meridian in eightExtraMeridians"
          :key="meridian.id"
          class="meridian-card"
          @click="navigateToMeridianDetail(meridian.id)"
        >
          <div class="meridian-card-header">
            <div class="meridian-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z"/>
              </svg>
            </div>
            <div class="meridian-info">
              <h3 class="meridian-name">{{ meridian.name }}</h3>
              <p class="meridian-alias">{{ meridian.alias }}</p>
            </div>
          </div>
          <div class="meridian-stats">
            <div class="stat-item">
              <span class="stat-label">穴位数</span>
              <span class="stat-value">{{ meridian.pointCount }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-label">主治</span>
              <span class="stat-value">{{ meridian.symptoms[0] }}</span>
            </div>
          </div>
          <div class="meridian-footer">
            <span class="meridian-organ">{{ meridian.organ }}</span>
            <svg class="meridian-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- 经外奇穴 -->
      <div v-if="selectedCategory === 'extra-points'" class="meridian-grid">
        <div
          v-for="meridian in [extraAcupoints]"
          :key="meridian.id"
          class="meridian-card"
          @click="navigateToMeridianDetail(meridian.id)"
        >
          <div class="meridian-card-header">
            <div class="meridian-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>
              </svg>
            </div>
            <div class="meridian-info">
              <h3 class="meridian-name">{{ meridian.name }}</h3>
              <p class="meridian-alias">{{ meridian.alias }}</p>
            </div>
          </div>
          <div class="meridian-stats">
            <div class="stat-item">
              <span class="stat-label">穴位数</span>
              <span class="stat-value">{{ meridian.pointCount }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-label">主治</span>
              <span class="stat-value">{{ meridian.symptoms[0] }}</span>
            </div>
          </div>
          <div class="meridian-footer">
            <span class="meridian-organ">{{ meridian.organ }}</span>
            <svg class="meridian-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { searchAcupoints, twelveMeridians, eightExtraMeridians, extraAcupoints } from '@/data/medical'

const router = useRouter()
const searchQuery = ref('')
const searchResults = ref<ReturnType<typeof searchAcupoints>>([])
const selectedCategory = ref('all')

const categories = [
  { id: 'all', name: '全部' },
  { id: 'twelve', name: '十二经脉' },
  { id: 'extra', name: '奇经八脉' },
  { id: 'extra-points', name: '经外奇穴' }
]

// 确保数据正确加载
const allMeridians = computed(() => {
  if (selectedCategory.value === 'all') {
    return [...twelveMeridians, ...eightExtraMeridians, extraAcupoints]
  } else if (selectedCategory.value === 'twelve') {
    return twelveMeridians
  } else if (selectedCategory.value === 'extra') {
    return eightExtraMeridians
  } else if (selectedCategory.value === 'extra-points') {
    return [extraAcupoints]
  }
  return []
})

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

function selectCategory(categoryId: string) {
  selectedCategory.value = categoryId
}

function navigateToMeridianDetail(meridianId: number) {
  router.push(`/meridian/${meridianId}`)
}

function navigateToAcupoint(meridianId: number, acupointName: string) {
  router.push(`/meridian/${meridianId}/acupoint/${acupointName}`)
}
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
  cursor: pointer;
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

/* Meridian categories */
.meridian-categories {
  padding: 0 16px;
}

.category-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.category-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
}

.category-filters {
  display: flex;
  gap: 8px;
}

.filter-btn {
  padding: 6px 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--bg-card);
  color: var(--text-primary);
  font-size: 13px;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.filter-btn:hover {
  background: var(--primary-lighter);
  border-color: var(--primary);
}

.filter-btn.active {
  background: var(--primary);
  color: white;
  border-color: var(--primary);
}

/* Meridian grid */
.meridian-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.meridian-card {
  padding: 16px;
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-light);
  text-decoration: none;
  transition: all var(--transition-fast);
  cursor: pointer;
}

.meridian-card:hover {
  border-color: var(--border);
  box-shadow: var(--shadow-sm);
  transform: translateY(-2px);
}

.meridian-card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.meridian-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #6a1b9a, #9c27b0);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
}

.meridian-icon svg {
  width: 20px;
  height: 20px;
  color: white;
}

.meridian-info {
  flex: 1;
}

.meridian-name {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.meridian-alias {
  font-size: 12px;
  color: var(--text-hint);
}

.meridian-stats {
  display: flex;
  gap: 16px;
  margin-bottom: 12px;
}

.stat-item {
  flex: 1;
}

.stat-label {
  font-size: 11px;
  color: var(--text-hint);
  display: block;
  margin-bottom: 2px;
}

.stat-value {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.meridian-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.meridian-organ {
  font-size: 12px;
  color: var(--text-hint);
}

.meridian-arrow {
  width: 16px;
  height: 16px;
  color: var(--text-hint);
}
</style>