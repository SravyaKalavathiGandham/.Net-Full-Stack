import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { AppointmentsComponent } from './components/appointments/appointments';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'appointments', component: AppointmentsComponent },
  { path: '**', redirectTo: 'home' }
];
