import { useState, useEffect } from "react";
import {
  ShieldCheck,
  QrCode,
  MapPin,
  FileSpreadsheet,
  Smartphone,
  ArrowRight,
  BarChart3,
  Check,
  X,
  Clock,
  Mail,
  Phone,
  Building2,
  Send,
  Sparkles,
  CheckCircle2,
  Layers,
  Activity,
  ChevronDown,
  Star,
  Zap,
  Lock,
  Menu,
  Calculator,
  MessageCircle,
  Play,
} from "lucide-react";

export default function LandingPage({ onEnterTerminal, onEnterPortal }) {
  const [billing, setBilling] = useState("yearly");
  const [previewTab, setPreviewTab] = useState("overview");
  const [demoTimer, setDemoTimer] = useState(27);
  const [openFaq, setOpenFaq] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [staffCount, setStaffCount] = useState(25);
  const [form, setForm] = useState({ name: "", company: "", phone: "", count: "10-50", message: "" });

  const WHATSAPP_NUMBER = "905XXXXXXXXX"; // Örn: 905321234567 (+ ve boşluk olmadan)

  useEffect(() => {
    const t = setInterval(() => {
      setDemoTimer((prev) => (prev <= 1 ? 30 : prev - 1));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const openWhatsApp = (text) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleContact = (e) => {
    e.preventDefault();
    const text = [
      "Merhaba, ShiftX PDKS için teklif/demo talep ediyorum.",
      "",
      `Ad Soyad: ${form.name}`,
      `Telefon: ${form.phone}`,
      `Şirket / İşletme: ${form.company}`,
      `Personel Sayısı: ${form.count}`,
      form.message ? `Not: ${form.message}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    openWhatsApp(text);
    setContactSent(true);
    setForm({ name: "", company: "", phone: "", count: "10-50", message: "" });
    setTimeout(() => setContactSent(false), 5000);
  };

  const handlePlanSelect = (plan) => {
    const price = billing === "yearly" ? plan.yearly : plan.monthly;
    const period = billing === "yearly" ? "Yıllık (%20 İndirimli)" : "Aylık";
    const text = [
      "Merhaba, ShiftX PDKS paket başvurusu yapmak istiyorum.",
      "",
      `Seçilen Paket: ${plan.name}`,
      `Ödeme Periyodu: ${period}`,
      `Fiyat: ${price}₺ / ay`,
      "",
      "Kurulum ve lisans kodu hakkında bilgi alabilir miyim?",
    ].join("\n");
    openWhatsApp(text);
  };

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // Tasarruf Hesaplayıcı (1. Özellik)
  const traditionalCost =
    18500 + Math.ceil(staffCount / 25) * 6500 + staffCount * 120; // cihaz + montaj + yıllık kart/bakım
  const shiftxPlan =
    staffCount <= 10
      ? { name: "Başlangıç", yearlyMonthly: 390 }
      : staffCount <= 50
      ? { name: "Profesyonel", yearlyMonthly: 790 }
      : { name: "Kurumsal", yearlyMonthly: 1590 };
  const shiftxYearlyCost = shiftxPlan.yearlyMonthly * 12;
  const totalSavings = Math.max(0, traditionalCost - shiftxYearlyCost);

  const navItems = [
    ["nasil-calisir", "Nasıl Çalışır?"],
    ["ozellikler", "Özellikler"],
    ["hesaplayici", "Hesaplayıcı"],
    ["fiyatlar", "Fiyatlar"],
    ["sss", "SSS"],
    ["iletisim", "İletişim"],
  ];

const sectorCatalog = [
    {
      title: "Restoran & Kafe",
      desc: "Mutfak ve salon vardiyalarını kasa tabletinden anında takip edin.",
      tag: "3–50 Personel",
      img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Fabrika & Üretim",
      desc: "Turnike ve parmak izi maliyeti olmadan vardiya geçişleri.",
      tag: "20–500+ Personel",
      img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Lojistik & Depo",
      desc: "Saha, depo ve şoför ekiplerinde konum onaylı giriş-çıkış.",
      tag: "Çoklu Şube",
      img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Klinik & Sağlık",
      desc: "Temassız, hijyenik ve nöbet düzenine tam uyumlu QR takip.",
      tag: "Temassız",
      img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Ajans & Teknoloji",
      desc: "Hibrit ve esnek çalışma saatlerinde otomatik anlık puantaj.",
      tag: "Esnek Mesai",
      img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Mağaza & Perakende",
      desc: "Tüm şubelerin açılış ve kapanış saatlerini tek panelden görün.",
      tag: "Zincir Mağaza",
      img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80",
    },
  ];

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

  const faqs = [
    {
      q: "Personellerin telefonuna uygulama indirmesi gerekiyor mu?",
      a: "Hayır. Personel yalnızca telefonunun kendi kamerasıyla ekrandaki QR kodu okutur. Açılan hafif web sayfasından saniyeler içinde giriş-çıkış onaylanır.",
    },
    {
      q: "Bir personel QR'ın fotoğrafını çekip arkadaşına atabilir mi?",
      a: "Mümkün değil. ShiftX üç katmanlı koruma kullanır: QR kod her 30 saniyede bir değişir, GPS konumu iş yeri sınırlarıyla karşılaştırılır ve her personel tek bir cihaza kilitlenir.",
    },
    {
      q: "Kurulum ne kadar sürer? Cihaz almam gerekiyor mu?",
      a: "Hiçbir kart okuyucu veya parmak izi cihazı almanıza gerek yok. Mevcut bir tablet, laptop veya monitörünüzü 2 dakikada QR terminale dönüştürebilirsiniz.",
    },
    {
      q: "Excel raporlarını muhasebecimle doğrudan paylaşabilir miyim?",
      a: "Evet. Tek tıkla tarih, personel adı, vardiya, giriş-çıkış saati ve geç kalma durumlarının renklendirilmiş olduğu düzenli .xlsx dosyası indirebilirsiniz.",
    },
  ];

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(15,23,42,0.75)",
    color: "#f8fafc",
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
          "radial-gradient(circle at 10% 5%, rgba(56,189,248,0.14), transparent 36%), radial-gradient(circle at 90% 10%, rgba(16,185,129,0.14), transparent 36%), radial-gradient(circle at 50% 60%, rgba(99,102,241,0.08), transparent 45%), #0b1120",
        color: "#f8fafc",
        fontFamily: "inherit",
        overflowX: "hidden",
      }}
    >
      {/* RESPONSIVE + MARQUEE CSS */}
      <style>{`
        .lp-desktop-nav { display: flex; gap: 22px; font-size: 13px; font-weight: 600; color: #cbd5e1; }
        .lp-desktop-actions { display: flex; align-items: center; gap: 10px; }
        .lp-mobile-toggle { display: none; }
        .lp-section { max-width: 1200px; margin: 0 auto; padding: 72px 24px; }
        .lp-hero-grid { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 48px; align-items: center; }
        .lp-hero-btns { display: flex; gap: 12px; flex-wrap: wrap; }
        .lp-form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .lp-compare-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; border-radius: 20px; }
        .lp-compare-inner { min-width: 560px; }
        .lp-stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; text-align: center; }
        .lp-calc-grid { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 32px; align-items: center; }
        .lp-footer-inner { max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px; font-size: 13px; }

        .lp-marquee-wrap { overflow: hidden; white-space: nowrap; position: relative; }
        .lp-marquee-track { display: inline-flex; gap: 14px; animation: lpMarquee 26s linear infinite; }
        .lp-marquee-wrap:hover .lp-marquee-track { animation-play-state: paused; }
        @keyframes lpMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .lp-range { -webkit-appearance: none; appearance: none; width: 100%; height: 8px; border-radius: 999px; background: rgba(255,255,255,0.12); outline: none; }
        .lp-range::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 22px; height: 22px; border-radius: 50%; background: #10b981; cursor: pointer; box-shadow: 0 0 14px rgba(16,185,129,0.65); border: 2px solid #fff; }

        @media (max-width: 900px) {
          .lp-desktop-nav, .lp-desktop-actions { display: none; }
          .lp-mobile-toggle { display: inline-flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 10px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); color: #fff; cursor: pointer; }
          .lp-hero-grid, .lp-calc-grid { grid-template-columns: 1fr; gap: 28px; }
          .lp-section { padding: 50px 16px; }
          .lp-stats-grid { grid-template-columns: repeat(2, 1fr); gap: 18px; }
        }

        @media (max-width: 540px) {
          .lp-hero-btns button { width: 100%; justify-content: center; }
          .lp-form-row { grid-template-columns: 1fr; }
          .lp-footer-inner { flex-direction: column; text-align: center; }
        }
      `}</style>

      {/* ÜST NAVBAR */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "rgba(11, 17, 32, 0.88)",
          backdropFilter: "blur(18px)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "12px 18px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 0 20px rgba(16, 185, 129, 0.35)",
              }}
            >
              <ShieldCheck size={19} color="#fff" />
            </div>
            <div>
              <div style={{ fontSize: "19px", fontWeight: 800, letterSpacing: "-0.5px" }}>
                Shift<span style={{ color: "#10b981" }}>X</span>
              </div>
              <div style={{ fontSize: "9.5px", color: "#94a3b8", fontWeight: 700, letterSpacing: "1px" }}>
                ENTERPRISE PDKS
              </div>
            </div>
          </div>

          <nav className="lp-desktop-nav">
            {navItems.map(([id, label]) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                style={{ background: "none", border: "none", cursor: "pointer", color: "inherit", font: "inherit" }}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="lp-desktop-actions">
            <button onClick={() => setDemoModalOpen(true)} className="icon-btn" style={{ padding: "9px 14px", fontSize: "13px" }}>
              <Play size={14} color="#38bdf8" /> Ücretsiz Dene
            </button>
            <button
              onClick={onEnterTerminal}
              className="icon-btn"
              style={{
                padding: "9px 17px",
                background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                color: "#fff",
                borderColor: "transparent",
                fontWeight: 700,
                fontSize: "13px",
              }}
            >
              Terminal Aç
            </button>
          </div>

          <button
            className="lp-mobile-toggle"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Menü"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* MOBİL AÇILIR MENÜ */}
        {mobileMenuOpen && (
          <div
            style={{
              padding: "14px 18px 20px",
              borderTop: "1px solid rgba(255,255,255,0.08)",
              background: "rgba(11, 17, 32, 0.98)",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            {navItems.map(([id, label]) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                style={{
                  textAlign: "left",
                  padding: "11px 12px",
                  borderRadius: "10px",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.05)",
                  color: "#e2e8f0",
                  fontSize: "14px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {label}
              </button>
            ))}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "8px" }}>
              <button
                onClick={() => { setMobileMenuOpen(false); setDemoModalOpen(true); }}
                className="icon-btn"
                style={{ justifyContent: "center", padding: "11px" }}
              >
                Ücretsiz Dene
              </button>
              <button
                onClick={() => { setMobileMenuOpen(false); onEnterTerminal(); }}
                className="icon-btn"
                style={{
                  justifyContent: "center",
                  padding: "11px",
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
        )}
      </header>

      {/* HERO + İNTERAKTİF DEMO */}
      <section className="lp-section">
        <div className="lp-hero-grid">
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
                marginBottom: "20px",
              }}
            >
              <Sparkles size={14} /> Yeni Nesil Bulut PDKS & Puantaj
            </div>

            <h1
              style={{
                fontSize: "clamp(30px, 6vw, 54px)",
                fontWeight: 900,
                lineHeight: 1.08,
                letterSpacing: "-1.2px",
                marginBottom: "18px",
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
                kusursuz ve hızlı
              </span>{" "}
              yönetin.
            </h1>

            <p style={{ fontSize: "15.5px", lineHeight: 1.65, color: "#94a3b8", marginBottom: "28px", maxWidth: "520px" }}>
              Pahalı parmak izi makinelerine veda edin. Mevcut tablet veya bilgisayarınızı 10 saniyede{" "}
              <strong style={{ color: "#e2e8f0" }}>dinamik QR terminale</strong> çevirin. GPS doğrulama,
              tek cihaz kilidi ve anlık Excel puantaj tek ekranda.
            </p>

            <div className="lp-hero-btns">
              <button
                onClick={() => setDemoModalOpen(true)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "14px 26px",
                  borderRadius: "12px",
                  background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                  border: "none",
                  color: "#fff",
                  fontSize: "15px",
                  fontWeight: 700,
                  cursor: "pointer",
                  boxShadow: "0 12px 30px rgba(16, 185, 129, 0.3)",
                }}
              >
                7 Gün Ücretsiz Dene <ArrowRight size={18} />
              </button>
              <button
                onClick={() => scrollTo("fiyatlar")}
                className="icon-btn"
                style={{ padding: "14px 22px", fontSize: "15px", borderRadius: "12px" }}
              >
                Paketleri İncele
              </button>
            </div>

            <div style={{ display: "flex", gap: "18px", marginTop: "28px", flexWrap: "wrap", fontSize: "13px", color: "#cbd5e1" }}>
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

          {/* Sağ İnteraktif Önizleme Kartı */}
          <div
            className="glass-card"
            style={{
              padding: "20px",
              borderRadius: "22px",
              background: "rgba(15, 23, 42, 0.78)",
              border: "1px solid rgba(255,255,255,0.12)",
              boxShadow: "0 30px 70px rgba(0,0,0,0.45), 0 0 40px rgba(56,189,248,0.08)",
            }}
          >
            <div style={{ display: "flex", gap: "6px", background: "rgba(255,255,255,0.05)", padding: "4px", borderRadius: "11px", marginBottom: "18px" }}>
              {[
                ["overview", "Özet"],
                ["qr", "Canlı QR"],
                ["excel", "Excel"],
              ].map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setPreviewTab(key)}
                  style={{
                    flex: 1,
                    padding: "8px 6px",
                    borderRadius: "8px",
                    border: "none",
                    fontSize: "12px",
                    fontWeight: 700,
                    cursor: "pointer",
                    background: previewTab === key ? "rgba(16,185,129,0.2)" : "transparent",
                    color: previewTab === key ? "#34d399" : "#94a3b8",
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            {previewTab === "overview" && (
              <>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", gap: "8px", flexWrap: "wrap" }}>
                  <div>
                    <div style={{ fontSize: "11px", color: "#94a3b8", fontWeight: 600 }}>CANLI PANEL</div>
                    <div style={{ fontSize: "17px", fontWeight: 800 }}>Yıldız Teknoloji A.Ş.</div>
                  </div>
                  <span style={{ fontSize: "11px", fontWeight: 700, padding: "5px 10px", borderRadius: "999px", background: "rgba(16,185,129,0.14)", color: "#34d399", border: "1px solid rgba(16,185,129,0.3)" }}>
                    ● 42/45 Aktif
                  </span>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", marginBottom: "16px" }}>
                  <div style={{ padding: "11px", borderRadius: "12px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                    <div style={{ fontSize: "10.5px", color: "#94a3b8" }}>Zamanında</div>
                    <div style={{ fontSize: "19px", fontWeight: 800, color: "#10b981", marginTop: "2px" }}>%94</div>
                  </div>
                  <div style={{ padding: "11px", borderRadius: "12px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                    <div style={{ fontSize: "10.5px", color: "#94a3b8" }}>Geç Kalan</div>
                    <div style={{ fontSize: "19px", fontWeight: 800, color: "#f59e0b", marginTop: "2px" }}>3</div>
                  </div>
                  <div style={{ padding: "11px", borderRadius: "12px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                    <div style={{ fontSize: "10.5px", color: "#94a3b8" }}>Çıkış</div>
                    <div style={{ fontSize: "19px", fontWeight: 800, color: "#38bdf8", marginTop: "2px" }}>18</div>
                  </div>
                </div>

                <div style={{ padding: "14px", borderRadius: "14px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", marginBottom: "14px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#cbd5e1", marginBottom: "12px" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "6px", fontWeight: 600 }}>
                      <Activity size={14} color="#38bdf8" /> Haftalık Devamlılık
                    </span>
                    <span style={{ color: "#10b981", fontWeight: 700 }}>+4.2%</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: "8px", height: "86px" }}>
                    {[
                      { d: "Pzt", h: 78, c: "rgba(56,189,248,0.65)" },
                      { d: "Sal", h: 90, c: "rgba(56,189,248,0.85)" },
                      { d: "Çar", h: 82, c: "rgba(167,139,250,0.75)" },
                      { d: "Per", h: 96, c: "linear-gradient(180deg,#34d399,#059669)" },
                      { d: "Cum", h: 88, c: "rgba(56,189,248,0.8)" },
                      { d: "Cmt", h: 72, c: "rgba(148,163,184,0.5)" },
                    ].map((b, i) => (
                      <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "5px", height: "100%", justifyContent: "flex-end" }}>
                        <div style={{ width: "100%", height: `${b.h}%`, borderRadius: "6px 6px 2px 2px", background: b.c }} />
                        <span style={{ fontSize: "10px", color: "#94a3b8" }}>{b.d}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 12px", borderRadius: "12px", background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.22)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div style={{ width: "30px", height: "30px", borderRadius: "8px", background: "rgba(16,185,129,0.2)", color: "#34d399", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "12px" }}>AY</div>
                    <div>
                      <div style={{ fontSize: "13px", fontWeight: 700 }}>Ahmet Yılmaz</div>
                      <div style={{ fontSize: "11px", color: "#94a3b8" }}>Giriş onaylandı • GPS: 14m</div>
                    </div>
                  </div>
                  <span style={{ fontSize: "12px", fontWeight: 700, color: "#34d399", fontFamily: "'JetBrains Mono', monospace" }}>08:57</span>
                </div>
              </>
            )}

            {previewTab === "qr" && (
              <div style={{ textAlign: "center", padding: "14px 4px" }}>
                <div style={{ fontSize: "12px", color: "#38bdf8", fontWeight: 700, marginBottom: "14px" }}>
                  30 Saniyede Bir Yenilenen Dinamik QR
                </div>
                <div style={{ width: "152px", height: "152px", margin: "0 auto 16px", borderRadius: "18px", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 32px rgba(16,185,129,0.25)" }}>
                  <QrCode size={122} color="#0f172a" />
                </div>
                <div style={{ maxWidth: "230px", margin: "0 auto" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "6px", color: "#cbd5e1" }}>
                    <span>Kod yenilenme</span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", color: demoTimer <= 6 ? "#f43f5e" : "#10b981", fontWeight: 700 }}>
                      {demoTimer}s
                    </span>
                  </div>
                  <div style={{ height: "6px", background: "rgba(255,255,255,0.1)", borderRadius: "999px", overflow: "hidden" }}>
                    <div style={{ width: `${(demoTimer / 30) * 100}%`, height: "100%", background: demoTimer <= 6 ? "#f43f5e" : "#10b981", transition: "width 1s linear" }} />
                  </div>
                </div>
                <div style={{ marginTop: "14px", display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "11px", color: "#94a3b8" }}>
                  <Lock size={13} color="#10b981" /> TOTP Şifreleme + GPS Aktif
                </div>
              </div>
            )}

            {previewTab === "excel" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "6px 0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px", gap: "8px" }}>
                  <span style={{ fontSize: "12.5px", fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                    <FileSpreadsheet size={16} color="#10b981" /> ShiftX_Puantaj_2026.xlsx
                  </span>
                  <span style={{ fontSize: "11px", color: "#34d399", background: "rgba(16,185,129,0.12)", padding: "3px 8px", borderRadius: "6px" }}>Hazır</span>
                </div>
                {[
                  { name: "Ahmet Yılmaz", time: "08:57-18:04", status: "Zamanında", color: "#34d399" },
                  { name: "Elif Demir", time: "09:16-18:10", status: "16 dk Geç", color: "#fb7185" },
                  { name: "Mehmet Kaya", time: "08:52-18:00", status: "Zamanında", color: "#34d399" },
                  { name: "Zeynep Aydın", time: "08:59-18:05", status: "Zamanında", color: "#34d399" },
                ].map((r, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 11px", borderRadius: "10px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", fontSize: "11.5px", gap: "6px" }}>
                    <span style={{ fontWeight: 700 }}>{r.name}</span>
                    <span style={{ color: "#94a3b8", fontFamily: "'JetBrains Mono', monospace" }}>{r.time}</span>
                    <span style={{ color: r.color, fontWeight: 700 }}>{r.status}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

 {/* SEKTÖREL PORTFÖY / KATALOG */}
      <section id="katalog" className="lp-section" style={{ paddingTop: "10px", paddingBottom: "48px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", flexWrap: "wrap", marginBottom: "26px" }}>
          <div>
            <div style={{ fontSize: "12px", fontWeight: 700, color: "#38bdf8", letterSpacing: "0.8px", marginBottom: "6px" }}>
              SEKTÖREL ÇÖZÜMLER
            </div>
            <h2 style={{ fontSize: "clamp(22px, 3.6vw, 32px)", fontWeight: 800, letterSpacing: "-0.6px" }}>
              Her sektöre <span style={{ color: "#10b981" }}>özel kurgu</span>
            </h2>
          </div>
          <span style={{ fontSize: "13px", color: "#94a3b8" }}>
            Sağa kaydırarak tüm kullanım alanlarını inceleyin →
          </span>
        </div>

        <div
          style={{
            display: "flex",
            gap: "18px",
            overflowX: "auto",
            paddingBottom: "14px",
            scrollSnapType: "x mandatory",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {sectorCatalog.map((item, i) => (
            <div
              key={i}
              style={{
                minWidth: "285px",
                maxWidth: "300px",
                flexShrink: 0,
                scrollSnapAlign: "start",
                borderRadius: "20px",
                overflow: "hidden",
                background: "rgba(15, 23, 42, 0.72)",
                border: "1px solid rgba(255,255,255,0.09)",
                boxShadow: "0 16px 40px rgba(0,0,0,0.35)",
              }}
            >
              <div style={{ position: "relative", height: "168px", overflow: "hidden", background: "#0f172a" }}>
                <img
                  src={item.img}
                  alt={item.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(180deg, transparent 40%, rgba(15,23,42,0.92) 100%)",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    top: "12px",
                    left: "12px",
                    padding: "4px 10px",
                    borderRadius: "999px",
                    background: "rgba(11,17,32,0.75)",
                    backdropFilter: "blur(8px)",
                    border: "1px solid rgba(255,255,255,0.14)",
                    fontSize: "11px",
                    fontWeight: 700,
                    color: "#34d399",
                  }}
                >
                  {item.tag}
                </span>
              </div>

              <div style={{ padding: "16px 18px 20px" }}>
                <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "6px" }}>{item.title}</h3>
                <p style={{ fontSize: "12.5px", color: "#94a3b8", lineHeight: 1.55 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* İSTATİSTİK BANDI */}
      <section style={{ padding: "36px 18px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }} className="lp-stats-grid">
          {[
            { num: "250+", label: "Aktif İşletme & Şube", color: "#38bdf8" },
            { num: "14.000+", label: "Günlük QR Okutma", color: "#10b981" },
            { num: "%99.9", label: "Kesintisiz Çalışma", color: "#a78bfa" },
            { num: "0 TL", label: "Ek Donanım Maliyeti", color: "#f59e0b" },
          ].map((s, i) => (
            <div key={i}>
              <div style={{ fontSize: "clamp(22px, 4vw, 28px)", fontWeight: 900, color: s.color }}>{s.num}</div>
              <div style={{ fontSize: "12.5px", color: "#94a3b8", marginTop: "4px" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* NASIL ÇALIŞIR */}
      <section id="nasil-calisir" className="lp-section" style={{ paddingTop: "24px" }}>
        <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto 40px" }}>
          <h2 style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800, letterSpacing: "-0.8px" }}>
            <span style={{ color: "#10b981" }}>3 adımda</span> hemen başlayın
          </h2>
          <p style={{ color: "#94a3b8", fontSize: "15px", marginTop: "8px" }}>
            Teknik bilgi veya montaj ekibi gerekmez.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "18px" }}>
          {[
            { step: "01", title: "Lisans Kodunuzu Girin", desc: "Şirketinize özel üretilen lisans kodunu girip tablet veya bilgisayarınızda QR terminalini başlatın." },
            { step: "02", title: "Personel Kamerasıyla Okutsun", desc: "Uygulama indirmeden, telefon kamerasıyla 30 saniyelik dinamik QR kodu okutup giriş-çıkış yapsın." },
            { step: "03", title: "Raporu Tek Tıkla İndirin", desc: "Ay sonunda tüm mesai, geç kalma ve puantaj dökümünü düzenli Excel dosyası olarak dışa aktarın." },
          ].map((item, i) => (
            <div key={i} className="glass-card" style={{ padding: "24px", borderRadius: "20px", background: "rgba(15,23,42,0.6)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div style={{ fontSize: "32px", fontWeight: 900, color: "rgba(56,189,248,0.22)", fontFamily: "'JetBrains Mono', monospace", marginBottom: "10px" }}>
                {item.step}
              </div>
              <h3 style={{ fontSize: "17px", fontWeight: 700, marginBottom: "8px" }}>{item.title}</h3>
              <p style={{ fontSize: "13px", color: "#94a3b8", lineHeight: 1.6 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ÖZELLİKLER */}
      <section id="ozellikler" className="lp-section" style={{ paddingTop: "10px" }}>
        <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto 40px" }}>
          <h2 style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800, letterSpacing: "-0.8px" }}>
            İhtiyacınız olan her şey <span style={{ color: "#38bdf8" }}>tek panelde</span>
          </h2>
          <p style={{ color: "#94a3b8", fontSize: "15px", marginTop: "10px" }}>
            Modern işletmeler için tasarlanmış hızlı, güvenli ve rapor odaklı mimari.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "18px" }}>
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

      {/* İNTERAKTİF TASARRUF HESAPLAYICI (1. ÖZELLİK) */}
      <section id="hesaplayici" className="lp-section" style={{ paddingTop: "10px" }}>
        <div
          className="glass-card"
          style={{
            padding: "32px 26px",
            borderRadius: "24px",
            background: "linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(15,23,42,0.85) 55%, rgba(56,189,248,0.08) 100%)",
            border: "1px solid rgba(16,185,129,0.28)",
          }}
        >
          <div className="lp-calc-grid">
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#34d399", fontSize: "12px", fontWeight: 700, marginBottom: "10px" }}>
                <Calculator size={15} /> İnteraktif Tasarruf Hesaplayıcı
              </div>
              <h2 style={{ fontSize: "clamp(22px, 3.6vw, 32px)", fontWeight: 800, letterSpacing: "-0.6px" }}>
                ShiftX ile yılda ne kadar <span style={{ color: "#10b981" }}>tasarruf</span> edersiniz?
              </h2>
              <p style={{ fontSize: "14px", color: "#94a3b8", marginTop: "8px", marginBottom: "26px" }}>
                Personel sayınızı seçin, parmak izi/kartlı cihaz maliyetiyle anlık kıyaslayın.
              </p>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "12px" }}>
                <span style={{ fontSize: "14px", fontWeight: 600, color: "#cbd5e1" }}>Personel Sayınız</span>
                <span style={{ fontSize: "26px", fontWeight: 900, color: "#38bdf8", fontFamily: "'JetBrains Mono', monospace" }}>
                  {staffCount} kişi
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="150"
                step="5"
                value={staffCount}
                onChange={(e) => setStaffCount(Number(e.target.value))}
                className="lp-range"
              />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#64748b", marginTop: "8px" }}>
                <span>5 kişi</span>
                <span>50 kişi</span>
                <span>100 kişi</span>
                <span>150 kişi</span>
              </div>
            </div>

            <div style={{ padding: "24px", borderRadius: "18px", background: "rgba(11,17,32,0.75)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#94a3b8", marginBottom: "10px" }}>
                <span>Klasik Cihaz + Kart/Bakım (İlk Yıl)</span>
                <span style={{ color: "#fb7185", fontWeight: 700, textDecoration: "line-through" }}>
                  {traditionalCost.toLocaleString("tr-TR")}₺
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#94a3b8", paddingBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                <span>ShiftX {shiftxPlan.name} (Yıllık)</span>
                <span style={{ color: "#38bdf8", fontWeight: 700 }}>
                  {shiftxYearlyCost.toLocaleString("tr-TR")}₺
                </span>
              </div>

              <div style={{ marginTop: "18px", marginBottom: "18px" }}>
                <div style={{ fontSize: "12px", color: "#94a3b8", fontWeight: 600 }}>TAHMİNİ YILLIK NET KAZANCINIZ</div>
                <div style={{ fontSize: "clamp(28px, 5vw, 38px)", fontWeight: 900, color: "#10b981", marginTop: "4px" }}>
                  +{totalSavings.toLocaleString("tr-TR")}₺
                </div>
              </div>

              <button
                onClick={() =>
                  openWhatsApp(
                    `Merhaba, ${staffCount} personelim için ShiftX ${shiftxPlan.name} paketiyle yıllık yaklaşık ${totalSavings.toLocaleString("tr-TR")}₺ tasarruf hesapladım. Detaylı bilgi alabilir miyim?`
                  )
                }
                style={{
                  width: "100%",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  padding: "13px",
                  borderRadius: "12px",
                  background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                  border: "none",
                  color: "#fff",
                  fontSize: "14px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                <MessageCircle size={17} /> Bu Teklifi WhatsApp'tan Al
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* KARŞILAŞTIRMA TABLOSU */}
      <section id="karsilastirma" className="lp-section" style={{ maxWidth: "960px", paddingTop: "10px" }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <h2 style={{ fontSize: "clamp(22px, 3.8vw, 34px)", fontWeight: 800 }}>
            Klasik Cihazlar vs <span style={{ color: "#10b981" }}>ShiftX</span>
          </h2>
        </div>

        <div className="glass-card lp-compare-wrap" style={{ background: "rgba(15,23,42,0.65)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <div className="lp-compare-inner">
            <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr", padding: "15px 18px", background: "rgba(255,255,255,0.04)", fontWeight: 700, fontSize: "13px" }}>
              <span>Özellik</span>
              <span style={{ textAlign: "center", color: "#94a3b8" }}>Parmak İzi / Kartlı</span>
              <span style={{ textAlign: "center", color: "#10b981" }}>ShiftX Bulut</span>
            </div>
            {[
              ["İlk Cihaz & Montaj Maliyeti", "15.000₺ – 45.000₺", "0₺"],
              ["Kayıp Kart / Hijyen Sorunu", "Var", "Yok"],
              ["Fotoğraf / Arkadaş Yerine Okutma", "Mümkün (Kart)", "Engelli (3 Katman)"],
              ["Uzaktan Canlı Rapor & Excel", "Ek Yazılım Gerekir", "Dahil & Tek Tık"],
              ["Yeni Şubeye Kurulum Süresi", "Günler / Haftalar", "2 Dakika"],
            ].map(([label, oldWay, newWay], i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr", padding: "14px 18px", borderTop: "1px solid rgba(255,255,255,0.06)", fontSize: "13px", alignItems: "center" }}>
                <span style={{ fontWeight: 600, color: "#e2e8f0" }}>{label}</span>
                <span style={{ textAlign: "center", color: "#94a3b8", display: "flex", alignItems: "center", justifyContent: "center", gap: "5px" }}>
                  <X size={14} color="#f43f5e" /> {oldWay}
                </span>
                <span style={{ textAlign: "center", color: "#34d399", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: "5px" }}>
                  <Check size={15} color="#10b981" /> {newWay}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FİYATLANDIRMA (5. ÖZELLİK - Doğrudan Paket Seçimli WhatsApp) */}
      <section id="fiyatlar" style={{ background: "rgba(15,23,42,0.45)", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="lp-section">
          <div style={{ textAlign: "center", maxWidth: "580px", margin: "0 auto 40px" }}>
            <h2 style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800, letterSpacing: "-0.8px" }}>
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

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px", alignItems: "stretch" }}>
            {plans.map((p, idx) => {
              const isPop = idx === 1;
              const price = billing === "yearly" ? p.yearly : p.monthly;
              return (
                <div
                  key={p.name}
                  className="glass-card"
                  style={{
                    padding: "28px 24px",
                    borderRadius: "20px",
                    background: isPop ? "linear-gradient(180deg, rgba(16,185,129,0.12) 0%, rgba(15,23,42,0.88) 100%)" : "rgba(15,23,42,0.65)",
                    border: isPop ? "1px solid rgba(16,185,129,0.45)" : "1px solid rgba(255,255,255,0.08)",
                    position: "relative",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  {p.badge && (
                    <span style={{ position: "absolute", top: "-11px", right: "20px", padding: "4px 12px", borderRadius: "999px", background: isPop ? "#10b981" : "#38bdf8", color: "#0b1120", fontSize: "11px", fontWeight: 800 }}>
                      {p.badge}
                    </span>
                  )}
                  <h3 style={{ fontSize: "20px", fontWeight: 800 }}>{p.name}</h3>
                  <p style={{ fontSize: "13px", color: "#94a3b8", marginTop: "6px", minHeight: "36px" }}>{p.desc}</p>
                  <div style={{ margin: "20px 0", display: "flex", alignItems: "baseline", gap: "6px" }}>
                    <span style={{ fontSize: "36px", fontWeight: 900 }}>{price}₺</span>
                    <span style={{ fontSize: "14px", color: "#94a3b8" }}>/ ay</span>
                  </div>
                  <button
                    onClick={() => handlePlanSelect(p)}
                    style={{
                      width: "100%",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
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
                    <MessageCircle size={16} /> Hemen Başvur
                  </button>
                  <div style={{ display: "flex", flexDirection: "column", gap: "11px", fontSize: "13px", color: "#cbd5e1" }}>
                    {p.features.map((feat, fi) => (
                      <div key={fi} style={{ display: "flex", alignItems: "center", gap: "9px" }}>
                        <Check size={16} color={isPop ? "#34d399" : "#38bdf8"} style={{ flexShrink: 0 }} />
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

      {/* MÜŞTERİ YORUMLARI */}
      <section className="lp-section">
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <h2 style={{ fontSize: "clamp(22px, 3.8vw, 34px)", fontWeight: 800 }}>
            İşletmeler <span style={{ color: "#38bdf8" }}>ShiftX</span> hakkında ne diyor?
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "18px" }}>
          {[
            { name: "Burak Aydın", role: "Kafe Zinciri Yöneticisi • 3 Şube", text: "Eskiden vardiyaları WhatsApp'tan takip ediyorduk. Şimdi her şubenin tableti terminal oldu, ay sonu tek tıkla Excel alıyorum." },
            { name: "Selin Karahan", role: "İK Müdürü • Teknoloji Ofisi", text: "GPS doğrulama ve cihaz kilidi sayesinde sıfır hile. Kurulumumuz gerçekten 5 dakikadan kısa sürdü." },
            { name: "Mustafa Demir", role: "Atölye Sahibi • 28 Personel", text: "Parmak izi cihazına 25 bin lira verecektik, ShiftX ile hiç cihaz almadan çok daha modern bir sisteme geçtik." },
          ].map((t, i) => (
            <div key={i} className="glass-card" style={{ padding: "22px", borderRadius: "18px", background: "rgba(15,23,42,0.6)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div style={{ display: "flex", gap: "4px", marginBottom: "12px" }}>
                {[...Array(5)].map((_, s) => (
                  <Star key={s} size={15} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>
              <p style={{ fontSize: "13.5px", color: "#cbd5e1", lineHeight: 1.6, marginBottom: "16px" }}>"{t.text}"</p>
              <div style={{ fontWeight: 700, fontSize: "14px" }}>{t.name}</div>
              <div style={{ fontSize: "12px", color: "#94a3b8" }}>{t.role}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SSS AKORDEON */}
      <section id="sss" className="lp-section" style={{ maxWidth: "820px", paddingTop: "10px" }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <h2 style={{ fontSize: "clamp(22px, 3.8vw, 34px)", fontWeight: 800 }}>Sıkça Sorulan Sorular</h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {faqs.map((item, i) => {
            const isOpen = openFaq === i;
            return (
              <div key={i} className="glass-card" style={{ borderRadius: "16px", background: "rgba(15,23,42,0.6)", border: `1px solid ${isOpen ? "rgba(56,189,248,0.35)" : "rgba(255,255,255,0.08)"}`, overflow: "hidden" }}>
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : i)}
                  style={{ width: "100%", padding: "16px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", background: "none", border: "none", color: "#f8fafc", fontSize: "14.5px", fontWeight: 700, cursor: "pointer", textAlign: "left" }}
                >
                  <span>{item.q}</span>
                  <ChevronDown size={18} color="#94a3b8" style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s ease", flexShrink: 0 }} />
                </button>
                {isOpen && (
                  <div style={{ padding: "0 18px 16px", fontSize: "13.5px", color: "#94a3b8", lineHeight: 1.65 }}>
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* İLETİŞİM */}
      <section id="iletisim" className="lp-section" style={{ paddingTop: "10px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "36px", alignItems: "start" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#10b981", fontSize: "12px", fontWeight: 700, marginBottom: "10px" }}>
              <Zap size={14} /> Hızlı Kurulum Garantisi
            </div>
            <h2 style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800, letterSpacing: "-0.8px" }}>
              Şirketiniz için <span style={{ color: "#38bdf8" }}>lisans kodu</span> alın
            </h2>
            <p style={{ color: "#94a3b8", fontSize: "15px", lineHeight: 1.65, marginTop: "12px", marginBottom: "26px" }}>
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

          <form onSubmit={handleContact} className="glass-card" style={{ padding: "24px", borderRadius: "20px", background: "rgba(15,23,42,0.7)", border: "1px solid rgba(255,255,255,0.09)", display: "flex", flexDirection: "column", gap: "12px" }}>
            <h3 style={{ fontSize: "19px", fontWeight: 700, marginBottom: "4px" }}>Demo & Teklif Talep Formu</h3>
            {contactSent && (
              <div style={{ padding: "11px 14px", borderRadius: "10px", background: "rgba(16,185,129,0.14)", border: "1px solid rgba(16,185,129,0.35)", color: "#34d399", fontSize: "13px", fontWeight: 600 }}>
                WhatsApp açılıyor... Mesajı göndererek talebinizi tamamlayabilirsiniz.
              </div>
            )}
            <div className="lp-form-row">
              <input type="text" placeholder="Adınız Soyadınız" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={inputStyle} required />
              <input type="tel" placeholder="Telefon" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} style={inputStyle} required />
            </div>
            <div className="lp-form-row">
              <input type="text" placeholder="Şirket / İşletme Adı" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} style={inputStyle} required />
              <select value={form.count} onChange={(e) => setForm({ ...form, count: e.target.value })} style={inputStyle}>
                <option value="1-10" style={{ color: "#000" }}>1–10 Personel</option>
                <option value="10-50" style={{ color: "#000" }}>10–50 Personel</option>
                <option value="50+" style={{ color: "#000" }}>50+ Personel</option>
              </select>
            </div>
            <textarea rows={3} placeholder="Notunuz veya sormak istedikleriniz..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={{ ...inputStyle, resize: "vertical" }} />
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
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.08)", padding: "26px 18px", color: "#94a3b8" }}>
        <div className="lp-footer-inner">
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

      {/* 7 GÜN ÜCRETSİZ DENE / CANLI DEMO MODALI (4. ÖZELLİK) */}
      {demoModalOpen && (
        <div
          onClick={() => setDemoModalOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            background: "rgba(2, 6, 23, 0.78)",
            backdropFilter: "blur(10px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-card"
            style={{
              width: "100%",
              maxWidth: "460px",
              padding: "28px 24px",
              borderRadius: "22px",
              background: "#0f172a",
              border: "1px solid rgba(56,189,248,0.35)",
              boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
              position: "relative",
            }}
          >
            <button
              onClick={() => setDemoModalOpen(false)}
              style={{ position: "absolute", top: "14px", right: "14px", background: "rgba(255,255,255,0.06)", border: "none", borderRadius: "9px", width: "34px", height: "34px", color: "#cbd5e1", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
            >
              <X size={18} />
            </button>

            <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "5px 12px", borderRadius: "999px", background: "rgba(16,185,129,0.14)", color: "#34d399", fontSize: "11px", fontWeight: 700, marginBottom: "14px" }}>
              <Sparkles size={13} /> Anında Deneme Erişimi
            </div>

            <h3 style={{ fontSize: "22px", fontWeight: 800, marginBottom: "8px" }}>
              ShiftX'i <span style={{ color: "#10b981" }}>7 gün ücretsiz</span> deneyin
            </h3>
            <p style={{ fontSize: "13.5px", color: "#94a3b8", lineHeight: 1.6, marginBottom: "22px" }}>
              İsterseniz hemen canlı QR Terminalini veya Rapor Portalını açıp inceleyebilir, isterseniz WhatsApp'tan şirketinize özel 7 günlük deneme lisansı alabilirsiniz.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <button
                onClick={() => { setDemoModalOpen(false); onEnterTerminal(); }}
                style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "13px", borderRadius: "12px", background: "linear-gradient(135deg, #10b981 0%, #059669 100%)", border: "none", color: "#fff", fontSize: "14px", fontWeight: 700, cursor: "pointer" }}
              >
                <QrCode size={17} /> QR Terminalini Hemen Aç
              </button>
              <button
                onClick={() => { setDemoModalOpen(false); onEnterPortal(); }}
                style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "13px", borderRadius: "12px", background: "rgba(56,189,248,0.12)", border: "1px solid rgba(56,189,248,0.35)", color: "#38bdf8", fontSize: "14px", fontWeight: 700, cursor: "pointer" }}
              >
                <BarChart3 size={17} /> Rapor Portalını İncele
              </button>
              <button
                onClick={() => {
                  setDemoModalOpen(false);
                  openWhatsApp("Merhaba, ShiftX PDKS için 7 günlük ücretsiz deneme lisansı almak istiyorum.");
                }}
                style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "12px", borderRadius: "12px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)", color: "#e2e8f0", fontSize: "13.5px", fontWeight: 600, cursor: "pointer" }}
              >
                <MessageCircle size={16} color="#10b981" /> WhatsApp'tan Deneme Lisansı İste
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}