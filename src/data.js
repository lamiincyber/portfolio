// ─────────────────────────────────────────────────────────────
// Conteúdo do portfólio. Edite aqui: contatos, tecnologias,
// projetos e formação. Os componentes só leem estes dados.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Emily Lamin',
  role: 'Desenvolvedora em formação',
  focus: 'Backend · Banco de dados',
  location: 'Brusque, SC',
  photo: '/foto.jpg',
  linkedin: 'https://www.linkedin.com/in/emily-lamin-590668437/',
  github: 'https://github.com/lamiincyber',
  githubUser: 'lamiincyber',
  whatsapp: 'https://wa.me/5547999505890',
  email: 'emilylamin9@gmail.com',
}

export const navItems = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'tecnologias', label: 'Tecnologias' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'formacao', label: 'Formação' },
  { id: 'contato', label: 'Contato' },
]

export const interests = [
  'Desenvolvimento de sistemas',
  'Construção de APIs',
  'Modelagem de banco de dados',
  'Lógica de programação',
  'Integração entre sistemas',
]

// ── Tecnologias ──────────────────────────────────────────────
// level: 'pratica' = uso com frequência nos meus projetos
//        'estudo'  = estou aprofundando agora
// Ajuste livremente conforme for evoluindo.
const dev = (n, v = 'original') => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${n}/${n}-${v}.svg`

export const levels = {
  pratica: { label: 'Uso com frequência', short: 'prática' },
  estudo: { label: 'Em aprofundamento', short: 'estudando' },
}

export const techGroups = [
  {
    name: 'Backend',
    path: 'backend/',
    note: 'Onde está o meu foco principal.',
    items: [
      { name: 'Python', icon: dev('python'), level: 'pratica' },
      { name: 'Java', icon: dev('java'), level: 'estudo' },
    ],
  },
  {
    name: 'Banco de dados',
    path: 'database/',
    note: 'Modelagem, consultas e persistência.',
    items: [
      { name: 'SQL', icon: null, level: 'pratica' },
      { name: 'SQLite', icon: dev('sqlite'), level: 'pratica' },
    ],
  },
  {
    name: 'Frontend',
    path: 'frontend/',
    note: 'Para construir interfaces completas.',
    items: [
      { name: 'HTML', icon: dev('html5'), level: 'pratica' },
      { name: 'CSS', icon: dev('css3'), level: 'pratica' },
      { name: 'JavaScript', icon: dev('javascript'), level: 'estudo' },
      { name: 'React', icon: dev('react'), level: 'estudo' },
    ],
  },
  {
    name: 'Ferramentas',
    path: 'tools/',
    note: 'Versionamento e rotina de desenvolvimento.',
    items: [
      { name: 'Git', icon: dev('git'), level: 'pratica' },
      { name: 'GitHub', icon: dev('github'), level: 'pratica', invert: true },
      { name: 'VS Code', icon: dev('vscode'), level: 'pratica' },
    ],
  },
]

// ── Projetos ─────────────────────────────────────────────────
// Informações tiradas dos repositórios públicos em github.com/lamiincyber.
// "image" e "demo" são opcionais (null). Capturas ficam em public/projetos/.
// "preview" aparece no lugar da imagem: um trecho real do projeto em formato terminal.
const repo = (name) => `https://github.com/lamiincyber/${name}`

export const featuredProjects = [
  {
    name: 'Almox — Controle de Estoque',
    kind: 'Sistema web · Backend',
    description:
      'Sistema web para gerenciar estoque: cadastro de produtos, entradas e saídas, histórico de movimentações e alertas de reposição em um painel com indicadores.',
    tech: ['Python', 'Flask', 'SQLite', 'Jinja', 'JavaScript', 'Chart.js'],
    features: [
      'Saldo alterado só por movimentações; saída maior que o saldo é bloqueada',
      'Alertas de estoque baixo e produtos sem estoque',
      'SKU único, validação de formulários e proteção CSRF',
    ],
    github: repo('Sistema-de-Gerenciamento-e-Controle-de-Estoque'),
    demo: null,
    image: '/projetos/almox-estoque.jpg',
  },
  {
    name: 'API de Orçamento com Spring AI',
    kind: 'API REST · Java',
    description:
      'API que registra e consulta gastos por comandos de voz: o áudio é transcrito, a IA escolhe a ação e a resposta volta em áudio. Projeto base da trilha Spring Boot da DIO, com melhorias minhas.',
    tech: ['Java', 'Spring Boot', 'Spring AI', 'JPA', 'MySQL', 'Docker', 'JUnit'],
    features: [
      'Correção da conversão de centavos para reais',
      'Validação dos dados e resposta HTTP 400 para entradas inválidas',
      'Testes do caso de uso com JUnit e Mockito',
    ],
    github: repo('api-orcamento-ia'),
    demo: null,
    image: null,
    preview: {
      title: 'bash — api-orcamento-ia',
      lines: [
        ['cmd', 'curl -X POST localhost:8080/transactions \\'],
        ['out', '  -H "Content-Type: application/json" \\'],
        ['out', `  -d '{"description":"Mercado",`],
        ['out', `       "category":"GROCERIES","amount":5000}'`],
        ['ok', 'HTTP/1.1 201 Created'],
        ['cmd', 'curl localhost:8080/transactions/GROCERIES'],
        ['out', '[{"description":"Mercado","amount":50.0}]'],
      ],
    },
  },
  {
    name: 'Sistema para Clínica de Estética',
    kind: 'Aplicação desktop · Python',
    description:
      'Aplicação desktop para organizar a rotina de uma clínica de estética, com telas de clientes, procedimentos, agendamentos e pagamentos e um módulo de banco de dados em SQLite.',
    tech: ['Python', 'CustomTkinter', 'SQLite', 'SQL'],
    features: [
      'Interface com menu lateral e cadastros em janelas próprias',
      'Agendamento de atendimentos e registro de pagamentos',
      'Classe de conexão SQLite com criação das tabelas do sistema',
    ],
    github: repo('projeto-estetica'),
    demo: null,
    image: null,
    preview: {
      title: 'database.py',
      lines: [
        ['kw', 'class ConexaoSQLite:'],
        ['out', '    def buscar_dados(self, query, parametros=None):'],
        ['out', '        self.conectar()'],
        ['out', '        try:'],
        ['out', '            cursor = self.conexao.cursor()'],
        ['out', '            cursor.execute(query, parametros)'],
        ['out', '            return cursor.fetchall()'],
      ],
    },
  },
]

