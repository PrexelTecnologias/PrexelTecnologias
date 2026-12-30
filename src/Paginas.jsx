import Vitrina from './Vitrina.jsx'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { servicios, wpp, FB, TEL } from './datos'
import { Imagen } from './App.jsx'

const Titulo = ({ t, children }) => <><h1>{t}</h1><p className="lead mb-4">{children}</p></>

const Tarjetas = () => (
  <div className="indice">
    {servicios.map((s) => (
      <Link key={s.id} to={`/servicios/${s.id}`} className="fila">
        <h2>{s.nombre}</h2><p>{s.resumen}</p><i className="bi bi-arrow-up-right" aria-hidden="true" />
      </Link>))}
  </div>
)

const giros = {
  'un restaurante': ['Que el menú cambie tan rápido como su cocina.', ['menus-qr', 'pos', 'cctv']],
  'una tienda': ['Que sepa qué se vendió, qué queda y quién le debe.', ['pos', 'cctv', 'web']],
  'una oficina': ['Que un equipo detenido no detenga el día.', ['soporte', 'web', 'cctv']],
  'un evento': ['Que sus invitados tengan todo en un solo enlace.', ['invitaciones']],
}

export function Inicio() {
  const [giro, setGiro] = useState('un restaurante')
  const [frase, ids] = giros[giro]
  return (
    <>
      <section className="apertura">
        <Imagen archivo="logo.png" alt="Prexel Tecnologías" className="logo-grande">Tu logo</Imagen>

        <h1>Tengo <select aria-label="Tipo de negocio" value={giro} onChange={(e) => setGiro(e.target.value)}>
          {Object.keys(giros).map((g) => <option key={g}>{g}</option>)}
        </select></h1>
        <p className="pista"><i className="bi bi-hand-index-thumb" aria-hidden="true" /> Toque su tipo de negocio para cambiarlo</p>
        <div key={giro} className="respuesta">
          <p className="promesa">{frase}</p>
          <ul>{ids.map((id) => { const s = servicios.find((x) => x.id === id)
            return <li key={id}><Link to={`/servicios/${id}`}>{s.nombre}<i className="bi bi-arrow-right" /></Link></li> })}</ul>
          <a className="btn btn-primary" href={wpp(`Hola, tengo ${giro} y quisiera una propuesta`)} target="_blank" rel="noreferrer">Pedir una propuesta</a>
        </div>
      </section>
      <Vitrina />
      <h2 className="apartado">De la llamada a la entrega</h2>
      <ol className="pasos">
        <li><b>Escuchamos</b>Nos cuenta cómo trabaja hoy y qué le estorba.</li>
        <li><b>Proponemos</b>Recibe por escrito el alcance y el costo.</li>
        <li><b>Instalamos</b>Lo dejamos funcionando y le enseñamos a usarlo.</li>
      </ol>
    </>
  )
}

export const Servicios = () => <><Titulo t="Servicios">Elige uno para ver qué incluye.</Titulo><Tarjetas /></>

export function Detalle() {
  const { id } = useParams()
  const s = servicios.find((x) => x.id === id)
  if (!s) return <Titulo t="Servicio no encontrado"><Link to="/servicios">Volver a servicios</Link></Titulo>
  return (
    <>
      <Link to="/servicios">Volver a servicios</Link>
      <Titulo t={s.nombre}>{s.resumen}</Titulo>
      <ul className="list-group mb-4">{s.incluye.map((x) => <li key={x} className="list-group-item"><i className="bi bi-check2 me-2" />{x}</li>)}</ul>
      <a className="btn btn-primary" href={wpp(`Hola, me interesa: ${s.nombre}`)} target="_blank" rel="noreferrer">Cotizar este servicio</a>
    </>
  )
}

