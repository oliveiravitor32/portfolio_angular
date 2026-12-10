import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/* ícone do GitHub ou do LinkedIn antes do texto de um link; para outros endereços não desenha nada */
@Component({
	selector: 'app-icone-rede',
	template: `
		@switch (rede()) {
			@case ('github') {
				<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/></svg>
			}
			@case ('linkedin') {
				<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M0 1.15C0 .52.52 0 1.17 0h13.66C15.48 0 16 .52 16 1.15v13.7c0 .63-.52 1.15-1.17 1.15H1.17C.52 16 0 15.48 0 14.85zm4.94 12.24V6.17H2.54v7.22zM3.74 5.18c.84 0 1.36-.55 1.36-1.25-.02-.71-.52-1.25-1.35-1.25s-1.37.54-1.37 1.25c0 .7.52 1.25 1.34 1.25zm4.91 8.21V9.36c0-.22.02-.43.08-.59.17-.43.57-.88 1.23-.88.87 0 1.21.66 1.21 1.63v3.87h2.4V9.25c0-2.22-1.18-3.25-2.76-3.25-1.27 0-1.85.7-2.16 1.19v.03h-.02l.02-.03V6.17h-2.4c.03.68 0 7.22 0 7.22z"/></svg>
			}
		}
	`,
	styles: `
		:host {
			display: contents;
		}
		svg {
			width: 1em;
			height: 1em;
			flex: none;
			margin-right: 0.4em;
			vertical-align: -0.125em;
		}
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconeRedeComponent {
	readonly url = input<string | null | undefined>('');

	readonly rede = computed(() => {
		const url = (this.url() ?? '').toLowerCase();
		if (url.includes('github.com')) return 'github';
		if (url.includes('linkedin.com')) return 'linkedin';
		return null;
	});
}
