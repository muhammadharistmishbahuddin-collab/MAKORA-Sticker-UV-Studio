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
  { code: '#02', name: 'Brittany Golden', category: 'script', family: "'Brittany Golden', 'Dancing Script', cursive", weight: 600 },
  { code: '#03', name: 'Berkshire Swash', category: 'script', family: "'Berkshire Swash', cursive", weight: 400 },
  { code: '#04', name: 'Edwardian Script ITC', category: 'script', family: "'Edwardian Script ITC', 'Great Vibes', cursive", weight: 400 },
  { code: '#05', name: 'Vivaldi', category: 'script', family: "'Vivaldi', 'Alex Brush', cursive", weight: 400 },
  { code: '#06', name: 'Vladimir Script', category: 'script', family: "'Vladimir Script', 'Parisienne', cursive", weight: 400 },
  { code: '#07', name: 'Monotype Corsiva', category: 'script', family: "'Monotype Corsiva', 'Italianno', cursive", weight: 400 },
  { code: '#08', name: 'Script MT Bold', category: 'script', family: "'Script MT Bold', 'Yellowtail', cursive", weight: 700 },

  // 2. Brush & Retro Script (#09-#15)
  { code: '#09', name: 'Genty', category: 'brush', family: "'Genty', 'Lobster', cursive", weight: 400 },
  { code: '#10', name: 'Brush Script MT', category: 'brush', family: "'Brush Script MT', 'Pacifico', cursive", weight: 400 },
  { code: '#11', name: 'Forte', category: 'brush', family: "'Forte', 'Kaushan Script', cursive", weight: 400 },
  { code: '#12', name: 'Harlow Solid Italic', category: 'brush', family: "'Harlow Solid Italic', 'Courgette', cursive", weight: 400, style: 'italic' },
  { code: '#13', name: 'Kaufmann BT', category: 'brush', family: "'Kaufmann BT', 'Sacramento', cursive", weight: 400 },
  { code: '#14', name: 'Mistral', category: 'brush', family: "'Mistral', 'Caveat Brush', cursive", weight: 400 },
  { code: '#15', name: 'Rage Italic', category: 'brush', family: "'Rage Italic', 'Satisfy', cursive", weight: 400, style: 'italic' },

  // 3. Handwriting & Tulisan Tangan (#16-#21)
  { code: '#16', name: 'Comic Sans MS Bold', category: 'handwriting', family: "'Comic Sans MS', 'Comic Neue', cursive", weight: 700 },
  { code: '#17', name: 'Kristen ITC', category: 'handwriting', family: "'Kristen ITC', 'Patrick Hand', cursive", weight: 400 },
  { code: '#18', name: 'Segoe Script Bold', category: 'handwriting', family: "'Segoe Script', 'Kalam', cursive", weight: 700 },
  { code: '#19', name: 'Ink Free', category: 'handwriting', family: "'Ink Free', 'Indie Flower', cursive", weight: 400 },
  { code: '#20', name: 'Bradley Hand ITC', category: 'handwriting', family: "'Bradley Hand ITC', 'Shadows Into Light', cursive", weight: 400 },
  { code: '#21', name: 'Viner Hand ITC', category: 'handwriting', family: "'Viner Hand ITC', 'Homemade Apple', cursive", weight: 400 },

  // 4. Bold, Cute & Bubble Rounded (#22-#31)
  { code: '#22', name: 'Coiny', category: 'cute', family: "'Coiny', cursive", weight: 400 },
  { code: '#23', name: 'Fredoka One', category: 'cute', family: "'Fredoka', sans-serif", weight: 700 },
  { code: '#24', name: 'Lilita One', category: 'cute', family: "'Lilita One', cursive", weight: 400 },
  { code: '#25', name: 'More Sugar', category: 'cute', family: "'More Sugar', 'Chewy', cursive", weight: 400 },
  { code: '#26', name: 'Sniglet', category: 'cute', family: "'Sniglet', cursive", weight: 800 },
  { code: '#27', name: 'Lucky Coin', category: 'cute', family: "'Lucky Coin', 'Luckiest Guy', cursive", weight: 400 },
  { code: '#28', name: 'Cooper Black', category: 'cute', family: "'Cooper Black', 'Titan One', serif", weight: 400 },
  { code: '#29', name: 'Arial Rounded Bold', category: 'cute', family: "'Arial Rounded MT Bold', 'Nunito', sans-serif", weight: 800 },
  { code: '#30', name: 'Bauhaus 93', category: 'cute', family: "'Bauhaus 93', 'Righteous', sans-serif", weight: 400 },
  { code: '#31', name: 'Snap ITC', category: 'cute', family: "'Snap ITC', 'Modak', cursive", weight: 400 },

  // 5. Sporty, Racing & Futuristik (#32-#39)
  { code: '#32', name: 'Square721 BT Bold', category: 'sporty', family: "'Square721 BT', 'Chakra Petch', sans-serif", weight: 700 },
  { code: '#33', name: 'Ethnocentric', category: 'sporty', family: "'Ethnocentric', 'Orbitron', sans-serif", weight: 800 },
  { code: '#34', name: 'Aero', category: 'sporty', family: "'Aero', 'Racing Sans One', sans-serif", weight: 400, style: 'italic' },
  { code: '#35', name: 'College Bold', category: 'sporty', family: "'College', 'Graduate', serif", weight: 700 },
  { code: '#36', name: 'Stencil', category: 'sporty', family: "'Stencil', 'Black Ops One', sans-serif", weight: 400 },
  { code: '#37', name: 'Agency FB Bold', category: 'sporty', family: "'Agency FB', 'Teko', sans-serif", weight: 700 },
  { code: '#38', name: 'Magneto Bold', category: 'sporty', family: "'Magneto', 'Russo One', sans-serif", weight: 700 },
  { code: '#39', name: 'Impact', category: 'sporty', family: "'Impact', 'Anton', sans-serif", weight: 400 },

  // 6. Dekoratif, Vintage & Unik (#40-#49)
  { code: '#40', name: 'Rye', category: 'vintage', family: "'Rye', serif", weight: 400 },
  { code: '#41', name: 'Paymon', category: 'vintage', family: "'Paymon', 'Pacifico', cursive", weight: 400 },
  { code: '#42', name: 'Algerian', category: 'vintage', family: "'Algerian', 'Cinzel Decorative', serif", weight: 700 },
  { code: '#43', name: 'Broadway', category: 'vintage', family: "'Broadway', 'Limelight', sans-serif", weight: 400 },
  { code: '#44', name: 'Old English Text MT', category: 'vintage', family: "'Old English Text MT', 'UnifrakturMaguntia', serif", weight: 400 },
  { code: '#45', name: 'Papyrus', category: 'vintage', family: "'Papyrus', 'Uncial Antiqua', serif", weight: 400 },
  { code: '#46', name: 'Chiller', category: 'vintage', family: "'Chiller', 'Creepster', cursive", weight: 400 },
  { code: '#47', name: 'Curlz MT', category: 'vintage', family: "'Curlz MT', 'Mystery Quest', cursive", weight: 400 },
  { code: '#48', name: 'Showcard Gothic', category: 'vintage', family: "'Showcard Gothic', 'Bungee', sans-serif", weight: 400 },
  { code: '#49', name: 'Vineta BT', category: 'vintage', family: "'Vineta BT', 'Bungee Shade', sans-serif", weight: 400 },

  // 7. Luxury, Monogram & Serif (#50-#56)
  { code: '#50', name: 'Playfair Display Bold', category: 'luxury', family: "'Playfair Display', serif", weight: 700 },
  { code: '#51', name: 'Bodoni MT Bold', category: 'luxury', family: "'Bodoni MT', 'Bodoni Moda', serif", weight: 700 },
  { code: '#52', name: 'Bree Serif', category: 'luxury', family: "'Bree Serif', serif", weight: 400 },
  { code: '#53', name: 'Copperplate Gothic Bold', category: 'luxury', family: "'Copperplate Gothic Bold', 'Cinzel', serif", weight: 700 },
  { code: '#54', name: 'Engravers MT', category: 'luxury', family: "'Engravers MT', 'Cinzel', serif", weight: 800 },
  { code: '#55', name: 'Elephant', category: 'luxury', family: "'Elephant', 'Abril Fatface', serif", weight: 400 },
  { code: '#56', name: 'Rockwell Bold', category: 'luxury', family: "'Rockwell', 'Arvo', serif", weight: 700 },

  // 8. Modern Clean & Minimalis (#57-#63)
  { code: '#57', name: 'Montserrat ExtraBold', category: 'modern', family: "'Montserrat', sans-serif", weight: 800 },
  { code: '#58', name: 'Dosis Bold', category: 'modern', family: "'Dosis', sans-serif", weight: 700 },
  { code: '#59', name: 'Century Gothic Bold', category: 'modern', family: "'Century Gothic', 'Questrial', sans-serif", weight: 700 },
  { code: '#60', name: 'Open Sans Bold', category: 'modern', family: "'Open Sans', sans-serif", weight: 700 },
  { code: '#61', name: 'Arial Black', category: 'modern', family: "'Arial Black', 'Archivo Black', sans-serif", weight: 900 },
  { code: '#62', name: 'Eras Bold ITC', category: 'modern', family: "'Eras Bold ITC', 'Outfit', sans-serif", weight: 800 },
  { code: '#63', name: 'Consolas Bold', category: 'modern', family: "'Consolas', 'JetBrains Mono', monospace", weight: 700 }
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
