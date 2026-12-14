import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { Routes, Route, Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { CalendarDays, Clock3, ExternalLink, MapPin, Menu, X, ArrowUp, ArrowDown, ArrowUpRight, ArrowRight, MailOpen } from 'lucide-react';
import { events, marriageDua } from './data';

const BISMILLAH = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ';
const reveal = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-70px' }, transition: { duration: .7 } };

function Ornament() { return <div className="ornament" aria-hidden="true"><span /><i>✦</i><span /></div>; }

function Botanical({ className = '' }) {
  return <svg className={`botanical ${className}`} viewBox="0 0 240 420" fill="none" aria-hidden="true"><path d="M36 412C140 296 74 176 191 16M83 345C28 290 43 234 24 198M104 272C172 248 193 205 222 173M114 181C58 155 72 115 53 83" stroke="currentColor" strokeWidth="1.5"/>{[[175,48,-28],[147,96,28],[126,145,-25],[113,204,25],[107,252,-25],[91,302,25],[63,365,-22],[48,278,-38],[33,230,-25],[160,236,50],[195,202,48],[83,143,-40]].map(([x,y,r],i)=><ellipse key={i} cx={x} cy={y} rx="12" ry="31" transform={`rotate(${r} ${x} ${y})`} fill="currentColor" fillOpacity=".13" stroke="currentColor" strokeWidth=".8"/>)}</svg>;
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);
  useEffect(() => {
    if (!open) return;
    const dismiss = (event) => { if (event.key === 'Escape') { setOpen(false); menuButton.current?.focus(); } };
    document.addEventListener('keydown', dismiss);
    return () => document.removeEventListener('keydown', dismiss);
  }, [open]);
  return <><a className="skip-link" href="#main-content">Skip to content</a><header className="nav"><NavLink to="/wedding" className="monogram" aria-label="Wedding home">A <em>&amp;</em> S<span>25.12.26</span></NavLink><button ref={menuButton} className="menu-button" onClick={() => setOpen(!open)} aria-controls="main-navigation" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X/> : <Menu/>}</button><nav id="main-navigation" className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation"><NavLink to="/wedding" onClick={()=>setOpen(false)}>Wedding</NavLink><NavLink to="/valima" onClick={()=>setOpen(false)}>Valima</NavLink><Link to="/wedding#venues" onClick={()=>setOpen(false)}>Venues <ArrowUpRight size={14}/></Link></nav></header>{open && <button className="menu-backdrop" tabIndex={-1} aria-label="Close navigation" onClick={() => setOpen(false)}/>}</>;
}

function Invitation() {
  const [phase, setPhase] = useState('closed');
  const navigate = useNavigate();
  const reduced = useReducedMotion();
  const hasOpened = phase !== 'closed';
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, []);
  useEffect(() => {
    if (!hasOpened) return;
    const steps = reduced
      ? [setTimeout(() => navigate('/wedding'), 180)]
      : [setTimeout(() => setPhase('card'), 800), setTimeout(() => setPhase('leaving'), 2350), setTimeout(() => navigate('/wedding'), 2950)];
    return () => steps.forEach(clearTimeout);
  }, [hasOpened, navigate, reduced]);
  const open = () => { if (phase === 'closed') setPhase('opening'); };
  return <main className={`entrance ${phase}`}>
    <div className="entrance-border" aria-hidden="true"/>
    <div className="entrance-top"><span className="mini-monogram">A <i>&amp;</i> S</span><span>A celebration of love &amp; duas</span><span>December 2026</span></div>
    <Botanical className="entrance-sprig left"/><Botanical className="entrance-sprig right"/>
    <motion.div className="entrance-copy" initial={{opacity:0,y:14}} animate={{opacity:hasOpened ? 0 : 1,y:hasOpened ? -12 : 0}} transition={{duration:hasOpened ? .45 : .8}}>
      <p className="arabic" lang="ar">{BISMILLAH}</p><p className="eyebrow">Together with their families</p>
      <h1>Shiba Afsheen <span>&amp;</span> Shayaan Patel</h1>
      <p className="entrance-subtitle">A new chapter. A beautiful beginning. You’re invited.</p>
    </motion.div>
    <div className="envelope-scene">
      <div className="scene-halo" aria-hidden="true"/><span className="scene-caption">A little envelope,<br/><i>a lifetime of love.</i></span>
      <button className="envelope-stage" onClick={open} disabled={phase !== 'closed'} aria-label="Open wedding invitation">
        <div className="envelope-back"/>
        <div className="invitation-card"><span className="card-flower">✧</span><small>With love, we invite you</small><h2>Shiba <i>&amp;</i> Shayaan</h2><Ornament/><p>A day of love, togetherness<br/>and new beginnings.</p><strong>25 DECEMBER 2026</strong></div>
        <div className="envelope-flap"/><div className="envelope-front"/><div className="envelope-bottom"/>
        <span className="envelope-address">To our dearest family &amp; friends</span><span className="wax">A<i>&amp;</i>S</span>
      </button>
      <span className="scene-note">Sealed with love<span aria-hidden="true">↶</span></span>
      <div className="opening-sparkles" aria-hidden="true">{Array.from({length:10},(_,i)=><i key={i} style={{'--i':i,'--x':`${(i%5-2)*64}px`,'--y':`${-80-(i%3)*65}px`}}>✦</i>)}</div>
    </div>
    <div className="entrance-actions"><button className="gold-button open-button" onClick={open} disabled={phase !== 'closed'}><MailOpen size={17}/><span>{phase === 'closed' ? 'Open your invitation' : 'A beautiful beginning…'}</span><ArrowRight size={17}/></button><p role="status">{phase === 'closed' ? 'Tap the seal to unfold our story' : 'Opening your invitation'}</p><Link className="skip-entrance" to="/wedding">Skip to celebration <ArrowUpRight size={13}/></Link></div>
    <div className="entrance-bottom"><span>25 DECEMBER 2026</span><span className="bottom-star">✦</span><span>UDGIR, MAHARASHTRA</span></div>
    <div className="entrance-curtain" aria-hidden="true"/>
  </main>;
}

