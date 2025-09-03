import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MailService {
  private http = inject(HttpClient);

  apiURL = environment.apiUrl

  getmaildata() {
    return this.http.get(this.apiURL + 'mail/getemail')
  }
}
