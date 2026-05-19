# 系统架构设计 · 点菜助手小程序

**版本**：v1.0 | **日期**：2026-05-19 | **作者**：高见远（Architect）

---

## 一、技术选型

| 维度 | 选择 | 理由 |
|------|------|------|
| 框架 | 微信小程序原生 | 规则计算型应用，无复杂状态，原生足够 |
| 样式 | WXSS + 自定义 CSS 变量 | 轻量，无需引入 UI 库 |
| 状态管理 | 页面级 data + 全局 getApp() | 4个页面，无需 Redux |
| 数据存储 | 本地 wx.setStorageSync | 无后端，P0 无需云开发 |

---

## 二、文件列表

```
dish-advisor/
├── app.js                    # 小程序入口，全局数据
├── app.json                  # 全局配置
├── app.wxss                  # 全局样式
├── project.config.json       # 项目配置
├── sitemap.json              # 站点地图
├── utils/
│   └── calculator.js         # 规则引擎
├── pages/
│   ├── home/                 # 首页
│   │   ├── home.js
│   │   ├── home.json
│   │   ├── home.wxml
│   │   └── home.wxss
│   ├── input/                # 输入页
│   │   ├── input.js
│   │   ├── input.json
│   │   ├── input.wxml
│   │   └── input.wxss
│   ├── result/               # 结果页
│   │   ├── result.js
│   │   ├── result.json
│   │   ├── result.wxml
│   │   └── result.wxss
│   └── confirm/              # 确认页
│       ├── confirm.js
│       ├── confirm.json
│       ├── confirm.wxml
│       └── confirm.wxss
├── components/
│   ├── slider-number/        # 滑块+数字组件
│   │   ├── slider-number.js
│   │   ├── slider-number.json
│   │   ├── slider-number.wxml
│   │   └── slider-number.wxss
│   └── dish-card/            # 菜品卡片组件
│       ├── dish-card.js
│       ├── dish-card.json
│       ├── dish-card.wxml
│       └── dish-card.wxss
└── docs/
    └── PRD.md
```

---

## 三、核心数据结构

```javascript
// 输入数据
inputData = {
  totalPeople: 8,
  females: 3,
  children: 1,
  elders: 1,
  isDrinking: false,
  scene: 'personal'
}

// 计算结果
dishResult = {
  totalDishes: 12,
  meatDishes: 5,
  vegDishes: 4,
  hardDishes: 2,
  soupDishes: 2,
  soupType: 'meat',
  desserts: 1,
  friedDishes: 1,
  coldDishes: 0,
  tips: []
}
```

---

## 四、规则引擎算法

```
输入: totalPeople, females, children, elders, isDrinking

1. totalDishes = ceil(totalPeople × 1.5)

2. meatDishes = min(totalPeople, totalDishes)
   vegDishes = totalDishes - meatDishes

3. hardDishes = floor(totalPeople / 4)
   hardDishes 包含在 meatDishes 内

4. soupDishes = floor(totalPeople / 4)
   soupType = females >= totalPeople/2 ? 'veg' : 'meat'

5. desserts: females > totalPeople/2 → +1; females > 0.7*total → +1
6. friedDishes: children >= 2 → +1; children >= 4 → +1
7. elders > totalPeople/3 → vegDishes += 1, meatDishes -= 1
8. isDrinking → coldDishes += ceil(totalPeople / 4)
9. totalDishes = meat + veg + desserts + fried + coldDishes
```

---

## 五、任务列表

| 序号 | 任务 | 依赖 | 产出文件 |
|------|------|------|---------|
| T1 | 项目初始化 | 无 | app.js/app.json/app.wxss/project.config.json/sitemap.json |
| T2 | 规则引擎 | 无 | utils/calculator.js |
| T3 | 滑块+数字组件 | T1 | components/slider-number/* |
| T4 | 菜品卡片组件 | T1 | components/dish-card/* |
| T5 | 首页 | T1 | pages/home/* |
| T6 | 输入页 | T1,T3 | pages/input/* |
| T7 | 结果展示页 | T1,T4,T2 | pages/result/* |
| T8 | 确认页 | T1,T2 | pages/confirm/* |
| T9 | 全局样式打磨 | T5-T8 | app.wxss 更新 |
```
