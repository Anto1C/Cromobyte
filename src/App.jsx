import { useState, useEffect, useRef, useCallback } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Check, ArrowRight, ChevronDown, ChevronUp, Menu, X, Shield, Zap, TrendingUp, Users, Globe, Smartphone, Search, BarChart3, QrCode, MessageCircle, Clock, Star, Phone, Mail, MapPin } from "lucide-react";

// ─── DATA ───────────────────────────────────────────────────────────────────

const GROWTH_DATA = [
  { month: "Mag '25", clienti: 0 },
  { month: "Giu", clienti: 1 },
  { month: "Lug", clienti: 2 },
  { month: "Ago", clienti: 3 },
  { month: "Set", clienti: 4 },
  { month: "Ott", clienti: 5 },
  { month: "Nov", clienti: 7 },
  { month: "Dic", clienti: 9 },
  { month: "Gen '26", clienti: 10 },
  { month: "Feb", clienti: 11 },
  { month: "Mar", clienti: 13 },
  { month: "Apr", clienti: 14 },
];

const SERVICES = [
  { icon: Globe, title: "Sito Web Vetrina", desc: "Siti professionali che convertono visitatori in clienti, ottimizzati per mobile e velocità." },
  { icon: Search, title: "SEO & Google My Business", desc: "Ti facciamo trovare su Google. Ottimizzazione locale per portare clienti dalla ricerca al tuo negozio." },
  { icon: QrCode, title: "Menù Digitale & QR", desc: "Menù aggiornabile in tempo reale dal telefono. Basta ristampe ogni volta che cambi un prezzo." },
  { icon: MessageCircle, title: "Prenotazioni Online", desc: "I tuoi clienti prenotano alle 2 di notte dal divano. Zero telefonate perse durante il servizio." },
  { icon: BarChart3, title: "Dashboard & Report", desc: "Saprai esattamente quanti clienti ti porta il sito ogni mese, con report chiari e leggibili." },
  { icon: Smartphone, title: "WhatsApp Business", desc: "Un tap e il cliente ti scrive su WhatsApp con messaggio precompilato. Zero attrito, massima conversione." },
];

const PLANS = [
  {
    name: "Starter",
    price: "590",
    period: "una tantum",
    desc: "Perfetto per chi parte da zero",
    features: [
      "Sito 3-5 pagine responsive",
      "Design moderno e personalizzato",
      "Form di contatto funzionante",
      "Ottimizzazione SEO base",
      "Velocità PageSpeed 90+",
      "Certificato SSL (HTTPS)",
      "Privacy Policy GDPR completa",
      "Consegna in 7 giorni lavorativi",
    ],
    cta: "Inizia Ora",
    popular: false,
  },
  {
    name: "Business",
    price: "1.190",
    period: "una tantum",
    desc: "Il più scelto dai nostri clienti",
    features: [
      "Tutto dello Starter, più:",
      "Sito 5-8 pagine",
      "CMS per modifiche autonome",
      "Blog / Sezione News",
      "Google My Business ottimizzato",
      "Integrazione WhatsApp Business",
      "Google Analytics configurato",
      "2 round di revisioni incluse",
    ],
    cta: "Scegli Business",
    popular: true,
  },
  {
    name: "Premium",
    price: "2.490",
    period: "una tantum",
    desc: "Per chi vuole il massimo",
    features: [
      "Tutto del Business, più:",
      "Prenotazioni online integrate",
      "Menù digitale con QR Code",
      "Sito multilingua (IT + EN)",
      "Dashboard analytics semplificata",
      "Report mensile personalizzato",
      "Supporto prioritario 48h",
      "3 round di revisioni incluse",
    ],
    cta: "Vai Premium",
    popular: false,
  },
];

const MAINTENANCE = [
  { name: "Base", price: "29", features: ["Hosting & dominio", "Backup settimanali", "Aggiornamenti sicurezza", "Supporto email"] },
  { name: "Pro", price: "79", features: ["Tutto del Base", "Modifiche mensili illimitate", "Report analytics mensile", "Supporto WhatsApp prioritario"] },
  { name: "Crescita", price: "149", features: ["Tutto del Pro", "SEO continuativo", "Gestione Google My Business", "Strategia digitale mensile"] },
];

const PROCESS = [
  { step: "01", title: "Briefing", desc: "Ci racconti la tua attività in 30 minuti. Noi capiamo cosa ti serve davvero.", time: "Giorno 1" },
  { step: "02", title: "Design & Sviluppo", desc: "Creiamo il tuo sito con tecnologie all'avanguardia. Veloce, bello, che converte.", time: "Giorni 2-5" },
  { step: "03", title: "Revisione", desc: "Ti mostriamo il risultato. Aggiustiamo ogni dettaglio fino a quando non è perfetto.", time: "Giorni 5-6" },
  { step: "04", title: "Lancio", desc: "Mettiamo online il sito, configuriamo analytics e Google. Sei operativo.", time: "Giorno 7" },
];

