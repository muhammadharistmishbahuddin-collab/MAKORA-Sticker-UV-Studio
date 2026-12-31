// Sticker UV Studio — Interactive Customizer & Spec Sheet Image Exporter

const DEFAULT_SETTINGS = {
  storeName: 'MAKORA — Sticker UV Custom Studio',
  waNumber: '6285111367141' // Nomor WA tujuan (085111367141)
};

const state = {
  text: 'AQILLA',
  fontCode: '#23',
  styleCode: 'S07',
  letterSpacing: 0,
  offsetThickness: 22,
  solidColor: '#e11d74',
  solidColorName: 'Pink Fuchsia',
  offsetColor: '#ffffff',
  offsetColorName: 'Putih Bersih',
  outlineColor: '#4c1d95',
  outlineColorName: 'Ungu Gelap',
  // S03 Multi-Layer Offset state (dari dalam ke luar)
  offsetLayers: [
    { color: '#ffffff', width: 14 },
    { color: '#4c1d95', width: 14 }
  ],
  // S05 Custom Gradient state
  gradientPresetId: 'rainbow-bright',
  gradientAngle: 0,
  gradientStops: [
    { color: '#ff4d6d', pos: 0 },
    { color: '#ffb703', pos: 33 },
    { color: '#2ec4b6', pos: 66 },
    { color: '#3a86ff', pos: 100 }
  ],
  // S06 Photo Fill state
  photoPresetId: 'sunset-mountain',
  customPhotoDataUrl: null,
  // S07 Color Mix Per Huruf state
  colorMixPresetId: 'kids-bright',
  letterColors: ['#38bdf8', '#facc15', '#ef4444', '#a855f7', '#22c55e', '#f97316'],
  // Tambahan Karakter (Checklist + Deskripsi)
  hasCharacter: false,
  characterDesc: '',
  // Ukuran Tinggi Sticker (Multi-size dalam 1 lembar 19x15 cm + Panjang auto-locked)
  heightPresetId: 'h-20',
  heightCm: 2.0,
  selectedSizes: [
    { id: 'sz_init_1', presetId: 'h-20', heightCm: 2.0, desc: 'Untuk Tumbler, Botol & Laptop', targetQty: null }
  ],
  aspectRatio: 3.4, // dihitung otomatis dari bounding box SVG
  // UI State
  categoryFilter: 'all',
  searchQuery: '',
  previewBg: 'bg-dark',
  settings: { ...DEFAULT_SETTINGS }
};

// DOM References
const els = {
  storeTitle: document.getElementById('storeTitle'),
  previewStage: document.getElementById('previewStage'),
  stickerSvg: document.getElementById('stickerSvg'),
  previewMeta: document.getElementById('previewMeta'),
  nameInput: document.getElementById('nameInput'),
  randomComboBtn: document.getElementById('randomComboBtn'),
  letterSpacingSlider: document.getElementById('letterSpacingSlider'),
  letterSpacingVal: document.getElementById('letterSpacingVal'),
  resetSpacingBtn: document.getElementById('resetSpacingBtn'),
  offsetSliderBox: document.getElementById('offsetSliderBox'),
  offsetSlider: document.getElementById('offsetSlider'),
  offsetThicknessVal: document.getElementById('offsetThicknessVal'),
  resetOffsetBtn: document.getElementById('resetOffsetBtn'),
  styleGrid: document.getElementById('styleGrid'),
  solidColorGroup: document.getElementById('solidColorGroup'),
  solidColorSwatches: document.getElementById('solidColorSwatches'),
  offsetColorGroup: document.getElementById('offsetColorGroup'),
  offsetColorLabel: document.getElementById('offsetColorLabel'),
  offsetColorSwatches: document.getElementById('offsetColorSwatches'),
  multiOffsetGroup: document.getElementById('multiOffsetGroup'),
  offsetLayersList: document.getElementById('offsetLayersList'),
  addOffsetLayerBtn: document.getElementById('addOffsetLayerBtn'),
  outlineColorGroup: document.getElementById('outlineColorGroup'),
  outlineColorLabel: document.getElementById('outlineColorLabel'),
  outlineColorSwatches: document.getElementById('outlineColorSwatches'),
  gradientGroup: document.getElementById('gradientGroup'),
  gradientSwatches: document.getElementById('gradientSwatches'),
  gradBarPreview: document.getElementById('gradBarPreview'),
  gradStopsList: document.getElementById('gradStopsList'),
  addGradStopBtn: document.getElementById('addGradStopBtn'),
  gradAngleSlider: document.getElementById('gradAngleSlider'),
  gradAngleVal: document.getElementById('gradAngleVal'),
  photoGroup: document.getElementById('photoGroup'),
  photoPresetBtns: document.getElementById('photoPresetBtns'),
  photoUploadInput: document.getElementById('photoUploadInput'),
  colorMixGroup: document.getElementById('colorMixGroup'),
  colorMixPresetRow: document.getElementById('colorMixPresetRow'),
  letterColorsGrid: document.getElementById('letterColorsGrid'),
  randomMixColorsBtn: document.getElementById('randomMixColorsBtn'),
  addCharacterCheckbox: document.getElementById('addCharacterCheckbox'),
  characterDescWrap: document.getElementById('characterDescWrap'),
  characterDescInput: document.getElementById('characterDescInput'),
  categoryTabs: document.getElementById('categoryTabs'),
  fontSearchInput: document.getElementById('fontSearchInput'),
  fontGrid: document.getElementById('fontGrid'),
  fontCountInfo: document.getElementById('fontCountInfo'),
  heightGrid: document.getElementById('heightGrid'),
  customHeightWrap: document.getElementById('customHeightWrap'),
  customHeightInput: document.getElementById('customHeightInput'),
  dimMainText: document.getElementById('dimMainText'),
  dimSubText: document.getElementById('dimSubText'),
  addSizeBtn: document.getElementById('addSizeBtn'),
  selectedSizesCount: document.getElementById('selectedSizesCount'),
  selectedSizesTotalQty: document.getElementById('selectedSizesTotalQty'),
  selectedSizesList: document.getElementById('selectedSizesList'),
  sheetLayoutSvg: document.getElementById('sheetLayoutSvg'),
  sheetLegend: document.getElementById('sheetLegend'),
  sheetTotalBadge: document.getElementById('sheetTotalBadge'),
  specTable: document.getElementById('specTable'),
  exportSpecPngBtn: document.getElementById('exportSpecPngBtn'),
  downloadStickerOnlyBtn: document.getElementById('downloadStickerOnlyBtn'),
  sendWaBtn: document.getElementById('sendWaBtn'),
  toast: document.getElementById('toast')
};

// Helpers
function getFontByCode(code) {
  return FONTS_CATALOG.find(f => f.code === code) || FONTS_CATALOG[0];
}

function getStyleByCode(code) {
  return STYLES_CATALOG.find(s => s.code === code) || STYLES_CATALOG[0];
}

function getHeightPresetById(id) {
  return HEIGHT_PRESETS.find(h => h.id === id) || HEIGHT_PRESETS[2];
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => els.toast.classList.remove('show'), 2600);
}

function loadSettings() {
  state.settings = { ...DEFAULT_SETTINGS };
}

function saveSettings() {
  try {
    localStorage.setItem('sticker_uv_settings_v2', JSON.stringify(state.settings));
  } catch (_) {}
}

// Ensure letterColors array covers all non-space characters in current text
function syncLetterColorsLength() {
  const nonSpaceChars = getNonSpaceChars(state.text || 'Nama');
  const palette = (COLOR_MIX_PRESETS.find(p => p.id === state.colorMixPresetId) || COLOR_MIX_PRESETS[0]).colors;
  while (state.letterColors.length < nonSpaceChars.length) {
    state.letterColors.push(palette[state.letterColors.length % palette.length]);
  }
}

function getNonSpaceChars(str) {
  return Array.from(str).filter(ch => ch.trim() !== '');
}

// Scenic presets for S06
function getScenicPresetDataUrl(presetId) {
  const scenes = {
    'sunset-mountain': `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="160">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#312e81"/>
          <stop offset="45%" stop-color="#db2777"/>
          <stop offset="80%" stop-color="#f97316"/>
          <stop offset="100%" stop-color="#fde047"/>
        </linearGradient>
      </defs>
      <rect width="400" height="160" fill="url(#sky)"/>
      <circle cx="200" cy="82" r="36" fill="#fef08a" opacity="0.95"/>
      <polygon points="0,160 75,75 155,160" fill="#4c1d95"/>
      <polygon points="100,160 215,58 330,160" fill="#581c87"/>
      <polygon points="240,160 340,78 400,145 400,160" fill="#3b0764"/>
      <rect y="128" width="400" height="32" fill="#1e1b4b" opacity="0.7"/>
    </svg>`,
    'galaxy-nebula': `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="160">
      <defs>
        <radialGradient id="neb1" cx="30%" cy="40%" r="55%">
          <stop offset="0%" stop-color="#ec4899"/>
          <stop offset="50%" stop-color="#6d28d9"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </radialGradient>
        <radialGradient id="neb2" cx="75%" cy="60%" r="45%">
          <stop offset="0%" stop-color="#06b6d4" stop-opacity="0.85"/>
          <stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="400" height="160" fill="url(#neb1)"/>
      <rect width="400" height="160" fill="url(#neb2)"/>
      <g fill="#ffffff" opacity="0.9">
        <circle cx="45" cy="30" r="2"/><circle cx="110" cy="60" r="1.5"/><circle cx="180" cy="25" r="2.2"/>
        <circle cx="240" cy="80" r="1.8"/><circle cx="310" cy="40" r="2.5"/><circle cx="360" cy="110" r="1.6"/>
        <circle cx="80" cy="120" r="2"/><circle cx="150" cy="110" r="1.4"/><circle cx="280" cy="125" r="2"/>
      </g>
    </svg>`,
    'pastel-clouds': `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="160">
      <defs>
        <linearGradient id="csky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fbcfe8"/>
          <stop offset="50%" stop-color="#c4b5fd"/>
          <stop offset="100%" stop-color="#93c5fd"/>
        </linearGradient>
      </defs>
      <rect width="400" height="160" fill="url(#csky)"/>
      <g fill="#ffffff" opacity="0.65">
        <circle cx="70" cy="110" r="42"/><circle cx="120" cy="95" r="50"/><circle cx="175" cy="115" r="38"/>
        <circle cx="260" cy="90" r="46"/><circle cx="315" cy="105" r="52"/><circle cx="365" cy="115" r="36"/>
      </g>
    </svg>`,
    'tropical-wave': `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="160">
      <defs>
        <linearGradient id="tw" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="50%" stop-color="#0ea5e9"/>
          <stop offset="100%" stop-color="#0f766e"/>
        </linearGradient>
      </defs>
      <rect width="400" height="160" fill="url(#tw)"/>
      <path d="M0,75 Q60,35 120,75 T240,75 T360,75 T480,75 L480,160 L0,160 Z" fill="#2dd4bf" opacity="0.55"/>
      <path d="M0,105 Q70,70 140,105 T280,105 T420,105 L420,160 L0,160 Z" fill="#14b8a6" opacity="0.75"/>
      <path d="M0,130 Q50,112 100,130 T200,130 T300,130 T400,130 L400,160 L0,160 Z" fill="#0d9488"/>
    </svg>`
  };
  const svgStr = scenes[presetId] || scenes['sunset-mountain'];
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);
}

