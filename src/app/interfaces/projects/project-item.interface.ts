export type ProjectCategory = 'destaque' | 'projeto' | 'curso';

export interface IProjectItem {
	img_urls: string[];
	title: string;
	description: string;
	/* sem ele (repositório privado) a página não mostra código nem README */
	code_url?: string;
	/* slug da rota; sem ele vale o nome do repositório */
	slug?: string;
	technologies: string[];
	demo_url?: string;
	case_study_slug?: string;
	/* setlist: tipo do projeto ("Jogo multiplayer", "IoT · TCC"...) */
	type: string;
	/* número que comprova o projeto ("1.100+ testes") */
	proof?: string;
	year: number;
	category: ProjectCategory;
	/* projetos em equipe: tamanho e o que foi meu */
	team?: string;
	my_part?: string;
	/* imagem 1200x630 (JPG) para o compartilhamento; sem ela vale a padrão */
	og_image?: string;
}
