import { useState, useEffect } from "react";
import {
  ShieldCheck,
  QrCode,
  MapPin,
  FileSpreadsheet,
  Smartphone,
  ArrowRight,
  BarChart3,
  Lock,
  Zap,
  CheckCircle2,
  Clock,
} from "lucide-react";

export default function LandingPage({ onEnterTerminal, onEnterPortal }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [scanLine, setScanLine] = useState(0);
  const [demoCount, setDemoCount] = useState(28);

  useEffect(() => {
    const interval = setInterval(() => {
      setDemoCount((prev) => (prev <= 1 ? 30 : prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let frame;
    const animate = () => {
      setScanLine((prev) => (prev + 1.2) % 100);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const chartData = [68, 84, 72, 95, 88, 92, 98];
  const days = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at 15% 15%, rgba(16,185,129,0.16), transparent 40%), radial-gradient(circle at 85% 20%, rgba(56,189,248,0.12), transparent 40%), #070b11",
        color: "#f8fafc",
        overflowX: "hidden",
        fontFamily: "inherit",
        position: "relative",
      }}
    >
      {/* Arka plan 3D ızgara efekti */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage: "radial-gradient(ellipse at center, black 35%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 35%, transparent 80%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Üst Navbar */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          backdropFilter: "blur(16px)",
          background: "rgba(7, 11, 17, 0.72)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "16px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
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
                boxShadow: "0 0 22px rgba(16,185,129,0.45)",
              }}
            >
              <ShieldCheck size={21} color="#fff" />
            </div>
            <div>
              <div style={{ fontSize: "20px", fontWeight: 800, letterSpacing: "-0.4px" }}>
                Shift<span style={{ color: "#10b981" }}>X</span>
              </div>
              <div style={{ fontSize: "10px", color: "#94a3b8", fontWeight: 700, letterSpacing: "1.2px" }}>
                ENTERPRISE PDKS
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button
              onClick={onEnterPortal}
              style={{
                padding: "9px 16px",
                borderRadius: "10px",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "#e2e8f0",
                fontWeight: 600,
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              Yönetim Paneli
            </button>
            <button
              onClick={onEnterTerminal}
              style={{
                padding: "9px 18px",
                borderRadius: "10px",
                background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                border: "none",
                color: "#fff",
                fontWeight: 700,
                fontSize: "13px",
                cursor: "pointer",
                boxShadow: "0 0 20px rgba(16,185,129,0.35)",
              }}
            >
              QR Terminali Başlat
            </button>
          </div>
        </div>
      </header>

      {/* HERO Bölümü */}
      <section
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "70px 24px 50px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "48px",
          alignItems: "center",
        }}
      >
        {/* Sol Metin Alanı */}
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 14px",
              borderRadius: "999px",
              background: "rgba(16,185,129,0.12)",
              border: "1px solid rgba(16,185,129,0.35)",
              color: "#34d399",
              fontSize: "12px",
              fontWeight: 700,
              marginBottom: "22px",
            }}
          >
            <Zap size={14} /> Yeni Nesil Bulut PDKS & Puantaj Platformu
          </div>

          <h1
            style={{
              fontSize: "clamp(34px, 5vw, 56px)",
              fontWeight: 900,
              lineHeight: 1.06,
              letterSpacing: "-1.5px",
              marginBottom: "20px",
            }}
          >
            Personel Takibinde{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #10b981 0%, #38bdf8 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              3D Güvenlik
            </span>{" "}
            Dönemi.
          </h1>

          <p
            style={{
              fontSize: "16px",
              lineHeight: 1.65,
              color: "#94a3b8",
              marginBottom: "32px",
              maxWidth: "520px",
            }}
          >
            30 saniyede bir yenilenen dinamik TOTP QR kodu, cihaz kilidi ve GPS konum doğrulamasıyla
            personelinizin yerine okutma hilesini sıfıra indirin. Tek tıkla Excel puantaj raporunuzu alın.
          </p>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <button
              onClick={onEnterTerminal}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "14px 26px",
                borderRadius: "14px",
                background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                border: "none",
                color: "#fff",
                fontSize: "15px",
                fontWeight: 800,
                cursor: "pointer",
                boxShadow: "0 12px 30px rgba(16,185,129,0.4)",
              }}
            >
              Hemen Terminali Aç <ArrowRight size={18} />
            </button>
            <button
              onClick={onEnterPortal}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "14px 24px",
                borderRadius: "14px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.14)",
                color: "#f8fafc",
                fontSize: "15px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              <BarChart3 size={18} color="#38bdf8" /> Rapor & Yönetim Portalı
            </button>
          </div>

          <div
            style={{
              display: "flex",
              gap: "24px",
              marginTop: "36px",
              flexWrap: "wrap",
              fontSize: "13px",
              color: "#cbd5e1",
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <CheckCircle2 size={16} color="#10b981" /> Kurulum gerektirmez
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <CheckCircle2 size={16} color="#10b981" /> Saniyede Excel export
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <CheckCircle2 size={16} color="#10b981" /> Çoklu şirket desteği
            </span>
          </div>
        </div>

        {/* Sağ 3D İnteraktif Hologram Sahne */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            perspective: "1200px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "420px",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "420px",
              transformStyle: "preserve-3d",
              transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
              transition: "transform 0.15s ease-out",
              position: "relative",
            }}
          >
            {/* Ana 3D Cam Kart */}
            <div
              style={{
                background: "rgba(15, 23, 42, 0.78)",
                border: "1px solid rgba(16, 185, 129, 0.35)",
                borderRadius: "24px",
                padding: "24px",
                backdropFilter: "blur(20px)",
                boxShadow:
                  "0 30px 70px rgba(0,0,0,0.65), 0 0 40px rgba(16,185,129,0.18), inset 0 1px 0 rgba(255,255,255,0.15)",
                transform: "translateZ(20px)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "18px",
                }}
              >
                <span style={{ fontSize: "12px", fontWeight: 700, color: "#10b981" }}>
                  ● CANLI TERMİNAL
                </span>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "12px",
                    color: "#94a3b8",
                  }}
                >
                  Yenileme: {demoCount}s
                </span>
              </div>

              {/* 3D QR Alanı */}
              <div
                style={{
                  position: "relative",
                  height: "170px",
                  borderRadius: "16px",
                  background: "linear-gradient(145deg, #0b1220, #111c30)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  marginBottom: "18px",
                }}
              >
                <QrCode size={110} color="#10b981" strokeWidth={1.5} />
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: `${scanLine}%`,
                    height: "3px",
                    background: "#34d399",
                    boxShadow: "0 0 18px #10b981, 0 0 8px #fff",
                  }}
                />
              </div>

              {/* Canlı Mini Grafik */}
              <div
                style={{
                  background: "rgba(255,255,255,0.03)",
                  borderRadius: "14px",
                  padding: "14px",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "11px",
                    color: "#94a3b8",
                    marginBottom: "10px",
                  }}
                >
                  <span>Haftalık Zamanında Giriş</span>
                  <span style={{ color: "#10b981", fontWeight: 700 }}>%94.2</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-end",
                    gap: "8px",
                    height: "64px",
                  }}
                >
                  {chartData.map((val, i) => (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "4px",
                        height: "100%",
                        justifyContent: "flex-end",
                      }}
                    >
                      <div
                        style={{
                          width: "100%",
                          height: `${val}%`,
                          borderRadius: "5px 5px 2px 2px",
                          background:
                            i === chartData.length - 1
                              ? "linear-gradient(180deg, #34d399, #059669)"
                              : "rgba(56, 189, 248, 0.35)",
                          boxShadow:
                            i === chartData.length - 1
                              ? "0 0 12px rgba(16,185,129,0.5)"
                              : "none",
                        }}
                      />
                      <span style={{ fontSize: "9px", color: "#64748b" }}>{days[i]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Havada Süzülen Üst Sağ Rozet */}
            <div
              style={{
                position: "absolute",
                top: "-22px",
                right: "-18px",
                background: "rgba(15, 23, 42, 0.92)",
                border: "1px solid rgba(56,189,248,0.45)",
                borderRadius: "14px",
                padding: "10px 14px",
                backdropFilter: "blur(12px)",
                transform: "translateZ(60px)",
                boxShadow: "0 15px 35px rgba(0,0,0,0.5)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "12px",
                fontWeight: 700,
              }}
            >
              <MapPin size={16} color="#38bdf8" />
              <span>GPS Doğrulandı • 12m</span>
            </div>

            {/* Havada Süzülen Alt Sol Rozet */}
            <div
              style={{
                position: "absolute",
                bottom: "-20px",
                left: "-18px",
                background: "rgba(15, 23, 42, 0.92)",
                border: "1px solid rgba(16,185,129,0.45)",
                borderRadius: "14px",
                padding: "10px 14px",
                backdropFilter: "blur(12px)",
                transform: "translateZ(50px)",
                boxShadow: "0 15px 35px rgba(0,0,0,0.5)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "12px",
                fontWeight: 700,
              }}
            >
              <Lock size={16} color="#10b981" />
              <span>Cihaz Kilidi Aktif</span>
            </div>
          </div>
        </div>
      </section>

      {/* Özellikler Kartları */}
      <section
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "40px 24px 80px",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <h2 style={{ fontSize: "clamp(26px, 3.5vw, 36px)", fontWeight: 800, letterSpacing: "-0.8px" }}>
            Neden <span style={{ color: "#10b981" }}>ShiftX</span>?
          </h2>
          <p style={{ color: "#94a3b8", marginTop: "8px", fontSize: "15px" }}>
            İşletmeniz için tasarlanmış 4 katmanlı modern takip mimarisi
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "18px",
          }}
        >
          {[
            {
              icon: <Clock size={22} color="#10b981" />,
              title: "30 Saniyelik TOTP QR",
              desc: "Ekrandaki QR kod her 30 saniyede bir kriptografik olarak yenilenir, fotoğraf hilesini önler.",
            },
            {
              icon: <Smartphone size={22} color="#38bdf8" />,
              title: "Tek Cihaz Kilidi",
              desc: "Her personel yalnızca kendi telefonuna tanımlanır; başkasının yerine okutma imkansızdır.",
            },
            {
              icon: <MapPin size={22} color="#f59e0b" />,
              title: "GPS Geofencing",
              desc: "Belirlediğiniz iş yeri koordinatının dışındaki hiçbir konumdan giriş-çıkış onaylanmaz.",
            },
            {
              icon: <FileSpreadsheet size={22} color="#a78bfa" />,
              title: "Otomatik Excel Puantaj",
              desc: "Giriş, çıkış ve geç kalma verilerini tek tıkla renkli ve düzenli .xlsx raporuna dönüştürün.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              style={{
                background: "rgba(15, 23, 42, 0.65)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "18px",
                padding: "24px",
                backdropFilter: "blur(12px)",
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  background: "rgba(255,255,255,0.05)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "16px",
                }}
              >
                {item.icon}
              </div>
              <h3 style={{ fontSize: "17px", fontWeight: 700, marginBottom: "8px" }}>{item.title}</h3>
              <p style={{ fontSize: "13px", color: "#94a3b8", lineHeight: 1.6 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Alt Footer */}
      <footer
        style={{
          position: "relative",
          zIndex: 1,
          borderTop: "1px solid rgba(255,255,255,0.07)",
          padding: "24px",
          textAlign: "center",
          fontSize: "12px",
          color: "#64748b",
        }}
      >
        © 2026 ShiftX Kurumsal PDKS Sistemleri • Tüm hakları saklıdır.
      </footer>
    </div>
  );
}