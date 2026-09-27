# Changelog

## 2026-09-27 - Correção de 28 das 30 vulnerabilidades de dependência (Dependabot)

Após o merge do `guebly-watermark` para dentro do monorepo, o GitHub reportou 30 alertas
de dependência (1 crítica: `tar`). Todas as 30 eram do lado npm (hub React/Vite) — nenhuma
no `apps/watermark-desktop/requirements.txt` (Python).

- `npm audit fix` (sem `--force`) resolveu 7 pacotes sem risco: `baseline-browser-mapping`,
  `browserslist`, `nanoid`, `postcss`, `postcss-selector-parser`, `protobufjs`, e a crítica
  `tar` (todos dentro do range semver já aceito pelo `package.json`).
- `react-router-dom` `^6.28.0` → `^7.18.4`: uso no repo é 100% declarativo (`BrowserRouter`,
  `Routes`, `Route`, `Link`, `Outlet`, `useNavigate`), sem data routers/loaders — upgrade
  compila e builda sem nenhuma mudança de código.
- `jspdf` `^2.5.1` → `^4.2.1` (via `^3.0.4` intermediário para confirmar): changelog oficial
  do jsPDF confirma "no other breaking changes" tanto no v3.0.0 quanto no v4.0.0; resolve o
  `dompurify` desatualizado (dependência opcional do jsPDF) e uma leva de CVEs próprias do
  jsPDF (path traversal, PDF/AcroForm injection) que só apareceram no `npm audit` local após
  o bump — não estavam nos 30 alertas originais do Dependabot.
- `vite` `^5.4.11` → `^6.4.3` + `@vitejs/plugin-react` `^4.3.0` → `^5.2.0`: bump mínimo
  necessário (a própria advisory do esbuild é corrigida já na última 6.x); pular direto pro
  vite 8 via `npm audit fix --force` exigiria também Rolldown/oxc no plugin-react e um salto
  de 3 majors sem necessidade.
- Build (`tsc && vite build`) e todos os chunks/rotas gerados sem erro após as mudanças.

**Pendência deliberada (não corrigida):** `sharp` (via dependência opcional do
`@huggingface/transformers`, usado no `whisper.worker.js` do ZapTranscriber). A correção
exige `@huggingface/transformers` `^3.4.1` → `4.3.0`, um rewrite maior (novo backend WebGPU
nativo, reexport de modelos ONNX) que pode mudar o comportamento de carregamento/quantização
(`dtype: "q8"`) do pipeline de transcrição — feature que já teve um bug de produção corrigido
recentemente (worker 503/trava, ver entrada de 2026-08-24). `sharp` é dependência opcional
Node-only da lib e não roda no bundle de navegador (app é 100% client-side, sem backend), então
o risco real de exploração em produção é baixo. Fica registrado como pendência para avaliação
separada, sem forçar upgrade cego numa feature frágil.

## 2026-09-07 - Documentação atualizada

Documentação atualizada: README com stack real, URL de acesso e instruções de setup.
Removido comentário de teste (probe) deixado no fim do README.

## 2026-08-24 - Fix: ZapTranscriber com whisper.worker 503 e trava de 20s+ ao trocar idioma/modelo

- **`nginx.conf`** — `location /assets/` definia seu próprio `add_header
  Cache-Control`, o que descarta silenciosamente (regra de herança do nginx)
  os `add_header` de `Cross-Origin-Opener-Policy` / `Cross-Origin-Embedder-Policy`
  / `X-Content-Type-Options` herdados do `server{}`. Resultado: todo asset em
  `/assets/` (inclusive `whisper.worker-*.js`) ia pro navegador sem COEP.
  Como a página é cross-origin-isolated (COEP: require-corp), o Chrome recusava
  instanciar o Worker cujo script não carregava o mesmo COEP — reproduzido em
  `transcritor.guebly.com.br` como 503 no worker + trava de 20s+ ao clicar em
  idioma ("English") ou modelo ("Tiny"). Corrigido redeclarando os 3 headers
  explicitamente dentro do `location /assets/`.

## 2026-06-29 - 6 novas ferramentas + lazy-loading + cross-links

- **6 ferramentas novas:** JSON Formatter (`/json-formatter`), Gerador de Senhas
  (`/password-generator`, entropia + crypto), Color Studio (`/color-studio`,
  HEX/RGB/HSL + paleta), Encoders (`/encoders`, Base64/URL UTF-8), Contador de
  Palavras (`/word-counter`) e Gerador de QR Code (`/qr-code`, lib `qrcode`).
  Total: **10 ferramentas**.
- **Lazy-loading das rotas** (`App.tsx` com `React.lazy` + `Suspense`): cada
  ferramenta vira um chunk próprio. O bundle inicial caiu de ~872 kB para ~193 kB
  (o WASM do Whisper/ZapTranscriber só carrega ao abrir a ferramenta).
- **Home:** novos cards (atalhos de teclado 1–0), contagem "10 ferramentas" e nova
  seção **"Mais da Guebly"** com links para Sign, Propostas e Calendar.
