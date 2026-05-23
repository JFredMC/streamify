import { signalStore, withState, withMethods, withComputed, patchState } from '@ngrx/signals';
import { computed } from '@angular/core';
import { Profile, User } from '../../models/user.model';
import { AppState, WatchProgress } from '../../models/store.model';


const initialState: AppState = {
  user: null,
  watchProgress: [],
  watchlist: [],
  isLoading: false,
};

export const AppStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),

  withComputed(({ watchProgress, watchlist }) => ({
    // Progreso por serie
    progressBySeries: computed(() => {
      const map = new Map<string, WatchProgress[]>();
      watchProgress().forEach(p => {
        if (!map.has(p.seriesId)) map.set(p.seriesId, []);
        map.get(p.seriesId)!.push(p);
      });
      return map;
    }),

    // Series en lista de seguimiento
    isInWatchlist: computed(() => (seriesId: string) => 
      watchlist().some(item => item.seriesId === seriesId)
    ),
  })),

  withMethods((store) => ({
    // Usuario
    setUser(user: User) {
      patchState(store, { user });
    },

    // Progreso de visualización
    updateProgress(episodeId: string, seriesId: string, progress: number) {
      const current = store.watchProgress();
      const existingIndex = current.findIndex(p => p.episodeId === episodeId);

      const newProgress: WatchProgress = {
        episodeId,
        seriesId,
        progress: Math.min(100, Math.max(0, progress)),
        lastWatched: new Date(),
        completed: progress >= 90
      };

      if (existingIndex !== -1) {
        const updated = [...current];
        updated[existingIndex] = newProgress;
        patchState(store, { watchProgress: updated });
      } else {
        patchState(store, { 
          watchProgress: [...current, newProgress] 
        });
      }
    },

    markAsCompleted(episodeId: string, seriesId: string) {
      this.updateProgress(episodeId, seriesId, 100);
    },

    // Watchlist
    toggleWatchlist(seriesId: string) {
      const current = store.watchlist();
      const exists = current.some(item => item.seriesId === seriesId);

      if (exists) {
        patchState(store, {
          watchlist: current.filter(item => item.seriesId !== seriesId)
        });
      } else {
        patchState(store, {
          watchlist: [...current, { seriesId, addedAt: new Date() }]
        });
      }
    },

    // Loading
    setLoading(isLoading: boolean) {
      patchState(store, { isLoading });
    },

    // Limpiar todo (logout)
    clearState() {
      patchState(store, initialState);
    },

    setActiveProfile(profileId: string) {
        const user = store.user();
        if (!user || !user.profiles.some(p => p.id === profileId)) return;

        patchState(store, {
            user: { ...user, activeProfileId: profileId }
        });

        // Persistir
        localStorage.setItem('user', JSON.stringify(store.user()));
    },

    addProfile(name: string, avatar: string = 'assets/avatars/default.png') {
        const user = store.user();
        if (!user) return;

        const newProfile: Profile = {
            id: Date.now().toString(),
            name,
            avatar,
            isKid: false,
            preferences: { language: 'es', autoplay: true }
        };

        patchState(store, {
            user: {
                ...user,
                profiles: [...user.profiles, newProfile]
            }
        });

        localStorage.setItem('user', JSON.stringify(store.user()));
    },

    getActiveProfile: computed(() => {
        const user = store.user();
        if (!user) return null;
        return user.profiles.find(p => p.id === user.activeProfileId);
    })
  }))
);