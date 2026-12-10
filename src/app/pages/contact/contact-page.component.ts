import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContactCtaComponent } from '../../components/contact-cta/contact-cta.component';
import { DataService } from '../../services/data.service';

@Component({
	selector: 'app-contact-page',
	template: `<app-contact-cta [dados]="dados.contato" [curriculoUrl]="dados.curriculoUrl" [sobre]="dados.sobreMim" />`,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [ContactCtaComponent],
})
export class ContactPageComponent {
	readonly dados = inject(DataService).getHomeData();
}
