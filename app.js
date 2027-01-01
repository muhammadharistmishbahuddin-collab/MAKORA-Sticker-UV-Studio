// Sticker UV Studio — Interactive Customizer & Spec Sheet Image Exporter

const DEFAULT_SETTINGS = {
  storeName: 'MAKORA — Sticker UV Custom Studio',
  waNumber: '6285111367141' // Nomor WA tujuan (085111367141)
};

function createLineConfig(base = null) {
  if (base) {
    return {
      fontCode: base.fontCode,
      styleCode: base.styleCode,
      letterSpacing: base.letterSpacing,
      offsetThickness: base.offsetThickness,
      scale: base.scale ?? 1.0,
      solidColor: base.solidColor,
      solidColorName: base.solidColorName,
      offsetColor: base.offsetColor,
      offsetColorName: base.offsetColorName,
      outlineColor: base.outlineColor,
      outlineColorName: base.outlineColorName,
      offsetLayers: base.offsetLayers.map(l => ({ ...l })),
      gradientPresetId: base.gradientPresetId,
      gradientAngle: base.gradientAngle,
      gradientStops: base.gradientStops.map(s => ({ ...s })),
      photoPresetId: base.photoPresetId,
      customPhotoDataUrl: base.customPhotoDataUrl,
      colorMixPresetId: base.colorMixPresetId,
      letterColors: [...base.letterColors]
    };
  }
  return {
    fontCode: '#23',
    styleCode: 'S07',
    letterSpacing: 0,
    offsetThickness: 22,
    scale: 1.0,
    solidColor: '#e11d74',
    solidColorName: 'Pink Fuchsia',
    offsetColor: '#ffffff',
    offsetColorName: 'Putih Bersih',
    outlineColor: '#4c1d95',
    outlineColorName: 'Ungu Gelap',
    offsetLayers: [
      { color: '#ffffff', width: 14 },
      { color: '#4c1d95', width: 14 }
    ],
    gradientPresetId: 'rainbow-bright',
    gradientAngle: 0,
    gradientStops: [
      { color: '#ff4d6d', pos: 0 },
      { color: '#ffb703', pos: 33 },
      { color: '#2ec4b6', pos: 66 },
      { color: '#3a86ff', pos: 100 }
    ],
    photoPresetId: 'sunset-mountain',
    customPhotoDataUrl: null,
    colorMixPresetId: 'kids-bright',
    letterColors: ['#38bdf8', '#facc15', '#ef4444', '#a855f7', '#22c55e', '#f97316']
  };
}

const state = {
  text: 'AQILLA',
  lineHeight: 1.0,
  textAlign: 'center',
  // Konfigurasi font, style, warna, spasi & skala per baris
  lineConfigs: [createLineConfig()],
  activeLineIdx: 0, // -1 = Semua Baris, 0 = Baris 1, 1 = Baris 2, dst.
  // Tambahan Karakter (Checklist + Deskripsi)
  hasCharacter: false,
  characterDesc: '',
  // Ukuran Tinggi Sticker (Multi-size dalam 1 lembar 19x15 cm + Panjang auto-locked)
  heightPresetId: 'h-20',
  heightCm: 2.0,
  selectedSizes: [
    { id: 'sz_init_1', presetId: 'h-20', heightCm: 2.0, desc: 'Untuk Tumbler, Botol & Laptop', targetQty: null, isAutoPrimary: true }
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
  lineSelectorBar: document.getElementById('lineSelectorBar'),
  lineTabsRow: document.getElementById('lineTabsRow'),
  syncAllLinesBtn: document.getElementById('syncAllLinesBtn'),
  step2LineBadge: document.getElementById('step2LineBadge'),
  step3LineBadge: document.getElementById('step3LineBadge'),
  nameInput: document.getElementById('nameInput'),
  randomComboBtn: document.getElementById('randomComboBtn'),
  letterSpacingSlider: document.getElementById('letterSpacingSlider'),
  letterSpacingVal: document.getElementById('letterSpacingVal'),
  resetSpacingBtn: document.getElementById('resetSpacingBtn'),
  lineHeightSliderBox: document.getElementById('lineHeightSliderBox'),
  lineHeightSlider: document.getElementById('lineHeightSlider'),
  lineHeightVal: document.getElementById('lineHeightVal'),
  resetLineHeightBtn: document.getElementById('resetLineHeightBtn'),
  lineScaleSliderBox: document.getElementById('lineScaleSliderBox'),
  lineScaleSlider: document.getElementById('lineScaleSlider'),
  lineScaleVal: document.getElementById('lineScaleVal'),
  resetLineScaleBtn: document.getElementById('resetLineScaleBtn'),
  textAlignGroup: document.getElementById('textAlignGroup'),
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

// Ensure each line has its own config & enough letterColors for its non-space characters
function syncLineLetterColors(cfg, lineText) {
  const nonSpaceChars = getNonSpaceChars(lineText || 'Nama');
  const palette = (COLOR_MIX_PRESETS.find(p => p.id === cfg.colorMixPresetId) || COLOR_MIX_PRESETS[0]).colors;
  while (cfg.letterColors.length < nonSpaceChars.length) {
    cfg.letterColors.push(palette[cfg.letterColors.length % palette.length]);
  }
}

function syncLineConfigs() {
  const lines = getTextLines(state.text);
  while (state.lineConfigs.length < lines.length) {
    const prev = state.lineConfigs[state.lineConfigs.length - 1] || createLineConfig();
    state.lineConfigs.push(createLineConfig(prev));
  }
  if (lines.length <= 1) {
    state.activeLineIdx = 0;
  } else if (state.activeLineIdx >= lines.length) {
    state.activeLineIdx = lines.length - 1;
  }
  lines.forEach((line, idx) => syncLineLetterColors(state.lineConfigs[idx], line));
}

function getLineConfig(idx) {
  return state.lineConfigs[idx] || state.lineConfigs[0];
}

function getActiveLineConfig() {
  syncLineConfigs();
  const idx = state.activeLineIdx >= 0 ? Math.min(state.activeLineIdx, state.lineConfigs.length - 1) : 0;
  return state.lineConfigs[idx];
}

function getActiveLineText() {
  const lines = getTextLines(state.text);
  if (state.activeLineIdx >= 0 && state.activeLineIdx < lines.length) {
    return lines[state.activeLineIdx];
  }
  return lines[0];
}

function applyToTargetLines(mutator) {
  syncLineConfigs();
  const lines = getTextLines(state.text);
  if (state.activeLineIdx === -1) {
    for (let i = 0; i < lines.length; i++) {
      mutator(state.lineConfigs[i], i, lines[i]);
    }
  } else {
    const idx = Math.min(state.activeLineIdx, lines.length - 1);
    mutator(state.lineConfigs[idx], idx, lines[idx]);
  }
}

function syncSlidersToActiveLine() {
  const cfg = getActiveLineConfig();
  els.letterSpacingSlider.value = cfg.letterSpacing;
  els.letterSpacingVal.textContent = `${cfg.letterSpacing} px`;
  els.offsetSlider.value = cfg.offsetThickness;
  els.offsetThicknessVal.textContent = `${cfg.offsetThickness} px`;
  const pct = Math.round((cfg.scale || 1) * 100);
  els.lineScaleSlider.value = pct;
  els.lineScaleVal.textContent = `${pct}%`;
  els.gradAngleSlider.value = cfg.gradientAngle;
  els.gradAngleVal.textContent = `${cfg.gradientAngle}°`;
}

function renderLineSelector() {
  const lines = getTextLines(state.text);
  const isMulti = lines.length > 1;

  if (els.lineSelectorBar) {
    els.lineSelectorBar.classList.toggle('hidden', !isMulti);
  }
  if (els.lineScaleSlider && els.lineScaleSliderBox) {
    els.lineScaleSlider.disabled = !isMulti;
    els.lineScaleSliderBox.style.opacity = isMulti ? '1' : '0.5';
  }

  const badgeText = !isMulti
    ? ''
    : state.activeLineIdx === -1
      ? '🎯 Mengatur: Semua Baris'
      : `🎯 Mengatur: Baris ${state.activeLineIdx + 1} ("${(lines[state.activeLineIdx] || '').slice(0, 14)}")`;

  [els.step2LineBadge, els.step3LineBadge].forEach(el => {
    if (!el) return;
    el.classList.toggle('hidden', !isMulti);
    el.textContent = badgeText;
  });

  if (!isMulti || !els.lineTabsRow) return;

  const allTabHtml = `
    <button type="button" class="line-tab-btn ${state.activeLineIdx === -1 ? 'active' : ''}" data-line-tab="-1">
      Semua Baris
    </button>
  `;
  const perLineTabsHtml = lines.map((line, idx) => {
    const cfg = getLineConfig(idx);
    const shortTxt = line.length > 12 ? line.slice(0, 12) + '…' : line;
    return `
      <button type="button" class="line-tab-btn ${state.activeLineIdx === idx ? 'active' : ''}" data-line-tab="${idx}">
        <span>Baris ${idx + 1}: "${escapeXml(shortTxt)}"</span>
        <span class="line-tab-meta">${cfg.fontCode} • ${cfg.styleCode}</span>
      </button>
    `;
  }).join('');

  els.lineTabsRow.innerHTML = allTabHtml + perLineTabsHtml;

  els.lineTabsRow.querySelectorAll('[data-line-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeLineIdx = parseInt(btn.dataset.lineTab, 10);
      syncSlidersToActiveLine();
      renderLineSelector();
      renderStyles();
      updateStyleControlVisibility();
      renderColorControls();
      renderFontGrid();
    });
  });
}

function getNonSpaceChars(str) {
  return Array.from(str).filter(ch => ch.trim() !== '');
}

function getTextLines(rawStr) {
  const parts = String(rawStr || '')
    .replace(/\r/g, '')
    .split('\n')
    .map(l => l.trim())
    .filter(Boolean);
  return parts.length ? parts : ['Nama Kamu'];
}

function getTextAlignLabel(align) {
  if (align === 'left') return 'Kiri';
  if (align === 'right') return 'Kanan';
  return 'Tengah';
}

