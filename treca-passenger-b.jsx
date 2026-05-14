// Treca · Passenger screens part B — pay, confirmation, boarding pass, tracking, profile, trips

// ─── PAYMENT ─────────────────────────────────────────────────
function ScreenPay({ onNav }) {
  const [method, setMethod] = React.useState('card');
  return (
    <PScreen bg={TRECA.bg} style={{ paddingTop: 0 }}>
      <div style={{ padding:'56px 20px 0', display:'flex', alignItems:'center', gap: 12, marginBottom: 16 }}>
        <button onClick={()=>onNav && onNav('seat')} style={{
          width: 40, height: 40, borderRadius: 12, border:'none',
          background:'#fff', boxShadow:'0 1px 3px rgba(11,34,64,.06)',
          display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer',
        }}><I.ChevL size={20}/></button>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: TRECA.muted, letterSpacing: 1.4 }}>3 DE 4</div>
          <div style={{ fontSize: 17, fontWeight: 700 }}>Confirmar y pagar</div>
        </div>
      </div>

      <div style={{ padding: '0 20px 130px' }}>
        {/* Trip summary */}
        <TCard pad={0} style={{ marginBottom: 16 }}>
          <div style={{ padding:'16px 16px 8px', display:'flex', justifyContent:'space-between' }}>
            <div>
              <div style={{ fontSize: 11, color: TRECA.muted, fontWeight: 700, letterSpacing:1.2 }}>RUTA T-04</div>
              <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>Satélite → Reforma 222</div>
            </div>
            <TPill tone="blue">7:15 AM</TPill>
          </div>
          <div style={{ borderTop:`1px solid ${TRECA.line2}`, padding:'12px 16px', display:'flex', justifyContent:'space-between' }}>
            <span style={{ fontSize: 13, color: TRECA.muted }}>Asiento 3A · Roberto M.</span>
            <span className="treca-mono" style={{ fontSize: 14, fontWeight: 600 }}>52 min</span>
          </div>
        </TCard>

        {/* Payment methods */}
        <div style={{ fontSize: 13, fontWeight: 700, color: TRECA.ink2, margin:'8px 4px 8px' }}>Método de pago</div>
        <TCard pad={0} style={{ marginBottom: 16 }}>
          {[
            { id:'card', t:'•••• 4429', s:'Visa · Vence 09/27', icon:<I.Card size={20}/> },
            { id:'corp', t:'Plan empresarial', s:'Asociado a NTT Data MX · 100%', icon:<I.Wallet size={20}/> },
            { id:'oxxo', t:'Pago en OXXO', s:'Referencia 24 hrs', icon:<I.Card size={20}/> },
          ].map((m,i,arr) => (
            <button key={m.id} onClick={()=>setMethod(m.id)} style={{
              display:'flex', width:'100%', alignItems:'center', gap: 14,
              padding:'14px 16px', border:'none',
              borderBottom: i<arr.length-1?`1px solid ${TRECA.line2}`:'none',
              background: method===m.id ? TRECA.blue50 : '#fff',
              cursor:'pointer', textAlign:'left',
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 10,
                background: method===m.id ? TRECA.blue600 : TRECA.bg,
                color: method===m.id ? '#fff' : TRECA.ink2,
                display:'flex', alignItems:'center', justifyContent:'center',
              }}>{m.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{m.t}</div>
                <div style={{ fontSize: 12, color: TRECA.muted, marginTop: 2 }}>{m.s}</div>
              </div>
              <div style={{
                width: 20, height: 20, borderRadius:'50%',
                border:`2px solid ${method===m.id?TRECA.blue600:TRECA.line}`,
                display:'flex', alignItems:'center', justifyContent:'center',
              }}>
                {method===m.id && <span style={{ width: 10, height: 10, borderRadius:'50%', background: TRECA.blue600 }}/>}
              </div>
            </button>
          ))}
        </TCard>

        {/* Subscription suggestion */}
        <TCard style={{
          background: TRECA.navy900, color:'#fff', border:'none',
          marginBottom: 16, padding: 18,
        }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1.5, opacity:.7 }}>SUSCRIPCIÓN MENSUAL</span>
            <span className="treca-mono" style={{ fontSize: 11, fontWeight: 700, padding:'3px 7px', background:'rgba(255,255,255,.12)', borderRadius: 6 }}>−21%</span>
          </div>
          <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>40 viajes por $1,150</div>
          <div style={{ fontSize: 12, opacity:.7, marginBottom: 14 }}>Equivalente a $28.75 por viaje. Cancelación libre.</div>
          <button style={{
            background:'#fff', color: TRECA.navy900, border:'none',
            padding:'10px 14px', borderRadius: 10, fontSize: 13, fontWeight: 700,
            cursor:'pointer',
          }}>Ver detalle del plan</button>
        </TCard>

        {/* Cost breakdown */}
        <TCard pad={0}>
          {[
            { l:'Tarifa', v:'$58.00' },
            { l:'Seguro de viaje', v:'Incluido', muted:true },
            { l:'IVA', v:'$9.28' },
          ].map((r,i)=>(
            <div key={i} style={{ display:'flex', justifyContent:'space-between', padding:'10px 16px', borderBottom:`1px solid ${TRECA.line2}` }}>
              <span style={{ fontSize: 13, color: TRECA.muted }}>{r.l}</span>
              <span className="treca-mono" style={{ fontSize: 13, fontWeight: r.muted?500:700, color: r.muted?TRECA.muted:TRECA.ink }}>{r.v}</span>
            </div>
          ))}
          <div style={{ display:'flex', justifyContent:'space-between', padding:'14px 16px' }}>
            <span style={{ fontSize: 14, fontWeight: 700 }}>Total</span>
            <span className="treca-mono" style={{ fontSize: 18, fontWeight: 800 }}>$67.28</span>
          </div>
        </TCard>
      </div>

      <div style={{
        position:'absolute', left: 0, right: 0, bottom: 0,
        padding: '16px 20px 36px', background:'#fff',
        borderTop:`1px solid ${TRECA.line}`,
      }}>
        <TBtn kind="primary" size="lg" block iconRight={<I.Arrow size={18}/>}
          onClick={()=>onNav && onNav('confirm')}>
          Pagar $67.28
        </TBtn>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap: 6, marginTop: 10, fontSize: 11, color: TRECA.muted }}>
          <I.Shield size={12}/> Procesado con Stripe · Reembolso si tu viaje se cancela
        </div>
      </div>
    </PScreen>
  );
}

