// Edite aqui: contatos, projetos, tecnologias e trajetória.
export const profile = {
  name: 'Emily Lamin',
  photo: '/foto.png',
  linkedin: 'https://www.linkedin.com/in/emily-lamin-590668437/',
  github: 'https://github.com/lamiincyber',
  whatsapp: 'https://wa.me/5547999505890',
  email: 'emilylamin9@gmail.com',
}

export const navItems = [
  { id: 'inicio', label: 'Início' }, { id: 'sobre', label: 'Sobre mim' },
  { id: 'trajetoria', label: 'Trajetória' }, { id: 'tecnologias', label: 'Tecnologias' },
  { id: 'projetos', label: 'Projetos' }, { id: 'contato', label: 'Contato' },
]

export const journey = [
  { title: 'Técnico em Informática', text: 'Formação técnica em Informática integrada ao Ensino Médio.' },
  { title: 'Programação e desenvolvimento', text: 'Estudos em programação e desenvolvimento de software, com contato com diferentes linguagens.' },
  { title: 'Projetos próprios', text: 'Desenvolvimento de projetos para transformar o que aprendo em prática.' },
  { title: 'GitHub', text: 'Uso do GitHub para organizar, versionar e compartilhar meus projetos.' },
  { title: 'Foco em Backend', text: 'Interesse em aprofundar conhecimentos em Backend e bancos de dados.' },
  { title: 'Faculdade em 2027', text: 'Início da graduação em Sistemas de Informação na UNIFEBE em 2027.' },
  { title: 'Próximo passo', text: 'Estudos contínuos para ingressar profissionalmente na área de tecnologia.' },
]

const dev = (n, v = 'original') => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${n}/${n}-${v}.svg`
export const technologies = [
  { name: 'Python', icon: dev('python') }, { name: 'Java', icon: dev('java') },
  { name: 'SQL', icon: null }, { name: 'HTML', icon: dev('html5') },
  { name: 'CSS', icon: dev('css3') }, { name: 'React', icon: dev('react') },
  { name: 'Git', icon: dev('git') }, { name: 'GitHub', icon: dev('github') },
]
export const focusAreas = [
  { name: 'Desenvolvimento Backend', text: 'Entender o que acontece por trás das interfaces: regras de negócio, dados e APIs.' },
  { name: 'Lógica de programação', text: 'A base para resolver problemas com clareza, em qualquer linguagem.' },
  { name: 'Banco de dados', text: 'Modelagem, consultas SQL e persistência de informações.' },
]

// Para adicionar um projeto, copie um bloco abaixo. "image" e "demo" são opcionais (null).
export const projects = [
  {
    name: 'Dashboard de Controle Financeiro',
    description: 'Dashboard para controle financeiro, desenvolvido para organizar despesas, acompanhar categorias e visualizar informações por meio de gráficos.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Recharts', 'LocalStorage'],
    github: 'https://github.com/lamiincyber/dashboard-financeiro',
    demo: null,
    image: null, // ex.: '/projetos/dashboard.png' (coloque o arquivo em public/projetos/)
  },
  {
    name: 'Sistema de Controle de Estoque',
    description: 'Sistema de gerenciamento e controle de estoque com cadastro de produtos, movimentações de entrada e saída, alertas de estoque baixo e histórico.',
    tech: ['Python', 'Flask', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    github: null, // cole aqui o link do repositório, ex.: 'https://github.com/lamiincyber/nome-do-repo'
    demo: null,
    image: null,
  },
  {
    name: 'Clínica de Estética',
    description: 'Sistema desenvolvido em Python para uma clínica de estética, com agendamento de atendimentos, cadastro de clientes e controle financeiro.',
    tech: ['Python'], // adicione outras tecnologias, se houver
    github: null, // cole aqui o link do repositório
    demo: null,
    image: null,
  },
]

export const interests = [
  'Desenvolvimento de sistemas', 'Construção de APIs', 'Lógica de programação',
  'Banco de dados', 'Integração entre sistemas', 'Arquitetura e funcionamento das aplicações',
]
