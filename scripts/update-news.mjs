import fs from "node:fs";
import path from "node:path";

const targetPath = path.resolve("assets/data/news.json");

const now = new Date();
const formattedDate = now.toLocaleDateString("es-AR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "America/Argentina/Buenos_Aires"
});
const formattedTime = now.toLocaleTimeString("es-AR", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "America/Argentina/Buenos_Aires"
});

const items = [
  {
    id: 1,
    cat: "avances",
    catLabel: "Avances Tecnológicos",
    title: "Agentes de IA y plataformas educativas con RAG ganan terreno en formación técnica",
    summary: "Las soluciones de software incorporan asistentes asistidos por recuperación de contexto para agilizar soporte, gestión y aprendizaje.",
    source: "TechPulse Radar",
    date: `${formattedDate} · ${formattedTime}`
  },
  {
    id: 2,
    cat: "avances",
    catLabel: "Avances Tecnológicos",
    title: "Sistemas autónomos, baterías de nueva generación y conectividad directa impulsan la logística",
    summary: "La automatización operativa y la eficiencia energética continúan redefiniendo infraestructura y procesos digitales.",
    source: "Informe IT",
    date: `${formattedDate} · ${formattedTime}`
  },
  {
    id: 3,
    cat: "cripto",
    catLabel: "Criptomonedas",
    title: "Bitcoin en la mira del mercado: volatilidad reciente, ETFs y custodia reforzada",
    summary: "El mercado cripto sigue marcado por movimientos de liquidez, flujos institucionales y traslado de fondos hacia billeteras frías.",
    source: "Mercado Cripto",
    date: `${formattedDate} · ${formattedTime}`
  },
  {
    id: 4,
    cat: "cripto",
    catLabel: "Criptomonedas",
    title: "Tokenización de valores y activos digitales: avances regulatorios y financieros",
    summary: "Crece el debate y el desarrollo normativo en torno a instrumentos digitales, fondos y representación tokenizada.",
    source: "Finanzas Digitales",
    date: `${formattedDate} · ${formattedTime}`
  },
  {
    id: 5,
    cat: "juegos",
    catLabel: "Juegos",
    title: "Novedades y anuncios de The Game Awards 2026: secuelas, remasters y fechas rumbo a 2027",
    summary: "La industria gamer suma nuevos tráileres, actualizaciones de temporada y anticipos para consolas y PC.",
    source: "Gaming Desk",
    date: `${formattedDate} · ${formattedTime}`
  },
  {
    id: 6,
    cat: "juegos",
    catLabel: "Juegos",
    title: "Lanzamientos y expansiones de diciembre: acción, RPG y multijugador",
    summary: "Los catálogos digitales reciben nuevas ediciones, parches de contenido y propuestas cooperativas para cerrar el año.",
    source: "Radar Gamer",
    date: `${formattedDate} · ${formattedTime}`
  }
];

fs.mkdirSync(path.dirname(targetPath), { recursive: true });
fs.writeFileSync(targetPath, `${JSON.stringify(items, null, 2)}\n`, "utf8");
console.log("Actualizado:", targetPath);
