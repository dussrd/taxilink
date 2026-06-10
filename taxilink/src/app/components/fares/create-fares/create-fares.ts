import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

import { FareService } from '../../../services/fare';
import type { FareCreateDTO } from '../../../services/fare';

@Component({
  selector: 'app-create-fares',
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, Select, ToastModule],
  templateUrl: './create-fares.html',
  styleUrl: './create-fares.css',
  providers: [MessageService],
})
export class CreateFares {
  form: FormGroup;
  loading: boolean = false;

  statusOptions = [
    { label: 'Activo', value: 'ACTIVE' },
    { label: 'Inactivo', value: 'INACTIVE' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private fareService: FareService,
    private messageService: MessageService,
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      description: [''],
      baseAmount: [null, Validators.min(0)],
      perKmAmount: [null, Validators.min(0)],
      perMinuteAmount: [null, Validators.min(0)],
      status: ['ACTIVE', Validators.required],
    });
  }

  submit(): void {
    if (this.form.valid) {
      this.loading = true;

      const payload = this.buildPayload();

      this.fareService.create(payload).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Exito',
            detail: 'Tarifa creado correctamente',
          });

          setTimeout(() => {
            this.router.navigate(['/fares']);
          }, 1000);
        },
        error: (error) => {
          console.error('Error creating fare:', error);

          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Error al crear tarifa',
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
    this.router.navigate(['/fares']);
  }

  private buildPayload(): FareCreateDTO {
    const value = this.form.value;

    return {
      name: value.name,
      description: value.description || null,
      baseAmount: this.toOptionalNumber(value.baseAmount),
      perKmAmount: this.toOptionalNumber(value.perKmAmount),
      perMinuteAmount: this.toOptionalNumber(value.perMinuteAmount),
      status: value.status,
    };
  }

  private toOptionalNumber(value: unknown): number | null {
    if (value === null || value === undefined || value === '') return null;

    return Number(value);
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
        name: 'Nombre',
        description: 'Descripcion',
        baseAmount: 'Valor base',
        perKmAmount: 'Valor por km',
        perMinuteAmount: 'Valor por minuto',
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
