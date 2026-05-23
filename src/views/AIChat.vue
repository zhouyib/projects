<template>
  <div class="page chat-page">
    <header class="page-header">
      <h1 class="page-header-title">AI 智能问诊</h1>
      <span class="page-header-sub">中医辨证 · 智能分析</span>
    </header>

    <div class="chat-messages" ref="messagesRef">
      <!-- 系统欢迎消息 -->
      <div class="msg-row assistant" v-if="messages.length === 0">
        <div class="msg-avatar ai-avatar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2a4 4 0 014 4v1a1 1 0 001 1h1a4 4 0 010 8h-1a1 1 0 00-1 1v1a4 4 0 01-8 0v-1a1 1 0 00-1-1H6a4 4 0 010-8h1a1 1 0 001-1V6a4 4 0 014-4z"/>
            <circle cx="9" cy="10" r="1" fill="currentColor" stroke="none"/>
            <circle cx="15" cy="10" r="1" fill="currentColor" stroke="none"/>
          </svg>
        </div>
        <div class="msg-bubble assistant-bubble welcome-bubble">
          <p>您好，我是中医智能问诊助手 🩺</p>
          <p>请描述您的症状，我将为您进行辨证分析。您也可以点击下方快捷标签快速提问。</p>
        </div>
      </div>

      <!-- 对话消息 -->
      <div
        v-for="(msg, idx) in messages"
        :key="idx"
        class="msg-row"
        :class="msg.role"
      >
        <div v-if="msg.role === 'assistant'" class="msg-avatar ai-avatar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2a4 4 0 014 4v1a1 1 0 001 1h1a4 4 0 010 8h-1a1 1 0 00-1 1v1a4 4 0 01-8 0v-1a1 1 0 00-1-1H6a4 4 0 010-8h1a1 1 0 001-1V6a4 4 0 014-4z"/>
            <circle cx="9" cy="10" r="1" fill="currentColor" stroke="none"/>
            <circle cx="15" cy="10" r="1" fill="currentColor" stroke="none"/>
          </svg>
        </div>
        <div class="msg-bubble" :class="msg.role + '-bubble'">
          <span class="msg-text">{{ msg.content }}</span>
          <span v-if="msg.error" class="msg-error">{{ msg.error }}</span>
        </div>
        <div v-if="msg.role === 'user'" class="msg-avatar user-avatar">
          <span>医</span>
        </div>
      </div>

      <!-- 正在输入指示 -->
      <div v-if="loading" class="msg-row assistant">
        <div class="msg-avatar ai-avatar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2a4 4 0 014 4v1a1 1 0 001 1h1a4 4 0 010 8h-1a1 1 0 00-1 1v1a4 4 0 01-8 0v-1a1 1 0 00-1-1H6a4 4 0 010-8h1a1 1 0 001-1V6a4 4 0 014-4z"/>
            <circle cx="9" cy="10" r="1" fill="currentColor" stroke="none"/>
            <circle cx="15" cy="10" r="1" fill="currentColor" stroke="none"/>
          </svg>
        </div>
        <div class="msg-bubble assistant-bubble typing-bubble">
          <div class="typing-dots">
            <span></span><span></span><span></span>
          </div>
        </div>
      </div>
    </div>

    <!-- 快捷提问标签 -->
    <div class="quick-chips" v-if="messages.length === 0">
      <button
        v-for="chip in quickChips"
        :key="chip"
        class="quick-chip"
        @click="sendQuick(chip)"
      >{{ chip }}</button>
    </div>

    <!-- 输入栏 -->
    <div class="chat-input-bar">
      <input
        v-model="inputText"
        class="chat-input"
        placeholder="描述您的症状..."
        @keydown.enter="send"
        :disabled="loading"
      />
      <button class="send-btn" @click="send" :disabled="loading || !inputText.trim()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="22" y1="2" x2="11" y2="13"/>
          <polygon points="22 2 15 22 11 13 2 9 22 2"/>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick } from 'vue'
import { aiChat, type ChatMessage } from '@/services/ai'

interface DisplayMessage extends ChatMessage {
  error?: string
}

const messages = ref<DisplayMessage[]>([])
const inputText = ref('')
const loading = ref(false)
const messagesRef = ref<HTMLElement | null>(null)

const quickChips = [
  '我最近经常头痛',
  '晚上失眠多梦',
  '胃痛不舒服',
  '咳嗽有痰',
  '腰酸乏力',
  '手脚冰凉',
]

function scrollToBottom() {
  nextTick(() => {
    if (messagesRef.value) {
      messagesRef.value.scrollTop = messagesRef.value.scrollHeight
    }
  })
}

