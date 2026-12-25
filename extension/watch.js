(() => {
  function platform(url) {
    if (url.protocol !== 'https:') return null;
    if (/^(www\.)?instagram\.com$/.test(url.hostname) && /^\/reels?(?:\/[\w-]+)?\/?$/.test(url.pathname)) return 'Instagram';
    if (/^(www\.)?youtube\.com$/.test(url.hostname) && /^\/shorts\/[\w-]+\/?$/.test(url.pathname)) return 'YouTube';
    return null;
  }

  function assess(text) {
    const t = text.normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim();
    if (!t) return {title: 'Caption unavailable', detail: 'Check the source manually.'};
    const admission = /(?:100\s*%|guaranteed|assured|direct)\s+(?:iit\s+)?(?:seat|admission)\b|\b(?:seat|admission)\s+(?:assurance|guaranteed|confirmed)\b/.test(t);
    const profit = /\b(?:double (?:your )?(?:money|cash|paisa|paise)|guaranteed (?:profit|returns?))\b/.test(t);
    const payment = /\b(?:pay|deposit|send|invest|transfer)\s+(?:(?:now|me|us|inr|rs\.?)\s*)?(?:[₹$]?\s*\d|money|cash|via upi|now\b)|\b\d+(?:\s+(?:rupees|rupaye))?\s+(?:bhejo|lagao)\b|\b(?:processing|booking|registration)\s+fee\b/.test(t);
    const secret = /\b(?:share|send|enter|tell)\b.{0,28}\b(?:otp|pin|cvv|password)\b/.test(t);
    const caution = /\b(?:never|do not|don't|fraud warning|scam awareness|fact check|how to avoid)\b/.test(t);
    const signals = [admission && 'Seat promise', profit && 'Return promise', payment && 'Payment request', secret && 'Credential request'].filter(Boolean);
    if (!signals.length) return {title: 'No matching caption signals', detail: 'Video authenticity is unverified.'};
    return {
      high: !caution && (secret || (payment && (admission || profit))),
      title: signals.join(' + '),
      detail: caution ? 'Possible safety advice. Review the context.' :
        admission ? 'Verify with the official admissions office before paying.' :
        'Verify independently. Keep passwords and OTPs private.'
    };
  }

  function area(node) {
    const b = node.getBoundingClientRect();
    return Math.max(0, Math.min(b.right, innerWidth) - Math.max(0, b.left)) *
      Math.max(0, Math.min(b.bottom, innerHeight) - Math.max(0, b.top));
  }

  function caption(video, site) {
    const youtube = site === 'YouTube';
    const selector = youtube ? 'h2, #video-title, yt-shorts-video-title-view-model' :
      'h1, [data-testid="post-caption"], span[dir="auto"]';
    const container = video.closest(youtube ? 'ytd-reel-video-renderer, ytd-shorts' : 'article');
    // Some reel layouts use anonymous wrappers. Never fall back to the whole page.
    for (let node = video.parentElement, i = 0; node && i < 12; node = node.parentElement, i++) {
      if (node.matches('main, body, html') || node.querySelectorAll('video').length > 1) break;
      const lines = [...node.querySelectorAll(selector)]
        .filter(el => area(el) && !el.closest('aside, nav, form, ul, [role="list"], [contenteditable="true"]'))
        .map(el => el.innerText.trim()).filter(Boolean);
      if (lines.length) return lines.sort((a,b) => b.length - a.length)[0].slice(0, 2000);
      if (node === container) break;
    }
    return '';
  }

  if (typeof window !== 'undefined' && !globalThis.chrome?.runtime?.id) {
    window.assessReel = assess;
    return;
  }
  if (typeof module !== 'undefined') {
    module.exports = {platform, assess, caption};
    return;
  }
  if (globalThis.stopFraudVeda) return globalThis.stopFraudVeda();
  const host = document.createElement('div');
  host.style.cssText = 'all:initial;position:fixed;top:16px;right:16px;z-index:2147483647';
  const root = host.attachShadow({mode:'closed'});
  root.innerHTML = '<style>section{width:min(285px,80vw);padding:16px;background:#0c1b2d;color:#eff6ff;font:14px/1.45 system-ui;border:1px solid #30cbb2;border-radius:16px;box-shadow:0 8px 32px #0005}section.warn{border-color:#ff796e;background:#39191e}strong{color:#57e6cd;letter-spacing:1px;font-size:11px}.warn strong{color:#ffac98}h3{margin:6px 0;font-size:16px}button{margin:12px 8px 0 0;padding:6px 10px;border-radius:8px;border:none;cursor:pointer;color:white;background:#34516c}</style><section role="status"><strong></strong><h3></h3><div></div><button>Pause video</button><button>Stop checks</button></section>';
  document.documentElement.append(host);
  const [pause, stop] = root.querySelectorAll('button');
  let active, last;
  function tick() {
    const site = platform(location);
    const videos = site && !document.hidden ? [...document.querySelectorAll('video')]
      .filter(v => !v.ended && area(v) > 10000)
      .sort((a,b) => Number(a.paused) - Number(b.paused) || area(b) - area(a)) : [];
    active = videos[0];
    pause.hidden = !active;
    pause.textContent = active?.paused ? 'Resume video' : 'Pause video';
    const text = active ? caption(active, site) : '';
    const key = JSON.stringify([location.pathname, !!active, text]);
    if (last === key) return;
    last = key;
    const result = active ? assess(text) : {title: site ? 'Waiting for video' : 'Checks paused', detail: 'Open an Instagram Reel or YouTube Short.'};
    root.querySelector('section').className = result.high ? 'warn' : '';
    root.querySelector('strong').textContent = result.high ? 'FRAUDVEDA / POSSIBLE FRAUD' : 'FRAUDVEDA / LOCAL CAPTION CHECK';
    root.querySelector('h3').textContent = result.title;
    root.querySelector('div').textContent = result.detail;
  }
  pause.onclick = () => {
    tick();
    if (active) active.paused ? active.play().catch(() => {}) : active.pause();
  };
  const timer = setInterval(tick, 800);
  stop.onclick = globalThis.stopFraudVeda = () => {
    clearInterval(timer);
    host.remove();
    delete globalThis.stopFraudVeda;
  };
  tick();
})();
