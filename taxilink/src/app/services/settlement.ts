import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, tap } from 'rxjs';

import type { SettlementI } from '../models/settlement';

const API_HOST = 'http://localhost:3000';
const BASE_URL = `${API_HOST}/api/settlement/public`;

export type SettlementCreateDTO = Omit<SettlementI, 'id'>;
export type SettlementUpdateDTO = Partial<Omit<SettlementI, 'id'>>;

type GetListAPI<T> = { [key: string]: T[] };
type GetOneAPI<T> = { [key: string]: T };

@Injectable({ providedIn: 'root' })
export class SettlementService {
  constructor(private http: HttpClient) {}

  private settlementsSubject = new BehaviorSubject<SettlementI[]>([]);
  public settlements$ = this.settlementsSubject.asObservable();

  getSettlements(): SettlementI[] {
    return this.settlementsSubject.value;
  }

  private updateLocal(list: SettlementI[]) {
    this.settlementsSubject.next(list);
  }

  listAll(): Observable<SettlementI[]> {
    return this.http.get<GetListAPI<SettlementI>>(BASE_URL).pipe(
      map(res => (res['settlements'] ?? res['data'] ?? []) as SettlementI[])
    );
  }

  getById(id: number): Observable<SettlementI> {
    return this.http.get<GetOneAPI<SettlementI>>(`${BASE_URL}/${id}`).pipe(
      map(res => (res['settlement'] ?? res['data']) as SettlementI)
    );
  }

  create(payload: SettlementCreateDTO): Observable<SettlementI> {
    return this.http.post<SettlementI>(BASE_URL, payload);
  }

  update(id: number, payload: SettlementUpdateDTO): Observable<SettlementI> {
    return this.http.patch<SettlementI>(`${BASE_URL}/${id}`, payload);
  }

  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${BASE_URL}/${id}`);
  }

  deleteLogic(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${BASE_URL}/${id}/logic`);
  }

  load(): Observable<SettlementI[]> {
    return this.listAll().pipe(
      tap(list => this.updateLocal(list))
    );
  }

  refresh(): void {
    this.load().subscribe({
      error: err => console.error('Error refreshing settlements', err)
    });
  }
}