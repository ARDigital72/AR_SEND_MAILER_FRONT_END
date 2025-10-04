import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonService } from 'src/app/services/common/common.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  sidebar: any
  all_screen = [{ screen: 'DashBord', icon: 'bi-grid', route: '/dashboard', menubar_number: 1 },
  {
    screen: 'Mail', icon: 'bi-grid', childscreen: [
      { screen: 'Add Mail', icon: 'bi-grid', route: '/addmail', menubar_number: 2 },
      { screen: 'View Mail', icon: 'bi-grid', route: '/mail', menubar_number: 3 }
    ]
  }, { screen: 'Tag', icon: 'bi-grid', route: '/tags', menubar_number: 4 },
  {
    screen: 'area', icon: 'bi-grid', childscreen: [
      { screen: 'Add Area', icon: 'bi-grid', route: '/addarea', menubar_number: 5 },
      { screen: 'View Area', icon: 'bi-grid', route: '/area', menubar_number: 6 }
    ]
  }, {
    screen: 'theme', icon: 'bi-grid', childscreen: [
      { screen: 'Create Theme', icon: 'bi-grid', route: '/createtemp', menubar_number: 7 },
      { screen: 'View Theme', icon: 'bi-grid', route: '/viewtemp', menubar_number: 8 }
    ]
  }, { screen: 'Status', icon: 'bi-grid', route: '/status', menubar_number: 9 },
  { screen: 'Send Mail', icon: 'bi-grid', route: '/sendmail', menubar_number: 10 }]

  constructor(private commonServices: CommonService,private router: Router) { }

  ngOnInit(): void {
    this.commonServices.getsidebardata().subscribe({
      next: (result: any) => {
        this.sidebar = this.filterMenu(result.data)
      },
      error: (err) => {
        if (err.error && err.error.message) {
          this.router.navigateByUrl('/error', { state: { message: err.error.message } });
        } else {
          alert("Something Wrong!");
        }
        localStorage.removeItem('AESendToken')
      }
    });
  }


  filterMenu(allowed_screen: Array<number>) {
    return this.all_screen
      .map((item: any) => {
        if (item.childscreen) {
          const children = item.childscreen.filter((c: any) => allowed_screen.includes(c.menubar_number)
          );
          if (children.length > 0) {
            return { ...item, childscreen: children };
          }
          return null;
        }

        if (allowed_screen.includes(item.menubar_number)) {
          return item;
        }
        return null;
      })
      .filter(Boolean);
  }
}
