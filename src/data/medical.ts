import type { Meridian, Acupoint, MedicalCase } from '@/types'

// 导入所有经络JSON数据
import 手太阴肺经 from './meridians/手太阴肺经.json'
import 手阳明大肠经 from './meridians/手阳明大肠经.json'
import 足阳明胃经 from './meridians/足阳明胃经.json'
import 足太阴脾经 from './meridians/足太阴脾经.json'
import 手少阴心经 from './meridians/手少阴心经.json'
import 手太阳小肠经 from './meridians/手太阳小肠经.json'
import 足太阳膀胱经 from './meridians/足太阳膀胱经.json'
import 足少阴肾经 from './meridians/足少阴肾经.json'
import 手厥阴心包经 from './meridians/手厥阴心包经.json'
import 手少阳三焦经 from './meridians/手少阳三焦经.json'
import 足少阳胆经 from './meridians/足少阳胆经.json'
import 足厥阴肝经 from './meridians/足厥阴肝经.json'
import 督脉 from './meridians/督脉.json'
import 任脉 from './meridians/任脉.json'
import 冲脉 from './meridians/冲脉.json'
import 带脉 from './meridians/带脉.json'
import 阴维脉 from './meridians/阴维脉.json'
import 阳维脉 from './meridians/阳维脉.json'
import 阴跷脉 from './meridians/阴跷脉.json'
import 阳跷脉 from './meridians/阳跷脉.json'
import 经外奇穴 from './meridians/经外奇穴.json'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type RawData = any

// 标准化穴位数据
function normalizeAcupoint(point: RawData): Acupoint {
  const getPeiXueFangAn = (): string => {
    const keys = Object.keys(point)
    const peiXueKey = keys.find(k => k.includes('配穴方案'))
    return peiXueKey ? point[peiXueKey] : ''
  }
  
  return {
    序号: point.序号,
    穴名: point.穴名,
    国际编号: point.国际编号 || '',
    特定穴: point.特定穴 || point.类别 || '无',
    出处: point.出处 || '',
    穴名解: point.穴名解 || point.穴位概述 || '',
    标准定位: point.标准定位 || point.定位 || '',
    简便取穴技巧: point.简便取穴技巧 || '',
    解剖层次: point.解剖层次 || '',
    主治概述: point.主治概述 || '',
    操作_针刺: point.操作_针刺 || '',
    操作_艾灸: point.操作_艾灸 || '',
    操作_按摩: point.操作_按摩 || point['操作_按摩/其他'] || '',
    配穴方案: getPeiXueFangAn(),
    临床经典应用: point.临床经典应用 || '',
    临床应用拓展: point.临床应用拓展 || '',
    安全警示: point.安全警示 || ''
  }
}

// 创建经络数据
function createMeridian(
  id: number,
  name: string,
  alias: string,
  organ: string,
  route: string,
  symptoms: string[],
  rawData: RawData
): Meridian {
  const points = (rawData as RawData[]).map(normalizeAcupoint)
  return {
    id,
    name,
    alias,
    organ,
    route,
    symptoms,
    points,
    pointCount: points.length
  }
}

