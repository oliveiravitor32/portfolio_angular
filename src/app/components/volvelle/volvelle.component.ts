import {
	ChangeDetectionStrategy,
	Component,
	DestroyRef,
	ElementRef,
	afterNextRender,
	computed,
	inject,
	input,
	signal,
	viewChild,
} from '@angular/core';
import { IHomeImagem } from '../../interfaces/home/home-data.interface';

/* mesmos valores da Volvelle do RiffRush (frontend/src/shared/ui/volvelle/geometria.ts) */
const DURACAO_DO_GIRO_MS = 1150;
const FOLGA = 12;

/*
 * Disco giratório de papel, trazido do RiffRush: o card mostra a metade de cima do disco;
 * meia volta em torno do meio da borda de baixo traz a outra metade, com o outro modo.
 */
@Component({
	selector: 'app-volvelle',
	templateUrl: './volvelle.component.html',
	styleUrls: ['./volvelle.component.css'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VolvelleComponent {
	/* a primeira imagem fica em cima (Rock); a segunda, de ponta-cabeça embaixo (Mania) */
	readonly imagens = input.required<IHomeImagem[]>();
	readonly rotulos = input.required<[string, string]>();

	readonly virada = signal(false);
	readonly girando = signal(false);
	/* até o primeiro clique o botão pulsa de leve, chamando atenção */
	readonly usado = signal(false);
	readonly duracao = DURACAO_DO_GIRO_MS;

	private readonly quadro = viewChild.required<ElementRef<HTMLElement>>('quadro');
	private readonly tamanho = signal({ largura: 0, altura: 0 });
	private espera?: ReturnType<typeof setTimeout>;
	private semMovimento = false;

	/* o card inteiro cabe na metade de cima do disco */
	readonly geometria = computed(() => {
		const { largura, altura } = this.tamanho();
		const raio = Math.ceil(Math.hypot(largura / 2, altura)) + FOLGA;
		return { raio, largura, altura, esquerda: largura / 2 - raio, topo: altura - raio };
	});
	readonly medido = computed(() => this.tamanho().largura > 0);

	constructor() {
		const destroyRef = inject(DestroyRef);
		afterNextRender(() => {
			this.semMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;
			const el = this.quadro().nativeElement;
			const medir = () => this.tamanho.set({ largura: el.clientWidth, altura: el.clientHeight });
			medir();
			const observer = new ResizeObserver(medir);
			observer.observe(el);
			destroyRef.onDestroy(() => {
				observer.disconnect();
				clearTimeout(this.espera);
			});
		});
	}

	alternar(): void {
		if (this.girando()) return;
		this.usado.set(true);
		this.virada.update((v) => !v);
		if (this.semMovimento) return;
		this.girando.set(true);
		this.espera = setTimeout(() => this.girando.set(false), DURACAO_DO_GIRO_MS + 50);
	}
}
