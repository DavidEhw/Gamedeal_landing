import { useState, useEffect, useRef } from "react";

const COLORS = {
  bg: "#0A0E1A", bgCard: "#111827", primary: "#6C63FF",
  accent: "#00E5FF", hot: "#FF6B6B", green: "#00D4A0",
  text: "#F0F4FF", muted: "#8892A4", border: "rgba(108,99,255,0.2)",
};

// ═══════════════════════════════════════════
// RECHTSDOKUMENTE
// ═══════════════════════════════════════════
const LEGAL = {
  impressum: {
    title: "Impressum",
    content: [
      { h: "Angaben gemäß § 5 TMG" },
      { p: "David Ehwein\nDortmund, Nordrhein-Westfalen\nDeutschland" },
      { h: "Kontakt" },
      { p: "E-Mail: kontakt@gamedeal.de\nWebsite: www.gamedeal.de" },
      { h: "Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV" },
      { p: "David Ehwein\nAnschrift wie oben" },
      { h: "Hinweis zum Status" },
      { p: "GameDeal befindet sich derzeit in der Entwicklungsphase (Beta). Die Plattform ist noch nicht offiziell in Betrieb. Diese Website dient ausschließlich zur Vorstellung des Konzepts und zur Erfassung von Interessenten für die Warteliste." },
      { h: "Streitschlichtung" },
      { p: "Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: https://ec.europa.eu/consumers/odr\n\nWir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen." },
      { h: "Haftung für Inhalte" },
      { p: "Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen." },
    ]
  },
  datenschutz: {
    title: "Datenschutzerklärung",
    content: [
      { h: "1. Datenschutz auf einen Blick" },
      { sub: "Allgemeine Hinweise" },
      { p: "Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können." },
      { h: "2. Verantwortliche Stelle" },
      { p: "Verantwortlich für die Datenverarbeitung auf dieser Website:\n\nDavid Ehwein\nDortmund, Nordrhein-Westfalen\nE-Mail: kontakt@gamedeal.de" },
      { h: "3. Datenerfassung auf dieser Website" },
      { sub: "Warteliste / E-Mail-Anmeldung" },
      { p: "Wenn Sie sich für unsere Warteliste eintragen, speichern wir Ihre E-Mail-Adresse. Diese wird ausschließlich verwendet, um Sie über den Launch von GameDeal zu informieren. Die Daten werden nicht an Dritte weitergegeben und nicht für Werbezwecke genutzt.\n\nRechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO (Einwilligung).\n\nSie können Ihre Einwilligung jederzeit widerrufen, indem Sie eine E-Mail an kontakt@gamedeal.de senden." },
      { sub: "Server-Log-Dateien" },
      { p: "Der Provider dieser Website erhebt und speichert automatisch Informationen in sogenannten Server-Log-Dateien, die Ihr Browser automatisch übermittelt. Dies sind: Browsertyp und -version, verwendetes Betriebssystem, Referrer URL, Hostname des zugreifenden Rechners, Uhrzeit der Serveranfrage und IP-Adresse.\n\nRechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse)." },
      { h: "4. Hosting" },
      { p: "Diese Website wird bei Vercel Inc., 340 Pine Street, Suite 900, San Francisco, CA 94104, USA gehostet. Vercel verarbeitet Daten in unserem Auftrag auf Basis eines Auftragsverarbeitungsvertrags (AVV). Details: https://vercel.com/legal/privacy-policy" },
      { h: "5. Keine Cookies" },
      { p: "Diese Website setzt derzeit keine Cookies ein, die einer Einwilligung bedürfen. Es werden lediglich technisch notwendige Daten verarbeitet." },
      { h: "6. Ihre Rechte" },
      { p: "Sie haben das Recht auf:\n• Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)\n• Berichtigung unrichtiger Daten (Art. 16 DSGVO)\n• Löschung Ihrer Daten (Art. 17 DSGVO)\n• Einschränkung der Verarbeitung (Art. 18 DSGVO)\n• Datenübertragbarkeit (Art. 20 DSGVO)\n• Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)\n\nAnfragen richten Sie bitte an: kontakt@gamedeal.de\n\nSie haben zudem das Recht, sich bei der zuständigen Datenschutzaufsichtsbehörde zu beschweren. Die zuständige Behörde für NRW ist der Landesbeauftragte für Datenschutz und Informationsfreiheit NRW, Kavalleriestraße 2–4, 40213 Düsseldorf." },
      { h: "7. Änderungen dieser Datenschutzerklärung" },
      { p: "Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie stets den aktuellen rechtlichen Anforderungen entspricht. Stand: Juni 2026." },
    ]
  },
  agb: {
    title: "Allgemeine Geschäftsbedingungen (AGB)",
    content: [
      { sub: "Hinweis: Diese AGB gelten für die Wartelisten-Anmeldung auf der aktuellen Beta-Landingpage. Die vollständigen Plattform-AGB werden zum Launch veröffentlicht." },
      { h: "§ 1 Geltungsbereich" },
      { p: "Diese Allgemeinen Geschäftsbedingungen gelten für die Nutzung der Website gamedeal.de und insbesondere für die Eintragung in die Warteliste für die Beta-Version der GameDeal-Plattform." },
      { h: "§ 2 Anbieter" },
      { p: "Anbieter dieser Website ist David Ehwein, Dortmund (vollständige Adresse siehe Impressum)." },
      { h: "§ 3 Warteliste" },
      { p: "3.1 Mit der Eintragung Ihrer E-Mail-Adresse in die Warteliste erklären Sie sich damit einverstanden, über den Launch und die Beta-Phase von GameDeal per E-Mail informiert zu werden.\n\n3.2 Die Eintragung in die Warteliste begründet keinen Anspruch auf Zugang zur Plattform, auf eine bestimmte Reihenfolge bei der Freischaltung oder auf sonstige Leistungen.\n\n3.3 Sie können Ihre Eintragung jederzeit durch eine E-Mail an kontakt@gamedeal.de widerrufen." },
      { h: "§ 4 Plattformstatus" },
      { p: "GameDeal befindet sich in der Entwicklungsphase. Es handelt sich um eine Konzeptpräsentation. Die dargestellten Funktionen, Preise und Angebote sind vorläufig und können sich bis zum offiziellen Launch ändern." },
      { h: "§ 5 Haftungsbeschränkung" },
      { p: "5.1 Die Haftung des Anbieters für leicht fahrlässige Pflichtverletzungen ist ausgeschlossen, sofern es sich nicht um die Verletzung wesentlicher Vertragspflichten, Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit oder um Garantien handelt.\n\n5.2 Der Anbieter übernimmt keine Gewähr für die jederzeitige Verfügbarkeit dieser Website." },
      { h: "§ 6 Urheberrecht" },
      { p: "Alle auf dieser Website veröffentlichten Inhalte (Texte, Grafiken, Logos) sind urheberrechtlich geschützt und Eigentum von David Ehwein, soweit nicht anders angegeben." },
      { h: "§ 7 Anwendbares Recht" },
      { p: "Es gilt das Recht der Bundesrepublik Deutschland. Gerichtsstand ist, soweit gesetzlich zulässig, Dortmund." },
      { h: "§ 8 Änderungen der AGB" },
      { p: "Wir behalten uns vor, diese AGB jederzeit zu ändern. Die jeweils aktuelle Fassung ist auf dieser Website abrufbar. Stand: Juni 2026." },
    ]
  }
};