// Compute SVG linearGradient coordinates from angle in degrees (0 = left->right, 90 = top->bottom)
function angleToSvgCoords(angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  const x1 = 50 - Math.cos(rad) * 50;
  const y1 = 50 - Math.sin(rad) * 50;
  const x2 = 50 + Math.cos(rad) * 50;
  const y2 = 50 + Math.sin(rad) * 50;
  return {
    x1: x1.toFixed(1) + '%',
    y1: y1.toFixed(1) + '%',
    x2: x2.toFixed(1) + '%',
    y2: y2.toFixed(1) + '%'
  };
}

// Render Live Sticker SVG + Measure Actual BBox for S08 Pill & Proportional Dimensions
function renderStickerPreview() {
  const font = getFontByCode(state.fontCode);
  const style = getStyleByCode(state.styleCode);
  const rawText = (state.text || 'Nama Kamu').trim() || 'Nama Kamu';
  syncLetterColorsLength();

  // Base font size that fits comfortably
  const charLen = rawText.length;
  let fontSize = 104;
  if (charLen > 7) {
    fontSize = Math.max(44, Math.round(780 / (charLen * 0.85)));
  }
  if (state.letterSpacing > 8) {
    fontSize = Math.max(40, Math.round(fontSize * 0.86));
  }
  if (style.code === 'S08') {
    fontSize = Math.min(fontSize, 84);
  }

  const fontWeight = font.weight || 400;
  const fontStyle = font.style || 'normal';
  const safeText = escapeXml(rawText);
  const safeFamily = escapeXml(font.family);
  const spacing = state.letterSpacing;
  const offsetW = state.offsetThickness;

  const cx = 400;
  const cy = 135;

  let defs = `
    <filter id="stickerDropShadow" x="-20%" y="-20%" width="140%" height="150%">
      <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#0f172a" flood-opacity="0.28" />
    </filter>
  `;

  let body = '';
  const textAttrs = `id="mainStickerText" x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central" font-family="${safeFamily}" font-size="${fontSize}" font-weight="${fontWeight}" font-style="${fontStyle}" letter-spacing="${spacing}"`;

  switch (style.code) {
    case 'S01': {
      body = `<g id="stickerBoundsGroup"><text ${textAttrs} fill="${state.solidColor}">${safeText}</text></g>`;
      break;
    }

    case 'S02': {
      body = `
        <g id="stickerBoundsGroup" filter="url(#stickerDropShadow)">
          <text ${textAttrs} fill="${state.solidColor}" stroke="${state.offsetColor}" stroke-width="${offsetW}" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke fill">${safeText}</text>
        </g>
      `;
      break;
    }

    case 'S03': {
      // Multi-Layer Offset Contour: render from outermost layer to innermost layer
      let accWidth = 0;
      const cumulative = state.offsetLayers.map(layer => {
        accWidth += Math.max(4, layer.width);
        return { color: layer.color, totalW: accWidth };
      });
      const outerLayersXml = [...cumulative].reverse().map(l =>
        `<text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central" font-family="${safeFamily}" font-size="${fontSize}" font-weight="${fontWeight}" font-style="${fontStyle}" letter-spacing="${spacing}" fill="none" stroke="${l.color}" stroke-width="${l.totalW}" stroke-linejoin="round" stroke-linecap="round">${safeText}</text>`
      ).join('');
      body = `
        <g id="stickerBoundsGroup" filter="url(#stickerDropShadow)">
          ${outerLayersXml}
          <text ${textAttrs} fill="${state.solidColor}">${safeText}</text>
        </g>
      `;
      break;
    }

    case 'S04': {
      const depth = Math.max(6, Math.round(offsetW * 0.55));
      const strokeW = Math.max(6, Math.round(offsetW * 0.45));
      let layers = '';
      for (let i = depth; i >= 1; i--) {
        layers += `<text x="${cx + i * 1.15}" y="${cy + i * 1.35}" text-anchor="middle" dominant-baseline="central" font-family="${safeFamily}" font-size="${fontSize}" font-weight="${fontWeight}" font-style="${fontStyle}" letter-spacing="${spacing}" fill="${state.outlineColor}" stroke="${state.outlineColor}" stroke-width="${strokeW}" stroke-linejoin="round">${safeText}</text>`;
      }
      body = `
        <g id="stickerBoundsGroup" filter="url(#stickerDropShadow)">
          ${layers}
          <text ${textAttrs} fill="${state.solidColor}" stroke="${state.offsetColor}" stroke-width="${Math.max(4, Math.round(offsetW * 0.35))}" stroke-linejoin="round" paint-order="stroke fill">${safeText}</text>
        </g>
      `;
      break;
    }

    case 'S05': {
      const sortedStops = [...state.gradientStops].sort((a, b) => a.pos - b.pos);
      const stopsXml = sortedStops
        .map(st => `<stop offset="${st.pos}%" stop-color="${st.color}" />`)
        .join('');
      const coords = angleToSvgCoords(state.gradientAngle);
      defs += `<linearGradient id="s05Grad" x1="${coords.x1}" y1="${coords.y1}" x2="${coords.x2}" y2="${coords.y2}">${stopsXml}</linearGradient>`;
      body = `
        <g id="stickerBoundsGroup" filter="url(#stickerDropShadow)">
          <text ${textAttrs} fill="url(#s05Grad)" stroke="${state.offsetColor}" stroke-width="${offsetW}" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke fill">${safeText}</text>
        </g>
      `;
      break;
    }

    case 'S06': {
      const imgUrl = state.customPhotoDataUrl || getScenicPresetDataUrl(state.photoPresetId);
      defs += `
        <pattern id="s06Photo" patternUnits="userSpaceOnUse" width="800" height="260">
          <image href="${imgUrl}" x="0" y="0" width="800" height="260" preserveAspectRatio="xMidYMid slice" />
        </pattern>
      `;
      const innerBorder = Math.max(4, Math.round(offsetW * 0.22));
      body = `
        <g id="stickerBoundsGroup" filter="url(#stickerDropShadow)">
          <text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central" font-family="${safeFamily}" font-size="${fontSize}" font-weight="${fontWeight}" font-style="${fontStyle}" letter-spacing="${spacing}" fill="none" stroke="${state.offsetColor}" stroke-width="${offsetW}" stroke-linejoin="round" stroke-linecap="round">${safeText}</text>
          <text ${textAttrs} fill="url(#s06Photo)" stroke="#1e293b" stroke-width="${innerBorder}" stroke-linejoin="round" paint-order="stroke fill">${safeText}</text>
        </g>
      `;
      break;
    }

    case 'S07': {
      // Color Mix Per Huruf + Offset Contour
      let colorIdx = 0;
      const tspans = Array.from(rawText).map(ch => {
        if (ch.trim() === '') return `<tspan>${escapeXml(ch)}</tspan>`;
        const c = state.letterColors[colorIdx % state.letterColors.length] || '#ec4899';
        colorIdx++;
        return `<tspan fill="${c}">${escapeXml(ch)}</tspan>`;
      }).join('');

      body = `
        <g id="stickerBoundsGroup" filter="url(#stickerDropShadow)">
          <text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central" font-family="${safeFamily}" font-size="${fontSize}" font-weight="${fontWeight}" font-style="${fontStyle}" letter-spacing="${spacing}" fill="${state.offsetColor}" stroke="${state.offsetColor}" stroke-width="${offsetW}" stroke-linejoin="round" stroke-linecap="round">${safeText}</text>
          <text ${textAttrs}>${tspans}</text>
        </g>
      `;
      break;
    }

    case 'S08': {
      // Adaptive Sticker Badge Pill — rects will be sized immediately via getBBox()!
      body = `
        <g id="stickerBoundsGroup" filter="url(#stickerDropShadow)">
          <rect id="s08OuterPill" x="200" y="70" width="400" height="130" rx="65" fill="${state.offsetColor}" />
          <rect id="s08InnerPill" x="210" y="80" width="380" height="110" rx="55" fill="${state.solidColor}" />
          <text ${textAttrs} fill="#ffffff">${safeText}</text>
        </g>
      `;
      break;
    }
  }

  els.stickerSvg.innerHTML = `<defs>${defs}</defs>${body}`;

  // Measure actual rendered bounding box for adaptive S08 pill & proportional width
  measureAndAdaptSvg();
}

function measureAndAdaptSvg() {
  const textEl = document.getElementById('mainStickerText');
  const groupEl = document.getElementById('stickerBoundsGroup');
  if (!textEl || !groupEl) return;

  try {
    let tb = textEl.getBBox();

    // Auto-scale down if text overflows horizontal viewBox (740px safe width)
    const maxSafeW = state.styleCode === 'S08' ? 620 : 710;
    if (tb.width > maxSafeW && tb.width > 0) {
      const currentFs = parseFloat(textEl.getAttribute('font-size')) || 80;
      const newFs = Math.max(26, Math.floor(currentFs * (maxSafeW / tb.width)));
      els.stickerSvg.querySelectorAll('text').forEach(t => t.setAttribute('font-size', newFs));
      tb = textEl.getBBox();
    }

    // Adaptive Pill for S08
    if (state.styleCode === 'S08') {
      const padX = Math.max(38, Math.round(tb.height * 0.55));
      const padY = Math.max(20, Math.round(tb.height * 0.28));
      const innerW = tb.width + padX * 2;
      const innerH = tb.height + padY * 2;
      const innerX = tb.x - padX;
      const innerY = tb.y - padY;
      const innerRx = innerH / 2;

      const borderW = Math.max(4, Math.round(state.offsetThickness * 0.48));
      const outerRect = document.getElementById('s08OuterPill');
      const innerRect = document.getElementById('s08InnerPill');
      if (outerRect && innerRect) {
        innerRect.setAttribute('x', innerX);
        innerRect.setAttribute('y', innerY);
        innerRect.setAttribute('width', innerW);
        innerRect.setAttribute('height', innerH);
        innerRect.setAttribute('rx', innerRx);

        outerRect.setAttribute('x', innerX - borderW);
        outerRect.setAttribute('y', innerY - borderW);
        outerRect.setAttribute('width', innerW + borderW * 2);
        outerRect.setAttribute('height', innerH + borderW * 2);
        outerRect.setAttribute('rx', innerRx + borderW);
      }
    }

    // Calculate true sticker aspect ratio (including stroke / pill)
    const gb = groupEl.getBBox();
    let extraStroke = state.offsetThickness;
    if (state.styleCode === 'S01' || state.styleCode === 'S08') extraStroke = 0;
    else if (state.styleCode === 'S03') extraStroke = state.offsetLayers.reduce((s, l) => s + l.width, 0);
    const totalW = Math.max(10, gb.width + extraStroke);
    const totalH = Math.max(10, gb.height + extraStroke);
    state.aspectRatio = totalW / totalH;
  } catch (e) {
    // Fallback aspect ratio if SVG is temporarily hidden
    state.aspectRatio = Math.max(1.5, (state.text || 'Nama').length * 0.58);
  }

  updateDimensionReadout();
  renderPreviewMeta();
  renderSpecTable();
}

