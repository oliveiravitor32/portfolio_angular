import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnDestroy, inject } from '@angular/core';
import { ContactCtaComponent } from '../../components/contact-cta/contact-cta.component';
import { EventsTeaserComponent } from '../../components/events-teaser/events-teaser.component';
import { ExperienceComponent } from '../../components/experience/experience.component';
import { FeaturedComponent } from '../../components/featured/featured.component';
import { HeroComponent } from '../../components/hero/hero.component';
import { HowIWorkComponent } from '../../components/how-i-work/how-i-work.component';
import { ProofStripComponent } from '../../components/proof-strip/proof-strip.component';
import { DataService } from '../../services/data.service';
import { SITE_URL } from '../../services/seo.service';

@Component({
	selector: 'app-home',
	templateUrl: './home.component.html',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		HeroComponent,
		ProofStripComponent,
		FeaturedComponent,
		ExperienceComponent,
		HowIWorkComponent,
		EventsTeaserComponent,
		ContactCtaComponent,
	],
})
export class HomeComponent implements OnDestroy {
	readonly dados = inject(DataService).getHomeData();
	private readonly document = inject(DOCUMENT);

	constructor() {
		/* JSON-LD Person: sai no HTML do prerender; na hidratação reaproveita a tag */
		const id = 'jsonld-person';
		if (this.document.getElementById(id)) return;
		const script = this.document.createElement('script');
		script.id = id;
		script.type = 'application/ld+json';
		script.textContent = JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'Person',
			name: 'Vitor Santos',
			jobTitle: 'Desenvolvedor Full Stack',
			url: SITE_URL + '/',
			image: `${SITE_URL}/assets/images/profile.webp`,
			knowsAbout: ['.NET', 'C#', 'React', 'Angular', 'SQL Server', 'TypeScript'],
			sameAs: [
				'https://www.linkedin.com/in/vitor-oliveira32',
				'https://github.com/oliveiravitor32',
			],
		});
		this.document.head.appendChild(script);
	}

	ngOnDestroy(): void {
		this.document.getElementById('jsonld-person')?.remove();
	}
}
