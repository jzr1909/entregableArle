import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Refugio, Servicio } from '../../modelos/refugio';
import { Catalogo } from '../../servicios/catalogo';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-nuevo-refugio',
  styleUrl: './nuevo-refugio.css',
  templateUrl: './nuevo-refugio.html',
})
export class NuevoRefugio {
  private readonly fb = inject(FormBuilder);
  private readonly catalogo = inject(Catalogo);
  private readonly router = inject(Router);

  protected readonly serviciosDisponibles: Servicio[] = ['camas', 'cocina', 'baños'];
  protected readonly serviciosElegidos = signal<Servicio[]>([]);

  protected readonly form = this.fb.nonNullable.group({
    id: ['', [Validators.required, Validators.minLength(3)]],
    autor: ['', [Validators.required, Validators.minLength(3)]],
    texto: ['', [Validators.required, Validators.minLength(10)]],
    tieneAgua: [false],
  });

  alternarServicio(servicio: Servicio): void {
    this.serviciosElegidos.update((actuales) =>
      actuales.includes(servicio)
        ? actuales.filter((s) => s !== servicio)
        : [...actuales, servicio],
    );
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const nuevo: Refugio = {
      id: raw.id.trim(),
      autor: raw.autor.trim(),
      texto: raw.texto.trim(),
      servicios: this.serviciosElegidos(),
      tieneAgua: raw.tieneAgua,
    };

    this.catalogo.agregar(nuevo);
    this.router.navigate(['/refugio', nuevo.id]);
  }
}