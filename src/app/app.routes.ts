import { Routes } from '@angular/router';
import { ProductsComponent } from './components/Products/Products.component';
import { NotFoundComponent } from './pages/not-found/not-found';
import { ContactUsComponent } from './pages/contact-us/contact-us';

export const routes: Routes = [
  // Default route: Redirects the base URL to the products page
  {
    path: '',
    redirectTo: 'products',
    pathMatch: 'full'
  },

  // Products page route
  {
    path: 'products',
    component: ProductsComponent,
    title: 'Products | Redbubble Clone' // Optional: Set the page title
  },

  // Contact Us page route
  {
    path: 'contact',
    component: ContactUsComponent,
    title: 'Contact Us | Redbubble Clone'
  },

  // Wildcard route: Catches any URL that doesn't match the routes above
  {
    path: '**',
    component: NotFoundComponent,
    title: '404 - Not Found'
  }
];
