import { Component, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Table } from 'primeng/table';
import { MailService } from 'src/app/services/mail/mail.service';

interface Mail {
  _id: string;
  mail_ID: string;
  user_ID: string;
  status: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

@Component({
  selector: 'app-mail',
  templateUrl: './mail.component.html',
  styleUrls: ['./mail.component.scss']
})
export class MailComponent implements OnInit {
  @ViewChild('dt') dt!: Table;
  MailData: any
  statuses = [
    { label: 'Active', value: true },
    { label: 'Inactive', value: false }
  ];
  selectedMails: any;
  editForm = new FormGroup({
    mail_ID: new FormControl(''),
    tag_name: new FormControl(''),
    city_name: new FormControl(''),
    state_name: new FormControl('')
  });
  constructor(private mailServices: MailService) { }

  ngOnInit(): void {
    this.getmaildata()
  }

  getmaildata() {
    this.mailServices.getmaildata().subscribe((result: any) => {
      this.MailData = result.data
    })
  }

  onGlobalFilter(event: Event) {
    const input = event.target as HTMLInputElement;
    this.dt.filterGlobal(input.value, 'contains');
  }

  deleteSelected() {
    if (this.selectedMails.length) {
      const ids = this.selectedMails.map((item: any) => item._id);
      this.mailServices.MultiDeleteMail(ids).subscribe({
        next: (result: any) => {
          this.getmaildata()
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

  deleteMail(mail: Mail) {
    console.log(mail._id)
    let data = { 'id': mail._id }
    this.mailServices.Deletemail(data).subscribe({
      next: (result: any) => {
        this.getmaildata()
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

  toggleStatus(mail: Mail) {
    const data = {
      id: mail._id,
      status: !mail.status
    }
    this.mailServices.UpdateStatusMail(data).subscribe({
      next: (result: any) => {
        this.getmaildata()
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

  saveRow(mail: any) {
    console.log(mail)
  }

  toggleRow(mail: any) {
    console.log(mail)
  }

  expandCustomer(cust:any) {
    console.log('ok')
    this.dt.toggleRow(cust);
  }

  cancelEdit() {
    console.log('okoko')
  }
}
