import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IHomeData } from '../../interfaces/home/home-data.interface';

@Component({
	selector: 'app-events-teaser',
	templateUrl: './events-teaser.component.html',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [RouterLink],
})
export class EventsTeaserComponent {
	readonly dados = input.required<IHomeData['eventos']>();
}
