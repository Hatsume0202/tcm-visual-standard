# 中医舌脉诊标准图谱 (TCM Visual Standard)

基于 Vue 3 + Tailwind CSS v4 构建的中医舌象与脉象标准可视化参考工具。

## 功能特点

- **舌象标准**：涵盖舌色、舌形、苔色、苔质、苔润等类别，共 30+ 条标准
- **脉象标准**：涵盖浮、沉、迟、数、虚、实等脉类，共 20+ 条标准
- **搜索筛选**：支持按名称、拼音、描述实时搜索
- **分类浏览**：按舌象/脉象分类筛选
- **详情查看**：点击卡片查看完整标准描述、特征标签和来源信息
- **国风设计**：水墨宣纸风格 UI，响应式布局

## 技术栈

- [Vue 3](https://vuejs.org/) - Composition API + `<script setup>`
- [Vue Router 4](https://router.vuejs.org/) - 路由管理
- [Pinia](https://pinia.vuejs.org/) - 状态管理
- [Tailwind CSS v4](https://tailwindcss.com/) - 样式框架
- [Vite](https://vitejs.dev/) - 构建工具

## 设计主题

- **主色调**：墨绿 #2d4a3e、古铜 #8b7355、宣纸白 #f5efe0、竹简黄 #c9b99a
- **风格**：中国水墨画风格，宣纸纹理背景，晕染边框效果
- **响应式**：移动端单列、平板双列、桌面三列

## 项目结构

```
src/
├── components/        # 通用组件
│   ├── AppFooter.vue      # 页脚
│   ├── CategoryTabs.vue   # 分类标签
│   ├── SearchBar.vue      # 搜索栏
│   ├── TermCard.vue       # 术语卡片
│   └── TermDetail.vue     # 术语详情弹窗
├── data/
│   └── tcmStandards.js    # 核心数据（舌象+脉象）
├── router/
│   └── index.js           # 路由配置
├── stores/
│   └── tcmStore.js        # Pinia 状态管理
├── utils/
│   └── helpers.js         # 工具函数
├── views/
│   ├── HomeView.vue       # 首页（列表浏览）
│   └── DetailView.vue     # 详情页
├── App.vue                # 根组件
├── main.js                # 入口文件
└── style.css              # 全局样式
```

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 数据来源

术语数据参考《中医药诊断词汇》国家标准，涵盖：

### 舌象分类
- **舌色**：淡红舌、淡白舌、红舌、绛舌、紫舌、青舌
- **舌形**：老舌、嫩舌、胖大舌、瘦薄舌、点刺舌、裂纹舌、齿痕舌
- **苔色**：白苔、黄苔、灰苔、黑苔
- **苔质**：薄苔、厚苔、腻苔、腐苔、剥苔、镜面舌
- **苔润**：润苔、滑苔、燥苔、糙苔

### 脉象分类
- **浮脉类**：浮脉、洪脉、濡脉、散脉、芤脉
- **沉脉类**：沉脉、伏脉、弱脉、牢脉
- **迟脉类**：迟脉、缓脉、涩脉、结脉
- **数脉类**：数脉、促脉、疾脉、动脉
- **虚脉类**：虚脉、细脉、微脉、代脉、短脉
- **实脉类**：实脉、滑脉、弦脉、紧脉、长脉

## License

MIT
