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
  LogOut,
  MapPin,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "https://shiftx-backend-exe0.onrender.com";

function App() {
  const urlParams = new URLSearchParams(window.location.search);
  const isAdminPanel = urlParams.get("admin") === "true";
  const isPortal = urlParams.get("portal") === "true";
  const scanTokenFromUrl = urlParams.get("scan");
  const companyIdFromUrl = urlParams.get("company");

  const [portalKey, setPortalKey] = useState(localStorage.getItem("shiftx_portal_key") || "");
  const [portalData, setPortalData] = useState(null);
  const [portalLoading, setPortalLoading] = useState(false);
  const [portalTab, setPortalTab] = useState("overview"); // overview | manage | settings
  const [pSetName, setPSetName] = useState("");
  const [pSetLat, setPSetLat] = useState("");
  const [pSetLng, setPSetLng] = useState("");
  const [pSetDist, setPSetDist] = useState("150");

  // Portal filtreleme & yönetim state'leri
  const [portalFilterEmp, setPortalFilterEmp] = useState("");
  const [portalFilterDate, setPortalFilterDate] = useState("");
  const [portalShifts, setPortalShifts] = useState([]);
  const [pEmpName, setPEmpName] = useState("");
  const [pEmpShift, setPEmpShift] = useState("");
  const [pShiftName, setPShiftName] = useState("");
  const [pShiftStart, setPShiftStart] = useState("09:00");
  const [pShiftEnd, setPShiftEnd] = useState("18:00");
  const [pShiftTol, setPShiftTol] = useState(10);

  const [authLicenseKey, setAuthLicenseKey] = useState("");
  const [adminKey, setAdminKey] = useState(localStorage.getItem("shiftx_super_key") || "");
  const [adminAuthed, setAdminAuthed] = useState(false);
  const [licenseKeys, setLicenseKeys] = useState([]);
  const [adminTab, setAdminTab] = useState("create"); // create | list
  const [keyCompanyName, setKeyCompanyName] = useState("");
  const [keyContactEmail, setKeyContactEmail] = useState("");
  const [keyPlan, setKeyPlan] = useState("Standart");

  const [authToken, setAuthToken] = useState(localStorage.getItem("shiftx_token") || "");
  const [company, setCompany] = useState(null);
  const [authMode, setAuthMode] = useState("login"); // login | register
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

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

  // Mobil okutma state'leri (cihazı hatırlar)
  const [mobileStatus, setMobileStatus] = useState(null);
  const [mobileLoading, setMobileLoading] = useState(false);
  const [mobileEmpId, setMobileEmpId] = useState(localStorage.getItem("shiftx_saved_emp_id") || "");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const authHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${authToken}`,
  });

  const handleLogout = () => {
    localStorage.removeItem("shiftx_token");
    setAuthToken("");
    setCompany(null);
    setLogs([]);
    setEmployees([]);
    setShifts([]);
    setToken("");
  };

  const fetchCompanyProfile = async () => {
    if (!authToken) return;
    try {
      const res = await fetch(`${API_URL}/company/me`, { headers: authHeaders() });
      if (res.status === 401) {
        handleLogout();
        return;
      }
      const data = await res.json();
      setCompany(data);
    } catch {}
  };

  const fetchQR = async () => {
    if (!authToken) return;
    try {
      const res = await fetch(`${API_URL}/qr/current`, { headers: authHeaders() });
      if (res.status === 401) {
        handleLogout();
        return;
      }
      const data = await res.json();
      setToken(data.token);
      setRemaining(data.remaining_seconds);
      setConnected(true);
    } catch {
      setConnected(false);
    }
  };

  const fetchLogs = async () => {
    if (!authToken) return;
    try {
      const res = await fetch(`${API_URL}/attendance/today`, { headers: authHeaders() });
      if (res.ok) setLogs(await res.json());
    } catch {}
  };

  const fetchEmployees = async () => {
    if (!authToken) return;
    try {
      const res = await fetch(`${API_URL}/employees`, { headers: authHeaders() });
      if (res.ok) {
        const data = await res.json();
        setEmployees(data);
        if (data.length > 0 && !selectedEmpId) {
          setSelectedEmpId(String(data[0].id));
        }
      }
    } catch {}
  };

  const fetchShifts = async () => {
    if (!authToken) return;
    try {
      const res = await fetch(`${API_URL}/shifts`, { headers: authHeaders() });
      if (res.ok) setShifts(await res.json());
    } catch {}
  };

  useEffect(() => {
    if (!authToken || scanTokenFromUrl || isAdminPanel || isPortal) return;
    fetchCompanyProfile();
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
  }, [authToken]);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    try {
      const endpoint = authMode === "login" ? "/auth/login" : "/auth/register";
      const body =
        authMode === "login"
          ? { email: authEmail, password: authPassword }
          : {
              company_name: authName,
              email: authEmail,
              password: authPassword,
              license_key: authLicenseKey.trim().toUpperCase(),
            };

      const res = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.detail || "İşlem başarısız", "error");
      } else {
        localStorage.setItem("shiftx_token", data.token);
        setAuthToken(data.token);
        setCompany(data.company);
        showToast(authMode === "login" ? "Hoş geldiniz!" : "Şirketiniz oluşturuldu!");
      }
    } catch {
      showToast("Sunucuya bağlanılamadı.", "error");
    } finally {
      setAuthLoading(false);
    }
  };

  const fetchAdminKeys = async (keyToUse = adminKey) => {
    try {
      const res = await fetch(`${API_URL}/admin/keys`, {
        headers: { "x-admin-key": keyToUse },
      });
      if (res.ok) {
        setLicenseKeys(await res.json());
        setAdminAuthed(true);
        localStorage.setItem("shiftx_super_key", keyToUse);
      } else {
        showToast("Yönetici anahtarı hatalı!", "error");
      }
    } catch {
      showToast("Sunucuya bağlanılamadı.", "error");
    }
  };

  const fetchPortalShifts = async (keyToUse) => {
    try {
      const res = await fetch(`${API_URL}/company/portal/shifts?license_key=${encodeURIComponent(keyToUse)}`);
      if (res.ok) setPortalShifts(await res.json());
    } catch {}
  };

  const handlePortalLogin = async (e, overrideKey = null) => {
    if (e) e.preventDefault();
    const keyToUse = (overrideKey ?? portalKey).trim().toUpperCase();
    if (!keyToUse) return;
    setPortalLoading(true);
    try {
      const res = await fetch(`${API_URL}/company/portal`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ license_key: keyToUse }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.detail || "Kod geçersiz!", "error");
      } else {
        setPortalData(data);
        localStorage.setItem("shiftx_portal_key", keyToUse);
        if (data.registered && data.company) {
          setPSetName(data.company.name || "");
          setPSetLat(String(data.company.office_lat ?? ""));
          setPSetLng(String(data.company.office_lng ?? ""));
          setPSetDist(String(data.company.max_distance_meters ?? 150));
          fetchPortalShifts(keyToUse);
        }
      }
    } catch {
      showToast("Sunucuya bağlanılamadı.", "error");
    } finally {
      setPortalLoading(false);
    }
  };

  const handlePortalExportExcel = async () => {
    const keyToUse = portalData?.company?.license_key;
    if (!keyToUse) return;
    try {
      const res = await fetch(`${API_URL}/company/portal/export?license_key=${encodeURIComponent(keyToUse)}`);
      if (!res.ok) throw new Error();
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ShiftX_${(portalData.company.name || "Puantaj").replace(/\s+/g, "_")}.xlsx`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      showToast("Excel indirildi!");
    } catch {
      showToast("Excel indirilemedi", "error");
    }
  };

  const handlePortalAddEmp = async (e) => {
    e.preventDefault();
    const keyToUse = portalData?.company?.license_key;
    if (!pEmpName.trim() || !keyToUse) return;
    const res = await fetch(`${API_URL}/company/portal/employees`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        license_key: keyToUse,
        full_name: pEmpName.trim(),
        shift_id: pEmpShift ? Number(pEmpShift) : null,
      }),
    });
    if (res.ok) {
      setPEmpName("");
      setPEmpShift("");
      handlePortalLogin(null, keyToUse);
      showToast("Personel eklendi");
    }
  };

  const handlePortalDelEmp = async (id) => {
    const keyToUse = portalData?.company?.license_key;
    if (!keyToUse) return;
    await fetch(`${API_URL}/company/portal/employees/${id}?license_key=${encodeURIComponent(keyToUse)}`, { method: "DELETE" });
    handlePortalLogin(null, keyToUse);
    showToast("Personel silindi");
  };

  const handlePortalAddShift = async (e) => {
    e.preventDefault();
    const keyToUse = portalData?.company?.license_key;
    if (!pShiftName.trim() || !keyToUse) return;
    const res = await fetch(`${API_URL}/company/portal/shifts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        license_key: keyToUse,
        name: pShiftName.trim(),
        start_time: pShiftStart,
        end_time: pShiftEnd,
        tolerance_min: Number(pShiftTol),
      }),
    });
    if (res.ok) {
      setPShiftName("");
      fetchPortalShifts(keyToUse);
      showToast("Vardiya oluşturuldu");
    }
  };

  const handlePortalDelShift = async (id) => {
    const keyToUse = portalData?.company?.license_key;
    if (!keyToUse) return;
    await fetch(`${API_URL}/company/portal/shifts/${id}?license_key=${encodeURIComponent(keyToUse)}`, { method: "DELETE" });
    fetchPortalShifts(keyToUse);
    handlePortalLogin(null, keyToUse);
    showToast("Vardiya silindi");
  };

  const handleSavePortalSettings = async (e) => {
    e.preventDefault();
    const keyToUse = portalData?.company?.license_key;
    if (!keyToUse) return;
    try {
      const res = await fetch(`${API_URL}/company/portal/settings`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          license_key: keyToUse,
          name: pSetName.trim(),
          office_lat: parseFloat(pSetLat),
          office_lng: parseFloat(pSetLng),
          max_distance_meters: parseInt(pSetDist, 10),
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setPortalData((prev) => ({
          ...prev,
          company: { ...prev.company, ...data.company },
        }));
        showToast("Şirket ayarları güncellendi!");
      } else {
        showToast(data.detail || "Ayarlar kaydedilemedi", "error");
      }
    } catch {
      showToast("Sunucuya bağlanılamadı.", "error");
    }
  };

  const handleGetPortalLocation = () => {
    if (!navigator.geolocation) {
      showToast("Tarayıcınız konum desteklemiyor", "error");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPSetLat(pos.coords.latitude.toFixed(6));
        setPSetLng(pos.coords.longitude.toFixed(6));
        showToast("Konum alındı! Kaydet'e basın.");
      },
      () => showToast("Konum izni alınamadı", "error"),
      { enableHighAccuracy: true }
    );
  };

  const handleGenerateKey = async (e) => {
    e.preventDefault();
    if (!keyCompanyName.trim()) return;
    try {
      const res = await fetch(`${API_URL}/admin/keys`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": adminKey,
        },
        body: JSON.stringify({
          target_company_name: keyCompanyName.trim(),
          contact_email: keyContactEmail.trim() || null,
          plan_name: keyPlan,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        navigator.clipboard?.writeText(data.key);
        showToast(`Lisans kodu üretildi ve kopyalandı: ${data.key}`);
        setKeyCompanyName("");
        setKeyContactEmail("");
        setAdminTab("list");
        fetchAdminKeys();
      } else {
        showToast("Kod üretilemedi", "error");
      }
    } catch {
      showToast("Sunucuya bağlanılamadı.", "error");
    }
  };

  const handleDeleteKey = async (id) => {
    await fetch(`${API_URL}/admin/keys/${id}`, {
      method: "DELETE",
      headers: { "x-admin-key": adminKey },
    });
    fetchAdminKeys();
    showToast("Anahtar silindi");
  };

  const getDeviceId = () => {
    let id = localStorage.getItem("shiftx_device_id");
    if (!id) {
      id = "dev_" + Math.random().toString(36).substring(2) + Date.now().toString(36);
      localStorage.setItem("shiftx_device_id", id);
    }
    return id;
  };

  const handleMobileScan = async () => {
    if (!mobileEmpId || !scanTokenFromUrl || !companyIdFromUrl) return;
    setMobileLoading(true);
    const deviceId = getDeviceId();

    const sendScan = async (lat = null, lng = null) => {
      try {
        const res = await fetch(`${API_URL}/scan`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            company_id: Number(companyIdFromUrl),
            employee_id: Number(mobileEmpId),
            token: scanTokenFromUrl,
            device_id: deviceId,
            lat,
            lng,
          }),
        });
        const data = await res.json();
        if (res.ok) {
          localStorage.setItem("shiftx_saved_emp_id", String(mobileEmpId));
          setMobileStatus({ ok: true, data });
        } else {
          setMobileStatus({ ok: false, msg: data.detail || "QR süresi dolmuş veya geçersiz!" });
        }
      } catch {
        setMobileStatus({ ok: false, msg: "Sunucuya bağlanılamadı." });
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
      headers: authHeaders(),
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
    await fetch(`${API_URL}/employees/${id}`, {
      method: "DELETE",
      headers: authHeaders(),
    });
    fetchEmployees();
    fetchLogs();
    showToast("Personel silindi");
  };

  const handleAddShift = async (e) => {
    e.preventDefault();
    if (!newShiftName.trim()) return;
    const res = await fetch(`${API_URL}/shifts`, {
      method: "POST",
      headers: authHeaders(),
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
    await fetch(`${API_URL}/shifts/${id}`, {
      method: "DELETE",
      headers: authHeaders(),
    });
    fetchShifts();
    fetchEmployees();
    showToast("Vardiya silindi");
  };

  const handleTestScan = async () => {
    if (!selectedEmpId || !token || !company) return;
    const res = await fetch(`${API_URL}/scan`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        company_id: company.id,
        employee_id: Number(selectedEmpId),
        token,
      }),
    });
    const data = await res.json();
    if (res.ok) {
      fetchLogs();
      showToast(`${data.employee} — ${data.action} (${data.time})`);
    } else {
      showToast(data.detail || "Okutma hatası", "error");
    }
  };

  const handleExportExcel = async () => {
    try {
      const res = await fetch(`${API_URL}/export/excel`, {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (!res.ok) throw new Error();
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ShiftX_${(company?.name || "Puantaj").replace(/\s+/g, "_")}.xlsx`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      showToast("Excel indirildi");
    } catch {
      showToast("Excel indirilemedi", "error");
    }
  };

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

  // 0.5) ŞİRKET İSTATİSTİK & RAPOR PORTALI (/?portal=true)
  if (isPortal) {
    return (
      <div style={{ minHeight: "100vh", padding: "28px 20px", display: "flex", justifyContent: "center" }}>
        {toast && (
          <div className="glass-card" style={{ position: "fixed", bottom: "20px", right: "20px", padding: "14px 20px", zIndex: 1000, borderColor: toast.type === "error" ? "var(--danger)" : "var(--accent)", fontSize: "14px", fontWeight: 600 }}>
            {toast.msg}
          </div>
        )}
        <div style={{ width: "100%", maxWidth: portalData?.registered ? "980px" : "460px" }}>
          {!portalData ? (
            <div className="glass-card" style={{ padding: "36px 28px", marginTop: "12vh" }}>
              <h1 style={{ fontSize: "24px", fontWeight: 800, marginBottom: "6px", textAlign: "center" }}>
                Shift<span style={{ color: "var(--accent)" }}>X</span> Şirket Rapor Paneli
              </h1>
              <p style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "22px", textAlign: "center" }}>
                Şirketinize verilen lisans koduyla giriş yapıp tüm giriş-çıkış, istatistik, personel ve GPS ayarlarını yönetin.
              </p>
              <form onSubmit={handlePortalLogin} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <input
                  type="text"
                  placeholder="Şirket Kodu (ör. SHIFTX-YILD-XXXX-XXXX)"
                  value={portalKey}
                  onChange={(e) => setPortalKey(e.target.value)}
                  required
                  style={{ ...inputStyle, fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase", textAlign: "center" }}
                />
                <button
                  type="submit"
                  disabled={portalLoading}
                  className="icon-btn"
                  style={{ justifyContent: "center", background: "var(--accent)", color: "#fff", borderColor: "var(--accent)", padding: "13px", fontSize: "15px" }}
                >
                  {portalLoading ? "Yükleniyor..." : "Rapor Paneline Gir"}
                </button>
                <a
                  href="/"
                  style={{ textAlign: "center", fontSize: "12px", color: "var(--text-muted)", marginTop: "8px", textDecoration: "none" }}
                >
                  ← QR Terminal Girişine Dön
                </a>
              </form>
            </div>
          ) : !portalData.registered ? (
            <div className="glass-card" style={{ padding: "32px", marginTop: "12vh", textAlign: "center" }}>
              <h2 style={{ fontSize: "20px", fontWeight: 800, marginBottom: "8px" }}>{portalData.target_company_name}</h2>
              <p style={{ color: "var(--text-muted)", fontSize: "14px", marginBottom: "18px" }}>{portalData.message}</p>
              <button onClick={() => setPortalData(null)} className="icon-btn" style={{ margin: "0 auto" }}>
                Geri Dön
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div className="glass-card" style={{ padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
                <div>
                  <h1 style={{ fontSize: "22px", fontWeight: 800 }}>{portalData.company.name} — Yönetim & Rapor Paneli</h1>
                  <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "4px", fontFamily: "'JetBrains Mono', monospace" }}>
                    Kod: {portalData.company.license_key} • Paket: {portalData.company.plan_name}
                  </div>
                </div>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <button onClick={handlePortalExportExcel} className="icon-btn" style={{ background: "var(--accent)", color: "#fff", borderColor: "var(--accent)" }}>
                    <Download size={15} /> Excel İndir
                  </button>
                  <button onClick={() => handlePortalLogin(null, portalData.company.license_key)} className="icon-btn">
                    Yenile
                  </button>
                  <button
                    onClick={() => { setPortalData(null); setPortalTab("overview"); localStorage.removeItem("shiftx_portal_key"); setPortalKey(""); }}
                    className="icon-btn"
                    style={{ color: "var(--danger)" }}
                  >
                    <LogOut size={15} /> Çıkış
                  </button>
                </div>
              </div>

              <div style={{ display: "flex", gap: "8px", background: "var(--item-bg)", padding: "5px", borderRadius: "12px", flexWrap: "wrap" }}>
                <button
                  onClick={() => setPortalTab("overview")}
                  style={{ flex: 1, minWidth: "140px", padding: "10px", borderRadius: "9px", border: "none", fontWeight: 700, cursor: "pointer", background: portalTab === "overview" ? "var(--accent)" : "transparent", color: portalTab === "overview" ? "#fff" : "var(--text-muted)" }}
                >
                  İstatistikler & Kayıtlar
                </button>
                <button
                  onClick={() => setPortalTab("manage")}
                  style={{ flex: 1, minWidth: "140px", padding: "10px", borderRadius: "9px", border: "none", fontWeight: 700, cursor: "pointer", background: portalTab === "manage" ? "var(--accent)" : "transparent", color: portalTab === "manage" ? "#fff" : "var(--text-muted)" }}
                >
                  Personel & Vardiya
                </button>
                <button
                  onClick={() => setPortalTab("settings")}
                  style={{ flex: 1, minWidth: "140px", padding: "10px", borderRadius: "9px", border: "none", fontWeight: 700, cursor: "pointer", background: portalTab === "settings" ? "var(--accent)" : "transparent", color: portalTab === "settings" ? "#fff" : "var(--text-muted)" }}
                >
                  Şirket Ayarları (GPS)
                </button>
              </div>

              {portalTab === "settings" && (
                <form onSubmit={handleSavePortalSettings} className="glass-card" style={{ padding: "24px", maxWidth: "560px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <h2 style={{ fontSize: "18px", fontWeight: 700 }}>İş Yeri & GPS Geofencing Ayarları</h2>
                  <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>
                    Personeller yalnızca belirlediğiniz koordinatın mesafe limiti içindeyse QR okutabilir.
                  </p>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-muted)" }}>Şirket Adı</label>
                  <input type="text" value={pSetName} onChange={(e) => setPSetName(e.target.value)} style={inputStyle} required />

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <label style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-muted)" }}>Enlem (Latitude)</label>
                      <input type="text" value={pSetLat} onChange={(e) => setPSetLat(e.target.value)} style={inputStyle} required />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <label style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-muted)" }}>Boylam (Longitude)</label>
                      <input type="text" value={pSetLng} onChange={(e) => setPSetLng(e.target.value)} style={inputStyle} required />
                    </div>
                  </div>

                  <button type="button" onClick={handleGetPortalLocation} className="icon-btn" style={{ justifyContent: "center" }}>
                    <MapPin size={16} color="var(--accent)" /> Şu Anki Konumumu Al
                  </button>

                  <label style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-muted)" }}>İzin Verilen Mesafe Limiti (Metre)</label>
                  <input type="number" value={pSetDist} onChange={(e) => setPSetDist(e.target.value)} style={inputStyle} required />

                  <button type="submit" className="icon-btn" style={{ justifyContent: "center", background: "var(--accent)", color: "#fff", borderColor: "var(--accent)", padding: "13px" }}>
                    Ayarları Kaydet
                  </button>
                </form>
              )}

              {portalTab === "manage" && (
                <div style={{ display: "grid", gap: "20px" }}>
                  <form onSubmit={handlePortalAddEmp} className="glass-card" style={{ padding: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
                    <input type="text" placeholder="Yeni Personel Adı Soyadı" value={pEmpName} onChange={(e) => setPEmpName(e.target.value)} style={{ ...inputStyle, flex: 1, minWidth: "180px" }} />
                    <select value={pEmpShift} onChange={(e) => setPEmpShift(e.target.value)} style={{ ...inputStyle, minWidth: "150px" }}>
                      <option value="" style={{ color: "#000" }}>Vardiya (Opsiyonel)</option>
                      {portalShifts.map((s) => (
                        <option key={s.id} value={s.id} style={{ color: "#000" }}>{s.name}</option>
                      ))}
                    </select>
                    <button type="submit" className="icon-btn" style={{ background: "var(--accent)", color: "#fff", borderColor: "var(--accent)" }}><Plus size={15} /> Ekle</button>
                  </form>

                  <div className="glass-card" style={{ padding: "20px" }}>
                    <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "12px" }}>Personeller ({portalData.employees.length})</h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {portalData.employees.map((e) => (
                        <div key={e.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 14px", borderRadius: "12px", background: "var(--item-bg)", border: "1px solid var(--card-border)" }}>
                          <span><strong>{e.full_name}</strong> <small style={{ color: "var(--text-muted)" }}>#{e.id} • {e.shift_name}</small></span>
                          <button onClick={() => handlePortalDelEmp(e.id)} className="icon-btn" style={{ color: "var(--danger)", padding: "6px 10px" }}><Trash2 size={14} /></button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <form onSubmit={handlePortalAddShift} className="glass-card" style={{ padding: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
                    <input type="text" placeholder="Vardiya Adı" value={pShiftName} onChange={(e) => setPShiftName(e.target.value)} style={{ ...inputStyle, flex: 1, minWidth: "140px" }} />
                    <input type="time" value={pShiftStart} onChange={(e) => setPShiftStart(e.target.value)} style={inputStyle} />
                    <input type="time" value={pShiftEnd} onChange={(e) => setPShiftEnd(e.target.value)} style={inputStyle} />
                    <input type="number" value={pShiftTol} onChange={(e) => setPShiftTol(e.target.value)} style={{ ...inputStyle, width: "80px" }} title="Tolerans (dk)" />
                    <button type="submit" className="icon-btn" style={{ background: "var(--accent)", color: "#fff", borderColor: "var(--accent)" }}><Plus size={15} /> Ekle</button>
                  </form>

                  <div className="glass-card" style={{ padding: "20px" }}>
                    <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "12px" }}>Vardiyalar ({portalShifts.length})</h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {portalShifts.map((s) => (
                        <div key={s.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 14px", borderRadius: "12px", background: "var(--item-bg)", border: "1px solid var(--card-border)" }}>
                          <span><strong>{s.name}</strong> <small style={{ color: "var(--text-muted)" }}>{s.start_time}-{s.end_time} ({s.tolerance_min} dk)</small></span>
                          <button onClick={() => handlePortalDelShift(s.id)} className="icon-btn" style={{ color: "var(--danger)", padding: "6px 10px" }}><Trash2 size={14} /></button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

          {portalTab === "overview" && (
                <>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "14px" }}>
                    <div className="glass-card" style={{ padding: "18px" }}>
                      <div style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: 600 }}>Toplam Personel</div>
                      <div style={{ fontSize: "28px", fontWeight: 800, marginTop: "6px" }}>{portalData.stats.total_employees}</div>
                    </div>
                    <div className="glass-card" style={{ padding: "18px" }}>
                      <div style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: 600 }}>Bugünkü Hareket</div>
                      <div style={{ fontSize: "28px", fontWeight: 800, marginTop: "6px", color: "#38bdf8" }}>{portalData.stats.today_logs}</div>
                    </div>
                    <div className="glass-card" style={{ padding: "18px" }}>
                      <div style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: 600 }}>Toplam Giriş</div>
                      <div style={{ fontSize: "28px", fontWeight: 800, marginTop: "6px", color: "var(--accent)" }}>{portalData.stats.total_in}</div>
                    </div>
                    <div className="glass-card" style={{ padding: "18px" }}>
                      <div style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: 600 }}>Toplam Çıkış</div>
                      <div style={{ fontSize: "28px", fontWeight: 800, marginTop: "6px", color: "#f59e0b" }}>{portalData.stats.total_out}</div>
                    </div>
                    <div className="glass-card" style={{ padding: "18px" }}>
                      <div style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: 600 }}>Geç Kalma</div>
                      <div style={{ fontSize: "28px", fontWeight: 800, marginTop: "6px", color: "var(--danger)" }}>{portalData.stats.late_count}</div>
                    </div>
                  </div>

                  <div className="glass-card" style={{ padding: "22px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", flexWrap: "wrap", gap: "8px" }}>
                      <h2 style={{ fontSize: "17px", fontWeight: 700 }}>Aylık Özet Grafik</h2>
                      <div style={{ display: "flex", gap: "12px", fontSize: "12px", color: "var(--text-muted)" }}>
                        <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                          <span style={{ width: "10px", height: "10px", borderRadius: "3px", background: "var(--accent)", display: "inline-block" }} /> Zamanında Giriş
                        </span>
                        <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                          <span style={{ width: "10px", height: "10px", borderRadius: "3px", background: "var(--danger)", display: "inline-block" }} /> Geç Kalma
                        </span>
                      </div>
                    </div>

                    {portalData.employees.length === 0 ? (
                      <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>Grafik için henüz personel verisi yok.</p>
                    ) : (
                      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                        {(() => {
                          const maxIn = Math.max(1, ...portalData.employees.map((e) => e.total_in));
                          return portalData.employees.map((e) => {
                            const onTime = Math.max(0, e.total_in - e.late_count);
                            const onTimePct = (onTime / maxIn) * 100;
                            const latePct = (e.late_count / maxIn) * 100;
                            const lateRate = e.total_in > 0 ? Math.round((e.late_count / e.total_in) * 100) : 0;

                            return (
                              <div key={e.id} style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                                  <span style={{ fontWeight: 700 }}>{e.full_name}</span>
                                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "var(--text-muted)" }}>
                                    {e.total_in} giriş • Geç: %{lateRate} ({e.late_count})
                                  </span>
                                </div>
                                <div style={{ height: "12px", background: "var(--item-bg)", borderRadius: "999px", overflow: "hidden", display: "flex", border: "1px solid var(--card-border)" }}>
                                  {onTime > 0 && (
                                    <div
                                      style={{ width: `${onTimePct}%`, height: "100%", background: "var(--accent)", transition: "width 0.4s ease" }}
                                      title={`Zamanında: ${onTime}`}
                                    />
                                  )}
                                  {e.late_count > 0 && (
                                    <div
                                      style={{ width: `${latePct}%`, height: "100%", background: "var(--danger)", transition: "width 0.4s ease" }}
                                      title={`Geç: ${e.late_count}`}
                                    />
                                  )}
                                </div>
                              </div>
                            );
                          });
                        })()}
                      </div>
                    )}
                  </div>

                  <div className="glass-card" style={{ padding: "22px" }}>
                    <h2 style={{ fontSize: "17px", fontWeight: 700, marginBottom: "14px" }}>Personel Bazlı Özet ({portalData.employees.length})</h2>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {portalData.employees.map((e) => (
                        <div key={e.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", borderRadius: "12px", background: "var(--item-bg)", border: "1px solid var(--card-border)", flexWrap: "wrap", gap: "8px" }}>
                          <div>
                            <span style={{ fontWeight: 700 }}>{e.full_name}</span>
                            <span style={{ fontSize: "12px", color: "var(--text-muted)", marginLeft: "8px" }}>Vardiya: {e.shift_name}</span>
                          </div>
                          <div style={{ fontSize: "13px", fontFamily: "'JetBrains Mono', monospace", display: "flex", gap: "14px" }}>
                            <span style={{ color: "var(--accent)" }}>Giriş: {e.total_in}</span>
                            <span style={{ color: "#f59e0b" }}>Çıkış: {e.total_out}</span>
                            <span style={{ color: "var(--danger)" }}>Geç: {e.late_count}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="glass-card" style={{ padding: "22px" }}>
                    <h2 style={{ fontSize: "17px", fontWeight: 700, marginBottom: "14px" }}>Tüm Giriş / Çıkış Geçmişi ({portalData.logs.length})</h2>
                    <div style={{ display: "flex", gap: "10px", marginBottom: "12px", flexWrap: "wrap" }}>
                      <select value={portalFilterEmp} onChange={(e) => setPortalFilterEmp(e.target.value)} style={{ ...inputStyle, flex: 1, minWidth: "160px" }}>
                        <option value="" style={{ color: "#000" }}>Tüm Personeller</option>
                        {portalData.employees.map((e) => (
                          <option key={e.id} value={e.full_name} style={{ color: "#000" }}>{e.full_name}</option>
                        ))}
                      </select>
                      <input type="text" placeholder="Tarih (ör. 27.12.2026)" value={portalFilterDate} onChange={(e) => setPortalFilterDate(e.target.value)} style={{ ...inputStyle, flex: 1, minWidth: "160px" }} />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxHeight: "420px", overflowY: "auto" }}>
                      {portalData.logs.length === 0 && <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>Henüz kayıt yok.</p>}
                      {portalData.logs
                        .filter((l) => (!portalFilterEmp || l.employee === portalFilterEmp) && (!portalFilterDate || l.date.includes(portalFilterDate.trim())))
                        .map((l) => (
                          <div key={l.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", borderRadius: "12px", background: "var(--item-bg)", border: "1px solid var(--card-border)", flexWrap: "wrap", gap: "8px" }}>
                            <span style={{ fontWeight: 700 }}>{l.employee}</span>
                            <span style={{ fontSize: "12px", color: l.status.includes("Geç") ? "var(--danger)" : "var(--accent)" }}>{l.status}</span>
                            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "var(--text-muted)" }}>
                              {l.action} • {l.date} {l.time}
                            </span>
                          </div>
                        ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // 0) SÜPER YÖNETİCİ PANELİ (/?admin=true)
  if (isAdminPanel) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
        {toast && (
          <div className="glass-card" style={{ position: "fixed", bottom: "20px", right: "20px", padding: "14px 20px", zIndex: 1000, borderColor: toast.type === "error" ? "var(--danger)" : "var(--accent)", fontSize: "14px", fontWeight: 600 }}>
            {toast.msg}
          </div>
        )}
        <div className="glass-card" style={{ width: "100%", maxWidth: adminAuthed ? "760px" : "460px", padding: "32px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", flexWrap: "wrap", gap: "12px" }}>
            <div>
              <h1 style={{ fontSize: "22px", fontWeight: 800 }}>
                Shift<span style={{ color: "var(--accent)" }}>X</span> Kurumsal Lisans Yönetimi
              </h1>
              <p style={{ fontSize: "13px", color: "var(--text-muted)", marginTop: "2px" }}>
                Şirketlere özel lisans anahtarı oluşturun ve kullanım durumlarını takip edin.
              </p>
            </div>
            {adminAuthed && (
              <button
                onClick={() => { setAdminAuthed(false); localStorage.removeItem("shiftx_super_key"); setAdminKey(""); }}
                className="icon-btn"
                style={{ color: "var(--danger)" }}
              >
                <LogOut size={15} /> Çıkış
              </button>
            )}
          </div>

          {!adminAuthed ? (
            <form onSubmit={(e) => { e.preventDefault(); fetchAdminKeys(adminKey); }} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <input
                type="password"
                placeholder="Yönetici Anahtarı (SUPER_ADMIN_KEY)"
                value={adminKey}
                onChange={(e) => setAdminKey(e.target.value)}
                style={inputStyle}
                required
              />
              <button type="submit" className="icon-btn" style={{ justifyContent: "center", background: "var(--accent)", color: "#fff", borderColor: "var(--accent)", padding: "12px" }}>
                Yönetici Girişi Yap
              </button>
            </form>
          ) : (
            <div>
              <div style={{ display: "flex", gap: "8px", marginBottom: "22px", background: "var(--item-bg)", padding: "5px", borderRadius: "12px" }}>
                <button
                  onClick={() => setAdminTab("create")}
                  style={{ flex: 1, padding: "10px", borderRadius: "9px", border: "none", fontWeight: 700, cursor: "pointer", background: adminTab === "create" ? "var(--accent)" : "transparent", color: adminTab === "create" ? "#fff" : "var(--text-muted)" }}
                >
                  Anahtar Oluştur
                </button>
                <button
                  onClick={() => { setAdminTab("list"); fetchAdminKeys(); }}
                  style={{ flex: 1, padding: "10px", borderRadius: "9px", border: "none", fontWeight: 700, cursor: "pointer", background: adminTab === "list" ? "var(--accent)" : "transparent", color: adminTab === "list" ? "#fff" : "var(--text-muted)" }}
                >
                  Oluşturulan Kodlar ({licenseKeys.length})
                </button>
              </div>

              {adminTab === "create" && (
                <form onSubmit={handleGenerateKey} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-muted)" }}>Şirket / Kurum Resmi Adı *</label>
                    <input
                      type="text"
                      placeholder="Örn: Yıldız Teknoloji A.Ş."
                      value={keyCompanyName}
                      onChange={(e) => setKeyCompanyName(e.target.value)}
                      style={inputStyle}
                      required
                    />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-muted)" }}>Yetkili E-posta / İletişim (Opsiyonel)</label>
                    <input
                      type="text"
                      placeholder="Örn: info@sirket.com"
                      value={keyContactEmail}
                      onChange={(e) => setKeyContactEmail(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-muted)" }}>Lisans Paketi</label>
                    <select value={keyPlan} onChange={(e) => setKeyPlan(e.target.value)} style={inputStyle}>
                      <option value="Standart" style={{ color: "#000" }}>Standart (10 Personele Kadar)</option>
                      <option value="Profesyonel" style={{ color: "#000" }}>Profesyonel (50 Personele Kadar)</option>
                      <option value="Kurumsal" style={{ color: "#000" }}>Kurumsal (Sınırsız)</option>
                    </select>
                  </div>
                  <button type="submit" className="icon-btn" style={{ justifyContent: "center", background: "var(--accent)", color: "#fff", borderColor: "var(--accent)", padding: "13px", fontSize: "15px", marginTop: "6px" }}>
                    <Plus size={18} /> Şirkete Özel Lisans Kodu Oluştur
                  </button>
                </form>
              )}

              {adminTab === "list" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxHeight: "420px", overflowY: "auto" }}>
                  {licenseKeys.length === 0 && (
                    <p style={{ color: "var(--text-muted)", fontSize: "14px", textAlign: "center", padding: "24px 0" }}>
                      Henüz oluşturulmuş bir lisans kodu bulunmuyor.
                    </p>
                  )}
                  {licenseKeys.map((k) => (
                    <div key={k.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", borderRadius: "14px", background: "var(--item-bg)", border: "1px solid var(--card-border)", flexWrap: "wrap", gap: "10px" }}>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: "14px" }}>
                          {k.target_company_name}{" "}
                          <span style={{ fontSize: "11px", padding: "2px 8px", borderRadius: "999px", background: k.is_used ? "rgba(245, 158, 11, 0.14)" : "var(--accent-soft)", color: k.is_used ? "#f59e0b" : "var(--accent)", marginLeft: "6px" }}>
                            {k.is_used ? "Kullanıldı" : "Bekliyor"}
                          </span>
                        </div>
                        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: "14px", color: k.is_used ? "var(--text-muted)" : "var(--accent)", marginTop: "4px" }}>
                          {k.key}
                        </div>
                        <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>
                          Paket: {k.plan_name} • İletişim: {k.contact_email} • {k.created_at}
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: "8px" }}>
                        {!k.is_used && (
                          <button
                            onClick={() => { navigator.clipboard?.writeText(k.key); showToast("Kod kopyalandı!"); }}
                            className="icon-btn"
                            style={{ padding: "7px 12px", fontSize: "12px" }}
                          >
                            Kopyala
                          </button>
                        )}
                        <button onClick={() => handleDeleteKey(k.id)} className="icon-btn" style={{ padding: "7px 10px", color: "var(--danger)" }}>
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // 1) TELEFONLA QR OKUTULDUĞUNDA AÇILAN MOBİL EKRAN (Public)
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
            QR doğrulandı • Personel ID'nizi girip onaylayın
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
                    {mobileStatus.data.company} • {mobileStatus.data.status}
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
              <input
                type="number"
                placeholder="Personel ID (ör. 1)"
                value={mobileEmpId}
                onChange={(e) => setMobileEmpId(e.target.value)}
                style={{ ...inputStyle, padding: "14px", fontSize: "15px", textAlign: "center" }}
              />
              <button
                onClick={handleMobileScan}
                disabled={mobileLoading || !mobileEmpId}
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

  // 2) GİRİŞ / KAYIT EKRANI (Token yoksa)
  if (!authToken) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
        {toast && (
          <div className="glass-card" style={{ position: "fixed", bottom: "20px", right: "20px", padding: "14px 20px", display: "flex", alignItems: "center", gap: "10px", zIndex: 1000, borderColor: toast.type === "error" ? "var(--danger)" : "var(--accent)", fontSize: "14px", fontWeight: 600 }}>
            <CheckCircle2 size={18} color={toast.type === "error" ? "var(--danger)" : "var(--accent)"} />
            {toast.msg}
          </div>
        )}
        <div className="glass-card" style={{ width: "100%", maxWidth: "420px", padding: "36px 28px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", marginBottom: "24px" }}>
            <div style={{ width: "48px", height: "48px", borderRadius: "14px", background: "linear-gradient(135deg, #10b981 0%, #059669 100%)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 24px rgba(16, 185, 129, 0.4)" }}>
              <ShieldCheck size={26} color="#fff" />
            </div>
            <div>
              <div style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "-0.5px" }}>
                Shift<span style={{ color: "var(--accent)" }}>X</span>
              </div>
              <div style={{ fontSize: "11px", color: "var(--text-muted)", fontWeight: 600 }}>MULTI-TENANT SAAS</div>
            </div>
          </div>

          <div style={{ display: "flex", gap: "8px", marginBottom: "20px", background: "var(--item-bg)", padding: "4px", borderRadius: "12px" }}>
            <button
              type="button"
              onClick={() => setAuthMode("login")}
              style={{ flex: 1, padding: "10px", borderRadius: "10px", border: "none", fontWeight: 700, cursor: "pointer", background: authMode === "login" ? "var(--accent)" : "transparent", color: authMode === "login" ? "#fff" : "var(--text-muted)" }}
            >
              Giriş Yap
            </button>
            <button
              type="button"
              onClick={() => setAuthMode("register")}
              style={{ flex: 1, padding: "10px", borderRadius: "10px", border: "none", fontWeight: 700, cursor: "pointer", background: authMode === "register" ? "var(--accent)" : "transparent", color: authMode === "register" ? "#fff" : "var(--text-muted)" }}
            >
              Kayıt Ol
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {authMode === "register" && (
              <>
                <input
                  type="text"
                  placeholder="Şirket / İşletme Adı"
                  value={authName}
                  onChange={(e) => setAuthName(e.target.value)}
                  required
                  style={inputStyle}
                />
                <input
                  type="text"
                  placeholder="Lisans Anahtarı (ör. SHIFTX-A1B2-C3D4)"
                  value={authLicenseKey}
                  onChange={(e) => setAuthLicenseKey(e.target.value)}
                  required
                  style={{ ...inputStyle, fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase" }}
                />
              </>
            )}
            <input
              type="email"
              placeholder="E-posta Adresi"
              value={authEmail}
              onChange={(e) => setAuthEmail(e.target.value)}
              required
              style={inputStyle}
            />
            <input
              type="password"
              placeholder="Şifre"
              value={authPassword}
              onChange={(e) => setAuthPassword(e.target.value)}
              required
              style={inputStyle}
            />
            <button
              type="submit"
              disabled={authLoading}
              style={{ marginTop: "6px", padding: "13px", borderRadius: "12px", border: "none", background: "linear-gradient(135deg, #10b981 0%, #059669 100%)", color: "#fff", fontSize: "15px", fontWeight: 700, cursor: "pointer" }}
            >
              {authLoading ? "İşleniyor..." : authMode === "login" ? "Panele Giriş Yap" : "Şirket Hesabı Oluştur"}
            </button>
          </form>

          <a
            href="/?portal=true"
            style={{ display: "block", textAlign: "center", fontSize: "12px", color: "var(--accent)", marginTop: "16px", textDecoration: "none", fontWeight: 600 }}
          >
            Şirket Kodu ile Rapor Paneline Gir →
          </a>
        </div>
      </div>
    );
  }

  const isExpiring = remaining <= 6;
  const progress = (remaining / 30) * 100;
  const scanUrl = `${window.location.origin}/?scan=${token}&company=${company?.id || ""}`;
  const inCount = logs.filter((l) => l.action === "Giriş").length;
  const outCount = logs.filter((l) => l.action === "Çıkış").length;

  // 3) TAM EKRAN KİOSK MODU
  if (kiosk) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px", position: "relative" }}>
        <button className="icon-btn" onClick={() => setKiosk(false)} style={{ position: "absolute", top: "20px", right: "20px" }}>
          <Minimize2 size={16} /> Kiosk'tan Çık
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "18px" }}>
          <div className="live-dot" style={{ background: connected ? "var(--accent)" : "var(--danger)" }} />
          <span style={{ fontSize: "14px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", color: "var(--text-muted)" }}>
            {company?.name || "ShiftX"} • Kiosk Terminali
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

  // 4) ANA YÖNETİM PANELİ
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
              <div style={{ fontSize: "11px", color: "var(--text-muted)", fontWeight: 600 }}>{company?.name || "SAAS PANEL"}</div>
            </div>
          </div>

          <nav style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <button className={`nav-btn ${tab === "qr" ? "active" : ""}`} onClick={() => setTab("qr")}><QrCode size={18} /> QR Terminali</button>
            <button className={`nav-btn ${tab === "logs" ? "active" : ""}`} onClick={() => setTab("logs")}><Activity size={18} /> Canlı Akış</button>
            <button className={`nav-btn ${tab === "staff" ? "active" : ""}`} onClick={() => setTab("staff")}><Users size={18} /> Personeller</button>
            <button className={`nav-btn ${tab === "shifts" ? "active" : ""}`} onClick={() => setTab("shifts")}><CalendarClock size={18} /> Vardiyalar</button>
          </nav>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "16px" }}>
          <div className="glass-card" style={{ padding: "14px 16px", borderRadius: "16px" }}>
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
          <button onClick={handleLogout} className="icon-btn" style={{ justifyContent: "center", color: "var(--danger)" }}>
            <LogOut size={15} /> Çıkış Yap
          </button>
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
                    <option key={e.id} value={e.id} style={{ color: "#000" }}>{e.full_name} (ID: {e.id})</option>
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
              <button onClick={handleExportExcel} className="icon-btn" style={{ background: "var(--accent)", color: "#fff", borderColor: "var(--accent)" }}>
                <Download size={16} /> Excel İndir (.xlsx)
              </button>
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
                      <div style={{ fontWeight: 700 }}>{e.full_name} <span style={{ fontSize: "12px", color: "var(--accent)", fontFamily: "'JetBrains Mono', monospace" }}>#{e.id}</span></div>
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