// Sheet Layout Constants (15 x 19 cm sheet, 2mm margin & 2mm gap)
const SHEET_W = 15.0;
const SHEET_H = 19.0;
const SHEET_MARGIN = 0.2;
const SHEET_GAP = 0.2;
const SIZE_PALETTE = ['#ec4899', '#38bdf8', '#facc15', '#34d399', '#a855f7', '#fb923c'];

// Dimension Calculations (Locked Aspect Ratio; adds ~1x height width if character companion checked)
function calcDimsForHeight(heightCm) {
  const hCm = Math.max(0.2, parseFloat(heightCm) || 2.0);
  const charBonusRatio = state.hasCharacter ? 1.05 : 0;
  const wCm = hCm * (state.aspectRatio + charBonusRatio);
  return {
    heightCm: hCm,
    widthCm: wCm,
    heightMm: Math.round(hCm * 10),
    widthMm: Math.round(wCm * 10)
  };
}

function getActiveSizesList() {
  if (state.selectedSizes.length > 0) return state.selectedSizes;
  const hPreset = getHeightPresetById(state.heightPresetId);
  return [{
    id: 'fallback',
    presetId: state.heightPresetId,
    heightCm: Math.max(0.2, parseFloat(state.heightCm) || 2.0),
    desc: state.heightPresetId === 'custom' ? 'Custom Height' : hPreset.desc
  }];
}

// Simple single-orientation grid fill helper
function fillGrid(x, y, w, h, bw, bh, gap, rotated) {
  const cols = Math.floor((w + gap) / (bw + gap));
  const rows = Math.floor((h + gap) / (bh + gap));
  if (cols <= 0 || rows <= 0) {
    return { rects: [], usedW: 0, usedH: 0 };
  }
  const rects = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      rects.push({
        x: x + c * (bw + gap),
        y: y + r * (bh + gap),
        w: bw,
        h: bh,
        rotated
      });
    }
  }
  return {
    rects,
    usedW: cols * bw + (cols - 1) * gap,
    usedH: rows * bh + (rows - 1) * gap
  };
}

// Pack a single rectangle (itemW, itemH) into (areaX, areaY, areaW, areaH)
// Checks 0° & 90°, plus both right & bottom remainder strips with rotation, AND returns leftover empty spaces!
function packIntoRect(areaX, areaY, areaW, areaH, itemW, itemH, gap) {
  const evaluate = (bw, bh, rotated, splitMode) => {
    const main = fillGrid(areaX, areaY, areaW, areaH, bw, bh, gap, rotated);
    if (!main.rects.length) {
      return { count: 0, rects: [], leftovers: [{ x: areaX, y: areaY, w: areaW, h: areaH }] };
    }

    const rects = [...main.rects];
    const leftovers = [];

    // Two ways to partition remaining space:
    // splitMode 'right-tall': Right strip gets full areaH; Bottom strip gets main.usedW
    // splitMode 'bottom-wide': Bottom strip gets full areaW; Right strip gets main.usedH
    const remRightX = areaX + main.usedW + gap;
    const remRightW = areaW - main.usedW - gap;
    const remBottomY = areaY + main.usedH + gap;
    const remBottomH = areaH - main.usedH - gap;

    const subAreas = [];
    if (splitMode === 'right-tall') {
      if (remRightW > 0.05) subAreas.push({ x: remRightX, y: areaY, w: remRightW, h: areaH });
      if (remBottomH > 0.05) subAreas.push({ x: areaX, y: remBottomY, w: main.usedW, h: remBottomH });
    } else {
      if (remBottomH > 0.05) subAreas.push({ x: areaX, y: remBottomY, w: areaW, h: remBottomH });
      if (remRightW > 0.05) subAreas.push({ x: remRightX, y: areaY, w: remRightW, h: main.usedH });
    }

    // Try packing flipped orientation into each sub-area, and record any remaining leftover space
    subAreas.forEach(sa => {
      const subFlip = fillGrid(sa.x, sa.y, sa.w, sa.h, bh, bw, gap, !rotated);
      if (subFlip.rects.length > 0) {
        rects.push(...subFlip.rects);
        const rw = sa.w - subFlip.usedW - gap;
        const rh = sa.h - subFlip.usedH - gap;
        if (rw > 0.05) leftovers.push({ x: sa.x + subFlip.usedW + gap, y: sa.y, w: rw, h: sa.h });
        if (rh > 0.05) leftovers.push({ x: sa.x, y: sa.y + subFlip.usedH + gap, w: subFlip.usedW, h: rh });
      } else {
        leftovers.push(sa);
      }
    });

    return { count: rects.length, rects, leftovers };
  };

  const candidates = [
    evaluate(itemW, itemH, false, 'right-tall'),
    evaluate(itemW, itemH, false, 'bottom-wide'),
    evaluate(itemH, itemW, true, 'right-tall'),
    evaluate(itemH, itemW, true, 'bottom-wide')
  ];

  // Pick candidate with highest sticker count (tie-breaker: larger total leftover area for smaller stickers)
  candidates.sort((a, b) => {
    if (b.count !== a.count) return b.count - a.count;
    const areaA = a.leftovers.reduce((s, r) => s + r.w * r.h, 0);
    const areaB = b.leftovers.reduce((s, r) => s + r.w * r.h, 0);
    return areaB - areaA;
  });

  return candidates[0];
}

// Place up to `limit` items of (itemW, itemH) into a list of freeRects using guillotine splitting (with 0°/90° rotation)
function placeLimitedIntoFreeRects(freeRects, itemW, itemH, limit, gap) {
  const placed = [];
  let rectsPool = freeRects.map(r => ({ ...r }));

  // Sort free rects top-to-bottom, left-to-right for tidy visual layout
  const sortPool = () => {
    rectsPool.sort((a, b) => (Math.abs(a.y - b.y) > 0.05 ? a.y - b.y : a.x - b.x));
  };

  for (let n = 0; n < limit; n++) {
    sortPool();
    let bestIdx = -1;
    let bestOrient = null;
    let bestScore = Infinity;

    for (let i = 0; i < rectsPool.length; i++) {
      const fr = rectsPool[i];
      const tries = [
        { bw: itemW, bh: itemH, rotated: false },
        { bw: itemH, bh: itemW, rotated: true }
      ];
      for (const t of tries) {
        if (fr.w + 0.001 >= t.bw && fr.h + 0.001 >= t.bh) {
          // Prefer snug fit (Best Short Side Fit) while favoring top-left placement
          const shortLeft = Math.min(fr.w - t.bw, fr.h - t.bh);
          const score = fr.y * 0.5 + shortLeft;
          if (score < bestScore) {
            bestScore = score;
            bestIdx = i;
            bestOrient = t;
          }
        }
      }
    }

    if (bestIdx === -1) break; // No more space in 1 sheet!

    const fr = rectsPool.splice(bestIdx, 1)[0];
    const { bw, bh, rotated } = bestOrient;
    placed.push({ x: fr.x, y: fr.y, w: bw, h: bh, rotated });

    // Guillotine split remaining space of fr into 2 clean non-overlapping rectangles
    const remW = fr.w - bw - gap;
    const remH = fr.h - bh - gap;
    if (remW > 0.05 && remH > 0.05) {
      // Split along the axis that leaves the larger continuous strip
      if (remW * fr.h >= remH * fr.w) {
        rectsPool.push({ x: fr.x + bw + gap, y: fr.y, w: remW, h: fr.h });
        rectsPool.push({ x: fr.x, y: fr.y + bh + gap, w: bw, h: remH });
      } else {
        rectsPool.push({ x: fr.x, y: fr.y + bh + gap, w: fr.w, h: remH });
        rectsPool.push({ x: fr.x + bw + gap, y: fr.y, w: remW, h: bh });
      }
    } else if (remW > 0.05) {
      rectsPool.push({ x: fr.x + bw + gap, y: fr.y, w: remW, h: fr.h });
    } else if (remH > 0.05) {
      rectsPool.push({ x: fr.x, y: fr.y + bh + gap, w: fr.w, h: remH });
    }
  }

  return { placed, remainingFree: rectsPool };
}

