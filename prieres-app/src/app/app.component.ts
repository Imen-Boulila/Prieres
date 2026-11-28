import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DateInfoComponent } from '././date-info/date-info.component';
import { PrayerListComponent } from './prayer-list/prayer-list.component';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, DateInfoComponent,PrayerListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'prieres-app';
}
