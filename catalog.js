// Katalog lengkap 63 Font (#01-#63) & 8 Style (S01-S08) sesuai Katalog Sticker UV

const FONT_CATEGORIES = [
  { id: 'all', name: 'Semua (63)', icon: '✨' },
  { id: 'script', name: 'Script & Kaligrafi', icon: '✒️' },
  { id: 'brush', name: 'Brush & Retro', icon: '🖌️' },
  { id: 'handwriting', name: 'Handwriting', icon: '✏️' },
  { id: 'cute', name: 'Bold & Cute', icon: '🍬' },
  { id: 'sporty', name: 'Sporty & Racing', icon: '⚡' },
  { id: 'vintage', name: 'Dekoratif & Unik', icon: '🎭' },
  { id: 'luxury', name: 'Luxury & Serif', icon: '👑' },
  { id: 'modern', name: 'Modern Clean', icon: '💎' }
];

const FONTS_CATALOG = [
  // 1. Script & Kaligrafi Elegan (#01-#08)
  { code: '#01', name: 'Allura', category: 'script', family: "'Allura', cursive", weight: 400 },
  { code: '#02', name: 'Dancing Script SemiBold', category: 'script', family: "'Dancing Script', cursive", weight: 600 },
  { code: '#03', name: 'Berkshire Swash', category: 'script', family: "'Berkshire Swash', cursive", weight: 400 },
  { code: '#04', name: 'Great Vibes', category: 'script', family: "'Great Vibes', cursive", weight: 400 },
  { code: '#05', name: 'Alex Brush', category: 'script', family: "'Alex Brush', cursive", weight: 400 },
  { code: '#06', name: 'Parisienne', category: 'script', family: "'Parisienne', cursive", weight: 400 },
  { code: '#07', name: 'Italianno', category: 'script', family: "'Italianno', cursive", weight: 400 },
  { code: '#08', name: 'Yellowtail', category: 'script', family: "'Yellowtail', cursive", weight: 400 },

  // 2. Brush & Retro Script (#09-#15)
  { code: '#09', name: 'Lobster', category: 'brush', family: "'Lobster', cursive", weight: 400 },
  { code: '#10', name: 'Pacifico', category: 'brush', family: "'Pacifico', cursive", weight: 400 },
  { code: '#11', name: 'Kaushan Script', category: 'brush', family: "'Kaushan Script', cursive", weight: 400 },
  { code: '#12', name: 'Courgette', category: 'brush', family: "'Courgette', cursive", weight: 400 },
  { code: '#13', name: 'Sacramento', category: 'brush', family: "'Sacramento', cursive", weight: 400 },
  { code: '#14', name: 'Caveat Brush', category: 'brush', family: "'Caveat Brush', cursive", weight: 400 },
  { code: '#15', name: 'Satisfy', category: 'brush', family: "'Satisfy', cursive", weight: 400 },

  // 3. Handwriting & Tulisan Tangan (#16-#21)
  { code: '#16', name: 'Comic Neue Bold', category: 'handwriting', family: "'Comic Neue', cursive", weight: 700 },
  { code: '#17', name: 'Patrick Hand', category: 'handwriting', family: "'Patrick Hand', cursive", weight: 400 },
  { code: '#18', name: 'Kalam Bold', category: 'handwriting', family: "'Kalam', cursive", weight: 700 },
  { code: '#19', name: 'Indie Flower', category: 'handwriting', family: "'Indie Flower', cursive", weight: 400 },
  { code: '#20', name: 'Shadows Into Light', category: 'handwriting', family: "'Shadows Into Light', cursive", weight: 400 },
  { code: '#21', name: 'Homemade Apple', category: 'handwriting', family: "'Homemade Apple', cursive", weight: 400 },

  // 4. Bold, Cute & Bubble Rounded (#22-#31)
  { code: '#22', name: 'Coiny', category: 'cute', family: "'Coiny', cursive", weight: 400 },
  { code: '#23', name: 'Fredoka Bold', category: 'cute', family: "'Fredoka', sans-serif", weight: 700 },
  { code: '#24', name: 'Lilita One', category: 'cute', family: "'Lilita One', cursive", weight: 400 },
  { code: '#25', name: 'Chewy', category: 'cute', family: "'Chewy', cursive", weight: 400 },
  { code: '#26', name: 'Sniglet ExtraBold', category: 'cute', family: "'Sniglet', cursive", weight: 800 },
  { code: '#27', name: 'Luckiest Guy', category: 'cute', family: "'Luckiest Guy', cursive", weight: 400 },
  { code: '#28', name: 'Titan One', category: 'cute', family: "'Titan One', cursive", weight: 400 },
  { code: '#29', name: 'Nunito ExtraBold', category: 'cute', family: "'Nunito', sans-serif", weight: 800 },
  { code: '#30', name: 'Righteous', category: 'cute', family: "'Righteous', sans-serif", weight: 400 },
  { code: '#31', name: 'Modak', category: 'cute', family: "'Modak', cursive", weight: 400 },

  // 5. Sporty, Racing & Futuristik (#32-#39)
  { code: '#32', name: 'Chakra Petch Bold', category: 'sporty', family: "'Chakra Petch', sans-serif", weight: 700 },
  { code: '#33', name: 'Orbitron ExtraBold', category: 'sporty', family: "'Orbitron', sans-serif", weight: 800 },
  { code: '#34', name: 'Racing Sans One', category: 'sporty', family: "'Racing Sans One', sans-serif", weight: 400 },
  { code: '#35', name: 'Graduate', category: 'sporty', family: "'Graduate', serif", weight: 400 },
  { code: '#36', name: 'Black Ops One', category: 'sporty', family: "'Black Ops One', sans-serif", weight: 400 },
  { code: '#37', name: 'Teko Bold', category: 'sporty', family: "'Teko', sans-serif", weight: 700 },
  { code: '#38', name: 'Russo One', category: 'sporty', family: "'Russo One', sans-serif", weight: 400 },
  { code: '#39', name: 'Anton', category: 'sporty', family: "'Anton', sans-serif", weight: 400 },

  // 6. Dekoratif, Vintage & Unik (#40-#49)
  { code: '#40', name: 'Rye', category: 'vintage', family: "'Rye', serif", weight: 400 },
  { code: '#41', name: 'Spicy Rice', category: 'vintage', family: "'Spicy Rice', cursive", weight: 400 },
  { code: '#42', name: 'Cinzel Decorative Bold', category: 'vintage', family: "'Cinzel Decorative', serif", weight: 700 },
  { code: '#43', name: 'Limelight', category: 'vintage', family: "'Limelight', sans-serif", weight: 400 },
  { code: '#44', name: 'UnifrakturMaguntia', category: 'vintage', family: "'UnifrakturMaguntia', serif", weight: 400 },
  { code: '#45', name: 'Uncial Antiqua', category: 'vintage', family: "'Uncial Antiqua', serif", weight: 400 },
  { code: '#46', name: 'Creepster', category: 'vintage', family: "'Creepster', cursive", weight: 400 },
  { code: '#47', name: 'Mystery Quest', category: 'vintage', family: "'Mystery Quest', cursive", weight: 400 },
  { code: '#48', name: 'Bungee', category: 'vintage', family: "'Bungee', sans-serif", weight: 400 },
  { code: '#49', name: 'Bungee Shade', category: 'vintage', family: "'Bungee Shade', sans-serif", weight: 400 },

  // 7. Luxury, Monogram & Serif (#50-#56)
  { code: '#50', name: 'Playfair Display Bold', category: 'luxury', family: "'Playfair Display', serif", weight: 700 },
  { code: '#51', name: 'Bodoni Moda Bold', category: 'luxury', family: "'Bodoni Moda', serif", weight: 700 },
  { code: '#52', name: 'Bree Serif', category: 'luxury', family: "'Bree Serif', serif", weight: 400 },
  { code: '#53', name: 'Cinzel Bold', category: 'luxury', family: "'Cinzel', serif", weight: 700 },
  { code: '#54', name: 'Cormorant Garamond Bold', category: 'luxury', family: "'Cormorant Garamond', serif", weight: 700 },
  { code: '#55', name: 'Abril Fatface', category: 'luxury', family: "'Abril Fatface', serif", weight: 400 },
  { code: '#56', name: 'Arvo Bold', category: 'luxury', family: "'Arvo', serif", weight: 700 },

  // 8. Modern Clean & Minimalis (#57-#63)
  { code: '#57', name: 'Montserrat ExtraBold', category: 'modern', family: "'Montserrat', sans-serif", weight: 800 },
  { code: '#58', name: 'Dosis Bold', category: 'modern', family: "'Dosis', sans-serif", weight: 700 },
  { code: '#59', name: 'Questrial', category: 'modern', family: "'Questrial', sans-serif", weight: 400 },
  { code: '#60', name: 'Open Sans Bold', category: 'modern', family: "'Open Sans', sans-serif", weight: 700 },
  { code: '#61', name: 'Archivo Black', category: 'modern', family: "'Archivo Black', sans-serif", weight: 400 },
  { code: '#62', name: 'Outfit ExtraBold', category: 'modern', family: "'Outfit', sans-serif", weight: 800 },
  { code: '#63', name: 'JetBrains Mono Bold', category: 'modern', family: "'JetBrains Mono', monospace", weight: 700 }
];

