import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule, HttpClientModule],
  templateUrl: './register.component.html',
})
export class RegisterComponent {
  user = { username: '', password: '' };

  constructor(private http: HttpClient, private router: Router) {}

  register() {
    this.http.post<any>('http://localhost:8080/api-financial/auth/register', this.user)
      .subscribe({
        next: (res) => {
          console.log('User registered', res);
          this.router.navigate(['/login']); // vai para login
        },
        error: (err) => console.error(err)
      });
  }
}
