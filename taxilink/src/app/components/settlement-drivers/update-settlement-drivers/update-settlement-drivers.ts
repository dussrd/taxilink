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

import { SettlementDriverService } from '../../../services/settlement-driver';
import type { SettlementDriverUpdateDTO } from '../../../services/settlement-driver';
import { SettlementService } from '../../../services/settlement';
import { DriverService } from '../../../services/driver';

@Component({
  selector: 'app-update-settlement-drivers',
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, Select, ToastModule],
  templateUrl: './update-settlement-drivers.html',
  styleUrl: './update-settlement-drivers.css',
  providers: [MessageService],
})
export class UpdateSettlementDrivers implements OnInit {
  form: FormGroup;
  loading: boolean = false;
  saving: boolean = false;
  settlementDriverId: number = 0;
  settlementOptions: { label: string; value: number }[] = [];
  driverOptions: { label: string; value: number }[] = [];
  statusOptions = [
    { label: 'Activo', value: 'ACTIVE' },
    { label: 'Inactivo', value: 'INACTIVE' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private settlementDriverService: SettlementDriverService,
    private settlementService: SettlementService,
    private driverService: DriverService,
    private messageService: MessageService,
  ) {
    this.form = this.fb.group({
      settlementId: [null, Validators.required],
      driverId: [null, Validators.required],
      status: ['ACTIVE', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadOptions();
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.settlementDriverId = Number(id);
      this.loadConductorporliquidacion();
    } else {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No se encontro el ID de conductor por liquidacion',
      });

      this.router.navigate(['/settlement-drivers']);
    }
  }

  private loadOptions(): void {
    forkJoin({
      settlements: this.settlementService.listAll(),
      drivers: this.driverService.listAll(),
    }).subscribe({
      next: ({ settlements, drivers }) => {
        this.settlementOptions = this.toOptions(
          settlements,
          (settlement) => `#${settlement.id} - Empresa ${settlement.companyId}`,
        );
        this.driverOptions = this.toOptions(drivers, (driver) => `#${driver.id} - ${driver.name}`);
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

  loadConductorporliquidacion(): void {
    this.loading = true;

    this.settlementDriverService.getById(this.settlementDriverId).subscribe({
      next: (settlementDriver) => {
        this.form.patchValue({
          settlementId: settlementDriver.settlementId,
          driverId: settlementDriver.driverId,
          status: settlementDriver.status,
        });

        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading settlementDriver:', error);

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar conductor por liquidacion',
        });

        this.loading = false;
      },
    });
  }

  submit(): void {
    if (this.form.valid) {
      this.saving = true;

      const payload = this.buildPayload();

      this.settlementDriverService.update(this.settlementDriverId, payload).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Exito',
            detail: 'Conductor por liquidacion actualizado correctamente',
          });

          setTimeout(() => {
            this.router.navigate(['/settlement-drivers']);
          }, 1000);
        },
        error: (error) => {
          console.error('Error updating settlementDriver:', error);

          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Error al actualizar conductor por liquidacion',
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
    this.router.navigate(['/settlement-drivers']);
  }

  private buildPayload(): SettlementDriverUpdateDTO {
    const value = this.form.value;

    return {
      settlementId: Number(value.settlementId),
      driverId: Number(value.driverId),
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
        settlementId: 'Liquidacion',
        driverId: 'Conductor',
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
