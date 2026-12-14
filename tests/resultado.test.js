const test = require("node:test");
const assert = require("node:assert/strict");
const {
  houveVolta,
  formatarTempo,
  pluralizar,
  montarTextoResultado
} = require("../resultado.js");

test("formata durações em minutos e segundos", () => {
  assert.equal(formatarTempo(0), "00:00");
  assert.equal(formatarTempo(999), "00:00");
  assert.equal(formatarTempo(59999), "00:59");
  assert.equal(formatarTempo(61000), "01:01");
  assert.equal(formatarTempo(3599000), "59:59");
  assert.equal(formatarTempo(3600000), "1:00:00");
});

test("pluraliza corretamente singular e plural", () => {
  assert.equal(pluralizar(0, "volta", "voltas"), "voltas");
  assert.equal(pluralizar(1, "volta", "voltas"), "volta");
  assert.equal(pluralizar(2, "volta", "voltas"), "voltas");
});

test("identifica apenas quedas para uma etapa anterior", () => {
  assert.equal(houveVolta(null, 5), false);
  assert.equal(houveVolta(5, 3), true);
  assert.equal(houveVolta(3, 5), false);
  assert.equal(houveVolta(5, 5), false);
});

test("monta o texto compartilhado exatamente no formato definido", () => {
  assert.equal(
    montarTextoResultado({
      etapas: 16,
      voltas: 3,
      tempoMs: 161000,
      url: "https://jphs682.github.io/desafio/"
    }),
    "Passei no Desafio da Senha 🔐\n16 etapas • 3 voltas • 02:41\nhttps://jphs682.github.io/desafio/"
  );
});

test("usa o singular quando houve apenas uma volta", () => {
  assert.equal(
    montarTextoResultado({
      etapas: 16,
      voltas: 1,
      tempoMs: 61000,
      url: "https://jphs682.github.io/desafio/"
    }),
    "Passei no Desafio da Senha 🔐\n16 etapas • 1 volta • 01:01\nhttps://jphs682.github.io/desafio/"
  );
});
