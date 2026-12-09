export interface ICaseStudyDecision {
	title: string;
	reason: string;
	alternative?: string;
}

export interface ICaseStudyChallenge {
	title: string;
	description: string;
}

export interface ICaseStudyMedia {
	src: string;
	alt: string;
	width: number;
	height: number;
	caption?: string;
}

export interface ICaseStudyMetric {
	value: string;
	label: string;
}

export interface ICaseStudyLink {
	label: string;
	url: string;
}

/* fluxo da arquitetura: cada passo vira uma caixa do diagrama */
export interface ICaseStudyArchitecture {
	intro: string[];
	steps: { title: string; description: string }[];
	notes?: string[];
}

export interface ICaseStudy {
	slug: string;
	subtitle: string;
	period: string;
	status: string;
	team: string;
	role: string;
	stack: string[];
	/* a primeira vai para o palco; as demais aparecem depois da arquitetura */
	media: ICaseStudyMedia[];
	metrics: ICaseStudyMetric[];
	/* se ausente, usa a demo e o código do projeto */
	links?: ICaseStudyLink[];
	problem: string[];
	myPart: string[];
	architecture: ICaseStudyArchitecture;
	decisions: ICaseStudyDecision[];
	challenges: ICaseStudyChallenge[];
	results: string[];
	limits: string[];
	improvements: string[];
}