function Hero({ valima=false }) {
  return <section className={`hero ${valima?'valima-hero':''}`}><Botanical className="hero-sprig left"/><Botanical className="hero-sprig right"/><div className="arch"><motion.div initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.8}}><p className="arabic" lang="ar">{BISMILLAH}</p><p className="translation">In the name of Allah, the Most Beneficent and the Most Merciful.</p><Ornament/><p className="eyebrow">{valima?'A joyful celebration':'You are cordially invited'}</p><h1>{valima?'Valima Reception':<>Shiba Afsheen<span className="amp">&amp;</span>Shayaan Patel</>}</h1>{valima&&<h2 className="couple-small">Shiba Afsheen <i>&amp;</i> Shayaan Patel</h2>}<p className="intro">{valima?'With joy and gratitude, we invite you to celebrate this special occasion.':'With grateful hearts, we request the pleasure of your company at our wedding celebration.'}</p><time dateTime={valima ? '2026-12-27' : '2026-12-25'}>{valima?'Sunday, 27 December 2026':'Friday, 25 December 2026'}</time><div className="hero-actions"><a className="gold-button" href="#venues">Explore the celebration <ArrowDown size={16}/></a></div></motion.div></div><a href="#celebration" className="scroll-cue"><span>More love awaits below</span><ArrowDown size={15}/></a></section>;
}

function Countdown({ target, title }) {
  const calculate=()=>{const diff=Math.max(0,new Date(target).getTime()-Date.now()); return {done:diff===0,Days:Math.floor(diff/864e5),Hours:Math.floor(diff%864e5/36e5),Minutes:Math.floor(diff%36e5/6e4),Seconds:Math.floor(diff%6e4/1000)}};
  const [left,setLeft]=useState(calculate); useEffect(()=>{const id=setInterval(()=>setLeft(calculate()),1000);return()=>clearInterval(id)},[target]);
  return <section className="countdown section"><motion.div {...reveal}><p className="eyebrow">A blessed day awaits</p><h2>{title}</h2>{left.done?<p className="celebration">The Celebration Has Begun!</p>:<div className="count-grid">{['Days','Hours','Minutes','Seconds'].map(k=><div className="count-card" key={k}><strong>{String(left[k]).padStart(2,'0')}</strong><span>{k}</span></div>)}</div>}</motion.div></section>;
}

function Family() { return <section className="section family"><motion.div {...reveal} className="section-heading"><p className="eyebrow">Two hearts, two families</p><h2>Blessed in Union</h2><Ornament/></motion.div><div className="family-grid"><motion.article {...reveal} className="family-card"><span>Bride</span><h3>Shiba Afsheen</h3><p>Daughter of<br/><b>Mrs. &amp; Mr. Shaikh Zafar Patel</b></p><small>B.Sc., B.Ed.</small></motion.article><motion.article {...reveal} className="family-card"><span>Groom</span><h3>Shayaan Patel</h3><p>Son of <b>Imtiyaz Hussain Patel</b><br/>Grandson of <b>Miyasaab Patel</b></p><small>B.E. (Electrical)</small></motion.article></div></section>; }

