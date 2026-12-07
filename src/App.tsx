
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { volunteerEvents } from "./content/voluntariado";
import { alias, content, enlaces, nombre, type Content, type EstadoId, type Lang } from "./content/site";



const LangCtx = createContext<{ lang: Lang; t: Content; setLang: (l: Lang) => void }>({
  lang: "es",
  t: content.es,
  setLang: () => {},
});
const useT = () => useContext(LangCtx);

function useLangState() {
  const [lang, setLangState] = useState<Lang>("es");
  useEffect(() => {
    const saved = localStorage.getItem("gm-lang");
    if (saved === "en" || saved === "es") setLangState(saved);
  }, []);
  useEffect(() => {
    const t = content[lang];
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    for (const sel of ['meta[name="description"]', 'meta[property="og:description"]']) {
      document.querySelector(sel)?.setAttribute("content", t.meta.description);
    }
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", t.meta.title);
  }, [lang]);
  const setLang = (l: Lang) => {
    localStorage.setItem("gm-lang", l);
    setLangState(l);
  };
  return { lang, t: content[lang], setLang };
}



export default function Index() {
  const value = useLangState();
  return (
    <LangCtx.Provider value={value}>
      <Page />
    </LangCtx.Provider>
  );
}

function Page() {
  const { t } = useT();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        {t.ui.skip}
      </a>
      <PawTrail />
      <JournalOpening />
      <Header />
      <main id="contenido">
        <Hero />
        <SobreMi />
        <Investigacion />
        <Trayectoria />
        <Hitos />
        <Voluntariado />
        <Galeria />
        <Coneia />
        <Bitacora />
        <Publicaciones />
        <Literatura />
        <Guestbook />
        <Contacto />
      </main>
      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 text-sm text-muted-foreground sm:flex-row sm:justify-between">
          <p>
            © {nombre} · <span className="font-serif italic">{alias}</span>
          </p>
        </div>
      </footer>
      <Soundtrack />
    </div>
  );
}


/* Decorative cursor trail: bounded DOM, no interception of pointer events. */
function PawTrail(){
  const layer=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const el=layer.current;
    if(!el)return;
    const allowed=window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let x=-100,y=-100,last=0,step=0;
    const move=(e:PointerEvent)=>{
      if(!allowed.matches||e.pointerType!=="mouse")return;
      const now=performance.now();
      if(now-last<75||Math.hypot(e.clientX-x,e.clientY-y)<29)return;
      const angle=Math.atan2(e.clientY-y,e.clientX-x)*180/Math.PI+90;
      x=e.clientX;y=e.clientY;last=now;
      const paw=document.createElement("i");
      paw.style.left=(x+(step%2?7:-7))+"px";
      paw.style.top=(y+9)+"px";
      paw.style.setProperty("--paw-angle",angle+"deg");
      paw.style.setProperty("--paw-color",["var(--cake-doodle-rose)","var(--cake-doodle-lilac)","var(--cake-doodle-mint)","var(--cake-doodle-blue)"][step++%4]);
      el.appendChild(paw);
      while(el.childElementCount>14)el.firstElementChild?.remove();
      paw.addEventListener("animationend",()=>paw.remove(),{once:true});
    };
    const clear=()=>el.replaceChildren();
    window.addEventListener("pointermove",move,{passive:true});
    window.addEventListener("blur",clear);
    allowed.addEventListener("change",clear);
    return()=>{window.removeEventListener("pointermove",move);window.removeEventListener("blur",clear);allowed.removeEventListener("change",clear);clear();};
  },[]);
  return <div ref={layer} className="gm-pointer-paws" aria-hidden="true"/>;
}

function JournalOpening(){
  const {lang}=useT();
  const es=lang==="es";
  const [show,setShow]=useState(()=>!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(()=>{
    if(!show)return;
    try{if(sessionStorage.getItem("gm-journal-opened")==="yes"){setShow(false);return;}sessionStorage.setItem("gm-journal-opened","yes");}catch{}
    const timer=window.setTimeout(()=>setShow(false),720);
    return()=>window.clearTimeout(timer);
  },[show]);
  if(!show)return null;
  return <div className="gm-opening" aria-hidden="true"><div className="gm-opening-card"><img src={import.meta.env.BASE_URL+"favicon.svg?v=2"} alt="" width={70} height={70}/><div className="gm-opening-paws"><i/><i/><i/></div><strong>{es?"Abriendo la bitácora…":"Opening the journal…"}</strong></div></div>;
}

function Guestbook(){
  const {lang}=useT();
  const es=lang==="es";
  const [visitor,setVisitor]=useState("");
  const [message,setMessage]=useState("");
  const [opened,setOpened]=useState(false);
  const mailHref="mailto:"+enlaces.email+"?subject="+encodeURIComponent(es?"Un saludo desde tu bitácora":"A greeting from your journal")+"&body="+encodeURIComponent((es?"Hola, Juan!":"Hi, Juan!")+"\n\n"+message.trim()+"\n\n"+(visitor.trim()||(es?"Un visitante":"A visitor")));
  return <section id="visitas" className="gm-guestbook"><div className="mx-auto max-w-6xl px-5 py-16">
    <SectionHead num="05B" kicker={es?"PEQUEÑOS ENCUENTROS":"LITTLE ENCOUNTERS"} title={es?"Librito de visitas":"Guestbook"}/>
    <div className="gm-guest-spread">
      <div className="gm-guest-intro"><span className="gm-guest-heart" aria-hidden="true">♡</span><h3>{es?"Deja una huellita por aquí":"Leave a little paw print here"}</h3><p>{es?"Si llegaste hasta aquí, gracias por recorrer mi bitácora. Puedes escribirme un saludo, una idea o unas palabras sobre lo que encontraste.":"If you made it this far, thank you for exploring my journal. You can send me a greeting, an idea or a few words about what you found."}</p><p className="gm-guest-note">{es?"Tu mensaje se enviará por correo, no aparecerá públicamente en esta página.":"Your message goes by email and will not appear publicly on this page."}</p></div>
      <form className="gm-guest-form" onSubmit={e=>{e.preventDefault();if(!message.trim())return;window.location.href=mailHref;setOpened(true);}}>
        <label>{es?"Tu nombre o apodo (opcional)":"Your name or nickname (optional)"}<input value={visitor} onChange={e=>{setVisitor(e.target.value);setOpened(false);}} maxLength={60} placeholder={es?"Un visitante":"A visitor"} autoComplete="nickname"/></label>
        <label>{es?"Tu mensaje":"Your message"}<textarea value={message} onChange={e=>{setMessage(e.target.value);setOpened(false);}} maxLength={600} rows={5} required placeholder={es?"Escribe algo bonito…":"Write something nice…"}/></label>
        <div className="gm-guest-actions"><span>{message.length}/600</span><button type="submit" className="gm-button gm-button-primary" disabled={!message.trim()}>{es?"Abrir correo y enviar":"Open email to send"} <span aria-hidden="true">♡</span></button></div>
        {opened&&<p role="status" className="gm-guest-note">{es?"Completa el envío en tu aplicación de correo. El mensaje aún no se ha enviado desde esta página.":"Finish sending in your email app. This page has not sent the message."}</p>}
      </form>
    </div>
  </div></section>;
}

const soundFiles = import.meta.glob(["./media/*.mp3", "../*.mp3"], { eager:true, query:"?url", import:"default" }) as Record<string,string>;
function Soundtrack() {
  const {lang}=useT();
  const es=lang==="es";
  const src=soundFiles["./media/goldenmalt-soundtrack.mp3"] ?? soundFiles["../goldenmalt-soundtrack.mp3"];
  const audio=useRef<HTMLAudioElement>(null);
  const [playing,setPlaying]=useState(false);
  const [expanded,setExpanded]=useState(false);
  const [volume,setVolume]=useState(30);
  const [error,setError]=useState(false);
  const [blocked,setBlocked]=useState(false);
  useEffect(()=>{if(audio.current)audio.current.volume=volume/100;},[volume]);
  useEffect(()=>{
    const el=audio.current;
    if(!el || !src)return;
    let active=true;
    el.volume=0.3;
    const attempt=()=>{
      if(!active || !el.paused || sessionStorage.getItem("gm-sound-paused")==="yes")return;
      void el.play().then(()=>{if(active){setBlocked(false);setError(false);}}).catch((err:unknown)=>{
        if(!active)return;
        if(err instanceof DOMException && err.name==="NotAllowedError")setBlocked(true);
        else if(!(err instanceof DOMException && err.name==="AbortError"))setError(true);
      });
    };
    const onInteraction=(event:Event)=>{
      if(!event.isTrusted)return;
      if(event.target instanceof Element && event.target.closest(".gm-soundtrack"))return;
      if(event instanceof KeyboardEvent && (event.repeat || !["Enter"," "].includes(event.key)))return;
      attempt();
    };
    const detach=()=>{
      document.removeEventListener("click",onInteraction,true);
      document.removeEventListener("keydown",onInteraction,true);
    };
    el.addEventListener("play",detach,{once:true});
    document.addEventListener("click",onInteraction,true);
    document.addEventListener("keydown",onInteraction,true);
    attempt();
    return ()=>{active=false;detach();el.removeEventListener("play",detach);};
  },[src]);
  if(!src)return null;
  const toggle=()=>{
    const el=audio.current;
    if(!el)return;
    if(el.paused){
      setError(false);setBlocked(false);el.volume=volume/100;
      sessionStorage.removeItem("gm-sound-paused");
      void el.play().catch((err:unknown)=>{setPlaying(false);if(err instanceof DOMException && err.name==="NotAllowedError")setBlocked(true);else setError(true);});
    } else {sessionStorage.setItem("gm-sound-paused","yes");el.pause();}
  };
  return <aside className={"gm-soundtrack"+(playing?" is-playing":"")} aria-label={es?"Música ambiental opcional":"Optional background music"}>
    <audio ref={audio} src={src} loop preload="auto" onPlay={()=>{setPlaying(true);setBlocked(false);}} onPause={()=>setPlaying(false)} onError={()=>{setPlaying(false);setError(true);}}/>
    {expanded && <div className="gm-sound-panel" id="gm-sound-panel">
      <p className="gm-mini-label">{es?"MÚSICA DE LA BITÁCORA":"JOURNAL SOUNDTRACK"}</p>
      <strong>Our Love Was Beautiful</strong>
      <p>Straight White Teeth · {es?"Versión instrumental":"Instrumental version"}</p>
      <label className="gm-sound-volume"><span>{es?"Volumen":"Volume"} · {volume}%</span><input type="range" min="0" max="100" value={volume} onChange={e=>setVolume(Number(e.target.value))}/></label>
      {error && <p role="status">{es?"No se pudo reproducir el audio. Inténtalo de nuevo.":"Audio could not be played. Please try again."}</p>}
    </div>}
    <div className="gm-sound-bar">
      <span className="gm-sound-paws" aria-hidden="true"><i/><i/><i/></span>
      <button type="button" className="gm-sound-info" onClick={()=>setExpanded(v=>!v)} aria-expanded={expanded} aria-controls={expanded?"gm-sound-panel":undefined}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13M9 18c0 1.7-1.6 3-3.5 3S2 19.7 2 18s1.6-3 3.5-3S9 16.3 9 18Zm12-2c0 1.7-1.6 3-3.5 3S14 17.7 14 16s1.6-3 3.5-3S21 14.3 21 16Z"/></svg><span>{blocked?(es?"Activar música":"Enable music"):(es?"Música ambiental":"Ambient music")}</span><span aria-hidden="true">{expanded?"⌄":"⌃"}</span></button>
      <button type="button" className="gm-sound-play" onClick={toggle} aria-label={playing?(es?"Pausar música":"Pause music"):(es?"Reproducir música":"Play music")}><svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">{playing?<><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></>:<path d="M8 5v14l12-7z"/>}</svg></button>
    </div>
  </aside>;
}

/* ---------- Header ---------- */

function useTheme() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("gm-theme");
    const initial = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(initial);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  const toggle = () =>
    setDark((d) => {
      localStorage.setItem("gm-theme", d ? "light" : "dark");
      return !d;
    });
  return { dark, toggle };
}

