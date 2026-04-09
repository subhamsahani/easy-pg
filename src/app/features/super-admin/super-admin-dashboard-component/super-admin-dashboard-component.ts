import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';
import { SharedDashboardComponent } from '../../shared/shared-dashboard-component/shared-dashboard-component';

@Component({
  selector: 'app-super-admin-dashboard-component',
  imports: [
    CommonModule, 
    SharedDashboardComponent
  ],
  templateUrl: './super-admin-dashboard-component.html',
  styleUrl: './super-admin-dashboard-component.scss',
})
export class SuperAdminDashboardComponent {

  
}