// Compute Full 15x19 cm Sheet Layout Estimate — Supports Fixed Target Qty + Auto Fill + Optimal Gap-Filling!
function calculateSheetLayout() {
  const sizes = getActiveSizesList();
  const effW = SHEET_W - SHEET_MARGIN * 2;
  const effH = SHEET_H - SHEET_MARGIN * 2;

  const indexed = sizes.map((s, idx) => ({
    size: s,
    origIdx: idx,
    targetQty: (s.targetQty && s.targetQty > 0) ? parseInt(s.targetQty, 10) : null,
    dims: calcDimsForHeight(s.heightCm),
    color: SIZE_PALETTE[idx % SIZE_PALETTE.length]
  }));

  const allRects = [];
  const countsByIdx = new Array(sizes.length).fill(0);

  const fixedEntries = indexed.filter(e => e.targetQty !== null);
  const autoEntries = indexed.filter(e => e.targetQty === null);

  let freeSpaces = [{ x: SHEET_MARGIN, y: SHEET_MARGIN, w: effW, h: effH }];

  // Case 1: Place all Fixed-Qty sizes first (largest to smallest so big stickers fit cleanly!)
  if (fixedEntries.length > 0) {
    const fixedSorted = [...fixedEntries].sort((a, b) => b.size.heightCm - a.size.heightCm);
    fixedSorted.forEach(entry => {
      const res = placeLimitedIntoFreeRects(freeSpaces, entry.dims.widthCm, entry.dims.heightCm, entry.targetQty, SHEET_GAP);
      res.placed.forEach(rc => {
        allRects.push({ ...rc, color: entry.color, sizeIdx: entry.origIdx });
      });
      countsByIdx[entry.origIdx] += res.placed.length;
      freeSpaces = res.remainingFree;
    });
  }

  // Case 2: Fill remaining space with Auto sizes!
  if (autoEntries.length > 0) {
    if (fixedEntries.length === 0) {
      // Pure Auto mode: allocate primary proportional strips (smallest on top, largest in main body)
      const weights = autoEntries.map(e => {
        if (autoEntries.length === 1) return 1;
        if (e.size.heightCm <= 0.6) return 0.22;
        if (e.size.heightCm <= 1.3) return 0.72;
        return 1.0;
      });
      const totalWeight = weights.reduce((a, b) => a + b, 0);
      const sortedAsc = autoEntries.map((e, i) => ({ ...e, weight: weights[i] })).sort((a, b) => a.size.heightCm - b.size.heightCm);

      let curY = SHEET_MARGIN;
      const usableH = effH - SHEET_GAP * Math.max(0, sortedAsc.length - 1);
      freeSpaces = [];

      sortedAsc.forEach((entry, sIdx) => {
        const isLast = sIdx === sortedAsc.length - 1;
        const stripH = isLast
          ? Math.max(0, (SHEET_H - SHEET_MARGIN) - curY)
          : usableH * (entry.weight / totalWeight);

        const packed = packIntoRect(SHEET_MARGIN, curY, effW, stripH, entry.dims.widthCm, entry.dims.heightCm, SHEET_GAP);

        let maxBottom = curY;
        packed.rects.forEach(rc => {
          if (rc.y + rc.h > maxBottom) maxBottom = rc.y + rc.h;
          allRects.push({ ...rc, color: entry.color, sizeIdx: entry.origIdx });
        });
        countsByIdx[entry.origIdx] += packed.count;

        if (!isLast && packed.count > 0) {
          const actualH = maxBottom - curY;
          packed.leftovers.forEach(lf => {
            if (lf.x > SHEET_MARGIN + 0.05) {
              freeSpaces.push({ x: lf.x, y: lf.y, w: lf.w, h: Math.min(lf.h, actualH) });
            }
          });
          curY = maxBottom + SHEET_GAP;
        } else {
          freeSpaces.push(...packed.leftovers);
          curY = (packed.count > 0 ? maxBottom : curY + stripH) + SHEET_GAP;
        }
      });
    }

    // Multi-pass Optimal Gap-Filling with Auto sizes (largest auto first, then smaller auto sizes!)
    const autoDesc = [...autoEntries].sort((a, b) => b.size.heightCm - a.size.heightCm);
    for (let pass = 0; pass < 4 && freeSpaces.length > 0; pass++) {
      const nextFree = [];
      freeSpaces.forEach(space => {
        if (space.w < 0.25 || space.h < 0.25) return;
        for (const entry of autoDesc) {
          const res = packIntoRect(space.x, space.y, space.w, space.h, entry.dims.widthCm, entry.dims.heightCm, SHEET_GAP);
          if (res.count > 0) {
            res.rects.forEach(rc => {
              allRects.push({ ...rc, color: entry.color, sizeIdx: entry.origIdx });
            });
            countsByIdx[entry.origIdx] += res.count;
            nextFree.push(...res.leftovers);
            break;
          }
        }
      });
      freeSpaces = nextFree;
    }
  }

  const perSizeResults = indexed.map(entry => ({
    size: entry.size,
    dims: entry.dims,
    targetQty: entry.targetQty,
    count: countsByIdx[entry.origIdx],
    overflow: entry.targetQty !== null && countsByIdx[entry.origIdx] < entry.targetQty,
    color: entry.color
  }));

  const totalPcs = perSizeResults.reduce((sum, r) => sum + r.count, 0);
  const usedArea = allRects.reduce((sum, r) => sum + r.w * r.h, 0);
  const fillPct = Math.min(100, Math.round((usedArea / (effW * effH)) * 100));
  return { perSizeResults, allRects, totalPcs, fillPct };
}

function renderSheetSimulator(layoutData) {
  const { perSizeResults, allRects, totalPcs } = layoutData;
  els.sheetTotalBadge.textContent = `±${totalPcs} pcs / lembar`;
  els.selectedSizesTotalQty.textContent = `Total ±${totalPcs} pcs`;

  // Render SVG rectangles (viewBox 0 0 150 190 -> 1 cm = 10 SVG units)
  const scale = 10;
  const rectsXml = allRects.map(r => `
    <rect
      x="${(r.x * scale).toFixed(2)}"
      y="${(r.y * scale).toFixed(2)}"
      width="${Math.max(1.5, r.w * scale).toFixed(2)}"
      height="${Math.max(1.5, r.h * scale).toFixed(2)}"
      rx="1.2"
      fill="${r.color}"
      fill-opacity="0.88"
      stroke="#ffffff"
      stroke-width="0.45"
    />
  `).join('');

  els.sheetLayoutSvg.innerHTML = `
    <rect x="2" y="2" width="146" height="186" fill="none" stroke="#475569" stroke-dasharray="2 2" stroke-width="0.6" />
    ${rectsXml}
  `;

  els.sheetLegend.innerHTML = perSizeResults.map((res, idx) => {
    const qtyLabel = res.targetQty !== null
      ? (res.overflow ? `${res.count}/${res.targetQty} pcs ⚠️ (penuh)` : `${res.count} pcs ✓`)
      : `±${res.count} pcs (Auto)`;
    return `
      <div class="legend-item">
        <div class="legend-top">
          <span class="legend-dot" style="background:${res.color}"></span>
          <span>Size #${idx + 1}: ${qtyLabel}</span>
        </div>
        <div class="legend-sub">T ${res.dims.heightCm.toFixed(1)} × P ±${res.dims.widthCm.toFixed(1)} cm</div>
      </div>
    `;
  }).join('');
}

function updateDimensionReadout() {
  const d = calcDimsForHeight(state.heightCm);
  const charNote = state.hasCharacter ? ' (termasuk ruang karakter)' : '';
  els.dimMainText.textContent = `Tinggi ${d.heightCm.toFixed(1)} cm × Panjang ±${d.widthCm.toFixed(1)} cm`;
  els.dimSubText.textContent = `${d.heightMm} mm × ±${d.widthMm} mm${charNote}`;
  renderSelectedSizesList();
}

function addSelectedSize() {
  const hCm = Math.max(0.2, parseFloat(state.heightCm) || 2.0);
  const hPreset = getHeightPresetById(state.heightPresetId);
  const desc = state.heightPresetId === 'custom' ? 'Custom Height' : hPreset.desc;

  const existing = state.selectedSizes.find(s => Math.abs(s.heightCm - hCm) < 0.01);
  if (existing) {
    showToast(`Ukuran tinggi ${hCm.toFixed(1)} cm sudah ada di lembaran!`);
    return;
  }

  state.selectedSizes.push({
    id: 'sz_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
    presetId: state.heightPresetId,
    heightCm: hCm,
    desc,
    targetQty: null
  });
  showToast(`Ukuran tinggi ${hCm.toFixed(1)} cm ditambahkan ke lembaran!`);

  renderSelectedSizesList();
  renderPreviewMeta();
  renderSpecTable();
}

function renderSelectedSizesList() {
  const list = state.selectedSizes;
  els.selectedSizesCount.textContent = list.length;

  const layoutData = calculateSheetLayout();
  renderSheetSimulator(layoutData);

  if (!list.length) {
    els.selectedSizesList.innerHTML = `
      <div style="font-size:0.78rem;color:var(--text-muted);text-align:center;padding:12px;border:1px dashed var(--border);border-radius:10px;">
        Belum ada ukuran ditambahkan. Klik <strong>➕ Tambahkan Ukuran Ini</strong> di atas!
      </div>
    `;
    return;
  }

  els.selectedSizesList.innerHTML = list.map((item, idx) => {
    const res = layoutData.perSizeResults[idx];
    const d = res ? res.dims : calcDimsForHeight(item.heightCm);
    const estPcs = res ? res.count : 0;
    const isWarn = res && res.overflow;
    const color = SIZE_PALETTE[idx % SIZE_PALETTE.length];
    const badgeText = item.targetQty
      ? (isWarn ? `${estPcs}/${item.targetQty} ⚠️` : `${estPcs} pcs ✓`)
      : `±${estPcs} pcs`;
    return `
      <div class="size-item-row">
        <span class="size-color-bar" style="background:${color}"></span>
        <div>
          <div class="size-item-main">${idx + 1}. T ${d.heightCm.toFixed(1)} × P ±${d.widthCm.toFixed(1)} cm</div>
          <div class="size-item-sub">${d.heightMm}×${d.widthMm} mm • ${escapeXml(item.desc)}</div>
        </div>
        <div class="size-target-wrap" title="Kosongkan untuk Auto (penuhkan lembar), atau isi jumlah pcs">
          <input type="number" class="size-target-input" data-sz-target="${item.id}" min="0" max="999" placeholder="Auto" value="${item.targetQty || ''}" />
        </div>
        <span class="size-est-pill ${isWarn ? 'warn' : ''}">${badgeText}</span>
        <button type="button" class="size-del-btn" data-sz-del="${item.id}" title="Hapus ukuran ini">✕</button>
      </div>
    `;
  }).join('');

  els.selectedSizesList.querySelectorAll('[data-sz-target]').forEach(inp => {
    inp.addEventListener('input', e => {
      const target = state.selectedSizes.find(s => s.id === inp.dataset.szTarget);
      if (!target) return;
      const val = parseInt(e.target.value, 10);
      target.targetQty = (!isNaN(val) && val > 0) ? val : null;
      const ld = calculateSheetLayout();
      renderSheetSimulator(ld);
      // Update ALL rows' badges without rebuilding inputs (keeps cursor focus smooth!)
      const rows = els.selectedSizesList.querySelectorAll('.size-item-row');
      rows.forEach((row, rIdx) => {
        const res = ld.perSizeResults[rIdx];
        const sz = state.selectedSizes[rIdx];
        const badge = row.querySelector('.size-est-pill');
        if (badge && res && sz) {
          badge.classList.toggle('warn', !!res.overflow);
          badge.textContent = sz.targetQty
            ? (res.overflow ? `${res.count}/${sz.targetQty} ⚠️` : `${res.count} pcs ✓`)
            : `±${res.count} pcs`;
        }
      });
      renderPreviewMeta();
      renderSpecTable();
    });
  });

  els.selectedSizesList.querySelectorAll('[data-sz-del]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.selectedSizes = state.selectedSizes.filter(s => s.id !== btn.dataset.szDel);
      renderSelectedSizesList();
      renderPreviewMeta();
      renderSpecTable();
    });
  });
}

