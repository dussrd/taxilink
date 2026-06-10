import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';

import { ConfirmationService, MessageService } from 'primeng/api';

import type { FareI } from '../../../models/fare';
import { FareService } from '../../../services/fare';

@Component({
  selector: 'app-getall-fares',
  imports: [
    CommonModule,
    RouterModule,
    TableModule,
    ButtonModule,
    ConfirmDialogModule,
    ToastModule,
    TooltipModule,
  ],
  templateUrl: './getall-fares.html',
  styleUrl: './getall-fares.css',
  encapsulation: ViewEncapsulation.None,
  providers: [ConfirmationService, MessageService],
})
export class GetallFares implements OnInit {
  fares: FareI[] = [];
  loading: boolean = false;

  constructor(
    private fareService: FareService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
  ) {}

  ngOnInit(): void {
    this.loadFares();
  }

  loadFares(): void {
    this.loading = true;

    this.fareService.listAll().subscribe({
      next: (fares) => {
        this.fares = fares;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading fares:', error);

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar las tarifas',
        });

        this.loading = false;
      },
    });
  }

  deleteTarifa(fare: FareI): void {
    this.confirmationService.confirm({
      message: `¿Esta seguro de eliminar la tarifa ${fare.name}?`,
      header: 'Confirmar eliminacion',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Si, eliminar',
      rejectLabel: 'Cancelar',
      accept: () => {
        if (!fare.id) return;

        this.fareService.deleteLogic(fare.id).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Exito',
              detail: 'Tarifa eliminado correctamente',
            });

            this.loadFares();
          },
          error: (error) => {
            console.error('Error deleting fare:', error);

            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Error al eliminar tarifa',
            });
          },
        });
      },
    });
  }
}
