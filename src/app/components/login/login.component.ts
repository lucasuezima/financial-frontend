import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, HttpClientModule],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  credentials = { username: '', password: '' };

  constructor(private http: HttpClient, private router: Router) {}

  login() {
    this.http.post<any>('http://localhost:8080/api-financial/auth/login', this.credentials)
      .subscribe({
        next: (res) => {
          localStorage.setItem('token', res.token); // salva token
          this.router.navigate(['/dashboard']);   // ou rota que quiser
        },
        error: (err) => console.error(err)
      });
  }
}