const FAQS = [
  { q: "Quanto tempo serve per avere il sito pronto?", a: "In media 7 giorni lavorativi per un sito Starter, 10-12 per Business e 15 per Premium. Lavoriamo velocemente perché usiamo tecnologie all'avanguardia e processi ottimizzati." },
  { q: "Posso modificare il sito da solo dopo la consegna?", a: "Assolutamente sì. Con i pacchetti Business e Premium avrai un pannello semplicissimo (o anche un semplice foglio Google condiviso) dove puoi cambiare testi, prezzi, foto e menù senza alcuna competenza tecnica." },
  { q: "Cosa succede se non ho foto professionali?", a: "Ti guidiamo su come scattare foto efficaci con il telefono. Inoltre ottimizziamo ogni immagine per il web. Se necessario, possiamo utilizzare foto stock professionali incluse nel prezzo." },
  { q: "Il sito sarà visibile su Google?", a: "Ogni sito è ottimizzato per i motori di ricerca (SEO). Con i pacchetti Business e Premium configuriamo anche il tuo profilo Google My Business, fondamentale per farsi trovare nelle ricerche locali." },
  { q: "Devo pagare tutto subito?", a: "No. Chiediamo il 50% alla firma del contratto e il restante 50% alla consegna del sito approvato. Nessuna sorpresa." },
  { q: "Cosa include la manutenzione mensile?", a: "Hosting, backup, aggiornamenti di sicurezza e supporto. Con i piani Pro e Crescita hai anche modifiche illimitate e report mensili. Puoi disdire in qualsiasi momento." },
];

const STATS = [
  { value: "14", label: "Clienti attivi", suffix: "" },
  { value: "98", label: "Soddisfazione", suffix: "%" },
  { value: "7", label: "Giorni medi consegna", suffix: "gg" },
  { value: "95", label: "PageSpeed medio", suffix: "+" },
];

// ─── COOKIE CONSENT ─────────────────────────────────────────────────────────

const COOKIE_NAME = "cromobyte_consent";

function getCookie(name) {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  if (match) try { return JSON.parse(decodeURIComponent(match[2])); } catch { return null; }
  return null;
}

function setCookieVal(name, value, days) {
  const d = new Date();
  d.setTime(d.getTime() + days * 86400000);
  document.cookie = `${name}=${encodeURIComponent(JSON.stringify(value))};expires=${d.toUTCString()};path=/;SameSite=Lax`;
}

// ─── HOOKS ──────────────────────────────────────────────────────────────────

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function useCounter(end, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, start]);
  return count;
}

// ─── COMPONENTS ─────────────────────────────────────────────────────────────

function CookieBanner({ onClose }) {
  const [showDetails, setShowDetails] = useState(false);
  const [prefs, setPrefs] = useState({ necessary: true, analytics: false, marketing: false });

  const save = (consent) => { setCookieVal(COOKIE_NAME, consent, 180); onClose(); };

  return (
    <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 10000, padding: "16px", animation: "slideUp .4s ease" }}>
      <div style={{ maxWidth: 560, margin: "0 auto", background: "#111118", border: "1px solid rgba(0,240,255,.15)", borderRadius: 16, padding: "24px 28px", boxShadow: "0 -8px 40px rgba(0,0,0,.5)" }}>
        <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: "#e8e8f0", margin: "0 0 6px" }}>Questo sito utilizza i cookie</p>
        <p style={{ fontSize: 13, color: "#888", lineHeight: 1.5, margin: "0 0 16px" }}>
          Utilizziamo cookie per migliorare la tua esperienza. Puoi scegliere quali accettare.{" "}
          <a href="#privacy" onClick={(e) => { e.preventDefault(); document.getElementById("privacy")?.scrollIntoView({ behavior: "smooth" }); }} style={{ color: "#00f0ff", textDecoration: "underline" }}>Privacy Policy</a>
        </p>
        {showDetails && (
          <div style={{ borderTop: "1px solid rgba(255,255,255,.08)", paddingTop: 12, marginBottom: 14 }}>
            {[
              { key: "necessary", label: "Necessari", desc: "Essenziali per il funzionamento del sito.", locked: true },
              { key: "analytics", label: "Analitici", desc: "Statistiche anonime di utilizzo.", locked: false },
              { key: "marketing", label: "Marketing", desc: "Annunci e contenuti pertinenti.", locked: false },
            ].map((c) => (
              <label key={c.key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", cursor: c.locked ? "default" : "pointer" }}>
                <div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#ccc" }}>{c.label}</span>
                  <p style={{ fontSize: 11, color: "#666", margin: "2px 0 0" }}>{c.desc}</p>
                </div>
                <input type="checkbox" checked={prefs[c.key]} disabled={c.locked} onChange={() => !c.locked && setPrefs((p) => ({ ...p, [c.key]: !p[c.key] }))} style={{ width: 18, height: 18, accentColor: "#00f0ff" }} />
              </label>
            ))}
          </div>
        )}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button onClick={() => save({ necessary: true, analytics: false, marketing: false })} style={{ flex: 1, padding: "11px 16px", borderRadius: 10, border: "2px solid #e8e8f0", background: "transparent", color: "#e8e8f0", fontWeight: 700, fontSize: 13, cursor: "pointer", minWidth: 100 }}>Rifiuta tutti</button>
          <button onClick={() => { if (showDetails) { save({ ...prefs, necessary: true }); } else { setShowDetails(true); } }} style={{ flex: 1, padding: "11px 16px", borderRadius: 10, border: "1px solid rgba(255,255,255,.12)", background: "rgba(255,255,255,.04)", color: "#aaa", fontWeight: 500, fontSize: 13, cursor: "pointer", minWidth: 100 }}>
            {showDetails ? "Salva scelte" : "Personalizza"}
          </button>
          <button onClick={() => save({ necessary: true, analytics: true, marketing: true })} style={{ flex: 1, padding: "11px 16px", borderRadius: 10, border: "none", background: "#e8e8f0", color: "#0a0a0f", fontWeight: 700, fontSize: 13, cursor: "pointer", minWidth: 100 }}>Accetta tutti</button>
        </div>
      </div>
    </div>
  );
}

