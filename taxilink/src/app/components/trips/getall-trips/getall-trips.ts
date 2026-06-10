import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';

import { ConfirmationService, MessageService } from 'primeng/api';

import type { TripI } from '../../../models/trip';
import { TripService } from '../../../services/trip';

@Component({
  selector: 'app-getall-trips',
  imports: [
    CommonModule,
    RouterModule,
    TableModule,
    ButtonModule,
    ConfirmDialogModule,
    ToastModule,
    TooltipModule,
  ],
  templateUrl: './getall-trips.html',
  styleUrl: './getall-trips.css',
  encapsulation: ViewEncapsulation.None,
  providers: [ConfirmationService, MessageService],
})
export class GetallTrips implements OnInit {
  trips: TripI[] = [];
  loading: boolean = false;

  constructor(
    private tripService: TripService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
  ) {}

  ngOnInit(): void {
    this.loadTrips();
  }

  loadTrips(): void {
    this.loading = true;

    this.tripService.listAll().subscribe({
      next: (trips) => {
        this.trips = trips;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading trips:', error);

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar los viajes',
        });

        this.loading = false;
      },
    });
  }

  deleteViaje(trip: TripI): void {
    this.confirmationService.confirm({
      message: `¿Esta seguro de eliminar el viaje #${trip.id}?`,
      header: 'Confirmar eliminacion',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Si, eliminar',
      rejectLabel: 'Cancelar',
      accept: () => {
        if (!trip.id) return;

        this.tripService.deleteLogic(trip.id).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Exito',
              detail: 'Viaje eliminado correctamente',
            });

            this.loadTrips();
          },
          error: (error) => {
            console.error('Error deleting trip:', error);

            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Error al eliminar viaje',
            });
          },
        });
      },
    });
  }

  getTripStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      REQUESTED: 'Solicitado',
      IN_PROGRESS: 'En progreso',
      COMPLETED: 'Completado',
      CANCELLED: 'Cancelado',
    };

    return labels[status] ?? status;
  }

  getTripStatusClass(status: string): string {
    const classes: Record<string, string> = {
      REQUESTED: 'bg-blue-100 text-blue-800',
      IN_PROGRESS: 'bg-yellow-100 text-yellow-800',
      COMPLETED: 'bg-green-100 text-green-800',
      CANCELLED: 'bg-red-100 text-red-800',
    };

    return `px-2 py-1 rounded text-xs font-semibold ${classes[status] ?? 'bg-gray-100 text-gray-800'}`;
  }
}
