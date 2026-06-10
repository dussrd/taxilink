import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, tap } from 'rxjs';

import type { FareI } from '../models/fare';

const API_HOST = 'http://localhost:3000';
const BASE_URL = `${API_HOST}/api/fare/public`;

export type FareCreateDTO = Omit<FareI, 'id'>;
export type FareUpdateDTO = Partial<Omit<FareI, 'id'>>;

type GetListAPI<T> = { [key: string]: T[] };
type GetOneAPI<T> = { [key: string]: T };

@Injectable({ providedIn: 'root' })
export class FareService {
  constructor(private http: HttpClient) {}

  private faresSubject = new BehaviorSubject<FareI[]>([]);
  public fares$ = this.faresSubject.asObservable();

  getFares(): FareI[] {
    return this.faresSubject.value;
  }

  private updateLocal(list: FareI[]) {
    this.faresSubject.next(list);
  }

  listAll(): Observable<FareI[]> {
    return this.http.get<GetListAPI<FareI>>(BASE_URL).pipe(
      map(res => (res['fares'] ?? res['data'] ?? []) as FareI[])
    );
  }

  getById(id: number): Observable<FareI> {
    return this.http.get<GetOneAPI<FareI>>(`${BASE_URL}/${id}`).pipe(
      map(res => (res['fare'] ?? res['data']) as FareI)
    );
  }

  create(payload: FareCreateDTO): Observable<FareI> {
    return this.http.post<FareI>(BASE_URL, payload);
  }

  update(id: number, payload: FareUpdateDTO): Observable<FareI> {
    return this.http.patch<FareI>(`${BASE_URL}/${id}`, payload);
  }

  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${BASE_URL}/${id}`);
  }

  deleteLogic(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${BASE_URL}/${id}/logic`);
  }

  load(): Observable<FareI[]> {
    return this.listAll().pipe(
      tap(list => this.updateLocal(list))
    );
  }

  refresh(): void {
    this.load().subscribe({
      error: err => console.error('Error refreshing fares', err)
    });
  }
}