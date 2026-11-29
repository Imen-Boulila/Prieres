import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-date-info',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './date-info.component.html',
  styleUrl: './date-info.component.css'
})
export class DateInfoComponent {
    dateActuelle: Date = new Date();
    dateHijri: string = new Intl.DateTimeFormat('fr-FR-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(new Date());
}
