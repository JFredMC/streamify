import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../../../core/services/auth.service';

@Component({
  selector: 'app-payment-success',
  templateUrl: './payment-success.html',
  styleUrl: './payment-success.css',
  imports: [CommonModule],
})
export class PaymentSuccess implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private authService = inject(AuthService);

  planName = signal('Premium');

  ngOnInit() {
    // Actualizar estado del usuario
    this.authService.currentUser$?.();

    // Puedes leer parámetros de la URL si Wompi los envía
    this.route.queryParams.subscribe(params => {
      if (params['plan']) {
        this.planName.set(params['plan'] === 'premium_ultra' ? 'Premium Ultra' : 'Premium');
      }
    });
  }

  goToBrowse() {
    this.router.navigate(['/browse']);
  }
}