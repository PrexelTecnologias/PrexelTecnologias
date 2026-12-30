// Edita aquí los textos y datos de contacto
export const WPP = '522224370364'
export const TEL = '222 437 0364'
export const FB = 'https://www.facebook.com/profile.php?id=61578567551284'
export const wpp = (texto) => `https://wa.me/${WPP}?text=${encodeURIComponent(texto)}`

export const servicios = [
  { id: 'web', icono: 'code-slash', nombre: 'Desarrollo web a la medida', resumen: 'Sitios responsivos, catálogos en línea y aplicaciones web.',
    incluye: ['Sitios web que se adaptan a celular y computadora', 'Catálogos en línea', 'Aplicaciones web completas'] },
  { id: 'menus-qr', icono: 'qr-code', nombre: 'Menús digitales con QR', resumen: 'Para restaurantes y negocios de comida.',
    incluye: ['Menú que tus clientes abren al escanear', 'Platillos organizados por categoría', 'Código QR listo para tus mesas'] },
  { id: 'invitaciones', icono: 'envelope-heart', nombre: 'Invitaciones digitales', resumen: 'Invitaciones interactivas para tus eventos.',
    incluye: ['Diseño a tu estilo', 'Elementos interactivos', 'Se comparten con un enlace'] },
  { id: 'pos', icono: 'cart-check', nombre: 'Punto de venta (POS)', resumen: 'Controla ventas, inventario, turnos y fiado.',
    incluye: ['Registro de ventas', 'Control de inventario', 'Control de turnos', 'Créditos y fiado'] },
  { id: 'cctv', icono: 'camera-video', nombre: 'Videovigilancia (CCTV)', resumen: 'Instalación y mantenimiento de cámaras.',
    incluye: ['Cámaras analógicas e IP', 'Cableado estructurado UTP/RJ45 y baluns', 'Configuración y servicio a DVR/NVR'] },
  { id: 'soporte', icono: 'pc-display', nombre: 'Soporte técnico e infraestructura TI', resumen: 'Remoto y en sitio.',
    incluye: ['Instalación y configuración de Windows y Linux', 'Paquetería de oficina', 'Soporte remoto y en sitio'] },
]
