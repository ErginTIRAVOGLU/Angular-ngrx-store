import { Routes } from '@angular/router';
import { provideState } from '@ngrx/store';
import { productFeature } from './pages/products/store/product-feature';
import * as productEffect from './pages/products/store/product-effect';
import { provideEffects } from '@ngrx/effects';
import { profileFeature } from './pages/profile/store/profile-feature';
import * as profileEffect  from './pages/profile/store/profile-effect';
import { cartFeature } from './pages/cart/store/cart-feature';
import * as cartEffects from './pages/cart/store/cart-effect';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
    {
        path: 'login',
        loadComponent: () => import('./pages/login/login').then(m => m.LoginPage)
    },
    {
        path: 'register',
        loadComponent: () => import('./pages/register/register').then(m => m.RegisterPage)
    },
    {
        path: '',
        loadComponent: () => import('./pages/main-layout').then(m => m.MainLayout),
        canActivate: [authGuard],
        providers:[provideState(cartFeature), provideEffects(cartEffects)],
        children: [
            {
                path: '',
                pathMatch: 'full',
                redirectTo: 'products'
            },
            {
                path: 'profile',
                loadComponent: () => import('./pages/profile/profile').then(m => m.ProfilePage),
                providers: [provideState(profileFeature), provideEffects(profileEffect)],
            },
            {
                path: 'products',
                loadComponent: () => import('./pages/products/products').then(m => m.ProductsPage),
                providers: [provideState(productFeature), provideEffects(productEffect)]
            },
            {
                path: 'cart',
                loadComponent: () => import('./pages/cart/cart').then(m => m.CartPage)
            },
        ]
    },
];
