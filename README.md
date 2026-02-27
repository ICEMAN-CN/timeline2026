# TimeLine 2026 - 年度倒计时可视化平台

一个简洁、现代的 Web 应用，帮助用户追踪 2026 年度的重要时间节点：中国法定节假日和各类职业资格考试。

## 项目概述

TimeLine 2026 是一个倒计时可视化平台，采用卡片式时间线布局，通过直观的倒计时展示，帮助备考人群和职场人士规划年度时间。

**核心价值**：
- 一目了然的时间进度感知
- 减少对重要日期的焦虑感
- 温暖鼓励的使用体验

**目标用户**：
- 备考人群（教师资格、CPA、司法考试、建筑师等）
- 职场人士（规划假期、工作节奏）
- 学生群体（考试日程管理）

## 技术栈

| 层面 | 技术选型 | 说明 |
|-----|---------|------|
| 框架 | Next.js 14 (App Router) | SSR/SSG 支持，SEO 友好 |
| 语言 | TypeScript 5.x | 类型安全 |
| 样式 | Tailwind CSS 3.x | 原子化 CSS |
| 状态 | Zustand | 轻量级状态管理 |
| 图标 | Lucide React | 一致的图标风格 |
| 动画 | Framer Motion | 流畅的过渡动画 |
| 测试 | Jest + Testing Library | 单元测试与组件测试 |

## 快速开始

### 环境要求

- Node.js 20+
- npm 或 yarn 或 pnpm

### 安装

```bash
# 克隆项目
git clone <repository-url>
cd timeline2026

# 方式一：使用自动化脚本（推荐）
chmod +x setup.sh
./setup.sh

# 方式二：手动安装
npm install
```

### 开发

```bash
# 启动开发服务器
npm run dev

# 打开浏览器访问
# http://localhost:3000
```

## 可用命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器 (localhost:3000) |
| `npm run build` | 构建生产版本 |
| `npm run start` | 启动生产服务器 |
| `npm run lint` | 运行 ESLint 检查 |
| `npm run lint:fix` | 自动修复 lint 问题 |
| `npm run type-check` | 运行 TypeScript 类型检查 |
| `npm test` | 运行测试 |
| `npm run test:watch` | 监听模式运行测试 |
| `npm run test:coverage` | 运行测试并生成覆盖率报告 |

## 项目结构

```
src/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # 根布局
│   ├── page.tsx             # 首页
│   └── globals.css          # 全局样式
├── components/              # React 组件
│   ├── layout/              # 布局组件
│   │   ├── Header.tsx       # 顶部导航
│   │   └── Footer.tsx       # 底部信息
│   ├── events/              # 事件相关组件
│   │   ├── EventCard.tsx    # 事件卡片
│   │   ├── EventTimeline.tsx # 时间线容器
│   │   └── EventFilters.tsx  # 筛选器
│   ├── common/              # 通用组件
│   │   ├── CountdownNumber.tsx # 倒计时数字
│   │   ├── StatusBadge.tsx     # 状态标签
│   │   ├── ProgressBar.tsx     # 进度条
│   │   └── SearchInput.tsx     # 搜索框
│   └── modals/              # 弹窗组件
│       ├── EventDetailModal.tsx # 事件详情
│       └── AddEventModal.tsx    # 添加事件
├── hooks/                   # 自定义 Hooks
│   ├── useCountdown.ts      # 倒计时计算
│   ├── useLocalStorage.ts   # 本地存储
│   └── useMediaQuery.ts     # 响应式检测
├── store/                   # 状态管理
│   └── useStore.ts          # Zustand 全局状态
├── data/                    # 数据文件
│   ├── holidays.ts          # 节假日数据
│   └── exams.ts             # 考试数据
├── types/                   # TypeScript 类型定义
│   └── index.ts
├── utils/                   # 工具函数
│   ├── dateUtils.ts         # 日期计算
│   └── constants.ts         # 常量定义
└── __tests__/              # 测试文件
    ├── utils/
    ├── hooks/
    ├── components/
    └── store/
```

## 核心功能

### 1. 首页时间线展示
- 按时间顺序展示所有节假日和考试
- 已结束事件可折叠
- 即将到来的事件（7天内）有特殊视觉强调
- 按季度分组显示

### 2. 事件卡片
- 显示倒计时天数、周数
- 支持收藏功能
- 点击查看详情
- 响应式设计（移动端/平板/桌面）

### 3. 筛选与搜索
- 按类别筛选：全部/节假日/考试/公务员/收藏
- 公务员考试支持国考/省考/市考三级筛选
- 支持地区筛选（省份/城市）
- 实时搜索功能

### 4. 自定义事件
- 添加个人重要日期（生日、纪念日、目标等）
- 支持重复事件（每年重复）
- 支持提前提醒设置
- 可编辑和删除

### 5. 深色/浅色模式
- 支持主题切换
- 跟随系统偏好
- 平滑过渡动画

### 6. 年度进度条
- 显示 2026 年已过百分比
- 渐变色彩效果
- 实时更新

## 测试

```bash
# 运行所有测试
npm test

# 运行测试并生成覆盖率报告
npm run test:coverage

# 运行特定测试文件
npm test -- EventCard.test.tsx

# 监听模式
npm run test:watch
```

## 开发指南

### 提交规范

遵循 Conventional Commits 规范：

```
<type>(<scope>): <description>

Types: feat, fix, refactor, style, docs, test, chore
Example: feat(events): add event card component
```

### 代码质量检查

```bash
# Lint 检查
npm run lint

# 自动修复 lint 问题
npm run lint:fix

# TypeScript 类型检查
npm run type-check

# 构建检查
npm run build
```

## 疑难排解

### Q: 如何重置开发环境？

```bash
# 删除 node_modules 和 lock 文件
rm -rf node_modules package-lock.json

# 重新安装依赖
npm install

# 清理 Next.js 缓存
rm -rf .next
```

### Q: 如何添加新的节假日或考试？

编辑 `src/data/holidays.ts` 或 `src/data/exams.ts` 文件，按照现有格式添加新事件。

### Q: 如何自定义主题颜色？

修改 `tailwind.config.ts` 和 `src/app/globals.css` 中的 CSS 变量。

## 许可证

MIT License

---

**Happy Coding! 🎨✨**
