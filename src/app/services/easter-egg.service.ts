import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';

const STORAGE_KEY = 'trilhos';

/* Liga/desliga os trilhos interativos (D F J K). A escolha fica no localStorage. */
@Injectable({
	providedIn: 'root',
})
export class EasterEggService {
	private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
	readonly ligado = signal(true);

	constructor() {
		if (!this.isBrowser) return;
		try {
			this.ligado.set(localStorage.getItem(STORAGE_KEY) !== 'off');
		} catch {
			/* armazenamento bloqueado: fica ligado */
		}
	}

	alternar(): void {
		const novo = !this.ligado();
		this.ligado.set(novo);
		try {
			localStorage.setItem(STORAGE_KEY, novo ? 'on' : 'off');
		} catch {
			/* só não fica salvo */
		}
	}
}
