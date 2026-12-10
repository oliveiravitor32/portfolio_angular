# Briefing do redesign: portfólio do Vitor Oliveira

Fonte única de conteúdo para os mockups. Não invente números, clientes nem resultados.
Onde faltar dado, mostre `[PREENCHER]` de forma discreta.

## Quem é
- Vitor Oliveira, São Paulo. Desenvolvedor full stack **em estágio** na ControlXRM desde abr/2026.
- Formando em Ciência da Computação (UNIP) em **dez/2026**. Aberto a vagas **júnior**.
- Stack de trabalho: C#, .NET, Razor, React, SQL Server, Redis, AWS, Scrum.
- Também: TypeScript, Angular, Next.js, Rust/Tauri, Java/Spring, Python, PostgreSQL.
- Contato: e-mail (botão "Enviar e-mail", sem mostrar o endereço), LinkedIn, GitHub, CV em PDF.

## Público
1. Recrutador no celular, vindo do LinkedIn: decide em 10 segundos.
2. Tech lead no desktop: abre 1 projeto e lê a fundo.

## Objetivo do site
Gerar contato para uma vaga júnior full stack (.NET/React). Mostrar que ele entrega produto
completo, não só projetos de curso.

## Hero (texto recomendado)
- Cargo: Desenvolvedor Full Stack (estágio) · .NET, React e SQL Server
- Frase de valor: Ajudo a transformar etapas feitas em planilhas e e-mails em produto web, com API em .NET, front-end em React e SQL Server.
- Apoio: Na ControlXRM, atuo nas duas camadas de um novo catálogo de espaços comerciais para shoppings e aeroportos. Nos projetos pessoais, construo de jogos multiplayer a IoT.
- Botões: "Ver projetos" | "Baixar currículo" (e "Enviar e-mail" em algum ponto visível)
- Selo: Formando em dez/2026 · aberto a vagas júnior

## Faixa de provas
1. SaaS B2B em produção para aeroportos e shoppings
2. Novo produto do zero: API .NET + React
3. Jogo multiplayer open source no ar, com 1.100+ testes (riffrush.com.br)
4. TCC com 304 testes automatizados

## Projetos em destaque (nesta ordem)
1. **RiffRush**: jogo de ritmo multiplayer (até 4 pessoas, LAN ou online), o celular vira controle. Dois modos (Rock: 5 trilhos; Mania: teclas verticais). Anti-trapaça: o motor é um crate Rust que roda em WASM no app e a API rejulga o replay com as mesmas regras. Login, XP, ranking, amigos, chat. Roda em desktop (Tauri, instalador com atualização automática), web e celular. Projeto em equipe de 4; Vitor é o maior contribuidor (423 commits). Stack: Tauri 2, React 19, TypeScript, Rust (axum), WebAssembly, PostgreSQL, Cloudflare Workers. Site: riffrush.com.br. NÃO cite "Guitar Hero" nem "osu!".
   Imagens: `assets/riffrush_personagens.png` (arte dos personagens, 1500x700), `assets/riffrush_logo.png`, `assets/riffrush_og.png` (ícone 512).
   Fatos do post oficial no LinkedIn (use à vontade):
   - Estrutura para mais de 100 jogadores online ao mesmo tempo; salas privadas de até 4; espectadores assistindo partidas ao vivo; replays das melhores jogadas; contas, ranking global e chat.
   - Tempo real: WebSocket sobre Cloudflare Workers com Durable Objects (cada sala tem o próprio estado e escala sozinha); autenticação no handshake pelo subprotocolo do WebSocket, nunca na URL; na rede local o app vira servidor e os amigos entram lendo um QR code.
   - Um motor, dois lados: o motor da partida é escrito uma vez em Rust, roda em WASM no jogo e no servidor; o servidor rejoga o replay antes de liberar XP/ranking; testes de paridade garantem o mesmo resultado nota por nota.
   - API em Rust com arquitetura hexagonal, login Google (OAuth2 + JWT), TDD com **mais de 1.100 testes automatizados**.
   - Stack completa: React 19, TypeScript, Vite, Tailwind, Three.js; Tauri 2; Rust, axum, tokio, PostgreSQL (sqlx), OpenAPI; GitHub Actions com deploy no Render, Cloudflare e Vercel. Open source.
   - Frase-síntese sugerida: "Um jogo que virou laboratório de sistemas em tempo real."
