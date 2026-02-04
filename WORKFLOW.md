# Git 工作流规范

## 分支策略

```
main          生产分支，永远保持稳定
  ↑
develop       开发分支，集成新功能
  ↑
feature/*     功能分支，开发单个功能
```

### 分支说明

| 分支 | 用途 | 命名规范 |
|------|------|----------|
| `main` | 生产环境代码，永远可部署 | 固定名称 |
| `develop` | 开发集成，合并完成功能 | 固定名称 |
| `feature/*` | 新功能开发 | `feature/功能名称` 如 `feature/dark-mode` |
| `hotfix/*` | 紧急修复 | `hotfix/问题描述` 如 `hotfix/login-bug` |

## 提交信息规范

### 格式
```
<type>(<scope>): <subject>

<body>

<footer>
```

### Type 类型

| 类型 | 说明 |
|------|------|
| `feat` | 新功能 |
| `fix` | 修复 bug |
| `docs` | 文档更新 |
| `style` | 代码格式调整（不影响功能）|
| `refactor` | 代码重构 |
| `perf` | 性能优化 |
| `test` | 测试相关 |
| `chore` | 构建/工具相关 |

### 示例

```bash
feat(ui): 添加深色主题切换功能

- 实现主题切换按钮
- 保存用户偏好到 localStorage
- 优化动画过渡效果

fix(auth): 修复登录页密码显示问题

docs(readme): 更新安装说明
```

## 工作流程

### 1. 开发新功能

```bash
# 1. 从 develop 创建功能分支
git checkout develop
git pull origin develop
git checkout -b feature/新功能名

# 2. 开发并提交
git add .
git commit -m "feat(scope): 描述"

# 3. 推送分支
git push origin feature/新功能名

# 4. 合并到 develop（通过 Pull Request 或直接合并）
git checkout develop
git merge feature/新功能名
git push origin develop
```

### 2. 修复紧急 Bug

```bash
# 从 main 创建热修复分支
git checkout main
git pull origin main
git checkout -b hotfix/修复描述

# 修复并提交
git commit -m "fix: 描述"

# 合并到 main 和 develop
git checkout main
git merge hotfix/修复描述
git push origin main

git checkout develop
git merge hotfix/修复描述
git push origin develop
```

## 版本管理

### 语义化版本 (SemVer)

版本格式：`主版本.次版本.修订号` (MAJOR.MINOR.PATCH)

| 版本变化 | 说明 | 示例 |
|----------|------|------|
| MAJOR | 不兼容的 API 修改 | 1.0.0 → 2.0.0 |
| MINOR | 向下兼容的功能新增 | 1.0.0 → 1.1.0 |
| PATCH | 向下兼容的问题修复 | 1.0.0 → 1.0.1 |

### 打标签

```bash
# 创建版本标签
git tag -a v1.0.0 -m "版本 1.0.0 发布"
git push origin v1.0.0

# 或者推送所有标签
git push origin --tags
```

## 代码审查清单

在合并代码前检查：

- [ ] 代码是否可以正常构建
- [ ] 是否遵循项目的代码风格
- [ ] 是否有必要的注释
- [ ] 是否更新了相关文档
- [ ] 提交信息是否符合规范

## 常用命令速查

```bash
# 查看分支
git branch -a

# 查看状态
git status

# 查看提交历史
git log --oneline --graph

# 撤销修改
git checkout -- 文件名      # 撤销文件修改
git reset HEAD 文件名       # 撤销暂存
git reset --soft HEAD~1     # 撤销最近提交（保留修改）

# 同步远程
git fetch origin
git pull origin main

# 清理分支
git branch -d 分支名        # 删除本地分支
git push origin --delete 分支名  # 删除远程分支
```