// ─── CONFIRMATION ───────────────────────────────────────────
function ScreenConfirm({ onNav }) {
  return (
    <PScreen bg={TRECA.navy900} style={{ paddingTop: 0, color:'#fff', position:'relative', overflow:'hidden' }}>
      {/* Confetti dots */}
      <svg viewBox="0 0 390 700" width="100%" height="100%" style={{ position:'absolute', inset:0, opacity:.5 }}>
        {[...Array(40)].map((_,i)=>(
          <circle key={i}
            cx={(i*97)%390} cy={(i*53)%500+100}
            r={1.5+(i%3)*0.6}
            fill={i%3===0?TRECA.blue500:i%3===1?TRECA.amber:'#fff'}
            opacity={.4+(i%3)*.2}/>
        ))}
      </svg>

      <div style={{ padding:'120px 28px 0', position:'relative' }}>
        <div style={{
          width: 96, height: 96, borderRadius:'50%',
          background:'rgba(255,255,255,.08)', display:'flex',
          alignItems:'center', justifyContent:'center', margin:'0 auto 28px',
          position:'relative',
        }}>
          <div style={{
            position:'absolute', inset: 14, borderRadius:'50%',
            background: TRECA.amber, display:'flex', alignItems:'center', justifyContent:'center',
          }}>
            <I.Check size={36} style={{ color: TRECA.navy900 }}/>
          </div>
        </div>

        <h1 style={{ fontSize: 32, fontWeight: 800, letterSpacing:-1, textAlign:'center', margin:'0 0 10px' }}>
          ¡Reserva confirmada!
        </h1>
        <p style={{ fontSize: 15, lineHeight: 1.5, opacity:.7, textAlign:'center', margin:'0 16px 28px' }}>
          Tu lugar está apartado. Recibirás un recordatorio 15 min antes.
        </p>

        <div style={{
          background:'rgba(255,255,255,.06)', borderRadius: 18,
          padding: 16, marginBottom: 28, border:`1px solid rgba(255,255,255,.08)`,
        }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 14 }}>
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, opacity:.5, letterSpacing:1.5 }}>RUTA</div>
              <div style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}>T-04 · Sat→Ref222</div>
            </div>
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, opacity:.5, letterSpacing:1.5 }}>SALIDA</div>
              <div className="treca-mono" style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}>HOY · 7:15</div>
            </div>
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, opacity:.5, letterSpacing:1.5 }}>ASIENTO</div>
              <div className="treca-mono" style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}>3A</div>
            </div>
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, opacity:.5, letterSpacing:1.5 }}>CONFIRMACIÓN</div>
              <div className="treca-mono" style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}>TRC-42K9P</div>
            </div>
          </div>
        </div>

        <TBtn kind="accent" size="lg" block iconRight={<I.QR size={18}/>}
          onClick={()=>onNav && onNav('pass')}>
          Ver mi pase de abordaje
        </TBtn>
        <button onClick={()=>onNav && onNav('home')} style={{
          width:'100%', marginTop: 10, background:'transparent', border:'none',
          color:'rgba(255,255,255,.55)', fontSize: 14, fontWeight: 600,
          padding: 12, cursor:'pointer',
        }}>Volver al inicio</button>
      </div>
    </PScreen>
  );
}

