"use client";

import { useState, useMemo, useEffect } from "react";

import { createClient } from "@/lib/supabase/client";

function LogoutButton() {
  const supabase = createClient();

  return (
    <button
  onClick={async () => {
    await supabase.auth.signOut();
    window.location.href = "/login";
  }}
  style={{
    position: "fixed",
    top: 20,
    right: 24,               // 🔥 sağ üst
    zIndex: 1000,
    padding: "8px 16px",
    borderRadius: 8,
    border: "none",
    background: "#dc2626",   // 🔥 güçlü kırmızı
    color: "#ffffff",
    fontWeight: 600,
    fontSize: 13,
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
  }}
>
  Çıkış Yap
</button>
  );
}

// ─── FONTS ───────────────────────────────────────────────────────────────────
const FontLink = () => (
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />
);

// ─── CONSTANTS ───────────────────────────────────────────────────────────────
const C = {
  dark: "#0a1f14", mid: "#163524", green: "#1e5c35", accent: "#c9a84c",
  accentLight: "#f5e9c8", bg: "#f2f4f2", card: "#ffffff",
  border: "#dde4de", text: "#1a2e1f", muted: "#6b7c6e", danger: "#c0392b",
  warn: "#d97706", info: "#1d6fa4", success: "#16a34a",
};

const ATTORNEYS = ["Av. Reha ATA", "Av. Hakan ÇAKIR", "Av. Anıl CUMHURİYET", "Av. Melisa TUNÇ"];
const ROLES = ["Yönetici", "Avukat", "Stajyer", "Sekreterya"];

const FILE_TYPES = {
  CEZA: ["Asliye Ceza", "Ağır Ceza", "BAM Ceza Dairesi", "Fikri Sınai Ceza", "Sulh Ceza Hakimliği", "Çocuk Ağır Ceza", "Çocuk Mahkemesi", "İcra Ceza", "İnfaz Hakimliği"],
  HUKUK: ["Asliye Hukuk", "Asliye Ticaret", "Aile Mahkemesi", "BAM Hukuk Dairesi", "Fikri Sınai Hukuk", "Kadastro", "Sulh Hukuk", "Tüketici", "İcra Hukuk", "İş Mahkemesi"],
  İCRA: ["İcra Dairesi"],
  İDARİ: ["İdare Mahkemesi", "Vergi Mahkemesi"],
  SORUŞTURMA: ["Cumhuriyet Savcılığı", "Uzlaştırma"],
};

const EVENT_TYPES = [
  { label: "Duruşma", color: "#c0392b", bg: "#fdf2f2" },
  { label: "Arabuluculuk", color: "#d97706", bg: "#fffbeb" },
  { label: "Müvekkil Toplantısı", color: "#1d6fa4", bg: "#eff6ff" },
  { label: "Ofis Toplantısı", color: "#1d6fa4", bg: "#eff6ff" },
  { label: "Son Günlü İş", color: "#92400e", bg: "#fef3c7" },
  { label: "Tebligat Son Tarihi", color: "#92400e", bg: "#fef3c7" },
  { label: "İstinaf/Temyiz", color: "#6d28d9", bg: "#f5f3ff" },
];

const MASRAF_TURLERI = ["Harç", "Tebligat", "Bilirkişi", "Keşif", "Yol/Konaklama", "Noter", "Posta/Kargo", "Vekaletname", "İcra Masrafı", "Diğer"];
const TASK_TYPES = ["Dilekçe Yazımı", "İstinaf Hazırlığı", "Bilirkişi İtirazı", "Sözleşme Hazırlama", "İcra Takibi", "Keşif Hazırlığı", "Duruşma Hazırlığı"];
const ETIKETLER = ["acil", "bilirkişi", "tebligat bekleniyor", "karar bekleniyor", "ödeme bekleniyor", "itiraz süresi"];

// ─── DURUM ŞABLONLARI ────────────────────────────────────────────────────────
// Kategori: "bekleme" | "aksiyon" | "tamamlandi"
const DURUM_SABLONLARI = {
  CEZA: [
    // Soruşturma Aşaması
    { durum: "İfade alındı",                     asama: "Soruşturma",  kategori: "tamamlandi", kritikSure: false, renk: "#16a34a" },
    { durum: "Ek ifade bekleniyor",              asama: "Soruşturma",  kategori: "bekleme",    kritikSure: false, renk: "#d97706" },
    { durum: "Uzlaştırma aşamasında",            asama: "Soruşturma",  kategori: "aksiyon",    kritikSure: true,  renk: "#ea580c" },
    { durum: "Takipsizlik bekleniyor",           asama: "Soruşturma",  kategori: "bekleme",    kritikSure: false, renk: "#d97706" },
    { durum: "İddianame düzenlenmesi bekleniyor",asama: "Soruşturma",  kategori: "bekleme",    kritikSure: true,  renk: "#d97706" },
    // Kovuşturma Aşaması
    { durum: "İlk duruşma günü verildi",         asama: "Kovuşturma",  kategori: "aksiyon",    kritikSure: true,  renk: "#c0392b" },
    { durum: "Duruşma devam ediyor",             asama: "Kovuşturma",  kategori: "aksiyon",    kritikSure: false, renk: "#c0392b" },
    { durum: "Mütalaa bekleniyor",               asama: "Kovuşturma",  kategori: "bekleme",    kritikSure: false, renk: "#d97706" },
    { durum: "Mütalaa alındı",                   asama: "Kovuşturma",  kategori: "aksiyon",    kritikSure: true,  renk: "#ea580c" },
    { durum: "Savunma için süre verildi",        asama: "Kovuşturma",  kategori: "aksiyon",    kritikSure: true,  renk: "#c0392b" },
    { durum: "Hüküm açıklandı",                  asama: "Kovuşturma",  kategori: "aksiyon",    kritikSure: true,  renk: "#7c3aed" },
    { durum: "Gerekçeli karar bekleniyor",       asama: "Kovuşturma",  kategori: "bekleme",    kritikSure: false, renk: "#d97706" },
    { durum: "Gerekçeli karar yazıldı",          asama: "Kovuşturma",  kategori: "aksiyon",    kritikSure: true,  renk: "#ea580c" },
    // Kanun Yolu
    { durum: "İstinaf süresi başladı",           asama: "Kanun Yolu",  kategori: "aksiyon",    kritikSure: true,  renk: "#c0392b" },
    { durum: "İstinaf edildi",                   asama: "Kanun Yolu",  kategori: "bekleme",    kritikSure: false, renk: "#d97706" },
    { durum: "İstinaf incelemesinde",            asama: "Kanun Yolu",  kategori: "bekleme",    kritikSure: false, renk: "#d97706" },
    { durum: "Yargıtay aşamasında",              asama: "Kanun Yolu",  kategori: "bekleme",    kritikSure: false, renk: "#6d28d9" },
    { durum: "Kesinleşti",                       asama: "Kanun Yolu",  kategori: "tamamlandi", kritikSure: false, renk: "#16a34a" },
  ],
  HUKUK: [
    // Dava Öncesi
    { durum: "Arabuluculuk aşamasında",          asama: "Dava Öncesi", kategori: "aksiyon",    kritikSure: true,  renk: "#ea580c" },
    { durum: "Arabuluculuk anlaşmazlıkla sonuçlandı", asama: "Dava Öncesi", kategori: "aksiyon", kritikSure: true, renk: "#c0392b" },
    { durum: "Dava hazırlık aşamasında",         asama: "Dava Öncesi", kategori: "aksiyon",    kritikSure: false, renk: "#1d6fa4" },
    // Yargılama
    { durum: "Tensip zaptı yazıldı",             asama: "Yargılama",   kategori: "aksiyon",    kritikSure: true,  renk: "#ea580c" },
    { durum: "Ön inceleme duruşması",            asama: "Yargılama",   kategori: "aksiyon",    kritikSure: true,  renk: "#c0392b" },
    { durum: "Tahkikat aşamasında",              asama: "Yargılama",   kategori: "aksiyon",    kritikSure: false, renk: "#1d6fa4" },
    { durum: "Bilirkişi raporu bekleniyor",      asama: "Yargılama",   kategori: "bekleme",    kritikSure: false, renk: "#d97706" },
    { durum: "Bilirkişi raporu geldi",           asama: "Yargılama",   kategori: "aksiyon",    kritikSure: true,  renk: "#ea580c" },
    { durum: "Ek rapor talep edildi",            asama: "Yargılama",   kategori: "bekleme",    kritikSure: false, renk: "#d97706" },
    { durum: "Sözlü yargılama",                  asama: "Yargılama",   kategori: "aksiyon",    kritikSure: true,  renk: "#c0392b" },
    { durum: "Hüküm verildi",                    asama: "Yargılama",   kategori: "aksiyon",    kritikSure: true,  renk: "#7c3aed" },
    { durum: "Gerekçeli karar bekleniyor",       asama: "Yargılama",   kategori: "bekleme",    kritikSure: false, renk: "#d97706" },
    // Kanun Yolu
    { durum: "İstinaf süresi başladı",           asama: "Kanun Yolu",  kategori: "aksiyon",    kritikSure: true,  renk: "#c0392b" },
    { durum: "İstinaf edildi",                   asama: "Kanun Yolu",  kategori: "bekleme",    kritikSure: false, renk: "#d97706" },
    { durum: "BAM incelemesinde",                asama: "Kanun Yolu",  kategori: "bekleme",    kritikSure: false, renk: "#d97706" },
    { durum: "Kesinleşti",                       asama: "Kanun Yolu",  kategori: "tamamlandi", kritikSure: false, renk: "#16a34a" },
  ],
  İCRA: [
    { durum: "Ödeme emri düzenlendi",            asama: "Başlangıç",   kategori: "aksiyon",    kritikSure: true,  renk: "#1d6fa4" },
    { durum: "Tebligat bekleniyor",              asama: "Tebligat",    kategori: "bekleme",    kritikSure: false, renk: "#d97706" },
    { durum: "Tebliğ edildi",                    asama: "Tebligat",    kategori: "aksiyon",    kritikSure: true,  renk: "#ea580c" },
    { durum: "İtiraz edildi",                    asama: "İtiraz",      kategori: "aksiyon",    kritikSure: true,  renk: "#c0392b" },
    { durum: "İtirazın kaldırılması aşamasında", asama: "İtiraz",      kategori: "aksiyon",    kritikSure: false, renk: "#c0392b" },
    { durum: "Haciz talep edildi",               asama: "Haciz",       kategori: "bekleme",    kritikSure: false, renk: "#d97706" },
    { durum: "Haciz yapıldı",                    asama: "Haciz",       kategori: "aksiyon",    kritikSure: false, renk: "#ea580c" },
    { durum: "Satış talep edildi",               asama: "Satış",       kategori: "bekleme",    kritikSure: false, renk: "#d97706" },
    { durum: "Satış günü verildi",               asama: "Satış",       kategori: "aksiyon",    kritikSure: true,  renk: "#c0392b" },
    { durum: "Sıra cetveli aşaması",             asama: "Satış",       kategori: "bekleme",    kritikSure: false, renk: "#d97706" },
    { durum: "Tahsil edildi",                    asama: "Kapanış",     kategori: "tamamlandi", kritikSure: false, renk: "#16a34a" },
    { durum: "Dosya kapandı",                    asama: "Kapanış",     kategori: "tamamlandi", kritikSure: false, renk: "#16a34a" },
  ],
  İDARİ: [
    { durum: "İdari başvuru yapıldı",            asama: "Başvuru",     kategori: "bekleme",    kritikSure: true,  renk: "#d97706" },
    { durum: "Zımni ret oluştu",                 asama: "Başvuru",     kategori: "aksiyon",    kritikSure: true,  renk: "#c0392b" },
    { durum: "Dava açıldı",                      asama: "Yargılama",   kategori: "aksiyon",    kritikSure: false, renk: "#1d6fa4" },
    { durum: "Savunma bekleniyor",               asama: "Yargılama",   kategori: "bekleme",    kritikSure: false, renk: "#d97706" },
    { durum: "Bilirkişi incelemesinde",          asama: "Yargılama",   kategori: "bekleme",    kritikSure: false, renk: "#d97706" },
    { durum: "Karar verildi",                    asama: "Yargılama",   kategori: "aksiyon",    kritikSure: true,  renk: "#7c3aed" },
    { durum: "İstinaf süresi başladı",           asama: "Kanun Yolu",  kategori: "aksiyon",    kritikSure: true,  renk: "#c0392b" },
    { durum: "Danıştay aşamasında",              asama: "Kanun Yolu",  kategori: "bekleme",    kritikSure: false, renk: "#6d28d9" },
    { durum: "Kesinleşti",                       asama: "Kanun Yolu",  kategori: "tamamlandi", kritikSure: false, renk: "#16a34a" },
  ],
  SORUŞTURMA: [
    { durum: "İfade alındı",                     asama: "Soruşturma",  kategori: "tamamlandi", kritikSure: false, renk: "#16a34a" },
    { durum: "Ek ifade bekleniyor",              asama: "Soruşturma",  kategori: "bekleme",    kritikSure: false, renk: "#d97706" },
    { durum: "Uzlaştırma aşamasında",            asama: "Uzlaştırma",  kategori: "aksiyon",    kritikSure: true,  renk: "#ea580c" },
    { durum: "Takipsizlik bekleniyor",           asama: "Soruşturma",  kategori: "bekleme",    kritikSure: false, renk: "#d97706" },
    { durum: "İddianame bekleniyor",             asama: "Soruşturma",  kategori: "bekleme",    kritikSure: true,  renk: "#d97706" },
    { durum: "İddianame düzenlendi",             asama: "Kovuşturma",  kategori: "aksiyon",    kritikSure: false, renk: "#ea580c" },
  ],
};

const KATEGORI_LABELS = {
  bekleme:    { label: "Bekleme",            color: "#92400e", bg: "#fef3c7" },
  aksiyon:    { label: "Aksiyon Gerektirir", color: "#991b1b", bg: "#fef2f2" },
  tamamlandi: { label: "Tamamlanmış Aşama", color: "#166534", bg: "#f0fdf4" },
};

// ─── KANUNİ SÜRE HELPERS ─────────────────────────────────────────────────────
const SURE_TURLERI = ["İstinaf", "Temyiz", "İtiraz", "Savunma Süresi", "Tebligat Süresi", "Keşif", "Cevap Dilekçesi", "Delil Bildirimi", "Kararın Tebliği", "Diğer"];

const todayStr = "2025-03-03";
const today = new Date(todayStr);

const addDays = (dateStr, days) => {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
};

const sureDurumu = (bitisStr) => {
  const kalan = getDaysLeft(bitisStr);
  if (kalan < 0)  return { label: "Geçti",      color: "#7f1d1d", bg: "#fef2f2", border: "#fca5a5" };
  if (kalan <= 1) return { label: "Kritik",      color: "#c0392b", bg: "#fef2f2", border: "#f87171" };
  if (kalan <= 3) return { label: "Yaklaşıyor",  color: "#d97706", bg: "#fffbeb", border: "#fcd34d" };
  return           { label: "Aktif",             color: "#16a34a", bg: "#f0fdf4", border: "#86efac" };
};

// İcra hareketsizlik kontrolü: tahsil=Hayır VE son işlem >30 gün
const icraHareketsiz = (d) => {
  if (d.tur !== "İCRA") return false;
  if (d.tahsilEdildi) return false;
  const gunFarki = today - new Date(d.sonIslem);
  return gunFarki / 86400000 > 30;
};

// Dosya uyarı durumu (liste renklendirme)
const dosyaUyari = (d) => {
  const sureler = d.kanunSureleri || [];
  if (sureler.some(s => getDaysLeft(s.bitis) < 0))                  return "gecmis";  // kırmızı
  if (icraHareketsiz(d))                                             return "gecmis";
  if (sureler.some(s => { const k = getDaysLeft(s.bitis); return k >= 0 && k <= 3; })) return "yaklasan"; // turuncu
  return null;
};

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const initDosyalar = [
  { id: 1, ad: "Aydın - Sigorta Davası", kisaAd: "Aydın Sigorta", muvekkil: "Ahmet Aydın", karsiTaraf: "XYZ Sigorta A.Ş.", dosyaNo: "2024/1423", sorumlu: "Av. Reha ATA", calisanlar: ["Av. Melisa TUNÇ"], tur: "HUKUK", altKategori: "Asliye Ticaret", durum: "Delil sunumu bekleniyor", sonIslem: "2025-02-28", kritikTarih: "2025-03-05", etiketler: ["bilirkişi"], timeline: [{ tarih: "2024-11-01", not: "Dava açıldı.", ekleyen: "Av. Reha ATA" }, { tarih: "2025-01-15", not: "Bilirkişi atandı.", ekleyen: "Av. Reha ATA" }], kanunSureleri: [{ id: 1, tur: "Delil Bildirimi", baslangic: "2025-02-28", gun: 5, bitis: "2025-03-05" }], tahsilEdildi: false },
  { id: 2, ad: "Yılmaz - İş Uyuşmazlığı", kisaAd: "Yılmaz İş", muvekkil: "Fatma Yılmaz", karsiTaraf: "ABC Ltd. Şti.", dosyaNo: "2024/0087", sorumlu: "Av. Hakan ÇAKIR", calisanlar: [], tur: "HUKUK", altKategori: "İş Mahkemesi", durum: "Arabuluculuk sürecinde", sonIslem: "2025-03-01", kritikTarih: "2025-03-07", etiketler: [], timeline: [{ tarih: "2024-12-01", not: "Arabuluculuk başvurusu yapıldı.", ekleyen: "Av. Hakan ÇAKIR" }], kanunSureleri: [], tahsilEdildi: false },
  { id: 3, ad: "Kara - Kira Alacak", kisaAd: "Kara Kira", muvekkil: "Osman Kara", karsiTaraf: "Zeynep Şahin", dosyaNo: "2023/9981", sorumlu: "Av. Anıl CUMHURİYET", calisanlar: [], tur: "HUKUK", altKategori: "Sulh Hukuk", durum: "Temyiz aşaması", sonIslem: "2025-02-20", kritikTarih: "2025-03-04", etiketler: ["acil", "tebligat bekleniyor"], timeline: [{ tarih: "2023-05-10", not: "Dava açıldı.", ekleyen: "Av. Anıl CUMHURİYET" }, { tarih: "2025-02-20", not: "Temyiz dilekçesi hazırlandı.", ekleyen: "Av. Anıl CUMHURİYET" }], kanunSureleri: [{ id: 1, tur: "Temyiz", baslangic: "2025-02-20", gun: 15, bitis: "2025-03-07" }], tahsilEdildi: false },
  { id: 4, ad: "Demir - Boşanma", kisaAd: "Demir Boşanma", muvekkil: "Leyla Demir", karsiTaraf: "Kemal Demir", dosyaNo: "2024/0211", sorumlu: "Av. Reha ATA", calisanlar: ["Av. Melisa TUNÇ"], tur: "HUKUK", altKategori: "Aile Mahkemesi", durum: "Duruşma günü bekleniyor", sonIslem: "2025-03-01", kritikTarih: "2025-03-20", etiketler: [], timeline: [], kanunSureleri: [], tahsilEdildi: false },
  { id: 5, ad: "Çelik - Dolandırıcılık", kisaAd: "Çelik Ceza", muvekkil: "Bora Çelik", karsiTaraf: "Devlet", dosyaNo: "2024/5512", sorumlu: "Av. Hakan ÇAKIR", calisanlar: [], tur: "CEZA", altKategori: "Asliye Ceza", durum: "Mütalaa bekleniyor", sonIslem: "2025-02-25", kritikTarih: "2025-03-12", etiketler: ["karar bekleniyor"], timeline: [{ tarih: "2024-08-01", not: "İddianame kabul edildi.", ekleyen: "Av. Hakan ÇAKIR" }], kanunSureleri: [{ id: 1, tur: "Savunma Süresi", baslangic: "2025-02-25", gun: 7, bitis: "2025-03-04" }], tahsilEdildi: false },
  { id: 6, ad: "Koç - Vergi İtirazı", kisaAd: "Koç Vergi", muvekkil: "Serhat Koç", karsiTaraf: "Vergi Dairesi", dosyaNo: "2025/0033", sorumlu: "Av. Anıl CUMHURİYET", calisanlar: [], tur: "İDARİ", altKategori: "Vergi Mahkemesi", durum: "İtiraz incelemede", sonIslem: "2025-02-10", kritikTarih: "2025-04-01", etiketler: [], timeline: [], kanunSureleri: [], tahsilEdildi: false },
  { id: 7, ad: "Arslan - Miras", kisaAd: "Arslan Miras", muvekkil: "Deniz Arslan", karsiTaraf: "Hüseyin Arslan", dosyaNo: "2024/3310", sorumlu: "Av. Reha ATA", calisanlar: [], tur: "HUKUK", altKategori: "Sulh Hukuk", durum: "Keşif yapıldı, rapor bekleniyor", sonIslem: "2025-03-02", kritikTarih: "2025-03-25", etiketler: ["bilirkişi"], timeline: [], kanunSureleri: [], tahsilEdildi: false },
  { id: 8, ad: "Polat - İcra Takibi", kisaAd: "Polat İcra", muvekkil: "Tarık Polat", karsiTaraf: "Mehmet Güler", dosyaNo: "2024/7721", sorumlu: "Av. Hakan ÇAKIR", calisanlar: [], tur: "İCRA", altKategori: "İcra Dairesi", durum: "Haciz aşaması", sonIslem: "2025-01-15", kritikTarih: "2025-03-10", etiketler: ["acil"], timeline: [], kanunSureleri: [], tahsilEdildi: false },
];

