import { Component, OnInit, ViewChild } from '@angular/core';
import { Table } from 'primeng/table';
import { StatusService } from 'src/app/services/status/status.service';

@Component({
  selector: 'app-status',
  templateUrl: './status.component.html',
  styleUrls: ['./status.component.scss']
})
export class StatusComponent implements OnInit {
  @ViewChild('dt') dt!: Table;
  StatusData: any

  // Plan options for filter dropdown
  plans = [
    { label: 'Free', value: 'Free' },
    { label: 'Basic', value: 'Basic' },
    { label: 'Premium', value: 'Premium' }
  ];
  constructor(private statusServices: StatusService) { }

  ngOnInit(): void {
    this.getStatusdata()
  }

  getStatusdata() {
    this.statusServices.getStatus().subscribe({
      next: (result: any) => {
        this.StatusData = result.data
      },
      error: (err) => {
        if (err.error && err.error.message) {
          alert(err.error.message);
        } else {
          alert("please try again!");
        }
      }
    });
  }

  onStatusChange(id: any, status_code: any) {
    this.statusServices.changeStatusport({ id: id, status_code }).subscribe({
      next: (result: any) => {
        this.getStatusdata()
      },
      error: (err) => {
        if (err.error && err.error.message) {
          alert(err.error.message);
        } else {
          alert("please try again!");
        }
      }
    });
  }

  onGlobalFilter(event: Event) {
    const input = event.target as HTMLInputElement;
    this.dt.filterGlobal(input.value, 'contains');
  }

  onScreenAssign(id: any, menubar_number: any) {
    this.statusServices.assignScreen({ id, menubar_number }).subscribe({
      next: (result: any) => {
        this.getStatusdata()
      },
      error: (err) => {
        if (err.error && err.error.message) {
          alert(err.error.message);
        } else {
          alert("please try again!");
        }
      }
    });
  }
}
