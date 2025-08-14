import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: 'products', loadComponent: () => import('./dashboard/product.component/product.component').then(c => c.ProductComponent) },
    { path: '', pathMatch: 'full', redirectTo: 'products' }
];
