// Financial calculators: live sliders, INR formatting, donut visuals,
// WhatsApp lead capture and a risk-profiler quiz. All client-side.

document.addEventListener('DOMContentLoaded', () => {
  const PHONE = '919821008139';

  const fmtINR = (n) => '\u20B9' + Math.round(Math.max(n, 0)).toLocaleString('en-IN');
  const fmtCompact = (n) => {
    n = Math.max(n, 0);
    if (n >= 1e7) return '\u20B9' + (n / 1e7).toFixed(2) + ' Cr';
    if (n >= 1e5) return '\u20B9' + (n / 1e5).toFixed(2) + ' L';
    return fmtINR(n);
  };
  const val = (id) => {
    const el = document.getElementById(id);
    return el ? parseFloat(el.value) : 0;
  };
  const setOut = (id, text) => {
    document.querySelectorAll(`[data-out="${id}"]`).forEach((el) => { el.textContent = text; });
  };
  const setDonut = (panel, pctTeal) => {
    const el = document.querySelector(`[data-out="${panel}-donut"]`);
    if (el) el.style.background = `conic-gradient(#0D2B5E 0 ${pctTeal}%, #F2B705 ${pctTeal}% 100%)`;
  };
  const wa = (tool, text) => {
    const link = document.querySelector(`[data-wa="${tool}"]`);
    if (link) link.href = `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
  };
  const sipFactor = (i, n) => (i > 0 ? ((Math.pow(1 + i, n) - 1) / i) * (1 + i) : n);

  // Slider label formatting
  const formatSlider = (input) => {
    const v = parseFloat(input.value);
    const fmt = input.getAttribute('data-format');
    let text = v;
    if (fmt === 'money') text = fmtCompact(v);
    else if (fmt === 'percent') text = v + '%';
    else if (fmt === 'years') text = v + (v === 1 ? ' year' : ' years');
    else if (fmt === 'age') text = v + ' yrs';
    setOut(input.id, text);
  };

  /* ---- Calculators ---- */
  const calcSip = () => {
    const p = val('sip-amount'), r = val('sip-return'), y = val('sip-years');
    const i = r / 1200, n = y * 12;
    const fv = p * sipFactor(i, n);
    const invested = p * n;
    const gains = fv - invested;
    setOut('sip-maturity', fmtINR(fv));
    setOut('sip-invested', fmtINR(invested));
    setOut('sip-gains', fmtINR(gains));
    setDonut('sip', fv > 0 ? (invested / fv) * 100 : 100);
    wa('sip', `Hello Ramjanm, I used the SIP calculator: ${fmtINR(p)}/month for ${y} years at ${r}% could grow to about ${fmtCompact(fv)}. I'd like to discuss starting or reviewing a SIP.`);
  };

  const calcGoal = () => {
    const t = val('goal-target'), r = val('goal-return'), y = val('goal-years');
    const i = r / 1200, n = y * 12;
    const p = t / sipFactor(i, n);
    const invested = p * n;
    const gains = t - invested;
    setOut('goal-sip', fmtINR(p));
    setOut('goal-invested', fmtINR(invested));
    setOut('goal-gains', fmtINR(gains));
    setDonut('goal', t > 0 ? (invested / t) * 100 : 100);
    wa('goal', `Hello Ramjanm, my goal is ${fmtCompact(t)} in ${y} years. The calculator suggests about ${fmtINR(p)}/month at ${r}%. I'd like help planning this goal.`);
  };

  const calcHlv = () => {
    const income = val('hlv-income'), age = val('hlv-age'), ret = val('hlv-retire');
    const cover = val('hlv-cover'), loans = val('hlv-loans');
    const n = Math.max(ret - age, 0);
    const realRate = (1 + 0.08) / (1 + 0.06) - 1;
    const pvIncome = realRate > 0 ? income * ((1 - Math.pow(1 + realRate, -n)) / realRate) : income * n;
    const needed = pvIncome + loans;
    const gap = Math.max(needed - cover, 0);
    setOut('hlv-gap', fmtCompact(gap));
    setOut('hlv-hlv', fmtINR(pvIncome));
    setOut('hlv-loans-out', fmtINR(loans));
    setOut('hlv-cover-out', fmtINR(cover));
    wa('hlv', `Hello Ramjanm, the term cover (HLV) calculator suggests I may need about ${fmtCompact(gap)} additional life cover. I'd like to review my protection.`);
  };

  const calcRetire = () => {
    const age = val('retire-age'), ret = val('retire-retage');
    const expense = val('retire-expense'), life = val('retire-life');
    const inflation = 0.06, preR = 0.11, postR = 0.07;
    const yearsTo = Math.max(ret - age, 0);
    const yearsIn = Math.max(life - ret, 1);
    const futureMonthly = expense * Math.pow(1 + inflation, yearsTo);
    const annualAtRet = futureMonthly * 12;
    const realPost = (1 + postR) / (1 + inflation) - 1;
    const corpus = realPost > 0 ? annualAtRet * ((1 - Math.pow(1 + realPost, -yearsIn)) / realPost) : annualAtRet * yearsIn;
    const i = preR / 12, nn = yearsTo * 12;
    const sip = nn > 0 ? corpus / sipFactor(i, nn) : corpus;
    setOut('retire-corpus', fmtCompact(corpus));
    setOut('retire-sip', fmtINR(sip));
    setOut('retire-future-expense', fmtINR(futureMonthly));
    wa('retire', `Hello Ramjanm, the retirement calculator estimates I'll need about ${fmtCompact(corpus)} by age ${ret}, investing roughly ${fmtINR(sip)}/month. I'd like to plan my retirement.`);
  };

  const calcChild = () => {
    const cage = val('child-age'), need = val('child-need'), cost = val('child-cost');
    const eduInfl = 0.08, ret = 0.11;
    const n = Math.max(need - cage, 0);
    const futCost = cost * Math.pow(1 + eduInfl, n);
    const i = ret / 12, m = n * 12;
    const sip = m > 0 ? futCost / sipFactor(i, m) : futCost;
    setOut('child-sip', fmtINR(sip));
    setOut('child-future', fmtCompact(futCost));
    setOut('child-years', n + (n === 1 ? ' year' : ' years'));
    wa('child', `Hello Ramjanm, planning for my child's education: about ${fmtCompact(futCost)} needed in ${n} years, roughly ${fmtINR(sip)}/month. I'd like guidance.`);
  };

  const recompute = { sip: calcSip, goal: calcGoal, hlv: calcHlv, retire: calcRetire, child: calcChild };

  document.querySelectorAll('input[type=range][data-format]').forEach((input) => {
    input.addEventListener('input', () => {
      formatSlider(input);
      Object.values(recompute).forEach((fn) => fn());
    });
    formatSlider(input);
  });
  Object.values(recompute).forEach((fn) => fn());

  /* ---- Tabs ---- */
  const tabs = document.querySelectorAll('[data-tool-tab]');
  const panels = document.querySelectorAll('[data-tool-panel]');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tool-tab');
      tabs.forEach((t) => t.classList.toggle('is-active', t === tab));
      panels.forEach((p) => p.classList.toggle('hidden', p.getAttribute('data-tool-panel') !== target));
    });
  });

  /* ---- Risk profiler quiz ---- */
  const quiz = document.querySelector('[data-quiz]');
  if (quiz) {
    quiz.querySelectorAll('[data-quiz-q]').forEach((group) => {
      group.querySelectorAll('.quiz-option').forEach((opt) => {
        opt.addEventListener('click', () => {
          group.querySelectorAll('.quiz-option').forEach((o) => o.classList.remove('is-selected'));
          opt.classList.add('is-selected');
        });
      });
    });

    const submit = quiz.querySelector('[data-quiz-submit]');
    const result = document.querySelector('[data-quiz-result]');
    submit?.addEventListener('click', () => {
      const groups = quiz.querySelectorAll('[data-quiz-q]');
      let total = 0, answered = 0;
      groups.forEach((g) => {
        const sel = g.querySelector('.quiz-option.is-selected');
        if (sel) { total += parseInt(sel.getAttribute('data-score'), 10); answered += 1; }
      });
      if (answered < groups.length) {
        submit.textContent = 'Please answer all questions';
        setTimeout(() => { submit.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> See my investor profile'; }, 1800);
        return;
      }
      let type, desc, mix;
      if (total <= 7) {
        type = 'Conservative';
        desc = 'You prioritise protecting your capital and prefer stability over high returns.';
        mix = 'Typical mix: mostly debt / safer instruments with a small equity allocation.';
      } else if (total <= 11) {
        type = 'Moderate';
        desc = 'You want a balance between steady growth and reasonable safety.';
        mix = 'Typical mix: a balanced blend of equity and debt.';
      } else {
        type = 'Aggressive';
        desc = 'You are comfortable with market ups and downs in pursuit of long-term growth.';
        mix = 'Typical mix: largely equity-oriented, with some diversification.';
      }
      setOut('quiz-type', type + ' investor');
      setOut('quiz-desc', desc);
      setOut('quiz-mix', mix);
      wa('quiz', `Hello Ramjanm, the risk profiler suggests I'm a ${type} investor. I'd like advice suited to my profile.`);
      result?.classList.remove('hidden');
      result?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }
});
