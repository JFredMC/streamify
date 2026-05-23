import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';

declare global {
  interface Window {
    WidgetCheckout: any;
  }
}

@Injectable({ providedIn: 'root' })
export class PaymentService {
    private readonly apiUrl = environment.apiUrl;

    constructor(private http: HttpClient) {}

    async createPayment(plan: 'premium' | 'premium_ultra') {
        return firstValueFrom(
        this.http.post(`${this.apiUrl}/payment`, { plan })
        );
    }

    openWompiWidget(
        checkoutUrl: string, 
        onSuccess?: (data: any) => void, 
        onClose?: () => void
    ) {
        const widget = new window.WidgetCheckout({
            url: checkoutUrl,
            height: '620px',
            width: '480px',
            
            onSuccess: (data: any) => {
                // Redirigir a página de éxito
                window.location.href = `/payment/success?transaction_id=${data.transactionId}`;
            },
            
            onClose: () => {
                onClose?.();
            },
            
            onError: (error: any) => {
                console.error(error);
                window.location.href = '/payment/error';
            }
        });

        widget.open();
    }
}