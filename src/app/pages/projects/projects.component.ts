import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IProjectItem } from 'src/app/interfaces/projects/project-item.interface';
import { DataService } from 'src/app/services/data.service';

interface ISetlistRow {
	number: string;
	slug: string;
	project: IProjectItem;
}

@Component({
	selector: 'app-projects',
	templateUrl: './projects.component.html',
	styleUrls: ['./projects.component.css'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [RouterLink],
})
export class ProjectsComponent {
	readonly stacks: string[];
	readonly archive: ISetlistRow[];
	readonly selectedStack = signal<string | null>(null);

	private readonly rows: ISetlistRow[];

	readonly visibleRows = computed(() => {
		const stack = this.selectedStack();
		return stack
			? this.rows.filter((row) => row.project.technologies.includes(stack))
			: this.rows;
	});

	constructor(dataService: DataService) {
		const toRow = (project: IProjectItem, index: number): ISetlistRow => ({
			number: String(index + 1).padStart(2, '0'),
			slug: dataService.getProjectSlug(project),
			project,
		});
		this.rows = dataService.getSetlistProjects().map(toRow);
		this.archive = dataService.getArchiveProjects().map(toRow);
		this.stacks = dataService.getSetlistStacks();
	}

	selectStack(stack: string | null): void {
		this.selectedStack.set(this.selectedStack() === stack ? null : stack);
	}
}
