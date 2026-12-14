/* Motor de regras do cadastro demonstrativo.
 * Compartilhado pelo navegador e pelos testes automatizados do Node.js.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  } else {
    root.DesafioRegras = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const CONFIG = Object.freeze({
    pi: "3.14",
    emojiObrigatorio: "☝️",
    emojiProibido: "🖕",
    bandeira: "🇳🇱",
    codigoBrasil: "+55",
    codigoPaisesBaixos: "+31",
    ano: "2002",
    feiticos: [
      "Expelliarmus", "Lumos", "Nox", "Alohomora", "Expecto Patronum",
      "Wingardium Leviosa", "Accio", "Aparecium", "Riddikulus"
    ]
  });

  function separarGraphemesFallback(texto) {
    const pontos = Array.from(texto);
    const resultado = [];
    const marca = /\p{Mark}/u;
    const modificador = /[\u{1F3FB}-\u{1F3FF}]/u;
    const regional = /[\u{1F1E6}-\u{1F1FF}]/u;
    for (let i = 0; i < pontos.length; i++) {
      let atual = pontos[i];
      if (regional.test(atual) && i + 1 < pontos.length && regional.test(pontos[i + 1])) {
        atual += pontos[++i];
      }
      while (i + 1 < pontos.length &&
        (marca.test(pontos[i + 1]) || /[\uFE0E\uFE0F]/u.test(pontos[i + 1]) ||
         modificador.test(pontos[i + 1]))) atual += pontos[++i];
      while (i + 1 < pontos.length && pontos[i + 1] === "\u200D") {
        atual += pontos[++i];
        if (i + 1 < pontos.length) atual += pontos[++i];
        while (i + 1 < pontos.length &&
          (marca.test(pontos[i + 1]) || /[\uFE0E\uFE0F]/u.test(pontos[i + 1]) ||
           modificador.test(pontos[i + 1]))) atual += pontos[++i];
      }
      resultado.push(atual);
    }
    return resultado;
  }

  function separarGraphemes(texto) {
    if (typeof Intl !== "undefined" && typeof Intl.Segmenter === "function") {
      return [...new Intl.Segmenter("pt-BR", { granularity: "grapheme" }).segment(texto)]
        .map(item => item.segment);
    }
    return separarGraphemesFallback(texto);
  }

  function romano(numero) {
    const pares = [
      [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"],
      [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"],
      [5, "V"], [4, "IV"], [1, "I"]
    ];
    let resultado = "";
    for (const [valor, simbolo] of pares) {
      while (numero >= valor) {
        resultado += simbolo;
        numero -= valor;
      }
    }
    return resultado;
  }

  function somarDigitos(texto) {
    return (texto.match(/\d/g) || []).reduce((soma, digito) => soma + Number(digito), 0);
  }

  function avaliarRegrasSenha(texto, _opcoes = null, data = new Date()) {
    const chars = separarGraphemes(texto);
    const quantidade = chars.length;
    const diaRomano = romano(data.getDate());
    const lower = texto.toLocaleLowerCase("pt-BR");
    const usaBandeiraHolandesa = texto.includes(CONFIG.bandeira);
    const rotaInternacionalOk = usaBandeiraHolandesa
      ? chars[4] === CONFIG.bandeira && texto.includes(CONFIG.codigoPaisesBaixos)
      : texto.includes(CONFIG.codigoBrasil);
    const soma = somarDigitos(texto);

    return [
      { id: "minimo", nome: "Sua senha precisa ter pelo menos 8 caracteres visuais.", ajuda: "Conte os caracteres visuais; emojis compostos contam como um caractere.", ok: quantidade >= 8 },
      { id: "minuscula", nome: "Inclua pelo menos uma letra minúscula (a–z).", ajuda: "Use ao menos uma letra minúscula entre a e z.", ok: /[a-z]/.test(texto) },
      { id: "maiuscula", nome: "Inclua pelo menos uma letra maiúscula (A–Z).", ajuda: "Use ao menos uma letra maiúscula entre A e Z.", ok: /[A-Z]/.test(texto) },
      { id: "numero", nome: "Inclua pelo menos um algarismo de 0 a 9.", ajuda: "Adicione pelo menos um algarismo de 0 a 9.", ok: /\d/.test(texto) },
      { id: "simbolo", nome: "Inclua um símbolo, como !, @, #, $, %, &, * ou ?.", ajuda: "Escolha um dos símbolos aceitos: ! @ # $ % & * ? . _ ou -.", ok: /[!@#$%&*?._-]/.test(texto) },
      { id: "emoji", nome: "Inclua pelo menos um emoji na senha.", ajuda: "Inclua um emoji. Prefira um que não seja o proibido mais adiante.", ok: /\p{Extended_Pictographic}/u.test(texto) },
      { id: "proibido", nome: "Não utilize o emoji 🖕 em nenhuma parte da senha.", ajuda: "Retire esse emoji de qualquer parte da senha.", ok: !texto.includes(CONFIG.emojiProibido) },
      { id: "romano", nome: "Inclua o dia de hoje em algarismos romanos: " + diaRomano + ".", ajuda: "A data muda diariamente. Hoje, a sequência exigida é " + diaRomano + ".", ok: texto.includes(diaRomano) },
      { id: "pi", nome: "Inclua os primeiros dígitos de PI, exatamente assim: " + CONFIG.pi + ".", ajuda: "Copie a sequência exatamente, incluindo o ponto decimal.", ok: texto.includes(CONFIG.pi) },
      { id: "apontar", nome: "Inclua também o emoji que aponta para cima: " + CONFIG.emojiObrigatorio + ".", ajuda: "Use o emoji ☝️ completo; ele pode ser copiado desta dica.", ok: texto.includes(CONFIG.emojiObrigatorio) },
      { id: "ano", nome: "Inclua 2002, ano do pentacampeonato mundial do Brasil.", ajuda: "Digite os quatro algarismos juntos, sem espaços.", ok: texto.includes(CONFIG.ano) },
      { id: "vogais", nome: "Todas as vogais maiúsculas precisam aparecer: A, E, I, O e U.", ajuda: "As cinco letras precisam estar em maiúsculas. A ordem não importa.", ok: ["A", "E", "I", "O", "U"].every(vogal => texto.includes(vogal)) },
      {
        id: "rotaInternacional",
        nome: "Escolha uma rota: com 🇳🇱 na quinta posição visual, inclua +31; sem essa bandeira, inclua +55.",
        ajuda: "A posição é contada por caracteres visuais, não por bytes. Sem a bandeira, use +55.", ok: rotaInternacionalOk
      },
      { id: "feitico", nome: "Inclua o nome de um feitiço de Harry Potter, escrito corretamente.", ajuda: "Confira a grafia do feitiço. Letras maiúsculas e minúsculas são aceitas.", ok: CONFIG.feiticos.some(feitico => lower.includes(feitico.toLocaleLowerCase("pt-BR"))) },
      {
        id: "somaDigitos",
        nome: "Some todos os algarismos da senha. O resultado precisa ser múltiplo de 3 (soma atual: " + soma + ").",
        ajuda: "Some apenas os algarismos presentes na senha. O total precisa ser divisível por 3. Soma atual: " + soma + ".", ok: soma > 0 && soma % 3 === 0
      },
      { id: "maximo", nome: "Sua senha precisa ter menos de 40 caracteres visuais.", ajuda: "Mantenha a senha abaixo de 40 caracteres visuais.", ok: quantidade < 40 }
    ];
  }

  return Object.freeze({
    CONFIG,
    separarGraphemes,
    romano,
    somarDigitos,
    avaliarRegrasSenha
  });
});
