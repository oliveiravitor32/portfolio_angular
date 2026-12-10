import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type ThemeMode = 'system' | 'light' | 'dark';

const STORAGE_KEY = 'theme';

/* O tema vai no atributo data-theme do <html>. Um script no index.html aplica o
   tema salvo antes da primeira pintura, para a página não piscar no tema errado. */
@Injectable({
	providedIn: 'root',
})
export class ThemeService {
	private readonly document = inject(DOCUMENT);
	private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
	private readonly media = this.isBrowser
		? window.matchMedia('(prefers-color-scheme: dark)')
		: null;
	private mode = new BehaviorSubject<ThemeMode>('system');
	private darkMode = new BehaviorSubject<boolean>(false);
	public mode$ = this.mode.asObservable();
	public darkMode$ = this.darkMode.asObservable();

	constructor() {
		if (!this.isBrowser) return;

		const stored = this.readStorage();
		this.setMode(stored === 'light' || stored === 'dark' ? stored : 'system');

		/* no modo "sistema", acompanha a troca de tema do sistema operacional */
		this.media?.addEventListener('change', () => {
			if (this.mode.value === 'system') this.applyTheme();
		});
	}

	setMode(mode: ThemeMode): void {
		this.mode.next(mode);
		this.writeStorage(mode === 'system' ? null : mode);
		this.applyTheme();
	}

	/* alterna entre claro e escuro (atalho T) */
	toggle(): void {
		this.setMode(this.darkMode.value ? 'light' : 'dark');
	}

	isDarkMode(): boolean {
		return this.darkMode.value;
	}

	private applyTheme(): void {
		const isDark =
			this.mode.value === 'dark' ||
			(this.mode.value === 'system' && !!this.media?.matches);
		this.darkMode.next(isDark);
		this.document.documentElement.dataset['theme'] = isDark ? 'dark' : 'light';
	}

	private readStorage(): string | null {
		try {
			return localStorage.getItem(STORAGE_KEY);
		} catch {
			return null;
		}
	}

	private writeStorage(value: string | null): void {
		try {
			if (value) localStorage.setItem(STORAGE_KEY, value);
			else localStorage.removeItem(STORAGE_KEY);
		} catch {
			/* armazenamento bloqueado: o tema só não fica salvo */
		}
	}
}
