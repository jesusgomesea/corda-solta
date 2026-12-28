# Corda Solta, o site

Site público do Jesus para qualquer pessoa aprender violão e guitarra no celular. Pedido em 28/12/2026: aberto, grátis, sem cadastro, completo e em quatro módulos. Fale com ele em português do Brasil; código, comentários e interface também em português, com nomes no código sem acento.

Projeto separado do aplicativo (`../gravador`). A parte musical (`src/estudo/`) começou como cópia da trilha de lá; correção de teoria em um lado deve ir para o outro.

## Comandos

```
npm start          # monta e abre em http://localhost:4173
npm run rede       # o mesmo, aberto ao celular no mesmo Wi-Fi
npm test           # teoria, exercícios, ritmo, escuta e progresso
npm run tipos
npm run celular    # faz as 60 lições em 320 e 360 pontos, Voltar, microfone e sem internet; fotos em fotos/
```

## Estado (28/12/2026, versão 0.1.0)

Completo e testado no Chrome com tela de celular simulada. O código fica em https://github.com/jesusgomesea/corda-solta (público). O Jesus escolheu publicar pelo Netlify, configurado em `netlify.toml`: cada envio à `main` atualiza o site, então só envie quando ele pedir. Falta confirmar som e microfone em celular de verdade, e ninguém da área revisou o conteúdo.

## Regras

- Nada sai do aparelho da pessoa: sem contas, sem métricas, sem recurso de outro endereço. A CSP em `index.html` garante isso; não afrouxe.
- O microfone só abre quando a pessoa toca no botão, e `fechar()` da lição o solta. O som não é gravado.
- O `id` da lição e da unidade faz parte do progresso guardado no navegador de cada um: nunca mude. As chaves são `cordasolta.*`.
- Texto próprio. Não copie nem cite a apostila: um teste confere.
- Celular primeiro: nada passa da largura em 320, e o que se toca tem pelo menos 44 pontos (40 no braço). O braço rola para o lado; quando a corda já foi dita, a casa inteira é alvo.
- O começo de cada módulo fica aberto; dentro dele, uma lição abre a seguinte.
- O Voltar do celular passa por `cobrir()`, em `app.ts`. Troca de pergunta e saída passam por `calar()`, em `licao.ts`: som, relógio e espera param ali.
- `app` e `estilo` levam no nome o resumo do conteúdo; `sw.js` guarda tudo para o uso sem internet. Arquivo novo entra por `recursos/` ou por `ferramentas/compilar.mjs`.
- Sem dependência no site. Só esbuild, TypeScript e os tipos do Node para montar.