const STYLES_CATALOG = [
  {
    code: 'S01',
    name: 'Polos Solid Minimalis',
    desc: '1 warna solid bersih tanpa garis tepi — simpel & elegan',
    badgeColor: '#ec4899'
  },
  {
    code: 'S02',
    name: 'Single Offset Contour',
    desc: 'Offset contour putih tebal (gaya stiker die-cut paling laris!)',
    badgeColor: '#f97316'
  },
  {
    code: 'S03',
    name: 'Double Offset Contour',
    desc: 'Contour 2 lapis (putih + warna kontras) — super pop & tebal',
    badgeColor: '#8b5cf6'
  },
  {
    code: 'S04',
    name: 'Efek 3D Extrude Pop',
    desc: 'Bayangan blok 3D tebal — berdimensi & mencolok',
    badgeColor: '#0ea5e9'
  },
  {
    code: 'S05',
    name: 'Gradasi Pelangi + Contour',
    desc: 'Gradasi multi-warna custom titik & arah + contour putih',
    badgeColor: '#10b981'
  },
  {
    code: 'S06',
    name: 'Isi Foto / Pemandangan',
    desc: 'Foto / gambar custom di dalam huruf + contour putih',
    badgeColor: '#d946ef'
  },
  {
    code: 'S07',
    name: 'Color Mix Per Huruf',
    desc: 'Warna-warni satuan per huruf (bisa atur tiap huruf!) + contour',
    badgeColor: '#f59e0b'
  },
  {
    code: 'S08',
    name: 'Sticker Badge Pill',
    desc: 'Bingkai kapsul warna adaptif + contour putih — rapi & estetik',
    badgeColor: '#14b8a6'
  }
];

