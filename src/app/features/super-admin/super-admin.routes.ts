import { Routes } from '@angular/router';
import { SuperAdminDashboardComponent } from './super-admin-dashboard-component/super-admin-dashboard-component';
import { ManageHostelsComponent } from './manage-hostels-component/manage-hostels-component';

export const SUPER_ADMIN_ROUTES: Routes = [
  { path: 'dashboard', component: SuperAdminDashboardComponent },
  { path: 'hostels', component: ManageHostelsComponent }
];