import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SearchService } from '../../services/Search/Search.service';

@Component({
  selector: 'app-header',
  templateUrl: `./Header.component.html`,
  styleUrl: './Header.component.css',
  imports: [FormsModule],
})
export class HeaderComponent {
  searchService = inject(SearchService);
  searchWord: string = '';

  onSearch() {
    this.searchService.searchWord.set(this.searchWord);
  }
}
