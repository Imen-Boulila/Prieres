import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PrayerService {

  private apiUrl = 'https://api.aladhan.com/v1/timings';

  constructor(private http: HttpClient) { }

  getPrayerTimes(latitude: number, longitude: number): Observable<any> {

    return this.http.get<any>(this.apiUrl, {
      params: {
        latitude: latitude,
        longitude: longitude,
        method: 3
      }
    });

  }
  getPrayerTimesByCity(city: string) {

    return this.http.get<any>(
      'https://api.aladhan.com/v1/timingsByCity',
      { params:{
        city: city,
        country: 'Tunisia',
        method:3} 
      }
    );
  }
}
