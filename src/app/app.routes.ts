import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { MainLayoutComponent } from './core/layout/main-layout-component/main-layout-component';

export const routes: Routes = [

  // Auth (NO layout)
  {
    path: 'auth',
    loadChildren: () =>
      import('./features/auth/auth.routes').then(m => m.AUTH_ROUTES)
  },

  // Protected routes (WITH layout)
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [

      {
        path: 'super-admin',
        loadChildren: () =>
          import('./features/super-admin/super-admin.routes')
            .then(m => m.SUPER_ADMIN_ROUTES)
      },

      {
        path: 'admin',
        loadChildren: () =>
          import('./features/admin/admin.routes')
            .then(m => m.ADMIN_ROUTES)
      },

      {
        path: '',
        redirectTo: 'auth/login',
        pathMatch: 'full'
      }
    ]
  }
];