function getColorSummaryText() {
  const offsetTxt = state.styleCode !== 'S01' ? ` | Offset: ${state.offsetColorName} (${state.offsetColor.toUpperCase()})` : '';
  if (state.styleCode === 'S05') {
    const stopsTxt = [...state.gradientStops]
      .sort((a, b) => a.pos - b.pos)
      .map(s => `${s.color.toUpperCase()}(${s.pos}%)`)
      .join(' → ');
    return `Gradasi ${state.gradientAngle}°: ${stopsTxt}${offsetTxt}`;
  }
  if (state.styleCode === 'S06') {
    const base = state.customPhotoDataUrl
      ? 'Foto Custom (Upload)'
      : `Gambar ${(PHOTO_PRESETS.find(x => x.id === state.photoPresetId) || { name: 'Pemandangan' }).name}`;
    return `${base}${offsetTxt}`;
  }
  if (state.styleCode === 'S07') {
    const chars = getNonSpaceChars(state.text || 'Nama');
    return chars.map((ch, idx) => `${ch}:${(state.letterColors[idx] || '#ec4899').toUpperCase()}`).join(', ') + offsetTxt;
  }
  if (state.styleCode === 'S03') {
    const layersTxt = state.offsetLayers.map((l, i) => `L${i + 1}:${l.color.toUpperCase()}(${l.width}px)`).join(' → ');
    return `${state.solidColorName} (${state.solidColor.toUpperCase()}) | ${state.offsetLayers.length} Layer Offset: ${layersTxt}`;
  }
  if (state.styleCode === 'S04') {
    return `${state.solidColorName} (${state.solidColor.toUpperCase()}) + 3D ${state.outlineColorName} (${state.outlineColor.toUpperCase()})${offsetTxt}`;
  }
  return `${state.solidColorName} (${state.solidColor.toUpperCase()})${offsetTxt}`;
}

function renderPreviewMeta() {
  const font = getFontByCode(state.fontCode);
  const style = getStyleByCode(state.styleCode);
  const layoutData = calculateSheetLayout();
  els.previewMeta.innerHTML = `
    <span class="meta-chip">Font: <strong>${font.code} ${font.name}</strong></span>
    <span class="meta-chip">Style: <strong>${style.code} ${style.name}</strong></span>
    <span class="meta-chip">Lembar 19×15cm: <strong>±${layoutData.totalPcs} pcs</strong></span>
  `;
}

// Render Spec Summary Table (Right Column)
function renderSpecTable() {
  const font = getFontByCode(state.fontCode);
  const style = getStyleByCode(state.styleCode);
  const layoutData = calculateSheetLayout();
  const sizesHtml = layoutData.perSizeResults.map((res, i) => `
    <div>${i + 1}. T ${res.dims.heightCm.toFixed(1)} × P ±${res.dims.widthCm.toFixed(1)} cm — <strong>±${res.count} pcs</strong></div>
  `).join('') + `<div style="font-size:0.72rem;color:var(--primary-dark);margin-top:3px;">Total Estimasi 1 Lembar (19×15 cm): ±${layoutData.totalPcs} pcs</div>`;

  // Color preview dots
  let colorHtml = '';
  if (state.styleCode === 'S05') {
    const sorted = [...state.gradientStops].sort((a, b) => a.pos - b.pos);
    const cssGrad = `linear-gradient(90deg, ${sorted.map(s => `${s.color} ${s.pos}%`).join(', ')})`;
    colorHtml = `
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
        <span style="display:inline-block;width:110px;height:14px;border-radius:999px;background:${cssGrad};border:1px solid rgba(0,0,0,0.2);"></span>
        <span style="font-size:0.72rem;color:var(--text-muted);">Sudut ${state.gradientAngle}° (${sorted.length} titik warna)</span>
      </div>
    `;
  } else if (state.styleCode === 'S07') {
    const chars = getNonSpaceChars(state.text || 'Nama');
    colorHtml = `<div class="color-dots-inline">${chars.map((ch, i) => `
      <span style="display:inline-flex;align-items:center;gap:2px;font-size:0.72rem;background:#fff;padding:1px 5px;border-radius:5px;border:1px solid var(--border);">
        <span class="mini-dot" style="width:10px;height:10px;background:${state.letterColors[i] || '#ec4899'}"></span>${escapeXml(ch)}
      </span>
    `).join('')}</div>`;
  } else if (state.styleCode === 'S06') {
    colorHtml = escapeXml(getColorSummaryText());
  } else if (state.styleCode === 'S03') {
    colorHtml = `
      <div class="color-dots-inline">
        <span class="mini-dot" style="background:${state.solidColor}"></span> ${escapeXml(state.solidColorName)}
        ${state.offsetLayers.map((l, i) => `+ <span class="mini-dot" style="background:${l.color}" title="Layer ${i + 1}"></span> L${i + 1}`).join(' ')}
      </div>
    `;
  } else if (state.styleCode === 'S04') {
    colorHtml = `
      <div class="color-dots-inline">
        <span class="mini-dot" style="background:${state.solidColor}"></span> ${escapeXml(state.solidColorName)}
        + <span class="mini-dot" style="background:${state.outlineColor}"></span> ${escapeXml(state.outlineColorName)}
      </div>
    `;
  } else {
    colorHtml = `
      <div class="color-dots-inline">
        <span class="mini-dot" style="background:${state.solidColor}"></span> ${escapeXml(state.solidColorName)} (${state.solidColor.toUpperCase()})
      </div>
    `;
  }

  const charText = state.hasCharacter
    ? (state.characterDesc.trim() || 'Ya (belum diisi deskripsi)')
    : 'Tidak ada tambahan karakter';

  const offsetSpecVal = state.styleCode === 'S01'
    ? 'Tanpa Offset'
    : state.styleCode === 'S03'
      ? `${state.offsetLayers.length} Layer (${state.offsetLayers.map(l => `${l.width}px`).join(' + ')})`
      : `${state.offsetThickness}px (<span class="mini-dot" style="width:11px;height:11px;vertical-align:middle;background:${state.offsetColor}"></span> ${escapeXml(state.offsetColorName)})`;

  els.specTable.innerHTML = `
    <div class="spec-row"><span class="spec-key">Nama Sticker</span><span class="spec-val">${escapeXml((state.text || 'Nama Kamu').trim())}</span></div>
    <div class="spec-row"><span class="spec-key">Font</span><span class="spec-val">${font.code} — ${escapeXml(font.name)}</span></div>
    <div class="spec-row"><span class="spec-key">Style</span><span class="spec-val">${style.code} — ${escapeXml(style.name)}</span></div>
    <div class="spec-row"><span class="spec-key">Kerapatan / Offset</span><span class="spec-val">Spasi ${state.letterSpacing}px • Offset ${offsetSpecVal}</span></div>
    <div class="spec-row"><span class="spec-key">Warna</span><span class="spec-val">${colorHtml}</span></div>
    <div class="spec-row"><span class="spec-key">Ukuran Sticker</span><span class="spec-val">${sizesHtml}</span></div>
    <div class="spec-row"><span class="spec-key">Tambahan Karakter</span><span class="spec-val" style="${state.hasCharacter ? 'color:var(--primary-dark);' : 'color:var(--text-muted);'}">${escapeXml(charText)}</span></div>
  `;
}

// Toggle visibility of color controls depending on active style
function updateStyleControlVisibility() {
  const s = state.styleCode;
  els.solidColorGroup.classList.toggle('hidden', s === 'S05' || s === 'S06' || s === 'S07');
  els.offsetColorGroup.classList.toggle('hidden', s === 'S01' || s === 'S03');
  els.multiOffsetGroup.classList.toggle('hidden', s !== 'S03');
  els.outlineColorGroup.classList.toggle('hidden', s !== 'S04');
  els.gradientGroup.classList.toggle('hidden', s !== 'S05');
  els.photoGroup.classList.toggle('hidden', s !== 'S06');
  els.colorMixGroup.classList.toggle('hidden', s !== 'S07');

  // Dim global offset slider on S01 (polos) and S03 (diatur per layer)
  els.offsetSlider.disabled = s === 'S01' || s === 'S03';
  els.offsetSliderBox.style.opacity = (s === 'S01' || s === 'S03') ? '0.5' : '1';

  if (s === 'S04') {
    els.offsetColorLabel.textContent = 'Warna Garis Tepian Huruf';
    els.outlineColorLabel.textContent = 'Warna Blok 3D Extrude';
  } else if (s === 'S08') {
    els.offsetColorLabel.textContent = 'Warna Garis Offset Luar Kapsul';
  } else {
    els.offsetColorLabel.textContent = 'Warna Garis Offset / Contour';
  }
}

// Render Style Cards
function renderStyles() {
  els.styleGrid.innerHTML = STYLES_CATALOG.map(s => `
    <button type="button" class="style-card ${state.styleCode === s.code ? 'active' : ''}" data-style="${s.code}">
      <span class="style-code" style="background:${s.badgeColor}">${s.code}</span>
      <div class="style-name">${s.name}</div>
      <div class="style-desc">${s.desc}</div>
    </button>
  `).join('');

  els.styleGrid.querySelectorAll('.style-card').forEach(btn => {
    btn.addEventListener('click', () => {
      state.styleCode = btn.dataset.style;
      renderStyles();
      updateStyleControlVisibility();
      renderColorControls();
      renderStickerPreview();
    });
  });
}

// Render Color Controls (Solid, Outline, S05 Custom Gradient, S06 Photo, S07 Color Mix)
function renderColorControls() {
  // Solid colors
  els.solidColorSwatches.innerHTML = SOLID_COLORS.map(c => `
    <button type="button" class="swatch ${state.solidColor.toLowerCase() === c.value.toLowerCase() ? 'active' : ''}"
      style="background:${c.value}" title="${c.name}" data-color="${c.value}" data-name="${c.name}"></button>
  `).join('') + `<input type="color" id="customSolidPicker" class="color-picker-native" value="${state.solidColor}" title="Pilih warna custom" />`;

  els.solidColorSwatches.querySelectorAll('.swatch').forEach(b => {
    b.addEventListener('click', () => {
      state.solidColor = b.dataset.color;
      state.solidColorName = b.dataset.name;
      renderColorControls();
      renderStickerPreview();
    });
  });
  document.getElementById('customSolidPicker').addEventListener('input', e => {
    state.solidColor = e.target.value;
    state.solidColorName = `Custom`;
    renderStickerPreview();
  });

  // Offset / Contour colors (S02-S08)
  const OFFSET_SWATCHES = [
    { name: 'Putih Bersih', value: '#ffffff' },
    { name: 'Hitam Pekat', value: '#0f172a' },
    { name: 'Pink Fuchsia', value: '#ec4899' },
    { name: 'Kuning Cerah', value: '#facc15' },
    { name: 'Biru Langit', value: '#38bdf8' },
    { name: 'Ungu Violet', value: '#7c3aed' },
    { name: 'Hijau Emerald', value: '#10b981' },
    { name: 'Merah Cerah', value: '#ef4444' }
  ];
  els.offsetColorSwatches.innerHTML = OFFSET_SWATCHES.map(c => `
    <button type="button" class="swatch ${state.offsetColor.toLowerCase() === c.value.toLowerCase() ? 'active' : ''}"
      style="background:${c.value}" title="${c.name}" data-color="${c.value}" data-name="${c.name}"></button>
  `).join('') + `<input type="color" id="customOffsetPicker" class="color-picker-native" value="${state.offsetColor}" title="Pilih warna garis offset custom" />`;

  els.offsetColorSwatches.querySelectorAll('.swatch').forEach(b => {
    b.addEventListener('click', () => {
      state.offsetColor = b.dataset.color;
      state.offsetColorName = b.dataset.name;
      renderColorControls();
      renderStickerPreview();
    });
  });
  document.getElementById('customOffsetPicker').addEventListener('input', e => {
    state.offsetColor = e.target.value;
    state.offsetColorName = `Custom (${e.target.value.toUpperCase()})`;
    renderStickerPreview();
  });

  // Outline / 3D colors
  els.outlineColorSwatches.innerHTML = OUTLINE_COLORS.map(c => `
    <button type="button" class="swatch ${state.outlineColor.toLowerCase() === c.value.toLowerCase() ? 'active' : ''}"
      style="background:${c.value}" title="${c.name}" data-color="${c.value}" data-name="${c.name}"></button>
  `).join('') + `<input type="color" id="customOutlinePicker" class="color-picker-native" value="${state.outlineColor}" title="Pilih warna custom" />`;

  els.outlineColorSwatches.querySelectorAll('.swatch').forEach(b => {
    b.addEventListener('click', () => {
      state.outlineColor = b.dataset.color;
      state.outlineColorName = b.dataset.name;
      renderColorControls();
      renderStickerPreview();
    });
  });
  document.getElementById('customOutlinePicker').addEventListener('input', e => {
    state.outlineColor = e.target.value;
    state.outlineColorName = `Custom`;
    renderStickerPreview();
  });

  // S03 Multi-Layer Offset Builder
  renderOffsetLayersControls();

  // S05 Gradient Presets + Custom Stop Editor
  renderGradientControls();

  // S06 Photo Presets
  els.photoPresetBtns.innerHTML = PHOTO_PRESETS.map(p => `
    <button type="button" class="icon-btn ${!state.customPhotoDataUrl && state.photoPresetId === p.id ? 'active' : ''}" data-photo="${p.id}">
      🖼️ ${p.name}
    </button>
  `).join('');

  els.photoPresetBtns.querySelectorAll('.icon-btn').forEach(b => {
    b.addEventListener('click', () => {
      state.photoPresetId = b.dataset.photo;
      state.customPhotoDataUrl = null;
      els.photoUploadInput.value = '';
      renderColorControls();
      renderStickerPreview();
    });
  });

  // S07 Color Mix Per Huruf
  renderColorMixControls();
}

