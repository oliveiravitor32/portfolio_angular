import { inject } from '@angular/core';
import { RenderMode, ServerRoute } from '@angular/ssr';
import { DataService } from './services/data.service';

/* site estático: toda rota é gerada no build, para o LinkedIn e o Google lerem o HTML */
export const serverRoutes: ServerRoute[] = [
	{
		path: 'projetos/:slug',
		renderMode: RenderMode.Prerender,
		async getPrerenderParams() {
			const data = inject(DataService);
			return data
				.getProjectsData()
				.projects.map((project) => ({ slug: data.getProjectSlug(project) }));
		},
	},
	{
		path: 'projetos/:slug/estudo-de-caso',
		renderMode: RenderMode.Prerender,
		async getPrerenderParams() {
			const data = inject(DataService);
			return data
				.getProjectsData()
				.projects.filter((project) => project.case_study_slug)
				.map((project) => ({ slug: data.getProjectSlug(project) }));
		},
	},
	{
		path: 'atividades/:slug',
		renderMode: RenderMode.Prerender,
		async getPrerenderParams() {
			return inject(DataService)
				.getActivities()
				.map((activity) => ({ slug: activity.slug }));
		},
	},
	{ path: 'eventos/:slug', renderMode: RenderMode.Client },
	{ path: '**', renderMode: RenderMode.Prerender },
];
