import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';
import { Serie } from '../../models/content.model';
import { catchError, finalize, throwError } from 'rxjs';

const apiBaseUrl = environment.apiUrl;

@Injectable({ providedIn: 'root' })
export class SerieService {
    private http = inject(HttpClient);
    private router = inject(Router);

    public isLoading$ = signal<boolean>(false);
    public isLoadingBtn$ = signal<boolean>(false);

    public getById(id: string) {
        this.isLoading$.set(true);
        return this.http.get<Serie>(`${apiBaseUrl}/content/series/${id}`).pipe(
            catchError((err) => {
                return throwError(() => `Error to get all series ${err}`);
            }),
            finalize(() => this.isLoading$.set(false))
        );
    }

    public getAll() {
        this.isLoading$.set(true);
        return this.http.get<Serie[]>(`${apiBaseUrl}/content/series`).pipe(
            catchError((err) => {
                return throwError(() => `Error to get all series ${err}`);
            }),
            finalize(() => this.isLoading$.set(false))
        );
    }
}