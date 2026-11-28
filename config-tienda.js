// ============================================================
//  CONFIGURACIÓN DE LA TIENDA WEB — editá estos textos cuando quieras
// ============================================================
export const TIENDA = {
  nombre: "Es Cábala",

  // Número de WhatsApp de la tienda, con código de país y sin espacios ni signos.
  // Ejemplo para un celular de Resistencia: "5493624123456"  (54 + 9 + 362 + número)
  // Si queda vacío, el pedido se copia y se abre el Instagram de la tienda.
  whatsapp: "",

  instagram: "escabala.tienda",

  // Datos para pagar por transferencia / Mercado Pago (se muestran en el carrito)
  alias: "escabala.tienda",
  titular: "",          // nombre del titular de la cuenta (opcional, da confianza). Ej: "Luciano Thorlet"

  // Mensajes de la barra de arriba (van rotando)
  promos: [
    "ENVÍOS A TODO EL PAÍS",
    "ENVÍO GRATIS EN RESISTENCIA",
    "PAGÁ CON TRANSFERENCIA, MERCADO PAGO O EFECTIVO",
  ],

  // Portada: imágenes grandes que van pasando solas (podés agregar o sacar).
  // "posicion" = qué parte de la foto se prioriza cuando se recorta (ej: "center 30%" = un poco más arriba del centro).
  // "imagenCelular" (opcional) = otra foto solo para celulares, vertical (ej: 1080 x 1350). Si queda vacío, usa la misma.
  // Medida ideal de "imagen" para compu: 2400 x 1000 o más.
  portadas: [
    {
      imagen: "img/portada-boca.jpg",
      posicion: "35% 45%",
      titulo: "PASIÓN AZUL Y ORO",
      subtitulo: "Camisetas de Boca",
      boton: "VER CAMISETAS DE BOCA",
      link: "#equipo/boca",
    },
    {
      imagen: "img/portada-river.jpg",
      posicion: "50% 50%",
      titulo: "PASIÓN MILLONARIA",
      subtitulo: "Camisetas de River",
      boton: "VER CAMISETAS DE RIVER",
      link: "#equipo/river",
    },
  ],
  segundosPorPortada: 6,


  // ---------- Texto "Sobre nosotros" (al final de la página) ----------
  sobreTitulo: "ES CÁBALA: CAMISETAS DE FÚTBOL EN RESISTENCIA, CHACO",
  sobre: [
    "El fútbol nos une. Es la previa con amigos, el grito de gol y esa camiseta que te ponés porque es la de la suerte. De ahí viene nuestro nombre: Es Cábala.",
    "Somos una tienda de Resistencia, Chaco, armada por tres amigos que comparten la misma pasión. Traemos camisetas de Boca, River y la Selección Argentina, en calidad importada y nacional, para que encuentres la tuya al mejor precio.",
    "Nos podés encontrar en las ferias de la ciudad o comprar desde acá: elegís tu camiseta y tu talle, nos mandás el pedido por mensaje y coordinamos el pago y la entrega. Hacemos envíos a todo el país y en Resistencia el envío es gratis.",
  ],

  // ---------- Ayuda (se abre desde los links del pie) ----------
  // Revisen y cambien estos textos como quieran. Cada uno es una lista de párrafos.
  ayuda: {
    "como-comprar": { titulo: "Cómo comprar", texto: [
      "1. Elegí tu camiseta y tu talle, y tocá «Agregar al carrito».",
      "2. Abrí el carrito, completá tu nombre, cómo querés recibirla y cómo vas a pagar.",
      "3. Tocá «Enviar pedido»: se abre el chat con nosotros con tu pedido ya escrito.",
      "4. Te confirmamos el stock, coordinamos el pago y la entrega. ¡Listo!",
    ] },
    "pago": { titulo: "Medios de pago", texto: [
      "Aceptamos transferencia, Mercado Pago y efectivo.",
      "Para transferir o pagar con Mercado Pago usá el alias «escabala.tienda». Después mandanos el comprobante por mensaje.",
      "El efectivo es para retiro en persona o entregas en Resistencia.",
    ] },
    "envio": { titulo: "Envíos", texto: [
      "Enviamos a todo el país. El costo depende de tu ciudad: te lo pasamos cuando nos mandás el pedido.",
      "En Resistencia el envío es gratis. También podés retirarla en persona, coordinando por mensaje.",
    ] },
    "cambios": { titulo: "Cambios y devoluciones", texto: [
      "Si el talle no te queda, escribinos y lo cambiamos por otro talle disponible. La camiseta tiene que estar sin usar y con su etiqueta.",
      "Coordinamos el cambio por mensaje. Si es por envío, el costo del nuevo envío corre por cuenta del cliente.",
    ] },
    "preguntas": { titulo: "Preguntas frecuentes", texto: [
      "¿Las camisetas son originales? Trabajamos dos calidades: Importada (G5) y Nacional. En cada camiseta vas a ver cuál es.",
      "¿Cómo sé mi talle? Escribinos y te pasamos las medidas de cada talle.",
      "¿Cuánto tarda el envío? Depende de tu ciudad; dentro de Resistencia la entregamos en el día o al siguiente.",
      "¿Puedo reservar una camiseta? Sí, escribinos y la apartamos por un tiempo.",
    ] },
  },

  // Data Fiscal de ARCA (opcional): si lo tienen, peguen acá el link que les da ARCA y la imagen del QR (ej: "img/data-fiscal.jpg").
  dataFiscal: { link: "", imagen: "" },

  ciudadEnvioGratis: "Resistencia",
  mediosDePago: ["Transferencia", "Mercado Pago", "Efectivo"],

  // true = muestra también los modelos sin stock (con el cartel "Agotado")
  mostrarAgotados: true,
};
