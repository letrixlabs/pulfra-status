(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,92824,2601,92191,e=>{"use strict";var s=e.i(43476),t=e.i(71645);e.s(["default",()=>A],92191),e.s(["default",()=>n],2601);let a={bg:"#F7F8FA",surface:"#FFFFFF",panel:"#FAFBFC",line:"#E3E6EC",lineSoft:"#EEF0F4",lineStrong:"#D3D7DF",hoverBg:"rgba(13,16,23,0.035)",ink:"#0D1017",dim:"#535B6A",faint:"#656C7D",track:"#E6E9EF",green:"#0D7B55",greenSoft:"#E4F4ED",amber:"#B14F0B",amberSoft:"#FDF0E6",amberRing:"#F5D5BC",red:"#C93A33",redSoft:"#FBEAE8",redRing:"#F3C6C2",blue:"#2F5BD3",blueSoft:"#E9EFFC",brand:"#565CD6",accentText:"#4A50C8",onAccent:"#FFFFFF",onState:"#FFFFFF",shadow:"0 1px 2px rgba(13,16,23,0.04)",selection:"rgba(86,92,214,0.18)"},r={bg:"#0A0D13",surface:"#10141C",panel:"#0C1017",line:"#1E2430",lineSoft:"#181D27",lineStrong:"#2A3140",hoverBg:"rgba(233,236,242,0.04)",ink:"#E9ECF2",dim:"#A0A8BA",faint:"#80899C",track:"#1B212C",green:"#2FD19F",greenSoft:"#0F2721",amber:"#F5A524",amberSoft:"#2A2113",amberRing:"#4A3617",red:"#FF6B66",redSoft:"#2C1718",redRing:"#4D2224",blue:"#7AA2FF",blueSoft:"#142036",brand:"#8B91E8",accentText:"#A3A8F0",onAccent:"#0A0D13",onState:"#0A0D13",shadow:"none",selection:"rgba(139,145,232,0.32)"};function n({data:e,themeToggle:t}){return(0,s.jsx)(F,{data:e,palette:r,themeToggle:t})}new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"});var i=e.i(58553),p=e.i(81010);function o(e,s){return{"--sp-bg":e.bg,"--sp-surface":e.surface,"--sp-panel":e.panel,"--sp-line":e.line,"--sp-line-soft":e.lineSoft,"--sp-line-strong":e.lineStrong,"--sp-hover-bg":e.hoverBg,"--sp-ink":e.ink,"--sp-dim":e.dim,"--sp-faint":e.faint,"--sp-track":e.track,"--sp-green":e.green,"--sp-green-soft":e.greenSoft,"--sp-amber":e.amber,"--sp-amber-soft":e.amberSoft,"--sp-amber-ring":e.amberRing,"--sp-red":e.red,"--sp-red-soft":e.redSoft,"--sp-red-ring":e.redRing,"--sp-blue":e.blue,"--sp-blue-soft":e.blueSoft,"--sp-neutral":e.dim,"--sp-neutral-soft":e.hoverBg,"--sp-neutral-ring":e.line,"--sp-brand":e.brand,"--sp-accent-text":e.accentText,"--sp-on-accent":e.onAccent,"--sp-on-state":e.onState,"--sp-accent-user":s,"--sp-shadow":e.shadow,"--sp-selection":e.selection,"--sp-font":'var(--font-geist), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'}}let l=`
.sp-root {
  --sp-col: 820px;
  width: 100%;
  min-height: 100vh;
  background: var(--sp-bg);
  color: var(--sp-ink);
  font-family: var(--sp-font);
  font-size: 14px;
  line-height: 1.55;
  letter-spacing: -0.006em;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
  scrollbar-width: thin;
  scrollbar-color: var(--sp-line-strong) transparent;
}
.sp-root *,
.sp-root *::before,
.sp-root *::after { box-sizing: border-box; }
.sp-root ::selection { background: var(--sp-selection); }
.sp-root ::-webkit-scrollbar { width: 11px; height: 11px; }
.sp-root ::-webkit-scrollbar-thumb {
  background: var(--sp-line-strong);
  border-radius: 9px;
  border: 3px solid transparent;
  background-clip: padding-box;
}
.sp-root ::-webkit-scrollbar-thumb:hover { background: var(--sp-faint); }
.sp-root :focus:not(:focus-visible) { outline: none; }
.sp-root :focus-visible {
  outline: 2px solid var(--sp-accent-user);
  outline-offset: 2px;
  border-radius: 6px;
}
/* Zero-specificity reset so component rules below can set their own margins. */
:where(.sp-root) :where(h1, h2, h3, p, dl, dd, ol, ul) { margin: 0; }
.sp-num { font-variant-numeric: tabular-nums; font-feature-settings: "tnum" 1; }
.sp-sr {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0;
}

/* ---- Shell ---- */
.sp-shell { max-width: var(--sp-col); margin: 0 auto; padding-inline: 24px; }

/* ---- Header ---- */
.sp-header {
  position: sticky; top: 0; z-index: 20;
  border-bottom: 1px solid var(--sp-line);
  background: color-mix(in srgb, var(--sp-surface) 86%, transparent);
  backdrop-filter: blur(14px) saturate(1.5);
  -webkit-backdrop-filter: blur(14px) saturate(1.5);
}
.sp-header-in {
  display: flex; align-items: center; justify-content: space-between; gap: 16px;
  padding-block: 14px;
}
.sp-brand {
  display: flex; align-items: center; gap: 10px; min-width: 0;
  color: var(--sp-ink); text-decoration: none;
  border-radius: 8px; transition: opacity .14s ease;
}
a.sp-brand:hover { opacity: .8; }
.sp-brand-mark {
  width: 28px; height: 28px; border-radius: 8px; flex: none;
  display: inline-flex; align-items: center; justify-content: center;
  background: var(--sp-accent-user); color: var(--sp-on-accent);
  font-weight: 700; font-size: 14px;
}
.sp-brand-img { background: transparent; object-fit: contain; }
.sp-brand-name {
  font-weight: 600; font-size: 15px; letter-spacing: -0.015em;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.sp-nav { display: flex; align-items: center; gap: 4px; flex: none; }
.sp-nav-link {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 8px 12px; border-radius: 8px;
  color: var(--sp-dim); font-size: 13.5px; font-weight: 500; text-decoration: none;
  transition: color .14s ease, background-color .14s ease;
}
.sp-nav-link:hover,
.sp-nav-link[aria-current="page"] { color: var(--sp-ink); background: var(--sp-hover-bg); }
.sp-btn-ink {
  display: inline-flex; align-items: center;
  margin-left: 4px; padding: 8px 14px; border: 0; border-radius: 8px;
  background: var(--sp-ink); color: var(--sp-bg);
  font: inherit; font-size: 13.5px; font-weight: 550; line-height: inherit;
  text-decoration: none; white-space: nowrap; cursor: pointer;
  appearance: none; -webkit-appearance: none;
  transition: opacity .14s ease;
}
.sp-btn-ink:hover { opacity: .86; }
/* The Auto theme toggle (AutoThemeSwitcher) */
.sp-icon-btn {
  display: inline-flex; align-items: center; justify-content: center;
  width: 34px; height: 34px; flex: none;
  border: 0; border-radius: 8px;
  background: transparent; color: var(--sp-dim);
  cursor: pointer;
  transition: color .14s ease, background-color .14s ease;
}
.sp-icon-btn:hover { color: var(--sp-ink); background: var(--sp-hover-bg); }

/* ---- Main ---- */
.sp-main { padding-top: 56px; padding-bottom: 72px; }

/* ---- Announcement ---- */
.sp-notice {
  display: flex; align-items: flex-start; gap: 10px;
  margin-bottom: 36px; padding: 12px 16px;
  border-radius: 12px; border: 1px solid color-mix(in srgb, var(--sp-state) 24%, transparent);
  background: var(--sp-state-soft); color: var(--sp-ink);
}
.sp-notice-icon { flex: none; margin-top: 2px; color: var(--sp-state); }
.sp-notice p { font-size: 13.5px; line-height: 1.5; }

/* ---- Hero ---- */
.sp-hero { display: flex; flex-direction: column; gap: 18px; }
.sp-eyebrow {
  display: flex; align-items: center; gap: 10px;
  font-size: 13px; font-weight: 550; color: var(--sp-state);
}
.sp-dot {
  width: 10px; height: 10px; border-radius: 999px; flex: none;
  background: var(--sp-state);
  box-shadow: 0 0 0 4px var(--sp-state-soft);
}
.sp-h1 {
  font-size: clamp(32px, 5.4vw, 48px); line-height: 1.06; font-weight: 600;
  letter-spacing: -0.035em; text-wrap: balance; color: var(--sp-ink);
  overflow-wrap: anywhere;
}
.sp-hero-sub { font-size: 15px; color: var(--sp-dim); max-width: 60ch; text-wrap: pretty; }
.sp-hero-updated {
  display: block;
  margin-top: 2px;
  font-size: 13px;
  line-height: 1.5;
  min-height: 1.5em;
  color: var(--sp-faint);
}
.sp-hero-updated[data-error="true"] { color: var(--sp-dim); }

/* Heartbeat */
.sp-beat { position: relative; height: 72px; margin-top: 14px; }
.sp-beat-trace { position: absolute; inset: 0; width: 100%; height: 100%; overflow: hidden; display: block; }
.sp-beat-scroll { animation: sp-trace var(--sp-beat-dur, 21s) linear infinite; }
.sp-beat[data-state="maintenance"] { --sp-beat-dur: 28s; --sp-ring-dur: 3.2s; }
.sp-beat[data-state="partial"] { --sp-beat-dur: 15s; --sp-ring-dur: 1.6s; }
.sp-beat[data-state="major"] { --sp-beat-dur: 11s; --sp-ring-dur: 1s; }
.sp-beat-dot { position: absolute; right: -5px; top: 39px; width: 10px; height: 10px; }
.sp-beat-core, .sp-beat-ring {
  position: absolute; inset: 0; border-radius: 999px; background: var(--sp-state);
}
.sp-beat-ring { opacity: .5; animation: sp-ping var(--sp-ring-dur, 2.4s) ease-out infinite; }

.sp-stats {
  display: flex; flex-wrap: wrap; gap: 14px 48px; padding-top: 6px;
}
.sp-stat { display: flex; flex-direction: column-reverse; gap: 2px; }
.sp-stat dt { font-size: 13px; color: var(--sp-faint); }
.sp-stat dd { font-size: 22px; font-weight: 600; letter-spacing: -0.02em; color: var(--sp-ink); }

/* ---- Active incident ---- */
.sp-active {
  margin-top: 44px; padding: 22px 24px;
  display: flex; flex-direction: column; gap: 14px;
  border: 1px solid var(--sp-state-ring); border-radius: 16px;
  background: var(--sp-state-soft);
}
.sp-active + .sp-active { margin-top: 16px; }
.sp-active-head {
  display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between;
  gap: 8px 16px;
}
.sp-active-title { font-size: 17px; font-weight: 600; letter-spacing: -0.015em; min-width: 0; overflow-wrap: anywhere; }
.sp-active-when { font-size: 13px; color: var(--sp-dim); }
.sp-active-text { font-size: 14.5px; color: var(--sp-ink); max-width: 64ch; text-wrap: pretty; }
.sp-pills { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
.sp-pill {
  padding: 4px 10px; border-radius: 999px;
  font-size: 12.5px; font-weight: 550; line-height: 1.4;
  color: var(--sp-faint); background: transparent;
  box-shadow: inset 0 0 0 1px var(--sp-line);
}
.sp-pill[data-s="done"] { color: var(--sp-dim); background: var(--sp-surface); }
.sp-pill[data-s="current"] {
  color: var(--sp-on-state); background: var(--sp-state); box-shadow: none; font-weight: 600;
}

/* ---- Shared meta line / chips / tags ---- */
.sp-meta { display: flex; flex-wrap: wrap; gap: 4px 16px; font-size: 13px; color: var(--sp-faint); }
.sp-chip {
  display: inline-flex; align-items: center;
  padding: 2px 9px; border-radius: 999px;
  font-size: 12px; font-weight: 550; line-height: 1.5; white-space: nowrap;
  color: var(--sp-state); background: var(--sp-state-soft);
}
.sp-tags { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
.sp-tag {
  padding: 2px 8px; border-radius: 6px; max-width: 100%;
  font-size: 12px; font-weight: 500; color: var(--sp-dim);
  box-shadow: inset 0 0 0 1px var(--sp-line);
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}

/* ---- Disclosure (incident updates) ---- */
.sp-link-btn {
  all: unset; box-sizing: border-box; cursor: pointer;
  display: inline-flex; align-items: center; gap: 6px; align-self: flex-start;
  margin: -4px -8px; padding: 4px 8px; border-radius: 8px;
  font-size: 13px; font-weight: 550; color: var(--sp-accent-text);
  transition: background-color .14s ease;
}
.sp-link-btn:hover { background: var(--sp-hover-bg); }
.sp-disclose { display: flex; flex-direction: column; }
.sp-disclose .sp-timeline { margin-top: 14px; }
details.sp-details > summary { list-style: none; }
details.sp-details > summary::-webkit-details-marker { display: none; }
details.sp-details:not([open]) .sp-details-open { display: none; }
details.sp-details[open] .sp-details-closed { display: none; }
details.sp-details[open] > summary .sp-chev { transform: rotate(180deg); }
.sp-rich p + p { margin-top: 8px; }
.sp-rich a {
  color: var(--sp-accent-text);
  text-decoration: underline;
  text-underline-offset: 2px;
  border-radius: 3px;
}
.sp-rich a:hover { opacity: .82; }
.sp-archive-row { margin-top: 16px; }
.sp-archive-link {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 13.5px; font-weight: 550; color: var(--sp-accent-text);
  text-decoration: none; border-radius: 6px; padding: 4px 2px;
  transition: opacity .14s ease;
}
.sp-archive-link:hover { text-decoration: underline; text-underline-offset: 3px; }

/* ---- Collapse + chevron ---- */
.sp-collapse {
  display: grid; grid-template-rows: 0fr;
  transition: grid-template-rows .26s cubic-bezier(.4,0,.2,1);
}
[data-open="true"] > .sp-collapse { grid-template-rows: 1fr; }
.sp-collapse > * { overflow: hidden; min-height: 0; }
.sp-chev { flex: none; color: var(--sp-faint); transition: transform .2s ease; }
[data-open="true"] > .sp-svc-head .sp-chev,
[data-open="true"] > .sp-group-summary > .sp-svc-head .sp-chev,
[data-open="true"] > .sp-link-btn .sp-chev { transform: rotate(180deg); }

/* ---- Timeline ---- */
.sp-timeline {
  list-style: none; padding: 0 0 0 20px; margin-left: 5px;
  border-left: 1px solid var(--sp-line);
  display: flex; flex-direction: column; gap: 14px;
}
.sp-tl-item { position: relative; }
.sp-tl-dot {
  position: absolute; left: -25.5px; top: 5px; width: 10px; height: 10px; border-radius: 999px;
  background: var(--sp-state); box-shadow: 0 0 0 3px var(--sp-bg);
}
.sp-active .sp-tl-dot { box-shadow: 0 0 0 3px color-mix(in srgb, var(--sp-state-soft) 100%, var(--sp-bg)); }
.sp-tl-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 10px; }
.sp-tl-stage { font-size: 12.5px; font-weight: 600; color: var(--sp-state); }
.sp-tl-time { font-size: 12.5px; color: var(--sp-faint); }
.sp-tl-text { margin-top: 2px; font-size: 13.5px; color: var(--sp-dim); max-width: 64ch; text-wrap: pretty; }

/* ---- Sections ---- */
.sp-section { margin-top: 56px; }
.sp-sec-head {
  display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between;
  gap: 8px 16px; margin-bottom: 16px;
}
.sp-h2 { font-size: 18px; font-weight: 600; letter-spacing: -0.018em; }
.sp-legend { display: flex; flex-wrap: wrap; gap: 6px 14px; font-size: 12.5px; color: var(--sp-faint); }
.sp-legend span { display: inline-flex; align-items: center; gap: 6px; }
.sp-legend i { width: 8px; height: 8px; border-radius: 2px; }

/* ---- Cards ---- */
.sp-groups { display: flex; flex-direction: column; gap: 16px; }
.sp-card {
  border: 1px solid var(--sp-line); border-radius: 16px;
  background: var(--sp-surface); box-shadow: var(--sp-shadow);
  overflow: hidden;
}
.sp-group-head {
  padding: 12px 22px; border-bottom: 1px solid var(--sp-line-soft);
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
  gap: 6px 16px;
}
.sp-group-head-copy { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.sp-group-title-text { font-size: 13px; font-weight: 550; color: var(--sp-dim); }
.sp-group-desc { font-size: 12.5px; color: var(--sp-faint); }
.sp-group-meta { font-size: 13px; color: var(--sp-faint); white-space: nowrap; }
.sp-group-collapsible[data-open="true"] > .sp-group-summary > button.sp-svc-head {
  background: var(--sp-hover-bg);
}
.sp-group-children {
  border-top: 1px solid var(--sp-line-soft);
  background: var(--sp-panel);
}
.sp-group-children > .sp-svc {
  padding-left: 34px;
  position: relative;
}
.sp-group-children > .sp-svc::before {
  content: "";
  position: absolute;
  left: 22px;
  top: 18px;
  bottom: 16px;
  width: 2px;
  border-radius: 999px;
  background: var(--sp-line);
}

/* ---- Service row ---- */
.sp-svc { padding: 18px 22px 16px; display: flex; flex-direction: column; gap: 12px; min-width: 0; }
.sp-svc + .sp-svc { border-top: 1px solid var(--sp-line-soft); }
.sp-svc-head {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
  gap: 6px 16px; min-height: 32px; margin: -6px 0;
}
button.sp-svc-head {
  all: unset; box-sizing: border-box; cursor: pointer;
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
  gap: 6px 16px; min-height: 32px;
  margin: -6px -10px; padding: 6px 10px; border-radius: 10px;
  transition: background-color .14s ease;
}
button.sp-svc-head:hover,
.sp-svc[data-open="true"] > button.sp-svc-head { background: var(--sp-hover-bg); }
button.sp-svc-head:hover .sp-chev { color: var(--sp-dim); }
.sp-svc-left { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 10px; min-width: 0; }
.sp-svc-name {
  font-size: 15px; font-weight: 550; letter-spacing: -0.01em; color: var(--sp-ink);
  min-width: 0; overflow-wrap: anywhere;
}
.sp-svc-ms { font-size: 13px; color: var(--sp-faint); white-space: nowrap; }
.sp-svc-right { display: inline-flex; align-items: center; gap: 12px; }
.sp-svc-right[data-pad] { padding-right: 28px; }
.sp-svc-desc { font-size: 13px; color: var(--sp-dim); margin-top: -4px; }
.sp-status {
  display: inline-flex; align-items: center; gap: 7px;
  font-size: 13px; font-weight: 550; color: var(--sp-state); white-space: nowrap;
}
.sp-status i { width: 7px; height: 7px; border-radius: 999px; background: var(--sp-state); }
.sp-svc-strip { display: flex; flex-direction: column; gap: 8px; }

/* ---- Uptime strip ---- */
.sp-strip { display: flex; gap: 2px; height: 30px; width: 100%; }
.sp-strip > span { flex: 1 1 0; min-width: 0; border-radius: 2px; transition: opacity .13s ease; }
.sp-strip:hover > span { opacity: .55; }
.sp-strip:hover > span:hover { opacity: 1; }
.sp-strip-cap {
  display: flex; justify-content: space-between; gap: 12px;
  font-size: 12px; color: var(--sp-faint);
}
.sp-strip-cap b { color: var(--sp-dim); font-weight: 500; }

/* ---- Response graph ---- */
.sp-graph {
  margin-top: 6px; padding: 18px 20px 14px;
  display: flex; flex-direction: column; gap: 14px;
  border: 1px solid var(--sp-line-soft); border-radius: 12px;
  background: var(--sp-panel);
}
.sp-graph-head {
  display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between;
  gap: 8px 20px;
}
.sp-graph-title { font-size: 13.5px; font-weight: 600; color: var(--sp-ink); }
.sp-graph-stats { display: flex; gap: 18px; font-size: 12.5px; color: var(--sp-faint); }
.sp-graph-stats div { display: flex; gap: 6px; }
.sp-graph-stats dd { color: var(--sp-ink); font-weight: 550; }
.sp-graph-plot { position: relative; height: 150px; cursor: crosshair; touch-action: pan-y; }
.sp-graph-plot svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; display: block; }
.sp-graph-x {
  position: absolute; top: 0; bottom: 0; width: 1px; background: var(--sp-line-strong);
  pointer-events: none;
}
.sp-graph-pt {
  position: absolute; width: 10px; height: 10px; margin: -5px 0 0 -5px;
  border-radius: 999px; background: var(--sp-surface); pointer-events: none;
}
.sp-graph-tip {
  position: absolute; top: -8px; transform: translate(-50%, -100%);
  display: flex; flex-direction: column;
  padding: 6px 10px; border-radius: 8px;
  background: var(--sp-ink); color: var(--sp-bg);
  font-size: 12px; line-height: 1.35; white-space: nowrap; pointer-events: none;
  z-index: 2;
}
.sp-graph-tip[data-edge="start"] { transform: translate(0, -100%); }
.sp-graph-tip[data-edge="end"] { transform: translate(-100%, -100%); }
.sp-graph-tip b { font-weight: 600; }
.sp-graph-tip span { opacity: .7; }
.sp-graph-axis { display: flex; justify-content: space-between; font-size: 11.5px; color: var(--sp-faint); }

/* ---- Maintenance ---- */
.sp-maint { padding: 16px 22px; display: flex; flex-direction: column; gap: 8px; }
.sp-maint + .sp-maint { border-top: 1px solid var(--sp-line-soft); }
.sp-maint-head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px; }
.sp-maint-icon {
  display: inline-flex; align-items: center; justify-content: center;
  width: 24px; height: 24px; border-radius: 7px; flex: none;
  background: var(--sp-blue-soft); color: var(--sp-blue);
}
.sp-maint-name { font-size: 15px; font-weight: 550; letter-spacing: -0.01em; overflow-wrap: anywhere; }

.sp-maint-text { font-size: 14px; color: var(--sp-dim); max-width: 62ch; text-wrap: pretty; white-space: pre-line; overflow-wrap: anywhere; }

/* ---- Past incidents ---- */
.sp-history > .sp-h2 { margin-bottom: 8px; }
.sp-past {
  display: flex; flex-wrap: wrap; gap: 6px 28px;
  padding: 20px 0; border-top: 1px solid var(--sp-line);
}
.sp-past:last-child { border-bottom: 1px solid var(--sp-line); }
.sp-past-date { flex: 0 0 112px; font-size: 13px; color: var(--sp-faint); padding-top: 2px; }
.sp-past-body { flex: 1 1 360px; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
.sp-past-head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; }
.sp-past-title { font-size: 15px; font-weight: 550; letter-spacing: -0.01em; min-width: 0; overflow-wrap: anywhere; }
.sp-past-text { font-size: 14px; color: var(--sp-dim); max-width: 62ch; text-wrap: pretty; }
.sp-past .sp-meta { font-size: 12.5px; }
.sp-past .sp-disclose { margin-top: 4px; }

/* ---- Entry titles that link to their own page ---- */
.sp-title-link {
  color: inherit; border-radius: 4px;
  text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 4px;
  text-decoration-color: var(--sp-line-strong);
  transition: text-decoration-color .14s ease;
}
.sp-title-link:hover { text-decoration-color: currentColor; }

/* ---- History, incident and maintenance pages ---- */
.sp-page { display: flex; flex-direction: column; min-height: 100dvh; }
.sp-page > .sp-main { flex: 1 0 auto; width: 100%; padding-top: 32px; }
.sp-back {
  display: inline-flex; align-items: center; gap: 4px;
  margin: 0 0 20px -4px; padding: 4px 6px 4px 2px; border-radius: 8px;
  color: var(--sp-dim); font-size: 13.5px; font-weight: 500; text-decoration: none;
  transition: color .14s ease, background-color .14s ease;
}
.sp-back:hover { color: var(--sp-ink); background: var(--sp-hover-bg); }
.sp-back svg { transform: rotate(90deg); }
.sp-page-head { display: flex; flex-direction: column; align-items: flex-start; gap: 14px; }
.sp-page-title {
  font-size: clamp(26px, 4.4vw, 34px); line-height: 1.14; font-weight: 600;
  letter-spacing: -0.028em; text-wrap: balance; overflow-wrap: anywhere;
}
.sp-page-sub { font-size: 15px; color: var(--sp-dim); max-width: 60ch; text-wrap: pretty; }
.sp-page-text {
  font-size: 15px; max-width: 64ch; white-space: pre-line;
  text-wrap: pretty; overflow-wrap: anywhere;
}
.sp-facts { margin-top: 32px; border-bottom: 1px solid var(--sp-line); }
.sp-fact {
  display: flex; flex-wrap: wrap; gap: 2px 28px;
  padding: 12px 0; border-top: 1px solid var(--sp-line);
}
.sp-fact dt { flex: 0 0 112px; font-size: 13px; color: var(--sp-faint); padding-top: 1px; }
.sp-fact dd { flex: 1 1 240px; min-width: 0; overflow-wrap: anywhere; }
.sp-updates { margin-top: 44px; }
.sp-updates > .sp-h2 { margin-bottom: 18px; }
.sp-updates .sp-tl-text { overflow-wrap: anywhere; }
.sp-month { margin-top: 44px; }
.sp-month > .sp-h2 { margin-bottom: 8px; }
.sp-pager {
  display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 12px;
  margin-top: 28px;
}
.sp-pager-status { grid-column: 2; font-size: 13px; color: var(--sp-faint); }
.sp-pager-link {
  display: inline-flex; align-items: center; justify-self: start;
  height: 40px; padding: 0 16px; border-radius: 10px;
  border: 1px solid var(--sp-line-strong); background: var(--sp-surface); color: var(--sp-ink);
  font-size: 13.5px; font-weight: 550; text-decoration: none;
  transition: border-color .14s ease, background-color .14s ease;
}
.sp-pager-link:hover { border-color: var(--sp-faint); background: var(--sp-hover-bg); }
.sp-pager-link[rel="next"] { grid-column: 3; justify-self: end; }
.sp-pager-link[rel="prev"] { grid-column: 1; grid-row: 1; }

/* ---- Empty state ---- */
.sp-empty {
  margin-top: 8px; padding: 20px 22px;
  display: flex; align-items: center; gap: 14px;
  border: 1px solid var(--sp-line); border-radius: 16px; background: var(--sp-surface);
}
.sp-empty-mark {
  width: 32px; height: 32px; border-radius: 999px; flex: none;
  display: inline-flex; align-items: center; justify-content: center;
  background: var(--sp-green-soft); color: var(--sp-green);
}
.sp-empty-t { font-size: 14.5px; font-weight: 550; color: var(--sp-ink); }
.sp-empty-s { font-size: 13px; color: var(--sp-dim); }

/* ---- Subscribe ---- */
/* ---- Subscribe dialog ---- */
.sp-dialog {
  width: min(460px, calc(100vw - 32px)); max-width: none; max-height: calc(100dvh - 32px);
  margin: auto; padding: 0; overflow: auto;
  border: 1px solid var(--sp-line); border-radius: 16px;
  background: var(--sp-surface); color: var(--sp-ink);
  box-shadow: 0 24px 64px -16px rgba(0,0,0,.35), 0 2px 8px rgba(0,0,0,.08);
  font-family: var(--sp-font); font-variant-numeric: tabular-nums;
  opacity: 1; transform: none;
  transition: opacity .18s ease, transform .22s cubic-bezier(.16,1,.3,1), overlay .22s allow-discrete, display .22s allow-discrete;
}
.sp-dialog:not([open]) { opacity: 0; transform: translateY(8px) scale(.98); }
@starting-style { .sp-dialog[open] { opacity: 0; transform: translateY(8px) scale(.98); } }
.sp-dialog::backdrop {
  background: color-mix(in srgb, var(--sp-bg) 55%, rgba(0,0,0,.45));
  backdrop-filter: blur(3px); -webkit-backdrop-filter: blur(3px);
}
.sp-dialog-body { position: relative; padding: 24px; display: flex; flex-direction: column; }
.sp-dialog-icon {
  width: 36px; height: 36px; border-radius: 10px; margin-bottom: 14px;
  display: inline-flex; align-items: center; justify-content: center;
  background: color-mix(in srgb, var(--sp-accent-user) 14%, transparent); color: var(--sp-accent-user);
}
.sp-dialog-t { font-size: 18px; font-weight: 600; letter-spacing: -0.018em; padding-right: 32px; }
.sp-dialog-s { margin: 4px 0 18px; font-size: 13.5px; color: var(--sp-dim); text-wrap: pretty; }
.sp-dialog-close { position: absolute; top: 14px; right: 14px; }
/* Lock page scroll while open, but keep the scrollbar's space reserved so the
   page doesn't jump sideways when the scrollbar disappears and returns. */
html:has(.sp-dialog[open]) { overflow: hidden; scrollbar-gutter: stable; }
.sp-form { min-width: 0; display: flex; flex-wrap: wrap; gap: 8px; position: relative; }
.sp-input {
  flex: 1 1 12ch; min-width: 0; height: 44px; padding: 0 14px; border-radius: 10px;
  border: 1px solid var(--sp-line-strong); background: var(--sp-bg); color: var(--sp-ink);
  font: inherit; font-size: 14px; caret-color: var(--sp-accent-user); outline: none;
  transition: border-color .14s ease, box-shadow .14s ease;
}
/* The input draws its own focus ring (below); skip the global outline. */
.sp-root .sp-input:focus-visible { outline: none; }
.sp-input::placeholder { color: var(--sp-faint); }
.sp-input:hover { border-color: var(--sp-faint); }
.sp-input:focus {
  border-color: var(--sp-accent-user);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--sp-accent-user) 20%, transparent);
}
.sp-form[data-invalid="true"] .sp-input { border-color: var(--sp-red); box-shadow: 0 0 0 3px var(--sp-red-soft); }
.sp-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px; flex: none;
  height: 44px; padding: 0 18px; border: 0; border-radius: 10px;
  background: var(--sp-accent-user); color: var(--sp-on-accent);
  font: inherit; font-size: 14px; font-weight: 600; cursor: pointer;
  transition: filter .14s ease, opacity .14s ease;
}
.sp-btn:hover { filter: brightness(1.08); }
.sp-btn:active { filter: brightness(.96); }
.sp-btn:disabled { cursor: default; opacity: .65; filter: none; }
.sp-form-err { flex-basis: 100%; color: var(--sp-red); font-size: 12.5px; }
.sp-form-ok {
  min-width: 0;
  display: flex; align-items: flex-start; gap: 8px;
  font-size: 13.5px; color: var(--sp-ink);
}
.sp-form-ok i { color: var(--sp-green); display: inline-flex; flex: none; margin-top: 2px; }
.sp-form-ok strong { font-weight: 600; overflow-wrap: anywhere; }
.sp-spin {
  width: 13px; height: 13px; border-radius: 999px;
  border: 2px solid color-mix(in srgb, var(--sp-on-accent) 40%, transparent);
  border-top-color: var(--sp-on-accent);
  animation: sp-spin .6s linear infinite;
}

