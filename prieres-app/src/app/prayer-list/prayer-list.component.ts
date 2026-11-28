import { Component, OnInit } from '@angular/core';
import { PrayerService } from '../services/prayer.service';
import { PrayerCardComponent } from '../prayer-card/prayer-card.component';
import { DateInfoComponent } from '../date-info/date-info.component';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-prayer-list',
  standalone: true,
  imports: [PrayerCardComponent,RouterLink,DateInfoComponent],
  templateUrl: './prayer-list.component.html',
  styleUrl: './prayer-list.component.css'
})
export class PrayerListComponent implements OnInit {

  // Tableau contenant les cinq prières
  prayers: any[] = [];
  nextPrayer: any = null;
  nextPrayerTomorrow: boolean = false;

  // Coordonnées 
  latitude : number |null = null ;
  longitude : number |null = null;

  //pour afficher le compte a rebours
  countdown: string = '00:00:00';
  timer: any;

  errorMessage:string='';

  // Injection du service
  constructor(private prayerService: PrayerService) { }

  ngOnInit(): void {
    this.getLocation();
  }

  // Récupérer la position de l'utilisateur
  getLocation(): void {
    navigator.geolocation.getCurrentPosition(
      (position) => {

        // Récupérer latitude et longitude
        this.latitude = position.coords.latitude;
        this.longitude = position.coords.longitude;

        console.log('Latitude :', this.latitude);
        console.log('Longitude :', this.longitude);

        // Charger les horaires avec les coordonnées obtenues
        this.loadPrayerTimes();

      },

      (error) => {

        this.errorMessage = 'Impossible de récupérer votre position.';

        console.error('Erreur de géolocalisation :', error);

        // ceux sont les coordonnées de sfax 
        this.latitude = 34.747847;
        this.longitude = 10.766163;

        this.loadPrayerTimes();

      }

    );

    
  }


  // Récupération des horaires depuis l'API
  loadPrayerTimes(): void {

    this.prayerService.getPrayerTimes(this.latitude!, this.longitude!)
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
    this.startCountdown();

  }
  startCountdown(): void {

    // Arrêter l'ancien intervalle
    if (this.timer) {
      clearInterval(this.timer);
    }

    this.updateCountdown();

    // Actualiser chaque seconde
    this.timer = setInterval(() => {

      this.updateCountdown();

    }, 1000);

  }
  updateCountdown(): void {

    if (!this.nextPrayer) return;

    const now = new Date();

    const [hours, minutes] =
      this.nextPrayer.time.substring(0, 5).split(':').map(Number);

    const prayerDate = new Date();

    prayerDate.setHours(hours, minutes, 0, 0);

    if (this.nextPrayerTomorrow) {
      prayerDate.setDate(prayerDate.getDate() + 1);
    }

    // Calculer le temps restant en secondes
    let remainingSeconds = Math.floor(
      (prayerDate.getTime() - now.getTime()) / 1000
    );

    if (remainingSeconds <= 0) {
      this.calculateNextPrayer();
      return;
    }

    // Convertir en heures, minutes et secondes
    const h = Math.floor(remainingSeconds / 3600);

    const m = Math.floor((remainingSeconds % 3600) / 60);

    const s = remainingSeconds % 60;

    // Format HH:MM:SS
    this.countdown =
      `${String(h).padStart(2, '0')}:` +
      `${String(m).padStart(2, '0')}:` +
      `${String(s).padStart(2, '0')}`;

  }
}