import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ExperienceComponent } from '../../components/experience/experience.component';
import { DataService } from '../../services/data.service';

@Component({
	selector: 'app-experience-page',
	template: `
		<app-experience [dados]="dados.experiencia" [pagina]="true" />
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [ExperienceComponent],
})
export class ExperiencePageComponent {
	readonly dados = inject(DataService).getHomeData();
}
