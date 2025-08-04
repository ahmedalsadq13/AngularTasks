import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';
import { IProduct } from '../../Models/IProduct';
import { ProductComponent } from '../Product/Product.component';
import { SearchService } from '../../services/Search/Search.service';

@Component({
  selector: 'app-products',
  imports: [ProductComponent],
  templateUrl: `./Products.component.html`,
  styleUrl: './Products.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductsComponent {
  searchService = inject(SearchService);
  products: IProduct[] = [];
  filteredProducts = computed(() =>
    this.products.filter((product) =>
      product.Name.toLowerCase().includes(
        this.searchService.searchWord().toLowerCase()
      )
    )
  );

  constructor() {
    this.products = [
      {
        ID: 1,
        Name: 'Cool Gadget',
        Quantity: 0,
        Price: 150,
        Img: 'https://images-eu.ssl-images-amazon.com/images/G/42/Egypt-hq/2022/img/Consumer_Electronics/XCM_Manual_1486625_5080385_379x304_1X._SY304_CB607964828_.jpg',
        CategoryID: 1,
      },
      {
        ID: 2,
        Name: 'Awesome Widget',
        Quantity: 1,
        Price: 100,
        Img: 'https://images-eu.ssl-images-amazon.com/images/G/42/Egypt-hq/2022/img/Consumer_Electronics/XCM_Manual_1486625_5080385_379x304_1X._SY304_CB607964828_.jpg',
        CategoryID: 1,
      },
      {
        ID: 3,
        Name: 'Another Thing',
        Quantity: 2,
        Price: 200,
        Img: 'https://images-eu.ssl-images-amazon.com/images/G/42/Egypt-hq/2022/img/Consumer_Electronics/XCM_Manual_1486625_5080385_379x304_1X._SY304_CB607964828_.jpg',
        CategoryID: 1,
      },
      {
        ID: 4,
        Name: 'Sold Out Item',
        Quantity: 100,
        Price: 50,
        Img: 'https://images-eu.ssl-images-amazon.com/images/G/42/Egypt-hq/2022/img/Consumer_Electronics/XCM_Manual_1486625_5080385_379x304_1X._SY304_CB607964828_.jpg',
        CategoryID: 1,
      },
    ];
  }

  onBuyNow(product: IProduct) {
    const productToUpdate = this.products.find((p) => p.ID === product.ID);
    if (productToUpdate) {
      productToUpdate.Quantity--;
    }
  }
}
