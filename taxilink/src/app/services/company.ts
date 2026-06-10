import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, tap } from 'rxjs';

import type { CompanyI } from '../models/company';

const API_HOST = 'http://localhost:3000';
const BASE_URL = `${API_HOST}/api/company/public`;

export type CompanyCreateDTO = Omit<CompanyI, 'id'>;
export type CompanyUpdateDTO = Partial<Omit<CompanyI, 'id'>>;

type GetListAPI<T> = { [key: string]: T[] };
type GetOneAPI<T> = { [key: string]: T };

@Injectable({ providedIn: 'root' })
export class CompanyService {
  constructor(private http: HttpClient) {}

  private companiesSubject = new BehaviorSubject<CompanyI[]>([]);
  public companies$ = this.companiesSubject.asObservable();

  getCompanies(): CompanyI[] {
    return this.companiesSubject.value;
  }

  private updateLocal(list: CompanyI[]) {
    this.companiesSubject.next(list);
  }

  listAll(): Observable<CompanyI[]> {
    return this.http.get<GetListAPI<CompanyI>>(BASE_URL).pipe(
      map(res => (res['companies'] ?? res['data'] ?? []) as CompanyI[])
    );
  }

  getById(id: number): Observable<CompanyI> {
    return this.http.get<GetOneAPI<CompanyI>>(`${BASE_URL}/${id}`).pipe(
      map(res => (res['company'] ?? res['data']) as CompanyI)
    );
  }

  create(payload: CompanyCreateDTO): Observable<CompanyI> {
    return this.http.post<CompanyI>(BASE_URL, payload);
  }

  update(id: number, payload: CompanyUpdateDTO): Observable<CompanyI> {
    return this.http.patch<CompanyI>(`${BASE_URL}/${id}`, payload);
  }

  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${BASE_URL}/${id}`);
  }

  deleteLogic(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${BASE_URL}/${id}/logic`);
  }

  load(): Observable<CompanyI[]> {
    return this.listAll().pipe(
      tap(list => this.updateLocal(list))
    );
  }

  refresh(): void {
    this.load().subscribe({
      error: err => console.error('Error refreshing companies', err)
    });
  }
}