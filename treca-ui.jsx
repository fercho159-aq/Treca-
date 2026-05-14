// Treca · shared UI primitives, tokens, icons, map placeholder
// Loaded after React + Babel. Exposes globals via window assign at bottom.

const TRECA = {
  navy900: '#0B2540',
  navy800: '#11305B',
  navy700: '#1A407A',
  navy600: '#23508F',
  blue600: '#2D6CDF',
  blue500: '#4F86E8',
  blue100: '#DCE7FA',
  blue50:  '#EEF3FC',
  ink:     '#0B1220',
  ink2:    '#27303F',
  muted:   '#6A7585',
  muted2:  '#9AA3B2',
  line:    '#E6EAF0',
  line2:   '#EEF1F6',
  bg:      '#F6F8FB',
  white:   '#FFFFFF',
  success: '#22A06B',
  successBg:'#E6F6EF',
  warn:    '#F5A524',
  danger:  '#E5484D',
  amber:   '#F2C94C',
};

const TFONT = '"Inter", -apple-system, system-ui, sans-serif';
const TMONO = '"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace';

// Inject Google fonts once
(function injectFonts(){
  if (typeof document==='undefined') return;
  if (document.getElementById('treca-fonts')) return;
  const link = document.createElement('link');
  link.id = 'treca-fonts';
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap';
  document.head.appendChild(link);
  const s = document.createElement('style');
  s.textContent = `
    .treca-app * { box-sizing: border-box; }
    .treca-app { font-family: ${TFONT}; color: ${TRECA.ink}; -webkit-font-smoothing: antialiased; }
    .treca-app button { font-family: inherit; }
    .treca-mono { font-family: ${TMONO}; font-feature-settings:"tnum"; }
    .treca-scroll::-webkit-scrollbar { display:none; }
    .treca-scroll { scrollbar-width:none; }
    @keyframes treca-pulse { 0%{ transform: scale(1); opacity:.6 } 70%{ transform: scale(2.6); opacity:0 } 100%{ opacity:0 } }
    @keyframes treca-bus { 0%{ offset-distance: 0% } 100%{ offset-distance: 100% } }
    @keyframes treca-shimmer { 0%{ background-position: -200px 0 } 100%{ background-position: 200px 0 } }
  `;
  document.head.appendChild(s);
})();

