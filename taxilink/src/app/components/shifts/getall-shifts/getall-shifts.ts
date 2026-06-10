import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';

import { ConfirmationService, MessageService } from 'primeng/api';

import type { ShiftI } from '../../../models/shift';
import { ShiftService } from '../../../services/shift';

@Component({
  selector: 'app-getall-shifts',
  imports: [
    CommonModule,
    RouterModule,
    TableModule,
    ButtonModule,
    ConfirmDialogModule,
    ToastModule,
    TooltipModule,
  ],
  templateUrl: './getall-shifts.html',
  styleUrl: './getall-shifts.css',
  encapsulation: ViewEncapsulation.None,
  providers: [ConfirmationService, MessageService],
})
export class GetallShifts implements OnInit {
  shifts: ShiftI[] = [];
  loading: boolean = false;

  constructor(
    private shiftService: ShiftService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
  ) {}

  ngOnInit(): void {
    this.loadShifts();
  }

  loadShifts(): void {
    this.loading = true;

    this.shiftService.listAll().subscribe({
      next: (shifts) => {
        this.shifts = shifts;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading shifts:', error);

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar los turnos',
        });

        this.loading = false;
      },
    });
  }

  deleteTurno(shift: ShiftI): void {
    this.confirmationService.confirm({
      message: `¿Esta seguro de eliminar el turno ${shift.name}?`,
      header: 'Confirmar eliminacion',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Si, eliminar',
      rejectLabel: 'Cancelar',
      accept: () => {
        if (!shift.id) return;

        this.shiftService.deleteLogic(shift.id).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Exito',
              detail: 'Turno eliminado correctamente',
            });

            this.loadShifts();
          },
          error: (error) => {
            console.error('Error deleting shift:', error);

            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Error al eliminar turno',
            });
          },
        });
      },
    });
  }
}
