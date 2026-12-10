import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VolvelleComponent } from '../volvelle/volvelle.component';
import { IHomeData } from '../../interfaces/home/home-data.interface';
import { IconeRedeComponent } from '../icone-rede/icone-rede.component';

@Component({
	selector: 'app-featured',
	templateUrl: './featured.component.html',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [IconeRedeComponent, RouterLink, VolvelleComponent],
})
export class FeaturedComponent {
	readonly dados = input.required<IHomeData['projetos']>();
}
