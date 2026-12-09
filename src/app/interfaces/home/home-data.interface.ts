export interface IHomeLink {
	label: string;
	url: string;
	/* rota interna (routerLink) em vez de link externo */
	interno?: boolean;
}

export interface IHomeImagem {
	src: string;
	alt: string;
	width: number;
	height: number;
}

export interface IHomeHero {
	selo: string;
	nome: string;
	cargo: string;
	cargoApoio: string;
	frase: string;
	apoio: string;
	ctaProjetos: string;
	ctaCurriculo: string;
	ficha: {
		titulo: string;
		subtitulo: string;
		foto: IHomeImagem;
		linhas: { chave: string; valor: string }[];
		links: IHomeLink[];
	};
}

export interface IHomeProva {
	destaque: string;
	texto: string;
}

export interface IHomeMetrica {
	valor: string;
	rotulo: string;
}

export interface IHomeDecisao {
	titulo: string;
	texto: string;
}

export interface IHomeDestaque {
	tipo: string;
	titulo: string;
	sintese: string;
	texto: string;
	selo: string;
	arte: IHomeImagem;
	logo: IHomeImagem;
	metricas: IHomeMetrica[];
	decisoes: IHomeDecisao[];
	minhaParte: string;
	stack: string[];
	links: IHomeLink[];
	estudoDeCaso: IHomeLink;
}

export interface IHomeCard {
	id: string;
	tipo: string;
	titulo: string;
	texto: string;
	parte: string;
	provas: string[];
	tags: string[];
	links: IHomeLink[];
	/* sem imagem, o card mostra o bloco tipográfico com o nome */
	imagem?: IHomeImagem;
	arteLegenda?: string;
}

export interface IHomeSecao {
	faixa: string;
	titulo: string;
	texto?: string;
}

export interface IHomeData {
	hero: IHomeHero;
	provas: IHomeProva[];
	projetos: {
		secao: IHomeSecao;
		destaque: IHomeDestaque;
		cards: IHomeCard[];
		verTodos: IHomeLink;
		tambem: string;
	};
	experiencia: {
		secao: IHomeSecao;
		empresa: string;
		cargo: string;
		periodo: string;
		logo: IHomeImagem;
		itens: string[];
		tags: string[];
		formacao: string;
	};
	metodo: {
		secao: IHomeSecao;
		itens: { titulo: string; texto: string; ondeVer: string }[];
	};
	eventos: {
		secao: IHomeSecao;
		data: string;
		titulo: string;
		texto: string;
		imagem: IHomeImagem;
		link: IHomeLink;
	};
	contato: {
		secao: IHomeSecao;
		email: string;
		enviar: string;
		copiar: string;
		copiado: string;
		erroCopiar: string;
		curriculo: string;
		redes: IHomeLink[];
	};
	curriculoUrl: string;
}
