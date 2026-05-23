// 穴位类型（使用索引签名，兼容不同JSON结构）
export interface Acupoint {
  序号: string | number
  穴名: string
  国际编号: string
  特定穴?: string
  出处?: string
  穴名解?: string
  标准定位?: string
  定位?: string  // 部分JSON使用"定位"而非"标准定位"
  简便取穴技巧?: string
  解剖层次?: string
  主治概述: string
  操作_针刺: string
  操作_艾灸: string
  操作_按摩?: string
  配穴方案?: string
  临床经典应用?: string
  临床应用拓展?: string
  安全警示?: string
  // 兼容不同命名 - 穴位详情页使用的字段
  针刺方法?: string
  艾灸方法?: string
  按摩方法?: string
  // 兼容不同命名
  [key: string]: string | number | undefined
}

// 经络类型
export interface Meridian {
  id: number
  name: string
  alias: string // 别名
  organ: string // 所属脏腑
  route: string // 循行路线
  symptoms: string[] // 主治病症
  points: Acupoint[] // 穴位列表
  pointCount: number // 穴位数量
}

// 病例类型
export interface MedicalCase {
  id: number
  patientName: string
  patientAge?: number  // 患者年龄（兼容旧数据）
  patientGender?: string  // 患者性别（兼容旧数据）
  gender: string  // 性别
  age: number  // 年龄
  phone: string  // 联系电话
  visitDate: string  // 就诊日期
  department: string  // 科室
  doctor: string  // 主治医师
  chiefComplaint: string // 主诉
  presentIllness: string // 现病史
  pastHistory: string // 既往史
  diagnosis: string // 西医诊断
  tcmDiagnosis: string // 中医诊断
  syndrome: string // 辨证分型
  prescription: string // 处方
  treatmentTags: string[] // 治疗穴位标签
  treatmentPlan: string // 治疗计划
  treatment: string // 治疗方案（兼容旧数据）
  status: 'treating' | 'recovered' | 'follow_up' // 状态
  followUps?: { date: string; content: string }[] // 随访记录
  notes: string // 备注
  followUp?: string // 随访记录（兼容旧数据）
}
