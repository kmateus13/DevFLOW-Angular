import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService, RegisterRequestDTO } from '../services/auth-service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  // Signals para controle de tela
  isLoading = signal(false);
  errorMessage = signal('');

  // Construindo o formulário e suas regras
  registerForm = this.fb.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]] // Exige mínimo 6 caracteres
  });

  onSubmit() {
    // Só envia para a API se o formulário for válido
    if (this.registerForm.valid) {
      this.isLoading.set(true);
      this.errorMessage.set('');

      // Pega os dados do form e envia pro Java
      const formValues = this.registerForm.value as RegisterRequestDTO;

      this.authService.register(formValues).subscribe({
        next: () => {
          this.isLoading.set(false);
          // Se deu certo, manda o usuário para a tela de login
          this.router.navigate(['/login']);
        },
        error: (err) => {
          this.isLoading.set(false);
          this.errorMessage.set('Erro ao cadastrar. Verifique os dados ou se o email já existe.');
          console.error(err);
        }
      });
    }
  }
}
