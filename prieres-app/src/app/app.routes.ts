import { Routes } from '@angular/router';
import {RechercheComponent} from './recherche/recherche.component'
import {PrayerListComponent} from './prayer-list/prayer-list.component'

export const routes: Routes = [
    {path:'', component:PrayerListComponent},
    {path:'recherche', component: RechercheComponent}
];
