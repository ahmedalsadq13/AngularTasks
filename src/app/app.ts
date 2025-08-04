import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/Header/Header.component';
import { SideMenuComponent } from './components/SideMenu/SideMenu.component';
import { FooterComponent } from './components/Footer/Footer.component';
import { ProductsComponent } from './components/Products/Products.component';
// import { ProductComponent } from './components/Product/Product.component';


@Component({
  selector: 'app-root',
  imports: [HeaderComponent, SideMenuComponent, FooterComponent, ProductsComponent, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
