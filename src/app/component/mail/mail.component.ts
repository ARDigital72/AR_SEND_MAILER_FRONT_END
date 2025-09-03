import { Component, OnInit, ViewChild } from '@angular/core';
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
  selectedMails: any
  editingRow: any = null;
  editableMail: any = {};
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
      this.MailData = this.MailData.filter((item: any) => !this.selectedMails.includes(item));
      this.selectedMails = [];
    }
  }

  deleteMail(mail: Mail) {
    this.MailData = this.MailData.filter((item: any) => item._id !== mail._id);
  }

  toggleStatus(mail: Mail) {
    mail.status = !mail.status;
  }

  editRow(mail: any) {
    this.editingRow = mail;
    this.editableMail = { ...mail };
  }

  saveRow(mail: any) {
    Object.assign(mail, this.editableMail);
    this.editingRow = null;
    this.editableMail = {};
  }

  cancelEdit() {
    this.editingRow = null;
    this.editableMail = {};
  }
}
