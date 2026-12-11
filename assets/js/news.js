document.addEventListener("DOMContentLoaded", () => {
  const TWO_HOURS_MS = 2 * 60 * 60 * 1000;
  const fallbackNews = [
    {
      id: 1,
      cat: "avances",
      catLabel: "Avances Tecnológicos",
      title: "Agentes de IA y plataformas educativas con RAG ganan terreno en formación técnica",
      summary: "Las soluciones de software incorporan asistentes asistidos por recuperación de contexto para agilizar soporte, gestión y aprendizaje.",
      source: "TechPulse Radar",
      date: "Dic 2026"
    },
    {
      id: 3,
      cat: "cripto",
      catLabel: "Criptomonedas",
      title: "Bitcoin en la mira del mercado: volatilidad reciente, ETFs y custodia reforzada",
      summary: "El mercado cripto sigue marcado por movimientos de liquidez, flujos institucionales y traslado de fondos hacia billeteras frías.",
      source: "Mercado Cripto",
      date: "11 Dic 2026"
    },
    {
      id: 5,
      cat: "juegos",
      catLabel: "Juegos",
      title: "Novedades y anuncios de The Game Awards 2026: secuelas, remasters y fechas rumbo a 2027",
      summary: "La industria gamer suma nuevos tráileres, actualizaciones de temporada y anticipos para consolas y PC.",
      source: "Gaming Desk",
      date: "11 Dic 2026"
    }
  ];

  let newsItems = [...fallbackNews];
  let activeFilter = "todas";

  const newsGrid = document.getElementById("newsGrid");
  const newsSearch = document.getElementById("newsSearch");
  const lastSyncLabel = document.getElementById("lastSyncLabel");
  const nextSyncLabel = document.getElementById("nextSyncLabel");
  const forceSyncBtn = document.getElementById("forceSyncBtn");

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatTime(dateObj) {
    return dateObj.toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit" });
  }

  function renderNews() {
    if (!newsGrid) return;
    const q = newsSearch ? newsSearch.value.toLowerCase().trim() : "";

    const filtered = newsItems.filter((item) => {
      const matchCat = activeFilter === "todas" || item.cat === activeFilter;
      const matchText =
        !q ||
        String(item.title || "").toLowerCase().includes(q) ||
        String(item.summary || "").toLowerCase().includes(q) ||
        String(item.catLabel || "").toLowerCase().includes(q);
      return matchCat && matchText;
    });

    if (!filtered.length) {
      newsGrid.innerHTML = `<p class="news-empty">No hay noticias que coincidan con tu búsqueda.</p>`;
      return;
    }

    newsGrid.innerHTML = filtered
      .map(
        (item) => `
        <article class="news-card">
          <div>
            <div class="news-meta">
              <span class="news-cat">${escapeHtml(item.catLabel)}</span>
              <span>${escapeHtml(item.date)}</span>
            </div>
            <h3>${escapeHtml(item.title)}</h3>
          </div>
          <p>${escapeHtml(item.summary)}</p>
          <div class="news-footer">
            <span>Fuente: ${escapeHtml(item.source)}</span>
            <span>Auto 2h</span>
          </div>
        </article>
      `
      )
      .join("");
  }

  async function syncNewsFeed() {
    try {
      const response = await fetch("assets/data/news.json", { cache: "no-store" });
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          newsItems = data;
        }
      }
    } catch {
      newsItems = [...fallbackNews];
    }

    const now = new Date();
    if (lastSyncLabel) {
      lastSyncLabel.textContent = `Última actualización: ${formatTime(now)} hs`;
    }
    if (nextSyncLabel) {
      nextSyncLabel.textContent = "• Próxima actualización automática: cada 2h";
    }
    renderNews();
  }

  document.querySelectorAll("#newsFilters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#newsFilters .filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter || "todas";
      renderNews();
    });
  });

  if (newsSearch) {
    newsSearch.addEventListener("input", renderNews);
  }

  if (forceSyncBtn) {
    forceSyncBtn.addEventListener("click", syncNewsFeed);
  }

  setInterval(syncNewsFeed, TWO_HOURS_MS);
  syncNewsFeed();
});
