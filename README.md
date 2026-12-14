# 🔐 Desafio da Senha

Um jogo de lógica e validação de senhas: descubra regras surpresa e cumpra todas antes que o cronômetro termine!

## 🌐 Acesse o jogo

**Jogue online:** https://jphs682.github.io/desafio/

## Funcionalidades

- Regras surpresa reveladas uma de cada vez, em ordem aleatória
- Cronômetro de 60 segundos, iniciado ao focar o campo da senha
- Bônus de tempo ao cumprir cada regra válida pela primeira vez, mesmo quando não é a regra exibida
- A próxima regra só aparece quando a regra atual é cumprida
- Contagem de caracteres visuais, incluindo emojis e bandeiras
- Colagem de texto e emojis permitida
- Destaque visual da regra atual
- Mostrar e ocultar senha por meio de um botão próprio
- Confetes ao vencer
- Reiniciar a partida a qualquer momento, inclusive após vitória ou derrota
- Layout responsivo e suporte à preferência por movimento reduzido

## Testes automatizados

Os testes verificam o motor de regras, incluindo validações de senha, emojis, bandeiras, algarismos romanos e contagem de caracteres visuais.

- Requisito: Node.js 22, 24 ou 26.
- Executar localmente: `npm test`.
- Os testes também são executados automaticamente pelo GitHub Actions a cada envio para `main` e em pull requests.

## Licença

Este projeto é distribuído sob a licença Apache-2.0. Consulte o arquivo LICENSE.

## Tecnologias

HTML5, CSS3 e JavaScript puro no navegador. Node.js é usado apenas para executar os testes. Nenhum serviço de backend é necessário.

## Executar localmente

Abra `index.html` no navegador ou use Live Server no Visual Studio Code.

## Publicar com GitHub Pages

1. Mantenha `index.html`, `style.css`, `script.js` e `README.md` na raiz do repositório.
2. Abra **Settings → Pages**.
3. Escolha **Deploy from a branch**, branch `main`, pasta `/(root)`.
4. Clique em **Save** e aguarde a publicação.

## Privacidade

Este é um jogo demonstrativo. Não use senhas reais nem dados pessoais. O campo de e-mail é validado apenas no navegador e não é enviado a nenhum servidor.

---

<div align="center">

Feito com 💙, JavaScript e uma boa dose de dificuldade. 😈

</div>
