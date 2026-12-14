const test = require("node:test");
const assert = require("node:assert/strict");
const {
  separarGraphemes,
  romano,
  somarDigitos,
  avaliarRegrasSenha
} = require("../regras.js");

const DATA = new Date(2026, 0, 9);

function regra(id, texto, data = DATA) {
  return avaliarRegrasSenha(texto, null, data).find(item => item.id === id);
}

test("separa emojis compostos e bandeiras como caracteres visuais", () => {
  assert.equal(separarGraphemes("A☝️🇳🇱").length, 3);
});

test("converte números para algarismos romanos", () => {
  assert.equal(romano(1), "I");
  assert.equal(romano(9), "IX");
  assert.equal(romano(14), "XIV");
  assert.equal(romano(29), "XXIX");
});

test("soma todos os algarismos de uma senha", () => {
  assert.equal(somarDigitos("a12b30"), 6);
  assert.equal(somarDigitos("sem números"), 0);
});

test("valida requisitos básicos de tamanho e classes de caracteres", () => {
  assert.equal(regra("minimo", "Abcdef1!").ok, true);
  assert.equal(regra("minimo", "Abc1!").ok, false);
  assert.equal(regra("minuscula", "SENHA").ok, false);
  assert.equal(regra("minuscula", "Senha").ok, true);
  assert.equal(regra("maiuscula", "senha").ok, false);
  assert.equal(regra("maiuscula", "Senha").ok, true);
  assert.equal(regra("numero", "abc7").ok, true);
  assert.equal(regra("numero", "abcdef").ok, false);
  assert.equal(regra("simbolo", "Senha!").ok, true);
  assert.equal(regra("simbolo", "Senha7").ok, false);
});

test("exige emoji e rejeita o emoji proibido no motor", () => {
  assert.equal(regra("emoji", "Senha😀").ok, true);
  assert.equal(regra("emoji", "Senha").ok, false);
  assert.equal(regra("proibido", "Senha😀").ok, true);
  assert.equal(regra("proibido", "Senha🖕").ok, false);
});

test("valida o dia atual em algarismos romanos", () => {
  assert.equal(regra("romano", "SenhaIX").ok, true);
  assert.equal(regra("romano", "SenhaX").ok, false);
});

test("valida PI, emoji apontando e ano", () => {
  assert.equal(regra("pi", "Senha3.14").ok, true);
  assert.equal(regra("apontar", "Senha☝️").ok, true);
  assert.equal(regra("apontar", "Senha😀").ok, false);
  assert.equal(regra("ano", "Senha2002").ok, true);
});

test("exige as cinco vogais maiúsculas", () => {
  assert.equal(regra("vogais", "AEIOU").ok, true);
  assert.equal(regra("vogais", "AEIO").ok, false);
});

test("a regra internacional muda conforme a bandeira e sua posição", () => {
  assert.equal(regra("rotaInternacional", "abcd🇳🇱 +31").ok, true);
  assert.equal(regra("rotaInternacional", "abc🇳🇱d +31").ok, false);
  assert.equal(regra("rotaInternacional", "Senha +55").ok, true);
  assert.equal(regra("rotaInternacional", "Senha +31").ok, false);
  assert.equal(regra("rotaInternacional", "abcd🇳🇱 +55").ok, false);
});

test("aceita feitiços de Harry Potter sem diferenciar maiúsculas", () => {
  assert.equal(regra("feitico", "Minha senha tem lumos").ok, true);
  assert.equal(regra("feitico", "Minha senha tem magia").ok, false);
});

test("a soma dos algarismos precisa ser positiva e divisível por três", () => {
  assert.equal(regra("somaDigitos", "Senha123").ok, true);
  assert.equal(regra("somaDigitos", "Senha124").ok, false);
  assert.equal(regra("somaDigitos", "Senha").ok, false);
});

test("limita a senha a menos de quarenta caracteres visuais", () => {
  assert.equal(regra("maximo", "a".repeat(39)).ok, true);
  assert.equal(regra("maximo", "a".repeat(40)).ok, false);
});

test("retorna as dezesseis regras únicas na ordem progressiva", () => {
  const regras = avaliarRegrasSenha("", null, DATA);
  assert.equal(regras.length, 16);
  assert.equal(new Set(regras.map(item => item.id)).size, 16);
  assert.equal(regras[0].id, "minimo");
  assert.equal(regras.at(-1).id, "maximo");
});

test("fallback agrupa bandeiras sem Intl.Segmenter", () => {
  const segmenter = Intl.Segmenter;
  try {
    Intl.Segmenter = undefined;
    assert.equal(separarGraphemes("abcd🇳🇱").length, 5);
    assert.equal(separarGraphemes("A☝️").length, 2);
  } finally {
    Intl.Segmenter = segmenter;
  }
});


test("todas as regras apresentam uma orientação específica", () => {
  const regras = avaliarRegrasSenha("", null, DATA);
  assert.equal(regras.length, 16);
  for (const item of regras) {
    assert.equal(typeof item.ajuda, "string", "A regra " + item.id + " precisa de uma dica textual");
    assert.ok(item.ajuda.length > 10, "A dica da regra " + item.id + " deve ser útil");
  }
});

test("as orientações dinâmicas acompanham a data e a soma dos algarismos", () => {
  const regras = avaliarRegrasSenha("Senha124", null, DATA);
  assert.match(regras.find(item => item.id === "romano").ajuda, /IX/);
  assert.match(regras.find(item => item.id === "somaDigitos").ajuda, /7/);
});
