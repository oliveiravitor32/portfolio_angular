import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
	ChangeDetectionStrategy,
	Component,
	DestroyRef,
	ElementRef,
	PLATFORM_ID,
	afterNextRender,
	inject,
	signal,
	viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { EasterEggService } from '../../services/easter-egg.service';
import { ThemeService } from '../../services/theme.service';

export const EMAIL = 'oliveiravitor327@gmail.com';

const TECLAS_TRILHO: Record<string, number> = { d: 0, f: 1, j: 2, k: 3 };
const SECOES = ['projetos', 'experiencia', 'atividades', 'contato'];

interface NotaCaindo {
	id: number;
	trilho: number;
}

/* Trilhos de fundo, easter egg D F J K, barra de leitura e atalhos de teclado. */
@Component({
	selector: 'app-rails',
	templateUrl: './rails.component.html',
	styleUrls: ['./rails.component.css'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RailsComponent {
	private readonly document = inject(DOCUMENT);
	private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
	private readonly router = inject(Router);
	private readonly theme = inject(ThemeService);
	private readonly egg = inject(EasterEggService);
	private readonly destroyRef = inject(DestroyRef);

	readonly trilhos = [0, 1, 2, 3];
	readonly acesos = signal<boolean[]>([false, false, false, false]);
	readonly notas = signal<NotaCaindo[]>([]);
	readonly progresso = signal(0);
	readonly combo = signal(0);
	readonly hudVisivel = signal(false);
	readonly aviso = signal('');

	private readonly dialogo = viewChild<ElementRef<HTMLDialogElement>>('dialogo');
	private proximaNota = 0;
	private ultimoToque = 0;
	private hudTimer?: ReturnType<typeof setTimeout>;
	private avisoTimer?: ReturnType<typeof setTimeout>;
	private semAnimacao = false;
	private toque = false;

	constructor() {
		afterNextRender(() => {
			const reduz = matchMedia('(prefers-reduced-motion: reduce)');
			const toque = matchMedia('(hover: none) and (pointer: coarse)');
			this.semAnimacao = reduz.matches;
			this.toque = toque.matches;
			const aoMudarMovimento = (e: MediaQueryListEvent) => (this.semAnimacao = e.matches);
			const aoMudarToque = (e: MediaQueryListEvent) => (this.toque = e.matches);
			reduz.addEventListener('change', aoMudarMovimento);
			toque.addEventListener('change', aoMudarToque);

			let pendente = false;
			const aoRolar = () => {
				if (pendente) return;
				pendente = true;
				requestAnimationFrame(() => {
					const el = this.document.documentElement;
					const total = el.scrollHeight - innerHeight;
					this.progresso.set(total > 0 ? Math.min(1, scrollY / total) : 0);
					pendente = false;
				});
			};
			const aoTeclar = (e: KeyboardEvent) => this.teclar(e);

			addEventListener('scroll', aoRolar, { passive: true });
			addEventListener('resize', aoRolar, { passive: true });
			addEventListener('keydown', aoTeclar);
			aoRolar();

			this.destroyRef.onDestroy(() => {
				removeEventListener('scroll', aoRolar);
				removeEventListener('resize', aoRolar);
				removeEventListener('keydown', aoTeclar);
				reduz.removeEventListener('change', aoMudarMovimento);
				toque.removeEventListener('change', aoMudarToque);
				clearTimeout(this.hudTimer);
				clearTimeout(this.avisoTimer);
			});
		});
	}

	fecharDialogo(): void {
		this.dialogo()?.nativeElement.close();
	}

	private teclar(e: KeyboardEvent): void {
		if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
		const alvo = e.target as HTMLElement | null;
		if (alvo && (alvo.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(alvo.tagName))) return;
		if (this.dialogo()?.nativeElement.open) return;

		const tecla = (e.key || '').toLowerCase();

		if (tecla === '?') {
			e.preventDefault();
			this.dialogo()?.nativeElement.showModal();
			return;
		}
		if (tecla === 't') {
			this.theme.toggle();
			return;
		}
		if (tecla === 'c') {
			this.copiarEmail();
			return;
		}
		if (/^[1-4]$/.test(tecla)) {
			this.irParaSecao(SECOES[Number(tecla) - 1], e);
			return;
		}
		if (tecla in TECLAS_TRILHO) this.tocar(TECLAS_TRILHO[tecla]);
	}

	private irParaSecao(id: string, e: KeyboardEvent): void {
		if (this.router.url.split(/[?#]/)[0] !== '/') return;
		const secao = this.document.getElementById(id);
		if (!secao) return;
		e.preventDefault();
		const titulo = secao.querySelector<HTMLElement>('h2') ?? secao;
		if (!titulo.hasAttribute('tabindex')) titulo.setAttribute('tabindex', '-1');
		secao.scrollIntoView({ behavior: this.semAnimacao ? 'auto' : 'smooth' });
		titulo.focus({ preventScroll: true });
	}

	private copiarEmail(): void {
		const avisar = (texto: string) => {
			this.aviso.set(texto);
			clearTimeout(this.avisoTimer);
			this.avisoTimer = setTimeout(() => this.aviso.set(''), 3000);
		};
		if (navigator.clipboard && isSecureContext) {
			navigator.clipboard.writeText(EMAIL).then(
				() => avisar(`E-mail copiado: ${EMAIL}`),
				() => avisar(`E-mail: ${EMAIL}`),
			);
		} else {
			avisar(`E-mail: ${EMAIL}`);
		}
	}

	private tocar(trilho: number): void {
		if (!this.egg.ligado() || this.toque || this.semAnimacao) return;

		this.acesos.update((a) => a.map((v, i) => (i === trilho ? true : v)));
		setTimeout(() => this.acesos.update((a) => a.map((v, i) => (i === trilho ? false : v))), 120);

		const id = this.proximaNota++;
		this.notas.update((n) => [...n, { id, trilho }]);
		setTimeout(() => this.notas.update((n) => n.filter((x) => x.id !== id)), 720);

		const agora = Date.now();
		this.combo.set(agora - this.ultimoToque < 700 ? this.combo() + 1 : 1);
		this.ultimoToque = agora;
		this.hudVisivel.set(true);
		clearTimeout(this.hudTimer);
		this.hudTimer = setTimeout(() => this.hudVisivel.set(false), 1200);
	}
}
