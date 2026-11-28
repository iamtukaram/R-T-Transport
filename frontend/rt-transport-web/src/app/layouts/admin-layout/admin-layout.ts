import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../../shared/components/header/header';
import { SidebarComponent } from '../../shared/components/sidebar/sidebar';

@Component({
  selector: 'app-admin-layout',
  imports: [HeaderComponent, RouterOutlet, SidebarComponent],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.scss',
})
export class AdminLayoutComponent {
  protected sidebarCollapsed = false;
  protected mobileSidebarOpen = false;

  protected toggleSidebar(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
    this.mobileSidebarOpen = !this.mobileSidebarOpen;
  }
}
