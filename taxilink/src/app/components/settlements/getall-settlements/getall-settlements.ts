import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';

import { ConfirmationService, MessageService } from 'primeng/api';

import type { SettlementI } from '../../../models/settlement';
import { SettlementService } from '../../../services/settlement';

@Component({
  selector: 'app-getall-settlements',
  imports: [
    CommonModule,
    RouterModule,
    TableModule,
    ButtonModule,
    ConfirmDialogModule,
    ToastModule,
    TooltipModule,
  ],
  templateUrl: './getall-settlements.html',
  styleUrl: './getall-settlements.css',
  encapsulation: ViewEncapsulation.None,
  providers: [ConfirmationService, MessageService],
})
export class GetallSettlements implements OnInit {
  settlements: SettlementI[] = [];
  loading: boolean = false;

  constructor(
    private settlementService: SettlementService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
  ) {}

  ngOnInit(): void {
    this.loadSettlements();
  }

  loadSettlements(): void {
    this.loading = true;

    this.settlementService.listAll().subscribe({
      next: (settlements) => {
        this.settlements = settlements;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading settlements:', error);

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar las liquidaciones',
        });

        this.loading = false;
      },
    });
  }

  deleteLiquidacion(settlement: SettlementI): void {
    this.confirmationService.confirm({
      message: `¿Esta seguro de eliminar la liquidacion #${settlement.id}?`,
      header: 'Confirmar eliminacion',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Si, eliminar',
      rejectLabel: 'Cancelar',
      accept: () => {
        if (!settlement.id) return;

        this.settlementService.deleteLogic(settlement.id).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Exito',
              detail: 'Liquidacion eliminado correctamente',
            });

            this.loadSettlements();
          },
          error: (error) => {
            console.error('Error deleting settlement:', error);

            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Error al eliminar liquidacion',
            });
          },
        });
      },
    });
  }

  getSettlementStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      OPEN: 'Abierta',
      PAID: 'Pagada',
      CLOSED: 'Cerrada',
    };

    return labels[status] ?? status;
  }

  getSettlementStatusClass(status: string): string {
    const classes: Record<string, string> = {
      OPEN: 'bg-blue-100 text-blue-800',
      PAID: 'bg-green-100 text-green-800',
      CLOSED: 'bg-gray-100 text-gray-800',
    };

    return `px-2 py-1 rounded text-xs font-semibold ${classes[status] ?? 'bg-gray-100 text-gray-800'}`;
  }
}