// ─── BOARDING PASS ──────────────────────────────────────────
function ScreenPass({ onNav }) {
  return (
    <PScreen bg={TRECA.bg} style={{ paddingTop: 0 }}>
      <div style={{ padding:'56px 20px 16px', display:'flex', alignItems:'center', gap: 12 }}>
        <button onClick={()=>onNav && onNav('home')} style={{
          width: 40, height: 40, borderRadius: 12, border:'none', background:'#fff',
          boxShadow:'0 1px 3px rgba(11,34,64,.06)',
          display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer',
        }}><I.X size={18}/></button>
        <div style={{ flex: 1, fontSize: 17, fontWeight: 700 }}>Pase de abordaje</div>
        <button style={{
          width: 40, height: 40, borderRadius: 12, border:'none', background:'#fff',
          boxShadow:'0 1px 3px rgba(11,34,64,.06)',
          display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer',
        }}><I.More size={18}/></button>
      </div>

      <div style={{ padding:'0 20px 130px' }}>
        {/* Ticket */}
        <div style={{
          background:'#fff', borderRadius: 22,
          boxShadow:'0 8px 28px rgba(11,34,64,.08)',
          overflow:'hidden', position:'relative',
        }}>
          {/* Top stripe */}
          <div style={{ background: TRECA.navy900, color:'#fff', padding:'18px 20px' }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
              <TrecaLogo size={18} color="#fff"/>
              <div className="treca-mono" style={{ fontSize: 11, opacity:.7, fontWeight: 600 }}>TRC-42K9P</div>
            </div>
          </div>

          {/* Route */}
          <div style={{ padding:'22px 20px 16px' }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
              <div>
                <div style={{ fontSize: 11, color: TRECA.muted, fontWeight: 700, letterSpacing:1.2 }}>SAT</div>
                <div className="treca-mono" style={{ fontSize: 26, fontWeight: 800, letterSpacing:-1, marginTop:2 }}>7:15</div>
                <div style={{ fontSize: 12, color: TRECA.muted, marginTop: 2 }}>Satélite Norte</div>
              </div>
              <div style={{ flex: 1, padding:'0 16px', position:'relative' }}>
                <div style={{ height: 2, background: TRECA.line, position:'relative' }}>
                  <div style={{ position:'absolute', left:0, top:'-3px', width:8, height:8, borderRadius:'50%', background: TRECA.navy900 }}/>
                  <div style={{ position:'absolute', right:0, top:'-3px', width:8, height:8, borderRadius:2, background: TRECA.navy900 }}/>
                </div>
                <div style={{ textAlign:'center', marginTop: 8, fontSize: 11, color: TRECA.muted, fontWeight: 600 }}>52 min</div>
              </div>
              <div style={{ textAlign:'right' }}>
                <div style={{ fontSize: 11, color: TRECA.muted, fontWeight: 700, letterSpacing:1.2 }}>REF</div>
                <div className="treca-mono" style={{ fontSize: 26, fontWeight: 800, letterSpacing:-1, marginTop:2 }}>8:07</div>
                <div style={{ fontSize: 12, color: TRECA.muted, marginTop: 2 }}>Reforma 222</div>
              </div>
            </div>
          </div>

          {/* Notch */}
          <div style={{ position:'relative', height: 24 }}>
            <div style={{ position:'absolute', left:-12, top: 0, width: 24, height: 24, borderRadius:'50%', background: TRECA.bg }}/>
            <div style={{ position:'absolute', right:-12, top: 0, width: 24, height: 24, borderRadius:'50%', background: TRECA.bg }}/>
            <div style={{ position:'absolute', left: 24, right: 24, top: 11,
              height: 2, backgroundImage:`linear-gradient(to right, ${TRECA.line} 50%, transparent 50%)`, backgroundSize:'10px 2px' }}/>
          </div>

          {/* Details */}
          <div style={{ padding:'8px 20px 18px', display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap: 16 }}>
            {[
              { l:'PASAJERO', v:'A. Beltrán' },
              { l:'ASIENTO', v:'3A', mono:true },
              { l:'FECHA', v:'14 MAY 26', mono:true },
              { l:'PLACA', v:'MX-4521', mono:true },
              { l:'PUERTA', v:'A · Andén 2', mono:true },
              { l:'CLASE', v:'Estándar' },
            ].map((d,i)=>(
              <div key={i}>
                <div style={{ fontSize: 9, color: TRECA.muted, fontWeight: 700, letterSpacing:1.4 }}>{d.l}</div>
                <div className={d.mono?'treca-mono':''} style={{ fontSize: 13, fontWeight: 700, marginTop:3 }}>{d.v}</div>
              </div>
            ))}
          </div>

          {/* QR */}
          <div style={{ padding:'12px 20px 22px', textAlign:'center', borderTop:`1px dashed ${TRECA.line}` }}>
            <div style={{
              width: 200, height: 200, margin:'14px auto 10px',
              background:'#fff', borderRadius: 16, padding: 10,
              border:`1px solid ${TRECA.line}`,
              display:'flex', alignItems:'center', justifyContent:'center',
            }}>
              <QRPattern size={180}/>
            </div>
            <div className="treca-mono" style={{ fontSize: 11, color: TRECA.muted, fontWeight: 600, letterSpacing: 1 }}>
              Muestra al conductor al abordar
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div style={{ display:'flex', gap: 10, marginTop: 16 }}>
          <TBtn kind="ghost" size="md" icon={<I.Nav size={16}/>} style={{ flex: 1 }}
            onClick={()=>onNav && onNav('track')}>Ver en vivo</TBtn>
          <TBtn kind="ghost" size="md" icon={<I.Chat size={16}/>} style={{ flex: 1 }}
            onClick={()=>onNav && onNav('chat')}>Chat</TBtn>
        </div>
      </div>
    </PScreen>
  );
}

// Pseudo QR — deterministic pixel grid
function QRPattern({ size = 180 }) {
  // generate pseudo-random 21x21 grid with finder patterns
  const n = 21;
  const cell = size / n;
  const seed = 7;
  const px = (i,j) => {
    // finder patterns top-left, top-right, bottom-left
    const inFinder = (x,y) =>
      (x<7 && y<7) || (x>=n-7 && y<7) || (x<7 && y>=n-7);
    if (inFinder(i,j)) {
      // outer 7x7 border
      const r = (a,b)=> Math.max(Math.abs(a-3), Math.abs(b-3));
      const ax = i>=n-7? i-(n-7) : i;
      const ay = j>=n-7? j-(n-7) : j;
      const d = r(ax, ay);
      return d===3 || d===0 || d===1 ? true : false;
    }
    // pseudo random
    return ((i*73 + j*131 + i*j*17 + seed) % 13) < 6;
  };
  const rects = [];
  for (let j=0;j<n;j++) for (let i=0;i<n;i++) {
    if (px(i,j)) rects.push(<rect key={`${i}-${j}`} x={i*cell} y={j*cell} width={cell} height={cell} fill={TRECA.navy900}/>);
  }
  return <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>{rects}</svg>;
}

// ─── LIVE TRACKING ──────────────────────────────────────────
function ScreenTrack({ onNav }) {
  return (
    <PScreen bg={TRECA.bg} style={{ paddingTop: 0, position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', inset:0 }}>
        <TMap height={PHONE_H} animateBus={true} route="santafe"/>
      </div>

      <div style={{
        position:'absolute', top: 56, left: 16, right: 16, zIndex: 10,
        display:'flex', alignItems:'center', gap: 10,
      }}>
        <button onClick={()=>onNav && onNav('pass')} style={{
          width: 44, height: 44, borderRadius: 14, border:'none', background:'#fff',
          boxShadow:'0 4px 14px rgba(11,34,64,.10)',
          display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer',
        }}><I.ChevL size={20}/></button>
        <div style={{
          flex: 1, height: 44, background:'#fff', borderRadius: 14,
          boxShadow:'0 4px 14px rgba(11,34,64,.10)',
          display:'flex', alignItems:'center', justifyContent:'space-between',
          padding:'0 16px',
        }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: TRECA.muted, letterSpacing: 1.2 }}>EN CAMINO</div>
            <div style={{ fontSize: 13, fontWeight: 700 }}>Te recogen en 8 min</div>
          </div>
          <TPill tone="amber"><span style={{ width: 6, height: 6, borderRadius:'50%', background: TRECA.amber, display:'inline-block' }}/>LIVE</TPill>
        </div>
      </div>

      {/* Bottom panel */}
      <div style={{
        position:'absolute', left: 0, right: 0, bottom: 0, zIndex: 20,
        background:'#fff', borderTopLeftRadius: 28, borderTopRightRadius: 28,
        boxShadow:'0 -8px 28px rgba(11,34,64,.08)',
        padding:'12px 20px 32px',
      }}>
        <div style={{ display:'flex', justifyContent:'center', marginBottom: 12 }}>
          <div style={{ width: 38, height: 5, borderRadius: 3, background: TRECA.line }}/>
        </div>

        {/* ETA Stepper */}
        <div style={{ display:'flex', alignItems:'center', gap: 10, marginBottom: 16 }}>
          {[
            { l:'Reservado', done:true },
            { l:'En camino', done:true, active:true },
            { l:'Abordando', done:false },
            { l:'En ruta', done:false },
          ].map((s,i,arr) => (
            <React.Fragment key={i}>
              <div style={{ flex:'0 0 auto', textAlign:'center' }}>
                <div style={{
                  width: 20, height: 20, borderRadius:'50%',
                  background: s.done? TRECA.navy900 : TRECA.bg,
                  border: `2px solid ${s.done? TRECA.navy900 : TRECA.line}`,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  margin:'0 auto 4px',
                }}>
                  {s.done && <I.Check size={12} style={{ color:'#fff' }}/>}
                </div>
                <div style={{ fontSize: 10, fontWeight: 700, color: s.active?TRECA.ink:TRECA.muted }}>{s.l}</div>
              </div>
              {i<arr.length-1 && <div style={{ flex: 1, height: 2, background: i<1? TRECA.navy900 : TRECA.line }}/>}
            </React.Fragment>
          ))}
        </div>

        {/* Driver */}
        <div style={{
          display:'flex', alignItems:'center', gap: 14,
          padding:'12px 0', borderTop:`1px solid ${TRECA.line2}`,
          borderBottom:`1px solid ${TRECA.line2}`,
        }}>
          <TAvatar initials="RM" size={48} tone="navy"/>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 700 }}>Roberto Mendoza</div>
            <div style={{ fontSize: 12, color: TRECA.muted, display:'flex', alignItems:'center', gap: 6 }}>
              Mercedes Sprinter · <span className="treca-mono" style={{ fontWeight: 700 }}>MX-4521</span>
            </div>
          </div>
          <button style={{
            width: 42, height: 42, borderRadius: 12, border:'none',
            background: TRECA.bg, display:'flex', alignItems:'center', justifyContent:'center',
            cursor:'pointer', color: TRECA.navy900,
          }} onClick={()=>onNav && onNav('chat')}><I.Chat size={20}/></button>
          <button style={{
            width: 42, height: 42, borderRadius: 12, border:'none',
            background: TRECA.bg, display:'flex', alignItems:'center', justifyContent:'center',
            cursor:'pointer', color: TRECA.navy900,
          }}><I.Phone size={20}/></button>
        </div>

        {/* ETA detail */}
        <div style={{ display:'flex', justifyContent:'space-between', padding:'14px 4px 4px' }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: TRECA.muted, letterSpacing:1.2 }}>LLEGADA ESTIMADA</div>
            <div className="treca-mono" style={{ fontSize: 22, fontWeight: 800, marginTop: 2, letterSpacing:-.5 }}>8:11 AM</div>
          </div>
          <div style={{ textAlign:'right' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: TRECA.muted, letterSpacing:1.2 }}>4 PARADAS · 2.3 KM</div>
            <TPill tone="green" style={{ marginTop: 6 }}>Antes de lo planeado</TPill>
          </div>
        </div>
      </div>
    </PScreen>
  );
}

