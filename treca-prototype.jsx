// Treca · Interactive prototype — navigates between passenger screens
// Wrapped in iOS frame, with state-driven routing.

function TrecaPrototype() {
  const [screen, setScreen] = React.useState('home');
  const [sheet, setSheet] = React.useState('peek');

  const onNav = (target) => {
    // map bottom-tab ids
    if (target === 'wallet') { setScreen('pay'); return; }
    if (target === 'trips') { setScreen('trips'); return; }
    setScreen(target);
  };

  const renderScreen = () => {
    switch (screen) {
      case 'onboarding': return <ScreenOnboarding onNav={onNav}/>;
      case 'home':       return <ScreenHome onNav={onNav} sheet={sheet}/>;
      case 'route':      return <ScreenRoute onNav={onNav}/>;
      case 'seat':       return <ScreenSeat onNav={onNav}/>;
      case 'pay':        return <ScreenPay onNav={onNav}/>;
      case 'confirm':    return <ScreenConfirm onNav={onNav}/>;
      case 'pass':       return <ScreenPass onNav={onNav}/>;
      case 'track':      return <ScreenTrack onNav={onNav}/>;
      case 'chat':       return <ScreenChat onNav={onNav}/>;
      case 'profile':    return <ScreenProfile onNav={onNav}/>;
      case 'trips':      return <ScreenTrips onNav={onNav}/>;
      default:           return <ScreenHome onNav={onNav} sheet={sheet}/>;
    }
  };

  const showTabbar = ['home','trips','profile'].includes(screen);

  // The full passenger flow as quick-jump steps shown alongside the phone
  const flow = [
    { id:'onboarding', label:'Onboarding' },
    { id:'home',       label:'Inicio + Mapa' },
    { id:'route',      label:'Detalle ruta' },
    { id:'seat',       label:'Elegir asiento' },
    { id:'pay',        label:'Pago' },
    { id:'confirm',    label:'Confirmación' },
    { id:'pass',       label:'Boarding pass' },
    { id:'track',      label:'Tracking en vivo' },
    { id:'chat',       label:'Chat conductor' },
    { id:'trips',      label:'Historial' },
    { id:'profile',    label:'Perfil' },
  ];

  return (
    <div style={{
      display:'flex', alignItems:'flex-start', gap: 32, padding: 24,
      fontFamily: TFONT,
    }}>
      {/* Phone */}
      <div style={{ position:'relative' }}>
        <IOSDevice width={390} height={844}>
          {renderScreen()}
          {showTabbar && <PTabBar active={screen==='trips'?'trips':screen==='profile'?'profile':'home'} onNav={onNav}/>}
        </IOSDevice>

        {/* Floating sheet control when on Home */}
        {screen === 'home' && (
          <div style={{
            position:'absolute', top: -42, left: 0, display:'flex', gap: 6,
            fontSize: 11, fontFamily: TFONT, color: TRECA.muted, fontWeight: 600,
          }}>
            <span style={{ marginRight: 8 }}>Sheet:</span>
            {['peek','half','full'].map(s => (
              <button key={s} onClick={()=>setSheet(s)} style={{
                padding:'4px 10px', borderRadius: 99,
                border: `1px solid ${sheet===s?TRECA.navy900:TRECA.line}`,
                background: sheet===s? TRECA.navy900:'#fff',
                color: sheet===s?'#fff':TRECA.ink, fontSize: 11, fontWeight: 600,
                cursor:'pointer', textTransform:'uppercase', letterSpacing: 1,
              }}>{s}</button>
            ))}
          </div>
        )}
      </div>

      {/* Flow nav */}
      <div style={{ width: 260 }}>
        <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1.6, color: TRECA.muted, marginBottom: 8 }}>FLUJO PASAJERO</div>
        <div style={{ fontSize: 18, fontWeight: 800, letterSpacing:-.3, marginBottom: 16 }}>
          {flow.find(f => f.id === screen)?.label || 'Treca'}
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap: 4 }}>
          {flow.map((f,i) => {
            const on = f.id === screen;
            return (
              <button key={f.id} onClick={()=>setScreen(f.id)} style={{
                display:'flex', alignItems:'center', gap: 12,
                padding:'10px 12px', borderRadius: 10,
                border:'none',
                background: on? TRECA.navy900 : 'transparent',
                color: on? '#fff' : TRECA.ink2,
                textAlign:'left', cursor:'pointer', fontSize: 13, fontWeight: 600,
              }}>
                <span className="treca-mono" style={{
                  width: 22, height: 22, borderRadius: 6,
                  background: on? 'rgba(255,255,255,.12)' : TRECA.bg,
                  color: on? '#fff':TRECA.muted,
                  display:'inline-flex', alignItems:'center', justifyContent:'center',
                  fontSize: 11, fontWeight: 700,
                }}>{String(i+1).padStart(2,'0')}</span>
                {f.label}
              </button>
            );
          })}
        </div>

        <div style={{
          marginTop: 24, padding: 14, borderRadius: 12,
          background: TRECA.bg, border:`1px solid ${TRECA.line}`,
          fontSize: 12, color: TRECA.muted, lineHeight: 1.5,
        }}>
          <strong style={{ color: TRECA.ink2 }}>Pruébalo:</strong> haz tap dentro del teléfono.
          Las pantallas son navegables — botones, listas y CTAs llevan a la siguiente etapa del flujo.
        </div>
      </div>
    </div>
  );
}

window.TrecaPrototype = TrecaPrototype;
