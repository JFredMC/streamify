import { Component, ElementRef, inject, signal, ViewChild, OnInit, OnDestroy, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import Hls from 'hls.js';
import { AppStore } from '../../core/stores/app.store';

@Component({
  selector: 'app-player',
  imports: [CommonModule],
  templateUrl: './player.html',
  styles: [`
    input[type="range"] {
      height: 4px;
      border-radius: 9999px;
    }
    input[type="range"]::-webkit-slider-thumb {
      appearance: none;
      width: 14px;
      height: 14px;
      background: white;
      border-radius: 50%;
      cursor: pointer;
      opacity: 0;
      transition: opacity 0.2s;
    }
    input[type="range"]:hover::-webkit-slider-thumb {
      opacity: 1;
    }
  `]
})
export class Player implements OnInit, AfterViewInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private appStore = inject(AppStore);

  @ViewChild('videoPlayer') videoRef!: ElementRef<HTMLVideoElement>;

  private hls: Hls | null = null;
  private hideControlsTimeout: any;

  // Signals
  isPlaying = signal(false);
  isLoading = signal(true);
  progress = signal(0);
  currentTime = signal(0);
  duration = signal(0);
  volume = signal(1);
  isControlsVisible = signal(true);
  isTheaterMode = signal(false);

  currentTitle = signal('Cargando...');
  currentSeason = signal(1);
  currentEpisode = signal(1);

  ngOnInit() {
    this.route.params.subscribe(params => {
      const episodeId = params['episodeId'];
      this.loadEpisode(episodeId);
    });
  }

  ngAfterViewInit() {
    this.setupVideoEvents();
    this.showControls();
  }

  private loadEpisode(episodeId: string) {
    this.isLoading.set(true);
    this.currentTitle.set('The Last Kingdom');
    this.currentSeason.set(2);
    this.currentEpisode.set(4);

    const video = this.videoRef.nativeElement;
    const videoUrl = 'https://test-streams.mux.dev/x264/720p_1500kbs_30fps.mp4'; // ← Reemplaza con tu HLS real

    if (Hls.isSupported() && videoUrl.includes('.m3u8')) {
      this.hls = new Hls();
      this.hls.loadSource(videoUrl);
      this.hls.attachMedia(video);
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = videoUrl;
    } else {
      video.src = videoUrl; // MP4 fallback
    }

    video.play().then(() => this.isPlaying.set(true)).catch(() => {});
    this.isLoading.set(false);
  }

  private setupVideoEvents() {
    const video = this.videoRef.nativeElement;

    video.addEventListener('timeupdate', () => {
      this.currentTime.set(video.currentTime);
      this.duration.set(video.duration);
      const progressPercent = video.duration 
        ? (video.currentTime / video.duration) * 100 
        : 0;

      this.progress.set(progressPercent);

      if (Math.floor(video.currentTime) % 10 === 0) {
        this.appStore.updateProgress(
          'demo-episode-1',           // episodeId
          '1',                        // seriesId
          progressPercent
        );
      }
    });

    video.addEventListener('play', () => this.isPlaying.set(true));
    video.addEventListener('pause', () => this.isPlaying.set(false));
  }

  togglePlayPause() {
    const video = this.videoRef.nativeElement;
    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  }

  seek(event: Event) {
    const input = event.target as HTMLInputElement;
    const video = this.videoRef.nativeElement;
    video.currentTime = +input.value * video.duration / 100;
  }

  changeVolume(event: Event) {
    const input = event.target as HTMLInputElement;
    const video = this.videoRef.nativeElement;
    video.volume = +input.value;
    this.volume.set(+input.value);
  }

  toggleFullscreen() {
    const videoContainer = this.videoRef.nativeElement.parentElement;
    if (!document.fullscreenElement) {
      videoContainer?.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }

  toggleTheaterMode() {
    this.isTheaterMode.update(v => !v);
  }

  playNextEpisode() {
    // Lógica para siguiente episodio
    alert('Próximo episodio en desarrollo...');
  }

  showControls() {
    this.isControlsVisible.set(true);
    clearTimeout(this.hideControlsTimeout);
    this.hideControlsTimeout = setTimeout(() => {
      if (this.isPlaying()) this.isControlsVisible.set(false);
    }, 3500);
  }

  goBack() {
    this.router.navigate(['/browse']);
  }

  formatTime(seconds: number): string {
    if (!seconds || isNaN(seconds)) return '00:00';
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  }

  ngOnDestroy() {
    if (this.hls) {
      this.hls.destroy();
    }
    clearTimeout(this.hideControlsTimeout);
  }
}