- **Dependência:** `qrcode` + `@types/qrcode`.

## 2026-06-09 - Responsividade completa, correções de português e open-source

- **ReadmePdf.tsx** — layout de dois painéis colapsável em coluna única no mobile (< 768px), "chars" → "caracteres"
- **ZapTranscriber.tsx** — settings grid colapsa para 1 coluna no mobile, feature bar vertical no mobile, stats bar com overflow-x, "Salve no dispositivo" → "Salve para o dispositivo", "chars" → "caracteres"
- **TextFormatter.tsx** — output panel header com flex-wrap, input/output com border-bottom no mobile, "chars" → "caracteres"
- **InstaPreview.tsx** — sidebar fixa no mobile começa abaixo do topbar (`top-[54px]`)
- **Sidebar.tsx** — largura `w-screen` no mobile (largura completa da tela)
- **Home.tsx** — stats bar com overflow-x para não vazar em telas pequenas
- **LICENSE** — arquivo MIT adicionado
- **CONTRIBUTING.md** — guia de contribuição adicionado
- **package.json** — campos `description`, `homepage`, `author`, `license`, `repository`, `bugs`, `keywords` adicionados
- **.gitignore** — entradas `.env*`, `.vscode/`, `*.log`, `Thumbs.db`, `*.tsbuildinfo` adicionadas
- **.github/** — templates de issue (bug/feature) e PR adicionados

## 2026-06-09 - Melhorias visuais: ZapTranscriber e README to PDF

- **ZapTranscriber.tsx** — dot grid de fundo + blobs de luz, feature pills convertidos em barra horizontal com divisórias (padrão unificado), feature cards (Privado/Rápido/Gratuito) convertidos de grid 3×1 para linha horizontal com ícones lado a lado
- **ReadmePdf.tsx** — dot grid de fundo + blobs de luz, estatísticas do editor com ícones (AlignLeft/Bold/List)

## 2026-06-09 - Redesign premium da Home

- **Home.tsx** — logo com anel gradiente IG, stats bar horizontal com divisórias, número decorativo gigante em cada card, badge de atalho de teclado colorido com a cor da ferramenta, sombra padrão nos cards

## 2026-06-09 - Redesign geral: Home, TextFormatter, Layout + correção de logo

- **Home.tsx** — interface simplificada e mais premium: cards com linha superior colorida por ferramenta (2px), ícone em container com a cor de acento da ferramenta, tags coloridas por ferramenta, CTA "Abrir →" colorido, separador de seção com label, stat pills com ícones (Layers/Globe/Lock/Github), linha IG gradient 2px no topo da navbar
- **TextFormatter.tsx** — tabs de plataforma com cores de marca no estado ativo (LinkedIn azul, Instagram vermelho, WhatsApp verde), dot grid de fundo, ícone FileText no cabeçalho do painel de entrada, ícone de plataforma colorido no cabeçalho de saída
- **Layout.tsx** — linha de gradiente aumentada para 2px, gradiente IG completo com 5 stops
- **DesktopPreview.tsx** — corrigido logo externo quebrado (`guebly.com.br/guebly.png`) → `/logo-64.png`

## 2026-06-09 - Redesign completo do README to PDF

- **ReadmePdf.tsx** — nova UI: painéis com headers icônicos, seletor de temas coloridos por acento, plataformas com cores individuais (LinkedIn azul / Instagram rosa / WhatsApp verde), syntax tags com hover inline, upload dropzone com glow ring, botão PDF com glow de acento, dot-switcher de tema no rodapé, logo local `/logo-64.png` no rodapé do PDF

## 2026-06-09 - Redesign completo do ZapTranscriber

- **ZapTranscriber.tsx** — nova UI: hero com ícone Mic e glow, cards de configuração lado a lado, dropzone com ícones lucide, queue cards com barra de progresso no topo, botões de ação com ícones lucide (Copy/FileText/Subtitles), feature pills com cores individuais por categoria

## 2026-06-09 - Redesign completo do InstaPreview + correção de logo + botão voltar

- **InstaPreview.tsx** — fundo com dot grid duplo (escuro/claro), glow radial IG, controles flutuantes com pill backdrop-blur, toggles com ig-gradient no estado ativo, rodapé com linhas gradiente flanqueando link
- **Topbar.tsx** — linha ig-gradient 2px no topo, botão "Voltar" com ArrowLeft + logo local, ícone IG em container ig-gradient, agrupamento visual dos botões de sessão/export
- **Sidebar.tsx** — logo no rodapé com borda ig-gradient + logo local `/logo-64.png`

## 2026-06-09 - Correção de dark/light mode em todas as páginas

- **ReadmePdf.tsx** — `ToastStack` corrigido: fundo do toast agora é tema-aware (dark `rgba(20,20,20,0.95)` / light `rgba(255,255,255,0.97)`)
- **InstaPreview.tsx** — corrigido conflito de classes CSS: ao aplicar tema, remove corretamente `light-tool` ou `dark`; ao sair da página, restaura o tema global (`guebly-theme`) para não quebrar outras ferramentas
- **Home.tsx** — redesenho completo com `c` color object para dark/light, todos os hardcodes removidos

## 2026-06-09 - Redesign premium da UI/UX

- **Home.tsx** — redesenho completo: navbar topo (logo + badge "tools" + GitHub), hero com logo 80px + gradiente no título, 4 cards 2x2 com atalhos de teclado (1/2/3/4), animações de hover com glow colorido, rodapé minimalista "by Guebly"
- **Layout.tsx** — adicionada linha de 1px com gradiente IG no topo, toolname com estilo pill/badge, toggle de tema ligeiramente maior (w-9 h-9) e mais visível, link de volta mais refinado
- **TextFormatter.tsx** — redesenho do layout: seletor de plataforma como 3 abas pill side-by-side (LinkedIn/Instagram/WhatsApp), split de dois painéis ENTRADA/SAÍDA com labels claros, badge de status ATUALIZADA/DESATUALIZADA, controles de divisão movidos para o rodapé do painel de saída
- **ReadmePdf.tsx** — layout full-height dividido em dois painéis: esquerdo com upload (área dashed), stats pills (palavras/chars/linhas), textarea e syntax tags; direito com abas Preview/Social/HTML, seletor de tema como botões pill, botão exportar PDF fixo no rodapé
- **ZapTranscriber.tsx** — hero com ícone de microfone grande, dropzone maior e mais convidativa com ícone 72px, badges de features com estilo pill, barra de progresso com gradiente e glow
- **index.css** — melhorado font-size e line-height base, adicionada classe `.kbd` para badges de teclado, adicionada `.tool-header`, corrigido `html.light-tool body { background: #f4f6f9 }`

## 2026-06-09 - Versão inicial do hub unificado

- Criado projeto `guebly-tools` com React 18 + Vite + TypeScript + Tailwind CSS v3
- Adicionada página Home com grid de 4 ferramentas em dark mode (#0a0a0a)
- Integrado **InstaPreview**: simulador de feed do Instagram com drag & drop, exportação PNG/PDF, templates, sessão localStorage, temas IG light/dark, modo apresentação, análise de paleta de cores
- Integrado **ZapTranscriber**: transcrição local de áudio/vídeo com Whisper AI via Web Worker, suporte a múltiplos arquivos, download .txt e .srt
- Integrado **Text Formatter**: formatação Markdown para WhatsApp (negrito/itálico real), LinkedIn e Instagram (modo compatível), divisão em blocos por tamanho
- Integrado **README to PDF**: editor Markdown com live preview, 3 temas PDF (Terminal/Premium/Minimal), formatador social, exportação via `window.print()`
- Configurado `vercel.json` com SPA rewrites e headers CORS para SharedArrayBuffer
- Configurado `vite.config.ts` com Web Worker ES module, excludes do @huggingface/transformers e headers CORS de dev
- Deploy em produção na Vercel: https://tools-guebly.vercel.app
- Domínio configurado: tools.guebly.com.br (aguardando propagação DNS Cloudflare)
- SSO Protection desativada (app público / open source)
- Corrigida ordem do @import Google Fonts antes das diretivas Tailwind
- Repos originais arquivados: guebly-insta-preview, guebly-zap-transcriber, guebly-text-formatter, guebly-readme-to-pdf

## 2026-06-09 - Suporte a tema claro/escuro (light/dark mode)

- Criado `src/contexts/ThemeContext.tsx` com ThemeProvider, toggle e persistência em localStorage (`guebly-theme`)
- `main.tsx`: envolvido App com ThemeProvider
- `Layout.tsx`: adicionado botão de toggle sol/lua (Sun/Moon do lucide-react) na barra de navegação
- `index.css`: expandida paleta completa de variáveis CSS para `html.light-tool`; `html/body` agora usa `var(--bg)`; adicionados estilos de scrollbar para modo claro
- `ZapTranscriber.tsx`: tema local movido para dentro do componente, tornando-o reativo ao ThemeContext (paleta verde escura/clara)
- `TextFormatter.tsx`: cores hardcoded substituídas por variáveis CSS (`var(--bg)`, `var(--text)`, `var(--border)`, etc.)
- `ReadmePdf.tsx`: estilos refatorados com funções que aceitam `isDark` para suportar ambos os modos
- `Home.tsx`: adicionado separador `border-top` no rodapé

## 2026-06-09 - Melhoria de UI/UX e identidade visual

- Adicionada logo oficial da Guebly (guebly.png 1024x1024) na pasta public
- Geradas versões otimizadas: logo-192.png (14KB), logo-64.png (3KB), favicon.png (1KB)
- Home.tsx: substituído placeholder "G" pela logo real da Guebly (logo-192.png)
- Home.tsx: melhorias visuais — cards com hover colorido por ferramenta, badges atualizados, footer com link GitHub + logo
- Layout.tsx: adicionada logo (logo-64.png) na barra de navegação de todas as ferramentas
- index.html: favicon atualizado para logo da Guebly, adicionadas meta tags Open Graph e Twitter Card completas
