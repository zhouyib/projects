<template>
  <div class="page">
    <header class="page-header">
      <h1 class="page-header-title">AI 智能问诊</h1>
      <span class="page-header-sub">症状分析 · 体质辨识</span>
    </header>

    <!-- Intro -->
    <div class="intro-card">
      <div class="intro-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/>
          <rect x="9" y="3" width="6" height="4" rx="1"/>
          <path d="M9 14l2 2 4-4"/>
        </svg>
      </div>
      <div class="intro-text">
        <h3 class="intro-title">智能中医问诊</h3>
        <p class="intro-desc">描述您的症状，系统将通过中医辨证分析，为您提供体质辨识和调理建议</p>
      </div>
    </div>

    <!-- Symptoms input -->
    <div class="input-card">
      <h3 class="input-card-title">请描述您的症状</h3>

      <div class="symptom-chips">
        <button
          v-for="symptom in commonSymptoms"
          :key="symptom"
          class="symptom-chip"
          :class="{ selected: selectedSymptoms.includes(symptom) }"
          @click="toggleSymptom(symptom)"
        >{{ symptom }}</button>
      </div>

      <textarea
        v-model="symptomText"
        class="symptom-input"
        rows="4"
        placeholder="或在此详细描述您的症状，如：最近三天头痛，伴有发热、咽喉肿痛，咳嗽有黄痰..."
      ></textarea>

      <!-- Other info -->
      <div class="extra-fields">
        <div class="extra-row">
          <span class="extra-label">舌象</span>
          <div class="extra-options">
            <button v-for="opt in tongueOptions" :key="opt" class="extra-chip" :class="{ selected: tongue === opt }" @click="tongue = opt">{{ opt }}</button>
          </div>
        </div>
        <div class="extra-row">
          <span class="extra-label">脉象</span>
          <div class="extra-options">
            <button v-for="opt in pulseOptions" :key="opt" class="extra-chip" :class="{ selected: pulse === opt }" @click="pulse = opt">{{ opt }}</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Diagnosis result -->
    <div class="result-card" v-if="showResult">
      <div class="result-header">
        <div class="result-header-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
        </div>
        <h3 class="result-header-title">辨证分析结果</h3>
      </div>

      <div class="result-body">
        <div class="result-item">
          <span class="result-label">体质类型</span>
          <span class="result-value">{{ result.constitution }}</span>
        </div>
        <div class="result-item">
          <span class="result-label">辨证分型</span>
          <span class="result-value">{{ result.syndrome }}</span>
        </div>
        <div class="result-item">
          <span class="result-label">调理原则</span>
          <span class="result-value">{{ result.principle }}</span>
        </div>
        <div class="result-item result-item-full">
          <span class="result-label">建议</span>
          <p class="result-text">{{ result.suggestion }}</p>
        </div>
      </div>
    </div>

    <div class="diag-actions">
      <button class="btn btn-primary" style="flex: 1; padding: 14px;" @click="startDiagnosis">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 16px; height: 16px;">
          <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
          <polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
        {{ showResult ? '重新问诊' : '开始辨证' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

const symptomText = ref('')
const selectedSymptoms = ref<string[]>([])
const tongue = ref('')
const pulse = ref('')
const showResult = ref(false)

const result = reactive({
  constitution: '',
  syndrome: '',
  principle: '',
  suggestion: '',
})

const commonSymptoms = [
  '头痛', '发热', '咳嗽', '咽喉痛', '鼻塞', '流涕',
  '胃痛', '腹胀', '便秘', '腹泻', '食欲不振',
  '失眠', '心悸', '乏力', '头晕', '耳鸣',
  '腰痛', '关节痛', '肩颈痛', '四肢麻木',
  '口干', '口苦', '自汗', '盗汗',
]

const tongueOptions = ['淡红舌薄白苔', '红舌黄苔', '紫暗舌瘀斑', '齿痕舌胖大', '裂纹舌', '腻苔', '少苔']
const pulseOptions = ['浮脉', '沉脉', '数脉', '迟脉', '滑脉', '涩脉', '弦脉', '细脉', '洪脉', '弱脉']

function toggleSymptom(symptom: string) {
  const idx = selectedSymptoms.value.indexOf(symptom)
  if (idx > -1) {
    selectedSymptoms.value.splice(idx, 1)
  } else {
    selectedSymptoms.value.push(symptom)
  }
}

function startDiagnosis() {
  // Simulate AI diagnosis
  const hasHeat = selectedSymptoms.value.some(s => ['发热', '咽喉痛', '口干', '口苦', '咳嗽'].includes(s))
  const hasCold = selectedSymptoms.value.some(s => ['鼻塞', '流涕', '头痛'].includes(s))
  const hasDeficiency = selectedSymptoms.value.some(s => ['乏力', '头晕', '失眠', '心悸', '自汗'].includes(s))

  if (hasHeat && hasDeficiency) {
    result.constitution = '阴虚体质'
    result.syndrome = '阴虚火旺证'
    result.principle = '滋阴降火'
    result.suggestion = '建议食用百合、银耳、枸杞等滋阴食物，避免辛辣燥热之品，保持规律作息，避免熬夜。可按摩太溪、三阴交、涌泉等穴位。'
  } else if (hasHeat) {
    result.constitution = '阳盛体质'
    result.syndrome = '热证'
    result.principle = '清热泻火'
    result.suggestion = '建议多饮水，食用绿豆、苦瓜、西瓜等清热食物，避免辛辣油腻。可按摩合谷、曲池、大椎等穴位。'
  } else if (hasCold) {
    result.constitution = '阳虚体质'
    result.syndrome = '风寒表证'
    result.principle = '疏风散寒'
    result.suggestion = '建议注意保暖，食用生姜、葱白、红糖等温热食物，可艾灸大椎、足三里、关元等穴位，微微出汗为佳。'
  } else if (hasDeficiency) {
    result.constitution = '气虚体质'
    result.syndrome = '气血两虚证'
    result.principle = '补气养血'
    result.suggestion = '建议食用黄芪、党参、红枣、桂圆等补气养血食材，适当运动如太极、八段锦，避免过度劳累。可按摩足三里、气海、血海等穴位。'
  } else {
    result.constitution = '平和体质'
    result.syndrome = '无明显偏颇'
    result.principle = '调和阴阳'
    result.suggestion = '目前体质状态良好，建议继续保持规律作息，均衡饮食，适度运动。顺四时养生，春养肝、夏养心、秋养肺、冬养肾。'
  }
  showResult.value = true
}
</script>

<style scoped>
.intro-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  margin: 8px 16px;
  padding: 18px;
  background: linear-gradient(135deg, #fce8e6, #fff5f0);
  border-radius: var(--radius-lg);
  border: 1px solid rgba(180, 59, 59, 0.1);
}

.intro-icon {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-md);
  background: var(--primary);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: white;
}

.intro-icon svg {
  width: 22px;
  height: 22px;
}

.intro-text {
  flex: 1;
}

.intro-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.intro-desc {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.6;
}

/* Input card */
.input-card {
  margin: 12px 16px;
  padding: 20px;
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-light);
}

