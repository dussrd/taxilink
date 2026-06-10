import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, tap } from 'rxjs';

import type { RatingI } from '../models/rating';

const API_HOST = 'http://localhost:3000';
const BASE_URL = `${API_HOST}/api/rating/public`;

export type RatingCreateDTO = Omit<RatingI, 'id'>;
export type RatingUpdateDTO = Partial<Omit<RatingI, 'id'>>;

type GetListAPI<T> = { [key: string]: T[] };
type GetOneAPI<T> = { [key: string]: T };

@Injectable({ providedIn: 'root' })
export class RatingService {
  constructor(private http: HttpClient) {}

  private ratingsSubject = new BehaviorSubject<RatingI[]>([]);
  public ratings$ = this.ratingsSubject.asObservable();

  getRatings(): RatingI[] {
    return this.ratingsSubject.value;
  }

  private updateLocal(list: RatingI[]) {
    this.ratingsSubject.next(list);
  }

  listAll(): Observable<RatingI[]> {
    return this.http.get<GetListAPI<RatingI>>(BASE_URL).pipe(
      map(res => (res['ratings'] ?? res['data'] ?? []) as RatingI[])
    );
  }

  getById(id: number): Observable<RatingI> {
    return this.http.get<GetOneAPI<RatingI>>(`${BASE_URL}/${id}`).pipe(
      map(res => (res['rating'] ?? res['data']) as RatingI)
    );
  }

  create(payload: RatingCreateDTO): Observable<RatingI> {
    return this.http.post<RatingI>(BASE_URL, payload);
  }

  update(id: number, payload: RatingUpdateDTO): Observable<RatingI> {
    return this.http.patch<RatingI>(`${BASE_URL}/${id}`, payload);
  }

  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${BASE_URL}/${id}`);
  }

  deleteLogic(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${BASE_URL}/${id}/logic`);
  }

  load(): Observable<RatingI[]> {
    return this.listAll().pipe(
      tap(list => this.updateLocal(list))
    );
  }

  refresh(): void {
    this.load().subscribe({
      error: err => console.error('Error refreshing ratings', err)
    });
  }
}