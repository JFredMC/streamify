import { Component, inject, signal, OnInit, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-subscription',
  templateUrl: './subscription.html',
  imports: [CommonModule],
})
export class Subscription implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);

  currentUser = this.authService.currentUser$;
  currentPlanName = computed<string>(() => {
    const currentPlan = this.plans().find(plan => plan.id === this.currentUser()?.subscription);
    return currentPlan ? currentPlan.name : 'free';
  });

  plans = signal<Plan[]>([
    {
      id: 'free',
      name: 'Gratis',
      price: '$0',
      period: '',
      description: 'Prueba limitada',
      features: [
        'Primeros 3 episodios de cada serie',
        'Anuncios entre episodios',
        'Calidad 720p',
        '1 perfil'
      ],
      buttonText: 'Mantener Gratis',
      buttonColor: 'bg-zinc-700'
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '$9.99',
      period: '/mes',
      description: 'Lo más popular',
      popular: true,
      features: [
        'Todo el catálogo sin límites',
        'Sin anuncios',
        'Calidad hasta 1080p',
        'Descargas para offline',
        '2 perfiles simultáneos'
      ],
      buttonText: 'Suscribirme',
      buttonColor: 'bg-primary'
    },
    {
      id: 'premium-ultra',
      name: 'Premium Ultra',
      price: '$14.99',
      period: '/mes',
      description: 'Experiencia completa',
      features: [
        'Todo lo de Premium',
        'Calidad 4K + HDR',
        'Dolby Atmos',
        'Hasta 4 perfiles',
        'Contenido exclusivo'
      ],
      buttonText: 'Suscribirme',
      buttonColor: 'bg-white text-black'
    }
  ]);

  ngOnInit() {
    // Puedes cargar planes reales desde API aquí
  }

  isCurrentPlan(planId: string): boolean {
    return this.currentUser()?.subscription === planId;
  }

  selectPlan(plan: Plan) {
    if (plan.id === 'free') {
      alert('Ya estás en plan gratuito.');
      return;
    }

    // Navegar al pago con el plan seleccionado
    this.router.navigate(['/payment'], { 
      queryParams: { plan: plan.id } 
    });
  }
}