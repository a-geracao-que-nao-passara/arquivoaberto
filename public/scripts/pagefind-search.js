const form = document.querySelector("#site-search-form");
const input = document.querySelector("#site-search-query");
const typeSelect = document.querySelector("#search-type");
const areaSelect = document.querySelector("#search-area");
const status = document.querySelector("#search-status");
const count = document.querySelector("#search-count");
const resultsList = document.querySelector("#search-results");
const searchPage = document.querySelector(".search-page");
const baseUrl = searchPage?.dataset.searchBase || "/";

// A página é estática: o termo da URL precisa ser lido no navegador.
const initialQuery = new URLSearchParams(window.location.search).get("q");
if (input && initialQuery !== null) input.value = initialQuery;
let pagefind;

function setStatus(message) {
  if (status) status.textContent = message;
}

function renderResults(results) {
  if (!resultsList) return;
  resultsList.replaceChildren();

  for (const result of results) {
    const item = document.createElement("li");
    item.className = "search-result";

    const link = document.createElement("a");
    link.href = result.url;
    link.className = "search-result-title";
    link.textContent = result.meta?.title || result.url;

    const excerpt = document.createElement("p");
    excerpt.className = "search-result-excerpt";
    excerpt.innerHTML = result.excerpt || "";

    item.append(link, excerpt);
    resultsList.append(item);
  }
}

async function runSearch() {
  if (!pagefind || !input || !typeSelect || !areaSelect) return;

  const query = input.value.trim();
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  history.replaceState(
    null,
    "",
    params.size ? `${location.pathname}?${params}` : location.pathname,
  );

  if (!query) {
    renderResults([]);
    if (count) count.textContent = "";
    setStatus("Digite um termo para pesquisar no acervo.");
    return;
  }

  setStatus("Pesquisando…");
  const filters = {};
  if (typeSelect.value) filters.Tipo = typeSelect.value;
  if (areaSelect.value) filters["Área temática"] = areaSelect.value;

  const response = await pagefind.search(
    query,
    Object.keys(filters).length ? { filters } : {},
  );
  const loaded = await Promise.all(response.results.map((result) => result.data()));
  renderResults(loaded);
  if (count) count.textContent = `${response.results.length} resultado(s)`;
  setStatus(
    response.results.length
      ? ""
      : "Nenhum resultado encontrado. Experimente outros termos.",
  );
}

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  void runSearch();
});
typeSelect?.addEventListener("change", () => void runSearch());
areaSelect?.addEventListener("change", () => void runSearch());

try {
  const pagefindUrl = new URL(`${baseUrl}pagefind/pagefind.js`, window.location.origin).href;
  pagefind = await import(/* @vite-ignore */ pagefindUrl);
  await pagefind.options({ baseUrl });
  await pagefind.init();

  const filters = await pagefind.filters();
  const populate = (select, key, label) => {
    if (!select) return;
    select.replaceChildren(new Option(label, ""));
    for (const value of Object.keys(filters[key] || {}).sort((a, b) =>
      a.localeCompare(b, "pt-BR"),
    )) {
      select.add(new Option(value, value));
    }
    select.disabled = select.options.length <= 1;
  };

  populate(typeSelect, "Tipo", "Todos os tipos");
  populate(areaSelect, "Área temática", "Todas as áreas");
  if (input?.value.trim()) await runSearch();
  else setStatus("Digite um termo para pesquisar no acervo.");
} catch (error) {
  console.error("Falha ao inicializar a busca do Pagefind:", error);
  setStatus("Não foi possível carregar o índice de busca. Consulte o console para obter detalhes.");
}
