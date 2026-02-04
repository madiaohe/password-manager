# 密码管家 (Password Manager)

一个安全、美观的本地密码管理 Web 应用。

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript)

## ✨ 特性

- 🔐 **安全加密** - 使用 AES-256 加密和 PBKDF2 密钥派生算法
- 🔑 **密码生成器** - 生成强密码，支持自定义选项
- 🏷️ **分类管理** - 7 种预设分类（社交、工作、金融、购物、娱乐、邮箱、其他）
- 🔍 **快速搜索** - 支持按标题、用户名、备注搜索
- 📤 **导入/导出** - JSON 格式备份与恢复
- ⏰ **密码强度检测** - 实时显示密码安全等级
- 📝 **备注功能** - 为每条密码添加额外说明
- 🖼️ **网站图标** - 自动获取网站 favicon

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 `http://localhost:5173`

### 构建生产版本

```bash
npm run build
```

构建后的文件位于 `dist/` 目录。

## 🛠️ 技术栈

- **React 18** - 用户界面框架
- **TypeScript** - 类型安全的 JavaScript
- **Vite** - 快速构建工具
- **Tailwind CSS** - 实用优先的 CSS 框架
- **Framer Motion** - 流畅动画库
- **Crypto-JS** - 加密算法库
- **Lucide React** - 图标库

## 🔒 安全说明

- 所有密码数据使用 **AES-256** 加密存储
- 主密码使用 **PBKDF2** 进行密钥派生
- 数据仅存储在**本地浏览器**，不会上传到任何服务器
- 主密码是唯一的解密密钥，**请务必牢记**

## 📄 许可证

MIT License
