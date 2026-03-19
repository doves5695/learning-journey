# 项目开发步骤文档

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端 | React 18 + TypeScript + Tailwind CSS + React Router + Zustand + React Hook Form + Zod |
| 后端 | Node.js + Koa + MongoDB + JWT |
| 图标 | Lucide React |

---

## 项目结构

```
Learning_Journey/
├── client/                    # 前端项目 (Vite)
│   ├── src/
│   │   ├── components/        # 公共组件
│   │   │   ├── Layout.tsx     # 公共布局（导航 + 底部）
│   │   │   ├── ProtectedRoute.tsx  # 路由保护
│   │   │   └── ...
│   │   ├── pages/             # 页面组件
│   │   │   ├── Home.tsx       # 首页
│   │   │   ├── Projects.tsx   # 项目展示页
│   │   │   ├── Practice.tsx   # 练习笔记页
│   │   │   └── Login.tsx      # 登录页
│   │   ├── store/             # Zustand 状态管理
│   │   │   └── authStore.ts   # 认证状态
│   │   ├── hooks/             # 自定义 Hooks
│   │   │   └── useAuth.ts     # 认证逻辑
│   │   ├── lib/               # 工具函数
│   │   │   └── api.ts         # API 请求封装
│   │   ├── App.tsx            # 路由配置
│   │   ├── main.tsx           # 入口文件
│   │   └── index.css          # 全局样式
│   └── ...
│
└── server/                    # 后端项目 (Koa)
    ├── src/
    │   ├── routes/             # 路由
    │   │   └── auth.ts         # 认证路由
    │   │   └── practice.ts     # 练习题路由
    │   ├── middleware/         # 中间件
    │   │   └── auth.ts         # JWT 验证
    │   ├── models/             # MongoDB 模型
    │   │   ├── User.ts         # 用户模型
    │   │   └── PracticeQuestion.ts  # 练习题模型
    │   ├── app.ts              # Koa 主入口
    │   └── index.ts            # 启动入口
    └── ...
```

---

## 开发步骤

### 第一阶段：基础搭建

**步骤 1：配置前端开发环境**
- 进入 client 目录
- 安装依赖：`npm install react-router-dom zustand react-hook-form zod @hookform/resolvers clsx tailwind-merge lucide-react`
- 配置 Tailwind CSS（已配置）

**步骤 2：创建前端基础文件**
- 创建 `src/main.tsx` - 入口文件
- 创建 `src/App.tsx` - 路由配置
- 创建 `src/index.css` - 全局样式 + Tailwind
- 创建 `src/components/Layout.tsx` - 公共布局（导航 + 底部）

**步骤 3：配置后端开发环境**
- 创建 server 目录
- 初始化：`npm init -y`
- 安装依赖：`npm install koa koa-router koa-bodyparser @koa/cors mongoose jsonwebtoken bcryptjs dotenv`
- 安装开发依赖：`npm install -D typescript @types/node @types/koa @types/koa-router @types/jsonwebtoken @types/bcryptjs ts-node nodemon`

---

### 第二阶段：登录功能

**步骤 4：前端 - 登录页面**
- 创建 `src/pages/Login.tsx`
- 使用 React Hook Form + Zod 创建表单
- 实现用户名/密码输入 + 提交按钮
- 调用后端登录 API
- 登录成功后保存 JWT 到 localStorage

**步骤 5：后端 - 登录接口**
- 创建 `server/src/app.ts` - Koa 主入口
- 创建 `server/src/routes/auth.ts` - 认证路由
- 实现 `/api/auth/login` 接口：验证密码，返回 JWT
- 创建 `server/src/middleware/auth.ts` - JWT 验证中间件

**步骤 6：用户注册（可选）**
- 前端：创建注册页面或 Modal
- 后端：实现 `/api/auth/register` 接口

---

### 第三阶段：首页 + 项目展示

**步骤 7：前端 - 首页**
- 创建 `src/pages/Home.tsx`
- 展示个人简介 + 三个功能卡片（项目、练习、关于）
- 导航到对应页面

**步骤 8：前端 - 项目展示页**
- 创建 `src/pages/Projects.tsx`
- 创建项目卡片组件 `src/components/ProjectCard.tsx`
- 从后端获取项目列表或静态配置展示

**步骤 9：后端 - 项目接口（可选）**
- 如果需要动态管理项目，创建 MongoDB Schema
- 实现 CRUD 接口

---

### 第四阶段：练习笔记功能

**步骤 10：前端 - 练习页面**
- 创建 `src/pages/Practice.tsx`
- 创建题目列表组件
- 创建题目详情组件（题目描述 + 答案）

**步骤 11：前端 - 添加题目功能**
- 创建 Modal 或新页面用于添加题目
- 表单字段：标题、描述、答案（支持代码/文本）
- 调用后端 API 保存

**步骤 12：后端 - 练习题接口**
- 创建 MongoDB Schema：`PracticeQuestion`
- 实现 CRUD 接口：
  - `GET /api/practice` - 获取所有题目
  - `POST /api/practice` - 创建题目
  - `GET /api/practice/:id` - 获取单个题目
  - `PUT /api/practice/:id` - 更新题目
  - `DELETE /api/practice/:id` - 删除题目

---

### 第五阶段：用户认证状态

**步骤 13：前端 - 状态管理**
- 创建 `src/store/authStore.ts` (Zustand)
- 存储用户登录状态和 JWT token
- 创建 `src/hooks/useAuth.ts` - 封装认证逻辑

**步骤 14：前端 - 路由保护**
- 创建 `src/components/ProtectedRoute.tsx`
- 未登录时重定向到登录页

**步骤 15：练习页面权限控制**
- 只有登录用户可以添加/编辑/删除题目
- 未登录只能查看

---

### 第六阶段：完善与优化

**步骤 16：完善页面细节**
- 首页：添加个人头像、社交链接
- 项目页：添加项目截图、技术栈标签、GitHub 链接
- 练习页：添加代码高亮（使用 prismjs 或 react-syntax-highlighter）

**步骤 17：样式优化**
- 移动端响应式适配
- 暗色模式支持（已有 CSS 变量）
- 加载状态、错误处理

**步骤 18：部署准备**
- 前端：构建生产版本 `npm run build`
- 后端：配置环境变量、PM2 部署

---

## 接口文档

### 认证接口

| 方法 | 路径 | 描述 |
|------|------|------|
| POST | /api/auth/login | 登录 |
| POST | /api/auth/register | 注册 |
| GET | /api/auth/me | 获取当前用户 |

### 练习题接口

| 方法 | 路径 | 描述 |
|------|------|------|
| GET | /api/practice | 获取所有题目 |
| POST | /api/practice | 创建题目（需登录） |
| GET | /api/practice/:id | 获取单个题目 |
| PUT | /api/practice/:id | 更新题目（需登录） |
| DELETE | /api/practice/:id | 删除题目（需登录） |

---

## 启动命令

```bash
# 前端
cd client
npm run dev

# 后端
cd server
npm run dev
```
