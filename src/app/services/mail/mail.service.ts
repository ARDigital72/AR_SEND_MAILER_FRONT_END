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

  MultiAddMail(data:any){
    return this.http.post(this.apiURL + 'mail/multiaddmail',data)
  }

  Updatemail(data:any){
    return this.http.put(this.apiURL + 'mail/updatemail',data)
  }

  UpdateStatusMail(data:any){
    return this.http.put(this.apiURL + 'mail/softdeletemail',data)
  }

  Deletemail(data:any){
    return this.http.delete(this.apiURL + 'mail/deleteemail',{body:data})
  }

  MultiDeleteMail(data:any){
    return this.http.delete(this.apiURL + 'mail/multideletemail',{body:{'delete_mail':data}})
  }
}
