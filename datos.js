// ============================================================================
// SWEETS & CAKES BY LIANNA · Sevilla
// De dónde sale cada dato:
//   - Ficha de Google (vía Wanderlog): dirección, teléfono, horario y nota 5,0.
//   - Reseñas: copiadas de su ficha de Google Maps (recortadas con «…», sin reescribir).
//   - Instagram @sweetsandcakesbylianna: las fotos y los tipos de tarta que hace.
// Lo marcado con CONFIRMAR hay que verificarlo con Lianna antes de entregar.
// ============================================================================

window.NEGOCIO = {
  nombre: "Sweets & Cakes by Lianna",
  nombreCorto: "Sweets & Cakes",       // cabecera y marca gigante del pie
  firma: "by Lianna",                  // línea caligráfica junto al nombre (opcional)
  rubro: "Pastelería de tartas por encargo",
  ciudad: "Sevilla",
  lugar: "Tartas por encargo · Sevilla",
  lema: "Tartas personalizadas por encargo en Sevilla.",

  seo: {
    titulo: "Sweets & Cakes by Lianna | Tartas por encargo en Sevilla",
    descripcion: "Tartas personalizadas por encargo en Sevilla: temáticas, number cakes de hojaldre, bautizos y empresas. Arma tu tarta y envía el pedido por WhatsApp."
  },

  contacto: {
    whatsapp: "+34 697 55 24 34",
    telefono: "+34 697 55 24 34",
    mensajeWhatsapp: "Hola, Lianna. Quería preguntarte por una tarta.",
    instagram: "sweetsandcakesbylianna",
    email: "",
    direccion: "C. Antonio Filpo Rojas, 22, local bajo, 41008 Sevilla",
    mapa: "Pastelería Sweets and Cakes by Lianna, Calle Antonio Filpo Rojas 22, Sevilla",
    enlaceMapa: "https://www.google.com/maps/place/?q=place_id:ChIJk9BtGwpvEg0ROf65SzCSFLM",
    titulo: "Contacto\nte espero en la pastelería",
    intro: "Ven a recoger tu tarta o pásate a preguntar.\nPara encargar, lo más rápido es WhatsApp.",
    foto: "img/lianna-local.webp",
    fotoAlt: "Una mujer sostiene una tarta en la pastelería, delante del logo de Sweets & Cakes by Lianna",
    fotoPie: ""                          // CONFIRMAR que es Lianna y poner "Lianna"
  },

  valoracion: { nota: 5.0, cantidad: 280 },   // la que muestra Google Maps en diciembre de 2026; actualizarla al entregar

  // ---------- Identidad visual (del logo y de sus fotos) ----------
  tema: {
    portada: "#FDD3D6",       // el rosa del fondo de sus fotos: la tarta de portada se funde con la página
    fondo: "#FFF6F4",
    tono: "#F4E4F0",          // lila muy claro, de las flores del logo
    superficie: "#FFFFFF",
    tinta: "#33202F",
    suave: "#6E5869",
    primario: "#4E2D50",      // ciruela de «Sweets & Cakes» en el logo
    sobrePrimario: "#FFF6F4",
    acento: "#C8466F",        // frambuesa de «by Lianna»
    sobreAcento: "#FFFFFF",
    dorado: "#C9A04E",        // bandejas y perlas doradas de sus tartas
    oscuro: "#2C1A2B",
    sobreOscuro: "#FBEAF0",
    radio: "26px"
  },
  tipografias: {
    titulos: { familia: "Fraunces", google: "Fraunces:ital,opsz,wght,SOFT@0,9..144,300..700,0..100;1,9..144,300..700,0..100", peso: 520, espaciado: "-0.025em", variacion: "\"SOFT\" 100" },
    texto:   { familia: "Figtree", google: "Figtree:wght@400..700" },
    acento:  { familia: "Satisfy", google: "Satisfy", respaldo: "cursive" }
  },

  // ---------- 1. Portada ----------
  portada: {
    titulo: "Tu tarta,\ntal y como\n*la imaginas*",     // \n corta la línea; *así* sale en cursiva y color de acento
    subtitulo: "Tartas personalizadas por encargo en Sevilla.\nMe cuentas tu idea y la preparo para tu día.",
    boton: "Encarga tu tarta",
    foto: "img/chorreado-portada.webp",
    fotoAlt: "Tarta con chorreón de chocolate y chocolatinas por encima, sobre un soporte rosa",
    pegatinas: [
      { src: "img/lazo.webp", alt: "Tarta con un gran lazo blanco y piedras de colores" },
      { src: "img/azul-dorado.webp", alt: "Tarta azul con «Happy Birthday» en dorado" }
    ],
    sello: "Por encargo · Sevilla · Hecha a mano · "
  },

  // ---------- 2. Especialidades ----------
  // "elige" deja preparado el armador al tocar la flecha: { idDelPaso: "idDeLaOpción" }
  especialidades: {
    titulo: "Especialidades\npara cada celebración",
    intro: "Ideas para empezar.\nToca la flecha y tu pedido arranca con esa tarta.",
    items: [
      { nombre: "Tartas temáticas", frase: "Su personaje, su deporte o su serie favorita, en versión tarta.", foto: "img/hector.webp", alt: "Tarta roja de coches con cactus y el nombre Héctor", elige: { producto: "personalizada", decoracion: "tematica" } },
      { nombre: "Con nombre y mensaje", frase: "Una edad, un nombre o esa frase que solo entendéis vosotros.", foto: "img/mama-32-hd.webp", alt: "Tarta verde con el mensaje «Tu primer cumpleaños como mamá»", elige: { producto: "personalizada", decoracion: "mensaje" } },
      { nombre: "Number cakes de hojaldre", frase: "El número o la letra que quieras, decorado a juego.", foto: "img/number-24.webp", alt: "Number cake de hojaldre con forma de 24, con flores y frutos rojos", elige: { producto: "number" } },
      { nombre: "Bautizos y celebraciones", frase: "Para los días grandes de la familia.", foto: "img/bautizo-verde.webp", alt: "Tarta de bautizo verde de dos pisos con una tortuga", elige: { producto: "personalizada" } },
      { nombre: "Drip cakes", frase: "Con chorreón de color o de chocolate, y lo que quieras por encima.", foto: "img/futbol.webp", alt: "Tarta de fútbol con chorreón azul y el nombre Ammar", elige: { producto: "personalizada", decoracion: "drip" } },
      { nombre: "Flores y detalles", frase: "Girasoles, ramitos y flores pintadas, para algo más delicado.", foto: "img/video-girasoles.webp", alt: "Tarta blanca con girasoles", elige: { producto: "personalizada", decoracion: "flores" } },
      { nombre: "Para empresas", frase: "Con el logo de tu marca, para un evento o para el equipo.", foto: "img/pilates.webp", alt: "Tarta azul con el logo de una empresa", elige: { producto: "empresa" } }
    ]
  },

  // ---------- 3. La tarta por dentro ----------
  // Cuatro capas en este orden: bizcocho, relleno, cobertura y decoración.
  // "color" pinta cada capa del dibujo (y la tarta del resumen del pedido).
  porDentro: {
    titulo: "La tarta\npor dentro",
    intro: "Cuatro capas, y en todas decides tú.",
    capas: [
      { nombre: "Bizcocho", texto: "La base de todo. Dime qué sabor te apetece y te confirmo las opciones.", color: "#EBC88F" },
      { nombre: "Relleno", texto: "Lo que va entre capa y capa. También lo eliges tú.", color: "#8E3F6E" },
      { nombre: "Cobertura", texto: "Buttercream o fondant: la piel de la tarta y el lienzo del diseño.", color: "#FFF3EC" },
      { nombre: "Decoración", texto: "Personajes, flores, nombres, números… lo que tengas en mente.", color: "#7E58A8" }
    ],
    boton: "Ahora, ármala tú"
  },

  // ---------- 4. Arma tu pedido ----------
  armador: {
    titulo: "Arma tu\npedido",
    intro: "Elige paso a paso.\nAl final se abre WhatsApp con el pedido ya escrito: solo tienes que enviarlo.",
    antelacionDias: null,      // CONFIRMAR: no figura en ningún sitio. Con un número, el calendario no deja elegir antes.
    fechasCerradas: [],        // festivos o vacaciones: "2026-12-25" o "2026-08-01/2026-08-31"
    textos: {
      sinPrecio: "Te confirmo el precio por WhatsApp",
      aviso: "El pedido queda confirmado cuando Lianna te responda por WhatsApp. Si tienes una foto de referencia, mándala en ese mismo chat.",
      saludo: "¡Hola, Lianna! Quiero encargar una tarta:"
    },
    pasos: [
      {
        id: "producto", etiqueta: "Producto", titulo: "¿Qué te preparo?", tipo: "unica", obligatorio: true,
        opciones: [
          { id: "personalizada", nombre: "Tarta personalizada", detalle: "Con el tema, los colores y el nombre que quieras.", foto: "img/op-personalizada.webp" },
          { id: "number", nombre: "Number cake de hojaldre", detalle: "Un número o una letra, decorado a juego.", foto: "img/op-number.webp", saltar: ["bizcocho", "cobertura"] },
          { id: "empresa", nombre: "Tarta para empresas", detalle: "Con tu logo, para un evento o un regalo.", foto: "img/op-empresa.webp" }
        ]
      },
      {
        // CONFIRMAR los tamaños reales que hace Lianna
        id: "tamano", etiqueta: "Tamaño", titulo: "¿Para cuántas personas?", tipo: "unica", obligatorio: true,
        ayuda: "Cuenta una ración por invitado. Si dudas, elige la más cercana y lo ajustamos por WhatsApp.",
        opciones: [
          { id: "r8", nombre: "Unas 8 raciones", corto: "8 raciones", solo: ["personalizada", "empresa"] },
          { id: "r12", nombre: "Unas 12 raciones", corto: "12 raciones", solo: ["personalizada", "empresa"] },
          { id: "r20", nombre: "Unas 20 raciones", corto: "20 raciones", solo: ["personalizada", "empresa"] },
          { id: "r30", nombre: "30 raciones o más", corto: "30 raciones o más", solo: ["personalizada", "empresa"] },
          { id: "n1", nombre: "Un número o una letra", corto: "un número", solo: ["number"] },
          { id: "n2", nombre: "Dos números o letras", detalle: "Por ejemplo, 18 o 50.", corto: "dos números", solo: ["number"] }
        ]
      },
      {
        // Sin opciones: no sabemos qué sabores hace (no se inventan). Se escribe libre.
        id: "bizcocho", etiqueta: "Bizcocho", titulo: "¿De qué sabor quieres el bizcocho?", tipo: "texto", parrafo: false, max: 80,
        placeholder: "Escribe el que te apetece, o déjalo en blanco y te aconsejo",
        ayuda: "Si no lo tienes claro, déjalo en blanco: te cuento las opciones por WhatsApp."
      },
      {
        id: "relleno", etiqueta: "Relleno", titulo: "¿Y el relleno?", tipo: "texto", parrafo: false, max: 80,
        // Los tres salen en reseñas de Google. CONFIRMAR que los sigue haciendo.
        placeholder: "Por ejemplo: Nutella, Kinder Bueno o crema de queso"
      },
      {
        id: "cobertura", etiqueta: "Cobertura", titulo: "¿Qué cobertura prefieres?", tipo: "unica", capa: "cobertura",
        opciones: [
          { id: "buttercream", nombre: "Buttercream", detalle: "Cremosa, con manga y texturas.", color: "#F6E7CF" },
          { id: "fondant", nombre: "Fondant", detalle: "Lisa, para figuras y diseños limpios.", color: "#FFFFFF" },
          { id: "consejo", nombre: "Lo que me aconsejes", corto: "la que me aconsejes", detalle: "Según el diseño que quieras.", color: "#F1D9E4" }
        ]
      },
      {
        id: "decoracion", etiqueta: "Decoración", titulo: "¿Qué estilo de decoración?", tipo: "unica", obligatorio: true, capa: "decoracion",
        ayuda: "Elige lo que más se parezca a tu idea. Los detalles me los cuentas por WhatsApp, con fotos si tienes.",
        extra: { etiqueta: "Texto para escribir en la tarta", placeholder: "Por ejemplo: Feliz cumple, Ana", max: 60, formato: "texto \"{v}\"" },
        opciones: [
          { id: "tematica", nombre: "Personajes y temáticas", corto: "temática", foto: "img/op-tematica.webp", color: "#4C86D6" },
          { id: "mensaje", nombre: "Nombre, edad o mensaje", corto: "con nombre o mensaje", foto: "img/op-mensaje.webp", color: "#EFA3B6" },
          { id: "flores", nombre: "Flores", foto: "img/op-flores.webp", color: "#F0BD2E" },
          { id: "drip", nombre: "Chorreón y dulces", corto: "chorreón y dulces", foto: "img/op-drip.webp", color: "#5A3424" },
          { id: "elegante", nombre: "Lazos y detalles", corto: "lazos y detalles", foto: "img/op-lazo.webp", color: "#E6C6D8" },
          { id: "otra", nombre: "Otra idea", corto: "otra idea (te mando foto)", detalle: "Mándame la foto por WhatsApp.", foto: "img/op-otra.webp" }
        ]
      },
      {
        id: "alergias", etiqueta: "Alergias", titulo: "¿Alguna alergia o algo que deba saber?", tipo: "texto", max: 400,
        placeholder: "Por ejemplo: sin frutos secos, es para un niño de 5 años, la quiero en tonos azules…"
      },
      {
        id: "fecha", etiqueta: "Fecha", titulo: "¿Para qué día la necesitas?", tipo: "fecha", obligatorio: true,
        nota: "Si la fecha está muy cerca, escríbeme igualmente y te digo si llego."
      },
      {
        id: "entrega", etiqueta: "Entrega", titulo: "Recogida y tu nombre", tipo: "unica", obligatorio: true, porDefecto: "recogida",
        opciones: [
          { id: "recogida", nombre: "Recogida en la pastelería", corto: "recogida", detalle: "C. Antonio Filpo Rojas, 22 · Sevilla" }
        ],
        nota: "Si necesitas otra forma de entrega, pregúntamelo por WhatsApp.",
        campos: [{ id: "nombre", etiqueta: "Tu nombre", placeholder: "Nombre y apellido", obligatorio: true, autocompletar: "name", max: 60 }]
      }
    ],
    // Líneas del mensaje de WhatsApp (y en qué orden). "de" puede juntar varios pasos.
    mensaje: {
      lineas: [
        { etiqueta: "Producto", de: ["producto"] },
        { etiqueta: "Tamaño", de: ["tamano"] },
        { etiqueta: "Bizcocho", de: ["bizcocho"], vacio: "el que me aconsejes" },
        { etiqueta: "Relleno", de: ["relleno"], vacio: "el que me aconsejes" },
        { etiqueta: "Cobertura", de: ["cobertura"] },
        { etiqueta: "Decoración", de: ["decoracion"] },
        { etiqueta: "Fecha", de: ["fecha", "entrega"] },
        { etiqueta: "Alergias", de: ["alergias"], vacio: "ninguna" },
        { etiqueta: "Nombre", de: ["entrega.nombre"] }
      ]
    }
  },

  // ---------- 5. Galería ----------
  galeria: {
    titulo: "Galería\nalgunas de\nmis tartas",
    intro: "Todas son encargos de verdad.\nToca una para verla en grande.",
    visibles: 8,                         // las mejores, arriba; el resto sale con el botón
    botonMas: "Ver más tartas",
    items: [
      { video: "img/video-girasoles.mp4", poster: "img/video-girasoles.webp", alt: "Decorando una tarta blanca con girasoles" },
      { src: "img/lazo.webp", alt: "Tarta con un gran lazo blanco y piedras de colores" },
      { src: "img/gonzalo.webp", alt: "Tarta de dinosaurios para el primer cumpleaños de Gonzalo" },
      { video: "img/video-flores.mp4", poster: "img/video-flores.webp", alt: "Decorando una tarta con flores moradas y naranjas" },
      { src: "img/rosa-perlas.webp", alt: "Tarta blanca con bordes rosas de buttercream y perlas" },
      { src: "img/celia.webp", alt: "Tarta infantil rosa con el nombre Celia" },
      { src: "img/palomo.webp", alt: "Tarta de pádel por un 40 cumpleaños" },
      { video: "img/video-drip-rojo.mp4", poster: "img/video-drip-rojo.webp", alt: "Haciendo una tarta con chorreón rojo paso a paso" },
      { src: "img/hello-30.webp", alt: "Tarta mitad negra y mitad blanca por los 30" },
      { src: "img/leo.webp", alt: "Tarta azul de Sonic con el nombre Leo y el número 4" },
      { video: "img/video-lola.mp4", poster: "img/video-lola.webp", alt: "Decorando una tarta navideña con duendes y el nombre Lola" },
      { src: "img/bautizo-cumple.webp", alt: "Tarta mitad bautizo y mitad cumpleaños" },
      { src: "img/number-2.webp", alt: "Number cake de hojaldre con forma de 2 y el nombre Catalina" },
      { video: "img/video-chorreado.mp4", poster: "img/video-chorreado.webp", alt: "Tarta con chorreón de chocolate girando" },
      { src: "img/corazones.webp", alt: "Tarta blanca con corazones rosas" },
      { src: "img/viaje.webp", alt: "Tarta con dibujo de tarjeta de embarque" },
      { video: "img/video-ana.mp4", poster: "img/video-ana.webp", alt: "Pintando pétalos de crema en una tarta con el nombre Ana" },
      { src: "img/azul-dorado.webp", alt: "Tarta azul con «Happy Birthday» en dorado" },
      { video: "img/video-osito.mp4", poster: "img/video-osito.webp", alt: "Tarta rosa con un osito y nubes girando" },
      { video: "img/video-hector.mp4", poster: "img/video-hector.webp", alt: "Tarta roja de coches girando" }
    ]
  },

  // ---------- 6. Cómo encargar ----------
  // La antelación mínima sale de armador.antelacionDias (si está vacía, no se muestra).
  comoEncargar: {
    titulo: "Cómo\nencargar",
    intro: "Tres pasos y tu tarta está en marcha.",
    pasos: [
      { titulo: "Eliges", texto: "Arma tu tarta aquí: producto, tamaño, sabores, decoración y fecha.", foto: "img/gonzalo.webp" },
      { titulo: "Me escribes", texto: "El pedido llega a mi WhatsApp ya escrito. Si tienes una foto de referencia, mándamela en el mismo chat.", foto: "img/proceso-flores.webp" },
      { titulo: "Recoges", texto: "Te confirmo el precio y la fecha, y la recoges en la pastelería.", foto: "img/lianna-local.webp" }
    ],
    boton: "Empieza tu pedido"
  },

  // ---------- 7. Opiniones ----------
  // Hasta 4 reseñas textuales de Google (se pueden recortar con «…», nunca reescribir).
  // "idioma" marca las que no están en español.
  resenas: {
    titulo: "Opiniones\nlo que dicen\nen Google",
    intro: "Algunas reseñas,\ntal cual las escribieron.",
    items: [
      { autor: "Jesús Jiménez", texto: "Fue fácil a la hora de pedir la tarta y explicarle mi propuesta. Le mandé una imagen de la tarta que quería y la hizo igual. Bonita y buena. … Muy recomendable." },
      { autor: "Lydia Oviedo", texto: "Le encargamos a Lianna la tarta para el primer cumpleaños de nuestro hijo. El trato desde el primer momento, excepcional … Tanto de preciosa como de sabor, súper jugosa y nada empalagosa, riquísima la combinación de sabores." },
      { autor: "Cristina M. Tabuenca", texto: "Encargamos una tarta sin gluten para el cumpleaños de mi madre y el resultado fue espectacular. Todos quedaron encantados con lo bonita y lo buena que estaba la tarta, ¡se acabó entera!" },
      { autor: "Pilar Barrios", texto: "Pedí la tarta para mi hijo sobre los Saja Boys, fue espectacular y preciosa, estaba riquisima de Kinder Bueno, un acierto total, es el segundo año consecutivo que confío en ella …" }
    ]
  },

  // ---------- 8. Preguntas ----------
  preguntas: {
    titulo: "Preguntas\nantes de encargar",
    intro: "¿Te queda otra duda?\nEscríbeme por WhatsApp.",
    items: [
      { pregunta: "¿Con cuánta antelación tengo que encargarla?", respuesta: "Depende del diseño y de la fecha. Escríbeme con tu idea y te digo si llego; si es para muy pronto, pregúntame igualmente." },
      // Lo de sin gluten y sin lácteos sale de reseñas de Google. CONFIRMAR con Lianna (y las trazas).
      { pregunta: "¿Puedes hacerla sin gluten o para alguna alergia?", respuesta: "Ya he hecho tartas sin gluten y sin lácteos por encargo. Cuéntamelo en el paso de alergias del pedido y te confirmo qué puedo preparar antes de cerrar el encargo." },
      { pregunta: "¿Se recoge o me la llevas?", respuesta: "La recogida es en la pastelería, en C. Antonio Filpo Rojas, 22. Si necesitas otra opción, pregúntamelo por WhatsApp." },
      { pregunta: "¿Cómo se conserva la tarta?", respuesta: "Depende de la tarta y de la cobertura. Al recogerla te explico cómo guardarla hasta el momento de servirla." },
      { pregunta: "¿Puedo mandarte una foto de referencia?", respuesta: "Sí. Al enviar el pedido se abre WhatsApp y ahí mismo me mandas la foto." }
    ]
  },

  // ---------- Horario ----------
  // "dias": 0 = domingo … 6 = sábado. Los días con tramos: [] salen cerrados en el calendario.
  horario: [
    { texto: "Lunes a viernes", horas: "9:30 – 14:00", dias: [1, 2, 3, 4, 5], tramos: [["09:30", "14:00"]] },
    { texto: "Sábado", horas: "10:30 – 14:30", dias: [6], tramos: [["10:30", "14:30"]] },
    { texto: "Domingo", horas: "Cerrado", dias: [0], tramos: [] }
  ],

  // ---------- 10. Cierre y pie ----------
  cierre: {
    titulo: "¿Qué\ncelebramos?",
    texto: "Cuéntame la fecha y la idea.\nDel resto me encargo yo.",
    boton: "Encarga tu tarta",
    botonWhatsapp: "Pregúntame por WhatsApp"
  },
  cinta: ["Cumpleaños", "Bautizos", "Tartas temáticas", "Number cakes", "Empresas", "Drip cakes"],

  // Crédito en el pie (opcional). Dejar vacío si el cliente no lo quiere.
  credito: { texto: "", url: "" }
};
