import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, tap } from 'rxjs';

import type { TripI } from '../models/trip';

const API_HOST = 'http://localhost:3000';
const BASE_URL = `${API_HOST}/api/trip/public`;

export type TripCreateDTO = Omit<TripI, 'id'>;
export type TripUpdateDTO = Partial<Omit<TripI, 'id'>>;

type GetListAPI<T> = { [key: string]: T[] };
type GetOneAPI<T> = { [key: string]: T };

@Injectable({ providedIn: 'root' })
export class TripService {
  constructor(private http: HttpClient) {}

  private tripsSubject = new BehaviorSubject<TripI[]>([]);
  public trips$ = this.tripsSubject.asObservable();

  getTrips(): TripI[] {
    return this.tripsSubject.value;
  }

  private updateLocal(list: TripI[]) {
    this.tripsSubject.next(list);
  }

  listAll(): Observable<TripI[]> {
    return this.http.get<GetListAPI<TripI>>(BASE_URL).pipe(
      map(res => (res['trips'] ?? res['data'] ?? []) as TripI[])
    );
  }

  getById(id: number): Observable<TripI> {
    return this.http.get<GetOneAPI<TripI>>(`${BASE_URL}/${id}`).pipe(
      map(res => (res['trip'] ?? res['data']) as TripI)
    );
  }

  create(payload: TripCreateDTO): Observable<TripI> {
    return this.http.post<TripI>(BASE_URL, payload);
  }

  update(id: number, payload: TripUpdateDTO): Observable<TripI> {
    return this.http.patch<TripI>(`${BASE_URL}/${id}`, payload);
  }

  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${BASE_URL}/${id}`);
  }

  deleteLogic(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${BASE_URL}/${id}/logic`);
  }

  load(): Observable<TripI[]> {
    return this.listAll().pipe(
      tap(list => this.updateLocal(list))
    );
  }

  refresh(): void {
    this.load().subscribe({
      error: err => console.error('Error refreshing trips', err)
    });
  }
}