/* ---- Footer ---- */
.sp-footer { border-top: 1px solid var(--sp-line); }
.sp-footer-in {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
  gap: 10px 16px; padding-top: 22px; padding-bottom: 28px;
  font-size: 13px; color: var(--sp-faint);
}
.sp-footer-meta { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 6px 16px; }
.sp-footer-link { color: var(--sp-dim); text-decoration: none; border-radius: 4px; transition: color .14s ease; }
.sp-footer-link:hover { color: var(--sp-ink); text-decoration: underline; text-underline-offset: 3px; }
.sp-footer-rss { display: inline-flex; align-items: center; gap: 5px; }
.sp-powered {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 6px 10px 6px 8px; margin: -6px -10px -6px 0; border-radius: 8px;
  color: var(--sp-dim); text-decoration: none;
  transition: background-color .14s ease;
}
.sp-powered:hover { background: var(--sp-hover-bg); }
.sp-powered-mark { flex: none; color: var(--sp-brand); }
.sp-powered b { font-weight: 600; color: var(--sp-ink); letter-spacing: -0.01em; }

/* ---- Motion ---- */
@keyframes sp-trace { from { transform: translateX(0); } to { transform: translateX(-3000px); } }
@keyframes sp-ping {
  0%   { transform: scale(1); opacity: .5; }
  70%  { transform: scale(2.8); opacity: 0; }
  100% { transform: scale(2.8); opacity: 0; }
}
@keyframes sp-spin { to { transform: rotate(360deg); } }

