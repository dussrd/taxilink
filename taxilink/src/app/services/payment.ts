import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, tap } from 'rxjs';

import type { PaymentI } from '../models/payment';

const API_HOST = 'http://localhost:3000';
const BASE_URL = `${API_HOST}/api/payment/public`;

export type PaymentCreateDTO = Omit<PaymentI, 'id'>;
export type PaymentUpdateDTO = Partial<Omit<PaymentI, 'id'>>;

type GetListAPI<T> = { [key: string]: T[] };
type GetOneAPI<T> = { [key: string]: T };

@Injectable({ providedIn: 'root' })
export class PaymentService {
  constructor(private http: HttpClient) {}

  private paymentsSubject = new BehaviorSubject<PaymentI[]>([]);
  public payments$ = this.paymentsSubject.asObservable();

  getPayments(): PaymentI[] {
    return this.paymentsSubject.value;
  }

  private updateLocal(list: PaymentI[]) {
    this.paymentsSubject.next(list);
  }

  listAll(): Observable<PaymentI[]> {
    return this.http.get<GetListAPI<PaymentI>>(BASE_URL).pipe(
      map(res => (res['payments'] ?? res['data'] ?? []) as PaymentI[])
    );
  }

  getById(id: number): Observable<PaymentI> {
    return this.http.get<GetOneAPI<PaymentI>>(`${BASE_URL}/${id}`).pipe(
      map(res => (res['payment'] ?? res['data']) as PaymentI)
    );
  }

  create(payload: PaymentCreateDTO): Observable<PaymentI> {
    return this.http.post<PaymentI>(BASE_URL, payload);
  }

  update(id: number, payload: PaymentUpdateDTO): Observable<PaymentI> {
    return this.http.patch<PaymentI>(`${BASE_URL}/${id}`, payload);
  }

  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${BASE_URL}/${id}`);
  }

  deleteLogic(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${BASE_URL}/${id}/logic`);
  }

  load(): Observable<PaymentI[]> {
    return this.listAll().pipe(
      tap(list => this.updateLocal(list))
    );
  }

  refresh(): void {
    this.load().subscribe({
      error: err => console.error('Error refreshing payments', err)
    });
  }
}