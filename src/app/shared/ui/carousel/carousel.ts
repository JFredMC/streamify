import { Component, Input, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { Serie } from '../../../models/content.model';
import { RouterLink } from '@angular/router';
import { SerieCard } from '../serie-card/serie-card';

@Component({
  selector: 'app-carousel',
  templateUrl: './carousel.html',
  imports: [NgOptimizedImage, RouterLink, SerieCard],
})
export class Carousel {
  @Input() title = '';
  @Input() items: Serie[] = [];
  @Input() isNew = false;
  @Input() isTrending = false;
  @Input() isLarge = false;

  scrollLeft() {
    const container = document.querySelector('.flex.overflow-x-auto') as HTMLElement;
    if (container) container.scrollBy({ left: -300, behavior: 'smooth' });
  }

  scrollRight() {
    const container = document.querySelector('.flex.overflow-x-auto') as HTMLElement;
    if (container) container.scrollBy({ left: 300, behavior: 'smooth' });
  }
}