/* ---- Responsive ---- */
@media (max-width: 900px) {
  .sp-main { padding-top: 44px; }
}
@media (max-width: 640px) {
  .sp-shell { padding-inline: 18px; }
  .sp-header-in { flex-wrap: wrap; gap: 10px 12px; padding-block: 12px; }
  .sp-brand { flex: 1 1 auto; max-width: 100%; }
  .sp-brand-name {
    white-space: normal;
    overflow: visible;
    text-overflow: clip;
    overflow-wrap: anywhere;
    line-height: 1.25;
  }
  .sp-nav { gap: 6px; margin-left: auto; }
  .sp-btn-ink { margin-left: 0; }
  .sp-hide-sm { display: none; }
  .sp-nav-link { padding-inline: 10px; }
  .sp-main { padding-top: 36px; padding-bottom: 56px; }
  .sp-hero { gap: 16px; }
  .sp-hero-sub { font-size: 14.5px; }
  .sp-beat { height: 60px; margin-top: 8px; }
  .sp-beat-dot { top: 31.5px; }
  .sp-stats { gap: 14px 32px; }
  .sp-stat dd { font-size: 20px; }
  .sp-active { margin-top: 36px; padding: 18px; }
  .sp-pills { gap: 5px; }
  .sp-pill { padding: 3px 8px; font-size: 12px; }
  .sp-section { margin-top: 44px; }
  .sp-legend { display: none; }
  .sp-group-head { padding-inline: 18px; }
  .sp-group-children > .sp-svc { padding-left: 28px; }
  .sp-group-children > .sp-svc::before { left: 18px; }
  .sp-svc, .sp-maint { padding-inline: 18px; }
  .sp-strip { gap: 1.5px; height: 28px; }
  .sp-strip > span { border-radius: 1.5px; }
  .sp-graph { padding: 14px 14px 12px; }
  .sp-graph-axis [data-odd] { display: none; }
  .sp-past-date { flex-basis: 100%; padding-top: 0; }
  .sp-page > .sp-main { padding-top: 24px; }
  .sp-fact dt { flex-basis: 100%; }
  .sp-month { margin-top: 36px; }
  .sp-dialog-body { padding: 20px 18px; }
  .sp-footer-in { flex-direction: column; align-items: flex-start; }
  .sp-powered { margin: -6px 0 -6px -8px; }
}
@media (max-width: 380px) {
  .sp-form .sp-btn { flex: 1 1 100%; }
}

