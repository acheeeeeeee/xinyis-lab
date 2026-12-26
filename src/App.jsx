import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, BookOpen, Laptop, Lightbulb, Pause, Play, X } from 'lucide-react'
import lake from './assets/spring-lake.png'
import desk from './assets/studio-desk.png'
import PortfolioScreen from './components/PortfolioScreen.jsx'
import ResumeBook from './components/ResumeBook.jsx'

const petals = Array.from({ length: 18 }, (_, i) => ({ left: `${(i * 37 + 9) % 100}%`, delay: `${(i * 1.37) % 11}s`, duration: `${10 + (i % 5) * 2}s`, size: `${8 + (i % 3) * 3}px` }))

function Welcome({ onEnter, paused, setPaused, reduceMotion }) {
  return <section className="scene welcome" aria-label="樱花湖畔欢迎场景">
    <div className="scene-image" style={{ backgroundImage: `url(${lake})` }} />
    <div className="welcome-shade" />
    <div className="petals" aria-hidden="true">{petals.map((p, i) => <span key={i} style={{ '--left': p.left, '--delay': p.delay, '--duration': p.duration, '--size': p.size }} />)}</div>
    <header className="topbar"><a className="wordmark" href="#home">Xinyi's Lab <span>✳</span></a><span className="top-note">A LITTLE WORLD OF IDEAS</span></header>
    <div className="welcome-copy"><p className="eyebrow">WELCOME TO MY LITTLE WORLD</p><h1>Hi, I'm Xinyi<span>.</span></h1><p className="intro">在好奇心的引路下，<br />慢慢探索，认真创造。</p><p className="intro-en">A little space for ideas, experiments & things I make.</p><button className="enter-button" onClick={onEnter}>走进我的工作室 <span>↗</span></button></div>
    <div className="welcome-bottom"><span>✿ &nbsp; TAKE YOUR TIME, LOOK AROUND</span><button className="pause-button" disabled={reduceMotion} onClick={() => setPaused(!paused)} aria-label={paused ? '恢复自动进入' : '暂停自动进入'}>{paused ? <Play size={14}/> : <Pause size={14}/>} {reduceMotion ? '已关闭自动进入' : paused ? '自动进入已暂停' : '稍后自动进入 · 点击暂停'}</button></div>
  </section>
}

function Studio({ onBack, onOpen }) {
  const [lampOn, setLampOn] = useState(true)
  return <section className="scene studio" aria-label="可互动的书桌场景">
    <div className="desk-frame"><img src={desk} alt="傍晚工作室里的木质书桌，桌上有台灯、电脑和笔记本" /><div className={'darkness ' + (lampOn ? '' : 'is-dark')} aria-hidden="true" />
      <button className="hotspot lamp" onClick={() => setLampOn(!lampOn)} aria-label={lampOn ? '关闭台灯' : '打开台灯'} aria-pressed={lampOn}><span>✦<small>{lampOn ? '关灯' : '开灯'}</small></span></button>
      <button className="hotspot computer" onClick={() => onOpen('works')} aria-label="打开电脑，查看作品集入口"><span>✦<small>作品集</small></span></button>
      <button className="hotspot notebook" onClick={() => onOpen('resume')} aria-label="打开笔记本，查看简历入口"><span>✦<small>关于我</small></span></button>
    </div>
    <header className="topbar studio-header"><button className="back-button" onClick={onBack}><ArrowLeft size={16}/> 返回湖畔</button><span className="wordmark">Xinyi's Lab <span>✳</span></span></header>
    <div className="studio-intro"><p className="eyebrow">WELCOME INSIDE</p><h2>欢迎来到我的工作室</h2><p>点点桌上的物件，看看会发生什么。</p></div>
    <div className="studio-controls" aria-label="场景快捷操作"><button onClick={() => setLampOn(!lampOn)}><Lightbulb size={16}/>{lampOn ? '关灯' : '开灯'}</button><button onClick={() => onOpen('resume')}><BookOpen size={16}/> 简历</button><button onClick={() => onOpen('works')}><Laptop size={16}/> 作品集</button></div>
    <p className="studio-hint">✦ &nbsp; CLICK, EXPLORE, STAY A WHILE</p>
  </section>
}

function App() {
  const [scene, setScene] = useState('welcome')
  const [paused, setPaused] = useState(false)
  const [panel, setPanel] = useState(null)
  const reduceMotion = useReducedMotion()
  useEffect(() => { if (scene !== 'welcome' || paused || reduceMotion) return; const timer = window.setTimeout(() => setScene('studio'), 14000); return () => window.clearTimeout(timer) }, [scene, paused, reduceMotion])
  useEffect(() => { if (!panel) return; const close = (event) => { if (event.key === 'Escape') setPanel(null) }; window.addEventListener('keydown', close); return () => window.removeEventListener('keydown', close) }, [panel])
  return <main id="home"><AnimatePresence mode="wait"><motion.div key={scene} initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.65 }}>{scene === 'resume' ? <ResumeBook onBack={() => setScene('studio')} /> : scene === 'portfolio' ? <PortfolioScreen onBack={() => setScene('studio')} /> : scene === 'welcome' ? <Welcome onEnter={() => setScene('studio')} paused={paused || !!reduceMotion} setPaused={setPaused} reduceMotion={reduceMotion} /> : <Studio onBack={() => { setScene('welcome'); setPaused(true) }} onOpen={(target) => setScene(target === 'works' ? 'portfolio' : 'resume')} />}</motion.div></AnimatePresence><AnimatePresence>{panel && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPanel(null)}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={event => event.stopPropagation()}><button className="close-button" onClick={() => setPanel(null)} aria-label="关闭"><X size={20}/></button><span className="modal-icon">{panel === 'resume' ? <BookOpen /> : <Laptop />}</span><p className="eyebrow">A LITTLE SOMETHING IN PROGRESS</p><h2 id="modal-title">{panel === 'resume' ? '翻开我的笔记本' : '打开作品集'}</h2><p>{panel === 'resume' ? '这里以后会放上我的故事、经历和简历。' : '这里以后会收集我的 AI 应用、软件与游戏、研究和实验。'}</p><p className="modal-note">内容正在慢慢准备中，敬请期待。</p><button className="modal-return" onClick={() => setPanel(null)}>回到书桌</button></div></motion.div>}</AnimatePresence></main>
}
export default App



