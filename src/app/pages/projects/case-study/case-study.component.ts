import { IconeRedeComponent } from '../../../components/icone-rede/icone-rede.component';
import { isPlatformBrowser } from '@angular/common';
import {
	AfterViewChecked,
	ChangeDetectionStrategy,
	Component,
	ElementRef,
	NgZone,
	OnDestroy,
	OnInit,
	PLATFORM_ID,
	inject,
} from '@angular/core';
import { Title } from '@angular/platform-browser';
import { SeoService } from '../../../services/seo.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import {
	ICaseStudy,
	ICaseStudyLink,
	ICaseStudyMedia,
} from 'src/app/interfaces/projects/case-study.interface';
import { IProjectItem } from 'src/app/interfaces/projects/project-item.interface';
import { DataService } from 'src/app/services/data.service';

interface ITocItem {
	id: string;
	title: string;
}

@Component({
	selector: 'app-case-study',
	templateUrl: './case-study.component.html',
	styleUrls: ['./case-study.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [IconeRedeComponent, RouterLink],
})
export class CaseStudyComponent implements OnInit, AfterViewChecked, OnDestroy {
	readonly toc: ITocItem[] = [
		{ id: 'problema', title: 'Problema' },
		{ id: 'minha-parte', title: 'Minha parte' },
		{ id: 'arquitetura', title: 'Arquitetura' },
		{ id: 'decisoes', title: 'Decisões' },
		{ id: 'desafios', title: 'Desafios' },
		{ id: 'resultados', title: 'Resultados e limites' },
		{ id: 'melhorias', title: 'O que eu faria diferente' },
	];

	project: IProjectItem | null = null;
	caseStudy: ICaseStudy | null = null;
	links: ICaseStudyLink[] = [];
	activeSectionId = '';

	private observer?: IntersectionObserver;
	private observedSlug = '';
	private routeSubscription?: Subscription;
	private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
	private readonly _seo = inject(SeoService);

	constructor(
		private readonly _route: ActivatedRoute,
		private readonly _router: Router,
		private readonly _dataService: DataService,
		private readonly _title: Title,
		private readonly _elementRef: ElementRef<HTMLElement>,
		private readonly _zone: NgZone,
	) {}

	get stageMedia(): ICaseStudyMedia | null {
		return this.caseStudy?.media[0] ?? null;
	}

	get extraMedia(): ICaseStudyMedia[] {
		return this.caseStudy?.media.slice(1) ?? [];
	}

	ngOnInit(): void {
		this.routeSubscription = this._route.paramMap.subscribe((params) =>
			this.loadCaseStudy(params.get('slug') ?? ''),
		);
	}

	/* observa as seções depois que o texto é renderizado */
	ngAfterViewChecked(): void {
		if (!this.isBrowser || !this.caseStudy) return;
		if (this.observedSlug !== this.caseStudy.slug) {
			this.observedSlug = this.caseStudy.slug;
			this.observeSections();
		}
	}

	ngOnDestroy(): void {
		this.observer?.disconnect();
		this.routeSubscription?.unsubscribe();
	}

	scrollToSection(event: Event, id: string): void {
		if (!this.isBrowser) return;
		const target = document.getElementById(id);
		if (!target) return;
		event.preventDefault();
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
		target.focus({ preventScroll: true });
		this.activeSectionId = id;
		history.replaceState(null, '', `${location.pathname}#${id}`);
	}

	private loadCaseStudy(slug: string): void {
		/* a rota usa o slug do projeto; o estudo de caso tem o seu próprio slug */
		const caseStudySlug = this._dataService.getProject(slug)?.case_study_slug;
		const result = caseStudySlug
			? this._dataService.getCaseStudy(caseStudySlug)
			: null;

		if (!result) {
			this._router.navigate(['/projetos']);
			return;
		}

		this.project = result.project;
		this.caseStudy = result.caseStudy;
		this.links = result.caseStudy.links ?? [
			...(result.project.demo_url
				? [{ label: 'Abrir demo', url: result.project.demo_url }]
				: []),
			...(result.project.code_url
				? [{ label: 'Código', url: result.project.code_url }]
				: []),
		];
		this._seo.update({
			title: `${result.project.title} · Estudo de caso | Vitor Santos`,
			description: result.caseStudy.subtitle,
			path: `/projetos/${slug}/estudo-de-caso`,
			image: result.project.og_image,
		});
	}

	/* acende no índice a seção que está no topo da área de leitura */
	private observeSections(): void {
		this.observer?.disconnect();
		const sections =
			this._elementRef.nativeElement.querySelectorAll<HTMLElement>('.cs-secao');

		this.observer = new IntersectionObserver(
			(entries) => {
				const visible = entries
					.filter((entry) => entry.isIntersecting)
					.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
				if (visible.length) {
					this._zone.run(() => (this.activeSectionId = visible[0].target.id));
				}
			},
			{ rootMargin: '-20% 0px -65% 0px' },
		);

		sections.forEach((section) => this.observer?.observe(section));
	}
}
