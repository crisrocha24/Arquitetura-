# PDFs dos projetos

Coloque nesta pasta os arquivos PDF que deseja disponibilizar publicamente nos detalhes dos projetos.

Para adicionar um documento, abra `js/conteudo.js` e informe o título e o caminho do arquivo no campo `documents` do projeto correspondente.

**Exemplo:**

```js
documents: [
  {
    name: 'Memorial descritivo',
    file: 'assets/documentos/memorial.pdf'
  },
],
```

**Importante:**
- Utilize caminhos relativos à raiz do site.
- Publique somente documentos autorizados para divulgação.
- Não inclua dados pessoais ou informações confidenciais.
- Verifique se o arquivo existe e se o caminho informado está correto.
