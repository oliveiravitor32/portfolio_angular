import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ActivityItemComponent } from '../activity-item/activity-item.component';
import { IHomeData } from '../../interfaces/home/home-data.interface';
import { DataService } from '../../services/data.service';

@Component({
	selector: 'app-events-teaser',
	templateUrl: './events-teaser.component.html',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [RouterLink, ActivityItemComponent],
})
export class EventsTeaserComponent {
	readonly dados = input.required<IHomeData['atividades']>();

	/* na home vão só as 3 mais recentes; o resto fica em /atividades */
	readonly atividades = [...inject(DataService).getActivities()]
		.sort((a, b) => b.date.localeCompare(a.date))
		.slice(0, 3);
}
