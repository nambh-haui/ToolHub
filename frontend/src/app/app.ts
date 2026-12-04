import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppFooterComponent } from './layout/footer/app-footer.component';
import { AppHeaderComponent } from './layout/header/app-header.component';

@Component({
  selector: 'th-root',
  imports: [RouterOutlet, AppHeaderComponent, AppFooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
