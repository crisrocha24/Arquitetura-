# Onde colocar os arquivos

- **Logotipo:** `assets/logo/`
- **Fotos dos projetos:** `assets/projetos/`
- **PDFs:** `assets/documentos/`
- **Fotos autorizadas de clientes:** `assets/depoimentos/`

As pastas `assets/projetos/residencial/` e `assets/projetos/corporativo/` armazenam as imagens dos projetos, organizadas por categoria.

A configuração dos conteúdos fica em `js/conteudo.js`:
- `logoImage`: caminho do logotipo.
- `cover`: imagem principal de cada projeto.
- `gallery`: demais imagens da galeria.
- `documents`: documentos PDF associados aos projetos.

## Como adicionar um projeto

1. Crie uma subpasta dentro de `assets/projetos/`, na categoria correspondente.
2. Coloque as imagens nessa pasta.
3. Abra `js/conteudo.js` e cadastre os dados do projeto.
4. Informe os caminhos das imagens nos campos `cover` e `gallery`.

Utilize nomes simples e descritivos, como `capa-residencial-01.jpg`.

## Como adicionar um PDF

Coloque o arquivo em `assets/documentos/` e cadastre-o no campo `documents` do projeto correspondente.

Exemplo:

```js
{
  name: 'Memorial descritivo',
  file: 'assets/documentos/memorial-descritivo-01.pdf'
}
```

São aceitos PDFs locais ou endereços HTTPS terminados em `.pdf`.

## Formatos e cuidados

- Formatos de imagem aceitos: PNG, JPG, JPEG, WebP e SVG.
- Utilize caminhos relativos à raiz do site.
- Confira se os nomes dos arquivos e os caminhos estão corretos.
- Inclua no site publicado apenas materiais autorizados para divulgação.
- O campo `photo` dos depoimentos é opcional.
- Adicione relatos e fotos de clientes somente com autorização.