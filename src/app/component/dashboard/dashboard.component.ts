import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  sales = 145000; // In dollars (e.g., 145k)
  revenue = 3264; // In dollars
  customers = 1244; // Number of customers

  salesGrowth = 12; // Growth percentage for sales
  revenueGrowth = 8; // Growth percentage for revenue
  customersGrowth = -12; // Growth percentage for customers
}
