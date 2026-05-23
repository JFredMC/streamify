import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { loadStripe, Stripe, StripeElements } from '@stripe/stripe-js';
import { environment } from '../../../../environments/environment';
import { AuthService } from '../../../core/services/auth.service';
import { HttpClient } from '@angular/common/http';
import { PaymentService } from '../../../core/services/payment.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.html',
  imports: [CommonModule],
})
export class Payment implements OnInit {
  private paymentService = inject(PaymentService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  selectedPlan = signal<'premium' | 'premium_ultra'>('premium');
  isProcessing = signal(false);

  ngOnInit() {
    // Puedes recibir el plan por query param
    this.route.queryParams.subscribe(params => {
      if (params['plan']) {
        this.selectedPlan.set(params['plan']);
      }
    });
  }

  async startPayment() {
    this.isProcessing.set(true);

    try {
      const response: any = await this.paymentService.createPayment(this.selectedPlan());

      // Abrir Widget de Wompi
      this.paymentService.openWompiWidget(
        response.checkoutUrl,
        (successData) => {
          // Éxito
          alert('¡Pago realizado con éxito! Tu suscripción ha sido activada.');
          this.authService.currentUser$(); // Actualizar estado
          this.router.navigate(['/payment/success'], {
            queryParams: { 
              reference: successData.reference,
              transactionId: successData.transactionId 
            }
          });
        },
        () => {
          // Cerrado manualmente
          this.isProcessing.set(false);
        }
      );
    } catch (error) {
      console.error(error);
      alert('Error al iniciar el pago. Inténtalo nuevamente.');
    } finally {
      this.isProcessing.set(false);
    }
  }
}