/* ==========================================================================
   تنظیم ارسال مخفی نظرات به ایمیل (Google Apps Script):
   پس از اجرای مراحل فایل «feedback-setup/SETUP-FEEDBACK.txt»، لینک Web App خود
   را داخل کوتیشن زیر قرار دهید. هیچ نشانی ایمیلی در این فایل قرار نمی‌گیرد.
   ========================================================================== */
const FEEDBACK_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwrPjBqpTgglRyYngevKu-LUy_tlcu-A8mFrEYV_lAcY7ikvRQsIuxCOhbAa-dMykAZDA/exec';
// شماره کارت حمایت اختیاری (کارت به کارت — بدون خط فاصله جهت کپی مستقیم در اپلیکیشن‌های بانکی)
const SUPPORT_CARD_NUMBER = '6063731249291643';
// کانال‌های ارتباطی و راهنمای پرداخت با واسطه (صرفاً در نسخه فارسی سایت نمایش داده می‌شوند)
const MESSENGER_CHANNELS = {
  eitaa: 'https://eitaa.com/khumsapp',
  bale: 'https://ble.ir/khumsapp',
  rubika: 'https://rubika.ir/khumsapp',
  telegram: 'https://t.me/khumsapp'
};
const NOTEBOOKLM_SHARIA_URL = 'https://notebooklm.link.google/KEwQnKgDPGGb';
const APP_ASSET_VERSION = '7.0';

