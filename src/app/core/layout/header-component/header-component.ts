import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header-component',
  imports: [],
  // templateUrl: './header-component.html',
  template:  `
    <div class="header">
      <button (click)="logout()">Logout</button>
    </div>
  `
  // styleUrl: './header-component.scss',
})
export class HeaderComponent {

  constructor(private auth: AuthService) {}

  logout() {
    this.auth.logout();
    location.href = '/auth/login';
  }

}
