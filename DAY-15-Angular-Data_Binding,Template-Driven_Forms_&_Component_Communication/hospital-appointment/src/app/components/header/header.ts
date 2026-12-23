import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { HOSPITAL_INFO } from '../../data/hospital-data';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html'
})
export class Header {
  hospitalName = HOSPITAL_INFO.name;
}
