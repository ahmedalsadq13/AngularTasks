import { Directive, ElementRef, HostListener, Renderer2, Input, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appCardShadow]',
  standalone: true
})
export class CardShadowDirective implements OnChanges {

  @Input('appCardShadow') shadowColor: string = 'rgba(0,0,0,.2)'; // Default shadow color
  private baseShadow: string;
  private hoverShadow: string;

  constructor(private elementRef: ElementRef, private renderer: Renderer2) {
    this.baseShadow = `0 2px 8px ${this.shadowColor}`;
    this.hoverShadow = `0 6px 20px ${this.shadowColor}`;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['shadowColor']) {
      this.baseShadow = `0 2px 8px ${this.shadowColor}`;
      this.hoverShadow = `0 6px 20px ${this.shadowColor}`;
      this.setShadow(this.baseShadow); // Apply new base shadow immediately
    }
  }

  @HostListener('mouseenter') onMouseEnter() {
    this.setShadow(this.hoverShadow);
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.setShadow(this.baseShadow);
  }

  private setShadow(shadow: string) {
    this.renderer.setStyle(this.elementRef.nativeElement, 'box-shadow', shadow);
    this.renderer.setStyle(this.elementRef.nativeElement, 'transition', 'box-shadow 0.3s ease-in-out');
  }
}
