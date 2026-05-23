import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AppStore } from '../../../core/stores/app.store';

@Component({
  selector: 'app-manage-profile',
  templateUrl: './manage-profile.html',
  imports: [CommonModule, RouterLink],
})
export class ManageProfile {
  private appStore = inject(AppStore);

  profiles = signal(this.appStore.user()?.profiles ?? []);

  addNewProfile() {
    const name = prompt('Nombre del nuevo perfil:');
    if (name && name.trim()) {
      this.appStore.addProfile(name.trim());
    }
  }
}
