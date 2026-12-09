import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IHomeData } from '../../interfaces/home/home-data.interface';

@Component({
	selector: 'app-how-i-work',
	templateUrl: './how-i-work.component.html',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HowIWorkComponent {
	readonly dados = input.required<IHomeData['metodo']>();
}
