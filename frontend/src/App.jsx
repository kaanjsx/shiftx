import { useState, useEffect } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  ShieldCheck,
  QrCode,
  Users,
  CalendarClock,
  Activity,
  Clock,
  ArrowDownLeft,
  ArrowUpRight,
  Maximize2,
  Minimize2,
  Sun,
  Moon,
  Wifi,
  Plus,
  Trash2,
  CheckCircle2,
  Download,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "https://shiftx-backend-exe0.onrender.com";

function App() {
  const urlParams = new URLSearchParams(window.location.search);
  const scanTokenFromUrl = urlParams.get("scan");

  const [tab, setTab] = useState("qr");
  const [kiosk, setKiosk] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [token, setToken] = useState("");
  const [remaining, setRemaining] = useState(30);
  const [logs, setLogs] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [shifts, setShifts] = useState([]);
  const [now, setNow] = useState(new Date());
  const [connected, setConnected] = useState(true);

  const [newEmpName, setNewEmpName] = useState("");
  const [newEmpShift, setNewEmpShift] = useState("");
  const [newShiftName, setNewShiftName] = useState("");
  const [newShiftStart, setNewShiftStart] = useState("09:00");
  const [newShiftEnd, setNewShiftEnd] = useState("18:00");
  const [newShiftTol, setNewShiftTol] = useState(10);
  const [selectedEmpId, setSelectedEmpId] = useState("");
  const [toast, setToast] = useState(null);

  const [mobileStatus, setMobileStatus] = useState(null);
  const [mobileLoading, setMobileLoading] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchQR = async () => {
    try {
      const res = await fetch(`${API_URL}/qr/current`);
      const data = await res.json();
      setToken(data.token);
      setRemaining(data.remaining_seconds);
      setConnected(true);
    } catch {
      setConnected(false);
    }
  };

  const fetchLogs = async () => {
    try {
      const res = await fetch(`${API_URL}/attendance/today`);
      setLogs(await res.json());
    } catch {}
  };

  const fetchEmployees = async () => {
    try {
      const res = await fetch(`${API_URL}/employees`);
      const data = await res.json();
      setEmployees(data);
      if (data.length > 0 && !selectedEmpId) {
        setSelectedEmpId(String(data[0].id));
      }
    } catch {}
  };

  const fetchShifts = async () => {
    try {
      const res = await fetch(`${API_URL}/shifts`);
      setShifts(await res.json());
    } catch {}
  };

  useEffect(() => {
    fetchQR();
    fetchLogs();
    fetchEmployees();
    fetchShifts();

    const timer = setInterval(() => {
      setNow(new Date());
      setRemaining((prev) => {
        if (prev <= 1) {
          fetchQR();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    const logInterval = setInterval(fetchLogs, 3000);
    return () => {
      clearInterval(timer);
      clearInterval(logInterval);
    };
  }, []);

const getDeviceId = () => {
    let id = localStorage.getItem("shiftx_device_id");
    if (!id) {
      id = "dev_" + Math.random().toString(36).substring(2) + Date.now().toString(36);
      localStorage.setItem("shiftx_device_id", id);
    }
    return id;
  };

  const handleMobileScan = async () => {
    if (!selectedEmpId || !scanTokenFromUrl) return;
    setMobileLoading(true);

    const deviceId = getDeviceId();

    const sendScan = async (lat = null, lng = null) => {
      try {
        const res = await fetch(`${API_URL}/scan`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            employee_id: Number(selectedEmpId),
            token: scanTokenFromUrl,
            device_id: deviceId,
            lat,
            lng,
          }),
        });
        const data = await res.json();
        if (res.ok) {
          setMobileStatus({ ok: true, data });
        } else {
          setMobileStatus({ ok: false, msg: data.detail || "QR süresi dolmuş veya geçersiz!" });
        }
      } catch {
        setMobileStatus({ ok: false, msg: "Sunucuya bağlanılamadı. Aynı Wi-Fi'da olduğunuzdan emin olun." });
      } finally {
        setMobileLoading(false);
      }
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => sendScan(pos.coords.latitude, pos.coords.longitude),
        () => sendScan(null, null),
        { timeout: 4000, enableHighAccuracy: true }
      );
    } else {
      sendScan(null, null);
    }
  };

  const handleAddEmployee = async (e) => {
    e.preventDefault();
    if (!newEmpName.trim()) return;
    const res = await fetch(`${API_URL}/employees`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        full_name: newEmpName.trim(),
        shift_id: newEmpShift ? Number(newEmpShift) : null,
      }),
    });
    if (res.ok) {
      setNewEmpName("");
      setNewEmpShift("");
      fetchEmployees();
      showToast("Personel eklendi");
    }
  };

  const handleDeleteEmployee = async (id) => {
    await fetch(`${API_URL}/employees/${id}`, { method: "DELETE" });
    fetchEmployees();
    fetchLogs();
    showToast("Personel silindi");
  };

  const handleAddShift = async (e) => {
    e.preventDefault();
    if (!newShiftName.trim()) return;
    const res = await fetch(`${API_URL}/shifts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newShiftName.trim(),
        start_time: newShiftStart,
        end_time: newShiftEnd,
        tolerance_min: Number(newShiftTol),
      }),
    });
    if (res.ok) {
      setNewShiftName("");
      fetchShifts();
      showToast("Vardiya oluşturuldu");
    }
  };

  const handleDeleteShift = async (id) => {
    await fetch(`${API_URL}/shifts/${id}`, { method: "DELETE" });
    fetchShifts();
    fetchEmployees();
    showToast("Vardiya silindi");
  };

  const handleTestScan = async () => {
    if (!selectedEmpId || !token) return;
    const res = await fetch(`${API_URL}/scan`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ employee_id: Number(selectedEmpId), token }),
    });
    const data = await res.json();
    if (res.ok) {
      fetchLogs();
      showToast(`${data.employee} — ${data.action} (${data.time})`);
    } else {
      showToast(data.detail || "Okutma hatası", "error");
    }
  };

  const isExpiring = remaining <= 6;
  const progress = (remaining / 30) * 100;
  const scanUrl = `${window.location.origin}/?scan=${token}`;
  const inCount = logs.filter((l) => l.action === "Giriş").length;
  const outCount = logs.filter((l) => l.action === "Çıkış").length;

  const inputStyle = {
    padding: "11px 14px",
    borderRadius: "12px",
    border: "1px solid var(--card-border)",
    background: "var(--item-bg)",
    color: "var(--text)",
    fontFamily: "inherit",
    fontSize: "14px",
    outline: "none",
  };

  // 1) TELEFONLA QR OKUTULDUĞUNDA AÇILAN MOBİL EKRAN
  if (scanTokenFromUrl) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
        <div className="glass-card" style={{ width: "100%", maxWidth: "400px", padding: "32px 24px", textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "16px" }}>
            <div style={{ width: "54px", height: "54px", borderRadius: "16px", background: "linear-gradient(135deg, #10b981 0%, #059669 100%)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 25px rgba(16, 185, 129, 0.45)" }}>
              <ShieldCheck size={28} color="#fff" />
            </div>
          </div>

          <h1 style={{ fontSize: "24px", fontWeight: 800, marginBottom: "4px" }}>
            Shift<span style={{ color: "var(--accent)" }}>X</span> Mobil
          </h1>
          <p style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "24px" }}>
            QR doğrulandı • Personelinizi seçip onaylayın
          </p>

          {mobileStatus ? (
            <div style={{ padding: "20px", borderRadius: "16px", background: mobileStatus.ok ? "var(--accent-soft)" : "rgba(244, 63, 94, 0.14)", border: `1px solid ${mobileStatus.ok ? "var(--accent)" : "var(--danger)"}` }}>
              {mobileStatus.ok ? (
                <>
                  <CheckCircle2 size={40} color="var(--accent)" style={{ marginBottom: "10px" }} />
                  <div style={{ fontSize: "18px", fontWeight: 800 }}>{mobileStatus.data.employee}</div>
                  <div style={{ fontSize: "15px", color: "var(--accent)", fontWeight: 700, marginTop: "6px" }}>
                    {mobileStatus.data.action} Başarılı • {mobileStatus.data.time}
                  </div>
                  <div style={{ fontSize: "13px", color: "var(--text-muted)", marginTop: "4px" }}>
                    Durum: {mobileStatus.data.status}
                  </div>
                </>
              ) : (
                <>
                  <div style={{ fontSize: "15px", fontWeight: 700, color: "var(--danger)" }}>{mobileStatus.msg}</div>
                  <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "8px" }}>
                    Lütfen ekrandaki güncel QR kodu tekrar okutun.
                  </p>
                </>
              )}
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <select
                value={selectedEmpId}
                onChange={(e) => setSelectedEmpId(e.target.value)}
                style={{ padding: "14px", borderRadius: "14px", border: "1px solid var(--card-border)", background: "var(--item-bg)", color: "var(--text)", fontSize: "15px", fontWeight: 600 }}
              >
                {employees.length === 0 && <option value="">Personel bulunamadı</option>}
                {employees.map((e) => (
                  <option key={e.id} value={e.id} style={{ color: "#000" }}>{e.full_name}</option>
                ))}
              </select>

              <button
                onClick={handleMobileScan}
                disabled={mobileLoading || employees.length === 0}
                style={{ padding: "15px", borderRadius: "14px", border: "none", background: "linear-gradient(135deg, #10b981 0%, #059669 100%)", color: "#fff", fontSize: "16px", fontWeight: 700, cursor: "pointer", boxShadow: "0 10px 25px rgba(16, 185, 129, 0.35)" }}
              >
                {mobileLoading ? "Kaydediliyor..." : "Giriş / Çıkış Yap"}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // 2) TAM EKRAN KİOSK MODU
  if (kiosk) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px", position: "relative" }}>
        <button className="icon-btn" onClick={() => setKiosk(false)} style={{ position: "absolute", top: "20px", right: "20px" }}>
          <Minimize2 size={16} /> Kiosk'tan Çık
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "18px" }}>
          <div className="live-dot" style={{ background: connected ? "var(--accent)" : "var(--danger)" }} />
          <span style={{ fontSize: "14px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", color: "var(--text-muted)" }}>
            Shift<span style={{ color: "var(--accent)" }}>X</span> • Kiosk Terminali
          </span>
        </div>

        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "48px", fontWeight: 700, marginBottom: "28px" }}>
          {now.toLocaleTimeString("tr-TR")}
        </div>

        <div className={`qr-stage ${isExpiring ? "expiring" : ""}`} style={{ padding: "28px" }}>
          <div className="laser-line" />
          {token ? <QRCodeSVG value={scanUrl} size={280} level="H" /> : <p style={{ color: "#000" }}>Yükleniyor...</p>}
        </div>

        <div style={{ width: "300px", marginTop: "28px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "15px", fontWeight: 700, marginBottom: "10px" }}>
            <span style={{ color: "var(--text-muted)" }}>Kod Yenilenme</span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", color: isExpiring ? "var(--danger)" : "var(--accent)" }}>{remaining}s</span>
          </div>
          <div style={{ height: "8px", background: "var(--card-border)", borderRadius: "999px", overflow: "hidden" }}>
            <div style={{ width: `${progress}%`, height: "100%", background: isExpiring ? "var(--danger)" : "var(--accent)", transition: "width 1s linear" }} />
          </div>
        </div>
      </div>
    );
  }

  // 3) ANA YÖNETİM PANELİ
  return (
    <div className="app-shell">
      {toast && (
        <div className="glass-card" style={{ position: "fixed", bottom: "20px", right: "20px", padding: "14px 20px", display: "flex", alignItems: "center", gap: "10px", zIndex: 1000, borderColor: toast.type === "error" ? "var(--danger)" : "var(--accent)", fontSize: "14px", fontWeight: 600 }}>
          <CheckCircle2 size={18} color={toast.type === "error" ? "var(--danger)" : "var(--accent)"} />
          {toast.msg}
        </div>
      )}

      <aside className="sidebar">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "0 8px", marginBottom: "24px" }}>
            <div style={{ width: "42px", height: "42px", borderRadius: "12px", background: "linear-gradient(135deg, #10b981 0%, #059669 100%)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 22px rgba(16, 185, 129, 0.4)" }}>
              <ShieldCheck size={22} color="#fff" />
            </div>
            <div>
              <div style={{ fontSize: "20px", fontWeight: 800, letterSpacing: "-0.5px" }}>
                Shift<span style={{ color: "var(--accent)", textShadow: "0 0 18px var(--accent-glow)" }}>X</span>
              </div>
              <div style={{ fontSize: "11px", color: "var(--text-muted)", fontWeight: 600 }}>ENTERPRISE SUITE</div>
            </div>
          </div>

          <nav style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <button className={`nav-btn ${tab === "qr" ? "active" : ""}`} onClick={() => setTab("qr")}><QrCode size={18} /> QR Terminali</button>
            <button className={`nav-btn ${tab === "logs" ? "active" : ""}`} onClick={() => setTab("logs")}><Activity size={18} /> Canlı Akış</button>
            <button className={`nav-btn ${tab === "staff" ? "active" : ""}`} onClick={() => setTab("staff")}><Users size={18} /> Personeller</button>
            <button className={`nav-btn ${tab === "shifts" ? "active" : ""}`} onClick={() => setTab("shifts")}><CalendarClock size={18} /> Vardiyalar</button>
          </nav>
        </div>

        <div className="glass-card" style={{ padding: "14px 16px", borderRadius: "16px", marginTop: "16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", fontWeight: 700 }}>
            <div className="live-dot" style={{ background: connected ? "var(--accent)" : "var(--danger)" }} />
            <span style={{ color: connected ? "var(--accent)" : "var(--danger)" }}>
              {connected ? "Sunucu Çevrimiçi" : "Bağlantı Koptu"}
            </span>
          </div>
          <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "4px" }}>
            {employees.length} Personel • {shifts.length} Vardiya
          </div>
        </div>
      </aside>

      <main style={{ flex: 1, padding: "28px 36px", overflowY: "auto" }}>
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <h1 style={{ fontSize: "24px", fontWeight: 800, letterSpacing: "-0.5px" }}>
              {tab === "qr" && "Dinamik QR Terminali"}
              {tab === "logs" && "Canlı Giriş / Çıkış Akışı"}
              {tab === "staff" && "Personel Yönetimi"}
              {tab === "shifts" && "Vardiya & Mesai Planı"}
            </h1>
            <p style={{ fontSize: "13px", color: "var(--text-muted)", marginTop: "2px" }}>
              {now.toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            <div className="icon-btn" style={{ fontFamily: "'JetBrains Mono', monospace", cursor: "default" }}>
              <Clock size={15} color="var(--accent)" />
              {now.toLocaleTimeString("tr-TR")}
            </div>
            <button className="icon-btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              {theme === "dark" ? "Aydınlık" : "Karanlık"}
            </button>
            <button className="icon-btn" onClick={() => setKiosk(true)} style={{ background: "var(--accent)", color: "#fff", borderColor: "var(--accent)" }}>
              <Maximize2 size={15} /> Kiosk Modu
            </button>
          </div>
        </header>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "14px", marginBottom: "24px" }}>
          <div className="glass-card" style={{ padding: "18px 20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "var(--text-muted)", fontWeight: 600 }}><span>Toplam Hareket</span><Activity size={16} color="#38bdf8" /></div>
            <div style={{ fontSize: "28px", fontWeight: 800, marginTop: "6px" }}>{logs.length}</div>
          </div>
          <div className="glass-card" style={{ padding: "18px 20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "var(--text-muted)", fontWeight: 600 }}><span>Bugün Giriş</span><ArrowDownLeft size={16} color="var(--accent)" /></div>
            <div style={{ fontSize: "28px", fontWeight: 800, marginTop: "6px", color: "var(--accent)" }}>{inCount}</div>
          </div>
          <div className="glass-card" style={{ padding: "18px 20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "var(--text-muted)", fontWeight: 600 }}><span>Bugün Çıkış</span><ArrowUpRight size={16} color="#f59e0b" /></div>
            <div style={{ fontSize: "28px", fontWeight: 800, marginTop: "6px", color: "#f59e0b" }}>{outCount}</div>
          </div>
          <div className="glass-card" style={{ padding: "18px 20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "var(--text-muted)", fontWeight: 600 }}><span>Kayıtlı Personel</span><Users size={16} color="#a78bfa" /></div>
            <div style={{ fontSize: "28px", fontWeight: 800, marginTop: "6px" }}>{employees.length}</div>
          </div>
        </div>

        {tab === "qr" && (
          <div className="qr-grid" style={{ display: "grid", gridTemplateColumns: "minmax(300px, 420px) 1fr", gap: "24px" }}>
            <div className="glass-card" style={{ padding: "28px 22px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
              <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "1.4px", textTransform: "uppercase", color: "var(--accent)", background: "var(--accent-soft)", padding: "6px 14px", borderRadius: "999px", marginBottom: "14px" }}>
                Aktif Giriş Noktası
              </span>
              <h2 style={{ fontSize: "19px", fontWeight: 700, marginBottom: "6px" }}>Okut & Mesaiye Başla</h2>
              <p style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "22px" }}>
                Fotoğraf hilesine karşı 30 saniyede bir yenilenir
              </p>

              <div className={`qr-stage ${isExpiring ? "expiring" : ""}`}>
                <div className="laser-line" />
                {token ? <QRCodeSVG value={scanUrl} size={220} level="H" /> : <p style={{ color: "#000" }}>Bağlanıyor...</p>}
              </div>

              <div style={{ width: "100%", maxWidth: "260px", marginTop: "22px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", fontWeight: 600, marginBottom: "8px" }}>
                  <span style={{ color: "var(--text-muted)" }}>Yenilenmeye</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", color: isExpiring ? "var(--danger)" : "var(--accent)" }}>{remaining}s</span>
                </div>
                <div style={{ height: "6px", background: "var(--card-border)", borderRadius: "999px", overflow: "hidden" }}>
                  <div style={{ width: `${progress}%`, height: "100%", background: isExpiring ? "var(--danger)" : "var(--accent)", transition: "width 1s linear" }} />
                </div>
              </div>

              <div style={{ width: "100%", marginTop: "22px", paddingTop: "16px", borderTop: "1px solid var(--card-border)", display: "flex", gap: "8px" }}>
                <select value={selectedEmpId} onChange={(e) => setSelectedEmpId(e.target.value)} style={{ ...inputStyle, flex: 1, fontSize: "13px" }}>
                  {employees.length === 0 && <option value="">Önce personel ekle</option>}
                  {employees.map((e) => (
                    <option key={e.id} value={e.id} style={{ color: "#000" }}>{e.full_name}</option>
                  ))}
                </select>
                <button onClick={handleTestScan} disabled={employees.length === 0} className="icon-btn" style={{ background: "var(--accent)", color: "#fff", borderColor: "var(--accent)" }}>
                  Test Okut
                </button>
              </div>
            </div>

            <div className="glass-card" style={{ padding: "24px", display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
                <h2 style={{ fontSize: "18px", fontWeight: 700 }}>Son Hareketler</h2>
                <span style={{ fontSize: "12px", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Wifi size={14} color="var(--accent)" /> Canlı
                </span>
              </div>

              {logs.length === 0 ? (
                <div style={{ flex: 1, minHeight: "220px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", border: "1px dashed var(--card-border)", borderRadius: "16px", color: "var(--text-muted)" }}>
                  <Activity size={36} style={{ opacity: 0.4, marginBottom: "10px" }} />
                  <p style={{ fontSize: "14px", fontWeight: 600 }}>Henüz okutma yapılmadı</p>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxHeight: "380px", overflowY: "auto" }}>
                  {logs.map((log) => {
                    const isIn = log.action === "Giriş";
                    return (
                      <div key={log.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", borderRadius: "14px", background: "var(--item-bg)", border: "1px solid var(--card-border)" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <div style={{ width: "36px", height: "36px", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "13px", background: isIn ? "var(--accent-soft)" : "rgba(245, 158, 11, 0.14)", color: isIn ? "var(--accent)" : "#f59e0b" }}>
                            {log.employee.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <div style={{ fontWeight: 700, fontSize: "14px" }}>{log.employee}</div>
                            <div style={{ fontSize: "12px", color: log.status?.includes("Geç") ? "var(--danger)" : "var(--text-muted)" }}>{log.status || "Zamanında"}</div>
                          </div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <span style={{ fontSize: "11px", fontWeight: 700, padding: "4px 10px", borderRadius: "8px", background: isIn ? "var(--accent-soft)" : "rgba(245, 158, 11, 0.14)", color: isIn ? "var(--accent)" : "#f59e0b" }}>{log.action}</span>
                          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "var(--text-muted)", marginTop: "4px" }}>{log.time}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {tab === "logs" && (
          <div className="glass-card" style={{ padding: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px", flexWrap: "wrap", gap: "12px" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700 }}>Bugünkü Tüm Giriş / Çıkış Kayıtları</h2>
              <a href={`${API_URL}/export/excel`} className="icon-btn" style={{ background: "var(--accent)", color: "#fff", borderColor: "var(--accent)", textDecoration: "none" }}>
                <Download size={16} /> Excel İndir (.xlsx)
              </a>
            </div>
            {logs.length === 0 ? (
              <p style={{ color: "var(--text-muted)" }}>Henüz kayıt yok.</p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {logs.map((log) => (
                  <div key={log.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", borderRadius: "14px", background: "var(--item-bg)", border: "1px solid var(--card-border)", flexWrap: "wrap", gap: "8px" }}>
                    <span style={{ fontWeight: 700 }}>{log.employee}</span>
                    <span style={{ fontSize: "13px", color: log.status?.includes("Geç") ? "var(--danger)" : "var(--accent)" }}>{log.status}</span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "13px" }}>{log.action} • {log.time}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "staff" && (
          <div style={{ display: "grid", gap: "20px" }}>
            <form onSubmit={handleAddEmployee} className="glass-card" style={{ padding: "20px", display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
              <input type="text" placeholder="Ad Soyad (ör. Ahmet Yılmaz)" value={newEmpName} onChange={(e) => setNewEmpName(e.target.value)} style={{ ...inputStyle, flex: 1, minWidth: "180px" }} />
              <select value={newEmpShift} onChange={(e) => setNewEmpShift(e.target.value)} style={{ ...inputStyle, minWidth: "160px" }}>
                <option value="" style={{ color: "#000" }}>Vardiya Seç (Opsiyonel)</option>
                {shifts.map((s) => (
                  <option key={s.id} value={s.id} style={{ color: "#000" }}>{s.name} ({s.start_time}-{s.end_time})</option>
                ))}
              </select>
              <button type="submit" className="icon-btn" style={{ background: "var(--accent)", color: "#fff", borderColor: "var(--accent)", padding: "11px 20px" }}>
                <Plus size={16} /> Personel Ekle
              </button>
            </form>

            <div className="glass-card" style={{ padding: "20px" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "16px" }}>Personel Listesi ({employees.length})</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {employees.map((e) => (
                  <div key={e.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", borderRadius: "14px", background: "var(--item-bg)", border: "1px solid var(--card-border)" }}>
                    <div>
                      <div style={{ fontWeight: 700 }}>{e.full_name}</div>
                      <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>Vardiya: {e.shift_name}</div>
                    </div>
                    <button onClick={() => handleDeleteEmployee(e.id)} className="icon-btn" style={{ padding: "8px 12px", color: "var(--danger)" }}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "shifts" && (
          <div style={{ display: "grid", gap: "20px" }}>
            <form onSubmit={handleAddShift} className="glass-card" style={{ padding: "20px", display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
              <input type="text" placeholder="Vardiya Adı (ör. Sabah)" value={newShiftName} onChange={(e) => setNewShiftName(e.target.value)} style={{ ...inputStyle, flex: 1, minWidth: "150px" }} />
              <input type="time" value={newShiftStart} onChange={(e) => setNewShiftStart(e.target.value)} style={inputStyle} />
              <input type="time" value={newShiftEnd} onChange={(e) => setNewShiftEnd(e.target.value)} style={inputStyle} />
              <input type="number" value={newShiftTol} onChange={(e) => setNewShiftTol(e.target.value)} style={{ ...inputStyle, width: "90px" }} title="Tolerans (dk)" />
              <button type="submit" className="icon-btn" style={{ background: "var(--accent)", color: "#fff", borderColor: "var(--accent)", padding: "11px 20px" }}>
                <Plus size={16} /> Vardiya Ekle
              </button>
            </form>

            <div className="glass-card" style={{ padding: "20px" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "16px" }}>Tanımlı Vardiyalar ({shifts.length})</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {shifts.map((s) => (
                  <div key={s.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", borderRadius: "14px", background: "var(--item-bg)", border: "1px solid var(--card-border)" }}>
                    <div>
                      <div style={{ fontWeight: 700 }}>{s.name}</div>
                      <div style={{ fontSize: "12px", color: "var(--text-muted)", fontFamily: "'JetBrains Mono', monospace" }}>
                        {s.start_time} – {s.end_time} • Tolerans: {s.tolerance_min} dk
                      </div>
                    </div>
                    <button onClick={() => handleDeleteShift(s.id)} className="icon-btn" style={{ padding: "8px 12px", color: "var(--danger)" }}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;