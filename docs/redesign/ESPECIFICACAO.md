# Especificação do redesign

Documento de referência para implementar o novo portfólio. Tudo aqui foi decidido em 09/12/2026
a partir da avaliação (recrutador, tech lead, auditor técnico, redator), do benchmark
(`BENCHMARK.md`) e dos mockups (`direcao-a`, `direcao-b`, `direcao-c`).

## 1. Objetivo

Gerar contato para uma vaga **júnior full stack (.NET/React)**. Em 5 segundos o recrutador
entende quem é e o que procura; em 2 minutos o tech lead encontra um projeto com profundidade
de engenharia.

## 2. Decisões

| Tema | Decisão |
|---|---|
| Direção visual | **C "Ritmo"** como base. Do **A**: ficha `perfil.md` no hero e atalhos de teclado. Do **B**: tratamento editorial só nas páginas de estudo de caso. |
| Angular | Migrar do 16 para a versão estável atual **antes** do redesign, uma major por vez (`ng update`), em commits separados. Habilitar prerender. |
| Fluxo | Branch `redesign`, conferido pelo preview da Vercel. Commit só quando o Vitor pedir. |
| Destaques | RiffRush → TCC2 → Riftlytics → Leitor de PDF. Kanban Insights entra quando tiver demo. |
| Equipe | RiffRush: participou de todas as partes, destaque em **motor Rust/WASM** e **multiplayer/tempo real**. TCC: firmware, MQTT/TLS, nuvem e banco. Piolin: autor da v2.0 (IA do chefe, menus). |
| Antigos | Arquivo discreto no fim de `/projetos`, etiqueta "Curso". |
| Idioma | Só pt-BR agora; textos centralizados para traduzir depois. |
| CV | Usa o `resume.pdf` atual; revisão no fim do projeto. |
| ControlXRM | Pode mostrar tudo que já está em `experience-data.ts`. |
| Nomes | Não citar "Guitar Hero" nem "osu!": usar "jogo de ritmo". |

## 3. Mapa do site

```
/                                 Início
/projetos                         Setlist completo + Arquivo
/projetos/:slug                   Página do projeto (README do GitHub, já existe)
/projetos/:slug/estudo-de-caso    Estudo de caso (RiffRush, TCC, Leitor; depois Riftlytics)
/eventos                          Antigo /atividades (redirecionar)
/eventos/:slug                    Post do evento
**                                404 no novo estilo
```

## 4. Home, em ordem

1. **Header**: logo/nome, Projetos, Experiência, Eventos, Contato, tema. Menu mobile abaixo de 760px.
   Barra "combo" de progresso de leitura (3px) no topo.
2. **Hero**: selo, nome, cargo, frase de valor, apoio, CTAs. Ao lado (desktop) a ficha `perfil.md`
   com foto quadrada (raio pequeno), linhas chave:valor e links. No celular a ficha vem depois dos CTAs.
3. **Faixa de provas**: 4 itens.
4. **Projetos em destaque**: RiffRush largo (palco escuro com a arte, trilhos e linha de acerto,
   4 métricas, 3 decisões, Minha parte, Jogar/Código/Post) + 3 cards (TCC, Riftlytics, Leitor).
   Link "Ver todos os projetos".
5. **Experiência**: ControlXRM em bullets abertos (sem abas e sem scroll interno) + formação em
   uma linha (UNIP, formando dez/2026).
6. **Como eu trabalho**: 3 cartões, cada um com "onde ver".
7. **Eventos**: 1 evento compacto (Jornadas ICET 2026).
8. **Contato**: palco escuro, título, frase, botões Enviar e-mail / Copiar e-mail / Baixar currículo,
   e-mail visível como texto.
9. **Rodapé**: links, © 2026, interruptor do easter egg, crédito do template discreto (se ainda couber).

## 5. Design system

### Cores (tokens em `:root`, temas por atributo no `<html>`)

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `--bg` | #F5F2EC | #111014 | fundo |
| `--surface` | #FFFFFF | #1A181F | cards |
| `--line` | #DDD6CA | #2D2933 | bordas, trilhos |
| `--text` | #17141A | #EEEBF1 | texto principal |
| `--text-2` | #4A4450 | #C9C4CF | texto de apoio |
| `--muted` | #5F5866 | #A49EAB | metadados |
| `--accent` | #C0281A | #FF5C47 | só CTA primário, marcadores, números |
| `--on-accent` | #FFFFFF | #140C0B | texto sobre o acento |
| `--stage` | #15121A | #15121A | palco do jogo e do contato |
| `--ok` | verde do selo (definir com AA) | idem | selo de disponibilidade |
| `--focus` | #0B57D0 | #8AB4FF | anel de foco |

Regra: o vermelho nunca em blocos grandes nem em texto corrido, para não ler como erro.

