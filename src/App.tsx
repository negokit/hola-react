import { useRef, useState } from 'react'
import type { FormEvent } from 'react'

const negocio = 'Jardinería Premium'
const telefono = '34641297239'
const telefonoVisible = '641 297 239'
const direccion = 'Gran Vía, 4, Madrid' // Dirección de muestra
const instagram = '' // Enlace al perfil oficial
const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(direccion)}`

const reseñas: { autor: string; texto: string }[] = [
  // Añade aquí las reseñas reales que el cliente te autorice a publicar.
]

const servicios = [
  {
    id: 'viviendas',
    nombre: 'Mantenimiento de viviendas',
    descripcion: 'Pintura, fontanería y pequeñas reparaciones en casa.',
    trabajos: [
      'Pintura de interiores, fachadas y retoques',
      'Fontanería básica: grifos, cisternas y pequeñas fugas',
      'Albañilería: pequeñas reparaciones, azulejos y remates',
    ],
  },
  {
    id: 'jardines',
    nombre: 'Jardinería',
    descripcion: 'Cuidado habitual del jardín y trabajos puntuales en parcelas.',
    trabajos: [
      'Desbroce y limpieza de parcelas',
      'Poda y limpieza de árboles',
      'Siembra y tratamiento de plantas y arbustos',
      'Fumigación',
      'Corte de césped y perfilado de bordes',
    ],
  },
  {
    id: 'piscinas',
    nombre: 'Piscinas',
    descripcion: 'Mantenimiento y reparación de piscinas particulares.',
    trabajos: [
      'Limpieza y puesta a punto',
      'Instalación y reparación de depuradoras',
      'Instalación y reparación de bombas y motores',
      'Detección y reparación de fugas',
    ],
  },
]

const fotos = [
  { ruta: '/jardin.jpeg', titulo: 'Jardín', categoria: 'Jardinería', alt: 'Jardín con césped junto a una piscina' },
  { ruta: '/piscina.jpeg', titulo: 'Piscina exterior', categoria: 'Piscinas', alt: 'Piscina exterior de una vivienda' },
  { ruta: '/poda.jpeg', titulo: 'Poda de árboles', categoria: 'Jardinería', alt: 'Trabajo de poda en un árbol' },
]

const filtros = ['Todas', 'Jardinería', 'Piscinas']

const enlaces = [
  { texto: 'Servicios', destino: '#servicios' },
  { texto: 'Galería', destino: '#galeria' },
  { texto: 'Reseñas', destino: '#resenas' },
]

const distintivos = [
  { icono: 'persona', titulo: 'Trato directo', texto: 'Hablas con César' },
  { icono: 'zona', titulo: 'Servicio a domicilio', texto: 'Madrid y alrededores' },
  { icono: 'presupuesto', titulo: 'Presupuesto', texto: 'Sin compromiso' },
]

function whatsapp(mensaje: string) {
  return `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`
}

const whatsappGeneral = whatsapp(
  'Hola, César. He visto tu web y quería pedir presupuesto. ¿Te puedo mandar unas fotos?'
)

function Icono({ tipo }: { tipo: string }) {
  const dibujo =
    tipo === 'persona' ? (
      <><circle cx="12" cy="8" r="3" /><path d="M5 21v-2a7 7 0 0 1 14 0v2" /></>
    ) : tipo === 'zona' ? (
      <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>
    ) : (
      <><path d="M6 3h9l3 3v15H6zM10 10h4M10 14h4M10 18h3" /></>
    )

  return (
    <svg viewBox="0 0 24 24" width="23" height="23" fill="none"
      stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true">
      {dibujo}
    </svg>
  )
}

export default function App() {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [servicioAbierto, setServicioAbierto] = useState<string | null>(null)
  const [filtro, setFiltro] = useState('Todas')
  const [fotoActiva, setFotoActiva] = useState(fotos[0])
  const visor = useRef<HTMLDialogElement>(null)

  const fotosVisibles = filtro === 'Todas'
    ? fotos
    : fotos.filter((foto) => foto.categoria === filtro)

  function enviarPresupuesto(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const datos = new FormData(evento.currentTarget)
    const mensaje = [
      `Hola, César. Soy ${datos.get('nombre')} y quería pedir presupuesto.`,
      `Municipio: ${datos.get('municipio')}`,
      `Servicio: ${datos.get('servicio')}`,
    ]
    const detalles = String(datos.get('detalles') ?? '').trim()
    if (detalles) mensaje.push(`Detalles: ${detalles}`)
    window.location.assign(whatsapp(mensaje.join('\n')))
  }

  return (
    <div className="premium" lang="es">
      <title>Jardinería Premium | Jardines, piscinas y mantenimiento en Madrid</title>
      <meta
        name="description"
        content="Jardinería, piscinas y mantenimiento de viviendas en Madrid. Consulta tu trabajo con César y pide presupuesto por WhatsApp."
      />

      <style>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { display: block; margin: 0; min-width: 320px; }
        #root { width: 100%; max-width: none; margin: 0; padding: 0; border: 0; text-align: left; }

        .premium {
          --tinta: #253c31;
          --verde: #294b3c;
          --salvia: #dce8d7;
          --fondo: #fafaf5;
          --borde: #d6dfd3;
          background: var(--fondo);
          color: var(--tinta);
          font: 16px/1.6 system-ui, sans-serif;
        }

        .premium h1, .premium h2, .premium h3, .premium p,
        .premium figure, .premium blockquote { margin: 0; }
        .premium h1, .premium h2, .premium h3 {
          color: inherit;
          font-family: Georgia, serif;
          font-weight: 400;
          letter-spacing: -.045em;
          line-height: 1.05;
        }
        .premium h1 { font-size: clamp(43px, 7.5vw, 100px); max-width: 12ch; }
        .premium h2 { font-size: clamp(34px, 5vw, 62px); }
        .premium h3 { font-size: clamp(24px, 3vw, 35px); }
        .premium a { color: inherit; }
        .premium :focus-visible { outline: 3px solid #b67b36; outline-offset: 4px; }
        .premium .wrap { width: min(1180px, 91%); margin-inline: auto; }
        .premium .section { padding-block: clamp(48px, 7vw, 95px); }
        .premium section[id] { scroll-margin-top: 90px; }

        .premium .cabecera {
          position: sticky;
          top: 0;
          z-index: 5;
          background: var(--fondo);
          border-bottom: 1px solid var(--borde);
        }
        .premium .barra {
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-height: 76px;
          gap: 16px;
        }
        .premium .marca {
          font: 700 clamp(21px, 3vw, 29px)/1 Georgia, serif;
          letter-spacing: -.04em;
          text-decoration: none;
        }
        .premium nav { display: flex; align-items: center; gap: 24px; }
        .premium nav a { font-size: 14px; font-weight: 650; text-decoration: none; }
        .premium nav a:hover { text-decoration: underline; text-underline-offset: 5px; }
        .premium .menu { display: none; }

        .premium .boton {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 46px;
          padding: 10px 16px;
          border: 1px solid transparent;
          border-radius: 6px;
          background: var(--salvia);
          color: var(--tinta);
          font: inherit;
          font-weight: 750;
          text-decoration: none;
          cursor: pointer;
          transition: background .18s ease;
        }
        .premium .boton:hover { background: #c9ddc1; }
        .premium .boton-oscuro { background: var(--verde); color: #fff; }
        .premium .boton-oscuro:hover { background: #365b49; }
        .premium .acciones { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px; margin-top: 22px; }
        .premium .enlace { font-weight: 650; text-underline-offset: 5px; }

        .premium .portada {
          display: grid;
          align-items: end;
          min-height: clamp(485px, 75vh, 770px);
          color: #fff;
          background:
            linear-gradient(90deg, #172f24f0 0%, #172f24a6 57%, #172f242a),
            #294b3c url('/jardin.jpeg') center / cover no-repeat;
        }
        .premium .portada .wrap { padding-block: clamp(38px, 6vw, 84px); }
        .premium .ubicacion { margin-bottom: 13px; color: #e0edcc; font-size: 14px; font-weight: 750; }
        .premium .entradilla { margin-top: 16px; max-width: 520px; font-size: clamp(16px, 2vw, 20px); }

        .premium .confianza { color: #fff; background: var(--verde); }
        .premium .confianza-grid { display: grid; grid-template-columns: repeat(3, 1fr); padding-block: 21px; }
        .premium .distintivo { display: flex; align-items: center; gap: 12px; padding: 4px 20px; }
        .premium .distintivo + .distintivo { border-left: 1px solid #759584; }
        .premium .distintivo strong, .premium .distintivo small { display: block; }
        .premium .distintivo small { color: #d9e8dc; }
        .premium .simbolo {
          display: grid;
          place-items: center;
          width: 44px;
          height: 44px;
          flex: 0 0 44px;
          border-radius: 50%;
          background: var(--salvia);
          color: var(--verde);
        }

        .premium .servicios { display: grid; gap: 12px; margin-top: 27px; }
        .premium .servicio {
          overflow: hidden;
          border: 1px solid var(--borde);
          border-radius: 9px;
          background: #fff;
        }
        .premium .servicio:first-child { background: #edf3e9; }
        .premium .servicio h3 { font-size: inherit; letter-spacing: 0; }
        .premium .servicio-boton {
          display: flex;
          width: 100%;
          min-height: 72px;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          padding: 16px clamp(15px, 3vw, 30px);
          border: 0;
          background: transparent;
          color: var(--tinta);
          text-align: left;
          cursor: pointer;
        }
        .premium .servicio-boton:hover { background: #dce8d74f; }
        .premium .servicio-boton:focus-visible { outline-offset: -4px; }
        .premium .nombre-servicio { display: block; font: 400 clamp(23px, 3vw, 35px)/1.1 Georgia, serif; }
        .premium .resumen-servicio { display: block; margin-top: 5px; font: 400 14px/1.5 system-ui, sans-serif; }
        .premium .control {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
          font: 700 13px/1 system-ui, sans-serif;
        }
        .premium .signo {
          display: grid;
          place-items: center;
          width: 33px;
          height: 33px;
          border-radius: 50%;
          background: var(--salvia);
          font-size: 20px;
        }
        .premium .detalle { padding: 0 clamp(15px, 3vw, 30px) 22px; }
        .premium .detalle ul { margin: 4px 0 16px; padding-left: 21px; }
        .premium .detalle li + li { margin-top: 5px; }

        .premium .galeria-fondo { background: #e8eee3; }
        .premium .galeria-cabecera { display: flex; align-items: end; justify-content: space-between; flex-wrap: wrap; gap: 15px; }
        .premium .filtros { display: flex; gap: 7px; flex-wrap: wrap; }
        .premium .filtro {
          padding: 7px 12px;
          border: 1px solid #9db19f;
          border-radius: 999px;
          background: transparent;
          color: var(--tinta);
          font: 650 14px/1.4 system-ui, sans-serif;
          cursor: pointer;
        }
        .premium .filtro[aria-pressed="true"] { background: var(--verde); color: #fff; border-color: var(--verde); }
        .premium .galeria { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 24px; }
        .premium .galeria-completa { grid-template-columns: 1.35fr 1fr; grid-template-rows: repeat(2, clamp(175px, 23vw, 270px)); }
        .premium .galeria-completa figure:first-child { grid-row: span 2; }
        .premium .galeria figure { position: relative; overflow: hidden; min-height: 0; border-radius: 8px; background: #cdd9cb; }
        .premium .galeria:not(.galeria-completa) figure { height: clamp(220px, 40vw, 440px); }
        .premium .foto { display: block; width: 100%; height: 100%; padding: 0; border: 0; background: none; cursor: zoom-in; }
        .premium .foto:focus-visible { outline-offset: -5px; }
        .premium .foto img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform .25s ease; }
        .premium .foto:hover img { transform: scale(1.045); }
        .premium figcaption {
          position: absolute;
          bottom: 12px;
          left: 12px;
          padding: 4px 10px;
          border-radius: 4px;
          background: var(--verde);
          color: #fff;
          font-size: 14px;
          pointer-events: none;
        }
        .premium dialog { width: min(900px, 94vw); max-height: 92vh; padding: 14px; border: 0; border-radius: 10px; }
        .premium dialog::backdrop { background: #15291fe0; }
        .premium .visor-cabecera { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 9px; }
        .premium dialog img { display: block; width: 100%; max-height: 73vh; object-fit: contain; }

        .premium .dos { display: grid; grid-template-columns: .9fr 1.1fr; align-items: start; gap: clamp(22px, 6vw, 70px); }
        .premium .reseñas { border-bottom: 1px solid var(--borde); }
        .premium .reseña { padding: 17px 0; border-bottom: 1px solid var(--borde); }
        .premium .reseña figcaption { position: static; padding: 0; background: none; color: inherit; }
        .premium .contacto p { margin-top: 13px; max-width: 470px; }
        .premium .formulario { display: grid; gap: 13px; padding: clamp(18px, 4vw, 34px); background: white; border: 1px solid var(--borde); border-radius: 9px; }
        .premium label { display: grid; gap: 5px; font-size: 14px; font-weight: 650; }
        .premium input, .premium select, .premium textarea {
          width: 100%;
          padding: 10px 11px;
          border: 1px solid #9daf9c;
          border-radius: 5px;
          background: #fff;
          color: var(--tinta);
          font: 16px/1.5 system-ui, sans-serif;
        }
        .premium textarea { resize: vertical; }
        .premium .formulario small { color: #4b6051; }

        .premium footer { padding: 35px 0 75px; background: #233c30; color: #f5f8f2; }
        .premium .footer-grid { display: grid; grid-template-columns: 1.5fr 1fr 1fr; gap: 22px; padding-bottom: 25px; border-bottom: 1px solid #698573; }
        .premium .footer-grid p { margin-top: 8px; color: #d9e6da; }
        .premium .footer-links { display: grid; gap: 5px; justify-items: start; }
        .premium .footer-links a { text-underline-offset: 4px; }
        .premium .nota { display: block; margin-top: 12px; color: #d9e6da; }

        .premium .flotante {
          position: fixed;
          right: 17px;
          bottom: max(17px, env(safe-area-inset-bottom));
          z-index: 6;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 13px 6px 6px;
          border-radius: 999px;
          background: #17663e;
          color: #fff;
          text-decoration: none;
          font-weight: 750;
          box-shadow: 0 5px 20px #13291e50;
        }
        .premium .flotante img { display: block; width: 42px; height: 42px; border-radius: 50%; object-fit: cover; background: #fff; }

        @media (max-width: 700px) {
          .premium .barra { min-height: 64px; flex-wrap: wrap; padding-block: 9px; gap: 8px; }
          .premium .menu { display: inline-flex; min-height: 40px; padding: 6px 12px; }
          .premium nav { display: none; flex: 0 0 100%; padding: 6px 0 9px; }
          .premium nav.abierto { display: flex; flex-wrap: wrap; gap: 10px 16px; }
          .premium .dos, .premium .footer-grid { grid-template-columns: 1fr; }
          .premium .confianza-grid { padding-block: 12px; }
          .premium .distintivo { padding-inline: 4px; flex-direction: column; text-align: center; gap: 4px; }
          .premium .distintivo strong { font-size: 12px; }
          .premium .distintivo small { font-size: 11px; }
          .premium .simbolo { width: 33px; height: 33px; flex-basis: 33px; }
          .premium .simbolo svg { width: 18px; height: 18px; }
          .premium .control-texto { display: none; }
          .premium .galeria, .premium .galeria-completa { grid-template-columns: 1fr; grid-template-rows: none; }
          .premium .galeria-completa figure:first-child { grid-row: auto; }
          .premium .galeria figure { height: clamp(225px, 65vw, 360px); }
          .premium .flotante { padding: 6px; }
          .premium .flotante span { display: none; }
        }

        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          .premium .boton, .premium .foto img { transition: none; }
        }
      `}</style>

      <header className="cabecera">
        <div className="wrap barra">
          <a className="marca" href="#inicio" onClick={() => setMenuAbierto(false)}>{negocio}</a>

          <button
            type="button"
            className="boton menu"
            aria-expanded={menuAbierto}
            aria-controls="menu-principal"
            onClick={() => setMenuAbierto(!menuAbierto)}
          >
            {menuAbierto ? 'Cerrar menú' : 'Menú'}
          </button>

          <nav id="menu-principal" className={menuAbierto ? 'abierto' : undefined} aria-label="Menú principal">
            {enlaces.map(({ texto, destino }) => (
              <a key={destino} href={destino} onClick={() => setMenuAbierto(false)}>{texto}</a>
            ))}
            <a className="boton boton-oscuro" href="#contacto" onClick={() => setMenuAbierto(false)}>
              Pedir presupuesto
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="portada" id="inicio">
          <div className="wrap">
            <p className="ubicacion">Madrid y alrededores</p>
            <h1>Cuido tu casa, tu jardín y tu piscina</h1>
            <p className="entradilla">
              Soy César. Desde un arreglo en casa hasta la puesta a punto de tu jardín.
              Mándame una foto y cuéntame qué necesitas.
            </p>
            <div className="acciones">
              <a className="boton" href={whatsappGeneral}>Enviar una foto por WhatsApp ↗</a>
              <a className="enlace" href={`tel:+${telefono}`}>Prefiero llamar</a>
            </div>
          </div>
        </section>

        <aside className="confianza" aria-label="Información del servicio">
          <div className="wrap confianza-grid">
            {distintivos.map(({ icono, titulo, texto }) => (
              <div className="distintivo" key={titulo}>
                <span className="simbolo"><Icono tipo={icono} /></span>
                <div><strong>{titulo}</strong><small>{texto}</small></div>
              </div>
            ))}
          </div>
        </aside>

        <section id="servicios" className="wrap section">
          <h2>Servicios</h2>

          <div className="servicios">
            {servicios.map(({ id, nombre, descripcion, trabajos }) => {
              const abierto = servicioAbierto === id

              return (
                <article key={id} className="servicio">
                  <h3>
                    <button
                      className="servicio-boton"
                      type="button"
                      aria-expanded={abierto}
                      aria-controls={`detalle-${id}`}
                      onClick={() => setServicioAbierto(abierto ? null : id)}
                    >
                      <span>
                        <span className="nombre-servicio">{nombre}</span>
                        <span className="resumen-servicio">{descripcion}</span>
                      </span>
                      <span className="control" aria-hidden="true">
                        <span className="control-texto">{abierto ? 'Ver menos' : 'Ver servicios'}</span>
                        <span className="signo">{abierto ? '−' : '+'}</span>
                      </span>
                    </button>
                  </h3>

                  <div className="detalle" id={`detalle-${id}`} hidden={!abierto}>
                    <ul>{trabajos.map((trabajo) => <li key={trabajo}>{trabajo}</li>)}</ul>
                    <a
                      className="boton"
                      href={whatsapp(
                        `Hola, César. Quería pedir presupuesto para este servicio: ${nombre}. ¿Te puedo mandar una foto?`
                      )}
                    >
                      Consultar por WhatsApp ↗
                    </a>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section id="galeria" className="section galeria-fondo">
          <div className="wrap">
            <div className="galeria-cabecera">
              <h2>Galería de trabajos</h2>
              <div className="filtros" aria-label="Filtrar por servicio" role="group">
                {filtros.map((opcion) => (
                  <button
                    type="button"
                    className="filtro"
                    aria-pressed={filtro === opcion}
                    key={opcion}
                    onClick={() => setFiltro(opcion)}
                  >
                    {opcion}
                  </button>
                ))}
              </div>
            </div>

            <div className={`galeria${filtro === 'Todas' ? ' galeria-completa' : ''}`}>
              {fotosVisibles.map((foto) => (
                <figure key={foto.ruta}>
                  <button
                    type="button"
                    className="foto"
                    aria-label={`Ampliar foto: ${foto.titulo}`}
                    onClick={() => {
                      setFotoActiva(foto)
                      visor.current?.showModal()
                    }}
                  >
                    <img src={foto.ruta} alt={foto.alt} loading="lazy" />
                  </button>
                  <figcaption>{foto.titulo}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="resenas" className="wrap section dos reseñas">
          <h2>Reseñas</h2>
          <div>
            {reseñas.length ? (
              reseñas.map(({ autor, texto }) => (
                <figure className="reseña" key={`${autor}-${texto}`}>
                  <blockquote>«{texto}»</blockquote>
                  <figcaption>{autor}</figcaption>
                </figure>
              ))
            ) : (
              <p>Próximamente, opiniones de clientes de Jardinería Premium.</p>
            )}
          </div>
        </section>

        <section id="contacto" className="wrap section dos contacto">
          <div>
            <h2>Cuéntame qué necesitas</h2>
            <p>
              Dime en qué municipio estás y qué trabajo tienes pendiente.
              Si tienes fotos, puedes adjuntarlas cuando se abra WhatsApp.
            </p>
            <p>Trabajo en la Comunidad de Madrid y alrededores, incluidos Aravaca, Pozuelo y Majadahonda.</p>
            <div className="acciones">
              <a className="boton boton-oscuro" href={whatsappGeneral}>Hablar con César ↗</a>
              <a className="enlace" href={`tel:+${telefono}`}>{telefonoVisible}</a>
            </div>
          </div>

          <form className="formulario" onSubmit={enviarPresupuesto}>
            <h3>Pedir presupuesto</h3>
            <label>
              Nombre
              <input name="nombre" autoComplete="given-name" maxLength={80} required />
            </label>
            <label>
              Municipio
              <input name="municipio" autoComplete="address-level2" maxLength={100} required />
            </label>
            <label>
              Servicio
              <select name="servicio" defaultValue="" required>
                <option value="" disabled>Selecciona un servicio</option>
                {['Pintura', 'Fontanería', 'Albañilería', 'Jardinería', 'Piscinas', 'Varios trabajos'].map(
                  (opcion) => <option key={opcion}>{opcion}</option>
                )}
              </select>
            </label>
            <label>
              Cuéntame un poco más (opcional)
              <textarea name="detalles" rows={3} maxLength={500} />
            </label>
            <button className="boton boton-oscuro" type="submit">Continuar en WhatsApp ↗</button>
            <small>El mensaje se abrirá preparado para que tú lo envíes.</small>
          </form>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <a className="marca" href="#inicio">{negocio}</a>
              <p>Jardinería, piscinas y mantenimiento de viviendas en Madrid.</p>
            </div>
            <div className="footer-links">
              <strong>Explorar</strong>
              {enlaces.map(({ texto, destino }) => <a key={destino} href={destino}>{texto}</a>)}
            </div>
            <div className="footer-links">
              <strong>Contacto</strong>
              <a href={`tel:+${telefono}`}>{telefonoVisible}</a>
              <a href={whatsappGeneral}>WhatsApp</a>
              <a href={mapa} target="_blank" rel="noreferrer">Google Maps ↗</a>
              {instagram && <a href={instagram} target="_blank" rel="noreferrer">Instagram ↗</a>}
            </div>
          </div>
          <small className="nota">Dirección de muestra: {direccion}.</small>
        </div>
      </footer>

      <a
        className="flotante"
        href={whatsappGeneral}
        target="_blank"
        rel="noreferrer"
        aria-label="Escribir a César por WhatsApp"
      >
        <img src="/wasap.jpeg" alt="" />
        <span>WhatsApp</span>
      </a>

      <dialog ref={visor} aria-labelledby="foto-titulo">
        <div className="visor-cabecera">
          <strong id="foto-titulo">{fotoActiva.titulo}</strong>
          <button className="boton" type="button" onClick={() => visor.current?.close()}>
            Cerrar
          </button>
        </div>
        <img src={fotoActiva.ruta} alt={fotoActiva.alt} />
      </dialog>
    </div>
  )
}