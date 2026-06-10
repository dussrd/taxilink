import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';

import { ConfirmationService, MessageService } from 'primeng/api';

import type { RatingI } from '../../../models/rating';
import { RatingService } from '../../../services/rating';

@Component({
  selector: 'app-getall-ratings',
  imports: [
    CommonModule,
    RouterModule,
    TableModule,
    ButtonModule,
    ConfirmDialogModule,
    ToastModule,
    TooltipModule,
  ],
  templateUrl: './getall-ratings.html',
  styleUrl: './getall-ratings.css',
  encapsulation: ViewEncapsulation.None,
  providers: [ConfirmationService, MessageService],
})
export class GetallRatings implements OnInit {
  ratings: RatingI[] = [];
  loading: boolean = false;

  constructor(
    private ratingService: RatingService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
  ) {}

  ngOnInit(): void {
    this.loadRatings();
  }

  loadRatings(): void {
    this.loading = true;

    this.ratingService.listAll().subscribe({
      next: (ratings) => {
        this.ratings = ratings;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading ratings:', error);

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar las calificaciones',
        });

        this.loading = false;
      },
    });
  }

  deleteCalificacion(rating: RatingI): void {
    this.confirmationService.confirm({
      message: `¿Esta seguro de eliminar la calificacion #${rating.id}?`,
      header: 'Confirmar eliminacion',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Si, eliminar',
      rejectLabel: 'Cancelar',
      accept: () => {
        if (!rating.id) return;

        this.ratingService.deleteLogic(rating.id).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Exito',
              detail: 'Calificacion eliminado correctamente',
            });

            this.loadRatings();
          },
          error: (error) => {
            console.error('Error deleting rating:', error);

            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Error al eliminar calificacion',
            });
          },
        });
      },
    });
  }
}
