# LoLpedia - League of Legends Wiki

SE 3355 Web Programlama Midterm Projesi - Muhammed Alperen Bayındır

League of Legends için yaptığım Türkçe bir wiki sitesi. Şampiyonlar, eşyalar ve rünler Riot'un Data Dragon API'sinden çekiliyor.

- Site: https://lolpedia-alperen.netlify.app
- Kod: https://github.com/alperenbayndr/lol-wiki

## Sayfalar

- **Ana sayfa:** kısa tanıtım, güncel yama, günün şampiyonu, favoriler
- **Şampiyonlar** (`/champions`): arama, sınıf ve zorluk filtresi, sıralama, "daha fazla yükle"
- **Şampiyon detayı** (`/champions/:id`): hikaye, yetenekler, seviyeye göre statlar, ipuçları, benzer şampiyonlar
- **Eşyalar** (`/items`): arama, kategori ve seviye filtresi, fiyata göre sıralama
- **Eşya detayı** (`/items/:id`): açıklama, fiyat, hangi eşyalardan yapıldığı ve neye dönüştüğü
- **Rünler** (`/runes`): rün ağaçları, isim ya da etkiye göre arama
- **Rün ağacı** (`/runes/:treeId`): ağaçtaki bütün rünler
- **Karşılaştır** (`/compare`): iki şampiyonun statlarını seçilen seviyede yan yana gösterir

## Ekstra özellikler

- Favori şampiyonlar (localStorage'a kaydediliyor)
- Statlar için 1-18 seviye kaydırıcısı (Riot'un stat büyüme formülüyle hesaplanıyor)
- Şampiyon karşılaştırma
- Filtreler URL'de tutuluyor, sayfa yenilenince veya geri gelince kaybolmuyor
- Rastgele şampiyon butonu
- Yükleniyor ve hata mesajları, hata olunca "Tekrar dene" butonu
- Yardımcı fonksiyonlar için testler (Vitest)

## Kullanılanlar

- React + Vite
- React Router
- Tailwind CSS
- Vitest
- Riot Data Dragon API: https://developer.riotgames.com/docs/lol#data-dragon

## Çalıştırma

```
npm install
npm run dev
npm test
```

## Klasör yapısı

```
src/
  services/api.js   -> API istekleri
  hooks/            -> useFetch, useUrlFilters
  context/          -> favoriler
  utils/            -> filtreleme ve hesaplama fonksiyonları + testleri
  data/             -> kendi oyuncu notlarım
  components/       -> layout, ui, champions, items, runes bileşenleri
  pages/            -> sayfalar
```

## Kaynaklar

- React dokümantasyonu: https://react.dev
- React Router dokümantasyonu: https://reactrouter.com
- Tailwind dokümantasyonu: https://tailwindcss.com/docs
- Geliştirirken yapay zeka asistanından (Claude) yardım aldım.

LoLpedia, Riot Games tarafından onaylanmamıştır. League of Legends ve Riot Games, Riot Games, Inc.'in ticari markalarıdır.