### Tipografia
- **Archivo** expandida (wdth 112–125, peso 800): títulos e números de métrica.
- **IBM Plex Sans** 400/500/600: leitura.
- **JetBrains Mono** 400/500: metadados, chips, rótulos, atalhos.
- Escala: 12 / 14 / 16 / 18 / 22 / H2 `clamp(28px, 4vw, 40px)` / H1 `clamp(42px, 7vw, 84px)`.
- Corpo 16px, line-height 1,6, texto corrido em até 68ch. Nada abaixo de 12px.
- Auto-hospedar os pesos usados (subset latino) ou carregar só eles do Google Fonts.

### Grade e espaço
- Container 1160px, 4 colunas (os trilhos), gutter 24px. No celular só os trilhos externos.
- Espaçamento: 4, 8, 12, 16, 24, 32, 48, 64, 96. Seções: 96px desktop, 64px celular.
- Raio: 6px em cards e botões; foto 6px. Formas redondas permitidas só em notas, selo e spinner.
- Quebras: 1080, 760, 560.

### Componentes
| Componente | Situação |
|---|---|
| `header` | refazer: nav nova, menu mobile, barra combo, seção ativa |
| `theme-toggle` | adaptar ao atributo de tema; manter claro/escuro/sistema |
| `profile-card` | vira `hero` (texto + ficha `perfil.md`) |
| `proof-strip` | novo |
| `featured-projects` | refazer: variante destaque (RiffRush) + card com nota que cai no hover/foco |
| `experience-tabs` | vira `experience` (lista aberta) |
| `how-i-work` | novo |
| `timeline` / eventos | adaptar ao trilho vertical |
| `contact-cta` | novo, com Copiar (Clipboard API + `aria-live`) |
| `footer` | refazer, com interruptor do easter egg |
| `rail-background` + atalhos | diretiva/serviço isolado: trilhos, D-F-J-K, `1-4`, `T`, `C`, `?` |
| `my-projects` | vira setlist (tabela/linhas com filtro por stack) + Arquivo |
| `case-study` | layout editorial: palco com mídia, ficha mono, coluna 68ch, índice lateral que acende |

### Interações
- Barra combo de leitura no topo.
- Card: nota cai até a linha de acerto no hover e no foco (`:focus-within`).
- Easter egg D-F-J-K: acende trilhos e mostra combo. Desligável no rodapé (localStorage com try/catch),
  escondido em toque, desligado com `prefers-reduced-motion`.
- Atalhos: `1-4` seções (com foco no título), `T` tema, `C` copiar e-mail, `?` lista de atalhos.
- Nenhum conteúdo escondido atrás de animação.

## 6. Textos

### Hero
- Selo: **Formando em dez/2026 · aberto a vagas júnior**
- Nome: **Vitor Oliveira**
- Cargo: **Desenvolvedor Full Stack (estágio) · .NET, React e SQL Server**
- Frase: **Ajudo a transformar etapas feitas em planilhas e e-mails em produto web, com API em .NET, front-end em React e SQL Server.**
- Apoio: Na ControlXRM, atuo nas duas camadas de um novo catálogo de espaços comerciais para shoppings e aeroportos. Nos projetos pessoais, construo de jogos multiplayer em tempo real a IoT.
- CTAs: **Ver projetos** (primário) · **Baixar currículo**
- Ficha `perfil.md`: agora: estágio full stack na ControlXRM · formação: Ciência da Computação, UNIP (dez/2026) · stack: C#, .NET, React, SQL Server · procuro: vaga júnior full stack · local: São Paulo

### Faixa de provas
1. SaaS B2B em produção para aeroportos e shoppings
2. Novo produto do zero: API .NET + React
3. Jogo multiplayer open source com 1.100+ testes
4. TCC com 304 testes automatizados

### RiffRush (destaque)
- Título: **RiffRush**
- Síntese: Um jogo de ritmo que virou laboratório de sistemas em tempo real.
- Texto: Jogo de ritmo multiplayer para até 4 pessoas, na rede local ou online, com o celular como controle. Roda como app desktop, no navegador e no celular.
- Métricas: 1.100+ testes automatizados · 100+ jogadores simultâneos · 4 devs · 423 commits meus
- Decisões:
  1. **Um motor, dois lados**: escrito uma vez em Rust, roda em WebAssembly no jogo e no servidor, que rejoga cada partida ranqueada antes de liberar XP. Testes de paridade garantem o mesmo resultado nota por nota.
  2. **Tempo real na borda**: WebSocket sobre Cloudflare Workers com Durable Objects; cada sala tem o próprio estado e escala sozinha. Autenticação no handshake, nunca na URL.
  3. **API hexagonal em Rust**: regras de negócio isoladas do HTTP e do banco, login Google (OAuth2 + JWT), TDD do começo ao fim.
- Minha parte: participei de todas as camadas, com foco no motor do jogo em Rust/WASM e no multiplayer em tempo real.
- Stack: Rust · WebAssembly · React 19 · Tauri 2 · Cloudflare Workers · PostgreSQL
- Links: Jogar (riffrush.com.br) · Código (github.com/lucasherrerods/riffrush) · Post (linkedin.com/feed/update/urn:li:activity:7521243373459091456/)