function renderOffsetLayersControls() {
  els.offsetLayersList.innerHTML = state.offsetLayers.map((layer, idx) => `
    <div class="offset-layer-row">
      <span class="offset-layer-tag">Layer ${idx + 1}</span>
      <input type="color" class="color-picker-native" data-layer-color="${idx}" value="${layer.color}" title="Warna Layer ${idx + 1}" />
      <input type="range" class="range-slider" data-layer-width="${idx}" min="4" max="32" step="1" value="${layer.width}" />
      <span class="grad-stop-pct" id="layerWidth_${idx}">${layer.width}px</span>
      <button type="button" class="icon-btn" data-layer-del="${idx}" style="padding:4px 7px;${state.offsetLayers.length <= 2 ? 'opacity:0.35;' : ''}" ${state.offsetLayers.length <= 2 ? 'disabled' : ''} title="Hapus layer">✕</button>
    </div>
  `).join('');

  els.offsetLayersList.querySelectorAll('[data-layer-color]').forEach(inp => {
    inp.addEventListener('input', e => {
      const i = parseInt(inp.dataset.layerColor, 10);
      state.offsetLayers[i].color = e.target.value;
      renderStickerPreview();
    });
  });

  els.offsetLayersList.querySelectorAll('[data-layer-width]').forEach(inp => {
    inp.addEventListener('input', e => {
      const i = parseInt(inp.dataset.layerWidth, 10);
      state.offsetLayers[i].width = parseInt(e.target.value, 10);
      const lbl = document.getElementById(`layerWidth_${i}`);
      if (lbl) lbl.textContent = `${state.offsetLayers[i].width}px`;
      renderStickerPreview();
    });
  });

  els.offsetLayersList.querySelectorAll('[data-layer-del]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (state.offsetLayers.length <= 2) return;
      const i = parseInt(btn.dataset.layerDel, 10);
      state.offsetLayers.splice(i, 1);
      renderOffsetLayersControls();
      renderStickerPreview();
    });
  });
}

function renderGradientControls() {
  els.gradientSwatches.innerHTML = GRADIENT_PRESETS.map(g => {
    const css = g.stops.map(s => `${s.color} ${s.pos}%`).join(', ');
    return `
      <button type="button" class="gradient-pill ${state.gradientPresetId === g.id ? 'active' : ''}"
        style="background:linear-gradient(90deg, ${css})" data-grad="${g.id}">
        ${g.name}
      </button>
    `;
  }).join('');

  els.gradientSwatches.querySelectorAll('.gradient-pill').forEach(b => {
    b.addEventListener('click', () => {
      const preset = GRADIENT_PRESETS.find(x => x.id === b.dataset.grad);
      if (!preset) return;
      state.gradientPresetId = preset.id;
      state.gradientAngle = preset.angle;
      state.gradientStops = preset.stops.map(s => ({ ...s }));
      els.gradAngleSlider.value = state.gradientAngle;
      els.gradAngleVal.textContent = `${state.gradientAngle}°`;
      renderGradientControls();
      renderStickerPreview();
    });
  });

  // Live gradient bar
  const sorted = [...state.gradientStops].sort((a, b) => a.pos - b.pos);
  els.gradBarPreview.style.background = `linear-gradient(${state.gradientAngle + 90}deg, ${sorted.map(s => `${s.color} ${s.pos}%`).join(', ')})`;

  // Stop rows
  els.gradStopsList.innerHTML = state.gradientStops.map((st, idx) => `
    <div class="grad-stop-row">
      <input type="color" class="color-picker-native" data-stop-color="${idx}" value="${st.color}" title="Warna titik #${idx + 1}" />
      <input type="range" class="range-slider" data-stop-pos="${idx}" min="0" max="100" step="1" value="${st.pos}" />
      <span class="grad-stop-pct" id="stopPct_${idx}">${st.pos}%</span>
      <button type="button" class="icon-btn" data-stop-del="${idx}" style="padding:4px 7px;" ${state.gradientStops.length <= 2 ? 'disabled style="opacity:0.35;padding:4px 7px;"' : ''} title="Hapus titik">✕</button>
    </div>
  `).join('');

  els.gradStopsList.querySelectorAll('[data-stop-color]').forEach(inp => {
    inp.addEventListener('input', e => {
      const i = parseInt(inp.dataset.stopColor, 10);
      state.gradientStops[i].color = e.target.value;
      state.gradientPresetId = 'custom';
      const s = [...state.gradientStops].sort((a, b) => a.pos - b.pos);
      els.gradBarPreview.style.background = `linear-gradient(${state.gradientAngle + 90}deg, ${s.map(x => `${x.color} ${x.pos}%`).join(', ')})`;
      renderStickerPreview();
    });
  });

  els.gradStopsList.querySelectorAll('[data-stop-pos]').forEach(inp => {
    inp.addEventListener('input', e => {
      const i = parseInt(inp.dataset.stopPos, 10);
      state.gradientStops[i].pos = parseInt(e.target.value, 10);
      state.gradientPresetId = 'custom';
      const lbl = document.getElementById(`stopPct_${i}`);
      if (lbl) lbl.textContent = `${state.gradientStops[i].pos}%`;
      const s = [...state.gradientStops].sort((a, b) => a.pos - b.pos);
      els.gradBarPreview.style.background = `linear-gradient(${state.gradientAngle + 90}deg, ${s.map(x => `${x.color} ${x.pos}%`).join(', ')})`;
      renderStickerPreview();
    });
  });

  els.gradStopsList.querySelectorAll('[data-stop-del]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (state.gradientStops.length <= 2) return;
      const i = parseInt(btn.dataset.stopDel, 10);
      state.gradientStops.splice(i, 1);
      state.gradientPresetId = 'custom';
      renderGradientControls();
      renderStickerPreview();
    });
  });
}

function renderColorMixControls() {
  syncLetterColorsLength();

  // Preset palette pills
  els.colorMixPresetRow.innerHTML = COLOR_MIX_PRESETS.map(p => `
    <button type="button" class="icon-btn ${state.colorMixPresetId === p.id ? 'active' : ''}" data-mix-preset="${p.id}">
      <span style="display:inline-flex;gap:2px;">${p.colors.slice(0, 4).map(c => `<span style="width:9px;height:9px;border-radius:50%;background:${c};display:inline-block;"></span>`).join('')}</span>
      ${p.name}
    </button>
  `).join('');

  els.colorMixPresetRow.querySelectorAll('[data-mix-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = COLOR_MIX_PRESETS.find(x => x.id === btn.dataset.mixPreset);
      if (!p) return;
      state.colorMixPresetId = p.id;
      const chars = getNonSpaceChars(state.text || 'Nama');
      state.letterColors = chars.map((_, idx) => p.colors[idx % p.colors.length]);
      renderColorMixControls();
      renderStickerPreview();
    });
  });

  // Per-letter pickers
  const chars = getNonSpaceChars(state.text || 'Nama');
  els.letterColorsGrid.innerHTML = chars.map((ch, idx) => {
    const col = state.letterColors[idx] || '#ec4899';
    return `
      <div class="letter-color-chip">
        <span class="letter-idx">#${idx + 1}</span>
        <span class="letter-char" style="color:${col}">${escapeXml(ch)}</span>
        <input type="color" class="color-picker-native" data-letter-idx="${idx}" value="${col}" title="Warna huruf ke-${idx + 1} (${escapeXml(ch)})" />
      </div>
    `;
  }).join('');

  els.letterColorsGrid.querySelectorAll('[data-letter-idx]').forEach(inp => {
    inp.addEventListener('input', e => {
      const i = parseInt(inp.dataset.letterIdx, 10);
      state.letterColors[i] = e.target.value;
      state.colorMixPresetId = 'custom';
      const charEl = inp.parentElement.querySelector('.letter-char');
      if (charEl) charEl.style.color = e.target.value;
      renderStickerPreview();
    });
  });
}

// Render Height Presets
function renderHeightPresets() {
  els.heightGrid.innerHTML = HEIGHT_PRESETS.map(h => `
    <button type="button" class="height-card ${state.heightPresetId === h.id ? 'active' : ''}" data-height-id="${h.id}">
      <div class="height-title">${h.label}</div>
      <div class="height-desc">${h.desc}</div>
    </button>
  `).join('');

  els.customHeightWrap.classList.toggle('hidden', state.heightPresetId !== 'custom');

  els.heightGrid.querySelectorAll('.height-card').forEach(btn => {
    btn.addEventListener('click', () => {
      const preset = getHeightPresetById(btn.dataset.heightId);
      state.heightPresetId = preset.id;
      if (preset.id !== 'custom') {
        state.heightCm = preset.cm;
      } else {
        state.heightCm = Math.max(0.2, parseFloat(els.customHeightInput.value) || 2.5);
      }
      renderHeightPresets();
      updateDimensionReadout();
      renderPreviewMeta();
      renderSpecTable();
    });
  });
}

