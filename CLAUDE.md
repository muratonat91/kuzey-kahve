# Kuzey Kahve (PRJ-001)

Mod: static. Uygulama kodu `app/` klasöründedir; npm komutlarını orada çalıştır.

## Kurallar
- Kullanıcıya asla soru sorma. Eksik detaylarda en mantıklı tasarım ve mimari varsayımı yap.
- Sadece bu proje klasörü içinde çalış; üst dizinlere veya .env şifrelerine dokunma.
- Bitirmeden önce `cd app && npm run build` komutunun hatasız çalıştığından emin ol.
- Gereksiz paket yükleme; minimum token ve temiz modüler kod yaz.
- Vite `base: './'` ayarını koru. Varlık ve API adreslerini göreli yaz (`api/...`, başında / yok); site hem kök domainde hem /preview/<slug>/ altında çalışır. Sayfa yönlendirmesi gerekirse hash (#/) kullan.
- localStorage ve cookie önizlemede kapalı olabilir; erişimi try/catch ile sar ve belleğe düş.
- Git commit atma; fabrika kendisi atar.
- İletişim/teklif formları için harici SMTP kurma; formu `/api/lead` ucuna JSON POST et (project_code: import.meta.env.VITE_PROJECT_CODE).
- Bu proje statiktir: sunucu kodu ekleme, çıktı `app/dist` klasörüdür.
- `src/main.jsx` içindeki ziyaret sayacını koru.
- Yanlış/uydurma iddia, sahte müşteri yorumu veya sahte istatistik yazma.
- Güvenlik başlıkları (CSP) açıktır: satır içi betik, dış adresten betik, eval, dangerouslySetInnerHTML ve innerHTML kullanma; koda gizli anahtar yazma. Yayından önce otomatik denetlenir.
- Proje kökündeki `README.md` sitenin GitHub'daki tanıtımıdır. Yoksa yaz, yaptığın değişiklik onu eskittiyse güncelle: `# Ad`, siteyi anlatan tek cümle, `![Ana sayfa](ekran.png)` (resmi fabrika koyar), "Neler var" maddeleri, klasörler ve çalıştırma. Sade Türkçe yaz; şifre, anahtar ve e-posta yazma.
