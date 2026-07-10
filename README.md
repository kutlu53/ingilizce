# İngilizce Çalışma — Çevrimdışı PWA (Kelime + YDS)

İki uygulama tek pakette, tamamen **çevrimdışı** çalışır:
- **Kelime Kartları** (`kelime.html`) — B1/B2/C1, Leitner tekrar sistemi
- **YDS Çalışma** (`yds.html`) — 10 soru türünde 1000+ özgün soru
- **Ana Menü** (`index.html`) — iki uygulama arasında geçiş

Uygulama içindeyken sol alttaki **◂ Menü** düğmesiyle ana menüye dönebilirsin.

---

## GitHub Pages'e yükleme (iPhone'da çevrimdışı için)

1. GitHub'da yeni bir depo oluştur (ör. `ingilizce`).
2. Bu klasördeki **tüm dosyaları** deponun köküne yükle
   (`index.html`, `kelime.html`, `yds.html`, `manifest.webmanifest`, `sw.js`, ikonlar).
3. **Settings → Pages** → Source: `Deploy from a branch` → Branch: `main` / `root` → Save.
4. Birkaç dakika sonra adresin şöyle olur:
   `https://KULLANICI_ADIN.github.io/ingilizce/`
5. iPhone'da **Safari** ile bu adresi aç → Paylaş → **Ana Ekrana Ekle**.
6. Bir kez internetle açıldıktan sonra uygulama çevrimdışı da çalışır.

> Not: Service worker yalnızca **https** (GitHub Pages dahil) veya `localhost` üzerinde çalışır.
> Dosyayı doğrudan çift tıklayarak (`file://`) açarsan çevrimdışı önbellek devreye girmez.

---

## Güncelleme yaparken

Herhangi bir dosyayı değiştirdiğinde `sw.js` içindeki `CACHE` sürümünü artır
(`ingilizce-v3` → `ingilizce-v4`). Böylece telefon eski önbelleği atıp yeni sürümü indirir.
