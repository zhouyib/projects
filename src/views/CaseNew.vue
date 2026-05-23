<template>
  <div class="page">
    <header class="page-header">
      <router-link to="/cases" class="header-back">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
      </router-link>
      <h1 class="page-header-title">新增病例</h1>
    </header>

    <form class="case-form" @submit.prevent="handleSubmit">
      <!-- Patient Info -->
      <div class="form-section">
        <h3 class="form-section-title">患者信息</h3>
        <div class="form-card">
          <div class="form-row">
            <div class="form-group flex-1">
              <label class="form-label">姓名</label>
              <input v-model="form.patientName" type="text" class="form-input" placeholder="患者姓名" required />
            </div>
            <div class="form-group" style="width: 100px;">
              <label class="form-label">年龄</label>
              <input v-model="form.age" type="number" class="form-input" placeholder="年龄" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">性别</label>
              <div class="form-radio-group">
                <label class="form-radio" :class="{ active: form.gender === '男' }">
                  <input v-model="form.gender" type="radio" value="男" />
                  <span>男</span>
                </label>
                <label class="form-radio" :class="{ active: form.gender === '女' }">
                  <input v-model="form.gender" type="radio" value="女" />
                  <span>女</span>
                </label>
              </div>
            </div>
            <div class="form-group flex-1">
              <label class="form-label">科室</label>
              <select v-model="form.department" class="form-input">
                <option>内科</option>
                <option>外科</option>
                <option>骨伤科</option>
                <option>妇科</option>
                <option>儿科</option>
                <option>针灸科</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">联系电话</label>
            <input v-model="form.phone" type="tel" class="form-input" placeholder="手机号码" />
          </div>
        </div>
      </div>

      <!-- Diagnosis -->
      <div class="form-section">
        <h3 class="form-section-title">诊断信息</h3>
        <div class="form-card">
          <div class="form-group">
            <label class="form-label">主诉</label>
            <textarea v-model="form.chiefComplaint" class="form-textarea" rows="2" placeholder="患者主要症状描述" required></textarea>
          </div>
          <div class="form-group">
            <label class="form-label">现病史</label>
            <textarea v-model="form.presentIllness" class="form-textarea" rows="3" placeholder="病情发展经过"></textarea>
          </div>
          <div class="form-group">
            <label class="form-label">既往史</label>
            <textarea v-model="form.pastHistory" class="form-textarea" rows="2" placeholder="既往病史"></textarea>
          </div>
          <div class="form-row">
            <div class="form-group flex-1">
              <label class="form-label">西医诊断</label>
              <input v-model="form.diagnosis" type="text" class="form-input" placeholder="西医诊断" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group flex-1">
              <label class="form-label">中医诊断</label>
              <input v-model="form.tcmDiagnosis" type="text" class="form-input" placeholder="中医诊断" required />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">辨证分型</label>
            <input v-model="form.syndrome" type="text" class="form-input" placeholder="如：痰热郁肺证" />
          </div>
        </div>
      </div>

      <!-- Treatment -->
      <div class="form-section">
        <h3 class="form-section-title">治疗方案</h3>
        <div class="form-card">
          <div class="form-group">
            <label class="form-label">治疗计划</label>
            <textarea v-model="form.treatmentPlan" class="form-textarea" rows="2" placeholder="治疗方案描述"></textarea>
          </div>
          <div class="form-group">
            <label class="form-label">处方</label>
            <textarea v-model="form.prescription" class="form-textarea" rows="2" placeholder="中药处方"></textarea>
          </div>
          <div class="form-group">
            <label class="form-label">治疗穴位</label>
            <input v-model="tagInput" type="text" class="form-input" placeholder="输入穴位名后按回车添加" @keydown.enter.prevent="addTag" />
            <div class="tag-list" v-if="form.treatmentTags.length > 0">
              <span class="tag" v-for="(tag, idx) in form.treatmentTags" :key="idx">
                {{ tag }}
                <button type="button" class="tag-remove" @click="removeTag(idx)">&times;</button>
              </span>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">状态</label>
            <div class="form-radio-group">
              <label class="form-radio" :class="{ active: form.status === 'treating' }">
                <input v-model="form.status" type="radio" value="treating" />
                <span>治疗中</span>
              </label>
              <label class="form-radio" :class="{ active: form.status === 'recovered' }">
                <input v-model="form.status" type="radio" value="recovered" />
                <span>已康复</span>
              </label>
              <label class="form-radio" :class="{ active: form.status === 'follow_up' }">
                <input v-model="form.status" type="radio" value="follow_up" />
                <span>随访中</span>
              </label>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">备注</label>
            <textarea v-model="form.notes" class="form-textarea" rows="2" placeholder="备注信息"></textarea>
          </div>
        </div>
      </div>

      <div class="form-actions">
        <button type="submit" class="btn btn-primary" style="flex: 1; padding: 14px;">
          保存病例
        </button>
        <router-link to="/cases" class="btn btn-outline" style="flex: 0 0 auto; padding: 14px 24px; text-decoration: none;">
          取消
        </router-link>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { addMedicalCase } from '@/data/medical'

