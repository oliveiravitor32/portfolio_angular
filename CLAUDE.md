# Portfólio (Angular) — regras para o Claude Code

Responda sempre em **português do Brasil**.

## Regras de design

Design system "Ritmo" (direção C): tokens, base e componentes globais em
`src/styles.css`; referência visual em `docs/redesign/direcao-c/index.html` e
decisões em `docs/redesign/ESPECIFICACAO.md` (seção 5).

- **Use os tokens, não valores soltos.** Cores: `--bg`, `--bg-2`, `--surface`,
  `--line`, `--text`, `--text-2`, `--muted`, `--accent`, `--on-accent`, `--stage`,
  `--ok`, `--focus`. Espaço: `--s-1` a `--s-9` (4 a 96px). Tipos: `--t-xs` a
  `--t-hero`. O bloco "compat" no fim do `styles.css` só existe até as páginas
  antigas serem refeitas; código novo não usa `--text-primary`, `--sp-*` etc.
- **Tema pelo atributo `data-theme="light|dark"` no `<html>`**, controlado pelo
  `ThemeService` (o script do `index.html` aplica o tema salvo antes da pintura).
- **Fontes:** Archivo expandida (títulos e números), IBM Plex Sans (leitura),
  JetBrains Mono (metadados, chips, rótulos, atalhos; classe `.mono`).
- **Vermelho (`--accent`) só no CTA primário, marcadores e números.** Nunca em
  blocos grandes nem em texto corrido.
- **Linhas de texto com cerca de 70 caracteres.** Regra global `max-width:
  var(--medida)` (68ch) em `p`, `li`, `dd`, `blockquote` e títulos; colunas de
  leitura usam o mesmo token.
- **Nenhuma fonte menor que 12px** (`var(--t-xs)`). Chips (`.chip`/`.tech-chip`)
  e metadados em 12px; descrições em 14px (`var(--t-sm)`); corpo em 16px.
- **Cantos:** `--raio` (6px) em botões, chips e fotos; `--raio-lg` (10px) em cards.
  Formas redondas só nas notas, no selo de disponibilidade e no spinner.
- **Componentes globais:** `.wrap`, `.btn` (`--prim`, `--sec`, `--fantasma`, `--sm`),
  `.btn-icone`, `.chip`, `.secao` + `.secao__cab` + `.faixa`, `.pontos`, `.card`
  (com `.acerto` e `.nota`), `.link-seta`, `.sr-only`, `.skip`.
- **Acessibilidade:** foco visível (`--focus`), área de toque de 44px, contraste
  AA nos dois temas, sem rolagem horizontal em 375px. `prefers-reduced-motion`
  desliga trilhos animados, notas e transições; o easter egg (trilhos D F J K,
  `RailsComponent` + `EasterEggService`) some em telas de toque. Nenhum conteúdo
  fica escondido atrás de animação.

## Carregamento

- **Conteúdo que demora (README do GitHub, imagens externas) mostra o
  spinner (`.spinner`) até estar pronto.** Motivo: sem isso o texto aparece
  solto, sem as imagens que dão contexto, e quando elas chegam a página dá um
  "empurrão" (layout shift), o que atrapalha a leitura. Espere as imagens
  carregarem (com um limite de tempo) antes de exibir, ou reserve o espaço
  delas.

## Fluxo

- Só faça commit quando o autor pedir.
- Conteúdo fica em `src/app/data/*.ts`; páginas e componentes leem pelo `DataService`.
