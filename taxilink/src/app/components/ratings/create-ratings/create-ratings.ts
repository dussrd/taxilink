import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

import { RatingService } from '../../../services/rating';
import type { RatingCreateDTO } from '../../../services/rating';
import { TripService } from '../../../services/trip';

@Component({
  selector: 'app-create-ratings',
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, Select, ToastModule],
  templateUrl: './create-ratings.html',
  styleUrl: './create-ratings.css',
  providers: [MessageService],
})
export class CreateRatings implements OnInit {
  form: FormGroup;
  loading: boolean = false;
  tripOptions: { label: string; value: number }[] = [];
  statusOptions = [
    { label: 'Activo', value: 'ACTIVE' },
    { label: 'Inactivo', value: 'INACTIVE' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private ratingService: RatingService,
    private tripService: TripService,
    private messageService: MessageService,
  ) {
    this.form = this.fb.group({
      tripId: [null, Validators.required],
      score: [null, [Validators.required, Validators.min(1), Validators.max(5)]],
      comment: [''],
      responsibleName: [''],
      status: ['ACTIVE', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadOptions();
  }
  private loadOptions(): void {
    forkJoin({
      trips: this.tripService.listAll(),
    }).subscribe({
      next: ({ trips }) => {
        this.tripOptions = this.toOptions(
          trips,
          (trip) => `#${trip.id} - Cliente ${trip.clientId}`,
        );
      },
      error: (error) => {
        console.error('Error loading form options:', error);

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar las opciones del formulario',
        });
      },
    });
  }

  private toOptions<T extends { id?: number }>(
    items: T[],
    labelFactory: (item: T & { id: number }) => string,
  ): { label: string; value: number }[] {
    return items
      .filter((item): item is T & { id: number } => typeof item.id === 'number')
      .map((item) => ({
        label: labelFactory(item),
        value: item.id,
      }));
  }

  submit(): void {
    if (this.form.valid) {
      this.loading = true;

      const payload = this.buildPayload();

      this.ratingService.create(payload).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Exito',
            detail: 'Calificacion creado correctamente',
          });

          setTimeout(() => {
            this.router.navigate(['/ratings']);
          }, 1000);
        },
        error: (error) => {
          console.error('Error creating rating:', error);

          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Error al crear calificacion',
          });

          this.loading = false;
        },
      });
    } else {
      this.markFormGroupTouched();

      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'Por favor complete todos los campos requeridos',
      });
    }
  }

  cancelar(): void {
    this.router.navigate(['/ratings']);
  }

  private buildPayload(): RatingCreateDTO {
    const value = this.form.value;

    return {
      tripId: Number(value.tripId),
      score: Number(value.score),
      comment: value.comment || null,
      responsibleName: value.responsibleName || null,
      status: value.status,
    };
  }

  private markFormGroupTouched(): void {
    Object.keys(this.form.controls).forEach((key) => {
      this.form.get(key)?.markAsTouched();
    });
  }

  getFieldError(fieldName: string): string {
    const field = this.form.get(fieldName);

    if (field?.errors && field?.touched) {
      const fieldLabels: Record<string, string> = {
        tripId: 'Viaje',
        score: 'Puntaje',
        comment: 'Comentario',
        responsibleName: 'Responsable',
        status: 'Estado',
      };

      const label = fieldLabels[fieldName] ?? fieldName;

      if (field.errors['required']) return `${label} es requerido`;
      if (field.errors['email']) return 'Email no valido';
      if (field.errors['minlength']) {
        return `${label} debe tener al menos ${field.errors['minlength'].requiredLength} caracteres`;
      }
      if (field.errors['min'])
        return `${label} debe ser mayor o igual a ${field.errors['min'].min}`;
      if (field.errors['max'])
        return `${label} debe ser menor o igual a ${field.errors['max'].max}`;
      if (field.errors['pattern']) return `${label} tiene un formato no valido`;
    }

    return '';
  }
}