// 十二经脉数据
export const twelveMeridians: Meridian[] = [
  createMeridian(1, '手太阴肺经', '肺经', '肺', 
    '起于中焦，下络大肠，还循胃口，上膈属肺，从肺系横出腋下，下循臑内，行少阴心主之前，下肘中，循臂内上骨下廉，入寸口，上鱼，循鱼际，出大指之端。',
    ['咳嗽', '气喘', '胸部胀满', '咽喉肿痛', '肩背痛', '手臂内侧痛'], 手太阴肺经),
  createMeridian(2, '手阳明大肠经', '大肠经', '大肠',
    '起于大指次指之端，循指上廉，出合谷两骨之间，上入两筋之中，循臂上廉，入肘外廉，上臑外前廉，上肩，出髃骨之前廉，上出于柱骨之会上，下入缺盆，络肺，下膈，属大肠。',
    ['牙痛', '咽喉肿痛', '鼻衄', '口眼歪斜', '腹痛', '便秘', '上肢麻木'], 手阳明大肠经),
  createMeridian(3, '足阳明胃经', '胃经', '胃',
    '起于鼻交頞中，旁约太阳之脉，下循鼻外，入上齿中，还出挟口，环唇，下交承浆，却循颐后下廉，出大迎，循颊车，上耳前，过客主人，循发际，至额颅。',
    ['胃痛', '腹胀', '消化不良', '牙痛', '口眼歪斜', '咽喉肿痛', '下肢痿痹'], 足阳明胃经),
  createMeridian(4, '足太阴脾经', '脾经', '脾',
    '起于大指之端，循指内侧白肉际，过核骨后，上内踝前廉，上踹内，循胫骨后，交出厥阴之前，上膝股内前廉，入腹，属脾，络胃，上膈，挟咽，连舌本，散舌下。',
    ['腹胀', '泄泻', '水肿', '月经不调', '崩漏', '下肢内侧痛'], 足太阴脾经),
  createMeridian(5, '手少阴心经', '心经', '心',
    '起于心中，出属心系，下膈，络小肠。其支者，从心系，上挟咽，系目系。其直者，复从心系，却上肺，下出腋下，下循臑内后廉，行太阴心主之后，下肘内，循臂内后廉，抵掌后锐骨之端，入掌内后廉，循小指之内，出其端。',
    ['心痛', '心悸', '失眠', '健忘', '癫狂', '胸胁痛'], 手少阴心经),
  createMeridian(6, '手太阳小肠经', '小肠经', '小肠',
    '起于小指之端，循手外侧上腕，出踝中，直上循臂骨下廉，出肘内侧两筋之间，上循臑外后廉，出肩解，绕肩胛，交肩上，入缺盆，络心，循咽，下膈，抵胃，属小肠。',
    ['耳聋', '耳鸣', '咽喉肿痛', '肩背痛', '项强', '上肢麻木'], 手太阳小肠经),
  createMeridian(7, '足太阳膀胱经', '膀胱经', '膀胱',
    '起于目内眦，上额，交巅。其支者，从巅至耳上角。其直者，从巅入络脑，还出别下项，循肩髆内，挟脊，抵腰中，入循膂，络肾，属膀胱。',
    ['头痛', '项强', '腰背痛', '遗尿', '小便不利', '癫狂', '目疾'], 足太阳膀胱经),
  createMeridian(8, '足少阴肾经', '肾经', '肾',
    '起于小指之下，邪走足心，出于然谷之下，循内踝之后，别入跟中，以上踹内，出腘内廉，上股内后廉，贯脊，属肾，络膀胱。',
    ['遗精', '阳痿', '月经不调', '小便不利', '水肿', '腰痛', '耳鸣'], 足少阴肾经),
  createMeridian(9, '手厥阴心包经', '心包经', '心包',
    '起于胸中，出属心包络，下膈，历络三焦。其支者，循胸出胁，下腋三寸，上抵腋下，循臑内，行太阴少阴之间，入肘中，下臂，行两筋之间，入掌中，循中指，出其端。',
    ['心痛', '心悸', '胸闷', '癫狂', '腋肿', '上肢挛急'], 手厥阴心包经),
  createMeridian(10, '手少阳三焦经', '三焦经', '三焦',
    '起于小指次指之端，上出两指之间，循手表腕，出臂外两骨之间，上贯肘，循臑外，上肩，而交出足少阳之后，入缺盆，布膻中，散络心包，下膈，遍属三焦。',
    ['耳聋', '耳鸣', '咽喉肿痛', '肩背痛', '上肢挛急', '头痛'], 手少阳三焦经),
  createMeridian(11, '足少阳胆经', '胆经', '胆',
    '起于目锐眦，上抵头角，下耳后，循颈，行手少阳之前，至肩上，却交出手少阳之后，入缺盆。其支者，从耳后入耳中，出走耳前，至目锐眦后。',
    ['头痛', '目疾', '耳鸣', '胁痛', '口苦', '下肢痿痹'], 足少阳胆经),
  createMeridian(12, '足厥阴肝经', '肝经', '肝',
    '起于大指丛毛之际，上循足跗上廉，去内踝一寸，上踝八寸，交出太阴之后，上腘内廉，循股阴，入毛中，过阴器，抵小腹，挟胃，属肝，络胆，上贯膈，布胁肋，循喉咙之后，上入颃颡，连目系，上出额，与督脉会于巅。',
    ['头痛', '眩晕', '月经不调', '疝气', '胁痛', '目疾'], 足厥阴肝经)
]

