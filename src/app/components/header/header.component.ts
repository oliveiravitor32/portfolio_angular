import {
	ChangeDetectionStrategy,
	Component,
	ElementRef,
	inject,
	signal,
	viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { ThemeService } from '../../services/theme.service';

@Component({
	selector: 'app-header',
	templateUrl: './header.component.html',
	styleUrls: ['./header.component.css'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [RouterLink, RouterLinkActive],
	host: { '(document:keydown.escape)': 'fecharComEsc()' },
})
export class HeaderComponent {
	private readonly theme = inject(ThemeService);
	readonly escuro = toSignal(this.theme.darkMode$, { initialValue: false });
	readonly menuAberto = signal(false);
	private readonly menuBtn = viewChild<ElementRef<HTMLButtonElement>>('menuBtn');

	constructor() {
		/* fecha o menu mobile ao navegar */
		inject(Router)
			.events.pipe(filter((e) => e instanceof NavigationEnd))
			.subscribe(() => this.menuAberto.set(false));
	}

	alternarTema(): void {
		this.theme.toggle();
	}

	alternarMenu(): void {
		this.menuAberto.update((v) => !v);
	}

	/* Esc fecha o menu mobile e devolve o foco ao botão que o abriu */
	fecharComEsc(): void {
		if (!this.menuAberto()) return;
		this.menuAberto.set(false);
		this.menuBtn()?.nativeElement.focus();
	}
}
