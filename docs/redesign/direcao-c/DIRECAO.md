# Direção C: Ritmo

**Conceito.** O site usa a gramática do RiffRush (pistas, notas, linha de acerto, combo) como estrutura editorial, e não como decoração. Quatro trilhos finos formam a grade de 4 colunas da página, e cada seção é uma "faixa" de um setlist: dá personalidade de quem fez um jogo sério sem deixar o conteúdo esperando.

## Por que funciona para o Vitor
- **Recrutador, 5 s no celular:** selo verde "formando dez/2026 · aberto a vagas júnior", nome grande, cargo com .NET/React/SQL Server, dois CTAs. Logo abaixo, 4 provas numéricas. Nada anima antes de ser lido.
- **Tech lead no desktop:** o RiffRush abre como estudo de caso curto (síntese, 4 métricas, 3 decisões de arquitetura, stack, Jogar/Código/Post). O "setlist" no hero leva direto a cada projeto. Ele percebe consistência de sistema (tokens, grade), que é o que se espera de um full stack.
- O tema do jogo diferencia sem infantilizar: vermelho de sinal vindo do logo, sem neon, sem 3D.

## Paleta
| Token | Claro | Escuro |
|---|---|---|
| `--bg` | #F5F2EC (papel quente) | #111014 |
| `--surface` | #FFFFFF | #1A181F |
| `--line` | #DDD6CA | #2D2933 |
| `--text` | #17141A | #EEEBF1 |
| `--text-2` | #4A4450 | #C9C4CF |
| `--muted` | #5F5866 | #A49EAB |
| `--accent` | #C0281A (texto branco) | #FF5C47 (texto #140C0B) |
| `--stage` (palco fixo do jogo e CTA) | #15121A | #15121A |
| `--focus` | #0B57D0 | #8AB4FF |

Todos os pares de texto passaram em AA (auditoria automática nos dois temas). O claro tem identidade própria: papel quente, tinta grafite e o palco escuro como contraponto.

## Tipografia
- **Archivo** expandida (wdth 112–125, 800–850): títulos, números das métricas. Lembra placar sem ser "gamer".
- **IBM Plex Sans** 400/500/600: leitura.
- **JetBrains Mono** 12px: metadados, chips, rótulos de faixa.
- Escala: 12 / 14 / 16 / 18 / 22 / clamp(28–40) H2 / clamp(42–84) H1. Texto corrido limitado a 60–68ch.

## Grid e espaçamento
Container 1160px, 4 colunas (os trilhos), gutter 24px. Espaçamento base 4 (4, 8, 12, 16, 24, 32, 48, 64, 96). Seções a 96px no desktop e 64px no celular. No celular só os trilhos externos aparecem.

## Páginas internas
- **Lista de projetos:** setlist completo em tabela/linhas (nº, nome, tipo, stack, prova, ano), com filtro por stack em chips mono. Arquivo de curso numa faixa recolhida no fim.
- **Estudo de caso:** palco com mídia no topo, depois uma coluna de leitura de 68ch com índice lateral fixo, cujos itens acendem como notas conforme a leitura avança (o combo da barra superior). Blocos: problema, minha parte, arquitetura (diagrama), decisões descartadas, resultado/limites.
- **Eventos:** linha do tempo vertical sobre um trilho, cada evento uma "nota" com foto 4:3 e 2 linhas.

## Microinterações
- Barra de progresso de leitura de 3px no topo (o "combo").
- Card: no hover ou no foco, uma nota cai até a linha de acerto e ela acende. Funciona no teclado (`:focus-within`).
- Easter egg: D F J K acendem os 4 trilhos, notas caem e um contador de combo aparece. Interruptor no rodapé (salvo em localStorage), escondido em telas de toque e sem animação com `prefers-reduced-motion`.
- Botão "Copiar e-mail" com confirmação em `aria-live`.

## Prós e contras
**Prós:** memorável e coerente com o projeto principal; carrega rápido (CSS puro, 3 fontes); conteúdo inteiro visível sem JS; a grade de trilhos organiza o layout de verdade.
**Contras:** a identidade fica ligada ao RiffRush (se o projeto principal mudar, a metáfora perde força); fonte expandida pede cuidado com títulos longos no celular; o vermelho do acento lembra erro se for usado em excesso (regra: só CTA primário, marcadores e números).

## Esforço para portar (Angular 16, CSS puro)
Cerca de **3 a 4 dias**:
- Tokens em `styles.css` + `theme-toggle` (troca `data-tema`): 0,5 dia.
- `header` (menu mobile), `footer` (interruptor do easter egg): 0,5 dia.
- `profile-card` vira hero + setlist; `featured-projects` ganha a variante "destaque" e os cards com nota: 1 dia.
- `experience-tabs` vira lista aberta (remove as abas e o scroll): 0,5 dia.
- `timeline` (eventos), seção "Como eu trabalho" e CTA de contato: 0,5 dia.
- Trilhos de fundo e easter egg num componente/diretiva isolado, com verificação e QA de acessibilidade nos dois temas: 0,5–1 dia.
