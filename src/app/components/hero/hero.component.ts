import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IHomeData } from '../../interfaces/home/home-data.interface';

@Component({
	selector: 'app-hero',
	templateUrl: './hero.component.html',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {
	readonly dados = input.required<IHomeData['hero']>();
	readonly curriculoUrl = input.required<string>();
}