export const moreProjects = [
  {
    name: 'ByteBank — Padrões de Projeto',
    kind: 'Java · Terminal',
    description:
      'Sistema bancário de terminal para praticar padrões de projeto em Java puro: abrir conta, depositar, sacar e consultar, com validação de valor e saldo.',
    tech: ['Java', 'Singleton', 'Strategy', 'Facade'],
    github: repo('bytebank-padroes'),
    demo: null,
    image: null,
    preview: {
      title: 'bash — bytebank-padroes',
      lines: [
        ['cmd', 'javac -encoding UTF-8 -d out $(find src -name "*.java")'],
        ['cmd', 'java -cp out bytebank.Main'],
        ['com', '# Singleton → RepositorioContas'],
        ['com', '# Strategy  → Operacao, Deposito, Saque'],
        ['com', '# Facade    → BancoFacade'],
      ],
    },
  },
  {
    name: 'Dashboard de Controle Financeiro',
    kind: 'React · Frontend',
    description:
      'Controle de despesas com gráficos por categoria, filtros, relatórios por período e exportação para CSV. Dados salvos no navegador.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Recharts', 'LocalStorage'],
    github: repo('dashboard-financeiro'),
    demo: null,
    image: '/projetos/dashboard-financeiro.jpg',
  },
]

export const webProjects = [
  {
    name: 'Sonho Vivo Modas',
    description: 'Landing page para uma boutique multimarcas em Brusque.',
    tech: ['React', 'Tailwind CSS', 'Framer Motion'],
    github: repo('Sonho-Vivo-Modas'),
    demo: 'https://sonhovivomodas.vercel.app',
    image: '/projetos/sonho-vivo-modas.jpg',
  },
  {
    name: 'Panificadora Talismã',
    description: 'Landing page institucional com produtos, kits festa e encomendas pelo WhatsApp.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: repo('Panificadora-Talism-'),
    demo: 'https://talisma-eight.vercel.app',
    image: '/projetos/talisma.jpg',
  },
  {
    name: 'Loja Eliana',
    description: 'Site de uma loja de variedades com categorias, vitrine e localização.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: repo('loja-eliana'),
    demo: 'https://loja-eliana.vercel.app',
    image: '/projetos/loja-eliana.jpg',
  },
  {
    name: 'Papel & Cia',
    description: 'Site de uma papelaria com catálogo por categorias e contato pelo WhatsApp.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: repo('site-papel-e-cia'),
    demo: 'https://site-papel-e-cia.vercel.app',
    image: '/projetos/papel-e-cia.jpg',
  },
]

// ── Ambiente de desenvolvimento ──────────────────────────────
// Como organizo um projeto, do problema ao repositório.
export const workflow = [
  { step: 'Entender o problema', text: 'Quem vai usar, quais regras o sistema precisa respeitar.' },
  { step: 'Modelar os dados', text: 'Tabelas, relacionamentos e validações antes da interface.' },
  { step: 'Implementar e testar', text: 'Rotas, casos de uso e testes do que é crítico.' },
  { step: 'Versionar e documentar', text: 'Commits no GitHub e um README que explica como rodar.' },
]

// ── Formação e aprendizado ───────────────────────────────────
export const education = [
  {
    period: 'Em conclusão',
    title: 'Técnico em Informática integrado ao Ensino Médio',
    text: 'Formação que me deu a base em lógica de programação, desenvolvimento de software e banco de dados, e onde comecei a transformar o que aprendo em projetos.',
    tags: ['Programação', 'Banco de dados', 'Desenvolvimento web'],
    highlight: true,
  },
  {
    period: 'A partir de 2027',
    title: 'Bacharelado em Sistemas de Informação — UNIFEBE',
    text: 'Próximo passo para aprofundar desenvolvimento de sistemas, engenharia de software e banco de dados.',
    tags: ['Graduação'],
  },
  {
    period: 'Estudos complementares',
    title: 'Trilha Spring Boot e desafios Java — DIO',
    text: 'Projetos guiados de APIs com Spring Boot e Spring AI e desafio de padrões de projeto em Java, sempre com melhorias próprias.',
    tags: ['Java', 'Spring Boot', 'Padrões de projeto'],
  },
  {
    period: 'Contínuo',
    title: 'Projetos próprios e inglês',
    text: 'Pratico com projetos publicados no GitHub e sigo estudando inglês para acompanhar documentação e conteúdos técnicos.',
    tags: ['GitHub', 'Inglês'],
  },
]
