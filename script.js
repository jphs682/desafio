(() => {
  "use strict";

  const $ = id => document.getElementById(id);
  const form = $("login-form");
  const email = $("email");
  const senha = $("senha");
  const toggle = $("toggle-senha");
  const entrar = $("entrar");
  const botaoReiniciar = $("reiniciar");
  const lista = $("lista-regras");
  const mensagem = $("mensagem");
  const cartao = $("cartao");
  const statusEtapa = $("shuffle-status");
  const anuncioRegra = $("anuncio-regra");
  const painelResultado = $("resultado");
  const tituloResultado = $("resultado-titulo");
  const resEtapas = $("res-etapas");
  const resVoltas = $("res-voltas");
  const resTempo = $("res-tempo");
  const botaoCopiarResultado = $("copiar-resultado");
  const textoResultado = $("texto-resultado");

  let ultimaMensagem = null;
  let ultimoTipoMensagem = null;

  // Em navegadores Chromium/WebKit, o campo de texto permite o teclado completo
  // (incluindo emojis) e a propriedade CSS mantém os caracteres visualmente ocultos.
  const suportaMascaraNativa = typeof CSS !== "undefined" &&
    CSS.supports("-webkit-text-security", "disc");

  function configurarCampoSenhaOculta() {
    if (suportaMascaraNativa) {
      senha.type = "text";
      senha.classList.add("senha-oculta");
    } else {
      senha.type = "password";
      senha.classList.remove("senha-oculta");
    }
  }

  configurarCampoSenhaOculta();

  // O nome acessível do botão já muda ("Mostrar senha" / "Ocultar senha"); manter
  // também aria-pressed anunciaria o estado duas vezes em leitores de tela.
  toggle.removeAttribute("aria-pressed");

  const regras = DesafioRegras.avaliarRegrasSenha("", null);
  const idsRegras = regras.map(regra => regra.id);
  const estado = {
    vitoria: false,
    ultimaRegraAnunciada: null,
    indiceAnterior: null,
    voltas: 0,
    inicioEm: null,
    tempoFinalMs: null
  };

  function validarEmail() {
    return email.value.trim() !== "" && email.validity.valid;
  }

  function avaliar(texto) {
    return DesafioRegras.avaliarRegrasSenha(texto, null);
  }

  function regraAtual(regrasAtuais) {
    // A primeira condição ainda não atendida é sempre a exigência visível.
    return regrasAtuais.find(regra => !regra.ok) || null;
  }

  function mostrarMensagem(texto, tipo = "normal") {
    if (texto === ultimaMensagem && tipo === ultimoTipoMensagem) return;
    ultimaMensagem = texto;
    ultimoTipoMensagem = tipo;
    mensagem.textContent = texto;
    mensagem.style.color = tipo === "erro" ? "var(--danger)"
      : tipo === "sucesso" ? "var(--good)" : "var(--muted)";
  }

  function renderizarRegra(regra, indice) {
    lista.replaceChildren();
    const item = document.createElement("li");
    item.className = "regra-atual";
    const marcador = document.createElement("span");
    marcador.className = "rule-state";
    marcador.setAttribute("aria-hidden", "true");
    marcador.textContent = "•";
    const texto = document.createElement("strong");
    texto.textContent = regra.nome;
    const ajuda = document.createElement("p");
    ajuda.className = "rule-guidance";
    ajuda.textContent = regra.ajuda || "Revise a exigência e tente novamente.";
    item.append(marcador, texto, ajuda);
    lista.append(item);
    statusEtapa.textContent = "Etapa " + (indice + 1);
    if (estado.ultimaRegraAnunciada !== regra.id) {
      anuncioRegra.textContent = regra.nome;
      estado.ultimaRegraAnunciada = regra.id;
    }
  }

  function renderizarConclusao() {
    lista.replaceChildren();
    const item = document.createElement("li");
    item.className = "cumprida";
    item.textContent = "✓ Todos os requisitos da senha foram atendidos.";
    lista.append(item);
    statusEtapa.textContent = "Concluído";
    anuncioRegra.textContent = "Todos os requisitos da senha foram atendidos.";
  }

  function atualizarInterface() {
    if (estado.vitoria) return;

    const avaliacao = avaliar(senha.value);
    const atual = regraAtual(avaliacao);
    const indice = atual ? idsRegras.indexOf(atual.id) : idsRegras.length;
    if (DesafioResultado.houveVolta(estado.indiceAnterior, indice)) estado.voltas += 1;
    estado.indiceAnterior = indice;
    const emailValido = validarEmail();

    if (atual) {
      renderizarRegra(atual, indice);
    } else {
      renderizarConclusao();
    }

    const senhaValida = atual === null;
    entrar.disabled = !(senhaValida && emailValido);

    const reacao = atual !== null ? DesafioReacoes.encontrarReacao(senha.value, email.value) : null;
    if (senha.value.includes(DesafioRegras.CONFIG.emojiProibido)) {
      mostrarMensagem("Esse não, seu sem educação! 😂", "erro");
    } else if (reacao) {
      mostrarMensagem(reacao, "normal");
    } else if (senhaValida && !emailValido) {
      mostrarMensagem("Senha aprovada. Agora informe um endereço de e-mail válido.", "sucesso");
    } else if (senhaValida && emailValido) {
      mostrarMensagem("Tudo certo. Você já pode concluir o cadastro.", "sucesso");
    } else {
      mostrarMensagem("Os requisitos anteriores continuam valendo enquanto você avança.");
    }
  }

  function bloquearControles() {
    senha.disabled = true;
    email.disabled = true;
    toggle.disabled = true;
    entrar.disabled = true;
  }

  function mostrarResultado(tempoMs) {
    resEtapas.textContent = String(idsRegras.length);
    resVoltas.textContent = String(estado.voltas);
    resTempo.textContent = DesafioResultado.formatarTempo(tempoMs);
    painelResultado.hidden = false;
    tituloResultado.focus();
  }

  function marcarSucesso() {
    // Mantém uma confirmação discreta, sem transformar a página em uma tela de jogo.
    cartao.classList.add("vitoria");
  }

  function vencer() {
    if (estado.vitoria) return;
    const avaliacao = avaliar(senha.value);
    if (avaliacao.some(regra => !regra.ok) || !validarEmail()) {
      atualizarInterface();
      return;
    }
    estado.vitoria = true;
    bloquearControles();
    renderizarConclusao();
    mostrarMensagem("Cadastro concluído com sucesso. Todos os requisitos foram atendidos.", "sucesso");
    marcarSucesso();
    estado.tempoFinalMs = estado.inicioEm === null ? 0 : Date.now() - estado.inicioEm;
    mostrarResultado(estado.tempoFinalMs);
  }

  function reiniciar() {
    estado.vitoria = false;
    estado.ultimaRegraAnunciada = null;
    estado.indiceAnterior = null;
    estado.voltas = 0;
    estado.inicioEm = null;
    estado.tempoFinalMs = null;
    painelResultado.hidden = true;
    textoResultado.hidden = true;
    textoResultado.value = "";
    ultimaMensagem = null;
    ultimoTipoMensagem = null;
    email.value = "";
    senha.value = "";
    email.disabled = false;
    senha.disabled = false;
    toggle.disabled = false;
    configurarCampoSenhaOculta();
    toggle.textContent = "Mostrar";
    toggle.setAttribute("aria-label", "Mostrar senha");
    cartao.classList.remove("vitoria");
    mensagem.textContent = "";
    atualizarInterface();
    email.focus();
  }

  botaoReiniciar.addEventListener("click", reiniciar);

  toggle.addEventListener("click", evento => {
    evento.preventDefault();
    const estaOculta = suportaMascaraNativa
      ? senha.classList.contains("senha-oculta")
      : senha.type === "password";
    const mostrar = estaOculta;

    if (suportaMascaraNativa) {
      senha.classList.toggle("senha-oculta", !mostrar);
    } else {
      senha.type = mostrar ? "text" : "password";
    }
    toggle.textContent = mostrar ? "Ocultar" : "Mostrar";
    toggle.setAttribute("aria-label", mostrar ? "Ocultar senha" : "Mostrar senha");
    senha.focus();
    const tamanho = senha.value.length;
    try { senha.setSelectionRange(tamanho, tamanho); } catch (_) { /* Campo pode não suportar seleção. */ }
  });

  senha.addEventListener("input", () => {
    if (estado.inicioEm === null && senha.value !== "") estado.inicioEm = Date.now();
    atualizarInterface();
  });
  email.addEventListener("input", atualizarInterface);

  botaoCopiarResultado.addEventListener("click", async () => {
    const texto = DesafioResultado.montarTextoResultado({
      etapas: idsRegras.length,
      voltas: estado.voltas,
      tempoMs: estado.tempoFinalMs === null ? 0 : estado.tempoFinalMs,
      url: location.origin + location.pathname
    });
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
        throw new Error("Área de transferência indisponível.");
      }
      await navigator.clipboard.writeText(texto);
      mostrarMensagem("Resultado copiado. Agora é só colar onde quiser.", "sucesso");
    } catch (_) {
      textoResultado.value = texto;
      textoResultado.hidden = false;
      textoResultado.focus();
      textoResultado.select();
      mostrarMensagem("Não consegui copiar automaticamente. O texto está selecionado: copie manualmente.", "normal");
    }
  });

  form.addEventListener("submit", evento => {
    evento.preventDefault();
    if (estado.vitoria) return;
    if (!validarEmail()) {
      email.reportValidity();
      return;
    }
    vencer();
  });

  atualizarInterface();
})();
