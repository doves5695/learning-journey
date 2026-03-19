# React 项目学习路径 - 从 0 到 1

> 本指南将帮助你从零开始构建这个项目，每一步都解释为什么要这样做

---

## 项目技术栈

| 技术 | 作用 |
|------|------|
| React 18 | UI 框架 |
| TypeScript | 类型安全 |
| Vite | 开发服务器和构建工具 |
| React Router v6 | 路由管理 |
| Zustand | 状态管理 |
| Tailwind CSS v4 | 样式 |
| React Hook Form + Zod | 表单处理和验证 |

---

## 第一步：理解项目结构

### 为什么要先了解结构？
就像装修房子前要先看户型图，了解项目结构能让你知道：
- 代码应该写在哪里
- 各个文件的作用
- 如何组织代码更合理

### 你的项目结构（目前是这样）

```
client/
├── src/
│   ├── main.tsx        # 入口文件 - 页面加载时第一个运行的
│   ├── App.tsx        # 根组件 - 所有其他组件的"父母"
│   ├── index.css      # 全局样式
│   ├── App.css       # App组件的样式
│   └── vite-env.d.ts # Vite类型定义
├── public/            # 静态资源（图片、图标等）
├── index.html        # HTML模板
├── package.json      # 项目依赖配置
└── vite.config.ts   # Vite配置
```

### 动手试试
在 `client/src/` 目录下创建以下文件夹：
```bash
cd client/src
mkdir -p pages components hooks stores types utils
```

**为什么要创建这些文件夹？**
- `pages/` - 页面组件（比如首页、登录页）
- `components/` - 可复用的UI组件（比如按钮、卡片）
- `hooks/` - 自定义Hook（封装可复用的逻辑）
- `stores/` - Zustand状态管理
- `types/` - TypeScript类型定义
- `utils/` - 工具函数

---

## 第二步：配置路由

### 什么是路由？
路由就像建筑的导航系统，决定了：
- 用户访问 `/` 时显示首页
- 用户访问 `/about` 时显示关于页
- 用户访问 `/dashboard` 时显示仪表板

### 为什么用 React Router？
这是 React 生态中最流行的路由库，v7 版本支持最新的 React 特性。

### 步骤 1：创建页面组件

在 `client/src/pages/` 目录下创建 `Home.tsx`：

```tsx
// client/src/pages/Home.tsx
function Home() {
  return (
    <div>
      <h1>欢迎来到首页</h1>
    </div>
  )
}

export default Home
```

### 步骤 2：配置路由

在 `client/src/` 下创建 `router.ts`：

```tsx
// client/src/router.ts
import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,  // 根布局
    children: [
      {
        index: true,  // 默认显示的页面
        element: <Home />
      }
    ]
  }
])

export default router
```

### 步骤 3：在入口文件中使用路由

修改 `client/src/main.tsx`：

```tsx
// 原来
import App from './App.tsx'

// 改为
import { RouterProvider } from 'react-router-dom'
import router from './router'

// 然后
<RouterProvider router={router} />
```

### 为什么要这样分层？
- `router.ts` - 集中管理所有路由，方便查看和维护
- `App.tsx` - 作为布局组件，包含导航栏等公共部分
- `pages/` - 存放各个页面，页面就是一堆组件的组合

---

## 第三步：创建导航栏组件

### 什么是组件？
组件就是 UI 的构建块，就像乐高积木：
- 可以复用
- 可以嵌套
- 有自己的逻辑和样式

### 步骤 1：创建导航栏

在 `client/src/components/` 下创建 `Navbar.tsx`：

```tsx
// client/src/components/Navbar.tsx
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="p-4 bg-gray-100">
      <Link to="/" className="mr-4">首页</Link>
    </nav>
  )
}

export default Navbar
```

### 步骤 2：在布局中使用

修改 `App.tsx`：

```tsx
import { Outlet } from 'react-router-dom'
import Navbar from './components/Navbar'

function App() {
  return (
    <>
      <Navbar />
      <Outlet />  {/* 这里渲染子页面 */}
    </>
  )
}

export default App
```

---

## 第四步：状态管理 - Zustand

### 什么是状态管理？
状态就是数据，比如：
- 用户是否登录
- 购物车里的商品
- 主题是亮色还是暗色

### 为什么要用 Zustand？
对比其他方案：
- **Context**: 适合简单场景，但更新时可能触发不必要的重渲染
- **Redux**: 功能强大，但配置繁琐
- **Zustand**: 简单、轻量、性能好

### 步骤 1：创建 store

在 `client/src/stores/` 下创建 `useUserStore.ts`：

```tsx
// client/src/stores/useUserStore.ts
import { create } from 'zustand'

interface UserState {
  name: string
  setName: (name: string) => void
}

const useUserStore = create<UserState>((set) => ({
  name: '游客',
  setName: (name) => set({ name })
}))

export default useUserStore
```

### 步骤 2：在组件中使用

```tsx
import useUserStore from './stores/useUserStore'

function Home() {
  const { name, setName } = useUserStore()

  return (
    <div>
      <p>你好，{name}</p>
      <button onClick={() => setName('新用户')}>改名</button>
    </div>
  )
}
```

---

## 第五步：表单处理 - React Hook Form + Zod

### 为什么需要这两个库？

| 库 | 作用 |
|---|------|
| React Hook Form | 轻松管理表单状态、性能好 |
| Zod | 声明式数据验证、类型推断 |

### 步骤 1：创建表单组件

```tsx
// client/src/components/LoginForm.tsx
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

// 定义验证规则
const schema = z.object({
  email: z.string().email('邮箱格式不对'),
  password: z.string().min(6, '密码至少6位')
})

type FormData = z.infer<typeof schema>

function LoginForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema)
  })

  const onSubmit = (data: FormData) => {
    console.log(data)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email')} placeholder="邮箱" />
      {errors.email && <p>{errors.email.message}</p>}

      <input {...register('password')} type="password" placeholder="密码" />
      {errors.password && <p>{errors.password.message}</p>}

      <button type="submit">登录</button>
    </form>
  )
}
```

---

## 后续学习建议

1. **先完成路由和基础页面布局**
2. **然后添加状态管理**
3. **最后处理表单和API调用**

每个阶段都要自己动手写代码，遇到了问题再查阅文档。

---

## 资源链接

- [React Router 文档](https://reactrouter.com/)
- [Zustand 文档](https://zustand-demo.pmnd.rs/)
- [Tailwind CSS 文档](https://tailwindcss.com/)
- [React Hook Form 文档](https://react-hook-form.com/)
- [Zod 文档](https://zod.dev/)