function Navbar({ activeSection }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const links = [
    { href: "#chi-siamo", label: "Chi Siamo" },
    { href: "#servizi", label: "Servizi" },
    { href: "#prezzi", label: "Prezzi" },
    { href: "#processo", label: "Processo" },
    { href: "#faq", label: "FAQ" },
    { href: "#contatti", label: "Contatti" },
  ];
  const nav = (href) => { document.querySelector(href)?.scrollIntoView({ behavior: "smooth" }); setOpen(false); };
  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 9000, padding: "0 24px", transition: "all .3s", background: scrolled ? "rgba(10,10,15,.92)" : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? "1px solid rgba(255,255,255,.05)" : "none" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, color: "#e8e8f0", letterSpacing: -1 }}>
          <span style={{ color: "#00f0ff" }}>cromo</span>byte
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          <div className="nav-links" style={{ display: "flex", gap: 28 }}>
            {links.map((l) => (
              <a key={l.href} onClick={(e) => { e.preventDefault(); nav(l.href); }} href={l.href} style={{ fontSize: 13, fontWeight: 500, color: activeSection === l.href.slice(1) ? "#00f0ff" : "#999", textDecoration: "none", cursor: "pointer", transition: "color .2s", letterSpacing: 0.3 }}>{l.label}</a>
            ))}
          </div>
          <button onClick={() => nav("#contatti")} className="nav-cta" style={{ padding: "10px 22px", borderRadius: 10, border: "none", background: "#00f0ff", color: "#0a0a0f", fontWeight: 700, fontSize: 13, cursor: "pointer", letterSpacing: 0.3 }}>Richiedi Preventivo</button>
          <button onClick={() => setOpen(!open)} className="mobile-menu" style={{ display: "none", background: "none", border: "none", color: "#e8e8f0", cursor: "pointer" }}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {open && (
        <div style={{ background: "rgba(10,10,15,.98)", padding: "16px 0 24px", borderTop: "1px solid rgba(255,255,255,.05)" }}>
          {links.map((l) => (
            <a key={l.href} onClick={(e) => { e.preventDefault(); nav(l.href); }} href={l.href} style={{ display: "block", padding: "12px 24px", fontSize: 15, color: "#ccc", textDecoration: "none" }}>{l.label}</a>
          ))}
        </div>
      )}
    </nav>
  );
}

function AnimatedStat({ value, suffix, label, inView }) {
  const num = parseInt(value);
  const count = useCounter(num, 2000, inView);
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 48, fontWeight: 800, color: "#e8e8f0", lineHeight: 1 }}>
        {count}{suffix}
      </div>
      <div style={{ fontSize: 13, color: "#666", marginTop: 6, letterSpacing: 0.5, textTransform: "uppercase" }}>{label}</div>
    </div>
  );
}

function PricingCard({ plan, idx }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{
      flex: "1 1 320px", maxWidth: 380, background: plan.popular ? "linear-gradient(165deg, rgba(0,240,255,.08), rgba(0,240,255,.02))" : "rgba(255,255,255,.02)",
      border: plan.popular ? "2px solid rgba(0,240,255,.3)" : "1px solid rgba(255,255,255,.06)", borderRadius: 20, padding: "36px 32px",
      position: "relative", overflow: "hidden", transition: "all .6s ease", opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(40px)",
      transitionDelay: `${idx * 150}ms`
    }}>
      {plan.popular && (
        <div style={{ position: "absolute", top: 16, right: -32, background: "#00f0ff", color: "#0a0a0f", fontSize: 11, fontWeight: 700, padding: "4px 40px", transform: "rotate(45deg)", letterSpacing: 0.5 }}>POPOLARE</div>
      )}
      <p style={{ fontSize: 13, color: "#00f0ff", fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", margin: "0 0 4px" }}>{plan.name}</p>
      <div style={{ display: "flex", alignItems: "baseline", gap: 4, margin: "8px 0 4px" }}>
        <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 48, fontWeight: 800, color: "#e8e8f0" }}>€{plan.price}</span>
        <span style={{ fontSize: 13, color: "#666" }}>{plan.period}</span>
      </div>
      <p style={{ fontSize: 14, color: "#888", margin: "0 0 24px" }}>{plan.desc}</p>
      <ul style={{ listStyle: "none", padding: 0, margin: "0 0 28px" }}>
        {plan.features.map((f, i) => (
          <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "7px 0", fontSize: 14, color: "#bbb" }}>
            <Check size={16} style={{ color: "#00f0ff", flexShrink: 0, marginTop: 2 }} />{f}
          </li>
        ))}
      </ul>
      <button style={{
        width: "100%", padding: "14px 0", borderRadius: 12, border: plan.popular ? "none" : "2px solid rgba(0,240,255,.3)",
        background: plan.popular ? "#00f0ff" : "transparent", color: plan.popular ? "#0a0a0f" : "#00f0ff",
        fontWeight: 700, fontSize: 15, cursor: "pointer", transition: "all .2s", letterSpacing: 0.3
      }}>{plan.cta}</button>
    </div>
  );
}

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div onClick={() => setOpen(!open)} style={{ borderBottom: "1px solid rgba(255,255,255,.06)", cursor: "pointer", padding: "20px 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <p style={{ fontSize: 16, fontWeight: 600, color: "#ddd", margin: 0, paddingRight: 16 }}>{q}</p>
        {open ? <ChevronUp size={20} color="#00f0ff" /> : <ChevronDown size={20} color="#666" />}
      </div>
      <div style={{ maxHeight: open ? 200 : 0, overflow: "hidden", transition: "max-height .3s ease" }}>
        <p style={{ fontSize: 14, color: "#888", lineHeight: 1.7, margin: "12px 0 0", paddingRight: 40 }}>{a}</p>
      </div>
    </div>
  );
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#16161e", border: "1px solid rgba(0,240,255,.2)", borderRadius: 10, padding: "10px 14px" }}>
      <p style={{ margin: 0, fontSize: 12, color: "#888" }}>{label}</p>
      <p style={{ margin: "4px 0 0", fontSize: 16, fontWeight: 700, color: "#00f0ff" }}>{payload[0].value} clienti</p>
    </div>
  );
}

