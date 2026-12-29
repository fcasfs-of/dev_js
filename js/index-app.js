function aoMudarIdioma(evento) { aplicarIdioma(evento.target.value); }

function iniciarAplicacao() { injetarFaviconSVG(); injetarCSS(); construirInterface(); document.getElementById("idiomaSelect").addEventListener("change", aoMudarIdioma); aplicarIdioma(idiomaAtual); }

iniciarAplicacao();

