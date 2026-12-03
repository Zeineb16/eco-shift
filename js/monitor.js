
const RATE = 2 / 3;
const LIMIT = 3 * 1024;

const format = n => n < 1024 ? n + " B" : (n / 1024).toFixed(2) + " KB";

function updateMonitor() {
    const navigation = performance.getEntriesByType("navigation")[0];
    const resources = performance.getEntriesByType("resource");

    const pageWeight = (navigation?.transferSize || 0) +
    resources.reduce((sum, r) => sum + (r.transferSize || 0), 0);

    let data = {};
    try {
        data = JSON.parse(sessionStorage.getItem("ecoShiftData")) || {};
    } catch {}

    const previous = data.previousWeight ?? null;
    const reduction = previous ? (1 - pageWeight / previous) * 100 : null;
    const compliant = previous === null ||
        pageWeight <= previous * RATE || pageWeight <= LIMIT;

    data.totalWeight = (data.totalWeight || 0) + pageWeight;
    data.pagesVisited = (data.pagesVisited || 0) + 1;
    data.previousWeight = pageWeight;

    sessionStorage.setItem("ecoShiftData", JSON.stringify(data));

    document.getElementById("page-weight").textContent = format(pageWeight);
    document.getElementById("session-weight").textContent = format(data.totalWeight);
    document.getElementById("pages-visited").textContent = data.pagesVisited;
    document.getElementById("reduction").textContent =
        reduction === null ? "--" : reduction.toFixed(2) + " %";

    document.getElementById("eroom-status").textContent =
        previous === null ? "Première page : référence du parcours." :
        compliant ? "✓ Conforme à la règle EROOM !" :
        "⚠ Réduction insuffisante : page à optimiser.";
}

window.addEventListener("load", updateMonitor);
