import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

import { ClientService } from '../../../services/client';
import type { ClientUpdateDTO } from '../../../services/client';

@Component({
  selector: 'app-update-clients',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    Select,
    ToastModule
  ],
  templateUrl: './update-clients.html',
  styleUrl: './update-clients.css',
  providers: [MessageService]
})
export class UpdateClients implements OnInit {
  form: FormGroup;
  loading: boolean = false;
  saving: boolean = false;
  clientId: number = 0;

  documentTypeOptions = [
    { label: 'Cédula de ciudadanía', value: 'CC' },
    { label: 'Tarjeta de identidad', value: 'TI' },
    { label: 'Cédula de extranjería', value: 'CE' },
    { label: 'Pasaporte', value: 'PASSPORT' },
    { label: 'NIT', value: 'NIT' }
  ];

  statusOptions = [
    { label: 'Activo', value: 'ACTIVE' },
    { label: 'Inactivo', value: 'INACTIVE' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private clientService: ClientService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      documentType: ['', Validators.required],
      documentNumber: ['', [Validators.required, Validators.minLength(5)]],
      name: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.pattern(/^[0-9+\-\s()]+$/)]],
      email: ['', [Validators.email]],
      status: ['ACTIVE', Validators.required]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.clientId = Number(id);
      this.loadClient();
    } else {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No se encontró el ID del cliente'
      });

      this.router.navigate(['/clients']);
    }
  }

  loadClient(): void {
    this.loading = true;

    this.clientService.getById(this.clientId).subscribe({
      next: (client) => {
        this.form.patchValue({
          documentType: client.documentType,
          documentNumber: client.documentNumber,
          name: client.name,
          phone: client.phone ?? '',
          email: client.email ?? '',
          status: client.status
        });

        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading client:', error);

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar el cliente'
        });

        this.loading = false;
      }
    });
  }

  submit(): void {
    if (this.form.valid) {
      this.saving = true;

      const clientData: ClientUpdateDTO = {
        ...this.form.value,
        phone: this.form.value.phone || null,
        email: this.form.value.email || null
      };

      this.clientService.update(this.clientId, clientData).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Cliente actualizado correctamente'
          });

          setTimeout(() => {
            this.router.navigate(['/clients']);
          }, 1000);
        },
        error: (error) => {
          console.error('Error updating client:', error);

          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Error al actualizar el cliente'
          });

          this.saving = false;
        }
      });
    } else {
      this.markFormGroupTouched();

      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'Por favor complete todos los campos requeridos'
      });
    }
  }

  cancelar(): void {
    this.router.navigate(['/clients']);
  }

  private markFormGroupTouched(): void {
    Object.keys(this.form.controls).forEach(key => {
      this.form.get(key)?.markAsTouched();
    });
  }

  getFieldError(fieldName: string): string {
    const field = this.form.get(fieldName);

    if (field?.errors && field?.touched) {
      const fieldLabels: Record<string, string> = {
        documentType: 'Tipo de documento',
        documentNumber: 'Número de documento',
        name: 'Nombre',
        phone: 'Teléfono',
        email: 'Email',
        status: 'Estado'
      };

      const label = fieldLabels[fieldName] ?? fieldName;

      if (field.errors['required']) return `${label} es requerido`;
      if (field.errors['email']) return 'Email no válido';
      if (field.errors['minlength']) {
        return `${label} debe tener al menos ${field.errors['minlength'].requiredLength} caracteres`;
      }
      if (field.errors['pattern']) return `${label} tiene un formato no válido`;
    }

    return '';
  }
}