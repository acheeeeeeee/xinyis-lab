import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

const root = process.cwd()
const python = process.env.XINYI_PYTHON || (process.platform === 'win32' ? resolve(root, '.venv/Scripts/python.exe') : resolve(root, '.venv/bin/python'))
if (!existsSync(python)) {
  console.error('找不到 Python 环境。请先按 README 创建 .venv 并安装 TourGuide 依赖。')
  process.exit(1)
}
const children = []
let stopping = false
function stop(code = 0) {
  if (stopping) return
  stopping = true
  for (const child of children) if (!child.killed) child.kill()
  process.exitCode = code
}
function start(name, command, args, cwd, env = {}) {
  const child = spawn(command, args, { cwd, stdio: 'inherit', env: { ...process.env, ...env } })
  children.push(child)
  child.on('error', error => { console.error(`${name} 启动失败: ${error.message}`); stop(1) })
  child.on('exit', code => { if (!stopping) { console.error(`${name} 已退出 (${code})，正在停止其他服务。`); stop(1) } })
}
const mock = process.argv.includes('--mock')
console.log(`启动作品集、TourGuide 和游戏（游戏${mock ? '模拟' : '真实 AI'}模式）。按 Ctrl+C 停止。`)
start('作品集', process.execPath, [resolve(root, 'node_modules/vite/bin/vite.js'), '--host', '127.0.0.1', '--port', '5173', '--strictPort'], root)
start('TourGuide', python, ['app.py'], resolve(root, 'projects/tourguide/backend'), { PYTHONUNBUFFERED: '1', ...(mock ? { DEEPSEEK_API_KEY: '', SILICONFLOW_API_KEY: '' } : {}) })
start('被遗忘的名字', process.execPath, ['server.mjs', ...(mock ? ['--mock'] : [])], resolve(root, 'projects/forgotten-name'), { HOST: '127.0.0.1', PORT: '4173' })
process.on('SIGINT', () => stop())
process.on('SIGTERM', () => stop())

