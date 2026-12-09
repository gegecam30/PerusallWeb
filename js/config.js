/**
 * PEXREAD — CONFIGURACIÓN DE CONTENIDO
 * Todo el texto dinámico de la página vive aquí (planes, FAQ, políticas,
 * textos del efecto de encantamiento). app.js lo inserta siempre con textContent.
 */

const CONFIG = Object.freeze({
  brand: {
    chromeStoreUrl: "https://chromewebstore.google.com/detail/perusall-smart-co-pilot/mdjllgchpbdiempomlnhcjbllceeecbf"
  },

  // Página de compra (tienda.gexel.top). Cada botón añade ?plan=<id>.
  purchase: {
    url: "https://tienda.gexel.top/"
  },

  // Burbuja de soporte. Los dueños solo rellenan estos dos valores (vacío = no se muestra el canal):
  //   whatsapp: número internacional, solo dígitos y sin "+" (ej. "51999888777")
  //   email:    correo de soporte (ej. "soporte@tudominio.com")
  support: {
    whatsapp: "51910004018",
    email: "soporte@gexel.top"
  },

  // Textos del efecto de encantamiento del hero (única fuente).
  enchantMessages: [
    { lang: "es", text: "Copiloto de lectura para Perusall: te ayuda a entender el fragmento que lees." },
    { lang: "enchant", text: "" },
    { lang: "es", text: "Redacta un comentario o una respuesta. Tú lo revisas antes de publicar." },
    { lang: "enchant", text: "" },
    { lang: "es", text: "Ahorra el copiar y pegar entre Perusall y un chat de IA." },
    { lang: "enchant", text: "" }
  ],

  currency: { symbol: "S/" },

  // Debe coincidir con PLAN_FEATURES y PLAN_LIMITS del backend.
  plans: [
    {
      id: "basic",
      name: "Básico",
      tier: "Tierra",
      blockAsset: "assets/grass_block_side.png",
      price: "9.99",
      dailyUses: 25,
      summary: "Para empezar con el copiloto.",
      isRecommended: false,
      features: [
        { text: "Copiloto", included: true },
        { text: "Auto-Responder", included: false },
        { text: "Auto-Comentar", included: false }
      ],
      ctaText: "Adquirir Básico"
    },
    {
      id: "premium",
      name: "Premium",
      tier: "Hierro",
      blockAsset: "assets/iron_block.png",
      price: "19.99",
      dailyUses: 50,
      summary: "Copiloto y respuestas a hilos.",
      isRecommended: true,
      features: [
        { text: "Copiloto", included: true },
        { text: "Auto-Responder", included: true },
        { text: "Auto-Comentar", included: false }
      ],
      ctaText: "Adquirir Premium"
    },
    {
      id: "vip",
      name: "VIP",
      tier: "Diamante",
      blockAsset: "assets/diamond_block.png",
      price: "24.99",
      dailyUses: 200,
      summary: "Todos los modos y más usos al día.",
      isRecommended: false,
      features: [
        { text: "Copiloto", included: true },
        { text: "Auto-Responder", included: true },
        { text: "Auto-Comentar", included: true }
      ],
      ctaText: "Adquirir VIP"
    }
  ],

  // Válido para todos los planes.
  planCommon: "Todos los planes: licencia de 30 días, 1 dispositivo por licencia, renovación desde la página de compra.",

  // Medios de pago disponibles en la página de compra.
  paymentMethods: [
    { id: "mercadopago", name: "Mercado Pago", note: "tarjeta de débito o crédito", icon: "fa-regular fa-credit-card" }
  ],
  paymentFootnote: "¿Otro medio de pago? Se coordina por chat.",

  capabilities: [
    {
      number: "01",
      title: "Copiloto contextual",
      description: "Lee el fragmento que seleccionas dentro de su contexto y te ayuda a entenderlo y a redactar un comentario. Disponible en todos los planes."
    },
    {
      number: "02",
      title: "Respuestas a hilos con @mención",
      description: "Responde a tus compañeros con citas y @mención nativas de Perusall. Incluido desde el plan Premium."
    },
    {
      number: "03",
      title: "Tu clave, tu dispositivo, tus datos",
      description: "La licencia es personal y se vincula a un dispositivo. Los fragmentos se procesan en memoria y no se usan para entrenar modelos."
    }
  ],

  policies: [
    {
      id: "terms",
      title: "Términos de servicio",
      summary: "Condiciones de uso y de la licencia.",
      sections: [
        {
          heading: "1. Qué es PexRead",
          body: "Es una herramienta de apoyo para leer y comentar material académico. Tú eres responsable de lo que publicas."
        },
        {
          heading: "2. Licencia",
          body: "La licencia es personal e intransferible, dura 30 días y se vincula a 1 dispositivo. Se renueva desde la página de compra con «Ya tengo licencia» y su key; cada renovación suma 30 días."
        },
        {
          heading: "3. Pago y entrega",
          body: "Pagas en la página de compra con Mercado Pago y tu key aparece en pantalla en cuanto el pago se confirma. Si algo falla, escríbenos por cualquiera de los canales de contacto."
        }
      ]
    },
    {
      id: "privacy",
      title: "Privacidad",
      summary: "Qué datos se usan y cómo.",
      sections: [
        {
          heading: "1. Credenciales",
          body: "No te pedimos la contraseña de Perusall ni datos bancarios dentro de la extensión."
        },
        {
          heading: "2. Fragmentos de lectura",
          body: "Los fragmentos que seleccionas se procesan en memoria para generar la respuesta y no se usan para entrenar modelos."
        },
        {
          heading: "3. Esta página",
          body: "No usa cookies publicitarias ni analítica de terceros."
        }
      ]
    },
    {
      id: "ethics",
      title: "Ética académica",
      summary: "Es una herramienta de apoyo.",
      sections: [
        {
          heading: "1. Apoyo, no reemplazo",
          body: "PexRead te ayuda a entender lo que lees y a redactar. El estudiante es responsable de revisar, editar y firmar todo lo que publica."
        },
        {
          heading: "2. Normas de tu curso",
          body: "Revisa las normas de tu curso y de tu universidad sobre el uso de IA. Usar la herramienta es decisión y responsabilidad tuya."
        },
        {
          heading: "3. Independencia",
          body: "PexRead es un desarrollo independiente. No está afiliado ni patrocinado por Perusall ni por ninguna universidad."
        }
      ]
    }
  ],

  faqs: [
    {
      q: "¿Cómo compro y activo mi licencia?",
      a: "Elige un plan y paga en la página de compra con Mercado Pago. Tu key aparece en pantalla en cuanto el pago se confirma. Pégala en el popup de la extensión y pulsa Activar."
    },
    {
      q: "¿Cómo renuevo mi licencia?",
      a: "En la página de compra pulsa «Ya tengo licencia», ingresa tu key y se suman 30 días."
    },
    {
      q: "¿Qué incluye cada plan?",
      a: "Básico: 25 usos al día y Copiloto. Premium: 50 usos al día, Copiloto y Auto-Responder. VIP: 200 usos al día, Copiloto, Auto-Responder y Auto-Comentar."
    },
    {
      q: "¿Puedo usarla en más de un dispositivo?",
      a: "No. Cada licencia se vincula a 1 dispositivo."
    },
    {
      q: "¿Dónde funciona?",
      a: "En Perusall, desde navegadores basados en Chromium (Chrome, Edge, Brave). Si Perusall cambia su interfaz, actualizamos la extensión."
    },
    {
      q: "¿Qué medios de pago hay?",
      a: "Tarjeta de débito o crédito, procesada por Mercado Pago. Si necesitas otro medio, escríbenos por chat y lo coordinamos."
    }
  ]
});
