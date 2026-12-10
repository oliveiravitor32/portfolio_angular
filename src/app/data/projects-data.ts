import { IProjectsData } from '../interfaces/projects/projects-data.interface';

/* Ordem do setlist: destaques, depois projetos, depois o arquivo de curso */
export const ProjectsData: IProjectsData = {
	projects: [
		{
			img_urls: ['assets/images/riffrush_rock.webp', 'assets/images/riffrush_mania.webp'],
			title: 'RiffRush',
			type: 'Jogo de ritmo multiplayer',
			description:
				'Jogo de ritmo multiplayer para até 4 pessoas, na rede local ou online, com o celular como controle. Roda como app desktop, no navegador e no celular.',
			technologies: [
				'Rust',
				'WebAssembly',
				'React',
				'Tauri',
				'Cloudflare Workers',
				'PostgreSQL',
			],
			proof: '1.100+ testes',
			year: 2026,
			category: 'destaque',
			team: 'Equipe de 4 devs',
			my_part:
				'Participei de todas as camadas, com foco no motor do jogo em Rust/WASM e no multiplayer em tempo real.',
			code_url: 'https://github.com/lucasherrerods/riffrush',
			demo_url: 'https://riffrush.com.br',
			case_study_slug: 'riffrush',
			og_image: 'assets/images/og-image.jpg',
		},
		{
			img_urls: ['assets/images/tcc_painel_monitoramento.webp'],
			title: 'Iluminação pública adaptativa (TCC)',
			type: 'IoT · TCC',
			description:
				'Prova de conceito para São Paulo: o movimento da via define a luz de cada poste, sem ficar abaixo da norma.',
			technologies: ['C++', 'ESP32', 'MQTT', 'Python', 'PostgreSQL'],
			proof: '304 testes · 0 violações da NBR 5101',
			year: 2026,
			category: 'destaque',
			team: 'Trio',
			my_part: 'Fiz firmware ESP32, MQTT com TLS, nuvem e banco.',
			code_url: 'https://github.com/oliveiravitor32/TCC2',
			demo_url: 'https://tcc-2-pi.vercel.app',
			case_study_slug: 'tcc2',
			og_image: 'assets/images/og/tcc.jpg',
		},
		{
			img_urls: [
				'assets/images/riftlytics_perfil.webp',
				'assets/images/riftlytics_jogadores.webp',
				'assets/images/riftlytics_matchup.webp',
			],
			title: 'Riftlytics',
			type: 'App full stack com IA',
			description:
				'App full stack em produção que analisa jogadores de League of Legends e usa IA para gerar insights de desempenho e compatibilidade de duo.',
			technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'IA'],
			proof: '~40 testes · CI',
			year: 2026,
			category: 'destaque',
			code_url:
				'https://github.com/oliveiravitor32/riftlytics_ia_nextjs_postgresql',
			demo_url: 'https://riftlytics.vercel.app',
		},
		{
			img_urls: [
				'assets/images/project_pdf_reader_home.webp',
				'assets/images/project_pdf_reader_original.webp',
				'assets/images/project_pdf_reader_reading_mode.webp',
			],
			title: 'Leitor de PDF customizável',
			type: 'Ferramenta web',
			description:
				'Cores, fontes (até OpenDyslexic) e espaçamento ajustáveis, com modo ebook. pdf.js em Web Worker e renderização preguiçosa: 272 páginas abrem sem processar tudo. Roda inteiramente no navegador, sem enviar arquivos para nenhum servidor.',
			technologies: ['React', 'TypeScript', 'Tailwind', 'pdf.js', 'Vite'],
			proof: '272 páginas sem travar',
			year: 2026,
			category: 'destaque',
			code_url:
				'https://github.com/oliveiravitor32/leitor-de-pdf-customizavel_react',
			demo_url: 'https://leitor-de-pdf-customizavel-react.vercel.app/',
			case_study_slug: 'leitor-de-pdf-customizavel',
			og_image: 'assets/images/og/leitor-de-pdf.jpg',
		},
		{
			img_urls: ['assets/images/kanban_overview.webp'],
			title: 'Kanban Insights',
			type: 'Dashboard de métricas',
			description:
				'Dashboard open source de métricas de fluxo Kanban para times que usam o Trello, com previsão Monte Carlo. Roda na sua máquina e não manda nenhum dado para terceiros; nenhuma tela ranqueia pessoas.',
			technologies: ['React', 'TypeScript'],
			proof: 'CI · licença MIT',
			year: 2026,
			category: 'projeto',
			/* repositório privado: sem link de código; o slug mantém a URL publicada */
			slug: 'dashboard-kanban-insights_React',
		},
		{
			img_urls: [
				'assets/images/project_the_fallen_piolin_gameplay.webp',
				'assets/images/project_the_fallen_piolin_menu.webp',
				'assets/images/project_the_fallen_piolin_controls.webp',
			],
			title: 'The Fallen Piolin',
			type: 'Jogo 2D',
			description:
				'Jogo de plataforma 2D com luta de chefe, em que o Piolin precisa derrotar o Espalha Lixo antes que ele incendeie a floresta. O inimigo tem IA própria com máquina de estados, que escolhe entre atear fogo no cenário e partir para cima do jogador. Mapa montado no Tiled e interface em pixel art feita do zero.',
			technologies: ['Java', 'FXGL', 'JavaFX', 'Maven', 'Tiled'],
			proof: 'Apresentado nas Jornadas ICET',
			year: 2025,
			category: 'projeto',
			team: 'Equipe',
			my_part: 'Autor da v2.0: IA do chefe e menus.',
			code_url:
				'https://github.com/oliveiravitor32/the-fallen-piolin_jogo_java',
		},
		{
			img_urls: ['assets/images/project_game_library.webp'],
			title: 'Biblioteca de jogos',
			type: 'Site com API',
			description:
				'Website em Angular 17 integrado com a API RAWG Video Games Database.',
			technologies: ['Angular', 'TypeScript', 'HTML', 'CSS'],
			year: 2024,
			category: 'curso',
			code_url:
				'https://github.com/oliveiravitor32/biblioteca-de-jogos_angular',
			demo_url:
				'https://biblioteca-de-jogos-angular-oliveiravitor32s-projects.vercel.app/',
		},
		{
			img_urls: ['assets/images/project_pokedex_angular.webp'],
			title: 'Pokédex',
			type: 'Site com API',
			description: 'Pokédex construída com Angular e a PokeAPI.',
			technologies: ['Angular', 'TypeScript', 'HTML', 'CSS'],
			year: 2023,
			category: 'curso',
			code_url: 'https://github.com/oliveiravitor32/pokedex_angular',
			demo_url: 'https://angular-pokedex-umber.vercel.app/',
		},
		{
			img_urls: ['assets/images/project_note_app_angular.webp'],
			title: 'Bloco de notas (Angular)',
			type: 'SPA',
			description:
				'Bloco de notas de página única em Angular, com busca, criação, edição e exclusão de notas.',
			technologies: ['Angular', 'TypeScript', 'HTML', 'CSS'],
			year: 2023,
			category: 'curso',
			code_url: 'https://github.com/oliveiravitor32/lista-de-tarefas_angular',
			demo_url: 'https://note-app-oliveiravitor32.vercel.app/',
		},
		{
			img_urls: ['assets/images/project_to_do_list_react.webp'],
			title: 'Lista de tarefas (React)',
			type: 'SPA',
			description:
				'Lista de tarefas em React que permite criar, concluir, editar e excluir tarefas.',
			technologies: ['React', 'JavaScript', 'HTML', 'CSS'],
			year: 2023,
			category: 'curso',
			code_url: 'https://github.com/oliveiravitor32/lista-de-tarefas_react',
			demo_url: 'https://to-do-list-react-js-oliveiravitor32.vercel.app/',
		},
		{
			img_urls: ['assets/images/project_shopping_cart_react.webp'],
			title: 'Carrinho de compras',
			type: 'SPA com API',
			description:
				'Carrinho de compras em React com a API do Mercado Livre, feito com o canal Manual do Dev.',
			technologies: ['React', 'JavaScript', 'HTML', 'CSS'],
			year: 2023,
			category: 'curso',
			code_url:
				'https://github.com/oliveiravitor32/arquivado_carrinho-de-compras_react',
		},
		{
			img_urls: ['assets/images/project_old_porfolio.webp'],
			title: 'Portfólio antigo',
			type: 'Site estático',
			description:
				'Meu primeiro portfólio: página responsiva com animações em CSS e JS e formulário funcional. Feito com o curso "Html-Css-Feliz" de Marco Bruno.',
			technologies: ['HTML', 'CSS', 'JavaScript'],
			year: 2022,
			category: 'curso',
			code_url:
				'https://github.com/oliveiravitor32/arquivado_portfolio_html-css',
			demo_url:
				'https://oliveiravitor32.github.io/arquivado_portfolio_html-css/',
		},
	],
};
