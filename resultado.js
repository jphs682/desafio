/* Funções puras para formatar e compartilhar o resultado da partida. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  } else {
    root.DesafioResultado = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function houveVolta(indiceAnterior, indiceNovo) {
    return indiceAnterior !== null && indiceNovo < indiceAnterior;
  }

  function formatarTempo(ms) {
    const segundosTotais = Math.max(0, Math.floor(Number(ms) / 1000) || 0);
    const horas = Math.floor(segundosTotais / 3600);
    const minutos = Math.floor((segundosTotais % 3600) / 60);
    const segundos = segundosTotais % 60;
    const doisDigitos = numero => String(numero).padStart(2, "0");

    if (horas > 0) {
      return horas + ":" + doisDigitos(minutos) + ":" + doisDigitos(segundos);
    }
    return doisDigitos(minutos) + ":" + doisDigitos(segundos);
  }

  function pluralizar(numero, singular, plural) {
    return numero === 1 ? singular : plural;
  }

  function montarTextoResultado({ etapas, voltas, tempoMs, url }) {
    const textoVoltas = voltas + " " + pluralizar(voltas, "volta", "voltas");
    return [
      "Passei no Desafio da Senha 🔐",
      etapas + " etapas • " + textoVoltas + " • " + formatarTempo(tempoMs),
      url
    ].join("\n");
  }

  return Object.freeze({ houveVolta, formatarTempo, pluralizar, montarTextoResultado });
});
