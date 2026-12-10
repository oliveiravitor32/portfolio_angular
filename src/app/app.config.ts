import {
	ApplicationConfig,
	inject,
	provideAppInitializer,
	provideZoneChangeDetection,
} from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import {
	provideClientHydration,
	withEventReplay,
} from '@angular/platform-browser';
import {
	provideRouter,
	withInMemoryScrolling,
} from '@angular/router';
import { routes } from './app.routes';
import { SeoService } from './services/seo.service';

export const appConfig: ApplicationConfig = {
	providers: [
		provideZoneChangeDetection({ eventCoalescing: true }),
		provideRouter(
			routes,
			withInMemoryScrolling({
				scrollPositionRestoration: 'enabled',
				anchorScrolling: 'enabled',
			}),
		),
		provideHttpClient(withFetch()),
		provideClientHydration(withEventReplay()),
		/* antes da primeira navegação, para o prerender já sair com as metas */
		provideAppInitializer(() => inject(SeoService).init()),
	],
};
