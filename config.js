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
  onelink_tag: "mardierees951-20",

  // Productos del vídeo "5 freidoras de aire de cristal sin teflón (2026)"
  products: {
    "1": { name: "Ninja Crispi 4 en 1 (cristal, 6 tazas + 4 cuartos)", query: "Ninja Crispi freidora de aire cristal", asins: { US: "B0DJFBDFZK" } },
    "2": { name: "Chefman Crisp n' Go 4 cuartos (4 en 1 + deshidratar)", query: "Chefman Crisp n Go freidora cristal", asins: { US: "B0HHLDVYYH" } },
    "3": { name: "Cuisinart 4 cuartos (ventana + pausa al abrir)", query: "Cuisinart freidora de aire cristal 4 cuartos", asins: { US: "B0GVPBSXXF" } },
    "4": { name: "Kismile AeroLucen 5 cuartos (1550 W, 8 funciones)", query: "Kismile AeroLucen freidora cristal 5 cuartos", asins: { US: "B0HHQMVXFQ" } },
    "5": { name: "Willow Eco Series 6 en 1 (5 cuartos)", query: "Willow Eco Series freidora de aire cristal", asins: { US: "B0G4NGLJ9J" } }
  }
};
