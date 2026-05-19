import { Routes } from '@angular/router';
import {Layout} from './shared/presentation/components/layout/layout';

const preservationHome = () => import('./preservation/presentation/views/home/home').then(m => m.PreservationHome);
const pageNotFound = () => import('./shared/presentation/views/page-not-found/page-not-found').then(m => m.PageNotFound);
const preservationRoutes = () => import('./preservation/presentation/preservation.routes').then(m => m.preservationRoutes);
const baseTitle = 'The Wine Square';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: 'home',         loadComponent: preservationHome,   title: `${baseTitle} - Home` },
      { path: 'preservation', loadChildren: preservationRoutes },
      { path: '',             redirectTo: '/home',               pathMatch: 'full' },
      { path: '**',           loadComponent: pageNotFound,       title: `${baseTitle} - Page Not Found` },
    ]
  }
];
