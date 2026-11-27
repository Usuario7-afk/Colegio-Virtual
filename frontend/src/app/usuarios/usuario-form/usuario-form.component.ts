import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NombreRol, Rol } from '../../core/models/rol.model';
import { Usuario } from '../../core/models/usuario.model';
import { MensajeService } from '../../core/services/mensaje.service';
import { UsuarioService } from '../../core/services/usuario.service';
import { correoValidator } from '../../shared/validators/correo.validator';
import { dniValidator } from '../../shared/validators/dni.validator';
import { usuarioExisteValidator } from '../../shared/validators/usuario-existe.validator';

const SOLO_LETRAS = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü' ]+$/;
const TELEFONO = /^9\d{8}$/;

@Component({
  selector: 'app-usuario-form',
  standalone: false,
  templateUrl: './usuario-form.component.html'
})
export class UsuarioFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private usuarioService = inject(UsuarioService);
  private mensajes = inject(MensajeService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  idUsuario: number | null = null;
  roles = signal<Rol[]>([]);
  rolSeleccionado = signal<NombreRol | null>(null);
  guardando = signal(false);
  verClave = signal(false);

  // formulario anidado: datos de la cuenta + datos del profesor + datos del estudiante
  form = this.fb.nonNullable.group({
    cuenta: this.fb.nonNullable.group({
      dni: [
        '',
        [Validators.required, dniValidator()],
        [usuarioExisteValidator(this.usuarioService, 'dni', () => this.idUsuario ?? 0)]
      ],
      nombre: ['', [Validators.required, Validators.maxLength(100), Validators.pattern(SOLO_LETRAS)]],
      apellido: ['', [Validators.required, Validators.maxLength(100), Validators.pattern(SOLO_LETRAS)]],
      email: [
        '',
        [Validators.required, correoValidator(), Validators.maxLength(150)],
        [usuarioExisteValidator(this.usuarioService, 'email', () => this.idUsuario ?? 0)]
      ],
      password: [''],
      idRol: this.fb.control<number | null>(null, Validators.required),
      estado: [1],
      telefono: ['', Validators.pattern(TELEFONO)]
    }),
    docente: this.fb.nonNullable.group({
      especialidad: ['', [Validators.required, Validators.maxLength(150)]],
      gradoAcademico: ['', [Validators.required, Validators.maxLength(100)]]
    }),
    alumno: this.fb.nonNullable.group({
      dniApoderado: ['', [Validators.required, dniValidator()]],
      fechaNacimiento: ['', Validators.required]
    })
  });

  // valores con los que se abrio el formulario, para el boton Restablecer
  private valoresIniciales = this.form.getRawValue();

  // el estado del formulario (VALID, INVALID, PENDING) como signal para refrescar la vista
  estado = toSignal(this.form.statusChanges, { initialValue: this.form.status });

  get cuenta() {
    return this.form.controls.cuenta.controls;
  }

  get docente() {
    return this.form.controls.docente.controls;
  }

  get alumno() {
    return this.form.controls.alumno.controls;
  }

  get esEdicion(): boolean {
    return this.idUsuario !== null;
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.idUsuario = id ? Number(id) : null;

    // en nuevo la contraseña es obligatoria, al editar es opcional
    this.cuenta.password.setValidators(
      this.esEdicion ? [Validators.minLength(6)] : [Validators.required, Validators.minLength(6)]
    );

    this.cuenta.idRol.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((idRol) => this.cambiarRol(idRol));
    this.cambiarRol(null);

    this.usuarioService
      .listarRoles()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (roles) => {
          this.roles.set(roles);
          if (this.esEdicion) {
            this.cargarUsuario();
          }
        },
        error: () => {}
      });
  }

  private cargarUsuario(): void {
    this.usuarioService.unUsuario(this.idUsuario!).subscribe({
      next: (u) => {
        this.form.patchValue({
          cuenta: {
            dni: u.dni,
            nombre: u.nombre,
            apellido: u.apellido,
            email: u.email,
            idRol: u.idRol,
            estado: u.estado ?? 1,
            telefono: u.telefono ?? ''
          },
          docente: { especialidad: u.especialidad ?? '', gradoAcademico: u.gradoAcademico ?? '' },
          alumno: { dniApoderado: u.dniApoderado ?? '', fechaNacimiento: u.fechaNacimiento ?? '' }
        });
        this.valoresIniciales = this.form.getRawValue();
        this.form.markAsPristine();
      },
      error: () => this.router.navigate(['/usuarios'])
    });
  }

  // habilita solo el grupo del rol elegido; un grupo deshabilitado no se valida
  private cambiarRol(idRol: number | null): void {
    const rol = this.roles().find((r) => r.idRol === Number(idRol))?.nombreRol ?? null;
    this.rolSeleccionado.set(rol);

    const { docente, alumno } = this.form.controls;
    if (rol === 'DOCENTE') {
      docente.enable({ emitEvent: false });
    } else {
      docente.disable({ emitEvent: false });
    }
    if (rol === 'ALUMNO') {
      alumno.enable({ emitEvent: false });
    } else {
      alumno.disable({ emitEvent: false });
    }
    this.form.updateValueAndValidity();
  }

  restablecer(): void {
    this.form.reset(this.valoresIniciales);
    this.cambiarRol(this.cuenta.idRol.value);
  }

  guardar(): void {
    if (this.form.pending) {
      this.mensajes.aviso('Espera a que termine la verificación del DNI y el correo');
      return;
    }
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.mensajes.aviso('Revisa los campos marcados en rojo');
      return;
    }

    const { cuenta, docente, alumno } = this.form.getRawValue();
    const rol = this.rolSeleccionado();
    const usuario: Usuario = {
      dni: cuenta.dni,
      nombre: cuenta.nombre.trim(),
      apellido: cuenta.apellido.trim(),
      email: cuenta.email.trim(),
      password: cuenta.password || undefined,
      idRol: cuenta.idRol!,
      estado: cuenta.estado,
      telefono: cuenta.telefono || null,
      especialidad: rol === 'DOCENTE' ? docente.especialidad : null,
      gradoAcademico: rol === 'DOCENTE' ? docente.gradoAcademico : null,
      dniApoderado: rol === 'ALUMNO' ? alumno.dniApoderado : null,
      fechaNacimiento: rol === 'ALUMNO' ? alumno.fechaNacimiento : null
    };

    this.guardando.set(true);
    const peticion = this.esEdicion
      ? this.usuarioService.actualizarUsuario(this.idUsuario!, usuario)
      : this.usuarioService.registrarUsuario(usuario);

    peticion.subscribe({
      next: (resp) => {
        this.mensajes.exito(resp.mensaje);
        this.router.navigate(['/usuarios']);
      },
      error: () => this.guardando.set(false)
    });
  }
}
