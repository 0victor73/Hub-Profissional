# Hub Profissional

Site pessoal de **Victor Gabriel**: uma central de apresentação de projetos, aplicativos e experiências de desenvolvimento.

Feito com React, TypeScript e Vite. É 100% estático (sem backend, sem banco de dados) e é publicado gratuitamente no GitHub Pages.

- **Home**: apresentação, projetos em destaque e "Sobre mim".
- **Explorar projetos** (`/#/projetos`): catálogo com busca e filtros por categoria.
- **Página de projeto** (`/#/projetos/<slug>`): gerada automaticamente a partir dos dados.
- **Barra superior**: logo, seu nome (vem de `profile.name`), atalhos **Início · Projetos · Sobre** e o botão de menu (☰).
- **Menu lateral**: minimalista, só texto. Fica oculto e abre pela direita ao clicar no ☰, com as páginas e os projetos agrupados por categoria.

A navegação é feita para explorar: na Home o conteúdo vai sendo revelado conforme a pessoa rola, os cards inteiros são clicáveis e, ao final de cada projeto, a seção **Continue explorando** sugere outros projetos (primeiro os da mesma categoria). Por isso há poucos botões.

---

## Requisitos

- [Node.js](https://nodejs.org/) 20 ou superior (recomendado: 22)
- npm (já vem com o Node.js)

## Instalação

```bash
npm install
```

## Executar localmente

```bash
npm run dev
```

Abra o endereço exibido no terminal (normalmente `http://localhost:5173`).

Outros comandos:

| Comando             | O que faz                                          |
| ------------------- | -------------------------------------------------- |
| `npm run dev`       | Servidor de desenvolvimento com recarga automática |
| `npm run build`     | Verifica os tipos e gera o site final em `dist/`   |
| `npm run preview`   | Serve a pasta `dist/` para conferir o build        |
| `npm run typecheck` | Só a verificação de tipos do TypeScript            |

---

## Como cadastrar um projeto

Todos os projetos ficam em **um único arquivo**: [`src/data/projects.ts`](src/data/projects.ts).

Adicione um objeto à lista `projects`. Ele aparece automaticamente:

- no catálogo **Explorar projetos**, na **busca** e nos **filtros**;
- no **menu**, dentro da sua categoria;
- nas sugestões **Continue explorando** de outros projetos;
- na **Home**, se `featured: true`;
- na sua própria página, em `/#/projetos/<slug>`.

Nenhum componente precisa ser alterado.

```ts
{
  id: 'meu-app',
  slug: 'meu-app',                       // vira /#/projetos/meu-app
  name: 'Meu App',
  shortDescription: 'Resumo de uma ou duas frases (cards, sidebar e busca).',
  description: 'Texto completo.\n\nUse uma linha em branco para separar parágrafos.',
  category: 'web',                       // uma das chaves de `categories`
  status: 'concluido',                   // 'concluido' | 'em-desenvolvimento' | 'em-pausa' | 'planejado'
  year: 2026,
  featured: true,                        // exibe na Home

  // Opcionais: o que ficar de fora é ocultado na página
  thumbnail: 'projects/meu-app/thumb.png',
  coverImage: 'projects/meu-app/capa.png',
  logo: 'projects/meu-app/logo.png',
  gallery: [
    { src: 'projects/meu-app/tela-1.png', alt: 'Descrição da imagem', caption: 'Legenda opcional' },
  ],
  problem: 'Qual problema o projeto resolve.',
  goal: 'Objetivo da aplicação.',
  audience: 'Público-alvo.',
  technologies: {
    languages: ['TypeScript'],
    frameworks: ['React'],
    libraries: ['React Router'],
    tools: ['Vite'],
  },
  features: ['Principal recurso'],
  differentiators: ['Diferencial'],
  characteristics: ['Característica importante'],
  demoUrl: 'https://...',
  githubUrl: 'https://github.com/...',
  documentationUrl: 'https://...',
}
```

### Campos

| Campo | Obrigatório | Uso |
| --- | --- | --- |
| `id`, `slug` | sim | Identificação. O `slug` precisa ser único (letras minúsculas, números e hífens). |
| `name`, `shortDescription`, `description` | sim | Textos do projeto. |
| `category` | sim | Chave de `categories`. |
| `status`, `year`, `featured` | sim | Status, ano e destaque na Home. |
| `technologies` | sim | Pode ser `{}`. Grupos vazios não aparecem. |
| `thumbnail` | não | Imagem do card. Se faltar, usa `coverImage`. |
| `coverImage`, `logo`, `gallery` | não | Imagens da página do projeto. |
| `problem`, `goal`, `audience` | não | Bloco "Apresentação". |
| `features`, `differentiators`, `characteristics` | não | Bloco "Funcionalidades". |
| `demoUrl`, `githubUrl`, `documentationUrl` | não | Botões de link. Só aparecem se preenchidos. |
| `placeholder` | não | Mostra o selo "Exemplo". Use só em cadastros de demonstração. |

### Categorias

As categorias ficam no mesmo arquivo, no objeto `categories`. Para criar uma, adicione uma entrada com rótulo e ícone ([Lucide](https://lucide.dev/icons/)):

```ts
import { Gamepad2 } from 'lucide-react';

export const categories = {
  // ...
  jogos: { label: 'Jogos', description: 'Jogos e experimentos interativos.', icon: Gamepad2 },
};
```

Os filtros e a sidebar só mostram categorias que tenham pelo menos um projeto.

### Projetos de exemplo

O arquivo vem com três cadastros de **exemplo** (`placeholder: true`), que exibem o selo "Exemplo". Eles servem para demonstrar categorias, filtros e navegação. Substitua-os pelos seus projetos reais ou remova-os.

---

## Como adicionar imagens

1. Crie uma pasta para o projeto em `public/projects/<slug>/`.
2. Coloque as imagens nela (PNG, JPG, WebP, SVG...).
3. No cadastro, informe o caminho **sem barra inicial**: `'projects/<slug>/capa.png'`.

Também é possível usar uma URL completa (`https://...`).

Dicas:

- Use **16:10** (por exemplo 1600×1000) para capa, miniatura e galeria.
- Prefira **WebP** ou JPG otimizado, com até cerca de 300 KB por imagem.
- Escreva um `alt` que descreva a imagem; ele é lido por leitores de tela.
- As imagens têm *lazy loading*. Se um arquivo não for encontrado, aparece um espaço reservado.

## Como configurar seus dados e links

Edite [`src/data/profile.ts`](src/data/profile.ts):

- `name`, `role`, `headline`, `intro`, `about`: textos da Home.
- `photo`: foto da Hero, importada de `src/assets/images/`. Funciona melhor com fundo transparente (PNG ou WebP); a foto atual é `victor.webp`, recortada a partir de `victor-original.jpg`.
- `interests`, `stack`, `skills`: seção "Sobre mim".
- `links.github`, `links.linkedin`, `links.email`: rodapé. Links vazios (`''`) não aparecem.

Textos com `provisional: true` exibem o selo **"Texto provisório"**. Depois de escrever o texto definitivo, apague o `provisional: true`.

---

## Publicar no GitHub Pages

O deploy é automático, pelo workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

1. Crie um repositório no GitHub (por exemplo `hub-profissional`) e envie o projeto:

   ```bash
   git init
   git add .
   git commit -m "Hub Profissional"
   git branch -M main
   git remote add origin https://github.com/<seu-usuario>/<seu-repositorio>.git
   git push -u origin main
   ```

2. No GitHub, abra **Settings → Pages** e, em **Build and deployment → Source**, escolha **GitHub Actions**.
3. Pronto: a cada `push` na branch `main`, o site é gerado e publicado. Acompanhe na aba **Actions**.
4. O endereço fica em `https://<seu-usuario>.github.io/<seu-repositorio>/`.

### Como as rotas e o caminho base funcionam

- O site usa **HashRouter**: as rotas ficam depois do `#` (`/#/projetos/meu-app`). O GitHub Pages sempre entrega o mesmo `index.html`, então não há erro 404 ao recarregar a página ou abrir um link direto.
- O `base` do Vite ([`vite.config.ts`](vite.config.ts)) vem da variável `BASE_PATH`. O workflow define `/<nome-do-repositorio>/` sozinho (ou `/` para repositórios `usuario.github.io`).
- Sem `BASE_PATH`, o build usa caminhos relativos (`./`), que funcionam em qualquer subpasta.

Para gerar o build manualmente com um caminho específico:

```bash
BASE_PATH=/meu-repositorio/ npm run build
```

---

## Estrutura

```text
src/
├── assets/icons/        Ícones de marca (GitHub, LinkedIn)
├── components/
│   ├── home/            Seções da Home (Hero, Destaques, Sobre)
│   ├── layout/          Header, Sidebar, Overlay, Footer, PageContainer, AppLayout
│   ├── navigation/      NavigationItem (itens do menu)
│   ├── projects/        Card, Grid, Busca, Filtro, Galeria, Hero, Sugestões, Tecnologias, Links...
│   └── ui/              Button, Badge, GlassCard, SectionTitle, FloatingElement...
├── data/
│   ├── projects.ts      ← cadastro de projetos e categorias
│   └── profile.ts       ← seus dados pessoais e links
├── hooks/               useSidebar, useScrolledPast, useDocumentTitle
├── pages/               Home, Projects, ProjectDetails, NotFound
├── styles/              variables.css (tokens), globals.css, animations.css
├── types/               Tipos de Project e Profile
└── utils/               Consultas de projetos, resolução de imagens, rolagem
```

### Identidade visual

Cores, sombras, raios, espaçamentos, tipografia e tempos de animação ficam em [`src/styles/variables.css`](src/styles/variables.css). Os componentes usam essas variáveis, então mudar um token muda o site inteiro.

### Acessibilidade e desempenho

- HTML semântico, link "Pular para o conteúdo", foco visível e navegação por teclado (o menu fecha com <kbd>Esc</kbd>; a galeria troca de imagem com as setas).
- Respeita `prefers-reduced-motion`.
- Imagens com *lazy loading*, fontes auto-hospedadas (sem requisições a terceiros) e animações feitas só com `transform` e `opacity`.
