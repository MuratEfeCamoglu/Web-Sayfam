// Project data — sourced from the READMEs on github.com/MuratEfeCamoglu.
// `status` is taken from each repo's README: "geliştiriliyor" / MVP / open roadmap → 'wip'.

export type Category = 'mobil' | 'web' | 'veri'

export const categoryLabels: Record<Category, string> = {
  mobil: 'Mobil',
  web: 'Web & Backend',
  veri: 'Veri & Yapay Zekâ',
}

export interface SubProject {
  title: string
  description: string
  live: string
  github: string
  image: string
}

export interface FeaturedProject {
  slug: string
  title: string
  tagline: string
  description: string
  proof: string[] // short, measurable facts from the README
  tags: string[]
  category: Category
  github: string
  live?: string
  image?: string // optional — cards without a screenshot get an emoji poster
  imageSize?: [number, number] // intrinsic width × height, so the whole image can be shown uncropped
  emoji: string
  // 'browser' = wide desktop screenshot, 'phone' = tall mobile screenshot, 'banner' = ready-made graphic
  frame: 'browser' | 'phone' | 'banner'
  subProjects?: SubProject[] // smaller projects that live inside this one (same repo / same site)
  award?: string
  completed: string // completion month (from the repo's last push)
}

// Completed flagship projects, newest first
export const featuredProjects: FeaturedProject[] = [
  {
    slug: 'nba-projeleri',
    emoji: '🏀',
    title: 'NBA Projeleri',
    tagline: 'Veri analizi, fantezi değerleme ve tahmin oyunu tek sitede',
    description:
      'Ana proje “NBA Üçlük Devrimi”: 26 sezonluk veriden üçlüğün oyunu nasıl değiştirdiğini anlatan analiz (doğal deney, KMeans oyuncu tipleri, SHAP’lı LightGBM). Aynı sitede NBA Günlüğü ve iki alt proje yayında.',
    proof: ['3PAr %17,0 → %41,5', '26 sezon', '2 alt proje'],
    tags: ['Python', 'pandas', 'LightGBM', 'SHAP', 'TypeScript', 'Vite'],
    category: 'veri',
    github: 'https://github.com/MuratEfeCamoglu/NbaBlogWebiste',
    live: 'https://nbablogwebsite.vercel.app/',
    image: '/projects/nba-projeleri.jpg',
    imageSize: [1440, 900],
    frame: 'browser',
    completed: 'Aralık 2026',
    subProjects: [
      {
        title: 'Fantezi 9-Cat',
        description: '582 oyuncunun 9-cat lig değeri, z-skorla 0–100',
        live: 'https://nbablogwebsite.vercel.app/fantezi/index.html',
        github: 'https://github.com/MuratEfeCamoglu/NbaBlogWebiste/tree/main/projeler/fantezi',
        image: '/projects/nba-fantezi.jpg',
      },
      {
        title: 'Alt / Üst',
        description: 'Sezon öncesi sıralama ve galibiyet baremi tahmin oyunu',
        live: 'https://nbablogwebsite.vercel.app/altust',
        github: 'https://github.com/MuratEfeCamoglu/NbaBlogWebiste/tree/main/projeler/altust',
        image: '/projects/nba-altust.jpg',
      },
    ],
  },
  {
    slug: 'tolgaotoboya',
    emoji: '🚗',
    title: 'Tolga Oto Boya',
    tagline: 'Oto boya atölyesi için kurumsal web sitesi',
    description:
      'Aydın’daki bir oto boya atölyesinin modern, animasyonlu tek sayfalık sitesi: hizmetler, tanıtım videosu, filtrelenebilir galeri ve lightbox, anlık “şu an açığız” durumu ve tek dokunuşla arama. Telefona göre ayrı tasarlandı.',
    proof: ['Gerçek müşteri', 'Galeri + lightbox', 'Mobil öncelikli'],
    tags: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    category: 'web',
    github: 'https://github.com/MuratEfeCamoglu/TolgaOtoBoya-Website',
    live: 'https://tolgaotoboya.vercel.app',
    image: '/projects/tolgaotoboya.jpg',
    imageSize: [1440, 900],
    frame: 'browser',
    completed: 'Aralık 2026',
  },
  {
    slug: 'kariyerai',
    emoji: '🧠',
    title: 'KariyerAI',
    tagline: 'Yapay zekâ destekli, kanıta dayalı CV değerlendirme',
    description:
      'İK ekipleri için CV’leri (PDF/DOCX) okuyup ilan kriterleriyle karşılaştıran ve her adaya 0–100 arası, kalem kalem gerekçelendirilmiş uyum puanı veren araç. Her “karşılandı” kararının yanında CV’den birebir alıntı bulunur; son kararı her zaman İK uzmanı verir.',
    proof: ['p95 129 ms liste', '%100 ayrıştırma', '0–100 uyum puanı'],
    tags: ['Python', 'FastAPI', 'React 19', 'TypeScript', 'Tailwind CSS', 'Gemini'],
    category: 'veri',
    github: 'https://github.com/MuratEfeCamoglu/KariyerAI',
    live: 'https://kariyerai-ul3i.onrender.com',
    image: '/projects/kariyerai.jpg',
    imageSize: [1440, 900],
    frame: 'browser',
    completed: 'Ekim 2026',
  },
  {
    slug: 'eventticketing',
    emoji: '🎟️',
    title: 'EventTicketing',
    tagline: 'Eşzamanlılığa dayanıklı etkinlik & bilet rezervasyon API’si',
    description:
      'Kullanıcı etkinlik arar, koltuğu 10 dakika tutar, ödeme yapar ve QR kodlu bilet alır. Eşzamanlı koltuk alımı, idempotent ödeme ve zaman aşımına uğrayan rezervasyonlar 50 paralel istekli testlerle kanıtlandı. React ön yüzünde 5.000 koltuklu salon haritası.',
    proof: ['50 paralel istek × 10 tur', '5.000 koltuk ~1,2 sn', 'CI + k6 yük testi'],
    tags: ['.NET 10', 'ASP.NET Core', 'PostgreSQL', 'Redis', 'RabbitMQ', 'React'],
    category: 'web',
    github: 'https://github.com/MuratEfeCamoglu/EventTicketing',
    live: 'https://event-ticketing-alpha-seven.vercel.app',
    image: '/projects/eventticketing.jpg',
    imageSize: [1414, 884],
    frame: 'browser',
    completed: 'Ekim 2026',
  },
  {
    slug: 'onephoto',
    emoji: '📷',
    title: 'OnePhoto',
    tagline: 'Hayatın, günde tek kare',
    description:
      'Her gün tek bir fotoğrafla ay ay takvimde görsel bir zaman çizelgesi. Kategori ve günün notu, galeri süzgeci, açık/koyu tema ve günlük hatırlatma. Tamamen çevrimdışı; release APK’da internet izni bile yok.',
    proof: ['238 test', '0 ağ isteği', 'TR · EN'],
    tags: ['Flutter', 'Dart', 'Android', 'iOS'],
    category: 'mobil',
    github: 'https://github.com/MuratEfeCamoglu/OnePhotoApp',
    image: '/projects/onephoto.png',
    imageSize: [1176, 992],
    frame: 'banner',
    completed: 'Ekim 2026',
  },
  {
    slug: 'ceptestaj',
    emoji: '📓',
    title: 'Cepte Staj',
    tagline: 'Stajyerler için offline-first staj defteri',
    description:
      'Gün içinde hızlıca not al, resmi defteri dakikalar içinde PDF / Word olarak çıkar. Resmi defter ile kişisel “Günlüğüm” mimari bir kuralla ayrılır: günlük asla dışa aktarılmaz. Hesap, sunucu ve reklam yok.',
    proof: ['PDF + Word çıktı', '0 sunucu', 'TR · EN'],
    tags: ['Flutter', 'Dart', 'PDF', 'Offline-first'],
    category: 'mobil',
    github: 'https://github.com/MuratEfeCamoglu/CepteStaj',
    image: '/projects/ceptestaj.png',
    imageSize: [1024, 500],
    frame: 'banner',
    completed: 'Ekim 2026',
  },
  {
    slug: 'kutuphane',
    emoji: '📚',
    title: 'KutuphaneApi',
    tagline: 'Kütüphane yönetim REST API’si + web arayüzü',
    description:
      'Yazar, kategori, kitap, üye ve ödünç/iade işlemlerini iş kurallarıyla yöneten API. Gecikmiş ödüncü olan üyeye kitap verilmez (409), müsait kopya her sorguda hesaplanır. Arayüzde kural testlerini adım adım koşturan senaryo ekranı.',
    proof: ['Scalar + OpenAPI', 'İş kuralı testleri', 'EF Core'],
    tags: ['.NET 10', 'ASP.NET Core', 'EF Core', 'SQLite'],
    category: 'web',
    github: 'https://github.com/MuratEfeCamoglu/KutuphaneApi2',
    image: '/projects/kutuphane.jpg',
    imageSize: [1536, 730],
    frame: 'browser',
    completed: 'Ekim 2026',
  },
  {
    slug: 'sleepapp',
    emoji: '😴',
    title: 'Uyku — SleepApp',
    tagline: 'Sakin, reklamsız uyku & toparlanma takipçisi',
    description:
      'Uyku süresi, tahmini evreler ve kalite takibi; akşam rutini, akıllı alarm penceresi ve haftalık rapor. Veriler yalnızca cihazda tutulur.',
    proof: ['Riverpod 3', 'Veri yalnızca cihazda', 'Açık · koyu tema'],
    tags: ['Flutter', 'Riverpod', 'go_router', 'Offline'],
    category: 'mobil',
    github: 'https://github.com/MuratEfeCamoglu/SleepApp',
    image: '/projects/sleepapp.png',
    imageSize: [780, 1688],
    frame: 'phone',
    completed: 'Eylül 2026',
  },
  {
    slug: 'restaurant',
    emoji: '🍋',
    title: 'Limon & Zeytin',
    tagline: 'Restoran adisyon uygulaması ve REST API’si',
    description:
      'Masa → mutfak → hesap → ödeme döngüsünü tek uygulamadan yönetir. Garson ve mutfak ekranları anlık senkronize; arka uç Dart (shelf) ile yazıldı, veriler SQLite’ta.',
    proof: ['Garson + mutfak', 'REST API', 'SQLite'],
    tags: ['Flutter', 'Dart (shelf)', 'REST API', 'SQLite'],
    category: 'mobil',
    github: 'https://github.com/MuratEfeCamoglu/RestaurantApp',
    image: '/projects/restaurant.png',
    imageSize: [780, 1688],
    frame: 'phone',
    completed: 'Eylül 2026',
  },
  {
    slug: 'saglikla',
    emoji: '🏥',
    title: 'Sağlıkla',
    tagline: 'Diyabet ve çölyak için yapay zekâ destekli sağlık asistanı',
    description:
      'OpenFoodFacts ile barkod tarama ve Gemini ile görsel besin analizi. BanüJam 2 – AppJam Hackathon’unda 10Byte ekibiyle 48 saatte geliştirildi.',
    proof: ['48 saat', 'Hackathon 2.si', 'Barkod + Gemini'],
    tags: ['Flutter', 'Firebase', 'Gemini AI', 'OpenFoodFacts'],
    category: 'mobil',
    github: 'https://github.com/MuratEfeCamoglu/Saglikla-App',
    image: '/projects/saglikla.jpg',
    imageSize: [472, 1024],
    frame: 'phone',
    award: 'Hackathon 2.liği',
    completed: 'Aralık 2025',
  },
]