// ─── Icons (stroke = currentColor) ─────────────────────────────
function Icon({ d, size = 20, stroke = 2, fill = 'none', children, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill}
      stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
      style={style}>
      {d ? <path d={d}/> : children}
    </svg>
  );
}
const I = {
  Pin:    (p)=> <Icon {...p}><path d="M12 21s-7-7.2-7-12a7 7 0 0114 0c0 4.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></Icon>,
  Search: (p)=> <Icon {...p}><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></Icon>,
  Clock:  (p)=> <Icon {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></Icon>,
  Bus:    (p)=> <Icon {...p}><rect x="4" y="4" width="16" height="14" rx="3"/><path d="M4 12h16M8 4v14M16 4v14"/><circle cx="8" cy="20" r="1.4" fill="currentColor" stroke="none"/><circle cx="16" cy="20" r="1.4" fill="currentColor" stroke="none"/></Icon>,
  User:   (p)=> <Icon {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></Icon>,
  Home:   (p)=> <Icon {...p}><path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/></Icon>,
  Ticket: (p)=> <Icon {...p}><path d="M3 9a2 2 0 012-2h14a2 2 0 012 2v2a2 2 0 100 4v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2a2 2 0 100-4z"/><path d="M14 7v10" strokeDasharray="2 3"/></Icon>,
  Settings:(p)=><Icon {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.9 2.9l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.9-2.9l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.9-2.9l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.9 2.9l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/></Icon>,
  Chat:   (p)=> <Icon {...p}><path d="M21 12a8 8 0 11-3.1-6.3L21 4l-1 4.3A8 8 0 0121 12z"/></Icon>,
  Bell:   (p)=> <Icon {...p}><path d="M6 8a6 6 0 1112 0c0 7 3 7 3 9H3c0-2 3-2 3-9z"/><path d="M10 21a2 2 0 004 0"/></Icon>,
  Shield: (p)=> <Icon {...p}><path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></Icon>,
  QR:     (p)=> <Icon {...p}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v3M14 20h3M20 20v1"/></Icon>,
  ChevR:  (p)=> <Icon {...p}><path d="M9 6l6 6-6 6"/></Icon>,
  ChevL:  (p)=> <Icon {...p}><path d="M15 6l-6 6 6 6"/></Icon>,
  ChevD:  (p)=> <Icon {...p}><path d="M6 9l6 6 6-6"/></Icon>,
  Plus:   (p)=> <Icon {...p}><path d="M12 5v14M5 12h14"/></Icon>,
  Check:  (p)=> <Icon {...p}><path d="M5 12l5 5L20 7"/></Icon>,
  Star:   (p)=> <Icon {...p}><path d="M12 3l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 20.9 7.3 14.4 2.6 9.8l6.5-.9z"/></Icon>,
  Card:   (p)=> <Icon {...p}><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/></Icon>,
  Wallet: (p)=> <Icon {...p}><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M17 14h2"/></Icon>,
  Phone:  (p)=> <Icon {...p}><path d="M5 4h3l2 5-2 1a11 11 0 005 5l1-2 5 2v3a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/></Icon>,
  Nav:    (p)=> <Icon {...p}><path d="M3 11l18-7-7 18-2-8z"/></Icon>,
  Arrow:  (p)=> <Icon {...p}><path d="M5 12h14M13 5l7 7-7 7"/></Icon>,
  X:      (p)=> <Icon {...p}><path d="M6 6l12 12M18 6L6 18"/></Icon>,
  Filter: (p)=> <Icon {...p}><path d="M4 5h16M7 12h10M10 19h4"/></Icon>,
  Menu:   (p)=> <Icon {...p}><path d="M4 6h16M4 12h16M4 18h16"/></Icon>,
  More:   (p)=> <Icon {...p}><circle cx="5" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="19" cy="12" r="1.4" fill="currentColor"/></Icon>,
  Leaf:   (p)=> <Icon {...p}><path d="M4 20c8 0 16-7 16-16-8 0-16 7-16 16zM4 20l8-8"/></Icon>,
  Wifi:   (p)=> <Icon {...p}><path d="M2 9a16 16 0 0120 0M5 12.5a11 11 0 0114 0M8.5 16a6 6 0 017 0"/><circle cx="12" cy="19.5" r="1" fill="currentColor"/></Icon>,
  Trend:  (p)=> <Icon {...p}><path d="M3 17l6-6 4 4 8-8M14 7h7v7"/></Icon>,
  Calendar:(p)=><Icon {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></Icon>,
};

// ─── Logo ─────────────────────────────────────────────────────
function TrecaLogo({ size = 22, color = TRECA.navy900, mark = true, wordmark = true }) {
  return (
    <div style={{ display:'inline-flex', alignItems:'center', gap: size*0.36, color }}>
      {mark && (
        <svg width={size*1.25} height={size} viewBox="0 0 32 26" fill="none">
          <path d="M3 23L13 3" stroke={color} strokeWidth="3" strokeLinecap="round"/>
          <path d="M13 23L23 3" stroke={color} strokeWidth="3" strokeLinecap="round" opacity=".55"/>
          <circle cx="26.5" cy="6" r="3" fill={color}/>
        </svg>
      )}
      {wordmark && (
        <span style={{
          fontFamily: TFONT, fontWeight: 800, fontSize: size, letterSpacing: -0.5,
          lineHeight: 1,
        }}>treca</span>
      )}
    </div>
  );
}

// ─── Buttons ──────────────────────────────────────────────────
function TBtn({ children, kind='primary', size='md', block, icon, iconRight, onClick, style }) {
  const base = {
    display:'inline-flex', alignItems:'center', justifyContent:'center', gap: 8,
    fontFamily: TFONT, fontWeight: 600, border:'none', cursor:'pointer',
    transition: 'all .15s ease', whiteSpace:'nowrap',
  };
  const sizes = {
    sm: { fontSize: 13, padding:'8px 14px', borderRadius: 10, height: 36 },
    md: { fontSize: 15, padding:'12px 18px', borderRadius: 12, height: 48 },
    lg: { fontSize: 16, padding:'14px 20px', borderRadius: 14, height: 56 },
  };
  const kinds = {
    primary: { background: TRECA.navy900, color: '#fff' },
    accent:  { background: TRECA.blue600, color: '#fff' },
    ghost:   { background: 'transparent', color: TRECA.navy900, border:`1.5px solid ${TRECA.line}` },
    soft:    { background: TRECA.blue50, color: TRECA.blue600 },
    dark:    { background: TRECA.ink, color: '#fff' },
  };
  return (
    <button onClick={onClick}
      style={{ ...base, ...sizes[size], ...kinds[kind], width: block?'100%':'auto', ...style }}>
      {icon}{children}{iconRight}
    </button>
  );
}

// ─── Card ─────────────────────────────────────────────────────
function TCard({ children, style, pad=16 }) {
  return (
    <div style={{
      background:'#fff', borderRadius: 18, padding: pad,
      border:`1px solid ${TRECA.line}`,
      boxShadow:'0 1px 2px rgba(11,34,64,0.04), 0 6px 18px rgba(11,34,64,0.04)',
      ...style,
    }}>{children}</div>
  );
}

// ─── Pill / chip ──────────────────────────────────────────────
function TPill({ children, tone='neutral', style }) {
  const map = {
    neutral:{ bg: TRECA.bg, fg: TRECA.ink2 },
    blue:   { bg: TRECA.blue50, fg: TRECA.blue600 },
    green:  { bg: TRECA.successBg, fg: TRECA.success },
    amber:  { bg: '#FFF3D6', fg: '#9F6A0B' },
    dark:   { bg: TRECA.navy900, fg:'#fff' },
    white:  { bg: '#fff', fg: TRECA.ink2 },
  }[tone] || { bg: TRECA.bg, fg: TRECA.ink2 };
  return (
    <span style={{
      display:'inline-flex', alignItems:'center', gap:6,
      background: map.bg, color: map.fg, fontSize: 12, fontWeight: 600,
      padding:'5px 10px', borderRadius: 999, ...style,
    }}>{children}</span>
  );
}

// ─── Map placeholder ─────────────────────────────────────────
function TMap({ width=360, height=460, dark=false, animateBus=false, route='santafe', showVehicle=true, zoom=1 }) {
  // Hand-drawn stylized map with subtle road network + highlighted route
  const bg = dark ? '#0B1426' : '#EBEEF3';
  const road = dark ? 'rgba(255,255,255,.08)' : 'rgba(11,34,64,.07)';
  const roadMain = dark ? 'rgba(255,255,255,.16)' : 'rgba(11,34,64,.13)';
  const park = dark ? '#0F1E33' : '#DDE7DC';
  const water = dark ? '#0A2540' : '#CFD9E8';

  // Two route variants
  const ROUTES = {
    santafe: "M 40 380 C 90 360, 110 320, 150 300 S 220 260, 250 220 S 300 140, 340 90",
    polanco: "M 60 400 C 120 380, 160 360, 200 320 S 270 240, 310 200 S 350 110, 360 80",
  };
  const routePath = ROUTES[route] || ROUTES.santafe;

  return (
    <div style={{
      position:'relative', width:'100%', height, background: bg, overflow:'hidden',
    }}>
      <svg viewBox="0 0 400 460" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
        {/* park blob */}
        <path d="M 30 220 Q 80 180, 140 200 T 220 180 Q 230 240, 180 270 T 60 280 Z" fill={park} opacity=".55"/>
        {/* water river */}
        <path d="M -10 410 C 60 380, 140 430, 230 400 S 360 430, 420 400 L 420 470 L -10 470 Z" fill={water} opacity=".6"/>
        {/* secondary roads grid */}
        <g stroke={road} strokeWidth="1" fill="none">
          <path d="M -10 100 L 420 90"/>
          <path d="M -10 160 L 420 140"/>
          <path d="M -10 250 L 420 240"/>
          <path d="M -10 330 L 420 320"/>
          <path d="M 70 -10 L 80 470"/>
          <path d="M 160 -10 L 170 470"/>
          <path d="M 260 -10 L 270 470"/>
          <path d="M 340 -10 L 350 470"/>
        </g>
        <g stroke={roadMain} strokeWidth="2.5" fill="none" strokeLinecap="round">
          <path d="M -10 200 C 80 180, 200 230, 420 200"/>
          <path d="M 100 -10 C 120 100, 200 220, 240 470"/>
        </g>
        {/* route halo */}
        <path d={routePath} stroke={dark? 'rgba(45,108,223,.25)' : 'rgba(45,108,223,.18)'} strokeWidth="14" strokeLinecap="round" fill="none"/>
        {/* route line */}
        <path d={routePath} stroke={TRECA.blue600} strokeWidth="4.5" strokeLinecap="round" fill="none"/>
        {/* origin pin (start) */}
        <g transform="translate(40 380)">
          <circle r="11" fill="#fff" stroke={TRECA.navy900} strokeWidth="3"/>
          <circle r="4" fill={TRECA.navy900}/>
        </g>
        {/* destination */}
        <g transform="translate(340 90)">
          <rect x="-10" y="-22" width="20" height="22" rx="4" fill={TRECA.navy900}/>
          <circle cx="0" cy="-11" r="4" fill="#fff"/>
        </g>
        {/* stops along the way */}
        <circle cx="150" cy="300" r="5" fill="#fff" stroke={TRECA.blue600} strokeWidth="2.5"/>
        <circle cx="250" cy="220" r="5" fill="#fff" stroke={TRECA.blue600} strokeWidth="2.5"/>

        {/* moving bus */}
        {showVehicle && (
          <g style={{
            offsetPath: `path("${routePath}")`,
            offsetDistance: animateBus ? '0%' : '55%',
            animation: animateBus ? 'treca-bus 14s linear infinite' : 'none',
          }}>
            <circle r="18" fill={TRECA.blue600} opacity=".22">
              <animate attributeName="r" values="14;26;14" dur="2s" repeatCount="indefinite"/>
              <animate attributeName="opacity" values=".35;0;.35" dur="2s" repeatCount="indefinite"/>
            </circle>
            <circle r="11" fill="#fff"/>
            <circle r="8" fill={TRECA.blue600}/>
            <path d="M -3.5 -2 h7 v4 h-7 z M -3 2 v1 M 3 2 v1" stroke="#fff" strokeWidth="1.1" fill="none"/>
          </g>
        )}
      </svg>
    </div>
  );
}

// ─── Avatar ──────────────────────────────────────────────────
function TAvatar({ initials='AB', size=40, tone='navy', src }) {
  const tones = {
    navy:{ bg: TRECA.navy900, fg:'#fff' },
    blue:{ bg: TRECA.blue600, fg:'#fff' },
    soft:{ bg: TRECA.blue50, fg: TRECA.blue600 },
    gray:{ bg: TRECA.bg, fg: TRECA.ink2 },
  }[tone] || {bg:TRECA.bg, fg:TRECA.ink2};
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: src ? `center/cover url(${src})` : tones.bg, color: tones.fg,
      display:'flex', alignItems:'center', justifyContent:'center',
      fontSize: size*0.36, fontWeight: 700, letterSpacing: -0.3, flexShrink:0,
    }}>{!src && initials}</div>
  );
}

// ─── Seat map (12-seat van layout) ───────────────────────────
function SeatMap({ taken=['1A','1B','2A','3B','4A'], selected=['3A'], onPick, occupiedColor }) {
  // Layout: rows 1..6, columns A B (aisle) C D
  const cols = ['A','B','C','D'];
  const rows = [1,2,3,4,5,6];
  const seat = (id) => {
    const isTaken = taken.includes(id);
    const isSel = selected.includes(id);
    let bg = TRECA.line2, color = TRECA.ink2, border = TRECA.line;
    if (isTaken) { bg = '#fff'; color = TRECA.muted2; border = TRECA.line; }
    if (isSel)   { bg = TRECA.navy900; color = '#fff'; border = TRECA.navy900; }
    return (
      <button key={id} onClick={()=>!isTaken && onPick && onPick(id)}
        disabled={isTaken}
        style={{
          width: 42, height: 42, borderRadius: 10, fontSize: 12, fontWeight: 700,
          background: bg, color, border:`1.5px solid ${border}`,
          cursor: isTaken?'not-allowed':'pointer',
          fontFamily: TMONO,
          position:'relative',
          opacity: isTaken ? 0.55 : 1,
        }}>
        {isTaken && <svg width="14" height="14" viewBox="0 0 24 24" style={{position:'absolute', top:4, right:4}}><path d="M6 6l12 12M18 6L6 18" stroke={TRECA.muted2} strokeWidth="2" strokeLinecap="round"/></svg>}
        {id}
      </button>
    );
  };
  return (
    <div style={{ display:'flex', flexDirection:'column', gap: 8, alignItems:'center' }}>
      {/* driver indicator */}
      <div style={{
        width: 200, padding: '6px 10px', borderRadius: 10,
        background: TRECA.bg, border:`1px solid ${TRECA.line}`, fontSize:11,
        color: TRECA.muted, fontWeight:600, textAlign:'center', textTransform:'uppercase', letterSpacing:1.2,
      }}>Conductor</div>
      {rows.map(r => (
        <div key={r} style={{ display:'flex', gap: 8, alignItems:'center' }}>
          {seat(`${r}A`)}
          {seat(`${r}B`)}
          <div style={{ width: 14 }}/>
          {seat(`${r}C`)}
          {seat(`${r}D`)}
        </div>
      ))}
    </div>
  );
}

Object.assign(window, {
  TRECA, TFONT, TMONO, I, TrecaLogo, TBtn, TCard, TPill, TMap, TAvatar, SeatMap,
});
