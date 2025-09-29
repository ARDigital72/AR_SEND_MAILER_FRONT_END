import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AreaService } from 'src/app/services/area/area.service';
import { MailService } from 'src/app/services/mail/mail.service';
import { TagsService } from 'src/app/services/tags/tags.service';

@Component({
  selector: 'app-add-mail',
  templateUrl: './add-mail.component.html',
  styleUrls: ['./add-mail.component.scss']
})
export class AddMailComponent {
  mailForm!: FormGroup;
  areaList: any[] = []; // load from API
  tagList: any[] = [];  // load from API

  constructor(private mailServices: MailService, private areaServices: AreaService, private tagsServices: TagsService,private fb: FormBuilder,private route:Router) { }

  ngOnInit(): void {
    this.mailForm = this.fb.group({
      mails: this.fb.array([this.createMail()])
    });
    this.getArea()
    this.getTag()
  }

  getArea() {
    this.areaServices.GetArea().subscribe({
      next: (result: any) => {
        this.areaList = result.data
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

  getTag() {
    this.tagsServices.gettags().subscribe({
      next: (result: any) => {
        this.tagList = result.data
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

  get mails(): FormArray {
    return this.mailForm.get('mails') as FormArray;
  }

  createMail(): FormGroup {
    return this.fb.group({
      mail_ID: ['', Validators.required],
      area: [''],
      tag: ['']
    });
  }

  addMail() {
    this.mails.insert(0, this.createMail());
  }

  removeMail(index: number) {
    this.mails.removeAt(index);
  }

  onSubmit() {
    if (this.mailForm.valid) {
      this.mailServices.MultiAddMail(this.mailForm.value).subscribe({
        next: (result: any) => {
          this.route.navigateByUrl('/mail')
        },
        error: (err) => {
          if (err.error && err.error.message) {
            alert(err.error.message);
          } else {
            alert("please try again!");
          }
        }
      });

    } else {
      this.mailForm.markAllAsTouched();
    }
  }
}