const initEvents = [
  { id: 1, type: "Duruşma", dosyaId: 1, dosya: "Aydın - Sigorta Davası", muvekkil: "Ahmet Aydın", mahkeme: "İstanbul 3. Asliye Ticaret", dosyaNo: "2024/1423", sorumlu: "Av. Reha ATA", tarih: "2025-03-05", saat: "09:30", aciklama: "Delil sunumu yapılacak.", hatirlatma: "1 gün önce", done: false },
  { id: 2, type: "Arabuluculuk", dosyaId: 2, dosya: "Yılmaz - İş Uyuşmazlığı", muvekkil: "Fatma Yılmaz", mahkeme: "İstanbul Arabuluculuk Merkezi", dosyaNo: "2024/0087", sorumlu: "Av. Hakan ÇAKIR", tarih: "2025-03-07", saat: "14:00", aciklama: "İlk oturum.", hatirlatma: "3 gün önce", done: false },
  { id: 3, type: "Son Günlü İş", dosyaId: 3, dosya: "Kara - Kira Alacak", muvekkil: "Osman Kara", mahkeme: "Yargıtay", dosyaNo: "2023/9981", sorumlu: "Av. Anıl CUMHURİYET", tarih: "2025-03-04", saat: "17:00", aciklama: "Temyiz dilekçesi son gün.", hatirlatma: "1 hafta önce", done: false },
  { id: 4, type: "Müvekkil Toplantısı", dosyaId: 4, dosya: "Demir - Boşanma", muvekkil: "Leyla Demir", mahkeme: "Büro", dosyaNo: "2024/0211", sorumlu: "Av. Reha ATA", tarih: "2025-03-06", saat: "11:00", aciklama: "Müvekkil bilgilendirme.", hatirlatma: "1 gün önce", done: true },
];

const initTasks = [
  { id: 1, baslik: "Temyiz Dilekçesi Hazırla", dosyaId: 3, dosya: "Kara - Kira Alacak", muvekkil: "Osman Kara", tur: "Dilekçe Yazımı", sonTarih: "2025-03-04", sorumlu: "Av. Anıl CUMHURİYET", oncelik: "Yüksek", aciklama: "Yargıtay'a iletilecek.", durum: "Geciken" },
  { id: 2, baslik: "Bilirkişi Raporuna İtiraz", dosyaId: 1, dosya: "Aydın - Sigorta Davası", muvekkil: "Ahmet Aydın", tur: "Bilirkişi İtirazı", sonTarih: "2025-03-10", sorumlu: "Av. Reha ATA", oncelik: "Yüksek", aciklama: "Teknik itiraz dilekçesi.", durum: "Devam Eden" },
  { id: 3, baslik: "İstinaf Layihası", dosyaId: 2, dosya: "Yılmaz - İş Uyuşmazlığı", muvekkil: "Fatma Yılmaz", tur: "İstinaf Hazırlığı", sonTarih: "2025-03-15", sorumlu: "Av. Hakan ÇAKIR", oncelik: "Orta", aciklama: "BAM'a gönderilecek.", durum: "Bekleyen" },
  { id: 4, baslik: "İcra Takibi Başlat", dosyaId: 8, dosya: "Polat - İcra Takibi", muvekkil: "Tarık Polat", tur: "İcra Takibi", sonTarih: "2025-03-08", sorumlu: "Av. Reha ATA", oncelik: "Yüksek", aciklama: "Nafaka alacağı için.", durum: "Tamamlanan" },
];

const initMasraflar = [
  { id: 1, dosyaId: 1, dosya: "Aydın - Sigorta Davası", tarih: "2025-01-15", tur: "Bilirkişi", tutar: 3500, para: "TL", odeyen: "Büro", tahsil: "Tahsil edilmedi", aciklama: "Bilirkişi ücreti." },
  { id: 2, dosyaId: 3, dosya: "Kara - Kira Alacak", tarih: "2025-02-01", tur: "Harç", tutar: 850, para: "TL", odeyen: "Müvekkil", tahsil: "Tahsil edildi", aciklama: "Temyiz harcı." },
  { id: 3, dosyaId: 5, dosya: "Çelik - Dolandırıcılık", tarih: "2025-02-20", tur: "Posta/Kargo", tutar: 120, para: "TL", odeyen: "Büro", tahsil: "Kısmi", aciklama: "Tebligat masrafı." },
  { id: 4, dosyaId: 8, dosya: "Polat - İcra Takibi", tarih: "2025-03-01", tur: "İcra Masrafı", tutar: 2200, para: "TL", odeyen: "Müvekkil", tahsil: "Tahsil edildi", aciklama: "Haciz işlem masrafı." },
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const getDaysLeft = (d) => Math.ceil((new Date(d) - today) / 86400000);
const fmtDate = (d) => { if (!d) return "—"; const [y, m, g] = d.split("-"); return `${g}.${m}.${y}`; };
const getEventColor = (type, done) => {
  if (done) return { color: "#16a34a", bg: "#f0fdf4" };
  return EVENT_TYPES.find(e => e.label === type) || { color: C.muted, bg: C.bg };
};
const taskStatus = (t) => {
  if (t.durum === "Tamamlanan") return "Tamamlanan";
  const d = getDaysLeft(t.sonTarih);
  if (d < 0) return "Geciken";
  if (d <= 3) return "Yaklaşan";
  return t.durum;
};
const taskStyle = (s) => ({
  "Bekleyen": { bg: "#fefce8", color: "#854d0e", border: "#fcd34d" },
  "Devam Eden": { bg: "#eff6ff", color: "#1e40af", border: "#93c5fd" },
  "Geciken": { bg: "#fef2f2", color: "#991b1b", border: "#fca5a5" },
  "Tamamlanan": { bg: "#f0fdf4", color: "#166534", border: "#86efac" },
  "Yaklaşan": { bg: "#fff7ed", color: "#9a3412", border: "#fb923c" },
}[s] || { bg: C.bg, color: C.muted, border: C.border });
const kritikStyle = (tarih) => {
  if (!tarih) return {};
  const d = getDaysLeft(tarih);
  if (d < 0) return { color: C.danger, fontWeight: 700 };
  if (d <= 3) return { color: C.warn, fontWeight: 700 };
  if (d <= 7) return { color: "#ca8a04" };
  return { color: C.text };
};

// ─── UI PRIMITIVES ────────────────────────────────────────────────────────────
const Badge = ({ children, color = C.muted, bg = "#f0f0f0" }) => (
  <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 20, background: bg, color, fontWeight: 600, whiteSpace: "nowrap" }}>{children}</span>
);

