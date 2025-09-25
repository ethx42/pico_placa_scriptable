// Scriptable: Pico y Placa Geolocalizado
// Optimizado para Home Screen y Lock Screen
// Fuente: https://www.pyphoy.com/

// --- Función para extraer datos de pico y placa ---
function extraerDatosPicoPlaca(html, ciudad) {
  try {
    // Buscar div amarillo
    let regexHtmlYellow = />(\d{1,2}-\d{1,2})<.*?bg-yellow-400/g;
    let matchHtmlYellow = html.match(regexHtmlYellow);
    if (matchHtmlYellow) {
      let numeroMatch = matchHtmlYellow[0].match(/>(\d{1,2}-\d{1,2})</);
      if (numeroMatch) return numeroMatch[1];
    }

    // Buscar en scripts
    let regexScript = /"children":"(\d{1,2}-\d{1,2})"/g;
    let matchScript = html.match(regexScript);
    if (matchScript) {
      let primerNumero = matchScript[0].match(/"children":"(\d{1,2}-\d{1,2})"/);
      if (primerNumero) return primerNumero[1];
    }

    // Texto plano
    let regexTextoPlano = /\b(\d{1,2}-\d{1,2})\b/g;
    let matchTexto = html.match(regexTextoPlano);
    if (matchTexto) return matchTexto[0];

    return "No disponible";
  } catch (err) {
    return "Error de conexión";
  }
}

// --- Ciudades soportadas por pyphoy ---
const ciudadesSoportadas = [
  "armenia","barbosa","barranquilla","bello","bogota","bucaramanga","buenaventura",
  "caldas","cali","cartagena","copacabana","cucuta","dosquebradas","envigado",
  "fusagasuga","girardota","girardot","ibague","ipiales","itagui","la-estrella",
  "malambo","manizales","medellin","monteria","ocana","pamplona","pasto",
  "pereira","popayan","quibdo","sabaneta","santa-marta","sincelejo","soacha",
  "soledad","tunja","turbaco","villavicencio"
];

// --- Obtener ciudad ---
// 1. Si hay parámetro, usarlo
// 2. Si no, usar GPS
// 3. Fallback a Pasto
let slug, ciudadNombre;

if (args.widgetParameter) {
  slug = args.widgetParameter.toLowerCase();
  ciudadNombre = slug.charAt(0).toUpperCase() + slug.slice(1);
  console.log("📌 Ciudad forzada por parámetro: " + ciudadNombre);
} else {
  try {
    let location = await Location.current();
    let placemark = await Location.reverseGeocode(location.latitude, location.longitude);
    ciudadNombre = placemark[0].locality || "Pasto";
    slug = ciudadNombre.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  } catch (e) {
    console.log("⚠️ Error GPS, usando Pasto");
    slug = "pasto";
    ciudadNombre = "Pasto";
  }
}

if (!ciudadesSoportadas.includes(slug)) {
  console.log("⚠️ Ciudad no soportada, fallback a Pasto");
  slug = "pasto";
  ciudadNombre = "Pasto";
}

// --- Consultar endpoint ---
let url = `https://www.pyphoy.com/${slug}`;
console.log("🌐 Consultando: " + url);

let picoPlaca = "Cargando...";
try {
  let req = new Request(url);
  req.timeoutInterval = 10;
  let html = await req.loadString();
  picoPlaca = extraerDatosPicoPlaca(html, slug);
} catch (err) {
  console.log("❌ Error de red: " + err.message);
  picoPlaca = "Error de conexión";
}

// --- Crear widget ---
let w = new ListWidget();
w.backgroundColor = Color.white();

// 1ra línea: Título
let title = w.addText("Pico y Placa");
title.font = Font.boldSystemFont(14);
title.textColor = Color.black();
title.centerAlignText();
w.addSpacer(4);

// 2da línea: Fecha completa
let now = new Date();
let diasSemana = ["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
let meses = ["Enero","Febrero","Marzo","Abril","Mayo","Junio",
             "Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
let fechaCompleta = `${diasSemana[now.getDay()]}, ${now.getDate()} de ${meses[now.getMonth()]} de ${now.getFullYear()}`;
let dateText = w.addText(fechaCompleta);
dateText.font = Font.systemFont(12);
dateText.textColor = new Color("#6b7280");
dateText.centerAlignText();
w.addSpacer(4);

// 3ra línea: Ciudad
let cityText = w.addText(ciudadNombre);
cityText.font = Font.boldSystemFont(16);
cityText.textColor = new Color("#1f2937");
cityText.centerAlignText();
w.addSpacer(8);

// 4ta línea: Número
let number = w.addText(picoPlaca);
if (picoPlaca === "Sin restricción") {
  number.font = Font.boldSystemFont(18);
  number.textColor = new Color("#16a34a"); // verde
} else if (picoPlaca.includes("Error") || picoPlaca === "No disponible" || picoPlaca === "Cargando...") {
  number.font = Font.boldSystemFont(16);
  number.textColor = new Color("#dc2626"); // rojo error
} else {
  number.font = Font.boldSystemFont(28);
  number.textColor = new Color("#b91c1c"); // rojo restricción
}
number.centerAlignText();
w.addSpacer(8);

// 5ta línea: Fuente
let footer = w.addText("pyphoy.com");
footer.font = Font.systemFont(10);
footer.textColor = Color.gray();
footer.centerAlignText();

// --- Refresh diario a las 6AM ---
let nextRefresh = new Date();
if (now.getHours() >= 6) nextRefresh.setDate(now.getDate() + 1);
nextRefresh.setHours(6,0,0,0);
w.refreshAfterDate = nextRefresh;

// Mostrar widget
if (config.runsInWidget) {
  Script.setWidget(w);
} else {
  w.presentSmall();
}
Script.complete();