2. **Iluminação pública adaptativa (TCC)**: prova de conceito para São Paulo; o movimento da via define a luz de cada poste sem ficar abaixo da norma NBR 5101. Trio; parte do Vitor: firmware ESP32, MQTT com TLS, nuvem e banco. 304 testes, zero violações da norma. Stack: C++ (ESP32), MQTT, FastAPI, PostgreSQL. Demo: tcc-2-pi.vercel.app.
   Imagens: `assets/tcc_Hardware_Visao_panoramica.jpeg` (protótipo físico, quadrada), `assets/tcc_painel_monitoramento.jpg` (painel, 1510x665).
3. **Riftlytics**: app full stack em produção para análise de jogadores de League of Legends; IA (Gemini) gera insights de desempenho e compatibilidade de duo. Next.js, PostgreSQL/Prisma, cerca de 40 testes, CI. Site: riftlytics.vercel.app. (Sem imagem local: use um bloco com o nome/tipografia ou um placeholder elegante.)
4. **Leitor de PDF customizável**: cores, fontes (até OpenDyslexic) e espaçamento ajustáveis, modo ebook; nada sai do navegador. pdf.js em Web Worker e renderização preguiçosa: 272 páginas abrem sem processar tudo. React, TypeScript, pdf.js. Tem estudo de caso.
   Imagens: `assets/project_pdf_reader_reading_mode.png`, `assets/project_pdf_reader_home.png`.
5. (opcional) **Kanban Insights**: dashboard open-source de métricas de fluxo do Trello (lead time, gargalos, previsão Monte Carlo), roda local, só leitura, CI. React, TypeScript. Imagem: `assets/kanban_overview.png`.

Outros: The Fallen Piolin (jogo 2D em equipe, Java/FXGL; Vitor fez a v2.0, IA do chefe e menus; `assets/project_the_fallen_piolin_gameplay.png`). Arquivo com projetos de curso.

## Experiência: ControlXRM (abr/2026 – hoje)
- Integro o time reduzido que constrói do zero um catálogo sob demanda de espaços comerciais, com API em .NET e front-end em React, atuando nas duas camadas.
- Participo do fluxo de captação dentro da aplicação: análise dos espaços, envio de documentos e geração da proposta de loja, que dá origem ao contrato.
- Contribuo com login compartilhado via Redis entre aplicações, multi-tenant e acesso sem senha por código enviado por e-mail.
- Evoluo e corrijo funcionalidades do SaaS B2B principal (C#, .NET, Razor, SQL Server), usado por operadores de aeroportos e shoppings, em Scrum.
Logo: `assets/controlxrm-logo.jpg`.

## Como eu trabalho (3 cartões)
- **Especificação antes do código**: casos de uso e decisões registradas antes de implementar (Organizador com 11 ADRs, TCC com critérios definidos antes de cada experimento).
- **Privacidade como requisito**: o dado não sai da máquina sem motivo (Leitor de PDF, Kanban Insights).
- **Decisões e limites declarados**: cada escolha com a alternativa descartada, inclusive o que não funcionou (estudo de caso do Leitor; TCC publica hipótese não sustentada).

## Eventos
Jornadas de Tecnologia 2026 (ICET): apresentou o jogo no estande. Foto: `assets/activity_jornadas_icet_1.jpg`.

## CTA final
- Título: Tem uma vaga ou um projeto em .NET e React?
- Frase: Mande uma mensagem e eu explico qualquer projeto desta página em detalhe.
- Botão: Enviar e-mail

## Foto
`assets/profile.jpg` (terno, fundo claro). Pode usar ou não.

## Regras que continuam valendo (acessibilidade)
- Nenhuma fonte abaixo de 12px; texto corrido com ~70 caracteres por linha.
- Contraste AA (4,5:1 para texto normal) nos dois temas.
- Precisa de tema claro e escuro.
- Funciona em 375px sem rolagem horizontal.
- Respeita `prefers-reduced-motion`.
- Liberado: mudar cores, fontes, raio de borda, estrutura e layout por completo.
