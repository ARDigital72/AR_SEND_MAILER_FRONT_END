import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  sidebarOpen = true;
  islogin = false;
  constructor() {
    if (localStorage.getItem('AESendToken')) {
      this.islogin = true
    }
  }
  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }
}
