import { NgOptimizedImage } from "@angular/common";
import { Component, Input } from "@angular/core";
import { Serie } from "../../../models/content.model";

@Component({
  selector: 'app-serie-card',
  templateUrl: './serie-card.html',
  imports: [NgOptimizedImage]
})
export class SerieCard {
  @Input() serie!: Serie;
}