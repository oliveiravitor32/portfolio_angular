import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectGalleryModalComponent } from 'src/app/components/project-gallery-modal/project-gallery-modal.component';
import { IProjectItem } from 'src/app/interfaces/projects/project-item.interface';
import { DataService } from 'src/app/services/data.service';
import { IconeRedeComponent } from '../../components/icone-rede/icone-rede.component';

interface ISetlistRow {
	slug: string;
	project: IProjectItem;
}

@Component({
	selector: 'app-projects',
	templateUrl: './projects.component.html',
	styleUrls: ['./projects.component.css'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [IconeRedeComponent, RouterLink, ProjectGalleryModalComponent],
})
export class ProjectsComponent {
	readonly stacks: string[];
	readonly archive: ISetlistRow[];
	readonly selectedStack = signal<string | null>(null);

	private readonly rows: ISetlistRow[];

	/* imagem atual do carrossel de cada projeto, por slug */
	private readonly imageIndexes = signal<Record<string, number>>({});
	readonly galleryRow = signal<ISetlistRow | null>(null);

	readonly visibleRows = computed(() => {
		const stack = this.selectedStack();
		return stack
			? this.rows.filter((row) => row.project.technologies.includes(stack))
			: this.rows;
	});

	constructor(dataService: DataService) {
		const toRow = (project: IProjectItem): ISetlistRow => ({
			slug: dataService.getProjectSlug(project),
			project,
		});
		this.rows = dataService.getSetlistProjects().map(toRow);
		this.archive = dataService.getArchiveProjects().map(toRow);
		this.stacks = dataService.getSetlistStacks();
	}

	imageIndex(row: ISetlistRow): number {
		return this.imageIndexes()[row.slug] ?? 0;
	}

	goToImage(row: ISetlistRow, index: number): void {
		const total = row.project.img_urls.length;
		if (!total) return;
		this.imageIndexes.update((map) => ({ ...map, [row.slug]: (index + total) % total }));
	}

	openGallery(row: ISetlistRow): void {
		this.galleryRow.set(row);
	}

	selectStack(stack: string | null): void {
		this.selectedStack.set(this.selectedStack() === stack ? null : stack);
	}
}
