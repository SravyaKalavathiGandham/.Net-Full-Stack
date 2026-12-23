import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HOSPITAL_INFO } from '../../data/hospital-data';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html'
})
export class HomeComponent {
  hospital = HOSPITAL_INFO;
}
