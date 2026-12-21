import {
  Directive,
  ElementRef,
  Renderer2,
  HostListener
} from '@angular/core';

@Directive({
  selector: '[appMovieHighlight]',
  standalone: true
})
export class MovieHighlight {

  private originalBackground: string;

  constructor(
    private element: ElementRef,
    private renderer: Renderer2
  ) {

    this.originalBackground =
      this.element.nativeElement.style.backgroundColor;

  }

  // Mouse enters the movie card
  @HostListener('mouseenter')
  onMouseEnter(): void {

    this.renderer.setStyle(
      this.element.nativeElement,
      'backgroundColor',
      '#fff3cd'
    );

  }

  // Mouse leaves the movie card
  @HostListener('mouseleave')
  onMouseLeave(): void {

    this.renderer.setStyle(
      this.element.nativeElement,
      'backgroundColor',
      this.originalBackground
    );

  }

}