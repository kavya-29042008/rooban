import { useEffect, useRef, useState } from 'react'
import { Baby, Landmark, PiggyBank, RefreshCw, FileCheck, Settings, HeartPulse, Phone, MessageCircle, Mail, MapPin, Menu, X, ArrowUp, Award, ChevronLeft, ChevronRight, Star, ShieldCheck } from 'lucide-react'
import { agent, nav, sectionId, stats, awards, testimonials, services, cats, plans } from './data.js'

const Icons = { ShieldCheck, Baby, Landmark, PiggyBank, RefreshCw, FileCheck, Settings, HeartPulse }
const wa = (text) => `https://wa.me/${agent.whatsapp}?text=${encodeURIComponent(text)}`

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { threshold: 0.12 })
    document.querySelectorAll('.rv').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Counter({ to, suffix }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setN(to)
      const t0 = performance.now()
      const tick = (t) => { const p = Math.min((t - t0) / 1200, 1); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); p < 1 && requestAnimationFrame(tick) }
      requestAnimationFrame(tick)
    })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [to])
  return <span ref={ref}>{n}{suffix}</span>
}

function Modal({ onClose, children, label }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose])
  return (
    <div className="ov" onClick={onClose}>
      <div className="md" role="dialog" aria-modal="true" aria-label={label} onClick={(e) => e.stopPropagation()}>
        <button className="mx" onClick={onClose} aria-label="Close"><X size={22} /></button>
        {children}
      </div>
    </div>
  )
}

function Header({ active }) {
  const [open, setOpen] = useState(false)
  const [sh, setSh] = useState(false)
  useEffect(() => { const f = () => setSh(scrollY > 8); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  return (
    <header className={`hd ${sh ? 'sh' : ''}`}>
      <div className="wrap hd-in">
        <a href="#home" className="logo" aria-label="P. Roobanraj home"><span className="lg"><ShieldCheck size={20} /></span><span>{agent.name}<small>{agent.title}</small></span></a>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <nav className={open ? 'open' : ''} aria-label="Main">
          {nav.map((n) => <a key={n} href={`#${sectionId(n)}`} className={active === sectionId(n) ? 'act' : ''} onClick={() => setOpen(false)}>{n}</a>)}
        </nav>
      </div>
    </header>
  )
}

const Head = ({ k, t, s }) => <div className="sh-head rv"><span className="eyebrow">{k}</span><h2>{t}</h2>{s && <p>{s}</p>}</div>

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="blob b1" /><div className="blob b2" />
      <div className="wrap hero-g">
        <div className="rv">
          <span className="pill"><ShieldCheck size={16} /> LIC Agent in {agent.city} · Code {agent.code}</span>
          <h1>Your Trusted Partner in Securing Tomorrow.</h1>
          <p className="lead">Personalized LIC insurance guidance to protect your family, secure your future, and achieve your financial goals.</p>
          <div className="btns"><a className="btn pr" href="#lic-plans">Explore LIC Plans</a><a className="btn ghost" href="#contact">Contact Your Advisor</a></div>
          <ul className="trust"><li><b>{agent.branch}</b></li><li>Centurion 2022-23 and 2023-24</li><li>Ardh Shatakveer 2024-25</li></ul>
        </div>
        <div className="ph rv"><img src="/img/p.jpg" alt="P. Roobanraj, LIC insurance advisor in Narikkudi" width="480" height="480" fetchPriority="high" /></div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="sec">
      <div className="wrap split">
        <div className="pic rv"><img src="/img/e1.jpg" alt="Receiving the Divisional Manager's Club for Agents certificate" loading="lazy" /><div className="tag"><b>{agent.name}</b><span>{agent.title}</span></div></div>
        <div className="rv">
          <span className="eyebrow">About</span>
          <h2>Insurance guidance that starts with your family</h2>
          <p>I am an LIC advisor from Salaimarikulam, Kariyapatti, working with the {agent.branch}. My office, Meciya Insurance, is in {agent.city}.</p>
          <p>Every family is different, so I begin by understanding your goals, income and responsibilities, then suggest only the LIC plans that fit.</p>
          <div className="mv">
            <div><h3>Customer-first</h3><p>Clear explanations, no pressure, and support long after the policy is issued.</p></div>
            <div><h3>Mission</h3><p>Help every family I serve to be financially protected.</p></div>
            <div><h3>Vision</h3><p>A trusted advisor in every home across the region.</p></div>
          </div>
          <a className="btn pr" href={wa('Hello Roobanraj, I would like personalised LIC guidance.')} target="_blank" rel="noopener">Get personalised guidance</a>
        </div>
      </div>
    </section>
  )
}

