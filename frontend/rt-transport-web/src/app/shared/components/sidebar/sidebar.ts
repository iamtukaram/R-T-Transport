import { Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavigationItem {
  label: string;
  icon: string;
  route?: string;
  expandable?: boolean;
}

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class SidebarComponent {
  @Input() collapsed = false;

  protected readonly items: readonly NavigationItem[] = [
    { label: 'Dashboard', icon: '▦', route: '/dashboard' },
    { label: 'Vehicle', icon: '▰', expandable: true },
    { label: "Vehicle Vendor's", icon: '♙', expandable: true },
    { label: 'Drivers', icon: '♟', expandable: true },
    { label: 'Driver Chat', icon: '◉' },
    { label: 'Trips', icon: '◈', expandable: true },
    { label: 'Customer', icon: '♙', expandable: true },
    { label: 'Coupon Management', icon: '◉' },
    { label: 'Maintenance', icon: '⚒', expandable: true },
    { label: 'Parts Stock', icon: '▤', expandable: true },
    { label: 'Fuel', icon: '⛽', expandable: true },
    { label: 'Reminder', icon: '⚑' },
    { label: 'Accounts', icon: '▥', expandable: true },
    { label: 'Tracking', icon: '⌖', expandable: true },
    { label: 'Geofence', icon: '♧', expandable: true },
    { label: 'Attendance & Payroll', icon: '⇄', expandable: true },
    { label: 'Route Planner', icon: '♧' },
    { label: 'Alerts', icon: '♢' },
    { label: 'WhatsApp', icon: '◉' },
    { label: 'Reports', icon: '◷', expandable: true },
    { label: 'Employee', icon: '♙', expandable: true },
  ];
}