// ═══════════════════════════════════════════
// LEGAL MODAL COMPONENT
// ═══════════════════════════════════════════
function LegalModal({ doc, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", handleKey); };
  }, [onClose]);

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", backdropFilter: "blur(6px)" }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#0D1117", border: "1px solid rgba(108,99,255,0.3)", borderRadius: 20, width: "100%", maxWidth: 700, maxHeight: "85vh", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Modal Header */}
        <div style={{ padding: "24px 28px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 36, height: 36, background: "linear-gradient(135deg, #6C63FF, #00E5FF)", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🎮</div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#F0F4FF", fontFamily: "'Syne', sans-serif" }}>{doc.title}</div>
              <div style={{ fontSize: 12, color: "#8892A4", marginTop: 2 }}>GameDeal · Stand: Juni 2026</div>
            </div>
          </div>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, width: 36, height: 36, color: "#8892A4", fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
        </div>
        {/* Modal Body */}
        <div style={{ padding: "24px 28px", overflowY: "auto", flex: 1 }}>
          {doc.content.map((block, i) => {
            if (block.h) return (
              <h2 key={i} style={{ fontSize: 16, fontWeight: 700, color: "#6C63FF", margin: "28px 0 10px", fontFamily: "'Syne', sans-serif", borderBottom: "1px solid rgba(108,99,255,0.2)", paddingBottom: 8 }}>{block.h}</h2>
            );
            if (block.sub) return (
              <p key={i} style={{ fontSize: 13, fontWeight: 600, color: "#00E5FF", margin: "16px 0 6px" }}>{block.sub}</p>
            );
            if (block.p) return (
              <p key={i} style={{ fontSize: 13, color: "#8892A4", lineHeight: 1.8, margin: "0 0 12px", whiteSpace: "pre-wrap" }}>{block.p}</p>
            );
            return null;
          })}
          <div style={{ marginTop: 32, padding: "16px 20px", background: "rgba(108,99,255,0.07)", border: "1px solid rgba(108,99,255,0.2)", borderRadius: 10 }}>
            <p style={{ fontSize: 12, color: "#8892A4", margin: 0 }}>
              <strong style={{ color: "#F0F4FF" }}>Hinweis:</strong> Diese Dokumente wurden für die Beta-Phase von GameDeal erstellt. Für die vollständige Plattform werden rechtlich geprüfte Dokumente durch einen Fachanwalt erstellt. Bei Fragen: <span style={{ color: "#6C63FF" }}>kontakt@gamedeal.de</span>
            </p>
          </div>
        </div>
        <div style={{ padding: "16px 28px", borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "flex-end", flexShrink: 0 }}>
          <button onClick={onClose} style={{ background: "linear-gradient(135deg, #6C63FF, #9C63FF)", border: "none", borderRadius: 10, padding: "10px 24px", color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>Schließen</button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════
// DATA
// ═══════════════════════════════════════════
const games = [
  { title: "Zelda: Tears of the Kingdom", platform: "Switch", price: "38 €", img: "🎮", condition: "Sehr gut" },
  { title: "Elden Ring", platform: "PS5", price: "29 €", img: "⚔️", condition: "Gut" },
  { title: "FIFA 24", platform: "Xbox", price: "12 €", img: "⚽", condition: "Sehr gut" },
  { title: "Spider-Man 2", platform: "PS5", price: "44 €", img: "🕷️", condition: "Wie neu" },
  { title: "Mario Kart 8 Deluxe", platform: "Switch", price: "42 €", img: "🏎️", condition: "Wie neu" },
  { title: "Hogwarts Legacy", platform: "PC", price: "18 €", img: "🧙", condition: "Gut" },
];
const steps = [
  { icon: "📸", title: "Foto machen", desc: "Spiel fotografieren – KI erkennt alles automatisch" },
  { icon: "💡", title: "Preis vorschlagen", desc: "KI schlägt dir den aktuellen Marktpreis vor" },
  { icon: "✅", title: "Listing live", desc: "In unter 60 Sekunden online – kostenlos" },
  { icon: "💰", title: "Verkauft!", desc: "Geld direkt auf dein Konto, sicher & geschützt" },
];
const features = [
  { icon: "🤖", title: "KI-Erkennung", desc: "Foto machen – Titel, Plattform & Rarität werden automatisch erkannt. Kein manuelles Tippen." },
  { icon: "📊", title: "Fairer Preis", desc: "Echtzeit-Marktpreise aus tausenden Transaktionen. Nie wieder zu günstig verkaufen." },
  { icon: "🛡️", title: "Käuferschutz", desc: "Geld wird erst freigegeben wenn das Spiel ankommt. 100% sicher auf beiden Seiten." },
  { icon: "🔍", title: "Fälschungscheck", desc: "KI erkennt Repros und gefälschte Spiele bevor sie verkauft werden." },
  { icon: "📦", title: "Auto-Versand", desc: "Versandlabel mit einem Klick. DHL, Hermes, DPD – direkt in der App." },
  { icon: "⚡", title: "60-Sekunden-Listing", desc: "Vom Foto zum Online-Angebot in unter einer Minute. Wirklich." },
];
const stats = [
  { value: "60%", label: "der Deutschen spielen Games" },
  { value: "13 Mrd.", label: "USD Gaming-Markt DE" },
  { value: "38 J.", label: "Ø Alter der Gamer" },
  { value: "0 €", label: "Gebühren für Verkäufer" },
];

// ═══════════════════════════════════════════
// SUB-COMPONENTS
// ═══════════════════════════════════════════
function GameCard({ game }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ background: hovered ? "rgba(108,99,255,0.12)" : COLORS.bgCard, border: `1px solid ${hovered ? COLORS.primary : COLORS.border}`, borderRadius: 16, padding: 20, cursor: "pointer", transition: "all 0.3s", transform: hovered ? "translateY(-4px)" : "translateY(0)" }}>
      <div style={{ fontSize: 40, marginBottom: 12 }}>{game.img}</div>
      <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 14, color: COLORS.text, marginBottom: 4, lineHeight: 1.3 }}>{game.title}</div>
      <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
        <span style={{ background: "rgba(108,99,255,0.2)", color: COLORS.primary, borderRadius: 6, padding: "2px 8px", fontSize: 11, fontWeight: 600 }}>{game.platform}</span>
        <span style={{ background: "rgba(0,212,160,0.15)", color: COLORS.green, borderRadius: 6, padding: "2px 8px", fontSize: 11 }}>{game.condition}</span>
      </div>
      <div style={{ fontWeight: 800, fontSize: 24, color: COLORS.accent }}>{game.price}</div>
    </div>
  );
}

