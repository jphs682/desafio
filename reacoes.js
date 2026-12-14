/* Reações bem-humoradas para padrões comuns de senhas fracas. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  } else {
    root.DesafioReacoes = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function normalizar(texto) {
    return String(texto ?? "")
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .toLocaleLowerCase("pt-BR");
  }

  const REACOES = [
    {
      id: "sequenciaNumerica",
      casa: senha => senha.includes("12345") || senha.includes("54321"),
      mensagem: "123456? Até meu avô quebra essa."
    },
    {
      id: "palavraSenha",
      casa: senha => senha.includes("senha") || senha.includes("password"),
      mensagem: "Usar a palavra senha como senha? Corajoso."
    },
    {
      id: "teclado",
      casa: senha => ["qwert", "asdf", "zxcv"].some(trecho => senha.includes(trecho)),
      mensagem: "Parabéns, você descobriu o teclado."
    },
    {
      id: "administrador",
      casa: senha => senha.includes("admin") || senha.includes("root"),
      mensagem: "Acesso de administrador não está incluso no plano."
    },
    {
      id: "sequenciaLetras",
      casa: senha => senha.includes("abc123") || senha.includes("abcdef"),
      mensagem: "Quase criptografia militar."
    },
    {
      id: "romance",
      casa: senha => ["teamo", "te amo", "iloveyou"].some(trecho => senha.includes(trecho)),
      mensagem: "Que fofo! Mas amor não conta como requisito."
    },
    {
      id: "repeticao",
      casa: senha => /(.)\1{5,}/u.test(senha),
      mensagem: "Repetir a mesma tecla não é estratégia."
    },
    {
      id: "email",
      casa: (senha, email) => {
        const usuario = email.split("@")[0];
        return email.includes("@") && usuario.length >= 3 && senha.includes(usuario);
      },
      mensagem: "Sua senha contém o seu e-mail. Ousado."
    }
  ];

  function encontrarReacao(senha, email = "") {
    const senhaNormalizada = normalizar(senha);
    if (senhaNormalizada === "") return null;
    const emailNormalizado = normalizar(email);
    const reacao = REACOES.find(item => item.casa(senhaNormalizada, emailNormalizado));
    return reacao ? reacao.mensagem : null;
  }

  return Object.freeze({ encontrarReacao, normalizar });
});
