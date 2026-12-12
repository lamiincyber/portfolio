# Portfólio — Emily Lamin

React + Vite + Tailwind CSS + Lucide React.

## Rodar localmente (VS Code)
1. Instale o Node.js (v18+): https://nodejs.org
2. Abra a pasta no VS Code (Arquivo > Abrir Pasta).
3. No terminal (Ctrl+'): `npm install` e depois `npm run dev`.
4. Abra o endereço mostrado (normalmente http://localhost:5173).

## Trocar a foto
Substitua `public/foto.png` por outra imagem com o mesmo nome (de preferência quadrada, 800x800).

## Adicionar projetos
Em `src/data.js`, copie um bloco do array `projects` e edite nome, descrição, tecnologias e links.
- Captura de tela: coloque o arquivo em `public/projetos/` e use `image: '/projetos/arquivo.png'`.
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
