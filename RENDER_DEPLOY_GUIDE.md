# Render 部署指南

## 代码已推送到 GitHub
- 仓库地址: https://github.com/6Wendy6/pet-app-server
- 分支: main

## Render 部署步骤

### 1. 登录 Render
- 访问 https://dashboard.render.com/
- 使用 GitHub 账号登录

### 2. 创建 Web Service
1. 点击 **New +** → **Web Service**
2. 选择 **Build and deploy from a Git repository**
3. 点击 **Connect** 连接 GitHub 账号
4. 找到并选择 `pet-app-server` 仓库
5. 点击 **Connect**

### 3. 配置服务
填写以下信息：
- **Name**: `pet-app-server` (或自定义)
- **Runtime**: Node
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Plan**: Free

### 4. 环境变量（可选）
点击 **Advanced** 添加环境变量：
- `NODE_ENV`: `production`
- `JWT_SECRET`: (自动生成或自定义密钥)

### 5. 创建服务
点击 **Create Web Service**

### 6. 等待部署
Render 会自动构建和部署，大约需要 2-3 分钟。

### 7. 获取服务地址
部署完成后，Render 会提供一个 URL，例如：
```
https://pet-app-server.onrender.com
```

## 部署后测试

访问以下地址测试 API：
- 健康检查: `https://your-service.onrender.com/api/health`
- API 文档: `https://your-service.onrender.com/api`

## 默认账号
- 管理员: `admin` / `admin123`
- 用户: `13800138000` / `123456`
