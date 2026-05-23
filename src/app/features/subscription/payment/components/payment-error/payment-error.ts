import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-payment-error',
  templateUrl: './payment-error.html',
  styleUrl: './payment-error.css',
  imports: [CommonModule],
})
export class PaymentError {
  private router = inject(Router);

  retryPayment() {
    this.router.navigate(['/subscription']);
  }

  goToSubscription() {
    this.router.navigate(['/subscription']);
  }
}