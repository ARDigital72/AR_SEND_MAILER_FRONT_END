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

  Updatemail(data:any){
    return this.http.put(this.apiURL + '/mail/updatemail',data)
  }

  UpdateStatusMail(data:any){
    return this.http.put(this.apiURL + 'mail/softdeletemail',data)
  }

  Deletemail(data:any){
    return this.http.delete(this.apiURL + 'mail/deleteemail',{body:data})
  }

  MultiDeleteMail(data:any){
    console.log(data)
    return this.http.delete(this.apiURL + 'mail/multideletemail',{body:{'delete_mail':data}})
  }
}
