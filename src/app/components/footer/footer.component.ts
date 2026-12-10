import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { EasterEggService } from '../../services/easter-egg.service';
import { EMAIL } from '../rails/rails.component';
import { IconeRedeComponent } from '../icone-rede/icone-rede.component';

@Component({
	selector: 'app-footer',
	templateUrl: './footer.component.html',
	imports: [IconeRedeComponent],
	styleUrls: ['./footer.component.css'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
	readonly egg = inject(EasterEggService);
	readonly email = EMAIL;
}
