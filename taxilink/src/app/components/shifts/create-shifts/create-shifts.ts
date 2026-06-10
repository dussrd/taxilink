import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

import { ShiftService } from '../../../services/shift';
import type { ShiftCreateDTO } from '../../../services/shift';

@Component({
  selector: 'app-create-shifts',
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, Select, ToastModule],
  templateUrl: './create-shifts.html',
  styleUrl: './create-shifts.css',
  providers: [MessageService],
})
export class CreateShifts {
  form: FormGroup;
  loading: boolean = false;

  statusOptions = [
    { label: 'Activo', value: 'ACTIVE' },
    { label: 'Inactivo', value: 'INACTIVE' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private shiftService: ShiftService,
    private messageService: MessageService,
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      description: [''],
      status: ['ACTIVE', Validators.required],
    });
  }

  submit(): void {
    if (this.form.valid) {
      this.loading = true;

      const payload = this.buildPayload();

      this.shiftService.create(payload).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Exito',
            detail: 'Turno creado correctamente',
          });

          setTimeout(() => {
            this.router.navigate(['/shifts']);
          }, 1000);
        },
        error: (error) => {
          console.error('Error creating shift:', error);

          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Error al crear turno',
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
    this.router.navigate(['/shifts']);
  }

  private buildPayload(): ShiftCreateDTO {
    const value = this.form.value;

    return {
      name: value.name,
      description: value.description || null,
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
        name: 'Nombre',
        description: 'Descripcion',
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
