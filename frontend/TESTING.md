# 前端项目测试指南

## 前置条件

确保您的系统已安装：
- Node.js 16+ (推荐 18+)
- npm 或 yarn 或 pnpm

## 测试步骤

### 1. 安装依赖

```bash
cd frontend
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

开发服务器将在 `http://localhost:3000` 启动

### 3. 功能测试清单

#### 用户认证模块
- [ ] 访问登录页面
- [ ] 使用测试账号登录
- [ ] 测试注册功能
- [ ] 退出登录
- [ ] 验证路由守卫（未登录跳转登录页）

#### 文档管理模块
- [ ] 访问文档管理页面
- [ ] 测试文件上传功能
- [ ] 查看文档列表
- [ ] 删除文档（测试）

#### 能力图谱模块
- [ ] 访问图谱页面
- [ ] 切换个人/岗位图谱
- [ ] 测试图谱交互（缩放、拖拽）

#### 智能匹配模块
- [ ] 访问匹配页面
- [ ] 点击"开始匹配"按钮
- [ ] 查看匹配结果
- [ ] 点击查看详情
- [ ] 验证雷达图展示

#### 管理后台模块
- [ ] 使用管理员账号登录
- [ ] 访问管理后台
- [ ] 测试各个标签页切换

### 4. 构建测试

```bash
npm run build
```

检查是否生成 `dist` 目录，并且目录结构正确

### 5. Docker 测试（可选）

```bash
# 构建镜像
docker build -t ai-matching-frontend .

# 运行容器
docker run -d -p 8080:80 --name frontend-test ai-matching-frontend

# 访问 http://localhost:8080 测试
```

## 测试数据

### 测试账号（后端需要预先配置）
- 个人用户：test_person / 123456
- 企业用户：test_company / 123456  
- 管理员：admin / admin123

### 测试文档
- 准备几份 docx 和 pdf 格式的简历/招聘需求文档用于上传测试

## 常见问题

### 依赖安装失败
- 尝试使用淘宝镜像：`npm install --registry=https://registry.npmmirror.com`
- 或使用 yarn/pnpm 替代 npm

### 端口被占用
- 修改 `vite.config.js` 中的端口配置
- 或结束占用 3000 端口的进程

### API 请求失败
- 确保后端服务已启动
- 检查 `vite.config.js` 中的代理配置是否正确
- 查看浏览器控制台的网络请求详情

## 下一步

测试通过后，可以：
1. 继续开发后端服务
2. 配置完整的 Docker Compose 部署
3. 部署到麒麟服务器
