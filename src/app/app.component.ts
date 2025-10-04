import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  sidebarOpen = true;
  islogin = false;
  constructor(private router: Router) {
    if (localStorage.getItem('AESendToken')) {
      this.islogin = true
    }

    this.router.events.subscribe((event: any) => {
      if (event instanceof NavigationEnd) {
        if (event.url.includes('/error')) {
          this.islogin = false
        }
      }
    })
  }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }
}
