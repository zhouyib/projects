/**
 * AI 对话服务 - 可切换 mock / 真实 API
 *
 * 使用方式：
 *   import { aiChat } from '@/services/ai'
 *   const reply = await aiChat.sendMessage('我最近头痛')
 *
 * 切换到真实后端：
 *   1. 在 .env 中设置 VITE_AI_API_URL
 *   2. 将 useMock 改为 false，或在运行时调用 aiChat.setMock(false)
 */

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system'
  content: string
}

export interface AIChatResponse {
  content: string
  error?: string
}

interface AIChatService {
  sendMessage(messages: ChatMessage[]): Promise<AIChatResponse>
  setMock(value: boolean): void
}

// ─── Mock 实现 ───────────────────────────────────────────

const TCM_KNOWLEDGE: Record<string, string> = {
  头痛: '头痛在中医中有多种分型：风寒头痛表现为头痛连项、恶风畏寒；风热头痛表现为头痛而胀、甚则如裂；肝阳上亢头痛表现为头痛眩晕、心烦易怒。建议根据具体伴随症状辨证施治。',
  失眠: '失眠多与心神不宁有关。心脾两虚型表现为不易入睡、多梦易醒、心悸健忘；心肾不交型表现为心烦不寐、头晕耳鸣、腰膝酸软；肝郁化火型表现为烦躁不安、难以入睡。可尝试按摩神门、内关、三阴交等穴位。',
  胃痛: '胃痛常见分型：寒邪客胃表现为胃痛暴作、恶寒喜暖；饮食停滞表现为胃脘胀满、嗳腐吞酸；肝气犯胃表现为胃脘胀痛、痛连两胁。建议注意饮食规律，避免生冷辛辣。',
  咳嗽: '咳嗽分为外感和内伤两大类。风寒咳嗽表现为咳嗽声重、痰稀色白；风热咳嗽表现为咳嗽频剧、痰黄黏稠；阴虚咳嗽表现为干咳无痰、午后加重。可按摩肺俞、列缺、合谷等穴。',
}

function generateMockReply(messages: ChatMessage[]): AIChatResponse {
  const lastUserMsg = [...messages].reverse().find(m => m.role === 'user')
  if (!lastUserMsg) {
    return { content: '您好，我是中医智能问诊助手。请描述您的症状，我将为您进行辨证分析。' }
  }

  const text = lastUserMsg.content
  for (const [keyword, answer] of Object.entries(TCM_KNOWLEDGE)) {
    if (text.includes(keyword)) {
      return { content: answer }
    }
  }

  if (text.length < 5) {
    return { content: '请您更详细地描述一下症状，比如：头痛的部位、性质、持续时间、伴随症状等，这样我可以更准确地为您辨证分析。' }
  }

  return {
    content: `根据您描述的症状，初步分析如下：\n\n1. **证型判断**：需结合舌象、脉象进一步确认\n2. **调理建议**：建议注意休息，饮食清淡，保持心情舒畅\n3. **穴位参考**：可按摩合谷、足三里等保健穴位\n\n如需进一步诊断，建议到正规中医医疗机构就诊。您可以补充舌象、脉象等信息，我可以做更精确的辨证。`,
  }
}

// ─── 真实 API 实现 ───────────────────────────────────────

async function sendToAPI(messages: ChatMessage[]): Promise<AIChatResponse> {
  const apiUrl = import.meta.env.VITE_AI_API_URL as string | undefined

  if (!apiUrl) {
    return { content: '', error: '未配置 AI API 地址，请在 .env 中设置 VITE_AI_API_URL' }
  }

  try {
    const res = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages }),
    })

    if (!res.ok) {
      return { content: '', error: `API 请求失败: ${res.status} ${res.statusText}` }
    }

    const data = await res.json()
    return { content: data.content ?? data.reply ?? data.message ?? JSON.stringify(data) }
  } catch (e) {
    return { content: '', error: `网络错误: ${(e as Error).message}` }
  }
}

// ─── 服务实例 ─────────────────────────────────────────────

let useMock = true

export const aiChat: AIChatService = {
  async sendMessage(messages: ChatMessage[]): Promise<AIChatResponse> {
    if (useMock) {
      // 模拟网络延迟
      await new Promise(r => setTimeout(r, 600 + Math.random() * 800))
      return generateMockReply(messages)
    }
    return sendToAPI(messages)
  },

  setMock(value: boolean) {
    useMock = value
  },
}
