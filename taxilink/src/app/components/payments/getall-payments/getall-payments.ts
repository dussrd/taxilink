import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';

import { ConfirmationService, MessageService } from 'primeng/api';

import type { PaymentI } from '../../../models/payment';
import { PaymentService } from '../../../services/payment';

@Component({
  selector: 'app-getall-payments',
  imports: [
    CommonModule,
    RouterModule,
    TableModule,
    ButtonModule,
    ConfirmDialogModule,
    ToastModule,
    TooltipModule,
  ],
  templateUrl: './getall-payments.html',
  styleUrl: './getall-payments.css',
  encapsulation: ViewEncapsulation.None,
  providers: [ConfirmationService, MessageService],
})
export class GetallPayments implements OnInit {
  payments: PaymentI[] = [];
  loading: boolean = false;

  constructor(
    private paymentService: PaymentService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
  ) {}

  ngOnInit(): void {
    this.loadPayments();
  }

  loadPayments(): void {
    this.loading = true;

    this.paymentService.listAll().subscribe({
      next: (payments) => {
        this.payments = payments;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading payments:', error);

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar los pagos',
        });

        this.loading = false;
      },
    });
  }

  deletePago(payment: PaymentI): void {
    this.confirmationService.confirm({
      message: `¿Esta seguro de eliminar el pago #${payment.id}?`,
      header: 'Confirmar eliminacion',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Si, eliminar',
      rejectLabel: 'Cancelar',
      accept: () => {
        if (!payment.id) return;

        this.paymentService.deleteLogic(payment.id).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Exito',
              detail: 'Pago eliminado correctamente',
            });

            this.loadPayments();
          },
          error: (error) => {
            console.error('Error deleting payment:', error);

            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Error al eliminar pago',
            });
          },
        });
      },
    });
  }

  getPaymentMethodLabel(method: string): string {
    const labels: Record<string, string> = {
      CASH: 'Efectivo',
      CARD: 'Tarjeta',
      TRANSFER: 'Transferencia',
    };

    return labels[method] ?? method;
  }

  getPaymentStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      PENDING: 'Pendiente',
      PAID: 'Pagado',
      VOID: 'Anulado',
    };

    return labels[status] ?? status;
  }

  getPaymentStatusClass(status: string): string {
    const classes: Record<string, string> = {
      PENDING: 'bg-yellow-100 text-yellow-800',
      PAID: 'bg-green-100 text-green-800',
      VOID: 'bg-red-100 text-red-800',
    };

    return `px-2 py-1 rounded text-xs font-semibold ${classes[status] ?? 'bg-gray-100 text-gray-800'}`;
  }
}
