import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, Sparkles, X } from 'lucide-react'
import computer from '../assets/portfolio-computer.png'

const gameUrl = import.meta.env.VITE_GAME_URL || 'https://forgotten-name.onrender.com'
const tourUrl = import.meta.env.VITE_TOURGUIDE_URL || (import.meta.env.DEV ? 'http://127.0.0.1:5000/' : '')

const projects = [
  { id: 'forgotten-name', category: 'INTERACTIVE STORY', title: '霍格沃茨：被遗忘的名字', caption: 'AI 驱动的网页文字冒险', mark: '✦', state: 'Play Demo', liveUrl: gameUrl, theme: 'magic' },
  { id: 'tourguide', category: 'AI TRAVEL PLANNER', title: 'TourGuide', caption: '旅行规划与手账生成', mark: '⌁', state: tourUrl ? '打开应用' : '上线准备中', href: tourUrl, theme: 'travel' },
  { id: 'third-game', category: 'A NEW EXPERIMENT', title: '第三个游戏', caption: '里德尔的笔记本 · 构思中', mark: '✧', state: '概念探索中', theme: 'diary' },
  { id: 'coming-soon', category: 'MORE TO COME', title: '敬请期待', caption: '更多灵感正在路上', mark: '✳', state: 'COMING SOON', theme: 'future' },
]

export default function PortfolioScreen({ onBack }) {
  const [selected, setSelected] = useState(null)
  return <section className="portfolio-scene" aria-label="电脑作品集">
    <button className="portfolio-back" onClick={onBack}><ArrowLeft size={16} /> 返回书桌</button>
    <div className="computer-frame"><img className="computer-photo" src={computer} alt="电脑前的第一人称视角，键盘上放着做了粉色和玫瑰金美甲的双手" />
      <div className="computer-display"><div className="browser-bar"><div className="browser-dots"><i/><i/><i/></div><span className="browser-arrows">‹ &nbsp; › &nbsp; ↻</span><div className="address-bar"><span>⌑</span> xinyis-lab / portfolio</div><span className="browser-menu">⋯</span></div>
        <div className="portfolio-page"><div className="portfolio-heading"><div><p>THE LITTLE THINGS I MAKE <Sparkles size={12}/></p><h1>My project journal<span>.</span></h1><div>一些想法，一些实验，一点点正在发生的故事。</div></div><span className="portfolio-brand">XINYI'S LAB<br/><small>PERSONAL COLLECTION</small></span></div>
          <div className="project-grid">
            {projects.map((project, index) => {
              const className = `project-tile ${project.theme}`
              const content = <>
                <div className="tile-top"><span>{project.category}</span><ArrowUpRight size={16}/></div>
                <span className="tile-mark" aria-hidden="true">{project.mark}</span>
                <div className="tile-copy">
                  <span className="tile-number">0{index + 1} / {project.liveUrl
                    ? <span className="border border-current px-1.5 py-px font-bold">{project.state} ↗</span>
                    : project.state}</span>
                  <h2>{project.title}</h2>
                  <p>{project.caption}</p>
                </div>
              </>
              if (project.liveUrl) {
                return <a key={project.id} className={className} href={project.liveUrl}
                  target="_blank" rel="noopener noreferrer">{content}</a>
              }
              return <button key={project.id} className={className}
                onClick={() => project.href ? window.open(project.href, '_blank', 'noopener,noreferrer') : setSelected(project)}>
                {content}
              </button>
            })}
          </div>
          <div className="portfolio-foot"><span>CREATED WITH CURIOSITY</span><span>✳ &nbsp; KEEP EXPLORING</span></div></div>
        {selected && <div className="project-overlay" onClick={() => setSelected(null)}><div className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" onClick={e => e.stopPropagation()}><button className="project-close" onClick={() => setSelected(null)} aria-label="关闭"><X size={18}/></button><p>{selected.category}</p><h2 id="project-dialog-title">{selected.title}</h2><div>{selected.id === 'third-game' ? '这个想法还在构思中，具体内容以后一起完善。' : selected.id === 'coming-soon' ? '新的想法正在慢慢生长。' : '项目详情页将在后续完善，目前还没有设置跳转链接。'}</div><button className="project-return" onClick={() => setSelected(null)}>返回项目列表</button></div></div>}
      </div>
    </div><p className="portfolio-mobile-hint">点击卡片打开项目 · Play Demo 将在新标签页打开</p>
  </section>
}

