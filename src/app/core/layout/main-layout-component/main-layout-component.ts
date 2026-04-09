import { Component } from '@angular/core';
import { HeaderComponent } from '../header-component/header-component';
import { SideBarComponent } from '../side-bar-component/side-bar-component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-main-layout-component',
  imports: [
    // HeaderComponent,
    SideBarComponent,
    RouterOutlet
  ],
  templateUrl: './main-layout-component.html',
  styleUrl: './main-layout-component.scss',
})
export class MainLayoutComponent {}
