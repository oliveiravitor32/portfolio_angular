import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

/* domínio público do site: único lugar onde ele aparece no código */
export const SITE_URL = 'https://angular-portfolio-oliveiravitor32.vercel.app';
export const DEFAULT_OG_IMAGE = 'assets/images/og-image.jpg';
export const DEFAULT_DESCRIPTION =
	'Ajudo a transformar etapas feitas em planilhas e e-mails em produto web, com API em .NET, front-end em React e SQL Server. Formando em dez/2026, aberto a vagas júnior.';

export interface SeoData {
	title: string;
	description?: string;
	/* caminho da rota, sem domínio (ex.: /projetos/riffrush) */
	path?: string;
	image?: string;
	noindex?: boolean;
}

@Injectable({ providedIn: 'root' })
export class SeoService {
	private readonly title = inject(Title);
	private readonly meta = inject(Meta);
	private readonly document = inject(DOCUMENT);
	private readonly router = inject(Router);

	/* rotas fixas trazem `data.seo`; páginas de detalhe chamam update() */
	init(): void {
		this.router.events
			.pipe(filter((e) => e instanceof NavigationEnd))
			.subscribe(() => {
				let route: ActivatedRoute = this.router.routerState.root;
				while (route.firstChild) route = route.firstChild;
				const seo = route.snapshot.data['seo'] as SeoData | undefined;
				if (seo) {
					const path = this.router.url.split(/[?#]/)[0];
					this.update({ ...seo, path: seo.noindex ? undefined : path });
				}
			});
	}

	update(data: SeoData): void {
		const description = data.description ?? DEFAULT_DESCRIPTION;
		const url = data.path !== undefined ? this.absolute(data.path) : null;
		const image = this.absolute('/' + (data.image ?? DEFAULT_OG_IMAGE).replace(/^\//, ''));

		this.title.setTitle(data.title);
		this.setName('description', description);
		this.setName('robots', data.noindex ? 'noindex, follow' : 'index, follow');
		this.setProperty('og:type', 'website');
		this.setProperty('og:site_name', 'Vitor Santos');
		this.setProperty('og:locale', 'pt_BR');
		this.setProperty('og:title', data.title);
		this.setProperty('og:description', description);
		this.setProperty('og:image', image);
		this.setName('twitter:card', 'summary_large_image');
		this.setName('twitter:title', data.title);
		this.setName('twitter:description', description);
		this.setName('twitter:image', image);

		if (url) this.setProperty('og:url', url);
		else this.meta.removeTag('property="og:url"');
		this.setCanonical(url);
	}

	private absolute(path: string): string {
		return SITE_URL + (path === '/' ? '/' : path.replace(/\/$/, ''));
	}

	private setName(name: string, content: string): void {
		this.meta.updateTag({ name, content });
	}

	private setProperty(property: string, content: string): void {
		this.meta.updateTag({ property, content });
	}

	private setCanonical(url: string | null): void {
		let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
		if (!url) {
			link?.remove();
			return;
		}
		if (!link) {
			link = this.document.createElement('link');
			link.setAttribute('rel', 'canonical');
			this.document.head.appendChild(link);
		}
		link.setAttribute('href', url);
	}
}