const SOLID_COLORS = [
  { name: 'Pink Fuchsia', value: '#e11d74' },
  { name: 'Merah Cerah', value: '#ef4444' },
  { name: 'Oranye Pop', value: '#f97316' },
  { name: 'Kuning Emas', value: '#eab308' },
  { name: 'Hijau Emerald', value: '#10b981' },
  { name: 'Biru Langit', value: '#0ea5e9' },
  { name: 'Biru Royal', value: '#2563eb' },
  { name: 'Ungu Violet', value: '#7c3aed' },
  { name: 'Hitam Pekat', value: '#111827' },
  { name: 'Putih Bersih', value: '#ffffff' },
  { name: 'Rose Pastel', value: '#fb7185' },
  { name: 'Tosca Mint', value: '#14b8a6' }
];

const OUTLINE_COLORS = [
  { name: 'Ungu Gelap', value: '#4c1d95' },
  { name: 'Hitam Navy', value: '#0f172a' },
  { name: 'Pink Neon', value: '#db2777' },
  { name: 'Biru Tua', value: '#1d4ed8' },
  { name: 'Merah Marun', value: '#991b1b' },
  { name: 'Hijau Tua', value: '#065f46' },
  { name: 'Oranye Tua', value: '#c2410c' },
  { name: 'Emas', value: '#ca8a04' }
];

