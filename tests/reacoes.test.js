const test = require("node:test");
const assert = require("node:assert/strict");
const { encontrarReacao, normalizar } = require("../reacoes.js");

test("normaliza acentos e maiúsculas", () => {
  assert.equal(normalizar("SÉNHA"), "senha");
});

test("reage a sequências numéricas na ordem definida", () => {
  assert.equal(encontrarReacao("senha12345"), "123456? Até meu avô quebra essa.");
  assert.equal(encontrarReacao("Senha54321"), "123456? Até meu avô quebra essa.");
});

test("reage às palavras senha e password sem diferenciar caixa ou acento", () => {
  assert.equal(encontrarReacao("MINHA SÉNHA"), "Usar a palavra senha como senha? Corajoso.");
  assert.equal(encontrarReacao("PASSWORD2026"), "Usar a palavra senha como senha? Corajoso.");
});

test("reage a sequências comuns do teclado", () => {
  assert.equal(encontrarReacao("QWERTY2026"), "Parabéns, você descobriu o teclado.");
  assert.equal(encontrarReacao("asdf123"), "Parabéns, você descobriu o teclado.");
  assert.equal(encontrarReacao("zxcv987"), "Parabéns, você descobriu o teclado.");
});

test("reage a nomes de contas administrativas", () => {
  assert.equal(encontrarReacao("ADMIN2026"), "Acesso de administrador não está incluso no plano.");
  assert.equal(encontrarReacao("myrootpass"), "Acesso de administrador não está incluso no plano.");
});

test("reage a sequências de letras e números", () => {
  assert.equal(encontrarReacao("ABC123!"), "Quase criptografia militar.");
  assert.equal(encontrarReacao("abcdef!"), "Quase criptografia militar.");
});

test("reage a declarações românticas", () => {
  assert.equal(encontrarReacao("TE AMO 2026"), "Que fofo! Mas amor não conta como requisito.");
  assert.equal(encontrarReacao("iloveyou!"), "Que fofo! Mas amor não conta como requisito.");
});

test("reage a seis ou mais teclas iguais em sequência", () => {
  assert.equal(encontrarReacao("aaaaaa"), "Repetir a mesma tecla não é estratégia.");
  assert.equal(encontrarReacao("aaaaa"), null);
  assert.equal(encontrarReacao("ÁÁÁÁÁÁ"), "Repetir a mesma tecla não é estratégia.");
});

test("reage quando a senha contém a parte local do e-mail", () => {
  assert.equal(encontrarReacao("Joao2026!", "joao@exemplo.com"), "Sua senha contém o seu e-mail. Ousado.");
  assert.equal(encontrarReacao("Jo2026!", "jo@exemplo.com"), null);
  assert.equal(encontrarReacao("Joao2026!", ""), null);
  assert.equal(encontrarReacao("Joao2026!", "joao"), null);
});

test("não reage a senhas sem padrões conhecidos nem a texto vazio", () => {
  assert.equal(encontrarReacao("Lumos!2026🙂"), null);
  assert.equal(encontrarReacao(""), null);
});

test("a primeira reação correspondente tem prioridade", () => {
  assert.equal(encontrarReacao("senha12345"), "123456? Até meu avô quebra essa.");
});
