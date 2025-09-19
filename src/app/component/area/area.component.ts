import { Component, OnInit, ViewChild } from '@angular/core';
import { Table } from 'primeng/table';
import { AreaService } from 'src/app/services/area/area.service';

@Component({
  selector: 'app-area',
  templateUrl: './area.component.html',
  styleUrls: ['./area.component.scss']
})
export class AreaComponent implements OnInit {
  @ViewChild('dt') dt!: Table;
  AllAreaList: any
  selectedAreas: any[] = [];
  expandedRows: { [key: string]: boolean } = {};

  constructor(private areaServices: AreaService) { }

  ngOnInit(): void {
    this.getareadata()
  }

  getareadata() {
    this.areaServices.GetArea().subscribe({
      next: (result: any) => {
        this.AllAreaList = result.data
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

  toggleStatus(area: any) {
    let data = {
      id: area._id,
      status: !area.status
    }
    this.areaServices.UpdateStatusArea(data).subscribe({
      next: (result: any) => {
        this.getareadata()
      },
      error: (err: any) => {
        if (err.error && err.error.message) {
          alert(err.error.message);
        } else {
          alert("please try again!");
        }
      }
    });
  }

  deleteArea(area: any) {
    this.areaServices.DeleteArea({ id: area._id }).subscribe({
      next: (result: any) => {
        this.getareadata()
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

  MultiDelete() {
    console.log(this.selectedAreas)
    if (this.selectedAreas.length) {
      const ids = this.selectedAreas.map((item: any) => item._id);
      this.areaServices.MultiDeleteArea(ids).subscribe({
        next: (result: any) => {
          this.getareadata()
        },
        error: (err:any) => {
          if (err.error && err.error.message) {
            alert(err.error.message);
          } else {
            alert("please try again!");
          }
        }
      });
    }
  }

  onEditRow(area: any) {
    this.expandedRows[area._id] = true;
  }

  onCloseRow(area: any) {
    delete this.expandedRows[area._id];
  }

  updateArea(area: any) { 
    let data = {
      id:area._id,
      city_name:area.city_name,
      state_name:area.state_name,
      status:area.status,
    }

    this.areaServices.UpdateStatusArea(data).subscribe({
      next: (result: any) => {
        this.getareadata()
        this.onCloseRow(area)
      },
      error: (err) => {
        if (err.error && err.error.message) {
          alert(err.error.message);
        } else {
          alert("please try again!");
          this.onCloseRow(area)
        }
      }
    });
  }
}