import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { DEFAULT_DESCRIPTION } from './services/seo.service';

export const routes: Routes = [
	{
		path: '',
		component: HomeComponent,
		data: {
			seo: {
				title: 'Vitor Santos | Desenvolvedor Full Stack (.NET, React e SQL Server)',
				description: DEFAULT_DESCRIPTION,
			},
		},
	},
	{
		path: 'projetos',
		children: [
			{
				path: '',
				data: {
					seo: {
						title: 'Projetos | Vitor Santos',
						description:
							'Projetos de Vitor Santos: RiffRush (jogo de ritmo multiplayer em Rust/WASM), TCC de IoT, Riftlytics, leitor de PDF e outros, com código e demos.',
					},
				},
				loadComponent: () =>
					import('./pages/projects/projects.component').then(
						(m) => m.ProjectsComponent,
					),
			},
			{
				path: ':slug',
				loadComponent: () =>
					import('./pages/projects/project-post/project-post.component').then(
						(m) => m.ProjectPostComponent,
					),
			},
			{
				path: ':slug/estudo-de-caso',
				loadComponent: () =>
					import('./pages/projects/case-study/case-study.component').then(
						(m) => m.CaseStudyComponent,
					),
			},
		],
	},
	{
		path: 'experiencia',
		data: {
			seo: {
				title: 'Experiência | Vitor Santos',
				description:
					'Experiência profissional e formação de Vitor Santos, desenvolvedor full stack com .NET, React e SQL Server.',
			},
		},
		loadComponent: () =>
			import('./pages/experience/experience-page.component').then(
				(m) => m.ExperiencePageComponent,
			),
	},
	{
		path: 'contato',
		data: {
			seo: {
				title: 'Contato | Vitor Santos',
				description:
					'Fale com Vitor Santos, desenvolvedor full stack com .NET, React e SQL Server, aberto a vagas júnior.',
			},
		},
		loadComponent: () =>
			import('./pages/contact/contact-page.component').then(
				(m) => m.ContactPageComponent,
			),
	},
	{
		path: 'atividades',
		children: [
			{
				path: '',
				data: {
					seo: {
						title: 'Atividades | Vitor Santos',
						description:
							'Eventos, apresentações e palestras de que Vitor Santos participou em jornadas acadêmicas e de tecnologia.',
					},
				},
				loadComponent: () =>
					import('./pages/activities/activities.component').then(
						(m) => m.ActivitiesComponent,
					),
			},
			{
				path: ':slug',
				loadComponent: () =>
					import('./pages/activities/activity-post/activity-post.component').then(
						(m) => m.ActivityPostComponent,
					),
			},
		],
	},
	/* endereços antigos, que já foram compartilhados */
	{ path: 'eventos', redirectTo: 'atividades', pathMatch: 'full' },
	{ path: 'eventos/:slug', redirectTo: 'atividades/:slug' },
	/* gerada no build e copiada para 404.html, que a Vercel serve com status 404 */
	{
		path: '404',
		data: { seo: { title: 'Página não encontrada | Vitor Santos', noindex: true } },
		loadComponent: () =>
			import('./pages/page-not-found/page-not-found.component').then(
				(m) => m.PageNotFoundComponent,
			),
	},
	{
		path: '**',
		data: { seo: { title: 'Página não encontrada | Vitor Santos', noindex: true } },
		loadComponent: () =>
			import('./pages/page-not-found/page-not-found.component').then(
				(m) => m.PageNotFoundComponent,
			),
	},
];