function LangSwitch() {
  const { lang, setLang, t } = useT();
  return (
    <div role="group" aria-label={t.ui.langLabel} className="flex rounded-md border border-border p-0.5 text-xs font-medium">
      {(["es", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={lang === l}
          aria-label={l === "es" ? "Español" : "English"}
          onClick={() => setLang(l)}
          className="rounded-sm px-2 py-1.5 uppercase text-muted-foreground hover:text-foreground aria-pressed:bg-primary aria-pressed:text-primary-foreground"
        >
          {l}
        </button>
      ))}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const { dark, toggle } = useTheme();
  const { t, lang } = useT();
  const nav = [...t.nav.slice(0,-1), ...(availableGallery.length ? [{id:"galeria",label:lang==="es"?"Galería":"Gallery"}] : []), {id:"hitos",label:lang==="es"?"Hitos":"Milestones"}, {id:"voluntariado",label:lang==="es"?"Voluntariado":"Volunteering"}, {id:"bitacora",label:lang==="es"?"Bitácora":"Journal"}, {id:"literatura",label:lang==="es"?"Literatura":"Literature"}, {id:"visitas",label:lang==="es"?"Visitas":"Guestbook"}, ...t.nav.slice(-1)];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="gm-header sticky top-0 z-40">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5">
        <a href="#inicio" className="gm-brand min-w-0" onClick={() => setOpen(false)}>
          <img className="gm-brand-mark gm-brand-paw" src={import.meta.env.BASE_URL+"favicon.svg?v=2"} width={41} height={41} alt="" aria-hidden="true"/><span className="min-w-0"><span className="block truncate font-semibold text-base">La bitácora de Juan</span>
          <span className="hidden text-xs text-muted-foreground sm:block">{t.ui.tagline}</span></span>
        </a>
        <nav aria-label={t.ui.navMain} className="hidden 2xl:block">
          <ul className="flex items-center gap-4 text-xs font-medium">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="text-muted-foreground transition-colors hover:text-foreground">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex shrink-0 items-center gap-1">
          <LangSwitch />
          <button
            type="button"
            onClick={toggle}
            aria-label={dark ? t.ui.toLight : t.ui.toDark}
            className="flex size-10 items-center justify-center rounded-md text-foreground hover:bg-muted"
          >
            {dark ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-md hover:bg-muted 2xl:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? t.ui.closeMenu : t.ui.openMenu}
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu-movil" aria-label={t.ui.navMobile} className="border-t border-border bg-background 2xl:hidden">
          <ul className="mx-auto max-w-6xl px-5 py-3">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block border-b border-border py-3 font-serif text-lg last:border-0">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

/* ---------- Secciones ---------- */

function SectionHead({ num, kicker, title }: { num: string; kicker: string; title: string }) {
  return (
    <div className="gm-section-head mb-10 grid gap-3 md:grid-cols-[10rem_1fr]">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-coffee">
        {num} · {kicker}
      </p>
      <h2 className="gm-section-title text-3xl font-semibold leading-tight md:text-4xl">{title}</h2>
      <span className="gm-cake-doodles" aria-hidden="true"><i/><i/><i/></span>
    </div>
  );
}

function Hero() {
  const { t, lang } = useT();
  const es = lang === "es";
  const profile = galleryUrl("perfil.jpg");
  const cover = profile ?? galleryUrl("fep-grupo.jpg");
  return (
    <section id="inicio" className="gm-hero relative overflow-hidden">
      <div className="gm-hero-grid" aria-hidden="true"><span className="gm-cake-trail"><i/><i/><i/><i/><i/><i/></span></div>
      <div className="gm-hero-inner relative mx-auto max-w-6xl px-5 py-12 md:py-20">
        <div className="gm-hero-copy animate-rise">
          <p className="gm-eyebrow"><span className="gm-status-dot" /> {es ? "PORTAFOLIO ACADÉMICO · PERÚ" : "ACADEMIC PORTFOLIO · PERU"}</p>
          <h1 className="gm-display">{nombre}<span>.</span></h1>
          <p className="gm-role">{t.persona.rol}</p>
          <p className="gm-subtitle">{t.persona.subtitulo}</p>
          <p className="gm-origin"><span aria-hidden="true">⌖</span> {es ? "Originario del Valle de Tambo, provincia de Islay, Arequipa, Perú." : "Originally from the Tambo Valley, Islay Province, Arequipa, Peru."}</p>
          <div className="gm-hero-actions">
            <a className="gm-button gm-button-primary" href="#investigacion">{t.ui.ctaResearch}<span aria-hidden="true">↗</span></a>
            <a className="gm-button gm-button-secondary" href="#bitacora">{es ? "Mi bitácora" : "My journal"}<span aria-hidden="true">↓</span></a>
          </div>
          <blockquote className="gm-motto">«{t.persona.lema}»</blockquote>
        </div>
        <div className="gm-hero-bento animate-rise">
          <HeroCover profile={profile} cover={cover} />
          <div className="gm-bento-bottom">
            <a className="gm-mini-card" href="#sobre-mi"><span className="gm-mini-label">{es ? "FORMACIÓN" : "EDUCATION"}</span><div className="gm-inline-institution"><strong>UNAM (Universidad Nacional de Moquegua)</strong><InstitutionLogo file="unam-logo.webp" label="Universidad Nacional de Moquegua (UNAM)" /></div><span>{es ? "Ingeniería Agroindustrial" : "Agroindustrial Engineering"}</span></a>
            <a className="gm-mini-card" href="#hitos"><span className="gm-mini-label">{es ? "PRÓXIMA MOVILIDAD ACADÉMICA · CRISCOS" : "UPCOMING ACADEMIC EXCHANGE · CRISCOS"}</span><div className="gm-inline-institution"><strong>UTO (Universidad Técnica de Oruro)</strong><InstitutionLogo file="uto-logo-dorado.webp" label="Universidad Técnica de Oruro (UTO)" /></div><span>{es ? "Ingeniería en Alimentos · Bolivia" : "Food Engineering · Bolivia"}</span></a>
          </div>
        </div>
      </div>
      <div className="gm-hero-bottom mx-auto max-w-6xl px-5"><span>{es ? "APRENDER · INVESTIGAR · COMPARTIR" : "LEARN · RESEARCH · SHARE"}</span><a href="#sobre-mi">{es ? "Explorar portafolio" : "Explore portfolio"} ↓</a></div>
    </section>
  );
}

function HeroCover({ profile, cover }: { profile?: string; cover?: string }) {
  const { lang } = useT();
  const es = lang === "es";
  const src = galleryUrl("portada-goldenmalt.mp4") ?? galleryUrl("204255.mp4");
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reduced, setReduced] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const changed = () => {
      setReduced(media.matches);
      if (media.matches) ref.current?.pause();
    };
    media.addEventListener("change", changed);
    return () => media.removeEventListener("change", changed);
  }, []);
  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      video.muted = true;
      void video.play().catch(() => setPlaying(false));
    } else video.pause();
  };
  const hasVideo = Boolean(src && !failed);
  return <div className="gm-hero-media">
    <a href="#trayectoria" className={hasVideo ? "gm-cover gm-video-cover" : profile ? "gm-cover gm-profile-cover" : "gm-cover"}>
      {cover && <img src={cover} alt={profile ? (es ? "Retrato personal" : "Personal portrait") : (es ? "Fotografía grupal del Congreso Nacional de la FEP" : "Group photograph at the FEP National Congress")} fetchPriority="high" />}
      {hasVideo && <video ref={ref} src={src} autoPlay={!reduced} muted loop playsInline preload={reduced ? "none" : "metadata"} className={"gm-cover-video" + (ready ? " is-ready" : "")} aria-hidden="true" tabIndex={-1} onPlaying={() => { setReady(true); setPlaying(true); }} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => { setFailed(true); setPlaying(false); }} />}
      <div className="gm-cover-gradient" />
      <div className="gm-cover-copy"><span>{es ? "EN EL CAMINO" : "ON THE JOURNEY"}</span><strong>{es ? "Ciencia, comunidad y experiencias." : "Science, community and experiences."}</strong><span className="gm-cover-link">{es ? "Explorar trayectoria" : "Explore my journey"} ↗</span></div>
    </a>
    {hasVideo && <button type="button" className="gm-video-control" onClick={toggle} aria-label={playing ? (es ? "Pausar video de portada" : "Pause cover video") : (es ? "Reproducir video de portada" : "Play cover video")}><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">{playing ? <><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></> : <path d="M8 5.5v13l11-6.5z"/>}</svg></button>}
  </div>;
}

const rootsStory = {
  "es": [
    "Vengo del Valle de Tambo, de una tierra donde los cerros guardan el silencio de los años y el viento lleva aquel inconfundible aroma a ajo y tierra mojada.",
    "Allí fui niño, entre acequias, campos verdes y tardes junto al mar. Sin saberlo, cada semilla y cada flor despertaban la curiosidad que hoy me conduce hacia la ciencia.",
    "Crecer también significa descubrir nuevos horizontes."
  ],
  "en": [
    "I come from the Tambo Valley, a land where the hills hold the silence of passing years and the wind carries the unmistakable scent of garlic and wet earth.",
    "There I was a child, among irrigation canals, green fields and afternoons by the sea. Without knowing it, every seed and every flower awakened the curiosity that now leads me towards science.",
    "Growing up also means discovering new horizons."
  ]
};
const rootsPhotos = [
  [
    "raices-atardecer.webp",
    "La luz de las tardes",
    "Afternoon light"
  ],
  [
    "raices-campos.webp",
    "Campos y horizontes",
    "Fields and horizons"
  ],
  [
    "raices-cerros.webp",
    "Los cerros vestidos de verde",
    "Hills dressed in green"
  ],
  [
    "raices-entre-flores.webp",
    "Entre flores silvestres",
    "Among wildflowers"
  ],
  [
    "raices-compania.webp",
    "Momentos compartidos",
    "Shared moments"
  ],
  [
    "raices-mar.webp",
    "Tardes junto al mar",
    "Afternoons by the sea"
  ],
  [
    "raices-recuerdo.webp",
    "Pequeños recuerdos",
    "Little keepsakes"
  ],
  [
    "valle-frutos.jpg",
    "Detalles de la naturaleza",
    "Details of nature"
  ]
];
function MisRaices() {
  const {lang}=useT();
  const es=lang==="es";
  const paragraphs=rootsStory[lang];
  const photos=rootsPhotos.map(([file,spanish,english])=>({file,url:galleryUrl(file),label:es?spanish:english})).filter(p=>p.url);
  return <article id="mis-raices" className={"gm-roots-literary gm-roots-spread"+(photos.length?" has-collage":"")}>
    <div className="gm-roots-essay">
      <header className="gm-roots-spread-heading"><p className="gm-mini-label">{es?"MEMORIA · IDENTIDAD · TIERRA":"MEMORY · IDENTITY · LAND"}</p><h3>{es?"Mis raíces: donde todo comenzó":"My roots: where it all began"}</h3><p className="gm-roots-place">{es?"Valle de Tambo · Provincia de Islay · Arequipa, Perú":"Tambo Valley · Islay Province · Arequipa, Peru"}</p></header>
      <div className="gm-roots-short-prose">{paragraphs.map((p,i)=><p key={i} className={i===paragraphs.length-1?"gm-roots-last":""}>{p}</p>)}</div>
    </div>
    {photos.length>0 && <figure className="gm-roots-collage"><div className="gm-roots-mosaic" data-count={photos.length}>{photos.map(p=><a key={p.file} href={p.url} target="_blank" rel="noopener noreferrer" title={p.label}><img src={p.url} alt={p.label} loading="lazy" decoding="async"/></a>)}</div><figcaption>{es?"Fragmentos de un lugar al que siempre vuelvo.":"Fragments of a place I always return to."}</figcaption></figure>}
  </article>;
}

