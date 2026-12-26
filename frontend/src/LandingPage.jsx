import { useState } from "react";
import {
  ShieldCheck,
  QrCode,
  MapPin,
  FileSpreadsheet,
  Smartphone,
  ArrowRight,
  BarChart3,
  Check,
  Clock,
  Mail,
  Phone,
  Building2,
  Send,
  Sparkles,
  CheckCircle2,
  Layers,
  Activity,
} from "lucide-react";

export default function LandingPage({ onEnterTerminal, onEnterPortal }) {
  const [billing, setBilling] = useState("yearly"); // monthly | yearly
  const [contactSent, setContactSent] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", phone: "", message: "" });

  const handleContact = (e) => {
    e.preventDefault();
    setContactSent(true);
    setForm({ name: "", company: "", phone: "", message: "" });
    setTimeout(() => setContactSent(false), 4500);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const plans = [
    {
      name: "Başlangıç",
      desc: "Küçük ekipler, kafe, ofis ve atölyeler için ideal.",
      monthly: 490,
      yearly: 390,
      badge: null,
      features: [
        "10 personele kadar kullanım",
        "30 sn dinamik TOTP QR terminali",
        "Tek cihaz kilidi (kopya koruması)",
        "Günlük & aylık Excel (.xlsx) raporu",
        "E-posta & WhatsApp destek",
      ],
    },
    {
      name: "Profesyonel",
      desc: "Büyüyen işletmeler, şubeli yapılar ve fabrikalar için.",
      monthly: 990,
      yearly: 790,
      badge: "En Çok Tercih Edilen",
      features: [
        "50 personele kadar kullanım",
        "GPS Geofencing (konum doğrulama)",
        "Sınırsız vardiya & tolerans tanımı",
        "Canlı istatistik & geç kalma grafikleri",
        "Yönetim & Rapor Portalı",
        "Öncelikli telefon desteği",
      ],
    },
    {
      name: "Kurumsal",
      desc: "Çok şubeli firmalar ve yüksek personel sayılı yapılar.",
      monthly: 1990,
      yearly: 1590,
      badge: "Sınırsız",
      features: [
        "Sınırsız personel & şube",
        "Özel alan adı / kurumsal marka",
        "Gelişmiş API & muhasebe entegrasyonu",
        "Özel sunucu & yedekleme garantisi",
        "7/24 özel müşteri temsilcisi",
      ],
    },
  ];

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "12px",
    border: "1px solid var(--card-border, rgba(255,255,255,0.12))",
    background: "var(--item-bg, rgba(15,23,42,0.75))",
    color: "var(--text, #f8fafc)",
    fontSize: "14px",
    fontFamily: "inherit",
    outline: "none",
    boxSizing: "border-box",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at 12% 8%, rgba(56,189,248,0.14), transparent 38%), radial-gradient(circle at 88% 12%, rgba(16,185,129,0.14), transparent 38%), #0b1120",
        color: "#f8fafc",
        fontFamily: "inherit",
        overflowX: "hidden",
      }}
    >
      {/* ÜST NAVBAR */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "rgba(11, 17, 32, 0.8)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "14px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "16px",
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "11px",
                background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 0 20px rgba(16, 185, 129, 0.35)",
              }}
            >
              <ShieldCheck size={20} color="#fff" />
            </div>
            <div>
              <div style={{ fontSize: "20px", fontWeight: 800, letterSpacing: "-0.5px" }}>
                Shift<span style={{ color: "#10b981" }}>X</span>
              </div>
              <div style={{ fontSize: "10px", color: "#94a3b8", fontWeight: 700, letterSpacing: "1px" }}>
                KURUMSAL PDKS
              </div>
            </div>
          </div>

          <nav style={{ display: "flex", gap: "24px", fontSize: "14px", fontWeight: 600, color: "#cbd5e1" }}>
            <button onClick={() => scrollTo("ozellikler")} style={{ background: "none", border: "none", cursor: "pointer", color: "inherit", font: "inherit" }}>
              Özellikler
            </button>
            <button onClick={() => scrollTo("fiyatlar")} style={{ background: "none", border: "none", cursor: "pointer", color: "inherit", font: "inherit" }}>
              Fiyatlar
            </button>
            <button onClick={() => scrollTo("iletisim")} style={{ background: "none", border: "none", cursor: "pointer", color: "inherit", font: "inherit" }}>
              İletişim
            </button>
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button onClick={onEnterPortal} className="icon-btn" style={{ padding: "9px 16px" }}>
              Rapor Paneli
            </button>
            <button
              onClick={onEnterTerminal}
              className="icon-btn"
              style={{
                padding: "9px 18px",
                background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                color: "#fff",
                borderColor: "transparent",
                fontWeight: 700,
              }}
            >
              Terminal Aç
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "72px 24px 64px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "48px",
            alignItems: "center",
          }}
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "6px 14px",
                borderRadius: "999px",
                background: "rgba(56, 189, 248, 0.12)",
                border: "1px solid rgba(56, 189, 248, 0.3)",
                color: "#38bdf8",
                fontSize: "12px",
                fontWeight: 700,
                marginBottom: "22px",
              }}
            >
              <Sparkles size={14} /> Bulut Tabanlı PDKS & Puantaj Sistemi
            </div>

            <h1
              style={{
                fontSize: "clamp(34px, 5vw, 54px)",
                fontWeight: 900,
                lineHeight: 1.08,
                letterSpacing: "-1.4px",
                marginBottom: "20px",
              }}
            >
              Personel takibini{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #38bdf8 0%, #10b981 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                tek ekrandan
              </span>{" "}
              yönetin.
            </h1>

            <p style={{ fontSize: "16px", lineHeight: 1.65, color: "#94a3b8", marginBottom: "30px", maxWidth: "520px" }}>
              Kart veya parmak izi cihazı almadan, mevcut tablet veya bilgisayarınızı 10 saniyede{" "}
              <strong style={{ color: "#e2e8f0" }}>dinamik QR terminale</strong> dönüştürün. GPS
              doğrulama, tek cihaz kilidi ve anlık Excel puantaj raporları elinizin altında.
            </p>

            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <button
                onClick={() => scrollTo("fiyatlar")}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "13px 24px",
                  borderRadius: "12px",
                  background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                  border: "none",
                  color: "#fff",
                  fontSize: "15px",
                  fontWeight: 700,
                  cursor: "pointer",
                  boxShadow: "0 10px 26px rgba(16, 185, 129, 0.28)",
                }}
              >
                Paketleri İncele <ArrowRight size={18} />
              </button>
              <button
                onClick={onEnterTerminal}
                className="icon-btn"
                style={{ padding: "13px 22px", fontSize: "15px", borderRadius: "12px" }}
              >
                <QrCode size={18} color="#38bdf8" /> QR Terminali Başlat
              </button>
            </div>

            <div style={{ display: "flex", gap: "20px", marginTop: "32px", flexWrap: "wrap", fontSize: "13px", color: "#cbd5e1" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <CheckCircle2 size={16} color="#10b981" /> Donanım masrafı yok
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <CheckCircle2 size={16} color="#38bdf8" /> 2 dakikada kurulum
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <CheckCircle2 size={16} color="#a78bfa" /> Çoklu şube desteği
              </span>
            </div>
          </div>

          {/* Sağ Panel Önizlemesi (İçerideki Glass Card stiliyle birebir) */}
          <div
            className="glass-card"
            style={{
              padding: "24px",
              borderRadius: "22px",
              background: "rgba(15, 23, 42, 0.72)",
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "0 24px 60px rgba(0,0,0,0.4)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
              <div>
                <div style={{ fontSize: "11px", color: "#94a3b8", fontWeight: 600 }}>CANLI PANEL ÖNİZLEME</div>
                <div style={{ fontSize: "18px", fontWeight: 800, marginTop: "2px" }}>Yıldız Teknoloji A.Ş.</div>
              </div>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  padding: "5px 12px",
                  borderRadius: "999px",
                  background: "rgba(16,185,129,0.14)",
                  color: "#34d399",
                  border: "1px solid rgba(16,185,129,0.3)",
                }}
              >
                ● 42/45 Aktif
              </span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px", marginBottom: "18px" }}>
              <div style={{ padding: "14px", borderRadius: "14px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div style={{ fontSize: "11px", color: "#94a3b8" }}>Zamanında</div>
                <div style={{ fontSize: "22px", fontWeight: 800, color: "#10b981", marginTop: "4px" }}>%94</div>
              </div>
              <div style={{ padding: "14px", borderRadius: "14px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div style={{ fontSize: "11px", color: "#94a3b8" }}>Geç Kalan</div>
                <div style={{ fontSize: "22px", fontWeight: 800, color: "#f59e0b", marginTop: "4px" }}>3</div>
              </div>
              <div style={{ padding: "14px", borderRadius: "14px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div style={{ fontSize: "11px", color: "#94a3b8" }}>Çıkış</div>
                <div style={{ fontSize: "22px", fontWeight: 800, color: "#38bdf8", marginTop: "4px" }}>18</div>
              </div>
            </div>

            {/* Grafik */}
            <div style={{ padding: "16px", borderRadius: "16px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", marginBottom: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#cbd5e1", marginBottom: "14px" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "6px", fontWeight: 600 }}>
                  <Activity size={14} color="#38bdf8" /> Haftalık Devamlılık
                </span>
                <span style={{ color: "#10b981", fontWeight: 700 }}>+4.2%</span>
              </div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: "10px", height: "90px" }}>
                {[
                  { d: "Pzt", h: 78, c: "rgba(56,189,248,0.65)" },
                  { d: "Sal", h: 90, c: "rgba(56,189,248,0.85)" },
                  { d: "Çar", h: 82, c: "rgba(167,139,250,0.75)" },
                  { d: "Per", h: 96, c: "linear-gradient(180deg,#34d399,#059669)" },
                  { d: "Cum", h: 88, c: "rgba(56,189,248,0.8)" },
                  { d: "Cmt", h: 72, c: "rgba(148,163,184,0.5)" },
                ].map((b, i) => (
                  <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", height: "100%", justifyContent: "flex-end" }}>
                    <div style={{ width: "100%", height: `${b.h}%`, borderRadius: "6px 6px 2px 2px", background: b.c }} />
                    <span style={{ fontSize: "10px", color: "#94a3b8" }}>{b.d}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 14px", borderRadius: "12px", background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.22)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{ width: "32px", height: "32px", borderRadius: "9px", background: "rgba(16,185,129,0.2)", color: "#34d399", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "12px" }}>
                  AY
                </div>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 700 }}>Ahmet Yılmaz</div>
                  <div style={{ fontSize: "11px", color: "#94a3b8" }}>Giriş onaylandı • GPS: 14m</div>
                </div>
              </div>
              <span style={{ fontSize: "12px", fontWeight: 700, color: "#34d399", fontFamily: "'JetBrains Mono', monospace" }}>08:57</span>
            </div>
          </div>
        </div>
      </section>

      {/* İSTATİSTİK BANDI */}
      <section style={{ borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(15,23,42,0.45)", padding: "32px 24px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "20px", textAlign: "center" }}>
          {[
            { num: "250+", label: "Aktif İşletme & Şube", color: "#38bdf8" },
            { num: "14.000+", label: "Günlük QR Okutma", color: "#10b981" },
            { num: "%99.9", label: "Kesintisiz Çalışma", color: "#a78bfa" },
            { num: "0 TL", label: "Ek Donanım Maliyeti", color: "#f59e0b" },
          ].map((s, i) => (
            <div key={i}>
              <div style={{ fontSize: "28px", fontWeight: 900, color: s.color }}>{s.num}</div>
              <div style={{ fontSize: "13px", color: "#94a3b8", marginTop: "4px" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ÖZELLİKLER */}
      <section id="ozellikler" style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 24px" }}>
        <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto 48px" }}>
          <h2 style={{ fontSize: "clamp(26px, 3.5vw, 36px)", fontWeight: 800, letterSpacing: "-0.8px" }}>
            İhtiyacınız olan her şey <span style={{ color: "#38bdf8" }}>tek panelde</span>
          </h2>
          <p style={{ color: "#94a3b8", fontSize: "15px", marginTop: "10px" }}>
            Modern işletmeler için tasarlanmış hızlı, güvenli ve rapor odaklı mimari.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "18px" }}>
          {[
            { icon: <Clock size={21} color="#10b981" />, bg: "rgba(16,185,129,0.12)", title: "30 Saniyelik Dinamik QR", desc: "Ekrandaki QR kod her 30 saniyede bir kriptografik olarak yenilenir, fotoğraf hilesini önler." },
            { icon: <Smartphone size={21} color="#38bdf8" />, bg: "rgba(56,189,248,0.12)", title: "Tek Cihaz Kilidi", desc: "Her personel yalnızca kendi telefonuna tanımlanır; başkasının yerine okutma engellenir." },
            { icon: <MapPin size={21} color="#f59e0b" />, bg: "rgba(245,158,11,0.12)", title: "GPS Geofencing", desc: "Belirlediğiniz iş yeri koordinatının dışındaki hiçbir konumdan giriş-çıkış onaylanmaz." },
            { icon: <FileSpreadsheet size={21} color="#34d399" />, bg: "rgba(52,211,153,0.12)", title: "Tek Tıkla Excel Puantaj", desc: "Giriş, çıkış ve geç kalma verilerini renkli ve muhasebeye hazır .xlsx olarak indirin." },
            { icon: <BarChart3 size={21} color="#a78bfa" />, bg: "rgba(167,139,250,0.12)", title: "Canlı Rapor & Grafikler", desc: "Personel bazlı zamanında gelme ve geç kalma oranlarını portaldan anlık takip edin." },
            { icon: <Layers size={21} color="#fb7185" />, bg: "rgba(251,113,133,0.12)", title: "Vardiya & Tolerans", desc: "Sabah, akşam veya gece vardiyaları tanımlayıp geç kalma toleransını dakikasına göre ayarlayın." },
          ].map((f, i) => (
            <div key={i} className="glass-card" style={{ padding: "24px", borderRadius: "18px", background: "rgba(15,23,42,0.6)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: f.bg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: "17px", fontWeight: 700, marginBottom: "8px" }}>{f.title}</h3>
              <p style={{ fontSize: "13px", color: "#94a3b8", lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FİYATLANDIRMA */}
      <section id="fiyatlar" style={{ background: "rgba(15,23,42,0.45)", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "80px 24px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", maxWidth: "580px", margin: "0 auto 40px" }}>
            <h2 style={{ fontSize: "clamp(26px, 3.5vw, 36px)", fontWeight: 800, letterSpacing: "-0.8px" }}>
              Şeffaf <span style={{ color: "#10b981" }}>Fiyatlandırma</span>
            </h2>
            <p style={{ color: "#94a3b8", fontSize: "15px", marginTop: "8px" }}>
              Cihaz ücreti, kurulum bedeli veya gizli sözleşme yok.
            </p>

            <div style={{ display: "inline-flex", background: "rgba(255,255,255,0.06)", padding: "4px", borderRadius: "12px", marginTop: "22px", gap: "4px", border: "1px solid rgba(255,255,255,0.08)" }}>
              <button
                onClick={() => setBilling("monthly")}
                style={{ padding: "8px 16px", borderRadius: "9px", border: "none", fontWeight: 700, fontSize: "13px", cursor: "pointer", background: billing === "monthly" ? "#1e293b" : "transparent", color: billing === "monthly" ? "#fff" : "#94a3b8" }}
              >
                Aylık
              </button>
              <button
                onClick={() => setBilling("yearly")}
                style={{ padding: "8px 16px", borderRadius: "9px", border: "none", fontWeight: 700, fontSize: "13px", cursor: "pointer", background: billing === "yearly" ? "#10b981" : "transparent", color: billing === "yearly" ? "#fff" : "#94a3b8" }}
              >
                Yıllık (%20 İndirim)
              </button>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px", alignItems: "stretch" }}>
            {plans.map((p, idx) => {
              const isPop = idx === 1;
              const price = billing === "yearly" ? p.yearly : p.monthly;
              return (
                <div
                  key={p.name}
                  className="glass-card"
                  style={{
                    padding: "30px 26px",
                    borderRadius: "20px",
                    background: isPop ? "linear-gradient(180deg, rgba(16,185,129,0.12) 0%, rgba(15,23,42,0.85) 100%)" : "rgba(15,23,42,0.65)",
                    border: isPop ? "1px solid rgba(16,185,129,0.45)" : "1px solid rgba(255,255,255,0.08)",
                    position: "relative",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  {p.badge && (
                    <span style={{ position: "absolute", top: "-11px", right: "22px", padding: "4px 12px", borderRadius: "999px", background: isPop ? "#10b981" : "#38bdf8", color: "#0b1120", fontSize: "11px", fontWeight: 800 }}>
                      {p.badge}
                    </span>
                  )}
                  <h3 style={{ fontSize: "20px", fontWeight: 800 }}>{p.name}</h3>
                  <p style={{ fontSize: "13px", color: "#94a3b8", marginTop: "6px", minHeight: "36px" }}>{p.desc}</p>
                  <div style={{ margin: "22px 0", display: "flex", alignItems: "baseline", gap: "6px" }}>
                    <span style={{ fontSize: "38px", fontWeight: 900 }}>{price}₺</span>
                    <span style={{ fontSize: "14px", color: "#94a3b8" }}>/ ay</span>
                  </div>
                  <button
                    onClick={() => scrollTo("iletisim")}
                    style={{
                      width: "100%",
                      padding: "12px",
                      borderRadius: "11px",
                      border: isPop ? "none" : "1px solid rgba(255,255,255,0.15)",
                      background: isPop ? "#10b981" : "rgba(255,255,255,0.06)",
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: "14px",
                      cursor: "pointer",
                      marginBottom: "22px",
                    }}
                  >
                    Hemen Başvur
                  </button>
                  <div style={{ display: "flex", flexDirection: "column", gap: "11px", fontSize: "13px", color: "#cbd5e1" }}>
                    {p.features.map((feat, fi) => (
                      <div key={fi} style={{ display: "flex", alignItems: "center", gap: "9px" }}>
                        <Check size={16} color={isPop ? "#34d399" : "#38bdf8"} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* İLETİŞİM */}
      <section id="iletisim" style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "44px", alignItems: "start" }}>
          <div>
            <h2 style={{ fontSize: "clamp(26px, 3.5vw, 36px)", fontWeight: 800, letterSpacing: "-0.8px" }}>
              Şirketiniz için <span style={{ color: "#38bdf8" }}>lisans kodu</span> alın
            </h2>
            <p style={{ color: "#94a3b8", fontSize: "15px", lineHeight: 1.65, marginTop: "12px", marginBottom: "28px" }}>
              Formu doldurun, ekibimiz aynı gün içinde şirketinize özel kurulumu yapıp lisans kodunuzu iletsin.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ width: "42px", height: "42px", borderRadius: "11px", background: "rgba(56,189,248,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Mail size={19} color="#38bdf8" />
                </div>
                <div>
                  <div style={{ fontSize: "12px", color: "#94a3b8" }}>E-posta</div>
                  <div style={{ fontSize: "14px", fontWeight: 700 }}>satis@shiftx.com.tr</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ width: "42px", height: "42px", borderRadius: "11px", background: "rgba(16,185,129,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Phone size={19} color="#10b981" />
                </div>
                <div>
                  <div style={{ fontSize: "12px", color: "#94a3b8" }}>Satış & Destek</div>
                  <div style={{ fontSize: "14px", fontWeight: 700 }}>+90 (212) 000 00 00</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ width: "42px", height: "42px", borderRadius: "11px", background: "rgba(167,139,250,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Building2 size={19} color="#a78bfa" />
                </div>
                <div>
                  <div style={{ fontSize: "12px", color: "#94a3b8" }}>Merkez</div>
                  <div style={{ fontSize: "14px", fontWeight: 700 }}>İstanbul, Türkiye</div>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleContact} className="glass-card" style={{ padding: "28px", borderRadius: "20px", background: "rgba(15,23,42,0.7)", border: "1px solid rgba(255,255,255,0.09)", display: "flex", flexDirection: "column", gap: "12px" }}>
            <h3 style={{ fontSize: "19px", fontWeight: 700, marginBottom: "4px" }}>Demo & Teklif Talep Formu</h3>
            {contactSent && (
              <div style={{ padding: "11px 14px", borderRadius: "10px", background: "rgba(16,185,129,0.14)", border: "1px solid rgba(16,185,129,0.35)", color: "#34d399", fontSize: "13px", fontWeight: 600 }}>
                Talebiniz alındı! Ekibimiz en kısa sürede sizinle iletişime geçecek.
              </div>
            )}
            <input type="text" placeholder="Adınız Soyadınız" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={inputStyle} required />
            <input type="text" placeholder="Şirket / İşletme Adı" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} style={inputStyle} required />
            <input type="tel" placeholder="Telefon Numaranız" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} style={inputStyle} required />
            <textarea rows={3} placeholder="Personel sayınız veya sormak istedikleriniz..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={{ ...inputStyle, resize: "vertical" }} />
            <button
              type="submit"
              style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "13px", borderRadius: "12px", background: "linear-gradient(135deg, #10b981 0%, #059669 100%)", border: "none", color: "#fff", fontSize: "14px", fontWeight: 700, cursor: "pointer", marginTop: "4px" }}
            >
              <Send size={16} /> Teklif Talebini Gönder
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.08)", padding: "28px 24px", color: "#94a3b8" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "14px", fontSize: "13px" }}>
          <div style={{ color: "#fff", fontWeight: 800, fontSize: "16px" }}>
            Shift<span style={{ color: "#10b981" }}>X</span>
          </div>
          <div>© 2026 ShiftX Kurumsal PDKS Sistemleri. Tüm hakları saklıdır.</div>
          <div style={{ display: "flex", gap: "16px" }}>
            <button onClick={onEnterTerminal} style={{ background: "none", border: "none", color: "#cbd5e1", cursor: "pointer", font: "inherit" }}>QR Terminali</button>
            <button onClick={onEnterPortal} style={{ background: "none", border: "none", color: "#cbd5e1", cursor: "pointer", font: "inherit" }}>Rapor Portalı</button>
          </div>
        </div>
      </footer>
    </div>
  );
}