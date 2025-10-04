import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-errors',
  templateUrl: './errors.component.html',
  styleUrls: ['./errors.component.scss']
})
export class ErrorsComponent implements OnInit {
  apiResponse: any;
  errorData:any
  constructor() {
    const stored = localStorage.getItem('response');
    this.apiResponse = stored ? JSON.parse(stored) : 'No data passed';
    console.log('API Response:', this.apiResponse);
  }

  ngOnInit(): void { }
}