function buildS07LineSpans(line, letterColors) {
  let colorIdx = 0;
  return Array.from(line)
    .map(ch => {
      if (ch.trim() === '') return `<tspan>${escapeXml(ch)}</tspan>`;
      const c = letterColors[colorIdx % letterColors.length] || '#ec4899';
      colorIdx++;
      return `<tspan fill="${c}">${escapeXml(ch)}</tspan>`;
    })
    .join('');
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

// Render Live Sticker SVG (Per-Line Font, Style, Colors & Scale) + Auto-Fit & S08 Pill Adaptation
function renderStickerPreview(overrideBaseFontSize = null) {
  syncLineConfigs();
  renderLineSelector();

  const lines = getTextLines(state.text);
  const numLines = lines.length;

  // Enable/dim Line Height slider depending on single vs multi-line
  if (els.lineHeightSlider && els.lineHeightSliderBox) {
    els.lineHeightSlider.disabled = numLines <= 1;
    els.lineHeightSliderBox.style.opacity = numLines <= 1 ? '0.5' : '1';
  }

  // Compute starting base font size that fits horizontally and vertically
  let baseFontSize;
  if (overrideBaseFontSize !== null) {
    baseFontSize = overrideBaseFontSize;
  } else {
    let maxWeightedLen = 1;
    let totalScaleUnits = 0;
    let anyS08 = false;
    lines.forEach((line, idx) => {
      const cfg = getLineConfig(idx);
      const sc = cfg.scale || 1;
      const wLen = line.length * sc * (cfg.letterSpacing > 8 ? 1.15 : 1);
      if (wLen > maxWeightedLen) maxWeightedLen = wLen;
      totalScaleUnits += sc;
      if (cfg.styleCode === 'S08') anyS08 = true;
    });

    baseFontSize = 104;
    if (maxWeightedLen > 7) {
      baseFontSize = Math.max(30, Math.round(780 / (maxWeightedLen * 0.85)));
    }
    if (numLines > 1) {
      const maxFsByHeight = Math.floor(205 / (totalScaleUnits * state.lineHeight));
      baseFontSize = Math.min(baseFontSize, maxFsByHeight);
    }
    if (anyS08) {
      baseFontSize = Math.min(baseFontSize, numLines > 1 ? 74 : 84);
    }
    baseFontSize = Math.max(18, baseFontSize);
  }

  const cx = 400;
  const cy = 130;
  const textAnchor = state.textAlign === 'left' ? 'start' : state.textAlign === 'right' ? 'end' : 'middle';

  // Compute vertical center Y for each line (accounting for per-line scale)
  const lineFontSizes = lines.map((_, idx) => {
    const sc = getLineConfig(idx).scale || 1;
    return Math.max(14, Math.round(baseFontSize * sc));
  });
  const rawYs = [0];
  for (let i = 1; i < numLines; i++) {
    rawYs.push(rawYs[i - 1] + ((lineFontSizes[i - 1] + lineFontSizes[i]) / 2) * state.lineHeight);
  }
  const topEdge = rawYs[0] - lineFontSizes[0] / 2;
  const botEdge = rawYs[numLines - 1] + lineFontSizes[numLines - 1] / 2;
  const midRaw = (topEdge + botEdge) / 2;
  const lineYs = rawYs.map(ry => cy + (ry - midRaw));

  let defs = `
    <filter id="stickerDropShadow" x="-20%" y="-20%" width="140%" height="150%">
      <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#0f172a" flood-opacity="0.28" />
    </filter>
  `;

  // Global Z-order layers across ALL lines so contours/offsets merge seamlessly between lines
  // without any line's contour ever overlapping another line's letters!
  const s03OuterBuckets = new Map(); // layerIdx (>=1) -> array of SVG strings
  const zS08Outer = [];
  const zS08Inner = [];
  const zExtrude3D = [];
  const zS04Stroke = [];
  const zSolidContour = [];
  const zInnerBorder = [];
  const zTextFill = [];
  let anyShadow = false;

  lines.forEach((line, idx) => {
    const cfg = getLineConfig(idx);
    const font = getFontByCode(cfg.fontCode);
    const style = getStyleByCode(cfg.styleCode);
    const fs = lineFontSizes[idx];
    const y = lineYs[idx];
    const fontWeight = font.weight || 400;
    const fontStyle = font.style || 'normal';
    const safeFamily = escapeXml(font.family);
    const safeLine = escapeXml(line);
    const spacing = cfg.letterSpacing;
    const offsetW = cfg.offsetThickness;

    if (style.code !== 'S01') anyShadow = true;

    const commonFontAttrs = `text-anchor="${textAnchor}" dominant-baseline="central" font-family="${safeFamily}" font-size="${fs}" font-weight="${fontWeight}" font-style="${fontStyle}" letter-spacing="${spacing}"`;
    const posAttrs = `x="${cx}" y="${y.toFixed(2)}" ${commonFontAttrs}`;
    const mainAttrs = `id="stickerLineText_${idx}" ${posAttrs}`;

    switch (style.code) {
      case 'S01': {
        zTextFill.push(`<text ${mainAttrs} fill="${cfg.solidColor}">${safeLine}</text>`);
        break;
      }

      case 'S02': {
        zSolidContour.push(
          `<text ${posAttrs} fill="${cfg.offsetColor}" stroke="${cfg.offsetColor}" stroke-width="${offsetW}" stroke-linejoin="round" stroke-linecap="round">${safeLine}</text>`
        );
        zTextFill.push(`<text ${mainAttrs} fill="${cfg.solidColor}">${safeLine}</text>`);
        break;
      }

      case 'S03': {
        let accWidth = 0;
        const cumulative = cfg.offsetLayers.map(layer => {
          accWidth += Math.max(4, layer.width);
          return { color: layer.color, totalW: accWidth };
        });
        cumulative.forEach((l, layerIdx) => {
          const strokeEl = `<text ${posAttrs} fill="${l.color}" stroke="${l.color}" stroke-width="${l.totalW}" stroke-linejoin="round" stroke-linecap="round">${safeLine}</text>`;
          if (layerIdx === 0) {
            zSolidContour.push(strokeEl);
          } else {
            if (!s03OuterBuckets.has(layerIdx)) s03OuterBuckets.set(layerIdx, []);
            s03OuterBuckets.get(layerIdx).push(strokeEl);
          }
        });
        zTextFill.push(`<text ${mainAttrs} fill="${cfg.solidColor}">${safeLine}</text>`);
        break;
      }

      case 'S04': {
        const depth = Math.max(6, Math.round(offsetW * 0.55));
        const strokeW = Math.max(6, Math.round(offsetW * 0.45));
        let layers = '';
        for (let i = depth; i >= 1; i--) {
          layers += `<text x="${(cx + i * 1.15).toFixed(2)}" y="${(y + i * 1.35).toFixed(2)}" ${commonFontAttrs} fill="${cfg.outlineColor}" stroke="${cfg.outlineColor}" stroke-width="${strokeW}" stroke-linejoin="round">${safeLine}</text>`;
        }
        zExtrude3D.push(layers);
        zS04Stroke.push(
          `<text ${posAttrs} fill="${cfg.offsetColor}" stroke="${cfg.offsetColor}" stroke-width="${Math.max(4, Math.round(offsetW * 0.35))}" stroke-linejoin="round" stroke-linecap="round">${safeLine}</text>`
        );
        zTextFill.push(`<text ${mainAttrs} fill="${cfg.solidColor}">${safeLine}</text>`);
        break;
      }

      case 'S05': {
        const sortedStops = [...cfg.gradientStops].sort((a, b) => a.pos - b.pos);
        const stopsXml = sortedStops
          .map(st => `<stop offset="${st.pos}%" stop-color="${st.color}" />`)
          .join('');
        const coords = angleToSvgCoords(cfg.gradientAngle);
        const gradId = `s05Grad_${idx}`;
        defs += `<linearGradient id="${gradId}" x1="${coords.x1}" y1="${coords.y1}" x2="${coords.x2}" y2="${coords.y2}">${stopsXml}</linearGradient>`;
        zSolidContour.push(
          `<text ${posAttrs} fill="${cfg.offsetColor}" stroke="${cfg.offsetColor}" stroke-width="${offsetW}" stroke-linejoin="round" stroke-linecap="round">${safeLine}</text>`
        );
        zTextFill.push(`<text ${mainAttrs} fill="url(#${gradId})">${safeLine}</text>`);
        break;
      }

      case 'S06': {
        const imgUrl = cfg.customPhotoDataUrl || getScenicPresetDataUrl(cfg.photoPresetId);
        const patId = `s06Photo_${idx}`;
        defs += `
          <pattern id="${patId}" patternUnits="userSpaceOnUse" width="800" height="260">
            <image href="${imgUrl}" x="0" y="0" width="800" height="260" preserveAspectRatio="xMidYMid slice" />
          </pattern>
        `;
        const innerBorder = Math.max(4, Math.round(offsetW * 0.22));
        zSolidContour.push(
          `<text ${posAttrs} fill="${cfg.offsetColor}" stroke="${cfg.offsetColor}" stroke-width="${offsetW}" stroke-linejoin="round" stroke-linecap="round">${safeLine}</text>`
        );
        zInnerBorder.push(
          `<text ${posAttrs} fill="none" stroke="#1e293b" stroke-width="${innerBorder}" stroke-linejoin="round">${safeLine}</text>`
        );
        zTextFill.push(`<text ${mainAttrs} fill="url(#${patId})">${safeLine}</text>`);
        break;
      }

      case 'S07': {
        const s07Spans = buildS07LineSpans(line, cfg.letterColors);
        zSolidContour.push(
          `<text ${posAttrs} fill="${cfg.offsetColor}" stroke="${cfg.offsetColor}" stroke-width="${offsetW}" stroke-linejoin="round" stroke-linecap="round">${safeLine}</text>`
        );
        zTextFill.push(`<text ${mainAttrs}>${s07Spans}</text>`);
        break;
      }

      case 'S08': {
        zS08Outer.push(
          `<rect id="s08OuterPill_${idx}" x="200" y="70" width="400" height="80" rx="40" fill="${cfg.offsetColor}" />`
        );
        zS08Inner.push(
          `<rect id="s08InnerPill_${idx}" x="210" y="76" width="380" height="68" rx="34" fill="${cfg.solidColor}" />`
        );
        zTextFill.push(`<text ${mainAttrs} fill="#ffffff">${safeLine}</text>`);
        break;
      }
    }
  });

  // Assemble from outermost contour -> inner merged contour -> crisp text fills on top
  const s03OuterXml = Array.from(s03OuterBuckets.keys())
    .sort((a, b) => b - a)
    .map(k => s03OuterBuckets.get(k).join(''))
    .join('');

  const mergedBody = [
    s03OuterXml,
    zS08Outer.join(''),
    zExtrude3D.join(''),
    zSolidContour.join(''),
    zS08Inner.join(''),
    zS04Stroke.join(''),
    zInnerBorder.join(''),
    zTextFill.join('')
  ].join('');

  const filterAttr = anyShadow ? ' filter="url(#stickerDropShadow)"' : '';
  els.stickerSvg.innerHTML = `<defs>${defs}</defs><g id="stickerBoundsGroup"${filterAttr}>${mergedBody}</g>`;

  // Measure actual rendered bounding box for S08 pills, auto-fit, centering & proportional width
  measureAndAdaptSvg(baseFontSize, overrideBaseFontSize !== null, lines, lineFontSizes);
}

function measureAndAdaptSvg(currentBaseFs, isSecondPass = false, lines = ['Nama Kamu'], lineFontSizes = [104]) {
  const groupEl = document.getElementById('stickerBoundsGroup');
  if (!groupEl) return;

  try {
    // First adapt any S08 badge pill per line so its bounds are accurate before overall auto-fit
    lines.forEach((_, idx) => {
      const cfg = getLineConfig(idx);
      if (cfg.styleCode !== 'S08') return;
      const lineTextEl = document.getElementById(`stickerLineText_${idx}`);
      const outerRect = document.getElementById(`s08OuterPill_${idx}`);
      const innerRect = document.getElementById(`s08InnerPill_${idx}`);
      if (!lineTextEl || !outerRect || !innerRect) return;

      const tb = lineTextEl.getBBox();
      const padX = Math.max(26, Math.round(tb.height * 0.52));
      const padY = Math.max(12, Math.round(tb.height * 0.25));
      const innerW = tb.width + padX * 2;
      const innerH = tb.height + padY * 2;
      const innerX = tb.x - padX;
      const innerY = tb.y - padY;
      const innerRx = innerH / 2;

      const borderW = Math.max(4, Math.round(cfg.offsetThickness * 0.45));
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
    });

    // Auto-scale down if the full multi-line group overflows safe bounds
    let gb = groupEl.getBBox();
    const maxSafeW = 710;
    const maxSafeH = 212;
    if (!isSecondPass && ((gb.width > maxSafeW && gb.width > 0) || (gb.height > maxSafeH && gb.height > 0))) {
      const scaleW = gb.width > maxSafeW ? maxSafeW / gb.width : 1;
      const scaleH = gb.height > maxSafeH ? maxSafeH / gb.height : 1;
      const scale = Math.min(scaleW, scaleH);
      const newBaseFs = Math.max(14, Math.floor(currentBaseFs * scale));
      if (newBaseFs < currentBaseFs) {
        renderStickerPreview(newBaseFs);
        return;
      }
    }

    // Center the whole sticker block inside the 800x260 viewBox
    const shiftX = 400 - (gb.x + gb.width / 2);
    const shiftY = 130 - (gb.y + gb.height / 2);
    groupEl.setAttribute('transform', `translate(${shiftX.toFixed(1)}, ${shiftY.toFixed(1)})`);

    // Calculate true sticker aspect ratio (including max stroke across lines)
    let extraStroke = 0;
    lines.forEach((_, idx) => {
      const cfg = getLineConfig(idx);
      let s = cfg.offsetThickness;
      if (cfg.styleCode === 'S01' || cfg.styleCode === 'S08') s = 0;
      else if (cfg.styleCode === 'S03') s = cfg.offsetLayers.reduce((acc, l) => acc + l.width, 0);
      if (s > extraStroke) extraStroke = s;
    });
    const totalW = Math.max(10, gb.width + extraStroke);
    const totalH = Math.max(10, gb.height + extraStroke);
    state.aspectRatio = totalW / totalH;
  } catch (e) {
    const maxLen = Math.max(...lines.map(l => l.length));
    state.aspectRatio = Math.max(0.8, (maxLen * 0.58) / lines.length);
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

function syncAutoPrimarySize() {
  const hCm = Math.max(0.2, parseFloat(state.heightCm) || 2.0);
  const hPreset = getHeightPresetById(state.heightPresetId);
  const desc = state.heightPresetId === 'custom' ? 'Custom Height' : hPreset.desc;

  if (state.selectedSizes.length === 1 && state.selectedSizes[0].isAutoPrimary) {
    state.selectedSizes[0].presetId = state.heightPresetId;
    state.selectedSizes[0].heightCm = hCm;
    state.selectedSizes[0].desc = desc;
  }
}

function addSelectedSize() {
  const hCm = Math.max(0.2, parseFloat(state.heightCm) || 2.0);
  const hPreset = getHeightPresetById(state.heightPresetId);
  const desc = state.heightPresetId === 'custom' ? 'Custom Height' : hPreset.desc;

  const existing = state.selectedSizes.find(s => Math.abs(s.heightCm - hCm) < 0.01);
  if (existing) {
    if (existing.isAutoPrimary) {
      existing.isAutoPrimary = false;
      showToast(`Ukuran tinggi ${hCm.toFixed(1)} cm dikunci! Pilih ukuran lain untuk menambah variasi.`);
      renderSelectedSizesList();
      return;
    }
    showToast(`Ukuran tinggi ${hCm.toFixed(1)} cm sudah ada di lembaran!`);
    return;
  }

  state.selectedSizes.forEach(s => { s.isAutoPrimary = false; });
  state.selectedSizes.push({
    id: 'sz_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
    presetId: state.heightPresetId,
    heightCm: hCm,
    desc,
    targetQty: null,
    isAutoPrimary: false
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
      if (target.targetQty !== null) target.isAutoPrimary = false;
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

function getColorSummaryTextForConfig(cfg, lineText) {
  const offsetTxt = cfg.styleCode !== 'S01' ? ` | Offset: ${cfg.offsetColorName} (${cfg.offsetColor.toUpperCase()})` : '';
  if (cfg.styleCode === 'S05') {
    const stopsTxt = [...cfg.gradientStops]
      .sort((a, b) => a.pos - b.pos)
      .map(s => `${s.color.toUpperCase()}(${s.pos}%)`)
      .join(' → ');
    return `Gradasi ${cfg.gradientAngle}°: ${stopsTxt}${offsetTxt}`;
  }
  if (cfg.styleCode === 'S06') {
    const base = cfg.customPhotoDataUrl
      ? 'Foto Custom (Upload)'
      : `Gambar ${(PHOTO_PRESETS.find(x => x.id === cfg.photoPresetId) || { name: 'Pemandangan' }).name}`;
    return `${base}${offsetTxt}`;
  }
  if (cfg.styleCode === 'S07') {
    const chars = getNonSpaceChars(lineText || 'Nama');
    return chars.map((ch, idx) => `${ch}:${(cfg.letterColors[idx] || '#ec4899').toUpperCase()}`).join(', ') + offsetTxt;
  }
  if (cfg.styleCode === 'S03') {
    const layersTxt = cfg.offsetLayers.map((l, i) => `L${i + 1}:${l.color.toUpperCase()}(${l.width}px)`).join(' → ');
    return `${cfg.solidColorName} (${cfg.solidColor.toUpperCase()}) | ${cfg.offsetLayers.length} Layer Offset: ${layersTxt}`;
  }
  if (cfg.styleCode === 'S04') {
    return `${cfg.solidColorName} (${cfg.solidColor.toUpperCase()}) + 3D ${cfg.outlineColorName} (${cfg.outlineColor.toUpperCase()})${offsetTxt}`;
  }
  return `${cfg.solidColorName} (${cfg.solidColor.toUpperCase()})${offsetTxt}`;
}

function getColorSummaryText() {
  const lines = getTextLines(state.text);
  return getColorSummaryTextForConfig(getLineConfig(0), lines[0]);
}

function buildColorHtmlForConfig(cfg, lineText) {
  if (cfg.styleCode === 'S05') {
    const sorted = [...cfg.gradientStops].sort((a, b) => a.pos - b.pos);
    const cssGrad = `linear-gradient(90deg, ${sorted.map(s => `${s.color} ${s.pos}%`).join(', ')})`;
    return `
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
        <span style="display:inline-block;width:110px;height:14px;border-radius:999px;background:${cssGrad};border:1px solid rgba(0,0,0,0.2);"></span>
        <span style="font-size:0.72rem;color:var(--text-muted);">Sudut ${cfg.gradientAngle}° (${sorted.length} titik warna)</span>
      </div>
    `;
  }
  if (cfg.styleCode === 'S07') {
    const chars = getNonSpaceChars(lineText || 'Nama');
    return `<div class="color-dots-inline">${chars.map((ch, i) => `
      <span style="display:inline-flex;align-items:center;gap:2px;font-size:0.72rem;background:#fff;padding:1px 5px;border-radius:5px;border:1px solid var(--border);">
        <span class="mini-dot" style="width:10px;height:10px;background:${cfg.letterColors[i] || '#ec4899'}"></span>${escapeXml(ch)}
      </span>
    `).join('')}</div>`;
  }
  if (cfg.styleCode === 'S06') {
    return escapeXml(getColorSummaryTextForConfig(cfg, lineText));
  }
  if (cfg.styleCode === 'S03') {
    return `
      <div class="color-dots-inline">
        <span class="mini-dot" style="background:${cfg.solidColor}"></span> ${escapeXml(cfg.solidColorName)}
        ${cfg.offsetLayers.map((l, i) => `+ <span class="mini-dot" style="background:${l.color}" title="Layer ${i + 1}"></span> L${i + 1}`).join(' ')}
      </div>
    `;
  }
  if (cfg.styleCode === 'S04') {
    return `
      <div class="color-dots-inline">
        <span class="mini-dot" style="background:${cfg.solidColor}"></span> ${escapeXml(cfg.solidColorName)}
        + <span class="mini-dot" style="background:${cfg.outlineColor}"></span> ${escapeXml(cfg.outlineColorName)}
      </div>
    `;
  }
  return `
    <div class="color-dots-inline">
      <span class="mini-dot" style="background:${cfg.solidColor}"></span> ${escapeXml(cfg.solidColorName)} (${cfg.solidColor.toUpperCase()})
    </div>
  `;
}

function renderPreviewMeta() {
  const lines = getTextLines(state.text);
  const cfg0 = getLineConfig(0);
  const font0 = getFontByCode(cfg0.fontCode);
  const style0 = getStyleByCode(cfg0.styleCode);
  const layoutData = calculateSheetLayout();

  if (lines.length > 1) {
    const lineSummary = lines.map((_, i) => {
      const c = getLineConfig(i);
      return `B${i + 1}: ${c.fontCode}/${c.styleCode}`;
    }).join(' • ');
    els.previewMeta.innerHTML = `
      <span class="meta-chip">${lines.length} Baris: <strong>${lineSummary}</strong></span>
      <span class="meta-chip">Lembar 19×15cm: <strong>±${layoutData.totalPcs} pcs</strong></span>
    `;
    return;
  }

  els.previewMeta.innerHTML = `
    <span class="meta-chip">Font: <strong>${font0.code} ${font0.name}</strong></span>
    <span class="meta-chip">Style: <strong>${style0.code} ${style0.name}</strong></span>
    <span class="meta-chip">Lembar 19×15cm: <strong>±${layoutData.totalPcs} pcs</strong></span>
  `;
}

// Render Spec Summary Table (Right Column)
function renderSpecTable() {
  const lines = getTextLines(state.text);
  const layoutData = calculateSheetLayout();
  const sizesHtml = layoutData.perSizeResults.map((res, i) => `
    <div>${i + 1}. T ${res.dims.heightCm.toFixed(1)} × P ±${res.dims.widthCm.toFixed(1)} cm — <strong>±${res.count} pcs</strong></div>
  `).join('') + `<div style="font-size:0.72rem;color:var(--primary-dark);margin-top:3px;">Total Estimasi 1 Lembar (19×15 cm): ±${layoutData.totalPcs} pcs</div>`;

  const charText = state.hasCharacter
    ? (state.characterDesc.trim() || 'Ya (belum diisi deskripsi)')
    : 'Tidak ada tambahan karakter';

  if (lines.length === 1) {
    const cfg = getLineConfig(0);
    const font = getFontByCode(cfg.fontCode);
    const style = getStyleByCode(cfg.styleCode);
    const colorHtml = buildColorHtmlForConfig(cfg, lines[0]);
    const offsetSpecVal = cfg.styleCode === 'S01'
      ? 'Tanpa Offset'
      : cfg.styleCode === 'S03'
        ? `${cfg.offsetLayers.length} Layer (${cfg.offsetLayers.map(l => `${l.width}px`).join(' + ')})`
        : `${cfg.offsetThickness}px (<span class="mini-dot" style="width:11px;height:11px;vertical-align:middle;background:${cfg.offsetColor}"></span> ${escapeXml(cfg.offsetColorName)})`;

    els.specTable.innerHTML = `
      <div class="spec-row"><span class="spec-key">Nama Sticker</span><span class="spec-val">${escapeXml(lines[0])}</span></div>
      <div class="spec-row"><span class="spec-key">Font</span><span class="spec-val">${font.code} — ${escapeXml(font.name)}</span></div>
      <div class="spec-row"><span class="spec-key">Style</span><span class="spec-val">${style.code} — ${escapeXml(style.name)}</span></div>
      <div class="spec-row"><span class="spec-key">Kerapatan / Offset</span><span class="spec-val">Spasi ${cfg.letterSpacing}px • Offset ${offsetSpecVal}</span></div>
      <div class="spec-row"><span class="spec-key">Warna</span><span class="spec-val">${colorHtml}</span></div>
      <div class="spec-row"><span class="spec-key">Ukuran Sticker</span><span class="spec-val">${sizesHtml}</span></div>
      <div class="spec-row"><span class="spec-key">Tambahan Karakter</span><span class="spec-val" style="${state.hasCharacter ? 'color:var(--primary-dark);' : 'color:var(--text-muted);'}">${escapeXml(charText)}</span></div>
    `;
    return;
  }

  // Multi-line per-line breakdown
  const perLineHtml = lines.map((line, idx) => {
    const cfg = getLineConfig(idx);
    const font = getFontByCode(cfg.fontCode);
    const style = getStyleByCode(cfg.styleCode);
    const scalePct = Math.round((cfg.scale || 1) * 100);
    return `
      <div style="margin-bottom:6px;padding-bottom:6px;border-bottom:1px dotted #cbd5e1;">
        <div><strong>Baris ${idx + 1}:</strong> "${escapeXml(line)}" <span style="font-size:0.7rem;color:var(--primary-dark);">(${scalePct}%)</span></div>
        <div style="font-size:0.72rem;color:var(--text-muted);">${font.code} ${escapeXml(font.name)} • ${style.code} ${escapeXml(style.name)} • Spasi ${cfg.letterSpacing}px</div>
        <div style="margin-top:3px;">${buildColorHtmlForConfig(cfg, line)}</div>
      </div>
    `;
  }).join('');

  els.specTable.innerHTML = `
    <div class="spec-row"><span class="spec-key">Layout Teks</span><span class="spec-val">${lines.length} Baris • Rata ${getTextAlignLabel(state.textAlign)} • Jarak Baris ${state.lineHeight.toFixed(2)}x</span></div>
    <div class="spec-row"><span class="spec-key">Detail Per Baris</span><span class="spec-val">${perLineHtml}</span></div>
    <div class="spec-row"><span class="spec-key">Ukuran Sticker</span><span class="spec-val">${sizesHtml}</span></div>
    <div class="spec-row"><span class="spec-key">Tambahan Karakter</span><span class="spec-val" style="${state.hasCharacter ? 'color:var(--primary-dark);' : 'color:var(--text-muted);'}">${escapeXml(charText)}</span></div>
  `;
}

// Toggle visibility of color controls depending on active line's style
function updateStyleControlVisibility() {
  const cfg = getActiveLineConfig();
  const s = cfg.styleCode;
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
  const cfg = getActiveLineConfig();
  els.styleGrid.innerHTML = STYLES_CATALOG.map(s => `
    <button type="button" class="style-card ${cfg.styleCode === s.code ? 'active' : ''}" data-style="${s.code}">
      <span class="style-code" style="background:${s.badgeColor}">${s.code}</span>
      <div class="style-name">${s.name}</div>
      <div class="style-desc">${s.desc}</div>
    </button>
  `).join('');

  els.styleGrid.querySelectorAll('.style-card').forEach(btn => {
    btn.addEventListener('click', () => {
      applyToTargetLines(c => { c.styleCode = btn.dataset.style; });
      renderStyles();
      updateStyleControlVisibility();
      renderColorControls();
      renderStickerPreview();
    });
  });
}

// Render Color Controls (Solid, Outline, S05 Custom Gradient, S06 Photo, S07 Color Mix)
function renderColorControls() {
  const cfg = getActiveLineConfig();

  // Solid colors
  els.solidColorSwatches.innerHTML = SOLID_COLORS.map(c => `
    <button type="button" class="swatch ${cfg.solidColor.toLowerCase() === c.value.toLowerCase() ? 'active' : ''}"
      style="background:${c.value}" title="${c.name}" data-color="${c.value}" data-name="${c.name}"></button>
  `).join('') + `<input type="color" id="customSolidPicker" class="color-picker-native" value="${cfg.solidColor}" title="Pilih warna custom" />`;

  els.solidColorSwatches.querySelectorAll('.swatch').forEach(b => {
    b.addEventListener('click', () => {
      applyToTargetLines(c => {
        c.solidColor = b.dataset.color;
        c.solidColorName = b.dataset.name;
      });
      renderColorControls();
      renderStickerPreview();
    });
  });
  document.getElementById('customSolidPicker').addEventListener('input', e => {
    applyToTargetLines(c => {
      c.solidColor = e.target.value;
      c.solidColorName = 'Custom';
    });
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
    <button type="button" class="swatch ${cfg.offsetColor.toLowerCase() === c.value.toLowerCase() ? 'active' : ''}"
      style="background:${c.value}" title="${c.name}" data-color="${c.value}" data-name="${c.name}"></button>
  `).join('') + `<input type="color" id="customOffsetPicker" class="color-picker-native" value="${cfg.offsetColor}" title="Pilih warna garis offset custom" />`;

  els.offsetColorSwatches.querySelectorAll('.swatch').forEach(b => {
    b.addEventListener('click', () => {
      applyToTargetLines(c => {
        c.offsetColor = b.dataset.color;
        c.offsetColorName = b.dataset.name;
      });
      renderColorControls();
      renderStickerPreview();
    });
  });
  document.getElementById('customOffsetPicker').addEventListener('input', e => {
    applyToTargetLines(c => {
      c.offsetColor = e.target.value;
      c.offsetColorName = `Custom (${e.target.value.toUpperCase()})`;
    });
    renderStickerPreview();
  });

  // Outline / 3D colors
  els.outlineColorSwatches.innerHTML = OUTLINE_COLORS.map(c => `
    <button type="button" class="swatch ${cfg.outlineColor.toLowerCase() === c.value.toLowerCase() ? 'active' : ''}"
      style="background:${c.value}" title="${c.name}" data-color="${c.value}" data-name="${c.name}"></button>
  `).join('') + `<input type="color" id="customOutlinePicker" class="color-picker-native" value="${cfg.outlineColor}" title="Pilih warna custom" />`;

  els.outlineColorSwatches.querySelectorAll('.swatch').forEach(b => {
    b.addEventListener('click', () => {
      applyToTargetLines(c => {
        c.outlineColor = b.dataset.color;
        c.outlineColorName = b.dataset.name;
      });
      renderColorControls();
      renderStickerPreview();
    });
  });
  document.getElementById('customOutlinePicker').addEventListener('input', e => {
    applyToTargetLines(c => {
      c.outlineColor = e.target.value;
      c.outlineColorName = 'Custom';
    });
    renderStickerPreview();
  });

  // S03 Multi-Layer Offset Builder
  renderOffsetLayersControls();

  // S05 Gradient Presets + Custom Stop Editor
  renderGradientControls();

  // S06 Photo Presets
  els.photoPresetBtns.innerHTML = PHOTO_PRESETS.map(p => `
    <button type="button" class="icon-btn ${!cfg.customPhotoDataUrl && cfg.photoPresetId === p.id ? 'active' : ''}" data-photo="${p.id}">
      🖼️ ${p.name}
    </button>
  `).join('');

  els.photoPresetBtns.querySelectorAll('.icon-btn').forEach(b => {
    b.addEventListener('click', () => {
      applyToTargetLines(c => {
        c.photoPresetId = b.dataset.photo;
        c.customPhotoDataUrl = null;
      });
      els.photoUploadInput.value = '';
      renderColorControls();
      renderStickerPreview();
    });
  });

  // S07 Color Mix Per Huruf
  renderColorMixControls();
}

function renderOffsetLayersControls() {
  const cfg = getActiveLineConfig();
  els.offsetLayersList.innerHTML = cfg.offsetLayers.map((layer, idx) => `
    <div class="offset-layer-row">
      <span class="offset-layer-tag">Layer ${idx + 1}</span>
      <input type="color" class="color-picker-native" data-layer-color="${idx}" value="${layer.color}" title="Warna Layer ${idx + 1}" />
      <input type="range" class="range-slider" data-layer-width="${idx}" min="4" max="32" step="1" value="${layer.width}" />
      <span class="grad-stop-pct" id="layerWidth_${idx}">${layer.width}px</span>
      <button type="button" class="icon-btn" data-layer-del="${idx}" style="padding:4px 7px;${cfg.offsetLayers.length <= 2 ? 'opacity:0.35;' : ''}" ${cfg.offsetLayers.length <= 2 ? 'disabled' : ''} title="Hapus layer">✕</button>
    </div>
  `).join('');

  els.offsetLayersList.querySelectorAll('[data-layer-color]').forEach(inp => {
    inp.addEventListener('input', e => {
      const i = parseInt(inp.dataset.layerColor, 10);
      applyToTargetLines(c => {
        if (c.offsetLayers[i]) c.offsetLayers[i].color = e.target.value;
      });
      renderStickerPreview();
    });
  });

  els.offsetLayersList.querySelectorAll('[data-layer-width]').forEach(inp => {
    inp.addEventListener('input', e => {
      const i = parseInt(inp.dataset.layerWidth, 10);
      const val = parseInt(e.target.value, 10);
      applyToTargetLines(c => {
        if (c.offsetLayers[i]) c.offsetLayers[i].width = val;
      });
      const lbl = document.getElementById(`layerWidth_${i}`);
      if (lbl) lbl.textContent = `${val}px`;
      renderStickerPreview();
    });
  });

  els.offsetLayersList.querySelectorAll('[data-layer-del]').forEach(btn => {
    btn.addEventListener('click', () => {
      const activeCfg = getActiveLineConfig();
      if (activeCfg.offsetLayers.length <= 2) return;
      const i = parseInt(btn.dataset.layerDel, 10);
      applyToTargetLines(c => {
        if (c.offsetLayers.length > 2 && i < c.offsetLayers.length) c.offsetLayers.splice(i, 1);
      });
      renderOffsetLayersControls();
      renderStickerPreview();
    });
  });
}

function renderGradientControls() {
  const cfg = getActiveLineConfig();
  els.gradientSwatches.innerHTML = GRADIENT_PRESETS.map(g => {
    const css = g.stops.map(s => `${s.color} ${s.pos}%`).join(', ');
    return `
      <button type="button" class="gradient-pill ${cfg.gradientPresetId === g.id ? 'active' : ''}"
        style="background:linear-gradient(90deg, ${css})" data-grad="${g.id}">
        ${g.name}
      </button>
    `;
  }).join('');

  els.gradientSwatches.querySelectorAll('.gradient-pill').forEach(b => {
    b.addEventListener('click', () => {
      const preset = GRADIENT_PRESETS.find(x => x.id === b.dataset.grad);
      if (!preset) return;
      applyToTargetLines(c => {
        c.gradientPresetId = preset.id;
        c.gradientAngle = preset.angle;
        c.gradientStops = preset.stops.map(s => ({ ...s }));
      });
      els.gradAngleSlider.value = preset.angle;
      els.gradAngleVal.textContent = `${preset.angle}°`;
      renderGradientControls();
      renderStickerPreview();
    });
  });

  // Live gradient bar
  const sorted = [...cfg.gradientStops].sort((a, b) => a.pos - b.pos);
  els.gradBarPreview.style.background = `linear-gradient(${cfg.gradientAngle + 90}deg, ${sorted.map(s => `${s.color} ${s.pos}%`).join(', ')})`;

  // Stop rows
  els.gradStopsList.innerHTML = cfg.gradientStops.map((st, idx) => `
    <div class="grad-stop-row">
      <input type="color" class="color-picker-native" data-stop-color="${idx}" value="${st.color}" title="Warna titik #${idx + 1}" />
      <input type="range" class="range-slider" data-stop-pos="${idx}" min="0" max="100" step="1" value="${st.pos}" />
      <span class="grad-stop-pct" id="stopPct_${idx}">${st.pos}%</span>
      <button type="button" class="icon-btn" data-stop-del="${idx}" style="padding:4px 7px;" ${cfg.gradientStops.length <= 2 ? 'disabled style="opacity:0.35;padding:4px 7px;"' : ''} title="Hapus titik">✕</button>
    </div>
  `).join('');

  els.gradStopsList.querySelectorAll('[data-stop-color]').forEach(inp => {
    inp.addEventListener('input', e => {
      const i = parseInt(inp.dataset.stopColor, 10);
      applyToTargetLines(c => {
        if (c.gradientStops[i]) c.gradientStops[i].color = e.target.value;
        c.gradientPresetId = 'custom';
      });
      const cur = getActiveLineConfig();
      const s = [...cur.gradientStops].sort((a, b) => a.pos - b.pos);
      els.gradBarPreview.style.background = `linear-gradient(${cur.gradientAngle + 90}deg, ${s.map(x => `${x.color} ${x.pos}%`).join(', ')})`;
      renderStickerPreview();
    });
  });

  els.gradStopsList.querySelectorAll('[data-stop-pos]').forEach(inp => {
    inp.addEventListener('input', e => {
      const i = parseInt(inp.dataset.stopPos, 10);
      const val = parseInt(e.target.value, 10);
      applyToTargetLines(c => {
        if (c.gradientStops[i]) c.gradientStops[i].pos = val;
        c.gradientPresetId = 'custom';
      });
      const lbl = document.getElementById(`stopPct_${i}`);
      if (lbl) lbl.textContent = `${val}%`;
      const cur = getActiveLineConfig();
      const s = [...cur.gradientStops].sort((a, b) => a.pos - b.pos);
      els.gradBarPreview.style.background = `linear-gradient(${cur.gradientAngle + 90}deg, ${s.map(x => `${x.color} ${x.pos}%`).join(', ')})`;
      renderStickerPreview();
    });
  });

  els.gradStopsList.querySelectorAll('[data-stop-del]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (getActiveLineConfig().gradientStops.length <= 2) return;
      const i = parseInt(btn.dataset.stopDel, 10);
      applyToTargetLines(c => {
        if (c.gradientStops.length > 2 && i < c.gradientStops.length) c.gradientStops.splice(i, 1);
        c.gradientPresetId = 'custom';
      });
      renderGradientControls();
      renderStickerPreview();
    });
  });
}

function renderColorMixControls() {
  syncLineConfigs();
  const cfg = getActiveLineConfig();
  const activeText = getActiveLineText();

  // Preset palette pills
  els.colorMixPresetRow.innerHTML = COLOR_MIX_PRESETS.map(p => `
    <button type="button" class="icon-btn ${cfg.colorMixPresetId === p.id ? 'active' : ''}" data-mix-preset="${p.id}">
      <span style="display:inline-flex;gap:2px;">${p.colors.slice(0, 4).map(c => `<span style="width:9px;height:9px;border-radius:50%;background:${c};display:inline-block;"></span>`).join('')}</span>
      ${p.name}
    </button>
  `).join('');

  els.colorMixPresetRow.querySelectorAll('[data-mix-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = COLOR_MIX_PRESETS.find(x => x.id === btn.dataset.mixPreset);
      if (!p) return;
      applyToTargetLines((c, _, lineTxt) => {
        c.colorMixPresetId = p.id;
        const chars = getNonSpaceChars(lineTxt || 'Nama');
        c.letterColors = chars.map((_, idx) => p.colors[idx % p.colors.length]);
      });
      renderColorMixControls();
      renderStickerPreview();
    });
  });

  // Per-letter pickers for active line
  const chars = getNonSpaceChars(activeText || 'Nama');
  els.letterColorsGrid.innerHTML = chars.map((ch, idx) => {
    const col = cfg.letterColors[idx] || '#ec4899';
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
      applyToTargetLines(c => {
        c.letterColors[i] = e.target.value;
        c.colorMixPresetId = 'custom';
      });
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
      syncAutoPrimarySize();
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
  const cfg = getActiveLineConfig();
  const lines = getTextLines(state.text);
  const sampleText = (state.activeLineIdx >= 0 && lines[state.activeLineIdx])
    ? lines[state.activeLineIdx]
    : lines.join(' ');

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
    <div class="font-card ${cfg.fontCode === f.code ? 'active' : ''}" data-font="${f.code}">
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
      applyToTargetLines(c => { c.fontCode = card.dataset.font; });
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

// Cache Google Fonts CSS & base64 font data URLs so SVG->PNG export renders exact web fonts
let _googleFontsCssCache = null;
const _fontDataUrlCache = new Map();

function extractFontFamilyNames(familyStr) {
  return String(familyStr || '')
    .split(',')
    .map(s => s.trim().replace(/^['"]|['"]$/g, ''))
    .filter(s => s && !['serif', 'sans-serif', 'cursive', 'monospace', 'fantasy', 'system-ui'].includes(s.toLowerCase()));
}

async function getGoogleFontsCssText() {
  if (_googleFontsCssCache !== null) return _googleFontsCssCache;
  const linkEl = document.querySelector('link[href*="fonts.googleapis.com/css"]');
  if (!linkEl || !linkEl.href) {
    _googleFontsCssCache = '';
    return '';
  }
  try {
    const res = await fetch(linkEl.href);
    if (!res.ok) throw new Error('Failed to fetch Google Fonts CSS');
    _googleFontsCssCache = await res.text();
    return _googleFontsCssCache;
  } catch (err) {
    console.warn('Google Fonts CSS fetch failed:', err);
    _googleFontsCssCache = '';
    return '';
  }
}

async function fetchFontAsDataUrl(url) {
  if (_fontDataUrlCache.has(url)) return _fontDataUrlCache.get(url);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Font fetch failed: ${url}`);
  const blob = await res.blob();
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
  _fontDataUrlCache.set(url, dataUrl);
  return dataUrl;
}

async function buildEmbeddedFontCssForActiveLines() {
  const lines = getTextLines(state.text);
  const neededFamilies = new Set();
  lines.forEach((_, idx) => {
    const cfg = getLineConfig(idx);
    const font = getFontByCode(cfg.fontCode);
    extractFontFamilyNames(font.family).forEach(name => neededFamilies.add(name.toLowerCase()));
  });

  if (!neededFamilies.size) return '';
  const cssText = await getGoogleFontsCssText();
  if (!cssText) return '';

  const blocks = cssText.match(/@font-face\s*\{[^}]+\}/g) || [];
  const matchingBlocks = blocks.filter(block => {
    const m = block.match(/font-family:\s*['"]?([^;'"]+)['"]?/i);
    if (!m) return false;
    return neededFamilies.has(m[1].trim().toLowerCase());
  });

  if (!matchingBlocks.length) return '';

  const embeddedBlocks = await Promise.all(
    matchingBlocks.map(async block => {
      const urlMatches = [...block.matchAll(/url\((['"]?)(https?:\/\/[^)'"]+)\1\)/g)];
      let out = block;
      for (const m of urlMatches) {
        const fullMatch = m[0];
        const fontUrl = m[2];
        try {
          const dataUrl = await fetchFontAsDataUrl(fontUrl);
          out = out.replace(fullMatch, `url("${dataUrl}")`);
        } catch (e) {
          console.warn('Could not inline font URL:', fontUrl, e);
        }
      }
      return out;
    })
  );

  return embeddedBlocks.join('\n');
}

function rasterizeDataImageToPng(dataUrl, width = 800, height = 260) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = width;
      c.height = height;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      resolve(c.toDataURL('image/png'));
    };
    img.onerror = reject;
    img.src = dataUrl;
  });
}

// Render SVG to Image object with embedded Google Fonts & rasterized nested SVG images
async function loadStickerSvgAsImage() {
  if (document.fonts && document.fonts.ready) {
    try { await document.fonts.ready; } catch (_) {}
  }

  const svgClone = els.stickerSvg.cloneNode(true);
  svgClone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  svgClone.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');
  svgClone.setAttribute('width', '800');
  svgClone.setAttribute('height', '260');
  svgClone.setAttribute('viewBox', '0 0 800 260');

  // Inline Google Fonts @font-face rules as base64 data URLs so browsers render exact fonts in <img>
  const embeddedFontCss = await buildEmbeddedFontCssForActiveLines();
  if (embeddedFontCss) {
    let defsEl = svgClone.querySelector('defs');
    if (!defsEl) {
      defsEl = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
      svgClone.insertBefore(defsEl, svgClone.firstChild);
    }
    const styleEl = document.createElementNS('http://www.w3.org/2000/svg', 'style');
    styleEl.setAttribute('type', 'text/css');
    styleEl.textContent = embeddedFontCss;
    defsEl.insertBefore(styleEl, defsEl.firstChild);
  }

  // Convert nested data:image/svg+xml <image> (S06 presets) to PNG data URLs for reliable canvas export
  const imageEls = Array.from(svgClone.querySelectorAll('image'));
  await Promise.all(
    imageEls.map(async imgEl => {
      const href = imgEl.getAttribute('href') || imgEl.getAttributeNS('http://www.w3.org/1999/xlink', 'href');
      if (!href) return;
      let finalHref = href;
      if (href.startsWith('data:image/svg+xml')) {
        try {
          finalHref = await rasterizeDataImageToPng(href, 800, 260);
        } catch (e) {
          console.warn('Could not rasterize nested SVG image:', e);
        }
      }
      imgEl.setAttribute('href', finalHref);
      imgEl.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', finalHref);
    })
  );

  return new Promise((resolve, reject) => {
    const serializer = new XMLSerializer();
    const svgStr = serializer.serializeToString(svgClone);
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

// Helper: measure wrapped text lines count on Canvas
function measureWrappedCanvasLines(ctx, text, maxWidth) {
  const words = String(text).split(/\s+/);
  let line = '';
  let count = 0;
  for (let i = 0; i < words.length; i++) {
    const testLine = line ? line + ' ' + words[i] : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      count++;
      line = words[i];
    } else {
      line = testLine;
    }
  }
  if (line) count++;
  return Math.max(1, count);
}

// Helper: draw Preview Stage background matching customer's selected previewBg
function drawPreviewStageBackground(ctx, x, y, w, h, r, bgMode) {
  ctx.save();
  roundRectPath(ctx, x, y, w, h, r);
  ctx.clip();

  if (bgMode === 'bg-light') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x, y, w, h);
  } else if (bgMode === 'bg-pastel') {
    const g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, '#fdf2f8');
    g.addColorStop(1, '#eff6ff');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
  } else if (bgMode === 'bg-checker') {
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#cbd5e1';
    const tile = 24;
    for (let cy = y; cy < y + h; cy += tile) {
      for (let cx = x; cx < x + w; cx += tile) {
        if ((Math.floor((cx - x) / tile) + Math.floor((cy - y) / tile)) % 2 === 0) {
          ctx.fillRect(cx, cy, tile, tile);
        }
      }
    }
  } else {
    const stageGrad = ctx.createLinearGradient(x, y, x + w, y + h);
    stageGrad.addColorStop(0, '#1e293b');
    stageGrad.addColorStop(1, '#0f172a');
    ctx.fillStyle = stageGrad;
    ctx.fillRect(x, y, w, h);
  }

  ctx.restore();
  if (bgMode && bgMode !== 'bg-dark') {
    roundRectPath(ctx, x, y, w, h, r);
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#cbd5e1';
    ctx.stroke();
  }
}

// Export 1: Full Spec Sheet Image (Gambar + Font + Style + Warna + Estimasi Lembar 19x15cm + Keterangan Karakter)
async function exportSpecSheetPng() {
  try {
    showToast('Menyiapkan gambar spesifikasi PNG...');
    const stickerImg = await loadStickerSvgAsImage();
    const textLines = getTextLines(state.text);
    const isMulti = textLines.length > 1;
    const cfg0 = getLineConfig(0);
    const font0 = getFontByCode(cfg0.fontCode);
    const style0 = getStyleByCode(cfg0.styleCode);
    const layoutData = calculateSheetLayout();
    const sizes = layoutData.perSizeResults;

    const W = 1400;
    const boxX = 54, boxY = 568, boxW = W - 108;
    const leftX = boxX + 42;
    const valX = boxX + 350;
    const maxValW = boxW - 390;
    const rowGap = 66;

    // Pre-measure dynamic row heights using a scratch canvas context
    const measureCtx = document.createElement('canvas').getContext('2d');
    const charText = state.hasCharacter
      ? `YA — ${state.characterDesc.trim() || '(Belum diisi deskripsi karakter)'}`
      : 'Tidak ada tambahan karakter';

    let colorRowH = rowGap;
    let multiLineDetailsH = 0;
    const multiLineMetrics = [];

    if (!isMulti) {
      if (cfg0.styleCode === 'S05') {
        const sorted = [...cfg0.gradientStops].sort((a, b) => a.pos - b.pos);
        const txt = `Arah ${cfg0.gradientAngle}° • ` + sorted.map(s => `${s.color.toUpperCase()}(${s.pos}%)`).join(' → ');
        measureCtx.font = '700 19px "Plus Jakarta Sans", system-ui, sans-serif';
        const linesCount = measureWrappedCanvasLines(measureCtx, txt, maxValW - 236);
        colorRowH = Math.max(rowGap, linesCount * 26 + 38);
      } else if (cfg0.styleCode === 'S07') {
        const chars = getNonSpaceChars(textLines[0] || 'Nama');
        const perRow = Math.max(1, Math.floor(maxValW / 72));
        const chipRows = Math.ceil(chars.length / perRow);
        colorRowH = Math.max(rowGap, chipRows * 36 + 30);
      } else if (cfg0.styleCode === 'S03') {
        measureCtx.font = '700 18px "Plus Jakarta Sans", system-ui, sans-serif';
        const chips = [
          { col: cfg0.solidColor, lbl: `Huruf (${cfg0.solidColor.toUpperCase()})` },
          ...cfg0.offsetLayers.map((l, i) => ({ col: l.color, lbl: `L${i + 1} ${l.color.toUpperCase()} (${l.width}px)` }))
        ];
        let cxPos = 0, chipRows = 1;
        chips.forEach(ch => {
          const w = measureCtx.measureText(ch.lbl).width + 46;
          if (cxPos > 0 && cxPos + w > maxValW) {
            chipRows++;
            cxPos = w;
          } else {
            cxPos += w;
          }
        });
        colorRowH = Math.max(rowGap, chipRows * 34 + 32);
      }
    } else {
      textLines.forEach((line, idx) => {
        const c = getLineConfig(idx);
        const f = getFontByCode(c.fontCode);
        const st = getStyleByCode(c.styleCode);
        const scPct = Math.round((c.scale || 1) * 100);
        const headTxt = `Baris ${idx + 1}: "${line}" (${scPct}%) — ${f.code} ${f.name} • ${st.code} ${st.name} • Spasi ${c.letterSpacing}px`;
        const colTxt = `Warna: ${getColorSummaryTextForConfig(c, line)}`;
        measureCtx.font = '800 20px "Plus Jakarta Sans", system-ui, sans-serif';
        const headLines = measureWrappedCanvasLines(measureCtx, headTxt, maxValW);
        measureCtx.font = '600 17px "Plus Jakarta Sans", system-ui, sans-serif';
        const colLines = measureWrappedCanvasLines(measureCtx, colTxt, maxValW);
        const blockH = headLines * 26 + colLines * 22 + 16;
        multiLineMetrics.push({ headTxt, colTxt, headLines, colLines, blockH });
        multiLineDetailsH += blockH;
      });
      multiLineDetailsH = Math.max(rowGap, multiLineDetailsH + 24);
    }

    const sizeRowH = Math.max(rowGap, sizes.length * 34 + 56);
    measureCtx.font = '800 23px "Plus Jakarta Sans", system-ui, sans-serif';
    const charLinesCount = measureWrappedCanvasLines(measureCtx, charText, maxValW);
    const charRowH = Math.max(54, charLinesCount * 30 + 28);

    const contentH = !isMulti
      ? (rowGap * 3) + colorRowH + sizeRowH + charRowH
      : rowGap + multiLineDetailsH + sizeRowH + charRowH;

    const boxH = 58 + contentH + 20;
    const H = boxY + boxH + 46;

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

    // Preview Stage Card (respects customer's selected preview background!)
    const stageX = 54, stageY = 148, stageW = W - 108, stageH = 390;
    drawPreviewStageBackground(ctx, stageX, stageY, stageW, stageH, 26, state.previewBg);

    // Draw Sticker Image centered inside stage
    const drawW = 1140;
    const drawH = 370;
    ctx.drawImage(stickerImg, stageX + (stageW - drawW) / 2, stageY + (stageH - drawH) / 2, drawW, drawH);

    // Spec Details Container
    roundRectPath(ctx, boxX, boxY, boxW, boxH, 26);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#e2e8f0';
    ctx.stroke();

    // Spec Rows
    let curY = boxY + 58;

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
      ctx.moveTo(leftX, curY + stepH - 36);
      ctx.lineTo(boxX + boxW - 42, curY + stepH - 36);
      ctx.stroke();

      curY += stepH;
    };

    if (!isMulti) {
      drawRow('NAMA STICKER', textLines[0]);
      drawRow('FONT KATALOG', `${font0.code} — ${font0.name}   (Kerapatan Huruf: ${cfg0.letterSpacing} px)`);
      const styleOffsetSummary = cfg0.styleCode === 'S01'
        ? 'Tanpa Offset'
        : cfg0.styleCode === 'S03'
          ? `${cfg0.offsetLayers.length} Layer (${cfg0.offsetLayers.map((l, i) => `L${i + 1}:${l.width}px`).join(' + ')})`
          : `${cfg0.offsetThickness}px • ${cfg0.offsetColorName} ${cfg0.offsetColor.toUpperCase()}`;
      drawRow('STYLE HURUF', `${style0.code} — ${style0.name}   (Offset: ${styleOffsetSummary})`);

      // Row 4: Warna yang digunakan (with visual swatches & wrapping!)
      drawRow('WARNA DIGUNAKAN', '', (x, y) => {
        if (cfg0.styleCode === 'S05') {
          const sorted = [...cfg0.gradientStops].sort((a, b) => a.pos - b.pos);
          const g = ctx.createLinearGradient(x, y - 18, x + 220, y - 18);
          sorted.forEach(s => g.addColorStop(s.pos / 100, s.color));
          roundRectPath(ctx, x, y - 20, 220, 24, 12);
          ctx.fillStyle = g;
          ctx.fill();
          ctx.strokeStyle = '#cbd5e1';
          ctx.stroke();
          ctx.fillStyle = '#0f172a';
          ctx.font = '700 19px "Plus Jakarta Sans", system-ui, sans-serif';
          const txt = `Arah ${cfg0.gradientAngle}° • ` + sorted.map(s => `${s.color.toUpperCase()}(${s.pos}%)`).join(' → ');
          wrapCanvasText(ctx, txt, x + 236, y - 2, maxValW - 236, 26);
        } else if (cfg0.styleCode === 'S07') {
          const chars = getNonSpaceChars(textLines[0] || 'Nama');
          const chipStep = 72;
          let cxPos = x;
          let cyPos = y;
          chars.forEach((ch, idx) => {
            if (cxPos + chipStep > x + maxValW) {
              cxPos = x;
              cyPos += 36;
            }
            const col = cfg0.letterColors[idx] || '#ec4899';
            ctx.fillStyle = col;
            ctx.beginPath();
            ctx.arc(cxPos + 10, cyPos - 8, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#cbd5e1';
            ctx.stroke();
            ctx.fillStyle = '#0f172a';
            ctx.font = '800 19px "Plus Jakarta Sans", system-ui, sans-serif';
            ctx.fillText(ch, cxPos + 26, cyPos - 1);
            cxPos += chipStep;
          });
        } else if (cfg0.styleCode === 'S06') {
          ctx.fillStyle = '#0f172a';
          ctx.font = '800 22px "Plus Jakarta Sans", system-ui, sans-serif';
          ctx.fillText(getColorSummaryTextForConfig(cfg0, textLines[0]), x, y);
        } else if (cfg0.styleCode === 'S03') {
          let cxPos = x;
          let cyPos = y;
          const chips = [
            { col: cfg0.solidColor, lbl: `Huruf (${cfg0.solidColor.toUpperCase()})` },
            ...cfg0.offsetLayers.map((l, i) => ({ col: l.color, lbl: `L${i + 1} ${l.color.toUpperCase()} (${l.width}px)` }))
          ];
          ctx.font = '700 18px "Plus Jakarta Sans", system-ui, sans-serif';
          chips.forEach(ch => {
            const chipW = ctx.measureText(ch.lbl).width + 46;
            if (cxPos > x && cxPos + chipW > x + maxValW) {
              cxPos = x;
              cyPos += 34;
            }
            ctx.fillStyle = ch.col;
            ctx.beginPath();
            ctx.arc(cxPos + 10, cyPos - 8, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#94a3b8';
            ctx.stroke();
            ctx.fillStyle = '#0f172a';
            ctx.fillText(ch.lbl, cxPos + 25, cyPos - 2);
            cxPos += chipW;
          });
        } else {
          ctx.fillStyle = cfg0.solidColor;
          ctx.beginPath();
          ctx.arc(x + 12, y - 8, 12, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#94a3b8';
          ctx.stroke();
          ctx.fillStyle = '#0f172a';
          ctx.font = '800 22px "Plus Jakarta Sans", system-ui, sans-serif';
          let label = `${cfg0.solidColorName} (${cfg0.solidColor.toUpperCase()})`;
          if (cfg0.styleCode === 'S04') {
            label += `  +  3D ${cfg0.outlineColorName} (${cfg0.outlineColor.toUpperCase()})`;
          }
          ctx.fillText(label, x + 34, y);
        }
      }, colorRowH);
    } else {
      drawRow(
        'LAYOUT TEKS',
        `${textLines.length} Baris  •  Rata ${getTextAlignLabel(state.textAlign)}  •  Jarak Antar Baris ${state.lineHeight.toFixed(2)}x`
      );
      drawRow('DETAIL PER BARIS', '', (x, y) => {
        let lineY = y;
        multiLineMetrics.forEach(m => {
          ctx.fillStyle = '#0f172a';
          ctx.font = '800 20px "Plus Jakarta Sans", system-ui, sans-serif';
          lineY = wrapCanvasText(ctx, m.headTxt, x, lineY, maxValW, 26);
          ctx.fillStyle = '#475569';
          ctx.font = '600 17px "Plus Jakarta Sans", system-ui, sans-serif';
          lineY = wrapCanvasText(ctx, m.colTxt, x, lineY, maxValW, 22);
          lineY += 16;
        });
      }, multiLineDetailsH);
    }

    // Row 5: Ukuran Sticker (1 Lembar 19x15 cm + Estimasi/Target Pcs)
    drawRow('UKURAN (19×15 CM)', '', (x, y) => {
      sizes.forEach((res, idx) => {
        const d = res.dims;
        const qtyTxt = res.targetQty !== null
          ? (res.overflow ? `${res.count}/${res.targetQty} pcs (penuh)` : `${res.count} pcs`)
          : `±${res.count} pcs (Auto)`;
        ctx.fillStyle = '#0f172a';
        ctx.font = '800 22px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText(
          `${idx + 1}. Tinggi ${d.heightCm.toFixed(1)} cm × Panjang ±${d.widthCm.toFixed(1)} cm (${d.heightMm}×${d.widthMm} mm)  →  ${qtyTxt}  [${res.size.desc}]`,
          x,
          y + idx * 34
        );
      });
      ctx.fillStyle = '#db2777';
      ctx.font = '800 20px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(
        `Total Estimasi 1 Lembar (19 × 15 cm): ±${layoutData.totalPcs} pcs`,
        x,
        y + sizes.length * 34 + 4
      );
    }, sizeRowH);

    // Row 6: Keterangan Tambahan Karakter (last row, no divider)
    ctx.fillStyle = '#64748b';
    ctx.font = '700 22px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('TAMBAHAN KARAKTER', leftX, curY);

    ctx.fillStyle = state.hasCharacter ? '#db2777' : '#475569';
    ctx.font = '800 23px "Plus Jakarta Sans", system-ui, sans-serif';
    wrapCanvasText(ctx, charText, valX, curY, maxValW, 30);

    // Trigger Download
    const safeName = textLines.join('_').replace(/[^a-z0-9_-]/gi, '_').replace(/_+/g, '_').slice(0, 40) || 'sticker';
    const a = document.createElement('a');
    a.download = `Order_StickerUV_${safeName}_${font0.code.replace('#', 'F')}_${style0.code}.png`;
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
    showToast('Menyiapkan preview sticker PNG...');
    const img = await loadStickerSvgAsImage();
    const canvas = document.createElement('canvas');
    canvas.width = 1600;
    canvas.height = 520;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    const cfg0 = getLineConfig(0);
    const safeName = getTextLines(state.text).join('_').replace(/[^a-z0-9_-]/gi, '_').replace(/_+/g, '_').slice(0, 40) || 'sticker';
    const a = document.createElement('a');
    a.download = `Preview_${safeName}_${cfg0.fontCode.replace('#', 'F')}_${cfg0.styleCode}.png`;
    a.href = canvas.toDataURL('image/png');
    a.click();
    showToast('Preview sticker transparan disimpan!');
  } catch (e) {
    console.error(e);
    showToast('Gagal menyimpan PNG.');
  }
}

// WhatsApp Share Text
function sendToWhatsApp() {
  const layoutData = calculateSheetLayout();
  const sizesLines = layoutData.perSizeResults.map((res, idx) => {
    const d = res.dims;
    const qtyTxt = res.targetQty !== null
      ? (res.overflow ? `*${res.count}/${res.targetQty} pcs* (penuh)` : `*${res.count} pcs*`)
      : `estimasi *±${res.count} pcs*`;
    return `   ${idx + 1}. Tinggi ${d.heightCm.toFixed(1)} cm × Panjang ±${d.widthCm.toFixed(1)} cm (${d.heightMm}×${d.widthMm} mm) — ${qtyTxt} (${res.size.desc})`;
  });
  const charText = state.hasCharacter
    ? `Ya — ${state.characterDesc.trim() || '(akan dijelaskan)'}`
    : 'Tidak ada';

  const textLines = getTextLines(state.text);
  let detailLines = [];
  if (textLines.length === 1) {
    const cfg = getLineConfig(0);
    const font = getFontByCode(cfg.fontCode);
    const style = getStyleByCode(cfg.styleCode);
    const offsetTxt = cfg.styleCode === 'S01'
      ? 'Tanpa Offset'
      : cfg.styleCode === 'S03'
        ? `${cfg.offsetLayers.length} Layer (${cfg.offsetLayers.map((l, i) => `L${i + 1}:${l.width}px`).join(' + ')})`
        : `${cfg.offsetThickness} px`;
    detailLines = [
      `• *Nama:* ${textLines[0]}`,
      `• *Font:* ${font.code} (${font.name})`,
      `• *Style:* ${style.code} (${style.name})`,
      `• *Kerapatan Huruf:* ${cfg.letterSpacing} px`,
      `• *Tebal Offset:* ${offsetTxt}`,
      `• *Warna:* ${getColorSummaryTextForConfig(cfg, textLines[0])}`
    ];
  } else {
    detailLines = [
      `• *Layout Teks:* ${textLines.length} Baris (Rata ${getTextAlignLabel(state.textAlign)}, Jarak Baris ${state.lineHeight.toFixed(2)}x)`,
      ...textLines.map((line, idx) => {
        const c = getLineConfig(idx);
        const f = getFontByCode(c.fontCode);
        const st = getStyleByCode(c.styleCode);
        const scPct = Math.round((c.scale || 1) * 100);
        const offTxt = c.styleCode === 'S01'
          ? 'Tanpa Offset'
          : c.styleCode === 'S03'
            ? `${c.offsetLayers.length} Layer (${c.offsetLayers.map((l, i) => `L${i + 1}:${l.width}px`).join('+')})`
            : `${c.offsetThickness}px`;
        return `   *Baris ${idx + 1}:* "${line}" (${scPct}%)\n     Font: ${f.code} (${f.name}) | Style: ${st.code} (${st.name}) | Spasi: ${c.letterSpacing}px | Offset: ${offTxt}\n     Warna: ${getColorSummaryTextForConfig(c, line)}`;
      })
    ];
  }

  const lines = [
    `Halo *${state.settings.storeName}*, saya mau order *Sticker UV Nama (1 Lembar 19×15 cm)* ✨`,
    '',
    ...detailLines,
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
    syncLineConfigs();
    syncSlidersToActiveLine();
    if (getActiveLineConfig().styleCode === 'S07') renderColorMixControls();
    renderStickerPreview();
    renderFontGrid();
  });

  document.querySelectorAll('.sample-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.text = btn.dataset.sample;
      els.nameInput.value = state.text;
      syncLineConfigs();
      syncSlidersToActiveLine();
      if (getActiveLineConfig().styleCode === 'S07') renderColorMixControls();
      renderStickerPreview();
      renderFontGrid();
    });
  });

  // Samakan semua baris mengikuti baris aktif
  if (els.syncAllLinesBtn) {
    els.syncAllLinesBtn.addEventListener('click', () => {
      const src = getActiveLineConfig();
      const lines = getTextLines(state.text);
      for (let i = 0; i < lines.length; i++) {
        state.lineConfigs[i] = createLineConfig(src);
        syncLineLetterColors(state.lineConfigs[i], lines[i]);
      }
      renderStyles();
      updateStyleControlVisibility();
      renderColorControls();
      renderFontGrid();
      renderStickerPreview();
      showToast('Font, style & warna semua baris disamakan!');
    });
  }

  // Letter spacing slider
  els.letterSpacingSlider.addEventListener('input', e => {
    const val = parseInt(e.target.value, 10);
    applyToTargetLines(c => { c.letterSpacing = val; });
    els.letterSpacingVal.textContent = `${val} px`;
    renderStickerPreview();
  });
  els.resetSpacingBtn.addEventListener('click', () => {
    applyToTargetLines(c => { c.letterSpacing = 0; });
    els.letterSpacingSlider.value = 0;
    els.letterSpacingVal.textContent = '0 px';
    renderStickerPreview();
  });

  // Line height slider (multi-line)
  els.lineHeightSlider.addEventListener('input', e => {
    state.lineHeight = parseFloat(e.target.value);
    els.lineHeightVal.textContent = `${state.lineHeight.toFixed(2)}x`;
    renderStickerPreview();
  });
  els.resetLineHeightBtn.addEventListener('click', () => {
    state.lineHeight = 1.0;
    els.lineHeightSlider.value = 1.0;
    els.lineHeightVal.textContent = '1.00x';
    renderStickerPreview();
  });

  // Line scale slider (per-line relative font size)
  els.lineScaleSlider.addEventListener('input', e => {
    const pct = parseInt(e.target.value, 10);
    applyToTargetLines(c => { c.scale = pct / 100; });
    els.lineScaleVal.textContent = `${pct}%`;
    renderStickerPreview();
  });
  els.resetLineScaleBtn.addEventListener('click', () => {
    applyToTargetLines(c => { c.scale = 1.0; });
    els.lineScaleSlider.value = 100;
    els.lineScaleVal.textContent = '100%';
    renderStickerPreview();
  });

  // Text alignment buttons (multi-line)
  els.textAlignGroup.querySelectorAll('.align-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.textAlign = btn.dataset.align;
      els.textAlignGroup.querySelectorAll('.align-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderStickerPreview();
    });
  });

  // Offset thickness slider
  els.offsetSlider.addEventListener('input', e => {
    const val = parseInt(e.target.value, 10);
    applyToTargetLines(c => { c.offsetThickness = val; });
    els.offsetThicknessVal.textContent = `${val} px`;
    renderStickerPreview();
  });
  els.resetOffsetBtn.addEventListener('click', () => {
    applyToTargetLines(c => { c.offsetThickness = 22; });
    els.offsetSlider.value = 22;
    els.offsetThicknessVal.textContent = '22 px';
    renderStickerPreview();
  });

  // Randomize combo (for active line or all lines)
  els.randomComboBtn.addEventListener('click', () => {
    const randFont = FONTS_CATALOG[Math.floor(Math.random() * FONTS_CATALOG.length)];
    const randStyle = STYLES_CATALOG[Math.floor(Math.random() * STYLES_CATALOG.length)];
    const randColor = SOLID_COLORS[Math.floor(Math.random() * (SOLID_COLORS.length - 1))];
    const randGrad = GRADIENT_PRESETS[Math.floor(Math.random() * GRADIENT_PRESETS.length)];
    applyToTargetLines(c => {
      c.fontCode = randFont.code;
      c.styleCode = randStyle.code;
      c.solidColor = randColor.value;
      c.solidColorName = randColor.name;
      c.gradientPresetId = randGrad.id;
      c.gradientAngle = randGrad.angle;
      c.gradientStops = randGrad.stops.map(s => ({ ...s }));
    });
    syncSlidersToActiveLine();
    renderStyles();
    updateStyleControlVisibility();
    renderColorControls();
    renderFontGrid();
    renderStickerPreview();
    const targetLbl = getTextLines(state.text).length > 1 && state.activeLineIdx >= 0
      ? `Baris ${state.activeLineIdx + 1}: `
      : '';
    showToast(`Gaya acak ${targetLbl}${randFont.code} + ${randStyle.code}`);
  });

  // Preview background switcher
  document.querySelectorAll('.bg-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      document.querySelectorAll('.bg-dot').forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
      state.previewBg = dot.dataset.bg;
      els.previewStage.className = `preview-stage ${dot.dataset.bg}`;
    });
  });

  // S03 Add Offset Layer button
  els.addOffsetLayerBtn.addEventListener('click', () => {
    if (getActiveLineConfig().offsetLayers.length >= 6) {
      showToast('Maksimal 6 layer offset ya!');
      return;
    }
    const palette = ['#facc15', '#ec4899', '#38bdf8', '#10b981', '#0f172a', '#ffffff'];
    applyToTargetLines(c => {
      if (c.offsetLayers.length < 6) {
        const nextCol = palette[c.offsetLayers.length % palette.length];
        c.offsetLayers.push({ color: nextCol, width: 12 });
      }
    });
    renderOffsetLayersControls();
    renderStickerPreview();
  });

  // S05 Custom Gradient controls
  els.addGradStopBtn.addEventListener('click', () => {
    if (getActiveLineConfig().gradientStops.length >= 8) {
      showToast('Maksimal 8 titik warna gradasi ya!');
      return;
    }
    const randomCol = SOLID_COLORS[Math.floor(Math.random() * (SOLID_COLORS.length - 2))].value;
    applyToTargetLines(c => {
      if (c.gradientStops.length < 8) {
        c.gradientStops.push({ color: randomCol, pos: 50 });
        c.gradientPresetId = 'custom';
      }
    });
    renderGradientControls();
    renderStickerPreview();
  });

  els.gradAngleSlider.addEventListener('input', e => {
    const angle = parseInt(e.target.value, 10);
    applyToTargetLines(c => {
      c.gradientAngle = angle;
      c.gradientPresetId = 'custom';
    });
    els.gradAngleVal.textContent = `${angle}°`;
    const cur = getActiveLineConfig();
    const s = [...cur.gradientStops].sort((a, b) => a.pos - b.pos);
    els.gradBarPreview.style.background = `linear-gradient(${cur.gradientAngle + 90}deg, ${s.map(x => `${x.color} ${x.pos}%`).join(', ')})`;
    renderStickerPreview();
  });

  document.querySelectorAll('[data-angle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const angle = parseInt(btn.dataset.angle, 10);
      applyToTargetLines(c => {
        c.gradientAngle = angle;
        c.gradientPresetId = 'custom';
      });
      els.gradAngleSlider.value = angle;
      els.gradAngleVal.textContent = `${angle}°`;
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
      applyToTargetLines(c => { c.customPhotoDataUrl = ev.target.result; });
      renderColorControls();
      renderStickerPreview();
      showToast('Foto custom terpasang di dalam huruf!');
    };
    reader.readAsDataURL(file);
  });

  // S07 Randomize per-letter colors
  els.randomMixColorsBtn.addEventListener('click', () => {
    const pool = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899'];
    applyToTargetLines((c, _, lineTxt) => {
      const chars = getNonSpaceChars(lineTxt || 'Nama');
      c.letterColors = chars.map(() => pool[Math.floor(Math.random() * pool.length)]);
      c.colorMixPresetId = 'custom';
    });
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
      syncAutoPrimarySize();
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