### Cards
- **Iluminação pública adaptativa (TCC)**: Prova de conceito para São Paulo: o movimento da via define a luz de cada poste, sem ficar abaixo da norma. Fiz firmware ESP32, MQTT com TLS, nuvem e banco. Prova: 304 testes · 0 violações da NBR 5101. Tags: C++ (ESP32) · MQTT · PostgreSQL. Links: Demo · Código · Estudo de caso.
- **Riftlytics**: App full stack em produção que analisa jogadores de League of Legends e usa IA para gerar insights de desempenho e compatibilidade de duo. Prova: ~40 testes · CI. Tags: Next.js · PostgreSQL · IA. Links: Demo · Código. Imagem: print da tela principal (capturar).
- **Leitor de PDF customizável**: Cores, fontes (até OpenDyslexic) e espaçamento ajustáveis, com modo ebook. pdf.js em Web Worker e renderização preguiçosa: 272 páginas abrem sem processar tudo. Tags: React · TypeScript · pdf.js. Links: Demo · Código · Estudo de caso.

### Experiência: ControlXRM · Estágio full stack · abr/2026 – hoje
- Integro o time reduzido que constrói do zero um catálogo sob demanda de espaços comerciais, com API em .NET e front-end em React, atuando nas duas camadas.
- Participo do fluxo de captação dentro da aplicação: análise dos espaços, envio de documentos e geração da proposta de loja, que dá origem ao contrato.
- Contribuo com login compartilhado via Redis entre aplicações, multi-tenant e acesso sem senha por código enviado por e-mail.
- Evoluo e corrijo funcionalidades do SaaS B2B principal (C#, .NET, Razor, SQL Server), usado por operadores de aeroportos e shoppings, em Scrum.
- Tags: C# · .NET · React · Razor · SQL Server · Redis · AWS · Scrum

### Como eu trabalho
1. **Especificação antes do código**: escrevo casos de uso e registro decisões antes de implementar, para que qualquer pessoa entenda o porquê. Onde ver: Organizador de Arquivos (11 ADRs), TCC.
2. **Privacidade como requisito**: o dado do usuário não sai da máquina sem motivo. Onde ver: Leitor de PDF, Kanban Insights.
3. **Decisões e limites declarados**: cada escolha com a alternativa descartada, inclusive o que não funcionou. Onde ver: estudo de caso do Leitor, TCC (hipótese não sustentada publicada).

### Eventos
- **Jornadas de Tecnologia 2026 (ICET)**: apresentei o The Fallen Piolin no estande com o time. Link para o post.

### Contato
- Título: **Tem uma vaga ou um projeto em .NET e React?**
- Frase: Mande uma mensagem e eu explico qualquer projeto desta página em detalhe.
- Botões: Enviar e-mail · Copiar e-mail · Baixar currículo. E-mail visível: oliveiravitor327@gmail.com

### Nomes de seção
- "Projetos principais" → **Projetos em destaque**; "ver mais." → **Ver todos os projetos**
- "Atividades" → **Eventos**

## 7. SEO, performance e acessibilidade (critérios de aceite)

- Prerender de todas as rotas estáticas; `title`, `description`, `og:*`, `twitter:card` e `canonical` por rota.
- `og:image` 1200×630 global e uma por destaque.
- `robots.txt`, `sitemap.xml`, favicon PNG 180px, manifest.
- Cache `immutable` para bundles e `/assets` (`vercel.json`).
- Imagens em WebP com `width`/`height`, `srcset` e lazy fora da primeira tela. Home abaixo de 500 KB.
- Contraste AA nos dois temas; foco visível; skip link; h1 por página e hierarquia sem pulos;
  `aria-controls` onde houver abas; área de toque de 44px; foco vai para o h1 na troca de rota.
- Sem rolagem horizontal em 375px; testado em 375, 768 e 1280.
- `prefers-reduced-motion` desliga trilhos animados, notas, combo e transições de cor.

## 8. Etapas

| # | Etapa | Entrega |
|---|---|---|
| 0 | Migração do Angular + prerender | Site atual igual, na versão nova |
| 1 | Design system e base | Tokens, fontes, tema, header, footer, trilhos, CLAUDE.md reescrito |
| 2 | Home | Hero, provas, destaques, experiência, como trabalho, eventos, contato |
| 3 | Projetos | Setlist + Arquivo, conteúdo novo em `projects-data.ts`, print do Riftlytics |
| 4 | Estudos de caso | Layout editorial; RiffRush e TCC novos, Leitor revisado |
| 5 | Eventos e 404 | Rotas renomeadas com redirect |
| 6 | SEO e performance | Itens da seção 7 |
| 7 | Validação | Agentes recrutador e auditor de novo; comparação com o diagnóstico inicial |
| 8 | CV | `resume.pdf` alinhado aos textos novos |

## 9. Fora deste escopo

Versão em inglês; ajustes nos outros repositórios (README do Riftlytics, demo do Kanban, README/CI
do Leitor, licença/CI do TCC, segurança do chat), que viram tarefas separadas depois.
