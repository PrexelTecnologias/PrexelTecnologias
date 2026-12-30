import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

function Revelar({ children, className = '' }) {
  const ref = useRef(null)
  const [visto, setVisto] = useState(false)
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisto(true); o.disconnect() } }, { threshold: .2 })
    o.observe(ref.current)
    return () => o.disconnect()
  }, [])
  return <div ref={ref} className={`revelar ${visto ? 'visto' : ''} ${className}`}>{children}</div>
}

// Pantallas ilustrativas dibujadas con CSS (no requieren fotos)
const Laptop = () => (
  <div className="laptop" role="img" aria-label="Ejemplo de punto de venta en una laptop">
    <div className="tapa"><div className="app">
      <aside><i /><i /><i /><i /></aside>
      <div><small>Ventas de hoy</small><strong>$4,280</strong>
        <div className="barras">{[35,55,42,70,58,85,100].map((h, i) => <span key={i} style={{ height: h + '%', '--i': i }} />)}</div>
      </div>
    </div></div>
    <div className="base" />
  </div>
)
const Menu = () => (
  <div className="telefono" role="img" aria-label="Ejemplo de menú digital en un celular">
    <strong>Menú</strong>
    {[['Tlayuda', 95], ['Memelas', 60], ['Mole negro', 140], ['Tejate', 35]].map(([p, c]) => <p key={p}>{p}<b>${c}</b></p>)}
    <i className="bi bi-qr-code" />
  </div>
)
const Camaras = () => (
  <div className="monitor" role="img" aria-label="Ejemplo de monitor con cuatro cámaras">
    {['Entrada', 'Caja', 'Bodega', 'Estacionamiento'].map((c) => <div key={c}><i className="bi bi-camera-video" />{c}</div>)}
  </div>
)

const bloques = [
  ['pos', 'Su caja, clara de un vistazo.', 'Ventas, inventario, turnos y fiado en un solo sistema.', Laptop, 'oscuro'],
  ['menus-qr', 'Escanear y antojarse.', 'El menú de su restaurante, en el celular de cada cliente.', Menu, 'claro'],
  ['cctv', 'Su negocio, siempre a la vista.', 'Cámaras analógicas o IP, con cableado y grabador configurados.', Camaras, 'oscuro'],
]

export default function Vitrina() {
  return (
    <>
      {bloques.map(([id, t, d, Equipo, tono]) => (
        <Revelar key={id} className={`escena ${tono}`}>
          <h2>{t}</h2><p>{d}</p><Link to={`/servicios/${id}`}>Ver qué incluye</Link>
          <Equipo />
        </Revelar>))}
      <Revelar className="mosaico">
        {[['web', 'window', 'Páginas y apps web'], ['invitaciones', 'envelope-heart', 'Invitaciones digitales'], ['soporte', 'pc-display', 'Soporte para PC, Windows y Linux']].map(([id, ic, t]) => (
          <Link key={id} to={`/servicios/${id}`}><i className={`bi bi-${ic}`} />{t}</Link>))}
      </Revelar>
    </>
  )
}
