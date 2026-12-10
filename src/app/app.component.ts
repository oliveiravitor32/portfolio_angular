import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ThemeService } from './services/theme.service';
import { HeaderComponent } from './components/header/header.component';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './components/footer/footer.component';
import { RailsComponent } from './components/rails/rails.component';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [HeaderComponent, RouterOutlet, FooterComponent, RailsComponent]
})
export class AppComponent implements OnInit {
	title = 'portfolio';

	constructor(private themeService: ThemeService) {}

	ngOnInit(): void {}
}
