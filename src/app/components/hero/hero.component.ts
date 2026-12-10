import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IHomeData } from '../../interfaces/home/home-data.interface';
import { IconeRedeComponent } from '../icone-rede/icone-rede.component';

@Component({
	selector: 'app-hero',
	templateUrl: './hero.component.html',
	imports: [IconeRedeComponent],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {
	readonly dados = input.required<IHomeData['hero']>();
	readonly curriculoUrl = input.required<string>();
}
