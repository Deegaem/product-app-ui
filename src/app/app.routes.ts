import { Routes } from '@angular/router';
import { ProductlistComponent } from './components/productlist-component/productlist-component';
import { ProductFormComponent } from './components/product-form-component/product-form-component';
import { authGuard } from './auth-guard';
import { LoginComponent } from './components/login-component/login-component';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: 'products', component: ProductlistComponent, canActivate: [authGuard] },
    { path: 'product-form', component: ProductFormComponent }
];