// Render Category Tabs & 63 Fonts Grid
function renderCategoryTabs() {
  els.categoryTabs.innerHTML = FONT_CATEGORIES.map(c => `
    <button type="button" class="cat-tab ${state.categoryFilter === c.id ? 'active' : ''}" data-cat="${c.id}">
      ${c.icon} ${c.name}
    </button>
  `).join('');

  els.categoryTabs.querySelectorAll('.cat-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      state.categoryFilter = btn.dataset.cat;
      renderCategoryTabs();
      renderFontGrid();
    });
  });
}

function renderFontGrid() {
  const q = state.searchQuery.trim().toLowerCase();
  const sampleText = (state.text || 'AQILLA').trim() || 'AQILLA';

  const filtered = FONTS_CATALOG.filter(f => {
    const matchCat = state.categoryFilter === 'all' || f.category === state.categoryFilter;
    const matchQ = !q || f.code.toLowerCase().includes(q) || f.name.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  els.fontCountInfo.textContent = `Menampilkan ${filtered.length} dari ${FONTS_CATALOG.length} Font`;

  if (!filtered.length) {
    els.fontGrid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:24px;color:var(--text-muted);">Font tidak ditemukan. Coba kata kunci lain ya!</div>`;
    return;
  }

  els.fontGrid.innerHTML = filtered.map(f => `
    <div class="font-card ${state.fontCode === f.code ? 'active' : ''}" data-font="${f.code}">
      <div class="font-card-head">
        <span class="font-code">${f.code}</span>
        <span class="font-label">${f.name}</span>
      </div>
      <div class="font-sample" style="font-family:${f.family};font-weight:${f.weight || 400};font-style:${f.style || 'normal'};">
        ${escapeXml(sampleText)}
      </div>
    </div>
  `).join('');

  els.fontGrid.querySelectorAll('.font-card').forEach(card => {
    card.addEventListener('click', () => {
      state.fontCode = card.dataset.font;
      renderFontGrid();
      renderStickerPreview();
    });
  });
}

// Helper: Draw rounded rectangle on Canvas
function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// Helper: Wrap text cleanly inside Canvas
function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = String(text).split(/\s+/);
  let line = '';
  let curY = y;
  for (let i = 0; i < words.length; i++) {
    const testLine = line ? line + ' ' + words[i] : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, curY);
      line = words[i];
      curY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) ctx.fillText(line, x, curY);
  return curY + lineHeight;
}

