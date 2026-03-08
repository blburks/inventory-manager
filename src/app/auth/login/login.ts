import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email = '';
  password = '';
  error = '';
  loading = false;

  constructor(private router: Router) {}

  isValid(): boolean {
    return this.email.trim().length > 0 && this.password.trim().length >= 6;
  }

  submit() {
    if (!this.isValid()) return;
    this.loading = true;
    setTimeout(() => {
      if (this.email === 'admin@test.com' && this.password === 'password123') {
        this.router.navigate(['/home']);
      } else {
        this.error = 'Invalid email or password.';
        this.loading = false;
      }
    }, 1000);
  }
}

