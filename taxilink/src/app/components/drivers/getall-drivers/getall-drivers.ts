import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';

import { ConfirmationService, MessageService } from 'primeng/api';

import type { DriverI } from '../../../models/driver';
import { DriverService } from '../../../services/driver';

@Component({
  selector: 'app-getall-drivers',
  imports: [
    CommonModule,
    RouterModule,
    TableModule,
    ButtonModule,
    ConfirmDialogModule,
    ToastModule,
    TooltipModule,
  ],
  templateUrl: './getall-drivers.html',
  styleUrl: './getall-drivers.css',
  encapsulation: ViewEncapsulation.None,
  providers: [ConfirmationService, MessageService],
})
export class GetallDrivers implements OnInit {
  drivers: DriverI[] = [];
  loading: boolean = false;

  constructor(
    private driverService: DriverService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
  ) {}

  ngOnInit(): void {
    this.loadDrivers();
  }

  loadDrivers(): void {
    this.loading = true;

    this.driverService.listAll().subscribe({
      next: (drivers) => {
        this.drivers = drivers;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading drivers:', error);

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar los conductores',
        });

        this.loading = false;
      },
    });
  }

  deleteConductor(driver: DriverI): void {
    this.confirmationService.confirm({
      message: `¿Esta seguro de eliminar el conductor ${driver.name}?`,
      header: 'Confirmar eliminacion',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Si, eliminar',
      rejectLabel: 'Cancelar',
      accept: () => {
        if (!driver.id) return;

        this.driverService.deleteLogic(driver.id).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Exito',
              detail: 'Conductor eliminado correctamente',
            });

            this.loadDrivers();
          },
          error: (error) => {
            console.error('Error deleting driver:', error);

            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Error al eliminar conductor',
            });
          },
        });
      },
    });
  }
}