const router = useRouter()
const tagInput = ref('')

const form = reactive({
  patientName: '',
  age: 30,
  gender: '男',
  phone: '',
  visitDate: new Date().toISOString().split('T')[0],
  department: '内科',
  doctor: '王医师',
  chiefComplaint: '',
  presentIllness: '',
  pastHistory: '',
  diagnosis: '',
  tcmDiagnosis: '',
  syndrome: '',
  prescription: '',
  treatmentTags: [] as string[],
  treatmentPlan: '',
  treatment: '',
  notes: '',
  status: 'treating' as 'treating' | 'recovered' | 'follow_up',
  followUp: '',
})

function addTag() {
  const val = tagInput.value.trim()
  if (val && !form.treatmentTags.includes(val)) {
    form.treatmentTags.push(val)
  }
  tagInput.value = ''
}

function removeTag(index: number) {
  form.treatmentTags.splice(index, 1)
}

function handleSubmit() {
  const newCase = addMedicalCase({
    patientName: form.patientName,
    patientAge: form.age,
    patientGender: form.gender,
    gender: form.gender,
    age: form.age,
    phone: form.phone,
    visitDate: form.visitDate,
    department: form.department,
    doctor: form.doctor,
    chiefComplaint: form.chiefComplaint,
    presentIllness: form.presentIllness,
    pastHistory: form.pastHistory,
    diagnosis: form.diagnosis,
    tcmDiagnosis: form.tcmDiagnosis,
    syndrome: form.syndrome,
    prescription: form.prescription,
    treatmentTags: form.treatmentTags,
    treatmentPlan: form.treatmentPlan,
    treatment: form.treatmentPlan,
    status: form.status,
    notes: form.notes,
    followUp: form.followUp,
  })
  router.push(`/case/${newCase.id}`)
}
</script>

<style scoped>
.case-form {
  padding: 0 16px 100px;
}

.form-section {
  margin-top: 16px;
}

.form-section-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 10px;
  padding: 0 4px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.form-section-title::before {
  content: '';
  width: 3px;
  height: 14px;
  background: var(--primary);
  border-radius: 2px;
}

.form-card {
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-light);
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-row {
  display: flex;
  gap: 12px;
}

.flex-1 {
  flex: 1;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-label {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-hint);
}

.form-input {
  padding: 10px 14px;
  border: 1.5px solid var(--border);
  border-radius: var(--radius-md);
  font-size: 14px;
  font-family: var(--font-cn);
  color: var(--text-primary);
  background: var(--bg);
  outline: none;
  transition: all var(--transition-fast);
}

.form-input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(180, 59, 59, 0.08);
}

.form-input::placeholder {
  color: var(--text-hint);
}

.form-textarea {
  padding: 10px 14px;
  border: 1.5px solid var(--border);
  border-radius: var(--radius-md);
  font-size: 14px;
  font-family: var(--font-cn);
  color: var(--text-primary);
  background: var(--bg);
  outline: none;
  transition: all var(--transition-fast);
  resize: vertical;
  min-height: 60px;
  line-height: 1.6;
}

.form-textarea:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(180, 59, 59, 0.08);
}

.form-textarea::placeholder {
  color: var(--text-hint);
}

.form-radio-group {
  display: flex;
  gap: 8px;
}

.form-radio {
  display: flex;
  align-items: center;
  padding: 7px 16px;
  border: 1.5px solid var(--border);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all var(--transition-fast);
  font-size: 13px;
  color: var(--text-secondary);
}

.form-radio input {
  display: none;
}

.form-radio.active {
  border-color: var(--primary);
  background: var(--primary-lighter);
  color: var(--primary);
  font-weight: 500;
}

.form-radio:hover {
  border-color: var(--primary-lighter);
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;
}

.tag-remove {
  background: none;
  border: none;
  color: inherit;
  font-size: 16px;
  cursor: pointer;
  margin-left: 4px;
  opacity: 0.7;
  line-height: 1;
}

.tag-remove:hover {
  opacity: 1;
}

.form-actions {
  display: flex;
  gap: 12px;
  margin-top: 24px;
}
</style>
