import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { IHomeData } from '../../interfaces/home/home-data.interface';
import { IconeRedeComponent } from '../icone-rede/icone-rede.component';

@Component({
	selector: 'app-contact-cta',
	templateUrl: './contact-cta.component.html',
	imports: [IconeRedeComponent],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactCtaComponent {
	readonly dados = input.required<IHomeData['contato']>();
	readonly curriculoUrl = input.required<string>();
	/* na página de contato: texto sobre mim e título em h1 */
	readonly sobre = input<string[]>([]);
	readonly aviso = signal('');

	private readonly document = inject(DOCUMENT);
	private limpar?: ReturnType<typeof setTimeout>;

	copiar(): void {
		const { email, copiado, erroCopiar } = this.dados();
		const avisar = (msg: string) => {
			this.aviso.set(msg);
			clearTimeout(this.limpar);
			this.limpar = setTimeout(() => this.aviso.set(''), 4000);
		};
		const clipboard = this.document.defaultView?.navigator.clipboard;
		if (!clipboard) {
			avisar(erroCopiar);
			return;
		}
		clipboard.writeText(email).then(
			() => avisar(copiado),
			() => avisar(erroCopiar),
		);
	}
}
