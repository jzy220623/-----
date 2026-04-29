# AI智能匹配与能力图谱系统 - 前端

基于 Vue 3 + Element Plus + ECharts 构建的前端项目

## 技术栈

- Vue 3 (Composition API)
- Vite 5
- Vue Router 4
- Pinia
- Element Plus
- ECharts 5
- Axios

## 功能模块

1. **用户认证与注册**
   - 登录/注册
   - JWT Token 管理
   - 三种角色：个人、企业、管理员

2. **文档管理**
   - 文档上传（支持 docx、pdf）
   - 解析状态查看
   - 文档列表管理

3. **能力图谱**
   - 个人能力图谱可视化
   - 岗位需求图谱可视化
   - 交互式图谱浏览

4. **智能匹配**
   - 双向匹配（人找岗位/岗位找人）
   - 多维度评分展示
   - 雷达图分析
   - 差距分析

5. **管理后台**
   - 用户管理
   - 系统监控
   - 日志管理
   - 数据统计

## 项目结构

```
frontend/
├── src/
│   ├── views/
│   │   ├── auth/          # 认证模块
│   │   ├── layout/        # 布局组件
│   │   ├── document/      # 文档模块
│   │   ├── graph/         # 图谱模块
│   │   ├── match/         # 匹配模块
│   │   └── admin/         # 管理后台
│   ├── router/            # 路由配置
│   ├── stores/            # Pinia 状态管理
│   ├── utils/             # 工具函数
│   ├── App.vue            # 根组件
│   └── main.js            # 入口文件
├── Dockerfile             # Docker 配置
├── nginx.conf             # Nginx 配置
└── package.json           # 项目依赖
```

## 开发说明

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

## Docker 部署

### 构建镜像

```bash
docker build -t ai-matching-frontend .
```

### 运行容器

```bash
docker run -d -p 80:80 --name frontend ai-matching-frontend
```

## 接口说明

前端通过 `/api` 前缀访问后端接口，具体接口定义请参考后端 API 文档。

- `/api/auth/*` - 认证相关
- `/api/documents/*` - 文档相关
- `/api/graph/*` - 图谱相关
- `/api/matches/*` - 匹配相关
- `/api/admin/*` - 管理后台相关