export interface SmallProject {
  emoji: string
  title: string
  description: string
  tech: string
  category: Category
  github: string
  live?: string
}

// Other finished projects, shown as compact cards
export const otherProjects: SmallProject[] = [
  {
    emoji: '🏀',
    title: 'NBA Games',
    description: 'Gerçek NBA verisiyle 6 bilgi oyunu, Daily Challenge ve liderlik tablosu',
    tech: 'Next.js 16, React 19, Prisma, Turso',
    category: 'web',
    github: 'https://github.com/MuratEfeCamoglu/NbaGamesApp',
    live: 'https://nba-games-app.vercel.app',
  },
  {
    emoji: '🥗',
    title: 'Denge — EatWellApp',
    description: 'Türk mutfağını tanıyan kalori ve beslenme takibi',
    tech: 'Flutter, Provider, Google ML Kit',
    category: 'mobil',
    github: 'https://github.com/MuratEfeCamoglu/EatWellApp',
  },
  {
    emoji: '🛒',
    title: 'Arda Tedarik',
    description: 'Savunma elektroniği için B2B e-ticaret uygulaması',
    tech: 'Flutter, Provider',
    category: 'mobil',
    github: 'https://github.com/MuratEfeCamoglu/E-commerce-App',
  },
  {
    emoji: '🏺',
    title: 'SavingsJarApp',
    description: 'Hedef odaklı sanal “kavanozlar” ile birikim takibi',
    tech: 'Flutter, Firebase',
    category: 'mobil',
    github: 'https://github.com/MuratEfeCamoglu/SavingsJarApp',
  },
  {
    emoji: '📊',
    title: 'Expense Tracker',
    description: 'Kategorili harcama takibi ve aylık grafik analizi',
    tech: 'Flutter, Isar, fl_chart',
    category: 'mobil',
    github: 'https://github.com/MuratEfeCamoglu/Expense-Tracker',
  },
  {
    emoji: '📝',
    title: 'ToDo App',
    description: 'Kategori ve takvim görünümlü yapılacaklar listesi',
    tech: 'Flutter',
    category: 'mobil',
    github: 'https://github.com/MuratEfeCamoglu/ToDo-App',
  },
  {
    emoji: '🛍️',
    title: 'Minimal Shop',
    description: 'Provider mimarisiyle ürün listeleme ve sepet',
    tech: 'Flutter, Provider',
    category: 'mobil',
    github: 'https://github.com/MuratEfeCamoglu/Shoping_app',
  },
  {
    emoji: '🌐',
    title: 'Web-Sayfam',
    description: 'Bu portfolyo sitesi',
    tech: 'Next.js 14, Tailwind CSS',
    category: 'web',
    github: 'https://github.com/MuratEfeCamoglu/Web-Sayfam',
    live: 'https://muratefecamoglu.vercel.app',
  },
]

