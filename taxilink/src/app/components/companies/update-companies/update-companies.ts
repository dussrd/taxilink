import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

import { CompanyService } from '../../../services/company';
import type { CompanyUpdateDTO } from '../../../services/company';

@Component({
  selector: 'app-update-companies',
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, Select, ToastModule],
  templateUrl: './update-companies.html',
  styleUrl: './update-companies.css',
  providers: [MessageService],
})
export class UpdateCompanies implements OnInit {
  form: FormGroup;
  loading: boolean = false;
  saving: boolean = false;
  companyId: number = 0;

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
    private route: ActivatedRoute,
    private companyService: CompanyService,
    private messageService: MessageService,
  ) {
    this.form = this.fb.group({
      documentType: ['', Validators.required],
      documentNumber: ['', [Validators.required, Validators.minLength(5)]],
      name: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', Validators.pattern(/^[0-9+\-\s()]+$/)],
      email: ['', Validators.email],
      status: ['ACTIVE', Validators.required],
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.companyId = Number(id);
      this.loadEmpresa();
    } else {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No se encontro el ID de empresa',
      });

      this.router.navigate(['/companies']);
    }
  }

  loadEmpresa(): void {
    this.loading = true;

    this.companyService.getById(this.companyId).subscribe({
      next: (company) => {
        this.form.patchValue({
          documentType: company.documentType,
          documentNumber: company.documentNumber,
          name: company.name,
          phone: company.phone ?? '',
          email: company.email ?? '',
          status: company.status,
        });

        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading company:', error);

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar empresa',
        });

        this.loading = false;
      },
    });
  }

  submit(): void {
    if (this.form.valid) {
      this.saving = true;

      const payload = this.buildPayload();

      this.companyService.update(this.companyId, payload).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Exito',
            detail: 'Empresa actualizado correctamente',
          });

          setTimeout(() => {
            this.router.navigate(['/companies']);
          }, 1000);
        },
        error: (error) => {
          console.error('Error updating company:', error);

          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Error al actualizar empresa',
          });

          this.saving = false;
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
    this.router.navigate(['/companies']);
  }

  private buildPayload(): CompanyUpdateDTO {
    const value = this.form.value;

    return {
      documentType: value.documentType,
      documentNumber: value.documentNumber,
      name: value.name,
      phone: value.phone || null,
      email: value.email || null,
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
        documentType: 'Tipo de documento',
        documentNumber: 'Numero de documento',
        name: 'Nombre',
        phone: 'Telefono',
        email: 'Email',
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
