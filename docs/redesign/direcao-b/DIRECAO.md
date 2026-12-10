# Direção B: Editorial de estudos de caso

**Conceito.** O portfólio é diagramado como uma revista técnica: cada projeto vira uma matéria, com imagem grande, título forte, linha fina e números em destaque. O RiffRush é a matéria de capa e o TCC é a segunda matéria; o restante entra como "notas curtas".

## Por que funciona para este candidato
- **Recrutador, nos primeiros 5 s:** nome, cargo e uma frase de valor em serifa grande, com o selo "Formando em dez/2026 · aberto a vagas júnior" e dois botões. Logo abaixo vem a faixa de provas (B2B, 0→1, 1.100+, 304), legível de relance. A sensação é de seriedade e acabamento, sem parecer site de designer.
- **Tech lead:** encontra os números de engenharia (testes, concorrência, commits), a decisão central de cada projeto (motor Rust único com rejulgamento do replay, MQTT com TLS) e stack em mono. Cada matéria funciona como resumo de um estudo de caso.
- A mídia é o centro, o que separa a proposta do minimalismo tipográfico que depende de reputação.

## Paleta (tokens)
| Token | Claro | Escuro |
|---|---|---|
| `--paper` | #F4F1EA | #131210 |
| `--paper-2` | #EBE6DA | #1C1A17 |
| `--ink` | #17150F | #ECE6DA |
| `--ink-2` | #3B372F | #CFC8BA |
| `--muted` | #5A554B (6,6:1) | #A9A397 (7,4:1) |
| `--rule` | #CFC8B8 | #3A362F |
| `--accent` | #B3361A, vermelho de gráfica (5,4:1) | #F08A5D (7,5:1) |
| `--focus` | #1F4FD1 | #8AB4FF |

Um único acento, usado em números, capitulares e no sublinhado dos links. O CTA final inverte papel e tinta.

## Tipografia
- **Fraunces** (serifa de display, eixo óptico 144) para títulos, números e linhas finas em itálico.
- **IBM Plex Sans** no texto (17px, entrelinha 1,6, medida de 68ch).
- **IBM Plex Mono** em metadados, tags e legendas (13px).
- Escala 1,25 com `clamp()`: 13 / 15 / 17 / 20 / 24-32 / 32-52 / 38-84px; os números infográficos vão de 40 a 68px.

## Grid e espaçamento
Grid de 12 colunas com 1200px de largura máxima, em proporções assimétricas: 8/3 no hero, 7/5 nos títulos da capa, 7/4 no corpo da capa e 5/6 no TCC. Espaçamento em base 8 (8, 16, 24, 32, 48, 72, 104). Fios de 1px separam blocos e fios de 3px abrem seções, no lugar de cards com sombra.

## Páginas internas
- **Lista de projetos:** sumário de revista. Linhas com número, título em serifa, linha fina e um número-chave, com miniatura à direita no desktop. Filtro por stack em mono. A seção "Arquivo" fica em lista compacta.
- **Estudo de caso:** abre como matéria longa, com imagem de capa, título, linha fina e faixa de métricas. Segue com o problema, minha parte, a arquitetura (diagrama), as decisões descartadas e os resultados. Uma coluna de 68ch, com box lateral fixo de ficha técnica (time, período, stack, links) e citações em destaque.
- **Eventos:** formato de fotorreportagem. Foto grande, legenda em mono e dois parágrafos, em ordem cronológica.

## Microinterações
Barra de leitura de 3px no acento, zoom de 1,5% na imagem de capa, seta do link que desliza 3px, botão de copiar e-mail com retorno por `aria-live` e alternância de tema sem piscar (script no `<head>`). Tudo é desligado com `prefers-reduced-motion`. Nada de conteúdo escondido atrás de animação de entrada.

## Prós
- Fica memorável sem truque, porque a mídia e os números fazem o trabalho.
- A hierarquia é muito clara e escala bem para páginas de estudo de caso.
- O tema claro tem personalidade própria (papel e tinta) e o escuro é tratado com o mesmo cuidado.

## Contras
- Depende de boas imagens. O Riftlytics ainda não tem captura e usa uma capa tipográfica provisória.
- A serifa de display pode soar "revista" demais para quem espera um visual dev clássico. A mono equilibra.
- A página fica longa no celular (a capa ocupa cerca de 3 telas). Mitigação: na lista do celular, mostrar só as métricas e os botões.
- São três famílias de fonte, cerca de 90 KB. Dá para reduzir com subset e `font-display: swap`.

## Esforço para portar para Angular 16 (CSS puro)
Cerca de **3 a 4 dias**. Os tokens vão para `styles.css` em `:root` e `[data-theme]`; o `theme-toggle` existente só precisa gravar `data-theme`.
- `header`: masthead com nav. Baixo.
- `profile-card`: hero com retrato e selo. Médio.
- `featured-projects`: componentes de matéria (capa, matéria, nota) alimentados por dados. Médio, é a maior parte.
- `experience-tabs`: troca as abas por uma lista aberta. Baixo.
- `timeline`: vira eventos. Baixo.
- `footer`: baixo.
- `my-projects`: sumário. Médio.
