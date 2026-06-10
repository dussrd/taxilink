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

import { TripService } from '../../../services/trip';
import type { TripUpdateDTO } from '../../../services/trip';
import { ClientService } from '../../../services/client';
import { DriverService } from '../../../services/driver';
import { VehicleService } from '../../../services/vehicle';
import { ShiftService } from '../../../services/shift';
import { FareService } from '../../../services/fare';

@Component({
  selector: 'app-update-trips',
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, Select, ToastModule],
  templateUrl: './update-trips.html',
  styleUrl: './update-trips.css',
  providers: [MessageService],
})
export class UpdateTrips implements OnInit {
  form: FormGroup;
  loading: boolean = false;
  saving: boolean = false;
  tripId: number = 0;
  clientOptions: { label: string; value: number }[] = [];
  driverOptions: { label: string; value: number }[] = [];
  vehicleOptions: { label: string; value: number }[] = [];
  shiftOptions: { label: string; value: number }[] = [];
  fareOptions: { label: string; value: number }[] = [];
  tripStatusOptions = [
    { label: 'Solicitado', value: 'REQUESTED' },
    { label: 'En progreso', value: 'IN_PROGRESS' },
    { label: 'Completado', value: 'COMPLETED' },
    { label: 'Cancelado', value: 'CANCELLED' },
  ];

  statusOptions = [
    { label: 'Activo', value: 'ACTIVE' },
    { label: 'Inactivo', value: 'INACTIVE' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private tripService: TripService,
    private clientService: ClientService,
    private driverService: DriverService,
    private vehicleService: VehicleService,
    private shiftService: ShiftService,
    private fareService: FareService,
    private messageService: MessageService,
  ) {
    this.form = this.fb.group({
      clientId: [null, Validators.required],
      driverId: [null, Validators.required],
      vehicleId: [null, Validators.required],
      shiftId: [null],
      fareId: [null, Validators.required],
      requestedAt: [this.toDateTimeInput(new Date()), Validators.required],
      startTime: ['', Validators.required],
      endTime: [''],
      originAddress: [''],
      destinationAddress: [''],
      distanceKm: [null, Validators.min(0)],
      responsibleName: [''],
      subtotal: [null, Validators.min(0)],
      tax: [null, Validators.min(0)],
      total: [null, Validators.min(0)],
      tripStatus: ['', Validators.required],
      status: ['ACTIVE', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadOptions();
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.tripId = Number(id);
      this.loadViaje();
    } else {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No se encontro el ID de viaje',
      });

      this.router.navigate(['/trips']);
    }
  }

  private loadOptions(): void {
    forkJoin({
      clients: this.clientService.listAll(),
      drivers: this.driverService.listAll(),
      vehicles: this.vehicleService.listAll(),
      shifts: this.shiftService.listAll(),
      fares: this.fareService.listAll(),
    }).subscribe({
      next: ({ clients, drivers, vehicles, shifts, fares }) => {
        this.clientOptions = this.toOptions(clients, (client) => `#${client.id} - ${client.name}`);
        this.driverOptions = this.toOptions(drivers, (driver) => `#${driver.id} - ${driver.name}`);
        this.vehicleOptions = this.toOptions(
          vehicles,
          (vehicle) => `#${vehicle.id} - ${vehicle.plate}`,
        );
        this.shiftOptions = this.toOptions(shifts, (shift) => `#${shift.id} - ${shift.name}`);
        this.fareOptions = this.toOptions(fares, (fare) => `#${fare.id} - ${fare.name}`);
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

  loadViaje(): void {
    this.loading = true;

    this.tripService.getById(this.tripId).subscribe({
      next: (trip) => {
        this.form.patchValue({
          clientId: trip.clientId,
          driverId: trip.driverId,
          vehicleId: trip.vehicleId,
          shiftId: trip.shiftId ?? null,
          fareId: trip.fareId,
          requestedAt: this.toDateTimeInput(trip.requestedAt),
          startTime: this.toTimeInput(trip.startTime),
          endTime: this.toTimeInput(trip.endTime),
          originAddress: trip.originAddress ?? '',
          destinationAddress: trip.destinationAddress ?? '',
          distanceKm: trip.distanceKm ?? null,
          responsibleName: trip.responsibleName ?? '',
          subtotal: trip.subtotal ?? null,
          tax: trip.tax ?? null,
          total: trip.total ?? null,
          tripStatus: trip.tripStatus,
          status: trip.status,
        });

        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading trip:', error);

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar viaje',
        });

        this.loading = false;
      },
    });
  }

  submit(): void {
    if (this.form.valid) {
      this.saving = true;

      const payload = this.buildPayload();

      this.tripService.update(this.tripId, payload).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Exito',
            detail: 'Viaje actualizado correctamente',
          });

          setTimeout(() => {
            this.router.navigate(['/trips']);
          }, 1000);
        },
        error: (error) => {
          console.error('Error updating trip:', error);

          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Error al actualizar viaje',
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
    this.router.navigate(['/trips']);
  }

  private buildPayload(): TripUpdateDTO {
    const value = this.form.value;

    return {
      clientId: Number(value.clientId),
      driverId: Number(value.driverId),
      vehicleId: Number(value.vehicleId),
      shiftId: this.toOptionalNumber(value.shiftId),
      fareId: Number(value.fareId),
      requestedAt: value.requestedAt,
      startTime: value.startTime,
      endTime: value.endTime || null,
      originAddress: value.originAddress || null,
      destinationAddress: value.destinationAddress || null,
      distanceKm: this.toOptionalNumber(value.distanceKm),
      responsibleName: value.responsibleName || null,
      subtotal: this.toOptionalNumber(value.subtotal),
      tax: this.toOptionalNumber(value.tax),
      total: this.toOptionalNumber(value.total),
      tripStatus: value.tripStatus,
      status: value.status,
    };
  }

  private toOptionalNumber(value: unknown): number | null {
    if (value === null || value === undefined || value === '') return null;

    return Number(value);
  }

  private toDateTimeInput(value: unknown): string {
    if (!value) return '';
    if (value instanceof Date) return value.toISOString().slice(0, 16);

    const text = String(value);
    if (text.includes('T')) return text.slice(0, 16);

    return `${text.slice(0, 10)}T00:00`;
  }

  private toTimeInput(value: unknown): string {
    if (!value) return '';

    return String(value).slice(0, 5);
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
        clientId: 'Cliente',
        driverId: 'Conductor',
        vehicleId: 'Vehiculo',
        shiftId: 'Turno',
        fareId: 'Tarifa',
        requestedAt: 'Fecha de solicitud',
        startTime: 'Hora de inicio',
        endTime: 'Hora de fin',
        originAddress: 'Origen',
        destinationAddress: 'Destino',
        distanceKm: 'Distancia km',
        responsibleName: 'Responsable',
        subtotal: 'Subtotal',
        tax: 'Impuesto',
        total: 'Total',
        tripStatus: 'Estado del viaje',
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
