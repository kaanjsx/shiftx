<div align="center">

# ⚡ ShiftX PDKS

**Yeni Nesil QR Tabanlı Personel Devam Kontrol Sistemi**  
*Next-Generation QR-Based Personnel Attendance Tracking System*

<br />

![Status](https://img.shields.io/badge/Status-Work%20in%20Progress%20(WIP)-f59e0b?style=for-the-badge)
![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![UI](https://img.shields.io/badge/Design-Dark%20Mode%20VIP-10b981?style=for-the-badge)
![License](https://img.shields.io/badge/License-Proprietary%20%2F%20TBD-64748b?style=for-the-badge)

<br />

[🇹🇷 Türkçe Dokümantasyon](#-türkçe-dokümantasyon) • [🇬🇧 English Documentation](#-english-documentation)

</div>

---

> **🚧 Önemli Not / Important Notice:**  
> Bu proje şu anda **aktif geliştirme aşamasındadır (WIP)** ve **henüz tamamlanmamıştır**. Özellikler, veritabanı şemaları, arayüz tasarımları ve klasör yapıları zamanla değişiklik gösterebilir.  
> *This project is currently **under active development (WIP)** and is **not yet finished**. Features, database schemas, UI designs, and folder structures are subject to change.*

---

## 📑 İçindekiler / Table of Contents

- [🇹🇷 Türkçe Dokümantasyon](#-türkçe-dokümantasyon)
  - [Proje Hakkında](#-proje-hakkında)
  - [Öne Çıkan Özellikler](#-öne-çıkan-özellikler)
  - [Güvenlik Mimarisi](#-güvenlik-mimarisi-konsept)
  - [Proje Yapısı](#-proje-yapısı)
  - [Kurulum ve Çalıştırma](#-kurulum-ve-çalıştırma)
  - [Yol Haritası (Roadmap)](#-yol-haritası-roadmap)
  - [Katkıda Bulunma ve İletişim](#-katkıda-bulunma-ve-iletişim)
- [🇬🇧 English Documentation](#-english-documentation)
  - [About the Project](#-about-the-project)
  - [Key Features](#-key-features)
  - [Security Architecture](#-security-architecture-concept)
  - [Project Structure](#-project-structure)
  - [Getting Started](#-getting-started)
  - [Roadmap](#-roadmap)
  - [Contributing & Contact](#-contributing--contact)

---

## 🇹🇷 Türkçe Dokümantasyon

### 📌 Proje Hakkında

**ShiftX PDKS**, işletmelerin pahalı turnike sistemleri, biyometrik (parmak izi / yüz tanıma) cihazlar veya RFID kart okuyuculara yatırım yapmasına gerek kalmadan, tamamen **temassız, hızlı ve güvenilir** bir şekilde personel giriş-çıkış, vardiya ve puantaj süreçlerini yönetmelerini sağlayan modern bir web platformudur.

Özellikle çok şubeli işletmeler, restoran/kafe zincirleri, fabrikalar, lojistik depoları, klinikler ve hibrit çalışan ajanslar için düşük maliyetli ve yüksek dönüşümlü bir alternatif olarak tasarlanmıştır.

---

### ✨ Öne Çıkan Özellikler

* 🎨 **VIP Koyu Mod Vitrin (Landing Page):** Yüksek kontrastlı, emerald/mavi vurgulu, tam mobil uyumlu (responsive) ve modern SaaS arayüzü.
* 🧮 **İnteraktif Tasarruf Hesaplayıcı:** Personel sayısına göre geleneksel PDKS cihaz/montaj/bakım maliyetleri ile ShiftX yıllık aboneliği arasındaki net tasarrufu anlık hesaplar.
* 🗂️ **Sektörel Çözüm Kataloğu:** Restoran & Kafe, Fabrika & Üretim, Lojistik & Depo, Klinik & Sağlık, Ajans & Teknoloji ve Mağaza & Perakende sektörleri için özel kullanım senaryoları (`public/sectors/`).
* 🚀 **7 Günlük Ücretsiz Deneme Modalı:** Potansiyel müşterilerin sürtünmesiz şekilde deneme talebi bırakabileceği hızlı akış.
* 💬 **Doğrudan WhatsApp Dönüşüm Hattı:** Seçilen pakete (Başlangıç / Profesyonel / Kurumsal) ve ödeme periyoduna (Aylık / Yıllık %20 İndirimli) göre önceden doldurulmuş WhatsApp mesajları oluşturur.
* 📱 **QR Terminal & Rapor Portalı Entegrasyonu:** Giriş-çıkış okutma terminali ve yönetici rapor paneli için hazır yönlendirme butonları.

---

### 🛡️ Güvenlik Mimarisi (Konsept)

Geleneksel QR sistemlerindeki suistimal açıklarını kapatmak için 3 katmanlı doğrulama mantığı hedeflenmiştir:

| Katman | Koruma Yöntemi | Engellenen Hile |
| :--- | :--- | :--- |
| **1. Dinamik QR (TOTP)** | Her 30 saniyede bir yenilenen şifreli kod | QR fotoğrafını çekip arkadaşına gönderme |
| **2. Konum Doğrulama (Geofencing)** | İş yeri koordinatları ile GPS mesafe kontrolü | Evden veya iş yeri dışından giriş yapma |
| **3. Tek Cihaz Kilidi** | Personel hesabının tek bir telefonla eşleşmesi | Başkasının telefonundan giriş okutma |

---

### 📂 Proje Yapısı

```text
qr_pdks/
├── frontend/
│   ├── public/
│   │   └── sectors/             # Sektörel katalog görselleri (.png)
│   │       ├── kafe.png
│   │       ├── fabrika.png
│   │       ├── lojistik.png
│   │       ├── klinik.png
│   │       ├── ofis.png
│   │       └── magaza.png
│   ├── src/
│   │   ├── LandingPage.jsx      # Ana vitrin, hesaplayıcı, katalog, fiyatlandırma
│   │   └── ...                  # Terminal, Portal ve diğer bileşenler
│   └── package.json
└── README.md
```

---

### 🛠️ Kurulum ve Çalıştırma

Projenin yerel ortamınızda çalışması için sisteminizde **Node.js** kurulu olmalıdır.

```bash
# 1. Depoyu klonlayın
git clone https://github.com/KULLANICI_ADIN/qr_pdks.git

# 2. Frontend dizinine geçiş yapın
cd qr_pdks/frontend

# 3. Gerekli paketleri yükleyin
npm install

# 4. Geliştirme sunucusunu başlatın
npm run dev
```

> **İpucu:** `LandingPage.jsx` içerisindeki `WHATSAPP_NUMBER` değişkenini kendi numaranızla (`905XXXXXXXXX` formatında, `+` ve boşluk olmadan) güncellemeyi unutmayın.

---

### 🗺️ Yol Haritası (Roadmap)

- [x] Modern Landing Page tasarımı ve responsive uyumluluk
- [x] İnteraktif Tasarruf Hesaplayıcı
- [x] Sektörel Portföy Kataloğu (`public/sectors/*.png`)
- [x] Doğrudan WhatsApp paket başvuru ve iletişim akışı
- [x] 7 günlük ücretsiz deneme modalı
- [ ] İnteraktif Güvenlik Simülatörü (3 katmanlı koruma canlı demosu)
- [ ] SEO, Favicon ve Open Graph (`index.html`) sosyal medya önizleme ayarları
- [ ] QR Terminal ve Rapor Portalı ekranlarında UI/UX bütünlüğü (isteğe bağlı)
- [ ] Canlı ortam (Vercel / Netlify) yayına alma ve özel alan adı bağlantısı

---

### 🤝 Katkıda Bulunma ve İletişim

Proje henüz geliştirme aşamasında olduğu için dışarıdan katkı süreci netleştirilmemiştir. Öneri, hata bildirimi veya iş birliği için GitHub Issues üzerinden iletişime geçebilirsiniz.

---

## 🇬🇧 English Documentation

### 📌 About the Project

**ShiftX PDKS** is a modern web platform that enables businesses to manage employee check-ins, shifts, and attendance reporting **contactlessly, quickly, and securely**—eliminating the need for expensive hardware such as turnstiles, fingerprint/face scanners, or RFID cards.

It is designed as a cost-effective, high-conversion solution for multi-branch businesses, restaurants/cafes, factories, logistics warehouses, clinics, and hybrid tech agencies.

---

### ✨ Key Features

* 🎨 **VIP Dark Mode Landing Page:** High-contrast, emerald/blue accented, fully responsive modern SaaS interface.
* 🧮 **Interactive Savings Calculator:** Dynamically calculates net annual savings compared to traditional hardware-based attendance systems based on headcount.
* 🗂️ **Sector-Based Showcase:** Tailored use cases for Restaurants & Cafes, Factories, Logistics & Warehouses, Clinics, Tech Agencies, and Retail Stores (`public/sectors/`).
* 🚀 **7-Day Free Trial Modal:** Frictionless trial request workflow.
* 💬 **Direct-to-WhatsApp Conversion:** Generates pre-filled WhatsApp inquiry messages based on the selected pricing tier and billing cycle (Monthly / Yearly 20% off).
* 📱 **QR Terminal & Portal Integration:** Direct entry points for the check-in kiosk terminal and management reporting portal.

---

### 🛡️ Security Architecture (Concept)

Designed around a 3-layer verification model to prevent attendance fraud:

| Layer | Protection Method | Fraud Prevented |
| :--- | :--- | :--- |
| **1. Dynamic QR (TOTP)** | Encrypted code rotating every 30 seconds | Sharing QR screenshots with coworkers |
| **2. Geofencing** | GPS distance validation against workplace coordinates | Checking in remotely from home |
| **3. Single-Device Lock** | Binding each employee account to one smartphone | Clocking in from someone else's device |

---

### 📂 Project Structure

```text
qr_pdks/
├── frontend/
│   ├── public/
│   │   └── sectors/             # Local sector showcase images (.png)
│   │       ├── kafe.png
│   │       ├── fabrika.png
│   │       ├── lojistik.png
│   │       ├── klinik.png
│   │       ├── ofis.png
│   │       └── magaza.png
│   ├── src/
│   │   ├── LandingPage.jsx      # Main landing page, calculator, catalog, pricing
│   │   └── ...                  # Terminal, Portal, and other components
│   └── package.json
└── README.md
```

---

### 🛠️ Getting Started

Make sure you have **Node.js** installed locally.

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/qr_pdks.git

# 2. Navigate to the frontend directory
cd qr_pdks/frontend

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

> **Tip:** Remember to update the `WHATSAPP_NUMBER` constant inside `LandingPage.jsx` with your own number (in `905XXXXXXXXX` format, without `+` or spaces).

---

### 🗺️ Roadmap

- [x] Modern responsive Landing Page
- [x] Interactive Savings Calculator
- [x] Sector-Based Portfolio Catalog (`public/sectors/*.png`)
- [x] Direct-to-WhatsApp plan selection & contact flow
- [x] 7-day free trial modal
- [ ] Interactive Security Simulator (live 3-layer protection demo)
- [ ] SEO, Favicon, and Open Graph (`index.html`) link preview tags
- [ ] Optional UI/UX harmonization across QR Terminal and Reporting Portal
- [ ] Production deployment (Vercel / Netlify) with custom domain

---

### 🤝 Contributing & Contact

Since the project is still a work in progress, external contribution guidelines are not finalized yet. For suggestions, bug reports, or inquiries, please open an issue on GitHub.

---

<div align="center">
  <sub>ShiftX PDKS — Geliştirme Aşamasında / Work in Progress</sub>
</div>