function Achievements() {
  const [z, setZ] = useState(null)
  return (
    <section id="achievements" className="sec alt">
      <div className="wrap">
        <Head k="Achievements" t="Recognised by LIC Madurai Division" s="Genuine milestones from my award trophies. More figures can be added in src/data.js." />
        <div className="stats">{stats.map((s) => <div className="stat rv" key={s.label}><Award size={22} /><b><Counter to={s.value} suffix={s.suffix} /></b><span>{s.label}</span></div>)}</div>
        <div className="aw">{awards.map(([f, c]) => <figure className="rv" key={f} onClick={() => setZ([f, c])}><img src={`/img/${f}.jpg`} alt={c} loading="lazy" /><figcaption>{c}</figcaption></figure>)}</div>
      </div>
      {z && <Modal onClose={() => setZ(null)} label={z[1]}><img className="zi" src={`/img/${z[0]}.jpg`} alt={z[1]} /><p className="zc">{z[1]}</p></Modal>}
    </section>
  )
}

function Testimonials() {
  const [i, setI] = useState(0)
  const n = testimonials.length
  useEffect(() => { if (n < 2) return; const t = setInterval(() => setI((x) => (x + 1) % n), 7000); return () => clearInterval(t) }, [n])
  return (
    <section id="testimonial" className="sec">
      <div className="wrap">
        <Head k="Testimonial" t="What clients say" />
        {n === 0 ? (
          <div className="tc empty rv"><h3>Client reviews are coming soon</h3><p>Already insured through me? I would value your feedback.</p><a className="btn pr" href={wa('Hello Roobanraj, I would like to share my feedback.')} target="_blank" rel="noopener">Share your experience</a></div>
        ) : (
          <div className="slider rv">
            <button aria-label="Previous" onClick={() => setI((i - 1 + n) % n)}><ChevronLeft /></button>
            <div className="tc"><div className="stars">{Array.from({ length: testimonials[i].rating || 5 }, (_, k) => <Star key={k} size={18} fill="currentColor" />)}</div><p>“{testimonials[i].text}”</p><b>{testimonials[i].name}</b><span>{testimonials[i].place}</span></div>
            <button aria-label="Next" onClick={() => setI((i + 1) % n)}><ChevronRight /></button>
          </div>
        )}
      </div>
    </section>
  )
}

function Services() {
  const [s, setS] = useState(null)
  return (
    <section id="services" className="sec alt">
      <div className="wrap">
        <Head k="Services" t="Support at every step" s="From choosing a plan to settling a claim." />
        <div className="cards">
          {services.map(([ic, t, d]) => { const I = Icons[ic]; return (
            <button className="card rv" key={t} onClick={() => setS([ic, t, d, services.find((x) => x[1] === t)[3]])}>
              <span className="ic"><I size={24} /></span><h3>{t}</h3><p>{d}</p><span className="more">Explore more →</span>
            </button>) })}
        </div>
      </div>
      {s && <Modal onClose={() => setS(null)} label={s[1]}><h3>{s[1]}</h3><p>{s[3]}</p><a className="btn pr" href={wa(`Hello Roobanraj, I need help with: ${s[1]}`)} target="_blank" rel="noopener">Ask on WhatsApp</a></Modal>}
    </section>
  )
}

function Plans() {
  const [c, setC] = useState('All')
  const [p, setP] = useState(null)
  const list = plans.filter((x) => c === 'All' || x.cat === c)
  return (
    <section id="lic-plans" className="sec">
      <div className="wrap">
        <Head k="LIC Plans" t="Plans I can help you with" s="Tap a plan for eligibility, premium and benefits. Final terms are in LIC's brochure." />
        <div className="chips" role="tablist">{cats.map((x) => <button key={x} aria-pressed={c === x} onClick={() => setC(x)}>{x}</button>)}</div>
        <div className="cards">
          {list.map((x) => (
            <article className="card plan rv" key={x.name}>
              <div className="pt"><span className="ic"><ShieldCheck size={22} /></span><span className="no">Plan {x.no}</span>{x.new && <span className="nw">New</span>}</div>
              <h3>{x.name}</h3><p>{x.short}</p>
              <ul>{x.features.slice(0, 3).map((f) => <li key={f}>{f}</li>)}</ul>
              <div className="row"><button className="btn sm pr" onClick={() => setP(x)}>Know More</button><a className="btn sm ghost" href={wa(`Hello Roobanraj, I would like details of LIC ${x.name} (Plan ${x.no})`)} target="_blank" rel="noopener">Enquire on WhatsApp</a></div>
            </article>
          ))}
        </div>
        <p className="note">Plan details are a summary and may change. Returns and bonuses are not guaranteed. Market-linked plans carry investment risk.</p>
      </div>
      {p && <Modal onClose={() => setP(null)} label={p.name}>
        <span className="no">LIC Plan {p.no} · {p.cat}</span><h3>{p.name}</h3><p>{p.short}</p>
        <dl><dt>Key features</dt><dd><ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul></dd><dt>Eligibility</dt><dd>{p.elig}</dd><dt>Premium payment</dt><dd>{p.prem}</dd><dt>Policy benefits</dt><dd>{p.ben}</dd></dl>
        <a className="btn pr" href={wa(`Hello Roobanraj, I would like details of LIC ${p.name} (Plan ${p.no})`)} target="_blank" rel="noopener">Enquire on WhatsApp</a>
      </Modal>}
    </section>
  )
}