// 奇经八脉数据
export const eightExtraMeridians: Meridian[] = [
  createMeridian(13, '督脉', '阳脉之海', '督脉',
    '起于下极之腧，并于脊里，上至风府，入属于脑，上巅，循额，至鼻柱。',
    ['脊柱强痛', '角弓反张', '癫痫', '头痛', '项强', '眩晕'], 督脉),
  createMeridian(14, '任脉', '阴脉之海', '任脉',
    '起于中极之下，以上毛际，循腹里，上关元，至咽喉，上颐，循面，入目。',
    ['疝气', '带下', '月经不调', '遗精', '不孕', '腹痛'], 任脉),
  createMeridian(15, '冲脉', '十二经脉之海', '冲脉',
    '起于气街，并少阴之经，挟脐上行，至胸中而散。',
    ['月经不调', '崩漏', '不孕', '气逆', '腹痛'], 冲脉),
  createMeridian(16, '带脉', '约束诸经', '带脉',
    '起于季胁，回身一周。',
    ['带下', '月经不调', '腹痛', '腰痛', '下肢痿痹'], 带脉),
  createMeridian(17, '阴维脉', '维络诸阴', '阴维脉',
    '起于诸阴交，其脉气发于小腿内侧足少阴肾经筑宾穴，上沿腿内侧，上入少腹，会于任脉，上胸膈，挟咽，与任脉会于天突、廉泉。',
    ['心痛', '胃痛', '胸腹痛', '忧郁'], 阴维脉),
  createMeridian(18, '阳维脉', '维络诸阳', '阳维脉',
    '起于诸阳会，其脉气发于足太阳金门穴，上沿腿外侧，经躯干后外侧，上肩，至颈部，会于督脉。',
    ['恶寒发热', '头痛', '目眩', '肩背痛'], 阳维脉),
  createMeridian(19, '阴跷脉', '司眼睑开合', '阴跷脉',
    '起于足跟内侧照海穴，上沿腿内侧，经前阴，上沿腹胸，至人迎，入属于脑。',
    ['失眠', '嗜睡', '癫痫', '下肢痿痹'], 阴跷脉),
  createMeridian(20, '阳跷脉', '司运动', '阳跷脉',
    '起于足跟外侧申脉穴，上沿腿外侧，经躯干后外侧，上肩，至颈部，入属于脑。',
    ['失眠', '癫痫', '下肢痿痹', '头痛'], 阳跷脉)
]

// 经外奇穴
export const extraAcupoints: Meridian = createMeridian(
  21, '经外奇穴', '奇穴', '经外',
  '不归属于十四经脉的穴位，多为临床经验穴。',
  ['各种病症'], 经外奇穴
)

// 所有经络数据
export const allMeridians: Meridian[] = [...twelveMeridians, ...eightExtraMeridians, extraAcupoints]

// 根据ID获取经络
export function getMeridianById(id: number | string): Meridian | undefined {
  const numId = typeof id === 'string' ? parseInt(id, 10) : id
  return allMeridians.find(m => m.id === numId)
}

// 获取经络的所有穴位
export function getMeridianAcupoints(meridianId: number | string): Acupoint[] {
  const meridian = getMeridianById(meridianId)
  return meridian ? meridian.points : []
}

// 获取所有穴位（带经络信息）
export function getAllAcupoints(): { meridian: Meridian; acupoint: Acupoint }[] {
  const results: { meridian: Meridian; acupoint: Acupoint }[] = []
  allMeridians.forEach(meridian => {
    meridian.points.forEach(acupoint => {
      results.push({ meridian, acupoint })
    })
  })
  return results
}

// 根据经络ID和穴位名获取穴位
export function getAcupointById(meridianId: number | string, acupointName: string): Acupoint | null {
  const meridian = getMeridianById(meridianId)
  if (!meridian) return null
  return meridian.points.find(p => p.穴名 === acupointName) || null
}

// 根据名称搜索经络
export function searchMeridians(keyword: string): Meridian[] {
  if (!keyword) return allMeridians
  return allMeridians.filter(m => 
    m.name.includes(keyword) || 
    m.alias.includes(keyword) || 
    m.organ.includes(keyword)
  )
}

// 搜索穴位
export function searchAcupoints(keyword: string): { meridian: Meridian; acupoint: Acupoint }[] {
  if (!keyword) return []
  const results: { meridian: Meridian; acupoint: Acupoint }[] = []
  
  allMeridians.forEach(meridian => {
    meridian.points.forEach(acupoint => {
      if (
        acupoint.穴名.includes(keyword) || 
        (acupoint.国际编号 && acupoint.国际编号.toLowerCase().includes(keyword.toLowerCase())) ||
        acupoint.主治概述.includes(keyword)
      ) {
        results.push({ meridian, acupoint })
      }
    })
  })
  
  return results
}

