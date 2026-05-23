// swal.service.ts
import { Injectable, InjectionToken, Inject, Optional } from '@angular/core';
import Swal, { SweetAlertOptions, SweetAlertResult } from 'sweetalert2';

/** Token para sobreescribir las opciones por defecto de SweetAlert2 a nivel aplicación */
export const SWAL_DEFAULT_OPTIONS = new InjectionToken<SweetAlertOptions>(
  'SWAL_DEFAULT_OPTIONS'
);

@Injectable({
  providedIn: 'root',
})
export class SwalService {
    private defaultOptions: SweetAlertOptions;

    constructor(
        @Optional() @Inject(SWAL_DEFAULT_OPTIONS) defaultOptions?: SweetAlertOptions
    ) {
        // Mezclamos las opciones por defecto que el usuario quiera inyectar
        this.defaultOptions = {
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        ...defaultOptions,
        };
    }

    /**
     * Alerta de éxito
     */
    success(title: string, text?: string, options?: SweetAlertOptions): Promise<SweetAlertResult> {
        return this.fire({
        icon: 'success',
        title,
        text,
        ...options,
        });
    }

    /**
     * Alerta de error
     */
    error(title: string, text?: string, options?: SweetAlertOptions): Promise<SweetAlertResult> {
        return this.fire({
        icon: 'error',
        title,
        text,
        ...options,
        });
    }

    /**
     * Alerta de advertencia
     */
    warning(title: string, text?: string, options?: SweetAlertOptions): Promise<SweetAlertResult> {
        return this.fire({
        icon: 'warning',
        title,
        text,
        ...options,
        });
    }

    /**
     * Alerta de información
     */
    info(title: string, text?: string, options?: SweetAlertOptions): Promise<SweetAlertResult> {
        return this.fire({
            icon: 'info',
            title,
            text,
            ...options,
        });
    }

    /**
     * Alerta de pregunta (confirmación)
     * Retorna true si el usuario confirma
     */
    async question(
        title: string,
        text?: string,
        options?: SweetAlertOptions
    ): Promise<boolean> {
        const result = await this.fire({
            icon: 'question',
            title,
            text,
            showCancelButton: true,
            confirmButtonText: 'Sí',
            cancelButtonText: 'Cancelar',
            ...options,
        });
        return result.isConfirmed;
    }

    /**
     * Mostrar un toast
     */
    toast(title: string, icon: 'success' | 'error' | 'warning' | 'info' = 'success', options?: SweetAlertOptions): void {
        this.fire({
        title,
        icon,
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        ...options,
        });
    }

    /**
     * Mostrar un diálogo de carga
     */
    showLoading(title = 'Cargando...', options?: SweetAlertOptions): void {
        this.fire({
        title,
        allowOutsideClick: false,
        allowEscapeKey: false,
        showConfirmButton: false,
        didOpen: () => {
            Swal.showLoading();
        },
        ...options,
        });
    }

    /**
     * Cerrar el diálogo actual
     */
    close(): void {
        Swal.close();
    }

    /**
     * Método genérico para disparar cualquier alerta personalizada
     */
    fire(options: SweetAlertOptions): Promise<SweetAlertResult> {
        return Swal.fire({
        ...this.defaultOptions,
        ...options as SweetAlertResult,
        });
    }

    /**
     * Mezclar opciones por defecto de forma dinámica
     */
    setDefaults(options: SweetAlertOptions): void {
        this.defaultOptions = { ...this.defaultOptions, ...options } as SweetAlertOptions;
    }
}