import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { tap } from 'rxjs';
import { environment } from '../../environments/environment';
export interface RegisterRequestDTO {
  name: string;
  email: string;
  password: string;
}

export interface LoginResponseDTO {
  token: string;
}
@Injectable({
  providedIn: 'root',
})

export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  token = signal<string | null>(localStorage.getItem('devflow_token'));

  register(data: RegisterRequestDTO) {
    return this.http.post(`${this.apiUrl}/auth/register`, data);
  }
  login(email: string, password: string) {
    return this.http.post<LoginResponseDTO>(`${this.apiUrl}/auth/login`, { email, password })
      .pipe(
        tap(response => {
          localStorage.setItem('devflow_token', response.token);
          this.token.set(response.token);
        })
      );
  }

  logout() {
    localStorage.removeItem('devflow_token');
    this.token.set(null);
  }

  getLoggedUser() {
    const currentToken = this.token();
    if (!currentToken) return null;

    try {
      const payloadBase64 = currentToken.split('.')[1];
      const decodedPayload = JSON.parse(atob(payloadBase64));

      return {
        id: Number(decodedPayload.id),
        role: decodedPayload.role
      };
    } catch (error) {
      console.error('Erro ao ler o token', error);
      return null;
    }
  }
}
