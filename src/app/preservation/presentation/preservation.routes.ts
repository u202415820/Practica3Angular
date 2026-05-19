import { Routes } from '@angular/router';

const newPreservationItem = () => import('./views/new-preservation-item/new-preservation-item').then(m => m.NewPreservationItem);
const baseTitle = 'The Wine Square';

export const preservationRoutes: Routes = [
  { path: 'items/new', loadComponent: newPreservationItem, title: `${baseTitle} - New Preservation Item` },
];
