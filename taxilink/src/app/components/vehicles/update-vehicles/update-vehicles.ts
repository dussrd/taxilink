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

import { VehicleService } from '../../../services/vehicle';
import type { VehicleUpdateDTO } from '../../../services/vehicle';
import { CompanyService } from '../../../services/company';

@Component({
  selector: 'app-update-vehicles',
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, Select, ToastModule],
  templateUrl: './update-vehicles.html',
  styleUrl: './update-vehicles.css',
  providers: [MessageService],
})
export class UpdateVehicles implements OnInit {
  form: FormGroup;
  loading: boolean = false;
  saving: boolean = false;
  vehicleId: number = 0;
  companyOptions: { label: string; value: number }[] = [];
  statusOptions = [
    { label: 'Activo', value: 'ACTIVE' },
    { label: 'Inactivo', value: 'INACTIVE' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private vehicleService: VehicleService,
    private companyService: CompanyService,
    private messageService: MessageService,
  ) {
    this.form = this.fb.group({
      companyId: [null, Validators.required],
      plate: ['', [Validators.required, Validators.minLength(3)]],
      brand: ['', [Validators.required, Validators.minLength(2)]],
      model: ['', [Validators.required, Validators.minLength(1)]],
      description: [''],
      status: ['ACTIVE', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadOptions();
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.vehicleId = Number(id);
      this.loadVehiculo();
    } else {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No se encontro el ID de vehiculo',
      });

      this.router.navigate(['/vehicles']);
    }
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

  loadVehiculo(): void {
    this.loading = true;

    this.vehicleService.getById(this.vehicleId).subscribe({
      next: (vehicle) => {
        this.form.patchValue({
          companyId: vehicle.companyId,
          plate: vehicle.plate,
          brand: vehicle.brand,
          model: vehicle.model,
          description: vehicle.description ?? '',
          status: vehicle.status,
        });

        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading vehicle:', error);

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar vehiculo',
        });

        this.loading = false;
      },
    });
  }

  submit(): void {
    if (this.form.valid) {
      this.saving = true;

      const payload = this.buildPayload();

      this.vehicleService.update(this.vehicleId, payload).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Exito',
            detail: 'Vehiculo actualizado correctamente',
          });

          setTimeout(() => {
            this.router.navigate(['/vehicles']);
          }, 1000);
        },
        error: (error) => {
          console.error('Error updating vehicle:', error);

          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Error al actualizar vehiculo',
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
    this.router.navigate(['/vehicles']);
  }

  private buildPayload(): VehicleUpdateDTO {
    const value = this.form.value;

    return {
      companyId: Number(value.companyId),
      plate: value.plate,
      brand: value.brand,
      model: value.model,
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
        companyId: 'Empresa',
        plate: 'Placa',
        brand: 'Marca',
        model: 'Modelo',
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
