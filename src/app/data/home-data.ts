import { IHomeData } from '../interfaces/home/home-data.interface';

/* Textos da home (ESPECIFICACAO.md, seção 6), centralizados para tradução futura */
export const HomeData: IHomeData = {
	curriculoUrl: 'assets/files/resume.pdf',
	hero: {
		selo: 'Formando em dez/2026 · aberto a vagas júnior',
		nome: 'Vitor Santos',
		cargo: 'Desenvolvedor Full Stack (estágio)',
		cargoApoio: '.NET, React e SQL Server',
		frase: 'Desenvolvo sistemas web em produção com C#, .NET, React e SQL Server, com experiência também em Angular e Spring Boot.',
		apoio: 'Fora do trabalho, construí um jogo de ritmo multiplayer em tempo real, com motor em Rust/WebAssembly e mais de 1.100 testes, e um sistema IoT de iluminação pública com ESP32 e MQTT (meu TCC), além de ferramentas com IA, apps desktop e outros projetos web.',
		ctaProjetos: 'Ver projetos',
		ctaCurriculo: 'Baixar currículo',
		ficha: {
			titulo: 'perfil.md',
			foto: {
				src: 'assets/images/profile.webp',
				alt: 'Foto de Vitor Santos',
				width: 800,
				height: 1000,
			},
			linhas: [
				{ chave: 'agora', valor: 'estágio dev full stack na ControlXRM' },
				{ chave: 'formação', valor: 'Ciência da Computação, UNIP (dez/2026)' },
				{ chave: 'stack', valor: 'C#, .NET, React, SQL Server' },
				{ chave: 'procuro', valor: 'vaga júnior full stack' },
				{ chave: 'local', valor: 'São Paulo' },
			],
			links: [
				{ label: 'linkedin', url: 'https://www.linkedin.com/in/vitor-oliveira32' },
				{ label: 'github', url: 'https://github.com/oliveiravitor32' },
			],
		},
	},
	provas: [
		{ destaque: 'SaaS B2B', texto: 'SaaS B2B em produção para aeroportos e shoppings' },
		{ destaque: '1.100+', texto: 'Jogo multiplayer open source com 1.100+ testes' },
		{ destaque: '304', texto: 'TCC com 304 testes automatizados' },
	],
	projetos: {
		secao: {
			faixa: 'Projetos',
			titulo: 'Projetos em destaque',
			texto: 'Cada projeto mostra o problema, a minha parte e como verifiquei que funciona.',
		},
		destaque: {
			tipo: '01 · Jogo multiplayer',
			titulo: 'RiffRush',
			sintese: 'Um jogo de ritmo que virou laboratório de sistemas em tempo real.',
			texto: 'Jogo de ritmo multiplayer para até 4 pessoas, na rede local ou online, com o celular como controle. Roda como app desktop, no navegador e no celular.',
			selo: 'No ar · open source · equipe de 4',
			artes: [
				{
					src: 'assets/images/riffrush_rock.webp',
					alt: 'Menu principal do RiffRush Rock, com o tema vermelho e o palco ao fundo',
					width: 1918,
					height: 920,
				},
				{
					src: 'assets/images/riffrush_mania.webp',
					alt: 'Menu principal do RiffRush Mania, com o tema rosa e as pistas de notas ao fundo',
					width: 1918,
					height: 920,
				},
			],
			metricas: [
				{ valor: '1.100+', rotulo: 'testes automatizados' },
				{ valor: '100+', rotulo: 'jogadores simultâneos' },
				{ valor: '4 devs', rotulo: 'na equipe' },
				{ valor: '423', rotulo: 'commits meus' },
			],
			decisoes: [
				{
					titulo: 'Um motor, dois lados',
					texto: 'escrito uma vez em Rust, roda em WebAssembly no jogo e no servidor, que rejoga cada partida ranqueada antes de liberar XP. Testes de paridade garantem o mesmo resultado nota por nota.',
				},
				{
					titulo: 'Tempo real na borda',
					texto: 'WebSocket sobre Cloudflare Workers com Durable Objects; cada sala tem o próprio estado e escala sozinha. Autenticação no handshake, nunca na URL.',
				},
				{
					titulo: 'API hexagonal em Rust',
					texto: 'regras de negócio isoladas do HTTP e do banco, login Google (OAuth2 + JWT), TDD do começo ao fim.',
				},
			],
			minhaParte: 'participei de todas as camadas, com foco no motor do jogo em Rust/WASM e no multiplayer em tempo real.',
			stack: ['Rust', 'WebAssembly', 'React 19', 'Tauri 2', 'Cloudflare Workers', 'PostgreSQL'],
			links: [
				{ label: 'Jogar', url: 'https://riffrush.com.br' },
				{ label: 'Código', url: 'https://github.com/lucasherrerods/riffrush' },
				{ label: 'Post', url: 'https://www.linkedin.com/feed/update/urn:li:activity:7521243373459091456/' },
			],
			estudoDeCaso: { label: 'Estudo de caso', url: '/projetos/riffrush/estudo-de-caso', interno: true },
		},
		cards: [
			{
				id: 'p-tcc',
				tipo: '02 · TCC · IoT',
				titulo: 'Iluminação pública adaptativa (TCC)',
				texto: 'Prova de conceito para São Paulo: o movimento da via define a luz de cada poste, sem ficar abaixo da norma.',
				parte: 'Fiz firmware ESP32, MQTT com TLS, nuvem e banco.',
				provas: ['304 testes', '0 violações da NBR 5101'],
				tags: ['C++ (ESP32)', 'MQTT', 'PostgreSQL'],
				imagem: {
					src: 'assets/images/tcc_painel_monitoramento.webp',
					alt: 'Painel web de monitoramento mostrando o estado e a intensidade de luz de cada poste',
					width: 1200,
					height: 528,
				},
				links: [
					{ label: 'Demo', url: 'https://tcc-2-pi.vercel.app' },
					{ label: 'Código', url: 'https://github.com/oliveiravitor32/TCC2' },
					{ label: 'Estudo de caso', url: '/projetos/TCC2/estudo-de-caso', interno: true },
				],
			},
			{
				id: 'p-riftlytics',
				tipo: '03 · Full stack · em produção',
				titulo: 'Riftlytics',
				texto: 'App full stack em produção que analisa jogadores de League of Legends e usa IA para gerar insights de desempenho e compatibilidade de duo.',
				parte: '',
				provas: ['~40 testes', 'CI'],
				tags: ['Next.js', 'PostgreSQL', 'IA'],
				arteLegenda: 'riftlytics.vercel.app',
				links: [
					{ label: 'Demo', url: 'https://riftlytics.vercel.app' },
					{ label: 'Código', url: 'https://github.com/oliveiravitor32/riftlytics_ia_nextjs_postgresql' },
				],
			},
			{
				id: 'p-pdf',
				tipo: '04 · Front-end · acessibilidade',
				titulo: 'Leitor de PDF customizável',
				texto: 'Cores, fontes (até OpenDyslexic) e espaçamento ajustáveis, com modo ebook.',
				parte: 'pdf.js em Web Worker e renderização preguiçosa: 272 páginas abrem sem processar tudo.',
				provas: [],
				tags: ['React', 'TypeScript', 'pdf.js'],
				imagem: {
					src: 'assets/images/project_pdf_reader_reading_mode.webp',
					alt: 'Leitor de PDF em modo de leitura escuro, com painel de aparência para fonte, tamanho e espaçamento',
					width: 1387,
					height: 885,
				},
				links: [
					{ label: 'Demo', url: 'https://leitor-de-pdf-customizavel-react.vercel.app/' },
					{ label: 'Código', url: 'https://github.com/oliveiravitor32/leitor-de-pdf-customizavel_react' },
					{ label: 'Estudo de caso', url: '/projetos/leitor-de-pdf-customizavel_react/estudo-de-caso', interno: true },
				],
			},
		],
		verTodos: { label: 'Ver todos os projetos', url: '/projetos', interno: true },
		tambem: 'Kanban Insights, The Fallen Piolin, Organizador de Arquivos e os projetos de curso arquivados.',
	},
	experiencia: {
		secao: { faixa: 'Experiência', titulo: 'Experiência' },
		empresa: 'ControlXRM',
		cargo: 'Estágio full stack',
		periodo: 'abr/2026 – hoje',
		logo: {
			src: 'assets/logos/controlxrm-logo.jpg',
			alt: 'Logo da ControlXRM',
			width: 56,
			height: 56,
		},
		itens: [
			'Integro o time reduzido que constrói do zero um catálogo sob demanda de espaços comerciais, com API em .NET e front-end em React, atuando nas duas camadas.',
			'Participo do fluxo de captação dentro da aplicação: análise dos espaços, envio de documentos e geração da proposta de loja, que dá origem ao contrato.',
			'Contribuo com login compartilhado via Redis entre aplicações, multi-tenant e acesso sem senha por código enviado por e-mail.',
			'Evoluo e corrijo funcionalidades do SaaS B2B principal (C#, .NET, Razor, SQL Server), usado por operadores de aeroportos e shoppings, em Scrum.',
		],
		tags: ['C#', '.NET', 'React', 'Razor', 'SQL Server', 'Redis', 'AWS', 'Scrum'],
		formacao: 'Ciência da Computação · UNIP · formando em dez/2026',
	},
	atividades: {
		secao: { faixa: 'Atividades', titulo: 'Atividades' },
		link: { label: 'Ver todas as atividades', url: '/atividades', interno: true },
	},
	sobreMim: [
		'Sou desenvolvedor full stack e me formo em Ciência da Computação pela UNIP em dezembro de 2026.',
		'Desenvolvo sistemas web em produção com C#, .NET, React e SQL Server, com experiência também em Angular e Spring Boot.',
		'Fora do trabalho, construí um jogo de ritmo multiplayer em tempo real, com motor em Rust/WebAssembly e mais de 1.100 testes, e um sistema IoT de iluminação pública com ESP32 e MQTT (meu TCC), além de ferramentas com IA, apps desktop e outros projetos web.',
		'Busco uma vaga júnior full stack.',
	],
	contato: {
		secao: {
			faixa: 'Contato',
			titulo: 'Tem uma vaga ou um projeto em .NET e React?',
			texto: 'Mande uma mensagem e eu explico qualquer projeto desta página em detalhe.',
		},
		email: 'oliveiravitor327@gmail.com',
		enviar: 'Enviar e-mail',
		copiar: 'Copiar e-mail',
		copiado: 'E-mail copiado.',
		erroCopiar: 'Não foi possível copiar. Selecione o e-mail acima.',
		curriculo: 'Baixar currículo',
		redes: [
			{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/vitor-oliveira32' },
			{ label: 'GitHub', url: 'https://github.com/oliveiravitor32' },
		],
	},
};
