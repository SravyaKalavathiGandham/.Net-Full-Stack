import { Component } from '@angular/core';
import { HOSPITAL_INFO } from '../../data/hospital-data';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.html'
})
export class Footer {
  hospital = HOSPITAL_INFO;
  currentYear = new Date().getFullYear();
}