const Btn = ({ children, onClick, variant = "ghost", small }: any) => {
  const styles: Record<string, any> = {
    ghost: { background: "transparent", color: C.text, border: `1px solid ${C.border}` },
    danger: { background: "#fef2f2", color: C.danger, border: "1px solid #fca5a5" },
    accent: { background: C.accent, color: C.dark, border: "none" },
  };

  return (
    <button
      onClick={onClick}
      style={{
        ...styles[variant],
        padding: small ? "5px 12px" : "8px 18px",
        borderRadius: 7,
        fontSize: small ? 12 : 13,
        fontWeight: 600,
        cursor: "pointer",
        fontFamily: "inherit",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </button>
  );
};

const Inp = ({ label, value, onChange, type = "text", opts }) => (
  <div style={{ marginBottom: 12 }}>
    {label && <label style={{ fontSize: 11, color: C.muted, display: "block", marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</label>}
    {opts
      ? <select value={value} onChange={e => onChange(e.target.value)} style={{ width: "100%", padding: "8px 10px", borderRadius: 7, border: `1px solid ${C.border}`, fontSize: 13, background: "#fafcfa", color: C.text, fontFamily: "inherit" }}>
        {opts.map(o => <option key={o}>{o}</option>)}
      </select>
      : type === "textarea"
        ? <textarea value={value} onChange={e => onChange(e.target.value)} rows={3} style={{ width: "100%", padding: "8px 10px", borderRadius: 7, border: `1px solid ${C.border}`, fontSize: 13, background: "#fafcfa", resize: "vertical", fontFamily: "inherit", boxSizing: "border-box" }} />
        : <input type={type} value={value} onChange={e => onChange(e.target.value)} style={{ width: "100%", padding: "8px 10px", borderRadius: 7, border: `1px solid ${C.border}`, fontSize: 13, background: "#fafcfa", fontFamily: "inherit", boxSizing: "border-box" }} />
    }
  </div>
);

const Modal = ({ title, onClose, children, wide }) => (
  <div style={{ position: "fixed", inset: 0, background: "rgba(10,31,20,0.5)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }} onClick={onClose}>
    <div style={{ background: "#fff", borderRadius: 14, width: wide ? 680 : 520, maxHeight: "92vh", overflowY: "auto", padding: 28, boxShadow: "0 24px 64px rgba(0,0,0,0.22)" }} onClick={e => e.stopPropagation()}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 700, color: C.dark }}>{title}</span>
        <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: C.muted, lineHeight: 1 }}>×</button>
      </div>
      {children}
    </div>
  </div>
);

// ─── SIDEBAR ──────────────────────────────────────────────────────────────────
const NAV = [
  { key: "anasayfa", label: "Ana Sayfa", icon: "◼" },
  { key: "takvim", label: "Takvim", icon: "▦" },
  { key: "gorevler", label: "Görevler", icon: "✓" },
  { key: "dosyalar", label: "Dosyalar", icon: "⊟", sub: Object.keys(FILE_TYPES) },
  { key: "masraflar", label: "Masraflar", icon: "₺" },
  { key: "vekaletnameler", label: "Vekaletnameler", icon: "📄" },
  { key: "ssport", label: "S Sport", icon: "⚽" },
];

function Sidebar({ active, setActive, dosyaAlt, setDosyaAlt, role, setRole }) {
  const [dosyaOpen, setDosyaOpen] = useState(true);
  return (
    <aside style={{ width: 210, background: C.dark, minHeight: "100vh", display: "flex", flexDirection: "column", flexShrink: 0 }}>
      <div style={{ padding: "24px 20px 18px", borderBottom: "1px solid #1a3020" }}>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", color: C.accent, fontSize: 22, fontWeight: 700, letterSpacing: 1 }}>HAR</div>
        <div style={{ color: "#3a6b4a", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", marginTop: 2 }}>Büro Operasyon</div>
      </div>
      <nav style={{ flex: 1, padding: "12px 0", overflowY: "auto" }}>
        {NAV.map(n => (
          <div key={n.key}>
            <button onClick={() => n.sub ? setDosyaOpen(o => !o) : setActive(n.key)} style={{
              display: "flex", alignItems: "center", gap: 9, width: "100%", padding: "10px 20px",
              background: active === n.key && !n.sub ? "#192e20" : "transparent",
              borderLeft: active === n.key && !n.sub ? `3px solid ${C.accent}` : "3px solid transparent",
              color: active === n.key && !n.sub ? C.accent : "#7aad8e",
              fontSize: 12.5, fontWeight: active === n.key ? 600 : 400, cursor: "pointer", border: "none", textAlign: "left",
            }}>
              <span>{n.icon}</span>
              <span style={{ flex: 1 }}>{n.label}</span>
              {n.sub && <span style={{ fontSize: 10, color: "#3a6b4a" }}>{dosyaOpen ? "▴" : "▾"}</span>}
            </button>
            {n.sub && dosyaOpen && n.sub.map(s => (
              <button key={s} onClick={() => { setActive("dosyalar"); setDosyaAlt(s); }} style={{
                display: "block", width: "100%", padding: "7px 20px 7px 40px",
                background: active === "dosyalar" && dosyaAlt === s ? "#122418" : "transparent",
                borderLeft: active === "dosyalar" && dosyaAlt === s ? `3px solid ${C.accent}` : "3px solid transparent",
                color: active === "dosyalar" && dosyaAlt === s ? C.accent : "#4a7c5e",
                fontSize: 11.5, cursor: "pointer", border: "none", textAlign: "left",
              }}>{s}</button>
            ))}
          </div>
        ))}
      </nav>
      <div style={{ padding: "14px 20px", borderTop: "1px solid #1a3020" }}>
        <div style={{ color: "#3a6b4a", fontSize: 9, letterSpacing: 2, marginBottom: 5, textTransform: "uppercase" }}>Aktif Rol</div>
        <select value={role} onChange={e => setRole(e.target.value)} style={{ width: "100%", background: "#192e20", border: "1px solid #2d5c3a", color: C.accent, padding: "6px 8px", borderRadius: 6, fontSize: 11.5, cursor: "pointer", fontFamily: "inherit" }}>
          {ROLES.map(r => <option key={r}>{r}</option>)}
        </select>
        <div style={{ color: "#4a7c5e", fontSize: 11, marginTop: 8 }}>Av. Reha ATA</div>
      </div>
    </aside>
  );
}

// ─── ANA SAYFA ────────────────────────────────────────────────────────────────
function AnaSayfa({ dosyalar, events, tasks, masraflar, setTasks, setDosyalar }) {
  const todayEv = events.filter(e => e.tarih === todayStr);
  const haftalikDurusmalar = events.filter(e => { const d = getDaysLeft(e.tarih); return d >= 0 && d <= 7 && e.type === "Duruşma"; }).sort((a, b) => a.tarih.localeCompare(b.tarih));
  const weekDeadlines = tasks.filter(t => { const d = getDaysLeft(t.sonTarih); return d >= 0 && d <= 7 && t.durum !== "Tamamlanan"; });
  const geciken = tasks.filter(t => taskStatus(t) === "Geciken");
  const kritikDosyalar = dosyalar.filter(d => { const dl = getDaysLeft(d.kritikTarih); return dl >= 0 && dl <= 5; });
  const toplamMasraf = masraflar.reduce((a, m) => a + m.tutar, 0);
  const tahsilEdilmedi = masraflar.filter(m => m.tahsil !== "Tahsil edildi").reduce((a, m) => a + m.tutar, 0);

  const aksiyonDosyalar = dosyalar.filter(d => {
    const sablon = (DURUM_SABLONLARI[d.tur] || []).find(s => s.durum === d.durum);
    return sablon?.kategori === "aksiyon";
  });

  // Kanuni süre panelleri
  const tumSureler = dosyalar.flatMap(d => (d.kanunSureleri || []).map(s => ({ ...s, dosyaAd: d.ad, dosyaId: d.id, sorumlu: d.sorumlu })));
  const suresiGecmis  = tumSureler.filter(s => getDaysLeft(s.bitis) < 0);

  // İcra hareketsizlik
  const hareketsizIcra = dosyalar.filter(icraHareketsiz);

  // Otomatik görev oluştur (hareketsiz icra için — tekrar çalıştırmamak için zaten varsa eklemiyoruz)
const dosyalarKey = useMemo(() => dosyalar.map(d => d.id).join(","), [dosyalar]);
  useEffect(() => {
  if (!hareketsizIcra.length) return;

  setTasks(prev => {
  let changed = false;
  let updated = [...prev];

    hareketsizIcra.forEach(d => {
      const gorevVar = updated.some(t =>
        t.dosyaId === d.id &&
        t.baslik === "İcra dosyası kontrol edilecek" &&
        t.durum !== "Tamamlanan"
      );

      if (!gorevVar) {
  changed = true;
  updated.push({
          id: Date.now() + d.id,
          baslik: "İcra dosyası kontrol edilecek",
          dosyaId: d.id,
          dosya: d.ad,
          muvekkil: d.muvekkil,
          tur: "İcra Takibi",
          sonTarih: todayStr,
          sorumlu: d.sorumlu,
          oncelik: "Yüksek",
          aciklama: "30+ gün hareketsiz icra dosyası — otomatik oluşturuldu.",
          durum: "Bekleyen",
        });
      }
    });

    return changed ? updated : prev;
  });

}, [hareketsizIcra]);

  const SC = ({ label, val, sub, color }) => (
    <div style={{ background: "#fff", borderRadius: 12, padding: "18px 20px", border: `1px solid ${C.border}`, flex: 1, minWidth: 130 }}>
      <div style={{ fontSize: 28, fontWeight: 700, color: color || C.dark, fontFamily: "'Cormorant Garamond', serif", lineHeight: 1.1 }}>{val}</div>
      <div style={{ fontSize: 12.5, fontWeight: 600, color: C.text, marginTop: 5 }}>{label}</div>
      {sub && <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{sub}</div>}
    </div>
  );

  return (
  <div>
    <LogoutButton />

    <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", color: C.dark, fontSize: 26, fontWeight: 700, marginBottom: 4 }}>Ana Sayfa</h2>
        <div style={{ color: C.muted, fontSize: 13 }}>3 Mart 2025, Pazartesi</div>
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 24 }}>
        <SC label="Haftalık Duruşmalar" val={haftalikDurusmalar.length} sub="Bu hafta içinde" color={C.danger} />
        <SC label="Aksiyon Gerektiren" val={aksiyonDosyalar.length} sub="Müdahale bekliyor" color="#c0392b" />
        <SC label="Yaklaşan Son Tarih" val={weekDeadlines.length} sub="Bu hafta içinde" color={C.warn} />
        <SC label="Geciken Görevler" val={geciken.length} sub="Acil müdahale" color={C.danger} />
        <SC label="Süresi Geçmiş" val={suresiGecmis.length} sub="Kanuni süre" color={C.danger} />
        <SC label="Hareketsiz İcra" val={hareketsizIcra.length} sub="30+ gün işlemsiz" color="#7c3aed" />
        <SC label="Kritik Dosyalar" val={kritikDosyalar.length} sub="5 gün içinde" color="#6d28d9" />
        <SC label="Toplam Masraf" val={`₺${toplamMasraf.toLocaleString()}`} sub={`₺${tahsilEdilmedi.toLocaleString()} bekliyor`} color={C.green} />
      </div>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <div style={{ flex: 2, minWidth: 260, background: "#fff", borderRadius: 12, border: `1px solid ${C.border}`, padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.dark, marginBottom: 14 }}>Bu Hafta Duruşmalar</div>
          {haftalikDurusmalar.length === 0 ? <div style={{ color: C.muted, fontSize: 13 }}>Bu hafta duruşma yok.</div>
            : haftalikDurusmalar.map(ev => {
              const cl = getEventColor(ev.type, ev.done);
              const kalan = getDaysLeft(ev.tarih);
              return <div key={ev.id} style={{ display: "flex", gap: 10, padding: "9px 12px", borderRadius: 8, background: cl.bg, marginBottom: 7, borderLeft: `3px solid ${cl.color}` }}>
                <div style={{ minWidth: 52 }}>
                  <div style={{ color: cl.color, fontSize: 11.5, fontWeight: 700 }}>{ev.saat}</div>
                  <div style={{ fontSize: 10, color: C.muted }}>{kalan === 0 ? "Bugün" : `${kalan}g sonra`}</div>
                </div>
                <div>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: C.text }}>{ev.dosya}</div>
                  <div style={{ fontSize: 11, color: C.muted }}>{ev.mahkeme} · {fmtDate(ev.tarih)}</div>
                </div>
              </div>;
            })}
        </div>
        <div style={{ flex: 2, minWidth: 240, background: "#fff", borderRadius: 12, border: `1px solid ${C.border}`, padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.dark, marginBottom: 14 }}>Kritik Tarihe Yakın Dosyalar</div>
          {kritikDosyalar.length === 0 ? <div style={{ color: C.muted, fontSize: 13 }}>Kritik dosya yok.</div>
            : kritikDosyalar.map(d => (
              <div key={d.id} style={{ padding: "8px 0", borderBottom: `1px solid ${C.border}` }}>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: C.text }}>{d.ad}</div>
                <div style={{ fontSize: 11, color: C.muted }}>{d.sorumlu} · <span style={kritikStyle(d.kritikTarih)}>{fmtDate(d.kritikTarih)}</span></div>
              </div>
            ))}
        </div>
      </div>

      {/* Aksiyon Gerektiren Dosyalar */}
      {aksiyonDosyalar.length > 0 && (
        <div style={{ marginTop: 18, background: "#fff", borderRadius: 12, border: `1px solid #fca5a5`, padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.danger, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
            ⚠️ Aksiyon Gerektiren Dosyalar
            <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 10, background: "#fef2f2", color: C.danger, fontWeight: 600 }}>{aksiyonDosyalar.length}</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 10 }}>
            {aksiyonDosyalar.map(d => {
              const sablon = (DURUM_SABLONLARI[d.tur] || []).find(s => s.durum === d.durum);
              return (
                <div key={d.id} style={{ padding: "10px 14px", borderRadius: 9, background: "#fef9f9", border: `1px solid #fca5a5`, borderLeft: `4px solid ${sablon?.renk || C.danger}` }}>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: C.dark }}>{d.ad}</div>
                  <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{d.muvekkil} · {d.sorumlu.replace("Av. ", "")}</div>
                  <div style={{ fontSize: 11, marginTop: 4, display: "flex", gap: 6, alignItems: "center" }}>
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: sablon?.renk || C.danger, display: "inline-block" }} />
                    <span style={{ color: C.text, fontWeight: 500 }}>{d.durum}</span>
                    {sablon?.kritikSure && <span style={{ color: C.danger, fontSize: 10 }}>⏱ Kritik Süre</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Süresi Geçmiş Kanuni Süreler */}
      {suresiGecmis.length > 0 && (
        <div style={{ marginTop: 18, background: "#fff", borderRadius: 12, border: `1px solid #fca5a5`, padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.danger, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
            🔴 Süresi Geçmiş Kanuni Süreler
            <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 10, background: "#fef2f2", color: C.danger, fontWeight: 600 }}>{suresiGecmis.length}</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 10 }}>
            {suresiGecmis.map((s, i) => (
              <div key={i} style={{ padding: "10px 14px", borderRadius: 9, background: "#fef2f2", border: `1px solid #fca5a5`, borderLeft: `4px solid #7f1d1d` }}>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: "#7f1d1d" }}>{s.tur}</div>
                <div style={{ fontSize: 11.5, color: C.text, marginTop: 3 }}>{s.dosyaAd}</div>
                <div style={{ fontSize: 11, color: "#c0392b", marginTop: 2 }}>Bitti: {fmtDate(s.bitis)} · {Math.abs(getDaysLeft(s.bitis))} gün geçti</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 30+ Gün Hareketsiz İcra Dosyaları */}
      {hareketsizIcra.length > 0 && (
        <div style={{ marginTop: 18, background: "#fff", borderRadius: 12, border: `1px solid #c4b5fd`, padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#7c3aed", marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
            ⚠ 30+ Gün Hareketsiz İcra Dosyaları
            <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 10, background: "#f5f3ff", color: "#7c3aed", fontWeight: 600 }}>{hareketsizIcra.length}</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 10 }}>
            {hareketsizIcra.map(d => {
              const gunFarki = Math.floor((today - new Date(d.sonIslem)) / 86400000);
              return (
                <div key={d.id} style={{ padding: "10px 14px", borderRadius: 9, background: "#faf5ff", border: `1px solid #c4b5fd`, borderLeft: `4px solid #7c3aed` }}>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: C.dark }}>{d.ad}</div>
                  <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{d.muvekkil} · {d.sorumlu.replace("Av. ", "")}</div>
                  <div style={{ fontSize: 11, color: "#7c3aed", marginTop: 4, fontWeight: 600 }}>Son işlem: {fmtDate(d.sonIslem)} ({gunFarki} gün önce)</div>
                  <div style={{ fontSize: 10.5, color: C.muted, marginTop: 2 }}>🤖 Otomatik görev oluşturuldu</div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
function Takvim({ events, setEvents, dosyalar }) {
  const [month, setMonth] = useState(new Date("2025-03-01"));
  const [modal, setModal] = useState(false);
  const [sel, setSel] = useState(null);
  const blank = { type: "Duruşma", dosyaId: "", dosya: "", muvekkil: "", mahkeme: "", dosyaNo: "", sorumlu: ATTORNEYS[0], tarih: todayStr, saat: "09:00", aciklama: "", hatirlatma: "1 gün önce", done: false };
  const [form, setForm] = useState(blank);
  const F = k => v => setForm(f => ({ ...f, [k]: v }));
  const mNames = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  const dNames = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
  const y = month.getFullYear(), m = month.getMonth();
  const firstDay = (new Date(y, m, 1).getDay() + 6) % 7;
  const daysCount = new Date(y, m + 1, 0).getDate();
  const dayStr = d => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  const dayEvs = d => events.filter(e => e.tarih === dayStr(d));
  const openAdd = d => { setSel(null); setForm({ ...blank, tarih: dayStr(d) }); setModal(true); };
  const openEdit = ev => { setSel(ev); setForm({ ...ev }); setModal(true); };
  const save = () => {
    if (!form.dosya) return;
    if (sel) setEvents(ev => ev.map(e => e.id === sel.id ? { ...form, id: sel.id } : e));
    else setEvents(ev => [...ev, { ...form, id: Date.now() }]);
    setModal(false);
  };
  const dosyaSec = id => {
    const d = dosyalar.find(x => x.id === +id);
    if (d) setForm(f => ({ ...f, dosyaId: d.id, dosya: d.ad, muvekkil: d.muvekkil, dosyaNo: d.dosyaNo, sorumlu: d.sorumlu }));
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 8 }}>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", color: C.dark, fontSize: 24, fontWeight: 700 }}>Takvim</h2>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <Btn variant="secondary" small onClick={() => setMonth(mm => new Date(mm.getFullYear(), mm.getMonth() - 1, 1))}>‹</Btn>
          <span style={{ padding: "5px 16px", background: "#fff", border: `1px solid ${C.border}`, borderRadius: 7, fontSize: 13, fontWeight: 600 }}>{mNames[m]} {y}</span>
          <Btn variant="secondary" small onClick={() => setMonth(mm => new Date(mm.getFullYear(), mm.getMonth() + 1, 1))}>›</Btn>
          <Btn variant="accent" small onClick={() => { setSel(null); setForm(blank); setModal(true); }}>+ Ekle</Btn>
        </div>
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
        {EVENT_TYPES.map(t => <span key={t.label} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10.5, color: C.muted }}><span style={{ width: 8, height: 8, borderRadius: "50%", background: t.color, display: "inline-block" }} />{t.label}</span>)}
      </div>
      <div style={{ background: "#fff", borderRadius: 12, border: `1px solid ${C.border}`, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", background: "#f8faf8", borderBottom: `1px solid ${C.border}` }}>
          {dNames.map(d => <div key={d} style={{ textAlign: "center", padding: "8px 0", fontSize: 11, fontWeight: 700, color: C.muted }}>{d}</div>)}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)" }}>
          {Array.from({ length: firstDay }).map((_, i) => <div key={"e" + i} style={{ minHeight: 90, borderRight: "1px solid #f0f4f0", borderBottom: "1px solid #f0f4f0", background: "#fafcfa" }} />)}
          {Array.from({ length: daysCount }).map((_, i) => {
            const d = i + 1, ds = dayStr(d), isToday = ds === todayStr, evs = dayEvs(d);
            return (
              <div key={d} onClick={() => openAdd(d)} style={{ minHeight: 90, borderRight: "1px solid #f0f4f0", borderBottom: "1px solid #f0f4f0", padding: "5px 3px", cursor: "pointer", background: isToday ? "#f0fdf4" : "#fff" }}>
                <div style={{ fontSize: 11.5, fontWeight: isToday ? 700 : 400, color: isToday ? C.success : C.text, textAlign: "right", paddingRight: 5, marginBottom: 3 }}>{d}</div>
                {evs.slice(0, 3).map(ev => {
                  const cl = getEventColor(ev.type, ev.done);
                  return <div key={ev.id} onClick={e => { e.stopPropagation(); openEdit(ev); }} style={{ background: cl.bg, borderLeft: `2px solid ${cl.color}`, borderRadius: 3, padding: "2px 4px", marginBottom: 2, fontSize: 9.5, color: cl.color, fontWeight: 600, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{ev.saat} {ev.dosya}</div>;
                })}
                {evs.length > 3 && <div style={{ fontSize: 9, color: C.muted, textAlign: "center" }}>+{evs.length - 3}</div>}
              </div>
            );
          })}
        </div>
      </div>
      {modal && (
        <Modal title={sel ? "Etkinliği Düzenle" : "Yeni Etkinlik"} onClose={() => setModal(false)}>
          <Inp label="Dosyadan Seç" value={form.dosyaId || ""} onChange={dosyaSec} opts={["", ...dosyalar.map(d => d.id)]} />
          <Inp label="Etkinlik Türü" value={form.type} onChange={F("type")} opts={EVENT_TYPES.map(t => t.label)} />
          <Inp label="Dosya Adı" value={form.dosya} onChange={F("dosya")} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <Inp label="Müvekkil" value={form.muvekkil} onChange={F("muvekkil")} />
            <Inp label="Dosya No" value={form.dosyaNo} onChange={F("dosyaNo")} />
          </div>
          <Inp label="Mahkeme / Kurum" value={form.mahkeme} onChange={F("mahkeme")} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
            <Inp label="Tarih" value={form.tarih} onChange={F("tarih")} type="date" />
            <Inp label="Saat" value={form.saat} onChange={F("saat")} type="time" />
            <Inp label="Hatırlatma" value={form.hatirlatma} onChange={F("hatirlatma")} opts={["1 gün önce", "3 gün önce", "1 hafta önce"]} />
          </div>
          <Inp label="Sorumlu Avukat" value={form.sorumlu} onChange={F("sorumlu")} opts={ATTORNEYS} />
          <Inp label="Açıklama" value={form.aciklama} onChange={F("aciklama")} type="textarea" />
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <input type="checkbox" checked={form.done} onChange={e => setForm(f => ({ ...f, done: e.target.checked }))} id="evdone" />
            <label htmlFor="evdone" style={{ fontSize: 13, color: C.text }}>Tamamlandı</label>
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            {sel && <Btn variant="danger" small onClick={() => { setEvents(ev => ev.filter(e => e.id !== sel.id)); setModal(false); }}>Sil</Btn>}
            <Btn variant="secondary" small onClick={() => setModal(false)}>İptal</Btn>
            <Btn small onClick={save}>Kaydet</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ─── GÖREVLER ─────────────────────────────────────────────────────────────────
function Gorevler({ tasks, setTasks, dosyalar }) {
  const [tab, setTab] = useState("aktif");
  const [filter, setFilter] = useState("Tümü");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [sel, setSel] = useState(null);
  const blank = { baslik: "", dosyaId: "", dosya: "", muvekkil: "", tur: TASK_TYPES[0], sonTarih: todayStr, sorumlu: ATTORNEYS[0], oncelik: "Orta", aciklama: "", durum: "Bekleyen" };
  const [form, setForm] = useState(blank);
  const F = k => v => setForm(f => ({ ...f, [k]: v }));
  const prioColor = { "Yüksek": C.danger, "Orta": C.warn, "Düşük": C.success };
  const shown = tasks.filter(t => {
    const s = taskStatus(t);
    if (tab === "aktif" && s === "Tamamlanan") return false;
    if (tab === "tamamlanan" && s !== "Tamamlanan") return false;
    if (filter !== "Tümü" && s !== filter) return false;
    if (search && !t.baslik.toLowerCase().includes(search.toLowerCase()) && !t.dosya.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });
  const dosyaSec = id => { const d = dosyalar.find(x => x.id === +id); if (d) setForm(f => ({ ...f, dosyaId: d.id, dosya: d.ad, muvekkil: d.muvekkil, sorumlu: d.sorumlu })); };
  const save = () => {
    if (!form.baslik) return;
    if (sel) setTasks(ts => ts.map(t => t.id === sel.id ? { ...form, id: sel.id } : t));
    else setTasks(ts => [...ts, { ...form, id: Date.now() }]);
    setModal(false);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 8 }}>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", color: C.dark, fontSize: 24, fontWeight: 700 }}>Görevler</h2>
        <Btn variant="accent" small onClick={() => { setSel(null); setForm(blank); setModal(true); }}>+ Görev Ekle</Btn>
      </div>
      <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Görev veya dosya ara..." style={{ padding: "7px 12px", borderRadius: 7, border: `1px solid ${C.border}`, fontSize: 12.5, flex: 1, minWidth: 180, fontFamily: "inherit" }} />
        {["Tümü", "Bekleyen", "Devam Eden", "Geciken", "Yaklaşan"].map(f => <Btn key={f} variant={filter === f ? "primary" : "secondary"} small onClick={() => setFilter(f)}>{f}</Btn>)}
      </div>
      <div style={{ display: "flex", gap: 0, borderBottom: `2px solid ${C.border}`, marginBottom: 16 }}>
        {[["aktif", "Aktif Görevler"], ["tamamlanan", "Tamamlananlar"]].map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} style={{ padding: "8px 18px", background: "none", border: "none", borderBottom: tab === k ? `2px solid ${C.dark}` : "2px solid transparent", color: tab === k ? C.dark : C.muted, fontSize: 13, fontWeight: tab === k ? 700 : 400, cursor: "pointer", marginBottom: -2 }}>{l}</button>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
        {shown.length === 0 && <div style={{ color: C.muted, fontSize: 13, textAlign: "center", padding: 24 }}>Görev bulunamadı.</div>}
        {shown.map(t => {
          const s = taskStatus(t), st = taskStyle(s), done = s === "Tamamlanan";
          return (
            <div key={t.id} style={{ background: "#fff", borderRadius: 10, border: `1px solid ${st.border}`, padding: "12px 16px", display: "flex", gap: 12, borderLeft: `4px solid ${st.border}` }}>
              <input type="checkbox" checked={done} onChange={() => setTasks(ts => ts.map(x => x.id === t.id ? { ...x, durum: x.durum === "Tamamlanan" ? "Bekleyen" : "Tamamlanan" } : x))} style={{ marginTop: 3, accentColor: C.success, cursor: "pointer" }} />
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginBottom: 3 }}>
                  <span style={{ fontSize: 13.5, fontWeight: 600, color: C.text, textDecoration: done ? "line-through" : "none", opacity: done ? 0.55 : 1 }}>{t.baslik}</span>
                  <Badge color={st.color} bg={st.bg}>{s}</Badge>
                  <Badge color={prioColor[t.oncelik]}>{t.oncelik}</Badge>
                </div>
                <div style={{ fontSize: 11.5, color: C.muted }}>{t.dosya} · {t.muvekkil} · {t.tur}</div>
                <div style={{ fontSize: 11.5, color: C.muted, marginTop: 2 }}>Son: <strong style={kritikStyle(t.sonTarih)}>{fmtDate(t.sonTarih)}</strong> · {t.sorumlu}</div>
                {t.aciklama && <div style={{ fontSize: 11.5, color: C.muted, marginTop: 3, fontStyle: "italic" }}>{t.aciklama}</div>}
              </div>
              <Btn variant="secondary" small onClick={() => { setSel(t); setForm({ ...t }); setModal(true); }}>Düzenle</Btn>
            </div>
          );
        })}
      </div>
      {modal && (
        <Modal title={sel ? "Görevi Düzenle" : "Yeni Görev"} onClose={() => setModal(false)}>
          <Inp label="Dosyadan Seç" value={form.dosyaId || ""} onChange={dosyaSec} opts={["", ...dosyalar.map(d => d.id)]} />
          <Inp label="Görev Başlığı" value={form.baslik} onChange={F("baslik")} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <Inp label="İlgili Dosya" value={form.dosya} onChange={F("dosya")} />
            <Inp label="Müvekkil" value={form.muvekkil} onChange={F("muvekkil")} />
            <Inp label="Görev Türü" value={form.tur} onChange={F("tur")} opts={TASK_TYPES} />
            <Inp label="Sorumlu" value={form.sorumlu} onChange={F("sorumlu")} opts={ATTORNEYS} />
            <Inp label="Son Tarih" value={form.sonTarih} onChange={F("sonTarih")} type="date" />
            <Inp label="Öncelik" value={form.oncelik} onChange={F("oncelik")} opts={["Düşük", "Orta", "Yüksek"]} />
          </div>
          <Inp label="Durum" value={form.durum} onChange={F("durum")} opts={["Bekleyen", "Devam Eden", "Tamamlanan"]} />
          <Inp label="Açıklama" value={form.aciklama} onChange={F("aciklama")} type="textarea" />
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            {sel && <Btn variant="danger" small onClick={() => { setTasks(ts => ts.filter(t => t.id !== sel.id)); setModal(false); }}>Sil</Btn>}
            <Btn variant="secondary" small onClick={() => setModal(false)}>İptal</Btn>
            <Btn small onClick={save}>Kaydet</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ─── DOSYA MODAL ─────────────────────────────────────────────────────────────
function DosyaModal({ form, setForm, sel, onSave, onDelete, onClose }) {
  const F = k => v => setForm(f => ({ ...f, [k]: v }));
  const alts = FILE_TYPES[form.tur] || [];
  const sablonlar = DURUM_SABLONLARI[form.tur] || [];
  const [showSablon, setShowSablon] = useState(false);

  // Group templates by asama
  const grouped = sablonlar.reduce((acc, s) => {
    if (!acc[s.asama]) acc[s.asama] = [];
    acc[s.asama].push(s);
    return acc;
  }, {});

  const secSablon = (sablon) => {
    setForm(f => ({ ...f, durum: sablon.durum }));
    setShowSablon(false);
  };

  const selectedSablon = sablonlar.find(s => s.durum === form.durum);
  const kat = selectedSablon ? KATEGORI_LABELS[selectedSablon.kategori] : null;

  return (
    <Modal title={sel ? "Dosyayı Düzenle" : "Yeni Dosya"} onClose={onClose} wide>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <Inp label="Dosya Adı" value={form.ad} onChange={F("ad")} />
        <Inp label="Kısa Ad" value={form.kisaAd} onChange={F("kisaAd")} />
        <Inp label="Müvekkil" value={form.muvekkil} onChange={F("muvekkil")} />
        <Inp label="Karşı Taraf" value={form.karsiTaraf} onChange={F("karsiTaraf")} />
        <Inp label="Dosya No" value={form.dosyaNo} onChange={F("dosyaNo")} />
        <Inp label="Sorumlu Avukat" value={form.sorumlu} onChange={F("sorumlu")} opts={ATTORNEYS} />
        <Inp label="Dosya Türü" value={form.tur} onChange={v => setForm(f => ({ ...f, tur: v, altKategori: FILE_TYPES[v][0], durum: "" }))} opts={Object.keys(FILE_TYPES)} />
        <Inp label="Alt Kategori" value={form.altKategori} onChange={F("altKategori")} opts={alts} />
        <Inp label="Son İşlem Tarihi" value={form.sonIslem} onChange={F("sonIslem")} type="date" />
        <Inp label="Kritik Tarih" value={form.kritikTarih} onChange={F("kritikTarih")} type="date" />
      </div>

      {/* Durum Alanı + Şablon Seçici */}
      <div style={{ marginBottom: 12 }}>
        <label style={{ fontSize: 11, color: C.muted, display: "block", marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>Güncel Durum</label>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <input value={form.durum} onChange={e => setForm(f => ({ ...f, durum: e.target.value }))}
            placeholder="Durum girin veya şablon seçin..."
            style={{ flex: 1, padding: "8px 10px", borderRadius: 7, border: `1px solid ${C.border}`, fontSize: 13, background: "#fafcfa", fontFamily: "inherit" }} />
          <button onClick={() => setShowSablon(s => !s)} style={{ padding: "8px 12px", borderRadius: 7, border: `1px solid ${C.accent}`, background: showSablon ? C.accentLight : "#fff", color: C.dark, fontSize: 12, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap", fontFamily: "inherit" }}>
            📋 Şablon
          </button>
        </div>

        {/* Kategori Badge */}
        {kat && (
          <div style={{ marginTop: 6, display: "flex", gap: 6, alignItems: "center" }}>
            <span style={{ fontSize: 11, padding: "2px 10px", borderRadius: 20, background: kat.bg, color: kat.color, fontWeight: 600 }}>{kat.label}</span>
            {selectedSablon?.asama && <span style={{ fontSize: 11, color: C.muted }}>Aşama: {selectedSablon.asama}</span>}
            {selectedSablon?.kritikSure && <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 20, background: "#fef2f2", color: C.danger, fontWeight: 600 }}>⏱ Kritik Süre</span>}
          </div>
        )}

        {/* Şablon Picker Panel */}
        {showSablon && sablonlar.length > 0 && (
          <div style={{ marginTop: 8, background: "#fff", border: `1px solid ${C.border}`, borderRadius: 10, maxHeight: 320, overflowY: "auto", boxShadow: "0 8px 24px rgba(0,0,0,0.1)" }}>
            {Object.entries(grouped).map(([asama, items]) => (
              <div key={asama}>
                <div style={{ padding: "8px 14px 4px", fontSize: 10, fontWeight: 700, color: C.muted, textTransform: "uppercase", letterSpacing: 0.8, background: "#f8faf8", borderBottom: `1px solid ${C.border}` }}>
                  {asama}
                </div>
                {items.map(s => {
                  const kl = KATEGORI_LABELS[s.kategori];
                  return (
                    <button key={s.durum} onClick={() => secSablon(s)} style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "9px 14px", background: form.durum === s.durum ? C.accentLight : "transparent", border: "none", cursor: "pointer", textAlign: "left", borderBottom: `1px solid #f5f5f5`, fontFamily: "inherit" }}>
                      <span style={{ width: 8, height: 8, borderRadius: "50%", background: s.renk, flexShrink: 0 }} />
                      <span style={{ flex: 1, fontSize: 12.5, color: C.text, fontWeight: form.durum === s.durum ? 600 : 400 }}>{s.durum}</span>
                      <span style={{ fontSize: 10, padding: "1px 7px", borderRadius: 10, background: kl.bg, color: kl.color, fontWeight: 600 }}>{kl.label}</span>
                      {s.kritikSure && <span style={{ fontSize: 10, color: C.danger }}>⏱</span>}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        )}
        {showSablon && sablonlar.length === 0 && (
          <div style={{ marginTop: 8, padding: "10px 14px", background: "#f8faf8", borderRadius: 8, fontSize: 12, color: C.muted }}>Bu dosya türü için şablon bulunamadı.</div>
        )}
      </div>

      <div style={{ marginBottom: 12 }}>
        <label style={{ fontSize: 11, color: C.muted, display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>Etiketler</label>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {ETIKETLER.map(e => (
            <button key={e} onClick={() => setForm(f => ({ ...f, etiketler: f.etiketler.includes(e) ? f.etiketler.filter(x => x !== e) : [...f.etiketler, e] }))}
              style={{ padding: "4px 10px", borderRadius: 12, border: `1px solid ${form.etiketler.includes(e) ? C.info : C.border}`, background: form.etiketler.includes(e) ? "#eff6ff" : "#fff", color: form.etiketler.includes(e) ? C.info : C.muted, fontSize: 11.5, cursor: "pointer", fontFamily: "inherit" }}>{e}</button>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
        {sel && <Btn variant="danger" small onClick={onDelete}>Sil</Btn>}
        <Btn variant="secondary" small onClick={onClose}>İptal</Btn>
        <Btn small onClick={onSave}>Kaydet</Btn>
      </div>
    </Modal>
  );
}

// ─── KANUNİ SÜRELER TAB ──────────────────────────────────────────────────────
function KanunSurelerTab({ d, setDosyalar, setDetay }) {
  const blank = { tur: SURE_TURLERI[0], baslangic: todayStr, gun: 15, bitis: addDays(todayStr, 15) };
  const [form, setForm] = useState(blank);
  const [showForm, setShowForm] = useState(false);
  const F = k => v => {
    setForm(f => {
      const updated = { ...f, [k]: v };
      if (k === "baslangic" || k === "gun") updated.bitis = addDays(updated.baslangic, +updated.gun || 0);
      return updated;
    });
  };

  const sureler = d.kanunSureleri || [];

  const addSure = () => {
    const newS = { ...form, id: Date.now(), gun: +form.gun };
    const updated = { ...d, kanunSureleri: [...sureler, newS] };
    setDosyalar(ds => ds.map(x => x.id === d.id ? updated : x));
    setDetay(updated);
    setForm(blank);
    setShowForm(false);
  };

  const delSure = (sid) => {
    const updated = { ...d, kanunSureleri: sureler.filter(s => s.id !== sid) };
    setDosyalar(ds => ds.map(x => x.id === d.id ? updated : x));
    setDetay(updated);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: C.dark }}>Kanuni Süreler</div>
        <Btn small variant="accent" onClick={() => setShowForm(s => !s)}>{showForm ? "İptal" : "+ Süre Ekle"}</Btn>
      </div>

      {showForm && (
        <div style={{ background: "#f8faf8", borderRadius: 10, padding: 16, border: `1px solid ${C.border}`, marginBottom: 14 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 80px 1fr", gap: 10, alignItems: "end" }}>
            <div>
              <label style={{ fontSize: 11, color: C.muted, display: "block", marginBottom: 3, textTransform: "uppercase", letterSpacing: 0.5 }}>Süre Türü</label>
              <select value={form.tur} onChange={e => F("tur")(e.target.value)} style={{ width: "100%", padding: "7px 8px", borderRadius: 7, border: `1px solid ${C.border}`, fontSize: 12.5, fontFamily: "inherit" }}>
                {SURE_TURLERI.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 11, color: C.muted, display: "block", marginBottom: 3, textTransform: "uppercase", letterSpacing: 0.5 }}>Başlangıç</label>
              <input type="date" value={form.baslangic} onChange={e => F("baslangic")(e.target.value)} style={{ width: "100%", padding: "7px 8px", borderRadius: 7, border: `1px solid ${C.border}`, fontSize: 12.5, fontFamily: "inherit", boxSizing: "border-box" }} />
            </div>
            <div>
              <label style={{ fontSize: 11, color: C.muted, display: "block", marginBottom: 3, textTransform: "uppercase", letterSpacing: 0.5 }}>Gün</label>
              <input type="number" value={form.gun} onChange={e => F("gun")(e.target.value)} min="1" style={{ width: "100%", padding: "7px 8px", borderRadius: 7, border: `1px solid ${C.border}`, fontSize: 12.5, fontFamily: "inherit", boxSizing: "border-box" }} />
            </div>
            <div>
              <label style={{ fontSize: 11, color: C.muted, display: "block", marginBottom: 3, textTransform: "uppercase", letterSpacing: 0.5 }}>Bitiş (otomatik)</label>
              <input readOnly value={fmtDate(form.bitis)} style={{ width: "100%", padding: "7px 8px", borderRadius: 7, border: `1px solid ${C.border}`, fontSize: 12.5, background: "#f0f4f0", fontFamily: "inherit", boxSizing: "border-box" }} />
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 10 }}>
            <Btn small variant="secondary" onClick={() => setShowForm(false)}>İptal</Btn>
            <Btn small onClick={addSure}>Kaydet</Btn>
          </div>
        </div>
      )}

      {sureler.length === 0 && !showForm && (
        <div style={{ padding: "28px 0", textAlign: "center", color: C.muted, fontSize: 13 }}>Kanuni süre kaydı yok.</div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {sureler.map(s => {
          const ds = sureDurumu(s.bitis);
          const kalan = getDaysLeft(s.bitis);
          return (
            <div key={s.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderRadius: 10, background: ds.bg, border: `1px solid ${ds.border}`, borderLeft: `4px solid ${ds.color}` }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                  <span style={{ fontSize: 13.5, fontWeight: 700, color: C.dark }}>{s.tur}</span>
                  <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 10, background: "#fff", color: ds.color, fontWeight: 700, border: `1px solid ${ds.border}` }}>{ds.label}</span>
                </div>
                <div style={{ fontSize: 12, color: C.muted, marginTop: 4, display: "flex", gap: 14, flexWrap: "wrap" }}>
                  <span>Başlangıç: <strong>{fmtDate(s.baslangic)}</strong></span>
                  <span>Süre: <strong>{s.gun} gün</strong></span>
                  <span>Bitiş: <strong style={{ color: ds.color }}>{fmtDate(s.bitis)}</strong></span>
                  <span style={{ color: ds.color, fontWeight: 600 }}>
                    {kalan < 0 ? `${Math.abs(kalan)} gün geçti` : kalan === 0 ? "Bugün bitiyor!" : `${kalan} gün kaldı`}
                  </span>
                </div>
              </div>
              <button onClick={() => delSure(s.id)} style={{ background: "none", border: "none", color: C.muted, cursor: "pointer", fontSize: 18, lineHeight: 1, padding: "0 4px" }} title="Sil">×</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── DOSYALAR ─────────────────────────────────────────────────────────────────
function Dosyalar({ dosyalar, setDosyalar, tasks, events, masraflar, dosyaAlt, setDosyaAlt }) {
  const [search, setSearch] = useState("");
  const [filterAtty, setFilterAtty] = useState("Tümü");
  const [filterEtiket, setFilterEtiket] = useState("Tümü");
  const [detay, setDetay] = useState(null);
  const [detayTab, setDetayTab] = useState("genel");
  const [modal, setModal] = useState(false);
  const [sel, setSel] = useState(null);
  const [timelineNote, setTimelineNote] = useState("");
  const blankForm = { ad: "", kisaAd: "", muvekkil: "", karsiTaraf: "", dosyaNo: "", sorumlu: ATTORNEYS[0], calisanlar: [], tur: dosyaAlt ? Object.keys(FILE_TYPES).find(k => FILE_TYPES[k].includes(dosyaAlt)) || "HUKUK" : "HUKUK", altKategori: dosyaAlt || "Asliye Hukuk", durum: "", sonIslem: todayStr, kritikTarih: "", etiketler: [], timeline: [] };
  const [form, setForm] = useState(blankForm);

  const currentTur = dosyaAlt ? Object.keys(FILE_TYPES).find(k => FILE_TYPES[k].includes(dosyaAlt)) : null;
  const shown = dosyalar.filter(d => {
    if (dosyaAlt && d.altKategori !== dosyaAlt) return false;
    if (!dosyaAlt && currentTur && d.tur !== currentTur) return false;
    if (search && !d.ad.toLowerCase().includes(search.toLowerCase()) && !d.muvekkil.toLowerCase().includes(search.toLowerCase()) && !d.dosyaNo.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterAtty !== "Tümü" && d.sorumlu !== filterAtty) return false;
    if (filterEtiket !== "Tümü" && !d.etiketler.includes(filterEtiket)) return false;
    return true;
  });

  const save = () => {
    if (!form.ad) return;
    if (sel) {
      const eskiDurum = sel.durum;
      const yeniDurum = form.durum;
      let updatedForm = { ...form, id: sel.id, sonIslem: todayStr };
      // Durum değiştiyse otomatik timeline kaydı ekle
      if (eskiDurum !== yeniDurum && yeniDurum) {
        const sablon = (DURUM_SABLONLARI[form.tur] || []).find(s => s.durum === yeniDurum);
        const kategoriLabel = sablon ? KATEGORI_LABELS[sablon.kategori]?.label : "";
        const timelineEntry = {
          tarih: todayStr,
          not: `Durum güncellendi: "${yeniDurum}"${kategoriLabel ? ` [${kategoriLabel}]` : ""}`,
          ekleyen: "Av. Reha ATA",
          otomatik: true,
        };
        updatedForm = { ...updatedForm, timeline: [...(sel.timeline || []), timelineEntry] };
      }
      setDosyalar(ds => ds.map(d => d.id === sel.id ? updatedForm : d));
      if (detay && detay.id === sel.id) setDetay(updatedForm);
    } else {
      setDosyalar(ds => [...ds, { ...form, id: Date.now() }]);
    }
    setModal(false);
  };
  const addTimeline = () => {
    if (!timelineNote.trim() || !detay) return;
    const entry = { tarih: todayStr, not: timelineNote, ekleyen: "Av. Reha ATA" };
    setDosyalar(ds => ds.map(x => x.id === detay.id ? { ...x, timeline: [...(x.timeline || []), entry] } : x));
    setDetay(prev => ({ ...prev, timeline: [...(prev.timeline || []), entry] }));
    setTimelineNote("");
  };

  if (detay) {
    const d = dosyalar.find(x => x.id === detay.id) || detay;
    const dosyaTasks = tasks.filter(t => t.dosyaId === d.id);
    const dosyaEvents = events.filter(e => e.dosyaId === d.id);
    const dosyaMasraf = masraflar.filter(m => m.dosyaId === d.id);
    const tahsilColor = { "Tahsil edildi": C.success, "Tahsil edilmedi": C.danger, "Kısmi": C.warn };
    const detayTabs = [["genel", "Genel Bilgiler"], ["sureler", "⏱ Kanuni Süreler"], ["timeline", "Timeline"], ["takvim", "Takvim"], ["gorevler", "Görevler"], ["masraflar", "Masraflar"]];

    return (
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
          <Btn variant="secondary" small onClick={() => setDetay(null)}>← Geri</Btn>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", color: C.dark, fontSize: 22, fontWeight: 700 }}>{d.ad}</h2>
          <Badge color={C.accent} bg={C.accentLight}>{d.tur}</Badge>
          <Badge>{d.altKategori}</Badge>
          {d.etiketler.map(e => <Badge key={e} color={C.info} bg="#eff6ff">{e}</Badge>)}
        </div>
        <div style={{ display: "flex", gap: 0, borderBottom: `2px solid ${C.border}`, marginBottom: 20, flexWrap: "wrap" }}>
          {detayTabs.map(([k, l]) => (
            <button key={k} onClick={() => setDetayTab(k)} style={{ padding: "8px 16px", background: "none", border: "none", borderBottom: detayTab === k ? `2px solid ${C.dark}` : "2px solid transparent", color: detayTab === k ? C.dark : C.muted, fontSize: 12.5, fontWeight: detayTab === k ? 700 : 400, cursor: "pointer", marginBottom: -2 }}>{l}</button>
          ))}
          <div style={{ flex: 1 }} />
          <Btn variant="secondary" small onClick={() => { setSel(d); setForm({ ...d }); setModal(true); }}>Düzenle</Btn>
        </div>

        {detayTab === "genel" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {[["Dosya Adı", d.ad], ["Müvekkil", d.muvekkil], ["Karşı Taraf", d.karsiTaraf], ["Dosya No", d.dosyaNo], ["Sorumlu Avukat", d.sorumlu], ["Alt Kategori", d.altKategori], ["Son İşlem", fmtDate(d.sonIslem)], ["Kritik Tarih", fmtDate(d.kritikTarih)]].map(([l, v]) => (
              <div key={l} style={{ background: "#fff", borderRadius: 9, padding: "12px 16px", border: `1px solid ${C.border}` }}>
                <div style={{ fontSize: 10.5, color: C.muted, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>{l}</div>
                <div style={{ fontSize: 13.5, color: C.dark, fontWeight: 500 }}>{v || "—"}</div>
              </div>
            ))}
            <div style={{ background: "#fff", borderRadius: 9, padding: "12px 16px", border: `1px solid ${C.border}`, gridColumn: "1/-1" }}>
              <div style={{ fontSize: 10.5, color: C.muted, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>Güncel Durum</div>
              <div style={{ fontSize: 13.5, color: C.dark }}>{d.durum || "—"}</div>
            </div>
            {d.tur === "İCRA" && (
              <div style={{ background: icraHareketsiz(d) ? "#faf5ff" : "#fff", borderRadius: 9, padding: "12px 16px", border: `1px solid ${icraHareketsiz(d) ? "#c4b5fd" : C.border}`, gridColumn: "1/-1", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
                <div>
                  <div style={{ fontSize: 10.5, color: C.muted, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>İcra Durumu</div>
                  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <label style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", fontSize: 13 }}>
                      <input type="checkbox" checked={!!d.tahsilEdildi} onChange={e => {
                        const updated = { ...d, tahsilEdildi: e.target.checked };
                        setDosyalar(ds => ds.map(x => x.id === d.id ? updated : x));
                        setDetay(updated);
                      }} style={{ width: 15, height: 15, accentColor: C.green }} />
                      Tahsil Edildi
                    </label>
                    {icraHareketsiz(d) && <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 10, background: "#f5f3ff", color: "#7c3aed", fontWeight: 700 }}>⚠ 30+ Gün Hareketsiz</span>}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {detayTab === "sureler" && (
          <KanunSurelerTab d={d} setDosyalar={setDosyalar} setDetay={setDetay} />
        )}

        {detayTab === "timeline" && (
          <div>
            <div style={{ background: "#fff", borderRadius: 10, border: `1px solid ${C.border}`, padding: 18, marginBottom: 16 }}>
              <textarea value={timelineNote} onChange={e => setTimelineNote(e.target.value)} rows={2} placeholder="Yeni durum notu..." style={{ width: "100%", padding: "8px 10px", borderRadius: 7, border: `1px solid ${C.border}`, fontSize: 13, fontFamily: "inherit", boxSizing: "border-box", marginBottom: 8, resize: "vertical" }} />
              <Btn small onClick={addTimeline}>Not Ekle</Btn>
            </div>
            {(d.timeline || []).slice().reverse().map((t, i) => (
              <div key={i} style={{ display: "flex", gap: 12, marginBottom: 10 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: t.otomatik ? C.accent : C.green, marginTop: 4, flexShrink: 0 }} />
                  {i < (d.timeline.length - 1) && <div style={{ width: 2, flex: 1, background: C.border, marginTop: 4 }} />}
                </div>
                <div style={{ flex: 1, background: t.otomatik ? C.accentLight : "#fff", borderRadius: 9, padding: "10px 14px", border: `1px solid ${t.otomatik ? C.accent : C.border}` }}>
                  <div style={{ fontSize: 11, color: C.muted, marginBottom: 3, display: "flex", gap: 8, alignItems: "center" }}>
                    {fmtDate(t.tarih)} · {t.ekleyen}
                    {t.otomatik && <span style={{ fontSize: 9, padding: "1px 6px", borderRadius: 8, background: C.accent, color: C.dark, fontWeight: 700 }}>OTOMATİK</span>}
                  </div>
                  <div style={{ fontSize: 13, color: C.text }}>{t.not}</div>
                </div>
              </div>
            ))}
            {!(d.timeline || []).length && <div style={{ color: C.muted, fontSize: 13 }}>Henüz kayıt yok.</div>}
          </div>
        )}

        {detayTab === "takvim" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {dosyaEvents.length === 0 ? <div style={{ color: C.muted, fontSize: 13 }}>Bu dosyaya bağlı etkinlik yok.</div>
              : dosyaEvents.map(ev => {
                const cl = getEventColor(ev.type, ev.done);
                return <div key={ev.id} style={{ background: "#fff", borderRadius: 9, border: `1px solid ${C.border}`, padding: "10px 16px", borderLeft: `4px solid ${cl.color}` }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{ev.type} — {fmtDate(ev.tarih)} {ev.saat}</div>
                  <div style={{ fontSize: 11.5, color: C.muted }}>{ev.mahkeme} · {ev.sorumlu}</div>
                </div>;
              })}
          </div>
        )}

        {detayTab === "gorevler" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {dosyaTasks.length === 0 ? <div style={{ color: C.muted, fontSize: 13 }}>Bu dosyaya bağlı görev yok.</div>
              : dosyaTasks.map(t => {
                const s = taskStatus(t), st = taskStyle(s);
                return <div key={t.id} style={{ background: "#fff", borderRadius: 9, border: `1px solid ${st.border}`, padding: "10px 16px", borderLeft: `4px solid ${st.border}` }}>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}><span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{t.baslik}</span><Badge color={st.color} bg={st.bg}>{s}</Badge></div>
                  <div style={{ fontSize: 11.5, color: C.muted }}>{t.tur} · Son: {fmtDate(t.sonTarih)} · {t.sorumlu}</div>
                </div>;
              })}
          </div>
        )}

        {detayTab === "masraflar" && (
          <div>
            <div style={{ textAlign: "right", marginBottom: 10 }}><span style={{ fontSize: 13, fontWeight: 700, color: C.dark }}>Toplam: ₺{dosyaMasraf.reduce((a, m) => a + m.tutar, 0).toLocaleString()}</span></div>
            {dosyaMasraf.length === 0 ? <div style={{ color: C.muted, fontSize: 13 }}>Masraf kaydı yok.</div>
              : dosyaMasraf.map(m => (
                <div key={m.id} style={{ background: "#fff", borderRadius: 9, border: `1px solid ${C.border}`, padding: "10px 16px", marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{m.tur}</div>
                    <div style={{ fontSize: 11.5, color: C.muted }}>{fmtDate(m.tarih)} · {m.odeyen}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: C.dark }}>₺{m.tutar.toLocaleString()}</div>
                    <Badge color={tahsilColor[m.tahsil]}>{m.tahsil}</Badge>
                  </div>
                </div>
              ))}
          </div>
        )}

        {modal && <DosyaModal form={form} setForm={setForm} sel={sel} onSave={save} onDelete={() => { setDosyalar(ds => ds.filter(d => d.id !== sel.id)); setModal(false); setDetay(null); }} onClose={() => setModal(false)} />}
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, flexWrap: "wrap", gap: 8 }}>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", color: C.dark, fontSize: 24, fontWeight: 700 }}>{dosyaAlt || "Tüm Dosyalar"}</h2>
        <Btn variant="accent" small onClick={() => { setSel(null); setForm({ ...blankForm, tur: currentTur || "HUKUK", altKategori: dosyaAlt || "Asliye Hukuk" }); setModal(true); }}>+ Yeni Dosya</Btn>
      </div>

      {currentTur && (
        <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 14 }}>
          {FILE_TYPES[currentTur].map(alt => (
            <button key={alt} onClick={() => setDosyaAlt(alt)} style={{ padding: "5px 12px", borderRadius: 6, border: `1px solid ${C.border}`, background: dosyaAlt === alt ? C.dark : "#fff", color: dosyaAlt === alt ? C.accent : C.text, fontSize: 11.5, cursor: "pointer", fontFamily: "inherit" }}>{alt}</button>
          ))}
        </div>
      )}

      <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Dosya adı, müvekkil veya dosya no..." style={{ padding: "7px 12px", borderRadius: 7, border: `1px solid ${C.border}`, fontSize: 12.5, flex: 1, minWidth: 180, fontFamily: "inherit" }} />
        <select value={filterAtty} onChange={e => setFilterAtty(e.target.value)} style={{ padding: "7px 10px", borderRadius: 7, border: `1px solid ${C.border}`, fontSize: 12, fontFamily: "inherit" }}>
          <option>Tümü</option>{ATTORNEYS.map(a => <option key={a}>{a}</option>)}
        </select>
        <select value={filterEtiket} onChange={e => setFilterEtiket(e.target.value)} style={{ padding: "7px 10px", borderRadius: 7, border: `1px solid ${C.border}`, fontSize: 12, fontFamily: "inherit" }}>
          <option>Tümü</option>{ETIKETLER.map(e => <option key={e}>{e}</option>)}
        </select>
      </div>

      <div style={{ background: "#fff", borderRadius: 12, border: `1px solid ${C.border}`, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1.1fr 1fr 1.3fr 1fr 1fr", background: "#f8faf8", borderBottom: `1px solid ${C.border}`, padding: "9px 14px", gap: 8 }}>
          {["Dosya / Müvekkil", "Dosya No", "Sorumlu", "Güncel Durum", "Kritik Tarih", "Etiketler"].map(h => (
            <div key={h} style={{ fontSize: 10.5, fontWeight: 700, color: C.muted, textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</div>
          ))}
        </div>
        {shown.length === 0 && <div style={{ padding: 24, color: C.muted, fontSize: 13, textAlign: "center" }}>Dosya bulunamadı.</div>}
        {shown.map((d, i) => {
          const sablon = (DURUM_SABLONLARI[d.tur] || []).find(s => s.durum === d.durum);
          const kat = sablon ? KATEGORI_LABELS[sablon.kategori] : null;
          return (
          <div key={d.id} onClick={() => { setDetay(d); setDetayTab("genel"); }} style={{ display: "grid", gridTemplateColumns: "2fr 1.1fr 1fr 1.5fr 1fr 1fr", gap: 8, padding: "11px 14px", borderBottom: i < shown.length - 1 ? `1px solid ${C.border}` : "none", cursor: "pointer" }}
            onMouseEnter={e => e.currentTarget.style.background = "#f8faf8"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.dark, display: "flex", alignItems: "center", gap: 5 }}>
                {d.ad}
                {dosyaUyari(d) === "gecmis"   && <span title="Süresi geçmiş kanuni süre veya hareketsiz icra" style={{ width: 8, height: 8, borderRadius: "50%", background: C.danger, display: "inline-block", flexShrink: 0 }} />}
                {dosyaUyari(d) === "yaklasan" && <span title="Yaklaşan kanuni süre" style={{ width: 8, height: 8, borderRadius: "50%", background: C.warn, display: "inline-block", flexShrink: 0 }} />}
              </div>
              <div style={{ fontSize: 11, color: C.muted }}>{d.muvekkil} — {d.karsiTaraf}</div>
            </div>
            <div style={{ fontSize: 12, color: C.text, alignSelf: "center" }}>{d.dosyaNo}</div>
            <div style={{ fontSize: 12, color: C.text, alignSelf: "center" }}>{d.sorumlu.replace("Av. ", "")}</div>
            <div style={{ alignSelf: "center" }}>
              <div style={{ fontSize: 11.5, color: C.text, marginBottom: kat ? 3 : 0 }}>{d.durum || "—"}</div>
              {kat && <span style={{ fontSize: 10, padding: "1px 7px", borderRadius: 10, background: kat.bg, color: kat.color, fontWeight: 600 }}>{kat.label}</span>}
              {sablon?.kritikSure && <span style={{ fontSize: 10, color: C.danger, marginLeft: 4 }}>⏱</span>}
            </div>
            <div style={{ alignSelf: "center", fontSize: 12, ...kritikStyle(d.kritikTarih) }}>{fmtDate(d.kritikTarih)}</div>
            <div style={{ display: "flex", gap: 3, flexWrap: "wrap", alignSelf: "center" }}>
              {d.etiketler.map(e => <Badge key={e} color={C.info} bg="#eff6ff">{e}</Badge>)}
            </div>
          </div>
          );
        })}
      </div>

      {modal && <DosyaModal form={form} setForm={setForm} sel={sel} onSave={save} onDelete={() => { setDosyalar(ds => ds.filter(d => d.id !== sel.id)); setModal(false); }} onClose={() => setModal(false)} />}
    </div>
  );
}

// ─── MASRAFLAR ────────────────────────────────────────────────────────────────
function Masraflar({ masraflar, setMasraflar, dosyalar }) {
  const [modal, setModal] = useState(false);
  const [sel, setSel] = useState(null);
  const blank = { dosyaId: "", dosya: "", tarih: todayStr, tur: MASRAF_TURLERI[0], tutar: "", para: "TL", odeyen: "Büro", tahsil: "Tahsil edilmedi", aciklama: "" };
  const [form, setForm] = useState(blank);
  const F = k => v => setForm(f => ({ ...f, [k]: v }));
  const [filterDosya, setFilterDosya] = useState("Tümü");
  const [filterTahsil, setFilterTahsil] = useState("Tümü");
  const dosyaSec = id => { const d = dosyalar.find(x => x.id === +id); if (d) setForm(f => ({ ...f, dosyaId: d.id, dosya: d.ad })); };
  const save = () => {
    if (!form.dosya || !form.tutar) return;
    const m = { ...form, tutar: +form.tutar };
    if (sel) setMasraflar(ms => ms.map(x => x.id === sel.id ? { ...m, id: sel.id } : x));
    else setMasraflar(ms => [...ms, { ...m, id: Date.now() }]);
    setModal(false);
  };
  const shown = masraflar.filter(m => {
    if (filterDosya !== "Tümü" && m.dosya !== filterDosya) return false;
    if (filterTahsil !== "Tümü" && m.tahsil !== filterTahsil) return false;
    return true;
  });
  const toplam = shown.reduce((a, m) => a + m.tutar, 0);
  const tahsilEdildi = shown.filter(m => m.tahsil === "Tahsil edildi").reduce((a, m) => a + m.tutar, 0);
  const bekleyen = shown.filter(m => m.tahsil !== "Tahsil edildi").reduce((a, m) => a + m.tutar, 0);
  const tahsilColor = { "Tahsil edildi": C.success, "Tahsil edilmedi": C.danger, "Kısmi": C.warn };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 8 }}>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", color: C.dark, fontSize: 24, fontWeight: 700 }}>Masraflar</h2>
        <Btn variant="accent" small onClick={() => { setSel(null); setForm(blank); setModal(true); }}>+ Masraf Ekle</Btn>
      </div>
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        {[["Toplam", `₺${toplam.toLocaleString()}`, C.dark], ["Tahsil Edildi", `₺${tahsilEdildi.toLocaleString()}`, C.success], ["Bekliyor", `₺${bekleyen.toLocaleString()}`, C.danger]].map(([l, v, color]) => (
          <div key={l} style={{ background: "#fff", borderRadius: 10, padding: "14px 18px", border: `1px solid ${C.border}`, flex: 1, minWidth: 120 }}>
            <div style={{ fontSize: 24, fontWeight: 700, color, fontFamily: "'Cormorant Garamond', serif" }}>{v}</div>
            <div style={{ fontSize: 12, color: C.muted, marginTop: 3 }}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
        <select value={filterDosya} onChange={e => setFilterDosya(e.target.value)} style={{ padding: "7px 10px", borderRadius: 7, border: `1px solid ${C.border}`, fontSize: 12, fontFamily: "inherit" }}>
          <option>Tümü</option>{dosyalar.map(d => <option key={d.id}>{d.ad}</option>)}
        </select>
        <select value={filterTahsil} onChange={e => setFilterTahsil(e.target.value)} style={{ padding: "7px 10px", borderRadius: 7, border: `1px solid ${C.border}`, fontSize: 12, fontFamily: "inherit" }}>
          {["Tümü", "Tahsil edildi", "Tahsil edilmedi", "Kısmi"].map(o => <option key={o}>{o}</option>)}
        </select>
      </div>
      <div style={{ background: "#fff", borderRadius: 12, border: `1px solid ${C.border}`, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr 1fr 90px", background: "#f8faf8", borderBottom: `1px solid ${C.border}`, padding: "9px 14px", gap: 8 }}>
          {["Dosya", "Tarih", "Tür", "Tutar", "Ödeyen", "Tahsil", ""].map(h => <div key={h} style={{ fontSize: 10.5, fontWeight: 700, color: C.muted, textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</div>)}
        </div>
        {shown.length === 0 && <div style={{ padding: 24, color: C.muted, fontSize: 13, textAlign: "center" }}>Masraf bulunamadı.</div>}
        {shown.map((m, i) => (
          <div key={m.id} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr 1fr 90px", gap: 8, padding: "10px 14px", borderBottom: i < shown.length - 1 ? `1px solid ${C.border}` : "none", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: C.dark }}>{m.dosya}</div>
              {m.aciklama && <div style={{ fontSize: 11, color: C.muted }}>{m.aciklama}</div>}
            </div>
            <div style={{ fontSize: 12, color: C.text }}>{fmtDate(m.tarih)}</div>
            <div style={{ fontSize: 12, color: C.text }}>{m.tur}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.dark }}>{m.para} {m.tutar.toLocaleString()}</div>
            <div style={{ fontSize: 12, color: C.text }}>{m.odeyen}</div>
            <Badge color={tahsilColor[m.tahsil]}>{m.tahsil}</Badge>
            <Btn variant="secondary" small onClick={() => { setSel(m); setForm({ ...m }); setModal(true); }}>Düzenle</Btn>
          </div>
        ))}
      </div>
      {modal && (
        <Modal title={sel ? "Masrafı Düzenle" : "Yeni Masraf"} onClose={() => setModal(false)}>
          <Inp label="Dosyadan Seç" value={form.dosyaId || ""} onChange={dosyaSec} opts={["", ...dosyalar.map(d => d.id)]} />
          <Inp label="Dosya Adı" value={form.dosya} onChange={F("dosya")} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <Inp label="Tarih" value={form.tarih} onChange={F("tarih")} type="date" />
            <Inp label="Masraf Türü" value={form.tur} onChange={F("tur")} opts={MASRAF_TURLERI} />
            <Inp label="Tutar" value={form.tutar} onChange={F("tutar")} type="number" />
            <Inp label="Para Birimi" value={form.para} onChange={F("para")} opts={["TL", "EUR", "USD"]} />
            <Inp label="Ödeyen" value={form.odeyen} onChange={F("odeyen")} opts={["Büro", "Müvekkil"]} />
            <Inp label="Tahsil Durumu" value={form.tahsil} onChange={F("tahsil")} opts={["Tahsil edildi", "Tahsil edilmedi", "Kısmi"]} />
          </div>
          <Inp label="Açıklama" value={form.aciklama} onChange={F("aciklama")} type="textarea" />
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            {sel && <Btn variant="danger" small onClick={() => { setMasraflar(ms => ms.filter(m => m.id !== sel.id)); setModal(false); }}>Sil</Btn>}
            <Btn variant="secondary" small onClick={() => setModal(false)}>İptal</Btn>
            <Btn small onClick={save}>Kaydet</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────
// ─── VEKALETNAMELERs ─────────────────────────────────────────────────────────
const initVekaletnameler = [
  { id: 1, siraNo: 1, vekaletVeren: "Ahmet Aydın", noter: "İstanbul 12. Noteri", yevmiyeNo: "2024/4521", tarih: "2024-03-15", dosyaAdi: "aydin_vekaletname.pdf", pdfUrl: null },
  { id: 2, siraNo: 2, vekaletVeren: "Fatma Yılmaz", noter: "Kadıköy 3. Noteri", yevmiyeNo: "2024/1102", tarih: "2024-06-20", dosyaAdi: "yilmaz_vekaletname.pdf", pdfUrl: null },
  { id: 3, siraNo: 3, vekaletVeren: "ABC Ltd. Şti. / Serhat Koç", noter: "Şişli 5. Noteri", yevmiyeNo: "2025/0088", tarih: "2025-01-10", dosyaAdi: "koc_sirket_vekaletname.pdf", pdfUrl: null },
];

function Vekaletnameler() {
  const [vekaletnameler, setVekaletnameler] = useState(initVekaletnameler);
  const [search, setSearch] = useState("");
  const [filterNoter, setFilterNoter] = useState("Tümü");
  const [filterYil, setFilterYil] = useState("Tümü");
  const [modal, setModal] = useState(false);
  const [preview, setPreview] = useState(null); // { vek, objectUrl }
  const [sel, setSel] = useState(null);
  const [form, setForm] = useState({ vekaletVeren: "", noter: "", yevmiyeNo: "", tarih: todayStr, dosyaAdi: "", pdfUrl: null, pdfFile: null });
  const F = k => v => setForm(f => ({ ...f, [k]: v }));

  const noterler = [...new Set(vekaletnameler.map(v => v.noter))];
  const yillar = [...new Set(vekaletnameler.map(v => v.tarih?.split("-")[0]).filter(Boolean))].sort((a, b) => b - a);

  const shown = vekaletnameler.filter(v => {
    const q = search.toLowerCase();
    if (q && !v.vekaletVeren.toLowerCase().includes(q) && !v.noter.toLowerCase().includes(q) && !v.yevmiyeNo.toLowerCase().includes(q) && !v.dosyaAdi.toLowerCase().includes(q)) return false;
    if (filterNoter !== "Tümü" && v.noter !== filterNoter) return false;
    if (filterYil !== "Tümü" && v.tarih?.split("-")[0] !== filterYil) return false;
    return true;
  });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setForm(f => ({ ...f, dosyaAdi: file.name, pdfUrl: url, pdfFile: file }));
  };

  const save = () => {
    if (!form.vekaletVeren || !form.noter || !form.yevmiyeNo) return;
    if (sel) {
      setVekaletnameler(vs => vs.map(v => v.id === sel.id ? { ...form, id: sel.id, siraNo: sel.siraNo } : v));
    } else {
      const maxSira = vekaletnameler.length > 0 ? Math.max(...vekaletnameler.map(v => v.siraNo)) : 0;
      setVekaletnameler(vs => [...vs, { ...form, id: Date.now(), siraNo: maxSira + 1 }]);
    }
    setModal(false);
  };

  const del = () => {
    setVekaletnameler(vs => vs.filter(v => v.id !== sel.id));
    setModal(false);
  };

  const openPreview = (vek) => {
    if (vek.pdfUrl) setPreview(vek);
    else setPreview({ ...vek, noFile: true });
  };

  const downloadPdf = (vek) => {
    if (!vek.pdfUrl) return;
    const a = document.createElement("a");
    a.href = vek.pdfUrl;
    a.download = vek.dosyaAdi || "vekaletname.pdf";
    a.click();
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18, flexWrap: "wrap", gap: 8 }}>
        <div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", color: C.dark, fontSize: 24, fontWeight: 700, marginBottom: 2 }}>Vekaletnameler</h2>
          <div style={{ fontSize: 12, color: C.muted }}>{vekaletnameler.length} kayıt</div>
        </div>
        <Btn variant="accent" small onClick={() => { setSel(null); setForm({ vekaletVeren: "", noter: "", yevmiyeNo: "", tarih: todayStr, dosyaAdi: "", pdfUrl: null, pdfFile: null }); setModal(true); }}>+ Yeni Ekle</Btn>
      </div>

      {/* Arama & Filtreler */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Vekalet veren, noter, yevmiye no, dosya adı..." style={{ padding: "7px 12px", borderRadius: 7, border: `1px solid ${C.border}`, fontSize: 12.5, flex: 1, minWidth: 220, fontFamily: "inherit" }} />
        <select value={filterNoter} onChange={e => setFilterNoter(e.target.value)} style={{ padding: "7px 10px", borderRadius: 7, border: `1px solid ${C.border}`, fontSize: 12, fontFamily: "inherit" }}>
          <option>Tümü</option>{noterler.map(n => <option key={n}>{n}</option>)}
        </select>
        <select value={filterYil} onChange={e => setFilterYil(e.target.value)} style={{ padding: "7px 10px", borderRadius: 7, border: `1px solid ${C.border}`, fontSize: 12, fontFamily: "inherit" }}>
          <option>Tümü</option>{yillar.map(y => <option key={y}>{y}</option>)}
        </select>
      </div>

      {/* Tablo */}
      <div style={{ background: "#fff", borderRadius: 12, border: `1px solid ${C.border}`, overflow: "hidden" }}>
        {/* Başlık */}
        <div style={{ display: "grid", gridTemplateColumns: "60px 2fr 1.5fr 1.2fr 1fr 1.5fr 100px", background: "#f8faf8", borderBottom: `1px solid ${C.border}`, padding: "9px 16px", gap: 10 }}>
          {["Sıra", "Vekalet Veren", "Noter", "Yevmiye No", "Tarih", "Dosya", ""].map(h => (
            <div key={h} style={{ fontSize: 10.5, fontWeight: 700, color: C.muted, textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</div>
          ))}
        </div>

        {shown.length === 0 && (
          <div style={{ padding: 32, textAlign: "center", color: C.muted, fontSize: 13 }}>Kayıt bulunamadı.</div>
        )}

        {shown.map((vek, i) => (
          <div key={vek.id}
            onClick={() => openPreview(vek)}
            style={{ display: "grid", gridTemplateColumns: "60px 2fr 1.5fr 1.2fr 1fr 1.5fr 100px", gap: 10, padding: "12px 16px", borderBottom: i < shown.length - 1 ? `1px solid ${C.border}` : "none", cursor: "pointer", transition: "background 0.12s" }}
            onMouseEnter={e => e.currentTarget.style.background = "#f8faf8"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
            {/* Sıra No */}
            <div style={{ alignSelf: "center" }}>
              <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 28, height: 28, borderRadius: "50%", background: C.accentLight, color: C.dark, fontSize: 12, fontWeight: 700 }}>{vek.siraNo}</span>
            </div>
            {/* Vekalet Veren */}
            <div style={{ alignSelf: "center" }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.dark }}>{vek.vekaletVeren}</div>
            </div>
            {/* Noter */}
            <div style={{ fontSize: 12.5, color: C.text, alignSelf: "center" }}>{vek.noter}</div>
            {/* Yevmiye No */}
            <div style={{ fontSize: 12.5, color: C.text, alignSelf: "center", fontFamily: "monospace" }}>{vek.yevmiyeNo}</div>
            {/* Tarih */}
            <div style={{ fontSize: 12.5, color: C.text, alignSelf: "center" }}>{fmtDate(vek.tarih)}</div>
            {/* Dosya */}
            <div style={{ alignSelf: "center" }}>
              {vek.dosyaAdi ? (
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <span style={{ fontSize: 14 }}>📄</span>
                  <span style={{ fontSize: 11.5, color: vek.pdfUrl ? C.info : C.muted, textDecoration: vek.pdfUrl ? "underline" : "none", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 130 }}>{vek.dosyaAdi}</span>
                </div>
              ) : (
                <span style={{ fontSize: 11.5, color: C.muted, fontStyle: "italic" }}>Dosya yok</span>
              )}
            </div>
            {/* İşlemler */}
            <div style={{ alignSelf: "center", display: "flex", gap: 4 }} onClick={e => e.stopPropagation()}>
              {vek.pdfUrl && (
                <button onClick={() => downloadPdf(vek)} title="İndir" style={{ padding: "4px 8px", borderRadius: 6, border: `1px solid ${C.border}`, background: "#fff", cursor: "pointer", fontSize: 13 }}>⬇</button>
              )}
              <button onClick={() => { setSel(vek); setForm({ ...vek }); setModal(true); }} style={{ padding: "4px 8px", borderRadius: 6, border: `1px solid ${C.border}`, background: "#fff", cursor: "pointer", fontSize: 11, color: C.muted }}>Düzenle</button>
            </div>
          </div>
        ))}
      </div>

      {/* PDF Önizleme Modal */}
      {preview && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(10,31,20,0.6)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={() => setPreview(null)}>
          <div style={{ background: "#fff", borderRadius: 14, width: "min(860px, 95vw)", maxHeight: "92vh", display: "flex", flexDirection: "column", overflow: "hidden", boxShadow: "0 24px 64px rgba(0,0,0,0.3)" }} onClick={e => e.stopPropagation()}>
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 22px", borderBottom: `1px solid ${C.border}`, background: C.dark, flexShrink: 0 }}>
              <div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 17, fontWeight: 700, color: C.accent }}>{preview.vekaletVeren}</div>
                <div style={{ fontSize: 11.5, color: "#7aad8e", marginTop: 2 }}>{preview.noter} · Yevmiye: {preview.yevmiyeNo} · {fmtDate(preview.tarih)}</div>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                {preview.pdfUrl && (
                  <button onClick={() => downloadPdf(preview)} style={{ padding: "7px 14px", borderRadius: 7, border: "none", background: C.accent, color: C.dark, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>⬇ İndir</button>
                )}
                <button onClick={() => setPreview(null)} style={{ background: "none", border: "none", color: "#7aad8e", fontSize: 22, cursor: "pointer", lineHeight: 1 }}>×</button>
              </div>
            </div>
            {/* PDF İçeriği */}
            <div style={{ flex: 1, overflow: "auto", background: "#f0f0f0" }}>
              {preview.noFile || !preview.pdfUrl ? (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 320, gap: 12 }}>
                  <div style={{ fontSize: 48 }}>📄</div>
                  <div style={{ fontSize: 14, color: C.muted, fontWeight: 500 }}>PDF dosyası yüklenmemiş</div>
                  <div style={{ fontSize: 12, color: C.muted }}>Bu kayda ait henüz bir PDF dosyası eklenmemiştir.</div>
                  <Btn variant="secondary" small onClick={() => { setPreview(null); setSel(vekaletnameler.find(v => v.id === preview.id)); setForm({ ...vekaletnameler.find(v => v.id === preview.id) }); setModal(true); }}>PDF Ekle</Btn>
                </div>
              ) : (
                <iframe src={preview.pdfUrl} style={{ width: "100%", height: "70vh", border: "none" }} title="PDF Önizleme" />
              )}
            </div>
          </div>
        </div>
      )}

      {/* Ekle/Düzenle Modal */}
      {modal && (
        <Modal title={sel ? "Vekaletnameyi Düzenle" : "Yeni Vekaletname Ekle"} onClose={() => setModal(false)}>
          <Inp label="Vekalet Veren (Ad/Ünvan)" value={form.vekaletVeren} onChange={F("vekaletVeren")} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <Inp label="Noter" value={form.noter} onChange={F("noter")} />
            <Inp label="Yevmiye No" value={form.yevmiyeNo} onChange={F("yevmiyeNo")} />
            <Inp label="Tarih" value={form.tarih} onChange={F("tarih")} type="date" />
          </div>

          {/* PDF Yükleme */}
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 11, color: C.muted, display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>PDF Dosyası</label>
            <label style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 8, border: `2px dashed ${C.border}`, cursor: "pointer", background: "#fafcfa" }}>
              <span style={{ fontSize: 20 }}>📎</span>
              <div>
                <div style={{ fontSize: 13, color: C.text, fontWeight: 500 }}>{form.dosyaAdi || "PDF seç veya sürükle"}</div>
                <div style={{ fontSize: 11, color: C.muted }}>Yalnızca .pdf dosyaları</div>
              </div>
              <input type="file" accept=".pdf" onChange={handleFileChange} style={{ display: "none" }} />
            </label>
            {form.pdfUrl && (
              <div style={{ marginTop: 6, display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 12, color: C.success }}>✓ Yüklendi:</span>
                <span style={{ fontSize: 12, color: C.info }}>{form.dosyaAdi}</span>
                <button onClick={() => setForm(f => ({ ...f, pdfUrl: null, pdfFile: null, dosyaAdi: "" }))} style={{ background: "none", border: "none", color: C.danger, cursor: "pointer", fontSize: 13 }}>✕</button>
              </div>
            )}
          </div>

          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            {sel && <Btn variant="danger" small onClick={del}>Sil</Btn>}
            <Btn variant="secondary" small onClick={() => setModal(false)}>İptal</Btn>
            <Btn small onClick={save}>Kaydet</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ─── S SPORT ──────────────────────────────────────────────────────────────────
const SS = {
  bg: "#0a0f1e", card: "#111827", border: "#1f2d45", accent: "#e63946",
  accentLight: "#fde8ea", gold: "#f59e0b", text: "#e2e8f0", muted: "#64748b",
  green: "#10b981", blue: "#3b82f6", purple: "#8b5cf6",
};

const PIPELINE_STAGES = [
  { key: "yeni_tespit",        label: "Yeni Tespit",              color: "#64748b" },
  { key: "bildirim_hazir",     label: "Bildirim Hazırlanacak",    color: "#f59e0b" },
  { key: "gonderildi",         label: "Gönderildi",               color: "#3b82f6" },
  { key: "7gun_takip",         label: "7 Gün Takip",              color: "#8b5cf6" },
  { key: "delil_tespiti",      label: "Delil Tespiti",            color: "#ec4899" },
  { key: "anlasma_gorusmesi",  label: "Anlaşma Görüşmesi",        color: "#f97316" },
  { key: "uyelik_yapildi",     label: "Üyelik Yapıldı",           color: "#10b981" },
  { key: "suc_duyurusu",       label: "Suç Duyurusu",             color: "#e63946" },
  { key: "kapatildi",          label: "Kapatıldı",                color: "#475569" },
];

const stageColor = (key) => PIPELINE_STAGES.find(s => s.key === key)?.color || "#64748b";

const initIhlaller = [
  {
    id: 1, isletme: "Cafe Merkez", yetkili: "Ali Vural", adres: "Kadıköy, İstanbul",
    tespit_tarihi: "2025-02-10", kanal: "Web yayını", aciklama: "İzinsiz S Sport yayını yapılıyor.",
    asama: "7gun_takip",
    bildirim: { tur: "Mektup", tarih: "2025-02-12", yontem: "PTT", gonderildi: true, hatirlatma_tarihi: "2025-02-19", dosyaAdi: "" },
    delil: { yapildi: false, mahkeme: "", dosyaNo: "", basvuru_tarihi: "", kesif_tarihi: "", sonuc: "" },
    anlasma: { yapildi: false, tarih: "", aciklama: "", uyelik: false },
    suc_duyurusu: { yapildi: false, savcilik: "", tarih: "", sorusturma_no: "", durum: "" },
    masraflar: [],
  },
  {
    id: 2, isletme: "Spor Bar 42", yetkili: "Murat Demir", adres: "Beşiktaş, İstanbul",
    tespit_tarihi: "2025-02-20", kanal: "IPTV", aciklama: "Kayıt dışı IPTV ile yayın.",
    asama: "anlasma_gorusmesi",
    bildirim: { tur: "İhtarname", tarih: "2025-02-22", yontem: "Noter", gonderildi: true, hatirlatma_tarihi: "2025-03-01", dosyaAdi: "" },
    delil: { yapildi: true, mahkeme: "İstanbul 1. Sulh Hukuk", dosyaNo: "2025/112", basvuru_tarihi: "2025-02-25", kesif_tarihi: "2025-03-02", sonuc: "Tutanak alındı" },
    anlasma: { yapildi: false, tarih: "", aciklama: "Görüşme sürecinde", uyelik: false },
    suc_duyurusu: { yapildi: false, savcilik: "", tarih: "", sorusturma_no: "", durum: "" },
    masraflar: [
      { id: 1, tarih: "2025-02-25", tur: "Delil Tespiti", tutar: 1500, aciklama: "Sulh hukuk mahkemesi keşif masrafı" },
    ],
  },
  {
    id: 3, isletme: "Panorama Otel Lobi", yetkili: "Selin Ak", adres: "Şişli, İstanbul",
    tespit_tarihi: "2025-01-15", kanal: "Uydu", aciklama: "Lobi alanında yetkisiz yayın.",
    asama: "uyelik_yapildi",
    bildirim: { tur: "Mektup", tarih: "2025-01-17", yontem: "E-posta", gonderildi: true, hatirlatma_tarihi: "2025-01-24", dosyaAdi: "" },
    delil: { yapildi: false, mahkeme: "", dosyaNo: "", basvuru_tarihi: "", kesif_tarihi: "", sonuc: "" },
    anlasma: { yapildi: true, tarih: "2025-02-05", aciklama: "Yıllık abonelik anlaşması yapıldı.", uyelik: true },
    suc_duyurusu: { yapildi: false, savcilik: "", tarih: "", sorusturma_no: "", durum: "" },
    masraflar: [],
  },
];

const SSPORT_MASRAF_TURLERI = ["Delil Tespiti", "Tebligat / PTT", "Noter", "Mahkeme Harcı", "Bilirkişi", "Yol / Konaklama", "Avukatlık Ücreti", "Diğer"];

function MasrafTabi({ ihlal, addMasraf, deleteMasraf, SInp, SBtn }) {
  const [form, setForm] = useState({ tarih: todayStr, tur: SSPORT_MASRAF_TURLERI[0], tutar: "", aciklama: "" });
  const [showForm, setShowForm] = useState(false);
  const F = k => v => setForm(f => ({ ...f, [k]: v }));
  const masraflar = ihlal.masraflar || [];
  const toplam = masraflar.reduce((a, m) => a + (+m.tutar || 0), 0);

  const save = () => {
    if (!form.tutar) return;
    addMasraf(ihlal.id, { ...form, tutar: +form.tutar });
    setForm({ tarih: todayStr, tur: SSPORT_MASRAF_TURLERI[0], tutar: "", aciklama: "" });
    setShowForm(false);
  };

  return (
    <div style={{ background: SS.card, borderRadius: 12, border: `1px solid ${SS.border}`, padding: 22 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>Masraf Takibi</div>
          <div style={{ fontSize: 12, color: SS.muted, marginTop: 2 }}>Bu ihlale ait yapılan masraflar</div>
        </div>
        <SBtn small onClick={() => setShowForm(s => !s)}>{showForm ? "İptal" : "+ Masraf Ekle"}</SBtn>
      </div>

      {/* Yeni Masraf Formu */}
      {showForm && (
        <div style={{ background: "#0d1520", borderRadius: 10, padding: 16, border: `1px solid ${SS.border}`, marginBottom: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: SS.muted, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 12 }}>Yeni Masraf</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <SInp label="Tarih" value={form.tarih} onChange={F("tarih")} type="date" />
            <SInp label="Masraf Türü" value={form.tur} onChange={F("tur")} opts={SSPORT_MASRAF_TURLERI} />
            <SInp label="Tutar (₺)" value={form.tutar} onChange={F("tutar")} type="number" />
          </div>
          <SInp label="Açıklama / Ne Masrafı?" value={form.aciklama} onChange={F("aciklama")} type="textarea" />
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <SBtn small variant="secondary" onClick={() => setShowForm(false)}>İptal</SBtn>
            <SBtn small variant="success" onClick={save}>Kaydet</SBtn>
          </div>
        </div>
      )}

      {/* Özet */}
      {masraflar.length > 0 && (
        <div style={{ display: "flex", gap: 12, marginBottom: 14 }}>
          <div style={{ flex: 1, background: "#0d1520", borderRadius: 9, padding: "10px 14px", border: `1px solid ${SS.border}` }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: SS.gold, fontFamily: "'Cormorant Garamond', serif" }}>₺{toplam.toLocaleString()}</div>
            <div style={{ fontSize: 11, color: SS.muted, marginTop: 2 }}>Toplam Masraf</div>
          </div>
          <div style={{ flex: 1, background: "#0d1520", borderRadius: 9, padding: "10px 14px", border: `1px solid ${SS.border}` }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: SS.text, fontFamily: "'Cormorant Garamond', serif" }}>{masraflar.length}</div>
            <div style={{ fontSize: 11, color: SS.muted, marginTop: 2 }}>Masraf Kalemi</div>
          </div>
        </div>
      )}

      {/* Liste */}
      {masraflar.length === 0 && !showForm ? (
        <div style={{ textAlign: "center", padding: "24px 0", color: SS.muted, fontSize: 13 }}>Henüz masraf kaydı yok.</div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {masraflar.map(m => (
            <div key={m.id} style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "11px 14px", borderRadius: 9, background: "#0d1520", border: `1px solid ${SS.border}` }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 3 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>{m.tur}</span>
                  <span style={{ fontSize: 11, padding: "1px 8px", borderRadius: 10, background: SS.gold + "22", color: SS.gold, fontWeight: 700 }}>₺{(+m.tutar).toLocaleString()}</span>
                  <span style={{ fontSize: 11, color: SS.muted }}>{fmtDate(m.tarih)}</span>
                </div>
                {m.aciklama && (
                  <div style={{ fontSize: 12, color: SS.muted, fontStyle: "italic", lineHeight: 1.4 }}>📝 {m.aciklama}</div>
                )}
              </div>
              <button onClick={() => deleteMasraf(ihlal.id, m.id)} style={{ background: "none", border: "none", color: SS.muted, cursor: "pointer", fontSize: 16, padding: "0 4px", lineHeight: 1 }} title="Sil">×</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SSport() {
  const [ihlaller, setIhlaller] = useState(initIhlaller);
  const [view, setView] = useState("liste"); // liste | detay | yeni
  const [secili, setSecili] = useState(null);
  const [detayTab, setDetayTab] = useState("bildirim");
  const [search, setSearch] = useState("");
  const [filterAsama, setFilterAsama] = useState("Tümü");

  const blankIhlal = {
    isletme: "", yetkili: "", adres: "", tespit_tarihi: todayStr, kanal: "", aciklama: "",
    asama: "yeni_tespit",
    bildirim: { tur: "Mektup", tarih: todayStr, yontem: "PTT", gonderildi: false, hatirlatma_tarihi: "", dosyaAdi: "" },
    delil: { yapildi: false, mahkeme: "", dosyaNo: "", basvuru_tarihi: "", kesif_tarihi: "", sonuc: "" },
    anlasma: { yapildi: false, tarih: "", aciklama: "", uyelik: false },
    suc_duyurusu: { yapildi: false, savcilik: "", tarih: "", sorusturma_no: "", durum: "" },
    masraflar: [],
  };
  const [yeniForm, setYeniForm] = useState(blankIhlal);

  // Derived stats
  const yediGunBekleyenler = ihlaller.filter(i => {
    if (!i.bildirim.gonderildi || !i.bildirim.hatirlatma_tarihi) return false;
    const d = getDaysLeft(i.bildirim.hatirlatma_tarihi);
    return d >= 0 && d <= 2 && i.asama === "7gun_takip";
  });
  const aktifSayisi = ihlaller.filter(i => i.asama !== "uyelik_yapildi" && i.asama !== "kapatildi").length;
  const uyelikSayisi = ihlaller.filter(i => i.asama === "uyelik_yapildi").length;
  const sucDuyuruSayisi = ihlaller.filter(i => i.asama === "suc_duyurusu").length;

  const shown = ihlaller.filter(i => {
    if (search && !i.isletme.toLowerCase().includes(search.toLowerCase()) && !i.yetkili.toLowerCase().includes(search.toLowerCase()) && !i.adres.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterAsama !== "Tümü" && i.asama !== filterAsama) return false;
    return true;
  });

  // Update helpers
  const updateIhlal = (id, patch) => {
    setIhlaller(list => list.map(i => i.id === id ? { ...i, ...patch } : i));
    if (secili?.id === id) setSecili(prev => ({ ...prev, ...patch }));
  };
  const updateBildirim = (id, patch) => {
    setIhlaller(list => list.map(i => i.id === id ? { ...i, bildirim: { ...i.bildirim, ...patch } } : i));
    if (secili?.id === id) setSecili(prev => ({ ...prev, bildirim: { ...prev.bildirim, ...patch } }));
  };
  const updateDelil = (id, patch) => {
    setIhlaller(list => list.map(i => i.id === id ? { ...i, delil: { ...i.delil, ...patch } } : i));
    if (secili?.id === id) setSecili(prev => ({ ...prev, delil: { ...prev.delil, ...patch } }));
  };
  const updateAnlasma = (id, patch) => {
    const ihlal = ihlaller.find(i => i.id === id);
    const newAnlasma = { ...(ihlal?.anlasma || {}), ...patch };
    let newAsama = ihlal?.asama;
    if (newAnlasma.uyelik) newAsama = "uyelik_yapildi";
    else if (newAnlasma.yapildi && !newAnlasma.uyelik) newAsama = "anlasma_gorusmesi";
    setIhlaller(list => list.map(i => i.id === id ? { ...i, anlasma: newAnlasma, asama: newAsama } : i));
    if (secili?.id === id) setSecili(prev => ({ ...prev, anlasma: newAnlasma, asama: newAsama }));
  };
  const updateSucDuyurusu = (id, patch) => {
    setIhlaller(list => list.map(i => i.id === id ? { ...i, suc_duyurusu: { ...i.suc_duyurusu, ...patch } } : i));
    if (secili?.id === id) setSecili(prev => ({ ...prev, suc_duyurusu: { ...prev.suc_duyurusu, ...patch } }));
  };
  const addMasraf = (id, masraf) => {
    const newM = { ...masraf, id: Date.now() };
    setIhlaller(list => list.map(i => i.id === id ? { ...i, masraflar: [...(i.masraflar || []), newM] } : i));
    if (secili?.id === id) setSecili(prev => ({ ...prev, masraflar: [...(prev.masraflar || []), newM] }));
  };
  const deleteMasraf = (ihlalId, masrafId) => {
    setIhlaller(list => list.map(i => i.id === ihlalId ? { ...i, masraflar: i.masraflar.filter(m => m.id !== masrafId) } : i));
    if (secili?.id === ihlalId) setSecili(prev => ({ ...prev, masraflar: prev.masraflar.filter(m => m.id !== masrafId) }));
  };

  const gonderildiIsaretle = (id) => {
    const ihlal = ihlaller.find(i => i.id === id);
    if (!ihlal) return;
    const hatirlatma = new Date(ihlal.bildirim.tarih);
    hatirlatma.setDate(hatirlatma.getDate() + 7);
    const hatStr = hatirlatma.toISOString().split("T")[0];
    updateBildirim(id, { gonderildi: true, hatirlatma_tarihi: hatStr });
    updateIhlal(id, { asama: "7gun_takip" });
  };

  const [raporModal, setRaporModal] = useState(false);
  const [raporAy, setRaporAy] = useState(() => {
    const d = new Date(todayStr);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  });
  const [raporSecili, setRaporSecili] = useState([]);

  // Aya göre filtrelenmiş ihlaller
  const raporAyIhlaller = useMemo(() => {
    if (!raporAy) return ihlaller;
    return ihlaller.filter(i => i.tespit_tarihi?.startsWith(raporAy) || i.bildirim?.tarih?.startsWith(raporAy));
  }, [ihlaller, raporAy]);

  // Tüm mevcut ay seçenekleri
  const mevcutAylar = useMemo(() => {
    const aylar = new Set();
    ihlaller.forEach(i => {
      if (i.tespit_tarihi) aylar.add(i.tespit_tarihi.slice(0, 7));
      if (i.bildirim?.tarih) aylar.add(i.bildirim.tarih.slice(0, 7));
    });
    return [...aylar].sort((a, b) => b.localeCompare(a));
  }, [ihlaller]);

  const ayLabel = (ay) => {
    const [y, m] = ay.split("-");
    const aylar = ["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];
    return `${aylar[+m - 1]} ${y}`;
  };

  const raporVerisi = useMemo(() => {
    if (raporSecili.length > 0) return ihlaller.filter(i => raporSecili.includes(i.id));
    return raporAyIhlaller;
  }, [ihlaller, raporSecili, raporAyIhlaller]);

  const exportExcel = (veri = raporVerisi, dosyaAdi = `ssport_rapor_${raporAy}.csv`) => {
    const rows = [["ID", "İşletme", "Yetkili", "Adres", "Tespit Tarihi", "Kanal", "Aşama", "Bildirim Türü", "Gönderim Tarihi", "Gönderildi", "Delil Tespiti", "Anlaşma", "Üyelik", "Suç Duyurusu", "Toplam Masraf (₺)"]];
    veri.forEach(i => rows.push([
      i.id, i.isletme, i.yetkili, i.adres, i.tespit_tarihi, i.kanal,
      PIPELINE_STAGES.find(s => s.key === i.asama)?.label || i.asama,
      i.bildirim.tur, i.bildirim.tarih, i.bildirim.gonderildi ? "Evet" : "Hayır",
      i.delil.yapildi ? "Evet" : "Hayır",
      i.anlasma.yapildi ? "Evet" : "Hayır",
      i.anlasma.uyelik ? "Evet" : "Hayır",
      i.suc_duyurusu.yapildi ? "Evet" : "Hayır",
      (i.masraflar || []).reduce((a, m) => a + (+m.tutar || 0), 0),
    ]));
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = dosyaAdi; a.click();
  };

  const exportPDF = (veri = raporVerisi) => {
    const baslik = raporSecili.length > 0 ? "Seçili İhlal Raporu" : `Aylık İhlal Raporu — ${ayLabel(raporAy)}`;
    const toplamMasraf = veri.reduce((a, i) => a + (i.masraflar || []).reduce((b, m) => b + (+m.tutar || 0), 0), 0);
    const uyelikSayisi = veri.filter(i => i.anlasma?.uyelik).length;
    const sucSayisi = veri.filter(i => i.suc_duyurusu?.yapildi).length;
    const gonderildi = veri.filter(i => i.bildirim?.gonderildi).length;

    const satirlar = veri.map((i, idx) => {
      const asama = PIPELINE_STAGES.find(s => s.key === i.asama)?.label || i.asama;
      const masraf = (i.masraflar || []).reduce((a, m) => a + (+m.tutar || 0), 0);
      return `
        <tr style="background:${idx % 2 === 0 ? "#fff" : "#f8f8f8"}">
          <td style="padding:7px 10px;border-bottom:1px solid #eee;font-weight:600">${i.isletme}</td>
          <td style="padding:7px 10px;border-bottom:1px solid #eee">${i.yetkili || "—"}</td>
          <td style="padding:7px 10px;border-bottom:1px solid #eee">${i.kanal || "—"}</td>
          <td style="padding:7px 10px;border-bottom:1px solid #eee">${fmtDate(i.tespit_tarihi)}</td>
          <td style="padding:7px 10px;border-bottom:1px solid #eee">${i.bildirim?.tur || "—"} / ${fmtDate(i.bildirim?.tarih)}</td>
          <td style="padding:7px 10px;border-bottom:1px solid #eee;text-align:center">${i.bildirim?.gonderildi ? "✓" : "✗"}</td>
          <td style="padding:7px 10px;border-bottom:1px solid #eee;text-align:center">${i.delil?.yapildi ? "✓" : "—"}</td>
          <td style="padding:7px 10px;border-bottom:1px solid #eee;text-align:center">${i.anlasma?.uyelik ? "Üye" : i.anlasma?.yapildi ? "Görüşme" : "—"}</td>
          <td style="padding:7px 10px;border-bottom:1px solid #eee;text-align:center">${i.suc_duyurusu?.yapildi ? "✓" : "—"}</td>
          <td style="padding:7px 10px;border-bottom:1px solid #eee;text-align:right">${asama}</td>
          <td style="padding:7px 10px;border-bottom:1px solid #eee;text-align:right">${masraf > 0 ? "₺" + masraf.toLocaleString() : "—"}</td>
        </tr>`;
    }).join("");

    const html = `<!DOCTYPE html><html><head><meta charset="utf-8">
    <title>${baslik}</title>
    <style>
      body { font-family: Arial, sans-serif; color: #1a1a2e; margin: 0; padding: 24px; font-size: 12px; }
      .header { background: #0a0f1e; color: white; padding: 24px 28px; border-radius: 8px; margin-bottom: 24px; }
      .header h1 { margin: 0 0 6px; font-size: 22px; color: #e63946; }
      .header p { margin: 0; color: #94a3b8; font-size: 12px; }
      .ozet { display: flex; gap: 12px; margin-bottom: 24px; }
      .kart { flex: 1; background: #f8f8f8; border-radius: 8px; padding: 14px; border: 1px solid #eee; text-align: center; }
      .kart .sayi { font-size: 28px; font-weight: 700; }
      .kart .etiket { font-size: 11px; color: #666; margin-top: 4px; }
      table { width: 100%; border-collapse: collapse; font-size: 11px; }
      th { background: #0a0f1e; color: #e2e8f0; padding: 9px 10px; text-align: left; font-size: 10px; text-transform: uppercase; letter-spacing: 0.5px; }
      tr:hover { background: #f0f4ff; }
      .footer { margin-top: 20px; text-align: center; font-size: 10px; color: #999; border-top: 1px solid #eee; padding-top: 12px; }
    </style></head><body>
    <div class="header">
      <h1>S Sport — ${baslik}</h1>
      <p>Oluşturulma: ${fmtDate(todayStr)} &nbsp;·&nbsp; Toplam ${veri.length} kayıt</p>
    </div>
    <div class="ozet">
      <div class="kart"><div class="sayi" style="color:#e63946">${veri.length}</div><div class="etiket">Toplam İhlal</div></div>
      <div class="kart"><div class="sayi" style="color:#3b82f6">${gonderildi}</div><div class="etiket">Bildirim Gönderildi</div></div>
      <div class="kart"><div class="sayi" style="color:#10b981">${uyelikSayisi}</div><div class="etiket">Üyelik Yapıldı</div></div>
      <div class="kart"><div class="sayi" style="color:#e63946">${sucSayisi}</div><div class="etiket">Suç Duyurusu</div></div>
      <div class="kart"><div class="sayi" style="color:#f59e0b">₺${toplamMasraf.toLocaleString()}</div><div class="etiket">Toplam Masraf</div></div>
    </div>
    <table>
      <thead><tr>
        <th>İşletme</th><th>Yetkili</th><th>Kanal</th><th>Tespit</th>
        <th>Bildirim</th><th>Gönderildi</th><th>Delil</th><th>Üyelik</th>
        <th>Suç D.</th><th>Aşama</th><th>Masraf</th>
      </tr></thead>
      <tbody>${satirlar}</tbody>
    </table>
    <div class="footer">HAR Hukuk Bürosu · S Sport İhlal Takip Sistemi · ${fmtDate(todayStr)}</div>
    <script>window.onload = () => window.print();</script>
    </body></html>`;

    const blob = new Blob([html], { type: "text/html;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank");
  };

  const saveYeni = () => {
    if (!yeniForm.isletme) return;
    const newId = ihlaller.length > 0 ? Math.max(...ihlaller.map(i => i.id)) + 1 : 1;
    setIhlaller(list => [...list, { ...yeniForm, id: newId }]);
    setView("liste");
    setYeniForm(blankIhlal);
  };

  // ── INPUT HELPERS ────────────────────────────────────────────────────────────
  const SInp = ({ label, value, onChange, type = "text", opts, required }) => (
    <div style={{ marginBottom: 11 }}>
      {label && <label style={{ fontSize: 11, color: SS.muted, display: "block", marginBottom: 3, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}{required && <span style={{ color: SS.accent }}> *</span>}</label>}
      {opts
        ? <select value={value} onChange={e => onChange(e.target.value)} style={{ width: "100%", padding: "7px 10px", borderRadius: 7, border: `1px solid ${SS.border}`, fontSize: 13, background: SS.card, color: SS.text, fontFamily: "inherit" }}>
            {opts.map(o => <option key={o.value || o} value={o.value || o}>{o.label || o}</option>)}
          </select>
        : type === "textarea"
          ? <textarea value={value} onChange={e => onChange(e.target.value)} rows={2} style={{ width: "100%", padding: "7px 10px", borderRadius: 7, border: `1px solid ${SS.border}`, fontSize: 13, background: SS.card, color: SS.text, fontFamily: "inherit", resize: "vertical", boxSizing: "border-box" }} />
          : type === "checkbox"
            ? <input type="checkbox" checked={!!value} onChange={e => onChange(e.target.checked)} style={{ width: 16, height: 16, accentColor: SS.green }} />
            : <input type={type} value={value} onChange={e => onChange(e.target.value)} style={{ width: "100%", padding: "7px 10px", borderRadius: 7, border: `1px solid ${SS.border}`, fontSize: 13, background: SS.card, color: SS.text, fontFamily: "inherit", boxSizing: "border-box" }} />
      }
    </div>
  );

  const SBtn = ({ children, onClick, variant = "primary", small, disabled }) => {
    const styles = {
      primary: { background: SS.accent, color: "#fff", border: "none" },
      secondary: { background: "transparent", color: SS.text, border: `1px solid ${SS.border}` },
      success: { background: SS.green, color: "#fff", border: "none" },
      ghost: { background: "transparent", color: SS.muted, border: "none" },
    };
    return (
      <button onClick={onClick} disabled={disabled} style={{ ...styles[variant], padding: small ? "5px 12px" : "8px 18px", borderRadius: 7, fontSize: small ? 12 : 13, fontWeight: 600, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.45 : 1, fontFamily: "inherit", whiteSpace: "nowrap" }}>
        {children}
      </button>
    );
  };

  // ── PIPELINE BAR ─────────────────────────────────────────────────────────────
  const PipelineBar = ({ asama }) => (
    <div style={{ display: "flex", gap: 2, flexWrap: "wrap", marginBottom: 20 }}>
      {PIPELINE_STAGES.map((s, idx) => {
        const aktif = s.key === asama;
        const gecildi = PIPELINE_STAGES.findIndex(x => x.key === asama) > idx;
        return (
          <div key={s.key} style={{ flex: 1, minWidth: 70, padding: "6px 4px", borderRadius: 6, textAlign: "center", background: aktif ? s.color : gecildi ? s.color + "33" : SS.card, border: `1px solid ${aktif ? s.color : SS.border}`, transition: "all 0.2s" }}>
            <div style={{ fontSize: 10, fontWeight: aktif ? 700 : 400, color: aktif ? "#fff" : gecildi ? s.color : SS.muted, lineHeight: 1.3 }}>{s.label}</div>
          </div>
        );
      })}
    </div>
  );

  // ── DETAY EKRANI ─────────────────────────────────────────────────────────────
  if (view === "detay" && secili) {
    const ihlal = ihlaller.find(i => i.id === secili.id) || secili;
    const bildirimGonderildi = ihlal.bildirim.gonderildi;
    const uyelikYapildi = ihlal.anlasma.uyelik;
    const sucAktif = bildirimGonderildi && !uyelikYapildi;
    const detayTabs = [
      { key: "bildirim", label: "📨 Bildirim" },
      { key: "delil", label: "🔍 Delil Tespiti" },
      { key: "anlasma", label: "🤝 Anlaşma" },
      { key: "suc", label: "⚖️ Suç Duyurusu", disabled: !sucAktif },
      { key: "masraf", label: "💰 Masraflar" },
    ];

    return (
      <div style={{ color: SS.text }}>
        {/* Üst bar */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18, flexWrap: "wrap" }}>
          <button onClick={() => setView("liste")} style={{ background: "none", border: `1px solid ${SS.border}`, color: SS.muted, padding: "5px 12px", borderRadius: 7, cursor: "pointer", fontSize: 12 }}>← Geri</button>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 700, color: "#fff" }}>{ihlal.isletme}</div>
            <div style={{ fontSize: 12, color: SS.muted }}>{ihlal.adres} · {ihlal.yetkili} · Tespit: {fmtDate(ihlal.tespit_tarihi)}</div>
          </div>
          <div style={{ padding: "5px 14px", borderRadius: 20, background: stageColor(ihlal.asama) + "22", border: `1px solid ${stageColor(ihlal.asama)}`, fontSize: 12, color: stageColor(ihlal.asama), fontWeight: 700 }}>
            {PIPELINE_STAGES.find(s => s.key === ihlal.asama)?.label}
          </div>
        </div>

        <PipelineBar asama={ihlal.asama} />

        {/* Tab navigation */}
        <div style={{ display: "flex", gap: 0, borderBottom: `1px solid ${SS.border}`, marginBottom: 20 }}>
          {detayTabs.map(t => (
            <button key={t.key} onClick={() => !t.disabled && setDetayTab(t.key)} disabled={t.disabled} style={{ padding: "8px 18px", background: "none", border: "none", borderBottom: detayTab === t.key ? `2px solid ${SS.accent}` : "2px solid transparent", color: t.disabled ? SS.muted + "55" : detayTab === t.key ? SS.accent : SS.muted, fontSize: 13, fontWeight: detayTab === t.key ? 700 : 400, cursor: t.disabled ? "not-allowed" : "pointer", marginBottom: -1 }}>
              {t.label}
            </button>
          ))}
        </div>

        {/* BİLDİRİM */}
        {detayTab === "bildirim" && (
          <div style={{ background: SS.card, borderRadius: 12, border: `1px solid ${SS.border}`, padding: 22 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 16 }}>Bildirim Gönderimi</div>

            {/* Bildirim türü radyo */}
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 11, color: SS.muted, marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 }}>Bildirim Türü</div>
              <div style={{ display: "flex", gap: 16 }}>
                {["Mektup", "İhtarname"].map(tur => (
                  <label key={tur} style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", fontSize: 13, color: SS.text }}>
                    <input type="radio" name={`bildirim_tur_${ihlal.id}`} value={tur} checked={ihlal.bildirim.tur === tur} onChange={() => updateBildirim(ihlal.id, { tur })} style={{ accentColor: SS.accent, width: 15, height: 15 }} />
                    {tur}
                    {tur === "Mektup" && <span style={{ fontSize: 10, color: SS.muted }}>(varsayılan)</span>}
                  </label>
                ))}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <SInp label="Gönderim Tarihi" value={ihlal.bildirim.tarih} onChange={v => updateBildirim(ihlal.id, { tarih: v })} type="date" />
              <SInp label="Gönderim Yöntemi" value={ihlal.bildirim.yontem} onChange={v => updateBildirim(ihlal.id, { yontem: v })} opts={["PTT", "Noter", "E-posta", "Elden"]} />
            </div>

            {!bildirimGonderildi ? (
              <div style={{ marginTop: 8 }}>
                <div style={{ padding: "10px 14px", borderRadius: 8, background: "#1a1a2e", border: `1px solid ${SS.gold}`, fontSize: 12, color: SS.gold, marginBottom: 12 }}>
                  ⚠️ Bildirim gönderilmeden delil tespiti veya suç duyurusu aşamasına geçilemez.
                </div>
                <SBtn variant="success" onClick={() => gonderildiIsaretle(ihlal.id)}>✓ Gönderildi Olarak İşaretle</SBtn>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
                <div style={{ padding: "10px 14px", borderRadius: 8, background: "#0d2818", border: `1px solid ${SS.green}`, fontSize: 12, color: SS.green }}>
                  ✓ Bildirim gönderildi · {fmtDate(ihlal.bildirim.tarih)}
                </div>
                {ihlal.bildirim.hatirlatma_tarihi && (
                  <div style={{ padding: "8px 14px", borderRadius: 8, background: "#1a1230", border: `1px solid ${SS.purple}`, fontSize: 12, color: SS.purple }}>
                    🔔 7 Gün Hatırlatma: {fmtDate(ihlal.bildirim.hatirlatma_tarihi)} · {getDaysLeft(ihlal.bildirim.hatirlatma_tarihi) < 0 ? "Süre geçti" : `${getDaysLeft(ihlal.bildirim.hatirlatma_tarihi)} gün kaldı`}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* DELİL TESPİTİ */}
        {detayTab === "delil" && (
          <div style={{ background: SS.card, borderRadius: 12, border: `1px solid ${SS.border}`, padding: 22 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 4 }}>Delil Tespiti</div>
            <div style={{ fontSize: 12, color: SS.muted, marginBottom: 16 }}>Delil tespiti opsiyoneldir.</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <SInp label="" value={ihlal.delil.yapildi} onChange={v => updateDelil(ihlal.id, { yapildi: v })} type="checkbox" />
              <span style={{ fontSize: 13, color: SS.text }}>Delil Tespiti Yapıldı</span>
            </div>
            {ihlal.delil.yapildi && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <SInp label="Mahkeme" value={ihlal.delil.mahkeme} onChange={v => updateDelil(ihlal.id, { mahkeme: v })} />
                <SInp label="Dosya No" value={ihlal.delil.dosyaNo} onChange={v => updateDelil(ihlal.id, { dosyaNo: v })} />
                <SInp label="Başvuru Tarihi" value={ihlal.delil.basvuru_tarihi} onChange={v => updateDelil(ihlal.id, { basvuru_tarihi: v })} type="date" />
                <SInp label="Keşif Tarihi" value={ihlal.delil.kesif_tarihi} onChange={v => updateDelil(ihlal.id, { kesif_tarihi: v })} type="date" />
                <div style={{ gridColumn: "1/-1" }}>
                  <SInp label="Sonuç" value={ihlal.delil.sonuc} onChange={v => updateDelil(ihlal.id, { sonuc: v })} type="textarea" />
                </div>
              </div>
            )}
          </div>
        )}

        {/* ANLAŞMA */}
        {detayTab === "anlasma" && (
          <div style={{ background: SS.card, borderRadius: 12, border: `1px solid ${SS.border}`, padding: 22 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 16 }}>Anlaşma / Üyelik</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <SInp label="" value={ihlal.anlasma.yapildi} onChange={v => updateAnlasma(ihlal.id, { yapildi: v })} type="checkbox" />
              <span style={{ fontSize: 13, color: SS.text }}>Anlaşma Sağlandı</span>
            </div>
            {ihlal.anlasma.yapildi && (
              <SInp label="Anlaşma Tarihi" value={ihlal.anlasma.tarih} onChange={v => updateAnlasma(ihlal.id, { tarih: v })} type="date" />
            )}
            <SInp label="Açıklama" value={ihlal.anlasma.aciklama} onChange={v => updateAnlasma(ihlal.id, { aciklama: v })} type="textarea" />
            <div style={{ borderTop: `1px solid ${SS.border}`, paddingTop: 14, marginTop: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <SInp label="" value={ihlal.anlasma.uyelik} onChange={v => updateAnlasma(ihlal.id, { uyelik: v })} type="checkbox" />
                <span style={{ fontSize: 13, color: SS.text, fontWeight: 600 }}>S Sport Üyeliği Yapıldı</span>
              </div>
              {ihlal.anlasma.uyelik && (
                <div style={{ padding: "10px 14px", borderRadius: 8, background: "#0d2818", border: `1px solid ${SS.green}`, fontSize: 12, color: SS.green }}>
                  ✓ Dosya kapandı — Üyelik yapıldı. Suç duyurusu aşaması pasif.
                </div>
              )}
              <div style={{ fontSize: 11, color: SS.muted, marginTop: 8 }}>
                Not: Üyelik sözleşmesi şirket tarafından imzalanacaktır. Sistem sözleşme üretmez.
              </div>
            </div>
          </div>
        )}

        {/* SUÇ DUYURUSU */}
        {detayTab === "suc" && (
          <div style={{ background: SS.card, borderRadius: 12, border: `1px solid ${SS.border}`, padding: 22 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 4 }}>Suç Duyurusu</div>
            <div style={{ fontSize: 12, color: SS.muted, marginBottom: 16 }}>Yalnızca anlaşma sağlanmadığında ve üyelik yapılmadığında aktiftir.</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <SInp label="" value={ihlal.suc_duyurusu.yapildi} onChange={v => {
                updateSucDuyurusu(ihlal.id, { yapildi: v });
                if (v) updateIhlal(ihlal.id, { asama: "suc_duyurusu" });
              }} type="checkbox" />
              <span style={{ fontSize: 13, color: SS.text }}>Suç Duyurusu Yapıldı</span>
            </div>
            {ihlal.suc_duyurusu.yapildi && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <SInp label="Savcılık" value={ihlal.suc_duyurusu.savcilik} onChange={v => updateSucDuyurusu(ihlal.id, { savcilik: v })} />
                <SInp label="Başvuru Tarihi" value={ihlal.suc_duyurusu.tarih} onChange={v => updateSucDuyurusu(ihlal.id, { tarih: v })} type="date" />
                <SInp label="Soruşturma No" value={ihlal.suc_duyurusu.sorusturma_no} onChange={v => updateSucDuyurusu(ihlal.id, { sorusturma_no: v })} />
                <div style={{ gridColumn: "1/-1" }}>
                  <SInp label="Güncel Durum" value={ihlal.suc_duyurusu.durum} onChange={v => updateSucDuyurusu(ihlal.id, { durum: v })} type="textarea" />
                </div>
              </div>
            )}
          </div>
        )}

        {/* MASRAFLAR */}
        {detayTab === "masraf" && (
          <MasrafTabi ihlal={ihlal} addMasraf={addMasraf} deleteMasraf={deleteMasraf} SInp={SInp} SBtn={SBtn} />
        )}

        {/* Aşama Güncelle */}
        <div style={{ marginTop: 16, background: SS.card, borderRadius: 12, border: `1px solid ${SS.border}`, padding: 16, display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <span style={{ fontSize: 12, color: SS.muted, fontWeight: 600 }}>Aşamayı Güncelle:</span>
          <select value={ihlal.asama} onChange={e => updateIhlal(ihlal.id, { asama: e.target.value })} style={{ padding: "6px 10px", borderRadius: 7, border: `1px solid ${SS.border}`, fontSize: 13, background: SS.bg, color: SS.text, fontFamily: "inherit" }}>
            {PIPELINE_STAGES.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}
          </select>
          <SBtn small variant="secondary" onClick={() => { setIhlaller(list => list.filter(i => i.id !== ihlal.id)); setView("liste"); }}>🗑 Kaydı Sil</SBtn>
        </div>
      </div>
    );
  }

  // ── YENİ İHLAL FORMU ────────────────────────────────────────────────────────
  if (view === "yeni") {
    const F2 = k => v => setYeniForm(f => ({ ...f, [k]: v }));
    return (
      <div style={{ color: SS.text }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <button onClick={() => setView("liste")} style={{ background: "none", border: `1px solid ${SS.border}`, color: SS.muted, padding: "5px 12px", borderRadius: 7, cursor: "pointer", fontSize: 12 }}>← Geri</button>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 700, color: "#fff" }}>Yeni İhlal Kaydı</span>
        </div>
        <div style={{ background: SS.card, borderRadius: 12, border: `1px solid ${SS.border}`, padding: 22 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <SInp label="İşletme Adı" value={yeniForm.isletme} onChange={F2("isletme")} required />
            <SInp label="Yetkili Kişi" value={yeniForm.yetkili} onChange={F2("yetkili")} />
            <SInp label="Adres" value={yeniForm.adres} onChange={F2("adres")} />
            <SInp label="Tespit Tarihi" value={yeniForm.tespit_tarihi} onChange={F2("tespit_tarihi")} type="date" />
            <SInp label="İhlal Kanalı" value={yeniForm.kanal} onChange={F2("kanal")} opts={["Kaçak Yayın", "Web yayını", "IPTV", "Uydu", "Kablo", "Diğer"]} />
          </div>
          <SInp label="Açıklama" value={yeniForm.aciklama} onChange={F2("aciklama")} type="textarea" />
          <div style={{ borderTop: `1px solid ${SS.border}`, paddingTop: 14, marginTop: 6 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: SS.muted, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 10 }}>İlk Bildirim</div>
            <div style={{ display: "flex", gap: 16, marginBottom: 10 }}>
              {["Mektup", "İhtarname"].map(tur => (
                <label key={tur} style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", fontSize: 13, color: SS.text }}>
                  <input type="radio" name="yeni_bildirim_tur" value={tur} checked={yeniForm.bildirim.tur === tur} onChange={() => setYeniForm(f => ({ ...f, bildirim: { ...f.bildirim, tur } }))} style={{ accentColor: SS.accent, width: 15, height: 15 }} />
                  {tur}{tur === "Mektup" && <span style={{ fontSize: 10, color: SS.muted }}>(varsayılan)</span>}
                </label>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <SInp label="Gönderim Tarihi" value={yeniForm.bildirim.tarih} onChange={v => setYeniForm(f => ({ ...f, bildirim: { ...f.bildirim, tarih: v } }))} type="date" />
              <SInp label="Gönderim Yöntemi" value={yeniForm.bildirim.yontem} onChange={v => setYeniForm(f => ({ ...f, bildirim: { ...f.bildirim, yontem: v } }))} opts={["PTT", "Noter", "E-posta", "Elden"]} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 8 }}>
            <SBtn variant="secondary" small onClick={() => setView("liste")}>İptal</SBtn>
            <SBtn small onClick={saveYeni}>Kaydet</SBtn>
          </div>
        </div>
      </div>
    );
  }

  // ── LİSTE ─────────────────────────────────────────────────────────────────────
  return (
    <div style={{ color: SS.text }}>
      {/* Başlık */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
        <div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", color: "#fff", fontSize: 26, fontWeight: 700, marginBottom: 4 }}>S Sport İhlal Takip</h2>
          <div style={{ fontSize: 12, color: SS.muted }}>{ihlaller.length} kayıt · Yetkisiz yayın tespit ve takip sistemi</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <SBtn variant="secondary" small onClick={() => { setRaporSecili([]); setRaporModal(true); }}>📊 Raporla</SBtn>
          <SBtn small onClick={() => setView("yeni")}>+ Yeni İhlal</SBtn>
        </div>
      </div>

      {/* RAPORLAMA MODALİ */}
      {raporModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={() => setRaporModal(false)}>
          <div style={{ background: SS.card, borderRadius: 14, width: "min(680px, 95vw)", maxHeight: "88vh", display: "flex", flexDirection: "column", overflow: "hidden", border: `1px solid ${SS.border}`, boxShadow: "0 24px 64px rgba(0,0,0,0.5)" }} onClick={e => e.stopPropagation()}>
            {/* Modal Header */}
            <div style={{ background: SS.bg, padding: "18px 24px", borderBottom: `1px solid ${SS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
              <div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 700, color: SS.accent }}>📊 Rapor Oluştur</div>
                <div style={{ fontSize: 11.5, color: SS.muted, marginTop: 2 }}>Ay veya dosya seçerek PDF / Excel çıktısı alın</div>
              </div>
              <button onClick={() => setRaporModal(false)} style={{ background: "none", border: "none", color: SS.muted, fontSize: 22, cursor: "pointer", lineHeight: 1 }}>×</button>
            </div>

            <div style={{ padding: 24, overflowY: "auto", flex: 1 }}>
              {/* Ay Seçimi */}
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 11, color: SS.muted, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8, fontWeight: 700 }}>Rapor Ayı</div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {mevcutAylar.length === 0 ? (
                    <input type="month" value={raporAy} onChange={e => setRaporAy(e.target.value)} style={{ padding: "7px 10px", borderRadius: 7, border: `1px solid ${SS.border}`, background: SS.bg, color: SS.text, fontSize: 13, fontFamily: "inherit" }} />
                  ) : (
                    mevcutAylar.map(ay => (
                      <button key={ay} onClick={() => { setRaporAy(ay); setRaporSecili([]); }}
                        style={{ padding: "6px 14px", borderRadius: 8, border: `1px solid ${raporAy === ay && raporSecili.length === 0 ? SS.accent : SS.border}`, background: raporAy === ay && raporSecili.length === 0 ? SS.accent : "transparent", color: raporAy === ay && raporSecili.length === 0 ? "#fff" : SS.text, fontSize: 12.5, cursor: "pointer", fontFamily: "inherit", fontWeight: raporAy === ay ? 600 : 400 }}>
                        {ayLabel(ay)}
                        <span style={{ marginLeft: 6, fontSize: 10, opacity: 0.7 }}>({ihlaller.filter(i => i.tespit_tarihi?.startsWith(ay) || i.bildirim?.tarih?.startsWith(ay)).length})</span>
                      </button>
                    ))
                  )}
                  <input type="month" value={raporAy} onChange={e => { setRaporAy(e.target.value); setRaporSecili([]); }} style={{ padding: "6px 10px", borderRadius: 7, border: `1px solid ${SS.border}`, background: SS.bg, color: SS.text, fontSize: 12, fontFamily: "inherit" }} />
                </div>
              </div>

              {/* Dosya Seçimi */}
              <div style={{ marginBottom: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <div style={{ fontSize: 11, color: SS.muted, textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 700 }}>
                    Raporlanacak Dosyalar
                    <span style={{ marginLeft: 8, fontSize: 10, color: raporSecili.length > 0 ? SS.accent : SS.muted, fontWeight: 400, textTransform: "none" }}>
                      {raporSecili.length > 0 ? `${raporSecili.length} seçili` : `${raporAyIhlaller.length} kayıt (aya göre)`}
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button onClick={() => setRaporSecili(raporAyIhlaller.map(i => i.id))} style={{ background: "none", border: `1px solid ${SS.border}`, color: SS.muted, padding: "3px 8px", borderRadius: 5, cursor: "pointer", fontSize: 11, fontFamily: "inherit" }}>Tümünü Seç</button>
                    <button onClick={() => setRaporSecili([])} style={{ background: "none", border: `1px solid ${SS.border}`, color: SS.muted, padding: "3px 8px", borderRadius: 5, cursor: "pointer", fontSize: 11, fontFamily: "inherit" }}>Temizle</button>
                  </div>
                </div>
                <div style={{ background: SS.bg, borderRadius: 10, border: `1px solid ${SS.border}`, maxHeight: 240, overflowY: "auto" }}>
                  {ihlaller.length === 0 ? (
                    <div style={{ padding: 16, color: SS.muted, fontSize: 13, textAlign: "center" }}>Kayıt yok</div>
                  ) : (
                    ihlaller.map(i => {
                      const secili = raporSecili.includes(i.id);
                      const sc = stageColor(i.asama);
                      return (
                        <label key={i.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderBottom: `1px solid ${SS.border}`, cursor: "pointer", background: secili ? SS.accent + "15" : "transparent" }}>
                          <input type="checkbox" checked={secili} onChange={e => setRaporSecili(prev => e.target.checked ? [...prev, i.id] : prev.filter(x => x !== i.id))} style={{ width: 15, height: 15, accentColor: SS.accent, flexShrink: 0 }} />
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 13, fontWeight: 600, color: "#fff", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{i.isletme}</div>
                            <div style={{ fontSize: 11, color: SS.muted }}>{i.adres} · {fmtDate(i.tespit_tarihi)}</div>
                          </div>
                          <span style={{ fontSize: 10, padding: "2px 7px", borderRadius: 8, background: sc + "22", color: sc, border: `1px solid ${sc}`, fontWeight: 700, whiteSpace: "nowrap" }}>
                            {PIPELINE_STAGES.find(s => s.key === i.asama)?.label}
                          </span>
                        </label>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Özet */}
              <div style={{ background: SS.bg, borderRadius: 10, padding: "12px 16px", border: `1px solid ${SS.border}`, marginBottom: 20 }}>
                <div style={{ fontSize: 11, color: SS.muted, marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 700 }}>Rapor Özeti</div>
                <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                  {[
                    ["Dosya Sayısı", raporVerisi.length],
                    ["Bildirim Gönderildi", raporVerisi.filter(i => i.bildirim?.gonderildi).length],
                    ["Üyelik", raporVerisi.filter(i => i.anlasma?.uyelik).length],
                    ["Suç Duyurusu", raporVerisi.filter(i => i.suc_duyurusu?.yapildi).length],
                    ["Toplam Masraf", "₺" + raporVerisi.reduce((a, i) => a + (i.masraflar || []).reduce((b, m) => b + (+m.tutar || 0), 0), 0).toLocaleString()],
                  ].map(([l, v]) => (
                    <div key={l} style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 18, fontWeight: 700, color: SS.accent, fontFamily: "'Cormorant Garamond', serif" }}>{v}</div>
                      <div style={{ fontSize: 10.5, color: SS.muted }}>{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div style={{ padding: "16px 24px", borderTop: `1px solid ${SS.border}`, display: "flex", gap: 10, justifyContent: "flex-end", background: SS.bg, flexShrink: 0, flexWrap: "wrap" }}>
              <SBtn variant="ghost" small onClick={() => setRaporModal(false)}>İptal</SBtn>
              <SBtn variant="secondary" small onClick={() => exportExcel(raporVerisi, `ssport_rapor_${raporAy}${raporSecili.length > 0 ? "_secili" : ""}.csv`)}>
                📥 Excel (CSV) İndir
              </SBtn>
              <SBtn small onClick={() => exportPDF(raporVerisi)}>
                🖨 PDF Olarak Aç
              </SBtn>
            </div>
          </div>
        </div>
      )}

      {/* Dashboard Kartları */}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 20 }}>
        {[
          ["Aktif İhlal", aktifSayisi, SS.accent],
          ["Üyelik Yapıldı", uyelikSayisi, SS.green],
          ["Suç Duyurusu", sucDuyuruSayisi, SS.blue],
          ["7 Gün Bekleyen", yediGunBekleyenler.length, SS.gold],
        ].map(([l, v, color]) => (
          <div key={l} style={{ flex: 1, minWidth: 120, background: SS.card, borderRadius: 10, padding: "14px 18px", border: `1px solid ${SS.border}` }}>
            <div style={{ fontSize: 28, fontWeight: 700, color, fontFamily: "'Cormorant Garamond', serif", lineHeight: 1 }}>{v}</div>
            <div style={{ fontSize: 12, color: SS.muted, marginTop: 4 }}>{l}</div>
          </div>
        ))}
      </div>

      {/* 7 Gün Bekleyenler Paneli */}
      {yediGunBekleyenler.length > 0 && (
        <div style={{ background: "#1a1230", border: `1px solid ${SS.purple}`, borderRadius: 10, padding: "14px 18px", marginBottom: 18 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: SS.purple, marginBottom: 10 }}>🔔 7 Gün Cevap Bekleyenler</div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {yediGunBekleyenler.map(i => (
              <div key={i.id} onClick={() => { setSecili(i); setView("detay"); setDetayTab("bildirim"); }} style={{ padding: "8px 14px", borderRadius: 8, background: SS.card, border: `1px solid ${SS.purple}`, cursor: "pointer", fontSize: 12 }}>
                <div style={{ fontWeight: 600, color: "#fff" }}>{i.isletme}</div>
                <div style={{ color: SS.purple }}>{fmtDate(i.bildirim.hatirlatma_tarihi)} · {getDaysLeft(i.bildirim.hatirlatma_tarihi)} gün kaldı</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Pipeline Özet */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 18 }}>
        {PIPELINE_STAGES.map(s => {
          const c = ihlaller.filter(i => i.asama === s.key).length;
          return c > 0 ? (
            <button key={s.key} onClick={() => setFilterAsama(filterAsama === s.key ? "Tümü" : s.key)} style={{ display: "flex", alignItems: "center", gap: 5, padding: "4px 10px", borderRadius: 16, border: `1px solid ${s.color}`, background: filterAsama === s.key ? s.color : s.color + "15", cursor: "pointer", fontFamily: "inherit" }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: filterAsama === s.key ? "#fff" : s.color }}>{c}</span>
              <span style={{ fontSize: 11, color: filterAsama === s.key ? "#fff" : s.color }}>{s.label}</span>
            </button>
          ) : null;
        })}
        {filterAsama !== "Tümü" && <button onClick={() => setFilterAsama("Tümü")} style={{ padding: "4px 10px", borderRadius: 16, border: `1px solid ${SS.border}`, background: "transparent", color: SS.muted, fontSize: 11, cursor: "pointer" }}>✕ Temizle</button>}
      </div>

      {/* Arama */}
      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="İşletme, yetkili, adres..." style={{ padding: "7px 12px", borderRadius: 7, border: `1px solid ${SS.border}`, fontSize: 12.5, flex: 1, background: SS.card, color: SS.text, fontFamily: "inherit" }} />
      </div>

      {/* Tablo */}
      <div style={{ background: SS.card, borderRadius: 12, border: `1px solid ${SS.border}`, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1.2fr 1fr 1fr 1fr 80px", background: "#0d1520", borderBottom: `1px solid ${SS.border}`, padding: "9px 16px", gap: 10 }}>
          {["İşletme / Yetkili", "Adres", "Tespit", "Aşama", "Bildirim", "Delil", "Üyelik", "Masraf"].map(h => (
            <div key={h} style={{ fontSize: 10.5, fontWeight: 700, color: SS.muted, textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</div>
          ))}
        </div>
        {shown.length === 0 && <div style={{ padding: 28, textAlign: "center", color: SS.muted, fontSize: 13 }}>Kayıt bulunamadı.</div>}
        {shown.map((ihlal, i) => {
          const sc = stageColor(ihlal.asama);
          return (
            <div key={ihlal.id} onClick={() => { setSecili(ihlal); setView("detay"); setDetayTab("bildirim"); }} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1.2fr 1fr 1fr 1fr 80px", gap: 10, padding: "12px 16px", borderBottom: i < shown.length - 1 ? `1px solid ${SS.border}` : "none", cursor: "pointer" }}
              onMouseEnter={e => e.currentTarget.style.background = "#141f2e"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>{ihlal.isletme}</div>
                <div style={{ fontSize: 11, color: SS.muted }}>{ihlal.yetkili}</div>
              </div>
              <div style={{ fontSize: 12, color: SS.text, alignSelf: "center" }}>{ihlal.adres}</div>
              <div style={{ fontSize: 12, color: SS.muted, alignSelf: "center" }}>{fmtDate(ihlal.tespit_tarihi)}</div>
              <div style={{ alignSelf: "center" }}>
                <span style={{ fontSize: 10.5, padding: "3px 9px", borderRadius: 12, background: sc + "20", color: sc, fontWeight: 700, border: `1px solid ${sc}` }}>
                  {PIPELINE_STAGES.find(s => s.key === ihlal.asama)?.label}
                </span>
              </div>
              <div style={{ fontSize: 11.5, alignSelf: "center" }}>
                <span style={{ color: ihlal.bildirim.gonderildi ? SS.green : SS.gold }}>
                  {ihlal.bildirim.gonderildi ? "✓ Gönderildi" : "⏳ Bekliyor"}
                </span>
                <div style={{ fontSize: 10.5, color: SS.muted }}>{ihlal.bildirim.tur}</div>
              </div>
              <div style={{ fontSize: 11.5, alignSelf: "center", color: ihlal.delil.yapildi ? SS.green : SS.muted }}>
                {ihlal.delil.yapildi ? "✓ Yapıldı" : "—"}
              </div>
              <div style={{ fontSize: 11.5, alignSelf: "center", color: ihlal.anlasma.uyelik ? SS.green : ihlal.anlasma.yapildi ? SS.gold : SS.muted }}>
                {ihlal.anlasma.uyelik ? "✓ Üye" : ihlal.anlasma.yapildi ? "Görüşme" : "—"}
              </div>
              <div style={{ fontSize: 12, alignSelf: "center", color: (ihlal.masraflar?.length > 0) ? SS.gold : SS.muted, fontWeight: (ihlal.masraflar?.length > 0) ? 700 : 400 }}>
                {(ihlal.masraflar?.length > 0) ? `₺${(ihlal.masraflar.reduce((a, m) => a + (+m.tutar || 0), 0)).toLocaleString()}` : "—"}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState("anasayfa");
  const [dosyaAlt, setDosyaAlt] = useState(null);
  const [role, setRole] = useState("Yönetici");
  const [dosyalar, setDosyalar] = useState(initDosyalar);
  const [events, setEvents] = useState(initEvents);
  const [tasks, setTasks] = useState(initTasks);
  const [masraflar, setMasraflar] = useState(initMasraflar);

  const goTo = (k) => { setActive(k); if (k !== "dosyalar") setDosyaAlt(null); };
  const goDosya = (alt) => { setActive("dosyalar"); setDosyaAlt(alt); };

  return (
    <div style={{ display: "flex", fontFamily: "'DM Sans', 'Segoe UI', sans-serif", background: C.bg, minHeight: "100vh" }}>
      <FontLink />
      <Sidebar active={active} setActive={goTo} dosyaAlt={dosyaAlt} setDosyaAlt={goDosya} role={role} setRole={setRole} />
      <main style={{ flex: 1, padding: "28px 32px", overflowY: "auto", minWidth: 0 }}>
        {active === "anasayfa" && <AnaSayfa dosyalar={dosyalar} events={events} tasks={tasks} masraflar={masraflar} setTasks={setTasks} setDosyalar={setDosyalar} />}
        {active === "takvim" && <Takvim events={events} setEvents={setEvents} dosyalar={dosyalar} />}
        {active === "gorevler" && <Gorevler tasks={tasks} setTasks={setTasks} dosyalar={dosyalar} />}
        {active === "dosyalar" && <Dosyalar dosyalar={dosyalar} setDosyalar={setDosyalar} tasks={tasks} events={events} masraflar={masraflar} dosyaAlt={dosyaAlt} setDosyaAlt={setDosyaAlt} />}
        {active === "masraflar" && <Masraflar masraflar={masraflar} setMasraflar={setMasraflar} dosyalar={dosyalar} />}
        {active === "vekaletnameler" && <Vekaletnameler />}
        {active === "ssport" && <SSport />}
      </main>
    </div>
  );
}
