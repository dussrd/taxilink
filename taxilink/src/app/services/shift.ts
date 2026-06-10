import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, tap } from 'rxjs';

import type { ShiftI } from '../models/shift';

const API_HOST = 'http://localhost:3000';
const BASE_URL = `${API_HOST}/api/shift/public`;

export type ShiftCreateDTO = Omit<ShiftI, 'id'>;
export type ShiftUpdateDTO = Partial<Omit<ShiftI, 'id'>>;

type GetListAPI<T> = { [key: string]: T[] };
type GetOneAPI<T> = { [key: string]: T };

@Injectable({ providedIn: 'root' })
export class ShiftService {
  constructor(private http: HttpClient) {}

  private shiftsSubject = new BehaviorSubject<ShiftI[]>([]);
  public shifts$ = this.shiftsSubject.asObservable();

  getShifts(): ShiftI[] {
    return this.shiftsSubject.value;
  }

  private updateLocal(list: ShiftI[]) {
    this.shiftsSubject.next(list);
  }

  listAll(): Observable<ShiftI[]> {
    return this.http.get<GetListAPI<ShiftI>>(BASE_URL).pipe(
      map(res => (res['shifts'] ?? res['data'] ?? []) as ShiftI[])
    );
  }

  getById(id: number): Observable<ShiftI> {
    return this.http.get<GetOneAPI<ShiftI>>(`${BASE_URL}/${id}`).pipe(
      map(res => (res['shift'] ?? res['data']) as ShiftI)
    );
  }

  create(payload: ShiftCreateDTO): Observable<ShiftI> {
    return this.http.post<ShiftI>(BASE_URL, payload);
  }

  update(id: number, payload: ShiftUpdateDTO): Observable<ShiftI> {
    return this.http.patch<ShiftI>(`${BASE_URL}/${id}`, payload);
  }

  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${BASE_URL}/${id}`);
  }

  deleteLogic(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${BASE_URL}/${id}/logic`);
  }

  load(): Observable<ShiftI[]> {
    return this.listAll().pipe(
      tap(list => this.updateLocal(list))
    );
  }

  refresh(): void {
    this.load().subscribe({
      error: err => console.error('Error refreshing shifts', err)
    });
  }
}