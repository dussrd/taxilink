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

import { SettlementService } from '../../../services/settlement';
import type { SettlementCreateDTO } from '../../../services/settlement';
import { CompanyService } from '../../../services/company';

@Component({
  selector: 'app-create-settlements',
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, Select, ToastModule],
  templateUrl: './create-settlements.html',
  styleUrl: './create-settlements.css',
  providers: [MessageService],
})
export class CreateSettlements implements OnInit {
  form: FormGroup;
  loading: boolean = false;
  companyOptions: { label: string; value: number }[] = [];
  settlementStatusOptions = [
    { label: 'Abierta', value: 'OPEN' },
    { label: 'Pagada', value: 'PAID' },
    { label: 'Cerrada', value: 'CLOSED' },
  ];

  statusOptions = [
    { label: 'Activo', value: 'ACTIVE' },
    { label: 'Inactivo', value: 'INACTIVE' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private settlementService: SettlementService,
    private companyService: CompanyService,
    private messageService: MessageService,
  ) {
    this.form = this.fb.group({
      companyId: [null, Validators.required],
      settlementDate: [''],
      responsibleName: [''],
      subtotal: [null, Validators.min(0)],
      tax: [null, Validators.min(0)],
      total: [null, Validators.min(0)],
      settlementStatus: ['', Validators.required],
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

      this.settlementService.create(payload).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Exito',
            detail: 'Liquidacion creado correctamente',
          });

          setTimeout(() => {
            this.router.navigate(['/settlements']);
          }, 1000);
        },
        error: (error) => {
          console.error('Error creating settlement:', error);

          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Error al crear liquidacion',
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
    this.router.navigate(['/settlements']);
  }

  private buildPayload(): SettlementCreateDTO {
    const value = this.form.value;

    return {
      companyId: Number(value.companyId),
      settlementDate: value.settlementDate || null,
      responsibleName: value.responsibleName || null,
      subtotal: this.toOptionalNumber(value.subtotal),
      tax: this.toOptionalNumber(value.tax),
      total: this.toOptionalNumber(value.total),
      settlementStatus: value.settlementStatus,
      status: value.status,
    };
  }

  private toOptionalNumber(value: unknown): number | null {
    if (value === null || value === undefined || value === '') return null;

    return Number(value);
  }

  private toDateInput(value: unknown): string {
    if (!value) return '';
    if (value instanceof Date) return value.toISOString().slice(0, 10);

    return String(value).slice(0, 10);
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
        settlementDate: 'Fecha de liquidacion',
        responsibleName: 'Responsable',
        subtotal: 'Subtotal',
        tax: 'Impuesto',
        total: 'Total',
        settlementStatus: 'Estado de liquidacion',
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