@media (prefers-reduced-motion: reduce) {
  .sp-root *, .sp-root *::before, .sp-root *::after {
    animation-duration: .001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .001ms !important;
  }
  /* A still trace and a solid dot: same information, no movement. */
  .sp-beat-scroll, .sp-beat-ring { animation: none !important; }
  .sp-beat-ring { display: none; }
}
`;var d=e.i(21591),c=e.i(4663);function x({d:e,href:t}){let a=(e.company||"?").charAt(0).toUpperCase(),r=(0,s.jsxs)(s.Fragment,{children:[e.logoUrl?(0,s.jsx)("img",{className:"sp-brand-mark sp-brand-img",src:e.logoUrl,alt:""}):(0,s.jsx)("span",{className:"sp-brand-mark","aria-hidden":"true",children:a}),(0,s.jsx)("span",{className:"sp-brand-name",children:e.company})]});return t?(0,s.jsx)("a",{className:"sp-brand",href:t,children:r}):e.websiteUrl?(0,s.jsx)("a",{className:"sp-brand",href:e.websiteUrl,target:"_blank",rel:"noopener noreferrer",children:r}):(0,s.jsx)("div",{className:"sp-brand",children:r})}function g(){return(0,s.jsxs)("a",{className:"sp-powered",href:"https://pulfra.com",target:"_blank",rel:"noopener noreferrer",children:[(0,s.jsx)("span",{children:"Powered by"}),(0,s.jsx)(c.PulfraLogo,{size:14,className:"sp-powered-mark"}),(0,s.jsx)("b",{children:"Pulfra"})]})}function f({data:e,palette:t,themeToggle:a,homeHref:r,historyHref:n,onHistory:i=!1,children:p}){let h=e.accentColor||t.brand,m=new Date().getFullYear(),u=!1!==e.allowSubscriptions;return(0,s.jsxs)("div",{className:r?"sp-root sp-page":"sp-root",id:"top",style:o(t,h),children:[(0,s.jsx)("style",{dangerouslySetInnerHTML:{__html:l}}),(0,s.jsx)("header",{className:"sp-header",children:(0,s.jsxs)("div",{className:"sp-shell sp-header-in",children:[(0,s.jsx)(x,{d:e,href:r}),(0,s.jsxs)("nav",{className:"sp-nav","aria-label":"Status page",children:[(0,s.jsx)("a",{className:"sp-nav-link sp-hide-sm",href:n,"aria-current":i?"page":void 0,children:"History"}),e.websiteUrl&&(0,s.jsxs)("a",{className:"sp-nav-link sp-hide-sm",href:e.websiteUrl,target:"_blank",rel:"noopener noreferrer",children:["Website",(0,s.jsx)(c.ExternalLink,{size:12})]}),a,u&&e.slug&&(0,s.jsx)(d.default,{slug:e.slug})]})]})}),(0,s.jsx)("main",{className:"sp-shell sp-main",children:p}),(0,s.jsx)("footer",{className:"sp-footer",children:(0,s.jsxs)("div",{className:"sp-shell sp-footer-in",children:[(0,s.jsxs)("span",{className:"sp-footer-meta",children:[(0,s.jsxs)("span",{suppressHydrationWarning:!0,children:["© ",m," ",e.company]}),e.supportUrl&&(0,s.jsx)("a",{className:"sp-footer-link",href:e.supportUrl,target:e.supportUrl.startsWith("mailto:")?void 0:"_blank",rel:e.supportUrl.startsWith("mailto:")?void 0:"noopener noreferrer",children:"Contact support"}),e.feedUrl&&(0,s.jsxs)("a",{className:"sp-footer-link sp-footer-rss",href:e.feedUrl,children:[(0,s.jsx)(c.Rss,{size:13}),"RSS feed"]})]}),!1!==e.showBranding&&(0,s.jsx)(g,{})]})})]})}var h=e.i(37897),m=e.i(41908),u=e.i(3883);let b={operational:11,partial:23,major:37,maintenance:53},v={operational:140,partial:112,major:110,maintenance:185},w=new Map;function y({state:e}){let t=`sp-beat-grad-${e}`,a=`sp-beat-mask-${e}`;return(0,s.jsxs)("div",{className:"sp-beat","data-state":e,"aria-hidden":"true",children:[(0,s.jsxs)("svg",{className:"sp-beat-trace",viewBox:"0 0 1000 72",preserveAspectRatio:"none",children:[(0,s.jsxs)("defs",{children:[(0,s.jsxs)("linearGradient",{id:t,x1:"0",x2:"1",y1:"0",y2:"0",children:[(0,s.jsx)("stop",{offset:"0",stopColor:"#fff",stopOpacity:"0"}),(0,s.jsx)("stop",{offset:"0.5",stopColor:"#fff",stopOpacity:"0.4"}),(0,s.jsx)("stop",{offset:"0.97",stopColor:"#fff",stopOpacity:"1"}),(0,s.jsx)("stop",{offset:"1",stopColor:"#fff",stopOpacity:"0"})]}),(0,s.jsx)("mask",{id:a,maskUnits:"userSpaceOnUse",x:"0",y:"-20",width:"1000",height:"112",children:(0,s.jsx)("rect",{x:"0",y:"-20",width:"1000",height:"112",fill:`url(#${t})`})})]}),(0,s.jsx)("line",{x1:"0",x2:"1000",y1:44,y2:44,stroke:"var(--sp-line)",strokeWidth:"1",vectorEffect:"non-scaling-stroke"}),(0,s.jsx)("g",{mask:`url(#${a})`,children:(0,s.jsx)("g",{className:"sp-beat-scroll",children:(0,s.jsx)("path",{d:function(e){let s=w.get(e);if(s)return s;let t=b[e],a=()=>(t=16807*t%0x7fffffff)/0x7fffffff,r=e=>(a()-.5)*2*e,n=v[e],i=[[0,44]],p=30+40*a(),o=s=>{let t=i[i.length-1][0];for(;s-t>26;){t+=Math.min(16+14*a(),s-t-6);let n="maintenance"===e?.5:"operational"===e?.9:1.6;i.push([t,44+r(n)])}};for(;p<2910;){let s="major"===e&&.28>a();if(o(p-22),!s){let s=("major"===e?32:"partial"===e?33:"maintenance"===e?16:29)*("maintenance"===e?.85+.25*a():.72+.5*a()),t=("maintenance"===e?5:"operational"===e?11:16)*(.7+.6*a()),n=2+3.5*a(),o=4+4*a();if(i.push([p-22,44],[p-16,44-n],[p-10,44],[p-4,45.5],[p,44-s],[p+6+r(1),44+t],[p+11,44],[p+22,44],[p+30+r(3),44-o],[p+40,44]),"partial"===e?.45>a():"major"===e&&.35>a()){let e=10+14*a();i.push([p+50,44],[p+54,44-e],[p+58,44+.4*e],[p+62,44])}}p+=n*(.8+.42*a())}o(2990),i.push([3e3,44]);let l="M"+i.concat(i.slice(1).map(([e,s])=>[e+3e3,s])).map(([e,s])=>e.toFixed(1)+" "+s.toFixed(1)).join(" L");return w.set(e,l),l}(e),fill:"none",stroke:"var(--sp-state)",strokeWidth:"2",strokeLinejoin:"round",strokeLinecap:"round",vectorEffect:"non-scaling-stroke"})})})]}),(0,s.jsxs)("span",{className:"sp-beat-dot",children:[(0,s.jsx)("span",{className:"sp-beat-ring"}),(0,s.jsx)("span",{className:"sp-beat-core"})]})]})}var k=e.i(6821),j=e.i(67485),z=e.i(86646);let N={operational:"green",partial:"amber",major:"red",maintenance:"blue"},S={operational:"Operational",partial:"Partial disruption",major:"Major outage",maintenance:"Maintenance"};function F({data:e,palette:t,themeToggle:a}){let r=e.banner.state,n=N[r],o=S[r],l=e.banner.title.trim().toLowerCase()!==o.toLowerCase(),d=e.maintenance??[],x=e.historyDays??90,g=e.timezoneMode??"utc",b=!1!==e.showHeartbeat,v=!1!==e.showStats,w=!!e.staticTimes,A=!!e.richUpdateText,C=e.incidents.filter(e=>"resolved"!==e.status),E=e.incidents.filter(e=>"resolved"===e.status),T=e.recentHistoryDays??x,U=(0,i.mergeHistory)(E,e.pastMaintenance??[]).slice(0,e.historyLimit),$="green"===n||"blue"===n?"amber":n,B=e.services.some(e=>e.uptime90.length>0)||e.serviceGroups.some(e=>!!(e.collapsible&&e.title)&&!1!==e.showUptime&&(e.uptime90?.length??0)>0),D=e.services.some(e=>!!(e.response24h&&e.response24h.length>0)),H=!!v||D,O=["—"!==e.stats.uptime30?{l:`Uptime, last ${(0,i.historyLength)(x)}`,v:e.stats.uptime30}:null,{l:"Incidents this week",v:String(e.stats.incidentsThisWeek)},"—"!==e.stats.avgResponse?{l:"Average response",v:e.stats.avgResponse.replace(/\s*ms$/," ms")}:null].filter(e=>null!==e);return(0,s.jsxs)(f,{data:e,palette:t,themeToggle:a,historyHref:"#history",children:[e.announcement&&(0,s.jsxs)("div",{className:"sp-notice",style:(0,z.stateVars)("warn"===e.announcementTone?"amber":"blue"),role:"status",children:[(0,s.jsx)(c.Info,{size:15,className:"sp-notice-icon"}),(0,s.jsx)("p",{children:e.announcement})]}),(0,s.jsxs)("section",{className:"sp-hero","aria-labelledby":"sp-h1",style:(0,z.stateVars)(n),children:[(0,s.jsxs)("div",{className:"sp-eyebrow",children:[(0,s.jsx)("span",{className:"sp-dot","aria-hidden":"true"}),l&&(0,s.jsx)("span",{children:o})]}),(0,s.jsx)("h1",{id:"sp-h1",className:"sp-h1",children:e.banner.title}),(0,s.jsxs)("p",{className:"sp-hero-sub sp-num",children:[function(e,s){let t=s.length,a=s.filter(e=>"maintenance"===e.status).length,r=s.filter(e=>"unknown"===e.status).length,n=1===a?"one is in planned maintenance":`${a} are in planned maintenance`;if("maintenance"===e){if(t>0&&a===t)return"All services are in planned maintenance.";let e=1===a?"One service is in planned maintenance.":`${a} services are in planned maintenance.`;if(r>0){let s=1===r?"Status for one service is unknown.":`Status for ${r} services is unknown.`;return`${e} ${s}`}return`${e} Everything else is running normally.`}if("operational"===e){if(r>0){if(t>0&&r===t)return"Status for all services is unknown.";let e=1===r?"Status for one service is unknown.":`Status for ${r} services is unknown.`;return`${e} Everything else is running normally.`}return"Every service is responding normally."}if("major"===e){let e=s.filter(e=>"major"===e.status).length;return a>0?1===e?`One service is down and ${n}. Our team is on it.`:e>1?`${e} services are down and ${n}. Our team is on it.`:`Some services are down and ${n}. Our team is on it.`:1===e?"One service is down. Our team is on it.":e>1?`${e} services are down. Our team is on it.`:"Some services are down. Our team is on it."}let i=s.filter(e=>"degraded"===e.status||"partial"===e.status||"major"===e.status).length;if(a>0)return 1===i?`One service is having problems and ${n}.`:i>1?`${i} services are having problems and ${n}.`:`Some services are having problems and ${n}.`;let p=r>0?"":" Everything else is running normally.";return 1===i?`One service is having problems.${p}`:i>1?`${i} services are having problems.${p}`:"Some services are having problems."}(r,e.services),(0,s.jsx)(k.HeroUpdatedLine,{iso:e.lastUpdatedIso,fallback:e.lastUpdated,mode:g})]}),b&&(0,s.jsx)(y,{state:r}),v&&(0,s.jsx)("dl",{className:"sp-stats",children:O.map(e=>(0,s.jsxs)("div",{className:"sp-stat",children:[(0,s.jsx)("dt",{children:e.l}),(0,s.jsx)("dd",{className:"sp-num",children:e.v})]},e.l))})]}),C.map(t=>(0,s.jsx)(j.ActiveIncident,{inc:t,hue:$,timezoneMode:g,staticTimes:w,richText:A,href:(0,p.entryHref)(e.entryBase,"incident",t)},t.id)),d.length>0&&(0,s.jsxs)("section",{className:"sp-section","aria-labelledby":"sp-maint",children:[(0,s.jsx)("div",{className:"sp-sec-head",children:(0,s.jsx)("h2",{id:"sp-maint",className:"sp-h2",children:"Scheduled maintenance"})}),(0,s.jsx)("div",{className:"sp-card",children:d.map(t=>(0,s.jsxs)("div",{className:"sp-maint",children:[(0,s.jsxs)("div",{className:"sp-maint-head",children:[(0,s.jsx)("span",{className:"sp-maint-icon","aria-hidden":"true",children:(0,s.jsx)(c.Wrench,{size:13})}),(0,s.jsx)("span",{className:"sp-maint-name",children:(0,s.jsx)(z.TitleText,{href:(0,p.entryHref)(e.entryBase,"maintenance",t),children:t.name})}),(0,s.jsx)(z.Chip,{hue:"in_progress"===t.status?"amber":"blue",children:"in_progress"===t.status?"In progress":"Scheduled"})]}),t.description&&(A?(0,s.jsx)(u.default,{text:t.description,className:"sp-maint-text"}):(0,s.jsx)("p",{className:"sp-maint-text",children:t.description})),(0,s.jsx)("div",{className:"sp-meta sp-num",children:(0,s.jsxs)("span",{children:[(0,s.jsx)(m.default,{iso:t.startsAtIso,fallback:t.startsAt,mode:g})," → ",(0,s.jsx)(m.default,{iso:t.endsAtIso,fallback:t.endsAt,mode:g})]})}),(t.allServices||t.services.length>0)&&(0,s.jsx)("ul",{className:"sp-tags","aria-label":"Affected services",children:t.allServices?(0,s.jsx)("li",{className:"sp-tag",children:"All services"}):t.services.map(e=>(0,s.jsx)("li",{className:"sp-tag",children:e},e))})]},t.id))})]}),(0,s.jsxs)("section",{className:"sp-section","aria-labelledby":"sp-services",children:[(0,s.jsxs)("div",{className:"sp-sec-head",children:[(0,s.jsx)("h2",{id:"sp-services",className:"sp-h2",children:"Services"}),B&&(0,s.jsxs)("div",{className:"sp-legend","aria-hidden":"true",children:[(0,s.jsxs)("span",{children:[(0,s.jsx)("i",{style:{background:"var(--sp-green)"}}),"Up"]}),(0,s.jsxs)("span",{children:[(0,s.jsx)("i",{style:{background:"var(--sp-amber)"}}),"Degraded"]}),(0,s.jsxs)("span",{children:[(0,s.jsx)("i",{style:{background:"var(--sp-red)"}}),"Down"]}),(0,s.jsxs)("span",{children:[(0,s.jsx)("i",{style:{background:"var(--sp-track)"}}),"No data"]})]})]}),(0,s.jsx)("div",{className:"sp-groups",children:e.serviceGroups.map((e,t)=>(0,s.jsx)(h.default,{group:e,historyDays:x,padForChevron:H},e.id??t))})]}),(0,s.jsxs)("section",{className:"sp-section sp-history",id:"history","aria-labelledby":"sp-history",children:[(0,s.jsx)("h2",{id:"sp-history",className:"sp-h2",children:"History"}),0===U.length?(0,s.jsxs)("div",{className:"sp-empty",children:[(0,s.jsx)("span",{className:"sp-empty-mark","aria-hidden":"true",children:(0,s.jsx)(c.Check,{size:16})}),(0,s.jsxs)("div",{children:[(0,s.jsxs)("div",{className:"sp-empty-t",children:["No ",C.length>0?"other ":"","incidents in the last"," ",(0,i.historyLength)(T)]}),(0,s.jsx)("div",{className:"sp-empty-s",children:C.length>0?"The incident above is the only one reported.":e.emptyHistorySubtitle??"Every monitored service has stayed healthy."})]})]}):(0,s.jsx)(j.HistoryList,{entries:U,timezoneMode:g,staticTimes:w,richText:A,entryBase:e.entryBase}),e.archiveUrl&&(0,s.jsx)("p",{className:"sp-archive-row",children:(0,s.jsx)("a",{className:"sp-archive-link",href:e.archiveUrl,children:e.archiveLabel??"View older incidents"})})]})]})}function A({data:e,themeToggle:t}){return(0,s.jsx)(F,{data:e,palette:a,themeToggle:t})}function C({theme:e,onToggle:t}){return(0,s.jsx)("button",{type:"button",className:"sp-icon-btn",onClick:t,"aria-label":`Switch to ${"dark"===e?"light":"dark"} mode`,title:`Switch to ${"dark"===e?"light":"dark"} mode`,children:"dark"===e?(0,s.jsx)(c.Sun,{size:15}):(0,s.jsx)(c.Moon,{size:15})})}let E=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i;function T(e){let s=e/255;return s<=.03928?s/12.92:((s+.055)/1.055)**2.4}let U=`
.sp-nf-root {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh;
}
.sp-nf-main {
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding-block: 64px;
}
.sp-nf-card {
  width: 100%;
  max-width: 480px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 14px;
}
.sp-nf-h1 {
  font-size: clamp(26px, 4.4vw, 34px);
  line-height: 1.14;
  font-weight: 600;
  letter-spacing: -0.028em;
  text-wrap: balance;
  color: var(--sp-ink);
}
.sp-nf-copy {
  font-size: 15px;
  line-height: 1.55;
  color: var(--sp-dim);
  max-width: 42ch;
  text-wrap: balance;
}
.sp-nf-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-top: 10px;
}
.sp-nf-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 18px;
  border-radius: 10px;
  border: 1px solid transparent;
  font: inherit;
  font-size: 13.5px;
  font-weight: 550;
  line-height: 1;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition: opacity .14s ease, filter .14s ease, background-color .14s ease, border-color .14s ease, color .14s ease;
}
.sp-nf-btn-accent {
  background: var(--sp-accent-user);
  color: var(--sp-nf-on-accent, var(--sp-on-accent));
}
.sp-nf-btn-accent:hover { filter: brightness(1.08); }
.sp-nf-btn-accent:active { filter: brightness(.96); }
.sp-nf-btn-ink {
  background: var(--sp-ink);
  color: var(--sp-bg);
}
.sp-nf-btn-ink:hover { opacity: .88; }
.sp-nf-btn-ghost {
  background: var(--sp-surface);
  border-color: var(--sp-line-strong);
  color: var(--sp-ink);
}
.sp-nf-btn-ghost:hover {
  background: var(--sp-hover-bg);
  border-color: var(--sp-faint);
}
.sp-nf-code {
  color: var(--sp-faint);
}
.pf-nf-bg {
  position: relative;
  overflow-x: hidden;
  background:
    radial-gradient(60% 45% at 18% 0%, rgba(139, 145, 232, 0.1) 0%, rgba(139, 145, 232, 0) 65%),
    var(--sp-bg);
}
.pf-nf-layer { position: relative; z-index: 1; }
.pf-nf-header {
  width: 100%;
  padding-block: 24px;
}
.pf-nf-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border-radius: 8px;
  text-decoration: none;
  transition: opacity .14s ease;
}
.pf-nf-brand:hover { opacity: .85; }
.pf-nf-wordmark {
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1;
  color: #E9ECF2;
}
.pf-nf-wordmark-accent { color: #8B91E8; }
.pf-nf-host {
  margin-top: 12px;
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  padding: 5px 10px;
  border-radius: 8px;
  border: 1px solid var(--sp-line);
  background: var(--sp-surface);
  color: var(--sp-faint);
  font-family: ui-monospace, "SF Mono", Menlo, monospace;
  font-size: 12px;
  line-height: 1.4;
  overflow-wrap: anywhere;
  word-break: break-word;
}
.pf-nf-footer {
  border-top: 1px solid var(--sp-line-soft);
}
.pf-nf-footer-in {
  padding-top: 20px;
  padding-bottom: 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  font-size: 12.5px;
  color: var(--sp-faint);
}
.sp-nf-header-in {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-block: 14px;
}
.sp-nf-sep {
  color: var(--sp-faint);
  opacity: 0.65;
}
@media (max-width: 640px) {
  .sp-nf-main { padding-block: 48px; }
  .pf-nf-header { padding-block: 20px; }
}
@media (max-width: 420px) {
  .sp-nf-actions { width: 100%; }
  .sp-nf-btn { flex: 1 1 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .sp-nf-root .sp-nf-btn,
  .sp-nf-root .pf-nf-brand { transition: none; }
}
`;function $({brand:e,homeHref:t,palette:a,themeToggle:r}){let n=e.accentColor||a.brand,i=e.accentColor?function(e,s){if(!e||!E.test(e.trim()))return s;let t=e.trim().slice(1),a=3===t.length?t.split("").map(e=>e+e).join(""):t,r=parseInt(a.slice(0,2),16),n=parseInt(a.slice(2,4),16),i=parseInt(a.slice(4,6),16),p=.2126*T(r)+.7152*T(n)+.0722*T(i);return(p+.05)/(.004+.05)>=1.05/(p+.05)?"#0A0D13":"#FFFFFF"}(e.accentColor,a.onAccent):a.onAccent,p={...o(a,n),"--sp-nf-on-accent":i},d=new Date().getFullYear();return(0,s.jsxs)("div",{className:"sp-root sp-nf-root",style:p,children:[(0,s.jsx)("style",{dangerouslySetInnerHTML:{__html:l+U}}),(0,s.jsx)("header",{className:"sp-header",children:(0,s.jsxs)("div",{className:"sp-shell sp-nf-header-in",children:[(0,s.jsx)(x,{d:{company:e.company,logoUrl:e.logoUrl,websiteUrl:null},href:t}),r&&(0,s.jsx)("nav",{className:"sp-nav","aria-label":"Display options",children:r})]})}),(0,s.jsx)("main",{className:"sp-shell sp-nf-main",children:(0,s.jsxs)("div",{className:"sp-nf-card",children:[(0,s.jsx)("h1",{className:"sp-nf-h1",children:"Page not found"}),(0,s.jsx)("p",{className:"sp-nf-copy",children:"This page doesn't exist or has moved."}),(0,s.jsxs)("div",{className:"sp-nf-actions",children:[(0,s.jsx)("a",{className:"sp-nf-btn sp-nf-btn-accent",href:t,children:"Go to status page"}),e.supportUrl&&(0,s.jsx)("a",{className:"sp-nf-btn sp-nf-btn-ghost",href:e.supportUrl,target:e.supportUrl.startsWith("mailto:")?void 0:"_blank",rel:e.supportUrl.startsWith("mailto:")?void 0:"noopener noreferrer",children:"Contact support"})]})]})}),(0,s.jsx)("footer",{className:"sp-footer",children:(0,s.jsxs)("div",{className:"sp-shell sp-footer-in",children:[(0,s.jsxs)("span",{className:"sp-footer-meta",children:[(0,s.jsxs)("span",{suppressHydrationWarning:!0,children:["© ",d," ",e.company]}),(0,s.jsx)("span",{"aria-hidden":"true",className:"sp-nf-sep",children:"·"}),(0,s.jsx)("span",{className:"sp-nf-code",children:"Error 404"})]}),e.showBranding&&(0,s.jsx)(g,{})]})})]})}let B="pulfra_status_theme";function D(){try{let e=window.localStorage.getItem(B);return"light"===e||"dark"===e?e:null}catch{return null}}function H(e){let s=window.matchMedia("(prefers-color-scheme: dark)");return s.addEventListener("change",e),()=>s.removeEventListener("change",e)}function O(){return window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function M(){return"light"}function L(){let e=(0,t.useSyncExternalStore)(H,O,M),[s,a]=(0,t.useState)(null),r=(0,t.useSyncExternalStore)(()=>()=>{},D,()=>null),n=s??r??e;return(0,t.useEffect)(()=>{document.documentElement.dataset.theme=n},[n]),{theme:n,toggle:()=>{let e="dark"===n?"light":"dark";a(e),document.documentElement.dataset.theme=e;try{window.localStorage.setItem(B,e)}catch{}}}}e.s(["OwnAutoNotFoundSwitcher",0,function({brand:e,homeHref:t}){let{theme:n,toggle:i}=L(),p=(0,s.jsx)(C,{theme:n,onToggle:i});return(0,s.jsx)($,{brand:e,homeHref:t,palette:"dark"===n?r:a,themeToggle:p})},"OwnAutoThemeSwitcher",0,function({data:e}){let{theme:t,toggle:a}=L(),r=(0,s.jsx)(C,{theme:t,onToggle:a});return"dark"===t?(0,s.jsx)(n,{data:e,themeToggle:r}):(0,s.jsx)(A,{data:e,themeToggle:r})},"OwnPageFrame",0,function({data:e,theme:t,onHistory:n=!1,children:i}){let{theme:p,toggle:o}=L(),l="auto"===t?p:"dark"===t?"dark":"light";return(0,s.jsx)(f,{data:e,palette:"dark"===l?r:a,themeToggle:"auto"===t?(0,s.jsx)(C,{theme:l,onToggle:o}):void 0,homeHref:"/",historyHref:"/history/",onHistory:n,children:i})}],92824)}]);