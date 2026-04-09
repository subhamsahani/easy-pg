import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AddHostelDialogComponent } from '../add-hostel-dialog-component/add-hostel-dialog-component';

export interface Hostel {
  id: string;
  name: string;
  city: string;
  type: 'Male' | 'Female' | 'Mixed';
  capacity: number;
  occupied: number;
  assignedAdmin: string;
  status: 'Active' | 'Pending' | 'Inactive';
  address: string;
}

@Component({
  selector: 'app-manage-hostels-component',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatChipsModule,
    MatTooltipModule,
    ReactiveFormsModule,
  ],
  templateUrl: './manage-hostels-component.html',
  styleUrl: './manage-hostels-component.scss',
})
export class ManageHostelsComponent {

  displayedColumns: string[] = [
    'name',
    'city',
    'type',
    'capacity',
    'assignedAdmin',
    'status',
    'actions'
  ];

  hostels: Hostel[] = [
    { id: 'HST-001', name: 'Sunrise PG',  city: 'Hyderabad', type: 'Male',   capacity: 50, occupied: 42, assignedAdmin: 'Ravi Kumar', status: 'Active',   address: '12 MG Road, Hyderabad' },
    { id: 'HST-002', name: 'Green View',  city: 'Bangalore', type: 'Female', capacity: 40, occupied: 38, assignedAdmin: 'Priya Nair', status: 'Active',   address: '7 Indiranagar, Bangalore' },
    { id: 'HST-003', name: 'Blue Nile',   city: 'Chennai',   type: 'Mixed',  capacity: 30, occupied: 15, assignedAdmin: '',           status: 'Pending',  address: '3 Anna Salai, Chennai' },
    { id: 'HST-004', name: 'City Nest',   city: 'Pune',      type: 'Male',   capacity: 60, occupied: 51, assignedAdmin: 'Ankit Shah', status: 'Active',   address: '9 Koregaon Park, Pune' },
    { id: 'HST-005', name: 'Urban Stay',  city: 'Mumbai',    type: 'Female', capacity: 25, occupied: 0,  assignedAdmin: '',           status: 'Inactive', address: '21 Andheri West, Mumbai' },
  ];

  dataSource = new MatTableDataSource<Hostel>(this.hostels);

  private counter = 6;

  constructor(private dialog: MatDialog) {}

  openAddDialog(): void {
    const ref = this.dialog.open(AddHostelDialogComponent, {
      width: '540px',
      panelClass: 'hostel-dialog',
    });

    ref.afterClosed().subscribe((result) => {
      if (result) {
        setTimeout(() => {
          const id = `HST-${String(this.counter).padStart(3, '0')}`;

          const newHostel: Hostel = {
            ...result,
            id,
            occupied: 0
          };

          this.hostels = [...this.hostels, newHostel];

          // 🔥 IMPORTANT: update datasource
          this.dataSource.data = this.hostels;

          this.counter++;
        });
      }
    });
  }

  deleteHostel(hostel: Hostel): void {
    this.hostels = this.hostels.filter(h => h.id !== hostel.id);
    this.dataSource.data = this.hostels; // 🔥 update table
  }

  statusClass(status: string): string {
    return {
      Active: 'status-active',
      Inactive: 'status-inactive',
      Pending: 'status-pending'
    }[status] ?? '';
  }

  typeClass(type: string): string {
    return {
      Male: 'type-male',
      Female: 'type-female',
      Mixed: 'type-mixed'
    }[type] ?? '';
  }
}