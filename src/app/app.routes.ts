import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/browse',
        pathMatch: 'full'
    },
    {
        path: 'browse',
        loadComponent: () => import('./features/browse/browse')
        .then(m => m.Browse),
        canActivate: [authGuard],
        title: 'Inicio - Streamify'
    },
    {
        path: 'series',
        loadComponent: () => import('./features/series/series')
        .then(m => m.Series),
        canActivate: [authGuard],
        title: 'Series'
    },
    {
        path: 'series/:id',
        loadComponent: () => import('./features/series/series-detail/series-detail')
        .then(m => m.SeriesDetail),
        title: 'Detalles'
    },
    {
        path: 'player/:episodeId',
        loadComponent: () => import('./features/player/player')
        .then(m => m.Player),
        canActivate: [authGuard]
    },
    {
        path: 'auth',
        loadChildren: () => import('./features/auth/auth.routes')
        .then(m => m.AUTH_ROUTES)
    },
    {
        path: 'subscription',
        loadComponent: () => import('./features/subscription/subscription')
        .then(m => m.Subscription),
        canActivate: [authGuard]
    },
    {
        path: 'payment',
        loadComponent: () => import('./features/subscription/payment/payment')
            .then(m => m.Payment),
        canActivate: [authGuard]
    },
    {
        path: 'payment/success',
        loadComponent: () => import('./features/subscription/payment/components/payment-success/payment-success')
            .then(m => m.PaymentSuccess)
    },
    {
        path: 'payment/error',
        loadComponent: () => import('./features/subscription/payment/components/payment-error/payment-error')
            .then(m => m.PaymentError)
    },
    {
        path: 'profile/manage',
        loadComponent: () => import('./features/profile/manage-profile/manage-profile')
            .then(m => m.ManageProfile),
        canActivate: [authGuard]
    },
    {
        path: '**',
        redirectTo: '/browse'
    }
];