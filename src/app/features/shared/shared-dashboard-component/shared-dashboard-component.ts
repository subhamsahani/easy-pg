import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-shared-dashboard-component',
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './shared-dashboard-component.html',
  styleUrl: './shared-dashboard-component.scss',
})
export class SharedDashboardComponent {

   today = new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  metrics = [
    { label: 'Total hostels',  value: '48',     delta: '↑ 4 this month',       type: 'up',   bg: '#eeecfd', stroke: '#534ab7', icon: 'home'     },
    { label: 'Total tenants',  value: '1,284',  delta: '↑ 92 this month',       type: 'up',   bg: '#eaf3de', stroke: '#3b6d11', icon: 'users'    },
    { label: 'Revenue (INR)',  value: '₹8.4L',  delta: '↑ 12% vs last month',   type: 'up',   bg: '#faeeda', stroke: '#854f0b', icon: 'card'     },
    { label: 'Pending issues', value: '17',     delta: '↑ 3 since yesterday',   type: 'down', bg: '#fcebeb', stroke: '#a32d2d', icon: 'alert'    },
  ];

  recentHostels = [
    { name: 'Sunrise PG',  city: 'Hyderabad', tenants: 42, status: 'Active'   },
    { name: 'Green View',  city: 'Bangalore', tenants: 38, status: 'Active'   },
    { name: 'Blue Nile',   city: 'Chennai',   tenants: 29, status: 'Pending'  },
    { name: 'City Nest',   city: 'Pune',      tenants: 51, status: 'Active'   },
    { name: 'Urban Stay',  city: 'Mumbai',    tenants: 0,  status: 'Inactive' },
  ];

  topCities = [
    { city: 'Hyderabad', count: 342, pct: 85 },
    { city: 'Bangalore', count: 284, pct: 70 },
    { city: 'Chennai',   count: 221, pct: 55 },
    { city: 'Pune',      count: 163, pct: 40 },
    { city: 'Mumbai',    count: 102, pct: 25 },
  ];

  recentActivity = [
    { text: 'New hostel added — Sunrise PG, Hyderabad', time: '2 hours ago',  color: '#5c4fe5' },
    { text: 'Tenant Ravi Kumar verified successfully',  time: '4 hours ago',  color: '#3b6d11' },
    { text: 'Payment pending — Green View, Bangalore',  time: 'Yesterday',    color: '#854f0b' },
    { text: 'Complaint raised — Urban Stay, Mumbai',    time: 'Yesterday',    color: '#a32d2d' },
  ];

  revenueChartData: ChartConfiguration<'bar'>['data'] = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Revenue',
      data: [520000, 610000, 580000, 720000, 690000, 840000],
      backgroundColor: '#eeecfd',
      borderColor: '#5c4fe5',
      borderWidth: 1.5,
      borderRadius: 6,
    }]
  };

  revenueChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#9ca3af' } },
      y: {
        grid: { color: '#f0f0f0' },
        ticks: {
          color: '#9ca3af',
          callback: (v: any) => '₹' + (v / 100000).toFixed(1) + 'L'
        }
      }
    }
  };

  occupancyChartData: ChartConfiguration<'doughnut'>['data'] = {
    labels: ['Male', 'Female', 'Mixed'],
    datasets: [{
      data: [45, 35, 20],
      backgroundColor: ['#5c4fe5', '#1d9e75', '#ef9f27'],
      borderWidth: 0,
    }]
  };

  occupancyChartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    cutout: '65%',
  };

  statusClass(status: string): string {
    return { Active: 's-active', Inactive: 's-inactive', Pending: 's-pending' }[status] ?? '';
  }
}
