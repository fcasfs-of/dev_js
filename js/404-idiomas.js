const traducoes = { pt: { htmlLang: "pt-BR", pageTitle: "404 — Página Não Encontrada", lblIdioma: "Idioma:", badgeErro: "Erro 404", tituloPrincipal: "Página não encontrada", subtitulo: "O endereço que você tentou acessar não existe, foi movido ou está temporariamente indisponível.", btnVoltar: "Voltar para a Página Inicial" }, en: { htmlLang: "en-US", pageTitle: "404 — Page Not Found", lblIdioma: "Language:", badgeErro: "Error 404", tituloPrincipal: "Page not found", subtitulo: "The address you tried to access does not exist, has been moved, or is temporarily unavailable.", btnVoltar: "Back to Home Page" } };
const CHAVE_STORAGE = "hub_ferramentas_js_idioma";
let idiomaAtual = new URLSearchParams(window.location.search).get("idioma") || localStorage.getItem(CHAVE_STORAGE) || "pt";

function obterTextosAtuais() { return traducoes[idiomaAtual] || traducoes.pt; }

function aplicarIdioma(idioma) { if (!traducoes[idioma]) { idioma = "pt"; } idiomaAtual = idioma; localStorage.setItem(CHAVE_STORAGE, idioma); document.getElementById("idiomaSelect").value = idioma; const url = new URL(window.location); url.searchParams.set("idioma", idioma); window.history.replaceState({}, "", url);  const textos = obterTextosAtuais(); document.documentElement.lang = textos.htmlLang; document.title = textos.pageTitle; document.getElementById("lblIdioma").textContent = textos.lblIdioma; document.getElementById("badgeErro").textContent = textos.badgeErro; document.getElementById("tituloPrincipal").textContent = textos.tituloPrincipal; document.getElementById("subtitulo").textContent = textos.subtitulo; document.getElementById("txtBtnVoltar").textContent = textos.btnVoltar; }

 
