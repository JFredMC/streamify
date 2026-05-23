import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NgOptimizedImage, CommonModule } from '@angular/common';
import { Carousel } from '../../../shared/ui/carousel/carousel';
import { SerieService } from '../../../core/services/serie.service';
import { Episode, Serie } from '../../../models/content.model';

@Component({
  selector: 'app-series-detail',
  templateUrl: './series-detail.html',
  imports: [CommonModule, NgOptimizedImage, RouterLink, Carousel],
})
export class SeriesDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private serieService = inject(SerieService);

  series = signal<Serie | null>(null);
  isLoading = signal(true);
  error = signal<string>('');

  ngOnInit() {
    const seriesId = this.route.snapshot.paramMap.get('id');
    if (seriesId) {
      this.loadSeries(seriesId);
    }
  }

  private loadSeries(id: string) {
    this.serieService.getById(id)
      .subscribe({
        next: (data) => {
          console.log('data: ', data);
          this.series.set(data);
          this.isLoading.set(false);
        },
        error: (err) => {
          this.error.set('No se pudo cargar la serie');
          this.isLoading.set(false);
          console.error(err);
        }
      });
  }

  playFirstEpisode() {
    const firstEpisode = this.getFirstEpisode();
    if (firstEpisode) {
      this.router.navigate(['/player', firstEpisode.id]);
    }
  }

  playEpisode(episode: Episode) {
    this.router.navigate(['/player', episode.id]);
  }

  /** Obtiene el primer episodio de la primera temporada */
  private getFirstEpisode(): Episode | null {
    const currentSeries = this.series();
    if (!currentSeries?.seasons?.length) return null;

    const firstSeason = currentSeries.seasons[0];
    return firstSeason.episodes?.[0] || null;
  }

  /** Obtiene todos los episodios de todas las temporadas */
  getAllEpisodes(): Episode[] {
    const currentSeries = this.series();
    if (!currentSeries?.seasons?.length) return [];

    return currentSeries.seasons.flatMap(season => season.episodes || []);
  }

  /** Obtiene episodios de una temporada específica */
  getEpisodesBySeason(seasonNumber: number): Episode[] {
    const currentSeries = this.series();
    const season = currentSeries?.seasons.find(s => s.number === seasonNumber);
    return season?.episodes || [];
  }
}