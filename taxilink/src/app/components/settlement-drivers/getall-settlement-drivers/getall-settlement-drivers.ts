import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';

import { ConfirmationService, MessageService } from 'primeng/api';

import type { SettlementDriverI } from '../../../models/settlement-driver';
import { SettlementDriverService } from '../../../services/settlement-driver';

@Component({
  selector: 'app-getall-settlement-drivers',
  imports: [
    CommonModule,
    RouterModule,
    TableModule,
    ButtonModule,
    ConfirmDialogModule,
    ToastModule,
    TooltipModule,
  ],
  templateUrl: './getall-settlement-drivers.html',
  styleUrl: './getall-settlement-drivers.css',
  encapsulation: ViewEncapsulation.None,
  providers: [ConfirmationService, MessageService],
})
export class GetallSettlementDrivers implements OnInit {
  settlementDrivers: SettlementDriverI[] = [];
  loading: boolean = false;

  constructor(
    private settlementDriverService: SettlementDriverService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
  ) {}

  ngOnInit(): void {
    this.loadSettlementDrivers();
  }

  loadSettlementDrivers(): void {
    this.loading = true;

    this.settlementDriverService.listAll().subscribe({
      next: (settlementDrivers) => {
        this.settlementDrivers = settlementDrivers;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading settlementDrivers:', error);

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar los conductores por liquidacion',
        });

        this.loading = false;
      },
    });
  }

  deleteConductorporliquidacion(settlementDriver: SettlementDriverI): void {
    this.confirmationService.confirm({
      message: `¿Esta seguro de eliminar el registro #${settlementDriver.id}?`,
      header: 'Confirmar eliminacion',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Si, eliminar',
      rejectLabel: 'Cancelar',
      accept: () => {
        if (!settlementDriver.id) return;

        this.settlementDriverService.deleteLogic(settlementDriver.id).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Exito',
              detail: 'Conductor por liquidacion eliminado correctamente',
            });

            this.loadSettlementDrivers();
          },
          error: (error) => {
            console.error('Error deleting settlementDriver:', error);

            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Error al eliminar conductor por liquidacion',
            });
          },
        });
      },
    });
  }
}