const GRADIENT_PRESETS = [
  {
    id: 'rainbow-bright',
    name: 'Pelangi Cerah',
    angle: 0,
    stops: [
      { color: '#ff4d6d', pos: 0 },
      { color: '#ffb703', pos: 33 },
      { color: '#2ec4b6', pos: 66 },
      { color: '#3a86ff', pos: 100 }
    ]
  },
  {
    id: 'pastel-candy',
    name: 'Pastel Gemoy',
    angle: 0,
    stops: [
      { color: '#ff9a9e', pos: 0 },
      { color: '#fecfef', pos: 35 },
      { color: '#a1c4fd', pos: 70 },
      { color: '#c2e9fb', pos: 100 }
    ]
  },
  {
    id: 'sunset-vibe',
    name: 'Sunset Hangat',
    angle: 45,
    stops: [
      { color: '#ff512f', pos: 0 },
      { color: '#f09819', pos: 50 },
      { color: '#dd2476', pos: 100 }
    ]
  },
  {
    id: 'ocean-fresh',
    name: 'Ocean Breeze',
    angle: 0,
    stops: [
      { color: '#00c6ff', pos: 0 },
      { color: '#0072ff', pos: 50 },
      { color: '#7b2ff7', pos: 100 }
    ]
  },
  {
    id: 'berry-pop',
    name: 'Berry Sweet',
    angle: 90,
    stops: [
      { color: '#f72585', pos: 0 },
      { color: '#7209b7', pos: 50 },
      { color: '#4cc9f0', pos: 100 }
    ]
  },
  {
    id: 'gold-luxury',
    name: 'Gold Luxury',
    angle: 45,
    stops: [
      { color: '#bf953f', pos: 0 },
      { color: '#fcf6ba', pos: 40 },
      { color: '#b38728', pos: 75 },
      { color: '#aa771c', pos: 100 }
    ]
  }
];

const COLOR_MIX_PRESETS = [
  {
    id: 'kids-bright',
    name: 'Ceria Kids',
    colors: ['#38bdf8', '#facc15', '#ef4444', '#a855f7', '#22c55e', '#f97316']
  },
  {
    id: 'pastel-sweet',
    name: 'Pastel Lucu',
    colors: ['#fb7185', '#fbbf24', '#34d399', '#60a5fa', '#c084fc', '#f472b6']
  },
  {
    id: 'neon-party',
    name: 'Neon Pop',
    colors: ['#ff007f', '#00f5d4', '#fee440', '#9b5de5', '#00bbf9', '#ff5400']
  },
  {
    id: 'merah-putih',
    name: 'Merah Emas',
    colors: ['#ef4444', '#f59e0b', '#dc2626', '#fbbf24']
  }
];

const PHOTO_PRESETS = [
  { id: 'sunset-mountain', name: 'Sunset Gunung' },
  { id: 'galaxy-nebula', name: 'Galaxy Neon' },
  { id: 'pastel-clouds', name: 'Awan Pastel' },
  { id: 'tropical-wave', name: 'Ombak Tropis' }
];

const HEIGHT_PRESETS = [
  { id: 'h-03', cm: 0.3, label: '0.3 cm / 3 mm', desc: 'Untuk Bolpoin dan Pensil' },
  { id: 'h-12', cm: 1.2, label: '1.2 cm / 12 mm', desc: 'Untuk Buku, Charger & Alat Tulis' },
  { id: 'h-20', cm: 2.0, label: '2 cm / 20 mm', desc: 'Untuk Tumbler, Botol & Laptop' },
  { id: 'custom', cm: 2.5, label: 'Custom Height', desc: 'Masukkan tinggi sendiri (cm)' }
];
