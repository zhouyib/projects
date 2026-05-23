# AGENTS.md - 中医诊疗助手

## 项目概览
基于 Vue3 + TypeScript 的中医诊疗助手网页应用，提供经络穴位查询和病例管理功能。

## 技术栈
- **框架**: Vue 3.5 + TypeScript 6.0
- **构建工具**: Vite 8.0
- **路由**: Vue Router 4.6
- **状态管理**: Pinia 3.0
- **样式**: 原生 CSS 变量 + Scoped CSS

## 项目结构
```
src/
├── main.ts              # 应用入口
├── App.vue              # 根组件
├── style.css            # 全局样式
├── router/              # 路由配置
│   └── index.ts
├── stores/              # Pinia 状态管理
│   └── index.ts
├── types/               # TypeScript 类型定义
│   └── index.ts
├── data/                # 数据目录
│   ├── medical.ts       # 经络、穴位、病例数据
│   └── meridians/       # 经络JSON数据文件
│       ├── 手太阴肺经.json
│       ├── 手阳明大肠经.json
│       └── ... (21个经络数据文件)
├── components/          # 公共组件
│   └── TabBar.vue       # 底部导航栏
└── views/               # 页面组件
    ├── Home.vue              # 首页
    ├── Encyclopedia.vue      # 中医百科
    ├── MeridianPoints.vue    # 经络穴位列表
    ├── MeridianDetail.vue    # 经络详情
    ├── AcupointDetail.vue    # 穴位详情
    ├── Cases.vue             # 病例列表
    ├── CaseDetail.vue        # 病例详情
    ├── CaseNew.vue           # 新增病例
    ├── Diagnosis.vue         # 问诊（占位）
    └── Profile.vue           # 我的
```

## 常用命令
```bash
# 安装依赖
pnpm install

# 开发模式（端口 5000）
pnpm dev

# 构建生产版本
pnpm build

# 预览生产版本
pnpm preview

# TypeScript 类型检查
pnpm exec vue-tsc --noEmit
```

## 核心功能模块

### 1. 经络穴位模块
- **经络列表**: 展示十二经脉信息，支持搜索
- **经络详情**: 显示循行路线、主治病症、穴位列表
- **穴位详情**: 显示定位、解剖、操作、主治、注意事项

### 2. 病例管理模块
- **病例列表**: 展示所有病例，支持搜索筛选
- **病例详情**: 显示患者信息、主诉、诊断、处方、治疗方案
- **新增病例**: 表单录入患者信息和诊疗信息

### 3. 其他模块（占位）
- **中医百科**: 分类入口页面
- **智能问诊**: 开发中
- **我的**: 个人信息页面

## 设计规范
- **主题色**: 中医风格棕色系 (#8B4513)
- **布局**: 移动端优先，底部导航栏
- **交互**: 卡片式设计，点击反馈

## 开发注意事项
1. 使用 `<script setup lang="ts">` 语法
2. 样式使用 scoped，遵循 CSS 变量命名规范
3. 路由懒加载，优化首屏性能
4. 模拟数据放在 `src/data/` 目录
