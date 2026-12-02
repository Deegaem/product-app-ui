import { Routes } from '@angular/router';
import { HomeComponent } from './components/home-component/home-component';
import { ProductlistComponent } from './components/productlist-component/productlist-component';
import { ProductFormComponent } from './components/product-form-component/product-form-component';
import { authGuard } from './auth-guard';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'products', component: ProductlistComponent, canActivate: [authGuard] },
    { path: 'product-form', component: ProductFormComponent, canActivate: [authGuard] },
    { path: 'product-form/:id', component: ProductFormComponent, canActivate: [authGuard] },
    { path: '**', redirectTo: '' },
];