function EmailForm({ onSubmit, submitted }) {
  const [email, setEmail] = useState("");
  const handle = () => { if (email.includes("@")) onSubmit(email); };
  return submitted ? (
    <div style={{ background: "rgba(0,212,160,0.1)", border: "1px solid rgba(0,212,160,0.3)", borderRadius: 14, padding: "16px 24px", color: COLORS.green, fontWeight: 600, textAlign: "center" }}>
      ✅ Du bist auf der Liste! Wir melden uns bald.
    </div>
  ) : (
    <div style={{ display: "flex", gap: 8, background: "rgba(255,255,255,0.05)", border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "6px 6px 6px 20px" }}>
      <input type="email" placeholder="deine@email.de" value={email} onChange={e => setEmail(e.target.value)} onKeyDown={e => e.key === "Enter" && handle()}
        style={{ flex: 1, background: "transparent", border: "none", color: COLORS.text, fontSize: 15, fontFamily: "'Space Grotesk',sans-serif", outline: "none" }} />
      <button onClick={handle} style={{ background: "linear-gradient(135deg,#6C63FF,#9C63FF)", border: "none", borderRadius: 10, padding: "12px 22px", color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer", whiteSpace: "nowrap" }}>
        Beta-Zugang sichern →
      </button>
    </div>
  );
}

// ═══════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════
export default function GameDeal() {
  const [submitted, setSubmitted] = useState(false);
  const [count, setCount] = useState(847);
  const [scrollY, setScrollY] = useState(0);
  const [modal, setModal] = useState(null); // "impressum" | "datenschutz" | "agb"

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleEmail = () => { setSubmitted(true); setCount(c => c + 1); };

  const openModal = (key) => (e) => { e.preventDefault(); setModal(key); };

  return (
    <div style={{ background: COLORS.bg, minHeight: "100vh", fontFamily: "'Space Grotesk',sans-serif", color: COLORS.text, overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;800&family=Syne:wght@700;800&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes slide{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        @keyframes glow{0%,100%{box-shadow:0 0 20px rgba(108,99,255,.3)}50%{box-shadow:0 0 40px rgba(108,99,255,.6)}}
        ::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:#0A0E1A}::-webkit-scrollbar-thumb{background:#6C63FF;border-radius:3px}
        a.legal-link{color:#8892A4;font-size:12px;text-decoration:none;cursor:pointer;transition:color .2s}
        a.legal-link:hover{color:#6C63FF}
      `}</style>

      {/* Legal Modal */}
      {modal && <LegalModal doc={LEGAL[modal]} onClose={() => setModal(null)} />}

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", background: scrollY > 50 ? "rgba(10,14,26,0.95)" : "transparent", backdropFilter: scrollY > 50 ? "blur(20px)" : "none", borderBottom: scrollY > 50 ? `1px solid ${COLORS.border}` : "none", transition: "all .3s" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, background: "linear-gradient(135deg,#6C63FF,#00E5FF)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🎮</div>
          <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 20 }}>GameDeal</span>
        </div>
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          {["Features", "So funktionierts", "Preise"].map(item => (
            <a key={item} href="#" style={{ color: COLORS.muted, fontSize: 14, textDecoration: "none", fontWeight: 500 }}
              onMouseEnter={e => e.target.style.color = COLORS.text} onMouseLeave={e => e.target.style.color = COLORS.muted}>{item}</a>
          ))}
          <button style={{ background: "linear-gradient(135deg,#6C63FF,#9C63FF)", border: "none", borderRadius: 8, padding: "8px 20px", color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>Beta-Zugang</button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "120px 24px 80px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "20%", left: "10%", width: 400, height: 400, background: "radial-gradient(circle,rgba(108,99,255,.15) 0%,transparent 70%)", borderRadius: "50%", filter: "blur(40px)", animation: "float 6s ease-in-out infinite" }} />
        <div style={{ position: "absolute", bottom: "20%", right: "10%", width: 300, height: 300, background: "radial-gradient(circle,rgba(0,229,255,.1) 0%,transparent 70%)", borderRadius: "50%", filter: "blur(40px)", animation: "float 8s ease-in-out infinite reverse" }} />

        <div style={{ animation: "fadeUp .6s ease both", marginBottom: 20 }}>
          <span style={{ background: "rgba(108,99,255,.15)", border: `1px solid ${COLORS.border}`, borderRadius: 100, padding: "6px 16px", fontSize: 13, color: COLORS.primary, fontWeight: 600 }}>
            🚀 Jetzt in der Beta – Kostenlos anmelden
          </span>
        </div>
        <h1 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(48px,8vw,88px)", lineHeight: 1.05, letterSpacing: "-2px", marginBottom: 24, animation: "fadeUp .6s ease .1s both", maxWidth: 900 }}>
          Verkauf deine Games.<br />
          <span style={{ background: "linear-gradient(135deg,#6C63FF,#00E5FF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>In 60 Sekunden.</span>
        </h1>
        <p style={{ fontSize: "clamp(16px,2.5vw,20px)", color: COLORS.muted, maxWidth: 580, lineHeight: 1.7, marginBottom: 48, animation: "fadeUp .6s ease .2s both" }}>
          Der erste KI-gestützte Marketplace für Videospiele in Deutschland. Foto machen, KI erkennt alles, sofort verkaufen. Wie Vinted – aber für Games.
        </p>
        <div style={{ animation: "fadeUp .6s ease .3s both", width: "100%", maxWidth: 480 }}>
          <EmailForm submitted={submitted} onSubmit={handleEmail} />
          <p style={{ fontSize: 12, color: COLORS.muted, marginTop: 12 }}>
            🔒 Kein Spam. <strong style={{ color: COLORS.text }}>{count.toLocaleString("de-DE")}</strong> Personen bereits auf der Warteliste.
          </p>
        </div>

        {/* Ticker */}
        <div style={{ marginTop: 80, width: "100vw", overflow: "hidden", animation: "fadeUp .6s ease .5s both" }}>
          <div style={{ display: "flex", gap: 16, animation: "slide 20s linear infinite", width: "max-content" }}>
            {[...games, ...games].map((g, i) => (
              <div key={i} style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "12px 20px", display: "flex", alignItems: "center", gap: 12, whiteSpace: "nowrap" }}>
                <span style={{ fontSize: 24 }}>{g.img}</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.text }}>{g.title}</div>
                  <div style={{ fontSize: 11, color: COLORS.muted }}>{g.platform} · {g.condition}</div>
                </div>
                <span style={{ fontWeight: 800, color: COLORS.accent, fontSize: 16, marginLeft: 8 }}>{g.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ padding: "60px 24px", borderTop: `1px solid ${COLORS.border}`, borderBottom: `1px solid ${COLORS.border}` }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 40 }}>
          {stats.map((s, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 42, background: "linear-gradient(135deg,#6C63FF,#00E5FF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{s.value}</div>
              <div style={{ fontSize: 13, color: COLORS.muted, marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: "100px 24px", maxWidth: 900, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span style={{ fontSize: 12, color: COLORS.primary, fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase" }}>So einfach geht's</span>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(32px,5vw,48px)", marginTop: 12, letterSpacing: "-1px" }}>Verkaufen war nie einfacher</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 32 }}>
          {steps.map((s, i) => (
            <div key={i} style={{ textAlign: "center", animation: `fadeUp .5s ease ${i * .1}s both` }}>
              <div style={{ width: 64, height: 64, background: "rgba(108,99,255,.15)", border: `1px solid ${COLORS.border}`, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, margin: "0 auto 20px", position: "relative" }}>
                {s.icon}
                <span style={{ position: "absolute", top: -8, right: -8, width: 22, height: 22, background: COLORS.primary, borderRadius: "50%", fontSize: 11, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span>
              </div>
              <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{s.title}</h3>
              <p style={{ fontSize: 13, color: COLORS.muted, lineHeight: 1.6 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section style={{ padding: "80px 24px", background: "rgba(255,255,255,.02)", borderTop: `1px solid ${COLORS.border}` }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span style={{ fontSize: 12, color: COLORS.accent, fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase" }}>KI-Features</span>
            <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(32px,5vw,48px)", marginTop: 12, letterSpacing: "-1px" }}>Was GameDeal anders macht</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 24 }}>
            {features.map((f, i) => (
              <div key={i} style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: 20, padding: 28, transition: "border-color .3s,transform .3s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.primary; e.currentTarget.style.transform = "translateY(-4px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.transform = "translateY(0)"; }}>
                <div style={{ fontSize: 36, marginBottom: 16 }}>{f.icon}</div>
                <h3 style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: COLORS.muted, lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LISTINGS */}
      <section style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span style={{ fontSize: 12, color: COLORS.hot, fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase" }}>Aktuelle Angebote</span>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(32px,5vw,48px)", marginTop: 12, letterSpacing: "-1px" }}>Was gerade angeboten wird</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 16 }}>
          {games.map((g, i) => <GameCard key={i} game={g} />)}
        </div>
      </section>

      {/* PRICING */}
      <section style={{ padding: "80px 24px", background: "rgba(255,255,255,.02)", borderTop: `1px solid ${COLORS.border}` }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span style={{ fontSize: 12, color: COLORS.green, fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase" }}>Preise</span>
            <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(32px,5vw,48px)", marginTop: 12, letterSpacing: "-1px" }}>Transparent & fair</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 24 }}>
            {[
              { name: "Privat", price: "0 €", period: "für immer", color: COLORS.muted, features: ["20 aktive Listings","KI-Erkennung","Käuferschutz","Basis-Analytics"], cta: "Kostenlos starten" },
              { name: "Pro", price: "4,99 €", period: "/Monat", color: COLORS.primary, highlight: true, features: ["Unlimitierte Listings","Erw. KI-Features","Preishistorie","Priority-Listings","Detaillierte Analytics"], cta: "Pro werden" },
              { name: "Business", price: "19,99 €", period: "/Monat", color: COLORS.accent, features: ["Alles aus Pro","Händler-Badge","API-Zugriff","Massenlisting","24h Support"], cta: "Händler werden" },
            ].map((plan, i) => (
              <div key={i} style={{ background: plan.highlight ? "linear-gradient(145deg,rgba(108,99,255,.15),rgba(108,99,255,.05))" : COLORS.bgCard, border: `1px solid ${plan.highlight ? COLORS.primary : COLORS.border}`, borderRadius: 24, padding: 32, position: "relative", transform: plan.highlight ? "scale(1.04)" : "scale(1)" }}>
                {plan.highlight && <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: COLORS.primary, borderRadius: 100, padding: "4px 16px", fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" }}>🔥 Beliebteste Wahl</div>}
                <h3 style={{ fontWeight: 700, fontSize: 18, marginBottom: 4, color: plan.color }}>{plan.name}</h3>
                <div style={{ marginBottom: 24 }}>
                  <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 40, color: COLORS.text }}>{plan.price}</span>
                  <span style={{ color: COLORS.muted, fontSize: 14 }}>{plan.period}</span>
                </div>
                <ul style={{ listStyle: "none", marginBottom: 28 }}>
                  {plan.features.map((f, fi) => (
                    <li key={fi} style={{ padding: "8px 0", fontSize: 14, color: COLORS.muted, borderBottom: "1px solid rgba(255,255,255,.04)", display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ color: COLORS.green, fontSize: 12 }}>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <button style={{ width: "100%", background: plan.highlight ? "linear-gradient(135deg,#6C63FF,#9C63FF)" : "rgba(255,255,255,.05)", border: plan.highlight ? "none" : `1px solid ${COLORS.border}`, borderRadius: 12, padding: 12, color: COLORS.text, fontWeight: 700, cursor: "pointer", fontSize: 14 }}>{plan.cta}</button>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", marginTop: 32, fontSize: 13, color: COLORS.muted }}>
            + Käuferschutzpaket: <strong style={{ color: COLORS.text }}>6% des Kaufpreises</strong> – zahlt der Käufer. Verkäufer zahlen immer nichts.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ padding: "100px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <div style={{ fontSize: 64, marginBottom: 24, animation: "float 4s ease-in-out infinite" }}>🎮</div>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(36px,6vw,60px)", letterSpacing: "-1.5px", marginBottom: 16 }}>Bereit zum Spielen?</h2>
          <p style={{ color: COLORS.muted, fontSize: 18, marginBottom: 40, lineHeight: 1.7 }}>
            Trag dich jetzt in die Warteliste ein und erhalte als Erste/r Zugang zur Beta.
          </p>
          <div style={{ maxWidth: 480, margin: "0 auto" }}>
            <EmailForm submitted={submitted} onSubmit={handleEmail} />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: `1px solid ${COLORS.border}`, padding: "28px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16, marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 28, height: 28, background: "linear-gradient(135deg,#6C63FF,#00E5FF)", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🎮</div>
            <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 16 }}>GameDeal</span>
          </div>
          <div style={{ display: "flex", gap: 20 }}>
            {["TikTok", "Instagram", "Discord"].map(s => (
              <a key={s} href="#" style={{ color: COLORS.muted, fontSize: 13, textDecoration: "none" }}
                onMouseEnter={e => e.target.style.color = COLORS.text} onMouseLeave={e => e.target.style.color = COLORS.muted}>{s}</a>
            ))}
          </div>
        </div>

        {/* Legal links */}
        <div style={{ borderTop: `1px solid rgba(255,255,255,.06)`, paddingTop: 16, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ color: COLORS.muted, fontSize: 12 }}>
            © 2026 GameDeal · Made in Dortmund 🟡⚫ · Konzept Beta-Phase
          </p>
          <div style={{ display: "flex", gap: 20 }}>
            <a href="#" className="legal-link" onClick={openModal("datenschutz")}>Datenschutz</a>
            <a href="#" className="legal-link" onClick={openModal("agb")}>AGB</a>
            <a href="#" className="legal-link" onClick={openModal("impressum")}>Impressum</a>
          </div>
        </div>

        {/* DSGVO notice */}
        <div style={{ marginTop: 16, padding: "10px 16px", background: "rgba(108,99,255,.06)", border: "1px solid rgba(108,99,255,.15)", borderRadius: 8 }}>
          <p style={{ fontSize: 11, color: COLORS.muted, textAlign: "center" }}>
            Mit der Anmeldung zur Warteliste stimmst du der Verarbeitung deiner E-Mail-Adresse gemäß unserer{" "}
            <a href="#" onClick={openModal("datenschutz")} style={{ color: COLORS.primary, textDecoration: "none" }}>Datenschutzerklärung</a> zu.
          </p>
        </div>
      </footer>
    </div>
  );
}
