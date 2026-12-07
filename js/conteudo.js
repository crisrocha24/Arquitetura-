
/* =====================================================================
   CONTEÚDO E CONFIGURAÇÕES DO SITE

   Este arquivo reúne as informações utilizadas pelo site da Kelly Coelho.

   Para personalizar a página, altere os dados neste arquivo, sem precisar
   modificar a estrutura HTML ou as funcionalidades do site.

   IMPORTANTE:
   - Mantenha as imagens e documentos nas pastas correspondentes de assets.
   - Confira os caminhos dos arquivos antes de cadastrar novos projetos.
   - Utilize somente informações e materiais autorizados para publicação.
   ===================================================================== */

window.KELLY_COELHO = {

  /* ===================================================================
     1. CONFIGURAÇÕES DE CONTATO, IDENTIDADE VISUAL E REDES SOCIAIS

     Nesta seção ficam os dados profissionais exibidos no site.
     Os campos vazios podem permanecer assim quando forem opcionais.
     =================================================================== */

  config: {

    // Caminho do logotipo dentro da pasta assets/logo.
    // Exemplo: 'assets/logo/logo-kelly.png'.
    // Se ficar vazio, o site mantém o símbolo visual padrão.
    logoImage: '',

    // E-mail profissional utilizado nos links de contato.
    email: 'kellycoelho.arq@gmail.com',

    // Número do WhatsApp com código do país e DDD.
    // Informe somente números, sem espaços, parênteses ou traços.
    // Exemplo: '5511999999999'.
    whatsapp: '5585996314441',

    // Endereço do perfil profissional no Instagram.
    instagram: 'https://www.instagram.com/coelho.projetos/',

    // Serviço responsável por receber as solicitações enviadas por e-mail.
    // A integração utiliza o FormSubmit.
    formEndpoint: 'https://formsubmit.co/ajax/kellycoelho.arq@gmail.com',

    // Número de registro profissional no CAU.
    // Quando preenchido, será exibido no rodapé do site.
    // Deixe vazio caso não queira publicar essa informação.
    cau: ''
  },


  /* ===================================================================
     2. PORTFÓLIO DE PROJETOS

     Cada objeto representa um projeto apresentado no portfólio.

     Para cadastrar um novo projeto:
     1. Adicione suas imagens na pasta residencial ou corporativo.
     2. Copie a estrutura de um dos projetos abaixo.
     3. Altere os campos com as informações do novo projeto.
     4. Confira os caminhos das imagens e documentos.

     CAMPOS DE CADA PROJETO:

     name:
       Nome apresentado no cartão e nos detalhes do projeto.

     category:
       Categoria utilizada nos filtros do portfólio.
       Valores aceitos: 'residencial' ou 'corporativo'.

     location:
       Cidade, estado ou localização do projeto.
       Pode ficar vazia quando essa informação não for divulgada.

     description:
       Descrição apresentada na janela de detalhes do projeto.

     services:
       Lista de serviços relacionados ao projeto.
       Exemplo: ['Projeto arquitetônico', 'Planta baixa'].

     cover:
       Caminho da imagem principal exibida no cartão do portfólio.

     gallery:
       Lista de imagens complementares exibidas na galeria.
       Cada imagem deve ser informada como um caminho dentro de assets.

     documents:
       Lista opcional de documentos PDF relacionados ao projeto.
       Cada documento possui:
       - name: nome apresentado para o visitante.
       - file: caminho do arquivo PDF.

     additionalInfo:
       Informação complementar apresentada nos detalhes do projeto.

     isExample:
       false: identifica um projeto cadastrado como projeto real.
       true ou campo ausente: identifica um estudo demonstrativo.

     =================================================================== */

  projects: [

    /* ---------------------------------------------------------------
       PROJETO 01 — APARTAMENTO ESTUDANTIL
       Categoria: residencial
       --------------------------------------------------------------- */

    {
      name: 'Apartamento estudantil',
      category: 'residencial',
      location: '',
      description: 'Projeto de apartamento estudantil.',
      services: [],
      cover: 'assets/projetos/residencial/APARTAMENTO  ESTUDANTIL.png',
      gallery: [
        'assets/projetos/residencial/APARTAMENTO  ESTUDANTIL 1.png'
      ],
      documents: [],
      additionalInfo: '',
      isExample: false
    },

    /* ---------------------------------------------------------------
       PROJETO 02 — CASA DE PRAIA
       Categoria: residencial
       --------------------------------------------------------------- */

    {
      name: 'Casa de praia',
      category: 'residencial',
      location: '',
      description: 'Projeto residencial de casa de praia, com imagens e planta baixa.',
      services: [],
      cover: 'assets/projetos/residencial/CASA DE PRAIA (1).jpg',
      gallery: [
        'assets/projetos/residencial/CASA DE PRAIA (2).jpg',
        'assets/projetos/residencial/CASA DE PRAIA PLANTA BAIXA (3).jpg'
      ],
      documents: [],
      additionalInfo: '',
      isExample: false
    },

    /* ---------------------------------------------------------------
       PROJETO 03 — KITNETS
       Categoria: residencial
       --------------------------------------------------------------- */

    {
      name: 'Kitnets',
      category: 'residencial',
      location: '',
      description: 'Projeto residencial de kitnets, apresentado em imagens e partes do projeto.',
      services: [],
      cover: 'assets/projetos/residencial/KITNETS 1 PARTE 1.png',
      gallery: [
        'assets/projetos/residencial/KITNETS 1 PARTE 2.png',
        'assets/projetos/residencial/KITNETS 1 PARTE 3.png',
        'assets/projetos/residencial/KITNETS 1 PARTE 4.png',
        'assets/projetos/residencial/KITNETS 2.png',
        'assets/projetos/residencial/KITNETS 2 PARTE 1.png',
        'assets/projetos/residencial/KITNETS 2 PARTE 3.png',
        'assets/projetos/residencial/KITNETS (2).png'
      ],
      documents: [],
      additionalInfo: '',
      isExample: false
    },

    /* ---------------------------------------------------------------
       PROJETO 04 — CASA DE EVENTOS
       Categoria: residencial
       --------------------------------------------------------------- */

    {
      name: 'Casa de eventos',
      category: 'residencial',
      location: '',
      description: 'Projeto de casa de eventos.',
      services: [],
      cover: 'assets/projetos/residencial/PROJETO CASA EVENTOS.png',
      gallery: [
        'assets/projetos/residencial/PROJETO CASA EVENTOS 1.png',
        'assets/projetos/residencial/PROJETO CASA EVENTOS 2.png'
      ],
      documents: [],
      additionalInfo: '',
      isExample: false
    },

    /* ---------------------------------------------------------------
       PROJETO 05 — ESCRITÓRIO DE ADVOCACIA
       Categoria: corporativo
       --------------------------------------------------------------- */

    {
      name: 'Escritório de advocacia',
      category: 'corporativo',
      location: '',
      description: 'Projeto corporativo de escritório de advocacia, com imagens e planta baixa.',
      services: [],
      cover: 'assets/projetos/corporativo/ESCRITORIO ADVOCACIA  (1).png',
      gallery: [
        'assets/projetos/corporativo/ESCRITORIO ADVOCACIA  (3).png',
        'assets/projetos/corporativo/ESCRITORIO ADVOCACIA  (4).png',
        'assets/projetos/corporativo/ESCRITORIO ADVOCACIA  (5).png',
        'assets/projetos/corporativo/ESCRITORIO ADVOCACIA  (6).png',
        'assets/projetos/corporativo/ESCRITORIO ADVOCACIA  PLANTA BAIXA (1).png'
      ],
      documents: [],
      additionalInfo: '',
      isExample: false
    },

    /* ---------------------------------------------------------------
       PROJETO 06 — SALA PRESIDENCIAL
       Categoria: corporativo
       --------------------------------------------------------------- */

    {
      name: 'Sala presidencial',
      category: 'corporativo',
      location: '',
      description: 'Projeto corporativo de sala presidencial.',
      services: [],
      cover: 'assets/projetos/corporativo/SALA PRESIDENCIAL.jpeg',
      gallery: [],
      documents: [],
      additionalInfo: '',
      isExample: false
    }

  ],


  /* ===================================================================
     3. DEPOIMENTOS DE CLIENTES

     Esta seção permite apresentar relatos de clientes no site.

     Cadastre somente depoimentos verdadeiros e autorizados para
     divulgação.

     CAMPOS:

     quote:
       Texto do depoimento autorizado.

     author:
       Nome do cliente, conforme autorização recebida.

     context:
       Contexto do projeto ou serviço relacionado ao depoimento.

     photo:
       Caminho opcional da fotografia do cliente dentro de assets/depoimentos.

     A fotografia é opcional. O depoimento também pode ser exibido
     sem imagem.
     =================================================================== */

  testimonials: [

    // Exemplo de estrutura para cadastrar um depoimento autorizado:
    //
    // {
    //   quote: 'Comentário autorizado pelo cliente.',
    //   author: 'Nome autorizado',
    //   context: 'Projeto residencial',
    //   photo: 'assets/depoimentos/cliente.jpg'
    // }

  ]

};
