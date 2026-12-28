# Corda Solta, o site

Lições curtas de violão, guitarra, baixo, teclado e canto, para qualquer pessoa, no celular. De graça, sem cadastro e sem anúncios. São quatro cursos, com quatro módulos cada, e 174 lições.

Nasceu da trilha do aplicativo Corda Solta, que fica em outra pasta e segue o próprio caminho.

## Ver neste computador

```
npm install
npm start
```

## Ver no celular, no mesmo Wi-Fi

```
npm run rede
```

Abra no celular o endereço que aparece. Assim, o microfone e o uso sem internet não funcionam: o navegador só os libera em endereço `https`.

## Publicar

`npm run compilar` monta tudo em `publico/`: são arquivos comuns, sem servidor nem banco de dados. No Netlify, basta ligar o repositório: o `netlify.toml` já diz como montar, e cada envio atualiza o site se os testes passarem. Qualquer outra hospedagem de site estático com `https` também serve. Funciona também dentro de uma pasta, como `exemplo.github.io/corda-solta/`.

Antes de divulgar:

- [x] Alguém que ensina música leu as lições. A teoria escrita depois ainda não.
- [ ] A ordem e o conteúdo não dependem de material de outra pessoa sem autorização.
- [ ] Testado em um Android e em um iPhone de verdade, com som e microfone.
- [x] Escolhido o endereço: https://cordasoltabr.netlify.app