// ─── PROFILE ──────────────────────────────────────────────
function ScreenProfile({ onNav }) {
  return (
    <PScreen bg={TRECA.bg}>
      <div style={{ padding:'0 20px 130px' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'4px 0 24px' }}>
          <div style={{ fontSize: 22, fontWeight: 800, letterSpacing:-.5 }}>Perfil</div>
          <button style={{
            width: 40, height: 40, borderRadius: 12, border:'none', background:'#fff',
            boxShadow:'0 1px 3px rgba(11,34,64,.04)',
            display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer',
          }}><I.Settings size={18}/></button>
        </div>

        {/* User card */}
        <TCard style={{ padding: 20, marginBottom: 14 }}>
          <div style={{ display:'flex', alignItems:'center', gap: 14, marginBottom: 16 }}>
            <TAvatar initials="AB" size={56} tone="navy"/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 18, fontWeight: 700, letterSpacing:-.3 }}>Andrea Beltrán</div>
              <div style={{ fontSize: 12, color: TRECA.muted, marginTop: 2 }}>andrea.beltran@nttdata.mx</div>
            </div>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap: 8 }}>
            {[
              { l:'Viajes', v:'47', s:'este mes' },
              { l:'Tiempo', v:'29h', s:'ahorradas' },
              { l:'CO₂', v:'82kg', s:'evitados' },
            ].map((s,i)=>(
              <div key={i} style={{ background: TRECA.bg, padding:'12px 10px', borderRadius: 12, textAlign:'center' }}>
                <div className="treca-mono" style={{ fontSize: 18, fontWeight: 800 }}>{s.v}</div>
                <div style={{ fontSize: 10, color: TRECA.muted, fontWeight: 600, marginTop: 2 }}>{s.l}</div>
                <div style={{ fontSize: 9, color: TRECA.muted2 }}>{s.s}</div>
              </div>
            ))}
          </div>
        </TCard>

        {/* Subscription */}
        <TCard style={{ marginBottom: 14, padding: 0, overflow:'hidden' }}>
          <div style={{ background: TRECA.navy900, color:'#fff', padding:'14px 16px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <div>
              <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: 1.4, opacity:.7 }}>PLAN ACTIVO</div>
              <div style={{ fontSize: 15, fontWeight: 700, marginTop: 2 }}>Mensual · 40 viajes</div>
            </div>
            <div style={{ textAlign:'right' }}>
              <div className="treca-mono" style={{ fontSize: 18, fontWeight: 800 }}>23/40</div>
              <div style={{ fontSize: 10, opacity:.6, marginTop: 2 }}>RENUEVA EN 12 DÍAS</div>
            </div>
          </div>
          <div style={{ padding:'10px 16px' }}>
            <div style={{ height: 6, background: TRECA.line2, borderRadius: 99, overflow:'hidden' }}>
              <div style={{ width:'57%', height:'100%', background: TRECA.amber, borderRadius: 99 }}/>
            </div>
          </div>
        </TCard>

        {/* List */}
        <TCard pad={0}>
          {[
            { i:<I.Ticket size={18}/>, t:'Historial de viajes', s:'47 viajes' },
            { i:<I.Card size={18}/>, t:'Métodos de pago', s:'Visa •••• 4429' },
            { i:<I.Shield size={18}/>, t:'Contactos de emergencia', s:'2 agregados' },
            { i:<I.Bell size={18}/>, t:'Notificaciones', s:'Activas' },
            { i:<I.Chat size={18}/>, t:'Soporte', s:'Chat 24/7' },
          ].map((it,i,arr)=>(
            <button key={i} style={{
              width:'100%', display:'flex', alignItems:'center', gap: 14,
              padding:'14px 16px', border:'none', background:'#fff', cursor:'pointer',
              borderBottom: i<arr.length-1?`1px solid ${TRECA.line2}`:'none',
              textAlign:'left',
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10, background: TRECA.bg,
                display:'flex', alignItems:'center', justifyContent:'center',
                color: TRECA.ink2,
              }}>{it.i}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{it.t}</div>
                <div style={{ fontSize: 11, color: TRECA.muted, marginTop: 1 }}>{it.s}</div>
              </div>
              <I.ChevR size={18} style={{ color: TRECA.muted2 }}/>
            </button>
          ))}
        </TCard>
      </div>
      <PTabBar active="profile" onNav={onNav}/>
    </PScreen>
  );
}

