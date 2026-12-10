# Direção A: "Perfil de engenheiro"

**Conceito.** Um perfil de produto denso e escaneável, com a voz de um terminal: sans legível para ler, mono para os metadados, um único acento âmbar. Parece uma ficha técnica bem diagramada, não um template.

## Por que funciona para o Vitor
- **Recrutador (5 s, celular):** nome, cargo, selo "formando dez/2026 · aberto a júnior" e dois botões grandes antes de rolar. A ficha `perfil.md` responde "onde está, o que usa, o que procura" sem ler parágrafo.
- **Tech lead (desktop):** o RiffRush abre com arte, 4 métricas e 3 decisões de arquitetura (motor Rust/WASM, Durable Objects, API hexagonal). Cada card traz um número verificável e o link do caso. "Como eu trabalho" mostra *onde ver* cada hábito: prova, não adjetivo.
- O mono sinaliza engenharia sem cansar: fica só em metadados, rótulos e números.

## Paleta (tokens)
| Token | Claro | Escuro |
|---|---|---|
| `--bg` | `#f6f5f1` | `#0d0e11` |
| `--surface` | `#ffffff` | `#15171c` |
| `--surface-2` | `#efede7` | `#1c1f25` |
| `--text` | `#16171b` (16,4:1) | `#ebe9e4` (15,9:1) |
| `--muted` | `#5a5c63` (6,1:1) | `#a1a3ab` (7,1:1) |
| `--line` | `#dedbd3` | `#262930` |
| `--accent` | `#a34a00` (5,4:1; branco sobre ele: 5,9:1) | `#f2a93b` (9,7:1; texto `#0d0e11` sobre ele) |
| `--media-bg` | `#15111a` (fundo da arte do jogo) | igual |

O âmbar vem dos personagens do RiffRush e foge do azul/roxo genérico.

## Tipografia
- **IBM Plex Sans** (400/500/600/700) no corpo e títulos; **IBM Plex Mono** (400/500) em metadados, tags, números de seção, atalhos.
- Escala: 12 / 14 / 16 / 18 / 20 / 24 / 32 / display `clamp(40px → 64px)`. Corpo 16px, line-height 1,6, textos corridos em `68ch`.

## Grid e espaçamento
Container 1120px, padding 24px (16px no celular). Escala 4-8-12-16-24-32-48-64-96. Hero 1,45fr/1fr; projetos = 1 destaque largo + grade de 3; experiência 280px + bullets. Quebras: 1080, 960, 760, 560.

## Páginas internas
- **Lista de projetos:** mesma grade de cards, com filtro por stack em chips mono e atalho `/` para buscar. "Arquivo" (projetos de curso) em lista compacta tipo `ls -l`: nome, ano, stack, link.
- **Estudo de caso:** coluna de 68ch com sumário lateral fixo (`problema / minha parte / arquitetura / resultado / limites`), ficha mono no topo (equipe, papel, período, stack, links) e diagramas em blocos de borda fina. Métricas no mesmo componente `metrics` da home.
- **Eventos:** linha do tempo vertical com data mono à esquerda, foto 4:3 e 2 linhas de texto; reaproveita o `timeline`.

## Microinterações
Cursor piscando no logo; ponto pulsante no selo; atalhos `1-4` (seções, com foco no título), `T` (tema), `C` (copiar e-mail, com toast e `aria-live`), `?` (diálogo de atalhos). Indicador da seção ativa na navegação. Cards sobem 2px no hover. Tudo desligado com `prefers-reduced-motion`; dicas de teclado escondidas em telas touch.

## Prós e contras
- **Prós:** leitura em 5 s; muita prova por pixel; acessível (AA, foco visível, skip link); fácil de manter; identidade de dev sem gimmick.
- **Contras:** menos memorável que uma direção criativa; a densidade pede revisão de texto constante; os atalhos são um detalhe que a maioria dos recrutadores não vai usar; o tom âmbar no claro (`#a34a00`) é mais sóbrio que no escuro.

## Esforço para Angular 16 (CSS puro)
**~3 a 4 dias.** Tokens em `styles.css` (`:root` + `[data-theme]`), o `theme-toggle` só troca o atributo. Mapeamento: `header` (nav + atalhos via `HostListener`), `profile-card` (ficha `perfil.md`), `featured-projects` (destaque + grade de 3), `experience-tabs` vira lista aberta (sai a aba/scroll), `timeline` (eventos), `footer`. Novos: faixa de provas, "Como eu trabalho", CTA com copiar (Clipboard API). `my-projects` herda o card. Nada exige biblioteca.
