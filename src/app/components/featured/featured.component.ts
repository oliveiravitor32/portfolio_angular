import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IHomeData } from '../../interfaces/home/home-data.interface';

@Component({
	selector: 'app-featured',
	templateUrl: './featured.component.html',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [RouterLink],
})
export class FeaturedComponent {
	readonly dados = input.required<IHomeData['projetos']>();
}
