# Murat Efe Çamoğlu – Kişisel Portfolio Websitesi

Kişisel portfolyo web sitem. Next.js 14 ve Tailwind CSS kullanılarak geliştirilmiş, Vercel'e deploy edilmeye hazır, modern ve responsive bir portfolyo sitesi.

## 🔧 Kullanılan Teknolojiler

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/)
- **Animasyon**: [Framer Motion](https://www.framer.com/motion/)
- **Smooth Scroll**: [Lenis](https://lenis.darkroom.engineering/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fontlar**: Plus Jakarta Sans, Inter, JetBrains Mono (`next/font/google`)
- **Deployment**: [Vercel](https://vercel.com/)
- **Language**: TypeScript

## 📁 Proje Yapısı

```
Web-Sayfam/
├── app/
│   ├── layout.tsx          # Root layout, fontlar, SEO metadata
│   ├── page.tsx            # Ana sayfa (tüm bölümler)
│   ├── globals.css         # Global stiller + Tailwind
│   ├── icon.svg            # Favicon
│   └── apple-icon.png      # Apple touch icon
├── components/
│   ├── Navbar.tsx          # Sticky navbar + hamburger menü
│   ├── Hero.tsx            # Hero bölümü
│   ├── Marquee.tsx         # Kayan teknoloji şeridi
│   ├── Projects.tsx        # Projeler (yatay galeri)
│   ├── About.tsx           # Hakkımda
│   ├── Journey.tsx         # Deneyim & eğitim (timeline)
│   ├── Skills.tsx          # Yetenekler
│   ├── Certificates.tsx    # Sertifikalar
│   ├── Contact.tsx         # İletişim + footer
│   ├── Reveal.tsx          # Scroll ile beliren içerik sarmalayıcı
│   ├── BackToTop.tsx       # Yukarı çık butonu
│   └── motion/             # Animasyon bileşenleri
│       ├── SmoothScroll.tsx    # Lenis smooth scroll
│       ├── Preloader.tsx       # Açılış animasyonu
│       ├── Cursor.tsx          # Özel imleç
│       ├── ScrollProgress.tsx  # Scroll ilerleme çubuğu
│       ├── SplitText.tsx       # Harf/kelime bazlı metin animasyonu
│       ├── Magnetic.tsx        # Manyetik hover efekti
│       └── Counter.tsx         # Sayaç animasyonu
├── lib/
│   └── projects.ts         # Proje verileri (başlık, açıklama, etiketler, linkler)
├── public/
│   ├── cv.pdf              # CV dosyası
│   └── projects/           # Proje ekran görüntüleri
├── package.json
├── tailwind.config.ts
├── next.config.js
├── tsconfig.json
└── vercel.json
```

## 🚀 Yerel Kurulum

### Gereksinimler
- Node.js 18.17 veya üzeri
- npm 9 veya üzeri

### Adımlar

1. **Projeyi klonlayın:**
   ```bash
   git clone https://github.com/MuratEfeCamoglu/Web-Sayfam.git
   cd Web-Sayfam
   ```

2. **Bağımlılıkları yükleyin:**
   ```bash
   npm install
   ```

3. **Geliştirme sunucusunu başlatın:**
   ```bash
   npm run dev
   ```

4. Tarayıcıda açın: [http://localhost:3000](http://localhost:3000)

### Build (Production)

```bash
npm run build
npm start
```

## 🌐 Vercel'e Deploy

### Seçenek 1 – Vercel Dashboard (Önerilen)

1. [vercel.com](https://vercel.com) adresine gidip GitHub hesabınızla giriş yapın.
2. **"New Project"** butonuna tıklayın.
3. `Web-Sayfam` reposunu import edin.
4. Vercel otomatik olarak Next.js framework'ünü algılar.
5. **"Deploy"** butonuna tıklayın.

Vercel her `git push` işleminde otomatik olarak yeniden deploy yapar.

### Seçenek 2 – Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
```

## 📄 CV Dosyası Ekleme

CV'nizi PDF formatında `public/cv.pdf` olarak kaydedin. Site otomatik olarak bu dosyayı indirme butonuna bağlar.

## 🖼️ Proje Görselleri

Proje ekran görüntüleri `public/projects/` klasöründe tutulur ve `lib/projects.ts` içindeki `image` alanından referans verilir. Görseli olmayan projeler emoji posteriyle gösterilir.

## ✏️ İçerik Güncelleme

İçerikler ilgili component dosyalarından kolayca güncellenebilir:

| Bölüm | Dosya |
|---|---|
| Kişisel Bilgiler | `components/Hero.tsx` |
| Hakkımda | `components/About.tsx` |
| Teknoloji Şeridi | `components/Marquee.tsx` |
| Deneyim & Eğitim | `components/Journey.tsx` |
| Yetenekler | `components/Skills.tsx` |
| Projeler | `lib/projects.ts` (veri) · `components/Projects.tsx` (görünüm) |
| Sertifikalar | `components/Certificates.tsx` |
| İletişim | `components/Contact.tsx` |

## 📝 Lisans

Bu proje kişisel kullanım amaçlıdır.