// Projects still under development — shown last, visually de-emphasized
export const wipProjects: SmallProject[] = [
  {
    emoji: '📺',
    title: 'Sezonluk',
    description: 'Türkçe dizi takip uygulaması (MVP)',
    tech: 'Flutter, Riverpod, Supabase, TMDB',
    category: 'mobil',
    github: 'https://github.com/MuratEfeCamoglu/Series-Time',
  },
  {
    emoji: '📡',
    title: 'Serial Bluetooth Terminal',
    description: 'Bluetooth Classic & BLE seri terminal',
    tech: 'Flutter, BLE',
    category: 'mobil',
    github: 'https://github.com/MuratEfeCamoglu/Serial_Bluetooth_Terminal',
  },
  {
    emoji: '☁️',
    title: 'Skycast Weather',
    description: 'Grafikli, çok konumlu hava durumu',
    tech: 'Flutter, OpenWeatherMap',
    category: 'mobil',
    github: 'https://github.com/MuratEfeCamoglu/Skycast-App',
  },
  {
    emoji: '🏠',
    title: 'FamilyTrackApp',
    description: 'Özel günler ve anılar için hafıza defteri',
    tech: 'Flutter, Firebase, BLoC',
    category: 'mobil',
    github: 'https://github.com/MuratEfeCamoglu/FamilyTrackApp',
  },
]

export const completedCount = featuredProjects.length + otherProjects.length
