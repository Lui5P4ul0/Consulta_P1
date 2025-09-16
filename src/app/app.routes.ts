import { CatalogoComponent } from './catalogo/catalogo.component';
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'catalogo', component: CatalogoComponent },
  { path: '', redirectTo: '/catalogo', pathMatch: 'full' }
];