// 模拟病例数据
export const medicalCases: MedicalCase[] = [
  {
    id: 1,
    patientName: '张三',
    patientAge: 45,
    patientGender: '男',
    gender: '男',
    age: 45,
    phone: '13800138001',
    visitDate: '2024-01-15',
    department: '内科',
    doctor: '王医师',
    chiefComplaint: '反复咳嗽、咳痰3年，加重伴气喘1周',
    presentIllness: '患者3年前开始出现咳嗽、咳痰，每年冬春季节发作，持续约3个月。近1周症状加重，伴气喘、胸闷。',
    pastHistory: '吸烟史20年，否认高血压、糖尿病病史。',
    diagnosis: '慢性支气管炎急性发作',
    tcmDiagnosis: '咳嗽',
    syndrome: '痰热郁肺证',
    prescription: '麻杏石甘汤加减：麻黄10g、杏仁12g、石膏30g、甘草6g、黄芩12g、鱼腥草30g',
    treatmentTags: ['肺俞', '尺泽', '列缺', '合谷'],
    treatmentPlan: '针刺治疗，每日1次，每次30分钟，7次为一疗程',
    treatment: '针刺肺俞、尺泽、列缺、合谷，每日1次，每次30分钟',
    status: 'treating',
    notes: '患者有吸烟史20年，建议戒烟',
    followUp: '2024-01-22复诊，症状明显缓解，继续原方案治疗'
  },
  {
    id: 2,
    patientName: '李四',
    patientAge: 38,
    patientGender: '女',
    gender: '女',
    age: 38,
    phone: '13800138002',
    visitDate: '2024-01-16',
    department: '内科',
    doctor: '李医师',
    chiefComplaint: '头痛反复发作2年，加重3天',
    presentIllness: '患者2年前开始出现头痛，多在情绪激动或劳累后发作，呈胀痛，以两侧为甚。近3天症状加重。',
    pastHistory: '否认高血压病史。',
    diagnosis: '血管性头痛',
    tcmDiagnosis: '头痛',
    syndrome: '肝阳上亢证',
    prescription: '天麻钩藤饮加减：天麻15g、钩藤15g、石决明30g、牛膝12g、桑寄生15g',
    treatmentTags: ['百会', '太阳', '风池', '太冲', '太溪'],
    treatmentPlan: '针刺治疗，配合耳穴压豆，每日1次',
    treatment: '针刺百会、太阳、风池、太冲、太溪，配合耳穴压豆',
    status: 'follow_up',
    notes: '避免情绪激动，保持规律作息'
  },
  {
    id: 3,
    patientName: '王五',
    patientAge: 52,
    patientGender: '男',
    gender: '男',
    age: 52,
    phone: '13800138003',
    visitDate: '2024-01-17',
    department: '骨伤科',
    doctor: '张医师',
    chiefComplaint: '腰痛伴左下肢放射痛1月',
    presentIllness: '患者1月前因搬重物后出现腰痛，伴左下肢放射痛，咳嗽、打喷嚏时加重。',
    pastHistory: '腰椎间盘突出病史5年。',
    diagnosis: '腰椎间盘突出症',
    tcmDiagnosis: '腰痛',
    syndrome: '寒湿阻络证',
    prescription: '独活寄生汤加减：独活12g、桑寄生15g、杜仲12g、牛膝12g、细辛3g',
    treatmentTags: ['肾俞', '大肠俞', '环跳', '委中', '承山'],
    treatmentPlan: '针刺配合艾灸，每日1次，10次为一疗程',
    treatment: '针刺肾俞、大肠俞、环跳、委中、承山，配合艾灸',
    status: 'treating',
    notes: '建议卧硬板床休息，避免弯腰负重'
  }
]

// 获取所有病例
export function getMedicalCases(): MedicalCase[] {
  return medicalCases
}

// 根据ID获取病例
export function getMedicalCaseById(id: number): MedicalCase | undefined {
  return medicalCases.find(c => c.id === id)
}

// 添加新病例
export function addMedicalCase(medicalCase: Omit<MedicalCase, 'id'>): MedicalCase {
  const newCase: MedicalCase = {
    ...medicalCase,
    id: Math.max(...medicalCases.map(c => c.id), 0) + 1
  }
  medicalCases.push(newCase)
  return newCase
}
