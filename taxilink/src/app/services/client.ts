import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, tap } from 'rxjs';

import type { ClientI } from '../models/client';

const API_HOST = 'http://localhost:3000';
const BASE_URL = `${API_HOST}/api/client/public`;

export type ClientCreateDTO = Omit<ClientI, 'id'>;
export type ClientUpdateDTO = Partial<Omit<ClientI, 'id'>>;

type GetListAPI<T> = { [key: string]: T[] };
type GetOneAPI<T> = { [key: string]: T };

@Injectable({ providedIn: 'root' })
export class ClientService {
  constructor(private http: HttpClient) {}

  private clientsSubject = new BehaviorSubject<ClientI[]>([]);
  public clients$ = this.clientsSubject.asObservable();

  getClients(): ClientI[] {
    return this.clientsSubject.value;
  }

  private updateLocal(list: ClientI[]) {
    this.clientsSubject.next(list);
  }

  listAll(): Observable<ClientI[]> {
    return this.http.get<GetListAPI<ClientI>>(BASE_URL).pipe(
      map(res => (res['clients'] ?? res['data'] ?? []) as ClientI[])
    );
  }

  getById(id: number): Observable<ClientI> {
    return this.http.get<GetOneAPI<ClientI>>(`${BASE_URL}/${id}`).pipe(
      map(res => (res['client'] ?? res['data']) as ClientI)
    );
  }

  create(payload: ClientCreateDTO): Observable<ClientI> {
    return this.http.post<ClientI>(BASE_URL, payload);
  }

  update(id: number, payload: ClientUpdateDTO): Observable<ClientI> {
    return this.http.patch<ClientI>(`${BASE_URL}/${id}`, payload);
  }

  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${BASE_URL}/${id}`);
  }

  deleteLogic(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${BASE_URL}/${id}/logic`);
  }

  load(): Observable<ClientI[]> {
    return this.listAll().pipe(
      tap(list => this.updateLocal(list))
    );
  }

  refresh(): void {
    this.load().subscribe({
      error: err => console.error('Error refreshing clients', err)
    });
  }
}