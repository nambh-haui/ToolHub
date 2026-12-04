import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ThIconComponent } from '../../shared/design-system/icon/th-icon.component';

@Component({
  selector: 'th-not-found-page',
  imports: [RouterLink, ThIconComponent, TranslatePipe],
  templateUrl: './not-found-page.component.html',
  styleUrl: './not-found-page.component.scss',
})
export class NotFoundPageComponent {}
