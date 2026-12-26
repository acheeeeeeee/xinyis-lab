# 公网发布准备（尚未发布）

## 架构和当前状态

- Vercel：React + Vite 作品集。它本身不能启动本地 Flask 或 Node 进程。
- TourGuide：单独的 Python Web 服务，同源提供 Vue 构建与 API；使用单实例、持久化 SQLite 文件。选择支持持久磁盘及备份的平台；多实例或无持久磁盘时需迁移至受管理数据库。
- 《被遗忘的名字》：单独的 Node Web 服务，同源提供游戏页面和 API。
- 访客自备 DeepSeek Key；TourGuide 图片功能可选 SiliconFlow Key。不要在服务器或 `VITE_` 变量中设置共享的 AI 密钥。Key 会经 HTTPS 发送给你运营的后端，再转发至相应 AI 服务；访客必须信任该服务。默认不会自动验证密钥。

当前为发布前准备，不是已审计的生产系统。上线前须完成下列验证，尤其是部署平台访问限制、抗暴力登录与频率限制、数据备份和恢复、隐私说明、HTTPS 和真实环境端到端测试。确认有权公开所用素材和作品内容。不要将密钥、用户数据库、.venv、node_modules 或私人游戏存档上传到 GitHub；检查 `.gitignore` 和暂存内容。

## 环境变量（示例变量名；不要提交真实值）

Vercel 构建时：
- `VITE_GAME_URL`：游戏服务的 HTTPS 公开地址。
- `VITE_TOURGUIDE_URL`：TourGuide 服务的 HTTPS 公开地址。

这些 `VITE_` 变量会进入浏览器代码，只能放公开地址，不能放密钥。未配置时，作品卡片不会指向访客自己的 localhost。

TourGuide 服务：
- `TOURGUIDE_PUBLIC=1`
- `TOURGUIDE_SESSION_SECRET`：至少 32 个字符的独立随机秘密，在托管平台的秘密变量中设置并保持稳定；请勿提交。
- `TOURGUIDE_PUBLIC_ORIGIN`：该服务自己的 HTTPS 源，如 `https://your-tourguide.example`，无末尾斜杠。
- `TOURGUIDE_DB_PATH`：持久磁盘中的 SQLite 文件路径（目录必须先存在并可写）。
- 服务启动时构建 `projects/tourguide/frontend` 的 Vue 项目，确保 `dist` 存在；后端工作目录设为 `projects/tourguide/backend`。Python 生产服务器例如 Gunicorn 可用 `gunicorn --bind 0.0.0.0:$PORT app:app`；请将其作为部署平台依赖安装。不要用 Flask 自带开发服务器公开服务。

游戏 Node 服务：
- `HWFN_PUBLIC=1`
- `HWFN_PUBLIC_ORIGIN`：该游戏自己的 HTTPS 源，无末尾斜杠。
- `HOST=0.0.0.0`；`PORT` 由托管平台提供。
- 工作目录 `projects/forgotten-name`，启动命令 `node server.mjs`。公网模式不会使用服务端 DeepSeek Key。

## Vercel 操作顺序

1. 先完成两个后端的安全和持久存储准备并获得 HTTPS 地址，测试独立页面和 API。不要将未经授权和未验证的服务公开。
2. 用户自己建立 GitHub 仓库，审查文件并推送。Vercel 导入该仓库，项目根目录选 `xinyis-lab` 对应目录。
3. Framework Preset 选择 Vite，Build Command 为 `npm run build`，Output Directory 为 `dist`。配置两个公开地址变量后构建。
4. 先检查预览环境：卡片链接、登录与退出、两个账号的数据隔离、访客自行填写密钥、模拟与真实模式、移动端、浏览器刷新以及存储备份恢复。
5. 完成审核并取得用户明确同意后再发布生产环境。Vercel 的 Git 集成通常会在后续推送时触发部署，需核对分支和环境配置。
