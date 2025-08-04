import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { IProduct } from '../../Models/IProduct';
import { CommonModule, CurrencyPipe } from '@angular/common'; // <-- Import CommonModule
import { CardShadowDirective } from '../../directives/card-shadow'; // <-- Import our directive

@Component({
  selector: 'app-product',
  standalone: true, // <-- Make it standalone
  imports: [CommonModule, CardShadowDirective], // <-- Add directive and CommonModule
  templateUrl: `./Product.component.html`,
  styleUrl: './Product.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductComponent {
  @Input({ required: true }) product!: IProduct;
  @Output() buy = new EventEmitter<IProduct>();

  buyNow() {
    this.buy.emit(this.product);
  }

  // This will be passed to our directive's [appCardShadow] input
  get shadowColor(): string {
    if (this.product.Quantity === 1) {
      return 'rgba(255, 193, 7, .4)'; // Warning color for last one
    }
    if (this.product.Quantity === 2) {
      return 'rgba(13, 202, 240, .4)'; // Info color for 2 left
    }
    return 'rgba(0, 0, 0, .2)'; // Default color
  }
}
