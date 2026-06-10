import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, tap } from 'rxjs';

import type { SettlementDriverI } from '../models/settlement-driver';

const API_HOST = 'http://localhost:3000';
const BASE_URL = `${API_HOST}/api/settlement-driver/public`;

export type SettlementDriverCreateDTO = Omit<SettlementDriverI, 'id'>;
export type SettlementDriverUpdateDTO = Partial<Omit<SettlementDriverI, 'id'>>;

type GetListAPI<T> = { [key: string]: T[] };
type GetOneAPI<T> = { [key: string]: T };

@Injectable({ providedIn: 'root' })
export class SettlementDriverService {
  constructor(private http: HttpClient) {}

  private settlementDriversSubject = new BehaviorSubject<SettlementDriverI[]>([]);
  public settlementDrivers$ = this.settlementDriversSubject.asObservable();

  getSettlementDrivers(): SettlementDriverI[] {
    return this.settlementDriversSubject.value;
  }

  private updateLocal(list: SettlementDriverI[]) {
    this.settlementDriversSubject.next(list);
  }

  listAll(): Observable<SettlementDriverI[]> {
    return this.http.get<GetListAPI<SettlementDriverI>>(BASE_URL).pipe(
      map(res => (res['settlementDrivers'] ?? res['data'] ?? []) as SettlementDriverI[])
    );
  }

  getById(id: number): Observable<SettlementDriverI> {
    return this.http.get<GetOneAPI<SettlementDriverI>>(`${BASE_URL}/${id}`).pipe(
      map(res => (res['settlementDriver'] ?? res['data']) as SettlementDriverI)
    );
  }

  create(payload: SettlementDriverCreateDTO): Observable<SettlementDriverI> {
    return this.http.post<SettlementDriverI>(BASE_URL, payload);
  }

  update(id: number, payload: SettlementDriverUpdateDTO): Observable<SettlementDriverI> {
    return this.http.patch<SettlementDriverI>(`${BASE_URL}/${id}`, payload);
  }

  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${BASE_URL}/${id}`);
  }

  deleteLogic(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${BASE_URL}/${id}/logic`);
  }

  load(): Observable<SettlementDriverI[]> {
    return this.listAll().pipe(
      tap(list => this.updateLocal(list))
    );
  }

  refresh(): void {
    this.load().subscribe({
      error: err => console.error('Error refreshing settlement drivers', err)
    });
  }
}