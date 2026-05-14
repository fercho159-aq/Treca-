// Treca · Driver app (Android) + Admin dashboard

// ─── DRIVER · TURN START ───────────────────────────────────
function DriverShiftStart({ onNav }) {
  return (
    <div className="treca-app" style={{ width:'100%', height:'100%', background: TRECA.navy900, color:'#fff', paddingTop: 50, position:'relative', overflow:'hidden' }}>
      {/* Top bar */}
      <div style={{ padding:'16px 20px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <TrecaLogo size={18} color="#fff"/>
        <TPill tone="dark" style={{ background:'rgba(255,255,255,.1)', color:'#fff' }}>Conductor</TPill>
      </div>

      <div style={{ padding:'24px 20px 16px' }}>
        <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 2, opacity:.55 }}>BUENOS DÍAS</div>
        <div style={{ fontSize: 26, fontWeight: 800, letterSpacing:-.5, margin:'4px 0' }}>Roberto</div>
        <div style={{ fontSize: 13, opacity:.6 }}>14 mayo · 6:42 AM</div>
      </div>

      {/* Today's stats */}
      <div style={{ padding:'0 20px', display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap: 8, marginBottom: 24 }}>
        {[
          { v:'3', l:'rutas' },
          { v:'24', l:'pasajeros' },
          { v:'$1,840', l:'ingreso' },
        ].map((s,i)=>(
          <div key={i} style={{ background:'rgba(255,255,255,.06)', borderRadius: 14, padding:'14px 12px' }}>
            <div className="treca-mono" style={{ fontSize: 22, fontWeight: 800 }}>{s.v}</div>
            <div style={{ fontSize: 11, opacity:.6, marginTop: 2 }}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Next route card */}
      <div style={{
        background:'#fff', color: TRECA.ink, margin:'0 20px',
        borderRadius: 18, padding: 18, position:'relative',
      }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: TRECA.muted, letterSpacing: 1.4 }}>PRÓXIMA · 7:15 AM</div>
            <div style={{ fontSize: 19, fontWeight: 800, letterSpacing:-.4, marginTop: 2 }}>Ruta T-04</div>
            <div style={{ fontSize: 13, color: TRECA.muted }}>Satélite Norte → Reforma 222</div>
          </div>
          <TPill tone="green">11 pasajeros</TPill>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 12, padding:'12px 0', borderTop:`1px solid ${TRECA.line2}`, borderBottom:`1px solid ${TRECA.line2}`, marginBottom: 14 }}>
          {[
            { l:'VEHÍCULO', v:'Sprinter · MX-4521' },
            { l:'DURACIÓN', v:'52 min' },
            { l:'COMBUSTIBLE', v:'82%', mono:true },
            { l:'CHECKLIST', v:'4/6 ✓', mono:true },
          ].map((d,i)=>(
            <div key={i}>
              <div style={{ fontSize: 10, fontWeight: 800, color: TRECA.muted, letterSpacing: 1.4 }}>{d.l}</div>
              <div className={d.mono?'treca-mono':''} style={{ fontSize: 13, fontWeight: 700, marginTop: 2 }}>{d.v}</div>
            </div>
          ))}
        </div>

        <button onClick={()=>onNav && onNav('roster')} style={{
          width:'100%', height: 52, borderRadius: 14, border:'none',
          background: TRECA.navy900, color:'#fff', fontSize: 15, fontWeight: 700,
          display:'flex', alignItems:'center', justifyContent:'center', gap: 8,
          cursor:'pointer',
        }}>
          Iniciar turno <I.Arrow size={18}/>
        </button>
      </div>

      {/* Checklist */}
      <div style={{ padding:'24px 20px 0' }}>
        <div style={{ fontSize: 12, fontWeight: 700, opacity:.55, letterSpacing: 1.4, marginBottom: 8 }}>CHECKLIST PRE-VIAJE</div>
        {[
          { t:'Llantas y presión', done:true },
          { t:'Frenos y luces', done:true },
          { t:'Cinturones de pasajeros', done:true },
          { t:'Documentación al día', done:true },
          { t:'Botiquín y extintor', done:false },
          { t:'Hidratación / descanso', done:false },
        ].map((c,i)=>(
          <div key={i} style={{ display:'flex', alignItems:'center', gap: 12, padding:'10px 0', borderBottom:'1px solid rgba(255,255,255,.06)' }}>
            <div style={{
              width: 22, height: 22, borderRadius: 6,
              background: c.done? TRECA.amber : 'transparent',
              border: c.done?'none':`1.5px solid rgba(255,255,255,.3)`,
              display:'flex', alignItems:'center', justifyContent:'center',
            }}>
              {c.done && <I.Check size={14} style={{ color: TRECA.navy900 }}/>}
            </div>
            <span style={{ fontSize: 14, opacity: c.done?.95:.7 }}>{c.t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── DRIVER · ROSTER (pasajeros del viaje) ────────────────
function DriverRoster({ onNav }) {
  const pax = [
    { id:'3A', name:'Andrea Beltrán', stop:'Plaza Sat', boarded:false, code:'TRC-42K9P' },
    { id:'3C', name:'Javier Tovar', stop:'Plaza Sat', boarded:true, code:'TRC-31LM2' },
    { id:'4B', name:'Mariana Ruiz', stop:'Lomas Verdes', boarded:false, code:'TRC-77QXA' },
    { id:'4D', name:'Diego Núñez', stop:'Lomas Verdes', boarded:false, code:'TRC-22YT0' },
    { id:'5A', name:'Karla Espinosa', stop:'Auditorio', boarded:false, code:'TRC-88PNK' },
    { id:'5B', name:'Luis Romero', stop:'Auditorio', boarded:false, code:'TRC-15FFA' },
    { id:'6C', name:'Sofía López', stop:'Auditorio', boarded:false, code:'TRC-90DMS' },
  ];
  return (
    <div className="treca-app" style={{ width:'100%', height:'100%', background:'#fff', paddingTop: 50, paddingBottom: 50, overflow:'auto' }}>
      <div style={{ padding:'12px 20px', display:'flex', alignItems:'center', gap: 12, borderBottom:`1px solid ${TRECA.line}` }}>
        <button onClick={()=>onNav && onNav('shift')} style={{
          width: 36, height: 36, borderRadius: 10, border:'none', background:'transparent',
          display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer',
        }}><I.ChevL size={20}/></button>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: TRECA.muted, letterSpacing:1.4 }}>T-04 · 7:15 AM</div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>Pasajeros de hoy</div>
        </div>
        <TPill tone="blue">1/{pax.length}</TPill>
      </div>

      <div style={{ padding:'14px 20px 4px', display:'flex', gap: 6, overflowX:'auto' }} className="treca-scroll">
        {['Todos · 7','Plaza Sat · 2','Lomas Verdes · 2','Auditorio · 3'].map((t,i)=>(
          <button key={t} style={{
            flex:'0 0 auto', padding:'8px 14px', borderRadius: 999,
            border: i===0?'none':`1px solid ${TRECA.line}`,
            background: i===0? TRECA.navy900 : '#fff',
            color: i===0?'#fff':TRECA.ink2, fontSize: 12, fontWeight: 600,
            cursor:'pointer', whiteSpace:'nowrap',
          }}>{t}</button>
        ))}
      </div>

      <div style={{ padding:'8px 20px 24px' }}>
        {pax.map(p => (
          <div key={p.id} style={{
            display:'flex', alignItems:'center', gap: 12,
            padding:'12px 12px', borderRadius: 14,
            background: p.boarded? TRECA.successBg : '#fff',
            border: `1px solid ${p.boarded? '#BFE5D2': TRECA.line}`,
            marginBottom: 8,
          }}>
            <div className="treca-mono" style={{
              width: 44, height: 44, borderRadius: 10,
              background: p.boarded? TRECA.success : TRECA.navy900,
              color:'#fff', fontWeight: 800, fontSize: 14,
              display:'flex', alignItems:'center', justifyContent:'center',
            }}>{p.id}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{p.name}</div>
              <div style={{ fontSize: 11, color: TRECA.muted, marginTop: 1, display:'flex', alignItems:'center', gap: 4 }}>
                <I.Pin size={11}/>{p.stop} · <span className="treca-mono" style={{ fontWeight: 600 }}>{p.code}</span>
              </div>
            </div>
            {p.boarded
              ? <TPill tone="green"><I.Check size={11}/>Abordó</TPill>
              : <button style={{
                  padding:'8px 12px', borderRadius: 10, border:`1.5px solid ${TRECA.line}`,
                  background:'#fff', fontSize: 12, fontWeight: 700, color: TRECA.ink, cursor:'pointer',
                  display:'flex', alignItems:'center', gap: 4,
                }}><I.QR size={14}/>Escanear</button>
            }
          </div>
        ))}
      </div>

      <div style={{
        position:'absolute', left: 16, right: 16, bottom: 60,
        background: TRECA.navy900, color:'#fff', borderRadius: 18,
        padding:'14px 16px', display:'flex', alignItems:'center', gap: 12,
        boxShadow:'0 12px 28px rgba(11,34,64,.2)',
      }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, opacity:.6, fontWeight: 700, letterSpacing: 1.2 }}>SIGUIENTE PARADA</div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>Plaza Satélite · 3 min</div>
        </div>
        <button onClick={()=>onNav && onNav('nav')} style={{
          padding:'10px 14px', borderRadius: 10, border:'none',
          background: TRECA.amber, color: TRECA.navy900,
          fontSize: 13, fontWeight: 700, display:'flex', alignItems:'center', gap: 6, cursor:'pointer',
        }}><I.Nav size={14}/>Navegar</button>
      </div>
    </div>
  );
}

// ─── DRIVER · NAVIGATION ──────────────────────────────────
function DriverNav({ onNav }) {
  return (
    <div className="treca-app" style={{ width:'100%', height:'100%', position:'relative', overflow:'hidden', background: '#fff' }}>
      <div style={{ position:'absolute', inset:0 }}>
        <TMap height={892} animateBus={true} route="santafe" dark={false}/>
      </div>

      {/* Top instruction banner */}
      <div style={{
        position:'absolute', top: 50, left: 12, right: 12, zIndex: 10,
        background: TRECA.navy900, color:'#fff', borderRadius: 18,
        padding:'16px 18px', display:'flex', alignItems:'center', gap: 14,
        boxShadow:'0 12px 28px rgba(11,34,64,.2)',
      }}>
        <div style={{
          width: 52, height: 52, borderRadius: 12,
          background: TRECA.amber, display:'flex', alignItems:'center', justifyContent:'center',
        }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={TRECA.navy900} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19V5M5 12l7-7 7 7"/>
          </svg>
        </div>
        <div style={{ flex: 1 }}>
          <div className="treca-mono" style={{ fontSize: 22, fontWeight: 800, letterSpacing:-.5 }}>1.2 km</div>
          <div style={{ fontSize: 13, opacity:.7 }}>Continúa por Av. Gustavo Baz</div>
        </div>
        <div style={{ width: 1, height: 30, background:'rgba(255,255,255,.15)' }}/>
        <div style={{ textAlign:'right' }}>
          <div className="treca-mono" style={{ fontSize: 16, fontWeight: 800 }}>8:11</div>
          <div style={{ fontSize: 10, opacity:.6, letterSpacing: 1 }}>ETA</div>
        </div>
      </div>

      {/* Bottom card */}
      <div style={{
        position:'absolute', left: 0, right: 0, bottom: 50, zIndex: 10,
        background:'#fff', borderTopLeftRadius: 28, borderTopRightRadius: 28,
        boxShadow:'0 -8px 28px rgba(11,34,64,.10)',
        padding:'14px 18px 20px',
      }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 12 }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: TRECA.muted, letterSpacing: 1.4 }}>SIGUIENTE PARADA · 3 MIN</div>
          <TPill tone="green">A tiempo</TPill>
        </div>
        <div style={{ fontSize: 18, fontWeight: 800, letterSpacing:-.3 }}>Plaza Satélite · Andén 2</div>
        <div style={{ fontSize: 13, color: TRECA.muted, marginTop: 4 }}>2 pasajeros: Andrea B., Javier T.</div>

        <div style={{ display:'flex', gap: 8, marginTop: 14 }}>
          <button style={{
            flex: 1, height: 48, borderRadius: 12, border:`1.5px solid ${TRECA.line}`,
            background:'#fff', display:'flex', alignItems:'center', justifyContent:'center', gap: 6,
            fontSize: 13, fontWeight: 700, cursor:'pointer',
          }}><I.Chat size={16}/>Mensaje</button>
          <button onClick={()=>onNav && onNav('roster')} style={{
            flex: 1, height: 48, borderRadius: 12, border:`1.5px solid ${TRECA.line}`,
            background:'#fff', display:'flex', alignItems:'center', justifyContent:'center', gap: 6,
            fontSize: 13, fontWeight: 700, cursor:'pointer',
          }}><I.User size={16}/>Roster</button>
          <button style={{
            flex: 1.4, height: 48, borderRadius: 12, border:'none',
            background: TRECA.danger, color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', gap: 6,
            fontSize: 13, fontWeight: 700, cursor:'pointer',
          }}><I.Shield size={16}/>Incidencia</button>
        </div>
      </div>
    </div>
  );
}

// ─── ADMIN DASHBOARD ──────────────────────────────────────
function AdminDashboard() {
  return (
    <div className="treca-app" style={{
      width:'100%', height:'100%', background: TRECA.bg, overflow:'auto',
      display:'grid', gridTemplateColumns:'240px 1fr',
    }}>
      {/* Sidebar */}
      <aside style={{
        background: TRECA.navy900, color:'#fff', padding:'24px 16px',
        display:'flex', flexDirection:'column', gap: 4,
      }}>
        <div style={{ padding:'4px 8px 24px' }}>
          <TrecaLogo size={20} color="#fff"/>
        </div>
        {[
          { i:<I.Home size={18}/>, t:'Dashboard', on:true },
          { i:<I.Bus size={18}/>, t:'Rutas' },
          { i:<I.User size={18}/>, t:'Conductores' },
          { i:<I.Ticket size={18}/>, t:'Reservas' },
          { i:<I.Wallet size={18}/>, t:'Empresas' },
          { i:<I.Trend size={18}/>, t:'Reportes' },
        ].map((it,i)=>(
          <button key={i} style={{
            display:'flex', alignItems:'center', gap: 12,
            padding:'10px 12px', borderRadius: 10, border:'none',
            background: it.on? 'rgba(255,255,255,.08)' : 'transparent',
            color:'#fff', textAlign:'left', fontSize: 14, fontWeight: 600,
            cursor:'pointer',
          }}>
            <span style={{ opacity: it.on?1:.55 }}>{it.i}</span>
            <span style={{ opacity: it.on?1:.7 }}>{it.t}</span>
          </button>
        ))}
        <div style={{ flex: 1 }}/>
        <div style={{
          padding: 12, borderRadius: 12, background:'rgba(255,255,255,.04)',
          display:'flex', alignItems:'center', gap: 10,
        }}>
          <TAvatar initials="MA" size={32} tone="blue"/>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 700 }}>María Aguilar</div>
            <div style={{ fontSize: 10, opacity:.6 }}>Operaciones · CDMX</div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main style={{ padding:'24px 32px' }}>
        {/* Top */}
        <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginBottom: 28 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: TRECA.muted, letterSpacing: 1.4 }}>JUEVES 14 MAY · OPERACIONES CDMX</div>
            <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing:-.6, margin:'4px 0 0' }}>Buenos días, María</h1>
          </div>
          <div style={{ display:'flex', gap: 10 }}>
            <div style={{
              height: 40, padding:'0 14px', borderRadius: 10, border:`1px solid ${TRECA.line}`,
              background:'#fff', display:'flex', alignItems:'center', gap: 8,
              fontSize: 13, color: TRECA.ink2, fontWeight: 600,
            }}>
              <I.Calendar size={14}/>Hoy<I.ChevD size={14}/>
            </div>
            <TBtn kind="primary" size="sm" icon={<I.Plus size={14}/>}>Nueva ruta</TBtn>
          </div>
        </div>

        {/* KPIs */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
          {[
            { l:'Viajes hoy', v:'47', d:'+12% vs ayer', tone:'green' },
            { l:'Pasajeros', v:'412', d:'93% ocupación', tone:'green' },
            { l:'Ingreso bruto', v:'$24,876', d:'+8% vs proyección', tone:'green' },
            { l:'Incidencias', v:'2', d:'1 retraso · 1 cancelación', tone:'amber' },
          ].map((k,i)=>(
            <TCard key={i} style={{ padding: 18 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: TRECA.muted, letterSpacing:1.2 }}>{k.l.toUpperCase()}</div>
              <div className="treca-mono" style={{ fontSize: 28, fontWeight: 800, marginTop: 6, letterSpacing:-1 }}>{k.v}</div>
              <TPill tone={k.tone} style={{ marginTop: 8, fontSize: 11 }}>{k.d}</TPill>
            </TCard>
          ))}
        </div>

        {/* Two-column */}
        <div style={{ display:'grid', gridTemplateColumns:'1.5fr 1fr', gap: 20 }}>
          {/* Live routes table */}
          <TCard style={{ padding: 0 }}>
            <div style={{ padding:'18px 20px', display:'flex', alignItems:'center', justifyContent:'space-between', borderBottom:`1px solid ${TRECA.line2}` }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700 }}>Rutas activas</div>
                <div style={{ fontSize: 12, color: TRECA.muted, marginTop: 2 }}>En este momento</div>
              </div>
              <TPill tone="blue">8 en curso</TPill>
            </div>
            <table style={{ width:'100%', borderCollapse:'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ background: TRECA.bg }}>
                  {['Ruta','Conductor','Ocupación','ETA','Estado'].map(h=>(
                    <th key={h} style={{ textAlign:'left', padding:'10px 16px', fontSize: 10, fontWeight: 800, color: TRECA.muted, letterSpacing: 1.4 }}>{h.toUpperCase()}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { r:'T-04', from:'Sat → Reforma', d:'R. Mendoza', occ: 11, max: 12, eta:'8:07', st:'en ruta' },
                  { r:'T-12', from:'Interlomas → Polanco', d:'L. Hernández', occ: 9, max: 12, eta:'8:14', st:'en ruta' },
                  { r:'T-07', from:'Echegaray → Insurgentes', d:'P. Vázquez', occ: 7, max: 12, eta:'8:22', st:'abordando' },
                  { r:'T-21', from:'Atizapán → Santa Fe', d:'C. Morales', occ: 12, max: 12, eta:'8:30', st:'lleno' },
                  { r:'T-09', from:'Lindavista → Reforma', d:'J. Sánchez', occ: 4, max: 12, eta:'8:42', st:'retraso' },
                ].map((row,i,arr)=>(
                  <tr key={i} style={{ borderTop: i>0 ? `1px solid ${TRECA.line2}` : 'none' }}>
                    <td style={{ padding:'14px 16px' }}>
                      <div style={{ fontWeight: 700 }} className="treca-mono">{row.r}</div>
                      <div style={{ fontSize: 11, color: TRECA.muted, marginTop: 2 }}>{row.from}</div>
                    </td>
                    <td style={{ padding:'14px 16px' }}>
                      <div style={{ display:'flex', alignItems:'center', gap: 8 }}>
                        <TAvatar initials={row.d.split(' ').map(p=>p[0]).join('').slice(0,2)} size={28} tone="navy"/>
                        <span style={{ fontWeight: 600 }}>{row.d}</span>
                      </div>
                    </td>
                    <td style={{ padding:'14px 16px', minWidth: 130 }}>
                      <div style={{ display:'flex', alignItems:'center', gap: 8 }}>
                        <div style={{ flex: 1, height: 6, background: TRECA.line2, borderRadius: 99, overflow:'hidden' }}>
                          <div style={{ width: `${(row.occ/row.max)*100}%`, height:'100%',
                            background: row.occ===row.max? TRECA.amber : TRECA.success }}/>
                        </div>
                        <span className="treca-mono" style={{ fontSize: 12, fontWeight: 700 }}>{row.occ}/{row.max}</span>
                      </div>
                    </td>
                    <td style={{ padding:'14px 16px' }} className="treca-mono">{row.eta}</td>
                    <td style={{ padding:'14px 16px' }}>
                      <TPill tone={
                        row.st==='lleno'?'amber':
                        row.st==='retraso'?'amber':
                        row.st==='abordando'?'blue':'green'
                      } style={{ fontSize: 10, textTransform:'uppercase' }}>{row.st}</TPill>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TCard>

          {/* Right column */}
          <div style={{ display:'flex', flexDirection:'column', gap: 16 }}>
            {/* Demand heatmap */}
            <TCard style={{ padding: 18 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 14 }}>
                <div style={{ fontSize: 15, fontWeight: 700 }}>Demanda esta semana</div>
                <TPill tone="blue">Sat → Reforma</TPill>
              </div>
              <div style={{ display:'flex', alignItems:'flex-end', gap: 6, height: 110 }}>
                {[
                  { d:'Lun', h:62 }, { d:'Mar', h:78 }, { d:'Mié', h:84 },
                  { d:'Jue', h:96, active:true }, { d:'Vie', h:88 },
                  { d:'Sáb', h:18 }, { d:'Dom', h:8 },
                ].map((b,i)=>(
                  <div key={i} style={{ flex: 1, display:'flex', flexDirection:'column', alignItems:'center', gap: 6 }}>
                    <div style={{
                      width:'100%', height: `${b.h}%`, borderRadius: 6,
                      background: b.active? TRECA.navy900 : TRECA.blue100,
                    }}/>
                    <div style={{ fontSize: 10, fontWeight: 600, color: b.active?TRECA.ink:TRECA.muted }}>{b.d}</div>
                  </div>
                ))}
              </div>
            </TCard>

            {/* Recent incidents */}
            <TCard style={{ padding: 0 }}>
              <div style={{ padding:'14px 18px 6px', display:'flex', justifyContent:'space-between' }}>
                <div style={{ fontSize: 15, fontWeight: 700 }}>Incidencias recientes</div>
                <button style={{ background:'transparent', border:'none', color: TRECA.blue600, fontSize: 12, fontWeight: 600, cursor:'pointer' }}>Ver todas</button>
              </div>
              {[
                { tone: TRECA.danger, t:'Tráfico inusual en Periférico Norte', s:'T-09 · hace 4 min · +14 min ETA' },
                { tone: TRECA.warn, t:'Pasajero no se presentó', s:'T-21 · 7:30 · Asiento 5B' },
                { tone: TRECA.success, t:'Mantenimiento programado completado', s:'MX-4521 · hace 1 hora' },
              ].map((n,i,arr)=>(
                <div key={i} style={{
                  display:'flex', gap: 12, padding:'12px 18px',
                  borderTop:`1px solid ${TRECA.line2}`,
                }}>
                  <div style={{ width: 8, height: 8, borderRadius:'50%', background: n.tone, flexShrink:0, marginTop: 6 }}/>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{n.t}</div>
                    <div style={{ fontSize: 11, color: TRECA.muted, marginTop: 2 }}>{n.s}</div>
                  </div>
                </div>
              ))}
            </TCard>
          </div>
        </div>
      </main>
    </div>
  );
}

Object.assign(window, {
  DriverShiftStart, DriverRoster, DriverNav, AdminDashboard,
});