// ─── PRIVACY POLICY MODAL ───────────────────────────────────────────────────

function PrivacyPolicy({ onClose }) {
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 10001, background: "rgba(0,0,0,.8)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, overflow: "auto" }}>
      <div onClick={(e) => e.stopPropagation()} style={{ maxWidth: 720, width: "100%", maxHeight: "85vh", overflow: "auto", background: "#111118", border: "1px solid rgba(255,255,255,.08)", borderRadius: 20, padding: "40px 36px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, fontWeight: 800, color: "#e8e8f0", margin: 0 }}>Privacy Policy</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#888", cursor: "pointer" }}><X size={24} /></button>
        </div>
        <div style={{ fontSize: 14, color: "#999", lineHeight: 1.8 }}>
          <p><em>Ultimo aggiornamento: [DATA_AGGIORNAMENTO]</em></p>

          <h3 style={{ color: "#ddd", marginTop: 24, fontFamily: "'Syne', sans-serif" }}>1. Titolare del Trattamento</h3>
          <p><strong style={{ color: "#ccc" }}>[NOME_AZIENDA]</strong><br />
          Sede legale: [INDIRIZZO]<br />
          P.IVA: [P_IVA]<br />
          Email: [EMAIL_PRIVACY]<br />
          Telefono: [TELEFONO]</p>

          <h3 style={{ color: "#ddd", marginTop: 24, fontFamily: "'Syne', sans-serif" }}>2. Dati Raccolti</h3>
          <p>Dati di navigazione (IP, browser, pagine visitate), dati forniti volontariamente tramite form di contatto (nome, email, telefono, messaggio), cookie tecnici e, previo consenso, cookie analitici e di marketing.</p>

          <h3 style={{ color: "#ddd", marginTop: 24, fontFamily: "'Syne', sans-serif" }}>3. Finalità e Base Giuridica</h3>
          <p>I dati sono trattati per: rispondere alle richieste (Art. 6.1.b GDPR), garantire sicurezza del sito (Art. 6.1.f), invio comunicazioni promozionali previo consenso (Art. 6.1.a), obblighi fiscali (Art. 6.1.c).</p>

          <h3 style={{ color: "#ddd", marginTop: 24, fontFamily: "'Syne', sans-serif" }}>4. Cookie</h3>
          <p>Questo sito utilizza:</p>
          <table style={{ width: "100%", borderCollapse: "collapse", margin: "12px 0", fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(255,255,255,.1)" }}>
                <th style={{ textAlign: "left", padding: 8, color: "#aaa" }}>Cookie</th>
                <th style={{ textAlign: "left", padding: 8, color: "#aaa" }}>Tipo</th>
                <th style={{ textAlign: "left", padding: 8, color: "#aaa" }}>Durata</th>
                <th style={{ textAlign: "left", padding: 8, color: "#aaa" }}>Scopo</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: "1px solid rgba(255,255,255,.05)" }}>
                <td style={{ padding: 8, color: "#ccc" }}>cromobyte_consent</td>
                <td style={{ padding: 8 }}>Tecnico</td>
                <td style={{ padding: 8 }}>180 giorni</td>
                <td style={{ padding: 8 }}>Preferenze cookie</td>
              </tr>
              <tr style={{ borderBottom: "1px solid rgba(255,255,255,.05)" }}>
                <td style={{ padding: 8, color: "#ccc" }}>_ga, _ga_*</td>
                <td style={{ padding: 8 }}>Analitico</td>
                <td style={{ padding: 8 }}>24 mesi</td>
                <td style={{ padding: 8 }}>Statistiche (previo consenso)</td>
              </tr>
            </tbody>
          </table>
          <p>Puoi modificare le preferenze cookie in qualsiasi momento cliccando su "Gestisci Cookie" nel footer.</p>

          <h3 style={{ color: "#ddd", marginTop: 24, fontFamily: "'Syne', sans-serif" }}>5. Conservazione</h3>
          <p>Dati di contatto: max 12 mesi. Dati di navigazione: max 24 mesi. Dati fiscali: 10 anni.</p>

          <h3 style={{ color: "#ddd", marginTop: 24, fontFamily: "'Syne', sans-serif" }}>6. Diritti dell'Interessato</h3>
          <p>Ai sensi degli Art. 15-22 GDPR hai diritto di accesso, rettifica, cancellazione, limitazione, portabilità, opposizione e revoca del consenso. Scrivi a [EMAIL_PRIVACY].</p>

          <h3 style={{ color: "#ddd", marginTop: 24, fontFamily: "'Syne', sans-serif" }}>7. Reclamo</h3>
          <p>Puoi proporre reclamo al Garante per la Protezione dei Dati Personali — Piazza Venezia 11, 00187 Roma — www.garanteprivacy.it</p>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN APP ───────────────────────────────────────────────────────────────

export default function CromobyteSite() {
  const [showBanner, setShowBanner] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const [heroRef, heroInView] = useInView(0.1);
  const [statsRef, statsInView] = useInView(0.3);
  const [chartRef, chartInView] = useInView(0.2);
  const [servicesRef, servicesInView] = useInView(0.1);

  useEffect(() => {
    const saved = getCookie(COOKIE_NAME);
    if (!saved) setShowBanner(true);
  }, []);

  useEffect(() => {
    const sections = ["chi-siamo", "servizi", "prezzi", "processo", "faq", "contatti"];
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); });
    }, { rootMargin: "-40% 0px -40% 0px" });
    sections.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <div style={{ background: "#0a0a0f", color: "#e8e8f0", fontFamily: "'DM Sans', 'Segoe UI', sans-serif", minHeight: "100vh", overflow: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; }
        html { scroll-behavior: smooth; }
        @keyframes slideUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
        @keyframes float { 0%,100% { transform:translateY(0px); } 50% { transform:translateY(-12px); } }
        @keyframes pulse { 0%,100% { opacity:.4; } 50% { opacity:.8; } }
        @keyframes gradientMove { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
        .nav-cta:hover { background: #e8e8f0 !important; }
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .nav-cta { display: none !important; }
          .mobile-menu { display: block !important; }
        }
        ::selection { background: rgba(0,240,255,.3); color: #fff; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0a0a0f; }
        ::-webkit-scrollbar-thumb { background: rgba(0,240,255,.2); border-radius: 3px; }
      `}</style>

      <Navbar activeSection={activeSection} />

      {/* ─── HERO ─── */}
      <section ref={heroRef} style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", padding: "120px 24px 80px", overflow: "hidden" }}>
        {/* Background effects */}
        <div style={{ position: "absolute", top: "10%", left: "5%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,240,255,.06) 0%, transparent 70%)", filter: "blur(80px)", animation: "float 8s ease-in-out infinite", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "10%", right: "5%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,100,255,.04) 0%, transparent 70%)", filter: "blur(60px)", animation: "float 10s ease-in-out infinite 2s", pointerEvents: "none" }} />
        {/* Grid lines */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.02) 1px, transparent 1px)", backgroundSize: "80px 80px", pointerEvents: "none" }} />

        <div style={{ maxWidth: 900, textAlign: "center", position: "relative", zIndex: 1, opacity: heroInView ? 1 : 0, transform: heroInView ? "translateY(0)" : "translateY(50px)", transition: "all 1s cubic-bezier(.16,1,.3,1)" }}>
          <div style={{ display: "inline-block", padding: "6px 16px", borderRadius: 100, border: "1px solid rgba(0,240,255,.2)", background: "rgba(0,240,255,.05)", fontSize: 13, color: "#00f0ff", fontWeight: 600, marginBottom: 28, letterSpacing: 0.5 }}>
            <Zap size={14} style={{ verticalAlign: -2, marginRight: 6 }} />
            14 aziende già trasformate in 12 mesi
          </div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, marginBottom: 24 }}>
            Trasformiamo la tua<br />
            <span style={{ background: "linear-gradient(135deg, #00f0ff, #0080ff, #00f0ff)", backgroundSize: "200% 200%", animation: "gradientMove 4s ease infinite", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>presenza digitale</span>
          </h1>
          <p style={{ fontSize: "clamp(16px, 2vw, 20px)", color: "#888", lineHeight: 1.6, maxWidth: 600, margin: "0 auto 40px" }}>
            Siti web che portano clienti, non solo belle pagine. Dal primo contatto al lancio in 7 giorni. Veloci, belli, che convertono.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => document.getElementById("prezzi")?.scrollIntoView({ behavior: "smooth" })} style={{ padding: "16px 36px", borderRadius: 14, border: "none", background: "#00f0ff", color: "#0a0a0f", fontWeight: 700, fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, letterSpacing: 0.3 }}>
              Vedi i Piani <ArrowRight size={18} />
            </button>
            <button onClick={() => document.getElementById("processo")?.scrollIntoView({ behavior: "smooth" })} style={{ padding: "16px 36px", borderRadius: 14, border: "2px solid rgba(255,255,255,.12)", background: "transparent", color: "#ccc", fontWeight: 600, fontSize: 16, cursor: "pointer", letterSpacing: 0.3 }}>
              Come Funziona
            </button>
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ─── */}
      <section ref={statsRef} style={{ padding: "60px 24px", borderTop: "1px solid rgba(255,255,255,.04)", borderBottom: "1px solid rgba(255,255,255,.04)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: 32 }}>
          {STATS.map((s) => (
            <AnimatedStat key={s.label} {...s} inView={statsInView} />
          ))}
        </div>
      </section>

      {/* ─── CHI SIAMO + GRAFICO ─── */}
      <section id="chi-siamo" ref={chartRef} style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", gap: 60, alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 400px", opacity: chartInView ? 1 : 0, transform: chartInView ? "translateX(0)" : "translateX(-40px)", transition: "all .8s ease" }}>
            <p style={{ fontSize: 13, color: "#00f0ff", fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>La Nostra Storia</p>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, lineHeight: 1.15, letterSpacing: -1, marginBottom: 20 }}>
              Un anno di crescita<br /><span style={{ color: "#00f0ff" }}>esponenziale</span>
            </h2>
            <p style={{ fontSize: 16, color: "#888", lineHeight: 1.7, marginBottom: 16 }}>
              Siamo partiti 12 mesi fa con un'idea chiara: le PMI italiane meritano siti web che funzionano davvero. Non vetrine digitali che nessuno trova, ma strumenti che portano clienti.
            </p>
            <p style={{ fontSize: 16, color: "#888", lineHeight: 1.7, marginBottom: 24 }}>
              In un anno siamo passati da 0 a 14 clienti attivi, con un tasso di soddisfazione del 98%. Ogni sito che consegniamo genera risultati misurabili — e ogni cliente soddisfatto ce ne porta un altro.
            </p>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ padding: "16px 24px", borderRadius: 14, background: "rgba(0,240,255,.05)", border: "1px solid rgba(0,240,255,.12)" }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 28, fontWeight: 800, color: "#00f0ff" }}>14</div>
                <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>Clienti attivi</div>
              </div>
              <div style={{ padding: "16px 24px", borderRadius: 14, background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.06)" }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 28, fontWeight: 800, color: "#e8e8f0" }}>0→14</div>
                <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>In 12 mesi</div>
              </div>
            </div>
          </div>
          <div style={{ flex: "1 1 440px", opacity: chartInView ? 1 : 0, transform: chartInView ? "translateX(0)" : "translateX(40px)", transition: "all .8s ease .2s" }}>
            <div style={{ background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.06)", borderRadius: 20, padding: "28px 20px 12px" }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: "#888", marginBottom: 16, paddingLeft: 12 }}>Crescita clienti — Mag 2025 → Apr 2026</p>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={GROWTH_DATA} margin={{ top: 4, right: 12, left: -16, bottom: 0 }}>
                  <defs>
                    <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#00f0ff" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#00f0ff" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#666" }} tickLine={false} axisLine={{ stroke: "rgba(255,255,255,.06)" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#666" }} tickLine={false} axisLine={false} domain={[0, 16]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="clienti" stroke="#00f0ff" strokeWidth={2.5} fill="url(#grad)" dot={{ r: 4, fill: "#0a0a0f", stroke: "#00f0ff", strokeWidth: 2 }} activeDot={{ r: 6, fill: "#00f0ff" }} animationDuration={2000} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVIZI ─── */}
      <section id="servizi" ref={servicesRef} style={{ padding: "100px 24px", background: "rgba(255,255,255,.01)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <p style={{ fontSize: 13, color: "#00f0ff", fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>Cosa Facciamo</p>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, letterSpacing: -1 }}>
              Non solo siti web.<br />Soluzioni che <span style={{ color: "#00f0ff" }}>portano clienti</span>.
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
            {SERVICES.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} style={{
                  padding: "32px 28px", borderRadius: 18, background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.06)",
                  transition: "all .6s ease", opacity: servicesInView ? 1 : 0, transform: servicesInView ? "translateY(0)" : "translateY(30px)",
                  transitionDelay: `${i * 100}ms`, cursor: "default"
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(0,240,255,.2)"; e.currentTarget.style.background = "rgba(0,240,255,.03)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,.06)"; e.currentTarget.style.background = "rgba(255,255,255,.02)"; }}
                >
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(0,240,255,.08)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                    <Icon size={22} color="#00f0ff" />
                  </div>
                  <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{s.title}</h3>
                  <p style={{ fontSize: 14, color: "#888", lineHeight: 1.6 }}>{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── SOCIAL PROOF STRIP ─── */}
      <section style={{ padding: "48px 24px", borderTop: "1px solid rgba(255,255,255,.04)", borderBottom: "1px solid rgba(255,255,255,.04)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 4, marginBottom: 12 }}>
            {[1,2,3,4,5].map(i => <Star key={i} size={20} fill="#00f0ff" color="#00f0ff" />)}
          </div>
          <p style={{ fontSize: 18, color: "#ccc", fontStyle: "italic", lineHeight: 1.6, maxWidth: 600, margin: "0 auto 12px" }}>
            "In 7 giorni avevamo un sito che i nostri clienti ci fanno i complimenti. Le prenotazioni online ci hanno cambiato la vita."
          </p>
          <p style={{ fontSize: 13, color: "#666" }}>— Ristorante cliente, Torino</p>
        </div>
      </section>

      {/* ─── PREZZI ─── */}
      <section id="prezzi" style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <p style={{ fontSize: 13, color: "#00f0ff", fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>Prezzi Trasparenti</p>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, letterSpacing: -1, marginBottom: 12 }}>
              Scegli il piano <span style={{ color: "#00f0ff" }}>giusto per te</span>
            </h2>
            <p style={{ fontSize: 16, color: "#888", maxWidth: 500, margin: "0 auto" }}>Nessun costo nascosto. 50% alla firma, 50% alla consegna.</p>
          </div>
          <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap", marginBottom: 80 }}>
            {PLANS.map((p, i) => <PricingCard key={p.name} plan={p} idx={i} />)}
          </div>

          {/* Maintenance plans */}
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Piani Manutenzione</h3>
            <p style={{ fontSize: 14, color: "#888" }}>Hosting, aggiornamenti e supporto continuo. Disdici quando vuoi.</p>
          </div>
          <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap" }}>
            {MAINTENANCE.map((m) => (
              <div key={m.name} style={{ flex: "1 1 240px", maxWidth: 280, padding: "28px 24px", borderRadius: 16, background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.06)" }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: "#00f0ff", letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 }}>{m.name}</p>
                <div style={{ display: "flex", alignItems: "baseline", gap: 2, marginBottom: 16 }}>
                  <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 32, fontWeight: 800, color: "#e8e8f0" }}>€{m.price}</span>
                  <span style={{ fontSize: 13, color: "#666" }}>/mese</span>
                </div>
                {m.features.map((f, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 0", fontSize: 13, color: "#999" }}>
                    <Check size={14} color="#00f0ff" />{f}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROCESSO ─── */}
      <section id="processo" style={{ padding: "100px 24px", background: "rgba(255,255,255,.01)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <p style={{ fontSize: 13, color: "#00f0ff", fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>Il Nostro Processo</p>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, letterSpacing: -1 }}>
              Dal briefing al lancio<br />in <span style={{ color: "#00f0ff" }}>7 giorni</span>
            </h2>
          </div>
          <div style={{ display: "grid", gap: 0 }}>
            {PROCESS.map((p, i) => {
              const [ref, inView] = useInView(0.3);
              return (
                <div ref={ref} key={i} style={{ display: "flex", gap: 24, padding: "32px 0", borderBottom: i < 3 ? "1px solid rgba(255,255,255,.04)" : "none", opacity: inView ? 1 : 0, transform: inView ? "translateX(0)" : "translateX(-30px)", transition: `all .6s ease ${i * 100}ms` }}>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 48, fontWeight: 800, color: "rgba(0,240,255,.15)", lineHeight: 1, minWidth: 70 }}>{p.step}</div>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
                      <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 700 }}>{p.title}</h3>
                      <span style={{ fontSize: 12, color: "#00f0ff", padding: "3px 10px", borderRadius: 100, border: "1px solid rgba(0,240,255,.2)", background: "rgba(0,240,255,.05)" }}>{p.time}</span>
                    </div>
                    <p style={{ fontSize: 15, color: "#888", lineHeight: 1.6 }}>{p.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── WHY US ─── */}
      <section style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <p style={{ fontSize: 13, color: "#00f0ff", fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>Perché Cromobyte</p>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, letterSpacing: -1 }}>
              Cosa ci rende <span style={{ color: "#00f0ff" }}>diversi</span>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {[
              { icon: Zap, title: "Velocità", desc: "7 giorni, non 7 settimane. Usiamo tecnologie all'avanguardia per consegnare prima senza sacrificare la qualità." },
              { icon: TrendingUp, title: "Risultati Misurabili", desc: "Ogni sito ha analytics. Saprai esattamente quanti clienti ti porta il sito, ogni mese. Dati, non promesse." },
              { icon: Shield, title: "GDPR Compliant", desc: "Privacy policy, cookie banner, tutto a norma. Niente multe, niente problemi. Ci pensiamo noi." },
              { icon: Users, title: "Modifica da Solo", desc: "Non sei ostaggio del web designer. Puoi cambiare menù, prezzi e testi in autonomia, quando vuoi." },
              { icon: Clock, title: "Supporto Reale", desc: "Rispondiamo entro 48h, sempre. Niente ticket infiniti o chatbot. Persone vere che risolvono problemi veri." },
              { icon: Globe, title: "Performance", desc: "PageSpeed 90+, mobile-first, SEO ottimizzato. I tuoi concorrenti con siti lenti ti invidieranno." },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} style={{ padding: "28px 24px", borderRadius: 16, border: "1px solid rgba(255,255,255,.06)", background: "rgba(255,255,255,.015)" }}>
                  <Icon size={24} color="#00f0ff" style={{ marginBottom: 16 }} />
                  <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 17, fontWeight: 700, marginBottom: 8 }}>{item.title}</h3>
                  <p style={{ fontSize: 14, color: "#888", lineHeight: 1.6 }}>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section id="faq" style={{ padding: "100px 24px", background: "rgba(255,255,255,.01)" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ fontSize: 13, color: "#00f0ff", fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>Domande Frequenti</p>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 36px)", fontWeight: 800, letterSpacing: -1 }}>Hai dubbi? Rispondiamo.</h2>
          </div>
          {FAQS.map((f, i) => <FAQItem key={i} {...f} />)}
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center", padding: "60px 40px", borderRadius: 28, border: "1px solid rgba(0,240,255,.15)", background: "linear-gradient(180deg, rgba(0,240,255,.04), transparent)" }}>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 800, letterSpacing: -1, marginBottom: 16 }}>
            Pronto a portare la tua<br />attività online?
          </h2>
          <p style={{ fontSize: 16, color: "#888", lineHeight: 1.6, marginBottom: 32, maxWidth: 450, margin: "0 auto 32px" }}>
            Raccontaci della tua attività. Ti mostriamo cosa possiamo creare per te — senza impegno, senza costi.
          </p>
          <button onClick={() => document.getElementById("contatti")?.scrollIntoView({ behavior: "smooth" })} style={{ padding: "16px 40px", borderRadius: 14, border: "none", background: "#00f0ff", color: "#0a0a0f", fontWeight: 700, fontSize: 16, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8 }}>
            Prenota una Consulenza Gratuita <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* ─── CONTATTI ─── */}
      <section id="contatti" style={{ padding: "100px 24px", background: "rgba(255,255,255,.01)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ fontSize: 13, color: "#00f0ff", fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>Contatti</p>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 36px)", fontWeight: 800, letterSpacing: -1 }}>Parliamone</h2>
          </div>
          <div style={{ display: "flex", gap: 40, flexWrap: "wrap", justifyContent: "center" }}>
            <div style={{ flex: "1 1 300px", maxWidth: 400 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                {[
                  { icon: Mail, label: "Email", value: "[EMAIL]", href: "mailto:" },
                  { icon: Phone, label: "Telefono", value: "[TELEFONO]", href: "tel:" },
                  { icon: MessageCircle, label: "WhatsApp", value: "[WHATSAPP]", href: "#" },
                  { icon: MapPin, label: "Sede", value: "[INDIRIZZO]", href: "#" },
                ].map((c, i) => {
                  const Icon = c.icon;
                  return (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 20px", borderRadius: 14, background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.06)" }}>
                      <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(0,240,255,.08)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <Icon size={20} color="#00f0ff" />
                      </div>
                      <div>
                        <p style={{ fontSize: 12, color: "#666", margin: "0 0 2px" }}>{c.label}</p>
                        <p style={{ fontSize: 15, color: "#ccc", margin: 0, fontWeight: 500 }}>{c.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div style={{ flex: "1 1 300px", maxWidth: 440 }}>
              <div style={{ padding: "32px 28px", borderRadius: 18, background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.06)" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {[
                    { label: "Nome *", placeholder: "Il tuo nome", type: "text" },
                    { label: "Email *", placeholder: "nome@email.com", type: "email" },
                    { label: "Telefono", placeholder: "+39 ...", type: "tel" },
                  ].map((f, i) => (
                    <div key={i}>
                      <label style={{ fontSize: 13, color: "#888", display: "block", marginBottom: 6 }}>{f.label}</label>
                      <input type={f.type} placeholder={f.placeholder} style={{ width: "100%", padding: "12px 16px", borderRadius: 10, border: "1px solid rgba(255,255,255,.08)", background: "rgba(255,255,255,.03)", color: "#e8e8f0", fontSize: 14, outline: "none" }} onFocus={(e) => e.target.style.borderColor = "rgba(0,240,255,.3)"} onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,.08)"} />
                    </div>
                  ))}
                  <div>
                    <label style={{ fontSize: 13, color: "#888", display: "block", marginBottom: 6 }}>Messaggio *</label>
                    <textarea placeholder="Raccontaci della tua attività..." rows={4} style={{ width: "100%", padding: "12px 16px", borderRadius: 10, border: "1px solid rgba(255,255,255,.08)", background: "rgba(255,255,255,.03)", color: "#e8e8f0", fontSize: 14, outline: "none", resize: "vertical", fontFamily: "inherit" }} onFocus={(e) => e.target.style.borderColor = "rgba(0,240,255,.3)"} onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,.08)"} />
                  </div>
                  <button style={{ width: "100%", padding: "14px 0", borderRadius: 12, border: "none", background: "#00f0ff", color: "#0a0a0f", fontWeight: 700, fontSize: 15, cursor: "pointer", marginTop: 4 }}>
                    Invia Richiesta
                  </button>
                  <p style={{ fontSize: 11, color: "#555", textAlign: "center", lineHeight: 1.4 }}>
                    Inviando accetti la nostra <a href="#privacy" onClick={(e) => { e.preventDefault(); setShowPrivacy(true); }} style={{ color: "#00f0ff", textDecoration: "underline" }}>Privacy Policy</a>. Rispondiamo entro 24h.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── DATI AZIENDALI ─── */}
      <section style={{ padding: "60px 24px", borderTop: "1px solid rgba(255,255,255,.04)" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Dati Aziendali</h3>
          <div style={{ fontSize: 14, color: "#666", lineHeight: 1.8 }}>
            <p><strong style={{ color: "#999" }}>Cromobyte</strong></p>
            <p>Titolare: [NOME_COGNOME]</p>
            <p>Sede: [INDIRIZZO]</p>
            <p>P.IVA: [P_IVA]</p>
            <p>Codice Fiscale: [CODICE_FISCALE]</p>
            <p>PEC: [PEC]</p>
            <p>Email: [EMAIL]</p>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer id="privacy" style={{ padding: "40px 24px 24px", borderTop: "1px solid rgba(255,255,255,.04)", background: "rgba(0,0,0,.3)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16, marginBottom: 24 }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, color: "#e8e8f0" }}>
              <span style={{ color: "#00f0ff" }}>cromo</span>byte
            </div>
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
              <a onClick={(e) => { e.preventDefault(); setShowPrivacy(true); }} href="#" style={{ fontSize: 13, color: "#666", textDecoration: "none", cursor: "pointer" }}>Privacy Policy</a>
              <a onClick={(e) => { e.preventDefault(); setCookieVal(COOKIE_NAME, null, -1); setShowBanner(true); }} href="#" style={{ fontSize: 13, color: "#666", textDecoration: "none", cursor: "pointer" }}>Gestisci Cookie</a>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,.04)" }}>
            <p style={{ fontSize: 12, color: "#444" }}>© {new Date().getFullYear()} Cromobyte — P.IVA [P_IVA]</p>
            <p style={{ fontSize: 12, color: "#444" }}>Questo sito utilizza cookie tecnici e, previo consenso, analitici. <a onClick={(e) => { e.preventDefault(); setShowPrivacy(true); }} href="#" style={{ color: "#555", textDecoration: "underline" }}>Info</a></p>
          </div>
        </div>
      </footer>

      {/* ─── MODALS & OVERLAYS ─── */}
      {showBanner && <CookieBanner onClose={() => setShowBanner(false)} />}
      {showPrivacy && <PrivacyPolicy onClose={() => setShowPrivacy(false)} />}
    </div>
  );
}
