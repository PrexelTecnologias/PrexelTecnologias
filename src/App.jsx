import { useEffect, useState } from 'react'
import { NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { FB, wpp } from './datos'
import { Inicio, Nosotros, Mision, Servicios, Detalle, Perfil, Contacto } from './Paginas.jsx'

const menu = [['/', '', 'Inicio'], ['/servicios', '', 'Servicios'], ['/nosotros', '', 'Sobre Prexel Tecnologías'],
  ['/mision-vision', '', 'Misión y visión'], ['/perfil', '', 'Perfil'], ['/contacto', '', 'Contacto']]

// Muestra public/<archivo>; si aún no existe, muestra el texto de reemplazo
export function Imagen({ archivo, alt, className, children }) {
  const [falta, setFalta] = useState(false)
  if (falta) return <div className={`${className} vacio`}>{children}</div>
  return <img src={`./${archivo}`} alt={alt} className={className} onError={() => setFalta(true)} />
}

export default function App() {
  const { pathname } = useLocation()
  const [abierto, setAbierto] = useState(false)
  useEffect(() => { setAbierto(false); window.scrollTo(0, 0) }, [pathname])
  return (
    <>
      <header className="barra d-xl-none">
        <strong>Prexel Tecnologías</strong>
        <button className="btn btn-outline-dark" aria-label="Menú" aria-expanded={abierto} onClick={() => setAbierto(!abierto)}>
          <i className={`bi bi-${abierto ? 'x-lg' : 'list'}`} />
        </button>
      </header>
      <aside className={`lateral ${abierto ? 'abierto' : ''}`}>
        <NavLink to="/" className="marca d-none d-xl-block">Prexel Tecnologías</NavLink>
        <nav className="nav flex-column gap-1">
          {menu.map(([ruta, icono, nombre]) => (
            <NavLink key={ruta} to={ruta} end={ruta === '/'} className="nav-link">
              {nombre}
            </NavLink>))}
        </nav>
        <div className="mt-auto d-flex gap-3 fs-4 pt-3">
          <a href={wpp('Hola Prexel, quiero información')} target="_blank" rel="noreferrer" aria-label="WhatsApp"><i className="bi bi-whatsapp" /></a>
          <a href={FB} target="_blank" rel="noreferrer" aria-label="Facebook"><i className="bi bi-facebook" /></a>
        </div>
      </aside>
      <main className="contenido">
        <div key={'p' + pathname} className="pagina container-fluid">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/servicios" element={<Servicios />} />
            <Route path="/servicios/:id" element={<Detalle />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/mision-vision" element={<Mision />} />
            <Route path="/perfil" element={<Perfil />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="*" element={<Inicio />} />
          </Routes>
        </div>
      </main>
    </>
  )
}