.input-card-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.symptom-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.symptom-chip {
  padding: 6px 14px;
  border-radius: var(--radius-full);
  border: 1.5px solid var(--border);
  background: var(--bg);
  font-size: 13px;
  font-family: var(--font-cn);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.symptom-chip:hover {
  border-color: var(--primary-lighter);
  color: var(--primary);
}

.symptom-chip.selected {
  border-color: var(--primary);
  background: var(--primary-lighter);
  color: var(--primary);
  font-weight: 500;
}

.symptom-input {
  width: 100%;
  padding: 12px 14px;
  border: 1.5px solid var(--border);
  border-radius: var(--radius-md);
  font-size: 14px;
  font-family: var(--font-cn);
  color: var(--text-primary);
  background: var(--bg);
  outline: none;
  transition: all var(--transition-fast);
  resize: vertical;
  line-height: 1.6;
}

.symptom-input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(180, 59, 59, 0.08);
}

.symptom-input::placeholder {
  color: var(--text-hint);
}

/* Extra fields */
.extra-fields {
  margin-top: 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.extra-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.extra-label {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-hint);
}

.extra-options {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.extra-chip {
  padding: 5px 12px;
  border-radius: var(--radius-full);
  border: 1.5px solid var(--border);
  background: var(--bg);
  font-size: 12px;
  font-family: var(--font-cn);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.extra-chip:hover {
  border-color: var(--accent-light);
  color: var(--accent);
}

.extra-chip.selected {
  border-color: var(--accent);
  background: var(--accent-lighter);
  color: var(--accent);
  font-weight: 500;
}

/* Result card */
.result-card {
  margin: 12px 16px;
  padding: 20px;
  background: linear-gradient(135deg, #faf3e0, #fffbf5);
  border-radius: var(--radius-lg);
  border: 1px solid rgba(193, 154, 75, 0.2);
}

.result-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.result-header-icon {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-full);
  background: var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.result-header-icon svg {
  width: 18px;
  height: 18px;
}

.result-header-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
}

.result-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.result-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  background: rgba(255, 255, 255, 0.7);
  border-radius: var(--radius-md);
}

.result-item-full {
  flex-direction: column;
  align-items: flex-start;
}

.result-label {
  font-size: 12px;
  color: var(--text-hint);
  min-width: 64px;
  flex-shrink: 0;
}

.result-value {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.result-text {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.8;
  margin-top: 4px;
}

.diag-actions {
  padding: 0 16px 80px;
  display: flex;
  gap: 12px;
}
</style>
