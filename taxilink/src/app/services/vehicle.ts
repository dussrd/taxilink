import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, tap } from 'rxjs';

import type { VehicleI } from '../models/vehicle';

const API_HOST = 'http://localhost:3000';
const BASE_URL = `${API_HOST}/api/vehicle/public`;

export type VehicleCreateDTO = Omit<VehicleI, 'id'>;
export type VehicleUpdateDTO = Partial<Omit<VehicleI, 'id'>>;

type GetListAPI<T> = { [key: string]: T[] };
type GetOneAPI<T> = { [key: string]: T };

@Injectable({ providedIn: 'root' })
export class VehicleService {
  constructor(private http: HttpClient) {}

  private vehiclesSubject = new BehaviorSubject<VehicleI[]>([]);
  public vehicles$ = this.vehiclesSubject.asObservable();

  getVehicles(): VehicleI[] {
    return this.vehiclesSubject.value;
  }

  private updateLocal(list: VehicleI[]) {
    this.vehiclesSubject.next(list);
  }

  listAll(): Observable<VehicleI[]> {
    return this.http.get<GetListAPI<VehicleI>>(BASE_URL).pipe(
      map(res => (res['vehicles'] ?? res['data'] ?? []) as VehicleI[])
    );
  }

  getById(id: number): Observable<VehicleI> {
    return this.http.get<GetOneAPI<VehicleI>>(`${BASE_URL}/${id}`).pipe(
      map(res => (res['vehicle'] ?? res['data']) as VehicleI)
    );
  }

  create(payload: VehicleCreateDTO): Observable<VehicleI> {
    return this.http.post<VehicleI>(BASE_URL, payload);
  }

  update(id: number, payload: VehicleUpdateDTO): Observable<VehicleI> {
    return this.http.patch<VehicleI>(`${BASE_URL}/${id}`, payload);
  }

  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${BASE_URL}/${id}`);
  }

  deleteLogic(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${BASE_URL}/${id}/logic`);
  }

  load(): Observable<VehicleI[]> {
    return this.listAll().pipe(
      tap(list => this.updateLocal(list))
    );
  }

  refresh(): void {
    this.load().subscribe({
      error: err => console.error('Error refreshing vehicles', err)
    });
  }
}