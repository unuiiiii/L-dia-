# Nossa História — De & Lídia

Um site estático em HTML, CSS e JavaScript para guardar mensagens, conversas e prints em uma página de lembranças.

## Como visualizar
Abra `index.html` no navegador.

## Como publicar no GitHub Pages
1. Crie um repositório no GitHub.
2. Envie todos os arquivos e a pasta `assets` para a raiz do repositório.
3. No repositório, abra **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione a branch `main` e a pasta `/ (root)`, depois salve.
6. Aguarde o GitHub Pages publicar o endereço do site.

## Como adicionar novas lembranças
1. Coloque o novo print dentro da pasta `assets`.
2. Abra `memories.js`.
3. Adicione o registro na lista `memories` e, se quiser que apareça na galeria, também na lista `gallery`.
4. Para incluir um novo boa-noite, adicione-o na seção de boa-noite do `index.html` e acrescente o print à galeria.

Exemplo de lembrança:
```js
{
  number: "08",
  title: "Um novo momento",
  text: "Escreva aqui a mensagem ou o contexto da lembrança.",
  image: "novo-print.jpg",
  category: "carinho"
}
```

## Privacidade
Este projeto inclui capturas de conversas privadas. Se o repositório for público, qualquer pessoa poderá acessar o site e baixar os prints. Publique apenas imagens e mensagens que você tenha autorização para compartilhar. Se preferir manter tudo privado, use um repositório privado e confira as condições de acesso do GitHub Pages antes de publicar.
