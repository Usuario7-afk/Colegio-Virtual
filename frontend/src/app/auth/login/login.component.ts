import { Component, inject, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ErrorApi } from '../../core/models/respuesta.model';
import { AuthService } from '../../core/services/auth.service';
import { MensajeService } from '../../core/services/mensaje.service';
import { correoValidator } from '../../shared/validators/correo.validator';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html'
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private mensajes = inject(MensajeService);

  enviando = signal(false);
  error = signal('');
  verClave = signal(false);
  sesionExpirada = this.route.snapshot.queryParamMap.has('expirado');

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, correoValidator()]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  ingresar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.enviando.set(true);
    this.error.set('');

    this.auth.login(this.form.getRawValue()).subscribe({
      next: (resp) => {
        this.mensajes.exito(`Bienvenido(a), ${resp.nombre}`);
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
        this.router.navigateByUrl(returnUrl || this.auth.rutaInicio());
      },
      error: (e: ErrorApi) => {
        this.error.set(e.message);
        this.enviando.set(false);
      }
    });
  }
}
