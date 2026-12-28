# Corda Solta, o site

Lições curtas de violão e guitarra, para qualquer pessoa, no celular. De graça, sem cadastro e sem anúncios. São 14 unidades e 60 lições, em quatro módulos.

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

`npm run compilar` monta tudo em `publico/`: são arquivos comuns, sem servidor nem banco de dados. Qualquer hospedagem de site estático com `https` serve. Funciona também dentro de uma pasta, como `exemplo.github.io/corda-solta/`.

Antes de divulgar:

- [ ] Alguém que ensina música leu as lições.
- [ ] A ordem e o conteúdo não dependem de material de outra pessoa sem autorização.
- [ ] Testado em um Android e em um iPhone de verdade, com som e microfone.
- [ ] Escolhido o endereço.
