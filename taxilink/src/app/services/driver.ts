import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, tap } from 'rxjs';

import type { DriverI } from '../models/driver';

const API_HOST = 'http://localhost:3000';
const BASE_URL = `${API_HOST}/api/driver/public`;

export type DriverCreateDTO = Omit<DriverI, 'id'>;
export type DriverUpdateDTO = Partial<Omit<DriverI, 'id'>>;

type GetListAPI<T> = { [key: string]: T[] };
type GetOneAPI<T> = { [key: string]: T };

@Injectable({ providedIn: 'root' })
export class DriverService {
  constructor(private http: HttpClient) {}

  private driversSubject = new BehaviorSubject<DriverI[]>([]);
  public drivers$ = this.driversSubject.asObservable();

  getDrivers(): DriverI[] {
    return this.driversSubject.value;
  }

  private updateLocal(list: DriverI[]) {
    this.driversSubject.next(list);
  }

  listAll(): Observable<DriverI[]> {
    return this.http.get<GetListAPI<DriverI>>(BASE_URL).pipe(
      map(res => (res['drivers'] ?? res['data'] ?? []) as DriverI[])
    );
  }

  getById(id: number): Observable<DriverI> {
    return this.http.get<GetOneAPI<DriverI>>(`${BASE_URL}/${id}`).pipe(
      map(res => (res['driver'] ?? res['data']) as DriverI)
    );
  }

  create(payload: DriverCreateDTO): Observable<DriverI> {
    return this.http.post<DriverI>(BASE_URL, payload);
  }

  update(id: number, payload: DriverUpdateDTO): Observable<DriverI> {
    return this.http.patch<DriverI>(`${BASE_URL}/${id}`, payload);
  }

  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${BASE_URL}/${id}`);
  }

  deleteLogic(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${BASE_URL}/${id}/logic`);
  }

  load(): Observable<DriverI[]> {
    return this.listAll().pipe(
      tap(list => this.updateLocal(list))
    );
  }

  refresh(): void {
    this.load().subscribe({
      error: err => console.error('Error refreshing drivers', err)
    });
  }
}