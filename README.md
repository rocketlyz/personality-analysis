# 主性格解析

一个基于数字命理学（生命灵数）的主性格分析小程序工具。

## 项目简介

主性格解析是一个基于 Taro 框架开发的小程序应用，通过输入出生日期（年、月、日），计算并可视化展示基于生命灵数理论的主性格分析图表。

## 功能特性

- 📅 输入出生日期（年、月、日）
- 🔢 自动计算生命灵数相关数值
- 📊 可视化展示主性格分析图表
- 🎨 精美的 UI 界面设计
- 📱 支持多平台小程序（微信、支付宝、抖音、百度等）

## 技术栈

- **框架**: Taro 4.1.9
- **UI 框架**: React 18
- **语言**: TypeScript
- **样式**: Sass/SCSS
- **构建工具**: Vite
- **代码规范**: ESLint + Stylelint + Commitlint

## 开发环境要求

- Node.js >= 14
- pnpm >= 7（推荐）或 npm >= 6

## 安装依赖

```bash
# 使用 pnpm（推荐）
pnpm install

# 或使用 npm
npm install
```

## 开发运行

```bash
# 微信小程序
pnpm dev:weapp

# H5
pnpm dev:h5

# 支付宝小程序
pnpm dev:alipay

# 抖音小程序
pnpm dev:tt

# 百度小程序
pnpm dev:swan

# QQ 小程序
pnpm dev:qq

# 京东小程序
pnpm dev:jd

# 鸿蒙混合应用
pnpm dev:harmony-hybrid
```

## 构建生产版本

```bash
# 微信小程序
pnpm build:weapp

# H5
pnpm build:h5

# 支付宝小程序
pnpm build:alipay

# 抖音小程序
pnpm build:tt

# 百度小程序
pnpm build:swan

# QQ 小程序
pnpm build:qq

# 京东小程序
pnpm build:jd

# 鸿蒙混合应用
pnpm build:harmony-hybrid
```

## 项目结构

```
personality-analysis/
├── config/              # 配置文件
│   ├── dev.ts          # 开发环境配置
│   ├── prod.ts         # 生产环境配置
│   └── index.ts        # 主配置文件
├── src/
│   ├── app.ts          # 应用入口
│   ├── app.scss        # 全局样式
│   ├── app.config.ts   # 应用配置
│   ├── components/      # 组件目录
│   │   └── PersonalityChart/  # 性格分析图表组件
│   ├── pages/          # 页面目录
│   │   └── index/      # 首页
│   ├── lib/            # 工具库
│   └── styles/         # 样式文件
├── dist/               # 构建输出目录
├── project.config.json # 小程序项目配置
└── package.json        # 项目依赖配置
```

## 核心组件

### PersonalityChart

性格分析图表组件，根据出生日期计算并绘制生命灵数分析图表。

**Props:**
- `day: number` - 日期（1-31）
- `month: number` - 月份（1-12）
- `year: number` - 年份（1900-2100）

## 使用说明

1. 打开小程序
2. 输入出生日期（年、月、日）
3. 点击"计算解析"按钮
4. 查看生成的主性格分析图表

## 代码规范

项目使用以下工具保证代码质量：

- **ESLint**: JavaScript/TypeScript 代码检查
- **Stylelint**: CSS/SCSS 样式检查
- **Commitlint**: Git 提交信息规范
- **Husky**: Git hooks 管理
- **lint-staged**: 暂存文件检查

## 许可证

本项目为私有项目。

## 注意事项

- 本工具基于生命灵数理论，结果仅供参考
- 请确保输入的日期格式正确（日期：1-31，月份：1-12，年份：1900-2100）

