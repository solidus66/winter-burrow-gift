import { useEffect, useRef } from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export default function App() {
  const scene=useRef<HTMLElement>(null), back=useRef<HTMLDivElement>(null), front=useRef<HTMLDivElement>(null), copy=useRef<HTMLDivElement>(null);
  useEffect(()=>{const el=scene.current;if(!el)return;const ctx=gsap.context(()=>{
    gsap.to(back.current,{yPercent:12,ease:'none',scrollTrigger:{trigger:el,start:'top top',end:'bottom top',scrub:true}});
    gsap.to(front.current,{yPercent:25,ease:'none',scrollTrigger:{trigger:el,start:'top top',end:'bottom top',scrub:true}});
    gsap.to(copy.current,{y:-70,opacity:0,ease:'none',scrollTrigger:{trigger:el,start:'top top',end:'65% top',scrub:true}});
  },el);return()=>ctx.revert()},[]);
  return <main>
    <section className="hero-scroll" ref={scene} aria-label="Начало путешествия"><div className="hero-sticky">
      <div className="aurora"/><div className="stars"/><div className="forest forest-back" ref={back}/>
      <div className="cottage-glow"/><div className="cottage-placeholder"><i/><i/></div><div className="forest forest-front" ref={front}/>
      <div className="snow-layer snow-one"/><div className="snow-layer snow-two"/>
      <div className="hero-content" ref={copy}><div className="eyebrow"><Sparkles size={14}/> Небольшое зимнее приключение</div>
        <h1>Там, где<br/><em>начинается</em> чудо</h1><p className="hero-description">В одном заснеженном лесу для тебя кое-что приготовили.</p>
        <a className="frost-button" href="#story">Заглянуть в историю <ArrowDown size={16}/></a></div>
      <div className="scroll-hint"><span/> Прокрути немного вниз</div><div className="glass-note"><b/> В лесу сегодня тихо</div>
    </div></section>
    <section className="story-intro" id="story"><div className="story-glass"><span className="section-kicker">Глава первая · Тихий вечер</span><h2>Следуй за огоньком</h2><p>Между заснеженными елями виднеется тёплый свет. Кажется, он указывает дорогу.</p></div></section>
  </main>;
}