# Hub’da wacrm

wacrm, Hub’ın beşinci hanesi olarak yerel ağ arayüzü 127.0.0.1 üzerinde 3005 numaralı portu kullanır. Hub dashboard’u 3100 numaralı portta çalışır. Komutları Hub veya wacrm proje dizininde çalıştırın.

## Başlatma

Hub dizininde Node 26 ile `npm run dashboard` çalıştırın. Ayrı terminalde `node scripts/muhtar.js baslat wacrm`, `node scripts/muhtar.js durum wacrm` veya `node scripts/muhtar.js durdur wacrm` kullanın. Dashboard kartı da aynı işlemleri yapar.

Bağımsız geliştirme için wacrm dizininde `npm install` ve `npm run dev -- --hostname 127.0.0.1 --port 3005` çalıştırın. Supabase anahtarları boşsa tarayıcıda bağlantı bekleniyor ekranı açılır.

## Supabase

wacrm için ayrı bir Supabase projesi oluşturun. `.env.local` içinde `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` ve yalnız sunucuda kullanılan `SUPABASE_SERVICE_ROLE_KEY` değerlerini girin. `ENCRYPTION_KEY` için 32 kriptografik rastgele baytı 64 karakterli hex olarak üretip güvenli biçimde saklayın. Yerel Auth site adresini `http://localhost:3005` olarak tanımlayın ve kullanacağınız dönüş adreslerini Supabase Auth izin listesine ekleyin.

wacrm dizininden Supabase CLI ile aşağıdaki sırayı uygulayın. Proje referansının yeni CRM projesine ait olduğunu doğrulayın.

```sh
npx supabase login
npx supabase link --project-ref <CRM_PROJE_REFERANSI>
npx supabase db push --dry-run
npx supabase db push
npx supabase migration list
```

Geçişler `supabase/migrations/` dizininde sıralıdır. Yerel prova için Docker açıkken `npx supabase start` kullanılabilir. Uzak geçişleri yerel prova tamamlandıktan sonra uygulayın. Ayarları girdikten sonra wacrm’i yeniden başlatın ve CRM hesabıyla oturum açın.

## WhatsApp bağlantısı

İşletme doğrulaması tamamlanınca Meta’da mevcut Business uygulamasıyla birlikte kullanım desteğinin bu numara ve işletme için uygun olduğunu doğrulayın. Geçerli yöntem doğrulandıktan sonra aşağıdaki bilgileri hazırlayın.

- `.env.local` içinde Meta uygulamasının `META_APP_SECRET` değeri. Görsel başlıklı mesaj şablonları için ayrıca `META_APP_ID`.
- wacrm’de **Settings → WhatsApp connection** ekranında Phone Number ID, WABA ID, uygun izinleri olan System User erişim token’ı ve webhook doğrulama token’ı. Kayıt akışı gerektiriyorsa iki adımlı doğrulama PIN’i.
- Meta’da HTTPS callback adresi `https://<crm-alan-adi>/api/whatsapp/webhook`, aynı doğrulama token’ı ve `messages` aboneliği. `NEXT_PUBLIC_SITE_URL` değerini yayın adresine güncelleyin.

Bu projede gerçek numara için kayıt veya Meta webhook işlemi başlatılmadı. Kimlik bilgilerini sadece yerel ayar dosyasına veya ilgili yönetim paneline girin.

## Docker

Yerel dev sunucusunu durdurduktan sonra bu dizinde `docker compose --env-file .env.local config --quiet` ve `docker compose --env-file .env.local up --build -d` çalıştırın. Compose varsayılan olarak 127.0.0.1:3005’i konteynerin 3000 numaralı portuna eşler. Supabase public ayarlarını değiştirince imajı tekrar derleyin. Durdurmak için `docker compose --env-file .env.local down` kullanın.
