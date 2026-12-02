import { Routes } from '@angular/router';
import { ProductlistComponent } from './components/productlist-component/productlist-component';
import { ProductFormComponent } from './components/product-form-component/product-form-component';
import { authGuard } from './auth-guard';

export const routes: Routes = [
    { path: '', redirectTo: 'products', pathMatch: 'full' },
    { path: 'products', component: ProductlistComponent, canActivate: [authGuard] },
    { path: 'product-form', component: ProductFormComponent, canActivate: [authGuard] },
    { path: '**', redirectTo: 'products' },
];

