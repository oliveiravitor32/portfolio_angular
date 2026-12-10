import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IActivityItem } from '../../interfaces/activities/activity-item.interface';

/* item de atividade usado na home e na página de atividades */
@Component({
	selector: 'app-activity-item',
	templateUrl: './activity-item.component.html',
	styleUrls: ['./activity-item.component.css'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [RouterLink],
})
export class ActivityItemComponent {
	readonly atividade = input.required<IActivityItem>();
	readonly nivel = input<2 | 3>(2);
}
