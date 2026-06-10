import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';

import { ConfirmationService, MessageService } from 'primeng/api';

import type { VehicleI } from '../../../models/vehicle';
import { VehicleService } from '../../../services/vehicle';

@Component({
  selector: 'app-getall-vehicles',
  imports: [
    CommonModule,
    RouterModule,
    TableModule,
    ButtonModule,
    ConfirmDialogModule,
    ToastModule,
    TooltipModule,
  ],
  templateUrl: './getall-vehicles.html',
  styleUrl: './getall-vehicles.css',
  encapsulation: ViewEncapsulation.None,
  providers: [ConfirmationService, MessageService],
})
export class GetallVehicles implements OnInit {
  vehicles: VehicleI[] = [];
  loading: boolean = false;

  constructor(
    private vehicleService: VehicleService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
  ) {}

  ngOnInit(): void {
    this.loadVehicles();
  }

  loadVehicles(): void {
    this.loading = true;

    this.vehicleService.listAll().subscribe({
      next: (vehicles) => {
        this.vehicles = vehicles;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading vehicles:', error);

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar los vehiculos',
        });

        this.loading = false;
      },
    });
  }

  deleteVehiculo(vehicle: VehicleI): void {
    this.confirmationService.confirm({
      message: `¿Esta seguro de eliminar el vehiculo ${vehicle.plate}?`,
      header: 'Confirmar eliminacion',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Si, eliminar',
      rejectLabel: 'Cancelar',
      accept: () => {
        if (!vehicle.id) return;

        this.vehicleService.deleteLogic(vehicle.id).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Exito',
              detail: 'Vehiculo eliminado correctamente',
            });

            this.loadVehicles();
          },
          error: (error) => {
            console.error('Error deleting vehicle:', error);

            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Error al eliminar vehiculo',
            });
          },
        });
      },
    });
  }
}
