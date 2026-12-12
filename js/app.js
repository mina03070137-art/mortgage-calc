/* Mortgage & Extra Payment Calculator — 100% client-side, no build step. */
(function () {
  'use strict';

  // ---------- i18n ----------
  const I18N = {
    en: {
      title: 'Mortgage & Extra Payment Calculator | Home Loan Payoff Calculator',
      description: 'Free mortgage calculator with extra payments. See how much interest you save and how much sooner you pay off your home loan. Compare fixed-payment vs. equal-principal repayment. Runs 100% in your browser.',
      brand: 'Mortgage & Extra Payment Calculator',
      h1: 'Mortgage & Extra Payment Calculator',
      lead: 'See your monthly payment and total interest, plus how much you save and how much sooner you pay off your home loan by paying extra each month.',
      privacy: '100% in your browser. Nothing is sent to any server.',
      inputsTitle: 'Loan details',
      price: 'Home price (loan request)',
      down: 'Down payment',
      rate: 'Interest rate (APR %)',
      years: 'Loan term',
      yrUnit: 'yrs',
      method: 'Repayment method',
      annuity: 'Fixed payment',
      linear: 'Equal principal',
      annuityHint: 'Same payment every month (standard amortizing loan).',
      linearHint: 'Same principal every month; payments decrease over time.',
      extra: 'Extra payment per month',
      extraHint: 'Applied to principal every month (shortens the term).',
      share: 'Copy share link',
      copied: 'Link copied!',
      copyFail: 'Copy failed. Please copy the URL from the address bar.',
      reset: 'Reset',
      savingsTitle: 'Extra payment impact',
      savingsMsg: (s, t) => `With extra payments, you save <span class="underline decoration-white/60 decoration-4 underline-offset-4">${s}</span> in total interest and pay off your loan <span class="underline decoration-white/60 decoration-4 underline-offset-4">${t}</span> sooner!`,
      savingsNone: 'Enter a monthly extra payment to see how much interest you can save and how much sooner you can be mortgage-free.',
      interestSaved: 'Interest saved',
      timeSaved: 'Time saved',
      monthly: 'Monthly payment',
      monthlyFirst: 'First monthly payment',
      monthlyLast: (v) => `Last payment: ${v}`,
      loanAmount: 'Loan amount',
      totalInterest: 'Total interest',
      interestWithExtra: (v) => `With extra: ${v}`,
      payoff: 'Payoff time',
      payoffBase: (v) => `Standard: ${v}`,
      scBase: 'Standard',
      scExtra: 'With extra payments',
      rowMonthly: 'Monthly payment (1st month)',
      rowInterest: 'Total interest',
      rowTotal: 'Total paid',
      rowTerm: 'Payoff time',
      donutTitle: 'Monthly payment breakdown',
      donutSub: 'First month: principal vs. interest',
      lineTitle: 'Remaining balance over time',
      lineSub: 'Standard vs. with extra payments',
      lPrincipal: 'Principal',
      lInterest: 'Interest',
      lExtra: 'Extra payment',
      lBase: 'Standard',
      lWithExtra: 'With extra payments',
      lYear: 'Year',
      tableTitle: 'Yearly amortization schedule',
      thYear: 'Year',
      thPaid: 'Annual payment',
      thPrin: 'Principal paid',
      thInt: 'Interest paid',
      thBal: 'Year-end balance',
      yearN: (n) => `Year ${n}`,
      ym: (y, m) => {
        const p = [];
        if (y) p.push(`${y} yr${y > 1 ? 's' : ''}`);
        if (m) p.push(`${m} mo${m > 1 ? 's' : ''}`);
        return p.join(' ') || '0 mos';
      },
      errDown: 'The down payment must be less than the home price.',
      errRange: 'Please check your inputs (rate 0–30%, term 1–50 years).'
    },
    ja: {
      title: '住宅ローン シミュレーション｜繰り上げ返済 計算ツール（元利均等・元金均等対応）',
      description: '無料の住宅ローン シミュレーション。毎月の返済額・総利息を計算し、繰り上げ返済で節約できる利息と短縮できる期間をグラフで表示。元利均等と元金均等の違いも比較できます。データは外部送信されません。',
      brand: '住宅ローン＆繰り上げ返済シミュレーター',
      h1: '住宅ローン＆繰り上げ返済シミュレーター',
      lead: '毎月の返済額と総利息を計算し、毎月の繰り上げ返済で「利息がいくら減るか」「何年早く完済できるか」をひと目で確認できます。',
      privacy: '計算はブラウザ内で完結。入力データは外部に送信されません',
      inputsTitle: '借入条件',
      price: '物件価格（借入希望額）',
      down: '頭金',
      rate: '金利（年利%）',
      years: '返済期間',
      yrUnit: '年',
      method: '返済方式',
      annuity: '元利均等返済',
      linear: '元金均等返済',
      annuityHint: '毎月の返済額が一定（一般的な方式）。',
      linearHint: '毎月の元金が一定。返済額は徐々に減少します。',
      extra: '毎月の繰り上げ返済額（追加返済）',
      extraHint: '毎月、元金に上乗せして返済します（期間短縮型）。',
      share: '共有リンクをコピー',
      copied: 'リンクをコピーしました！',
      copyFail: 'コピーできませんでした。アドレスバーのURLをコピーしてください。',
      reset: 'リセット',
      savingsTitle: '繰り上げ返済の効果',
      savingsMsg: (s, t) => `繰り上げ返済をすると、総利息が <span class="underline decoration-white/60 decoration-4 underline-offset-4">${s}</span> 節約でき、完済期間が <span class="underline decoration-white/60 decoration-4 underline-offset-4">${t}</span> 短縮されます！`,
      savingsNone: '毎月の繰り上げ返済額を入力すると、節約できる利息と短縮できる返済期間が表示されます。',
      interestSaved: '節約できる利息',
      timeSaved: '短縮できる期間',
      monthly: '毎月の返済額',
      monthlyFirst: '毎月の返済額（初回）',
      monthlyLast: (v) => `最終回：${v}`,
      loanAmount: '借入額',
      totalInterest: '総利息',
      interestWithExtra: (v) => `繰上返済時：${v}`,
      payoff: '完済までの期間',
      payoffBase: (v) => `通常：${v}`,
      scBase: '通常返済',
      scExtra: '繰り上げ返済あり',
      rowMonthly: '毎月の返済額（初回）',
      rowInterest: '総利息',
      rowTotal: '総返済額',
      rowTerm: '完済までの期間',
      donutTitle: '毎月の返済額の内訳',
      donutSub: '初回の返済：元金 vs 利息',
      lineTitle: 'ローン残高の推移',
      lineSub: '通常返済 vs 繰り上げ返済',
      lPrincipal: '元金',
      lInterest: '利息',
      lExtra: '繰り上げ返済',
      lBase: '通常返済',
      lWithExtra: '繰り上げ返済あり',
      lYear: '年',
      tableTitle: '年間返済スケジュール（1年ごと）',
      thYear: '年目',
      thPaid: '年間返済額',
      thPrin: '元金充当額',
      thInt: '利息支払額',
      thBal: '年末ローン残高',
      yearN: (n) => `${n}年目`,
      ym: (y, m) => {
        let s = '';
        if (y) s += `${y}年`;
        if (m) s += `${m}ヶ月`;
        return s || '0ヶ月';
      },
      errDown: '頭金は物件価格より少なくしてください。',
      errRange: '入力値を確認してください（金利0〜30%、期間1〜50年）。'
    }
  };

  const DEFAULTS = {
    JPY: { price: 40000000, down: 4000000, rate: 1.5, years: 35, extra: 20000 },
    USD: { price: 400000, down: 80000, rate: 6.5, years: 30, extra: 200 }
  };

  // ---------- State ----------
  const $ = (id) => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const state = {
    lang: document.documentElement.lang === 'ja' ? 'ja' : 'en',
    currency: null,
    method: 'annuity',
    tableView: 'extra'
  };
  state.currency = ['JPY', 'USD'].includes(params.get('c')) ? params.get('c') : (state.lang === 'ja' ? 'JPY' : 'USD');
  if (['annuity', 'linear'].includes(params.get('m'))) state.method = params.get('m');

  const inputs = { price: $('price'), down: $('down'), rate: $('rate'), years: $('years'), extra: $('extra') };
  let donutChart = null, lineChart = null, lastResult = null;

  const t = (k) => I18N[state.lang][k];

  // ---------- Formatting ----------
  function fmtMoney(v) {
    const locale = state.lang === 'ja' ? 'ja-JP' : 'en-US';
    const digits = state.currency === 'JPY' ? 0 : 0;
    const n = Math.round(v);
    if (state.currency === 'JPY' && state.lang === 'ja') {
      return new Intl.NumberFormat('ja-JP', { maximumFractionDigits: digits }).format(n) + '円';
    }
    return new Intl.NumberFormat(locale, { style: 'currency', currency: state.currency, maximumFractionDigits: digits, minimumFractionDigits: digits }).format(n);
  }
  function fmtMoneyCents(v) {
    if (state.currency === 'JPY') return fmtMoney(v);
    return new Intl.NumberFormat(state.lang === 'ja' ? 'ja-JP' : 'en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v);
  }
  // Japanese "万円 / 億円" hint for JPY
  function fmtJpUnits(v) {
    v = Math.round(v);
    if (v < 10000) return v.toLocaleString('ja-JP') + '円';
    const oku = Math.floor(v / 1e8);
    const man = Math.floor((v % 1e8) / 1e4);
    const rest = v % 1e4;
    let s = '';
    if (oku) s += oku.toLocaleString('ja-JP') + '億';
    if (man) s += man.toLocaleString('ja-JP') + '万';
    if (rest) s += rest.toLocaleString('ja-JP');
    return s + '円';
  }
  function fmtCompact(v) {
    const locale = state.lang === 'ja' ? 'ja-JP' : 'en-US';
    return new Intl.NumberFormat(locale, { style: 'currency', currency: state.currency, notation: 'compact', maximumFractionDigits: 1 }).format(v);
  }
  const ym = (months) => t('ym')(Math.floor(months / 12), months % 12);

  // ---------- Core calculation ----------
  /**
   * Monthly amortization schedule.
   * method: 'annuity' (元利均等) | 'linear' (元金均等). extra: monthly extra principal.
   */
  function amortize(P, annualRate, years, method, extra) {
    const r = annualRate / 100 / 12;
    const n = Math.round(years * 12);
    const rows = [];
    if (P <= 0 || n <= 0) return rows;
    const M = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const fixedPrincipal = P / n;
    let bal = P;
    for (let i = 1; i <= n && bal > 1e-6; i++) {
      const interest = bal * r;
      let principal = method === 'annuity' ? M - interest : fixedPrincipal;
      if (i === n || principal > bal) principal = bal; // final payment clears rounding residue
      const ex = Math.max(0, Math.min(extra, bal - principal));
      bal = bal - principal - ex;
      if (bal < 1e-6) bal = 0;
      rows.push({ i, interest, principal, extra: ex, payment: interest + principal + ex, balance: bal });
    }
    return rows;
  }

  function summarize(rows) {
    const s = { months: rows.length, interest: 0, total: 0 };
    rows.forEach((r) => { s.interest += r.interest; s.total += r.payment; });
    return s;
  }

  function yearly(rows) {
    const out = [];
    rows.forEach((r) => {
      const y = Math.ceil(r.i / 12);
      if (!out[y - 1]) out[y - 1] = { year: y, paid: 0, principal: 0, interest: 0, balance: 0 };
      const o = out[y - 1];
      o.paid += r.payment;
      o.principal += r.principal + r.extra;
      o.interest += r.interest;
      o.balance = r.balance;
    });
    return out;
  }

  // ---------- Read / validate ----------
  function readInputs() {
    const num = (el) => { const v = parseFloat(el.value); return isFinite(v) ? v : 0; };
    return {
      price: Math.max(0, num(inputs.price)),
      down: Math.max(0, num(inputs.down)),
      rate: num(inputs.rate),
      years: Math.round(num(inputs.years)),
      extra: Math.max(0, num(inputs.extra))
    };
  }

  function showError(msg) {
    const el = $('formError');
    if (msg) { el.textContent = msg; el.classList.remove('hidden'); }
    else el.classList.add('hidden');
  }

  // ---------- Render ----------
  function updateHints(v) {
    const set = (k, val) => {
      const el = document.querySelector(`.hint[data-for="${k}"]`);
      if (!el) return;
      if (!val) { el.textContent = ''; return; }
      el.textContent = (state.currency === 'JPY' && state.lang === 'ja') ? fmtJpUnits(val) : fmtMoney(val);
    };
    set('price', v.price);
    set('down', v.down ? v.down : 0);
    set('extra', v.extra);
    const dp = document.querySelector('.hint[data-for="down"]');
    if (dp && v.price > 0 && v.down > 0) dp.textContent += ` (${((v.down / v.price) * 100).toFixed(1)}%)`;
  }

  function calculate() {
    const v = readInputs();
    updateHints(v);
    const P = v.price - v.down;
    if (v.price > 0 && v.down >= v.price) { showError(t('errDown')); return; }
    if (v.rate < 0 || v.rate > 30 || v.years < 1 || v.years > 50 || P <= 0) { showError(t('errRange')); return; }
    showError('');

    const base = amortize(P, v.rate, v.years, state.method, 0);
    const withExtra = amortize(P, v.rate, v.years, state.method, v.extra);
    const sb = summarize(base), se = summarize(withExtra);
    lastResult = { v, P, base, withExtra, sb, se };

    render();
    syncUrl();
  }

  function render() {
    if (!lastResult) return;
    const { v, P, base, withExtra, sb, se } = lastResult;
    const hasExtra = v.extra > 0 && (se.months < sb.months || se.interest < sb.interest - 0.5);
    const savedInterest = Math.max(0, sb.interest - se.interest);
    const savedMonths = Math.max(0, sb.months - se.months);

    // Savings highlight
    if (hasExtra) {
      $('savingsText').innerHTML = t('savingsMsg')(fmtMoney(savedInterest), ym(savedMonths));
      $('savingsStats').classList.remove('hidden');
    } else {
      $('savingsText').textContent = t('savingsNone');
      $('savingsStats').classList.add('hidden');
    }
    $('statSaved').textContent = fmtMoney(savedInterest);
    $('statTime').textContent = ym(savedMonths);

    // Cards
    const first = base[0];
    $('lblMonthly').textContent = state.method === 'annuity' ? t('monthly') : t('monthlyFirst');
    $('outMonthly').textContent = fmtMoneyCents(first.payment);
    const subParts = [];
    if (state.method === 'linear') subParts.push(t('monthlyLast')(fmtMoneyCents(base[base.length - 1].payment)));
    if (v.extra > 0) subParts.push(`+ ${fmtMoney(v.extra)} → ${fmtMoneyCents(withExtra[0].payment)}`);
    $('outMonthlySub').textContent = subParts.join(' / ');
    $('outLoan').textContent = fmtMoney(P);
    $('outInterest').textContent = fmtMoney(sb.interest);
    $('outInterestSub').textContent = hasExtra ? t('interestWithExtra')(fmtMoney(se.interest)) : '';
    $('outPayoff').textContent = ym(se.months);
    $('outPayoffSub').textContent = hasExtra ? t('payoffBase')(ym(sb.months)) : '';

    // Comparison table
    const rows = [
      [t('rowMonthly'), fmtMoneyCents(base[0].payment), fmtMoneyCents(withExtra[0].payment)],
      [t('rowInterest'), fmtMoney(sb.interest), fmtMoney(se.interest)],
      [t('rowTotal'), fmtMoney(sb.total), fmtMoney(se.total)],
      [t('rowTerm'), ym(sb.months), ym(se.months)]
    ];
    $('compareBody').innerHTML = rows.map((r) =>
      `<tr><td class="p-3 text-slate-600">${r[0]}</td><td class="p-3 text-right font-semibold tabular-nums">${r[1]}</td><td class="p-3 text-right font-bold text-emerald-700 tabular-nums">${r[2]}</td></tr>`
    ).join('');

    renderSchedule();
    renderCharts();
  }

  function renderSchedule() {
    if (!lastResult) return;
    const rows = yearly(state.tableView === 'extra' ? lastResult.withExtra : lastResult.base);
    const yn = t('yearN');
    $('scheduleBody').innerHTML = rows.map((r) =>
      `<tr class="hover:bg-slate-50"><td class="p-2.5 font-semibold text-navy-800">${yn(r.year)}</td>` +
      `<td class="p-2.5 text-right tabular-nums">${fmtMoney(r.paid)}</td>` +
      `<td class="p-2.5 text-right tabular-nums text-navy-700">${fmtMoney(r.principal)}</td>` +
      `<td class="p-2.5 text-right tabular-nums text-amber-600">${fmtMoney(r.interest)}</td>` +
      `<td class="p-2.5 text-right tabular-nums font-semibold">${fmtMoney(r.balance)}</td></tr>`
    ).join('');
  }

  const COLORS = { navy: '#17375e', amber: '#f59e0b', emerald: '#10b981', slate: '#94a3b8' };

  function renderCharts() {
    if (!window.Chart || !lastResult) return;
    const { P, base, withExtra } = lastResult;
    const f = withExtra[0];

    // Donut
    const donutData = [f.principal, f.interest, f.extra];
    const donutLabels = [t('lPrincipal'), t('lInterest'), t('lExtra')];
    const showExtra = f.extra > 0;
    const dData = showExtra ? donutData : donutData.slice(0, 2);
    const dLabels = showExtra ? donutLabels : donutLabels.slice(0, 2);
    const dColors = [COLORS.navy, COLORS.amber, COLORS.emerald].slice(0, dData.length);
    if (!donutChart) {
      donutChart = new Chart($('donutChart'), {
        type: 'doughnut',
        data: { labels: dLabels, datasets: [{ data: dData, backgroundColor: dColors, borderWidth: 2, borderColor: '#fff' }] },
        options: {
          responsive: true, maintainAspectRatio: false, cutout: '62%',
          plugins: {
            legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 8, padding: 14 } },
            tooltip: { callbacks: { label: (c) => {
              const total = c.dataset.data.reduce((a, b) => a + b, 0);
              return ` ${c.label}: ${fmtMoneyCents(c.parsed)} (${((c.parsed / total) * 100).toFixed(1)}%)`;
            } } }
          }
        }
      });
    } else {
      donutChart.data.labels = dLabels;
      donutChart.data.datasets[0].data = dData;
      donutChart.data.datasets[0].backgroundColor = dColors;
      donutChart.update();
    }

    // Line (year-end balance)
    const years = Math.ceil(base.length / 12);
    const labels = [], b = [], e = [];
    const bal = (rows, m) => (m === 0 ? P : (m <= rows.length ? rows[m - 1].balance : 0));
    let extraDone = false;
    for (let y = 0; y <= years; y++) {
      labels.push(y);
      b.push(Math.round(bal(base, Math.min(y * 12, base.length))));
      if (extraDone) e.push(null);
      else {
        const val = bal(withExtra, y * 12);
        e.push(Math.round(val));
        if (val <= 0) extraDone = true;
      }
    }
    const datasets = [
      { label: t('lBase'), data: b, borderColor: COLORS.navy, backgroundColor: 'rgba(23,55,94,0.08)', fill: true, tension: 0.25, pointRadius: 0, borderWidth: 2.5 },
      { label: t('lWithExtra'), data: e, borderColor: COLORS.emerald, backgroundColor: 'rgba(16,185,129,0.12)', fill: true, tension: 0.25, pointRadius: 0, borderWidth: 2.5, spanGaps: false }
    ];
    const yTitle = t('lYear');
    if (!lineChart) {
      lineChart = new Chart($('lineChart'), {
        type: 'line',
        data: { labels, datasets },
        options: {
          responsive: true, maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          scales: {
            x: { title: { display: true, text: yTitle }, grid: { display: false }, ticks: { maxTicksLimit: 12 } },
            y: { beginAtZero: true, ticks: { callback: (val) => fmtCompact(val) }, grid: { color: '#eef2f7' } }
          },
          plugins: {
            legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 8, padding: 14 } },
            tooltip: { callbacks: {
              title: (items) => t('yearN')(items[0].label),
              label: (c) => c.parsed.y == null ? null : ` ${c.dataset.label}: ${fmtMoney(c.parsed.y)}`
            } }
          }
        }
      });
    } else {
      lineChart.data.labels = labels;
      lineChart.data.datasets[0].data = b;
      lineChart.data.datasets[0].label = t('lBase');
      lineChart.data.datasets[1].data = e;
      lineChart.data.datasets[1].label = t('lWithExtra');
      lineChart.options.scales.x.title.text = yTitle;
      lineChart.update();
    }
  }

  // ---------- Language / currency ----------
  function applyLang() {
    const L = I18N[state.lang];
    document.documentElement.lang = state.lang;
    document.title = L.title;
    const md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', L.description);
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const v = L[el.getAttribute('data-i18n')];
      if (typeof v === 'string') el.textContent = v;
    });
    $('methodHint').textContent = state.method === 'annuity' ? L.annuityHint : L.linearHint;
    buildFaqJsonLd();
  }

  function applyCurrency() {
    document.querySelectorAll('[data-currency]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.currency === state.currency)));
    document.querySelectorAll('.cur-sym').forEach((s) => (s.textContent = state.currency === 'JPY' ? '¥' : '$'));
    const step = state.currency === 'JPY' ? '10000' : '1000';
    inputs.price.step = step; inputs.down.step = step;
    inputs.extra.step = state.currency === 'JPY' ? '1000' : '50';
  }

  function setCurrency(c) {
    if (c === state.currency) return;
    const v = readInputs();
    const old = DEFAULTS[state.currency];
    // If amounts are still the defaults of the previous currency, swap to sensible defaults for the new one.
    const untouched = v.price === old.price && v.down === old.down && v.extra === old.extra;
    state.currency = c;
    if (untouched) fillInputs(DEFAULTS[c]);
    applyCurrency();
    calculate();
  }

  function setLang(lang) {
    state.lang = lang;
    applyLang();
    setCurrency(lang === 'ja' ? 'JPY' : 'USD'); // currency follows language
    render();
    syncUrl();
  }

  function fillInputs(d) {
    Object.keys(inputs).forEach((k) => { if (d[k] != null) inputs[k].value = d[k]; });
  }

  // ---------- JSON-LD (FAQPage) ----------
  function buildFaqJsonLd() {
    const container = document.querySelector(`.article .lang-${state.lang}`);
    if (!container) return;
    const items = [...container.querySelectorAll('[data-faq]')].map((d) => ({
      '@type': 'Question',
      name: d.querySelector('.faq-q').textContent.trim(),
      acceptedAnswer: { '@type': 'Answer', text: d.querySelector('.faq-a').textContent.trim() }
    }));
    let el = document.getElementById('ld-faq');
    if (!el) {
      el = document.createElement('script');
      el.type = 'application/ld+json';
      el.id = 'ld-faq';
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: state.lang, mainEntity: items });
  }

  // ---------- URL sharing ----------
  function buildShareUrl() {
    const v = readInputs();
    const p = new URLSearchParams({
      p: v.price, d: v.down, r: v.rate, y: v.years, e: v.extra,
      m: state.method, c: state.currency, lang: state.lang
    });
    return `${location.origin}${location.pathname}?${p.toString()}`;
  }
  let syncTimer = null;
  function syncUrl() {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      try { history.replaceState(null, '', buildShareUrl()); } catch (_) { /* file:// etc. */ }
    }, 300);
  }

  function toast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.style.opacity = '1';
    clearTimeout(toast._t);
    toast._t = setTimeout(() => (el.style.opacity = '0'), 2000);
  }

  async function copyShare() {
    const url = buildShareUrl();
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(url); ok = true; }
    } catch (_) { /* fall through */ }
    if (!ok) {
      const ta = document.createElement('textarea');
      ta.value = url; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
      ta.remove();
    }
    toast(ok ? t('copied') : t('copyFail'));
    if (ok) {
      const lbl = $('shareLabel');
      lbl.textContent = t('copied');
      setTimeout(() => (lbl.textContent = t('share')), 1800);
    }
  }

  // ---------- Init ----------
  function init() {
    // Initial values: URL params > currency defaults
    const d = Object.assign({}, DEFAULTS[state.currency]);
    const map = { p: 'price', d: 'down', r: 'rate', y: 'years', e: 'extra' };
    Object.keys(map).forEach((k) => {
      const val = parseFloat(params.get(k));
      if (isFinite(val) && val >= 0) d[map[k]] = val;
    });
    fillInputs(d);

    document.querySelectorAll('[data-method]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.method === state.method)));
    applyCurrency();
    applyLang();

    let timer = null;
    Object.values(inputs).forEach((el) => el.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(calculate, 120);
    }));

    document.querySelectorAll('[data-method]').forEach((b) => b.addEventListener('click', () => {
      state.method = b.dataset.method;
      document.querySelectorAll('[data-method]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      $('methodHint').textContent = t(state.method === 'annuity' ? 'annuityHint' : 'linearHint');
      calculate();
    }));
    document.querySelectorAll('[data-currency]').forEach((b) => b.addEventListener('click', () => setCurrency(b.dataset.currency)));
    document.querySelectorAll('[data-table]').forEach((b) => b.addEventListener('click', () => {
      state.tableView = b.dataset.table;
      document.querySelectorAll('[data-table]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      renderSchedule();
    }));
    $('langToggle').addEventListener('click', () => setLang(state.lang === 'ja' ? 'en' : 'ja'));
    $('shareBtn').addEventListener('click', copyShare);
    $('resetBtn').addEventListener('click', () => { fillInputs(DEFAULTS[state.currency]); calculate(); });
    $('year').textContent = new Date().getFullYear();

    calculate();
    // Chart.js is loaded with defer; draw charts once it is available.
    if (!window.Chart) {
      const s = document.querySelector('script[src*="chart.js"]');
      if (s) s.addEventListener('load', renderCharts);
    }
  }

  // Exposed for testing in the console
  window.__mortgage = { amortize, summarize, yearly };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