// ─── TRIPS HISTORY ──────────────────────────────────────────
function ScreenTrips({ onNav }) {
  const trips = [
    { day:'HOY', items:[
      { t:'7:15', from:'Satélite Norte', to:'Reforma 222', status:'Confirmado', tone:'amber' },
    ]},
    { day:'AYER', items:[
      { t:'7:15', from:'Satélite Norte', to:'Reforma 222', status:'Completado', tone:'green' },
      { t:'18:30', from:'Reforma 222', to:'Satélite Norte', status:'Completado', tone:'green' },
    ]},
    { day:'12 MAYO', items:[
      { t:'7:00', from:'Satélite Norte', to:'Reforma 222', status:'Completado', tone:'green' },
      { t:'18:30', from:'Reforma 222', to:'Satélite Norte', status:'Cancelado', tone:'neutral' },
    ]},
    { day:'9 MAYO', items:[
      { t:'7:15', from:'Satélite Norte', to:'Reforma 222', status:'Completado', tone:'green' },
    ]},
  ];
  return (
    <PScreen bg={TRECA.bg}>
      <div style={{ padding:'0 20px 130px' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'4px 0 16px' }}>
          <div style={{ fontSize: 22, fontWeight: 800, letterSpacing:-.5 }}>Tus viajes</div>
          <button style={{
            width: 40, height: 40, borderRadius: 12, border:'none', background:'#fff',
            boxShadow:'0 1px 3px rgba(11,34,64,.04)',
            display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer',
          }}><I.Calendar size={18}/></button>
        </div>

        {/* Segmented */}
        <div style={{
          background:'#fff', borderRadius: 12, padding: 4, marginBottom: 18,
          display:'flex', gap: 4, border:`1px solid ${TRECA.line}`,
        }}>
          {['Próximos','Histórico','Recurrentes'].map((t,i)=>(
            <button key={t} style={{
              flex: 1, height: 36, borderRadius: 8, border:'none',
              background: i===0? TRECA.navy900 : 'transparent',
              color: i===0?'#fff':TRECA.muted, fontWeight: 600, fontSize: 13,
              cursor:'pointer',
            }}>{t}</button>
          ))}
        </div>

        {trips.map((group,gi) => (
          <div key={gi} style={{ marginBottom: 18 }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: TRECA.muted, letterSpacing: 1.4, margin:'8px 4px 8px' }}>{group.day}</div>
            <TCard pad={0}>
              {group.items.map((t,i,arr)=>(
                <div key={i} style={{
                  display:'flex', alignItems:'center', gap: 14,
                  padding:'14px 16px',
                  borderBottom: i<arr.length-1?`1px solid ${TRECA.line2}`:'none',
                }}>
                  <div className="treca-mono" style={{
                    fontSize: 13, fontWeight: 700, color: TRECA.ink2,
                    width: 42, textAlign:'center', padding:'6px 0',
                    background: TRECA.bg, borderRadius: 8,
                  }}>{t.t}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>{t.from} → {t.to}</div>
                    <div style={{ fontSize: 11, color: TRECA.muted, marginTop: 2 }}>52 min · Asiento 3A · $58</div>
                  </div>
                  <TPill tone={t.tone}>{t.status}</TPill>
                </div>
              ))}
            </TCard>
          </div>
        ))}
      </div>
      <PTabBar active="trips" onNav={onNav}/>
    </PScreen>
  );
}