(function () {
  'use strict';

  const STORAGE_KEY = 'khums_sistani_app_v3_state';

  const CURRENCIES = {
    IRR: { fa: 'ریال', ar: 'ريال', ur: 'ریال', en: 'Rial', es: 'Rial', hi: 'रियाल' },
    TOMAN: { fa: 'تومان', ar: 'تومان', ur: 'تومان', en: 'Toman', es: 'Tomán', hi: 'तोमान' },
    USD: { fa: 'دلار', ar: 'دولار', ur: 'ڈالر', en: 'USD', es: 'USD', hi: 'डॉलर' },
    EUR: { fa: 'یورو', ar: 'يورو', ur: 'یورو', en: 'EUR', es: 'EUR', hi: 'यूरो' },
    IQD: { fa: 'دینار عراق', ar: 'دينار عراقي', ur: 'عراقی دینار', en: 'IQD', es: 'IQD', hi: 'इराकी दीनार' },
    GBP: { fa: 'پوند', ar: 'جنيه إسترليني', ur: 'پاؤنڈ', en: 'GBP', es: 'GBP', hi: 'पाउंड' },
    AED: { fa: 'درهم امارات', ar: 'درهم إماراتي', ur: 'اماراتی درہم', en: 'AED', es: 'AED', hi: 'दिरहम' },
    PKR: { fa: 'روپیه پاکستان', ar: 'روبية باكستانية', ur: 'پاکستانی روپیہ', en: 'PKR', es: 'PKR', hi: 'पाकिस्तानी रुपया' },
    INR: { fa: 'روپیه هند', ar: 'روبية هندية', ur: 'بھارتی روپیہ', en: 'INR', es: 'INR', hi: 'भारतीय रुपया' }
  };

  function defaultForm() {
    return {
      fullName: '',
      ownerType: 'self',
      minorExemptTaqleed: 'no',
      empType: 'single',
      khumsHistory: 'regular',
      yearName: '',
      calType: 'shamsi',
      khumsDate: '',
      prevBase: 0,
      cashBank: 0,
      subsidyUnwithdrawn: 0,
      consumables: 0,
      unusedItems: 0,
      hajjDeposit: 0,
      khExemptGifts: 0,
      khSanavat: 0,
      khRaddMazalim: 0,
      khHalfSubsidy: 0,
      mkSubsidy: 0,
      mkSubsidyForgiven: true,
      mkJusticeShares: 0,
      mkJusticeForgiven: false,
      mkGiftsPrizes: 0,
      mkRetirement: 0,
      mkLifeInsProfit: 0,
      mkHajjExempt: 0,
      unexpectedInherit: 0,
      poorSadaqah: 0,
      organSale: 0,
      maunahSold: 0,
      maunahUnused: 0,
      inflationMode: 'off',
      inflationRate: 0,
      assets: [],
      bankProfitDef: 0,
      bankProfitTemp: 0,
      bankNoWakalah: 0,
      stockDelayedVal: 0,
      stockDelayedMode: 'wait',
      basicCapitalExempt: 0,
      basicCapitalHaraj: false,
      cryptoVal: 0,
      cryptoInUsd: false,
      jabrLoss: 0,
      jabrSpent: 0,
      jabrCross: 0,
      debts: [],
      recCollectible: 0,
      recDelayed: 0,
      recDelayedMode: 'wait',
      recDelayedCashVal: 0,
      rahnAmount: 0,
      rahnEssentialExempt: 0,
      famPast: 0,
      famCurr: 0,
      enableSuspicious: false,
      suspicious: [],
      enableSeven: false,
      halalHaram: 0,
      halalHaramAlsoIncome: false,
      goldMithqalPrice: 0,
      silverMithqalPrice: 0,
      mineVal: 0,
      mineGypsum: 0,
      treasureVal: 0,
      divingVal: 0,
      divingTool: 0,
      payMethod: 'cash20',
      notes: '',
      ihtiyat: {
        mkSubsidy: 'ihtiyat',
        mkGiftsPrizes: 'ihtiyat',
        unexpectedInherit: 'ihtiyat',
        poorSadaqah: 'ihtiyat',
        organSale: 'ihtiyat',
        maunahSold: 'ihtiyat',
        maunahUnused: 'ihtiyat',
        inflation: 'ihtiyat',
        crypto: 'tawaqquf',
        jabrCross: 'ihtiyat',
        halalHaramDouble: 'ihtiyat',
        mineGypsum: 'ihtiyat',
        divingTool: 'ihtiyat',
        mkMinor: 'ihtiyat',
        mkMineNoNisab: 'ihtiyat'
      }
    };
  }

  function defaultGold() {
    return { jobType: 'other', unit: 'gold18', rateNow: 0, prevUnits: 0, currCapital: 0 };
  }

  function createProfile(name, isDefaultName) {
    return {
      id: 'p_' + Date.now() + '_' + Math.floor(Math.random() * 10000),
      name: name || '',
      isDefaultName: !!isDefaultName,
      marja: ((window.PAGE_DEFAULT_LANG || 'fa').toLowerCase() === 'fa') ? 'khamenei' : 'sistani',
      currency: 'IRR',
      customCurrencyName: '',
      useToman: false,
      form: defaultForm(),
      gold: defaultGold(),
      ledger: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.profiles) && parsed.profiles.length > 0) {
          parsed.profiles.forEach(p => {
            // Fresh blank calculator & gold fields on every reopen/refresh (v6.8),
            // while preserving annual ledger, last selected Marja, currency/Toman, lang, theme & mode.
            p.form = defaultForm();
            p.gold = defaultGold();
            p.ledger = Array.isArray(p.ledger) ? p.ledger : [];
            if (p.currency === 'IRT') { p.currency = 'IRR'; p.useToman = true; }
            if (p.currency !== 'CUSTOM' && (!CURRENCIES[p.currency] || p.currency === 'TOMAN')) p.currency = 'IRR';
            p.customCurrencyName = String(p.customCurrencyName || '').trim();
            p.useToman = p.currency === 'IRR' ? !!p.useToman : false;
            if (!p.marja || !['sistani', 'khamenei', 'makarem'].includes(p.marja)) p.marja = 'sistani';
          });
          if (!parsed.profiles.find(p => p.id === parsed.activeProfileId)) {
            parsed.activeProfileId = parsed.profiles[0].id;
          }
          parsed.feedback = Array.isArray(parsed.feedback) ? parsed.feedback : [];
          if (!parsed.mode) parsed.mode = 'full';
          parsed.activeTab = 'calc';
          parsed.activeStep = 1;
          return parsed;
        }
      }
    } catch (e) {}
    const first = createProfile('', true);
    return {
      lang: 'fa',
      theme: 'light',
      mode: 'full',
      activeTab: 'calc',
      activeStep: 1,
      activeProfileId: first.id,
      profiles: [first],
      feedback: []
    };
  }

  let state = loadState();
  let editingRecordId = null;
  let editingRecordSourceProfileId = null;
  let editingLedgerId = null;
  let editingLedgerSourceProfileId = null;
  let editingBackupForm = null;
  let editingBackupMarja = null;
  let editingBackupCurrency = null;
  let editingBackupCustomCurrency = null;
  let editingBackupUseToman = null;
  let selectedSaveProfileId = null;
  const collapsedProfileIds = new Set();

  function getProfileById(profId) {
    return state.profiles.find(p => p.id === profId) || getProfile();
  }

  function getProfileDisplayName(prof) {
    if (!prof) return t('defaultProfileName');
    return prof.isDefaultName ? t('defaultProfileName') : prof.name;
  }

  function findRecordAcrossProfiles(recId, preferredProfId) {
    if (preferredProfId) {
      const pref = state.profiles.find(p => p.id === preferredProfId);
      if (pref) {
        const idx = pref.ledger.findIndex(r => r.id === recId);
        if (idx !== -1) return { profile: pref, record: pref.ledger[idx], index: idx };
      }
    }
    for (let i = 0; i < state.profiles.length; i++) {
      const pr = state.profiles[i];
      const idx = pr.ledger.findIndex(r => r.id === recId);
      if (idx !== -1) return { profile: pr, record: pr.ledger[idx], index: idx };
    }
    return null;
  }

  (function applyInitialLanguageFromPageOrUrl() {
    const validLangs = ['fa', 'ar', 'ur', 'en', 'es', 'hi'];
    const pageLang = (window.PAGE_DEFAULT_LANG || 'fa').toLowerCase();
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = (params.get('lang') || '').toLowerCase();
      if (validLangs.includes(qLang)) {
        state.lang = qLang;
        state.lastPageLang = pageLang;
        return;
      }
    } catch (e) {}
    if (validLangs.includes(pageLang)) {
      if (state.lastPageLang !== pageLang) {
        state.lang = pageLang;
        state.lastPageLang = pageLang;
        return;
      }
    }
    if (!validLangs.includes(state.lang)) {
      state.lang = validLangs.includes(pageLang) ? pageLang : 'fa';
    }
    state.lastPageLang = pageLang;
  })();

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function getProfile() {
    return state.profiles.find(p => p.id === state.activeProfileId) || state.profiles[0];
  }

  function t(key) {
    const all = window.I18N || {};
    const pack = all[state.lang] || all.fa || {};
    return (key in pack) ? pack[key] : ((all.fa && all.fa[key]) || key);
  }

  function getMarjaId(profile) {
    const p = profile || getProfile();
    return (p && ['sistani', 'khamenei', 'makarem'].includes(p.marja)) ? p.marja : 'sistani';
  }

  function getMarjaCfg(profile) {
    const id = getMarjaId(profile);
    const all = window.MARJA_CONFIG || {};
    return all[id] || all.sistani;
  }

  function getMarjaName(marjaId, shortFlag) {
    const all = window.MARJA_CONFIG || {};
    const cfg = all[marjaId || getMarjaId()] || all.sistani;
    const map = shortFlag ? cfg.shortName : cfg.name;
    return map[state.lang] || map.fa;
  }

  function tMarja(baseKey, marjaId) {
    const m = marjaId || getMarjaId();
    const special = baseKey + '_' + m;
    const all = window.I18N || {};
    const pack = all[state.lang] || all.fa || {};
    if (special in pack && pack[special] !== '') return pack[special];
    if (baseKey in pack && pack[baseKey] !== '') return pack[baseKey];
    if (all.fa && special in all.fa && all.fa[special] !== '') return all.fa[special];
    return t(baseKey);
  }

  function getActiveRulingGroups(profile) {
    const m = getMarjaId(profile);
    if (m === 'sistani') return window.RULING_GROUPS || {};
    return (window.MARJA_BANKS && window.MARJA_BANKS[m] && window.MARJA_BANKS[m].groups) || window.RULING_GROUPS || {};
  }

  function getActiveKhumsBank(profile) {
    const m = getMarjaId(profile);
    if (m === 'sistani') return window.KHUMS_BANK || [];
    return (window.MARJA_BANKS && window.MARJA_BANKS[m] && window.MARJA_BANKS[m].issues) || [];
  }

  function effectiveCurrKey(code, useTomanFlag) {
    const p = getProfile();
    const c = code || p.currency;
    if (c === 'CUSTOM') return 'CUSTOM';
    const ut = (useTomanFlag !== undefined) ? useTomanFlag : p.useToman;
    if (c === 'IRR' && ut) return 'TOMAN';
    if (c === 'IRT') return 'TOMAN';
    return CURRENCIES[c] ? c : 'IRR';
  }

  function currLabel(code, useTomanFlag, customNameOverride) {
    const k = effectiveCurrKey(code, useTomanFlag);
    if (k === 'CUSTOM') {
      const p = getProfile();
      const nm = (customNameOverride !== undefined && customNameOverride !== null)
        ? String(customNameOverride).trim()
        : String((p && p.customCurrencyName) || '').trim();
      return nm || t('customCurrencyFallback');
    }
    const c = CURRENCIES[k] || CURRENCIES.IRR;
    return c[state.lang] || c.fa;
  }

  // Normalize Persian / Arabic-Indic / Devanagari digits to ASCII 0-9
  function normalizeDigits(str) {
    return String(str == null ? '' : str)
      .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 1776))
      .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 1632))
      .replace(/[०-९]/g, d => String(d.charCodeAt(0) - 2406))
      .replace(/[٬،]/g, ',')
      .replace(/[٫]/g, '.');
  }

  function num(v) {
    if (typeof v === 'number') return (isFinite(v) && v > 0) ? v : 0;
    const clean = normalizeDigits(v).replace(/,/g, '').replace(/[^0-9.\-]/g, '');
    const n = parseFloat(clean);
    return (isFinite(n) && n > 0) ? n : 0;
  }

  function fmtInputMoney(v) {
    const n = num(v);
    if (!n) return '';
    const parts = String(n).split('.');
    parts[0] = Number(parts[0]).toLocaleString('en-US');
    return parts.join('.');
  }

  function formatLiveMoneyInput(el) {
    const prevVal = el.value || '';
    const selStart = (typeof el.selectionStart === 'number') ? el.selectionStart : prevVal.length;
    const normBefore = normalizeDigits(prevVal.slice(0, selStart));
    const tokensBefore = normBefore.replace(/[^0-9.]/g, '').length;

    const raw = normalizeDigits(prevVal).replace(/,/g, '');
    const cleaned = raw.replace(/[^0-9.]/g, '');
    const dotIdx = cleaned.indexOf('.');
    let intPart = dotIdx >= 0 ? cleaned.slice(0, dotIdx) : cleaned;
    const decPart = dotIdx >= 0 ? cleaned.slice(dotIdx + 1).replace(/\./g, '') : '';
    if (!intPart && dotIdx < 0) { el.value = ''; return 0; }

    // Strip leading zeros safely (while preserving '0' if all zeros)
    const strippedInt = intPart.replace(/^0+(?=\d)/, '');
    const removedLeadingZeros = intPart.length - strippedInt.length;
    intPart = strippedInt;

    // Format large integer strings safely with commas without Number precision loss
    const formattedInt = intPart ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : '0';
    const nextVal = dotIdx >= 0 ? (formattedInt + '.' + decPart) : formattedInt;
    el.value = nextVal;

    // Restore exact caret position right after the same digit count
    try {
      const targetTokens = Math.max(0, tokensBefore - removedLeadingZeros);
      let seen = 0, newPos = 0;
      while (newPos < nextVal.length && seen < targetTokens) {
        if (nextVal[newPos] !== ',') seen++;
        newPos++;
      }
      if (document.activeElement === el) el.setSelectionRange(newPos, newPos);
    } catch (e) {}

    return num(nextVal);
  }

  function fmtMoney(v, code, useTomanFlag, customNameOverride) {
    const raw = isFinite(v) ? v : 0;
    const n = Math.round(raw * 100) / 100;
    const str = Number.isInteger(n) ? n.toLocaleString('en-US') : n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
    return str + ' ' + currLabel(code, useTomanFlag, customNameOverride);
  }

  function fmtUsd(v) {
    const raw = isFinite(v) ? v : 0;
    const n = Math.round(raw * 100) / 100;
    const str = Number.isInteger(n) ? n.toLocaleString('en-US') : n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
    return str + ' ' + currLabel('USD', false);
  }

  function isAutoUnitCat(cat) {
    return cat === 'stock' || cat === 'gold' || cat === 'metalFund' || cat === 'fx';
  }

  function supportsRialOverride(cat) {
    return cat === 'stock' || cat === 'metalFund';
  }

  function supportsCommissionFee(cat, profile) {
    const F = getMarjaCfg(profile).features;
    if (!F.commissionFee) return false;
    return cat === 'stock' || (F.metalFundCat && cat === 'metalFund') || cat === 'gold';
  }

  function computeAssetTotals(a, profile) {
    const F = getMarjaCfg(profile).features;
    const isStock = a.cat === 'stock';
    const isMetalFund = F.metalFundCat && a.cat === 'metalFund';
    const isUnitCalc = (a.useUnitCalc === undefined) ? isAutoUnitCat(a.cat) : !!a.useUnitCalc;
    const useStockRial = supportsRialOverride(a.cat) && profile.currency === 'IRR' && !!profile.useToman && !!a.inRial;
    const div = useStockRial ? 10 : 1;
    const qty = num(a.qty);
    const rawBase = isUnitCalc ? (qty * num(a.baseVal)) : num(a.baseVal);
    const rawCurr = isUnitCalc ? (qty * num(a.currVal)) : num(a.currVal);
    const rawGain = rawCurr - rawBase;
    const useFee = supportsCommissionFee(a.cat, profile) && !!a.useFee;
    const feeRate = useFee ? Math.min(100, num(a.feeRate)) : 0;
    const rawFee = (useFee && feeRate > 0 && rawCurr > 0) ? (rawCurr * (feeRate / 100)) : 0;
    const rawNetCurr = Math.max(0, rawCurr - rawFee);
    const rawNetGain = Math.max(0, rawGain - rawFee);
    return {
      isStock,
      isMetalFund,
      isUnitCalc,
      useStockRial,
      qty,
      rawBase,
      rawCurr,
      rawGain,
      useFee,
      feeRate,
      rawFee,
      rawNetCurr,
      rawNetGain,
      baseInMain: rawBase / div,
      currInMain: rawCurr / div,
      gainInMain: rawGain / div,
      feeInMain: rawFee / div,
      netCurrInMain: rawNetCurr / div,
      netGainInMain: rawNetGain / div
    };
  }

  function fmtNum(v, dec) {
    const n = isFinite(v) ? v : 0;
    return Number(n.toFixed(dec === undefined ? 2 : dec)).toLocaleString('en-US');
  }

  function escHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function formatTodayByCalType(calType, lang) {
    const localeMap = { fa: 'fa-IR', ar: 'ar-IQ', ur: 'ur-PK', en: 'en-US', es: 'es-ES', hi: 'hi-IN' };
    const baseLoc = localeMap[lang] || 'fa-IR';
    const now = new Date();
    const calMap = { shamsi: 'persian', qamari: 'islamic-umalqura', miladi: 'gregory' };
    const cal = calMap[calType] || 'persian';
    try {
      return new Intl.DateTimeFormat(baseLoc + '-u-ca-' + cal, { year: 'numeric', month: 'long', day: 'numeric' }).format(now);
    } catch (e) {
      if (calType === 'qamari') {
        try {
          return new Intl.DateTimeFormat(baseLoc + '-u-ca-islamic', { year: 'numeric', month: 'long', day: 'numeric' }).format(now);
        } catch (e2) {}
      }
      try {
        return new Intl.DateTimeFormat(baseLoc, { year: 'numeric', month: 'long', day: 'numeric' }).format(now);
      } catch (e3) {
        return now.toISOString().slice(0, 10);
      }
    }
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._tm);
    showToast._tm = setTimeout(() => el.classList.remove('show'), 3200);
  }

  // ==================== 6-LANGUAGE NUMBER TO WORDS ====================
  function numberToWords(val, lang, forceCurrCode) {
    let n = Math.floor(Math.abs(num(val)));
    if (!n || !isFinite(n) || n > 999999999999999) return '';
    const unit = forceCurrCode ? currLabel(forceCurrCode, false) : currLabel();

    if (lang === 'fa') {
      const ones = ['', 'یک', 'دو', 'سه', 'چهار', 'پنج', 'شش', 'هفت', 'هشت', 'نه'];
      const teens = ['ده', 'یازده', 'دوازده', 'سیزده', 'چهارده', 'پانزده', 'شانزده', 'هفده', 'هجده', 'نوزده'];
      const tens = ['', '', 'بیست', 'سی', 'چهل', 'پنجاه', 'شصت', 'هفتاد', 'هشتاد', 'نود'];
      const hunds = ['', 'یکصد', 'دویست', 'سیصد', 'چهارصد', 'پانصد', 'ششصد', 'هفتصد', 'هشتصد', 'نهصد'];
      const scales = ['', 'هزار', 'میلیون', 'میلیارد', 'تریلیون'];
      const chunk = c => {
        const p = [], h = Math.floor(c / 100), r = c % 100;
        if (h) p.push(hunds[h]);
        if (r >= 10 && r < 20) p.push(teens[r - 10]);
        else { const te = Math.floor(r / 10), o = r % 10; if (te) p.push(tens[te]); if (o) p.push(ones[o]); }
        return p.join(' و ');
      };
      const out = []; let i = 0;
      while (n > 0) { const c = n % 1000; if (c) out.unshift(chunk(c) + (scales[i] ? ' ' + scales[i] : '')); n = Math.floor(n / 1000); i++; }
      return out.join(' و ') + ' ' + unit;
    }

    if (lang === 'ar') {
      const ones = ['', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة'];
      const teens = ['عشرة', 'أحد عشر', 'اثنا عشر', 'ثلاثة عشر', 'أربعة عشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر', 'ثمانية عشر', 'تسعة عشر'];
      const tens = ['', '', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون'];
      const hunds = ['', 'مائة', 'مائتان', 'ثلاثمائة', 'أربعمائة', 'خمسمائة', 'ستمائة', 'سبعمائة', 'ثمانمائة', 'تسعمائة'];
      const scales = ['', 'ألف', 'مليون', 'مليار', 'تريليون'];
      const chunk = c => {
        const p = [], h = Math.floor(c / 100), r = c % 100;
        if (h) p.push(hunds[h]);
        if (r >= 10 && r < 20) p.push(teens[r - 10]);
        else { const o = r % 10, te = Math.floor(r / 10); if (o) p.push(ones[o]); if (te) p.push(tens[te]); }
        return p.join(' و');
      };
      const out = []; let i = 0;
      while (n > 0) { const c = n % 1000; if (c) out.unshift(chunk(c) + (scales[i] ? ' ' + scales[i] : '')); n = Math.floor(n / 1000); i++; }
      return out.join(' و') + ' ' + unit;
    }

    if (lang === 'ur') {
      const ones = ['', 'ایک', 'دو', 'تین', 'چار', 'پانچ', 'چھ', 'سات', 'آٹھ', 'نو'];
      const teens = ['دس', 'گیارہ', 'بارہ', 'تیرہ', 'چودہ', 'پندرہ', 'سولہ', 'سترہ', 'اٹھارہ', 'انیس'];
      const tens = ['', '', 'بیس', 'تیس', 'چالیس', 'پچاس', 'ساٹھ', 'ستر', 'اسی', 'نوے'];
      const scales = ['', 'ہزار', 'ملین', 'ارب', 'کھرب'];
      const chunk = c => {
        const p = [], h = Math.floor(c / 100), r = c % 100;
        if (h) p.push(ones[h] + ' سو');
        if (r >= 10 && r < 20) p.push(teens[r - 10]);
        else { const te = Math.floor(r / 10), o = r % 10; if (te) p.push(tens[te]); if (o) p.push(ones[o]); }
        return p.join(' ');
      };
      const out = []; let i = 0;
      while (n > 0) { const c = n % 1000; if (c) out.unshift(chunk(c) + (scales[i] ? ' ' + scales[i] : '')); n = Math.floor(n / 1000); i++; }
      return out.join('، ') + ' ' + unit;
    }

    if (lang === 'hi') {
      const ones = ['', 'एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह', 'सात', 'आठ', 'नौ'];
      const teens = ['दस', 'ग्यारह', 'बारह', 'तेरह', 'चौदह', 'पंद्रह', 'सोलह', 'सत्रह', 'अठारह', 'उन्नीस'];
      const tens = ['', '', 'बीस', 'तीस', 'चालीस', 'पचास', 'साठ', 'सत्तर', 'अस्सी', 'नब्बे'];
      const scales = ['', 'हज़ार', 'मिलियन', 'बिलियन', 'ट्रिलियन'];
      const chunk = c => {
        const p = [], h = Math.floor(c / 100), r = c % 100;
        if (h) p.push(ones[h] + ' सौ');
        if (r >= 10 && r < 20) p.push(teens[r - 10]);
        else { const te = Math.floor(r / 10), o = r % 10; if (te) p.push(tens[te]); if (o) p.push(ones[o]); }
        return p.join(' ');
      };
      const out = []; let i = 0;
      while (n > 0) { const c = n % 1000; if (c) out.unshift(chunk(c) + (scales[i] ? ' ' + scales[i] : '')); n = Math.floor(n / 1000); i++; }
      return out.join(', ') + ' ' + unit;
    }

    if (lang === 'es') {
      const ones = ['', 'Uno', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve'];
      const teens = ['Diez', 'Once', 'Doce', 'Trece', 'Catorce', 'Quince', 'Dieciséis', 'Diecisiete', 'Dieciocho', 'Diecinueve'];
      const tens = ['', '', 'Veinte', 'Treinta', 'Cuarenta', 'Cincuenta', 'Sesenta', 'Setenta', 'Ochenta', 'Noventa'];
      const hunds = ['', 'Ciento', 'Doscientos', 'Trescientos', 'Cuatrocientos', 'Quinientos', 'Seiscientos', 'Setecientos', 'Ochocientos', 'Novecientos'];
      const scales = ['', 'Mil', 'Millones', 'Mil Millones', 'Billones'];
      const chunk = c => {
        if (c === 100) return 'Cien';
        const p = [], h = Math.floor(c / 100), r = c % 100;
        if (h) p.push(hunds[h]);
        if (r >= 10 && r < 20) p.push(teens[r - 10]);
        else {
          const te = Math.floor(r / 10), o = r % 10;
          if (te) p.push(tens[te] + (o ? ' y ' + ones[o] : ''));
          else if (o) p.push(ones[o]);
        }
        return p.join(' ');
      };
      const out = []; let i = 0;
      while (n > 0) { const c = n % 1000; if (c) out.unshift(chunk(c) + (scales[i] ? ' ' + scales[i] : '')); n = Math.floor(n / 1000); i++; }
      return out.join(' ') + ' ' + unit;
    }

    // English
    const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
    const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    const scales = ['', 'Thousand', 'Million', 'Billion', 'Trillion'];
    const chunk = c => {
      const p = [], h = Math.floor(c / 100), r = c % 100;
      if (h) p.push(ones[h] + ' Hundred');
      if (r >= 10 && r < 20) p.push(teens[r - 10]);
      else {
        const te = Math.floor(r / 10), o = r % 10;
        if (te) p.push(tens[te] + (o ? '-' + ones[o] : ''));
        else if (o) p.push(ones[o]);
      }
      return p.join(' ');
    };
    const out = []; let i = 0;
    while (n > 0) { const c = n % 1000; if (c) out.unshift(chunk(c) + (scales[i] ? ' ' + scales[i] : '')); n = Math.floor(n / 1000); i++; }
    return out.join(', ') + ' ' + unit;
  }

  function updateDynamicInputWords(inpEl) {
    if (!inpEl) return;
    const fieldWrap = inpEl.closest('.field');
    if (!fieldWrap) return;
    const wordsEl = fieldWrap.querySelector('.num-words[data-dyn-words]');
    if (!wordsEl) return;
    let forceCurr = null;
    if (wordsEl.getAttribute('data-dyn-words') === 'asset') {
      const card = inpEl.closest('[data-asset-idx]');
      if (card) {
        const idx = Number(card.getAttribute('data-asset-idx'));
        const p = getProfile();
        const a = p.form.assets[idx];
        if (a && supportsRialOverride(a.cat) && p.currency === 'IRR' && !!p.useToman && !!a.inRial) {
          forceCurr = 'IRR';
        }
      }
    }
    wordsEl.textContent = numberToWords(inpEl.value, state.lang, forceCurr);
  }

  function updateAllNumWords() {
    const p = getProfile();
    const f = p.form;
    document.querySelectorAll('[data-words-for]').forEach(el => {
      const id = el.getAttribute('data-words-for');
      const target = document.getElementById(id);
      const forceCurr = ((id === 'cryptoVal' && f.cryptoInUsd) || id === 'manCryptoUsd') ? 'USD' : null;
      el.textContent = target ? numberToWords(target.value, state.lang, forceCurr) : '';
    });
    document.querySelectorAll('.num-words[data-dyn-words]').forEach(wEl => {
      const fieldWrap = wEl.closest('.field');
      const inp = fieldWrap ? fieldWrap.querySelector('input[data-money="1"]') : null;
      if (inp) updateDynamicInputWords(inp);
    });
  }

  // ==================== CALCULATION ENGINE ====================
  const GROUP_ORDER = [
    'grp_cash', 'grp_stock', 'grp_gold', 'grp_metalFund', 'grp_fx',
    'grp_estate', 'grp_trade', 'grp_tools', 'grp_bankInv', 'grp_profits',
    'grp_goods', 'grp_receivables', 'grp_rahn', 'grp_precautions',
    'grp_other', 'grp_seven'
  ];

  const GROUP_COLORS = {
    grp_cash: '#0c5947',
    grp_stock: '#2563eb',
    grp_gold: '#d4a017',
    grp_metalFund: '#e07a16',
    grp_fx: '#0891b2',
    grp_estate: '#7c3aed',
    grp_trade: '#059669',
    grp_tools: '#4f46e5',
    grp_bankInv: '#0d9488',
    grp_profits: '#16a34a',
    grp_goods: '#ca8a04',
    grp_receivables: '#9333ea',
    grp_rahn: '#e11d48',
    grp_precautions: '#b45309',
    grp_other: '#475569',
    grp_seven: '#dc2626'
  };

  function calculateKhums(profile) {
    const mId = getMarjaId(profile);
    const F = getMarjaCfg(profile).features;
    const f = profile.form;
    const ih = f.ihtiyat;
    const rows = [];
    const groupsMap = {};
    let regularAdd = 0;
    let regularDeduct = 0;
    let immediateKhums = 0;
    let extraSadaqah = 0;
    let extraMusalahah = 0;
    let extraTawaqquf = 0;
    let extraTawaqqufUsd = 0;
    let contDebtTotal = 0;
    let step4DeductTotal = 0;
    let step4NonMaunahAdd = 0;
    let cryptoUsdTaxable = 0;

    const isSistaniMinorExempt = F.minorExemptTaqleed && (f.ownerType === 'minor' || f.ownerType === 'safih') && f.minorExemptTaqleed === 'yes';
    const isMakaremMinorAlam = (mId === 'makarem' && f.ownerType === 'minor' && ih.mkMinor === 'alam');
    const mkMinorMineAmt = (isMakaremMinorAlam && f.enableSeven) ? num(f.mineVal) : 0;
    if (isSistaniMinorExempt || (isMakaremMinorAlam && mkMinorMineAmt <= 0)) {
      return {
        exemptAll: true, totalAdd: 0, totalDeduct: 0, regularAdd: 0, regularDeduct: 0, immediateKhums: 0,
        netTaxable: 0, khums20: 0, quarter25: 0, imam: 0, sadat: 0,
        cryptoUsdTaxable: 0, cryptoUsdKhums20: 0, cryptoUsdQuarter25: 0, cryptoUsdImam: 0, cryptoUsdSadat: 0,
        extraSadaqah: 0, extraMusalahah: 0, extraTawaqquf: 0, extraTawaqqufUsd: 0,
        step4DeductTotal: 0, step4NonMaunahAdd: 0, contDebtCarry: 0, rows: [], groupedCategories: []
      };
    }
    if (isMakaremMinorAlam && mkMinorMineAmt > 0) {
      const gPriceMk = num(f.goldMithqalPrice);
      const mkRefNisab = gPriceMk > 0 ? (15 * gPriceMk) : 0;
      const minorRows = [{ item: t('rowMkMinorOtherExempt'), base: 0, khums: 0, statusKey: 'statusAlamExempt', badgeType: 'exempt', ref: 'owner', currencyOverride: null }];
      let mKhums = 0;
      let mTaxBase = 0;
      if (ih.mkMineNoNisab === 'alam' && (mkRefNisab <= 0 || mkMinorMineAmt < mkRefNisab)) {
        minorRows.push({ item: t('rowMine') + ' — ' + t('belowNisab'), base: mkMinorMineAmt, khums: 0, statusKey: 'statusAlamExempt', badgeType: 'exempt', ref: 'seven_cats', currencyOverride: null });
      } else {
        mKhums = mkMinorMineAmt * 0.2;
        mTaxBase = mkMinorMineAmt;
        minorRows.push({ item: t('rowMine'), base: mkMinorMineAmt, khums: mKhums, statusKey: ih.mkMineNoNisab === 'alam' ? 'statusIncluded' : 'statusIhtiyatAct', badgeType: ih.mkMineNoNisab === 'alam' ? 'fatwa' : 'ihtiyat', ref: 'seven_cats', currencyOverride: null });
      }
      const grpArr = mTaxBase > 0 ? [{ key: 'grp_seven', base: mTaxBase, khums: mKhums, count: 1 }] : [];
      return {
        exemptAll: false, totalAdd: mTaxBase, totalDeduct: 0, regularAdd: 0, regularDeduct: 0, immediateKhums: mKhums,
        netTaxable: mTaxBase, khums20: mKhums, quarter25: 0, imam: mKhums * 0.5, sadat: mKhums * 0.5,
        cryptoUsdTaxable: 0, cryptoUsdKhums20: 0, cryptoUsdQuarter25: 0, cryptoUsdImam: 0, cryptoUsdSadat: 0,
        extraSadaqah: 0, extraMusalahah: 0, extraTawaqquf: 0, extraTawaqqufUsd: 0,
        step4DeductTotal: 0, step4NonMaunahAdd: 0, contDebtCarry: 0, rows: minorRows, groupedCategories: grpArr
      };
    }

    const addGroup = (catKey, baseAmt, khumsAmt, incCount) => {
      if (baseAmt <= 0) return;
      if (!groupsMap[catKey]) groupsMap[catKey] = { key: catKey, base: 0, khums: 0, count: 0 };
      groupsMap[catKey].base += baseAmt;
      groupsMap[catKey].khums += khumsAmt;
      if (incCount !== false) groupsMap[catKey].count += 1;
    };

    const addRow = (item, base, khums, statusKey, badgeType, ref, currencyOverride) => {
      rows.push({ item, base, khums, statusKey, badgeType, ref, currencyOverride: currencyOverride || null });
    };

    // Previous Khums-paid base
    const prevBase = num(f.prevBase);
    if (prevBase > 0) {
      regularDeduct += prevBase;
      addRow(t('rowPrevBase'), -prevBase, -prevBase * 0.2, 'statusDeduct', 'exempt', 'inflation_gain');
    }

    // Step 2: Cash & Goods (Common)
    const cash = num(f.cashBank);
    if (cash > 0) { regularAdd += cash; addGroup('grp_cash', cash, cash * 0.2); addRow(t('rowCash'), cash, cash * 0.2, 'statusIncluded', 'fatwa', 'exemptions'); }
    if (F.subsidyMode === 'unwithdrawn_exempt') {
      const sub = num(f.subsidyUnwithdrawn);
      if (sub > 0) addRow(t('rowSubsidy'), sub, 0, 'statusExempt', 'exempt', 'maunah_subsidy');
    }
    const cons = num(f.consumables);
    if (cons > 0) { regularAdd += cons; addGroup('grp_goods', cons, cons * 0.2); addRow(t('rowConsumables'), cons, cons * 0.2, 'statusIncluded', 'fatwa', 'maunah_subsidy'); }
    const unused = num(f.unusedItems);
    if (unused > 0) { regularAdd += unused; addGroup('grp_goods', unused, unused * 0.2); addRow(t('rowUnused'), unused, unused * 0.2, 'statusIncluded', 'fatwa', 'maunah_subsidy'); }
    if (F.hajjMode === 'taxable') {
      const hajj = num(f.hajjDeposit);
      if (hajj > 0) { regularAdd += hajj; addGroup('grp_goods', hajj, hajj * 0.2); addRow(t('rowHajj'), hajj, hajj * 0.2, 'statusIncluded', 'fatwa', 'maunah_subsidy'); }
    }

    // Step 2: Khamenei-specific fields
    if (F.khameneiExtraFields) {
      const khGifts = num(f.khExemptGifts);
      if (khGifts > 0) addRow(t('rowKhGiftsExempt'), khGifts, 0, 'statusExempt', 'exempt', 'exemptions');
      const khSan = num(f.khSanavat);
      if (khSan > 0) { regularAdd += khSan; addGroup('grp_cash', khSan, khSan * 0.2); addRow(t('rowKhSanavat'), khSan, khSan * 0.2, 'statusIncluded', 'fatwa', 'exemptions'); }
      const khRadd = num(f.khRaddMazalim);
      if (khRadd > 0) { regularAdd += khRadd; addGroup('grp_cash', khRadd, khRadd * 0.2); addRow(t('rowKhRaddMazalim'), khRadd, khRadd * 0.2, 'statusIncluded', 'fatwa', 'maunah_subsidy'); }
      const khHalf = num(f.khHalfSubsidy);
      if (khHalf > 0) { regularAdd += khHalf; addGroup('grp_goods', khHalf, khHalf * 0.2); addRow(t('rowKhHalfSubsidy'), khHalf, khHalf * 0.2, 'statusIncluded', 'fatwa', 'exemptions'); }
    }

    // Step 2: Makarem-specific fields
    if (F.makaremExtraFields) {
      const mkSub = num(f.mkSubsidy);
      if (mkSub > 0) {
        if (f.mkSubsidyForgiven) addRow(t('rowMkSubsidy'), mkSub, 0, 'statusForgiven', 'exempt', 'maunah_subsidy');
        else if (ih.mkSubsidy === 'alam') addRow(t('rowMkSubsidy'), mkSub, 0, 'statusAlamExempt', 'exempt', 'maunah_subsidy');
        else { regularAdd += mkSub; addGroup('grp_precautions', mkSub, mkSub * 0.2); addRow(t('rowMkSubsidy'), mkSub, mkSub * 0.2, 'statusIhtiyatAct', 'ihtiyat', 'maunah_subsidy'); }
      }
      const mkJust = num(f.mkJusticeShares);
      if (mkJust > 0) {
        if (f.mkJusticeForgiven) addRow(t('rowMkJustice'), mkJust, 0, 'statusForgiven', 'exempt', 'maunah_subsidy');
        else { regularAdd += mkJust; addGroup('grp_stock', mkJust, mkJust * 0.2); addRow(t('rowMkJustice'), mkJust, mkJust * 0.2, 'statusIncluded', 'fatwa', 'maunah_subsidy'); }
      }
      const mkGifts = num(f.mkGiftsPrizes);
      if (mkGifts > 0) {
        if (ih.mkGiftsPrizes === 'alam') addRow(t('rowMkGifts'), mkGifts, 0, 'statusAlamExempt', 'exempt', 'exemptions');
        else { regularAdd += mkGifts; addGroup('grp_precautions', mkGifts, mkGifts * 0.2); addRow(t('rowMkGifts'), mkGifts, mkGifts * 0.2, 'statusIhtiyatAct', 'ihtiyat', 'exemptions'); }
      }
      const mkRet = num(f.mkRetirement);
      if (mkRet > 0) { regularAdd += mkRet; addGroup('grp_cash', mkRet, mkRet * 0.2); addRow(t('rowMkRetirement'), mkRet, mkRet * 0.2, 'statusIncluded', 'fatwa', 'exemptions'); }
      const mkLife = num(f.mkLifeInsProfit);
      if (mkLife > 0) { regularAdd += mkLife; addGroup('grp_profits', mkLife, mkLife * 0.2); addRow(t('rowMkLifeIns'), mkLife, mkLife * 0.2, 'statusIncluded', 'fatwa', 'bank_stocks'); }
      const mkHajj = num(f.mkHajjExempt);
      if (mkHajj > 0) addRow(t('rowMkHajjExempt'), mkHajj, 0, 'statusExempt', 'exempt', 'maunah_subsidy');
    }

    // Step 2: Precautionary items (Unexpected Inheritance for Sistani & Makarem; other 4 ONLY for Sistani)
    const step2Precs = [];
    if (mId === 'sistani' || mId === 'makarem') step2Precs.push(['unexpectedInherit', 'rowUnexpInherit', 'exemptions']);
    if (F.sistaniStep2Precautions) {
      step2Precs.push(
        ['poorSadaqah', 'rowPoorSadaqah', 'exemptions'],
        ['organSale', 'rowOrganSale', 'exemptions'],
        ['maunahSold', 'rowMaunahSold', 'maunah_sale'],
        ['maunahUnused', 'rowMaunahUnused', 'maunah_sale']
      );
    }
    step2Precs.forEach(([key, rowKey, ref]) => {
      const val = num(f[key]);
      if (val > 0) {
        if (ih[key] === 'alam') addRow(t(rowKey), val, 0, 'statusAlamExempt', 'exempt', ref);
        else { regularAdd += val; addGroup('grp_precautions', val, val * 0.2); addRow(t(rowKey), val, val * 0.2, 'statusIhtiyatAct', 'ihtiyat', ref); }
      }
    });

    // Step 3: Assets & Inflation (Marja-aware!)
    const assetCatToGroup = {
      stock: 'grp_stock',
      gold: 'grp_gold',
      metalFund: 'grp_metalFund',
      fx: 'grp_fx',
      estate: 'grp_estate',
      trade: 'grp_trade',
      tools: 'grp_tools',
      bankInv: 'grp_bankInv',
      other: 'grp_other'
    };

    const infAllowed = F.inflationMode !== 'none';
    const infOn = infAllowed && f.inflationMode === 'on';
    const infRate = num(f.inflationRate);
    (f.assets || []).forEach((a, idx) => {
      if (a.cat === 'metalFund' && !F.metalFundCat) return;
      const st = computeAssetTotals(a, profile);
      const curr = st.currInMain;
      const base = st.baseInMain;
      const rawLabel = (a.name && a.name.trim()) ? a.name.trim() : ('#' + (idx + 1));
      const tags = [];
      if (st.isUnitCalc && st.qty > 0) tags.push('× ' + fmtNum(st.qty, Number.isInteger(st.qty) ? 0 : 2));
      if (st.useStockRial) tags.push('IRR→' + currLabel());
      if (st.rawFee > 0) tags.push(t('stockFeeTag') + ' ' + st.feeRate + '%');
      const label = tags.length ? (rawLabel + ' (' + tags.join(' | ') + ')') : rawLabel;
      if (curr <= 0 && base <= 0) return;
      const ref = (a.cat === 'stock' || a.cat === 'metalFund') ? 'bank_stocks' : 'inflation_gain';
      const grpKey = assetCatToGroup[a.cat] || 'grp_other';
      const effUsage = (!F.preserveUsage && (a.usage === 'preserve' || a.usage === 'preserveSold'))
        ? (a.usage === 'preserveSold' ? 'nonTradeSold' : 'trade')
        : a.usage;

      const effInfRate = (num(a.customInflationRate) > 0) ? num(a.customInflationRate) : infRate;
      const missingBaseNote = (base <= 0 && curr > 0) ? (' — ' + t('assetNoBaseTag')) : '';

      if (a.source === 'income') {
        const taxableCurr = st.rawFee > 0 ? st.netCurrInMain : curr;
        regularAdd += taxableCurr;
        addGroup(grpKey, taxableCurr, taxableCurr * 0.2);
        addRow(t('rowAssetBase') + label, taxableCurr, taxableCurr * 0.2, 'statusIncluded', 'fatwa', ref);
      } else if (a.source === 'nonExchange') {
        if (effUsage === 'trade') {
          const gain = st.rawFee > 0 ? st.netGainInMain : Math.max(0, curr - base);
          if (gain > 0) handleGain(label + missingBaseNote, base, gain, ref, grpKey, effInfRate);
          else addRow(t('rowAssetBase') + label, curr, 0, 'statusExempt', 'exempt', ref);
        } else {
          addRow(t('rowAssetBase') + label, curr, 0, 'statusExempt', 'exempt', ref);
        }
      } else {
        const taxableUsage = (effUsage === 'trade' || effUsage === 'preserveSold' || effUsage === 'nonTradeSold');
        if (taxableUsage) {
          if (effUsage === 'trade' && base > 0 && curr > 0 && curr < base && a.lossIsMainBusiness) {
            const loss = base - curr;
            regularDeduct += loss;
            step4DeductTotal += loss;
            addRow(t('rowAssetLossDeduct') + label, -loss, -loss * 0.2, 'statusDeduct', 'exempt', 'jabr');
          } else {
            const gain = st.rawFee > 0 ? st.netGainInMain : Math.max(0, curr - base);
            if (gain > 0) handleGain(label + missingBaseNote, base, gain, ref, grpKey, effInfRate);
            else addRow(t('rowAssetBase') + label, curr, 0, 'statusExempt', 'exempt', ref);
          }
        } else {
          addRow(t('rowAssetBase') + label, curr, 0, 'statusExempt', 'exempt', ref);
        }
      }
    });

    function handleGain(label, base, gain, ref, grpKey, assetInfRate) {
      const useRate = (assetInfRate !== undefined) ? assetInfRate : infRate;
      if (!infOn || useRate <= 0 || base <= 0) {
        regularAdd += gain;
        addGroup(grpKey, gain, gain * 0.2);
        addRow(t('rowAssetRealGain') + label, gain, gain * 0.2, 'statusIncluded', 'fatwa', ref);
        return;
      }
      const infCap = base * (useRate / 100);
      const infPart = Math.min(gain, infCap);
      const realPart = Math.max(0, gain - infCap);
      let countedItem = false;
      if (realPart > 0) {
        regularAdd += realPart;
        addGroup(grpKey, realPart, realPart * 0.2, true);
        countedItem = true;
        addRow(t('rowAssetRealGain') + label, realPart, realPart * 0.2, 'statusIncluded', 'fatwa', ref);
      }
      if (infPart > 0) {
        if (F.inflationMode === 'fatwa_deduct') {
          // Ayatollah Khamenei: Categorically exempt by Fatwa!
          addRow(t('rowAssetInfDeduct_khamenei') + label, infPart, 0, 'statusExempt', 'exempt', 'inflation_gain');
        } else if (ih.inflation === 'alam') {
          addRow(t('rowAssetInfGain') + label, infPart, 0, 'statusAlamExempt', 'exempt', 'inflation_gain');
        } else {
          regularAdd += infPart;
          addGroup(grpKey, infPart, infPart * 0.2, !countedItem);
          addRow(t('rowAssetInfGain') + label, infPart, infPart * 0.2, 'statusIhtiyatAct', 'ihtiyat', 'inflation_gain');
        }
      }
    }

    const bDef = num(f.bankProfitDef);
    if (bDef > 0) { regularAdd += bDef; addGroup('grp_profits', bDef, bDef * 0.2); addRow(t('rowBankProfitDef'), bDef, bDef * 0.2, 'statusIncluded', 'fatwa', 'bank_stocks'); }
    if (F.bankTempAndNoWakalah) {
      const bTemp = num(f.bankProfitTemp);
      if (bTemp > 0) addRow(t('rowBankProfitTemp'), bTemp, 0, 'statusExempt', 'exempt', 'bank_stocks');
      const bNoWak = num(f.bankNoWakalah);
      if (bNoWak > 0) {
        const half = bNoWak * 0.5;
        extraSadaqah += half; regularAdd += half;
        addGroup('grp_profits', half, half * 0.2);
        addRow(t('rowBankNoWakalah'), half, half * 0.2, 'statusIncluded', 'fatwa', 'bank_stocks');
      }
    }
    if (F.stockDelayedChoice) {
      const stDel = num(f.stockDelayedVal);
      if (stDel > 0) {
        if (f.stockDelayedMode === 'now') { regularAdd += stDel; addGroup('grp_profits', stDel, stDel * 0.2); addRow(t('rowStockDelayed'), stDel, stDel * 0.2, 'statusIncluded', 'fatwa', 'bank_stocks'); }
        else addRow(t('rowStockDelayed'), stDel, 0, 'statusExempt', 'exempt', 'bank_stocks');
      }
    }
    if (F.basicCapitalMode !== 'none') {
      const basVal = num(f.basicCapitalExempt);
      if (basVal > 0) {
        if (f.basicCapitalHaraj) {
          addRow(t('rowBasicCapEx'), basVal, 0, 'statusExempt', 'exempt', 'inflation_gain');
        } else {
          regularAdd += basVal;
          addGroup('grp_tools', basVal, basVal * 0.2);
          addRow(t('rowBasicCapTaxable'), basVal, basVal * 0.2, 'statusIncluded', 'fatwa', 'inflation_gain');
        }
      }
    }

    // Crypto & Forex (Sistani Tawaqquf vs Khamenei Law-Based vs Makarem Prohibited)
    if (F.cryptoMode !== 'prohibited') {
      const cryp = num(f.cryptoVal);
      const exclStatus = F.tawaqqufSupported ? 'statusTawaqquf' : 'statusLawReview';
      const exclBadge = F.tawaqqufSupported ? 'tawaqquf' : 'ihtiyat';
      if (cryp > 0) {
        if (f.cryptoInUsd) {
          if (ih.crypto === 'alam_permit') {
            cryptoUsdTaxable = cryp;
            addRow(t('rowCrypto') + ' (USD)', cryp, cryp * 0.2, 'statusIncluded', 'fatwa', 'crypto_forex', 'USD');
          } else {
            extraTawaqqufUsd += cryp;
            addRow(t('rowCrypto') + ' (USD)', cryp, 0, exclStatus, exclBadge, 'crypto_forex', 'USD');
          }
        } else {
          if (ih.crypto === 'alam_permit') { regularAdd += cryp; addGroup('grp_other', cryp, cryp * 0.2); addRow(t('rowCrypto'), cryp, cryp * 0.2, 'statusIncluded', 'fatwa', 'crypto_forex'); }
          else { extraTawaqquf += cryp; addRow(t('rowCrypto'), cryp, 0, exclStatus, exclBadge, 'crypto_forex'); }
        }
      }
    }

    // Step 4: Jabr
    const jLoss = num(f.jabrLoss);
    if (jLoss > 0) { regularDeduct += jLoss; step4DeductTotal += jLoss; addRow(t('rowJabrLoss'), -jLoss, -jLoss * 0.2, 'statusDeduct', 'exempt', 'jabr'); }
    if (F.jabrSpent) {
      const jSpent = num(f.jabrSpent);
      if (jSpent > 0) { regularDeduct += jSpent; step4DeductTotal += jSpent; addRow(t('rowJabrSpent'), -jSpent, -jSpent * 0.2, 'statusDeduct', 'exempt', 'jabr'); }
    }
    if (F.jabrCrossMode === 'ihtiyat') {
      const jCross = num(f.jabrCross);
      if (jCross > 0) {
        if (ih.jabrCross === 'alam') { regularDeduct += jCross; step4DeductTotal += jCross; addRow(t('rowJabrCross'), -jCross, -jCross * 0.2, 'statusAlamExempt', 'exempt', 'jabr'); }
        else addRow(t('rowJabrCross'), 0, 0, 'statusIhtiyatAct', 'ihtiyat', 'jabr');
      }
    }

    // Step 4: Debts
    (f.debts || []).forEach((d, idx) => {
      const label = (d.name && d.name.trim()) ? d.name.trim() : ('#' + (idx + 1));
      if (d.type === 'nonCont') {
        const amt = num(d.amount);
        if (amt > 0) { regularDeduct += amt; step4DeductTotal += amt; addRow(t('rowDebtDeduct') + label, -amt, -amt * 0.2, 'statusDeduct', 'exempt', 'debts_kasr'); }
      } else if (d.type === 'cont') {
        const amt = num(d.amount);
        if (amt > 0) { contDebtTotal += amt; regularDeduct += amt; step4DeductTotal += amt; addRow(t('rowDebtDeduct') + label, -amt, -amt * 0.2, 'statusDeduct', 'exempt', 'debts_kasr'); }
      } else if (d.type === 'goldFx') {
        const val = num(d.goldQty) * num(d.goldRate);
        if (val > 0) { regularDeduct += val; step4DeductTotal += val; addRow(t('rowDebtDeduct') + label, -val, -val * 0.2, 'statusDeduct', 'exempt', 'debts_kasr'); }
      } else if (d.type === 'nonMaunah' && F.nonMaunahInstallment) {
        const tot = num(d.totalOrig), paid = num(d.paidThisYear), curr = num(d.assetCurr);
        if (tot > 0 && paid > 0 && curr > 0) {
          const ratio = Math.min(1, paid / tot);
          const tp = curr * ratio;
          regularAdd += tp;
          step4NonMaunahAdd += tp;
          addGroup('grp_other', tp, tp * 0.2);
          addRow(t('rowDebtNonMaunah') + label + ' (' + Math.round(ratio * 100) + '%)', tp, tp * 0.2, 'statusIncluded', 'fatwa', 'debts_kasr');
        }
      }
    });

    // Step 4: Receivables, Rahn & Family Pool
    const recC = num(f.recCollectible);
    if (recC > 0) { regularAdd += recC; addGroup('grp_receivables', recC, recC * 0.2); addRow(t('rowRecColl'), recC, recC * 0.2, 'statusIncluded', 'fatwa', 'receivables_rahn'); }
    const recD = num(f.recDelayed);
    if (recD > 0) {
      if (F.recDelayedCashChoice && f.recDelayedMode === 'cash') {
        const cv = num(f.recDelayedCashVal) || recD;
        regularAdd += cv; addGroup('grp_receivables', cv, cv * 0.2); addRow(t('rowRecDelay'), cv, cv * 0.2, 'statusIncluded', 'fatwa', 'receivables_rahn');
      } else addRow(t('rowRecDelay'), recD, 0, 'statusExempt', 'exempt', 'receivables_rahn');
    }
    if (F.rahnMode === 'exempt_essential') {
      const rEx = num(f.rahnEssentialExempt);
      if (rEx > 0) addRow(t('rowRahnExempt'), rEx, 0, 'statusExempt', 'exempt', 'receivables_rahn');
    }
    const rahn = num(f.rahnAmount);
    if (rahn > 0) { regularAdd += rahn; addGroup('grp_rahn', rahn, rahn * 0.2); addRow(t('rowRahn'), rahn, rahn * 0.2, 'statusIncluded', 'fatwa', 'receivables_rahn'); }
    if (F.famPastImmediate) {
      const famP = num(f.famPast);
      if (famP > 0) { immediateKhums += famP * 0.2; addGroup('grp_receivables', famP, famP * 0.2); addRow(t('rowFamPast'), famP, famP * 0.2, 'statusIncluded', 'fatwa', 'receivables_rahn'); }
    }
    const famC = num(f.famCurr);
    if (famC > 0) { regularAdd += famC; addGroup('grp_receivables', famC, famC * 0.2); addRow(t('rowFamCurr'), famC, famC * 0.2, 'statusIncluded', 'fatwa', 'receivables_rahn'); }

    // Step 5: Suspicious Assets (Sistani 740-744 Formula vs Khamenei/Makarem Simple Musalahah List)
    if (f.enableSuspicious) {
      (f.suspicious || []).forEach((s, idx) => {
        const label = (s.name && s.name.trim()) ? s.name.trim() : ('#' + (idx + 1));
        const buy = num(s.buyPrice), curr = num(s.currPrice);
        if (curr <= 0 && buy <= 0) return;
        if (F.suspiciousMode === 'sistani_formula') {
          let base = 0;
          if (s.type === '740') {
            const pSal = Math.min(100, num(s.probSalgasht)) / 100, pBayn = 1 - pSal;
            const pPers = Math.min(100, num(s.probPersonal)) / 100, pKulli = 1 - pPers;
            base = (curr * pPers * pSal) + (curr * pPers * pBayn) + (buy * pKulli * pSal) + (curr * pKulli * pBayn);
          } else if (s.type === '742') {
            const pSal = Math.min(100, num(s.probSalgasht)) / 100;
            const pPers = Math.min(100, num(s.probPersonal)) / 100, pKulli = 1 - pPers;
            base = (curr * pPers * pSal) + (buy * pKulli * pSal);
          } else {
            base = curr * (Math.min(100, num(s.probTaxable)) / 100);
          }
          const mKhums = base * 0.2;
          if (mKhums > 0) { extraMusalahah += mKhums; addRow(t('statusMusalahah') + ': ' + label, base, mKhums, 'statusMusalahah', 'ihtiyat', 'suspicious'); }
        } else {
          const refVal = curr > 0 ? curr : buy;
          const noteSuffix = (s.note && s.note.trim()) ? (' — ' + s.note.trim()) : '';
          extraMusalahah += refVal;
          addRow(t('statusMusalahahOffice') + ': ' + label + noteSuffix, refVal, 0, 'statusMusalahahOffice', 'ihtiyat', 'suspicious');
        }
      });
    }

    // Step 5: Other 7 Categories (Marja-aware Nisabs!)
    if (f.enableSeven) {
      const hh = num(f.halalHaram);
      if (hh > 0) {
        immediateKhums += hh * 0.2;
        addGroup('grp_seven', hh, hh * 0.2);
        addRow(t('rowHalalHaram'), hh, hh * 0.2, 'statusIncluded', 'fatwa', 'seven_cats');
        if (F.halalHaramDoubleCheck && f.halalHaramAlsoIncome) {
          const rem = hh * 0.8;
          if (ih.halalHaramDouble === 'alam') addRow(t('rowHalalHaram') + ' (80%)', rem, 0, 'statusAlamExempt', 'exempt', 'seven_cats');
          else { regularAdd += rem; addGroup('grp_seven', rem, rem * 0.2, false); addRow(t('rowHalalHaram') + ' (80%)', rem, rem * 0.2, 'statusIhtiyatAct', 'ihtiyat', 'seven_cats'); }
        }
      }
      const gPrice = num(f.goldMithqalPrice), sPrice = num(f.silverMithqalPrice);
      const mineNisab = (F.mineNisabMithqal > 0 && gPrice > 0) ? (F.mineNisabMithqal * gPrice) : 0;
      const diveNisab = gPrice > 0 ? (F.diveNisabMithqal * gPrice) : 0;
      const treasNisab = (gPrice > 0 && sPrice > 0) ? Math.min(15 * gPrice, 105 * sPrice) : (gPrice > 0 ? 15 * gPrice : (sPrice > 0 ? 105 * sPrice : 0));

      const mine = num(f.mineVal);
      if (mine > 0) {
        addGroup('grp_seven', mine, mine * 0.2);
        if (F.mineNisabMithqal === 0) {
          const mkRefNisab = gPrice > 0 ? (15 * gPrice) : 0;
          if (ih.mkMineNoNisab === 'alam') {
            if (mkRefNisab > 0 && mine >= mkRefNisab) {
              immediateKhums += mine * 0.2;
              addRow(t('rowMine'), mine, mine * 0.2, 'statusIncluded', 'fatwa', 'seven_cats');
            } else {
              regularAdd += mine;
              addRow(t('rowMine') + ' — ' + t('belowNisab'), mine, mine * 0.2, 'statusAlamExempt', 'exempt', 'seven_cats');
            }
          } else {
            immediateKhums += mine * 0.2;
            addRow(t('rowMine'), mine, mine * 0.2, 'statusIhtiyatAct', 'ihtiyat', 'seven_cats');
          }
        } else if (mineNisab > 0 && mine >= mineNisab) {
          immediateKhums += mine * 0.2;
          addRow(t('rowMine'), mine, mine * 0.2, 'statusIncluded', 'fatwa', 'seven_cats');
        } else {
          regularAdd += mine;
          addRow(t('rowMine') + ' — ' + t('belowNisab'), mine, mine * 0.2, 'statusIncluded', 'fatwa', 'seven_cats');
        }
      }
      const gyp = F.mineGypsumPrecaution ? num(f.mineGypsum) : 0;
      if (gyp > 0) {
        addGroup('grp_seven', gyp, gyp * 0.2);
        if (ih.mineGypsum === 'alam') { regularAdd += gyp; addRow(t('rowGypsum'), gyp, gyp * 0.2, 'statusAlamAnnualIncome', 'fatwa', 'seven_cats'); }
        else if (F.mineNisabMithqal === 0 || (mineNisab > 0 && gyp >= mineNisab)) { immediateKhums += gyp * 0.2; addRow(t('rowGypsum'), gyp, gyp * 0.2, 'statusIhtiyatAct', 'ihtiyat', 'seven_cats'); }
        else { regularAdd += gyp; addRow(t('rowGypsum') + ' — ' + t('belowNisab'), gyp, gyp * 0.2, 'statusIhtiyatAct', 'ihtiyat', 'seven_cats'); }
      }
      const treas = num(f.treasureVal);
      if (treas > 0) {
        addGroup('grp_seven', treas, treas * 0.2);
        if (treasNisab > 0 && treas >= treasNisab) { immediateKhums += treas * 0.2; addRow(t('rowTreasure'), treas, treas * 0.2, 'statusIncluded', 'fatwa', 'seven_cats'); }
        else { regularAdd += treas; addRow(t('rowTreasure') + ' — ' + t('belowNisab'), treas, treas * 0.2, 'statusIncluded', 'fatwa', 'seven_cats'); }
      }
      const dive = num(f.divingVal);
      if (dive > 0) {
        addGroup('grp_seven', dive, dive * 0.2);
        if (diveNisab > 0 && dive >= diveNisab) { immediateKhums += dive * 0.2; addRow(t('rowDiving'), dive, dive * 0.2, 'statusIncluded', 'fatwa', 'seven_cats'); }
        else { regularAdd += dive; addRow(t('rowDiving') + ' — ' + t('belowNisab'), dive, dive * 0.2, 'statusIncluded', 'fatwa', 'seven_cats'); }
      }
      const dTool = F.divingToolPrecaution ? num(f.divingTool) : 0;
      if (dTool > 0) {
        addGroup('grp_seven', dTool, dTool * 0.2);
        if (ih.divingTool === 'alam') { regularAdd += dTool; addRow(t('rowDivingTool'), dTool, dTool * 0.2, 'statusAlamAnnualIncome', 'fatwa', 'seven_cats'); }
        else if (diveNisab > 0 && dTool >= diveNisab) { immediateKhums += dTool * 0.2; addRow(t('rowDivingTool'), dTool, dTool * 0.2, 'statusIhtiyatAct', 'ihtiyat', 'seven_cats'); }
        else { regularAdd += dTool; addRow(t('rowDivingTool') + ' — ' + t('belowNisab'), dTool, dTool * 0.2, 'statusIhtiyatAct', 'ihtiyat', 'seven_cats'); }
      }
    }

    const netRegular = Math.max(0, regularAdd - regularDeduct);
    const shortfall = Math.max(0, regularDeduct - regularAdd);
    const contDebtCarry = Math.min(contDebtTotal, shortfall);
    const khums20 = (netRegular * 0.2) + immediateKhums;
    const quarter25 = F.quarter25 ? ((netRegular * 0.25) + immediateKhums) : 0;
    const totalTaxableDisplay = netRegular + (immediateKhums * 5);

    const cryptoUsdKhums20 = cryptoUsdTaxable * 0.2;
    const cryptoUsdQuarter25 = F.quarter25 ? (cryptoUsdTaxable * 0.25) : 0;

    const groupedCategories = GROUP_ORDER
      .filter(k => groupsMap[k] && groupsMap[k].base > 0)
      .map(k => Object.assign({}, groupsMap[k], { color: GROUP_COLORS[k] || '#0c5947' }));

    return {
      exemptAll: false,
      totalAdd: regularAdd + (immediateKhums * 5),
      totalDeduct: regularDeduct,
      regularAdd,
      regularDeduct,
      immediateKhums,
      netTaxable: totalTaxableDisplay,
      khums20,
      quarter25,
      imam: khums20 / 2,
      sadat: khums20 / 2,
      cryptoUsdTaxable,
      cryptoUsdKhums20,
      cryptoUsdQuarter25,
      cryptoUsdImam: cryptoUsdKhums20 / 2,
      cryptoUsdSadat: cryptoUsdKhums20 / 2,
      extraSadaqah,
      extraMusalahah,
      extraTawaqquf,
      extraTawaqqufUsd,
      step4DeductTotal,
      step4NonMaunahAdd,
      contDebtCarry,
      rows,
      groupedCategories
    };
  }

  // ==================== DUAL DONUT CHARTS (PURE INLINE SVG) ====================
  function buildDonutSvgHtml(segments, opts) {
    const fmtM = (opts && opts.fmtFn) ? opts.fmtFn : fmtMoney;
    const valid = segments.filter(s => s.val > 0);
    if (!valid.length) return '';
    opts = opts || {};
    const total = valid.reduce((a, b) => a + b.val, 0);
    const r = 56, circ = 2 * Math.PI * r;
    let offset = 0;
    const circles = valid.map(seg => {
      const dash = (seg.val / total) * circ;
      const c = `<circle cx="76" cy="76" r="${r}" fill="none" stroke="${seg.color}" stroke-width="20" stroke-dasharray="${dash.toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 76 76)"/>`;
      offset += dash;
      return c;
    }).join('');
    const centerSvg = opts.centerTop
      ? `<text x="76" y="72" text-anchor="middle" fill="${opts.centerColor || 'var(--primary)'}" font-size="11.5" font-weight="800">${escHtml(opts.centerTop)}</text>
         <text x="76" y="88" text-anchor="middle" fill="var(--text-muted)" font-size="9.5" font-weight="700">${escHtml(opts.centerSub || '')}</text>`
      : '';
    const headerRow = opts.headerLabel
      ? `<div class="legend-row chart-gross-row"><span>${escHtml(opts.headerLabel)}</span><strong class="num-val">${fmtM(opts.headerVal)}</strong></div>`
      : '';
    const legend = valid.map(seg => {
      const pct = seg.fixedPct !== undefined ? seg.fixedPct : (Math.round((seg.val / total) * 1000) / 10);
      return `
      <div class="legend-row">
        <span class="legend-left"><span class="legend-dot" style="background:${seg.color};"></span>${escHtml(seg.label)}</span>
        <strong class="num-val">${fmtM(seg.val)} (${pct}%)</strong>
      </div>`;
    }).join('');
    const footerRow = opts.footerHtml || '';
    return `<svg width="152" height="152" viewBox="0 0 152 152" aria-label="Chart">${circles}${centerSvg}</svg><div class="chart-legend">${headerRow}${legend}${footerRow}</div>`;
  }

  function renderDonutCharts(res, prof) {
    prof = prof || getProfile();
    const fmtM = v => fmtMoney(v, prof.currency, prof.useToman, prof.customCurrencyName);
    const cLbl = currLabel(prof.currency, prof.useToman, prof.customCurrencyName);
    const grid = document.getElementById('reportChartsGrid');
    const assetsCard = document.getElementById('reportAssetsChartCard');
    const assetsWrap = document.getElementById('reportAssetsDonutChart');
    const khumsCard = document.getElementById('reportChartCard');
    const khumsWrap = document.getElementById('reportDonutChart');

    if (res.exemptAll || (res.totalAdd <= 0 && res.totalDeduct <= 0 && !res.groupedCategories.length)) {
      grid.classList.add('hidden');
      assetsCard.classList.add('hidden');
      khumsCard.classList.add('hidden');
      return;
    }

    // Chart 1: Composition of Khumsable Assets by Category
    const assetSegs = (res.groupedCategories || []).map(g => ({
      label: t(g.key),
      val: g.base,
      color: g.color
    }));
    const hasAssetsChart = assetSegs.length > 0;
    assetsCard.classList.toggle('hidden', !hasAssetsChart);
    if (hasAssetsChart) {
      const assetTotal = assetSegs.reduce((s, x) => s + x.val, 0);
      assetsWrap.innerHTML = buildDonutSvgHtml(assetSegs, {
        centerTop: fmtNum(assetTotal, 0),
        centerSub: cLbl,
        fmtFn: fmtM
      });
    }

    // Chart 2: Crystal-Clear Khums Summary (100% = Net Khumsable Surplus -> 80% Owner + 10% Imam + 10% Sadat = 20% Khums!)
    const hasKhumsChart = res.totalAdd > 0 || res.totalDeduct > 0;
    khumsCard.classList.toggle('hidden', !hasKhumsChart);
    if (hasKhumsChart) {
      if (res.netTaxable <= 0 && res.totalDeduct > 0) {
        khumsWrap.innerHTML = `
          <div class="chart-shortfall-box">
            <strong style="display:block;margin-bottom:6px;font-size:0.9rem;">${escHtml(t('chartShortfallTitle'))}</strong>
            <div style="margin-bottom:6px;">
              <span>${escHtml(t('csvColGross'))}: <strong>${fmtM(res.totalAdd)}</strong></span> |
              <span>${escHtml(t('csvColDeduct'))}: <strong>${fmtM(res.totalDeduct)}</strong></span>
            </div>
            <p>${escHtml(t('chartShortfallDesc'))} <strong>${fmtM(res.contDebtCarry)}</strong></p>
          </div>`;
      } else {
        const ownerKeep = Math.max(0, res.netTaxable - res.khums20);
        const khumsSegs = [
          { label: t('chartOwnerKeep'), val: ownerKeep, color: '#2ea886', fixedPct: 80 },
          { label: t('chartImam'), val: res.imam, color: '#0c5947', fixedPct: 10 },
          { label: t('chartSadat'), val: res.sadat, color: '#be932c', fixedPct: 10 }
        ];
        const balanceStrip = res.totalDeduct > 0
          ? `<div class="chart-balance-strip">
              <div>${escHtml(t('chartDeductNote'))}</div>
              <div class="bal-eq num-val">
                <span>${fmtM(res.totalAdd)}</span>
                <span>−</span>
                <span>${fmtM(res.totalDeduct)}</span>
                <span>=</span>
                <span style="color:var(--primary);">${fmtM(res.netTaxable)}</span>
              </div>
             </div>`
          : '';
        const khumsTotalRow = `
          <div class="legend-row chart-khums-total-row">
            <span>${escHtml(t('chartKhumsTotalRow'))}</span>
            <strong class="num-val">${fmtM(res.khums20)} (20%)</strong>
          </div>`;
        khumsWrap.innerHTML = balanceStrip + buildDonutSvgHtml(khumsSegs, {
          headerLabel: t('chartNetBaseHeader'),
          headerVal: res.netTaxable,
          centerTop: t('chartKhumsCenterLabel'),
          centerSub: fmtNum(res.khums20, 0),
          centerColor: 'var(--gold)',
          fmtFn: fmtM,
          footerHtml: khumsTotalRow
        });
      }
    }

    grid.classList.toggle('hidden', !(hasAssetsChart || hasKhumsChart));
  }

  // ==================== ISSUES BANK (SEARCHABLE TAB 3) ====================
  function resetBankFiltersToDefault() {
    const catEl = document.getElementById('bankCatFilter');
    const typeEl = document.getElementById('bankTypeFilter');
    if (catEl) catEl.value = 'all';
    if (typeEl) typeEl.value = 'all';
  }

  function renderBank() {
    const bank = getActiveKhumsBank();
    const lang = state.lang;
    const qRaw = normalizeDigits(document.getElementById('bankSearchInput').value || '').trim().toLowerCase();
    const catF = document.getElementById('bankCatFilter').value;
    const typeF = document.getElementById('bankTypeFilter').value;

    const filtered = bank.filter(item => {
      if (catF !== 'all' && item.cat !== catF) return false;
      if (typeF !== 'all' && item.type !== typeF) return false;
      if (!qRaw) return true;
      const hay = normalizeDigits([
        (item.nums || []).join(' '),
        item.num[lang] || '',
        item.num.fa || '',
        item.text[lang] || '',
        item.text.fa || '',
        tMarja(item.cat, getMarjaId())
      ].join(' ')).toLowerCase();
      return hay.includes(qRaw);
    });

    document.getElementById('bankCount').textContent = filtered.length.toLocaleString('en-US');
    const listEl = document.getElementById('bankList');
    if (!filtered.length) {
      listEl.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:26px 10px;">${escHtml(t('bankNoResult'))}</p>`;
      return;
    }

    const badgeMap = { fatwa: ['badge-fatwa', 'badgeFatwa'], ihtiyat: ['badge-ihtiyat', 'badgeIhtiyat'], mixed: ['badge-mixed', 'badgeMixed'], tawaqquf: ['badge-tawaqquf', 'badgeTawaqquf'] };
    listEl.innerHTML = filtered.map(item => {
      const [bCls, bKey] = badgeMap[item.type] || badgeMap.fatwa;
      const origBlock = '';
      return `
        <article class="bank-card">
          <div class="bank-card-head">
            <span class="bank-card-title">${escHtml(item.num[lang] || item.num.fa)}</span>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              <span class="badge ${bCls}">${escHtml(t(bKey))}</span>
              <span class="badge badge-exempt">${escHtml(tMarja(item.cat, getMarjaId()))}</span>
            </div>
          </div>
          <div class="bank-card-text">${escHtml(item.text[lang] || item.text.fa)}</div>
          ${origBlock}
        </article>
      `;
    }).join('');
  }


  let activeHadithCat = 'all';
  let activeFaqCat = 'all';

  function getLocField(obj, lang) {
    if (!obj) return '';
    return obj[lang] || obj.en || obj.fa || '';
  }

  function renderHadiths() {
    const data = window.KHUMS_HADITHS;
    const listEl = document.getElementById('hadithList');
    const pillsEl = document.getElementById('hadithCatPills');
    const srcBody = document.getElementById('hadithSourcesBody');
    if (!data || !listEl || !pillsEl) return;
    const lang = state.lang;

    const pills = [{ id: 'all', lbl: t('hadithCatAll') }].concat(
      (data.categories || []).map(c => ({ id: c.id, lbl: getLocField(c, lang) }))
    );
    pillsEl.innerHTML = pills.map(p =>
      `<button type="button" class="cat-chip ${activeHadithCat === p.id ? 'active' : ''}" data-hadith-cat="${escHtml(p.id)}">${escHtml(p.lbl)}</button>`
    ).join('');

    const qInput = document.getElementById('hadithSearchInput');
    const qRaw = normalizeDigits((qInput && qInput.value) || '').trim().toLowerCase();

    const filtered = (data.items || []).filter(item => {
      if (activeHadithCat !== 'all' && item.cat !== activeHadithCat) return false;
      if (!qRaw) return true;
      const hay = normalizeDigits([
        String(item.num),
        getLocField(item.title, lang),
        getLocField(item.speaker, lang),
        item.arabic || '',
        getLocField(item.tr, lang),
        getLocField(item.ref, lang)
      ].join(' ')).toLowerCase();
      return hay.includes(qRaw);
    });

    const cntEl = document.getElementById('hadithCount');
    if (cntEl) cntEl.textContent = filtered.length.toLocaleString('en-US');

    if (!filtered.length) {
      listEl.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:26px 10px;">${escHtml(t('hadithNoResult'))}</p>`;
    } else {
      listEl.innerHTML = filtered.map(item => {
        const showArabic = (lang === 'fa' || lang === 'ar');
        const showTr = (lang !== 'ar');
        const arBlock = showArabic ? `<div class="hadith-arabic-box" dir="rtl" lang="ar">${escHtml(item.arabic)}</div>` : '';
        const trText = getLocField(item.tr, lang);
        const trBlock = (showTr && trText) ? `<div class="hadith-tr-box">${escHtml(trText)}</div>` : '';
        return `
          <article class="hadith-card">
            <div class="hadith-card-top">
              <div class="hadith-title-wrap">
                <span class="hadith-num-badge">${item.num}</span>
                <h3 class="hadith-title">${escHtml(getLocField(item.title, lang))}</h3>
              </div>
              <span class="hadith-speaker-pill">${escHtml(getLocField(item.speaker, lang))}</span>
            </div>
            ${arBlock}
            ${trBlock}
            <div class="hadith-foot">
              <span class="hadith-ref-text">${escHtml(getLocField(item.ref, lang))}</span>
              <button type="button" class="btn btn-sm" data-copy-hadith="${escHtml(item.id)}">${escHtml(t('hadithCopyBtn'))}</button>
            </div>
          </article>`;
      }).join('');
    }

    if (srcBody) {
      srcBody.innerHTML = (data.sources || []).map(s => `
        <tr>
          <td><strong>${escHtml(getLocField(s.author, lang))}</strong></td>
          <td>${escHtml(getLocField(s.book, lang))}</td>
          <td>${escHtml(getLocField(s.pub, lang))}</td>
        </tr>`).join('');
    }
  }

  function copyHadithById(hid) {
    const data = window.KHUMS_HADITHS;
    if (!data) return;
    const item = (data.items || []).find(x => x.id === hid);
    if (!item) return;
    const lang = state.lang;
    const lines = [getLocField(item.title, lang) + ' (' + getLocField(item.speaker, lang) + ')'];
    if (lang === 'fa' || lang === 'ar') lines.push(item.arabic);
    if (lang !== 'ar') lines.push(getLocField(item.tr, lang));
    lines.push(getLocField(item.ref, lang));
    lines.push('https://khumsapp.ir');
    const txt = lines.join('\n\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => showToast(t('toastHadithCopied'))).catch(() => showToast(t('toastHadithCopied')));
    } else {
      const ta = document.createElement('textarea');
      ta.value = txt; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      showToast(t('toastHadithCopied'));
    }
  }

  function renderFaq() {
    const data = window.KHUMS_FAQ;
    const listEl = document.getElementById('faqList');
    const pillsEl = document.getElementById('faqCatPills');
    if (!data || !listEl || !pillsEl) return;
    const lang = state.lang;

    const pills = [{ id: 'all', lbl: t('faqCatAll') }].concat(
      (data.categories || []).map(c => ({ id: c.id, lbl: getLocField(c, lang) }))
    );
    pillsEl.innerHTML = pills.map(p =>
      `<button type="button" class="cat-chip ${activeFaqCat === p.id ? 'active' : ''}" data-faq-cat="${escHtml(p.id)}">${escHtml(p.lbl)}</button>`
    ).join('');

    const filtered = (data.items || []).filter(item => {
      if (activeFaqCat !== 'all' && item.cat !== activeFaqCat) return false;
      return true;
    });

    if (!filtered.length) {
      listEl.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:26px 10px;">${escHtml(t('faqNoResult'))}</p>`;
      return;
    }

    listEl.innerHTML = filtered.map((item, idx) => `
      <details class="faq-item" ${idx === 0 ? 'open' : ''}>
        <summary>${escHtml(getLocField(item.q, lang))}</summary>
        <div class="faq-answer">${escHtml(getLocField(item.a, lang))}</div>
      </details>`).join('');
  }

  // ==================== UI SYNC & RENDERING ====================
  function updateEditModeUI() {
    const bar = document.getElementById('editModeBar');
    const saveBtn = document.getElementById('btnSaveToLedger');
    if (editingLedgerId) {
      const found = findRecordAcrossProfiles(editingLedgerId, editingLedgerSourceProfileId);
      const rec = found ? found.record : null;
      const srcName = found ? getProfileDisplayName(found.profile) : '';
      const yrText = (rec && rec.yearName) ? rec.yearName : (getProfile().form.yearName || '');
      document.getElementById('editModeYearLabel').textContent = srcName ? (yrText + ' — ' + srcName) : yrText;
      bar.classList.remove('hidden');
      saveBtn.textContent = t('btnUpdateLedger');
    } else {
      bar.classList.add('hidden');
      saveBtn.textContent = t('btnSaveToLedger');
    }
  }

  function applyMarjaUI() {
    const p = getProfile();
    const m = getMarjaId(p);
    const cfg = getMarjaCfg(p);
    const F = cfg.features;
    const f = p.form;

    document.querySelectorAll('#marjaPills .marja-pill').forEach(btn => {
      const bm = btn.getAttribute('data-marja');
      btn.textContent = getMarjaName(bm, false);
      btn.classList.toggle('active', bm === m);
    });

    const p1b = document.getElementById('marjaPhase1Banner'); if (p1b) p1b.classList.add('hidden');

    document.getElementById('appSubtitleEl').textContent = t('appSubtitle');
    document.getElementById('footerDisclaimerEl').textContent = t('disclaimerTop');
    document.getElementById('bankSubtitleEl').textContent = tMarja('bankSubtitle', m);

    // ALL Marja-scoped labels, options, and hints (100% Zero-Leakage)
    document.querySelectorAll('[data-i18n-marja]').forEach(el => {
      el.textContent = tMarja(el.getAttribute('data-i18n-marja'), m);
    });

    document.getElementById('ihtiyatInfoTitleEl').textContent = tMarja('ihtiyatInfoTitle', m);
    document.getElementById('ihtiyatInfoTextEl').textContent = tMarja('ihtiyatInfoText', m);
    document.getElementById('btnResetAllIhtiyat').textContent = tMarja('btnResetIhtiyat', m);
    document.querySelectorAll('select[data-ihtiyat]').forEach(sel => {
      const k = sel.getAttribute('data-ihtiyat');
      if (k === 'crypto') return;
      if (sel.options[0]) sel.options[0].textContent = (k === 'jabrCross') ? tMarja('ihtiyatJabrOpt1', m) : tMarja('ihtiyatOpt1', m);
      if (sel.options[1]) {
        if (k === 'mkMineNoNisab') sel.options[1].textContent = t('mkMineOpt2');
        else if (k === 'mineGypsum') sel.options[1].textContent = tMarja('ihtiyatMineOpt2', m);
        else if (k === 'divingTool') sel.options[1].textContent = tMarja('ihtiyatDiveOpt2', m);
        else sel.options[1].textContent = (k === 'jabrCross') ? tMarja('ihtiyatJabrOpt2', m) : tMarja('ihtiyatOpt2', m);
      }
    });

    const tabGoldBtn = document.getElementById('tabBtnGold');
    tabGoldBtn.classList.toggle('hidden', !F.goldTab);
    document.getElementById('mainTabsNav').classList.toggle('tabs-4', !F.goldTab);
    if (!F.goldTab && state.activeTab === 'gold') {
      switchTab('calc', false);
    }

    const optTaw = document.getElementById('optBankTypeTawaqquf');
    if (optTaw) {
      optTaw.hidden = !F.tawaqqufSupported;
      optTaw.disabled = !F.tawaqqufSupported;
      const tf = document.getElementById('bankTypeFilter');
      if (!F.tawaqqufSupported && tf && tf.value === 'tawaqquf') tf.value = 'all';
    }

    const miladiOpt = document.getElementById('optCalMiladi');
    miladiOpt.hidden = !F.miladiCalendar;
    miladiOpt.disabled = !F.miladiCalendar;
    if (!F.miladiCalendar && f.calType === 'miladi') {
      f.calType = 'shamsi';
      document.getElementById('calType').value = 'shamsi';
    }
    const ownerHint = document.getElementById('ownerMarjaHint');
    if (m === 'khamenei' && f.ownerType === 'minor') {
      ownerHint.textContent = t('ownerMinorHint_khamenei');
      ownerHint.classList.remove('hidden');
    } else if (m === 'khamenei' && (f.ownerType === 'majnun' || f.ownerType === 'safih')) {
      ownerHint.textContent = t('ownerIncapableHint_khamenei');
      ownerHint.classList.remove('hidden');
    } else if (m === 'makarem' && f.ownerType === 'minor') {
      ownerHint.textContent = t('ownerMinorHint_makarem');
      ownerHint.classList.remove('hidden');
    } else if (m === 'makarem' && f.ownerType === 'majnun') {
      ownerHint.textContent = t('ownerMajnunHint_makarem');
      ownerHint.classList.remove('hidden');
    } else if (m === 'makarem' && f.ownerType === 'safih') {
      ownerHint.textContent = t('ownerSafihHint_makarem');
      ownerHint.classList.remove('hidden');
    } else if (m === 'sistani' && f.ownerType !== 'self' && !((f.ownerType === 'minor' || f.ownerType === 'safih') && f.minorExemptTaqleed === 'yes')) {
      ownerHint.textContent = t('ownerIncapableHint_sistani');
      ownerHint.classList.remove('hidden');
    } else {
      ownerHint.classList.add('hidden');
    }
    const mkMinWrap = document.getElementById('mkMinorIhtiyatWrap');
    if (mkMinWrap) mkMinWrap.classList.toggle('hidden', !(m === 'makarem' && f.ownerType === 'minor'));
    const mkMineWrap = document.getElementById('mkMineIhtiyatWrap');
    if (mkMineWrap) mkMineWrap.classList.toggle('hidden', m !== 'makarem');
    const empHint = document.getElementById('empMarjaHint');
    if (m === 'khamenei') { empHint.textContent = t('empHint_khamenei'); empHint.classList.remove('hidden'); }
    else if (m === 'makarem') { empHint.textContent = t('empHint_makarem'); empHint.classList.remove('hidden'); }
    else { empHint.textContent = t('empHint_sistani'); empHint.classList.remove('hidden'); }

    document.getElementById('exemptInfoNoteBox').textContent = tMarja('exemptInfoNote', m);
    document.getElementById('subsidySistaniWrap').classList.toggle('hidden', F.subsidyMode !== 'unwithdrawn_exempt');
    document.getElementById('hajjTaxableWrap').classList.toggle('hidden', F.hajjMode !== 'taxable');
    document.getElementById('khameneiStep2Wrap').classList.toggle('hidden', !F.khameneiExtraFields);
    document.getElementById('makaremStep2Wrap').classList.toggle('hidden', !F.makaremExtraFields);
    document.getElementById('mkSubsidyIhtiyatWrap').classList.toggle('hidden', !!f.mkSubsidyForgiven);
    document.getElementById('unexpectedInheritRow').classList.toggle('hidden', m === 'khamenei');
    document.getElementById('poorSadaqahWrap').classList.toggle('hidden', !F.sistaniStep2Precautions);
    document.getElementById('sistaniStep2Grid3').classList.toggle('hidden', !F.sistaniStep2Precautions);

    document.getElementById('makaremInflationNotice').classList.toggle('hidden', F.inflationMode !== 'none');
    const infCard = document.getElementById('inflationCardWrap');
    infCard.classList.toggle('hidden', F.inflationMode === 'none');
    if (F.inflationMode === 'fatwa_deduct') {
      document.getElementById('inflationCardTitle').textContent = tMarja('inflationModeTitle', m);
      document.getElementById('inflationFatwaNotice').classList.remove('hidden');
      document.getElementById('inflationIhtiyatWrap').classList.add('hidden');
    } else if (F.inflationMode === 'ihtiyat') {
      document.getElementById('inflationCardTitle').textContent = tMarja('inflationModeTitle', m);
      document.getElementById('inflationFatwaNotice').classList.add('hidden');
      document.getElementById('inflationIhtiyatWrap').classList.remove('hidden');
    }

    document.getElementById('bankProfitTempWrap').classList.toggle('hidden', !F.bankTempAndNoWakalah);
    document.getElementById('sistaniBankExtraRow').classList.toggle('hidden', !F.bankTempAndNoWakalah && !F.stockDelayedChoice);
    document.getElementById('bankNoWakalahWrap').classList.toggle('hidden', !F.bankTempAndNoWakalah);
    document.getElementById('stockDelayedWrap').classList.toggle('hidden', !F.stockDelayedChoice);
    document.getElementById('basicCapitalExemptWrap').classList.toggle('hidden', F.basicCapitalMode === 'none');

    const cInputs = document.getElementById('cryptoInputsWrap');
    if (F.cryptoMode === 'prohibited') {
      document.getElementById('cryptoCardTitle').textContent = t('cryptoTitle_makarem');
      document.getElementById('cryptoCardNotice').textContent = t('cryptoProhibitedNotice_makarem');
      cInputs.classList.add('hidden');
    } else if (F.cryptoMode === 'law_based') {
      document.getElementById('cryptoCardTitle').textContent = t('cryptoTitle_khamenei');
      document.getElementById('cryptoCardNotice').textContent = t('cryptoNotice_khamenei');
      document.getElementById('cryptoOpt1').textContent = t('cryptoOptKhExclude');
      document.getElementById('cryptoOpt2').textContent = t('cryptoOptKhLegal');
      cInputs.classList.remove('hidden');
    } else {
      document.getElementById('cryptoCardTitle').textContent = tMarja('cryptoForexTitle', m);
      document.getElementById('cryptoCardNotice').textContent = tMarja('cryptoForexNotice', m);
      document.getElementById('cryptoOpt1').textContent = t('tawaqqufOpt1');
      document.getElementById('cryptoOpt2').textContent = t('tawaqqufOpt2');
      cInputs.classList.remove('hidden');
    }

    document.getElementById('jabrSpentWrap').classList.toggle('hidden', !F.jabrSpent);
    document.getElementById('jabrCrossWrap').classList.toggle('hidden', F.jabrCrossMode !== 'ihtiyat');
    const jNotice = document.getElementById('jabrMarjaNotice');
    if (m === 'khamenei') { jNotice.textContent = t('jabrCrossForbidNote_khamenei'); jNotice.classList.remove('hidden'); }
    else if (m === 'makarem') { jNotice.textContent = t('jabrSpentForbidNote_makarem'); jNotice.classList.remove('hidden'); }
    else jNotice.classList.add('hidden');

    const dNotice = document.getElementById('debtMarjaNotice');
    if (m === 'khamenei') { dNotice.textContent = t('debtHint_khamenei'); dNotice.classList.remove('hidden'); }
    else if (m === 'makarem') { dNotice.textContent = t('debtHint_makarem'); dNotice.classList.remove('hidden'); }
    else dNotice.classList.add('hidden');

    document.getElementById('recDelayedModeWrap').classList.toggle('hidden', !F.recDelayedCashChoice);
    if (!F.recDelayedCashChoice) document.getElementById('recCashWrap').classList.add('hidden');

    const rahnEssWrap = document.getElementById('rahnEssentialWrap');
    rahnEssWrap.classList.toggle('hidden', F.rahnMode !== 'exempt_essential');
    if (m === 'khamenei') document.getElementById('rahnAmountLbl').textContent = t('rahnReleasedLabel_khamenei');
    else if (m === 'makarem') document.getElementById('rahnAmountLbl').textContent = t('rahnReleasedLabel_makarem');
    else document.getElementById('rahnAmountLbl').textContent = tMarja('rahnLabel', m);

    document.getElementById('famPastWrap').classList.toggle('hidden', !F.famPastImmediate);
    document.getElementById('famCurrLbl').textContent = tMarja('famCurrLabel', m);

    document.getElementById('halalHaramAlsoIncomeWrap').classList.toggle('hidden', !F.halalHaramDoubleCheck);
    if (!F.halalHaramDoubleCheck) document.getElementById('hhIhtiyatWrap').classList.add('hidden');
    document.getElementById('mineValLbl').textContent = tMarja('mineValLabel', m);
    document.getElementById('mineGypsumWrap').classList.toggle('hidden', !F.mineGypsumPrecaution);
    document.getElementById('divingToolWrap').classList.toggle('hidden', !F.divingToolPrecaution);

    document.getElementById('repQuarter25Box').classList.toggle('hidden', !F.quarter25);
    const optSaveQ = document.getElementById('optSaveQuarter25');
    const optManQ = document.getElementById('optManQuarter25');
    optSaveQ.hidden = !F.quarter25; optSaveQ.disabled = !F.quarter25;
    optManQ.hidden = !F.quarter25; optManQ.disabled = !F.quarter25;
    if (!F.quarter25 && f.payMethod === 'quarter25') {
      f.payMethod = 'cash20';
      document.getElementById('savePayMethod').value = 'cash20';
    }
    document.getElementById('repImamDesc').textContent = tMarja('summaryImamDesc', m);
    document.getElementById('repSadatDesc').textContent = tMarja('summarySadatDesc', m);
  }

  function updateLocalizedIcons(langCode) {
    const lc = ['fa', 'ar', 'ur', 'en', 'es', 'hi'].includes(langCode) ? langCode : 'fa';
    const vq = '?v=' + APP_ASSET_VERSION;
    const sc = document.getElementById('appShortcutIcon');
    if (sc) sc.href = 'icons/icon-192.png' + vq;
    const fav = document.getElementById('appFavicon');
    if (fav) fav.href = 'icons/icon-192.png' + vq;
    const apple = document.getElementById('appAppleIcon');
    if (apple) apple.href = 'icons/icon-512.png' + vq;
    const man = document.getElementById('appManifest');
    if (man) man.href = 'manifest-' + lc + '.json' + vq;
  }

  function sanitizeFilenamePart(str) {
    return String(str || '').replace(/[\\/:*?"<>|\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function buildExportBaseName(prof, isFullLedger) {
    const p = prof || getProfile();
    const f = (p && p.form) || {};
    const parts = [sanitizeFilenamePart(t('appShortTitle')) || 'Khums Calculator'];
    const personName = sanitizeFilenamePart(f.fullName || '');
    if (personName) parts.push(personName);
    if (isFullLedger) {
      const lLbl = sanitizeFilenamePart(t('ledgerShortLabel'));
      if (lLbl) parts.push(lLbl);
    } else {
      const yr = sanitizeFilenamePart(f.yearName || '');
      if (yr) parts.push(yr);
    }
    return parts.join('-');
  }

  function printWithTitle(tempTitle, afterRestoreCb) {
    const origTitle = document.title;
    document.title = tempTitle || origTitle;
    let restored = false;
    const restore = () => {
      if (restored) return;
      restored = true;
      document.title = origTitle;
      if (typeof afterRestoreCb === 'function') afterRestoreCb();
    };
    window.addEventListener('afterprint', restore, { once: true });
    window.print();
    setTimeout(restore, 1500);
  }

  function hasEnteredFinancialData(prof) {
    if (editingLedgerId) return true;
    const p = prof || getProfile();
    const f = (p && p.form) || {};
    if ((f.assets && f.assets.length > 0) || (f.debts && f.debts.length > 0) || (f.suspicious && f.suspicious.length > 0)) {
      return true;
    }
    const numericFields = [
      'prevBase', 'cashBank', 'subsidyUnwithdrawn', 'consumables', 'unusedItems', 'hajjDeposit',
      'khExemptGifts', 'khSanavat', 'khRaddMazalim', 'khHalfSubsidy',
      'mkSubsidy', 'mkJusticeShares', 'mkGiftsPrizes', 'mkRetirement', 'mkLifeInsProfit', 'mkHajjExempt',
      'unexpectedInherit', 'poorSadaqah', 'organSale', 'maunahSold', 'maunahUnused',
      'inflationRate', 'bankProfitDef', 'bankProfitTemp', 'bankNoWakalah', 'stockDelayedVal',
      'basicCapitalExempt', 'cryptoVal', 'jabrLoss', 'jabrSpent', 'jabrCross',
      'recCollectible', 'recDelayed', 'recDelayedCashVal', 'rahnAmount', 'rahnEssentialExempt',
      'famPast', 'famCurr', 'halalHaram', 'goldMithqalPrice', 'silverMithqalPrice',
      'mineVal', 'mineGypsum', 'treasureVal', 'divingVal', 'divingTool'
    ];
    const F = getMarjaCfg(p).features;
    for (let i = 0; i < numericFields.length; i++) {
      const k = numericFields[i];
      if (k === 'basicCapitalExempt' && F.basicCapitalMode === 'none') continue;
      if (num(f[k]) > 0) return true;
    }
    return false;
  }

  function openIntermediaryModal() {
    if (state.lang !== 'fa') return;
    const modal = document.getElementById('intermediaryModal');
    if (modal) modal.classList.add('open');
  }

  function closeIntermediaryModal() {
    const modal = document.getElementById('intermediaryModal');
    if (modal) modal.classList.remove('open');
  }

  function applyLangThemeMode() {
    const rtlLangs = ['fa', 'ar', 'ur'];
    document.documentElement.lang = state.lang;
    document.documentElement.dir = rtlLangs.includes(state.lang) ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('data-theme', state.theme);
    updateLocalizedIcons(state.lang);

    const isSimple = state.mode === 'simple';
    document.body.classList.toggle('mode-simple', isSimple);
    document.querySelectorAll('.mode-pill').forEach(b => b.classList.toggle('active', b.getAttribute('data-mode') === state.mode));
    document.getElementById('simpleModeBanner').classList.toggle('hidden', !isSimple);
    if (isSimple && state.activeStep === 5) switchStep(6, false);

    const icon = document.getElementById('themeIcon');
    icon.innerHTML = state.theme === 'dark'
      ? '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'
      : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';

    document.querySelectorAll('#langMenu button').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === state.lang);
    });

    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    document.querySelectorAll('[data-i18n-title]').forEach(el => { el.setAttribute('title', t(el.getAttribute('data-i18n-title'))); });

    // Translation notice ONLY in non-Persian languages; Support & Intermediary/Channels ONLY in Persian
    const isFa = state.lang === 'fa';
    const showTrans = !isFa;
    document.getElementById('translationBanner').classList.toggle('hidden', !showTrans);
    document.getElementById('bankTransBanner').classList.toggle('hidden', !showTrans);
    document.getElementById('footerTransNote').classList.toggle('hidden', !showTrans);

    const supCard = document.getElementById('supportCard');
    if (supCard) supCard.classList.toggle('hidden', !isFa);
    const chCard = document.getElementById('channelsCard');
    if (chCard) chCard.classList.toggle('hidden', !isFa);
    const s6IntWrap = document.getElementById('step6IntermediaryWrap');
    if (s6IntWrap) s6IntWrap.classList.toggle('hidden', !isFa);
    const s6SupWrap = document.getElementById('step6SupportWrap');
    if (s6SupWrap) s6SupWrap.classList.toggle('hidden', !isFa);
    document.querySelectorAll('a[data-notebook-url]').forEach(a => { a.href = NOTEBOOKLM_SHARIA_URL; });
    const ledTopInt = document.getElementById('btnLedgerTopIntermediary');
    if (ledTopInt) ledTopInt.classList.toggle('hidden', !isFa);
    if (!isFa) closeIntermediaryModal();
    document.querySelectorAll('a[data-channel]').forEach(a => {
      const ck = a.getAttribute('data-channel');
      if (MESSENGER_CHANNELS[ck]) a.href = MESSENGER_CHANNELS[ck];
    });

    // Currency dropdown (IRR only for Iran; Toman controlled via checkbox!)
    const p = getProfile();
    const curSel = document.getElementById('currencySelect');
    Array.from(curSel.options).forEach(opt => {
      const code = opt.value;
      if (code === 'CUSTOM') {
        opt.textContent = t('currencyCustomOption');
      } else {
        const lbl = (CURRENCIES[code] && CURRENCIES[code][state.lang]) || code;
        opt.textContent = lbl + ' (' + code + ')';
      }
    });
    curSel.value = p.currency;
    const custWrap = document.getElementById('customCurrencyWrap');
    const custInp = document.getElementById('customCurrencyName');
    if (custWrap) custWrap.classList.toggle('hidden', p.currency !== 'CUSTOM');
    if (custInp && document.activeElement !== custInp) custInp.value = p.customCurrencyName || '';
    document.getElementById('tomanBox').classList.toggle('hidden', p.currency !== 'IRR');
    document.getElementById('useTomanCheck').checked = !!p.useToman;

    renderProfiles();
    syncFormFromProfile();
    applyMarjaUI();
    renderAssets();
    renderDebts();
    renderSuspicious();
    renderGoldModule();
    renderBank();
    renderHadiths();
    renderFaq();
    renderLedger();
    renderFeedbackHistory();
    refreshCalculations();
    updateEditModeUI();
    updateAllNumWords();
  }

  function renderProfiles() {
    if (!selectedSaveProfileId || !state.profiles.some(p => p.id === selectedSaveProfileId)) {
      selectedSaveProfileId = state.activeProfileId;
    }
    ['saveTargetProfileSelect', 'manTargetProfile'].forEach(selId => {
      const sel = document.getElementById(selId);
      if (!sel) return;
      const prevVal = sel.value;
      sel.innerHTML = '';
      state.profiles.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = getProfileDisplayName(p);
        sel.appendChild(opt);
      });
      if (selId === 'saveTargetProfileSelect') {
        sel.value = selectedSaveProfileId;
      } else if (prevVal && state.profiles.some(p => p.id === prevVal)) {
        sel.value = prevVal;
      } else {
        sel.value = selectedSaveProfileId;
      }
    });
    const printProfEl = document.getElementById('printProfileName');
    if (printProfEl) {
      printProfEl.textContent = getProfileDisplayName(getProfileById(selectedSaveProfileId));
    }
  }

  function syncFormFromProfile() {
    const p = getProfile();
    const f = p.form;
    document.querySelectorAll('[data-bind]').forEach(el => {
      const k = el.getAttribute('data-bind');
      if (el.hasAttribute('data-money')) el.value = fmtInputMoney(f[k]);
      else el.value = (f[k] === 0 && el.id === 'inflationRate') ? '' : (f[k] ?? '');
    });
    document.querySelectorAll('[data-bind-check]').forEach(el => {
      el.checked = !!f[el.getAttribute('data-bind-check')];
    });
    document.querySelectorAll('[data-ihtiyat]').forEach(el => {
      const k = el.getAttribute('data-ihtiyat');
      el.value = f.ihtiyat[k] || (k === 'crypto' ? 'tawaqquf' : 'ihtiyat');
    });
    document.querySelectorAll('[data-gold-bind]').forEach(el => {
      const k = el.getAttribute('data-gold-bind');
      if (el.hasAttribute('data-money')) el.value = fmtInputMoney(p.gold[k]);
      else el.value = (p.gold[k] === 0 && k === 'prevUnits') ? '' : (p.gold[k] ?? '');
    });
    updateConditionalVisibility();
  }

  function updateConditionalVisibility() {
    const p = getProfile();
    const f = p.form;
    const F = getMarjaCfg(p).features;
    const isMinorOrSafih = F.minorExemptTaqleed && (f.ownerType === 'minor' || f.ownerType === 'safih');
    document.getElementById('minorTaqleedWrap').classList.toggle('hidden', !isMinorOrSafih);
    document.getElementById('minorExemptBanner').classList.toggle('hidden', !(isMinorOrSafih && f.minorExemptTaqleed === 'yes'));
    document.getElementById('delayedHint').classList.toggle('hidden', f.khumsHistory !== 'delayed');
    document.getElementById('inflationDetailsWrap').classList.toggle('hidden', f.inflationMode !== 'on');
    document.getElementById('recCashWrap').classList.toggle('hidden', !F.recDelayedCashChoice || f.recDelayedMode !== 'cash');
    document.getElementById('suspiciousSection').classList.toggle('hidden', !f.enableSuspicious);
    document.getElementById('sevenSection').classList.toggle('hidden', !f.enableSeven);
    document.getElementById('hhIhtiyatWrap').classList.toggle('hidden', !F.halalHaramDoubleCheck || !f.halalHaramAlsoIncome);
    applyMarjaUI();
  }

  function scrollPageToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function scrollToStepTop(stepNum) {
    if (stepNum === 1) {
      scrollPageToTop();
      return;
    }
    const stepEl = document.getElementById('step-' + stepNum);
    if (!stepEl) { scrollPageToTop(); return; }
    const liveBar = document.querySelector('.live-bar');
    const offset = (liveBar ? liveBar.offsetHeight : 0) + 18;
    const topY = Math.max(0, stepEl.getBoundingClientRect().top + window.scrollY - offset);
    window.scrollTo({ top: topY, behavior: 'smooth' });
  }

  function switchTab(tabId, shouldScroll) {
    state.activeTab = tabId;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-tab') === tabId));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('hidden', p.id !== 'tab-' + tabId));
    if (tabId === 'gold') renderGoldModule();
    if (tabId === 'bank') {
      resetBankFiltersToDefault();
      renderBank();
    }
    if (tabId === 'hadiths') renderHadiths();
    if (tabId === 'faq') renderFaq();
    if (tabId === 'ledger') renderLedger();
    if (tabId === 'calc') refreshCalculations();
    saveState();
    if (shouldScroll !== false) scrollPageToTop();
  }

  function switchStep(stepNum, shouldScroll) {
    stepNum = Math.max(1, Math.min(6, Number(stepNum) || 1));
    if (state.mode === 'simple' && stepNum === 5) stepNum = 6;
    state.activeStep = stepNum;
    document.querySelectorAll('.step-pill').forEach(b => b.classList.toggle('active', Number(b.getAttribute('data-step')) === stepNum));
    document.querySelectorAll('.step-panel').forEach(p => p.classList.toggle('hidden', p.id !== 'step-' + stepNum));
    document.getElementById('btnPrevStep').disabled = (stepNum === 1);
    document.getElementById('btnNextStep').classList.toggle('hidden', stepNum === 6);
    if (stepNum === 6) refreshCalculations();
    saveState();
    if (shouldScroll !== false) scrollToStepTop(stepNum);
  }

  function buildAssetPreviewHtml(a, p) {
    const st = computeAssetTotals(a, p);
    const m = getMarjaId(p);
    const F = getMarjaCfg(p).features;
    const f = p.form;
    const effUsage = (!F.preserveUsage && (a.usage === 'preserve' || a.usage === 'preserveSold'))
      ? (a.usage === 'preserveSold' ? 'nonTradeSold' : 'trade')
      : a.usage;
    const taxableUsage = (a.source === 'nonExchange')
      ? (effUsage === 'trade')
      : (effUsage === 'trade' || effUsage === 'preserveSold' || effUsage === 'nonTradeSold');

    if (st.isUnitCalc && st.qty <= 0) {
      if (num(a.currVal) > 0 || num(a.baseVal) > 0) {
        return `<div class="asset-warn-box" style="margin-top:0;">${escHtml(t('assetQtyMissingWarn'))}</div>`;
      }
      return `<span style="color:var(--text-muted);">${escHtml(st.isStock ? t('stockQtyHint') : t('unitQtyHint'))}</span>`;
    }

    if (!st.isUnitCalc && st.currInMain <= 0 && st.baseInMain <= 0) {
      return '';
    }

    const fmtUnit = val => st.useStockRial ? fmtMoney(val, 'IRR', false) : fmtMoney(val, p.currency, p.useToman, p.customCurrencyName);
    const tomanEquiv = val => st.useStockRial ? (` <span style="color:var(--text-muted);font-weight:600;">(${fmtMoney(val, p.currency, p.useToman, p.customCurrencyName)})</span>`) : '';
    const titleKey = st.isUnitCalc ? (st.isStock ? 'stockAutoTitle' : 'unitAutoTitle') : 'assetSummaryTitle';
    const baseKey = st.isStock ? 'stockTotalBase' : 'unitTotalBase';
    const currKey = st.isStock ? 'stockTotalCurr' : 'unitTotalCurr';
    const gainKey = st.isStock ? 'stockTotalGain' : 'unitTotalGain';

    let feeCards = '';
    if (st.rawFee > 0) {
      const isIncomeSrc = a.source === 'income';
      const netLbl = isIncomeSrc ? t('stockNetCurrAfterFee') : t('stockNetGainAfterFee');
      const netRaw = isIncomeSrc ? st.rawNetCurr : st.rawNetGain;
      const netMain = isIncomeSrc ? st.netCurrInMain : st.netGainInMain;
      feeCards = `
        <div><span style="color:var(--text-muted);display:block;font-size:0.76rem;">${escHtml(tMarja('stockFeeDeducted', m))} (${st.feeRate}%)</span><strong class="num-val" style="color:var(--danger);">− ${fmtUnit(st.rawFee)}</strong>${tomanEquiv(st.feeInMain)}</div>
        <div><span style="color:var(--text-muted);display:block;font-size:0.76rem;">${escHtml(netLbl)}</span><strong class="num-val" style="color:var(--primary);">${fmtUnit(netRaw)}</strong>${tomanEquiv(netMain)}</div>`;
    }

    let infCards = '';
    const infOn = F.inflationMode !== 'none' && f.inflationMode === 'on';
    const effInfRate = (num(a.customInflationRate) > 0) ? num(a.customInflationRate) : num(f.inflationRate);
    const gainMain = st.rawFee > 0 ? st.netGainInMain : Math.max(0, st.currInMain - st.baseInMain);
    if (infOn && effInfRate > 0 && a.source !== 'income' && taxableUsage && st.baseInMain > 0 && gainMain > 0) {
      const infCap = st.baseInMain * (effInfRate / 100);
      const infPart = Math.min(gainMain, infCap);
      const realPart = Math.max(0, gainMain - infCap);
      const infIsExempt = (F.inflationMode === 'fatwa_deduct') || ((f.ihtiyat || {}).inflation === 'alam');
      const infBadgeTxt = infIsExempt ? t('assetPreviewInfExempt') : t('assetPreviewInfIhtiyat');
      const infColor = infIsExempt ? 'var(--primary)' : 'var(--gold)';
      infCards = `
        <div><span style="color:var(--text-muted);display:block;font-size:0.76rem;">${escHtml(t('assetPreviewInfPart'))} (${effInfRate}% — ${escHtml(infBadgeTxt)})</span><strong class="num-val" style="color:${infColor};">${fmtMoney(infPart, p.currency, p.useToman, p.customCurrencyName)}</strong></div>
        <div><span style="color:var(--text-muted);display:block;font-size:0.76rem;">${escHtml(t('assetPreviewRealPart'))}</span><strong class="num-val" style="color:var(--primary);">${fmtMoney(realPart, p.currency, p.useToman, p.customCurrencyName)}</strong></div>`;
    }

    let alertsHtml = '';
    if (a.source !== 'income' && taxableUsage && st.currInMain > 0 && st.baseInMain <= 0) {
      alertsHtml += `<div class="asset-warn-box">${escHtml(t('assetNoBaseWarn'))}</div>`;
    }
    if (a.source === 'income' && st.baseInMain > 0 && st.currInMain > 0 && st.currInMain < st.baseInMain) {
      alertsHtml += `<div class="debt-nonmaunah-note" style="margin-top:8px;margin-bottom:0;">${escHtml(t('assetIncomeLossNote'))}</div>`;
    }
    if (a.source === 'khumsBought' && effUsage === 'trade' && st.baseInMain > 0 && st.currInMain > 0 && st.currInMain < st.baseInMain) {
      const lossAmt = st.baseInMain - st.currInMain;
      alertsHtml += `
        <div class="asset-loss-box">
          <div class="asset-loss-title">${escHtml(t('assetLossBoxTitle'))} − ${fmtMoney(lossAmt, p.currency, p.useToman, p.customCurrencyName)}</div>
          <label class="inline-check-box" style="margin-bottom:0;">
            <input type="checkbox" class="asset-check" data-field="lossIsMainBusiness" ${a.lossIsMainBusiness ? 'checked' : ''}>
            <span>${escHtml(t('assetLossDeductCheck'))}</span>
          </label>
          <div class="asset-loss-note">${escHtml(tMarja('assetLossSeparateNote', m))}</div>
        </div>`;
    }

    return `
      <strong style="color:var(--primary);">${escHtml(t(titleKey))}</strong>
      <div class="stock-calc-grid">
        <div><span style="color:var(--text-muted);display:block;font-size:0.76rem;">${escHtml(t(baseKey))}</span><strong class="num-val">${fmtUnit(st.rawBase)}</strong>${tomanEquiv(st.baseInMain)}</div>
        <div><span style="color:var(--text-muted);display:block;font-size:0.76rem;">${escHtml(t(currKey))}</span><strong class="num-val" style="color:var(--primary);">${fmtUnit(st.rawCurr)}</strong>${tomanEquiv(st.currInMain)}</div>
        <div><span style="color:var(--text-muted);display:block;font-size:0.76rem;">${escHtml(t(gainKey))}</span><strong class="num-val" style="color:${st.rawGain < 0 ? 'var(--danger)' : 'var(--gold)'};">${st.rawGain >= 0 ? '' : '− '}${fmtUnit(Math.abs(st.rawGain))}</strong>${tomanEquiv(Math.abs(st.gainInMain))}</div>
        ${feeCards}
        ${infCards}
      </div>
      ${alertsHtml}`;
  }

  function updateAssetCardPreview(idx) {
    const p = getProfile();
    const a = p.form.assets[idx];
    const el = document.getElementById('assetCalc_' + idx);
    if (a && el) {
      const html = buildAssetPreviewHtml(a, p);
      el.innerHTML = html;
      el.classList.toggle('hidden', !html);
    }
  }

  function updateAllAssetPreviews() {
    const p = getProfile();
    (p.form.assets || []).forEach((_, idx) => updateAssetCardPreview(idx));
  }

  function buildDebtPreviewHtml(d) {
    if (d.type === 'goldFx') {
      const val = num(d.goldQty) * num(d.goldRate);
      return `<span>${escHtml(t('debtGoldCalcTotal'))}</span> <strong class="num-val" style="color:var(--primary);">${fmtMoney(val)}</strong>`;
    }
    if (d.type === 'nonMaunah') {
      const tot = num(d.totalOrig), paid = num(d.paidThisYear), curr = num(d.assetCurr);
      const ratio = (tot > 0 && paid > 0) ? Math.min(1, paid / tot) : 0;
      const taxable = curr * ratio;
      const exempt = Math.max(0, curr - taxable);
      return `
        <div class="stock-calc-grid">
          <div><span style="color:var(--text-muted);display:block;font-size:0.75rem;">${escHtml(t('debtNonMaunahRatio'))}</span><strong class="num-val">${Math.round(ratio * 100)}%</strong></div>
          <div><span style="color:var(--text-muted);display:block;font-size:0.75rem;">${escHtml(t('debtNonMaunahTaxable'))}</span><strong class="num-val" style="color:var(--gold);">${fmtMoney(taxable)}</strong></div>
          <div><span style="color:var(--text-muted);display:block;font-size:0.75rem;">${escHtml(t('debtNonMaunahExempt'))}</span><strong class="num-val" style="color:var(--primary);">${fmtMoney(exempt)}</strong></div>
        </div>`;
    }
    return '';
  }

  function updateDebtCardPreview(idx) {
    const d = getProfile().form.debts[idx];
    const el = document.getElementById('debtCalc_' + idx);
    if (d && el) el.innerHTML = buildDebtPreviewHtml(d);
  }

  function renderAssets() {
    const p = getProfile();
    const list = p.form.assets;
    const wrap = document.getElementById('assetsContainer');
    if (!list.length) {
      wrap.innerHTML = '<p style="font-size:0.84rem;color:var(--text-muted);">' + escHtml(t('noAssetsYet')) + '</p>';
      return;
    }
    const m = getMarjaId(p);
    const F = getMarjaCfg(p).features;
    const isTomanMode = (p.currency === 'IRR' && !!p.useToman);
    wrap.innerHTML = list.map((a, i) => {
      if (a.cat === 'metalFund' && !F.metalFundCat) a.cat = 'gold';
      if (!F.preserveUsage && (a.usage === 'preserve' || a.usage === 'preserveSold')) a.usage = 'trade';
      const isStock = a.cat === 'stock';
      const isMetalFund = a.cat === 'metalFund';
      const isGold = a.cat === 'gold';
      const autoUnit = isAutoUnitCat(a.cat);
      const isUnitCalc = (a.useUnitCalc === undefined) ? autoUnit : !!a.useUnitCalc;
      const canRial = supportsRialOverride(a.cat) && isTomanMode;
      const useStockRial = canRial && !!a.inRial;
      const unitTag = useStockRial ? currLabel('IRR', false) : currLabel();

      let qtyLbl = t('assetQtyLabel');
      let baseLbl = tMarja('assetBaseValLabel', m) + ' (' + unitTag + ')';
      let currLbl = tMarja('assetCurrValLabel', m) + ' (' + unitTag + ')';
      let qtyPh = '';

      if (isUnitCalc) {
        if (isStock) {
          qtyLbl = t('stockQtyLabel');
          baseLbl = t('stockBasePerShareLabel') + ' (' + unitTag + ')';
          currLbl = t('stockCurrPerShareLabel') + ' (' + unitTag + ')';
          qtyPh = '100';
        } else if (isMetalFund) {
          qtyLbl = t('metalFundQtyLabel');
          baseLbl = t('metalFundBasePerUnitLabel') + ' (' + unitTag + ')';
          currLbl = t('metalFundCurrPerUnitLabel') + ' (' + unitTag + ')';
          qtyPh = '50';
        } else if (isGold) {
          qtyLbl = t('goldQtyLabel');
          baseLbl = t('goldBasePerUnitLabel') + ' (' + unitTag + ')';
          currLbl = t('goldCurrPerUnitLabel') + ' (' + unitTag + ')';
          qtyPh = '10';
        } else if (a.cat === 'fx') {
          qtyLbl = t('fxQtyLabel');
          baseLbl = t('fxBasePerUnitLabel') + ' (' + unitTag + ')';
          currLbl = t('fxCurrPerUnitLabel') + ' (' + unitTag + ')';
          qtyPh = '1000';
        } else {
          qtyLbl = t('unitQtyGenericLabel');
          baseLbl = t('unitBaseGenericLabel') + ' (' + unitTag + ')';
          currLbl = t('unitCurrGenericLabel') + ' (' + unitTag + ')';
          qtyPh = '10';
        }
      }
      if (a.source === 'income') {
        baseLbl += ' — ' + t('assetBaseOptionalTag');
      }

      const rialCheck = canRial
        ? `<label class="inline-check-box" style="margin-bottom:8px;">
            <input type="checkbox" class="asset-check" data-field="inRial" ${a.inRial ? 'checked' : ''}>
            <span>${escHtml(isMetalFund ? t('metalFundInRialLabel') : t('stockInRialLabel'))}</span>
           </label>`
        : '';

      const unitCalcCheck = `<label class="inline-check-box" style="margin-bottom:8px;">
            <input type="checkbox" class="asset-check" data-field="useUnitCalc" ${isUnitCalc ? 'checked' : ''}>
            <span>${escHtml(t('assetUseUnitCalcLabel'))}</span>
           </label>`;

      const showAssetInf = F.inflationMode !== 'none' && p.form.inflationMode === 'on' && a.source !== 'income';
      const customInfBlock = showAssetInf
        ? `<div class="asset-inf-inline">
            <div class="field" style="margin-bottom:0;">
              <label style="font-size:0.78rem;">${escHtml(t('assetCustomInfLabel'))}</label>
              <input type="text" inputmode="decimal" class="asset-inp" data-field="customInflationRate" value="${a.customInflationRate ? escHtml(a.customInflationRate) : ''}" placeholder="${escHtml(t('assetCustomInfPh'))}">
            </div>
           </div>`
        : '';

      const metalFundNote = isMetalFund
        ? `<div class="debt-nonmaunah-note" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span>${escHtml(t('metalFundNotice'))}</span>
            <button type="button" class="ref-btn" data-ref="commission_597" title="Ref">؟</button>
           </div>`
        : '';

      let feeBlock = '';
      if (supportsCommissionFee(a.cat, p)) {
        const feeChkLbl = isStock ? tMarja('stockUseFeeLabel', m) : (isMetalFund ? tMarja('metalFundUseFeeLabel', m) : t('goldUseFeeLabel'));
        const feeRateLbl = isGold ? t('goldFeeRateLabel') : t('stockFeeRateLabel');
        const feeHint = isStock ? t('stockFeeRateHint') : (isMetalFund ? t('metalFundFeeRateHint') : t('goldFeeRateHint'));
        const feePh = isStock ? '1.25' : (isMetalFund ? '0.24' : '1');
        feeBlock = `
          <div class="stock-fee-wrap">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:${a.useFee ? '8px' : '0'};">
              <label class="inline-check-box" style="margin-bottom:0;flex:1;">
                <input type="checkbox" class="asset-check" data-field="useFee" ${a.useFee ? 'checked' : ''}>
                <span>${escHtml(feeChkLbl)}</span>
              </label>
              <button type="button" class="ref-btn" data-ref="commission_597" title="Ref">؟</button>
            </div>
            ${a.useFee ? `<div class="field" style="margin-bottom:4px;">
              <label>${escHtml(feeRateLbl)}</label>
              <input type="text" inputmode="decimal" class="asset-inp" data-field="feeRate" value="${a.feeRate || ''}" placeholder="${feePh}">
              <span class="hint">${escHtml(feeHint)}</span>
            </div>` : ''}
          </div>`;
      }

      const qtyField = isUnitCalc
        ? `<div class="field">
            <label>${escHtml(qtyLbl)}</label>
            <input type="text" inputmode="decimal" class="asset-inp" data-field="qty" data-money="1" value="${escHtml(fmtInputMoney(a.qty))}" placeholder="${qtyPh}">
           </div>`
        : `<div class="field">
            <label>${escHtml(qtyLbl)}</label>
            <input type="text" class="asset-inp" data-field="qty" value="${escHtml(a.qty)}">
           </div>`;

      const prevHtml = buildAssetPreviewHtml(a, p);
      const autoBox = `<div class="stock-calc-box${prevHtml ? '' : ' hidden'}" id="assetCalc_${i}">${prevHtml}</div>`;

      return `
      <div class="item-card" data-asset-idx="${i}">
        <div class="item-card-top">
          <input type="text" class="asset-inp" data-field="name" value="${escHtml(a.name)}" placeholder="${escHtml(t('assetNamePh'))}" style="flex:1;min-width:200px;padding:7px 10px;border-radius:8px;border:1px solid var(--border);background:var(--surface-2);color:var(--text);font-family:inherit;">
          <button type="button" class="btn btn-sm btn-danger" data-del-asset="${i}">${escHtml(t('btnRemove'))}</button>
        </div>
        ${rialCheck}
        ${unitCalcCheck}
        ${metalFundNote}
        <div class="grid-3">
          <div class="field">
            <label>${escHtml(t('assetCatLabel'))}</label>
            <select class="asset-inp" data-field="cat">
              <option value="stock" ${a.cat==='stock'?'selected':''}>${escHtml(t('catStock'))}</option>
              <option value="gold" ${a.cat==='gold'?'selected':''}>${escHtml(t('catGold'))}</option>
              ${F.metalFundCat ? `<option value="metalFund" ${a.cat==='metalFund'?'selected':''}>${escHtml(t('catMetalFund'))}</option>` : ''}
              <option value="fx" ${a.cat==='fx'?'selected':''}>${escHtml(t('catFx'))}</option>
              <option value="estate" ${a.cat==='estate'?'selected':''}>${escHtml(t('catEstate'))}</option>
              <option value="bankInv" ${a.cat==='bankInv'?'selected':''}>${escHtml(t('catBankInv'))}</option>
              <option value="trade" ${a.cat==='trade'?'selected':''}>${escHtml(t('catTrade'))}</option>
              <option value="tools" ${a.cat==='tools'?'selected':''}>${escHtml(t('catTools'))}</option>
              <option value="other" ${a.cat==='other'?'selected':''}>${escHtml(t('catOther'))}</option>
            </select>
          </div>
          <div class="field">
            <label>${escHtml(tMarja('assetSourceLabel', m))}</label>
            <select class="asset-inp" data-field="source">
              <option value="income" ${a.source==='income'?'selected':''}>${escHtml(t('srcIncome'))}</option>
              <option value="khumsBought" ${a.source==='khumsBought'?'selected':''}>${escHtml(t('srcKhumsBought'))}</option>
              <option value="nonExchange" ${a.source==='nonExchange'?'selected':''}>${escHtml(t('srcNonExchange'))}</option>
            </select>
          </div>
          <div class="field">
            <label>${escHtml(tMarja('assetUsageLabel', m))}</label>
            <select class="asset-inp" data-field="usage">
              <option value="trade" ${a.usage==='trade'?'selected':''}>${escHtml(t('useTrade'))}</option>
              ${F.preserveUsage ? `<option value="preserve" ${a.usage==='preserve'?'selected':''}>${escHtml(tMarja('usePreserve', m))}</option>
              <option value="preserveSold" ${a.usage==='preserveSold'?'selected':''}>${escHtml(tMarja('usePreserveSold', m))}</option>` : ''}
              <option value="nonTradeHold" ${a.usage==='nonTradeHold'?'selected':''}>${escHtml(t('useNonTradeHold'))}</option>
              <option value="nonTradeSold" ${a.usage==='nonTradeSold'?'selected':''}>${escHtml(t('useNonTradeSold'))}</option>
            </select>
          </div>
        </div>
        <div class="grid-3">
          ${qtyField}
          <div class="field">
            <label>${escHtml(baseLbl)}</label>
            <input type="text" inputmode="decimal" class="asset-inp" data-field="baseVal" data-money="1" value="${escHtml(fmtInputMoney(a.baseVal))}" placeholder="0">
            <div class="num-words" data-dyn-words="asset">${escHtml(numberToWords(a.baseVal, state.lang, useStockRial ? 'IRR' : null))}</div>
          </div>
          <div class="field">
            <label>${escHtml(currLbl)}</label>
            <input type="text" inputmode="decimal" class="asset-inp" data-field="currVal" data-money="1" value="${escHtml(fmtInputMoney(a.currVal))}" placeholder="0">
            <div class="num-words" data-dyn-words="asset">${escHtml(numberToWords(a.currVal, state.lang, useStockRial ? 'IRR' : null))}</div>
          </div>
        </div>
        ${customInfBlock}
        ${feeBlock}
        ${autoBox}
      </div>`;
    }).join('');
  }

  function renderDebts() {
    const p = getProfile();
    const m = getMarjaId(p);
    const F = getMarjaCfg(p).features;
    const list = p.form.debts;
    const wrap = document.getElementById('debtsContainer');
    if (!list.length) {
      wrap.innerHTML = '<p style="font-size:0.84rem;color:var(--text-muted);">' + escHtml(t('noDebtsYet')) + '</p>';
      return;
    }
    wrap.innerHTML = list.map((d, i) => {
      if (d.type === 'nonMaunah' && !F.nonMaunahInstallment) d.type = 'nonCont';
      let extra = '';
      if (d.type === 'goldFx') {
        extra = `<div class="grid-2">
          <div class="field"><label>${escHtml(t('debtGoldQtyLabel'))}</label><input type="text" inputmode="decimal" class="debt-inp" data-field="goldQty" value="${d.goldQty||''}" placeholder="0"></div>
          <div class="field"><label>${escHtml(t('debtGoldRateLabel'))}</label><input type="text" inputmode="decimal" class="debt-inp" data-field="goldRate" data-money="1" value="${escHtml(fmtInputMoney(d.goldRate))}" placeholder="0"><div class="num-words" data-dyn-words="debt">${escHtml(numberToWords(d.goldRate, state.lang))}</div></div>
        </div>
        <div class="debt-calc-box" id="debtCalc_${i}">${buildDebtPreviewHtml(d)}</div>`;
      } else if (d.type === 'nonMaunah') {
        extra = `
        <div class="debt-nonmaunah-note">${escHtml(tMarja('debtNonMaunahNotice', m))}</div>
        <div class="grid-3">
          <div class="field"><label>${escHtml(t('debtAssetCurrLabel'))}</label><input type="text" inputmode="decimal" class="debt-inp" data-field="assetCurr" data-money="1" value="${escHtml(fmtInputMoney(d.assetCurr))}" placeholder="0"><div class="num-words" data-dyn-words="debt">${escHtml(numberToWords(d.assetCurr, state.lang))}</div></div>
          <div class="field"><label>${escHtml(t('debtTotalOrigLabel'))}</label><input type="text" inputmode="decimal" class="debt-inp" data-field="totalOrig" data-money="1" value="${escHtml(fmtInputMoney(d.totalOrig))}" placeholder="0"><div class="num-words" data-dyn-words="debt">${escHtml(numberToWords(d.totalOrig, state.lang))}</div></div>
          <div class="field"><label>${escHtml(t('debtPaidThisYearLabel'))}</label><input type="text" inputmode="decimal" class="debt-inp" data-field="paidThisYear" data-money="1" value="${escHtml(fmtInputMoney(d.paidThisYear))}" placeholder="0"><div class="num-words" data-dyn-words="debt">${escHtml(numberToWords(d.paidThisYear, state.lang))}</div></div>
        </div>
        <div class="debt-calc-box" id="debtCalc_${i}">${buildDebtPreviewHtml(d)}</div>`;
      } else {
        extra = `<div class="field"><label>${escHtml(t('debtAmountLabel'))}</label><input type="text" inputmode="decimal" class="debt-inp" data-field="amount" data-money="1" value="${escHtml(fmtInputMoney(d.amount))}" placeholder="0"><div class="num-words" data-dyn-words="debt">${escHtml(numberToWords(d.amount, state.lang))}</div></div>`;
      }
      return `
      <div class="item-card" data-debt-idx="${i}">
        <div class="item-card-top">
          <input type="text" class="debt-inp" data-field="name" value="${escHtml(d.name)}" placeholder="${escHtml(t('debtNamePh'))}" style="flex:1;min-width:200px;padding:7px 10px;border-radius:8px;border:1px solid var(--border);background:var(--surface-2);color:var(--text);font-family:inherit;">
          <button type="button" class="btn btn-sm btn-danger" data-del-debt="${i}">${escHtml(t('btnRemove'))}</button>
        </div>
        <div class="field">
          <label>${escHtml(t('debtTypeLabel'))}</label>
          <select class="debt-inp" data-field="type">
            <option value="nonCont" ${d.type==='nonCont'?'selected':''}>${escHtml(tMarja('debtNonCont', m))}</option>
            <option value="cont" ${d.type==='cont'?'selected':''}>${escHtml(tMarja('debtCont', m))}</option>
            <option value="goldFx" ${d.type==='goldFx'?'selected':''}>${escHtml(tMarja('debtGoldFx', m))}</option>
            ${F.nonMaunahInstallment ? `<option value="nonMaunah" ${d.type==='nonMaunah'?'selected':''}>${escHtml(tMarja('debtNonMaunah', m))}</option>` : ''}
          </select>
        </div>
        ${extra}
      </div>`;
    }).join('');
  }

  function renderSuspicious() {
    const p = getProfile();
    const F = getMarjaCfg(p).features;
    const list = p.form.suspicious;
    const wrap = document.getElementById('suspContainer');
    if (!list.length) {
      wrap.innerHTML = '<p style="font-size:0.84rem;color:var(--text-muted);">' + escHtml(t('noSuspYet')) + '</p>';
      return;
    }
    if (F.suspiciousMode !== 'sistani_formula') {
      wrap.innerHTML = list.map((s, i) => `
      <div class="item-card" data-susp-idx="${i}">
        <div class="item-card-top">
          <input type="text" class="susp-inp" data-field="name" value="${escHtml(s.name)}" placeholder="${escHtml(t('suspNamePh'))}" style="flex:1;min-width:200px;padding:7px 10px;border-radius:8px;border:1px solid var(--border);background:var(--surface-2);color:var(--text);font-family:inherit;">
          <button type="button" class="btn btn-sm btn-danger" data-del-susp="${i}">${escHtml(t('btnRemove'))}</button>
        </div>
        <div class="grid-2">
          <div class="field"><label>${escHtml(t('suspBuyPrice'))}</label><input type="text" inputmode="decimal" class="susp-inp" data-field="buyPrice" data-money="1" value="${escHtml(fmtInputMoney(s.buyPrice))}" placeholder="0"><div class="num-words" data-dyn-words="susp">${escHtml(numberToWords(s.buyPrice, state.lang))}</div></div>
          <div class="field"><label>${escHtml(t('suspCurrPrice'))}</label><input type="text" inputmode="decimal" class="susp-inp" data-field="currPrice" data-money="1" value="${escHtml(fmtInputMoney(s.currPrice))}" placeholder="0"><div class="num-words" data-dyn-words="susp">${escHtml(numberToWords(s.currPrice, state.lang))}</div></div>
        </div>
        <div class="field">
          <label>${escHtml(t('suspSimpleNoteLbl'))}</label>
          <input type="text" class="susp-inp" data-field="note" value="${escHtml(s.note || '')}" placeholder="${escHtml(t('suspSimpleNotePh'))}">
        </div>
      </div>`).join('');
      return;
    }
    wrap.innerHTML = list.map((s, i) => {
      const isDual = (s.type === '740' || s.type === '742');
      const fields = isDual
        ? `<div class="grid-2">
            <div class="field"><label>${escHtml(t('suspBuyPrice'))}</label><input type="text" inputmode="decimal" class="susp-inp" data-field="buyPrice" data-money="1" value="${escHtml(fmtInputMoney(s.buyPrice))}" placeholder="0"><div class="num-words" data-dyn-words="susp">${escHtml(numberToWords(s.buyPrice, state.lang))}</div></div>
            <div class="field"><label>${escHtml(t('suspCurrPrice'))}</label><input type="text" inputmode="decimal" class="susp-inp" data-field="currPrice" data-money="1" value="${escHtml(fmtInputMoney(s.currPrice))}" placeholder="0"><div class="num-words" data-dyn-words="susp">${escHtml(numberToWords(s.currPrice, state.lang))}</div></div>
           </div>
           <div class="grid-2">
            <div class="field"><label>${escHtml(t('suspProbSalgasht'))}</label><input type="text" inputmode="decimal" class="susp-inp" data-field="probSalgasht" value="${s.probSalgasht??50}"></div>
            <div class="field"><label>${escHtml(t('suspProbPersonal'))}</label><input type="text" inputmode="decimal" class="susp-inp" data-field="probPersonal" value="${s.probPersonal??20}"></div>
           </div>`
        : `<div class="grid-2">
            <div class="field"><label>${escHtml(t('suspCurrPrice'))}</label><input type="text" inputmode="decimal" class="susp-inp" data-field="currPrice" data-money="1" value="${escHtml(fmtInputMoney(s.currPrice))}" placeholder="0"><div class="num-words" data-dyn-words="susp">${escHtml(numberToWords(s.currPrice, state.lang))}</div></div>
            <div class="field"><label>${escHtml(t('suspProbTaxable'))}</label><input type="text" inputmode="decimal" class="susp-inp" data-field="probTaxable" value="${s.probTaxable??50}"></div>
           </div>`;
      return `
      <div class="item-card" data-susp-idx="${i}">
        <div class="item-card-top">
          <input type="text" class="susp-inp" data-field="name" value="${escHtml(s.name)}" placeholder="${escHtml(t('suspNamePh'))}" style="flex:1;min-width:200px;padding:7px 10px;border-radius:8px;border:1px solid var(--border);background:var(--surface-2);color:var(--text);font-family:inherit;">
          <button type="button" class="btn btn-sm btn-danger" data-del-susp="${i}">${escHtml(t('btnRemove'))}</button>
        </div>
        <div class="field">
          <label>${escHtml(t('suspTypeLabel'))}</label>
          <select class="susp-inp" data-field="type">
            <option value="740" ${s.type==='740'?'selected':''}>${escHtml(t('susp740'))}</option>
            <option value="742" ${s.type==='742'?'selected':''}>${escHtml(t('susp742'))}</option>
            <option value="743" ${s.type==='743'?'selected':''}>${escHtml(t('susp743'))}</option>
            <option value="744" ${s.type==='744'?'selected':''}>${escHtml(t('susp744'))}</option>
          </select>
        </div>
        ${fields}
      </div>`;
    }).join('');
  }

  function refreshCalculations(profileOverride) {
    const prof = profileOverride || getProfile();
    const mId = getMarjaId(prof);
    const F = getMarjaCfg(prof).features;
    const fmtM = v => fmtMoney(v, prof.currency, prof.useToman, prof.customCurrencyName);
    const res = calculateKhums(prof);
    const nisabWarnEl = document.getElementById('sevenNisabWarn');
    if (nisabWarnEl) {
      const f7 = prof.form || {};
      const ih7 = f7.ihtiyat || {};
      const gP = num(f7.goldMithqalPrice), sP = num(f7.silverMithqalPrice);
      const needsGoldNisab = !!f7.enableSeven && (
        (num(f7.mineVal) > 0 && (F.mineNisabMithqal > 0 || ih7.mkMineNoNisab === 'alam')) ||
        (F.mineGypsumPrecaution && num(f7.mineGypsum) > 0 && ih7.mineGypsum !== 'alam') ||
        num(f7.divingVal) > 0 ||
        (F.divingToolPrecaution && num(f7.divingTool) > 0 && ih7.divingTool !== 'alam')
      );
      const needsTreasNisab = !!f7.enableSeven && num(f7.treasureVal) > 0;
      const missingNisab = (needsGoldNisab && gP <= 0) || (needsTreasNisab && gP <= 0 && sP <= 0);
      nisabWarnEl.classList.toggle('hidden', !missingNisab);
    }
    document.getElementById('liveNetVal').textContent = res.exemptAll ? t('liveExemptBadge') : fmtM(res.netTaxable);
    document.getElementById('liveKhumsVal').textContent = fmtM(res.khums20);

    // Sticky Live Bar: Independent USD Crypto metric
    const showLiveUsd = !res.exemptAll && res.cryptoUsdKhums20 > 0;
    document.getElementById('liveCryptoUsdMetric').classList.toggle('hidden', !showLiveUsd);
    document.getElementById('liveCryptoUsdVal').textContent = fmtUsd(res.cryptoUsdKhums20);

    // Step 4 Live Debts & Jabr Summary Box
    const showS4Sum = res.step4DeductTotal > 0 || res.step4NonMaunahAdd > 0;
    document.getElementById('step4DebtSummary').classList.toggle('hidden', !showS4Sum);
    document.getElementById('s4DeductTotal').textContent = fmtM(res.step4DeductTotal);
    document.getElementById('s4KhumsSave').textContent = '− ' + fmtM(res.step4DeductTotal * 0.2);
    document.getElementById('s4NonMaunahWrap').classList.toggle('hidden', !(res.step4NonMaunahAdd > 0));
    document.getElementById('s4NonMaunahTotal').textContent = fmtM(res.step4NonMaunahAdd);

    // Step 6 Main Summary
    document.getElementById('reportExemptBanner').classList.toggle('hidden', !res.exemptAll);
    document.getElementById('repNet').textContent = fmtM(res.netTaxable);
    document.getElementById('repKhums20').textContent = fmtM(res.khums20);
    document.getElementById('repQuarter25').textContent = fmtM(res.quarter25);
    document.getElementById('repImam').textContent = fmtM(res.imam);
    document.getElementById('repSadat').textContent = fmtM(res.sadat);
    document.getElementById('repQuarter25Box').classList.toggle('hidden', !F.quarter25);
    document.getElementById('repImamRuleBadge').textContent = tMarja('summaryImamRuleBadge', mId);
    document.getElementById('repSadatRuleBadge').textContent = tMarja('summarySadatRuleBadge', mId);
    document.getElementById('repImamDesc').textContent = tMarja('summaryImamDesc', mId);
    document.getElementById('repSadatDesc').textContent = tMarja('summarySadatDesc', mId);

    // Step 6 Dedicated Crypto USD Summary Card
    const showUsdCard = !res.exemptAll && res.cryptoUsdTaxable > 0;
    document.getElementById('repCryptoUsdCard').classList.toggle('hidden', !showUsdCard);
    if (showUsdCard) {
      document.getElementById('repCryptoUsdTaxable').textContent = fmtUsd(res.cryptoUsdTaxable);
      document.getElementById('repCryptoUsdKhums20').textContent = fmtUsd(res.cryptoUsdKhums20);
      document.getElementById('repCryptoUsdQuarter25').textContent = fmtUsd(res.cryptoUsdQuarter25);
      document.getElementById('repCryptoUsdImam').textContent = fmtUsd(res.cryptoUsdImam);
      document.getElementById('repCryptoUsdSadat').textContent = fmtUsd(res.cryptoUsdSadat);
    }

    document.getElementById('printMarjaName').textContent = getMarjaName(getMarjaId(prof), false);
    document.getElementById('printTodayDate').textContent = formatTodayByCalType(prof.form.calType, state.lang);
    document.getElementById('printKhumsYear').textContent = (prof.form.yearName || '—') + (prof.form.khumsDate ? (' (' + prof.form.khumsDate + ')') : '');
    const fn = (prof.form.fullName || '').trim();
    document.getElementById('printFullNameWrap').classList.toggle('hidden', !fn);
    document.getElementById('printFullName').textContent = fn;
    document.getElementById('printProfileName').textContent = profileOverride ? getProfileDisplayName(prof) : getProfileDisplayName(getProfileById(selectedSaveProfileId || prof.id));

    renderDonutCharts(res, prof);

    let extraHtml = '';
    if (res.extraSadaqah > 0) extraHtml += `<div class="banner banner-info" style="margin-bottom:10px;"><strong>${escHtml(t('extraSadaqahTitle'))}:</strong> ${fmtM(res.extraSadaqah)}</div>`;
    if (res.extraMusalahah > 0) extraHtml += `<div class="banner banner-warn" style="margin-bottom:10px;"><strong>${escHtml(tMarja('extraMusalahahTitle', mId))}:</strong> ${fmtM(res.extraMusalahah)}</div>`;
    if (res.extraTawaqquf > 0) extraHtml += `<div class="banner banner-warn" style="margin-bottom:10px;"><strong>${escHtml(tMarja('extraTawaqqufTitle', mId))}:</strong> ${fmtM(res.extraTawaqquf)}</div>`;
    if (res.extraTawaqqufUsd > 0) extraHtml += `<div class="banner banner-warn" style="margin-bottom:10px;"><strong>${escHtml(tMarja('extraTawaqqufTitle', mId))}:</strong> ${fmtUsd(res.extraTawaqqufUsd)}</div>`;
    document.getElementById('extraObligationsWrap').innerHTML = extraHtml;

    const tbody = document.getElementById('reportTableBody');
    const tfoot = document.getElementById('reportTableFoot');
    if (!res.rows.length) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--text-muted);">${escHtml(t('noItemsInReport'))}</td></tr>`;
      tfoot.innerHTML = '';
    } else {
      tbody.innerHTML = res.rows.map(r => {
        const fmt = r.currencyOverride === 'USD' ? fmtUsd : fmtM;
        const baseTxt = r.base < 0 ? ('− ' + fmt(Math.abs(r.base))) : fmt(r.base);
        const khumsTxt = r.khums < 0
          ? `<span style="color:var(--primary);">− ${fmt(Math.abs(r.khums))}</span>`
          : `<strong>${fmt(r.khums)}</strong>`;
        return `
        <tr>
          <td>${escHtml(r.item)}</td>
          <td>${baseTxt}</td>
          <td>${khumsTxt}</td>
          <td><span class="badge badge-${r.badgeType}">${escHtml(tMarja(r.statusKey, mId))}</span></td>
          <td class="no-print"><button type="button" class="ref-btn" data-ref="${r.ref}">؟</button></td>
        </tr>`;
      }).join('');

      let footHtml = `
        <tr>
          <td>${escHtml(t('tblTotalAdd'))}</td>
          <td>${fmtM(res.totalAdd)}</td>
          <td>${fmtM(res.totalAdd * 0.2)}</td>
          <td colspan="2"></td>
        </tr>`;
      if (res.totalDeduct > 0) {
        footHtml += `
        <tr>
          <td>${escHtml(t('tblTotalDeduct'))}</td>
          <td style="color:var(--primary);">− ${fmtM(res.totalDeduct)}</td>
          <td style="color:var(--primary);">− ${fmtM(res.totalDeduct * 0.2)}</td>
          <td colspan="2"></td>
        </tr>`;
      }
      footHtml += `
        <tr class="tfoot-net">
          <td>${escHtml(t('tblNetFinal'))}</td>
          <td>${fmtM(res.netTaxable)}</td>
          <td>${fmtM(res.khums20)}</td>
          <td colspan="2">${res.cryptoUsdKhums20 > 0 ? ('+ ' + fmtUsd(res.cryptoUsdKhums20)) : ''}</td>
        </tr>`;
      tfoot.innerHTML = footHtml;
    }

    // Grouped Asset Category Summary Table (distinct categories, NOT lumped together!)
    const grpCard = document.getElementById('groupedSummaryCard');
    const grpBody = document.getElementById('groupedTableBody');
    const grpFoot = document.getElementById('groupedTableFoot');
    if (res.exemptAll || !res.groupedCategories.length) {
      grpCard.classList.add('hidden');
      grpBody.innerHTML = '';
      grpFoot.innerHTML = '';
    } else {
      grpCard.classList.remove('hidden');
      grpBody.innerHTML = res.groupedCategories.map(g => `
        <tr>
          <td><span style="display:inline-flex;align-items:center;gap:8px;"><span class="legend-dot" style="background:${g.color};"></span><strong>${escHtml(t(g.key))}</strong></span></td>
          <td>${g.count.toLocaleString('en-US')}</td>
          <td>${fmtM(g.base)}</td>
          <td><strong>${fmtM(g.khums)}</strong></td>
        </tr>`).join('');

      let gFoot = `
        <tr>
          <td colspan="2">${escHtml(t('tblTotalAdd'))}</td>
          <td>${fmtM(res.totalAdd)}</td>
          <td>${fmtM(res.totalAdd * 0.2)}</td>
        </tr>`;
      if (res.totalDeduct > 0) {
        gFoot += `
        <tr>
          <td colspan="2">${escHtml(t('tblTotalDeduct'))}</td>
          <td style="color:var(--primary);">− ${fmtM(res.totalDeduct)}</td>
          <td style="color:var(--primary);">− ${fmtM(res.totalDeduct * 0.2)}</td>
        </tr>`;
      }
      gFoot += `
        <tr class="tfoot-net">
          <td colspan="2">${escHtml(t('tblNetFinal'))}</td>
          <td>${fmtM(res.netTaxable)}</td>
          <td>${fmtM(res.khums20)}${res.cryptoUsdKhums20 > 0 ? (' + ' + fmtUsd(res.cryptoUsdKhums20)) : ''}</td>
        </tr>`;
      grpFoot.innerHTML = gFoot;
    }
  }

  function renderGoldModule() {
    const g = getProfile().gold;
    if (g.unit === 'coin') {
      g.unit = 'gold18';
      const uEl = document.getElementById('goldUnit');
      if (uEl) uEl.value = 'gold18';
    }
    document.getElementById('goldMusalahahBox').classList.toggle('hidden', g.jobType !== 'other');
    const rate = num(g.rateNow), prevU = num(g.prevUnits), currCap = num(g.currCapital);
    const currU = rate > 0 ? (currCap / rate) : 0;
    const growth = Math.max(0, currU - prevU);
    const khumsU = growth * 0.2;
    const khumsMoney = khumsU * rate;
    const uSel = document.getElementById('goldUnit');
    const uTxt = uSel.options[uSel.selectedIndex] ? uSel.options[uSel.selectedIndex].textContent : '';

    document.getElementById('goldResCurrUnits').textContent = fmtNum(currU, 3) + ' ' + uTxt;
    document.getElementById('goldResGrowth').textContent = fmtNum(growth, 3) + ' ' + uTxt;
    document.getElementById('goldResKhumsUnits').textContent = fmtNum(khumsU, 3) + ' ' + uTxt;
    document.getElementById('goldResKhumsMoney').textContent = fmtMoney(khumsMoney);
    document.getElementById('goldLossBanner').classList.toggle('hidden', !(currCap > 0 && rate > 0 && currU <= prevU));
  }

  function renderLedger() {
    const wrap = document.getElementById('ledgerList');
    const pmLabel = (pm, marjaId) => pm === 'quarter25' ? tMarja('payQuarter25', marjaId || getMarjaId()) : (pm === 'dast20' ? tMarja('payDast20', marjaId || getMarjaId()) : t('payCash20'));
    const canMove = state.profiles.length > 1;
    const canDeleteAny = state.profiles.length > 1;

    wrap.innerHTML = state.profiles.map(prof => {
      const isCollapsed = collapsedProfileIds.has(prof.id);
      const profName = getProfileDisplayName(prof);
      const countText = t('profileRecordsCount').replace('{n}', String((prof.ledger || []).length));
      const recordsHtml = !(prof.ledger && prof.ledger.length)
        ? `<p class="profile-empty-msg">${escHtml(t('profileEmptyRecords'))}</p>`
        : prof.ledger.map((rec, idx) => {
            const moveHtml = canMove
              ? `<div class="ledger-move-row no-print">
                   <label>${escHtml(t('moveRecordLabel'))}</label>
                   <select class="ledger-move-select" data-move-rec="${rec.id}" data-from-prof="${prof.id}">
                     ${state.profiles.map(tp => `<option value="${tp.id}" ${tp.id === prof.id ? 'selected' : ''}>${escHtml(getProfileDisplayName(tp))}</option>`).join('')}
                   </select>
                 </div>`
              : '';
            return `
            <div class="ledger-card">
              <div class="item-card-top">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  <h4 style="color:var(--primary);font-size:1rem;">${escHtml(rec.yearName || ('#' + (idx + 1)))}${rec.fullName ? (' — ' + escHtml(rec.fullName)) : ''}</h4>
                  <span class="marja-badge">${escHtml(getMarjaName(rec.marja || 'sistani', true))}</span>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;" class="no-print">
                  <button type="button" class="btn btn-sm btn-primary" data-carry-ledger="${rec.id}" data-prof-id="${prof.id}">${escHtml(t('btnCarryForward'))}</button>
                  <button type="button" class="btn btn-sm" data-xlsx-ledger="${rec.id}" data-prof-id="${prof.id}">${escHtml(t('btnLedgerExportXlsx'))}</button>
                  <button type="button" class="btn btn-sm" data-pdf-ledger="${rec.id}" data-prof-id="${prof.id}">${escHtml(t('btnLedgerPrintPdf'))}</button>
                  ${(state.lang === 'fa' && num(rec.khumsPaid) > 0) ? `<button type="button" class="btn btn-sm btn-intermediary" data-intermediary-open="1">${escHtml(t('btnIntermediaryShort'))}</button>` : ''}
                  <button type="button" class="btn btn-sm btn-gold" data-edit-ledger="${rec.id}" data-prof-id="${prof.id}">${escHtml(t('btnEditRecord'))}</button>
                  <button type="button" class="btn btn-sm btn-danger" data-del-ledger="${rec.id}" data-prof-id="${prof.id}">${escHtml(t('btnDeleteRecord'))}</button>
                </div>
              </div>
              <div class="ledger-meta">
                <span><strong>${escHtml(t('ledgerDate'))}:</strong> ${escHtml(rec.khumsDate || '—')}</span>
                <span><strong>${escHtml(t('ledgerBase'))}:</strong> ${fmtMoney(rec.newBase, rec.currency, rec.useToman, rec.customCurrencyName)}</span>
                <span><strong>${escHtml(t('ledgerKhumsPaid'))}:</strong> ${fmtMoney(rec.khumsPaid, rec.currency, rec.useToman, rec.customCurrencyName)}</span>
                <span><strong>${escHtml(t('ledgerPayMethod'))}:</strong> ${escHtml(pmLabel(rec.payMethod, rec.marja || 'sistani'))}</span>
                <span><strong>${escHtml(t('ledgerAssetsCount'))}:</strong> ${(rec.assets || []).length}</span>
                <span><strong>${escHtml(t('ledgerDebtsCarry'))}:</strong> ${fmtMoney(rec.contDebtCarry || 0, rec.currency, rec.useToman, rec.customCurrencyName)}</span>
                ${rec.cryptoUsdKhums > 0 ? `<span><strong>${escHtml(t('ledgerCryptoUsd'))}:</strong> ${fmtUsd(rec.cryptoUsdKhums)}</span>` : ''}
              </div>
              ${rec.notes ? `<p style="font-size:0.82rem;color:var(--text-muted);"><strong>${escHtml(t('ledgerNotes'))}:</strong> ${escHtml(rec.notes)}</p>` : ''}
              ${moveHtml}
            </div>`;
          }).join('');

      return `
      <div class="profile-group${isCollapsed ? ' collapsed' : ''}" data-profile-group="${prof.id}">
        <div class="profile-group-head">
          <button type="button" class="profile-group-toggle" data-toggle-profile="${prof.id}" aria-expanded="${isCollapsed ? 'false' : 'true'}">
            <span class="profile-group-chevron" aria-hidden="true">▾</span>
            <span>${escHtml(profName)}</span>
            <span class="profile-count-badge">${escHtml(countText)}</span>
          </button>
          <div class="profile-group-actions no-print">
            <button type="button" class="btn btn-sm" data-rename-profile="${prof.id}">${escHtml(t('btnRenameProfileShort'))}</button>
            ${canDeleteAny ? `<button type="button" class="btn btn-sm btn-danger" data-delete-profile="${prof.id}">${escHtml(t('btnDeleteProfileShort'))}</button>` : ''}
          </div>
        </div>
        <div class="profile-group-body">
          ${recordsHtml}
        </div>
      </div>`;
    }).join('');
  }

  function makeUniqueYearName(rawName, ledger, excludeId) {
    const base = String(rawName || '').trim() || new Date().getFullYear().toString();
    const existing = new Set((ledger || []).filter(r => r.id !== excludeId).map(r => String(r.yearName || '').trim()));
    if (!existing.has(base)) return { name: base, renamed: false };
    let n = 1;
    while (existing.has(base + '-' + n)) n++;
    return { name: base + '-' + n, renamed: true };
  }

  function buildProfileFromLedgerRecord(rec, ownerProf) {
    const baseProf = ownerProf || getProfile();
    const recMarja = (rec.marja && ['khamenei', 'sistani', 'makarem'].includes(rec.marja)) ? rec.marja : 'sistani';
    let formObj;
    if (rec.formSnapshot && typeof rec.formSnapshot === 'object') {
      const snap = JSON.parse(JSON.stringify(rec.formSnapshot));
      formObj = Object.assign(defaultForm(), snap);
      formObj.ihtiyat = Object.assign(defaultForm().ihtiyat, snap.ihtiyat || {});
      formObj.assets = Array.isArray(snap.assets) ? snap.assets : [];
      formObj.debts = Array.isArray(snap.debts) ? snap.debts : [];
      formObj.suspicious = Array.isArray(snap.suspicious) ? snap.suspicious : [];
    } else {
      formObj = defaultForm();
      formObj.fullName = rec.fullName || '';
      formObj.yearName = rec.yearName || '';
      formObj.khumsDate = rec.khumsDate || '';
      formObj.calType = rec.calType || 'shamsi';
      formObj.payMethod = rec.payMethod || 'cash20';
      formObj.cashBank = num(rec.netTaxable) || (num(rec.khumsPaid) * 5);
      formObj.assets = (rec.assets || []).map(a => Object.assign({}, a));
      if (num(rec.contDebtCarry) > 0) {
        formObj.debts.push({ name: t('ledgerDebtsCarry'), type: 'cont', amount: num(rec.contDebtCarry) });
      }
      if (num(rec.cryptoUsdKhums) > 0) {
        formObj.cryptoInUsd = true;
        formObj.cryptoVal = num(rec.cryptoUsdKhums) * 5;
        formObj.ihtiyat.crypto = 'alam_permit';
      }
      formObj.notes = rec.notes || '';
    }
    formObj.yearName = rec.yearName || formObj.yearName;
    if (rec.fullName) formObj.fullName = rec.fullName;
    return {
      id: baseProf.id,
      name: baseProf.name,
      isDefaultName: baseProf.isDefaultName,
      marja: recMarja,
      currency: rec.currency || baseProf.currency || 'IRR',
      customCurrencyName: rec.customCurrencyName !== undefined ? rec.customCurrencyName : (baseProf.customCurrencyName || ''),
      useToman: rec.useToman !== undefined ? !!rec.useToman : !!baseProf.useToman,
      form: formObj
    };
  }

  function printReportForLedgerRecord(rec, ownerProf) {
    const vProf = buildProfileFromLedgerRecord(rec, ownerProf || getProfile());
    const prevTab = state.activeTab;
    const prevStep = state.activeStep;

    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('hidden', p.id !== 'tab-calc'));
    document.querySelectorAll('.step-panel').forEach(p => p.classList.toggle('hidden', p.id !== 'step-6'));
    refreshCalculations(vProf);

    printWithTitle(buildExportBaseName(vProf, false), () => {
      refreshCalculations();
      applyMarjaUI();
      switchTab(prevTab, false);
      switchStep(prevStep, false);
    });
  }

  function moveRecordBetweenProfiles(recId, fromProfId, toProfId) {
    if (!fromProfId || !toProfId || fromProfId === toProfId) return false;
    const fromProf = state.profiles.find(p => p.id === fromProfId);
    const toProf = state.profiles.find(p => p.id === toProfId);
    if (!fromProf || !toProf) return false;
    const idx = fromProf.ledger.findIndex(r => r.id === recId);
    if (idx === -1) return false;
    const rec = fromProf.ledger[idx];
    const msg = t('confirmMoveRecord')
      .replace('{year}', rec.yearName || '—')
      .replace('{from}', getProfileDisplayName(fromProf))
      .replace('{to}', getProfileDisplayName(toProf));
    if (!confirm(msg)) {
      renderLedger();
      return false;
    }
    const uniq = makeUniqueYearName(rec.yearName || new Date().getFullYear().toString(), toProf.ledger, null);
    fromProf.ledger.splice(idx, 1);
    rec.yearName = uniq.name;
    if (rec.formSnapshot && typeof rec.formSnapshot === 'object') {
      rec.formSnapshot.yearName = uniq.name;
    }
    toProf.ledger.unshift(rec);
    if (editingLedgerId === recId) {
      editingLedgerSourceProfileId = toProf.id;
      selectedSaveProfileId = toProf.id;
    }
    collapsedProfileIds.delete(toProf.id);
    saveState();
    renderProfiles();
    renderLedger();
    updateEditModeUI();
    showToast(
      uniq.renamed
        ? t('toastRecordMovedRenamed').replace('{to}', getProfileDisplayName(toProf)).replace('{year}', uniq.name)
        : t('toastRecordMoved').replace('{to}', getProfileDisplayName(toProf))
    );
    return true;
  }

  function saveCurrentToLedger() {
    const p = getProfile();
    const targetSel = document.getElementById('saveTargetProfileSelect');
    const targetProf = getProfileById((targetSel && targetSel.value) || selectedSaveProfileId || p.id);
    const res = calculateKhums(p);
    const f = p.form;
    const paidAmt = f.payMethod === 'quarter25' ? res.quarter25 : res.khums20;
    const newBase = Math.max(0, num(f.cashBank) + num(f.prevBase) - (f.payMethod === 'cash20' ? res.khums20 : 0));
    const assetsSnap = (f.assets || []).map(a => ({
      name: a.name, cat: a.cat, qty: a.qty,
      useUnitCalc: !!a.useUnitCalc,
      inRial: !!a.inRial,
      useFee: !!a.useFee,
      feeRate: num(a.feeRate),
      source: 'khumsBought',
      usage: a.usage === 'preserveSold' ? 'preserve' : (a.usage === 'nonTradeSold' ? 'nonTradeHold' : a.usage),
      baseVal: num(a.currVal) || num(a.baseVal),
      currVal: num(a.currVal) || num(a.baseVal)
    }));
    const formSnapshot = JSON.parse(JSON.stringify(f));
    const detailsSummary = (res.rows || []).map(r => r.item + ': ' + (r.currencyOverride === 'USD' ? fmtUsd(r.base) : fmtMoney(r.base))).join(' | ');

    const excludeId = (editingLedgerId && editingLedgerSourceProfileId === targetProf.id) ? editingLedgerId : null;
    const uniqYr = makeUniqueYearName(f.yearName || new Date().getFullYear().toString(), targetProf.ledger, excludeId);
    formSnapshot.yearName = uniqYr.name;

    const recordPayload = {
      marja: getMarjaId(p),
      yearName: uniqYr.name,
      fullName: (f.fullName || '').trim(),
      khumsDate: f.khumsDate || '',
      calType: f.calType || 'shamsi',
      currency: p.currency,
      customCurrencyName: p.currency === 'CUSTOM' ? (p.customCurrencyName || '') : '',
      useToman: !!p.useToman,
      payMethod: f.payMethod || 'cash20',
      totalAdd: res.totalAdd,
      totalDeduct: res.totalDeduct,
      netTaxable: res.netTaxable,
      khumsPaid: paidAmt,
      imam: res.imam,
      sadat: res.sadat,
      cryptoUsdKhums: res.cryptoUsdKhums20 || 0,
      newBase: newBase,
      contDebtCarry: res.contDebtCarry,
      assets: assetsSnap,
      detailsSummary: detailsSummary,
      formSnapshot: formSnapshot,
      notes: f.notes || ''
    };

    if (editingLedgerId) {
      if (!confirm(t('confirmUpdateLedger'))) return;
      const found = findRecordAcrossProfiles(editingLedgerId, editingLedgerSourceProfileId);
      if (found && found.profile.id === targetProf.id) {
        targetProf.ledger[found.index] = Object.assign({ id: editingLedgerId }, recordPayload);
      } else {
        if (found) found.profile.ledger.splice(found.index, 1);
        targetProf.ledger.unshift(Object.assign({ id: editingLedgerId }, recordPayload));
      }
      editingLedgerId = null;
      editingLedgerSourceProfileId = null;
      editingBackupForm = null;
      editingBackupMarja = null;
      editingBackupCurrency = null;
      editingBackupUseToman = null;
      selectedSaveProfileId = targetProf.id;
      collapsedProfileIds.delete(targetProf.id);
      saveState();
      updateEditModeUI();
      renderProfiles();
      renderLedger();
      switchTab('ledger', true);
      showToast(t('toastUpdatedLedger'));
      return;
    }

    targetProf.ledger.unshift(Object.assign({ id: 'rec_' + Date.now() }, recordPayload));
    selectedSaveProfileId = targetProf.id;
    collapsedProfileIds.delete(targetProf.id);
    saveState();
    renderProfiles();
    renderLedger();
    showToast(uniqYr.renamed ? (t('toastYearRenamed') + ' ' + uniqYr.name) : t('toastSavedLedger'));
  }

  function carryForwardRecord(recId, profId) {
    const found = findRecordAcrossProfiles(recId, profId);
    if (!found) return;
    const ownerProf = found.profile;
    const rec = found.record;
    const activeP = getProfile();
    editingLedgerId = null;
    editingLedgerSourceProfileId = null;
    editingBackupForm = null;
    editingBackupMarja = null;
    editingBackupCurrency = null;
    editingBackupUseToman = null;
    selectedSaveProfileId = ownerProf.id;

    if (rec.marja && ['sistani', 'khamenei', 'makarem'].includes(rec.marja)) activeP.marja = rec.marja;
    if (rec.currency && (rec.currency === 'CUSTOM' || CURRENCIES[rec.currency])) activeP.currency = rec.currency;
    if (rec.customCurrencyName !== undefined) activeP.customCurrencyName = rec.customCurrencyName || '';
    if (rec.useToman !== undefined) activeP.useToman = activeP.currency === 'IRR' ? !!rec.useToman : false;
    const fresh = defaultForm();
    fresh.fullName = rec.fullName || activeP.form.fullName || '';
    fresh.ownerType = activeP.form.ownerType;
    fresh.empType = activeP.form.empType;
    fresh.calType = rec.calType || activeP.form.calType;
    fresh.khumsHistory = 'regular';
    const yrNum = parseInt(normalizeDigits(rec.yearName), 10);
    fresh.yearName = isFinite(yrNum) ? String(yrNum + 1) : '';
    fresh.prevBase = num(rec.newBase);
    fresh.assets = (rec.assets || []).map(a => Object.assign({}, a));
    if (num(rec.contDebtCarry) > 0) {
      fresh.debts.push({ name: t('ledgerDebtsCarry') + ' (' + rec.yearName + ')', type: 'cont', amount: num(rec.contDebtCarry) });
    }
    fresh.notes = rec.notes || '';
    activeP.form = fresh;
    saveState();
    applyLangThemeMode();
    updateEditModeUI();
    switchTab('calc', true); switchStep(1, true);
    showToast(t('toastCarriedForward'));
  }

  // ==================== REFERENCE MODAL ====================
  function openRefModal(refKey) {
    const r = getActiveRulingGroups()[refKey];
    if (!r) return;
    const lang = state.lang;
    const badgeMap = { fatwa: 'badgeFatwa', ihtiyat: 'badgeIhtiyat', tawaqquf: 'badgeTawaqquf', mustahab: 'badgeMustahab', mixed: 'badgeMixed' };
    const badgeCls = r.type === 'tawaqquf' ? 'badge-tawaqquf' : (r.type === 'ihtiyat' || r.type === 'mixed' ? 'badge-ihtiyat' : 'badge-fatwa');

    document.getElementById('refModalTitle').textContent = r.title[lang] || r.title.fa;
    let html = '';
    if (lang !== 'fa') {
      html += `<div class="banner banner-info" style="margin-top:0;margin-bottom:12px;">${escHtml(t('translationNotice'))}</div>`;
    }
    html += `<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px;">
      <span class="badge ${badgeCls}">${escHtml(t(badgeMap[r.type] || 'badgeFatwa'))}</span>
      <span style="font-weight:700;color:var(--text-muted);font-size:0.83rem;">${escHtml(r.citation[lang] || r.citation.fa)}</span>
    </div>`;
    html += `<div class="sub-card"><h4 style="margin-bottom:6px;color:var(--primary);">${escHtml(t('modalSummary'))}</h4><p>${escHtml(r.summary[lang] || r.summary.fa)}</p></div>`;
    if (r.crossRef && (r.crossRef[lang] || r.crossRef.fa)) {
      html += `<div class="sub-card"><h4 style="margin-bottom:6px;color:var(--gold);">${escHtml(t('modalCrossRef'))}</h4><p>${escHtml(r.crossRef[lang] || r.crossRef.fa)}</p></div>`;
    }
    html += `<h4 style="margin:12px 0 8px;color:var(--primary);">${escHtml(t('modalVerbatimTitle'))}</h4>`;
    const bankAll = getActiveKhumsBank();
    const extraIds = Array.isArray(r.extraIssueIds) ? r.extraIssueIds : [];
    const issues = bankAll.filter(x => x.group === refKey || extraIds.includes(x.id));
    issues.forEach((iss, i) => {
      const txt = iss.text[lang] || iss.text.fa;
      const origBlock = '';
      html += `<details class="issue-acc" ${i === 0 ? 'open' : ''}>
        <summary>${escHtml(iss.num[lang] || iss.num.fa)}</summary>
        <div class="issue-txt">${escHtml(txt)}${origBlock}</div>
      </details>`;
    });

    const modalBody = document.getElementById('refModalBody');
    modalBody.innerHTML = html;
    document.getElementById('refModal').classList.add('open');
    modalBody.scrollTop = 0;
    requestAnimationFrame(() => { modalBody.scrollTop = 0; });
  }

  function openStepOverviewModal(keysCsv, stepTitleKey) {
    const keys = String(keysCsv || '').split(',').map(s => s.trim()).filter(Boolean);
    if (!keys.length) return;
    if (keys.length === 1) { openRefModal(keys[0]); return; }
    const allGroups = getActiveRulingGroups();
    const bankAll = getActiveKhumsBank();
    const lang = state.lang;
    const badgeMap = { fatwa: 'badgeFatwa', ihtiyat: 'badgeIhtiyat', tawaqquf: 'badgeTawaqquf', mustahab: 'badgeMustahab', mixed: 'badgeMixed' };

    document.getElementById('refModalTitle').textContent = stepTitleKey ? t(stepTitleKey) : t('btnShowAllStepIssues');
    let html = '';
    if (lang !== 'fa') {
      html += `<div class="banner banner-info" style="margin-top:0;margin-bottom:12px;">${escHtml(t('translationNotice'))}</div>`;
    }
    const seenIssues = new Set();
    keys.forEach(gk => {
      const r = allGroups[gk];
      if (!r) return;
      const badgeCls = r.type === 'tawaqquf' ? 'badge-tawaqquf' : (r.type === 'ihtiyat' || r.type === 'mixed' ? 'badge-ihtiyat' : 'badge-fatwa');
      html += `<div class="sub-card" style="margin-bottom:12px;">
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px;">
          <h4 style="color:var(--primary);margin:0;">${escHtml(r.title[lang] || r.title.fa)}</h4>
          <span class="badge ${badgeCls}">${escHtml(t(badgeMap[r.type] || 'badgeFatwa'))}</span>
        </div>
        <div style="font-weight:700;color:var(--text-muted);font-size:0.8rem;margin-bottom:6px;">${escHtml(r.citation[lang] || r.citation.fa)}</div>
        <p style="font-size:0.87rem;line-height:1.8;">${escHtml(r.summary[lang] || r.summary.fa)}</p>
      </div>`;
      (r.issues || []).forEach(id => seenIssues.add(id));
    });
    if (seenIssues.size > 0) {
      html += `<h4 style="margin:14px 0 8px;color:var(--primary);">${escHtml(t('modalVerbatimTitle'))}</h4>`;
      seenIssues.forEach(id => {
        const iss = bankAll.find(x => x.id === id);
        if (!iss) return;
        const txt = iss.text[lang] || iss.text.fa;
        const numLbl = iss.num[lang] || iss.num.fa;
        html += `<details class="issue-acc"><summary>${escHtml(numLbl)}</summary><div class="issue-txt">${escHtml(txt)}</div></details>`;
      });
    }
    const modalBody = document.getElementById('refModalBody');
    modalBody.innerHTML = html;
    document.getElementById('refModal').classList.add('open');
    modalBody.scrollTop = 0;
    requestAnimationFrame(() => { modalBody.scrollTop = 0; });
  }

  function openSpecificFieldRefModal(fieldRefKey, stepGroupKey) {
    const m = getMarjaId();
    const allGroups = getActiveRulingGroups();
    const stepKeys = String(stepGroupKey || '').split(',').map(s => s.trim()).filter(Boolean);
    const groupObj = stepKeys.length ? (allGroups[stepKeys[0]] || null) : null;
    const titleKey = 'fref_' + fieldRefKey + '_t';
    const descKey = 'fref_' + fieldRefKey + '_d';
    const hasCustom = (function () {
      const all = window.I18N || {};
      const pack = all[state.lang] || all.fa || {};
      const mk = descKey + '_' + m;
      return (mk in pack && pack[mk]) || (descKey in pack && pack[descKey]) || (all.fa && ((mk in all.fa && all.fa[mk]) || (descKey in all.fa && all.fa[descKey])));
    })();
    if (!hasCustom) {
      if (groupObj) openRefModal(stepGroupKey);
      return;
    }
    document.getElementById('refModalTitle').textContent = tMarja(titleKey, m);
    let html = '';
    if (state.lang !== 'fa') {
      html += `<div class="banner banner-info" style="margin-top:0;margin-bottom:12px;">${escHtml(t('translationNotice'))}</div>`;
    }
    html += `<div class="sub-card" style="background:var(--primary-soft);border-color:var(--primary);">
      <p style="white-space:pre-line;line-height:1.9;font-size:0.9rem;">${escHtml(tMarja(descKey, m))}</p>
    </div>`;
    if (groupObj) {
      const btnAttr = stepKeys.length > 1
        ? `data-step-refs="${escHtml(stepGroupKey)}"`
        : `data-ref="${escHtml(stepKeys[0])}"`;
      html += `<div style="text-align:center;margin-top:14px;">
        <button type="button" class="btn btn-sm btn-gold" ${btnAttr}>${escHtml(t('btnShowAllStepIssues'))}</button>
      </div>`;
    }
    const modalBody = document.getElementById('refModalBody');
    modalBody.innerHTML = html;
    document.getElementById('refModal').classList.add('open');
    modalBody.scrollTop = 0;
    requestAnimationFrame(() => { modalBody.scrollTop = 0; });
  }

  function openFieldHelpModal(helpKey) {
    const titleKey = 'help_' + helpKey + '_t';
    const descKey = 'help_' + helpKey + '_d';
    document.getElementById('refModalTitle').textContent = t(titleKey);
    const html = `
      <div class="sub-card" style="background:var(--primary-soft);border-color:var(--primary);">
        <p style="white-space:pre-line;line-height:1.85;font-size:0.9rem;">${escHtml(t(descKey))}</p>
      </div>
      <div style="text-align:center;margin-top:12px;">
        <button type="button" class="btn btn-sm btn-gold" data-ref="gold_fx">${escHtml(t('btnRef'))} (۶۶۸–۶۶۹)</button>
      </div>`;
    const modalBody = document.getElementById('refModalBody');
    modalBody.innerHTML = html;
    document.getElementById('refModal').classList.add('open');
    modalBody.scrollTop = 0;
  }

  function closeRefModal() {
    document.getElementById('refModal').classList.remove('open');
  }

  // ==================== FEEDBACK (HIDDEN EMAIL VIA GOOGLE APPS SCRIPT) ====================
  function renderFeedbackHistory() {
    const wrap = document.getElementById('fbHistoryWrap');
    const list = document.getElementById('fbHistoryList');
    if (!state.feedback.length) { wrap.classList.add('hidden'); return; }
    wrap.classList.remove('hidden');
    const fbCatKeys = { bug: 'fbCatBug', fiqh: 'fbCatFiqh', feature: 'fbCatFeature', ui: 'fbCatUI', payment: 'fbCatPayment', access_pwa: 'fbCatAccessPwa', other: 'fbCatOther' };
    const fbSecKeys = { general: 'fbSecGeneral', step1: 'fbSecStep1', step2: 'fbSecStep2', step3: 'fbSecStep3', step4: 'fbSecStep4', step5: 'fbSecStep5', step6: 'fbSecStep6', gold: 'fbSecGold', bank: 'tabBank', sharia_ai: 'fbSecShariaAi', hadiths: 'fbSecHadiths', ledger: 'fbSecLedger', faq: 'fbSecFaq', support: 'fbSecSupport', seo_pages: 'fbSecSeoPages' };
    list.innerHTML = state.feedback.map(fb => {
      const cLbl = fbCatKeys[fb.cat] ? t(fbCatKeys[fb.cat]) : (fb.cat || '');
      const sLbl = fbSecKeys[fb.sec] ? t(fbSecKeys[fb.sec]) : (fb.sec || '');
      return `
      <div class="item-card" style="padding:10px 12px;">
        <div class="item-card-top" style="margin-bottom:6px;flex-wrap:wrap;gap:6px;">
          <span class="badge ${fb.status === 'sent' ? 'badge-fatwa' : 'badge-ihtiyat'}">${escHtml(fb.status === 'sent' ? t('fbStatusSent') : t('fbStatusPending'))}</span>
          ${cLbl ? `<span class="badge badge-exempt">${escHtml(cLbl)}</span>` : ''}
          ${sLbl ? `<span class="badge badge-exempt">${escHtml(sLbl)}</span>` : ''}
          <span style="font-size:0.78rem;color:var(--text-muted);">${escHtml(fb.date)}</span>
          ${fb.status !== 'sent' ? `<button type="button" class="btn btn-sm btn-primary" data-retry-fb="${fb.id}">${escHtml(t('fbRetryBtn'))}</button>` : ''}
        </div>
        <p style="font-size:0.84rem;">${escHtml(fb.msg)}</p>
      </div>`;
    }).join('');
  }

  async function sendFeedbackRecord(rec) {
    if (!FEEDBACK_SCRIPT_URL || !FEEDBACK_SCRIPT_URL.trim()) return 'unconfigured';
    try {
      await fetch(FEEDBACK_SCRIPT_URL.trim(), {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          category: rec.cat,
          section: rec.sec,
          language: state.lang,
          name: rec.name || '',
          contact: rec.contact || '',
          message: rec.msg
        })
      });
      return 'sent';
    } catch (e) {
      return 'offline';
    }
  }

  function scaleProfileMoney(p, factor) {
    const moneyKeys = ['prevBase','cashBank','subsidyUnwithdrawn','consumables','unusedItems','hajjDeposit','khExemptGifts','khSanavat','khRaddMazalim','khHalfSubsidy','mkSubsidy','mkJusticeShares','mkGiftsPrizes','mkRetirement','mkLifeInsProfit','mkHajjExempt','rahnEssentialExempt','unexpectedInherit','poorSadaqah','organSale','maunahSold','maunahUnused','bankProfitDef','bankProfitTemp','bankNoWakalah','stockDelayedVal','basicCapitalExempt','jabrLoss','jabrSpent','jabrCross','recCollectible','recDelayed','recDelayedCashVal','rahnAmount','famPast','famCurr','halalHaram','goldMithqalPrice','silverMithqalPrice','mineVal','mineGypsum','treasureVal','divingVal','divingTool'];
    moneyKeys.forEach(k => { if (num(p.form[k]) > 0) p.form[k] = Math.round(num(p.form[k]) * factor * 100) / 100; });
    if (!p.form.cryptoInUsd && num(p.form.cryptoVal) > 0) {
      p.form.cryptoVal = Math.round(num(p.form.cryptoVal) * factor * 100) / 100;
    }
    p.form.assets.forEach(a => {
      if (supportsRialOverride(a.cat) && a.inRial) return;
      a.baseVal = num(a.baseVal) * factor;
      a.currVal = num(a.currVal) * factor;
    });
    p.form.debts.forEach(d => { d.amount = num(d.amount) * factor; d.goldRate = num(d.goldRate) * factor; d.assetCurr = num(d.assetCurr) * factor; d.totalOrig = num(d.totalOrig) * factor; d.paidThisYear = num(d.paidThisYear) * factor; });
    p.form.suspicious.forEach(s => { s.buyPrice = num(s.buyPrice) * factor; s.currPrice = num(s.currPrice) * factor; });
    p.gold.rateNow = num(p.gold.rateNow) * factor;
    p.gold.currCapital = num(p.gold.currCapital) * factor;
  }

  // ==================== EVENTS ====================
  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('marjaPills').addEventListener('click', e => {
      const btn = e.target.closest('button[data-marja]');
      if (!btn) return;
      const newMarja = btn.getAttribute('data-marja');
      const p = getProfile();
      if (p.marja === newMarja) return;
      const hasData = hasEnteredFinancialData(p);
      if (hasData && !confirm(t('confirmChangeMarja'))) return;
      const prevForm = p.form || defaultForm();
      p.marja = newMarja;
      const fresh = defaultForm();
      if (!hasData) {
        // Preserve Step 1 identity & year info when no financial amounts were entered
        ['fullName', 'ownerType', 'minorExemptTaqleed', 'empType', 'khumsHistory', 'yearName', 'calType', 'khumsDate'].forEach(k => {
          if (prevForm[k] !== undefined) fresh[k] = prevForm[k];
        });
      }
      p.form = fresh;
      editingLedgerId = null;
      editingLedgerSourceProfileId = null;
      editingBackupForm = null;
      editingBackupMarja = null;
      editingBackupCurrency = null;
      editingBackupUseToman = null;
      saveState();
      resetBankFiltersToDefault();
      applyLangThemeMode();
      if (hasData) {
        switchTab('calc', true);
        switchStep(1, true);
      }
      showToast(t('toastMarjaChanged'));
    });

    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState(); applyLangThemeMode();
    });

    // Quick search magnifying glass moved exclusively into the Issues Bank tab

    const langMenu = document.getElementById('langMenu');
    const langBtn = document.getElementById('langToggleBtn');
    const setLangMenuOpen = isOpen => {
      langMenu.classList.toggle('open', isOpen);
      langBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    };
    langBtn.addEventListener('click', e => {
      e.stopPropagation();
      setLangMenuOpen(!langMenu.classList.contains('open'));
    });
    langMenu.addEventListener('click', e => {
      e.stopPropagation();
      const btn = e.target.closest('button[data-lang]');
      if (!btn) return;
      state.lang = btn.getAttribute('data-lang');
      setLangMenuOpen(false);
      saveState(); applyLangThemeMode();
    });
    document.addEventListener('click', () => setLangMenuOpen(false));

    // Currency dropdown (IRR + international + PKR + INR + CUSTOM)
    document.getElementById('currencySelect').addEventListener('change', e => {
      const p = getProfile();
      p.currency = e.target.value;
      if (p.currency !== 'IRR') p.useToman = false;
      saveState(); applyLangThemeMode();
      if (p.currency === 'CUSTOM') {
        const ci = document.getElementById('customCurrencyName');
        if (ci) ci.focus();
      }
    });
    const custCurrInp = document.getElementById('customCurrencyName');
    if (custCurrInp) {
      custCurrInp.addEventListener('input', e => {
        const p = getProfile();
        p.customCurrencyName = e.target.value.trim();
        saveState();
        updateAllAssetPreviews();
        (p.form.debts || []).forEach((_, idx) => updateDebtCardPreview(idx));
        renderGoldModule();
        renderLedger();
        refreshCalculations();
        updateAllNumWords();
      });
    }

    // Global Rial <-> Toman checkbox in Step 1
    document.getElementById('useTomanCheck').addEventListener('change', e => {
      const p = getProfile();
      const newToman = !!e.target.checked;
      const hasAnyValue = num(p.form.cashBank) > 0 || num(p.form.prevBase) > 0 || (p.form.assets && p.form.assets.length > 0);
      if (hasAnyValue && confirm(t('currencyConvertPrompt'))) {
        scaleProfileMoney(p, newToman ? 0.1 : 10);
      }
      p.useToman = newToman;
      saveState(); applyLangThemeMode();
    });

    // Simple / Comprehensive Mode Switch
    document.querySelectorAll('.mode-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        state.mode = btn.getAttribute('data-mode');
        saveState(); applyLangThemeMode();
      });
    });

    // Multi-Profile Actions (Simultaneous Ledger + Step 6 Target Selector)
    function createNewProfilePrompt(selectForSave) {
      const name = prompt(t('promptNewProfile'));
      if (!name || !name.trim()) return null;
      const np = createProfile(name.trim(), false);
      state.profiles.push(np);
      if (selectForSave) selectedSaveProfileId = np.id;
      collapsedProfileIds.delete(np.id);
      saveState();
      renderProfiles();
      renderLedger();
      showToast(t('toastProfileCreated').replace('{name}', np.name));
      return np;
    }

    function renameProfileById(profId) {
      const target = state.profiles.find(p => p.id === profId);
      if (!target) return;
      const nn = prompt(t('promptRenameProfile'), getProfileDisplayName(target));
      if (!nn || !nn.trim()) return;
      target.name = nn.trim();
      target.isDefaultName = false;
      saveState();
      renderProfiles();
      renderLedger();
      updateEditModeUI();
      showToast(t('toastProfileRenamed').replace('{name}', target.name));
    }

    function deleteProfileById(profId) {
      if (state.profiles.length <= 1) { alert(t('alertLastProfile')); return; }
      const target = state.profiles.find(p => p.id === profId);
      if (!target) return;
      const recCount = (target.ledger || []).length;
      const msg = t('confirmDeleteProfileNamed')
        .replace('{name}', getProfileDisplayName(target))
        .replace('{n}', String(recCount));
      if (!confirm(msg)) return;
      const deletedName = getProfileDisplayName(target);
      state.profiles = state.profiles.filter(p => p.id !== profId);
      if (state.activeProfileId === profId) state.activeProfileId = state.profiles[0].id;
      if (selectedSaveProfileId === profId) selectedSaveProfileId = state.profiles[0].id;
      if (editingLedgerSourceProfileId === profId) {
        editingLedgerId = null;
        editingLedgerSourceProfileId = null;
        editingBackupForm = null;
        editingBackupMarja = null;
      }
      collapsedProfileIds.delete(profId);
      saveState();
      renderProfiles();
      renderLedger();
      updateEditModeUI();
      showToast(t('toastProfileDeleted').replace('{name}', deletedName));
    }

    document.getElementById('btnNewProfile').addEventListener('click', () => createNewProfilePrompt(false));
    document.getElementById('saveTargetProfileSelect').addEventListener('change', e => {
      selectedSaveProfileId = e.target.value;
      const printProfEl = document.getElementById('printProfileName');
      if (printProfEl) printProfEl.textContent = getProfileDisplayName(getProfileById(selectedSaveProfileId));
    });
    document.getElementById('btnStep6NewProfile').addEventListener('click', () => createNewProfilePrompt(true));
    document.getElementById('btnStep6RenameProfile').addEventListener('click', () => {
      const sel = document.getElementById('saveTargetProfileSelect');
      renameProfileById((sel && sel.value) || selectedSaveProfileId || getProfile().id);
    });

    // Tabs & Stepper
    document.querySelectorAll('.tab-btn').forEach(btn => btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      switchTab(targetTab);
      if (targetTab === 'calc') switchStep(1, true);
    }));
    document.querySelectorAll('.step-pill').forEach(btn => btn.addEventListener('click', () => switchStep(btn.getAttribute('data-step'))));
    document.getElementById('btnPrevStep').addEventListener('click', () => {
      let prev = state.activeStep - 1;
      if (state.mode === 'simple' && prev === 5) prev = 4;
      switchStep(prev);
    });
    document.getElementById('btnNextStep').addEventListener('click', () => {
      let next = state.activeStep + 1;
      if (state.mode === 'simple' && next === 5) next = 6;
      switchStep(next);
    });
    document.getElementById('btnResetForm').addEventListener('click', () => {
      getProfile().form = defaultForm();
      saveState(); syncFormFromProfile(); renderAssets(); renderDebts(); renderSuspicious();
      refreshCalculations(); updateAllNumWords();
    });
    document.getElementById('btnResetAllIhtiyat').addEventListener('click', () => {
      getProfile().form.ihtiyat = defaultForm().ihtiyat;
      saveState(); syncFormFromProfile(); updateAllAssetPreviews(); refreshCalculations(); showToast(tMarja('toastIhtiyatReset', getMarjaId()));
    });

    // Issues Bank search & filter listeners
    document.getElementById('bankSearchInput').addEventListener('input', renderBank);
    document.getElementById('bankCatFilter').addEventListener('change', renderBank);
    document.getElementById('bankTypeFilter').addEventListener('change', renderBank);
    const hSearch = document.getElementById('hadithSearchInput');
    if (hSearch) hSearch.addEventListener('input', renderHadiths);


    // Delegated Input Handler (with live thousand-separator formatting & digit normalization)
    document.addEventListener('input', e => {
      const el = e.target;
      const isMoney = el.hasAttribute('data-money');
      const parsedVal = isMoney ? formatLiveMoneyInput(el) : (el.getAttribute('inputmode') === 'decimal' ? num(el.value) : el.value);

      if (el.hasAttribute('data-bind')) {
        const bKey = el.getAttribute('data-bind');
        getProfile().form[bKey] = parsedVal;
        saveState();
        if (bKey === 'inflationRate') updateAllAssetPreviews();
        refreshCalculations(); updateAllNumWords();
      } else if (el.hasAttribute('data-gold-bind')) {
        getProfile().gold[el.getAttribute('data-gold-bind')] = parsedVal;
        saveState(); renderGoldModule(); updateAllNumWords();
      } else if (el.id === 'goldPrevMoney' || el.id === 'goldPrevRate') {
        const pm = num(document.getElementById('goldPrevMoney').value);
        const pr = num(document.getElementById('goldPrevRate').value);
        if (pm > 0 && pr > 0) {
          const derived = Number((pm / pr).toFixed(4));
          getProfile().gold.prevUnits = derived;
          document.getElementById('goldPrevUnits').value = derived;
          saveState(); renderGoldModule();
        }
        updateAllNumWords();
      } else if (el.id === 'manBase' || el.id === 'manPaid' || el.id === 'manContDebt' || el.id === 'manCryptoUsd') {
        updateAllNumWords();
      } else if (el.classList.contains('asset-inp')) {
        const idx = Number(el.closest('[data-asset-idx]').getAttribute('data-asset-idx'));
        getProfile().form.assets[idx][el.getAttribute('data-field')] = parsedVal;
        saveState(); updateAssetCardPreview(idx); updateDynamicInputWords(el); refreshCalculations();
      } else if (el.classList.contains('debt-inp')) {
        const idx = Number(el.closest('[data-debt-idx]').getAttribute('data-debt-idx'));
        getProfile().form.debts[idx][el.getAttribute('data-field')] = parsedVal;
        saveState(); updateDebtCardPreview(idx); updateDynamicInputWords(el); refreshCalculations();
      } else if (el.classList.contains('susp-inp')) {
        const idx = Number(el.closest('[data-susp-idx]').getAttribute('data-susp-idx'));
        getProfile().form.suspicious[idx][el.getAttribute('data-field')] = parsedVal;
        saveState(); updateDynamicInputWords(el); refreshCalculations();
      }
    });

    document.addEventListener('change', e => {
      const el = e.target;
      if (el.hasAttribute('data-bind') && el.tagName === 'SELECT') {
        const bKey = el.getAttribute('data-bind');
        getProfile().form[bKey] = el.value;
        saveState(); updateConditionalVisibility();
        if (bKey === 'inflationMode') renderAssets();
        refreshCalculations();
      } else if (el.hasAttribute('data-bind-check')) {
        getProfile().form[el.getAttribute('data-bind-check')] = !!el.checked;
        saveState(); updateConditionalVisibility(); refreshCalculations(); updateAllNumWords();
      } else if (el.hasAttribute('data-ihtiyat')) {
        const ihKey = el.getAttribute('data-ihtiyat');
        getProfile().form.ihtiyat[ihKey] = el.value;
        saveState();
        if (ihKey === 'inflation') updateAllAssetPreviews();
        refreshCalculations();
      } else if (el.hasAttribute('data-gold-bind') && el.tagName === 'SELECT') {
        getProfile().gold[el.getAttribute('data-gold-bind')] = el.value;
        saveState(); renderGoldModule();
      } else if (el.classList.contains('asset-check')) {
        const idx = Number(el.closest('[data-asset-idx]').getAttribute('data-asset-idx'));
        getProfile().form.assets[idx][el.getAttribute('data-field')] = !!el.checked;
        saveState(); renderAssets(); refreshCalculations();
      } else if (el.classList.contains('asset-inp') && el.tagName === 'SELECT') {
        const idx = Number(el.closest('[data-asset-idx]').getAttribute('data-asset-idx'));
        const fKey = el.getAttribute('data-field');
        const assetObj = getProfile().form.assets[idx];
        assetObj[fKey] = el.value;
        if (fKey === 'cat') {
          assetObj.useUnitCalc = isAutoUnitCat(el.value);
          if (!assetObj.useFee) {
            if (el.value === 'stock') assetObj.feeRate = 1.25;
            else if (el.value === 'metalFund') assetObj.feeRate = 0.24;
            else if (el.value === 'gold') assetObj.feeRate = 1;
          }
        }
        saveState();
        if (fKey === 'cat' || fKey === 'source') renderAssets();
        else updateAssetCardPreview(idx);
        refreshCalculations();
      } else if (el.classList.contains('debt-inp') && el.getAttribute('data-field') === 'type') {
        const idx = Number(el.closest('[data-debt-idx]').getAttribute('data-debt-idx'));
        getProfile().form.debts[idx].type = el.value;
        saveState(); renderDebts(); refreshCalculations();
      } else if (el.classList.contains('susp-inp') && el.getAttribute('data-field') === 'type') {
        const idx = Number(el.closest('[data-susp-idx]').getAttribute('data-susp-idx'));
        getProfile().form.suspicious[idx].type = el.value;
        saveState(); renderSuspicious(); refreshCalculations();
      } else if (el.classList.contains('ledger-move-select')) {
        const recId = el.getAttribute('data-move-rec');
        const fromProfId = el.getAttribute('data-from-prof');
        const toProfId = el.value;
        moveRecordBetweenProfiles(recId, fromProfId, toProfId);
      }
    });

    // Delegated Clicks
    document.addEventListener('click', async e => {
      const hCatBtn = e.target.closest('[data-hadith-cat]');
      if (hCatBtn) { activeHadithCat = hCatBtn.getAttribute('data-hadith-cat'); renderHadiths(); return; }
      const copySampleBtn = e.target.closest('[data-copy-ai-sample]');
      if (copySampleBtn) {
        const targetEl = document.getElementById(copySampleBtn.getAttribute('data-copy-ai-sample'));
        const txt = targetEl ? (targetEl.textContent || '').trim() : '';
        if (txt) {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(txt).then(() => showToast(t('toastSampleCopied'))).catch(() => showToast(t('toastSampleCopied')));
          } else {
            const ta = document.createElement('textarea');
            ta.value = txt; document.body.appendChild(ta); ta.select();
            try { document.execCommand('copy'); } catch (err) {}
            document.body.removeChild(ta);
            showToast(t('toastSampleCopied'));
          }
        }
        return;
      }
      const copyHBtn = e.target.closest('[data-copy-hadith]');
      if (copyHBtn) { copyHadithById(copyHBtn.getAttribute('data-copy-hadith')); return; }
      const fCatBtn = e.target.closest('[data-faq-cat]');
      if (fCatBtn) { activeFaqCat = fCatBtn.getAttribute('data-faq-cat'); renderFaq(); return; }
      const stepRefsBtn = e.target.closest('[data-step-refs]');
      if (stepRefsBtn) { openStepOverviewModal(stepRefsBtn.getAttribute('data-step-refs'), stepRefsBtn.getAttribute('data-step-title') || ''); return; }

      const fRefBtn = e.target.closest('[data-field-ref]');
      if (fRefBtn) { openSpecificFieldRefModal(fRefBtn.getAttribute('data-field-ref'), fRefBtn.getAttribute('data-parent-ref') || ''); return; }

      const helpBtn = e.target.closest('[data-field-help]');
      if (helpBtn) { openFieldHelpModal(helpBtn.getAttribute('data-field-help')); return; }

      const refBtn = e.target.closest('[data-ref]');
      if (refBtn) { openRefModal(refBtn.getAttribute('data-ref')); return; }

      const delAsset = e.target.closest('[data-del-asset]');
      if (delAsset) { getProfile().form.assets.splice(Number(delAsset.getAttribute('data-del-asset')), 1); saveState(); renderAssets(); refreshCalculations(); return; }
      const delDebt = e.target.closest('[data-del-debt]');
      if (delDebt) { getProfile().form.debts.splice(Number(delDebt.getAttribute('data-del-debt')), 1); saveState(); renderDebts(); refreshCalculations(); return; }
      const delSusp = e.target.closest('[data-del-susp]');
      if (delSusp) { getProfile().form.suspicious.splice(Number(delSusp.getAttribute('data-del-susp')), 1); saveState(); renderSuspicious(); refreshCalculations(); return; }
      const toggleProf = e.target.closest('[data-toggle-profile]');
      if (toggleProf) {
        const pid = toggleProf.getAttribute('data-toggle-profile');
        if (collapsedProfileIds.has(pid)) collapsedProfileIds.delete(pid);
        else collapsedProfileIds.add(pid);
        renderLedger();
        return;
      }
      const renameProfBtn = e.target.closest('[data-rename-profile]');
      if (renameProfBtn) { renameProfileById(renameProfBtn.getAttribute('data-rename-profile')); return; }
      const deleteProfBtn = e.target.closest('[data-delete-profile]');
      if (deleteProfBtn) { deleteProfileById(deleteProfBtn.getAttribute('data-delete-profile')); return; }

      const intBtn = e.target.closest('[data-intermediary-open]');
      if (intBtn) { openIntermediaryModal(); return; }
      const carryBtn = e.target.closest('[data-carry-ledger]');
      if (carryBtn) { carryForwardRecord(carryBtn.getAttribute('data-carry-ledger'), carryBtn.getAttribute('data-prof-id')); return; }
      const xlsxLedger = e.target.closest('[data-xlsx-ledger]');
      if (xlsxLedger) {
        const found = findRecordAcrossProfiles(xlsxLedger.getAttribute('data-xlsx-ledger'), xlsxLedger.getAttribute('data-prof-id'));
        if (found) exportReportXlsxForProfile(buildProfileFromLedgerRecord(found.record, found.profile));
        return;
      }
      const pdfLedger = e.target.closest('[data-pdf-ledger]');
      if (pdfLedger) {
        const found = findRecordAcrossProfiles(pdfLedger.getAttribute('data-pdf-ledger'), pdfLedger.getAttribute('data-prof-id'));
        if (found) printReportForLedgerRecord(found.record, found.profile);
        return;
      }
      const editLedger = e.target.closest('[data-edit-ledger]');
      if (editLedger) {
        const recId = editLedger.getAttribute('data-edit-ledger');
        const profId = editLedger.getAttribute('data-prof-id');
        const found = findRecordAcrossProfiles(recId, profId);
        if (!found) return;
        const rec = found.record;
        const ownerProf = found.profile;

        // If record has no full formSnapshot (e.g. manual year or gold-module record), edit directly in manualYearForm so zero figures are altered!
        if (!rec.formSnapshot || typeof rec.formSnapshot !== 'object') {
          editingRecordId = rec.id;
          editingRecordSourceProfileId = ownerProf.id;
          renderProfiles();
          const manProfSel = document.getElementById('manTargetProfile');
          if (manProfSel) manProfSel.value = ownerProf.id;
          document.getElementById('manualYearFormTitle').textContent = t('editYearTitle');
          document.getElementById('btnSaveManualYear').textContent = t('editYearSave');
          document.getElementById('manYearName').value = rec.yearName || '';
          document.getElementById('manYearDate').value = rec.khumsDate || '';
          document.getElementById('manPayMethod').value = rec.payMethod || 'cash20';
          document.getElementById('manBase').value = fmtInputMoney(rec.newBase);
          document.getElementById('manPaid').value = fmtInputMoney(rec.khumsPaid);
          document.getElementById('manContDebt').value = fmtInputMoney(rec.contDebtCarry);
          document.getElementById('manCryptoUsd').value = fmtInputMoney(rec.cryptoUsdKhums);
          document.getElementById('manNotes').value = rec.notes || '';
          const formEl = document.getElementById('manualYearForm');
          formEl.classList.remove('hidden');
          formEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          return;
        }

        const p = getProfile();
        if (!confirm(t('confirmEditLedger'))) return;
        if (!editingLedgerId) {
          editingBackupForm = JSON.parse(JSON.stringify(p.form));
          editingBackupMarja = p.marja;
          editingBackupCurrency = p.currency;
          editingBackupCustomCurrency = p.customCurrencyName || '';
          editingBackupUseToman = !!p.useToman;
        }
        editingLedgerId = rec.id;
        editingLedgerSourceProfileId = ownerProf.id;
        selectedSaveProfileId = ownerProf.id;
        if (rec.marja && ['sistani', 'khamenei', 'makarem'].includes(rec.marja)) p.marja = rec.marja;
        if (rec.currency && (rec.currency === 'CUSTOM' || CURRENCIES[rec.currency])) p.currency = rec.currency;
        if (rec.customCurrencyName !== undefined) p.customCurrencyName = rec.customCurrencyName || '';
        if (rec.useToman !== undefined) p.useToman = p.currency === 'IRR' ? !!rec.useToman : false;

        const snap = JSON.parse(JSON.stringify(rec.formSnapshot));
        p.form = Object.assign(defaultForm(), snap);
        p.form.ihtiyat = Object.assign(defaultForm().ihtiyat, snap.ihtiyat || {});
        p.form.assets = Array.isArray(snap.assets) ? snap.assets : [];
        p.form.debts = Array.isArray(snap.debts) ? snap.debts : [];
        p.form.suspicious = Array.isArray(snap.suspicious) ? snap.suspicious : [];
        if (rec.yearName) p.form.yearName = rec.yearName;

        saveState();
        applyLangThemeMode();
        updateEditModeUI();
        switchTab('calc', true);
        switchStep(1, true);
        showToast(t('toastEditModeStarted'));
        return;
      }
      const delLedger = e.target.closest('[data-del-ledger]');
      if (delLedger) {
        const delId = delLedger.getAttribute('data-del-ledger');
        const profId = delLedger.getAttribute('data-prof-id');
        const found = findRecordAcrossProfiles(delId, profId);
        if (!found) return;
        const yrLabel = (found.record && found.record.yearName) ? found.record.yearName : '—';
        if (!confirm(t('confirmDeleteLedger').replace('{year}', yrLabel))) return;
        found.profile.ledger.splice(found.index, 1);
        if (editingLedgerId === delId) {
          editingLedgerId = null;
          editingLedgerSourceProfileId = null;
          editingBackupForm = null;
          editingBackupMarja = null;
          updateEditModeUI();
        }
        saveState(); renderLedger(); showToast(t('toastDeletedLedger')); return;
      }
      const retryFb = e.target.closest('[data-retry-fb]');
      if (retryFb) {
        const rec = state.feedback.find(x => x.id === retryFb.getAttribute('data-retry-fb'));
        if (!rec) return;
        const st = await sendFeedbackRecord(rec);
        if (st === 'sent') { rec.status = 'sent'; saveState(); renderFeedbackHistory(); showToast(t('fbSentOk')); }
        else showToast(st === 'unconfigured' ? t('fbNotConfigured') : t('fbSavedOffline'));
      }
    });

    function focusFirstCardInput(containerId) {
      const firstInp = document.querySelector('#' + containerId + ' .item-card:first-child input[data-field="name"]');
      if (firstInp) firstInp.focus();
    }

    document.getElementById('btnAddAsset').addEventListener('click', () => {
      const p = getProfile();
      const defaultInRial = (p.currency === 'IRR' && !!p.useToman);
      p.form.assets.unshift({ name: '', cat: 'stock', qty: '', useUnitCalc: true, inRial: defaultInRial, useFee: false, feeRate: 1.25, source: 'khumsBought', usage: 'trade', baseVal: 0, currVal: 0, lossIsMainBusiness: false, customInflationRate: '' });
      saveState(); renderAssets(); focusFirstCardInput('assetsContainer');
    });
    document.getElementById('btnAddDebt').addEventListener('click', () => {
      getProfile().form.debts.unshift({ name: '', type: 'nonCont', amount: 0, goldQty: 0, goldRate: 0, assetCurr: 0, totalOrig: 0, paidThisYear: 0 });
      saveState(); renderDebts(); focusFirstCardInput('debtsContainer');
    });
    document.getElementById('btnAddSusp').addEventListener('click', () => {
      getProfile().form.suspicious.unshift({ name: '', type: '740', buyPrice: 0, currPrice: 0, probSalgasht: 50, probPersonal: 20, probTaxable: 50, note: '' });
      saveState(); renderSuspicious(); focusFirstCardInput('suspContainer');
    });

    document.getElementById('btnCancelEditLedger').addEventListener('click', () => {
      const p = getProfile();
      if (editingBackupForm) p.form = editingBackupForm;
      if (editingBackupMarja) p.marja = editingBackupMarja;
      if (editingBackupCurrency && (editingBackupCurrency === 'CUSTOM' || CURRENCIES[editingBackupCurrency])) p.currency = editingBackupCurrency;
      if (editingBackupCustomCurrency !== null) p.customCurrencyName = editingBackupCustomCurrency;
      if (editingBackupUseToman !== null) p.useToman = p.currency === 'IRR' ? !!editingBackupUseToman : false;
      editingLedgerId = null;
      editingLedgerSourceProfileId = null;
      editingBackupForm = null;
      editingBackupMarja = null;
      editingBackupCurrency = null;
      editingBackupCustomCurrency = null;
      editingBackupUseToman = null;
      selectedSaveProfileId = p.id;
      saveState();
      applyLangThemeMode();
      updateEditModeUI();
      showToast(t('toastEditModeCancelled'));
    });

    document.getElementById('btnTransferGold').addEventListener('click', () => {
      const p = getProfile(), g = p.gold, rate = num(g.rateNow);
      const currU = rate > 0 ? num(g.currCapital) / rate : 0;
      const kU = Math.max(0, currU - num(g.prevUnits)) * 0.2;
      const line = `[${t('tabGold')}: ${g.unit} | ${t('goldKhumsUnitsRes')}: ${fmtNum(kU, 3)} | ${t('goldKhumsMoneyRes')}: ${fmtMoney(kU * rate)}]`;
      p.form.notes = p.form.notes ? (p.form.notes + ' — ' + line) : line;
      saveState(); syncFormFromProfile(); showToast(t('toastGoldCopied'));
    });

    document.getElementById('btnSaveGoldToLedger').addEventListener('click', () => {
      const activeP = getProfile(), g = activeP.gold, rate = num(g.rateNow);
      const p = getProfileById(selectedSaveProfileId || activeP.id);
      collapsedProfileIds.delete(p.id);
      const currU = rate > 0 ? num(g.currCapital) / rate : 0;
      const growth = Math.max(0, currU - num(g.prevUnits));
      const kU = growth * 0.2;
      const khumsMoney = kU * rate;
      const uSel = document.getElementById('goldUnit');
      const uTxt = uSel.options[uSel.selectedIndex] ? uSel.options[uSel.selectedIndex].textContent : g.unit;
      const note = `${t('tabGold')} (${uTxt}) | ${t('goldCurrUnitsRes')}: ${fmtNum(currU, 3)} | ${t('goldGrowthUnitsRes')}: ${fmtNum(growth, 3)} | ${t('goldKhumsUnitsRes')}: ${fmtNum(kU, 3)}`;
      p.ledger.unshift({
        id: 'rec_' + Date.now(),
        marja: getMarjaId(p),
        yearName: makeUniqueYearName((p.form.yearName || new Date().getFullYear().toString()) + ' (' + uTxt + ')', p.ledger, null).name,
        fullName: (p.form.fullName || '').trim(),
        khumsDate: p.form.khumsDate || formatTodayByCalType(p.form.calType, state.lang),
        calType: p.form.calType || 'shamsi',
        currency: p.currency,
        customCurrencyName: p.currency === 'CUSTOM' ? (p.customCurrencyName || '') : '',
        useToman: !!p.useToman,
        payMethod: 'cash20',
        totalAdd: growth * rate,
        totalDeduct: 0,
        netTaxable: growth * rate,
        khumsPaid: khumsMoney,
        imam: khumsMoney / 2,
        sadat: khumsMoney / 2,
        cryptoUsdKhums: 0,
        newBase: Math.max(0, num(g.currCapital) - khumsMoney),
        contDebtCarry: 0,
        assets: [],
        detailsSummary: note,
        notes: note
      });
      saveState(); renderLedger(); showToast(t('toastGoldSavedLedger'));
    });

    // ==================== PURE-JS NATIVE STYLED EXCEL (.XLSX) ENGINE ====================
    const CRC32_TABLE = (function () {
      const tbl = new Uint32Array(256);
      for (let i = 0; i < 256; i++) {
        let c = i;
        for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
        tbl[i] = c >>> 0;
      }
      return tbl;
    })();

    function crc32Bytes(bytes) {
      let crc = 0xFFFFFFFF;
      for (let i = 0; i < bytes.length; i++) crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
      return (crc ^ 0xFFFFFFFF) >>> 0;
    }

    function encodeUtf8(str) {
      if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(str);
      const out = [];
      for (let i = 0; i < str.length; i++) {
        let cp = str.charCodeAt(i);
        if (cp < 0x80) out.push(cp);
        else if (cp < 0x800) out.push(0xC0 | (cp >> 6), 0x80 | (cp & 0x3F));
        else if (cp >= 0xD800 && cp <= 0xDBFF && i + 1 < str.length) {
          const next = str.charCodeAt(++i);
          cp = 0x10000 + (((cp & 0x3FF) << 10) | (next & 0x3FF));
          out.push(0xF0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3F), 0x80 | ((cp >> 6) & 0x3F), 0x80 | (cp & 0x3F));
        } else {
          out.push(0xE0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3F), 0x80 | (cp & 0x3F));
        }
      }
      return new Uint8Array(out);
    }

    function buildStoreZip(fileList) {
      const localParts = [];
      const centralParts = [];
      let offset = 0;
      fileList.forEach(item => {
        const nameBytes = encodeUtf8(item.name);
        const dataBytes = encodeUtf8(item.content);
        const crc = crc32Bytes(dataBytes);
        const len = dataBytes.length;

        const lh = new Uint8Array(30 + nameBytes.length);
        const lv = new DataView(lh.buffer);
        lv.setUint32(0, 0x04034B50, true);
        lv.setUint16(4, 20, true);
        lv.setUint16(6, 0x0800, true);
        lv.setUint16(8, 0, true);
        lv.setUint16(10, 0, true);
        lv.setUint16(12, 0x5421, true);
        lv.setUint32(14, crc, true);
        lv.setUint32(18, len, true);
        lv.setUint32(22, len, true);
        lv.setUint16(26, nameBytes.length, true);
        lv.setUint16(28, 0, true);
        lh.set(nameBytes, 30);
        localParts.push(lh, dataBytes);

        const ch = new Uint8Array(46 + nameBytes.length);
        const cv = new DataView(ch.buffer);
        cv.setUint32(0, 0x02014B50, true);
        cv.setUint16(4, 20, true);
        cv.setUint16(6, 20, true);
        cv.setUint16(8, 0x0800, true);
        cv.setUint16(10, 0, true);
        cv.setUint16(12, 0, true);
        cv.setUint16(14, 0x5421, true);
        cv.setUint32(16, crc, true);
        cv.setUint32(20, len, true);
        cv.setUint32(24, len, true);
        cv.setUint16(28, nameBytes.length, true);
        cv.setUint16(30, 0, true);
        cv.setUint16(32, 0, true);
        cv.setUint16(34, 0, true);
        cv.setUint16(36, 0, true);
        cv.setUint32(38, 0, true);
        cv.setUint32(42, offset, true);
        ch.set(nameBytes, 46);
        centralParts.push(ch);

        offset += lh.length + dataBytes.length;
      });

      const centralSize = centralParts.reduce((s, b) => s + b.length, 0);
      const eocd = new Uint8Array(22);
      const ev = new DataView(eocd.buffer);
      ev.setUint32(0, 0x06054B50, true);
      ev.setUint16(4, 0, true);
      ev.setUint16(6, 0, true);
      ev.setUint16(8, fileList.length, true);
      ev.setUint16(10, fileList.length, true);
      ev.setUint32(12, centralSize, true);
      ev.setUint32(16, offset, true);
      ev.setUint16(20, 0, true);

      const totalLen = offset + centralSize + 22;
      const out = new Uint8Array(totalLen);
      let pos = 0;
      localParts.forEach(b => { out.set(b, pos); pos += b.length; });
      centralParts.forEach(b => { out.set(b, pos); pos += b.length; });
      out.set(eocd, pos);
      return out;
    }

    function xmlEsc(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;')
        .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '');
    }

    function colLetter(idx) {
      let s = '', n = idx + 1;
      while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); }
      return s;
    }

    function sanitizeSheetName(name, fallbackIdx) {
      const clean = String(name || ('Sheet' + fallbackIdx)).replace(/[\\/*?:[\]]/g, ' ').trim();
      return (clean || ('Sheet' + fallbackIdx)).slice(0, 31);
    }

    function buildStylesXml(isRtl) {
      const textAlign = isRtl ? 'right' : 'left';
      return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
        '<numFmts count="3">' +
          '<numFmt numFmtId="164" formatCode="#,##0"/>' +
          '<numFmt numFmtId="165" formatCode="#,##0.##"/>' +
          '<numFmt numFmtId="166" formatCode="0.0&quot;%&quot;"/>' +
        '</numFmts>' +
        '<fonts count="8">' +
          '<font><sz val="11"/><color rgb="FF16241F"/><name val="Tahoma"/></font>' +
          '<font><b/><sz val="11"/><color rgb="FF16241F"/><name val="Tahoma"/></font>' +
          '<font><b/><sz val="14"/><color rgb="FFFFFFFF"/><name val="Tahoma"/></font>' +
          '<font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Tahoma"/></font>' +
          '<font><b/><sz val="11"/><color rgb="FF0C5947"/><name val="Tahoma"/></font>' +
          '<font><b/><sz val="11"/><color rgb="FF754C00"/><name val="Tahoma"/></font>' +
          '<font><b/><sz val="11"/><color rgb="FF0C5947"/><name val="Tahoma"/></font>' +
          '<font><i/><sz val="10"/><color rgb="FF566760"/><name val="Tahoma"/></font>' +
        '</fonts>' +
        '<fills count="8">' +
          '<fill><patternFill patternType="none"/></fill>' +
          '<fill><patternFill patternType="gray125"/></fill>' +
          '<fill><patternFill patternType="solid"><fgColor rgb="FF0C5947"/><bgColor indexed="64"/></patternFill></fill>' +
          '<fill><patternFill patternType="solid"><fgColor rgb="FFE6F3EF"/><bgColor indexed="64"/></patternFill></fill>' +
          '<fill><patternFill patternType="solid"><fgColor rgb="FFFCF6E4"/><bgColor indexed="64"/></patternFill></fill>' +
          '<fill><patternFill patternType="solid"><fgColor rgb="FFF8F7F2"/><bgColor indexed="64"/></patternFill></fill>' +
          '<fill><patternFill patternType="solid"><fgColor rgb="FFFFFFFF"/><bgColor indexed="64"/></patternFill></fill>' +
          '<fill><patternFill patternType="solid"><fgColor rgb="FFEDF5FB"/><bgColor indexed="64"/></patternFill></fill>' +
        '</fills>' +
        '<borders count="3">' +
          '<border><left/><right/><top/><bottom/><diagonal/></border>' +
          '<border><left style="thin"><color rgb="FFD5D1C5"/></left><right style="thin"><color rgb="FFD5D1C5"/></right><top style="thin"><color rgb="FFD5D1C5"/></top><bottom style="thin"><color rgb="FFD5D1C5"/></bottom><diagonal/></border>' +
          '<border><left style="thin"><color rgb="FFD5D1C5"/></left><right style="thin"><color rgb="FFD5D1C5"/></right><top style="thin"><color rgb="FF0C5947"/></top><bottom style="medium"><color rgb="FF0C5947"/></bottom><diagonal/></border>' +
        '</borders>' +
        '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
        '<cellXfs count="19">' +
          '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment horizontal="' + textAlign + '" vertical="center" wrapText="1"/></xf>' +
          '<xf numFmtId="0" fontId="2" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>' +
          '<xf numFmtId="0" fontId="4" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>' +
          '<xf numFmtId="0" fontId="4" fillId="3" borderId="2" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="' + textAlign + '" vertical="center" wrapText="1"/></xf>' +
          '<xf numFmtId="0" fontId="3" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>' +
          '<xf numFmtId="0" fontId="0" fillId="6" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="' + textAlign + '" vertical="center" wrapText="1"/></xf>' +
          '<xf numFmtId="0" fontId="0" fillId="5" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="' + textAlign + '" vertical="center" wrapText="1"/></xf>' +
          '<xf numFmtId="164" fontId="0" fillId="6" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
          '<xf numFmtId="164" fontId="0" fillId="5" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
          '<xf numFmtId="164" fontId="4" fillId="3" borderId="2" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
          '<xf numFmtId="0" fontId="5" fillId="4" borderId="2" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="' + textAlign + '" vertical="center" wrapText="1"/></xf>' +
          '<xf numFmtId="164" fontId="5" fillId="4" borderId="2" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
          '<xf numFmtId="0" fontId="1" fillId="7" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="' + textAlign + '" vertical="center" wrapText="1"/></xf>' +
          '<xf numFmtId="164" fontId="6" fillId="7" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
          '<xf numFmtId="165" fontId="0" fillId="6" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
          '<xf numFmtId="165" fontId="5" fillId="4" borderId="2" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
          '<xf numFmtId="0" fontId="4" fillId="3" borderId="2" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>' +
          '<xf numFmtId="0" fontId="7" fillId="5" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="' + textAlign + '" vertical="center" wrapText="1"/></xf>' +
          '<xf numFmtId="166" fontId="1" fillId="6" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
        '</cellXfs>' +
        '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>' +
        '</styleSheet>';
    }

    function buildWorksheetXml(sheet, isRtl, isFirst) {
      const colWidths = (sheet.colWidths || []).slice();
      const rows = sheet.rows || [];
      const merges = [];

      // Auto-expand column widths generously so numbers NEVER show ### and text fits comfortably
      rows.forEach(row => {
        if (row.merge) return;
        (row.cells || []).forEach((cell, cIdx) => {
          const val = (cell && typeof cell === 'object') ? cell.v : cell;
          const isNum = typeof val === 'number' && isFinite(val);
          const str = isNum ? Math.round(val).toLocaleString('en-US') + '   ' : String(val == null ? '' : val);
          const est = isNum ? Math.max(22, str.length + 6) : Math.min(54, Math.max(14, Math.ceil(str.length * 1.18) + 4));
          colWidths[cIdx] = Math.max(colWidths[cIdx] || 18, est);
        });
      });

      const colsXml = colWidths.length
        ? '<cols>' + colWidths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('') + '</cols>'
        : '';

      const rowsXml = rows.map((row, rIdx) => {
        const rowNum = rIdx + 1;
        const cells = row.cells || [];
        let maxLines = 1;
        if (row.merge && cells.length) {
          const totalMergeWidth = colWidths.slice(0, row.merge).reduce((s, w) => s + w, 0) || 60;
          const txt = String((cells[0] && typeof cells[0] === 'object') ? cells[0].v : (cells[0] || ''));
          maxLines = Math.max(1, Math.ceil(txt.length / Math.max(30, totalMergeWidth * 0.85)));
          merges.push(`A${rowNum}:${colLetter(row.merge - 1)}${rowNum}`);
        } else {
          cells.forEach((cell, cIdx) => {
            const val = (cell && typeof cell === 'object') ? cell.v : cell;
            if (typeof val === 'string' && val.length > 0) {
              const cw = colWidths[cIdx] || 20;
              maxLines = Math.max(maxLines, Math.ceil((val.length * 1.12) / Math.max(12, cw - 2)));
            }
          });
        }
        const ht = row.ht || Math.min(96, Math.max(25, maxLines * 19 + 8));

        const cellCount = row.merge ? Math.max(row.merge, cells.length) : cells.length;
        let cellsXml = '';
        for (let cIdx = 0; cIdx < cellCount; cIdx++) {
          const ref = colLetter(cIdx) + rowNum;
          const rawCell = cells[cIdx];
          if (rawCell === undefined || rawCell === null) {
            if (row.merge && cells[0] && typeof cells[0] === 'object' && cells[0].s !== undefined) {
              cellsXml += `<c r="${ref}" s="${cells[0].s}"/>`;
            }
            continue;
          }
          const isObj = typeof rawCell === 'object';
          const val = isObj ? rawCell.v : rawCell;
          const sAttr = (isObj && rawCell.s !== undefined) ? ` s="${rawCell.s}"` : '';
          if (typeof val === 'number' && isFinite(val)) {
            cellsXml += `<c r="${ref}"${sAttr}><v>${val}</v></c>`;
          } else {
            cellsXml += `<c r="${ref}" t="inlineStr"${sAttr}><is><t xml:space="preserve">${xmlEsc(val)}</t></is></c>`;
          }
        }
        return `<row r="${rowNum}" ht="${ht}" customHeight="1">${cellsXml}</row>`;
      }).join('');

      const mergeXml = merges.length
        ? `<mergeCells count="${merges.length}">` + merges.map(m => `<mergeCell ref="${m}"/>`).join('') + '</mergeCells>'
        : '';

      return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
        `<sheetViews><sheetView${isFirst ? ' tabSelected="1"' : ''} rightToLeft="${isRtl ? '1' : '0'}" workbookViewId="0"/></sheetViews>` +
        '<sheetFormatPr defaultRowHeight="25"/>' +
        colsXml +
        '<sheetData>' + rowsXml + '</sheetData>' +
        mergeXml +
        '<pageSetup orientation="landscape" fitToWidth="1" fitToHeight="0"/>' +
        '</worksheet>';
    }

    function createStyledXlsxBlob(sheets, isRtl) {
      const files = [];
      const contentTypesSheets = sheets.map((_, i) =>
        `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`
      ).join('');
      files.push({
        name: '[Content_Types].xml',
        content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
          '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
          '<Default Extension="xml" ContentType="application/xml"/>' +
          '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
          '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
          contentTypesSheets +
          '</Types>'
      });
      files.push({
        name: '_rels/.rels',
        content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
          '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
          '</Relationships>'
      });
      const sheetDefs = sheets.map((sh, i) =>
        `<sheet name="${xmlEsc(sanitizeSheetName(sh.name, i + 1))}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`
      ).join('');
      files.push({
        name: 'xl/workbook.xml',
        content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
          '<sheets>' + sheetDefs + '</sheets>' +
          '</workbook>'
      });
      const wbRels = sheets.map((_, i) =>
        `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`
      ).join('') +
        `<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>`;
      files.push({
        name: 'xl/_rels/workbook.xml.rels',
        content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
          wbRels +
          '</Relationships>'
      });
      files.push({ name: 'xl/styles.xml', content: buildStylesXml(isRtl) });
      sheets.forEach((sh, i) => {
        files.push({
          name: `xl/worksheets/sheet${i + 1}.xml`,
          content: buildWorksheetXml(sh, isRtl, i === 0)
        });
      });

      const zipBytes = buildStoreZip(files);
      return new Blob([zipBytes], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    }

    function downloadXlsxFile(sheets, filename) {
      const isRtl = ['fa', 'ar', 'ur'].includes(state.lang);
      const blob = createStyledXlsxBlob(sheets, isRtl);
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      a.click();
      URL.revokeObjectURL(a.href);
      showToast(t('toastCsvDone'));
    }

    function roundExcelNum(v) {
      const raw = isFinite(v) ? v : 0;
      return Math.round(raw * 100) / 100;
    }

    function exportReportXlsxForProfile(targetProfile) {
      const p = targetProfile || getProfile();
      const f = p.form;
      const res = calculateKhums(p);
      const pmLabel = (pm, marjaId) => pm === 'quarter25' ? tMarja('payQuarter25', marjaId || getMarjaId()) : (pm === 'dast20' ? tMarja('payDast20', marjaId || getMarjaId()) : t('payCash20'));
      const mainCurr = currLabel(p.currency, p.useToman, p.customCurrencyName);
      const usdCurr = currLabel('USD', false);
      const todayStr = formatTodayByCalType(f.calType, state.lang);

      const mId = getMarjaId(p);
      const F = getMarjaCfg(p).features;
      const marjaFullName = getMarjaName(mId, false);
      // ===== SHEET 1: Summary & Metadata =====
      const s1Rows = [
        { merge: 3, ht: 38, cells: [{ v: t('reportPrintTitle') + ' — ' + marjaFullName, s: 1 }] },
        { merge: 3, ht: 26, cells: [{ v: t('appSubtitle'), s: 2 }] },
        { ht: 12, cells: [] },
        { merge: 3, ht: 28, cells: [{ v: t('csvSecMeta'), s: 3 }] },
        { cells: [{ v: t('printMarjaLabel'), s: 12 }, { v: marjaFullName, s: 5 }, { v: '', s: 5 }] },
        { cells: [{ v: t('printFullNameLabel'), s: 12 }, { v: (f.fullName || '—'), s: 6 }, { v: '', s: 6 }] },
        { cells: [{ v: t('printProfileLabel'), s: 12 }, { v: p.isDefaultName ? t('defaultProfileName') : p.name, s: 6 }, { v: '', s: 6 }] },
        { cells: [{ v: t('printYearLabel'), s: 12 }, { v: f.yearName || '—', s: 5 }, { v: '', s: 5 }] },
        { cells: [{ v: t('ledgerDate'), s: 12 }, { v: f.khumsDate || '—', s: 6 }, { v: '', s: 6 }] },
        { cells: [{ v: t('printDateLabel'), s: 12 }, { v: todayStr, s: 5 }, { v: '', s: 5 }] },
        { cells: [{ v: t('siteUrlLabel'), s: 12 }, { v: 'https://khumsapp.ir', s: 5 }, { v: '', s: 5 }] },
        { cells: [{ v: t('xlsxColUnit'), s: 12 }, { v: mainCurr, s: 6 }, { v: '', s: 6 }] },
        { cells: [{ v: t('ledgerPayMethod'), s: 12 }, { v: pmLabel(f.payMethod, mId), s: 5 }, { v: '', s: 5 }] },
        { cells: [{ v: t('ledgerNotes'), s: 12 }, { v: f.notes || '—', s: 6 }, { v: '', s: 6 }] },
        { ht: 12, cells: [] },
        { merge: 3, ht: 28, cells: [{ v: t('csvSecSummary'), s: 3 }] },
        { ht: 28, cells: [{ v: t('thItem'), s: 4 }, { v: t('thBase'), s: 4 }, { v: t('xlsxColUnit'), s: 4 }] },
        { cells: [{ v: t('csvColGross'), s: 5 }, { v: roundExcelNum(res.totalAdd), s: 7 }, { v: mainCurr, s: 5 }] },
        { cells: [{ v: t('csvColDeduct'), s: 12 }, { v: roundExcelNum(res.totalDeduct), s: 13 }, { v: mainCurr, s: 12 }] },
        { ht: 28, cells: [{ v: t('summaryNet'), s: 3 }, { v: roundExcelNum(res.netTaxable), s: 9 }, { v: mainCurr, s: 16 }] },
        { ht: 30, cells: [{ v: t('summaryKhums20'), s: 10 }, { v: roundExcelNum(res.khums20), s: 11 }, { v: mainCurr, s: 10 }] },
        ...(F.quarter25 ? [{ cells: [{ v: t('summaryQuarter25'), s: 6 }, { v: roundExcelNum(res.quarter25), s: 8 }, { v: mainCurr, s: 6 }] }] : []),
        { ht: 28, cells: [{ v: t('summaryImam'), s: 10 }, { v: roundExcelNum(res.imam), s: 11 }, { v: mainCurr, s: 10 }] },
        { ht: 28, cells: [{ v: t('summarySadat'), s: 10 }, { v: roundExcelNum(res.sadat), s: 11 }, { v: mainCurr, s: 10 }] }
      ];
      if (res.cryptoUsdTaxable > 0) {
        s1Rows.push({ ht: 10, cells: [] });
        s1Rows.push({ merge: 3, ht: 28, cells: [{ v: t('cryptoUsdCardTitle'), s: 3 }] });
        s1Rows.push({ cells: [{ v: t('cryptoUsdTaxable'), s: 5 }, { v: roundExcelNum(res.cryptoUsdTaxable), s: 14 }, { v: usdCurr, s: 5 }] });
        s1Rows.push({ cells: [{ v: t('cryptoUsdKhums20'), s: 10 }, { v: roundExcelNum(res.cryptoUsdKhums20), s: 15 }, { v: usdCurr, s: 10 }] });
        s1Rows.push({ cells: [{ v: t('cryptoUsdImam'), s: 6 }, { v: roundExcelNum(res.cryptoUsdImam), s: 14 }, { v: usdCurr, s: 6 }] });
        s1Rows.push({ cells: [{ v: t('cryptoUsdSadat'), s: 5 }, { v: roundExcelNum(res.cryptoUsdSadat), s: 14 }, { v: usdCurr, s: 5 }] });
      }
      if (res.extraSadaqah > 0) s1Rows.push({ cells: [{ v: t('extraSadaqahTitle'), s: 12 }, { v: roundExcelNum(res.extraSadaqah), s: 13 }, { v: mainCurr, s: 12 }] });
      if (res.extraMusalahah > 0) s1Rows.push({ cells: [{ v: tMarja('extraMusalahahTitle', mId), s: 10 }, { v: roundExcelNum(res.extraMusalahah), s: 11 }, { v: mainCurr, s: 10 }] });
      if (res.contDebtCarry > 0) s1Rows.push({ cells: [{ v: t('ledgerDebtsCarry'), s: 12 }, { v: roundExcelNum(res.contDebtCarry), s: 13 }, { v: mainCurr, s: 12 }] });
      s1Rows.push({ ht: 12, cells: [] });
      s1Rows.push({ merge: 3, ht: 48, cells: [{ v: t('disclaimerTop'), s: 17 }] });

      // ===== SHEET 2: Itemized Financial Details =====
      const s2Rows = [
        { merge: 7, ht: 36, cells: [{ v: t('csvSecItems') + ' — ' + (f.yearName || ''), s: 1 }] },
        {
          ht: 28,
          cells: [
            { v: t('xlsxColRowNum'), s: 4 },
            { v: t('thItem'), s: 4 },
            { v: t('thBase'), s: 4 },
            { v: t('thKhums'), s: 4 },
            { v: t('xlsxColUnit'), s: 4 },
            { v: t('thStatus'), s: 4 },
            { v: t('thRef'), s: 4 }
          ]
        }
      ];
      (res.rows || []).forEach((r, idx) => {
        const zebra = idx % 2 === 1;
        const txtS = r.base < 0 ? 12 : (zebra ? 6 : 5);
        const isUsd = r.currencyOverride === 'USD';
        const numS = r.base < 0 ? 13 : (isUsd ? 14 : (zebra ? 8 : 7));
        const refObj = getActiveRulingGroups(p)[r.ref];
        const refCite = refObj ? (refObj.citation[state.lang] || refObj.citation.fa) : r.ref;
        s2Rows.push({
          cells: [
            { v: idx + 1, s: txtS },
            { v: r.item, s: txtS },
            { v: roundExcelNum(r.base), s: numS },
            { v: roundExcelNum(r.khums), s: numS },
            { v: isUsd ? usdCurr : mainCurr, s: txtS },
            { v: tMarja(r.statusKey, mId), s: txtS },
            { v: refCite, s: txtS }
          ]
        });
      });
      s2Rows.push({
        ht: 28,
        cells: [
          { v: '', s: 3 }, { v: t('tblTotalAdd'), s: 3 },
          { v: roundExcelNum(res.totalAdd), s: 9 }, { v: roundExcelNum(res.totalAdd * 0.2), s: 9 },
          { v: mainCurr, s: 16 }, { v: '', s: 3 }, { v: '', s: 3 }
        ]
      });
      if (res.totalDeduct > 0) {
        s2Rows.push({
          ht: 26,
          cells: [
            { v: '', s: 12 }, { v: t('tblTotalDeduct'), s: 12 },
            { v: roundExcelNum(-res.totalDeduct), s: 13 }, { v: roundExcelNum(-res.totalDeduct * 0.2), s: 13 },
            { v: mainCurr, s: 12 }, { v: '', s: 12 }, { v: '', s: 12 }
          ]
        });
      }
      s2Rows.push({
        ht: 30,
        cells: [
          { v: '', s: 10 }, { v: t('tblNetFinal'), s: 10 },
          { v: roundExcelNum(res.netTaxable), s: 11 }, { v: roundExcelNum(res.khums20), s: 11 },
          { v: mainCurr, s: 10 }, { v: res.cryptoUsdKhums20 > 0 ? ('+ ' + fmtUsd(res.cryptoUsdKhums20)) : '', s: 10 }, { v: '', s: 10 }
        ]
      });

      const sheets = [
        { name: t('xlsxSheetSummary'), colWidths: [42, 28, 18], rows: s1Rows },
        { name: t('xlsxSheetItems'), colWidths: [8, 44, 24, 24, 15, 24, 42], rows: s2Rows }
      ];

      // ===== SHEET 3: Grouped Asset Categories =====
      if (res.groupedCategories && res.groupedCategories.length) {
        const grpTotal = res.groupedCategories.reduce((s, g) => s + g.base, 0);
        const s3Rows = [
          { merge: 6, ht: 36, cells: [{ v: t('csvSecGroups') + ' — ' + (f.yearName || ''), s: 1 }] },
          {
            ht: 28,
            cells: [
              { v: t('thCategory'), s: 4 },
              { v: t('thItemsCount'), s: 4 },
              { v: t('thCatTotal'), s: 4 },
              { v: t('thCatKhums'), s: 4 },
              { v: t('xlsxColPercent'), s: 4 },
              { v: t('xlsxColUnit'), s: 4 }
            ]
          }
        ];
        res.groupedCategories.forEach((g, idx) => {
          const zebra = idx % 2 === 1;
          const pct = grpTotal > 0 ? (Math.round((g.base / grpTotal) * 1000) / 10) : 0;
          s3Rows.push({
            cells: [
              { v: t(g.key), s: zebra ? 6 : 5 },
              { v: g.count, s: zebra ? 8 : 7 },
              { v: roundExcelNum(g.base), s: zebra ? 8 : 7 },
              { v: roundExcelNum(g.khums), s: zebra ? 8 : 7 },
              { v: pct, s: 18 },
              { v: mainCurr, s: zebra ? 6 : 5 }
            ]
          });
        });
        s3Rows.push({
          ht: 28,
          cells: [
            { v: t('tblTotalAdd'), s: 3 }, { v: '', s: 3 },
            { v: roundExcelNum(res.totalAdd), s: 9 }, { v: roundExcelNum(res.totalAdd * 0.2), s: 9 },
            { v: 100, s: 18 }, { v: mainCurr, s: 16 }
          ]
        });
        if (res.totalDeduct > 0) {
          s3Rows.push({
            ht: 26,
            cells: [
              { v: t('tblTotalDeduct'), s: 12 }, { v: '', s: 12 },
              { v: roundExcelNum(-res.totalDeduct), s: 13 }, { v: roundExcelNum(-res.totalDeduct * 0.2), s: 13 },
              { v: '', s: 12 }, { v: mainCurr, s: 12 }
            ]
          });
        }
        s3Rows.push({
          ht: 30,
          cells: [
            { v: t('tblNetFinal'), s: 10 }, { v: '', s: 10 },
            { v: roundExcelNum(res.netTaxable), s: 11 }, { v: roundExcelNum(res.khums20), s: 11 },
            { v: '', s: 10 }, { v: mainCurr, s: 10 }
          ]
        });
        sheets.push({ name: t('xlsxSheetGroups'), colWidths: [38, 14, 24, 24, 16, 15], rows: s3Rows });
      }

      downloadXlsxFile(sheets, buildExportBaseName(prof, false) + '.xlsx');
    }

    document.getElementById('btnExportReportCsv').addEventListener('click', () => exportReportXlsxForProfile(getProfile()));

    document.getElementById('btnSaveToLedger').addEventListener('click', saveCurrentToLedger);
    document.getElementById('btnPrintReport').addEventListener('click', () => {
      refreshCalculations();
      printWithTitle(buildExportBaseName(getProfile(), false));
    });
    document.getElementById('btnPrintLedger').addEventListener('click', () => {
      printWithTitle(buildExportBaseName(getProfile(), true));
    });

    function downloadBackupJson() {
      const payload = Object.assign({ source: 'https://khumsapp.ir', version: APP_ASSET_VERSION }, state);
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = sanitizeFilenamePart(t('appShortTitle')) + '-backup.json';
      a.click(); URL.revokeObjectURL(a.href);
      showToast(t('toastBackupDone'));
    }
    document.getElementById('btnExportJsonRep').addEventListener('click', downloadBackupJson);
    document.getElementById('btnBackupJson').addEventListener('click', downloadBackupJson);

    document.getElementById('btnRestoreJson').addEventListener('click', () => document.getElementById('restoreFileInput').click());
    document.getElementById('restoreFileInput').addEventListener('change', e => {
      const file = e.target.files[0]; if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed || !Array.isArray(parsed.profiles) || !parsed.profiles.length) throw new Error();
          state = parsed; saveState(); applyLangThemeMode(); showToast(t('toastRestoreDone'));
        } catch (err) { showToast(t('toastRestoreErr')); }
      };
      reader.readAsText(file); e.target.value = '';
    });

    document.getElementById('btnExportCsv').addEventListener('click', () => {
      const pmLabel = (pm, marjaId) => pm === 'quarter25' ? tMarja('payQuarter25', marjaId || getMarjaId()) : (pm === 'dast20' ? tMarja('payDast20', marjaId || getMarjaId()) : t('payCash20'));
      const headers = [
        t('ledgerProfileCol'), t('ledgerMarjaLabel'), t('printFullNameLabel'), t('yearNameLabel'), t('ledgerDate'), t('xlsxColUnit'),
        t('csvColGross'), t('csvColDeduct'), t('csvColNet'),
        t('ledgerKhumsPaid'), t('summaryImam'), t('summarySadat'),
        t('ledgerCryptoUsd'), t('ledgerBase'), t('ledgerDebtsCarry'),
        t('ledgerPayMethod'), t('ledgerAssetsCount'), t('csvColDetails'), t('ledgerNotes')
      ];
      const rows = [
        { merge: headers.length, ht: 38, cells: [{ v: t('ledgerAllProfilesTitle'), s: 1 }] },
        { ht: 30, cells: headers.map(h => ({ v: h, s: 4 })) }
      ];
      let rowIdx = 0;
      state.profiles.forEach(prof => {
        const profName = getProfileDisplayName(prof);
        (prof.ledger || []).forEach(r => {
          const zebra = (rowIdx++) % 2 === 1;
          const txtS = zebra ? 6 : 5;
          const numS = zebra ? 8 : 7;
          const kh = num(r.khumsPaid);
          const imamVal = r.imam !== undefined ? num(r.imam) : (kh / 2);
          const sadatVal = r.sadat !== undefined ? num(r.sadat) : (kh / 2);
          const netVal = r.netTaxable !== undefined ? num(r.netTaxable) : (kh * 5);
          const grossVal = r.totalAdd !== undefined ? num(r.totalAdd) : netVal;
          const deductVal = r.totalDeduct !== undefined ? num(r.totalDeduct) : 0;
          const unitStr = currLabel(r.currency, r.useToman, r.customCurrencyName);
          rows.push({
            cells: [
              { v: profName, s: txtS },
              { v: getMarjaName(r.marja || 'sistani', false), s: txtS },
              { v: r.fullName || prof.form.fullName || '—', s: txtS },
              { v: r.yearName || '', s: txtS },
              { v: r.khumsDate || '—', s: txtS },
              { v: unitStr, s: txtS },
              { v: roundExcelNum(grossVal), s: numS },
              { v: roundExcelNum(deductVal), s: 13 },
              { v: roundExcelNum(netVal), s: 9 },
              { v: roundExcelNum(kh), s: 11 },
              { v: roundExcelNum(imamVal), s: numS },
              { v: roundExcelNum(sadatVal), s: numS },
              { v: roundExcelNum(num(r.cryptoUsdKhums)), s: 14 },
              { v: roundExcelNum(num(r.newBase)), s: numS },
              { v: roundExcelNum(num(r.contDebtCarry)), s: numS },
              { v: pmLabel(r.payMethod, r.marja || 'sistani'), s: txtS },
              { v: (r.assets || []).length, s: numS },
              { v: r.detailsSummary || '—', s: txtS },
              { v: r.notes || '—', s: txtS }
            ]
          });
        });
      });
      rows.push({ merge: headers.length, ht: 24, cells: [{ v: t('printSiteLabel'), s: 17 }] });
      const colWidths = [24, 28, 24, 16, 18, 14, 24, 24, 24, 24, 22, 22, 20, 24, 24, 28, 14, 48, 34];
      downloadXlsxFile([{ name: t('xlsxSheetLedger'), colWidths, rows }], buildExportBaseName(getProfile(), true) + '.xlsx');
    });

    document.getElementById('btnAddManualYear').addEventListener('click', () => {
      editingRecordId = null;
      editingRecordSourceProfileId = null;
      document.getElementById('manualYearFormTitle').textContent = t('manualYearTitle');
      document.getElementById('btnSaveManualYear').textContent = t('manualYearSave');
      ['manYearName', 'manYearDate', 'manBase', 'manPaid', 'manContDebt', 'manCryptoUsd', 'manNotes'].forEach(id => {
        document.getElementById(id).value = '';
      });
      document.getElementById('manPayMethod').value = 'cash20';
      document.getElementById('manualYearForm').classList.remove('hidden');
    });
    document.getElementById('btnCancelManualYear').addEventListener('click', () => {
      editingRecordId = null;
      editingRecordSourceProfileId = null;
      document.getElementById('manualYearForm').classList.add('hidden');
    });
    document.getElementById('btnSaveManualYear').addEventListener('click', () => {
      const manProfSel = document.getElementById('manTargetProfile');
      const p = getProfileById((manProfSel && manProfSel.value) || selectedSaveProfileId || getProfile().id);
      collapsedProfileIds.delete(p.id);
      const rawManYear = document.getElementById('manYearName').value.trim() || new Date().getFullYear().toString();
      const uniqMan = makeUniqueYearName(rawManYear, p.ledger, editingRecordId || null);
      const yearName = uniqMan.name;
      const khumsDate = document.getElementById('manYearDate').value.trim();
      const payMethod = document.getElementById('manPayMethod').value;
      const khumsPaid = num(document.getElementById('manPaid').value);
      const newBase = num(document.getElementById('manBase').value);
      const contDebtCarry = num(document.getElementById('manContDebt').value);
      const cryptoUsdKhums = num(document.getElementById('manCryptoUsd').value);
      const notes = document.getElementById('manNotes').value.trim();

      if (editingRecordId) {
        const found = findRecordAcrossProfiles(editingRecordId, editingRecordSourceProfileId);
        if (found) {
          const rec = found.record;
          rec.yearName = yearName;
          rec.khumsDate = khumsDate;
          rec.payMethod = payMethod;
          rec.khumsPaid = khumsPaid;
          rec.imam = khumsPaid / 2;
          rec.sadat = khumsPaid / 2;
          rec.netTaxable = payMethod === 'quarter25' ? (khumsPaid * 4) : (khumsPaid * 5);
          rec.newBase = newBase;
          rec.contDebtCarry = contDebtCarry;
          rec.cryptoUsdKhums = cryptoUsdKhums;
          rec.notes = notes;
          if (found.profile.id !== p.id) {
            found.profile.ledger.splice(found.index, 1);
            p.ledger.unshift(rec);
          }
        }
        editingRecordId = null;
        editingRecordSourceProfileId = null;
        saveState();
        document.getElementById('manualYearForm').classList.add('hidden');
        renderLedger();
        showToast(t('toastUpdatedLedger'));
        return;
      }

      p.ledger.unshift({
        id: 'rec_' + Date.now(),
        marja: getMarjaId(p),
        yearName,
        khumsDate,
        currency: p.currency,
        customCurrencyName: p.currency === 'CUSTOM' ? (p.customCurrencyName || '') : '',
        useToman: !!p.useToman,
        payMethod,
        netTaxable: payMethod === 'quarter25' ? (khumsPaid * 4) : (khumsPaid * 5),
        khumsPaid,
        imam: khumsPaid / 2,
        sadat: khumsPaid / 2,
        cryptoUsdKhums,
        newBase,
        contDebtCarry,
        assets: [],
        notes
      });
      saveState();
      document.getElementById('manualYearForm').classList.add('hidden');
      renderLedger(); showToast(uniqMan.renamed ? (t('toastYearRenamed') + ' ' + yearName) : t('toastSavedLedger'));
    });

    document.getElementById('refModalCloseX').addEventListener('click', closeRefModal);
    document.getElementById('refModalCloseBtn').addEventListener('click', closeRefModal);
    document.getElementById('refModal').addEventListener('click', e => { if (e.target.id === 'refModal') closeRefModal(); });
    document.getElementById('btnStep6Intermediary').addEventListener('click', openIntermediaryModal);
    const btnS6Sup = document.getElementById('btnStep6Support');
    if (btnS6Sup) {
      btnS6Sup.addEventListener('click', () => {
        switchTab('feedback', false);
        const sc = document.getElementById('supportCard');
        if (sc) {
          sc.scrollIntoView({ behavior: 'smooth', block: 'start' });
          sc.classList.remove('support-highlight-pulse');
          void sc.offsetWidth;
          sc.classList.add('support-highlight-pulse');
        }
      });
    }
    const btnBankAi = document.getElementById('btnBankOpenAi');
    if (btnBankAi) btnBankAi.addEventListener('click', () => switchTab('sharia-ai', true));
    document.getElementById('btnLedgerTopIntermediary').addEventListener('click', openIntermediaryModal);
    document.getElementById('intermediaryModalCloseX').addEventListener('click', closeIntermediaryModal);
    document.getElementById('intermediaryModalCloseBtn').addEventListener('click', closeIntermediaryModal);
    document.getElementById('intermediaryModal').addEventListener('click', e => { if (e.target.id === 'intermediaryModal') closeIntermediaryModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeRefModal(); closeIntermediaryModal(); } });

    // Optional Web Support: Card-to-Card Copy Button & Selectable Card Number
    const copySupportCard = async () => {
      const box = document.getElementById('supportStatusBox');
      const copyBtn = document.getElementById('btnCopySupportCard');
      const copyBtnTxt = document.getElementById('btnCopySupportCardText');
      let copied = false;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(SUPPORT_CARD_NUMBER);
          copied = true;
        } catch (_) {}
      }
      if (!copied) {
        try {
          const ta = document.createElement('textarea');
          ta.value = SUPPORT_CARD_NUMBER;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          ta.style.top = '0';
          ta.style.left = '0';
          document.body.appendChild(ta);
          ta.focus();
          ta.select();
          ta.setSelectionRange(0, SUPPORT_CARD_NUMBER.length);
          copied = document.execCommand('copy');
          document.body.removeChild(ta);
        } catch (_) {}
      }

      if (copied) {
        if (box) {
          box.className = 'banner banner-success';
          box.textContent = t('supportCardCopiedMsg');
          box.classList.remove('hidden');
        }
        if (copyBtn && copyBtnTxt) {
          copyBtn.classList.add('copied');
          copyBtnTxt.textContent = t('supportCopyCardDone');
          clearTimeout(copyBtn._resetTimer);
          copyBtn._resetTimer = setTimeout(() => {
            copyBtn.classList.remove('copied');
            copyBtnTxt.textContent = t('supportCopyCardBtn');
          }, 2600);
        }
        showToast(t('supportCardCopiedMsg'));
      } else {
        if (box) {
          box.className = 'banner banner-warn';
          box.textContent = t('supportCardCopyFallback');
          box.classList.remove('hidden');
        }
        showToast(t('supportCardCopyFallback'));
      }
    };

    const btnCopyCard = document.getElementById('btnCopySupportCard');
    if (btnCopyCard) btnCopyCard.addEventListener('click', copySupportCard);
    const cardDisplayBtn = document.getElementById('supportCardNumberDisplay');
    if (cardDisplayBtn) cardDisplayBtn.addEventListener('click', copySupportCard);

    document.getElementById('feedbackForm').addEventListener('submit', async e => {
      e.preventDefault();
      const msg = document.getElementById('fbMsg').value.trim();
      if (!msg) { showToast(t('toastFbReq')); return; }
      const btn = document.getElementById('fbSubmitBtn');
      const box = document.getElementById('fbStatusBox');
      btn.disabled = true; btn.textContent = t('fbSending');

      const rec = {
        id: 'fb_' + Date.now(),
        date: new Date().toLocaleDateString(({ fa: 'fa-IR', ar: 'ar-IQ', ur: 'ur-PK', en: 'en-US', es: 'es-ES', hi: 'hi-IN' })[state.lang] || 'en-US'),
        cat: document.getElementById('fbCat').value,
        sec: document.getElementById('fbSec').value,
        name: document.getElementById('fbName').value.trim(),
        contact: document.getElementById('fbContact').value.trim(),
        msg: msg,
        status: 'pending'
      };
      const st = await sendFeedbackRecord(rec);
      rec.status = (st === 'sent') ? 'sent' : 'pending';
      state.feedback.unshift(rec);
      saveState(); renderFeedbackHistory();

      box.className = 'banner ' + (st === 'sent' ? 'banner-success' : 'banner-warn');
      box.textContent = st === 'sent' ? t('fbSentOk') : (st === 'unconfigured' ? t('fbNotConfigured') : t('fbSavedOffline'));
      box.classList.remove('hidden');
      document.getElementById('fbMsg').value = '';
      btn.disabled = false; btn.textContent = t('fbSubmitBtn');
    });

    if ('scrollRestoration' in history) {
      try { history.scrollRestoration = 'manual'; } catch (_) {}
    }
    resetBankFiltersToDefault();
    applyLangThemeMode();
    switchTab('calc', false);
    switchStep(1, false);
    window.scrollTo(0, 0);
  });
})();
