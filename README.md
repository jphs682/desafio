<p align="center">
  <img src="assets/jp-cybertech-header.svg" alt="desafio — identidade visual Cyber Tech" width="100%">
</p>

# Cadastro de Senha

Uma demonstração de cadastro com requisitos progressivos de senha. A interface simula um formulário real: cada exigência aparece individualmente, enquanto todas as anteriores continuam sendo verificadas.

## Acesse

**Aplicação:** https://jphs682.github.io/desafio/

## Como funciona

- O formulário solicita e-mail e senha.
- Os requisitos são apresentados em uma sequência fixa, um de cada vez.
- Ao cumprir o requisito atual, o próximo é revelado.
- Os requisitos anteriores permanecem obrigatórios durante todo o preenchimento.
- Se uma alteração invalidar um requisito anterior, ele volta a ser apontado como a exigência atual.
- Uma das regras possui uma condição alternativa: usar a bandeira 🇳🇱 na quinta posição visual exige o código +31; se a bandeira não for usada, a senha deve conter +55.
- Não há cronômetro, pontuação ou bônus de tempo.
- A senha é validada localmente no navegador. Nenhum dado é enviado ou armazenado em servidor.

## Requisitos avaliados

O motor verifica tamanho, letras maiúsculas e minúsculas, números, símbolos, emojis, uma lista de caracteres proibidos, data em algarismos romanos, sequência de PI, emojis específicos, ano histórico, vogais maiúsculas, condição internacional, feitiços de Harry Potter, soma dos algarismos e limite máximo de caracteres visuais.

## Testes automatizados

Os testes cobrem o motor de regras, incluindo caracteres visuais, emojis compostos, bandeiras, regras condicionais e os diferentes requisitos de senha.

- Requisito: Node.js 22, 24 ou 26.
- Executar localmente: `npm test`.
- O GitHub Actions executa os testes nos envios para `main` e em pull requests.

## Tecnologias

HTML5, CSS3 e JavaScript puro no navegador. Node.js é utilizado apenas para executar os testes. Nenhum serviço de backend é necessário.

## Executar localmente

Abra `index.html` no navegador ou utilize Live Server no Visual Studio Code.

## Publicar com GitHub Pages

1. Mantenha `index.html`, `style.css`, `script.js` e `regras.js` na raiz do repositório.
2. Abra **Settings → Pages**.
3. Escolha **Deploy from a branch**, branch `main`, pasta `/(root)`.
4. Clique em **Save** e aguarde a publicação.

## Privacidade

Este projeto é demonstrativo. Não utilize senhas reais nem dados pessoais. O e-mail e a senha são verificados apenas no navegador e não são enviados a nenhum servidor.

## Licença

Este projeto é distribuído sob a licença Apache-2.0. Consulte o arquivo LICENSE.
