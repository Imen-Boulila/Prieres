import { Component, OnInit } from '@angular/core';
import { PrayerService } from '../services/prayer.service';
import { PrayerCardComponent } from '../prayer-card/prayer-card.component';
@Component({
  selector: 'app-prayer-list',
  standalone: true,
  imports: [PrayerCardComponent],
  templateUrl: './prayer-list.component.html',
  styleUrl: './prayer-list.component.css'
})
export class PrayerListComponent implements OnInit {

  // Tableau contenant les cinq prières
  prayers: any[] = [];

  // Injection du service
  constructor(private prayerService: PrayerService) { }

  // Exécution au chargement du composant
  ngOnInit(): void {
    this.loadPrayerTimes();
  }

  // Récupération des horaires depuis l'API
  loadPrayerTimes(): void {

    // Coordonnées de Sfax
    const latitude =  34.747847;
    const longitude = 10.766163;

    this.prayerService.getPrayerTimes(latitude, longitude)
      .subscribe({

        next: (response) => {

          // Récupérer les horaires depuis JSON
          const timings = response.data.timings;

          // Remplir le tableau
          this.prayers = [
            { name: 'Fajr', time: timings.Fajr },
            { name: 'Dhuhr', time: timings.Dhuhr },
            { name: 'Asr', time: timings.Asr },
            { name: 'Maghrib', time: timings.Maghrib },
            { name: 'Isha', time: timings.Isha }
          ];

        },

        error: (error) => {
          console.error(
            'Erreur lors de la récupération des horaires :',
            error
          );
        }

      });
  }
}