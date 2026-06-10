import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

import { PaymentService } from '../../../services/payment';
import type { PaymentUpdateDTO } from '../../../services/payment';
import { TripService } from '../../../services/trip';

@Component({
  selector: 'app-update-payments',
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, Select, ToastModule],
  templateUrl: './update-payments.html',
  styleUrl: './update-payments.css',
  providers: [MessageService],
})
export class UpdatePayments implements OnInit {
  form: FormGroup;
  loading: boolean = false;
  saving: boolean = false;
  paymentId: number = 0;
  tripOptions: { label: string; value: number }[] = [];
  paymentMethodOptions = [
    { label: 'Efectivo', value: 'CASH' },
    { label: 'Tarjeta', value: 'CARD' },
    { label: 'Transferencia', value: 'TRANSFER' },
  ];

  paymentStatusOptions = [
    { label: 'Pendiente', value: 'PENDING' },
    { label: 'Pagado', value: 'PAID' },
    { label: 'Anulado', value: 'VOID' },
  ];

  statusOptions = [
    { label: 'Activo', value: 'ACTIVE' },
    { label: 'Inactivo', value: 'INACTIVE' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private paymentService: PaymentService,
    private tripService: TripService,
    private messageService: MessageService,
  ) {
    this.form = this.fb.group({
      tripId: [null, Validators.required],
      paymentMethod: ['', Validators.required],
      amount: [null, [Validators.required, Validators.min(0)]],
      paymentDate: [''],
      reference: [''],
      paymentStatus: ['', Validators.required],
      status: ['ACTIVE', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadOptions();
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.paymentId = Number(id);
      this.loadPago();
    } else {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No se encontro el ID de pago',
      });

      this.router.navigate(['/payments']);
    }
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

  loadPago(): void {
    this.loading = true;

    this.paymentService.getById(this.paymentId).subscribe({
      next: (payment) => {
        this.form.patchValue({
          tripId: payment.tripId,
          paymentMethod: payment.paymentMethod,
          amount: payment.amount,
          paymentDate: this.toDateInput(payment.paymentDate),
          reference: payment.reference ?? '',
          paymentStatus: payment.paymentStatus,
          status: payment.status,
        });

        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading payment:', error);

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar pago',
        });

        this.loading = false;
      },
    });
  }

  submit(): void {
    if (this.form.valid) {
      this.saving = true;

      const payload = this.buildPayload();

      this.paymentService.update(this.paymentId, payload).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Exito',
            detail: 'Pago actualizado correctamente',
          });

          setTimeout(() => {
            this.router.navigate(['/payments']);
          }, 1000);
        },
        error: (error) => {
          console.error('Error updating payment:', error);

          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Error al actualizar pago',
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
    this.router.navigate(['/payments']);
  }

  private buildPayload(): PaymentUpdateDTO {
    const value = this.form.value;

    return {
      tripId: Number(value.tripId),
      paymentMethod: value.paymentMethod,
      amount: Number(value.amount),
      paymentDate: value.paymentDate || null,
      reference: value.reference || null,
      paymentStatus: value.paymentStatus,
      status: value.status,
    };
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
        tripId: 'Viaje',
        paymentMethod: 'Metodo de pago',
        amount: 'Valor',
        paymentDate: 'Fecha de pago',
        reference: 'Referencia',
        paymentStatus: 'Estado del pago',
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
