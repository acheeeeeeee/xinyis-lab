# Xinyi's Lab

一个以治愈系 2D 场景为入口的互动个人作品集。访客从樱花湖畔进入工作室，通过台灯、笔记本与电脑探索。包含简历和两个可在本地运行的项目入口。

## 本地运行

安装符合 Vite 要求的 Node.js，然后在项目目录执行：

```bash
npm install
npm run dev
```

打开终端输出的本地地址；`Ctrl+C` 停止服务。`npm run build` 构建，`npm run preview` 预览构建结果。

## 结构

- `src/App.jsx`：场景切换、台灯、入口弹窗和交互。
- `src/index.css`：布局、移动端适配、花瓣动画和视觉样式。
- `src/assets/spring-lake.png`：原创湖畔场景。
- `src/assets/studio-desk.png`：原创书桌场景。
- `src/main.jsx`：React 和路由入口。
- `vite.config.js`：React、Tailwind Vite 插件配置。

## 技术

React + Vite；Tailwind CSS Vite 插件；Framer Motion 场景过渡；CSS 花瓣动画；Lucide 图标。React Router 已安装，留待简历与作品详情页面扩展。电脑打开作品集，笔记本打开简历。首次进入 14 秒后自动进入书桌；可暂停或立即进入，减少动态效果设置下不会自动进入。



## 当前内容

点击书桌上的笔记本可查看精简整理后的个人简历（不含电话和邮箱）；点击电脑进入作品集。前两个项目卡片打开本地项目，其他卡片仍是占位提示。`src/components/ResumeBook.jsx` 管理简历内容，`src/components/PortfolioScreen.jsx` 管理项目卡片。主题封面位于 `src/assets/cover-*`。

## 运行作品集和两个项目

两个项目的源码副本位于 `projects/`；原 D 盘文件未修改，原数据库和密钥没有复制。TourGuide 会在副本中创建新的本地 SQLite 数据库。游戏的浏览器存档按网站地址隔离，可能不会自动显示原地址上的存档，可从游戏内导出、导入 JSON。

首次准备：安装符合当前 Vite 要求的 Node.js（20.19+ 或 22.12+）和 Python 3.10+，在项目根目录执行：

```powershell
npm install
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r projects\tourguide\backend\requirements.txt
npm run dev:all
```

访问 http://127.0.0.1:5173/，在书桌点击电脑，再选择项目；项目会在新标签页打开。保持终端运行，按 Ctrl+C 停止。端口 5173、5000 和 4173 必须可用。TourGuide 首次使用需要在本地注册账号。默认启动方式使用真实 AI 配置：打开项目后输入密钥，或在 TourGuide 中主动选择模拟体验。游戏如需演示模式，请使用 `npm run dev:all:mock`；模拟结果并非真实 AI 输出。

两个项目都可在网页中填写 DeepSeek API Key，TourGuide 还可选填用于生成背景图的 SiliconFlow API Key。网页输入的密钥只保存在当前标签页的 sessionStorage，关闭标签页后清除；填写后首次请求才验证。也可将相应密钥放在项目副本的本地 `.env` 中。不要将 `.env`、数据库或游戏存档提交到仓库。这里仅为本地开发配置，不适合直接公开部署。

TourGuide 使用 `frontend/dist` 构建。修改 Vue 源码后，进入 `projects/tourguide/frontend` 执行 `npm install` 和 `npm run build`，然后重新启动服务。



## 发布准备

GitHub + Vercel 可用于作品集前端，两个项目仍需独立后端。访客自备 API Key。服务器配置、必要的存储与安全检查见 `DEPLOYMENT.md`；目前还没有部署。