// ─── CHAT WITH DRIVER ──────────────────────────────────────
function ScreenChat({ onNav }) {
  const msgs = [
    { from:'driver', t:'Hola Andrea, voy llegando al primer punto.', time:'7:08' },
    { from:'me', t:'Perfecto, ya estoy en la entrada de Plaza Sat.', time:'7:09' },
    { from:'driver', t:'En 4 minutos te recojo. Vehículo blanco, MX-4521.', time:'7:09' },
    { from:'system', t:'Compartiendo ubicación en vivo durante el viaje.', time:'' },
    { from:'me', t:'Gracias 👌', time:'7:10' },
  ];
  return (
    <PScreen bg={TRECA.bg} style={{ paddingTop: 0 }}>
      {/* Header */}
      <div style={{
        position:'absolute', top: 0, left: 0, right: 0, zIndex: 10,
        background:'rgba(255,255,255,.92)', backdropFilter:'blur(20px)',
        paddingTop: 50, paddingBottom: 12, borderBottom:`1px solid ${TRECA.line}`,
        display:'flex', alignItems:'center', gap: 12, padding:'50px 16px 12px',
      }}>
        <button onClick={()=>onNav && onNav('track')} style={{
          width: 36, height: 36, borderRadius: 10, border:'none', background:'transparent',
          display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer',
        }}><I.ChevL size={20}/></button>
        <TAvatar initials="RM" size={36} tone="navy"/>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 700 }}>Roberto Mendoza</div>
          <div style={{ fontSize: 11, color: TRECA.success, fontWeight: 600, display:'flex', alignItems:'center', gap: 4 }}>
            <span style={{ width: 6, height: 6, borderRadius:'50%', background: TRECA.success }}/>En camino · 8 min
          </div>
        </div>
        <button style={{
          width: 36, height: 36, borderRadius: 10, border:'none',
          background: TRECA.bg, color: TRECA.navy900,
          display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer',
        }}><I.Phone size={16}/></button>
      </div>

      <div style={{ padding: '110px 16px 130px', display:'flex', flexDirection:'column', gap: 8 }}>
        {msgs.map((m,i)=>{
          if (m.from === 'system') {
            return (
              <div key={i} style={{ textAlign:'center', fontSize: 11, color: TRECA.muted, padding:'10px 16px', fontWeight: 600 }}>
                <I.Shield size={11} style={{ verticalAlign:'middle', marginRight: 4 }}/>{m.t}
              </div>
            );
          }
          const me = m.from==='me';
          return (
            <div key={i} style={{ display:'flex', justifyContent: me?'flex-end':'flex-start' }}>
              <div style={{
                maxWidth:'72%', padding:'10px 14px', borderRadius: 18,
                background: me? TRECA.navy900 : '#fff',
                color: me?'#fff':TRECA.ink,
                border: me?'none':`1px solid ${TRECA.line}`,
                borderBottomRightRadius: me? 4 : 18,
                borderBottomLeftRadius: !me? 4 : 18,
                fontSize: 14, lineHeight: 1.4,
              }}>
                {m.t}
                <div style={{
                  fontSize: 10, opacity: me?.5:.55, marginTop: 4, textAlign: me?'right':'left',
                  fontFamily: TMONO, color: me?'#fff':TRECA.muted,
                }}>{m.time}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Input bar */}
      <div style={{
        position:'absolute', left: 0, right: 0, bottom: 0,
        padding:'12px 16px 30px', background:'#fff',
        borderTop:`1px solid ${TRECA.line}`,
        display:'flex', alignItems:'center', gap: 10,
      }}>
        <div style={{
          flex: 1, height: 44, borderRadius: 22, background: TRECA.bg,
          display:'flex', alignItems:'center', padding:'0 18px',
          color: TRECA.muted, fontSize: 14,
        }}>Escribe un mensaje…</div>
        <button style={{
          width: 44, height: 44, borderRadius:'50%', border:'none',
          background: TRECA.navy900, color:'#fff',
          display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer',
        }}><I.Arrow size={18}/></button>
      </div>
    </PScreen>
  );
}

Object.assign(window, {
  ScreenPay, ScreenConfirm, ScreenPass, ScreenTrack,
  ScreenProfile, ScreenTrips, ScreenChat, QRPattern,
});
