import { Component, inject, signal, OnInit, OnDestroy, computed } from '@angular/core';
import { NgOptimizedImage, CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Serie } from '../../models/content.model';
import { Carousel } from '../../shared/ui/carousel/carousel';
import { SerieService } from '../../core/services/serie.service';

@Component({
  selector: 'app-browse',
  templateUrl: './browse.html',
  imports: [CommonModule, NgOptimizedImage, RouterLink, Carousel],
})
export class Browse implements OnInit, OnDestroy {
  private readonly serieService = inject(SerieService);
  private readonly router = inject(Router);


  // Datos
  public allSeries: Serie[] = [];
  public trending = signal<Serie[]>([]);
  public newReleases = signal<Serie[]>([]);
  public recommended = signal<Serie[]>([]);
  public actionSeries = signal<Serie[]>([]);

  // Hero rotativo
  public heroIndex = 0;
  private heroInterval?: ReturnType<typeof setInterval>;
  public featuredSeries = signal<Serie | null>(null);
  public previousSeries = signal<Serie | null>(null);
  public isHeroTransitioning = signal(false);
  public heroProgress = signal(0);

  public isLoading = signal(true);
  public error = signal('');


  ngOnInit() {
    this.loadBrowseData();
  }

  ngOnDestroy() {
    if (this.heroInterval) clearInterval(this.heroInterval);
  }

  public loadBrowseData() {
    this.serieService.getAll().subscribe({
      next: (data) => {
        this.allSeries = data;
        this.processSeriesData(data);
        this.isLoading.set(false);
        this.startHeroRotation();
      },
      error: (err) => {
        this.error.set('No se pudo cargar el contenido');
        this.isLoading.set(false);
        console.error(err);
      },
    });
  }

  private processSeriesData(series: Serie[]) {
    if (series.length === 0) return;

    // Primer héroe
    this.featuredSeries.set(series[0]);
    this.heroIndex = 0;

    // Tendencias (mejor valoradas)
    this.trending.set(
      [...series].sort((a, b) => b.rating - a.rating).slice(0, 10)
    );

    // Novedades (más recientes)
    this.newReleases.set(
      [...series].sort((a, b) => b.year - a.year).slice(0, 8)
    );

    // Recomendados (aleatorio simulado)
    this.recommended.set(this.shuffleArray(series).slice(0, 8));

    // Acción / Drama
    this.actionSeries.set(
      series
        .filter(s =>
          s.genres?.some(g =>
            g.toLowerCase().includes('action') || g.toLowerCase().includes('drama')
          )
        )
        .slice(0, 8)
    );
  }

  private startHeroRotation() {
    // Rotar cada 8 segundos
    this.heroInterval = setInterval(() => {
      this.rotateHero();
    }, 8000);
  }

  private rotateHero() {
    if (this.allSeries.length <= 1) return;

    const current = this.featuredSeries();
    const nextIndex = (this.heroIndex + 1) % this.allSeries.length;
    const nextSeries = this.allSeries[nextIndex];

    // Activar transición
    this.previousSeries.set(current);
    this.isHeroTransitioning.set(true);
    this.featuredSeries.set(nextSeries);
    this.heroIndex = nextIndex;

    // Desactivar transición después de la animación (1s)
    setTimeout(() => {
      this.isHeroTransitioning.set(false);
      this.previousSeries.set(null);
      this.startProgressTimer();
    }, 1000);
  }

  getFirstEpisodeId(series: Serie): string | null {
    return series?.seasons?.[0]?.episodes?.[0]?.id ?? null;
  }

  private shuffleArray<T>(array: T[]): T[] {
    return [...array].sort(() => Math.random() - 0.5);
  }

  private startProgressTimer() {
    let start = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const progress = Math.min((elapsed / 8000) * 100, 100);
      this.heroProgress.set(progress);
      if (progress >= 100) clearInterval(timer);
    }, 50);
    return timer;
  }

  setHeroIndex(index: number) {
    if (index === this.heroIndex || index >= this.allSeries.length) return;
    this.heroIndex = index;
    this.featuredSeries.set(this.allSeries[index]);
    // reiniciar timers, progreso, etc.
  }

  openDetails(series: Serie) {
    this.router.navigate(['/series', series.id]);
  }
}