async function send() {
  const text = inputText.value.trim()
  if (!text || loading.value) return

  messages.value.push({ role: 'user', content: text })
  inputText.value = ''
  loading.value = true
  scrollToBottom()

  const chatHistory: ChatMessage[] = messages.value.map(m => ({
    role: m.role,
    content: m.content,
  }))

  chatHistory.unshift({
    role: 'system',
    content: '你是一位经验丰富的中医师，擅长通过四诊合参进行辨证论治。请根据用户的症状描述，给出中医辨证分析和调理建议。回答要专业但易懂，适当提及经络穴位和食疗建议。',
  })

  const reply = await aiChat.sendMessage(chatHistory)

  messages.value.push({
    role: 'assistant',
    content: reply.content,
    error: reply.error,
  })
  loading.value = false
  scrollToBottom()
}

function sendQuick(text: string) {
  inputText.value = text
  send()
}
</script>

<style scoped>
.chat-page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
}

.page-header {
  padding: 16px 20px 12px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-light);
  flex-shrink: 0;
}

.page-header-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
}

.page-header-sub {
  font-size: 12px;
  color: var(--text-hint);
  margin-top: 2px;
  display: block;
}

/* 消息区域 */
.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 12px 16px 8px;
  -webkit-overflow-scrolling: touch;
}

.msg-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 16px;
}

.msg-row.user {
  justify-content: flex-end;
}

.msg-avatar {
  width: 34px;
  height: 34px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-size: 13px;
  font-weight: 600;
}

.ai-avatar {
  background: linear-gradient(135deg, var(--primary), #d4544a);
  color: white;
}

.ai-avatar svg {
  width: 18px;
  height: 18px;
}

.user-avatar {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
}

.msg-bubble {
  max-width: 75%;
  padding: 12px 16px;
  border-radius: 18px;
  font-size: 14px;
  line-height: 1.7;
  word-break: break-word;
}

.assistant-bubble {
  background: var(--bg-card);
  border: 1px solid var(--border-light);
  border-top-left-radius: 4px;
  color: var(--text-primary);
}

.user-bubble {
  background: linear-gradient(135deg, var(--primary), #c94040);
  color: white;
  border-top-right-radius: 4px;
}

.welcome-bubble p {
  margin: 0 0 8px;
}

.welcome-bubble p:last-child {
  margin-bottom: 0;
}

.msg-text {
  white-space: pre-wrap;
}

.msg-error {
  display: block;
  margin-top: 6px;
  font-size: 12px;
  color: #e53935;
  opacity: 0.9;
}

/* 打字指示器 */
.typing-bubble {
  padding: 14px 20px;
}

.typing-dots {
  display: flex;
  gap: 5px;
  align-items: center;
}

.typing-dots span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--text-hint);
  animation: typing-bounce 1.2s infinite;
}

.typing-dots span:nth-child(2) { animation-delay: 0.2s; }
.typing-dots span:nth-child(3) { animation-delay: 0.4s; }

@keyframes typing-bounce {
  0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
  30% { transform: translateY(-6px); opacity: 1; }
}

/* 快捷标签 */
.quick-chips {
  padding: 0 16px 8px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  flex-shrink: 0;
}

.quick-chip {
  padding: 7px 14px;
  border-radius: var(--radius-full);
  border: 1.5px solid var(--border);
  background: var(--bg);
  font-size: 13px;
  font-family: var(--font-cn);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.quick-chip:hover {
  border-color: var(--primary-lighter);
  color: var(--primary);
  background: var(--primary-lighter);
}

/* 输入栏 */
.chat-input-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  padding-bottom: calc(10px + env(safe-area-inset-bottom, 0));
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-top: 1px solid var(--border-light);
  flex-shrink: 0;
}

.chat-input {
  flex: 1;
  padding: 12px 16px;
  border: 1.5px solid var(--border);
  border-radius: var(--radius-full);
  font-size: 14px;
  font-family: var(--font-cn);
  color: var(--text-primary);
  background: var(--bg);
  outline: none;
  transition: all var(--transition-fast);
}

.chat-input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(180, 59, 59, 0.08);
}

.chat-input::placeholder {
  color: var(--text-hint);
}

.chat-input:disabled {
  opacity: 0.6;
}

.send-btn {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-full);
  border: none;
  background: linear-gradient(135deg, var(--primary), #c94040);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all var(--transition-fast);
  flex-shrink: 0;
}

.send-btn:hover:not(:disabled) {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(180, 59, 59, 0.3);
}

.send-btn:disabled {
  opacity: 0.5;
  cursor: default;
}

.send-btn svg {
  width: 20px;
  height: 20px;
  margin-left: 2px;
}
</style>
