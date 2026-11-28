import { Component ,Input} from '@angular/core';

@Component({
  selector: 'app-prayer-card',
  standalone: true,
  imports: [],
  templateUrl: './prayer-card.component.html',
  styleUrl: './prayer-card.component.css'
})
export class PrayerCardComponent {
   @Input() prayer: any;

}
