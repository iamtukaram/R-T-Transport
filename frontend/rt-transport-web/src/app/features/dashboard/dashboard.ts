import { Component } from '@angular/core';

interface SummaryCard {
  label: string;
  value: string;
  icon: string;
  color: string;
  note: string;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
})
export class DashboardComponent {
  protected readonly summaryCards: readonly SummaryCard[] = [
    { label: 'Total Vehicles', value: '6', icon: '▰', color: 'teal', note: 'Across your fleet' },
    { label: 'Total Drivers', value: '5', icon: '♟', color: 'green', note: 'Active drivers' },
    { label: 'Total Customers', value: '10', icon: '♟', color: 'amber', note: 'Registered customers' },
    { label: 'Today Trips', value: '0', icon: '◷', color: 'red', note: 'Scheduled for today' },
  ];

  protected readonly fuelDays = [
    { label: 'Sat', height: 0 },
    { label: 'Sun', height: 0 },
    { label: 'Mon', height: 0 },
    { label: 'Tue', height: 0 },
    { label: 'Wed', height: 146 },
    { label: 'Thu', height: 0 },
    { label: 'Fri', height: 0 },
  ];
}
