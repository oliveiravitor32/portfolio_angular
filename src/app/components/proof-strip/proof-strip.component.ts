import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IHomeProva } from '../../interfaces/home/home-data.interface';

@Component({
	selector: 'app-proof-strip',
	templateUrl: './proof-strip.component.html',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProofStripComponent {
	readonly dados = input.required<IHomeProva[]>();
}