export const Nosotros = () => (
  <>
    <section className="portada">
      <Imagen archivo="logo.png" alt="Prexel Tecnologías" className="logo-grande">Tu logo</Imagen>

      <h1>Sobre Prexel Tecnologías</h1>
      <p>Somos una empresa oaxaqueña que une el desarrollo de software con el soporte técnico y la infraestructura física.</p>
    </section>
    <div className="row g-4 g-lg-5 mb-5">
      <div className="col-md-6"><h2>Software</h2><p>Sitios y aplicaciones web, menús QR, invitaciones digitales y sistemas de punto de venta pensados para la forma en que usted trabaja.</p></div>
      <div className="col-md-6"><h2>Infraestructura</h2><p>Videovigilancia, cableado estructurado, configuración de equipos y soporte remoto o en sitio.</p></div>
    </div>
    <h2 className="apartado">Cómo trabajamos</h2>
    <dl className="valores">
      {[['Trato directo', 'Usted habla con quien hace el trabajo.'], ['Claridad', 'Explicamos cada propuesta sin tecnicismos.'], ['Seguimiento', 'Seguimos disponibles después de la entrega.']].map(([t, d]) => (
        <div key={t}><dt>{t}</dt><dd>{d}</dd></div>))}
    </dl>
    <a className="btn btn-primary" href={wpp('Hola, quisiera agendar una consulta')} target="_blank" rel="noreferrer">Agendar una consulta</a>
  </>
)

export const Mision = () => (
  <>
    <Titulo t="Misión y visión">Lo que hacemos y hacia dónde vamos.</Titulo>
    <div className="row g-3">
      <div className="col-md-6"><div className="panel"><i className="bi bi-bullseye" /><h2>Misión</h2><p>Acercar tecnología útil y accesible a negocios y personas de Oaxaca, con software a la medida y soporte confiable que resuelva problemas reales.</p></div></div>
      <div className="col-md-6"><div className="panel"><i className="bi bi-eye" /><h2>Visión</h2><p>Ser una empresa oaxaqueña de referencia en soluciones tecnológicas, reconocida por su calidad, cercanía e innovación.</p></div></div>
    </div>
  </>
)

export const Perfil = () => (
  <div className="panel text-center mx-auto" style={{ maxWidth: 480 }}>
    <Imagen archivo="foto.jpg" alt="Foto de perfil" className="foto">Tu foto</Imagen>
    <h1 className="h2">Tu nombre</h1>
    <p>Fundador de Prexel Tecnologías. Desarrollo de software y soporte técnico.</p>
    <a className="btn btn-primary" href={wpp('Hola, me gustaría platicar contigo')} target="_blank" rel="noreferrer">Enviar mensaje</a>
  </div>
)

export function Contacto() {
  const [f, setF] = useState({ nombre: '', servicio: servicios[0].nombre, mensaje: '' })
  const campo = (k) => ({ id: k, value: f[k], onChange: (e) => setF({ ...f, [k]: e.target.value }) })
  const enviar = (e) => {
    e.preventDefault()
    window.open(wpp(`Hola, soy ${f.nombre}. Me interesa: ${f.servicio}. ${f.mensaje}`), '_blank', 'noopener')
  }
  return (
    <>
      <Imagen archivo="logo.png" alt="Prexel Tecnologías" className="logo-grande">Tu logo</Imagen>
      <Titulo t="Contacto">WhatsApp {TEL} o <a href={FB} target="_blank" rel="noreferrer">nuestra página de Facebook</a>.</Titulo>
      <form className="panel" onSubmit={enviar} style={{ maxWidth: 640 }}>
        <label htmlFor="nombre">Nombre</label><input className="form-control mb-3" required {...campo('nombre')} />
        <label htmlFor="servicio">Servicio</label>
        <select className="form-select mb-3" {...campo('servicio')}>{servicios.map((s) => <option key={s.id}>{s.nombre}</option>)}</select>
        <label htmlFor="mensaje">Mensaje</label><textarea className="form-control mb-3" rows="4" {...campo('mensaje')} />
        <button className="btn btn-primary">Enviar por WhatsApp</button>
      </form>
    </>
  )
}
