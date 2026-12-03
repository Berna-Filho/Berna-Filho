// =====================================================================
// Portfólio - Bernardo Valença
// 1. Tema claro/escuro (lembra a escolha do visitante)
// 2. Filtro de projetos (página Projetos)
// 3. Botão "Copiar E-mail" (página Início)
// 4. Ano automático no rodapé
// Cada parte só roda se o elemento existir na página atual.
// =====================================================================

document.addEventListener("DOMContentLoaded", function () {
  iniciarTema();
  iniciarFiltroDeProjetos();
  iniciarCopiarEmail();
  atualizarAnoDoRodape();
});

// ---------- 1. Tema claro/escuro ----------
var CHAVE_TEMA = "portfolio-tema";

function lerTemaSalvo() {
  try {
    return localStorage.getItem(CHAVE_TEMA);
  } catch (erro) {
    return null; // navegação privada ou armazenamento bloqueado
  }
}

function salvarTema(tema) {
  try {
    localStorage.setItem(CHAVE_TEMA, tema);
  } catch (erro) {
    // se não der para salvar, o tema só não fica lembrado
  }
}

function aplicarTema(tema) {
  var botao = document.getElementById("theme-toggle");
  var claro = tema === "claro";
  document.body.classList.toggle("light-theme", claro);
  if (botao) {
    // O botão mostra o tema para o qual vai mudar
    botao.textContent = claro ? "Modo Escuro" : "Modo Claro";
    botao.setAttribute("aria-pressed", String(claro));
  }
}

function iniciarTema() {
  var botao = document.getElementById("theme-toggle");
  aplicarTema(lerTemaSalvo() || "escuro");
  if (!botao) return;

  botao.addEventListener("click", function () {
    var novoTema = document.body.classList.contains("light-theme") ? "escuro" : "claro";
    aplicarTema(novoTema);
    salvarTema(novoTema);
  });
}

// ---------- 2. Filtro de projetos ----------
function iniciarFiltroDeProjetos() {
  var botoes = document.querySelectorAll(".filter-btn");
  var cards = document.querySelectorAll(".project-card");
  if (botoes.length === 0 || cards.length === 0) return;

  botoes.forEach(function (botao) {
    botao.setAttribute("aria-pressed", String(botao.classList.contains("active")));

    botao.addEventListener("click", function () {
      var filtro = botao.dataset.filter;

      botoes.forEach(function (outro) {
        outro.classList.remove("active");
        outro.setAttribute("aria-pressed", "false");
      });
      botao.classList.add("active");
      botao.setAttribute("aria-pressed", "true");

      cards.forEach(function (card) {
        var mostrar = filtro === "todos" || card.dataset.category === filtro;
        card.hidden = !mostrar;
      });
    });
  });
}

// ---------- 3. Copiar e-mail ----------
var EMAIL = "bernardovtfilho@gmail.com";

function iniciarCopiarEmail() {
  var botao = document.getElementById("copy-email-btn");
  var aviso = document.getElementById("copy-feedback");
  if (!botao) return;

  botao.addEventListener("click", function () {
    copiarTexto(EMAIL)
      .then(function () {
        mostrarAviso(aviso, "E-mail copiado!");
      })
      .catch(function () {
        mostrarAviso(aviso, "Não foi possível copiar. Use: " + EMAIL);
      });
  });
}

function copiarTexto(texto) {
  // Forma moderna (precisa de https ou localhost)
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(texto);
  }
  // Forma alternativa, para quando o site é aberto direto do arquivo
  return new Promise(function (resolver, rejeitar) {
    var campo = document.createElement("textarea");
    campo.value = texto;
    campo.setAttribute("readonly", "");
    campo.style.position = "fixed";
    campo.style.opacity = "0";
    document.body.appendChild(campo);
    campo.select();
    var copiou = false;
    try {
      copiou = document.execCommand("copy");
    } catch (erro) {
      copiou = false;
    }
    document.body.removeChild(campo);
    if (copiou) {
      resolver();
    } else {
      rejeitar();
    }
  });
}

function mostrarAviso(elemento, mensagem) {
  if (!elemento) return;
  elemento.textContent = mensagem;
  clearTimeout(elemento.timer);
  elemento.timer = setTimeout(function () {
    elemento.textContent = "";
  }, 3000);
}

// ---------- 4. Ano no rodapé ----------
function atualizarAnoDoRodape() {
  var ano = document.getElementById("ano-atual");
  if (ano) ano.textContent = new Date().getFullYear();
}
