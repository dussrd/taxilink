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

import { DriverService } from '../../../services/driver';
import type { DriverCreateDTO } from '../../../services/driver';
import { CompanyService } from '../../../services/company';

@Component({
  selector: 'app-create-drivers',
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, Select, ToastModule],
  templateUrl: './create-drivers.html',
  styleUrl: './create-drivers.css',
  providers: [MessageService],
})
export class CreateDrivers implements OnInit {
  form: FormGroup;
  loading: boolean = false;
  companyOptions: { label: string; value: number }[] = [];
  documentTypeOptions = [
    { label: 'Cedula de ciudadania', value: 'CC' },
    { label: 'Tarjeta de identidad', value: 'TI' },
    { label: 'Cedula de extranjeria', value: 'CE' },
    { label: 'Pasaporte', value: 'PASSPORT' },
    { label: 'NIT', value: 'NIT' },
  ];

  statusOptions = [
    { label: 'Activo', value: 'ACTIVE' },
    { label: 'Inactivo', value: 'INACTIVE' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private driverService: DriverService,
    private companyService: CompanyService,
    private messageService: MessageService,
  ) {
    this.form = this.fb.group({
      companyId: [null, Validators.required],
      documentType: ['', Validators.required],
      documentNumber: ['', [Validators.required, Validators.minLength(5)]],
      name: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', Validators.pattern(/^[0-9+\-\s()]+$/)],
      email: ['', Validators.email],
      licenseNumber: [''],
      status: ['ACTIVE', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadOptions();
  }
  private loadOptions(): void {
    forkJoin({
      companies: this.companyService.listAll(),
    }).subscribe({
      next: ({ companies }) => {
        this.companyOptions = this.toOptions(
          companies,
          (company) => `#${company.id} - ${company.name}`,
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

      this.driverService.create(payload).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Exito',
            detail: 'Conductor creado correctamente',
          });

          setTimeout(() => {
            this.router.navigate(['/drivers']);
          }, 1000);
        },
        error: (error) => {
          console.error('Error creating driver:', error);

          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Error al crear conductor',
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
    this.router.navigate(['/drivers']);
  }

  private buildPayload(): DriverCreateDTO {
    const value = this.form.value;

    return {
      companyId: Number(value.companyId),
      documentType: value.documentType,
      documentNumber: value.documentNumber,
      name: value.name,
      phone: value.phone || null,
      email: value.email || null,
      licenseNumber: value.licenseNumber || null,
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
        companyId: 'Empresa',
        documentType: 'Tipo de documento',
        documentNumber: 'Numero de documento',
        name: 'Nombre',
        phone: 'Telefono',
        email: 'Email',
        licenseNumber: 'Numero de licencia',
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
