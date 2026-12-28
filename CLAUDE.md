# Corda Solta, o site

Site público do Jesus para qualquer pessoa aprender violão, guitarra, baixo, teclado e canto no celular, em https://cordasoltabr.netlify.app. Pedido em 28/12/2026: aberto, grátis, sem cadastro, completo e em quatro módulos. Fale com ele em português do Brasil; código, comentários e interface também em português, com nomes no código sem acento.

Projeto separado do aplicativo (`../gravador`), mas as lições são as mesmas e **nascem lá**: `src/estudo/`, `src/telas/licao.ts`, `src/dialogo.ts` e `testes/estudo.test.ts` são copiados por `npm run site`, no gravador. Não mude esses arquivos aqui: a próxima cópia apagaria.

## Comandos

```
npm start          # monta e abre em http://localhost:4173
npm run rede       # o mesmo, aberto ao celular no mesmo Wi-Fi
npm test           # teoria, exercícios, ritmo, escuta e progresso
npm run tipos
npm run celular    # faz as 174 lições em 320 e 360 pontos, Voltar, microfone e sem internet; fotos em fotos/
```

## Estado (28/12/2026, versão 0.8.0)

Completo e testado no Chrome com tela de celular simulada. O código fica em https://github.com/jesusgomesea/corda-solta (público). O Jesus escolheu publicar pelo Netlify, configurado em `netlify.toml`: cada envio à `main` atualiza o site, então só envie quando ele pedir. O Jesus testou o curso de violão no celular dele em 28/12/2026, com som e microfone, e funcionou. Teclado e Canto (0.2.0) só foram testados com som simulado. O Jesus disse que um professor validou as lições; a teoria (0.3.0) veio depois disso.

## Regras

- Nada sai do aparelho da pessoa: sem contas, sem métricas, sem recurso de outro endereço. A CSP em `index.html` garante isso; não afrouxe.
- Primeiro a aula, depois as perguntas: nada é cobrado sem ter sido explicado.
- **A mensagem do commit aparece no site**, na aba Novidades. Escreva para quem estuda: título com `Novo:`, `Correção:` ou `Melhoria:`, e no corpo o que muda para a pessoa, sem termo técnico nem dado privado. O que só interessa ao código começa com `Interno:` e não aparece.
- Todo erro explica o porquê e leva ao trecho da aula.
- Ninguém precisa ter instrumento: a prática só entra para quem liga "Tenho…".
- O microfone só abre quando a pessoa toca no botão, e `fechar()` da lição o solta. O som não é gravado.
- O `id` da lição e da unidade faz parte do progresso guardado no navegador de cada um: nunca mude. As chaves são `cordasolta.*`.
- Texto próprio. Não copie nem cite a apostila: um teste confere.
- Celular primeiro: nada passa da largura em 320, e o que se toca tem pelo menos 44 pontos (40 no braço). O braço rola para o lado; quando a corda já foi dita, a casa inteira é alvo.
- O começo de cada módulo fica aberto; dentro dele, uma lição abre a seguinte.
- O Voltar do celular passa por `cobrir()`, em `app.ts`. Troca de pergunta e saída passam por `calar()`, em `licao.ts`: som, relógio e espera param ali.
- `app` e `estilo` levam no nome o resumo do conteúdo; `sw.js` guarda tudo para o uso sem internet. Arquivo novo entra por `recursos/` ou por `ferramentas/compilar.mjs`.
- Sem dependência no site. Só esbuild, TypeScript e os tipos do Node para montar.
