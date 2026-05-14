// Treca · Passenger screens
// Each screen is a self-contained component sized for iPhone (width 390, height 844 visible area).
// All take an onNav prop (optional) for the interactive prototype.

const PHONE_W = 390;
const PHONE_H = 844;

// Shared screen shell — fills the phone frame, scrollable
function PScreen({ children, bg = '#fff', style }) {
  return (
    <div className="treca-app treca-scroll" style={{
      width: '100%', height: '100%', background: bg, overflowY:'auto',
      paddingTop: 60, /* leave room for status bar */
      ...style,
    }}>{children}</div>
  );
}

// Small bottom tab bar (sits inside phone, above home indicator)
function PTabBar({ active='home', onNav=()=>{} }) {
  const items = [
    { id:'home', icon: <I.Home size={22}/>, label:'Inicio' },
    { id:'trips', icon: <I.Ticket size={22}/>, label:'Viajes' },
    { id:'wallet', icon: <I.Wallet size={22}/>, label:'Pagos' },
    { id:'profile', icon: <I.User size={22}/>, label:'Perfil' },
  ];
  return (
    <div style={{
      position:'absolute', left: 12, right: 12, bottom: 28, height: 64,
      background:'rgba(255,255,255,.86)', backdropFilter:'blur(20px)', WebkitBackdropFilter:'blur(20px)',
      borderRadius: 22, border:`1px solid ${TRECA.line}`,
      boxShadow:'0 8px 28px rgba(11,34,64,.10)',
      display:'flex', alignItems:'center', justifyContent:'space-around',
      zIndex: 30,
    }}>
      {items.map(it => {
        const on = active === it.id;
        return (
          <button key={it.id} onClick={()=>onNav(it.id)} style={{
            display:'flex', flexDirection:'column', alignItems:'center', gap:2,
            background:'transparent', border:'none', cursor:'pointer',
            color: on? TRECA.navy900 : TRECA.muted2,
            padding:'8px 14px',
          }}>
            {it.icon}
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing:.2 }}>{it.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─── ONBOARDING ─────────────────────────────────────────────
function ScreenOnboarding({ onNav }) {
  return (
    <PScreen bg={TRECA.navy900} style={{ paddingTop: 0, color:'#fff', position:'relative' }}>
      {/* hero with abstract route lines */}
      <div style={{ position:'relative', height: 420, overflow:'hidden' }}>
        <svg viewBox="0 0 390 420" width="100%" height="100%" style={{ position:'absolute', inset:0 }}>
          <defs>
            <linearGradient id="og" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={TRECA.blue600} stopOpacity=".25"/>
              <stop offset="1" stopColor={TRECA.blue600} stopOpacity="0"/>
            </linearGradient>
          </defs>
          <rect width="390" height="420" fill="url(#og)"/>
          {[0,1,2,3,4].map(i => (
            <path key={i}
              d={`M -20 ${380 - i*60} Q ${100+i*30} ${280-i*30}, ${220+i*10} ${260-i*20} T ${420} ${100-i*30}`}
              stroke="rgba(255,255,255,.10)" strokeWidth="1.5" fill="none"/>
          ))}
          {/* Highlighted route */}
          <path d="M -20 360 Q 100 280, 220 240 T 420 80"
            stroke={TRECA.blue500} strokeWidth="3" fill="none" strokeLinecap="round"/>
          <circle cx="40" cy="350" r="6" fill="#fff"/>
          <circle cx="220" cy="240" r="5" fill="#fff" opacity=".7"/>
          <circle cx="360" cy="100" r="7" fill={TRECA.amber}/>
        </svg>
        <div style={{ position:'absolute', top: 60, left: 24 }}>
          <TrecaLogo size={24} color="#fff"/>
        </div>
        <div style={{ position:'absolute', bottom: 28, left: 24, right: 24 }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 2, opacity: .65, marginBottom: 12 }}>TRANSPORTE CORPORATIVO · CDMX</div>
          <h1 style={{
            fontSize: 38, lineHeight: 1.05, fontWeight: 800, margin: 0,
            letterSpacing: -1.2,
          }}>Tu oficina,<br/>sin tráfico.</h1>
          <p style={{ fontSize: 15, lineHeight: 1.5, opacity: .75, marginTop: 14, marginBottom: 0 }}>
            Rutas reservadas, asiento garantizado y precio fijo entre la periferia y los corporativos.
          </p>
        </div>
      </div>

      <div style={{ padding: '28px 24px', background: TRECA.navy900 }}>
        <div style={{ display:'grid', gap: 14, marginBottom: 24 }}>
          {[
            { i:<I.Clock size={18}/>, t:'47 min vs 1h 50 promedio en coche', s:'Ahorro estimado por trayecto' },
            { i:<I.Shield size={18}/>, t:'Conductores verificados', s:'Antecedentes + capacitación' },
            { i:<I.Card size={18}/>, t:'Precio fijo, sin sorpresas', s:'$58 individual · $1,150/mes' },
          ].map((f,idx) => (
            <div key={idx} style={{
              display:'flex', gap: 14, alignItems:'flex-start',
              padding:'14px 0', borderTop: idx>0?'1px solid rgba(255,255,255,.08)':'none',
            }}>
              <div style={{
                width: 38, height: 38, borderRadius: 10,
                background:'rgba(255,255,255,.06)', display:'flex',
                alignItems:'center', justifyContent:'center', color:'#fff',
              }}>{f.i}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{f.t}</div>
                <div style={{ fontSize: 12, opacity:.55, marginTop: 2 }}>{f.s}</div>
              </div>
            </div>
          ))}
        </div>
        <TBtn kind="accent" size="lg" block iconRight={<I.Arrow size={18}/>}
          onClick={()=>onNav && onNav('home')}>
          Crear cuenta con mi correo de trabajo
        </TBtn>
        <button onClick={()=>onNav && onNav('home')} style={{
          width:'100%', marginTop: 12, background:'transparent', border:'none',
          color: 'rgba(255,255,255,.6)', fontSize: 14, fontWeight: 600,
          padding: 12, cursor:'pointer',
        }}>Ya tengo cuenta · Iniciar sesión</button>
      </div>
    </PScreen>
  );
}

// ─── HOME (map + bottom sheet) ──────────────────────────────
function ScreenHome({ onNav, sheet='peek' }) {
  // sheet states: peek, half, full
  return (
    <PScreen bg={TRECA.bg} style={{ paddingTop: 0, position:'relative', overflow:'hidden' }}>
      {/* Map fills the screen */}
      <div style={{ position:'absolute', inset:0 }}>
        <TMap height={PHONE_H} animateBus={true} route="santafe"/>
      </div>

      {/* Top app bar — floating */}
      <div style={{
        position:'absolute', top: 56, left: 16, right: 16, zIndex: 10,
        display:'flex', alignItems:'center', justifyContent:'space-between', gap: 10,
      }}>
        <button onClick={()=>onNav && onNav('profile')} style={{
          width: 44, height: 44, borderRadius: 14, border:'none',
          background:'#fff', boxShadow:'0 4px 14px rgba(11,34,64,.10)',
          display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer',
        }}>
          <I.Menu size={20}/>
        </button>
        <div style={{
          flex: 1, height: 44, background:'#fff', borderRadius: 14,
          boxShadow:'0 4px 14px rgba(11,34,64,.10)',
          display:'flex', alignItems:'center', gap: 10, padding:'0 14px',
          color: TRECA.muted, fontSize: 14, fontWeight: 500,
        }}>
          <I.Search size={18}/>¿A dónde vas hoy?
        </div>
      </div>

      {/* live "tu viaje en curso" floating */}
      <div style={{
        position:'absolute', top: 116, left: 16, right: 16, zIndex: 10,
        background:'#fff', borderRadius: 16, padding: 14,
        boxShadow:'0 8px 28px rgba(11,34,64,.10)',
        display:'flex', alignItems:'center', gap: 12,
      }}>
        <div style={{ position:'relative' }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: TRECA.navy900, color:'#fff',
            display:'flex', alignItems:'center', justifyContent:'center',
          }}>
            <I.Bus size={20}/>
          </div>
          <span style={{
            position:'absolute', top:-2, right:-2, width: 12, height: 12,
            background: TRECA.amber, borderRadius:'50%', border:'2px solid #fff',
          }}/>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: TRECA.muted, textTransform:'uppercase', letterSpacing:1 }}>Próximo viaje · Hoy</div>
          <div style={{ fontSize: 15, fontWeight: 700, color: TRECA.ink, marginTop:2 }}>Sat Norte → Reforma 222</div>
          <div style={{ fontSize: 12, color: TRECA.muted, marginTop: 1 }}>Sale en 14 min · Asiento 3A</div>
        </div>
        <I.ChevR size={20} style={{ color: TRECA.muted }}/>
      </div>

      {/* Bottom sheet */}
      <BottomSheet state={sheet} onNav={onNav}/>
    </PScreen>
  );
}

function BottomSheet({ state='peek', onNav=()=>{} }) {
  const heights = { peek: 240, half: 480, full: PHONE_H - 60 };
  const h = heights[state] || heights.peek;
  return (
    <div style={{
      position:'absolute', left: 0, right: 0, bottom: 0,
      height: h, zIndex: 20,
      background:'#fff', borderTopLeftRadius: 28, borderTopRightRadius: 28,
      boxShadow:'0 -8px 28px rgba(11,34,64,.08)',
      transition: 'height .35s cubic-bezier(.2,.7,.3,1)',
      overflow:'hidden', display:'flex', flexDirection:'column',
    }}>
      <div style={{ padding: '10px 0 4px', display:'flex', justifyContent:'center' }}>
        <div style={{ width: 38, height: 5, borderRadius: 3, background: TRECA.line }}/>
      </div>
      <div style={{ padding: '8px 20px 16px', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, letterSpacing:-.3 }}>Rutas frecuentes</div>
          <div style={{ fontSize: 12, color: TRECA.muted }}>Cerca de Periférico Norte</div>
        </div>
        <TPill tone="blue">3 disponibles</TPill>
      </div>
      <div style={{ flex: 1, overflowY:'auto', padding:'0 20px 110px' }} className="treca-scroll">
        {[
          { from:'Satélite Norte', to:'Reforma 222', time:'7:15', dur:'52 min', seats: 4, price:'$58', live:true },
          { from:'Interlomas', to:'Polanco Plaza', time:'7:30', dur:'48 min', seats: 8, price:'$58' },
          { from:'Echegaray', to:'Insurgentes Sur', time:'7:45', dur:'1h 04', seats: 2, price:'$68' },
          { from:'Atizapán', to:'Santa Fe Park', time:'8:00', dur:'58 min', seats: 6, price:'$72' },
        ].map((r,i) => (
          <button key={i} onClick={()=>onNav && onNav('route')} style={{
            display:'block', width:'100%', textAlign:'left', cursor:'pointer',
            background:'#fff', border:`1px solid ${TRECA.line}`, borderRadius: 16,
            padding: 14, marginBottom: 10,
          }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 10 }}>
              <div style={{ display:'flex', alignItems:'center', gap: 8 }}>
                <span className="treca-mono" style={{ fontSize: 14, fontWeight: 700, color: TRECA.ink }}>{r.time}</span>
                <TPill tone={r.live?'amber':'neutral'} style={{ fontSize: 10 }}>
                  {r.live && <span style={{ width: 6, height: 6, borderRadius:'50%', background: TRECA.amber, display:'inline-block', marginRight: 2 }}/>}
                  {r.live? 'EN CURSO' : `${r.dur}`}
                </TPill>
              </div>
              <span className="treca-mono" style={{ fontWeight: 700, fontSize: 16 }}>{r.price}</span>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap: 12 }}>
              <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap: 3 }}>
                <span style={{ width: 9, height: 9, borderRadius:'50%', background:'#fff', border:`2px solid ${TRECA.navy900}` }}/>
                <span style={{ width: 1.5, height: 18, background: TRECA.line, borderLeft:`1.5px dashed ${TRECA.muted2}` }}/>
                <span style={{ width: 9, height: 9, borderRadius: 2, background: TRECA.navy900 }}/>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{r.from}</div>
                <div style={{ fontSize: 14, fontWeight: 600, marginTop: 16 }}>{r.to}</div>
              </div>
              <div style={{ textAlign:'right' }}>
                <div style={{ fontSize: 11, color: TRECA.muted, fontWeight: 600 }}>{r.seats} libres</div>
                <I.ChevR size={18} style={{ color: TRECA.muted, marginTop: 4 }}/>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── ROUTE DETAIL (selección de ruta y horario) ───────────────
function ScreenRoute({ onNav }) {
  const times = ['6:45','7:00','7:15','7:30','7:45','8:00'];
  const selected = '7:15';
  return (
    <PScreen bg="#fff" style={{ paddingTop: 0 }}>
      {/* hero map */}
      <div style={{ height: 240, position:'relative' }}>
        <TMap height={240} route="santafe" showVehicle={false}/>
        <button onClick={()=>onNav && onNav('home')} style={{
          position:'absolute', top: 56, left: 16,
          width: 40, height: 40, borderRadius: 12, border:'none',
          background:'#fff', boxShadow:'0 4px 14px rgba(11,34,64,.10)',
          display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer',
        }}>
          <I.ChevL size={20}/>
        </button>
        <div style={{ position:'absolute', top: 56, right: 16 }}>
          <TPill tone="white" style={{ boxShadow:'0 4px 14px rgba(11,34,64,.10)' }}>
            <I.Shield size={12}/> Ruta verificada
          </TPill>
        </div>
      </div>

      <div style={{ padding: '20px 20px 130px' }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: TRECA.muted, letterSpacing:1.4, textTransform:'uppercase' }}>RUTA T-04 · LUN A VIE</div>
        <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing:-.6, margin:'4px 0 16px' }}>
          Satélite Norte → Reforma 222
        </h1>

        {/* Schedule pills */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 10 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: TRECA.ink2 }}>Salidas de hoy</span>
            <button style={{ background:'transparent', border:'none', color: TRECA.blue600, fontSize: 13, fontWeight: 600, display:'flex', alignItems:'center', gap: 4, cursor:'pointer' }}>
              <I.Filter size={14}/>Filtrar
            </button>
          </div>
          <div style={{ display:'flex', gap: 8, overflowX:'auto' }} className="treca-scroll">
            {times.map(t => {
              const on = t === selected;
              return (
                <button key={t} style={{
                  flex:'0 0 auto', height: 56, padding:'0 16px',
                  borderRadius: 14, border: on?'none':`1.5px solid ${TRECA.line}`,
                  background: on? TRECA.navy900 : '#fff', color: on?'#fff':TRECA.ink,
                  fontFamily: TMONO, fontWeight: 700, fontSize: 15,
                  display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap: 2,
                  cursor:'pointer',
                }}>
                  <span>{t}</span>
                  <span style={{ fontSize: 9, opacity: on? .8:.6, fontWeight: 600, letterSpacing:.5 }}>
                    {t==='7:15'?'4 LIBRES':t==='7:30'?'8 LIBRES':t==='7:45'?'2 LIBRES':'POR ABRIR'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Stops timeline */}
        <TCard style={{ padding: 0, marginBottom: 16 }}>
          <div style={{ padding:'14px 16px', borderBottom:`1px solid ${TRECA.line2}`, display:'flex', justifyContent:'space-between' }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: TRECA.ink2 }}>Paradas (4)</div>
            <div className="treca-mono" style={{ fontSize: 13, fontWeight: 600, color: TRECA.muted }}>52 min</div>
          </div>
          <div style={{ padding:'10px 16px 14px' }}>
            {[
              { time:'7:15', name:'Satélite Norte · Plaza Sat', kind:'start' },
              { time:'7:22', name:'Lomas Verdes Eje 4', kind:'stop' },
              { time:'7:38', name:'Auditorio Nacional', kind:'stop' },
              { time:'8:07', name:'Reforma 222 (final)', kind:'end' },
            ].map((s,i,arr) => (
              <div key={i} style={{ display:'flex', gap: 14, padding:'8px 0', alignItems:'flex-start' }}>
                <span className="treca-mono" style={{ fontSize: 12, fontWeight: 600, color: TRECA.muted, width: 40, paddingTop: 4 }}>{s.time}</span>
                <div style={{ display:'flex', flexDirection:'column', alignItems:'center' }}>
                  <span style={{
                    width: 12, height: 12, borderRadius: s.kind==='end'?2:'50%',
                    background: s.kind==='stop'?'#fff':TRECA.navy900,
                    border: `2px solid ${TRECA.navy900}`,
                  }}/>
                  {i < arr.length-1 && <span style={{ width: 2, height: 28, background: TRECA.line, marginTop: 2 }}/>}
                </div>
                <div style={{ flex: 1, paddingTop: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{s.name}</div>
                </div>
              </div>
            ))}
          </div>
        </TCard>

        {/* Driver card */}
        <TCard>
          <div style={{ display:'flex', alignItems:'center', gap: 14 }}>
            <TAvatar initials="RM" size={48} tone="navy"/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 700 }}>Roberto Mendoza</div>
              <div style={{ fontSize: 12, color: TRECA.muted, display:'flex', alignItems:'center', gap:6 }}>
                <I.Star size={12} style={{ color: TRECA.amber }}/>
                <span className="treca-mono" style={{ fontWeight: 600 }}>4.92</span>
                <span>· 2,140 viajes · Sprinter MX-4521</span>
              </div>
            </div>
            <TPill tone="green"><I.Shield size={11}/> Verificado</TPill>
          </div>
        </TCard>
      </div>

      {/* Sticky CTA */}
      <div style={{
        position:'absolute', left: 0, right: 0, bottom: 0,
        padding: '16px 20px 36px', background: '#fff',
        borderTop: `1px solid ${TRECA.line}`,
        display:'flex', alignItems:'center', gap: 12,
      }}>
        <div>
          <div style={{ fontSize: 11, color: TRECA.muted, fontWeight: 600 }}>POR PASAJERO</div>
          <div className="treca-mono" style={{ fontSize: 24, fontWeight: 800, letterSpacing:-.5 }}>$58.00</div>
        </div>
        <div style={{ flex: 1 }}/>
        <TBtn kind="primary" size="lg" iconRight={<I.Arrow size={18}/>}
          onClick={()=>onNav && onNav('seat')}>Elegir asiento</TBtn>
      </div>
    </PScreen>
  );
}

// ─── SEAT SELECTION ──────────────────────────────────────────
function ScreenSeat({ onNav }) {
  const [selected, setSelected] = React.useState(['3A']);
  const toggle = (id) => {
    setSelected(s => s.includes(id) ? s.filter(x=>x!==id) : [...s, id]);
  };
  return (
    <PScreen bg={TRECA.bg} style={{ paddingTop: 0 }}>
      <div style={{
        padding:'56px 20px 0', display:'flex', alignItems:'center',
        gap: 12, marginBottom: 8,
      }}>
        <button onClick={()=>onNav && onNav('route')} style={{
          width: 40, height: 40, borderRadius: 12, border:'none',
          background:'#fff', boxShadow:'0 1px 3px rgba(11,34,64,.06)',
          display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer',
        }}>
          <I.ChevL size={20}/>
        </button>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: TRECA.muted, letterSpacing: 1.4 }}>T-04 · 7:15 AM</div>
          <div style={{ fontSize: 17, fontWeight: 700, letterSpacing:-.3 }}>Elige tu asiento</div>
        </div>
      </div>

      <div style={{ padding: '12px 20px 130px' }}>
        {/* Vehicle */}
        <TCard style={{ padding: 22, marginBottom: 14 }}>
          <SeatMap
            taken={['1A','1B','2A','3B','4A','5C','6D']}
            selected={selected}
            onPick={toggle}
          />
          <div style={{
            display:'flex', justifyContent:'center', gap: 16, marginTop: 16,
            fontSize: 11, color: TRECA.muted, fontWeight: 600,
          }}>
            <span style={{ display:'inline-flex', alignItems:'center', gap: 6 }}>
              <span style={{ width: 14, height: 14, borderRadius: 4, background: TRECA.line2, border:`1px solid ${TRECA.line}` }}/>Libre
            </span>
            <span style={{ display:'inline-flex', alignItems:'center', gap: 6 }}>
              <span style={{ width: 14, height: 14, borderRadius: 4, background: TRECA.navy900 }}/>Tuyo
            </span>
            <span style={{ display:'inline-flex', alignItems:'center', gap: 6 }}>
              <span style={{ width: 14, height: 14, borderRadius: 4, background:'#fff', border:`1px solid ${TRECA.line}` }}/>Ocupado
            </span>
          </div>
        </TCard>

        {/* Trip summary */}
        <TCard pad={0}>
          {[
            { l:'Ruta', v:'Satélite → Reforma 222' },
            { l:'Salida', v:'Hoy · 7:15 AM' },
            { l:'Asientos', v: selected.join(', ') || '—', mono:true },
            { l:'Subtotal', v:`$${(selected.length*58).toFixed(2)}`, mono:true },
          ].map((r,i,arr) => (
            <div key={i} style={{
              display:'flex', justifyContent:'space-between', alignItems:'center',
              padding:'14px 16px',
              borderBottom: i<arr.length-1 ? `1px solid ${TRECA.line2}` : 'none',
            }}>
              <span style={{ fontSize: 13, color: TRECA.muted, fontWeight: 500 }}>{r.l}</span>
              <span className={r.mono?'treca-mono':''} style={{ fontSize: 14, fontWeight: 700 }}>{r.v}</span>
            </div>
          ))}
        </TCard>
      </div>

      {/* sticky CTA */}
      <div style={{
        position:'absolute', left: 0, right: 0, bottom: 0,
        padding: '16px 20px 36px', background: '#fff',
        borderTop: `1px solid ${TRECA.line}`,
        display:'flex', alignItems:'center', gap: 12,
      }}>
        <TPill tone="green">{selected.length} asiento{selected.length===1?'':'s'}</TPill>
        <div style={{ flex: 1 }}/>
        <TBtn kind="primary" size="lg" iconRight={<I.Arrow size={18}/>}
          onClick={()=>onNav && onNav('pay')}>Continuar</TBtn>
      </div>
    </PScreen>
  );
}

Object.assign(window, {
  PScreen, PTabBar, BottomSheet,
  ScreenOnboarding, ScreenHome, ScreenRoute, ScreenSeat,
  PHONE_W, PHONE_H,
});
