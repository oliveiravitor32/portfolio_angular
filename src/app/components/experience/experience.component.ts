import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IHomeData } from '../../interfaces/home/home-data.interface';

@Component({
	selector: 'app-experience',
	templateUrl: './experience.component.html',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceComponent {
	/* na página própria o título vira h1 */
	readonly pagina = input(false);
	readonly dados = input.required<IHomeData['experiencia']>();
}