function Contact() {
  const [f, setF] = useState({ name: '', phone: '', msg: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const send = (e) => { e.preventDefault(); open(wa(`Hello Roobanraj, I am ${f.name} (${f.phone}). ${f.msg}`), '_blank') }
  return (
    <section id="contact" className="sec alt">
      <div className="wrap">
        <Head k="Contact" t="Let's plan your family's future" />
        <div className="cg">
          <div className="rv">
            <div className="ci"><img src="/img/p.jpg" alt={agent.name} loading="lazy" /><div><b>{agent.name}</b><span>{agent.title} · Agency code {agent.code}</span></div></div>
            <ul className="cl">
              <li><Phone size={18} /> <a href={`tel:${agent.phone}`}>{agent.phoneText}</a></li>
              <li><MessageCircle size={18} /> <a href={wa('Hello Roobanraj')} target="_blank" rel="noopener">WhatsApp {agent.phoneText}</a></li>
              <li><Phone size={18} /> <a href={`tel:${agent.officePhone}`}>Office {agent.officePhoneText}</a></li>
              <li><Mail size={18} /> <a href={`mailto:${agent.email}`}>{agent.email}</a></li>
              <li><Mail size={18} /> <a href={`mailto:${agent.officeEmail}`}>{agent.officeEmail}</a></li>
              <li><MapPin size={18} /> <span>{agent.office}</span></li>
            </ul>
            <div className="btns"><a className="btn pr" href={`tel:${agent.phone}`}><Phone size={18} /> Call Now</a><a className="btn ghost" href={wa('Hello Roobanraj')} target="_blank" rel="noopener"><MessageCircle size={18} /> WhatsApp Now</a></div>
            <img className="vc" src="/img/card.jpg" alt="Visiting card of P. Roobanraj, LIC agent" loading="lazy" />
          </div>
          <div className="rv">
            <form onSubmit={send}>
              <h3>Send an enquiry</h3>
              <input required placeholder="Your name" value={f.name} onChange={set('name')} autoComplete="name" />
              <input required placeholder="Mobile number" inputMode="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" />
              <textarea rows="4" placeholder="Which plan or service do you need?" value={f.msg} onChange={set('msg')} />
              <button className="btn pr" type="submit">Send Enquiry</button>
              <small>Your enquiry opens in WhatsApp so I can reply directly.</small>
            </form>
            <iframe title="Office location map" loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(agent.mapQuery)}&output=embed`} />
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <div className="wrap fg">
        <div><b className="fb">{agent.name}</b><span>{agent.title}, {agent.branch}</span><p>Personalized LIC guidance for families in {agent.city}, Kariyapatti and Virudhunagar district.</p></div>
        <div><b>Quick links</b>{nav.map((n) => <a key={n} href={`#${sectionId(n)}`}>{n}</a>)}</div>
        <div><b>Connect</b><a href={`tel:${agent.phone}`}>{agent.phoneText}</a><a href={`mailto:${agent.email}`}>{agent.email}</a><a href={agent.facebook} target="_blank" rel="noopener">Facebook</a><a href={agent.instagram} target="_blank" rel="noopener">Instagram</a><a href={agent.telegram} target="_blank" rel="noopener">Telegram</a></div>
      </div>
      <div className="wrap legal">© {new Date().getFullYear()} {agent.name}. This is an independent LIC agent website and not the official website of Life Insurance Corporation of India. LIC and its logo belong to LIC of India. Insurance is the subject matter of solicitation.</div>
    </footer>
  )
}

export default function App() {
  const [active, setActive] = useState('home')
  const [top, setTop] = useState(false)
  useReveal()
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    nav.forEach((n) => { const el = document.getElementById(sectionId(n)); el && io.observe(el) })
    const f = () => setTop(scrollY > 600); addEventListener('scroll', f, { passive: true })
    return () => { io.disconnect(); removeEventListener('scroll', f) }
  }, [])
  return (
    <>
      <Header active={active} />
      <main><Hero /><About /><Achievements /><Testimonials /><Services /><Plans /><Contact /></main>
      <Footer />
      <a className="wa" href={wa('Hello Roobanraj')} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><MessageCircle size={26} /></a>
      {top && <button className="up" aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={20} /></button>}
    </>
  )
}