function SobreMi() {
  const { t, lang } = useT();
  const es = lang === "es";
  const sobreMi = t.sobreMi;
  const icons = [MicrobeIcon, FlaskIcon, ReactorIcon, LeafIcon];
  const [chapter,setChapter]=useState(0);
  const chapters=es?["Mis orígenes","Mi vocación","Fuera de las aulas","Mi bitácora"]:["My roots","My vocation","Outside the classroom","My journal"];
  const chapterParagraphs=[sobreMi.parrafos.slice(0,1),sobreMi.parrafos.slice(1,4),sobreMi.parrafos.slice(4,6),sobreMi.parrafos.slice(6)];
  const chapterIcons=["01","02","03","04"];
  const cardDetails=es?[
    "Prefiero comprender los principios detrás de las cosas antes que memorizar respuestas. Me interesa conectar conocimientos de distintas disciplinas y llevarlos a la práctica.",
    "Me atraen especialmente la microbiología, los bioprocesos, las plantas y el trabajo experimental en el laboratorio.",
    "La escritura y el dibujo son otras formas de explorar ideas. La literatura me permite expresar aquello que no siempre encuentro en el lenguaje científico.",
    "Quiero seguir formándome como investigador, aprender a comunicar la ciencia y, con el tiempo, dedicarme también a la enseñanza."
  ]:[
    "I prefer understanding the principles behind things to memorizing answers. I enjoy connecting knowledge across disciplines and putting it into practice.",
    "I am especially drawn to microbiology, bioprocesses, plants and experimental laboratory work.",
    "Writing and drawing are other ways for me to explore ideas. Literature lets me express things I do not always find in scientific language.",
    "I want to continue training as a researcher, learn to communicate science and eventually dedicate myself to teaching as well."
  ];
  return (
    <section id="sobre-mi" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHead num="01" {...t.secciones.sobreMi} />
      <div className="grid gap-12 md:grid-cols-[10rem_1fr]">
        <div />
        <div className="space-y-10">
          <div className="gm-bio-book">
            <div className="gm-bio-top">
              <div><p className="gm-mini-label">{es?"CUATRO CAPÍTULOS · UNA HISTORIA":"FOUR CHAPTERS · ONE STORY"}</p><h3>{es?"Conóceme a tu ritmo":"Get to know me at your own pace"}</h3></div>
              <span className="gm-bio-paw" aria-hidden="true"/>
            </div>
            <div className="gm-bio-chapters" role="group" aria-label={es?"Capítulos de mi biografía":"Biography chapters"}>
              {chapters.map((label,i)=><button type="button" key={i} aria-pressed={chapter===i} aria-controls="gm-bio-page" className={"gm-bio-chapter"+(chapter===i?" is-current":"")} onClick={()=>setChapter(i)}><span>{chapterIcons[i]}</span><strong>{label}</strong></button>)}
            </div>
            <div id="gm-bio-page" className="gm-bio-page" data-chapter={chapter} aria-live="polite">
              <div key={chapter+"-"+lang} className="gm-bio-page-content">
                <p className="gm-mini-label">{es?"CAPÍTULO":"CHAPTER"} {chapterIcons[chapter]}</p>
                <h4>{chapters[chapter]}</h4>
                {chapterParagraphs[chapter].map(p=><p key={p}>{p}</p>)}
                {chapter<3&&<div className="gm-bio-memories">
                  {(chapter===0?[
                    ["bio-infancia.webp",es?"Mi infancia":"My childhood"],
                    ["bio-12-1.webp",es?"A los 12 años":"At age 12"],
                    ["bio-12-2.webp",es?"A los 12 años":"At age 12"]
                  ]:chapter===1?[
                    ["bio-moquegua-1.webp",es?"Mi llegada a Moquegua":"My arrival in Moquegua"],
                    ["bio-moquegua-2.webp",es?"Mis primeros recuerdos universitarios":"My early university memories"]
                  ]:[
                    ["bio-fuera-estudio.webp",es?"Una noche de estudio":"A night of studying"],
                    ["bio-fuera-viaje.webp",es?"Pequeños recuerdos de viaje":"Little travel memories"],
                    ["bio-fuera-cocina.webp",es?"Un pequeño ritual":"A little ritual"],
                    ["bio-fuera-pesca.webp",es?"Tardes de pesca":"Afternoons fishing"]
                  ]).map(([file,label])=>({file,label,url:galleryUrl(file)})).filter(p=>p.url).map(p=><figure key={p.file} className="gm-bio-memory"><img src={p.url} alt={p.label} loading="lazy" decoding="async" draggable={false} onContextMenu={e=>e.preventDefault()}/><figcaption>{p.label}</figcaption></figure>)}
                </div>}
              </div>
            </div>
            <div className="gm-bio-navigation">
              <button type="button" disabled={chapter===0} onClick={()=>setChapter(i=>Math.max(0,i-1))} aria-label={es?"Capítulo anterior":"Previous chapter"}>← <span>{es?"Anterior":"Previous"}</span></button>
              <div className="gm-bio-progress" aria-hidden="true">{chapters.map((_,i)=><span key={i} className={i===chapter?"is-current":""}/>)}</div>
              <button type="button" disabled={chapter===chapters.length-1} onClick={()=>setChapter(i=>Math.min(chapters.length-1,i+1))} aria-label={es?"Capítulo siguiente":"Next chapter"}><span>{es?"Siguiente":"Next"}</span> →</button>
            </div>
          </div>
          <div className="gm-personal-profile">
            <p className="gm-mini-label">{es?"MÁS ALLÁ DE LO ACADÉMICO":"BEYOND ACADEMICS"}</p>
            <h3>{es?"Un poco más de mí":"A little more about me"}</h3>
            <p className="gm-personal-hint">{es?"Toca las tarjetas para descubrir un poco más.":"Tap the cards to discover a little more."}</p>
            <div className="gm-personal-grid">
              {(es?[
                ["Mi forma de pensar","Curiosidad, pensamiento crítico y aprendizaje constante."],
                ["Lo que me apasiona","La naturaleza, la ciencia y la vida microscópica."],
                ["Mi lado creativo","Literatura, poesía, dibujo y expresión artística."],
                ["Mis aspiraciones","Investigar, enseñar y generar conocimiento."]
              ]:[
                ["How I think","Curiosity, critical thinking and lifelong learning."],
                ["What I am passionate about","Nature, science and microscopic life."],
                ["My creative side","Literature, poetry, drawing and artistic expression."],
                ["My aspirations","Research, teaching and creating knowledge."]
              ]).map(([title,description],i)=><details className="gm-personal-card" key={i}><summary>
                <span className="gm-personal-symbol" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  {i===0?<><path d="M9 4a3 3 0 0 0-4 3 4 4 0 0 0-1 7 3 3 0 0 0 5 4 3 3 0 0 0 3-3V6a3 3 0 0 0-3-2Z"/><path d="M15 4a3 3 0 0 1 4 3 4 4 0 0 1 1 7 3 3 0 0 1-5 4 3 3 0 0 1-3-3M5 9c2 0 3 1 3 3m11-3c-2 0-3 1-3 3"/></>:i===1?<><path d="M12 21V11M12 15C4 15 3 9 3 5c6 0 9 3 9 10ZM12 11c0-6 3-8 9-8 0 6-3 9-9 8Z"/></>:i===2?<><path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1-4c-1-1 0-3 2-3h2a3 3 0 0 0 3-3c0-5-4-8-9-8Z"/><circle cx="7" cy="11" r="1"/><circle cx="10" cy="6.5" r="1"/><circle cx="15" cy="6.5" r="1"/></>:<><path d="m4 12 14-8 3 5-14 8ZM11 15v3m0-3-5 6m5-6 5 6M3 13l2 4"/></>}
                </svg></span><span className="gm-personal-card-title">{title}</span><span className="gm-personal-card-description">{description}</span><span className="gm-personal-expand" aria-hidden="true">+</span></summary>
                <p className="gm-personal-detail">{cardDetails[i]}</p>
              </details>)}
            </div>
          </div>
          <MisRaices />
          <div className="gm-affiliation-grid"><div className="gm-affiliation"><InstitutionLogo file="unam-logo.webp" label="Universidad Nacional de Moquegua"/><div><p className="gm-mini-label">{es?"UNIVERSIDAD DE ORIGEN":"HOME UNIVERSITY"}</p><strong>Universidad Nacional de Moquegua</strong><p>{es?"Perú · Estudiante":"Peru · Student"}</p></div></div><div className="gm-affiliation"><InstitutionLogo file="epia-logo.webp" label="EPIA – UNAM"/><div><p className="gm-mini-label">{es?"FORMACIÓN PROFESIONAL":"DEGREE PROGRAM"}</p><strong>{es?"Ingeniería Agroindustrial":"Agroindustrial Engineering"}</strong><p>EPIA · UNAM</p></div></div></div>
          <div>
            <h3 className="mb-4 text-xl font-semibold">{t.ui.interestsTitle}</h3>
            <ul className="grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2">
              {sobreMi.intereses.map((i, idx) => {
                const Icon = icons[idx % icons.length] ?? LeafIcon;
                return (
                  <li key={i.titulo} className="flex gap-4 bg-card p-5">
                    <Icon className="size-8 shrink-0 text-honey" />
                    <div className="min-w-0">
                      <p className="font-semibold">{i.titulo}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{i.texto}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

const filtros = ["todos", "propuesta", "desarrollo", "interes"] as const;
type Filtro = "todos" | EstadoId;

function LaboratoryJourney() {
  const {lang}=useT();
  const es=lang==="es";
  const workflowFigure=galleryUrl("lab-inhibicion-enzimatica.webp");
  const photos=[
    ["lab-microplaca-color.webp","Microplaca con reacción colorimétrica","Microplate with colorimetric reaction","main"],
    ["lab-buffer.webp","Buffer para el ensayo de α-amilasa","Buffer for the α-amylase assay","buffer"],
    ["lab-micropipeta.webp","Distribución de líquidos en microplaca","Liquid dispensing into a microplate","pipette"],
    ["lab-mesa.webp","Materiales y equipos de trabajo","Laboratory materials and equipment","bench"],
    ["lab-entorno.webp","Jornada de laboratorio","Laboratory session","environment"],
    ["lab-orbitrap.webp","Sistema Vanquish y Orbitrap Exploris 120","Vanquish and Orbitrap Exploris 120 system","instrument"],
    ["lab-entrada.webp","Instalaciones del laboratorio","Laboratory facilities","entrance"]
  ].map(([file,spanish,english,kind])=>({file,url:galleryUrl(file),label:es?spanish:english,kind})).filter(p=>p.url);
  const featured=photos.filter(p=>["main","buffer","pipette","bench"].includes(p.kind));
  const extra=photos.filter(p=>!["main","buffer","pipette","bench"].includes(p.kind));
  const clips=["204893","204895","204896"].map((id,i)=>({url:galleryUrl("lab-video-"+id+".mp4"),label:es?["Registro de instrumentación","Registro de preparación experimental","Registro de agitación de muestras"][i]:["Instrument recording","Experimental preparation recording","Sample mixing recording"][i]})).filter(p=>p.url);
  const steps=es?[
    ["01","Preparación","Buffer, almidón como sustrato, enzima, muestras y acarbosa como inhibidor de referencia."],
    ["02","Evaluación enzimática","Comparación de muestras, controles y blancos para evaluar la hidrólisis del almidón."],
    ["03","Detección colorimétrica","El ácido 3,5-dinitrosalicílico (DNS) permite detectar los azúcares reductores liberados."],
    ["04","Lectura y análisis","Absorbancia a 540 nm en microplaca. La comparación corregida por blancos permite estimar la inhibición."]
  ]:[
    ["01","Preparation","Buffer, starch substrate, enzyme, samples and acarbose as a reference inhibitor."],
    ["02","Enzyme assessment","Comparison of samples, controls and blanks to assess starch hydrolysis."],
    ["03","Colorimetric detection","3,5-dinitrosalicylic acid (DNS) detects released reducing sugars."],
    ["04","Reading and analysis","Microplate absorbance at 540 nm. Blank-corrected comparisons allow inhibition to be estimated."]
  ];
  return <article id="experiencia-laboratorio" className="gm-solid gm-lab">
    <header className="gm-lab-header">
      <span className="gm-lab-symbol" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6m-5 0v7L4.5 19a1.3 1.3 0 0 0 1.1 2h12.8a1.3 1.3 0 0 0 1.1-2L14 10V3M7 15h10"/><circle cx="11" cy="17.7" r=".8"/><circle cx="14.5" cy="18.5" r=".6"/></svg></span>
      <div><p className="gm-mini-label">{es?"FORMACIÓN EXPERIMENTAL · COLABORACIÓN VOLUNTARIA":"EXPERIMENTAL TRAINING · VOLUNTARY COLLABORATION"}</p><h3>{es?"Mis primeras experiencias en el laboratorio":"My first laboratory experiences"}</h3><p>{es?"Ensayos bioquímicos y compuestos bioactivos":"Biochemical assays and bioactive compounds"}</p></div>
    </header>
    <div className={"gm-lab-spread"+(featured.length?" has-collage":"")}>
      <div className="gm-lab-story">
        <p>{es?"Mis primeras experiencias en la investigación experimental surgieron al colaborar voluntariamente en actividades de laboratorio relacionadas con el estudio de compuestos bioactivos. Allí me acerqué al ensayo de inhibición enzimática de la α-amilasa y a los procedimientos analíticos utilizados para evaluar extractos.":"My first experiences in experimental research began through voluntary collaboration in laboratory activities related to bioactive compounds. There I became familiar with the α-amylase inhibition assay and analytical procedures used to assess extracts."}</p>
        <p>{es?"Esta experiencia me permitió familiarizarme con la preparación de soluciones, diluciones, micropipeteo, manejo de microplacas y métodos colorimétricos. Desde entonces, continúo brindando apoyo ocasional a tesistas durante sus actividades experimentales, fortaleciendo mi formación científica.":"This experience introduced me to solution preparation, dilutions, micropipetting, microplate handling and colorimetric methods. Since then, I have continued to offer occasional support to thesis students during their experimental work, strengthening my scientific training."}</p>
        <p className="gm-lab-role">{es?"Experiencia independiente de mi participación en el semillero Andean Golden Seeds.":"An experience independent of my membership in Andean Golden Seeds."}</p>
      </div>
      {featured.length>0&&<figure className="gm-lab-collage"><div className="gm-lab-mosaic" data-count={featured.length}>{featured.map(p=><a key={p.file} className={"gm-lab-photo "+p.kind} href={p.url} target="_blank" rel="noopener noreferrer" aria-label={p.label}><img src={p.url} alt={p.label} loading="lazy" decoding="async"/><span>{p.label}</span></a>)}</div><figcaption>{es?"Registro fotográfico de las actividades experimentales.":"Photographic record of experimental activities."}</figcaption></figure>}
    </div>
    <div className="gm-lab-science">
      <p className="gm-mini-label">{es?"FUNDAMENTO BIOQUÍMICO":"BIOCHEMICAL PRINCIPLE"}</p>
      <h4>{es?"¿Qué se evaluaba en el ensayo?":"What did the assay assess?"}</h4>
      <p>{es?"La α-amilasa hidroliza el almidón y libera azúcares reductores. Un extracto con actividad inhibitoria puede disminuir esta reacción. El método DNS permite estimar la actividad de la enzima a partir de la intensidad del color desarrollado, comparando las muestras con sus controles y blancos.":"α-Amylase hydrolyzes starch and releases reducing sugars. An extract with inhibitory activity can reduce this reaction. The DNS method estimates enzyme activity from the intensity of the developed color, comparing samples with their controls and blanks."}</p>
      <div className="gm-lab-reaction" aria-label={es?"Fundamento simplificado del ensayo":"Simplified assay principle"}><span>{es?"Almidón":"Starch"}</span><b>α-amilasa<br/>→</b><span>{es?"Azúcares reductores":"Reducing sugars"}</span><b>DNS<br/>→</b><span>{es?"Absorbancia · 540 nm":"Absorbance · 540 nm"}</span></div>
      <div className="gm-lab-steps">{steps.map(([n,title,description])=><div key={n}><span>{n}</span><h5>{title}</h5><p>{description}</p></div>)}</div>
      {workflowFigure&&<figure className="gm-lab-workflow">
        <p className="gm-mini-label">{es?"METODOLOGÍA EXPERIMENTAL":"EXPERIMENTAL METHODOLOGY"}</p>
        <h5>{es?"Procedimiento experimental de inhibición enzimática":"Experimental enzyme inhibition procedure"}</h5>
        <a href={workflowFigure} target="_blank" rel="noopener noreferrer" aria-label={es?"Ampliar diagrama experimental":"Enlarge experimental diagram"}><img src={workflowFigure} alt={es?"Diagrama de siete etapas del ensayo colorimétrico de inhibición enzimática con DNS.":"Seven-stage diagram of the DNS colorimetric enzyme inhibition assay."} loading="lazy" decoding="async"/></a>
        <figcaption>{es?"Esquema ilustrativo generado con FigCanvas · Pulsa la imagen para ampliarla. Aclaración: una menor absorbancia corregida por blancos respecto al control indica menor actividad enzimática, compatible con inhibición. El esquema no representa resultados medidos.":"Illustrative diagram generated with FigCanvas · Click the image to enlarge. Clarification: lower blank-corrected absorbance relative to the control indicates lower enzyme activity, consistent with inhibition. The diagram does not represent measured results."}</figcaption>
      </figure>}
      <div className="gm-lab-secondary"><h5>{es?"Otro método analítico: Folin-Ciocalteu":"Another analytical method: Folin–Ciocalteu"}</h5><p>{es?"Entre los protocolos registrados también se encontraba la estimación de compuestos fenólicos totales mediante Folin-Ciocalteu, con ácido gálico como patrón de calibración. Este método responde a sustancias reductoras y no identifica individualmente los compuestos presentes.":"The recorded protocols also included an estimate of total phenolic content by the Folin–Ciocalteu method, using gallic acid as the calibration standard. This method responds to reducing substances and does not individually identify the compounds present."}</p></div>
      <p className="gm-lab-note">{es?"Descripción formativa basada en los protocolos observados. No se presentan resultados, identidades de extractos ni autoría de investigaciones.":"Educational description based on observed protocols. No results, extract identities or research authorship are claimed."}</p>
    </div>
    {(extra.length>0||clips.length>0)&&<details className="gm-tabues-more"><summary>{es?"Más fotografías y videos del laboratorio":"More laboratory photos and videos"} <span aria-hidden="true">＋</span></summary><div className="gm-lab-extras">{extra.map(p=><figure key={p.file}><a href={p.url} target="_blank" rel="noopener noreferrer"><img src={p.url} alt={p.label} loading="lazy" decoding="async"/></a><figcaption>{p.label}{p.kind==="instrument"?(es?" · Equipamiento observado; no se atribuye su uso en el ensayo DNS.":" · Equipment observed; its use in the DNS assay is not claimed."):""}</figcaption></figure>)}{clips.map(p=><figure key={p.url}><video src={p.url} controls playsInline preload="none" aria-label={p.label}/><figcaption>{p.label}</figcaption></figure>)}</div></details>}
  </article>;
}

function AndeanSeedsJourney() {
  const {lang}=useT();
  const es=lang==="es";
  const logo=galleryUrl("ags-logo.webp");
  const images=[
    ["ags-actividad.webp","Actividad de divulgación y degustación","Outreach and tasting activity","primary"],
    ["ags-feria.webp","Presencia del semillero en la feria","Research group at the fair","fair"],
    ["ags-divulgacion.webp","Divulgación y actividades con visitantes","Outreach and visitor activities","outreach"],
    ["ags-stand.webp","Stand de Andean Golden Seeds · Samegua","Andean Golden Seeds stand · Samegua","stand"],
    ["ags-productos.webp","Productos presentados en la feria","Products presented at the fair","products"],
    ["ags-muestras.webp","Muestras para degustación","Tasting samples","samples"],
    ["ags-parrilla.webp","Registro de preparación de alimentos","Food preparation record","extra"]
  ].map(([file,sp,en,kind])=>({url:galleryUrl(file),label:es?sp:en,kind})).filter(p=>p.url);
  const featured=images.filter(p=>p.kind!=="extra");
  const extra=images.filter(p=>p.kind==="extra");
  const doughPhotos=[
    ["ags-masas-conjunto.webp","Las cuatro formulaciones","The four formulations","overview"],
    ["ags-masa-control.webp","T0 · Control (100 % trigo)","T0 · Control (100% wheat)","control"],
    ["ags-masa-chia.webp","T1 · 10 % chía","T1 · 10% chia","chia"],
    ["ags-masa-canihua.webp","T2 · 10 % cañihua","T2 · 10% cañihua","canihua"],
    ["ags-masa-mixta.webp","T3 · Chía y cañihua","T3 · Chia and cañihua","mixed"],
    ["ags-masas-registro.webp","Registro adicional de las masas","Additional dough photograph","extra"]
  ].map(([file,sp,en,kind])=>({url:galleryUrl(file),label:es?sp:en,kind})).filter(p=>p.url);
  const treatments=[["T0",es?"Control":"Control","100 %", "0 %","0 %"],["T1",es?"Chía":"Chia","90 %","10 %","0 %"],["T2",es?"Cañihua germinada":"Germinated cañihua","90 %","0 %","10 %"],["T3",es?"Combinación":"Combination","90 %","5 %","5 %"]];
  return <article id="andean-golden-seeds" className="gm-solid gm-ags">
    <header className="gm-ags-header">{logo&&<img className="gm-ags-logo" src={logo} alt="Andean Golden Seeds" loading="lazy"/>}<div><p className="gm-mini-label">{es?"SEMILLERO DE INVESTIGACIÓN · UNAM · SACS":"UNDERGRADUATE RESEARCH GROUP · UNAM · SACS"}</p><h3>Andean Golden Seeds</h3><p>{es?"Integrante estudiante · Ciencia de los granos andinos":"Student member · Andean grain science"}</p></div></header>
    <div className={"gm-ags-spread"+(featured.length?" has-collage":"")}>
      <div className="gm-ags-story"><h4>{es?"Ciencia de los granos andinos para alimentos más saludables":"Andean grain science for healthier foods"}</h4>
        <p>{es?"Mi incorporación al semillero Andean Golden Seeds forma parte de mi formación como investigador. El semillero, vinculado al grupo SACS (Sensory Analysis and Consumer Study Group), estudia los granos andinos y su aplicación al desarrollo de alimentos, considerando sus propiedades nutricionales, tecnológicas y sensoriales.":"Joining Andean Golden Seeds is part of my training as a researcher. The group, affiliated with SACS (Sensory Analysis and Consumer Study Group), studies Andean grains and their application to food development, considering nutritional, technological and sensory properties."}</p>
        <p>{es?"El 17 de octubre de 2026, en Samegua, compartimos un espacio de divulgación y degustación de productos alimentarios. Estas actividades acercan la investigación al consumidor y permiten conocer la importancia de la aceptación sensorial en el desarrollo de alimentos.":"On October 17, 2026, in Samegua, we shared a space for outreach and food tasting. These activities bring research closer to consumers and illustrate the importance of sensory acceptance in food development."}</p>
        <p className="gm-ags-meta">{es?"Docente sembrador: Dr. Erick Manuel Saldaña Vila · Línea institucional: Ciencia sensorial y del consumidor para el desarrollo de nuevos alimentos.":"Faculty mentor: Dr. Erick Manuel Saldaña Vila · Institutional research line: Sensory and consumer science for new food development."}</p>
      </div>
      {featured.length>0&&<figure className="gm-lab-collage"><div className="gm-ags-mosaic">{featured.map(p=><a key={p.kind} className={"gm-lab-photo "+p.kind} href={p.url} target="_blank" rel="noopener noreferrer" aria-label={p.label}><img src={p.url} alt={p.label} loading="lazy" decoding="async"/><span>{p.label}</span></a>)}</div><figcaption>{es?"Registro fotográfico · 17 de octubre de 2026.":"Photographic record · October 17, 2026."}</figcaption></figure>}
    </div>
    <section className="gm-ags-study"><p className="gm-mini-label">{es?"INVESTIGACIÓN DEL EQUIPO · RESUMEN DEL ESTUDIO":"TEAM RESEARCH · STUDY SUMMARY"}</p><h4>{es?"Perfil sensorial y hedónico de panes con harina de cañihua germinada y chía":"Sensory and hedonic profile of breads with germinated cañihua flour and chia"}</h4>
      <p>{es?"Se evaluó la sustitución parcial de harina de trigo por chía y harina de cañihua germinada mediante cuatro formulaciones, una escala hedónica de nueve puntos y una pregunta CATA (marque todo lo que corresponda).":"Partial substitution of wheat flour with chia and germinated cañihua flour was evaluated using four formulations, a nine-point hedonic scale and a CATA (check-all-that-apply) question."}</p>
      <div className="gm-ags-table-wrap"><table className="gm-ags-table"><caption>{es?"Formulaciones del estudio":"Study formulations"}</caption><thead><tr>{(es?["Tratamiento","Formulación","Trigo","Chía","Cañihua germinada"]:["Treatment","Formulation","Wheat","Chia","Germinated cañihua"]).map(x=><th key={x} scope="col">{x}</th>)}</tr></thead><tbody>{treatments.map(t=><tr key={t[0]}>{t.map((v,i)=>i===0?<th key={i} scope="row">{v}</th>:<td key={i}>{v}</td>)}</tr>)}</tbody></table></div>
      {doughPhotos.length>0&&<section className="gm-ags-dough" aria-label={es?"Registro de la preparación experimental":"Experimental preparation record"}>
        <div className="gm-ags-dough-intro"><p className="gm-mini-label">{es?"REGISTRO EXPERIMENTAL · 16 DE OCTUBRE DE 2026":"EXPERIMENTAL RECORD · OCTOBER 16, 2026"}</p><h5>{es?"Preparación de las cuatro formulaciones":"Preparation of the four formulations"}</h5><p>{es?"La víspera de la feria, las masas se identificaron de acuerdo con su formulación. Este registro muestra las muestras durante la preparación, antes de la degustación del día siguiente.":"On the day before the fair, the dough samples were labeled according to their formulations. This record shows the samples during preparation, before the following day's tasting."}</p></div>
        <figure className="gm-ags-dough-figure"><div className="gm-ags-dough-mosaic">{doughPhotos.filter(p=>p.kind!=="extra").map(p=><a key={p.kind} className={"gm-ags-dough-photo "+p.kind} href={p.url} target="_blank" rel="noopener noreferrer" aria-label={p.label}><img src={p.url} alt={p.label} loading="lazy" decoding="async"/><span>{p.label}</span></a>)}</div><figcaption>{es?"Registro fotográfico de las masas; las imágenes no representan mediciones de textura o volumen.":"Photographic record of the dough samples; images do not represent texture or volume measurements."}</figcaption></figure>
        {doughPhotos.some(p=>p.kind==="extra")&&<details className="gm-tabues-more"><summary>{es?"Ver fotografía adicional":"View additional photograph"} <span aria-hidden="true">＋</span></summary><div className="gm-lab-extras">{doughPhotos.filter(p=>p.kind==="extra").map(p=><figure key={p.kind}><a href={p.url} target="_blank" rel="noopener noreferrer"><img src={p.url} alt={p.label} loading="lazy" decoding="async"/></a><figcaption>{p.label}</figcaption></figure>)}</div></details>}
      </section>}
        <figure className="gm-ags-chart"><h5>{es?"Frecuencia de citación de sequedad":"Dryness citation frequency"}</h5>{[["T0",54],["T2",8]].map(([label,value])=><div className="gm-ags-bar" key={label}><span>{label}</span><div><i style={{width:String(value)+"%"}}/></div><strong>{value}%</strong></div>)}<figcaption>{es?"CATA · p = 0,032. Comparación descriptiva T0 y T2.":"CATA · p = 0.032. Descriptive comparison of T0 and T2."}</figcaption></figure>
      <div className="gm-ags-stats"><div><strong>{es?"6,85–7,54":"6.85–7.54"}</strong><span>{es?"Aceptación media · p = 0,319":"Mean acceptance · p = 0.319"}</span></div><div><strong>54 % → 8 %</strong><span>{es?"Citación de sequedad: T0 frente a T2 · p = 0,032 entre formulaciones":"Dryness citation: T0 vs T2 · p = 0.032 across formulations"}</span></div><div><strong>{es?"+1,05":"+1.05"}</strong><span>{es?"Puntos de aceptación asociados a suavidad · p = 0,029":"Acceptance points associated with softness · p = 0.029"}</span></div></div>
      <p>{es?"No se detectaron diferencias significativas en aceptación entre formulaciones; esto no demuestra equivalencia estadística. La sequedad fue el único atributo que difirió significativamente. El control y el pan con chía se describieron con mayor frecuencia como secos y astringentes; los panes con cañihua se percibieron como más suaves y fáciles de masticar. La sustitución de hasta 10 % no mostró una reducción significativa de la aceptación; la cañihua germinada se perfila como un ingrediente prometedor para panificación.":"No significant differences in acceptance were detected between formulations; this does not establish statistical equivalence. Dryness was the only attribute that differed significantly. The control and chia bread were more often described as dry and astringent; breads containing cañihua were perceived as softer and easier to chew. Substitution of up to 10% did not show a significant decrease in acceptance; germinated cañihua is a promising ingredient for breadmaking."}</p>
      <p className="gm-ags-meta">{es?"Resultados del resumen de investigación facilitado para este portafolio. No se presenta como artículo publicado ni se atribuye autoría individual. Las fotografías documentan actividades del semillero, no los resultados estadísticos.":"Results from the research summary supplied for this portfolio. No published article or individual authorship is claimed. Photographs document group activities, not statistical results."}</p>
    </section>
    {extra.length>0&&<details className="gm-tabues-more"><summary>{es?"Más recuerdos del semillero":"More group memories"} <span aria-hidden="true">＋</span></summary><div className="gm-lab-extras">{extra.map(p=><figure key={p.kind}><a href={p.url} target="_blank" rel="noopener noreferrer"><img src={p.url} alt={p.label} loading="lazy"/></a><figcaption>{p.label}</figcaption></figure>)}</div></details>}
  </article>;
}

function Investigacion() {
  const { t } = useT();
  const proyectos = t.proyectos;
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const lista = filtro === "todos" ? proyectos : proyectos.filter((p) => p.estado === filtro);
  return (
    <section id="investigacion" className="border-y border-border bg-muted/50">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <SectionHead num="02" {...t.secciones.investigacion} />
        <p className="mb-6 max-w-2xl text-muted-foreground">
          {t.ui.researchNote}
        </p>
        <AndeanSeedsJourney />
        <LaboratoryJourney />
        <div role="group" aria-label={t.ui.filterLabel} className="mb-8 flex flex-wrap gap-2">
          {filtros.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filtro === f}
              onClick={() => setFiltro(f)}
              className="rounded-full border border-foreground/25 px-4 py-2 text-sm transition-colors hover:bg-card aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            >
              {f === "todos" ? t.ui.filterAll : t.estados[f]}
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {t.ui.shown(lista.length)}
        </p>
        <ul className="grid gap-6 md:grid-cols-3">
          {lista.map((p) => (
            <ProyectoCard key={p.id} p={p} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProyectoCard({ p }: { p: Content["proyectos"][number] }) {
  const { t } = useT();
  return (
    <li className="gm-research-card animate-rise flex flex-col rounded-lg border border-border bg-card p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="rounded-sm border border-coffee/40 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-coffee">
          {t.estados[p.estado]}
        </span>
        <span className="text-xs text-muted-foreground">{p.area}</span>
      </div>
      <h3 className="text-xl font-semibold leading-snug">{p.titulo}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{p.resumen}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {p.etiquetas.map((t) => (
          <li key={t} className="rounded-sm bg-secondary px-2 py-1 text-xs text-secondary-foreground">
            {t}
          </li>
        ))}
      </ul>
    </li>
  );
}

function SocialIcon({name}:{name:"heart-hand"|"arrow"|"book"|"camera"|"certificate"|"users"|"health"|"education"}) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {name==="heart-hand" && <><path d="M12 10.5 7.5 6a2.7 2.7 0 0 1 3.8-3.8l.7.7.7-.7A2.7 2.7 0 0 1 16.5 6L12 10.5Z"/><path d="M3 15h3l3-2.5h5a2 2 0 0 1 0 4h-3m5-1 3-2a2 2 0 0 1 2.2 3.3l-6.5 4H8L4 19H3z"/></>}
    {name==="arrow" && <><path d="M5 12h14m-6-6 6 6-6 6"/></>}
    {name==="book" && <><path d="M4 4h12a2 2 0 0 1 2 2v14H6a2 2 0 0 1-2-2V4Z"/><path d="M4 16h14M8 8h6m-6 4h4"/></>}
    {name==="camera" && <><path d="M4 7h4l2-3h4l2 3h4a2 2 0 0 1 2 2v10H2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="3.5"/></>}
    {name==="certificate" && <><path d="M6 3h12v14H6zM9 6h6M9 9h6"/><circle cx="12" cy="14" r="2.2"/><path d="m10.5 16-1 5 2.5-1.5 2.5 1.5-1-5"/></>}
    {name==="users" && <><circle cx="9" cy="7" r="3"/><path d="M2 20v-3a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v3M16 4a3 3 0 0 1 0 6m3 3a5 5 0 0 1 3 4v3"/></>}
    {name==="health" && <><path d="M20.5 4.5a5 5 0 0 0-7.1 0L12 6l-1.4-1.5a5 5 0 0 0-7.1 7.1L12 21l8.5-9.4a5 5 0 0 0 0-7.1Z"/><path d="M3 12h5l2-3 3 6 2-3h6"/></>}
    {name==="education" && <><path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v6c3 4 9 4 12 0v-6m4-2v7"/></>}
  </svg>
}

function Trayectoria() {
  const { t, lang } = useT();
  const { trayectoria, participacion } = t;
  return (
    <section id="trayectoria" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHead num="03" {...t.secciones.trayectoria} />
      <div className="grid gap-12 md:grid-cols-[10rem_1fr]">
        <div />
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <ol className="relative border-l border-border">
            {trayectoria.map((t) => (
              <li key={t.titulo} className="mb-8 ml-6 last:mb-0">
                <span className="absolute -left-[5px] mt-2 size-2.5 rounded-full bg-accent ring-4 ring-background" aria-hidden="true" />
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-mono text-sm text-coffee">{t.periodo}</span>
                  <span className="rounded-sm bg-secondary px-2 py-0.5 text-xs">{t.estado}</span>
                </div>
                <h3 className="mt-1 text-lg font-semibold">{t.titulo}</h3>
                <p className="text-muted-foreground">{t.texto}</p>
              </li>
            ))}
          </ol>
          <div>
            <h3 className="mb-4 text-xl font-semibold">{t.ui.participationTitle}</h3>
            <ul className="space-y-4">
              {participacion.map((p) => {
                const volunteer = p.titulo === "Voluntariado" || p.titulo === "Volunteering";
                return <li key={p.titulo} className="gm-participation-card">
                  {volunteer ? <a href="#voluntariado" className="gm-participation-action" onClick={() => { requestAnimationFrame(() => document.getElementById("voluntariado")?.focus({preventScroll:true})); }}>
                    <div className="gm-participation-top"><span className="gm-participation-icon"><SocialIcon name="heart-hand"/></span><span className="gm-participation-arrow"><SocialIcon name="arrow"/></span></div>
                    <h4>{p.titulo}</h4><p>{p.texto}</p>
                    <div className="gm-participation-tags"><span><SocialIcon name="book"/>{lang==="es"?"Experiencias":"Experiences"}</span><span><SocialIcon name="camera"/>{lang==="es"?"Fotos":"Photos"}</span><span><SocialIcon name="certificate"/>{lang==="es"?"Certificados":"Certificates"}</span></div>
                    <span className="gm-volunteer-cta">{lang==="es"?"Explorar voluntariados":"Explore volunteering"} <SocialIcon name="arrow"/></span>
                  </a> : <div className="gm-participation-static"><span className="gm-participation-icon gm-leadership-icon"><SocialIcon name="users"/></span><h4>{p.titulo}</h4><p>{p.texto}</p></div>}
                </li>
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}


// Gallery assets are discovered at build time; no broken links while uploads are pending.
const galleryFiles = import.meta.glob(["./media/*.{jpg,jpeg,png,webp,mp4}", "../*.{jpg,jpeg,png,webp,mp4}"], { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const galleryItems = [
  { file: "fep-grupo.jpg", es: "XXXI Congreso Nacional de la FEP", en: "31st FEP National Congress", group: "fep", video: false },
  { file: "fep-congreso.mp4", es: "Registro del Congreso Nacional", en: "National Congress footage", group: "fep", video: true },
  { file: "encuentro-grupal.mp4", es: "Encuentro grupal", en: "Group gathering", group: "fep", video: true },
  { file: "presentacion-musical.mp4", es: "Presentación musical", en: "Musical performance", group: "fep", video: true },
  { file: "unt-fachada.jpg", es: "Fachada de la Universidad Nacional de Trujillo", en: "National University of Trujillo entrance", group: "unt", video: false },
  { file: "unt-campus.jpg", es: "Campus de la UNT · 23 de abril de 2026", en: "UNT campus · April 23, 2026", group: "unt", video: false },
  { file: "trujillo-mapa.jpg", es: "Ubicación referencial: Trujillo, Perú", en: "Reference location: Trujillo, Peru", group: "unt", video: false },
];
const galleryUrl = (file: string) => galleryFiles["./media/" + file] ?? galleryFiles["../" + file];
const availableGallery = galleryItems.filter(item => galleryUrl(item.file));

function Galeria() {
  const {lang}=useT();
  const es=lang==="es";
  const logo=galleryUrl("file_0000000016fc820e9d0e1a8373f3e242.webp");
  const photos=[
    ["fep-grupo.jpg","XXXI Congreso Nacional de la FEP","31st FEP National Congress","congress"],
    ["fep-plaza-noche.webp","Un recuerdo de la Plaza de Armas","A memory of the main square","portrait"],
    ["fep-convivencia.webp","Momentos compartidos","Moments together","friends"],
    ["unt-campus.jpg","Campus de la UNT · 23 de abril","UNT campus · April 23","campus"],
    ["unt-fachada.jpg","Fachada de la Universidad Nacional de Trujillo","National University of Trujillo entrance","entrance"],
    ["fep-unt-atardecer.webp","La UNT al atardecer","UNT at dusk","dusk"],
    ["fep-mural.webp","Detalles del mural","Mural details","mural"],
    ["fep-panel-congreso.webp","Panel del congreso · recreación digital en formato 1:1","Congress backdrop · square digital recreation","panel"],
    ["fep-centro-historico.webp","Recorrido por el centro histórico","Historic center visit","city"]
  ].map(([file,sp,en,kind])=>({file,url:galleryUrl(file),title:es?sp:en,kind})).filter(p=>p.url);
  const main=photos.filter(p=>["congress","portrait","friends","campus"].includes(p.kind));
  const extra=photos.filter(p=>!main.includes(p));
  const videos=availableGallery.filter(p=>p.video);
  if(!photos.length&&!videos.length)return null;
  return <section id="galeria" className="border-y border-border bg-muted/50">
    <div className="mx-auto max-w-6xl px-5 py-20">
      <SectionHead num="03B" kicker={es?"PARTICIPACIÓN ESTUDIANTIL":"STUDENT ENGAGEMENT"} title={es?"Presencia en el Congreso de la FEP – Trujillo":"Attending the FEP Congress – Trujillo"}/>
      <article className="gm-solid gm-fep">
        <header className="flex items-center gap-4 flex-wrap">{logo&&<img src={logo} alt="FEP — Federación de Estudiantes del Perú" width={88} height={88} className="h-[88px] w-[88px] shrink-0 rounded-xl object-contain bg-white" loading="lazy"/>}<div><p className="gm-mini-label">{es?"XXXI CONGRESO NACIONAL · ABRIL DE 2026":"31ST NATIONAL CONGRESS · APRIL 2026"}</p><h3>{es?"Una experiencia en Trujillo":"An experience in Trujillo"}</h3><p className="gm-fep-subtitle">{es?"Federación de Estudiantes del Perú · Universidad Nacional de Trujillo":"Federation of Students of Peru · National University of Trujillo"}</p></div></header>
        <div className={"gm-fep-spread"+(main.length?" has-collage":"")}>
          <div className="gm-fep-story"><h4>{es?"Entre estudiantes y nuevos horizontes":"Among students and new horizons"}</h4><p>{es?"En abril de 2026 viajé a Trujillo para asistir al XXXI Congreso Nacional de la Federación de Estudiantes del Perú (FEP). Fue una oportunidad para acercarme a espacios de participación estudiantil y conocer otras experiencias universitarias más allá de Moquegua.":"In April 2026, I traveled to Trujillo to attend the 31st National Congress of the Federation of Students of Peru (FEP). It was an opportunity to explore student engagement and learn about university experiences beyond Moquegua."}</p><p>{es?"Entre las jornadas del congreso, los recorridos por la Universidad Nacional de Trujillo y los momentos compartidos con otros estudiantes, este viaje también dejó recuerdos de una ciudad que pude descubrir durante mi formación universitaria.":"Alongside the congress sessions, visits to the National University of Trujillo and moments shared with other students, the trip also left memories of a city I discovered during my university years."}</p></div>
          {main.length>0&&<figure className="gm-lab-collage"><div className="gm-fep-mosaic" data-count={main.length}>{main.map(p=><a key={p.file} className={"gm-lab-photo "+p.kind} href={p.url} target="_blank" rel="noopener noreferrer" aria-label={p.title}><img src={p.url} alt={p.title} loading="lazy" decoding="async"/><span>{p.title}</span></a>)}</div><figcaption>{es?"Recuerdos del congreso y del viaje a Trujillo.":"Memories of the congress and the trip to Trujillo."}</figcaption></figure>}
        </div>
        <section className="gm-prevencion-recognition mt-6"><p className="gm-mini-label">{es?"INVITACIÓN AL CONGRESO":"CONGRESS INVITATION"}</p><strong>{es?"Oficio N.º 0067-2026-JDN-FEP · 9 de abril de 2026":"Letter No. 0067-2026-JDN-FEP · April 9, 2026"}</strong><p>{es?"Invitación dirigida a Juan de Dios Ticona Coaguila, estudiante de Ingeniería Agroindustrial de la UNAM. Se muestra una copia editada no oficial con la errata UTP corregida a UNAM; la rectificación formal corresponde a la FEP.":"Invitation addressed to Juan de Dios Ticona Coaguila, an Agroindustrial Engineering student at UNAM. The displayed unofficial edited copy corrects the UTP typo to UNAM; formal rectification is the FEP’s responsibility."}</p>{galleryUrl("fep-oficio-copia.webp")&&<a className="gm-rja-evidence" href={galleryUrl("fep-oficio-copia.webp")} target="_blank" rel="noopener noreferrer">{es?"Ver copia de la invitación":"View invitation copy"} ↗</a>}</section>
        {videos.length>0&&<div className="gm-fep-videos"><p className="gm-mini-label">{es?"REGISTRO AUDIOVISUAL":"VIDEO RECORD"}</p><h4>{es?"Momentos del congreso":"Congress moments"}</h4><div className="gm-fep-video-grid">{videos.map(p=><figure key={p.file}><video src={galleryUrl(p.file)} controls playsInline preload="metadata" aria-label={p[lang]}/><figcaption>{p[lang]}</figcaption></figure>)}</div></div>}
        {extra.length>0&&<details className="gm-tabues-more"><summary>{es?"Más recuerdos de Trujillo y la UNT":"More memories of Trujillo and UNT"} <span aria-hidden="true">＋</span></summary><div className="gm-fep-extra">{extra.map(p=><figure key={p.file}><a href={p.url} target="_blank" rel="noopener noreferrer"><img src={p.url} alt={p.title} loading="lazy" decoding="async"/></a><figcaption>{p.title}</figcaption></figure>)}</div></details>}
      </article>
    </div>
  </section>;
}


function Coneia() {
  const {lang}=useT();
  const es=lang==="es";
  const logo=galleryUrl("coneia-logo.png");
  const certificate=galleryUrl("coneia-certificado.jpg");
  const photos=[
    ["apertura","Apertura del XXV CONEIA","Opening of the 25th CONEIA","congress"],
    ["encuentro","Encuentros durante el congreso","Meetings during the congress","portrait"],
    ["ponencia","Jornada de ponencias","Conference presentations","friends"],
    ["mirador","Una mirada a Ayacucho","A view of Ayacucho","campus"],
    ["unsch","Universidad Nacional de San Cristóbal de Huamanga","National University of San Cristóbal de Huamanga","extra"],
    ["mascota","Mascota de Ingeniería Agroindustrial","Agroindustrial Engineering mascot","extra"],
    ["delegaciones","Encuentro de delegaciones universitarias","Gathering of university delegations","extra"],
    ["convivencia","Momentos compartidos","Moments together","extra"]
  ].map(([file,sp,en,kind])=>({file,url:galleryUrl("coneia-"+file+".webp"),title:es?sp:en,kind})).filter(p=>p.url);
  const main=photos.filter(p=>p.kind!=="extra"),extra=photos.filter(p=>p.kind==="extra");
  const videos=[
    ["coneia-video-01.mp4",es?"Vista panorámica de Ayacucho":"Panoramic view of Ayacucho"],
    ["coneia-video-02.mp4",es?"Momentos de convivencia estudiantil":"Student social gathering"]
  ].map(([file,title])=>({file,title,url:galleryUrl(file)})).filter(p=>p.url);
  return <section id="coneia" className="border-b border-border bg-muted/50">
    <div className="mx-auto max-w-6xl px-5 py-16">
      <SectionHead num="03C" kicker={es?"FORMACIÓN ACADÉMICA":"ACADEMIC DEVELOPMENT"} title={es?"XXV CONEIA – Ayacucho 2026":"25th CONEIA – Ayacucho 2026"}/>
      <article className="gm-solid gm-fep">
        <header className="flex items-center gap-4 flex-wrap">{logo&&<img src={logo} alt="XXV CONEIA Ayacucho 2026" className="w-[150px] max-w-full shrink-0 rounded-lg bg-white p-2 object-contain" loading="lazy"/>}<div><p className="gm-mini-label">{es?"CONGRESO NACIONAL · 9–13 DE NOVIEMBRE DE 2026":"NATIONAL CONGRESS · NOVEMBER 9–13, 2026"}</p><h3>{es?"Entre ciencia y experiencias compartidas":"Science and shared experiences"}</h3><p className="gm-fep-subtitle">{es?"Congreso Nacional de Estudiantes de Ingeniería Agroindustrial · Ayacucho, Perú":"National Congress of Agroindustrial Engineering Students · Ayacucho, Peru"}</p></div></header>
        <div className={"gm-fep-spread"+(main.length?" has-collage":"")}>
          <div className="gm-fep-story"><p>{es?"En noviembre de 2026 viajé a Ayacucho para participar en el XXV Congreso Nacional de Estudiantes de Ingeniería Agroindustrial. Las jornadas de ponencias fueron una oportunidad para acercarme a nuevas perspectivas de mi carrera y conocer experiencias de investigación de otras universidades del país.":"In November 2026, I traveled to Ayacucho to attend the 25th National Congress of Agroindustrial Engineering Students. The conference presentations offered an opportunity to discover new perspectives in my field and learn about research experiences from other universities in Peru."}</p><p>{es?"Además de las actividades académicas, pude conocer la ciudad, recorrer sus espacios universitarios y compartir momentos con estudiantes de distintas regiones. Esta experiencia forma parte de mi camino de aprendizaje como futuro ingeniero agroindustrial.":"Beyond the academic activities, I explored the city and its university surroundings and shared moments with students from different regions. This experience is part of my learning journey as a future agroindustrial engineer."}</p></div>
          {main.length>0&&<figure className="gm-lab-collage"><div className="gm-fep-mosaic" data-count={main.length}>{main.map(p=><a key={p.file} className={"gm-lab-photo "+p.kind} href={p.url} target="_blank" rel="noopener noreferrer"><img src={p.url} alt={p.title} loading="lazy" decoding="async"/><span>{p.title}</span></a>)}</div><figcaption>{es?"Registro personal del congreso y del viaje a Ayacucho.":"Personal record of the congress and trip to Ayacucho."}</figcaption></figure>}
        </div>
        {videos.length>0&&<div className="gm-fep-videos"><p className="gm-mini-label">{es?"REGISTRO AUDIOVISUAL":"VIDEO RECORD"}</p><div className="gm-fep-video-grid">{videos.map(p=><figure key={p.file}><video src={p.url} controls playsInline preload="metadata" aria-label={p.title}/><figcaption>{p.title}</figcaption></figure>)}</div></div>}
        {extra.length>0&&<details className="gm-tabues-more"><summary>{es?"Más recuerdos del CONEIA":"More CONEIA memories"} <span aria-hidden="true">＋</span></summary><div className="gm-fep-extra">{extra.map(p=><figure key={p.file}><a href={p.url} target="_blank" rel="noopener noreferrer"><img src={p.url} alt={p.title} loading="lazy" decoding="async"/></a><figcaption>{p.title}</figcaption></figure>)}</div></details>}
        {certificate&&<div className="mt-5 rounded-xl border border-border p-4 flex flex-wrap items-center gap-4"><a href={certificate} target="_blank" rel="noopener noreferrer" className="shrink-0"><img src={certificate} alt={es?"Certificado de asistencia y participación XXV CONEIA":"25th CONEIA attendance and participation certificate"} className="w-40 max-w-full rounded-md border border-border object-contain" loading="lazy"/></a><div className="min-w-0 flex-1"><p className="gm-mini-label">{es?"EVIDENCIA ACADÉMICA":"ACADEMIC RECORD"}</p><h4 className="font-semibold">{es?"Certificado de asistencia y participación":"Attendance and participation certificate"}</h4><p className="text-sm text-muted-foreground mt-2">{es?"Universidad Nacional San Cristóbal de Huamanga · Emitido el 19 de noviembre de 2026. Congreso respaldado por la Resolución Rectoral N.º 798-2026-UNSCH-R.":"Universidad Nacional San Cristóbal de Huamanga · Issued November 19, 2026. Congress supported by Rectoral Resolution No. 798-2026-UNSCH-R."}</p><a href={certificate} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-sm font-semibold text-primary underline">{es?"Ver certificado ↗":"View certificate ↗"}</a></div></div>}
      </article>
    </div>
  </section>;
}

function Bitacora() {
  const { lang } = useT();
  const es = lang === "es";
  const ideas = [
    {n:"01", tag:es?"VIDA UNIVERSITARIA":"CAMPUS LIFE", title:es?"Un día estudiando Ingeniería Agroindustrial":"A day studying Agroindustrial Engineering", desc:es?"Clases, apuntes y aprendizajes detrás de una jornada universitaria.":"Classes, notes and lessons from a day at university.", time:"3–5 min", icon:"✳"},
    {n:"02", tag:es?"CIENCIA COTIDIANA":"EVERYDAY SCIENCE", title:es?"La ciencia detrás de la fermentación":"The science behind fermentation", desc:es?"Microorganismos, alimentos y cómo transforman nuestra vida cotidiana.":"Microorganisms, food and how they transform everyday life.", time:"2–4 min", icon:"◎"},
    {n:"03", tag:es?"MOVILIDAD ACADÉMICA":"ACADEMIC MOBILITY", title:es?"Preparando mi intercambio en Bolivia":"Preparing for my exchange in Bolivia", desc:es?"El camino hacia CRISCOS: preparativos, expectativas y metas de investigación.":"The road to CRISCOS: preparations, expectations and research goals.", time:"4–6 min", icon:"↗"}
  ];
  return <section id="bitacora" className="gm-journal"><div className="mx-auto max-w-6xl px-5 py-20">
    <SectionHead num="03C" kicker={es?"La bitácora de Juan":"Juan’s Journal"} title={es?"Bitácora de un investigador en formación":"Journal of a researcher in training"}/>
    <div className="gm-journal-intro"><div><span className="gm-eyebrow">{es?"NUEVA SERIE · EN PREPARACIÓN":"NEW SERIES · IN PREPARATION"}</span><p>{es?"Un espacio para documentar mi vida universitaria, explorar la ciencia y compartir el proceso de aprender a investigar.":"A space to document university life, explore science and share the process of learning to research."}</p></div><a className="gm-button gm-button-secondary" href={availableGallery.length?"#galeria":"#trayectoria"}>{es?"Ver archivo de experiencias":"View experiences archive"} ↗</a></div>
    <div className="gm-episode-grid">{ideas.map(idea=><article className="gm-episode" key={idea.n}><div className="gm-episode-art" aria-hidden="true"><span>{idea.n}</span><strong>{idea.icon}</strong></div><div className="gm-episode-copy"><p className="gm-mini-label">{idea.tag}</p><h3>{idea.title}</h3><p>{idea.desc}</p><div className="gm-episode-meta"><span>{es?"Idea de episodio":"Episode idea"}</span><span>{idea.time}</span></div></div></article>)}</div>
    <p className="gm-journal-note">{es?"Episodios propuestos, todavía no publicados.":"Proposed episodes, not yet published."}</p>
  </div></section>;
}

function InstitutionLogo({file,label}:{file:string;label:string}) {
  const url=galleryUrl(file);
  return url ? <span className="gm-institution-logo"><img src={url} alt={label} loading="lazy" decoding="async"/></span> : null;
}
function EvidenceImage({file,label}:{file:string;label:string}) {
  const url=galleryUrl(file);
  return url ? <a className="gm-evidence-image" href={url} target="_blank" rel="noopener noreferrer"><img src={url} alt={label} loading="lazy" decoding="async"/><span>{label} ↗</span></a> : null;
}
function Hitos() {
  const {lang}=useT();
  const es=lang==="es";
  return <section id="hitos" className="gm-milestones"><div className="mx-auto max-w-6xl px-5 py-20">
    <SectionHead num="03A" kicker={es?"TRAYECTORIA":"JOURNEY"} title={es?"Reconocimientos y movilidad internacional":"Recognition and international mobility"}/>
    <article id="cuadro-merito" className="gm-merit">
      <div className="gm-merit-header"><span className="gm-merit-symbol" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="16" cy="12" r="8"/><path d="m12 19-4 10 8-4 8 4-4-10M16 8l1.2 2.5 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4z"/></svg></span><div><p className="gm-mini-label">{es?"RENDIMIENTO ACADÉMICO · EPIA – UNAM":"ACADEMIC PERFORMANCE · EPIA – UNAM"}</p><h3>{es?"Cuadro de mérito":"Academic merit ranking"}</h3><p>{es?"Décimo superior en mis tres primeros semestres universitarios.":"Top 10% in my first three university semesters."}</p></div></div>
      <div className="gm-merit-grid">
        {[{rank:3,term:"2025-I",cycle:"01"},{rank:5,term:"2025-II",cycle:"02"},{rank:6,term:"2026-I",cycle:"03"}].map(m=><div className="gm-merit-card" key={m.term}><span className="gm-mini-label">{m.term} · {es?"CICLO":"SEMESTER"} {m.cycle}</span><div className="gm-merit-rank"><strong>{m.rank}<sup>{es?"°":m.rank===3?"rd":"th"}</sup></strong><span>{es?"puesto":"place"}</span></div><div className="gm-merit-status"><span aria-hidden="true">✓</span>{es?"Décimo superior":"Top 10%"}</div></div>)}
      </div>
      <p className="gm-merit-source">{es?"Fuente: listado de ranking del estudiante para tramitar constancia de cuadro de mérito, currículo 2022, según captura del sistema académico aportada. No constituye una constancia oficial.":"Source: student ranking list for requesting an academic merit certificate, 2022 curriculum, based on the supplied academic system screenshot. This is not an official certificate."}</p>
    </article>
    <div className="gm-milestone-grid">
      <article className="gm-milestone">
        <div className="gm-milestone-copy"><p className="gm-mini-label">{es?"PRIMEROS LOGROS":"EARLY ACHIEVEMENTS"}</p><div className="gm-milestone-heading"><span className="gm-milestone-number">01</span><div><h3>{es?"Primer puesto · CEPRE-UNAM":"First place · CEPRE-UNAM"}</h3><p>{es?"Ingeniería Agroindustrial":"Agroindustrial Engineering"}</p></div></div><p>{es?"Obtuve el primer puesto en Ingeniería Agroindustrial en el Centro de Estudios Preuniversitario de la UNAM, un hito que marcó el inicio de mi trayectoria universitaria.":"I earned first place in Agroindustrial Engineering at UNAM’s Pre-University Studies Center, a milestone that marked the start of my university journey."}</p></div>
        <EvidenceImage file="cepre-primer-puesto.jpg" label={es?"Reconocimiento CEPRE-UNAM":"CEPRE-UNAM recognition"}/>
      </article>
      <article className="gm-milestone">
        <div className="gm-milestone-copy"><p className="gm-mini-label">{es?"SELECCIONADO · MOVILIDAD PREVISTA 2027":"SELECTED · PLANNED MOBILITY 2027"}</p><h3>{es?"De Perú a Bolivia":"From Peru to Bolivia"}</h3><div className="gm-criscos-narrative"><p>{es?"Lo que comenzó como una postulación en la Universidad Nacional de Moquegua terminó convirtiéndose en una oportunidad que trascendió fronteras. Tras superar la preselección interna de la UNAM, mi expediente fue remitido a Paraguay, en el marco de la 53.ª convocatoria internacional del programa CRISCOS.":"What began as an application at the National University of Moquegua became an opportunity that crossed borders. After passing UNAM’s internal preselection, my application was forwarded to Paraguay as part of the 53rd international CRISCOS call."}</p><p>{es?"En Ciudad del Este, donde la Universidad Nacional del Este acogió el encuentro internacional de CRISCOS, se desarrolló el proceso de asignación de plazas. El resultado marcó un nuevo capítulo en mi trayectoria: fui seleccionado para realizar una movilidad académica en Ingeniería en Alimentos en la Universidad Técnica de Oruro, Bolivia.":"In Ciudad del Este, where the National University of the East hosted the international CRISCOS meeting, the placement process took place. The result marked a new chapter in my journey: I was selected for an academic exchange in Food Engineering at the Technical University of Oruro, Bolivia."}</p></div>
        <ol className="gm-criscos-steps"><li><span>01 · {es?"PERÚ":"PERU"}</span><strong>{es?"Preselección UNAM":"UNAM preselection"}</strong></li><li><span>02 · {es?"PARAGUAY":"PARAGUAY"}</span><strong>{es?"Asignación internacional":"International placement"}</strong></li><li><span>03 · BOLIVIA</span><strong>{es?"Seleccionado por la UTO":"Selected by UTO"}</strong></li></ol>
        <div className="gm-university-route"><InstitutionLogo file="unam-logo.webp" label="UNAM"/><span>UNAM</span><span aria-hidden="true">→</span><InstitutionLogo file="uto-logo.webp" label="UTO"/><span>UTO</span></div>
        <div className="gm-affiliation gm-destination"><InstitutionLogo file="uto-logo-dorado.webp" label="UTO"/><InstitutionLogo file="uto-alimentos-logo.webp" label={es?"Emblema recreado de Ingeniería Química-Alimentos":"Recreated Chemical and Food Engineering emblem"}/><div><strong>{es?"Ingeniería en Alimentos":"Food Engineering"}</strong><p>{es?"Universidad de destino · Oruro, Bolivia":"Host university · Oruro, Bolivia"}</p><p className="gm-emblem-note">{es?"Emblema de carrera recreado a partir de una referencia; no verificado como oficial.":"Program emblem recreated from a reference; not verified as official."}</p></div></div>
        </div>
        <EvidenceImage file="criscos-retrato.jpg" label={es?"Internacionalización UNAM · fotografía personal":"UNAM internationalization · personal photograph"}/>
        <div className="gm-mobility-docs"><EvidenceImage file="criscos-anuncio.jpg" label={es?"Anuncio de selección aportado":"Provided selection announcement"}/><EvidenceImage file="criscos-diseno.jpg" label={es?"Composición gráfica personal":"Personal graphic composition"}/></div>
        <div className="gm-criscos-context"><p className="gm-mini-label">{es?"CONTEXTO INSTITUCIONAL · PARAGUAY":"INSTITUTIONAL CONTEXT · PARAGUAY"}</p><div className="gm-mobility-docs"><EvidenceImage file="criscos-paraguay-encuentro.webp" label={es?"Encuentro internacional CRISCOS":"International CRISCOS meeting"}/><EvidenceImage file="criscos-paraguay-delegaciones.webp" label={es?"Delegaciones universitarias · Universidad Nacional del Este":"University delegations · National University of the East"}/></div><p>{es?"Fotografías institucionales del encuentro, aportadas para contextualizar el proceso de movilidad; no corresponden a un viaje personal. El encuentro internacional estuvo programado del 27 al 30 de octubre de 2026.":"Institutional meeting photographs supplied to illustrate the mobility process; they do not document personal travel. The international meeting was scheduled for October 27–30, 2026."} <a href="https://busquedas.elperuano.pe/dispositivo/NL/2567486-1" target="_blank" rel="noopener noreferrer">{es?"Referencia del encuentro":"Meeting reference"} ↗</a></p></div>
        <p className="gm-emblem-note gm-date-note">{es?"El anuncio aportado indica 2027-II; semestre de movilidad pendiente de confirmación. La composición gráfica es personal, no un documento oficial.":"The supplied announcement states 2027-II; exchange semester pending confirmation. The graphic composition is personal, not an official document."}</p>
      </article>
    </div>
  </div></section>
}

// Public assets only; PDFs and photos are bundled by Vite when present.
const volunteerAssets = import.meta.glob("./voluntariado/*/*.{jpg,jpeg,png,webp,pdf}", { eager: true, query: "?url", import: "default" }) as Record<string,string>;

const solidMoments = [
  {
    "files": [
      "solid-primer-encuentro.webp"
    ],
    "es": {
      "date": "Mayo de 2026",
      "title": "El comienzo",
      "story": "Mi historia en SOLID comenzó a partir de una conversación con mi docente de Herramientas para la Investigación. Tras compartir con ella mis dificultades para comunicarme y mi deseo de fortalecer mis habilidades blandas, me puso en contacto con Karen, quien me acercó a la organización juvenil. En mayo tuve mi primer encuentro con SOLID."
    },
    "en": {
      "date": "May 2026",
      "title": "The beginning",
      "story": "My story with SOLID began with a conversation with my Research Tools lecturer. After I shared my difficulties with communication and my wish to develop my interpersonal skills, she put me in touch with Karen, who introduced me to the youth organization. In May, I attended my first SOLID meeting."
    }
  },
  {
    "files": [
      "solid-picnic-01.webp",
      "solid-picnic-02.webp"
    ],
    "es": {
      "date": "Julio de 2026",
      "title": "Construyendo un nuevo rumbo",
      "story": "Entre papas sancochadas, queso, choclo, papitas Lay's, jugo y conversaciones, compartimos un picnic peruano en el que comenzamos a definir el rumbo de nuestra organización. Después de aproximadamente tres años de inactividad, teníamos la responsabilidad de construir una nueva etapa para SOLID, retomando el propósito de quienes nos precedieron."
    },
    "en": {
      "date": "July 2026",
      "title": "Charting a new course",
      "story": "Over boiled potatoes, cheese, corn, Lay's chips, juice and conversation, we shared a Peruvian picnic where we began defining the direction of our organization. After roughly three years of inactivity, we had the responsibility of building a new chapter for SOLID, carrying forward the purpose of those who came before us."
    }
  },
  {
    "files": [
      "solid-ceremonia-02.webp",
      "solid-ceremonia-01.webp"
    ],
    "es": {
      "date": "Ceremonia de bienvenida · 2026",
      "title": "Una nueva responsabilidad",
      "story": "Durante la ceremonia de bienvenida de SOLID, juramenté como Secretario General. Aquella celebración representó el inicio de una nueva responsabilidad dentro de la organización y una oportunidad para seguir desarrollando las capacidades que, meses atrás, me habían motivado a formar parte de ella."
    },
    "en": {
      "date": "Welcome ceremony · 2026",
      "title": "A new responsibility",
      "story": "During SOLID's welcome ceremony, I was sworn in as Secretary General. That celebration marked the start of a new responsibility in the organization and an opportunity to continue developing the skills that had motivated me to join months earlier."
    }
  }
];
function SolidJourney() {
  const {lang}=useT();
  const es=lang==="es";
  return <article id="solid" className="gm-solid">
    <header className="gm-solid-header">
      <InstitutionLogo file="solid-logo.webp" label="SOLID"/>
      <div><p className="gm-mini-label">{es?"LIDERAZGO JUVENIL · MOQUEGUA":"YOUTH LEADERSHIP · MOQUEGUA"}</p><h3>SOLID</h3><p>Somos Oportunidad Libre Incentivando el Desarrollo</p></div>
    </header>
    <div className="gm-solid-facts"><div><p className="gm-mini-label">{es?"MI CARGO":"MY ROLE"}</p><strong>{es?"Secretario General":"Secretary General"}</strong></div><div><p className="gm-mini-label">{es?"FUNDACIÓN":"FOUNDED"}</p><strong>{es?"9 de septiembre de 2009":"September 9, 2009"}</strong></div><div><p className="gm-mini-label">{es?"NUEVA ETAPA":"NEW CHAPTER"}</p><strong>2026</strong></div></div>
    <p className="gm-solid-history">{es?"Según su reseña histórica, SOLID nació en Moquegua en 2009, impulsada por estudiantes de Gestión Pública y Desarrollo Social de la UNAM. En julio de 2026 anunció su reactivación.":"According to its historical profile, SOLID was established in Moquegua in 2009 by UNAM Public Management and Social Development students. In July 2026 it announced its reactivation."} <a href="https://www.findglocal.com/PE/Moquegua/398204540259502/" target="_blank" rel="noopener noreferrer">{es?"Reseña y publicaciones":"Profile and posts"} ↗</a></p>
    <h4 className="gm-solid-heading">{es?"Mi historia en SOLID":"My story with SOLID"}</h4>
    <div className="gm-solid-timeline">{solidMoments.map((moment,i)=>{
      const info=moment[lang];
      const photos=moment.files.map(file=>({file,url:galleryUrl(file)})).filter(p=>p.url);
      return <section className="gm-solid-moment" key={i}><div className="gm-solid-marker" aria-hidden="true">{String(i+1).padStart(2,"0")}</div><div className="gm-solid-narrative"><p className="gm-mini-label">{info.date}</p><h5>{info.title}</h5><p>{info.story}</p>{photos.length>0&&<div className={"gm-solid-photos"+(photos.length===1?" single":"")}>{photos.map((photo,j)=><a href={photo.url} key={photo.file} target="_blank" rel="noopener noreferrer"><img src={photo.url} alt={info.title+" · "+(j+1)} loading="lazy" decoding="async"/></a>)}</div>}</div></section>;
    })}</div>
    <SocioambientalJourney />
  </article>;
}

function SocioambientalJourney() {
  const {lang}=useT();
  const es=lang==="es";
  const photos=[
    ["rja-grupo.webp","Encuentro en Ilo · fotografía grupal","Meeting in Ilo · group photograph","group"],
    ["rja-dinamica.webp","Dinámica de integración","Group activity","activity"],
    ["rja-acreditacion.webp","Acreditación como participante","Participant badge","badge"],
    ["rja-materiales.webp","Materiales de la jornada","Meeting materials","materials"]
  ].map(([file,sp,en,kind])=>({file,url:galleryUrl(file),label:es?sp:en,kind})).filter(p=>p.url);
  const selection=galleryUrl("rja-seleccion.webp");
  const videos=[
    ["rja-video-grupo.mp4","Recuerdo grupal","Group memory"],
    ["rja-video-agenda.mp4","Agenda Macrosur 2027","Macrosur 2027 agenda"]
  ].map(([file,sp,en])=>({file,url:galleryUrl(file),label:es?sp:en})).filter(p=>p.url);
  return <section id="encuentro-socioambiental" className="gm-rja">
    <header className="gm-rja-header"><InstitutionLogo file="rja-logo.webp" label="Red Juvenil Agua"/><div><p className="gm-mini-label">{es?"28 DE NOVIEMBRE DE 2026 · ILO, MOQUEGUA":"NOVEMBER 28, 2026 · ILO, MOQUEGUA"}</p><h4>{es?"Encuentro de Organizaciones Socioambientales":"Meeting of Socio-environmental Organizations"}</h4></div></header>
    <div className={"gm-rja-spread"+(photos.length?" has-collage":"")}>
      <div className="gm-rja-story"><p>{es?"El 28 de noviembre de 2026 participé en el Encuentro de Organizaciones Socioambientales en Ilo, como integrante de SOLID. La lista de ingresantes registró mi participación con la afiliación UNAM–SOLID.":"On November 28, 2026, I took part in the Meeting of Socio-environmental Organizations in Ilo as a SOLID member. The selection list recorded my participation under UNAM–SOLID."}</p><p>{es?"La jornada reunió a integrantes de organizaciones juveniles de distintas regiones y contó con espacios de integración y trabajo colectivo. Entre los momentos registrados se encuentra una actividad vinculada a la Agenda Macrosur 2027.":"The meeting brought together members of youth organizations from different regions, with activities for networking and collective work. Recorded moments include an activity related to the Macrosur 2027 agenda."}</p><p className="gm-rja-context">{es?"Red Juvenil Agua · CEOP Ilo · Con el apoyo de Entreculturas y la Diputación de Zaragoza, según los materiales del encuentro.":"Red Juvenil Agua · CEOP Ilo · With support from Entreculturas and the Provincial Council of Zaragoza, as stated in the event materials."}</p>{selection&&<a className="gm-rja-evidence" href={selection} target="_blank" rel="noopener noreferrer">{es?"Ver lista de ingresantes":"View selection list"} ↗</a>}</div>
      {photos.length>0&&<figure className="gm-rja-collage"><div className="gm-rja-mosaic">{photos.map(p=><a className={"gm-rja-photo "+p.kind} href={p.url} key={p.file} target="_blank" rel="noopener noreferrer"><img src={p.url} alt={p.label} loading="lazy" decoding="async"/><span>{p.label}</span></a>)}</div><figcaption>{es?"Registro fotográfico del encuentro.":"Photographic record of the meeting."}</figcaption></figure>}
    </div>
    {videos.length>0&&<details className="gm-tabues-more"><summary>{es?"Ver videos del encuentro":"Watch meeting videos"} ({videos.length}) <span aria-hidden="true">＋</span></summary><div className="gm-rja-videos">{videos.map(v=><figure key={v.file}><video src={v.url} controls playsInline preload="none" aria-label={v.label}/><figcaption>{v.label}</figcaption></figure>)}</div></details>}
  </section>;
}

function SinTabuesJourney() {
  const {lang}=useT();
  const es=lang==="es";
  const asset=(file:string)=>volunteerAssets["./voluntariado/moquegua-sin-tabues/"+file];
  const photos=[
    ["01-seleccion.webp","Selección final","Final selection"],
    ["02-formacion-grupo.webp","Formación de líderes","Leadership training"],
    ["03-formacion-lideres.webp","Resumen de la formación","Training overview"],
    ["04-feria-impacto.webp","De lo aprendido a la acción","From learning to action"],
    ["05-colegio.webp","Institución Educativa Fernando Belaúnde Terry","Fernando Belaúnde Terry school"],
    ["06-patio.webp","Espacio de la actividad educativa","Educational activity venue"],
    ["07-equipo-feria.webp","Registro del equipo de Sin Tabúes","Sin Tabúes team documentation"],
    ["08-stand-dilo-sin-paltas.webp","Materiales del stand Dilo sin paltas","Dilo sin paltas stand materials"]
  ].map(([file,spanish,english])=>({file,url:asset(file),label:es?spanish:english})).filter(p=>p.url);
  const featuredOrder=["04-feria-impacto.webp","02-formacion-grupo.webp","08-stand-dilo-sin-paltas.webp","01-seleccion.webp"];
  const featured=featuredOrder.flatMap(file=>photos.filter(p=>p.file===file));
  const additional=photos.filter(p=>!featuredOrder.includes(p.file));
  const certificate=asset("certificado-constancia.pdf");
  const logo=asset("logo.webp");
  return <article id="vol-moquegua-sin-tabues" className="gm-solid gm-sintabues">
    <header className="gm-solid-header">
      {logo&&<span className="gm-institution-logo"><img src={logo} alt="Sin Tabúes" loading="lazy"/></span>}
      <div><p className="gm-mini-label">{es?"EDUCACIÓN · LIDERAZGO JUVENIL":"EDUCATION · YOUTH LEADERSHIP"}</p><h3>Moquegua Sin Tabúes</h3><p>{es?"Aprender para transformar · Primera edición, 2026":"Learning to make a difference · First edition, 2026"}</p></div>
    </header>
    <div className="gm-solid-facts gm-tabues-facts">
      <div><strong>33 h</strong><p>{es?"Horas cronológicas de formación":"Clock hours of training"}</p></div>
      <div><strong>3 h</strong><p>{es?"Horas pedagógicas de feria":"Teaching hours in fairs"}</p></div>
      <div><strong>5</strong><p>{es?"Módulos formativos":"Training modules"}</p></div>
      <div><strong>14</strong><p>{es?"Líderes formados (programa)":"Leaders trained (program)"}</p></div>
    </div>
    <div className={"gm-tabues-spread"+(featured.length?" has-collage":"")}>
    <div className="gm-tabues-story">
      <p>{es?"Mi participación en Moquegua Sin Tabúes fue una experiencia que trascendió la formación académica. Durante este programa tuve la oportunidad de conocer a grandes personas, entre ellas Sara, Treyci y Aracely, con quienes compartí momentos de aprendizaje y nuevas experiencias.":"My participation in Moquegua Sin Tabúes was an experience that went beyond academic training. Through the program, I had the opportunity to meet wonderful people, including Sara, Treyci and Aracely, with whom I shared learning moments and new experiences."}</p>
      <p>{es?"Aprendí sobre derechos humanos, prevención de la violencia de género, comunicación y liderazgo juvenil. Lo aprendido adquirió un nuevo significado cuando tuvimos la oportunidad de compartir nuestros conocimientos con estudiantes de la Institución Educativa Fernando Belaúnde Terry. Durante la feria participé en el stand «Dilo sin paltas», donde compartimos materiales y recursos informativos con la comunidad estudiantil.":"I learned about human rights, gender-based violence prevention, communication and youth leadership. What we learned took on new meaning when we had the opportunity to share our knowledge with students at Fernando Belaúnde Terry school. During the fair, I participated in the Dilo sin paltas stand, where we shared informational materials and resources with the student community."}</p>
      <p>{es?"Al finalizar el programa, obtuve una constancia que acredita mi formación y participación. Sin embargo, más allá del documento, me llevo las amistades, los recuerdos y la satisfacción de haber contribuido a una iniciativa de impacto social.":"At the end of the program, I received a certificate documenting my training and participation. Beyond that document, I take with me friendships, memories and the satisfaction of contributing to an initiative with social impact."}</p>
    </div>
    <p className="gm-tabues-context">{es?"Formación: 27 de junio al 8 de agosto. Fase de ferias: 12–13 de agosto de 2026. Los materiales del programa informan un alcance colectivo de más de 300 escolares; no es un resultado individual.":"Training: June 27 to August 8. Fair phase: August 12–13, 2026. Program materials report a collective reach of more than 300 school students; this is not an individual outcome."}</p>
    {featured.length>0&&<section className="gm-tabues-collage" aria-label={es?"Momentos destacados":"Highlights"}><p className="gm-mini-label">{es?"MOMENTOS DESTACADOS":"HIGHLIGHTS"}</p><div className="gm-tabues-mosaic">{featured.map(p=><figure key={p.file} className={p.file==="04-feria-impacto.webp"?"gm-tabues-feature":""}><a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={p.label}><img src={p.url} alt={p.label} loading="lazy" decoding="async"/></a><figcaption>{p.label}</figcaption></figure>)}</div></section>}
    </div>
    {additional.length>0&&<details className="gm-tabues-more"><summary>{es?"Ver más fotografías":"View more photographs"} ({additional.length}) <span aria-hidden="true">＋</span></summary><div className="gm-tabues-gallery">{additional.map(p=><figure key={p.file}><a href={p.url} target="_blank" rel="noopener noreferrer"><img src={p.url} alt={p.label} loading="lazy" decoding="async"/></a><figcaption>{p.label}</figcaption></figure>)}</div></details>}
    <div className="gm-tabues-certificate"><span className="gm-participation-icon"><SocialIcon name="certificate"/></span><div><h4>{es?"Constancia de participación":"Certificate of participation"}</h4><p>{es?"Hablemos Sin Tabúes · Formación y fase de ferias":"Hablemos Sin Tabúes · Training and fairs"}</p></div>{certificate?<a className="gm-button gm-button-secondary" href={certificate} download="Constancia-Moquegua-Sin-Tabues.pdf">{es?"Descargar PDF":"Download PDF"} ↓</a>:<span className="gm-volunteer-pending">{es?"Documento pendiente de carga":"Document upload pending"}</span>}</div>
  </article>;
}

function FilmoqJourney() {
  const {lang}=useT();
  const es=lang==="es";
  const photos=[
    ["filmoq-reencuentro.webp","Reencuentro con Aracely","Reunion with Aracely","reunion"],
    ["filmoq-unam.webp","Stand de la UNAM","UNAM stand","unam"],
    ["filmoq-constancia.webp","Entrega de constancia","Certificate presentation","certificate"],
    ["filmoq-escenario.webp","Encuentro cultural de FILMOQ","FILMOQ cultural gathering","stage"],
    ["filmoq-taller.webp","Espacio de aprendizaje","Learning session","workshop"],
    ["filmoq-quipu.webp","Actividad cultural del quipu","Quipu cultural activity","quipu"],
    ["filmoq-retrato.webp","Una jornada en la feria","A day at the fair","portrait"],
    ["filmoq-feria.webp","Espacios de la feria","Fair spaces","fair"]
  ].map(([file,spanish,english,kind])=>({file,url:galleryUrl(file),label:es?spanish:english,kind})).filter(p=>p.url);
  const featured=photos.slice(0,6);
  const extra=photos.slice(6);
  const clip=galleryUrl("filmoq-video.mp4");
  return <article id="filmoq" className="gm-solid gm-filmoq">
    <header className="gm-solid-header">
      <InstitutionLogo file="filmoq-logo.webp" label="FILMOQ 2026"/>
      <div><p className="gm-mini-label">{es?"CULTURA · LITERATURA · COMUNIDAD":"CULTURE · LITERATURE · COMMUNITY"}</p><h3>FILMOQ 2026</h3><p>{es?"4.ª Feria Internacional del Libro de Moquegua · Octubre de 2026":"4th Moquegua International Book Fair · October 2026"}</p></div>
    </header>
    <div className={"gm-filmoq-spread"+(featured.length?" has-collage":"")}>
      <div className="gm-filmoq-story">
        <h4>{es?"Entre libros y reencuentros":"Among books and reunions"}</h4>
        <p>{es?"Mi participación en la cuarta Feria Internacional del Libro de Moquegua fue una oportunidad para acercarme a la literatura, la cultura y la identidad de nuestra región, descubriendo nuevas formas de aprendizaje más allá de las aulas universitarias.":"My participation in the fourth Moquegua International Book Fair was an opportunity to explore literature, culture and the identity of our region, discovering new ways of learning beyond the university classroom."}</p>
        <p>{es?"Entre libros, actividades culturales y conversaciones, tuve también la alegría de reencontrarme con Aracely, una de las amistades que me dejó mi participación en Moquegua Sin Tabúes.":"Among books, cultural activities and conversations, I also had the joy of meeting Aracely again, one of the friendships I made through Moquegua Sin Tabúes."}</p>
        
      </div>
      {featured.length>0 && <figure className="gm-filmoq-collage">
        <div className="gm-filmoq-mosaic" data-count={featured.length}>{featured.map(p=><a key={p.file} className={"gm-filmoq-photo "+p.kind} href={p.url} target="_blank" rel="noopener noreferrer" aria-label={p.label}><img src={p.url} alt={p.label} loading="lazy" decoding="async"/><span>{p.label}</span></a>)}</div>
        <figcaption>{es?"Fragmentos de una experiencia cultural · archivo personal y fotografías de la Municipalidad Provincial Mariscal Nieto.":"Fragments of a cultural experience · personal archive and photographs by the Provincial Municipality of Mariscal Nieto."}</figcaption>
      </figure>}
    </div>
    {(extra.length>0||clip) && <details className="gm-tabues-more"><summary>{es?"Más recuerdos de FILMOQ":"More FILMOQ memories"} <span aria-hidden="true">＋</span></summary><div className="gm-filmoq-extras">{extra.map(p=><figure key={p.file}><a href={p.url} target="_blank" rel="noopener noreferrer"><img src={p.url} alt={p.label} loading="lazy" decoding="async"/></a><figcaption>{p.label}</figcaption></figure>)}{clip&&<figure><video src={clip} controls playsInline preload="metadata" aria-label={es?"Video de FILMOQ":"FILMOQ video"}/><figcaption>{es?"Recuerdo en video":"Video memory"}</figcaption></figure>}</div></details>}
  </article>;
}

function JuegoJourney() {
  const {lang}=useT();
  const es=lang==="es";
  const photos=[
    ["juego-grupal.webp","Juegos de integración","Group games"],
    ["juego-twister.webp","Twister gigante","Giant Twister"],
    ["juego-circuito.webp","Circuito recreativo","Recreational circuit"],
    ["juego-dinamica.webp","Dinámicas de juego","Play activities"]
  ].map(([file,sp,en])=>({file,url:galleryUrl(file),label:es?sp:en})).filter(p=>p.url);
  return <article id="dia-del-juego" className="gm-solid gm-filmoq">
    <header className="gm-solid-header">
      <span className="gm-participation-icon"><SocialIcon name="users"/></span>
      <div><p className="gm-mini-label">{es?"VOLUNTARIADO · INFANCIA · COMUNIDAD":"VOLUNTEERING · CHILDHOOD · COMMUNITY"}</p><h3>{es?"Día Mundial del Juego – Moquegua Joven":"International Day of Play – Moquegua Joven"}</h3><p>{es?"Junio de 2026 · Chen Chen, Moquegua":"June 2026 · Chen Chen, Moquegua"}</p></div>
    </header>
    <div className={"gm-filmoq-spread"+(photos.length?" has-collage":"")}>
      <div className="gm-filmoq-story">
        <h4>{es?"Entre juegos y sonrisas":"Among games and smiles"}</h4>
        <p>{es?"En el marco de la celebración del Día Internacional del Juego, participé junto a Moquegua Joven en una jornada recreativa dirigida a los niños y niñas del centro poblado de Chen Chen.":"As part of the International Day of Play celebration, I joined Moquegua Joven in a recreational event for children in Chen Chen."}</p>
        <p>{es?"Entre dinámicas grupales, juegos y actividades de integración, compartimos una jornada dedicada a promover el derecho al juego como parte fundamental del desarrollo infantil.":"Through group activities, games and opportunities to connect, we shared a day dedicated to promoting the right to play as a fundamental part of childhood development."}</p>
        <p>{es?"Fue una experiencia que me permitió desenvolverme en nuevos espacios sociales, fortalecer mis habilidades comunicativas y descubrir otras formas de contribuir a mi comunidad desde el voluntariado juvenil.":"This experience allowed me to engage in new social settings, strengthen my communication skills and discover other ways to contribute to my community through youth volunteering."}</p>
      </div>
      {photos.length>0&&<figure className="gm-filmoq-collage"><div className="gm-filmoq-mosaic" data-count={photos.length}>{photos.map((p,i)=><a key={p.file} className="gm-filmoq-photo" style={photos.length===4&&i===0?{gridColumn:"1 / -1"}:photos.length===4&&i===3?{gridColumn:"1 / -1"}:undefined} href={p.url} target="_blank" rel="noopener noreferrer" aria-label={p.label}><img src={p.url} alt={p.label} loading="lazy" decoding="async"/><span>{p.label}</span></a>)}</div><figcaption>{es?"Jornada de recreación y aprendizaje en Chen Chen · archivo fotográfico.":"A day of recreation and learning in Chen Chen · photographic record."}</figcaption></figure>}
    </div>
  </article>;
}

function PrevencionJourney() {
  const {lang}=useT();
  const es=lang==="es";
  const photos=[
    ["prevencion-grupo.webp","Recuerdo con compañeros","With fellow students","portrait"],
    ["prevencion-feria.webp","Stands y participación universitaria","Stands and university participation","fair"],
    ["prevencion-mensajes.webp","Materiales de sensibilización: Tu vida importa","Awareness materials: Your life matters","messages"],
    ["prevencion-actividades.webp","Actividades y mensajes de apoyo","Activities and messages of support","activities"],
    ["prevencion-globos.webp","Decoración de la jornada","Event decorations","extra"],
    ["prevencion-preparacion.webp","Preparación del espacio","Venue preparation","extra"]
  ].map(([file,sp,en,kind])=>({file,url:galleryUrl(file),label:es?sp:en,kind})).filter(p=>p.url);
  const featured=photos.filter(p=>p.kind!=="extra");
  const extras=photos.filter(p=>p.kind==="extra");
  const videos=[1,2,3].map(i=>({i,url:galleryUrl("prevencion-video-"+i+".mp4")})).filter(v=>v.url);
  const documents=import.meta.glob("./media/prevencion-resolucion.pdf",{eager:true,query:"?url",import:"default"}) as Record<string,string>;
  const resolution=documents["./media/prevencion-resolucion.pdf"];
  return <article id="prevencion-suicidio" className="gm-solid gm-prevencion">
    <header className="gm-solid-header"><InstitutionLogo file="unam-logo.webp" label="UNAM"/><div><p className="gm-mini-label">{es?"SALUD MENTAL · COMPROMISO UNIVERSITARIO":"MENTAL HEALTH · UNIVERSITY ENGAGEMENT"}</p><h3>{es?"Festival de Prevención del Suicidio":"Suicide Prevention Festival"}</h3><p>{es?"10 de septiembre de 2026 · Campus universitario UNAM":"September 10, 2026 · UNAM campus"}</p></div></header>
    <div className="gm-solid-facts"><div><p className="gm-mini-label">{es?"MI PARTICIPACIÓN":"MY ROLE"}</p><strong>{es?"Colaborador · Apoyo logístico":"Collaborator · Logistical support"}</strong></div><div><p className="gm-mini-label">{es?"RECONOCIMIENTO":"RECOGNITION"}</p><strong>{es?"Reconocimiento y felicitación institucional":"Institutional recognition and commendation"}</strong></div></div>
    <div className={"gm-rja-spread"+(featured.length?" has-collage":"")}>
      <div className="gm-rja-story">
        <p>{es?"El 10 de septiembre de 2026 participé como colaborador de apoyo logístico en el Festival de Prevención del Suicidio, organizado por la Facultad de Ciencias de la Salud de la Universidad Nacional de Moquegua, en coordinación con la DIRESA Moquegua.":"On September 10, 2026, I contributed logistical support to the Suicide Prevention Festival, organized by the Faculty of Health Sciences of Universidad Nacional de Moquegua in coordination with DIRESA Moquegua."}</p>
        <p>{es?"La jornada, desarrollada en el hangar del campus universitario, promovió el cuidado de la salud mental, el fortalecimiento de las redes de apoyo y la búsqueda oportuna de ayuda. Reunió a estudiantes, autoridades y profesionales de psicología en actividades lúdicas, artísticas y espacios de reflexión.":"Held in the university campus hangar, the event promoted mental health care, stronger support networks and timely help-seeking. It brought together students, university authorities and psychology professionals for recreational, artistic and reflective activities."}</p>
        <div className="gm-prevencion-recognition"><p className="gm-mini-label">{es?"RECONOCIMIENTO INSTITUCIONAL":"INSTITUTIONAL RECOGNITION"}</p><strong>{es?"Resolución de Vicerrectorado Académico N.º 151-2026-R-VRA":"Academic Vice-Rectorate Resolution No. 151-2026-R-VRA"}</strong><p>{es?"7 de octubre de 2026 · Artículo 1, sección Colaboradores, página 2: estudiantes de apoyo logístico.":"October 7, 2026 · Article 1, Collaborators section, page 2: student logistical support."}</p>{resolution&&<a className="gm-rja-evidence" href={resolution} target="_blank" rel="noopener noreferrer">{es?"Consultar resolución completa (PDF)":"View full resolution (PDF)"} ↗</a>}</div>
      </div>
      {featured.length>0&&<figure className="gm-rja-collage"><div className="gm-prevencion-mosaic">{featured.map(p=><a key={p.file} className={"gm-rja-photo "+p.kind} href={p.url} target="_blank" rel="noopener noreferrer"><img src={p.url} alt={p.label} loading="lazy" decoding="async"/><span>{p.label}</span></a>)}</div><figcaption>{es?"Registro fotográfico de la jornada · 10 de septiembre de 2026.":"Photographic record · September 10, 2026."}</figcaption></figure>}
    </div>
    {(extras.length>0||videos.length>0)&&<details className="gm-tabues-more"><summary>{es?"Más fotografías y videos":"More photos and videos"} <span aria-hidden="true">＋</span></summary>{extras.length>0&&<div className="gm-prevencion-extras">{extras.map(p=><a key={p.file} className="gm-rja-photo" href={p.url} target="_blank" rel="noopener noreferrer"><img src={p.url} alt={p.label} loading="lazy"/><span>{p.label}</span></a>)}</div>}{videos.length>0&&<div className="gm-rja-videos">{videos.map(v=><figure key={v.i}><video src={v.url} controls playsInline preload="none" aria-label={(es?"Registro audiovisual ":"Video record ")+v.i}/><figcaption>{es?"Registro audiovisual":"Video record"} {v.i}</figcaption></figure>)}</div>}</details>}
  </article>;
}

function Voluntariado() {
  const {lang} = useT();
  const es = lang === "es";
  return <section id="voluntariado" tabIndex={-1} className="gm-volunteer"><div className="mx-auto max-w-6xl px-5 py-20">
    <SectionHead num="03D" kicker={es?"COMPROMISO SOCIAL":"SOCIAL ENGAGEMENT"} title={es?"Voluntariado y experiencias":"Volunteering and experiences"}/>
    <p className="gm-volunteer-intro">{es?"Un registro de mi participación en iniciativas comunitarias, educativas y de salud. Aquí reuniré mis experiencias, fotografías y documentos de cada actividad.":"A record of my involvement in community, educational and health initiatives. This is where I will collect my experiences, photographs and documents from each activity."}</p>
    <SolidJourney />
    <SinTabuesJourney />
    <FilmoqJourney />
    <JuegoJourney />
    <PrevencionJourney />
    <div className="gm-volunteer-grid">
      {volunteerEvents.filter(event=>event.id!=="moquegua-sin-tabues").map(event => {
        const info=event[lang];
        const files=Object.entries(volunteerAssets).filter(([path])=>path.startsWith("./voluntariado/"+event.id+"/")).sort(([x],[y])=>x.localeCompare(y));
        const photos=files.filter(([path])=>!path.toLowerCase().endsWith(".pdf")&&!path.split("/").pop()?.startsWith("certificado"));
        const certificates=files.filter(([path])=>path.toLowerCase().endsWith(".pdf")||path.split("/").pop()?.startsWith("certificado"));
        return <article className="gm-volunteer-card" key={event.id} id={"vol-"+event.id}>
          {photos[0] && <img className="gm-volunteer-cover" src={photos[0][1]} alt={info.title} loading="lazy" decoding="async"/>}
          <div className="gm-volunteer-content">
            <div className="gm-volunteer-category"><span className="gm-participation-icon"><SocialIcon name={event.id==="actor-social-minsa"?"health":event.id==="kuraq-nanayki"?"education":"users"}/></span><p className="gm-mini-label">{info.category}</p></div>
            {event.id==="actor-social-minsa"&&<InstitutionLogo file="uni-logo.webp" label="Universidad Nacional de Ingeniería"/>}
            <h3>{info.title}</h3><p className="gm-volunteer-org">{info.organization}</p>
            <p>{info.summary}</p>
            {event.id==="actor-social-minsa"&&<div className="gm-prevencion-recognition mt-4"><p className="gm-mini-label">{es?"ACADEMIA DE LÍDERES 2026 · EDICIÓN SESQUICENTENARIO":"LEADERSHIP ACADEMY 2026 · SESQUICENTENNIAL EDITION"}</p><strong>{es?"Líder activo de la UNAM":"Active leader from UNAM"}</strong><p>{es?"El Oficio Múltiple N.º 006-AFTC-RECT/UNI-2026, de fecha 19 de octubre de 2026, solicita una reunión y coordinación con la UNAM para la campaña nacional. Figuro en el anexo de líderes activos (página 3).":"Multiple Letter No. 006-AFTC-RECT/UNI-2026, dated October 19, 2026, requests a meeting and coordination with UNAM for the national campaign. I am listed in the active leaders annex (page 3)."}</p>{Object.entries(import.meta.glob("./media/uni-oficio-copia-publica.pdf",{eager:true,query:"?url",import:"default"})).map(([path,url])=><a key={path} href={String(url)} className="gm-rja-evidence" target="_blank" rel="noopener noreferrer">{es?"Consultar oficio (copia pública con datos ocultos)":"View letter (public copy with personal details redacted)"} ↗</a>)}</div>}
            {event.upcoming ? <div className="gm-volunteer-upcoming"><span className="gm-status-dot" aria-hidden="true"/><div><strong>{es?"Próximamente":"Coming soon"}</strong><p>{es?"Actividad prevista · fecha y detalles por confirmar.":"Planned activity · date and details to be confirmed."}</p></div></div> : <>
            <div className="gm-volunteer-meta"><span><SocialIcon name="camera"/>{photos.length} {es?"fotos":"photos"}</span><span><SocialIcon name="certificate"/>{certificates.length} {es?"certificados":"certificates"}</span></div>
            <details className="gm-volunteer-details">
              <summary>{es?"Ver experiencia y evidencias":"View experience and records"} <span aria-hidden="true">＋</span></summary>
              <div className="gm-volunteer-detail-body">
                <h4><SocialIcon name="book"/>{es?"Mi experiencia":"My experience"}</h4>
                {info.story ? <p className="gm-volunteer-story">{info.story}</p> : <p className="gm-volunteer-pending">{es?"Relato personal pendiente de incorporar.":"Personal account to be added."}</p>}
                <h4><SocialIcon name="camera"/>{es?"Galería fotográfica":"Photo gallery"}</h4>
                {photos.length ? <div className="gm-volunteer-photos">{photos.map(([path,url],i)=><a key={path} href={url} target="_blank" rel="noopener noreferrer"><img src={url} alt={info.title+" · "+(i+1)} loading="lazy" decoding="async"/></a>)}</div> : <p className="gm-volunteer-pending">{es?"Aún no hay fotografías publicadas.":"No photos published yet."}</p>}
                <h4><SocialIcon name="certificate"/>{es?"Certificados y constancias":"Certificates and records"}</h4>
                {certificates.length ? <div className="gm-volunteer-certificates">{certificates.map(([path,url],i)=><a className="gm-button gm-button-secondary" key={path} href={url} download={path.split("/").pop()}>{es?"Descargar documento":"Download document"} {i+1} ↓</a>)}</div> : <p className="gm-volunteer-pending">{es?"No hay certificados publicados por el momento.":"No certificates published at this time."}</p>}
              </div>
            </details>
            </>}
          </div>
        </article>;
      })}
    </div>
    <a href="#trayectoria" className="gm-volunteer-back">← {es?"Volver a mi trayectoria":"Back to my journey"}</a>
  </div></section>;
}

function Publicaciones() {
  const { t } = useT();
  const publicaciones = t.publicaciones;
  return (
    <section id="publicaciones" className="border-y border-border bg-muted/50">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <SectionHead num="04" {...t.secciones.publicaciones} />
        <div className="grid gap-12 md:grid-cols-[10rem_1fr]">
          <div />
          <div className="max-w-2xl rounded-lg border border-dashed border-foreground/30 bg-card p-8">
            <p className="font-serif text-2xl font-semibold">{publicaciones.estado}</p>
            <ul className="mt-5 space-y-2 text-muted-foreground">
              {publicaciones.notas.map((n) => (
                <li key={n} className="flex gap-3">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-honey" aria-hidden="true" />
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Literatura() {
  const {lang}=useT();
  const es=lang==="es";
  return <section id="literatura" className="gm-literature"><div className="mx-auto max-w-6xl px-5 py-20">
    <SectionHead num="04A" kicker={es?"ESCRITURA · MEMORIA":"WRITING · MEMORY"} title={es?"Producción literaria":"Literary work"}/>
    <p className="gm-lit-intro">{es?"Además de la ciencia, encuentro en la escritura otra manera de observar el mundo y conservar aquello que el tiempo transforma.":"Beyond science, I find in writing another way to observe the world and preserve what time transforms."}</p>
    <article className="gm-lit-card">
      <div className="gm-lit-cover-wrap">
        {galleryUrl("herbario-portada.webp")?<><img className="gm-lit-real-cover" src={galleryUrl("herbario-portada.webp")} alt="Herbario de raíces ajenas — Juan de Dios Ticona Coaguila" loading="lazy" decoding="async"/><p className="gm-lit-caption">{es?"Portada del manuscrito":"Manuscript cover"}</p></>:<><div className="gm-lit-cover" aria-label={es?"Composición tipográfica provisional de Herbario de raíces ajenas":"Provisional typographic composition for Herbario de raíces ajenas"}>
          <p className="gm-lit-cover-kicker">{es?"UNA NOVELA EN CONSTRUCCIÓN":"A NOVEL IN PROGRESS"}</p>
          <svg className="gm-lit-botanical" viewBox="0 0 220 210" fill="none" stroke="currentColor" strokeWidth="1.05" strokeLinecap="round" aria-hidden="true"><path d="M110 175C106 148 119 112 109 83S94 40 110 13M109 88C80 75 59 52 57 30c30 6 53 23 52 58ZM111 112c23-31 48-43 76-40-9 27-32 43-76 40ZM109 146c-28-29-54-36-77-31 11 22 40 34 77 31ZM110 53c18-12 28-29 25-45-20 9-27 25-25 45ZM110 175c-10 11-22 20-41 27m41-27c5 13 13 23 25 30m-25-30c-2 13-3 23 1 32m-6-22-9 9m20-5 19 4M58 30l51 58m78-16-76 40M32 115l77 31"/></svg>
          <h3>Herbario de<br/>raíces ajenas</h3>
          <span className="gm-lit-cover-rule"/>
          <p>{nombre}</p>
        </div>
        <p className="gm-lit-caption">{es?"Composición provisional · no es la portada definitiva":"Provisional composition · not the final cover"}</p></>}
      </div>
      <div className="gm-lit-content">
        <span className="gm-lit-status"><span aria-hidden="true"/> {es?"Manuscrito en desarrollo":"Manuscript in progress"}</span>
        <h3>Herbario de raíces ajenas</h3>
        <p className="gm-lit-subtitle">{es?"Novela de formación · Ficción contemporánea":"Coming-of-age novel · Contemporary fiction"}</p>
        <h4>{es?"Sinopsis":"Synopsis"}</h4>
        <p>{es?"Alexander, un joven de origen rural que está a punto de cumplir diecisiete años, deja su pueblo. Entre la nostalgia por su hogar, la incertidumbre de una ciudad desconocida y los pequeños encuentros que transforman su vida universitaria, comienza a descubrir un lugar al que pertenecer. Su encuentro con Leonardo y el equipo de un laboratorio abre una nueva etapa en su camino, donde la curiosidad científica se entrelaza con la búsqueda de identidad y pertenencia. A lo largo de un año, Alexander aprende que crecer también implica convivir con aquello que cambia y aquello que permanece.":"Alexander, a young man from a rural community about to turn seventeen, leaves his hometown. Amid homesickness, the uncertainty of an unfamiliar city and the small encounters that transform his university life, he begins to discover a place where he belongs. Meeting Leonardo and a laboratory team opens a new chapter in his journey, where scientific curiosity intertwines with the search for identity and belonging. Over the course of a year, Alexander learns that growing up also means living with what changes and what remains."}</p>
        <div className="gm-lit-themes">{(es?["Identidad","Nostalgia","Vida universitaria","Vocación científica","Pertenencia"]:["Identity","Nostalgia","University life","Scientific vocation","Belonging"]).map(theme=><span key={theme}>{theme}</span>)}</div>
        {Object.entries(import.meta.glob("./media/herbario-muestra.pdf",{eager:true,query:"?url",import:"default"})).map(([path,url])=><div className="gm-lit-reading" key={path}><span className="gm-mini-label">{es?"ADELANTO LITERARIO":"LITERARY PREVIEW"}</span><strong>{es?"Muestra de lectura":"Reading sample"}</strong><p>{es?"Dedicatoria, presentación, prólogo e inicio del primer capítulo. 12 páginas · PDF en español.":"Dedication, introduction, prologue and opening of the first chapter. 12 pages · PDF in Spanish."}</p><a className="gm-button gm-button-primary" href={String(url)} target="_blank" rel="noopener noreferrer">{es?"Leer muestra":"Read sample"} <span aria-hidden="true">↗</span></a></div>)}
        <p className="gm-lit-note">{es?"Obra inédita, actualmente en escritura. Título de trabajo y sinopsis sujetos a revisión.":"Unpublished work, currently being written. Working title and synopsis subject to revision."}</p>
      </div>
    </article>
  </div></section>;
}

function Contacto() {
  const { t } = useT();
  const c = t.contacto;
  const items = [
    { label: c.email, value: enlaces.email, href: `mailto:${enlaces.email}`, external: false, Icon: MailIcon },
    { label: c.linkedin, value: "juan-de-dios-ticona-coaguila", href: enlaces.linkedin, external: true, Icon: LinkedInIcon },
    { label: c.cti, value: c.ctiAction, href: enlaces.ctiVitae, external: true, Icon: DocIcon },
    { label: c.orcid, value: enlaces.orcidId, href: enlaces.orcid, external: true, Icon: OrcidIcon },
  ];
  return (
    <section id="contacto" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <div className="mb-10 grid gap-3 border-t border-primary-foreground/60 pt-5 md:grid-cols-[10rem_1fr]">
          <p className="font-mono text-xs uppercase tracking-[0.2em] opacity-80">06 · {t.secciones.contacto.kicker}</p>
          <h2 className="text-3xl font-semibold md:text-4xl">{t.secciones.contacto.title}</h2>
        </div>
        <div className="grid gap-12 md:grid-cols-[10rem_1fr]">
          <div />
          <div>
            <p className="mb-6 max-w-xl opacity-90">{t.ui.contactIntro}</p>
            <ul className="grid gap-px overflow-hidden rounded-md border border-primary-foreground/20 bg-primary-foreground/20 sm:grid-cols-2">
              {items.map(({ label, value, href, external, Icon }) => (
                <li key={label} className="bg-primary">
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 p-5 transition-colors hover:bg-primary-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-accent"
                  >
                    <Icon className="size-6 shrink-0 text-accent" />
                    <span className="min-w-0">
                      <span className="block text-xs uppercase tracking-wider opacity-80">{label}</span>
                      <span className="block break-all font-medium underline-offset-4 group-hover:underline">{value}</span>
                      {external && <span className="sr-only"> {t.ui.newTab}</span>}
                    </span>
                    {external && <span aria-hidden="true" className="ml-auto shrink-0 opacity-70">↗</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Iconos ---------- */

type IconProps = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

function MoleculeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      <circle cx="24" cy="12" r="5" /><circle cx="10" cy="34" r="5" /><circle cx="38" cy="34" r="5" />
      <path d="M21.5 16.5 12.5 29.5M26.5 16.5l9 13M15 34h18" />
    </svg>
  );
}
function MicrobeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} {...base}>
      <ellipse cx="16" cy="16" rx="10" ry="7" transform="rotate(-30 16 16)" />
      <circle cx="13" cy="15" r="1.5" /><circle cx="18" cy="18" r="1" />
      <path d="M25 8l3-3M7 24l-3 3M24 22l3 2M8 10 5 8" />
    </svg>
  );
}
function FlaskIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} {...base}>
      <path d="M12 4h8M13 4v8L6 26a2 2 0 0 0 2 3h16a2 2 0 0 0 2-3l-7-14V4" />
      <path d="M9 21h14" /><circle cx="14" cy="24" r="1" /><circle cx="19" cy="25" r="1.2" />
    </svg>
  );
}
function ReactorIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} {...base}>
      <rect x="8" y="7" width="16" height="21" rx="3" /><path d="M16 3v14M12 17h8M8 13h16" /><path d="M24 20h4M4 22h4" />
    </svg>
  );
}
function LeafIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} {...base}>
      <path d="M6 26C6 12 14 6 27 5c0 13-6 21-19 21" /><path d="M6 26 18 14" />
    </svg>
  );
}
function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" {...base}>
      <circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}
function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" {...base}>
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}
function MailIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" />
    </svg>
  );
}
function LinkedInIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
    </svg>
  );
}
function DocIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" />
    </svg>
  );
}
function OrcidIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <circle cx="12" cy="12" r="9" /><path d="M9 10v7M9 7v.01M12.5 17v-7h2a3.5 3.5 0 0 1 0 7z" />
    </svg>
  );
}