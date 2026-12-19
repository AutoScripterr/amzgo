window.AMZGO = {
  // Campaña por defecto: se añade como ascsubtag si no viene ?s= en la URL
  subtag_default: "yt",

  // Rellena aquí tus tags de cada programa de Afiliados de Amazon.
  // Si un mercado no tiene tag, ese mercado NO se usa: se cae al mercado por defecto (ES).
  markets: {
    ES: { domain: "amazon.es",  tag: "" },   // p.ej. "tunombre-21"
    DE: { domain: "amazon.de",  tag: "" },
    FR: { domain: "amazon.fr",  tag: "" },
    IT: { domain: "amazon.it",  tag: "" },
    UK: { domain: "amazon.co.uk", tag: "" },
    NL: { domain: "amazon.nl",  tag: "" },
    SE: { domain: "amazon.se",  tag: "" },
    PL: { domain: "amazon.pl",  tag: "" },
    BE: { domain: "amazon.com.be", tag: "" },
    US: { domain: "amazon.com", tag: "" },
    MX: { domain: "amazon.com.mx", tag: "" },
    CA: { domain: "amazon.ca",  tag: "" }
  },
  default_market: "ES",

  // Opcional — OneLink: si tienes cuenta de Amazon.com (US) y activas OneLink,
  // pega aquí tu tag US (ej. "tunombre-20"). Los mercados SIN tag local usarán
  // amazon.com con ese tag y Amazon redirige al país (US, CA, UK, ES, DE, FR, IT
  // con un solo store ID; JP/SG/NL/SA/PL/SE/AU se enlazan aparte en tu cuenta).
  onelink_tag: "",

  // Productos del vídeo "Mejor depiladora IPL 2026: top 5"
  products: {
    "1": { name: "Philips Lumea Serie 9900", query: "Philips Lumea Serie 9900 depiladora IPL", asins: { ES: "B0D45QGV1H" } },
    "2": { name: "Braun Silk·expert Pro 5 PL5157", query: "Braun Silk expert Pro 5 PL5157", asins: { ES: "B09QQS92GP" } },
    "3": { name: "Haarlosy IPL con refrigeración", query: "Haarlosy depiladora IPL refrigeración", asins: { ES: "B0HTVVLCVP" } },
    "4": { name: "21J Depiladora Láser con refrigeración", query: "21J depiladora láser IPL refrigeración", asins: { ES: "B0FQMX91ND" } },
    "5": { name: "Cecotec Bamba SkinCare IPL Quartz", query: "Cecotec Bamba SkinCare IPL Quartz", asins: { ES: "B08TX4KLCD" } }
  }
};
