# 🏠 Kapı No: 5 - wacrm (WhatsApp CRM)

- **Kimlik (ID):** `wacrm`
- **Tahsis Edilen Port:** `3005`
- **Kategori:** WhatsApp CRM & Otomasyon Platformu
- **Köy Konumu:** `houses/wacrm/`
- **Teknoloji:** Next.js 16 + React 19 + TypeScript + Tailwind v4 + Supabase + Meta Cloud API
- **Yerel Adres:** <http://localhost:3005>
- **Durum:** ✅ **Köy Kütüğüne Yerleşti (Meta Webhook Ayarı Bekleniyor)**

---

### 🚀 Hızlı Başlatma (HUB Üzerinden):
Hub kök dizinindeyken:
- Geliştirme sunucusunu başlatmak için: `npm run wacrm:dev` (Port `:3005` üzerinde ayağa kalkar)
- Testleri çalıştırmak için: `npm run wacrm:test`
- Derlemek için: `npm run wacrm:build`

---

### 🔧 Kurulum Notları:
- Yerel Supabase değişkenleri `.env.local` içinde tanımlıdır; örnek şablon `.env.example` (ve `.env.local.example`) dosyalarındadır.
- Canlı Meta Cloud API webhook imzalama doğrulaması için `.env.local` içine gerçek `META_APP_SECRET` (ve şablon görseli için `META_APP_ID`) girilmelidir.