function Venue({ event, tone=false }) { const maps=`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(event.query)}`; return <motion.article {...reveal} className={`venue-card ${tone?'tone':''}`}><div className="venue-title"><MapPin/><div><p className="eyebrow">You are cordially invited</p><h2>{event.label}</h2></div></div><div className="details"><p><CalendarDays/><span><small>Date</small>{event.date}{event.hijri&&<em>{event.hijri}</em>}</span></p><p><Clock3/><span><small>Time</small>{event.time}</span></p><p><MapPin/><span><small>Venue</small><b>{event.venue}</b><em>{event.address}</em></span></p></div><div className="venue-actions"><a className="gold-button" href={maps} target="_blank" rel="noopener noreferrer">Get Directions <ExternalLink size={16}/></a></div></motion.article>; }

function Dua({ compact=false }) { return <section className="section dua"><motion.div {...reveal} className="dua-frame">{!compact&&<><p className="arabic verse" dir="rtl">وَمِنْ ءَايَٰتِهِۦٓ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَٰجًا لِّتَسْكُنُوٓا۟ إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِى ذَٰلِكَ لَءَايَٰتٍ لِّقَوْمٍ يَتَفَكَّرُونَ</p><p className="translation quote">“And one of His signs is that He created for you spouses from among yourselves so that you may find comfort in them. And He has placed between you compassion and mercy.”</p><small>Surah Ar-Rum (30:21)</small><Ornament/></>}<p className="arabic dua-text" dir="rtl">{marriageDua}</p><p className="translation">“May Allah bless you, shower His blessings upon you, and unite you both in goodness.”</p>{compact&&<><h2>Shiba Afsheen <i>&amp;</i> Shayaan Patel</h2><p>We look forward to celebrating this blessed evening with you.</p></>}</motion.div></section>; }

function Footer() { const isValima = useLocation().pathname === '/valima'; return <footer><p className="arabic" lang="ar">{BISMILLAH}</p><h2>Shiba Afsheen <i>&amp;</i> Shayaan Patel</h2><p>May Allah bless this beautiful union and grant the couple a life filled with love, mercy and happiness.</p><div className="footer-dates"><span>Wedding<br/><b>25 December 2026</b></span><span>Valima<br/><b>27 December 2026</b></span></div><small>Made with love and duas.</small><Link className="footer-link" to={isValima ? "/" : "/valima"}>{isValima ? <>Open the envelope again <MailOpen size={14}/></> : <>Open the Valima section <ArrowRight size={14}/></>}</Link></footer>; }

function PageShell({children}) {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
    document.getElementById('main-content')?.focus({ preventScroll: true });
  }, [location.pathname, location.hash, location.key]);

  return <><Navbar/><main id="main-content" tabIndex={-1}>{children}</main><Footer/><Utilities/></>;
}
function Wedding(){return <PageShell><Hero/><div id="celebration"><Family/></div><Countdown target={events.wedding.target} title="Counting down to forever"/><section id="venues" className="section celebration-section"><div className="section-heading"><p className="eyebrow">Be part of our beautiful beginning</p><h2>A day to remember</h2><p>Join us for our Nikah, then an evening of togetherness.</p><Ornament/></div><div className="venues"><Venue event={events.wedding}/><Venue event={events.dinner} tone/></div><Link className="celebration-link" to="/valima">The celebrations continue at our Valima <ArrowRight size={18}/></Link></section><Dua/></PageShell>}
function Valima(){return <PageShell><Hero valima/><div id="celebration"><Countdown target={events.valima.target} title="An evening to look forward to"/></div><section id="venues" className="section celebration-section"><div className="section-heading"><p className="eyebrow">With our loved ones, by our side</p><h2>Celebrate with us</h2><Ornament/></div><div className="venues single"><Venue event={events.valima}/></div><Link className="celebration-link" to="/wedding">Explore the wedding celebration <ArrowRight size={18}/></Link></section><Dua compact/></PageShell>}

function Utilities() {
  const [top, setTop] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const onScroll = () => setTop(window.scrollY > 500);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <div className="utilities"><AnimatePresence>{top&&<motion.button className="top-button" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>window.scrollTo({top:0,behavior:reduced?'instant':'smooth'})} aria-label="Back to top"><ArrowUp size={18}/></motion.button>}</AnimatePresence></div>;
}

export default function App(){return <MotionConfig reducedMotion="user"><Routes><Route path="/" element={<Invitation/>}/><Route path="/wedding" element={<Wedding/>}/><Route path="/valima" element={<Valima/>}/><Route path="*" element={<Wedding/>}/></Routes></MotionConfig>}
