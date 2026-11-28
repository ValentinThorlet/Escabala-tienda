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
      posicion: "center 30%",
      titulo: "PASIÓN AZUL Y ORO",
      subtitulo: "Camisetas de Boca",
      boton: "VER CAMISETAS DE BOCA",
      link: "#equipo/boca",
    },
    {
      imagen: "img/portada-river.jpg",
      posicion: "45% 35%",
      titulo: "PASIÓN MILLONARIA",
      subtitulo: "Camisetas de River",
      boton: "VER CAMISETAS DE RIVER",
      link: "#equipo/river",
    },
  ],
  segundosPorPortada: 6,

  ciudadEnvioGratis: "Resistencia",
  mediosDePago: ["Transferencia", "Mercado Pago", "Efectivo"],

  // true = muestra también los modelos sin stock (con el cartel "Agotado")
  mostrarAgotados: true,
};
