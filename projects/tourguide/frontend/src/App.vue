<template>
  <div class="app-shell">
    <Sidebar />
    <main class="main-content">
      <div class="ai-toolbar"><span>{{ statusLabel }}</span><button type="button" @click="openSettings">AI 设置</button></div>
      <router-view />
    </main>
    <div v-if="showSettings" class="ai-overlay" @click.self="showSettings = false">
      <section class="ai-dialog" role="dialog" aria-modal="true" aria-labelledby="ai-title">
        <button class="ai-close" aria-label="关闭" @click="showSettings = false">×</button>
        <p class="ai-eyebrow">TOURGUIDE · AI SETTINGS</p><h2 id="ai-title">选择你的 AI 体验</h2>
        <p class="ai-explain">行程规划和问答使用 DeepSeek；可选的 SiliconFlow 密钥用于手账背景图。使用真实 API 会向对应服务发送请求，可能产生费用。</p>
        <div class="ai-mode"><button :class="{ selected: mode === 'real' }" @click="mode = 'real'">真实 AI</button><button :class="{ selected: mode === 'demo' }" @click="mode = 'demo'">模拟体验</button></div>
        <template v-if="mode === 'real'"><label>DeepSeek API Key <span v-if="serverKey">（本地服务端已配置，可留空）</span><input v-model.trim="deepseekKey" type="password" autocomplete="off" placeholder="输入 DeepSeek API Key" /></label><label>SiliconFlow API Key <span>（可选，手账背景图）</span><input v-model.trim="siliconKey" type="password" autocomplete="off" placeholder="可选" /></label><p class="ai-note">填写只代表已配置，首次请求才会验证密钥。密钥保存在当前标签页的 sessionStorage，不写入源码、数据库或存档；关闭标签页后清除。</p></template>
        <p v-else class="ai-note">模拟体验会返回预设示例，不调用真实 AI；手账背景图也不会调用图片服务。</p>
        <p v-if="error" class="ai-error" role="alert">{{ error }}</p><div class="ai-actions"><button class="ai-save" @click="saveSettings">保存并继续</button><button class="ai-clear" @click="clearSettings">清除会话密钥</button></div>
      </section>
    </div>
  </div>
</template>
<script setup>
import { computed, onMounted, ref } from 'vue'
import Sidebar from './components/Sidebar.vue'
const showSettings = ref(false), mode = ref('real'), deepseekKey = ref(''), siliconKey = ref(''), serverKey = ref(false), error = ref('')
const savedMode = ref(sessionStorage.getItem('tourguide-ai-mode') || '')
const statusLabel = computed(() => savedMode.value === 'demo' ? '模拟模式 · 预设内容' : (sessionStorage.getItem('tourguide-deepseek-key') || serverKey.value) ? '真实 AI · 已配置，未验证' : '尚未配置 AI')
function openSettings() { mode.value = savedMode.value || 'real'; deepseekKey.value = sessionStorage.getItem('tourguide-deepseek-key') || ''; siliconKey.value = sessionStorage.getItem('tourguide-siliconflow-key') || ''; error.value = ''; showSettings.value = true }
function saveSettings() {
  if (mode.value === 'real' && !deepseekKey.value && !serverKey.value) { error.value = '请填写 DeepSeek API Key，或选择模拟体验。'; return }
  if (deepseekKey.value) sessionStorage.setItem('tourguide-deepseek-key', deepseekKey.value); else sessionStorage.removeItem('tourguide-deepseek-key')
  if (siliconKey.value) sessionStorage.setItem('tourguide-siliconflow-key', siliconKey.value); else sessionStorage.removeItem('tourguide-siliconflow-key')
  sessionStorage.setItem('tourguide-ai-mode', mode.value); savedMode.value = mode.value; showSettings.value = false
}
function clearSettings() { sessionStorage.removeItem('tourguide-deepseek-key'); sessionStorage.removeItem('tourguide-siliconflow-key'); sessionStorage.removeItem('tourguide-ai-mode'); deepseekKey.value = ''; siliconKey.value = ''; savedMode.value = ''; mode.value = 'real'; error.value = '' }
onMounted(async () => {
  try { const response = await fetch('/api/ai-status', { cache: 'no-store' }); if (!response.ok) throw new Error(); const status = await response.json(); serverKey.value = status.serverKeyConfigured } catch { error.value = '无法连接本地服务，请确认 TourGuide 已启动。' }
  if (!savedMode.value && !serverKey.value) { const connectionError = error.value; openSettings(); if (connectionError) error.value = connectionError }
})
</script>
<style>
.app-shell{display:flex;min-height:100vh;background:#f5f5f8}.main-content{flex:1;overflow-y:auto;min-height:100vh}.ai-toolbar{display:flex;justify-content:flex-end;align-items:center;gap:12px;padding:12px 24px;background:#fffaf6;color:#78665a;font-size:13px}.ai-toolbar button{border:1px solid #e2c7b8;background:#fff;border-radius:9px;padding:7px 12px;color:#975d45;cursor:pointer}.ai-overlay{position:fixed;inset:0;z-index:100;background:#26201dcc;display:grid;place-items:center;padding:20px}.ai-dialog{position:relative;width:min(510px,100%);max-height:90vh;overflow:auto;box-sizing:border-box;border-radius:20px;padding:32px;background:#fffaf5;color:#493a32;box-shadow:0 20px 80px #0004}.ai-close{position:absolute;right:20px;top:14px;border:0;background:none;font-size:28px;cursor:pointer;color:#806d60}.ai-eyebrow{font-size:11px;letter-spacing:.14em;color:#bf8264}.ai-dialog h2{font-size:24px;margin:8px 0 12px}.ai-explain,.ai-note{font-size:13px;line-height:1.7;color:#7c6f66}.ai-mode{display:flex;gap:10px;margin:20px 0}.ai-mode button,.ai-clear{border:1px solid #e4d4ca;background:white;border-radius:9px;padding:10px 16px;color:#765c4f;cursor:pointer}.ai-mode button.selected{background:#bb6b4b;color:#fff;border-color:#bb6b4b}.ai-dialog label{display:block;font-size:14px;font-weight:600;margin:16px 0}.ai-dialog label span{font-size:12px;font-weight:400;color:#9b8c82}.ai-dialog input{display:block;width:100%;box-sizing:border-box;border:1px solid #d9c7bb;border-radius:9px;padding:12px;margin-top:8px;font:inherit;background:#fff}.ai-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:20px}.ai-save{border:0;border-radius:9px;padding:11px 18px;background:#b9694b;color:white;cursor:pointer}.ai-error{color:#b33b31;font-size:13px}@media(max-width:700px){.ai-toolbar{padding:10px;flex-wrap:wrap}}
</style>

