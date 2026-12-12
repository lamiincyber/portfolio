# Portfólio — Emily Lamin

React + Vite + Tailwind CSS + Lucide React.

## Rodar localmente (VS Code)
1. Instale o Node.js (v18+): https://nodejs.org
2. Abra a pasta no VS Code (Arquivo > Abrir Pasta).
3. No terminal (Ctrl+'): `npm install` e depois `npm run dev`.
4. Abra o endereço mostrado (normalmente http://localhost:5173).

## Estrutura
```
src/
├── data.js              # TODO o conteúdo: contatos, tecnologias, projetos, formação
├── useReveal.js         # animação de entrada ao rolar
├── index.css            # tema (cores, cards, botões, janelas de editor)
└── components/
    ├── Header.jsx       # menu fixo, destaque da seção ativa, menu mobile
    ├── Hero.jsx         # apresentação + editor de código estilizado
    ├── About.jsx        # sobre mim, foto e interesses
    ├── Technologies.jsx # tecnologias por categoria e nível
    ├── Workspace.jsx    # "ambiente de desenvolvimento" (estilo VS Code)
    ├── Projects.jsx     # projetos em destaque, outros projetos e sites
    ├── Education.jsx    # linha do tempo de formação
    ├── Contact.jsx      # contato (LinkedIn, GitHub, WhatsApp, e-mail)
    ├── Footer.jsx
    ├── Section.jsx      # moldura padrão das seções
    └── Window.jsx       # janela de editor/terminal reutilizável
```

## Trocar a foto
Substitua `public/foto.jpg` (exibida no site) e `public/foto.png` (prévia em redes sociais), de preferência quadradas.

## Tecnologias
Em `src/data.js`, `techGroups`: cada item tem `level: 'pratica'` (uso com frequência) ou `'estudo'` (em aprofundamento). Atualize conforme evoluir.

## Adicionar projetos
Em `src/data.js` há três listas: `featuredProjects` (destaque, com funcionalidades), `moreProjects` e `webProjects`.
- Captura de tela: coloque o arquivo em `public/projetos/` e use `image: '/projetos/arquivo.jpg'`.
- Sem captura? Use `preview` com linhas de terminal/código reais do projeto.
- Demonstração: preencha `demo` com o link publicado (o botão só aparece se houver link).

## Alterar contatos
Em `src/data.js`, objeto `profile` (LinkedIn, GitHub, WhatsApp, e-mail).

## Publicar no GitHub
```
git init
git add .
git commit -m "Portfólio inicial"
git branch -M main
git remote add origin https://github.com/lamiincyber/portfolio.git
git push -u origin main
```
(crie antes o repositório vazio `portfolio` em github.com/new)

## Colocar no ar
**Vercel:** vercel.com > Add New > Project > importe o repositório. Framework: Vite (detectado). Deploy.
**Cloudflare Pages:** Workers & Pages > Create > Pages > conecte o GitHub. Build command: `npm run build`; output directory: `dist`.
