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
}