// Render SVG to Image object
function loadStickerSvgAsImage() {
  return new Promise((resolve, reject) => {
    const serializer = new XMLSerializer();
    const svgStr = serializer.serializeToString(els.stickerSvg);
    const svgBlob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = err => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

// Export 1: Full Spec Sheet Image (Gambar + Font + Style + Warna + Estimasi Lembar 19x15cm + Keterangan Karakter)
async function exportSpecSheetPng() {
  try {
    const stickerImg = await loadStickerSvgAsImage();
    const font = getFontByCode(state.fontCode);
    const style = getStyleByCode(state.styleCode);
    const layoutData = calculateSheetLayout();
    const sizes = layoutData.perSizeResults;
    const extraSizeHeight = Math.max(0, sizes.length) * 34;

    const W = 1400;
    const H = 1120 + extraSizeHeight;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Outer background
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, W, H);

    // Header gradient banner
    const hdrGrad = ctx.createLinearGradient(0, 0, W, 110);
    hdrGrad.addColorStop(0, '#ec4899');
    hdrGrad.addColorStop(1, '#f97316');
    ctx.fillStyle = hdrGrad;
    ctx.fillRect(0, 0, W, 116);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 34px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(state.settings.storeName.toUpperCase(), 54, 54);
    ctx.font = '600 20px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.fillText('Make It Happen. Make It Memorable  •  SPESIFIKASI ORDER STICKER UV', 54, 90);

    // Date stamp right
    const nowStr = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
    ctx.textAlign = 'right';
    ctx.font = '700 20px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(nowStr, W - 54, 72);
    ctx.textAlign = 'left';

    // Preview Stage Card
    const stageX = 54, stageY = 148, stageW = W - 108, stageH = 390;
    roundRectPath(ctx, stageX, stageY, stageW, stageH, 26);
    const stageGrad = ctx.createLinearGradient(stageX, stageY, stageX + stageW, stageY + stageH);
    stageGrad.addColorStop(0, '#1e293b');
    stageGrad.addColorStop(1, '#0f172a');
    ctx.fillStyle = stageGrad;
    ctx.fill();

    // Draw Sticker Image centered inside stage
    const drawW = 1140;
    const drawH = 370;
    ctx.drawImage(stickerImg, stageX + (stageW - drawW) / 2, stageY + (stageH - drawH) / 2, drawW, drawH);

    // Spec Details Container
    const boxX = 54, boxY = 568, boxW = W - 108, boxH = 500 + extraSizeHeight;
    roundRectPath(ctx, boxX, boxY, boxW, boxH, 26);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#e2e8f0';
    ctx.stroke();

    // Spec Rows
    const leftX = boxX + 42;
    const valX = boxX + 350;
    const maxValW = boxW - 390;
    let curY = boxY + 58;
    const rowGap = 66;

    const drawRow = (label, value, extraDrawer, customHeight) => {
      ctx.fillStyle = '#64748b';
      ctx.font = '700 22px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(label, leftX, curY);

      ctx.fillStyle = '#0f172a';
      ctx.font = '800 24px "Plus Jakarta Sans", system-ui, sans-serif';
      if (extraDrawer) {
        extraDrawer(valX, curY);
      } else {
        wrapCanvasText(ctx, value, valX, curY, maxValW, 30);
      }

      const stepH = customHeight || rowGap;
      // Divider
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(leftX, curY + stepH - 44);
      ctx.lineTo(boxX + boxW - 42, curY + stepH - 44);
      ctx.stroke();

      curY += stepH;
    };

    drawRow('NAMA STICKER', (state.text || 'Nama Kamu').trim());
    drawRow('FONT KATALOG', `${font.code} — ${font.name}   (Kerapatan Huruf: ${state.letterSpacing} px)`);
    const styleOffsetSummary = state.styleCode === 'S01'
      ? 'Tanpa Offset'
      : state.styleCode === 'S03'
        ? `${state.offsetLayers.length} Layer (${state.offsetLayers.map((l, i) => `L${i + 1}:${l.width}px`).join(' + ')})`
        : `${state.offsetThickness}px • ${state.offsetColorName} ${state.offsetColor.toUpperCase()}`;
    drawRow('STYLE HURUF', `${style.code} — ${style.name}   (Offset: ${styleOffsetSummary})`);

    // Row 4: Warna yang digunakan (with visual swatches!)
    drawRow('WARNA DIGUNAKAN', '', (x, y) => {
      if (state.styleCode === 'S05') {
        const sorted = [...state.gradientStops].sort((a, b) => a.pos - b.pos);
        const g = ctx.createLinearGradient(x, y - 18, x + 220, y - 18);
        sorted.forEach(s => g.addColorStop(s.pos / 100, s.color));
        roundRectPath(ctx, x, y - 20, 220, 24, 12);
        ctx.fillStyle = g;
        ctx.fill();
        ctx.strokeStyle = '#cbd5e1';
        ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.font = '700 19px "Plus Jakarta Sans", system-ui, sans-serif';
        const txt = `Arah ${state.gradientAngle}° • ` + sorted.map(s => `${s.color.toUpperCase()}(${s.pos}%)`).join(' → ');
        wrapCanvasText(ctx, txt, x + 236, y - 2, maxValW - 236, 24);
      } else if (state.styleCode === 'S07') {
        const chars = getNonSpaceChars(state.text || 'Nama');
        let cxPos = x;
        chars.slice(0, 12).forEach((ch, idx) => {
          const col = state.letterColors[idx] || '#ec4899';
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(cxPos + 10, y - 8, 10, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#cbd5e1';
          ctx.stroke();
          ctx.fillStyle = '#0f172a';
          ctx.font = '800 19px "Plus Jakarta Sans", system-ui, sans-serif';
          ctx.fillText(ch, cxPos + 26, y - 1);
          cxPos += 62;
        });
      } else if (state.styleCode === 'S06') {
        ctx.fillStyle = '#0f172a';
        ctx.font = '800 22px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText(getColorSummaryText(), x, y);
      } else if (state.styleCode === 'S03') {
        let cxPos = x;
        // Main letter color + each offset layer dot
        const chips = [{ col: state.solidColor, lbl: 'Huruf' }, ...state.offsetLayers.map((l, i) => ({ col: l.color, lbl: `L${i + 1}(${l.color.toUpperCase()})` }))];
        chips.forEach(ch => {
          ctx.fillStyle = ch.col;
          ctx.beginPath();
          ctx.arc(cxPos + 10, y - 8, 10, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#94a3b8';
          ctx.stroke();
          ctx.fillStyle = '#0f172a';
          ctx.font = '700 18px "Plus Jakarta Sans", system-ui, sans-serif';
          ctx.fillText(ch.lbl, cxPos + 25, y - 2);
          cxPos += ctx.measureText(ch.lbl).width + 42;
        });
      } else {
        ctx.fillStyle = state.solidColor;
        ctx.beginPath();
        ctx.arc(x + 12, y - 8, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#94a3b8';
        ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.font = '800 22px "Plus Jakarta Sans", system-ui, sans-serif';
        let label = `${state.solidColorName} (${state.solidColor.toUpperCase()})`;
        if (state.styleCode === 'S04') {
          label += `  +  3D ${state.outlineColorName} (${state.outlineColor.toUpperCase()})`;
        }
        ctx.fillText(label, x + 34, y);
      }
    });

    // Row 5: Ukuran Sticker (1 Lembar 19x15 cm + Estimasi Pcs)
    const sizeRowH = rowGap + extraSizeHeight;
    drawRow('UKURAN (19×15 CM)', '', (x, y) => {
      sizes.forEach((res, idx) => {
        const d = res.dims;
        ctx.fillStyle = '#0f172a';
        ctx.font = '800 22px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText(
          `${idx + 1}. Tinggi ${d.heightCm.toFixed(1)} cm × Panjang ±${d.widthCm.toFixed(1)} cm (${d.heightMm}×${d.widthMm} mm)  →  ±${res.count} pcs  [${res.size.desc}]`,
          x,
          y + idx * 34
        );
      });
      ctx.fillStyle = '#db2777';
      ctx.font = '800 20px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(
        `Total Estimasi 1 Lembar (19 × 15 cm): ±${layoutData.totalPcs} pcs`,
        x,
        y + sizes.length * 34
      );
    }, sizeRowH);

    // Row 6: Keterangan Tambahan Karakter (last row, no divider)
    ctx.fillStyle = '#64748b';
    ctx.font = '700 22px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('TAMBAHAN KARAKTER', leftX, curY);

    const charText = state.hasCharacter
      ? `YA — ${state.characterDesc.trim() || '(Belum diisi deskripsi karakter)'}`
      : 'Tidak ada tambahan karakter';
    ctx.fillStyle = state.hasCharacter ? '#db2777' : '#475569';
    ctx.font = '800 23px "Plus Jakarta Sans", system-ui, sans-serif';
    wrapCanvasText(ctx, charText, valX, curY, maxValW, 30);

    // Trigger Download
    const safeName = (state.text || 'sticker').trim().replace(/[^a-z0-9_-]/gi, '_');
    const a = document.createElement('a');
    a.download = `Order_StickerUV_${safeName}_${font.code.replace('#', 'F')}_${style.code}.png`;
    a.href = canvas.toDataURL('image/png');
    a.click();
    showToast('Gambar Spesifikasi Order berhasil di-export!');
  } catch (err) {
    console.error(err);
    showToast('Gagal export gambar. Coba ulangi ya.');
  }
}

// Export 2: Sticker Preview Only (Transparent PNG)
async function downloadStickerOnlyPng() {
  try {
    const img = await loadStickerSvgAsImage();
    const canvas = document.createElement('canvas');
    canvas.width = 1600;
    canvas.height = 520;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    const safeName = (state.text || 'sticker').trim().replace(/[^a-z0-9_-]/gi, '_');
    const a = document.createElement('a');
    a.download = `Preview_${safeName}_${state.fontCode.replace('#', 'F')}_${state.styleCode}.png`;
    a.href = canvas.toDataURL('image/png');
    a.click();
    showToast('Preview sticker transparan disimpan!');
  } catch (e) {
    showToast('Gagal menyimpan PNG.');
  }
}

// WhatsApp Share Text
function sendToWhatsApp() {
  const font = getFontByCode(state.fontCode);
  const style = getStyleByCode(state.styleCode);
  const layoutData = calculateSheetLayout();
  const sizesLines = layoutData.perSizeResults.map((res, idx) => {
    const d = res.dims;
    return `   ${idx + 1}. Tinggi ${d.heightCm.toFixed(1)} cm × Panjang ±${d.widthCm.toFixed(1)} cm (${d.heightMm}×${d.widthMm} mm) — estimasi *±${res.count} pcs* (${res.size.desc})`;
  });
  const charText = state.hasCharacter
    ? `Ya — ${state.characterDesc.trim() || '(akan dijelaskan)'}`
    : 'Tidak ada';

  const lines = [
    `Halo *${state.settings.storeName}*, saya mau order *Sticker UV Nama (1 Lembar 19×15 cm)* ✨`,
    '',
    `• *Nama:* ${(state.text || 'Nama Kamu').trim()}`,
    `• *Font:* ${font.code} (${font.name})`,
    `• *Style:* ${style.code} (${style.name})`,
    `• *Kerapatan Huruf:* ${state.letterSpacing} px`,
    `• *Tebal Offset:* ${state.styleCode === 'S01' ? 'Tanpa Offset' : state.offsetThickness + ' px'}`,
    `• *Warna:* ${getColorSummaryText()}`,
    `• *Ukuran dalam 1 Lembar 19×15 cm (Total ±${layoutData.totalPcs} pcs):*`,
    ...sizesLines,
    `• *Tambahan Karakter:* ${charText}`,
    '',
    '(Gambar spesifikasi order saya lampirkan juga ya kak 🙏)'
  ];

  const waNum = (state.settings.waNumber || '').replace(/[^0-9]/g, '');
  const waUrl = waNum
    ? `https://wa.me/${waNum}?text=${encodeURIComponent(lines.join('\n'))}`
    : `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
  window.open(waUrl, '_blank');
}

// Modals
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

// Event Listeners
function bindEvents() {
  els.nameInput.addEventListener('input', e => {
    state.text = e.target.value;
    syncLetterColorsLength();
    if (state.styleCode === 'S07') renderColorMixControls();
    renderStickerPreview();
    renderFontGrid();
  });

  document.querySelectorAll('.sample-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.text = btn.dataset.sample;
      els.nameInput.value = state.text;
      syncLetterColorsLength();
      if (state.styleCode === 'S07') renderColorMixControls();
      renderStickerPreview();
      renderFontGrid();
    });
  });

  // Letter spacing slider
  els.letterSpacingSlider.addEventListener('input', e => {
    state.letterSpacing = parseInt(e.target.value, 10);
    els.letterSpacingVal.textContent = `${state.letterSpacing} px`;
    renderStickerPreview();
  });
  els.resetSpacingBtn.addEventListener('click', () => {
    state.letterSpacing = 0;
    els.letterSpacingSlider.value = 0;
    els.letterSpacingVal.textContent = '0 px';
    renderStickerPreview();
  });

  // Offset thickness slider
  els.offsetSlider.addEventListener('input', e => {
    state.offsetThickness = parseInt(e.target.value, 10);
    els.offsetThicknessVal.textContent = `${state.offsetThickness} px`;
    renderStickerPreview();
  });
  els.resetOffsetBtn.addEventListener('click', () => {
    state.offsetThickness = 22;
    els.offsetSlider.value = 22;
    els.offsetThicknessVal.textContent = '22 px';
    renderStickerPreview();
  });

  // Randomize combo
  els.randomComboBtn.addEventListener('click', () => {
    const randFont = FONTS_CATALOG[Math.floor(Math.random() * FONTS_CATALOG.length)];
    const randStyle = STYLES_CATALOG[Math.floor(Math.random() * STYLES_CATALOG.length)];
    const randColor = SOLID_COLORS[Math.floor(Math.random() * (SOLID_COLORS.length - 1))];
    const randGrad = GRADIENT_PRESETS[Math.floor(Math.random() * GRADIENT_PRESETS.length)];
    state.fontCode = randFont.code;
    state.styleCode = randStyle.code;
    state.solidColor = randColor.value;
    state.solidColorName = randColor.name;
    state.gradientPresetId = randGrad.id;
    state.gradientAngle = randGrad.angle;
    state.gradientStops = randGrad.stops.map(s => ({ ...s }));
    renderStyles();
    updateStyleControlVisibility();
    renderColorControls();
    renderFontGrid();
    renderStickerPreview();
    showToast(`Gaya acak: ${randFont.code} + ${randStyle.code}`);
  });

  // Preview background switcher
  document.querySelectorAll('.bg-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      document.querySelectorAll('.bg-dot').forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
      els.previewStage.className = `preview-stage ${dot.dataset.bg}`;
    });
  });

  // S03 Add Offset Layer button
  els.addOffsetLayerBtn.addEventListener('click', () => {
    if (state.offsetLayers.length >= 6) {
      showToast('Maksimal 6 layer offset ya!');
      return;
    }
    const palette = ['#facc15', '#ec4899', '#38bdf8', '#10b981', '#0f172a', '#ffffff'];
    const nextCol = palette[state.offsetLayers.length % palette.length];
    state.offsetLayers.push({ color: nextCol, width: 12 });
    renderOffsetLayersControls();
    renderStickerPreview();
  });

  // S05 Custom Gradient controls
  els.addGradStopBtn.addEventListener('click', () => {
    if (state.gradientStops.length >= 8) {
      showToast('Maksimal 8 titik warna gradasi ya!');
      return;
    }
    const randomCol = SOLID_COLORS[Math.floor(Math.random() * (SOLID_COLORS.length - 2))].value;
    state.gradientStops.push({ color: randomCol, pos: 50 });
    state.gradientPresetId = 'custom';
    renderGradientControls();
    renderStickerPreview();
  });

  els.gradAngleSlider.addEventListener('input', e => {
    state.gradientAngle = parseInt(e.target.value, 10);
    els.gradAngleVal.textContent = `${state.gradientAngle}°`;
    state.gradientPresetId = 'custom';
    const s = [...state.gradientStops].sort((a, b) => a.pos - b.pos);
    els.gradBarPreview.style.background = `linear-gradient(${state.gradientAngle + 90}deg, ${s.map(x => `${x.color} ${x.pos}%`).join(', ')})`;
    renderStickerPreview();
  });

  document.querySelectorAll('[data-angle]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.gradientAngle = parseInt(btn.dataset.angle, 10);
      els.gradAngleSlider.value = state.gradientAngle;
      els.gradAngleVal.textContent = `${state.gradientAngle}°`;
      renderGradientControls();
      renderStickerPreview();
    });
  });

  // S06 Photo upload
  els.photoUploadInput.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      state.customPhotoDataUrl = ev.target.result;
      renderColorControls();
      renderStickerPreview();
      showToast('Foto custom terpasang di dalam huruf!');
    };
    reader.readAsDataURL(file);
  });

  // S07 Randomize per-letter colors
  els.randomMixColorsBtn.addEventListener('click', () => {
    const chars = getNonSpaceChars(state.text || 'Nama');
    const pool = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899'];
    state.letterColors = chars.map(() => pool[Math.floor(Math.random() * pool.length)]);
    state.colorMixPresetId = 'custom';
    renderColorMixControls();
    renderStickerPreview();
  });

  // Character Add-on checkbox & description (affects estimated width & sheet packing!)
  els.addCharacterCheckbox.addEventListener('change', e => {
    state.hasCharacter = e.target.checked;
    els.characterDescWrap.classList.toggle('hidden', !state.hasCharacter);
    updateDimensionReadout();
    renderPreviewMeta();
    renderSpecTable();
  });
  els.characterDescInput.addEventListener('input', e => {
    state.characterDesc = e.target.value;
    renderSpecTable();
  });

  // Font search
  els.fontSearchInput.addEventListener('input', e => {
    state.searchQuery = e.target.value;
    renderFontGrid();
  });

  // Custom height input & Add Size button
  els.customHeightInput.addEventListener('input', e => {
    const val = parseFloat(e.target.value);
    if (!isNaN(val) && val > 0) {
      state.heightCm = val;
      updateDimensionReadout();
      renderPreviewMeta();
      renderSpecTable();
    }
  });
  els.addSizeBtn.addEventListener('click', addSelectedSize);

  // Export actions
  els.exportSpecPngBtn.addEventListener('click', exportSpecSheetPng);
  els.downloadStickerOnlyBtn.addEventListener('click', downloadStickerOnlyPng);
  els.sendWaBtn.addEventListener('click', sendToWhatsApp);

  // Re-measure bbox once web fonts finish loading
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      renderStickerPreview();
    });
  }
}

// Init
function init() {
  loadSettings();
  els.storeTitle.textContent = state.settings.storeName;
  renderStyles();
  updateStyleControlVisibility();
  renderColorControls();
  renderCategoryTabs();
  renderFontGrid();
  renderHeightPresets();
  renderStickerPreview();
  bindEvents();
}

init();
