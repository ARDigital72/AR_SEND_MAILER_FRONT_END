import { Component, OnInit } from '@angular/core';
import { CommonService } from 'src/app/services/common/common.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  sidebar: any
  constructor(private commonServices: CommonService) { }

  ngOnInit(): void {
    this.commonServices.getsidebardata().subscribe({
      next: (result: any) => {
        this.sidebar = result.data
      },
      error: (err) => {
        if (err.error && err.error.message) {
          alert(err.error.message);
        } else {
          alert("Something Wrong!");
        }
        localStorage.removeItem('AESendToken')
        window.location.reload();
      }
    });
  }
}
