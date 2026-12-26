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
  Zap,
  Clock,
  Users,
  Mail,
  Phone,
  Building2,
  Send,
  Star,
  Sparkles,
  CheckCircle2,
  Layers,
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

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const inputStyle = {
    width: "100%",
    padding: "13px 15px",
    borderRadius: "12px",
    border: "1px solid #e2e8f0",
    background: "#f8fafc",
    color: "#0f172a",
    fontSize: "14px",
    fontFamily: "inherit",
    outline: "none",
    boxSizing: "border-box",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#ffffff",
        color: "#0f172a",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        overflowX: "hidden",
      }}
    >
      {/* ÜST NAVBAR */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(14px)",
          borderBottom: "1px solid #e2e8f0",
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
                background: "linear-gradient(135deg, #4f46e5 0%, #2563eb 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 8px 20px rgba(79, 70, 229, 0.28)",
              }}
            >
              <ShieldCheck size={20} color="#fff" />
            </div>
            <div style={{ fontSize: "21px", fontWeight: 900, letterSpacing: "-0.5px", color: "#0f172a" }}>
              Shift<span style={{ color: "#4f46e5" }}>X</span>
            </div>
          </div>

          <nav style={{ display: "flex", gap: "24px", fontSize: "14px", fontWeight: 600, color: "#475569" }}>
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
            <button
              onClick={onEnterPortal}
              style={{
                padding: "9px 16px",
                borderRadius: "10px",
                background: "#f1f5f9",
                border: "1px solid #e2e8f0",
                color: "#0f172a",
                fontWeight: 600,
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              Rapor Paneli
            </button>
            <button
              onClick={onEnterTerminal}
              style={{
                padding: "9px 18px",
                borderRadius: "10px",
                background: "linear-gradient(135deg, #4f46e5 0%, #2563eb 100%)",
                border: "none",
                color: "#fff",
                fontWeight: 700,
                fontSize: "13px",
                cursor: "pointer",
                boxShadow: "0 8px 18px rgba(79, 70, 229, 0.28)",
              }}
            >
              Terminal Aç
            </button>
          </div>
        </div>
      </header>

      {/* HERO BÖLÜMÜ */}
      <section
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(79,70,229,0.14), transparent), radial-gradient(ellipse 50% 40% at 85% 30%, rgba(16,185,129,0.10), transparent), #ffffff",
          padding: "76px 24px 70px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "52px",
            alignItems: "center",
          }}
        >
          {/* Sol Alan */}
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "6px 14px",
                borderRadius: "999px",
                background: "#eef2ff",
                border: "1px solid #c7d2fe",
                color: "#4338ca",
                fontSize: "12px",
                fontWeight: 700,
                marginBottom: "22px",
              }}
            >
              <Sparkles size={14} /> Yeni Nesil Bulut PDKS & Puantaj Platformu
            </div>

            <h1
              style={{
                fontSize: "clamp(36px, 5vw, 56px)",
                fontWeight: 900,
                lineHeight: 1.07,
                letterSpacing: "-1.5px",
                color: "#0f172a",
                marginBottom: "20px",
              }}
            >
              Ekibinizin mesaisini{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #4f46e5 0%, #0ea5e9 55%, #10b981 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                zahmetsiz ve net
              </span>{" "}
              yönetin.
            </h1>

            <p style={{ fontSize: "17px", lineHeight: 1.65, color: "#475569", marginBottom: "30px", maxWidth: "520px" }}>
              Kart basma cihazlarına ve parmak izi makinelerine binlerce lira ödemeyin. ShiftX ile
              herhangi bir tablet veya bilgisayarı 10 saniyede <b>QR terminale</b> çevirin; giriş-çıkış,
              geç kalma ve Excel puantajınızı tek ekrandan takip edin.
            </p>

            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <button
                onClick={() => scrollTo("fiyatlar")}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "14px 26px",
                  borderRadius: "13px",
                  background: "linear-gradient(135deg, #4f46e5 0%, #2563eb 100%)",
                  border: "none",
                  color: "#fff",
                  fontSize: "15px",
                  fontWeight: 700,
                  cursor: "pointer",
                  boxShadow: "0 12px 28px rgba(79, 70, 229, 0.3)",
                }}
              >
                Paketleri İncele <ArrowRight size={18} />
              </button>
              <button
                onClick={onEnterTerminal}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "14px 24px",
                  borderRadius: "13px",
                  background: "#fff",
                  border: "1px solid #cbd5e1",
                  color: "#0f172a",
                  fontSize: "15px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                <QrCode size={18} color="#4f46e5" /> QR Terminali Başlat
              </button>
            </div>

            <div style={{ display: "flex", gap: "22px", marginTop: "32px", flexWrap: "wrap", fontSize: "13px", color: "#475569", fontWeight: 500 }}>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <CheckCircle2 size={16} color="#10b981" /> Donanım masrafı yok
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <CheckCircle2 size={16} color="#10b981" /> 2 dakikada kurulum
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <CheckCircle2 size={16} color="#10b981" /> İstediğin an iptal
              </span>
            </div>
          </div>

          {/* Sağ Modern Dashboard Önizleme Kartı */}
          <div style={{ position: "relative" }}>
            <div
              style={{
                background: "#ffffff",
                borderRadius: "24px",
                border: "1px solid #e2e8f0",
                padding: "24px",
                boxShadow: "0 25px 60px rgba(15, 23, 42, 0.08), 0 4px 16px rgba(79, 70, 229, 0.06)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <div>
                  <div style={{ fontSize: "12px", color: "#64748b", fontWeight: 600 }}>Canlı Özet • Bugün</div>
                  <div style={{ fontSize: "20px", fontWeight: 800, color: "#0f172a" }}>Yıldız Teknoloji A.Ş.</div>
                </div>
                <span style={{ padding: "5px 12px", borderRadius: "999px", background: "#ecfdf5", color: "#059669", fontSize: "12px", fontWeight: 700 }}>
                  ● 42/45 Ofiste
                </span>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", marginBottom: "20px" }}>
                <div style={{ padding: "14px", borderRadius: "14px", background: "#f8fafc", border: "1px solid #e2e8f0" }}>
                  <div style={{ fontSize: "11px", color: "#64748b", fontWeight: 600 }}>Zamanında</div>
                  <div style={{ fontSize: "22px", fontWeight: 800, color: "#10b981", marginTop: "4px" }}>%94</div>
                </div>
                <div style={{ padding: "14px", borderRadius: "14px", background: "#f8fafc", border: "1px solid #e2e8f0" }}>
                  <div style={{ fontSize: "11px", color: "#64748b", fontWeight: 600 }}>Geç Kalan</div>
                  <div style={{ fontSize: "22px", fontWeight: 800, color: "#f59e0b", marginTop: "4px" }}>3</div>
                </div>
                <div style={{ padding: "14px", borderRadius: "14px", background: "#f8fafc", border: "1px solid #e2e8f0" }}>
                  <div style={{ fontSize: "11px", color: "#64748b", fontWeight: 600 }}>Çıkış Yapan</div>
                  <div style={{ fontSize: "22px", fontWeight: 800, color: "#4f46e5", marginTop: "4px" }}>18</div>
                </div>
              </div>

              {/* Renkli Haftalık Grafik */}
              <div style={{ padding: "16px", borderRadius: "16px", background: "#f8fafc", border: "1px solid #e2e8f0", marginBottom: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", fontWeight: 700, color: "#334155", marginBottom: "14px" }}>
                  <span>Haftalık Devamlılık Oranı</span>
                  <span style={{ color: "#4f46e5" }}>+4.2% bu hafta</span>
                </div>
                <div style={{ display: "flex", alignItems: "flex-end", gap: "10px", height: "100px" }}>
                  {[
                    { d: "Pzt", h: 78, c: "#6366f1" },
                    { d: "Sal", h: 90, c: "#4f46e5" },
                    { d: "Çar", h: 82, c: "#0ea5e9" },
                    { d: "Per", h: 96, c: "#10b981" },
                    { d: "Cum", h: 88, c: "#6366f1" },
                    { d: "Cmt", h: 70, c: "#38bdf8" },
                  ].map((bar, i) => (
                    <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", height: "100%", justifyContent: "flex-end" }}>
                      <div
                        style={{
                          width: "100%",
                          height: `${bar.h}%`,
                          borderRadius: "8px 8px 4px 4px",
                          background: bar.c,
                          opacity: 0.9,
                        }}
                      />
                      <span style={{ fontSize: "11px", color: "#64748b", fontWeight: 600 }}>{bar.d}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Son Hareket */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 14px", borderRadius: "12px", background: "#eef2ff", border: "1px solid #c7d2fe" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{ width: "32px", height: "32px", borderRadius: "9px", background: "#4f46e5", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "12px" }}>
                    AY
                  </div>
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a" }}>Ahmet Yılmaz</div>
                    <div style={{ fontSize: "11px", color: "#4338ca" }}>Giriş onaylandı • GPS: 14m</div>
                  </div>
                </div>
                <span style={{ fontSize: "12px", fontWeight: 700, color: "#4338ca" }}>08:57</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GÜVEN / İSTATİSTİK BANDI */}
      <section style={{ borderTop: "1px solid #f1f5f9", borderBottom: "1px solid #f1f5f9", background: "#f8fafc", padding: "36px 24px" }}>
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "24px",
            textAlign: "center",
          }}
        >
          {[
            { num: "250+", label: "Aktif İşletme & Şube" },
            { num: "14.000+", label: "Günlük QR Okutma" },
            { num: "%99.9", label: "Kesintisiz Çalışma" },
            { num: "0 TL", label: "Ek Donanım Maliyeti" },
          ].map((s, i) => (
            <div key={i}>
              <div style={{ fontSize: "30px", fontWeight: 900, color: "#4f46e5", letterSpacing: "-1px" }}>{s.num}</div>
              <div style={{ fontSize: "13px", color: "#64748b", fontWeight: 600, marginTop: "4px" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ÖZELLİKLER */}
      <section id="ozellikler" style={{ maxWidth: "1200px", margin: "0 auto", padding: "84px 24px" }}>
        <div style={{ textAlign: "center", maxWidth: "620px", margin: "0 auto 52px" }}>
          <span style={{ color: "#4f46e5", fontSize: "13px", fontWeight: 800, letterSpacing: "1px", textTransform: "uppercase" }}>
            Özellikler
          </span>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 900, letterSpacing: "-1px", marginTop: "10px", color: "#0f172a" }}>
            İhtiyacınız olan her şey tek platformda
          </h2>
          <p style={{ color: "#64748b", fontSize: "16px", marginTop: "12px", lineHeight: 1.6 }}>
            Hileye kapalı giriş-çıkış, otomatik vardiya hesabı ve saniyeler içinde hazır muhasebe raporu.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "20px" }}>
          {[
            {
              icon: <Clock size={22} color="#4f46e5" />,
              bg: "#eef2ff",
              title: "30 Saniyelik Dinamik QR",
              desc: "Ekrandaki QR kod her 30 saniyede bir değişir. Fotoğraf çekip WhatsApp'tan atma dönemi biter.",
            },
            {
              icon: <Smartphone size={22} color="#0284c7" />,
              bg: "#e0f2fe",
              title: "Tek Cihaz Kilidi",
              desc: "Personel yalnızca kendi kayıtlı telefonundan giriş yapabilir; arkadaşının yerine okutma engellenir.",
            },
            {
              icon: <MapPin size={22} color="#d97706" />,
              bg: "#fef3c7",
              title: "GPS Konum Doğrulama",
              desc: "Ofis veya şube konumunuzu belirleyin; sadece belirlediğiniz metre sınırı içindeyken okutma kabul edilsin.",
            },
            {
              icon: <FileSpreadsheet size={22} color="#059669" />,
              bg: "#d1fae5",
              title: "Tek Tıkla Excel Puantaj",
              desc: "Tüm giriş-çıkış ve geç kalma detaylarını renkli, düzenlenmiş ve muhasebeye hazır .xlsx olarak indirin.",
            },
            {
              icon: <BarChart3 size={22} color="#7c3aed" />,
              bg: "#ede9fe",
              title: "Canlı Rapor & Grafikler",
              desc: "Personel bazlı zamanında gelme ve geç kalma oranlarını anlık grafiklerle izleyin.",
            },
            {
              icon: <Layers size={22} color="#e11d48" />,
              bg: "#ffe4e6",
              title: "Vardiya & Tolerans Yönetimi",
              desc: "Sabah, akşam veya gece vardiyaları tanımlayın; geç kalma toleransını dakikasına kadar ayarlayın.",
            },
          ].map((f, i) => (
            <div
              key={i}
              style={{
                padding: "28px",
                borderRadius: "20px",
                border: "1px solid #e2e8f0",
                background: "#fff",
                boxShadow: "0 4px 16px rgba(15, 23, 42, 0.03)",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "13px",
                  background: f.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "18px",
                }}
              >
                {f.icon}
              </div>
              <h3 style={{ fontSize: "18px", fontWeight: 800, color: "#0f172a", marginBottom: "8px" }}>{f.title}</h3>
              <p style={{ fontSize: "14px", color: "#64748b", lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FİYATLANDIRMA */}
      <section id="fiyatlar" style={{ background: "#f8fafc", borderTop: "1px solid #e2e8f0", borderBottom: "1px solid #e2e8f0", padding: "84px 24px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto 36px" }}>
            <span style={{ color: "#4f46e5", fontSize: "13px", fontWeight: 800, letterSpacing: "1px", textTransform: "uppercase" }}>
              Fiyatlandırma
            </span>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 900, letterSpacing: "-1px", marginTop: "10px", color: "#0f172a" }}>
              Şeffaf ve sürprizsiz paketler
            </h2>
            <p style={{ color: "#64748b", fontSize: "16px", marginTop: "10px" }}>
              Cihaz ücreti, kurulum bedeli veya gizli sözleşme yok.
            </p>

            {/* Aylık / Yıllık Geçiş */}
            <div
              style={{
                display: "inline-flex",
                background: "#e2e8f0",
                padding: "4px",
                borderRadius: "12px",
                marginTop: "24px",
                gap: "4px",
              }}
            >
              <button
                onClick={() => setBilling("monthly")}
                style={{
                  padding: "9px 18px",
                  borderRadius: "9px",
                  border: "none",
                  fontWeight: 700,
                  fontSize: "13px",
                  cursor: "pointer",
                  background: billing === "monthly" ? "#fff" : "transparent",
                  color: billing === "monthly" ? "#0f172a" : "#475569",
                  boxShadow: billing === "monthly" ? "0 2px 6px rgba(0,0,0,0.08)" : "none",
                }}
              >
                Aylık Ödeme
              </button>
              <button
                onClick={() => setBilling("yearly")}
                style={{
                  padding: "9px 18px",
                  borderRadius: "9px",
                  border: "none",
                  fontWeight: 700,
                  fontSize: "13px",
                  cursor: "pointer",
                  background: billing === "yearly" ? "#4f46e5" : "transparent",
                  color: billing === "yearly" ? "#fff" : "#475569",
                }}
              >
                Yıllık Ödeme (%20 İndirim)
              </button>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "22px", alignItems: "stretch" }}>
            {plans.map((p, idx) => {
              const isPopular = idx === 1;
              const price = billing === "yearly" ? p.yearly : p.monthly;
              return (
                <div
                  key={p.name}
                  style={{
                    background: isPopular ? "linear-gradient(180deg, #1e1b4b 0%, #312e81 100%)" : "#fff",
                    color: isPopular ? "#fff" : "#0f172a",
                    borderRadius: "24px",
                    padding: "32px 28px",
                    border: isPopular ? "2px solid #4f46e5" : "1px solid #e2e8f0",
                    display: "flex",
                    flexDirection: "column",
                    position: "relative",
                    boxShadow: isPopular ? "0 20px 50px rgba(79, 70, 229, 0.25)" : "0 4px 14px rgba(15,23,42,0.03)",
                  }}
                >
                  {p.badge && (
                    <span
                      style={{
                        position: "absolute",
                        top: "-12px",
                        right: "24px",
                        padding: "5px 12px",
                        borderRadius: "999px",
                        background: isPopular ? "#10b981" : "#eef2ff",
                        color: isPopular ? "#fff" : "#4338ca",
                        fontSize: "11px",
                        fontWeight: 800,
                      }}
                    >
                      {p.badge}
                    </span>
                  )}

                  <h3 style={{ fontSize: "21px", fontWeight: 800 }}>{p.name}</h3>
                  <p style={{ fontSize: "13px", color: isPopular ? "#c7d2fe" : "#64748b", marginTop: "6px", minHeight: "38px" }}>
                    {p.desc}
                  </p>

                  <div style={{ margin: "24px 0", display: "flex", alignItems: "baseline", gap: "6px" }}>
                    <span style={{ fontSize: "42px", fontWeight: 900, letterSpacing: "-1.5px" }}>{price}₺</span>
                    <span style={{ fontSize: "14px", color: isPopular ? "#c7d2fe" : "#64748b" }}>/ ay</span>
                  </div>

                  <button
                    onClick={() => scrollTo("iletisim")}
                    style={{
                      width: "100%",
                      padding: "13px",
                      borderRadius: "12px",
                      border: isPopular ? "none" : "1px solid #cbd5e1",
                      background: isPopular ? "#fff" : "#f8fafc",
                      color: isPopular ? "#312e81" : "#0f172a",
                      fontSize: "14px",
                      fontWeight: 800,
                      cursor: "pointer",
                      marginBottom: "24px",
                    }}
                  >
                    Hemen Başvur
                  </button>

                  <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "14px" }}>
                    {p.features.map((feat, fi) => (
                      <div key={fi} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <Check size={17} color={isPopular ? "#34d399" : "#10b981"} />
                        <span style={{ color: isPopular ? "#e0e7ff" : "#334155" }}>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* İLETİŞİM & SATIŞ */}
      <section id="iletisim" style={{ maxWidth: "1200px", margin: "0 auto", padding: "84px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "48px", alignItems: "start" }}>
          <div>
            <span style={{ color: "#4f46e5", fontSize: "13px", fontWeight: 800, letterSpacing: "1px", textTransform: "uppercase" }}>
              İletişim & Satış
            </span>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 38px)", fontWeight: 900, letterSpacing: "-1px", marginTop: "10px", color: "#0f172a" }}>
              Şirketiniz için özel lisans kodu alın
            </h2>
            <p style={{ color: "#64748b", fontSize: "15px", lineHeight: 1.65, marginTop: "12px", marginBottom: "28px" }}>
              Formu doldurun, ekibimiz aynı gün içinde şirketinize özel kurulumu yapıp lisans kodunuzu iletsin.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: "#eef2ff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Mail size={20} color="#4f46e5" />
                </div>
                <div>
                  <div style={{ fontSize: "12px", color: "#64748b", fontWeight: 600 }}>E-posta</div>
                  <div style={{ fontSize: "15px", fontWeight: 700 }}>satis@shiftx.com.tr</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: "#ecfdf5", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Phone size={20} color="#059669" />
                </div>
                <div>
                  <div style={{ fontSize: "12px", color: "#64748b", fontWeight: 600 }}>Satış & Destek Hattı</div>
                  <div style={{ fontSize: "15px", fontWeight: 700 }}>+90 (212) 000 00 00</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: "#e0f2fe", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Building2 size={20} color="#0284c7" />
                </div>
                <div>
                  <div style={{ fontSize: "12px", color: "#64748b", fontWeight: 600 }}>Merkez</div>
                  <div style={{ fontSize: "15px", fontWeight: 700 }}>İstanbul, Türkiye</div>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleContact}
            style={{
              background: "#fff",
              border: "1px solid #e2e8f0",
              borderRadius: "24px",
              padding: "32px",
              boxShadow: "0 18px 45px rgba(15, 23, 42, 0.06)",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            <h3 style={{ fontSize: "20px", fontWeight: 800, marginBottom: "4px" }}>Ücretsiz Demo / Teklif İste</h3>
            {contactSent && (
              <div style={{ padding: "12px 14px", borderRadius: "12px", background: "#ecfdf5", border: "1px solid #a7f3d0", color: "#065f46", fontSize: "13px", fontWeight: 600 }}>
                Talebiniz alındı! Satış ekibimiz en kısa sürede sizinle iletişime geçecek.
              </div>
            )}
            <input type="text" placeholder="Adınız Soyadınız" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={inputStyle} required />
            <input type="text" placeholder="Şirket / İşletme Adı" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} style={inputStyle} required />
            <input type="tel" placeholder="Telefon Numaranız" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} style={inputStyle} required />
            <textarea rows={3} placeholder="Personel sayınız veya sormak istedikleriniz..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={{ ...inputStyle, resize: "vertical" }} />
            <button
              type="submit"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                padding: "14px",
                borderRadius: "12px",
                background: "linear-gradient(135deg, #4f46e5 0%, #2563eb 100%)",
                border: "none",
                color: "#fff",
                fontSize: "15px",
                fontWeight: 700,
                cursor: "pointer",
                marginTop: "4px",
              }}
            >
              <Send size={17} /> Teklif Talebini Gönder
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#0f172a", color: "#94a3b8", padding: "36px 24px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px", fontSize: "13px" }}>
          <div style={{ color: "#fff", fontWeight: 800, fontSize: "18px" }}>
            Shift<span style={{ color: "#818cf8" }}>X</span>
          </div>
          <div>© 2026 ShiftX Kurumsal PDKS Sistemleri. Tüm hakları saklıdır.</div>
          <div style={{ display: "flex", gap: "18px" }}>
            <button onClick={onEnterTerminal} style={{ background: "none", border: "none", color: "#cbd5e1", cursor: "pointer", font: "inherit" }}>
              QR Terminali
            </button>
            <button onClick={onEnterPortal} style={{ background: "none", border: "none", color: "#cbd5e1", cursor: "pointer", font: "inherit" }}>
              Rapor Portalı
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}