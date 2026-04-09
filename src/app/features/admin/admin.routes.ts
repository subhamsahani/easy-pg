import { Routes } from "@angular/router";
import { AdminDashboardComponent } from "./admin-dashboard-component/admin-dashboard-component";
import { TenantsComponent } from "./tenants-component/tenants-component";

export const ADMIN_ROUTES: Routes = [
  { path: 'dashboard', component: AdminDashboardComponent },
  { path: 'tenants', component: TenantsComponent }
];