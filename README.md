# 原型设计中心 (Prototype Design Hub)

这是一个用于展示不同功能原型的设计中心工程，采用React + Ant Design构建。

## 功能特性

- 🗂️ **导航管理**: 左侧可折叠导航菜单
- 🎨 **模块化设计**: Design和Runtime两大功能模块
- 📱 **响应式布局**: 适配不同屏幕尺寸
- 🚀 **现代技术栈**: React 18 + Ant Design 5 + React Router

## 工程结构

```
├── public/
│   └── index.html          # HTML模板
├── src/
│   ├── App.js              # 主应用组件
│   ├── App.css             # 应用样式
│   ├── index.js            # 应用入口
│   └── index.css           # 全局样式
├── package.json            # 项目配置
└── README.md              # 项目说明
```

## 导航结构

### Design
- 设计相关的原型功能集合
- 目前为占位页面，可后续添加具体的设计工具

### Runtime
- 运行时相关的原型功能集合
- **RadioGroupCellSupportCellStyle**: RadioGroup单元格样式支持功能

## 快速开始

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm start
```

应用将在 http://localhost:3000 启动

### 构建生产版本
```bash
npm run build
```

## 技术栈

- **React 18**: 用户界面构建
- **Ant Design 5**: UI组件库
- **React Router 6**: 路由管理
- **Create React App**: 开发环境构建

## 扩展指南

### 添加新的功能模块

1. 在 `src/App.js` 中的 `menuItems` 配置中添加新的菜单项
2. 创建对应的页面组件
3. 在 `Routes` 中添加路由配置

### 自定义样式

- 全局样式: `src/index.css`
- 应用布局样式: `src/App.css`
- 组件样式: 可在各组件中使用CSS Modules或styled-components

## 开发说明

- 使用ES6+语法
- 遵循React Hooks规范
- 组件采用函数式组件
- 样式使用Ant Design主题系统