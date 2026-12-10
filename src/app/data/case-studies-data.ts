import { ICaseStudy } from '../interfaces/projects/case-study.interface';

export const CaseStudiesData: ICaseStudy[] = [
	{
		slug: 'riffrush',
		subtitle:
			'Um jogo de ritmo multiplayer que virou laboratório de sistemas em tempo real: o mesmo motor em Rust julga a partida no jogo e no servidor.',
		period: '2026',
		status: 'No ar · open source',
		team: 'Equipe de 4 pessoas',
		role: 'Participei de todas as partes, com foco no motor da partida e no multiplayer. Maior contribuidor do repositório (423 commits).',
		stack: [
			'Rust (axum, tokio)',
			'WebAssembly',
			'React 19',
			'TypeScript',
			'Tauri 2',
			'PostgreSQL (sqlx)',
			'Cloudflare Workers',
			'Durable Objects',
		],
		media: [
			{
				src: 'assets/images/riffrush_personagens.webp',
				alt: 'Arte do RiffRush com os personagens do jogo lado a lado, em fundo escuro.',
				width: 1500,
				height: 700,
				caption: 'Arte dos personagens do RiffRush.',
			},
		],
		metrics: [
			{ value: '1.100+', label: 'testes automatizados' },
			{ value: '100+', label: 'jogadores online ao mesmo tempo' },
			{ value: '4', label: 'pessoas por sala' },
			{ value: '423', label: 'commits meus' },
		],
		links: [
			{ label: 'Jogar', url: 'https://riffrush.com.br' },
			{ label: 'Código', url: 'https://github.com/lucasherrerods/riffrush' },
		],
		problem: [
			'Um jogo de ritmo vive de precisão: cada nota é julgada em milissegundos, e o resultado vira XP e posição no ranking. Se quem julga é só o aplicativo do jogador, basta alterar o cliente para inventar uma pontuação perfeita.',
			'Ao mesmo tempo, a partida tem de ser jogada com amigos: até 4 pessoas na mesma sala, na rede local ou pela internet, usando o celular como controle e sem instalar nada nele. Isso exige tempo real, salas isoladas entre si e uma forma de autenticar sem expor o token.',
		],
		myPart: [
			'Participei de todas as frentes do projeto, do jogo à API, e me concentrei em duas: o motor da partida em Rust/WASM e o multiplayer em tempo real.',
			'No motor, trabalhei nas regras do julgamento das notas, que rodam compiladas para WebAssembly dentro do jogo e nativas no servidor, e nos testes de paridade entre os dois lados.',
			'No multiplayer, trabalhei nas salas online sobre Cloudflare Workers com Durable Objects, na autenticação pelo handshake do WebSocket e no modo LAN, em que o próprio app vira servidor e os celulares entram lendo um QR code.',
		],
		architecture: {
			intro: [
				'O projeto tem quatro partes: o jogo (React dentro do Tauri, com uma versão web para os celulares), a API em Rust, o relay das salas online na Cloudflare e o motor da partida, um crate Rust compartilhado por todos.',
			],
			steps: [
				{
					title: 'Jogo (Tauri + React)',
					description:
						'Roda o motor em WASM e julga cada nota em tempo real. Na LAN, sobe um servidor embutido para os celulares.',
				},
				{
					title: 'Relay (Cloudflare Worker)',
					description:
						'Cada sala online é um Durable Object, com estado próprio, que escala sozinho.',
				},
				{
					title: 'API (Rust, axum)',
					description:
						'Arquitetura hexagonal por funcionalidade: contas, XP, ranking e o rejulgamento do replay com o mesmo motor.',
				},
				{
					title: 'PostgreSQL',
					description:
						'Guarda contas, progressão e resultados, acessado com sqlx.',
				},
			],
			notes: [
				'O motor do modo Rock e o do modo Mania são crates separados, compilados para WASM no jogo e usados como biblioteca na API.',
			],
		},
		decisions: [
			{
				title: 'Um motor, dois lados',
				reason:
					'As regras da partida são escritas uma vez, em Rust. O jogo usa o motor compilado para WebAssembly; a API usa o mesmo crate para rejogar o replay antes de liberar XP e ranking. Testes de paridade garantem o mesmo resultado nota por nota nos dois lados.',
				alternative:
					'Duplicar as regras em TypeScript no jogo e em Rust no servidor, o que abriria espaço para os dois julgarem a mesma partida de forma diferente.',
			},
			{
				title: 'Anti-trapaça por replay',
				reason:
					'O cliente envia o replay da partida, não a pontuação. O servidor recalcula tudo com as mesmas regras e só grava o resultado que ele mesmo obteve.',
				alternative:
					'Confiar na pontuação enviada pelo cliente, que qualquer pessoa pode alterar.',
			},
			{
				title: 'Uma sala, um Durable Object',
				reason:
					'Cada sala online tem o próprio estado isolado na Cloudflare e escala sozinha, sem um servidor de jogo para manter de pé. É o que sustenta a estrutura para mais de 100 jogadores online ao mesmo tempo.',
				alternative:
					'Um servidor WebSocket único guardando todas as salas em memória, que vira gargalo e ponto único de falha.',
			},
			{
				title: 'Autenticação no handshake, nunca na URL',
				reason:
					'O token vai no subprotocolo do WebSocket durante o handshake. Assim ele não aparece em logs de acesso, no histórico do navegador nem em proxies.',
				alternative:
					'Passar o token como parâmetro da URL de conexão, o caminho mais simples e o que mais vaza.',
			},
			{
				title: 'API hexagonal com TDD',
				reason:
					'A API em Rust é organizada por funcionalidade, com o domínio separado dos adaptadores (HTTP, banco, OAuth2). Isso permite testar as regras sem banco nem rede. O login é com Google (OAuth2), e a sessão usa JWT.',
			},
		],
		challenges: [
			{
				title: 'Mesmo resultado nos dois lados',
				description:
					'Um motor compilado para WASM e o mesmo motor rodando nativo precisam concordar nota por nota. Os testes de paridade comparam os dois lados com as mesmas entradas, e todo bug corrigido ganha um teste.',
			},
			{
				title: 'Jogar sem internet',
				description:
					'Na rede local não há relay na nuvem. O app desktop sobe um servidor embutido em Rust e mostra um QR code; os celulares leem o código e entram na sala pelo navegador, sem instalar nada.',
			},
		],
		results: [
			'Jogo publicado em riffrush.com.br, com app desktop (instalador assinado e atualização automática), versão web e celular como controle.',
			'Estrutura para mais de 100 jogadores online ao mesmo tempo, salas privadas de até 4, espectadores ao vivo e replays das melhores jogadas.',
			'Mais de 1.100 testes automatizados, escritos em TDD, rodando no GitHub Actions.',
			'Contas, ranking global, amigos e chat. Código aberto.',
		],
		limits: [
			'A capacidade de mais de 100 jogadores simultâneos é a da estrutura montada, não um pico medido em produção.',
			'O rejulgamento protege o ranking contra pontuações forjadas, mas não impede automação da entrada (um robô que aperta as teclas no tempo certo).',
		],
		improvements: [
			'Medir com teste de carga quantas salas e jogadores o relay sustenta e publicar o número.',
			'Detectar padrões de entrada humanamente impossíveis nos replays, como complemento ao rejulgamento.',
		],
	},
	{
		slug: 'tcc2',
		subtitle:
			'Prova de conceito para São Paulo: o movimento da via define a luz de cada poste, sem nunca ficar abaixo da norma NBR 5101.',
		period: 'Set a Dez 2026',
		status: 'TCC entregue · Ciência da Computação, UNIP',
		team: 'Trio: Vitor Santos, Lucas de Araujo Vergara e Bruno Bonavigo Dacal',
		role: 'Nó físico, firmware ESP32, comunicação segura (MQTT com TLS), nuvem e banco de dados.',
		stack: [
			'C++ (ESP32)',
			'MQTT + TLS (Mosquitto)',
			'Python (FastAPI)',
			'PostgreSQL 16',
			'XGBoost',
			'scikit-fuzzy',
			'React',
			'Docker',
		],
		media: [
			{
				src: 'assets/images/tcc_painel_monitoramento.webp',
				alt: 'Painel de monitoramento com o mapa do bairro, os postes e o nível de luz de cada um.',
				width: 1510,
				height: 665,
				caption:
					'Painel de monitoramento. Os postes do mapa são simulados, com volumes de demonstração.',
			},
			{
				src: 'assets/images/tcc_Hardware_Visao_panoramica.webp',
				alt: 'Nó de bancada montado: ESP32, módulo MOSFET, sensor de luz e fita de LED dentro de uma caixa.',
				width: 1536,
				height: 1536,
				caption:
					'Nó de bancada: ESP32, sensor BH1750, módulo MOSFET e fita de LED de 12 V, frente a frente numa caixa fechada.',
			},
		],
		metrics: [
			{ value: '304', label: 'testes automatizados aprovados' },
			{ value: '0', label: 'violações da NBR 5101 em 667.200 passos' },
			{ value: '1,25 s', label: 'mediana do evento à telemetria do nó' },
			{ value: '24,3%', label: 'menos energia estimada que o fluxo pleno' },
		],
		problem: [
			'São Paulo já tem câmeras que observam o uso das vias e já contratou luminárias de intensidade regulável a distância (telegestão), mas os dois sistemas não se comunicam. A luz fica no pleno a noite toda, ou reduz num horário fixo, mesmo com gente na rua.',
			'O trabalho propõe e demonstra a camada que os ligaria: um serviço em nuvem recebe o movimento de cada trecho de via, decide o nível de luz de cada poste e nunca deixa esse nível abaixo do mínimo da ABNT NBR 5101.',
		],
		myPart: [
			'A divisão foi por área. Fiquei com o nó físico e o firmware do ESP32, a comunicação segura, a nuvem e o banco de dados. Lucas fez o módulo de inteligência (previsão, regras e métricas) e Bruno, requisitos, normas, dados urbanos e o painel.',
			'No nó, o firmware aplica o comando com descida limitada (no máximo 10% do pleno por minuto, em passos de 5 s), mede a luz com o sensor e devolve a telemetria. Sem comando válido, ele volta sozinho ao pleno quando a validade vence (failsafe).',
			'Na comunicação, configurei o MQTT com TLS e credencial por dispositivo: cada nó só lê e publica os próprios tópicos. Na nuvem, montei a implantação com Docker Compose numa máquina virtual, e no banco, o schema em PostgreSQL que guarda cada decisão com nível pretendido, nível emitido, restrição aplicada e versão das regras.',
		],
		architecture: {
			intro: [
				'O caminho de uma decisão, do evento urbano até a luz medida no poste:',
			],
			steps: [
				{
					title: 'Evento',
					description:
						'A plataforma publica o volume de pessoas do trecho ou uma ocorrência por uma interface REST (FastAPI).',
				},
				{
					title: 'Previsão e regras',
					description:
						'Um XGBoost estima o movimento da próxima hora, e 7 regras nebulosas decidem o nível.',
				},
				{
					title: 'Verificação normativa',
					description:
						'Impõe o piso da classe mínima, lido do banco. Nenhuma decisão chega ao poste sem passar por ela.',
				},
				{
					title: 'MQTT com TLS',
					description:
						'O comando leva nível, piso, taxa máxima de descida e validade.',
				},
				{
					title: 'Nó ESP32',
					description:
						'Aplica a luz com rampa, mede com o sensor e devolve a telemetria. Tudo fica gravado no PostgreSQL.',
				},
			],
			notes: [
				'Postes que enxergam os mesmos trechos formam um grupo de controle e recebem a mesma decisão, calculada uma vez só.',
			],
		},
		decisions: [
			{
				title: 'Verificação normativa sempre no caminho',
				reason:
					'A segurança não depende de a inteligência acertar. A camada de verificação fica entre a decisão e o comando e corta qualquer nível abaixo do piso da norma, lido de uma tabela do banco.',
				alternative:
					'Confiar que as regras nunca pedem menos que o mínimo, o que deixaria a norma a cargo de um componente que muda a cada versão.',
			},
			{
				title: 'Failsafe no próprio poste',
				reason:
					'Cada comando tem validade. Se a nuvem ou a rede caírem, o nó volta sozinho ao pleno quando ela vence, sem depender de ninguém mandar isso. No ensaio, o sensor confirmou o pleno 2,3 s depois do vencimento.',
				alternative:
					'O poste manter o último nível recebido, que pode ser o mínimo, até a conexão voltar.',
			},
			{
				title: 'MQTT com TLS e credencial por dispositivo',
				reason:
					'O broker só aceita conexão na porta 8883, com TLS e senha, e a lista de acesso limita cada nó aos próprios tópicos. Um nó comprometido não comanda os outros. O ensaio de comando forjado foi satisfeito.',
				alternative:
					'MQTT sem criptografia numa rede fechada, comum em protótipo, mas que não sobrevive à saída da bancada.',
			},
			{
				title: 'Cada decisão gravada e reexecutável',
				reason:
					'O banco registra entrada, regras ativadas, versão da base e o nível emitido. Com isso, 842 decisões do ambiente implantado e 648 da suíte foram reexecutadas a partir do banco, e todas coincidiram com as gravadas.',
			},
		],
		challenges: [
			{
				title: 'Do nível decidido ao brilho real',
				description:
					'O LED não responde de forma linear ao PWM. A conversão de nível em ciclo de trabalho usa uma tabela de calibração medida com o sensor, gravada no banco e na memória do ESP32.',
			},
			{
				title: 'Testar falhas de verdade',
				description:
					'A campanha de falhas cortou dados, rede, energia do controlador e o sensor, além de enviar dados inconsistentes e um comando forjado. Os critérios foram fixados antes de cada ensaio, e todos foram satisfeitos.',
			},
		],
		results: [
			'304 testes automatizados aprovados e zero violações do piso da norma ou da taxa de descida em 667.200 passos de 5 s verificados.',
			'Do evento à telemetria do nó físico: de 1,03 s a 1,47 s em 30 repetições (mediana 1,25 s), para um limite de 180 s.',
			'Consumo estimado 24,3% menor que o fluxo pleno na suíte de cenários e 37,6% menor em oito noites reais de contagem de Zurique.',
			'Teste de carga com 87.600 itens publicados, até 500 por segundo, todos aceitos sem erro.',
		],
		limits: [
			'A hipótese H3, de que antecipar pela previsão reduz o tempo em transição, não foi sustentada: 27,9% com previsão contra 23,3% no modo reativo nas noites reais.',
			'A inferência nebulosa foi igualada por uma tabela em degraus com as mesmas regras. O valor do sistema está nas regras e na verificação normativa.',
			'É prova de conceito: um único nó físico em bancada, os demais simulados, sem teste em via pública e sem integração com os sistemas do município.',
			'Nenhum dado de movimento vem de São Paulo (as contagens são de Zurique e Melbourne), e a energia é estimada, não medida eletricamente.',
			'No teste de carga, o serviço de decisão não acompanhou o ritmo das publicações sob carga sustentada.',
		],
		improvements: [
			'Implementar atualização remota de firmware e troca de credenciais em escala.',
			'Distribuir o serviço de decisão para que ele acompanhe a fila sob carga sustentada.',
			'Recalcular a previsão e as faixas de movimento com dados medidos no município.',
		],
	},
	{
		slug: 'leitor-de-pdf-customizavel',
		subtitle:
			'Leitor de PDF no navegador para leituras longas, com cores, fontes e espaçamento ajustáveis por quem lê.',
		period: 'Set 2026',
		status: 'Concluído',
		team: 'Projeto individual',
		role: 'Todo o projeto: produto, interface e implementação.',
		stack: ['React', 'TypeScript', 'pdf.js', 'Tailwind', 'Vite'],
		media: [
			{
				src: 'assets/images/project_pdf_reader_reading_mode.webp',
				alt: 'Modo leitura do leitor de PDF, com o texto extraído exibido como ebook em fundo sépia.',
				width: 1387,
				height: 885,
				caption: 'Modo leitura: o texto do PDF exibido como um ebook.',
			},
			{
				src: 'assets/images/project_pdf_reader_home.webp',
				alt: 'Tela inicial do leitor de PDF, com a área para abrir um arquivo.',
				width: 1191,
				height: 823,
				caption: 'Tela inicial.',
			},
			{
				src: 'assets/images/project_pdf_reader_original.webp',
				alt: 'Modo original do leitor, com a página do PDF renderizada em canvas e filtro de cor.',
				width: 1348,
				height: 872,
				caption: 'Modo original, com o PDF em canvas.',
			},
		],
		metrics: [
			{ value: '272', label: 'páginas abertas sem processar tudo' },
			{ value: '9', label: 'fontes, entre elas OpenDyslexic' },
			{ value: '6', label: 'predefinições de cor' },
			{ value: '0', label: 'arquivos enviados a servidor' },
		],
		problem: [
			'Ler um PDF por horas em um leitor comum cansa: o fundo é branco, e a fonte e o espaçamento são os que o arquivo definiu. Não há como adaptar a leitura a quem está lendo, seja por pouca luz no ambiente, baixa visão ou dislexia.',
			'As ferramentas que convertem o PDF para um formato mais confortável costumam exigir o envio do arquivo para um servidor, o que é um problema para documentos pessoais ou de trabalho.',
		],
		myPart: [
			'Dois modos de leitura: o PDF original renderizado em canvas e um modo leitura que extrai o texto e o exibe como um ebook.',
			'Seis predefinições de cor (sépia, creme, escuro, alto contraste, verde suave e papel) e ajuste fino de fundo, inversão, matiz, contraste, brilho e sépia.',
			'No modo leitura: nove fontes, entre elas Atkinson Hyperlegible e OpenDyslexic, além de tamanho, altura de linha, largura da coluna e espaçamento entre letras.',
			'Renderização preguiçosa das páginas, preferências salvas entre sessões, atalhos de teclado e tela cheia.',
		],
		architecture: {
			intro: [
				'Todo o processamento acontece no navegador. Nenhum arquivo sai da máquina de quem usa, e o deploy é estático.',
			],
			steps: [
				{
					title: 'Arquivo local',
					description: 'O PDF é aberto pelo navegador, sem upload.',
				},
				{
					title: 'pdf.js em Web Worker',
					description:
						'Lê o documento fora da thread principal, então a interface não trava.',
				},
				{
					title: 'Canvas ou modo leitura',
					description:
						'Páginas renderizadas sob demanda, ou o texto reconstruído em parágrafos.',
				},
				{
					title: 'Preferências',
					description: 'Um único estado salvo no localStorage.',
				},
			],
		},
		decisions: [
			{
				title: 'Processamento inteiro no cliente, com pdf.js em Web Worker',
				reason:
					'Garante privacidade, já que o arquivo nunca é enviado, e elimina custo de servidor: o deploy é estático na Vercel. O Web Worker tira a leitura do PDF da thread principal, então a interface não trava enquanto o documento carrega.',
				alternative:
					'Um back-end para converter o PDF, descartado por exigir upload do arquivo e ter custo de hospedagem.',
			},
			{
				title: 'Cores aplicadas com filtro CSS sobre o canvas',
				reason:
					'Trocar o tema não exige renderizar a página de novo: é só um filtro (invert, hue-rotate, contrast, brightness e sepia) sobre o canvas que já existe. No tema escuro, o hue-rotate de 180° depois da inversão devolve às imagens uma cor próxima da original.',
				alternative:
					'Renderizar cada página de novo com outras cores, o que seria lento em documentos grandes.',
			},
			{
				title: 'Renderização preguiçosa com IntersectionObserver',
				reason:
					'Cada página só é renderizada quando chega a 1.200 px da área visível. Um livro de centenas de páginas não precisa ser processado inteiro para a leitura começar. Se o zoom muda no meio da renderização, a tarefa anterior é cancelada.',
			},
			{
				title: 'Parágrafos reconstruídos pela posição do texto',
				reason:
					'O pdf.js não entrega parágrafos, e sim fragmentos de texto com coordenadas. Comparo a distância vertical entre um fragmento e o seguinte com a altura da linha: acima de 1,6 vira novo parágrafo, acima de 0,4 vira quebra de linha e, abaixo disso, um espaço. O texto extraído fica em cache por página, e o cache zera quando outro documento é aberto.',
			},
			{
				title: 'Um único estado persistido, com regra para predefinições',
				reason:
					'Todas as preferências ficam em um objeto salvo no localStorage. Mexer em um controle de cor marca o tema como "personalizado", mas trocar de modo ou de fonte mantém a predefinição escolhida, para que a interface não diga que o tema mudou quando ele não mudou.',
			},
		],
		challenges: [
			{
				title: 'Zoom que não fazia sentido no modo leitura',
				description:
					'No começo, os dois modos dividiam o mesmo zoom, que no modo leitura não tinha efeito nenhum: o indicador mostrava a escala do canvas, e os botões ficavam desabilitados. Separei os dois. No modo leitura, o zoom passou a ser o tamanho da fonte (18 px equivale a 100%), e os botões + e − ajustam o texto. O zoom do PDF fica guardado e volta igual ao reabrir o modo original.',
			},
			{
				title: 'Texto ilegível ao trocar o fundo',
				description:
					'Com um fundo escuro e o texto ainda em cor escura, o modo leitura ficava ilegível. Quando a pessoa não escolhe uma cor de texto, calculo a luminância do fundo e uso uma cor clara ou escura conforme o resultado.',
			},
			{
				title: 'Página atual durante a rolagem',
				description:
					'Como as páginas ficam em uma rolagem contínua, o número da página atual precisa acompanhar o que está na tela. Um segundo IntersectionObserver marca como atual a primeira página com pelo menos 15% visível, e a navegação por número rola até a página escolhida.',
			},
		],
		results: [
			'Aplicação publicada na Vercel, sem nenhum back-end.',
			'Um livro de 272 páginas abre e começa a ser lido sem renderizar todas as páginas, porque só as próximas da área visível são processadas.',
			'Trocar o tema de cor é instantâneo, porque nenhuma página é renderizada de novo.',
		],
		limits: [
			'PDFs escaneados não têm camada de texto e hoje aparecem vazios no modo leitura.',
			'Em layouts com mais de uma coluna, a heurística de distância vertical mistura as colunas.',
		],
		improvements: [
			'Adicionar OCR (por exemplo, com Tesseract.js) para PDFs escaneados.',
			'Melhorar a reconstrução de parágrafos em layouts com mais de uma coluna.',
			'Criar testes automatizados para a extração de texto, usando PDFs de exemplo com layouts diferentes.',
			'Lembrar a última página lida de cada documento.',
		],
	},
];
