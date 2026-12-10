import { IconeRedeComponent } from '../../../components/icone-rede/icone-rede.component';
import { isPlatformBrowser } from '@angular/common';
import {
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
	IActivityImage,
	IActivityItem,
} from 'src/app/interfaces/activities/activity-item.interface';
import { DataService } from 'src/app/services/data.service';
import { ProjectGalleryModalComponent } from '../../../components/project-gallery-modal/project-gallery-modal.component';

@Component({
    selector: 'app-activity-post',
    templateUrl: './activity-post.component.html',
    styleUrls: ['./activity-post.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [IconeRedeComponent, RouterLink, ProjectGalleryModalComponent]
})
export class ActivityPostComponent
	implements OnInit, OnDestroy
{
	/* id fixo da seção de pessoas, que entra no sumário depois das seções do texto */
	readonly peopleSectionId = 'quem-fez-parte';

	activeSectionId: string = '';

	activity: IActivityItem | null = null;
	imageSources: string[] = [];

	/* como no LinkedIn: a grade mostra até 5 fotos e a última indica quantas faltam */
	private readonly maxVisibleImages = 5;

	/* calculados ao carregar: getters criavam arrays novos a cada detecção (NG0956) */
	visibleImages: IActivityImage[] = [];
	hiddenImagesCount: number = 0;
	tocItems: { id: string; title: string }[] = [];

	galleryOpen: boolean = false;
	galleryStartIndex: number = 0;

	private readonly originalTitle: string;
	private routeSubscription?: Subscription;
	private sectionObserver?: IntersectionObserver;
	private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
	private readonly _seo = inject(SeoService);

	constructor(
		private readonly _route: ActivatedRoute,
		private readonly _router: Router,
		private readonly _dataService: DataService,
		private readonly _title: Title,
		private readonly _elementRef: ElementRef<HTMLElement>,
		private readonly _zone: NgZone,
	) {
		this.originalTitle = this._title.getTitle();
	}

	ngOnInit(): void {
		this.routeSubscription = this._route.paramMap.subscribe((params) =>
			this.loadActivity(params.get('slug') ?? ''),
		);
	}


	scrollToSection(event: Event, id: string): void {
		event.preventDefault();
		const target = document.getElementById(id);
		if (!target) return;
		target.scrollIntoView({ behavior: 'smooth', block: 'start' });
		this.activeSectionId = id;
		history.replaceState(null, '', `${location.pathname}#${id}`);
	}

	ngOnDestroy(): void {
		this.sectionObserver?.disconnect();
		this.routeSubscription?.unsubscribe();
		this._title.setTitle(this.originalTitle);
	}

	openGallery(index: number): void {
		this.galleryStartIndex = index;
		this.galleryOpen = true;
	}

	closeGallery(): void {
		this.galleryOpen = false;
	}

	private loadActivity(slug: string): void {
		const activity = this._dataService.getActivity(slug);

		if (!activity) {
			this._router.navigate(['/atividades']);
			return;
		}

		this.activity = activity;
		this.imageSources = (activity.images ?? []).map((image) => image.src);
		this.visibleImages = (activity.images ?? []).slice(0, this.maxVisibleImages);
		this.hiddenImagesCount = (activity.images?.length ?? 0) - this.visibleImages.length;
		const items = activity.sections.map(({ id, title }) => ({ id, title }));
		this.tocItems = activity.people?.length
			? [...items, { id: this.peopleSectionId, title: 'Quem fez parte' }]
			: items;
		/* a seção ativa começa definida antes da renderização, não depois dela (NG0100) */
		this.activeSectionId = this.tocItems[0]?.id ?? '';
		/* observa as seções depois que o texto da atividade é renderizado */
		if (this.isBrowser) setTimeout(() => this.observeSections());
		this._seo.update({
			title: `${activity.title} · Atividades | Vitor Santos`,
			description: activity.summary,
			path: `/atividades/${activity.slug}`,
		});
	}

	/* marca no sumário a seção que está no topo da área de leitura */
	private observeSections(): void {
		this.sectionObserver?.disconnect();
		const sections = this._elementRef.nativeElement.querySelectorAll<HTMLElement>(
			'.post__section',
		);

		this.sectionObserver = new IntersectionObserver(
			(entries) => {
				const visible = entries
					.filter((entry) => entry.isIntersecting)
					.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
				if (visible.length) {
					this._zone.run(() => (this.activeSectionId = visible[0].target.id));
				}
			},
			{ rootMargin: '-15% 0px -70% 0px' },
		);

		sections.forEach((section) => this.sectionObserver?.observe(section));
	}
}
