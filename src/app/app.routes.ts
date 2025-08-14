import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: 'products', loadComponent: () => import('./dashboard/product.component/product.component').then(c => c.ProductComponent), data: { mode: 'all' } },
    { path: 'favorites', loadComponent: () => import('./dashboard/product.component/product.component').then(c => c.ProductComponent), data: { mode: 'favorites' } },
    { path: '', pathMatch: 'full', redirectTo: 'products' }
];
