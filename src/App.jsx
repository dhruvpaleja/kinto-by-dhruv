import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";

const BASE = import.meta.env.BASE_URL;
const FILM = "https://www.youtube.com/watch?v=t6ONqK1ulAw";
const EP1_SHORT = "https://www.youtube.com/shorts/wLGRhU5yJkA";

const CUTS = [
  { id: "herbs", name: "The herb garden", line: "Touch nature, feeling the flow of the season." },
  { id: "train", name: "The train and the meadery", line: "Immerse in the character of the place, savoring the moment." },
  { id: "lake", name: "The lake", line: "Clear your mind, finding a space where you feel at ease." },
];

function useViewport() {
  const [s, set] = useState({ w: typeof window === "undefined" ? 1440 : window.innerWidth, h: typeof window === "undefined" ? 900 : window.innerHeight });
  useEffect(() => {
    const f = () => set({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  return s;
}

function Strip() {
  return (
    <div className="fixed inset-x-0 top-0 z-50 bg-deep text-white text-[12.5px] sm:text-[13px] text-center py-1.5 px-3 tracking-[.04em]">
      Concept by Dhruv Paleja, not KINTO&rsquo;s official site
    </div>
  );
}

function Header() {
  return (
    <header className="absolute inset-x-0 top-[30px] z-40">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-10 h-[64px] flex items-center justify-between">
        <img src={`${BASE}img/logo.svg`} alt="KINTO" className="h-[17px] sm:h-[19px] w-auto" />
        <a href="#me" className="text-[13px] tracking-[.06em] text-ink underline underline-offset-[6px] decoration-soft hover:decoration-ink">Who made this</a>
      </div>
    </header>
  );
}

/* The film starts wide and full-bleed. Scrolling closes it into the upright frame a phone uses.
   On a phone it does the reverse: the thin wide strip opens up to fill the screen. */
function Hero() {
  const ref = useRef(null);
  const { w, h } = useViewport();
  const mobile = w < 768;
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const top = mobile ? 30 : 94;
  const avail = h - top;
  const w0 = mobile ? w : w - 80, h0 = mobile ? Math.round((w * 9) / 16) : avail - 40;
  const h1 = mobile ? avail : Math.round(avail * 0.88);
  const w1 = mobile ? w : Math.round((h1 * 9) / 16);
  const bw = useTransform(p, [0.08, 0.62], [w0, w1]);
  const bh = useTransform(p, [0.08, 0.62], [h0, h1]);
  const intro = useTransform(p, [0, 0.2], [1, 0]);
  const introY = useTransform(p, [0, 0.2], [0, -30]);
  const outro = useTransform(p, [0.62, 0.78], [0, 1]);
  const lineO = useTransform(p, [0.66, 0.8], [0, 1]);

  return (
    <section ref={ref} className="relative h-[280vh]" aria-label="Journey Mornings, from wide to upright">
      <div className="sticky top-0 h-screen overflow-hidden bg-white" style={{ paddingTop: top }}>
        <div className={`relative w-full h-full flex justify-center ${mobile ? "items-center" : "items-start"}`}>
          <motion.div style={{ width: bw, height: bh }} className="relative overflow-hidden bg-paper">
            <video className="absolute inset-0 w-full h-full object-cover" src={`${BASE}videos/hero.mp4`} poster={`${BASE}videos/hero.jpg`}
              autoPlay loop muted playsInline preload="auto" aria-hidden="true" />
            {!mobile && (
              <motion.div style={{ opacity: intro, y: introY }} className="absolute inset-0 flex flex-col justify-end p-10 lg:p-16 bg-gradient-to-t from-black/35 via-black/0 to-black/0">
                <h1 className="serif text-white text-[56px] lg:text-[84px] leading-[1.02] max-w-[14ch]">Journey Mornings, held upright.</h1>
                <p className="mt-5 text-white/90 text-[16px] lg:text-[17px] leading-[1.6] max-w-[46ch]">
                  Three short vertical cuts of Morning Inspiration ep.02, made by Dhruv Paleja. Scroll to turn the film.
                </p>
              </motion.div>
            )}
            <motion.p style={{ opacity: lineO }} className="serif absolute inset-x-0 bottom-[16%] px-6 text-center text-white text-[19px] sm:text-[21px] leading-[1.45] [text-shadow:0_0_14px_rgba(0,0,0,.35)]">
              Touch nature, feeling the flow of the season.
            </motion.p>
          </motion.div>

          {mobile && (
            <motion.div style={{ opacity: intro, y: introY }} className="absolute inset-x-0 top-[14%] px-5">
              <h1 className="serif text-deep text-[42px] leading-[1.04]">Journey Mornings, held upright.</h1>
              <p className="mt-3 text-[15px] leading-[1.6] max-w-[34ch]">Three short vertical cuts of Morning Inspiration ep.02, by Dhruv Paleja.</p>
            </motion.div>
          )}
          {mobile && (
            <motion.p style={{ opacity: intro }} className="absolute inset-x-0 bottom-[12%] px-5 text-[14px] text-soft">
              Scroll, and the film fills your phone.
            </motion.p>
          )}

          {!mobile && (
            <>
              <motion.div style={{ opacity: outro }} className="absolute left-10 lg:left-16 top-1/2 -translate-y-1/2 max-w-[28ch]">
                <p className="serif text-deep text-[34px] lg:text-[40px] leading-[1.12]">The film is wide. A phone is tall.</p>
              </motion.div>
              <motion.div style={{ opacity: outro }} className="absolute right-10 lg:right-16 top-1/2 -translate-y-1/2 max-w-[30ch] text-[16px] leading-[1.7]">
                <p>Each cut keeps your footage, your music and your own words, and ends on your logo. Each one is about thirteen seconds long.</p>
                <a href="#cuts" className="mt-5 inline-block text-[14px] tracking-[.06em] underline underline-offset-[6px] decoration-soft hover:decoration-ink">Watch the three cuts</a>
              </motion.div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function Cut({ c, playing, onPlay }) {
  const v = useRef(null);
  useEffect(() => { if (!playing && v.current) v.current.pause(); }, [playing]);
  const toggle = () => {
    if (playing) { v.current.pause(); onPlay(null); }
    else { v.current.muted = false; v.current.play(); onPlay(c.id); }
  };
  return (
    <article className="min-w-[76%] sm:min-w-0 snap-start">
      <div className="relative bg-paper">
        <video ref={v} className="w-full aspect-[9/16] object-cover" src={`${BASE}videos/kinto-${c.id}.mp4`} poster={`${BASE}videos/kinto-${c.id}.jpg`}
          playsInline preload="none" onEnded={() => onPlay(null)} />
        <button onClick={toggle} className="absolute inset-0 flex items-end p-4" aria-label={`${playing ? "Pause" : "Play with sound"}: ${c.name}`}>
          <span className="bg-white/92 text-deep px-4 py-2 text-[13px] tracking-[.06em]">{playing ? "Pause" : "Play with sound"}</span>
        </button>
      </div>
      <h3 className="mt-5 text-[15px] tracking-[.06em] text-deep">{c.name}</h3>
      <p className="serif mt-1 text-[21px] leading-[1.4] text-deep">{c.line}</p>
      <a className="mt-3 inline-block text-[13px] tracking-[.04em] underline underline-offset-[5px] decoration-soft hover:decoration-ink" href={`${BASE}videos/kinto-${c.id}-1080.mp4`} download>
        Download the full-size file
      </a>
    </article>
  );
}

function Cuts() {
  const [playing, setPlaying] = useState(null);
  return (
    <section id="cuts" className="scroll-mt-10">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-10 py-20 sm:py-32">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-6 lg:gap-20 items-end">
          <h2 className="serif text-deep text-[38px] sm:text-[56px] leading-[1.05]">Three mornings, ready to post.</h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.75] max-w-[54ch]">
            Each one follows one part of the journey. The words on screen are lines from your own description of the film, set in the same quiet serif the film uses.
          </p>
        </div>
        <div className="mt-14 flex sm:grid sm:grid-cols-3 gap-5 sm:gap-8 overflow-x-auto snap-x snap-mandatory -mx-5 px-5 sm:mx-0 sm:px-0 pb-2">
          {CUTS.map((c) => <Cut key={c.id} c={c} playing={playing === c.id} onPlay={setPlaying} />)}
        </div>
      </div>
    </section>
  );
}

/* Drag the upright window across a wide frame from the film. The phone on the right shows only what the window holds. */
const WF = 608 / 1920;
const STILLS = [
  { id: "train", name: "Train", mine: 896 / 1920, note: "The orange train sits right of centre, so the frame moves right to keep it." },
  { id: "garden", name: "Garden", mine: 596 / 1920, note: "Both women stay in the frame, with the greenhouse behind them." },
  { id: "tree", name: "Tree", mine: 116 / 1920, note: "The tree and the woman under it are far left, so the frame goes almost to the edge." },
];

function Framer() {
  const [i, setI] = useState(0);
  const s = STILLS[i];
  const [x, setX] = useState(0.5 - WF / 2);
  const box = useRef(null);
  const drag = useRef(null);
  const max = 1 - WF;
  const clamp = (v) => Math.max(0, Math.min(max, v));
  const fromPointer = (e) => {
    const r = box.current.getBoundingClientRect();
    return clamp((e.clientX - r.left) / r.width - drag.current);
  };
  const down = (e) => {
    const r = box.current.getBoundingClientRect();
    const fx = (e.clientX - r.left) / r.width;
    drag.current = fx >= x && fx <= x + WF ? fx - x : WF / 2;
    box.current.setPointerCapture(e.pointerId);
    setX(fromPointer(e));
  };
  const move = (e) => { if (drag.current !== null) setX(fromPointer(e)); };
  const up = () => { drag.current = null; };
  const key = (e) => {
    const step = e.shiftKey ? 0.08 : 0.02;
    if (e.key === "ArrowLeft") { e.preventDefault(); setX((v) => clamp(v - step)); }
    if (e.key === "ArrowRight") { e.preventDefault(); setX((v) => clamp(v + step)); }
  };
  const pick = (n) => { setI(n); setX(0.5 - WF / 2); };
  const pos = `${(x / max) * 100}% 50%`;
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-10 py-20 sm:py-32">
        <h2 className="serif text-deep text-[38px] sm:text-[56px] leading-[1.05] max-w-[18ch]">Choose what the phone sees.</h2>
        <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.75] max-w-[58ch]">
          An upright phone shows a narrow slice of the wide film. Drag the window, or use the arrow keys, and the phone shows only what is inside it.
        </p>
        <div className="mt-8 flex gap-3" role="group" aria-label="Choose a frame from the film">
          {STILLS.map((t, n) => (
            <button key={t.id} onClick={() => pick(n)} aria-pressed={i === n}
              className={`relative w-[92px] sm:w-[120px] aspect-video overflow-hidden outline-offset-2 ${i === n ? "outline outline-2 outline-deep" : "opacity-70 hover:opacity-100"}`}>
              <img src={`${BASE}img/still-${t.id}.jpg`} alt="" className="w-full h-full object-cover" />
              <span className="sr-only">{t.name}</span>
            </button>
          ))}
        </div>
        <div className="mt-8 grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-14 items-start">
          <div>
            <div ref={box} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
              className="relative aspect-video overflow-hidden select-none touch-none cursor-grab active:cursor-grabbing bg-deep">
              <img src={`${BASE}img/still-${s.id}.jpg`} alt={`A wide frame from the film: ${s.name.toLowerCase()}`} className="absolute inset-0 w-full h-full object-cover pointer-events-none" draggable="false" />
              <div className="absolute inset-y-0 left-0 bg-white/70 pointer-events-none" style={{ width: `${x * 100}%` }} />
              <div className="absolute inset-y-0 right-0 bg-white/70 pointer-events-none" style={{ width: `${(1 - x - WF) * 100}%` }} />
              <div role="slider" tabIndex={0} aria-label="Upright frame position" aria-valuemin={0} aria-valuemax={100}
                aria-valuenow={Math.round((x / max) * 100)} aria-valuetext={`${Math.round((x / max) * 100)} percent from the left`} onKeyDown={key}
                className="absolute inset-y-0 border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,.15)]" style={{ left: `${x * 100}%`, width: `${WF * 100}%` }}>
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[3px] h-10 bg-white/90" />
              </div>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px]">
              <button onClick={() => setX(s.mine)} className="tracking-[.04em] underline underline-offset-[5px] decoration-soft hover:decoration-ink">Show the frame I used</button>
              <AnimatePresence mode="wait">
                <motion.p key={s.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-soft">{s.note}</motion.p>
              </AnimatePresence>
            </div>
          </div>
          <div className="mx-auto lg:mx-0 w-[188px] sm:w-[230px]">
            <div className="rounded-[26px] border-[7px] border-deep bg-deep overflow-hidden">
              <div className="aspect-[9/16] bg-no-repeat" style={{ backgroundImage: `url(${BASE}img/still-${s.id}.jpg)`, backgroundSize: "auto 100%", backgroundPosition: pos }} role="img" aria-label="What an upright phone shows" />
            </div>
            <p className="mt-3 text-[12.5px] text-soft text-center">What the phone shows</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section>
      <div className="mx-auto max-w-[1320px] px-5 sm:px-10 py-20 sm:py-28 grid lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-20">
        <h2 className="serif text-deep text-[34px] sm:text-[46px] leading-[1.08]">Why ep.02, and why this short.</h2>
        <div className="text-[16px] sm:text-[17px] leading-[1.8] space-y-5 max-w-[56ch]">
          <p>
            Morning Inspiration ep.01 was cut into several Shorts. The one people watched most is the{" "}
            <a className="underline underline-offset-[5px] decoration-soft hover:decoration-ink" href={EP1_SHORT}>quickest</a>: small quiet moments, no talking, your logo at the end.
          </p>
          <p>
            <a className="underline underline-offset-[5px] decoration-soft hover:decoration-ink" href={FILM}>Journey Mornings</a> is just as beautiful, and so far it has one Short, a longer crop of the opening.
            These three use the ep.01 recipe on the rest of the film: the herbs, the train, the meadery, the lake.
          </p>
        </div>
      </div>
    </section>
  );
}

function Me() {
  return (
    <section id="me" className="bg-moss text-white scroll-mt-10">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-10 py-20 sm:py-28 grid lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-20">
        <h2 className="serif text-[42px] sm:text-[60px] leading-[1.02]">Hello, I&rsquo;m Dhruv.</h2>
        <div className="text-[16px] sm:text-[17px] leading-[1.8] space-y-5 max-w-[56ch]">
          <p>I&rsquo;m 20 and I live in Mumbai. I build websites, edit video, and run SEO and ads. Our astrology app at Soul Yatri is used by 5,000 astrologers.</p>
          <p>Your films are made with real care. I&rsquo;d love to help them travel further, as Shorts, Reels and pages that feel like KINTO.</p>
          <p className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-[14px] tracking-[.06em] [&>a]:underline [&>a]:underline-offset-[6px] [&>a]:decoration-white/50 hover:[&>a]:decoration-white">
            <a href="https://dhruvpaleja.vercel.app">My work</a>
            <a href="https://www.youtube.com/@dhruvpaleja4090">YouTube</a>
            <a href="https://x.com/dhruvpaleja_19">X</a>
            <a href="https://www.instagram.com/dhruvpaleja19/">Instagram</a>
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-10 py-10 text-[13px] leading-[1.7] text-soft max-w-[96ch] space-y-3">
        <p>
          Unofficial concept by Dhruv Paleja. Not made by, endorsed by, or affiliated with KINTO Co., Ltd. The footage, music, words and logo come from
          KINTO&rsquo;s own YouTube film &ldquo;Morning Inspiration ep.02 Journey Mornings&rdquo; and are used here only to show the idea. Nothing on this page sells anything or collects data.
        </p>
        <p>Film credits: direction and cinematography by Masaki Miyamoto, music by Osamu Fukuzawa.</p>
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ lerp: 0.12 });
    let id; const raf = (t) => { l.raf(t); id = requestAnimationFrame(raf); }; id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); l.destroy(); };
  }, []);
  return (
    <>
      <Strip />
      <Header />
      <main>
        <Hero />
        <Cuts />
        <Framer />
        <Why />
        <Me />
      </main>
      <Footer />
    </>
  );
}
