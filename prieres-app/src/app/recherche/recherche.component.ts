import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PrayerService } from '../services/prayer.service';

@Component({
  selector: 'app-recherche',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './recherche.component.html',
  styleUrl: './recherche.component.css'
})
export class RechercheComponent {
  city: string = '';
  hijriDate: string = ''; 
  // Tableau des prières
  prayers: any[] = [];

  // Dates
  Date: string = '';

  errorMessage: string = '';
  loading: boolean = false;

  constructor(private prayerService: PrayerService) {}

  // Rechercher les horaires par ville
  searchByCity(): void {

    if (!this.city.trim()) {
      this.errorMessage = 'Veuillez saisir une ville correcte!';
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.prayers = [];

    this.prayerService.getPrayerTimesByCity(
      this.city.trim(),
    ).subscribe({

      next: (response) => {

        this.loading = false;

        if (response.code === 200) {

          const timings = response.data.timings;
          this.prayers = [
            { name: 'Fajr', time: timings.Fajr },
            { name: 'Dhuhr', time: timings.Dhuhr },
            { name: 'Asr', time: timings.Asr },
            { name: 'Maghrib', time: timings.Maghrib },
            { name: 'Isha', time: timings.Isha }
          ];

          // Récupérer les dates
          this.Date = response.data.date.gregorian.date;
          const hijri = response.data.date.hijri;
          this.hijriDate = `${hijri.day} ${hijri.month.en} ${hijri.year} H`;

        } else {

          this.errorMessage = 'Ville introuvable. Vérifiez la ville et le pays.';

        }

      },

      error: (error) => {

        this.loading = false;
        this.errorMessage = 'Erreur lors de la connexion à l’API.';
        console.error(error);

      }

    });

  }

}

