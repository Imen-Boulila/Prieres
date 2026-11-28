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
  nextPrayer: any = null;
  nextPrayerTomorrow: boolean = false;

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
           this.calculateNextPrayer();

        },

        error: (error) => {
          console.error(
            'Erreur lors de la récupération des horaires :',
            error
          );
        }

      });
  }
  // Déterminer la prochaine prière
  calculateNextPrayer(): void {

    const now = new Date();

    // Heure actuelle en minutes
    const currentMinutes =
      now.getHours() * 60 +
      now.getMinutes() +
      now.getSeconds() / 60;

    // Chercher la première prière qui n'est pas encore passée
    this.nextPrayer = this.prayers.find((prayer) => {

      const [hours, minutes] = prayer.time.substring(0, 5).split(':').map(Number);

      const prayerMinutes = hours * 60 + minutes;

      return prayerMinutes > currentMinutes;

    });

    // Si toutes les prières sont passées, la prochaine sera Fajr demain
    if (!this.nextPrayer) {

      this.nextPrayer = this.prayers[0];
      this.nextPrayerTomorrow = true;

    } else {

      this.nextPrayerTomorrow = false;

    }

  }
}