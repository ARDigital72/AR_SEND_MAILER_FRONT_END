import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  constructor(private router: Router) { }
  @Output() toggleSidebarEvent = new EventEmitter<void>();

  onToggleSidebar() {
    this.toggleSidebarEvent.emit();
  }

  logout() {
    localStorage.clear()
    this.router.navigate(['/'])
    window.location.reload();
  }
}
