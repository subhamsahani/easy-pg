import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

// Angular Material Modules
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    CommonModule,
    MatSelectModule
  ],
  templateUrl: './login-component.html',
  styleUrls: ['./login-component.scss']
})
export class LoginComponent {

  loginForm;

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      role:     ['', Validators.required],
      email:    ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  login() {
    if (this.loginForm.valid) {

      const role = this.loginForm.value.role;

      if (!role) return; // safety check

      localStorage.setItem('role', role);
      localStorage.setItem('token', 'dummy-token');

      // 🔀 Role-based navigation
      if (role === 'super-admin') {
        this.router.navigate(['/super-admin/dashboard']);
      } else if (role === 'admin') {
        this.router.navigate(['/admin/dashboard']);
      } else if (role === 'worker') {
        this.router.navigate(['/admin/dashboard']); // adjust later
      } else if (role === 'customer') {
        this.router.navigate(['/admin/dashboard']); // adjust later
      }
    }
  }
}