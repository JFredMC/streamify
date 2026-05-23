import { Component, inject, signal, computed } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule, NgClass } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { AppStore } from '../../core/stores/app.store';
import { SwalService } from '../../core/services/swal.service';
import { generateInitials, getUserColor } from '../../shared/utils/colors.utils';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'], // opcional, si se requiere algo extra
  imports: [RouterLink, RouterLinkActive, CommonModule],
})
export class Navbar {
  private authService = inject(AuthService);
  private appStore = inject(AppStore);
  private swalService = inject(SwalService);

  // Menú móvil y perfil
  public isMobileMenuOpen = signal(false);
  public isProfileMenuOpen = signal(false);

  // Datos de usuario
  public profiles = signal(this.appStore.user()?.profiles ?? []);
  public activeProfile = this.appStore.getActiveProfile;
  public activeProfileId = computed(() => this.appStore.user()?.activeProfileId);
  public isAuthenticated = this.authService.isAuthenticated$;
  public currentUser = this.authService.currentUser$;

  // Utilidades para avatar
  public getUserColor = getUserColor;
  public generateInitials = generateInitials;

  // Navegación principal (puede venir de un config)
  public mainLinks = [
    { path: '/browse', label: 'Inicio' },
    { path: '/series', label: 'Series' },
    { path: '/subscription', label: 'Suscripciones' },
  ];

  toggleMobileMenu() {
    this.isMobileMenuOpen.update(v => !v);
    // Cerrar perfil si está abierto
    if (this.isProfileMenuOpen()) {
      this.isProfileMenuOpen.set(false);
    }
  }

  toggleProfileMenu() {
    this.isProfileMenuOpen.update(v => !v);
  }

  closeAllMenus() {
    this.isMobileMenuOpen.set(false);
    this.isProfileMenuOpen.set(false);
  }

  switchProfile(profileId: string) {
    this.appStore.setActiveProfile(profileId);
    this.isProfileMenuOpen.set(false); // cerrar después de cambiar
  }

  logout() {
    this.swalService
      .question('Cerrar sesión', '¿Estás seguro que deseas cerrar la sesión?')
      .then((result) => {
        if (result) {
          this.authService.logout();
          this.closeAllMenus();
        }
      });
  }
}