/* Kanyadet portal tools: accessibility, report a problem, English / Kiswahili.
   Add to any portal: <script src="./js/kanyadet-tool.js" defer></script>
   Extra translations: <span data-sw="Maandishi">Text</span> */
(() => {
  // Results Portal: it has its own controls, so put them and the other portals behind one gear
  if (window._kkToolsBar) {
    document.head.insertAdjacentHTML('beforeend', `<style>
/* Language, accessibility and report sit behind one toggle; their original design is unchanged */
.kk-tools:not(.kk-open)>:not(.kk-toggle){display:none!important}
.kk-toggle{display:inline-flex;align-items:center;gap:6px}
/* Open: a pop-up card that also holds the other portals */
.kk-tools.kk-open{flex-direction:column;align-items:stretch!important;gap:8px;width:min(330px,calc(100vw - 20px));max-height:calc(100dvh - 24px);overflow-y:auto;padding:12px;border-radius:18px;background:#fff;color:#223329;border:1px solid #BFCBC2;box-shadow:0 16px 45px rgba(0,0,0,.25)}
.kk-tools.kk-open>.kk-toggle{align-self:flex-end}
.kk-tools.kk-open>.kk-lang{align-self:center}
.kk-tools .kk-portals-title{margin-top:4px;text-align:center;font-weight:800;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#6B7F72}
.kk-tools .portal-grid{display:grid!important;grid-template-columns:1fr!important;gap:8px;margin:0!important}
.kk-tools .portal-link{display:flex!important;align-items:center;gap:10px;min-width:0}
.kk-tools .portal-txt{flex:1;min-width:0;text-align:left}
.kk-tools .portal-txt>*{display:block;white-space:normal!important;overflow:visible!important}
/* Nice toggles, in the portal's own green */
.kk-tools .kk-lang{position:relative;display:grid;grid-template-columns:1fr 1fr}
.kk-tools .kk-lang::before{content:'';position:absolute;top:2px;bottom:2px;left:2px;width:calc(50% - 2px);border-radius:999px;background:#3F5A4C;box-shadow:0 2px 8px rgba(0,0,0,.25);transition:transform .35s cubic-bezier(.3,1.4,.5,1)}
.kk-tools .kk-lang:has([data-l=sw][aria-pressed=true])::before{transform:translateX(100%)}
.kk-tools .kk-lang button{position:relative;min-width:44px;font-weight:700;background:none!important}
.kk-tools .kk-lang button[aria-pressed=true]{color:#fff}
.kk-tools [data-kk-open-a11y],.kk-tools [data-kk-report]{display:inline-flex;align-items:center;justify-content:space-between;gap:10px;transition:box-shadow .2s,transform .15s}
.kk-tools [data-kk-open-a11y]:active,.kk-tools [data-kk-report]:active{transform:scale(.96)}
.kk-tools [data-kk-open-a11y]::after,.kk-tools [data-kk-report]::after{content:'';flex-shrink:0;width:30px;height:17px;border-radius:99px;background:radial-gradient(circle 6px at 8.5px 50%,#fff 98%,transparent) #c5d0c9;transition:background .25s}
html:has(#kk-a11y-pop.on) .kk-tools [data-kk-open-a11y]::after{background:radial-gradient(circle 6px at 21.5px 50%,#fff 98%,transparent) #3F5A4C}
@media (prefers-reduced-motion:reduce){.kk-tools *,.kk-tools *::before,.kk-tools *::after{transition:none!important}}
/* The list now lives in the pop-up, not under the sign-in buttons */
.auth-links-title,.auth-links-title+.portal-grid{display:none!important}

/* Toggle styling for the three controls */
.kk-toggle{justify-content:center;width:40px;height:40px;border-radius:50%!important;font-size:18px;box-shadow:0 6px 18px rgba(15,76,129,.25);transition:transform .35s}
.kk-toggle:hover{transform:rotate(45deg)}
.kk-tools .kk-lang{position:relative;display:grid;grid-template-columns:1fr 1fr;padding:3px;border:0;background:#e8f0f8;border-radius:999px}
.kk-tools .kk-lang::before{content:'';position:absolute;top:3px;bottom:3px;left:3px;width:calc(50% - 3px);border-radius:999px;background:linear-gradient(135deg,#0f4c81,#3f8fc5);box-shadow:0 3px 10px rgba(15,76,129,.35);transition:transform .35s cubic-bezier(.3,1.4,.5,1)}
.kk-tools .kk-lang:has([data-l=sw][aria-pressed=true])::before{transform:translateX(100%)}
.kk-tools .kk-lang button{position:relative;min-width:52px;min-height:32px;font-weight:800;color:#0f4c81;background:none!important}
.kk-tools .kk-lang button[aria-pressed=true]{color:#fff}
.kk-tools.kk-open>[data-kk-open-a11y],.kk-tools.kk-open>[data-kk-report]{display:flex;align-items:center;gap:8px;min-height:44px;padding:8px 14px;border:0;border-radius:14px;font-weight:700;color:#0f4c81;background:#eef4fa;transition:background .25s,color .25s,transform .15s}
.kk-tools.kk-open>[data-kk-open-a11y]:active,.kk-tools.kk-open>[data-kk-report]:active{transform:scale(.97)}
/* A switch on the right shows whether Accessibility is open */
.kk-tools.kk-open>[data-kk-open-a11y]::after{content:'';margin-left:auto;width:36px;height:20px;border-radius:99px;background:radial-gradient(circle at 10px 10px,#fff 7px,transparent 8px) #c5d2e0}
html:has(#kk-a11y-pop.on) .kk-tools.kk-open>[data-kk-open-a11y]::after{background:radial-gradient(circle at 26px 10px,#fff 7px,transparent 8px) #0f4c81}
.kk-tools.kk-open>[data-kk-report]::after{content:'';margin-left:auto;width:36px;height:20px;border-radius:99px;background:radial-gradient(circle at 10px 10px,#fff 7px,transparent 8px) #c5d2e0}
#kk-a11y-pop input[type=checkbox]{appearance:none;width:42px;height:24px;border-radius:99px;background:#c5d2e0;position:relative;cursor:pointer;flex-shrink:0;transition:background .25s}
#kk-a11y-pop input[type=checkbox]::after{content:'';position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:transform .25s}
#kk-a11y-pop input[type=checkbox]:checked{background:#0f4c81}
#kk-a11y-pop input[type=checkbox]:checked::after{transform:translateX(18px)}
@media (prefers-reduced-motion:reduce){.kk-toggle,.kk-tools *,.kk-tools .kk-lang::before{transition:none!important}}
</style>`);
    (() => {
      let open = false;
      const paint = () => document.querySelectorAll('.kk-tools').forEach(bar => {
        let btn = bar.querySelector(':scope>.kk-toggle');
        if (!btn) {
          btn = Object.assign(document.createElement('button'), { type: 'button', className: 'kk-tbtn kk-toggle' });
          btn.onclick = e => {
            e.stopPropagation();
            open = !open;
            if (!open) document.getElementById('kk-a11y-pop')?.classList.remove('on');
            paint();
          };
          bar.prepend(btn);
        }
        const source = document.querySelector('.auth-links-title+.portal-grid');
        if (open && source && !bar.querySelector('.portal-grid')) {
          bar.append(Object.assign(document.createElement('div'), { className: 'kk-portals-title', textContent: 'Other portals' }), source.cloneNode(true));
        }
        bar.classList.toggle('kk-open', open);
        btn.setAttribute('aria-expanded', open);
        const label = open ? '\u2715' : '\u2699\uFE0F';
        if (btn.textContent !== label) btn.textContent = label;
        btn.setAttribute('aria-label', open ? 'Hide tools' : 'Language, accessibility and report a problem');
      });
      new MutationObserver(() => { if (document.querySelector('.kk-tools:not(:has(>.kk-toggle))')) paint(); })
        .observe(document.documentElement, { childList: true, subtree: true });
      addEventListener('keydown', e => { if (e.key === 'Escape' && open) { open = false; paint(); } });
      paint();
    })();
    return;
  }
  const SITE = 'https://kanyadet-school-admin.web.app/';
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const PORTALS = [
    [svg('<path d="M3 3v18h18M8 17v-5M13 17V8M18 17v-8"/>'), 'Results', SITE + 'Results-portal.html', '#e67e22', '#8e4a12', { en: 'Scores & rankings', sw: 'Alama na viwango' }],
    [svg('<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M18 14.5a7 7 0 0 1 4 6.5"/>'), 'Parents', 'https://kanyadet-school-parents.web.app/', '#27ae60', '#14683a', { en: 'Follow your child', sw: 'Fuatilia mtoto wako' }],
    [svg('<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5"/>'), 'Teachers', SITE + 'teachers.html', '#2980b9', '#17496b', { en: 'Classes & marks', sw: 'Madarasa na alama' }],
    [svg('<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4"/>'), 'Admin', SITE, '#8e44ad', '#51246a', { en: 'School control', sw: 'Usimamizi wa shule' }],
    [svg('<path d="M5 9a7 7 0 0 1 14 0v11H5zM9 2.5h6M8 14h8v6"/>'), 'Students', SITE + 'Report-Cards/Individual-student-portal.html', '#16a085', '#0b5a4b', { en: 'Report cards', sw: 'Kadi za ripoti' }]];
  // Compare paths without ".html" or "index" so clean URLs still match
  const page = u => { const x = new URL(u); return x.host + x.pathname.replace(/(index)?(\.html)?$/, ''); };
  const EMAIL = 'kanyadetprischool@gmail.com';
  const API = 'https://firestore.googleapis.com/v1/projects/kanyadet-school-admin/databases/(default)/documents/problemReports';
  const KEY = 'AIzaSyA_41WpdMjHJOU5s3gQ9aieIayZRvUoRLE'; // the public web key already in the portals
  const CATS = ['signin', 'unlock', 'scores', 'data', 'slow', 'other'];
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const prefs = read('kt-prefs', { size: 0, contrast: false, links: false, motion: false, spacing: false });
  let lang = read('kt-lang', 'en');

  // Common portal words. Add more as "English": "Kiswahili".
  const SW = { 'Dashboard': 'Dashibodi', 'Sign in': 'Ingia', 'Sign out': 'Ondoka', 'Log out': 'Ondoka', 'Home': 'Nyumbani', 'Messages': 'Ujumbe', 'Settings': 'Mipangilio', 'My Profile': 'Wasifu Wangu', 'Announcements': 'Matangazo', 'Attendance': 'Mahudhurio', 'Results': 'Matokeo', 'Students': 'Wanafunzi', 'Teachers': 'Walimu', 'Parents': 'Wazazi', 'Admins': 'Wasimamizi', 'Library': 'Maktaba', 'Search': 'Tafuta', 'Save': 'Hifadhi', 'Cancel': 'Ghairi', 'Submit': 'Wasilisha', 'Delete': 'Futa', 'Edit': 'Hariri', 'Close': 'Funga', 'Next': 'Endelea', 'Back': 'Rudi', 'Download': 'Pakua', 'Print': 'Chapisha', 'Report Cards': 'Kadi za Ripoti', 'Analytics': 'Takwimu', 'Name': 'Jina', 'Grade': 'Darasa', 'Term': 'Muhula', 'Year': 'Mwaka', 'Contact': 'Mawasiliano', 'Help': 'Msaada' };
  const T = {
    en: { title: 'Help & settings', access: 'Accessibility', report: 'Report a problem', size: 'Text size', contrast: 'High contrast', links: 'Underline links', motion: 'Reduce motion', spacing: 'Wider spacing', reset: 'Reset', kind: 'Type of problem', what: 'What happened?', hint: 'Do not include learners’ names or marks.', send: 'Send to admin', portals: 'Other portals', intro: 'Tell the admin what went wrong. It goes straight to them, and you do not need to be signed in.', tech: 'Include technical details (helps the admin fix it faster)', sizes: ['Normal', 'Large', 'Larger'], here: 'You’re here', name: 'Your name', contact: 'Phone or email (optional)', noname: 'Please enter your name.', sending: 'Sending…', sent: 'Report sent. Reference ', copy: 'Copy report', copied: 'Copied', empty: 'Describe the problem first.', opened: 'Your email app should open. Press send there to finish.', kinds: ['Cannot sign in', 'Fingerprint, PIN or screen lock', 'Scores or Quick Entry', 'Wrong or missing data', 'Slow or not loading', 'Something else'] },
    sw: { title: 'Msaada na mipangilio', access: 'Ufikivu', report: 'Ripoti tatizo', size: 'Ukubwa wa maandishi', contrast: 'Utofautishaji mkubwa', links: 'Pigia viungo mstari', motion: 'Punguza mwendo', spacing: 'Nafasi pana', reset: 'Weka upya', kind: 'Aina ya tatizo', what: 'Nini kilitokea?', hint: 'Usiweke majina wala alama za wanafunzi.', send: 'Tuma kwa msimamizi', portals: 'Tovuti nyingine', intro: 'Mweleze msimamizi kilichoharibika. Ujumbe unamfikia moja kwa moja, na si lazima uwe umeingia.', tech: 'Jumuisha maelezo ya kiufundi (humsaidia msimamizi kurekebisha haraka)', sizes: ['Kawaida', 'Kubwa', 'Kubwa zaidi'], here: 'Uko hapa', name: 'Jina lako', contact: 'Simu au barua pepe (si lazima)', noname: 'Tafadhali weka jina lako.', sending: 'Inatuma…', sent: 'Ripoti imetumwa. Kumbukumbu ', copy: 'Nakili ripoti', copied: 'Imenakiliwa', empty: 'Eleza tatizo kwanza.', opened: 'Programu ya barua pepe itafunguka. Bonyeza tuma hapo kumaliza.', kinds: ['Siwezi kuingia', 'Alama ya kidole, PIN au kufunga skrini', 'Alama au Quick Entry', 'Data si sahihi au inakosekana', 'Polepole au haifunguki', 'Jambo lingine'] }
  };

  document.head.insertAdjacentHTML('beforeend', `<style>
#kt-btn{position:fixed;left:16px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:15000;width:50px;height:50px;border:0;border-radius:50%;font-size:24px;color:#fff;cursor:pointer;background:linear-gradient(135deg,#0f4c81,#3f8fc5,#ffb84d);box-shadow:0 10px 28px rgba(0,0,0,.3)}
#kt{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:15002;box-sizing:border-box;width:min(330px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto;padding:12px;border:1px solid #BFCBC2;border-radius:18px;background:#fff;color:#223329;box-shadow:0 16px 45px rgba(0,0,0,.25);font:14px/1.45 'Plus Jakarta Sans',system-ui,sans-serif}
#kt[hidden]{display:none}
#kt button,#kt input,#kt select,#kt textarea{font:inherit}
#kt-x{display:block;margin-left:auto;width:40px;height:40px;border:1px solid #d5ddd8;border-radius:50%;background:#fff;color:#223329;font-size:20px;cursor:pointer;box-shadow:0 6px 18px rgba(15,76,129,.25)}
#kt .seg{display:grid;grid-template-columns:1fr 1fr;width:max-content;margin:0 auto 10px;padding:3px;border-radius:999px;background:#e8f0f8}
#kt .seg button{min-width:52px;min-height:32px;border:0;border-radius:999px;background:none;color:#0f4c81;font-weight:800;cursor:pointer}
#kt .seg button[aria-pressed=true]{background:linear-gradient(135deg,#0f4c81,#3f8fc5);color:#fff;box-shadow:0 3px 10px rgba(15,76,129,.35)}
#kt .kt-row{display:flex;justify-content:space-between;align-items:center;width:100%;min-height:44px;margin-bottom:8px;padding:8px 14px;border:0;border-radius:14px;background:#eef4fa;color:#0f4c81;font-weight:700;text-align:left;cursor:pointer}
#kt .kt-row::after{content:'';flex-shrink:0;width:36px;height:20px;border-radius:99px;background:radial-gradient(circle at 10px 10px,#fff 7px,transparent 8px) #c5d2e0}
#kt .kt-row[aria-expanded=true]::after{background:radial-gradient(circle at 26px 10px,#fff 7px,transparent 8px) #0f4c81}
#kt section{padding:2px 6px 12px}
#kt h2{margin:12px 0 8px;text-align:center;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#6B7F72}
#kt .row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:6px 0;cursor:pointer}
#kt .sw{appearance:none;width:40px;height:22px;border-radius:99px;background:#c5d2e0;position:relative;cursor:pointer;margin:0;flex-shrink:0;transition:.2s}
#kt .sw::after{content:'';position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#fff;transition:.2s}
#kt .sw:checked{background:#0f4c81}#kt .sw:checked::after{left:21px}
#kt .act{border:1px solid #c5d2e0;border-radius:10px;padding:7px 12px;background:#fff;color:#0f4c81;cursor:pointer}
#kt .main{background:#0f4c81;color:#fff;border-color:#0f4c81}
#kt input:not([type=checkbox]),#kt select,#kt textarea{box-sizing:border-box;width:100%;margin:4px 0 8px;padding:9px;border:1px solid #c5d2e0;border-radius:10px;background:#fff;color:#132238}
#kt small{display:block;color:#66788c;margin-bottom:8px}
html.kt-contrast{filter:contrast(1.35)}
html.kt-links a{text-decoration:underline!important}
html.kt-motion *{animation:none!important;transition:none!important;scroll-behavior:auto!important}
html.kt-spacing body :is(p,li,td,label,a,button){line-height:1.8!important;letter-spacing:.03em!important}
#kt .kt-portals{display:grid;gap:8px}
#kt .kt-portals a{position:relative;overflow:hidden;display:flex;align-items:center;gap:10px;padding:10px 12px;border:1.5px solid #d5ddd8;border-radius:14px;background:#f4f7f5;color:#223329;text-decoration:none}
#kt .kt-portals a::before{content:'';position:absolute;top:0;right:48px;width:34px;height:16px;background:#d9ebe4;clip-path:polygon(0 0,100% 0,25% 100%)}
#kt .kt-portals a[aria-current]{border-color:var(--a);background:#f7f4ee}
#kt .kt-tile{display:grid;place-items:center;flex-shrink:0;width:38px;height:38px;border-radius:11px;color:#fff;background:linear-gradient(145deg,var(--a),var(--b));box-shadow:0 4px 10px rgba(0,0,0,.2)}
#kt .kt-tile svg{width:20px;height:20px}
#kt .kt-txt{flex:1;min-width:0;line-height:1.3}
#kt .kt-txt b{display:block}
#kt .kt-txt span{display:block;font-size:11px;font-weight:600;color:#6B7F72}
#kt .kt-badge{position:relative;padding:3px 7px;border-radius:7px;background:#fbe9da;color:#a75510;font-size:10px;font-weight:800;text-transform:uppercase}
/* Premium motion */
#kt-btn{background-size:220% 220%;animation:kt-flow 4s ease infinite;transition:transform .35s cubic-bezier(.3,1.6,.5,1)}
#kt-btn:hover{transform:scale(1.15) rotate(90deg)}
#kt-btn::before,#kt-btn::after{content:'';position:absolute;inset:0;border-radius:50%;border:2px solid #3f8fc5;animation:kt-ping 2.4s ease-out infinite;pointer-events:none}
#kt-btn::after{border-color:#ffb84d;animation-delay:1.2s}
#kt{transform-origin:0 100%;animation:kt-pop .55s cubic-bezier(.2,1.5,.4,1)}
#kt>*,#kt .kt-portals a{animation:kt-rise .5s cubic-bezier(.2,1.3,.4,1) backwards}
#kt>.seg{animation-delay:.06s}
#kt>[data-part=access]{animation-delay:.12s}
#kt>[data-part=report]{animation-delay:.18s}
#kt>h2{animation-delay:.24s}
#kt .kt-portals a:nth-child(1){animation-delay:.28s}
#kt .kt-portals a:nth-child(2){animation-delay:.35s}
#kt .kt-portals a:nth-child(3){animation-delay:.42s}
#kt .kt-portals a:nth-child(4){animation-delay:.49s}
#kt .kt-portals a:nth-child(5){animation-delay:.56s}
#kt-x{transition:transform .4s cubic-bezier(.3,1.6,.5,1),background .2s,color .2s}
#kt-x:hover{transform:rotate(180deg) scale(1.1);background:#0f4c81;color:#fff}
#kt .seg button[aria-pressed=true]{background-size:220% 220%;animation:kt-flow 3s ease infinite}
#kt button:active{transform:scale(.94)}
#kt .kt-row{transition:transform .2s,box-shadow .2s}
#kt .kt-row:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(15,76,129,.18)}
#kt .kt-row[aria-expanded=true]::after,#kt .sw:checked{animation:kt-jelly .5s}
#kt section{animation:kt-drop .4s cubic-bezier(.2,1.3,.4,1)}
#kt .kt-portals a{transition:transform .3s cubic-bezier(.3,1.6,.5,1),box-shadow .3s,border-color .3s}
#kt .kt-portals a:hover,#kt .kt-portals a:focus-visible{transform:translateX(6px) scale(1.03);border-color:var(--a);box-shadow:0 10px 24px color-mix(in srgb,var(--a) 35%,transparent)}
#kt .kt-portals a::after{content:'';position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.9),transparent);transform:skewX(-20deg);pointer-events:none}
#kt .kt-portals a:hover::after{left:130%;transition:left .7s}
#kt .kt-portals a:hover .kt-tile{animation:kt-wiggle .6s}
#kt .kt-badge{animation:kt-glow 1.8s ease-in-out infinite}
@keyframes kt-flow{0%,100%{background-position:0 50%}50%{background-position:100% 50%}}
@keyframes kt-ping{from{transform:scale(1);opacity:.8}to{transform:scale(1.8);opacity:0}}
@keyframes kt-pop{from{opacity:0;transform:scale(.3) rotate(-8deg)}}
@keyframes kt-rise{from{opacity:0;transform:translateY(24px) scale(.9)}}
@keyframes kt-drop{from{opacity:0;transform:translateY(-12px)}}
@keyframes kt-jelly{30%{transform:scale(1.25,.75)}55%{transform:scale(.85,1.15)}75%{transform:scale(1.08,.95)}}
@keyframes kt-wiggle{20%{transform:rotate(-16deg) scale(1.2)}50%{transform:rotate(12deg) scale(1.15)}75%{transform:rotate(-6deg)}}
@keyframes kt-glow{50%{box-shadow:0 0 0 5px rgba(230,126,34,.22)}}
@media (prefers-reduced-motion:reduce){#kt,#kt *,#kt *::before,#kt *::after,#kt-btn,#kt-btn::before,#kt-btn::after{animation:none!important;transition:none!important}}
html.kt-motion #kt *::before,html.kt-motion #kt *::after,html.kt-motion #kt-btn::before,html.kt-motion #kt-btn::after{animation:none!important;transition:none!important}
#kt.kt-d3,#kt.kt-d3>*,#kt.kt-d3 .kt-portals a{animation:none}
/* Accessibility floats over the card; Report is a window in the middle of the screen */
#kt section[data-body=access]{position:absolute;left:20px;right:20px;z-index:2;margin-top:-4px;padding:14px 18px;border:1px solid #BFCBC2;border-radius:18px;background:#fff;box-shadow:0 16px 45px rgba(0,0,0,.28)}
#kt section[data-body=access] h3{margin:0 0 6px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#6B7F72}
#kt section[data-body=access] .row{min-height:44px;border-bottom:1px solid #e6ece8}
#kt section[data-body=access] select{width:auto;margin:0}
#kt #kt-reset{margin-top:10px}
#kt section[data-body=report]:not([hidden]){position:fixed;inset:0;z-index:3;display:grid;place-items:center;padding:12px;background:rgba(22,36,29,.45);backdrop-filter:blur(6px)}
#kt .kt-modal{position:relative;box-sizing:border-box;width:min(460px,100%);max-height:calc(100dvh - 24px);overflow:auto;padding:22px;border-radius:20px;background:#fff;box-shadow:0 24px 70px rgba(0,0,0,.4)}
#kt .kt-modal h3{margin:0 40px 4px 0;font-size:20px;color:#223329}
#kt .kt-modal p{margin:0 0 14px;color:#5d6f64}
#kt .kt-modal label{display:block;font-weight:700}
#kt .kt-modal label input,#kt .kt-modal label select,#kt .kt-modal label textarea{font-weight:400}
#kt .kt-modal .kt-check{display:flex;gap:8px;align-items:center;margin-bottom:12px;font-weight:400}
#kt .kt-modal .kt-check input{width:18px;height:18px;margin:0;flex-shrink:0;accent-color:#3F5A4C}
#kt .kt-shut{position:absolute;top:14px;right:14px;width:34px;height:34px;border:1px solid #d5ddd8;border-radius:50%;background:#fff;color:#223329;cursor:pointer}
#kt.kt-d3 section{animation:none}
#kt .kt-ring{position:absolute;top:8px;right:14px;width:36px;height:36px}
#kt .kt-bar{display:block;width:100%;height:8px;margin:0 0 12px}
@media print{.kt-fx,#kt,#kt-btn{display:none!important}}
</style>`);

  const btn = Object.assign(document.createElement('button'), { id: 'kt-btn', type: 'button', textContent: '⚙️' });
  const panel = Object.assign(document.createElement('div'), { id: 'kt', hidden: true });
  panel.setAttribute('role', 'dialog');
  // Kept outside <body> so the contrast filter cannot move these fixed controls
  document.documentElement.append(btn, panel);

  function apply() {
    const root = document.documentElement;
    ['contrast', 'links', 'motion', 'spacing'].forEach(k => root.classList.toggle('kt-' + k, !!prefs[k]));
    document.body.style.zoom = [1, 1.12, 1.25][prefs.size] || 1;
    save('kt-prefs', prefs);
  }

  // Swap exact labels only, keeping the English so it can be restored. Tables and typed text are left alone.
  const originals = new WeakMap();
  function translate(root) {
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n; (n = walk.nextNode());) {
      if (n.parentElement?.closest('script,style,textarea,td,#kt,[data-sw]')) continue;
      // Forget the saved English if the portal has since changed this text
      const seen = originals.get(n);
      const en = seen && (n.nodeValue === seen.en || n.nodeValue === seen.sw) ? seen.en : n.nodeValue, key = en.trim();
      if (!SW[key]) continue;
      const sw = en.replace(key, SW[key]);
      originals.set(n, { en, sw });
      const next = lang === 'sw' ? sw : en;
      if (n.nodeValue !== next) n.nodeValue = next;
    }
    document.querySelectorAll('[data-sw]').forEach(el => {
      el.dataset.en ||= el.textContent;
      const next = lang === 'sw' ? el.dataset.sw : el.dataset.en;
      if (el.textContent !== next) el.textContent = next;
    });
  }

  function draw() {
    const t = T[lang];
    btn.title = btn.ariaLabel = t.title;
    panel.setAttribute('aria-label', t.title);
    // Keep opened parts open when the language or settings redraw
    const opened = [...panel.querySelectorAll('[aria-expanded=true]')].map(b => b.dataset.part);
    const row = (part, label) => `<button type="button" class="kt-row" data-part="${part}" aria-expanded="${opened.includes(part)}">${label}</button>`;
    const hide = part => opened.includes(part) ? '' : 'hidden';
    panel.innerHTML = `<button type="button" id="kt-x" aria-label="Close">×</button>
      <div class="seg" role="group" aria-label="Language / Lugha">${['en', 'sw'].map(l => `<button type="button" data-lang="${l}" aria-pressed="${l === lang}">${l.toUpperCase()}</button>`).join('')}</div>
      ${row('access', 'Aa&ensp;' + t.access)}
      <section data-body="access" ${hide('access')}>
        <h3>${t.access}</h3><svg class="kt-ring" viewBox="-20 -20 40 40" aria-hidden="true"></svg>
        <label class="row"><span>${t.size}</span><select id="kt-size">${t.sizes.map((n, i) => `<option value="${i}" ${prefs.size === i ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        ${['contrast', 'links', 'motion', 'spacing'].map(k => `<label class="row"><span>${t[k]}</span><input type="checkbox" class="sw" data-pref="${k}" ${prefs[k] ? 'checked' : ''}></label>`).join('')}
        <button type="button" class="act" id="kt-reset">${t.reset}</button></section>
      ${row('report', t.report)}
      <section data-body="report" ${hide('report')}><div class="kt-modal" role="dialog" aria-modal="true" aria-labelledby="kt-report-title">
        <button type="button" class="kt-shut" aria-label="Close">×</button>
        <h3 id="kt-report-title">${t.report}</h3><p>${t.intro}</p><svg class="kt-bar" aria-hidden="true"></svg>
        <label>${t.name}<input id="kt-name" maxlength="80" autocomplete="name"></label>
        <label>${t.contact}<input id="kt-contact" maxlength="80"></label>
        <label>${t.kind}<select id="kt-kind">${t.kinds.map((k, i) => `<option value="${CATS[i]}">${k}</option>`).join('')}</select></label>
        <label>${t.what}<textarea id="kt-text" rows="4" maxlength="1000"></textarea></label>
        <label class="kt-check"><input type="checkbox" id="kt-tech" checked>${t.tech}</label>
        <small>${t.hint}</small>
        <button type="button" class="act main" id="kt-send">${t.send}</button> <button type="button" class="act" id="kt-copy">${t.copy}</button>
        <small id="kt-msg" role="status"></small></div></section>
      <h2>${t.portals}</h2><nav class="kt-portals">${PORTALS.map(([icon, name, url, a, b, sub]) => { const here = page(url) === page(location.href); return `<a href="${url}" style="--a:${a};--b:${b}"${here ? ' aria-current="page"' : ''}><span class="kt-tile">${icon}</span><span class="kt-txt"><b>${lang === 'sw' ? SW[name] || name : name}</b><span>${sub[lang]}</span></span>${here ? `<span class="kt-badge">${t.here}</span>` : ''}</a>`; }).join('')}</nav>`;
  }

  // Page path only: query strings and hashes can hold private values
  const report = () => {
    const text = panel.querySelector('#kt-text').value.trim();
    if (!text) { panel.querySelector('#kt-msg').textContent = T[lang].empty; shake(); return null; }
    const tech = panel.querySelector('#kt-tech').checked ? `\n\nPage: ${location.origin}${location.pathname}\nDate: ${new Date().toLocaleString('en-KE')}\nScreen: ${innerWidth}x${innerHeight}\nBrowser: ${navigator.userAgent}` : '';
    return `${panel.querySelector('#kt-kind').value}\n\n${text}${tech}`;
  };

  // Same collection and fields as the Results Portal form, so the admin sees all reports together
  async function send(button, msg, body) {
    const value = id => panel.querySelector(id).value.trim();
    const name = value('#kt-name');
    if (name.length < 2) { msg.textContent = T[lang].noname; shake(); return; }
    const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const ref = 'PRB-' + [...crypto.getRandomValues(new Uint8Array(8))].map(n => letters[n % letters.length]).join('');
    const str = v => ({ stringValue: v });
    const fields = { ref: str(ref), name: str(name), contact: str(value('#kt-contact')), category: str(value('#kt-kind')), message: str(value('#kt-text')),
      diag: str(panel.querySelector('#kt-tech').checked ? (document.title + '\n' + body).slice(0, 1800) : ''), lang: str(lang), uid: str(window._currentUser?.uid || ''), status: str('new'), at: { integerValue: String(Date.now()) } };
    button.disabled = true;
    msg.textContent = T[lang].sending;
    try {
      const res = await fetch(`${API}?documentId=${ref}&key=${KEY}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ fields }), signal: AbortSignal.timeout(9000) });
      if (!res.ok) throw new Error(res.status + ' ' + await res.text());
      msg.textContent = T[lang].sent + ref;
      burst(button, 60, 160);
      panel.querySelector('#kt-text').value = '';
      meters();
    } catch (err) {
      // Fall back to email so the report is not lost
      console.warn('Report not saved:', err);
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Portal problem: ' + document.title)}&body=${encodeURIComponent(name + '\n' + body)}`;
      msg.textContent = T[lang].opened;
    }
    button.disabled = false;
  }

  // D3 drives the entrance and bursts. If it cannot load, the CSS animations above still run.
  const calm = () => prefs.motion || matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.head.append(Object.assign(document.createElement('script'), {
    src: 'https://cdnjs.cloudflare.com/ajax/libs/d3/7.9.0/d3.min.js',
    onload: () => { panel.classList.add('kt-d3'); orbit(); }
  }));

  function intro() {
    if (!window.d3 || calm()) return;
    // Clear the inline styles at the end so hover effects work again
    const enter = (sel, from, wait, ease) => sel.interrupt().style('opacity', 0)
      .transition().delay(wait).duration(800).ease(ease)
      .styleTween('opacity', () => t => Math.max(0, Math.min(1, t * 2)))
      .styleTween('transform', () => t => from(1 - t))
      .on('end', function () { this.style.opacity = this.style.transform = ''; });
    const card = d3.select(panel);
    enter(card, k => `scale(${1 - .6 * k}) rotate(${-8 * k}deg)`, 0, d3.easeBackOut.overshoot(1.6));
    enter(d3.selectAll(panel.querySelectorAll(':scope>:not([hidden])')), k => `translateY(${28 * k}px)`, (d, i) => 80 + i * 60, d3.easeElasticOut.period(.5));
    enter(card.selectAll('.kt-portals a'), k => `translateX(${-70 * k}px)`, (d, i) => 300 + i * 80, d3.easeElasticOut.period(.45));
  }

  function burst(el, count = 18, reach = 60) {
    if (!window.d3 || calm()) return;
    const r = el.getBoundingClientRect(), x = r.right - 24, y = r.top + r.height / 2;
    const color = d3.scaleOrdinal(['#0f4c81', '#3f8fc5', '#ffb84d', '#e67e22', '#27ae60', '#8e44ad']);
    const svg = d3.select(document.documentElement).append('svg').attr('class', 'kt-fx').attr('aria-hidden', 'true')
      .style('position', 'fixed').style('inset', 0).style('width', '100%').style('height', '100%')
      .style('pointer-events', 'none').style('z-index', 15003);
    svg.selectAll('path').data(d3.range(count)).join('path')
      .attr('d', d3.symbol().type((d, i) => d3.symbols[i % d3.symbols.length]).size(60))
      .attr('fill', d => color(d)).attr('transform', `translate(${x},${y})`)
      .transition().duration(() => 600 + Math.random() * 500).ease(d3.easeCubicOut)
      .attr('transform', d => {
        const a = d / count * 2 * Math.PI, far = reach * (.5 + Math.random());
        return `translate(${x + Math.cos(a) * far},${y + Math.sin(a) * far}) rotate(${Math.random() * 540}) scale(.3)`;
      })
      .style('opacity', 0);
    setTimeout(() => svg.remove(), 1200);
  }

  const HUES = ['#0f4c81', '#3f8fc5', '#ffb84d', '#e67e22', '#27ae60', '#8e44ad'];
  const overlay = (name, z) => d3.select(document.documentElement).append('svg').attr('class', 'kt-fx ' + name).attr('aria-hidden', 'true')
    .style('position', 'fixed').style('inset', 0).style('width', '100%').style('height', '100%')
    .style('pointer-events', 'none').style('z-index', z);

  // Bubbles that bump into each other and run from the pointer. They only run while the card is open.
  let sim, mouse;
  function bubbles() {
    stopBubbles();
    if (!window.d3 || calm()) return;
    const box = () => panel.getBoundingClientRect(), r = box();
    const nodes = d3.range(16).map(i => ({ r: 5 + Math.random() * 11, x: Math.random() * r.width, y: Math.random() * r.height, c: HUES[i % HUES.length] }));
    const dots = overlay('kt-bubbles', 15003).selectAll('circle').data(nodes).join('circle')
      .attr('r', d => d.r).attr('fill', d => d.c).attr('opacity', .2);
    sim = d3.forceSimulation(nodes).alphaDecay(0).velocityDecay(.08)
      .force('hit', d3.forceCollide(d => d.r + 3))
      .on('tick', () => {
        if (calm()) return stopBubbles();
        const b = box();
        nodes.forEach(d => {
          d.vx += (Math.random() - .5) * .25; d.vy += (Math.random() - .5) * .25 - .01;
          if (mouse) {
            const dx = b.left + d.x - mouse[0], dy = b.top + d.y - mouse[1], far = Math.hypot(dx, dy) || 1;
            if (far < 80) { d.vx += dx / far * 1.2; d.vy += dy / far * 1.2; }
          }
          d.vx = Math.max(-3, Math.min(3, d.vx)); d.vy = Math.max(-3, Math.min(3, d.vy));
          if (d.x < d.r || d.x > b.width - d.r) { d.vx *= -1; d.x = Math.max(d.r, Math.min(b.width - d.r, d.x)); }
          if (d.y < d.r || d.y > b.height - d.r) { d.vy *= -1; d.y = Math.max(d.r, Math.min(b.height - d.r, d.y)); }
        });
        dots.attr('cx', d => b.left + d.x).attr('cy', d => b.top + d.y);
      });
  }
  function stopBubbles() { sim?.stop(); sim = null; mouse = null; document.querySelector('.kt-bubbles')?.remove(); }

  function fireworks(on = panel) {
    if (!window.d3 || calm()) return;
    const r = on.getBoundingClientRect(), svg = overlay('kt-boom', 15004);
    [[.15, .1], [.85, .25], [.5, 0]].forEach(([fx, fy], j) => {
      const x = r.left + r.width * fx, y = Math.max(30, r.top + r.height * fy);
      svg.append('g').selectAll('line').data(d3.range(14)).join('line')
        .attr('stroke', HUES[(j * 2 + 2) % HUES.length]).attr('stroke-width', 3).attr('stroke-linecap', 'round')
        .attr('x1', x).attr('y1', y).attr('x2', x).attr('y2', y).attr('opacity', 0)
        .transition().delay(j * 220).duration(0).attr('opacity', 1)
        .transition().duration(450).ease(d3.easeCubicOut)
        .attr('x2', i => x + Math.cos(i / 14 * 2 * Math.PI) * 70).attr('y2', i => y + Math.sin(i / 14 * 2 * Math.PI) * 70)
        .transition().duration(400)
        .attr('x1', i => x + Math.cos(i / 14 * 2 * Math.PI) * 80).attr('y1', i => y + Math.sin(i / 14 * 2 * Math.PI) * 80).attr('opacity', 0);
    });
    setTimeout(() => svg.remove(), 1600);
  }

  // A ring from wherever you press, and sparkles that follow the pointer over the card
  function ripple(x, y) {
    if (!window.d3 || calm()) return;
    const svg = overlay('kt-ripple', 15004);
    svg.selectAll('circle').data([0, 1, 2]).join('circle').attr('cx', x).attr('cy', y).attr('r', 0)
      .attr('fill', 'none').attr('stroke', d => HUES[d + 1]).attr('stroke-width', 3)
      .transition().delay(d => d * 90).duration(550).ease(d3.easeCubicOut).attr('r', 55).attr('stroke-width', 0);
    setTimeout(() => svg.remove(), 900);
  }
  let last = 0;
  function sparkle(x, y) {
    if (!window.d3 || calm() || Date.now() - last < 45) return;
    last = Date.now();
    const svg = overlay('kt-spark', 15004);
    svg.append('path').attr('d', d3.symbol(d3.symbolStar, 70)()).attr('fill', HUES[last % HUES.length])
      .attr('transform', `translate(${x},${y})`)
      .transition().duration(600).attr('transform', `translate(${x + (Math.random() - .5) * 30},${y + 34}) rotate(220) scale(0)`);
    setTimeout(() => svg.remove(), 650);
  }
  panel.addEventListener('pointermove', e => { mouse = [e.clientX, e.clientY]; sparkle(e.clientX, e.clientY); });
  panel.addEventListener('pointerleave', () => { mouse = null; });
  panel.addEventListener('pointerdown', e => ripple(e.clientX, e.clientY));

  // Planets circling the gear while the card is closed
  function orbit() {
    const planets = overlay('kt-orbit', 15001).selectAll('circle').data(d3.range(5)).join('circle').attr('fill', i => HUES[i + 1]);
    d3.timer(t => {
      const off = btn.hidden || calm();
      planets.attr('display', off ? 'none' : null);
      if (off) return;
      const r = btn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      planets.attr('cx', i => x + Math.cos(t / 600 + i * 1.257) * (34 + 5 * Math.sin(t / 300 + i)))
        .attr('cy', i => y + Math.sin(t / 600 + i * 1.257) * (34 + 5 * Math.sin(t / 300 + i)))
        .attr('r', i => 3 + 1.5 * Math.sin(t / 200 + i * 2));
    });
  }

  // Ring: how many settings are on. Bar: how much of the report is filled in.
  function meters() {
    if (!window.d3) return;
    const time = calm() ? 0 : 600;
    const ring = d3.select(panel.querySelector('.kt-ring'));
    if (!ring.empty()) {
      const on = ['contrast', 'links', 'motion', 'spacing'].filter(k => prefs[k]).length + (prefs.size ? 1 : 0);
      const arc = d3.arc().innerRadius(13).outerRadius(18).startAngle(0).cornerRadius(3);
      ring.selectAll('path').data([1, on / 5]).join(e => e.append('path').property('end', 0))
        .attr('fill', (d, i) => i ? '#0f4c81' : '#e8f0f8')
        .transition().duration(time).ease(d3.easeElasticOut)
        .attrTween('d', function (d) {
          const to = d * 2 * Math.PI, mix = d3.interpolate(this.end, to);
          this.end = to;
          return t => arc({ endAngle: Math.max(0, mix(t)) });
        });
      ring.selectAll('text').data([on]).join('text').attr('text-anchor', 'middle').attr('dy', '.35em')
        .attr('font-size', 12).attr('font-weight', 800).attr('fill', '#0f4c81').text(d => d);
    }
    const bar = d3.select(panel.querySelector('.kt-bar'));
    if (!bar.empty()) {
      const done = ['#kt-name', '#kt-text'].filter(id => panel.querySelector(id).value.trim()).length / 2;
      bar.selectAll('rect').data([1, done]).join(e => e.append('rect').attr('width', 0))
        .attr('height', 8).attr('rx', 4).attr('fill', (d, i) => i ? (d === 1 ? '#27ae60' : '#3f8fc5') : '#e8f0f8')
        .transition().duration(time).ease(d3.easeBackOut).attr('width', d => d * 100 + '%');
    }
  }

  // The pop-up springs open and its rows or fields slide in one by one
  function enterPop(part) {
    meters();
    if (!window.d3 || calm()) return;
    const box = d3.select(panel.querySelector(part === 'report' ? '.kt-modal' : '[data-body=access]'));
    const clear = function () { this.style.opacity = this.style.transform = ''; };
    // Star bursts, measured before the pop-up starts scaling
    fireworks(box.node());
    box.interrupt().style('opacity', 0).transition().duration(700).ease(d3.easeElasticOut.period(.55))
      .styleTween('opacity', () => t => Math.min(1, t * 2))
      .styleTween('transform', () => t => `scale(${.5 + .5 * t}) translateY(${60 * (1 - t)}px)`)
      .on('end', clear);
    box.selectAll(':scope>label,:scope>h3,:scope>p,:scope>button.act').interrupt().style('opacity', 0)
      .transition().delay((d, i) => 100 + i * 55).duration(500).ease(d3.easeBackOut.overshoot(2))
      .styleTween('opacity', () => t => Math.max(0, Math.min(1, t)))
      .styleTween('transform', function (d, i) { return t => `translateX(${(i % 2 ? 50 : -50) * (1 - t)}px)`; })
      .on('end', clear);
  }

  // A head shake when something is missing
  function shake() {
    if (!window.d3 || calm()) return;
    d3.select(panel.querySelector('.kt-modal')).transition().duration(450).ease(d3.easeLinear)
      .styleTween('transform', () => t => `translateX(${Math.sin(t * Math.PI * 7) * 14 * (1 - t)}px)`);
  }

  function popup(part) {
    panel.querySelectorAll('[data-body]').forEach(el => {
      el.hidden = el.dataset.body !== part;
      panel.querySelector(`[data-part="${el.dataset.body}"]`).setAttribute('aria-expanded', !el.hidden);
    });
    // Bubbles would float over the report form
    if (part === 'report') stopBubbles(); else if (!sim) bubbles();
    if (part) enterPop(part);
  }
  const openPart = () => panel.querySelector('[data-body]:not([hidden])')?.dataset.body;

  const show = open => { panel.hidden = !open; btn.hidden = open; if (open) { panel.querySelector('#kt-x').focus(); intro(); fireworks(); bubbles(); } else stopBubbles(); };
  btn.onclick = () => show(true);
  // Clicking outside closes the pop-up
  document.addEventListener('pointerdown', e => { if (!panel.hidden && !panel.contains(e.target)) show(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { if (openPart()) popup(null); else { show(false); btn.focus(); } } });
  panel.addEventListener('change', e => { if (e.target.id === 'kt-size') { prefs.size = Number(e.target.value); apply(); } const k = e.target.dataset.pref; if (k) { prefs[k] = e.target.checked; apply(); if (e.target.checked) burst(e.target, 12, 34); } meters(); });
  panel.addEventListener('input', meters);
  panel.addEventListener('click', async e => {
    const b = e.target.closest('button');
    // Pressing outside a pop-up closes it
    if (openPart() === 'report' && e.target.matches('[data-body=report]')) return popup(null);
    if (openPart() === 'access' && !e.target.closest('[data-body=access],[data-part]')) popup(null);
    if (!b) return;
    if (b.dataset.lang) { lang = b.dataset.lang; save('kt-lang', lang); document.documentElement.lang = lang; draw(); translate(document.body); intro(); meters(); }
    else if (b.dataset.part) {
      const part = openPart() === b.dataset.part ? null : b.dataset.part;
      popup(part);
      if (part) burst(b);
      if (part === 'report') panel.querySelector('#kt-name').focus();
    }
    else if (b.classList.contains('kt-shut')) popup(null);
    else if (b.id === 'kt-x') show(false);
    else if (b.id === 'kt-reset') { Object.assign(prefs, { size: 0, contrast: false, links: false, motion: false, spacing: false }); apply(); draw(); meters(); }
    else if (b.id === 'kt-send' || b.id === 'kt-copy') {
      const body = report();
      if (!body) return;
      const msg = panel.querySelector('#kt-msg');
      if (b.id === 'kt-send') await send(b, msg, body);
      else { try { await navigator.clipboard.writeText(body); msg.textContent = T[lang].copied; } catch (err) { msg.textContent = body; } }
    }
  });

  apply();
  draw();
  if (lang === 'sw') { document.documentElement.lang = 'sw'; translate(document.body); }
  // Translate content that portals add after loading
  let timer;
  new MutationObserver(() => { if (lang === 'sw') { clearTimeout(timer); timer = setTimeout(() => translate(document.body), 300); } })
    .observe(document.body, { childList: true, subtree: true });
})();