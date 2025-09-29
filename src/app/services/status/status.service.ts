import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class StatusService {
  private http = inject(HttpClient);
  apiURL = environment.apiUrl

  getStatus() {
    return this.http.get(this.apiURL + 'extra/getStatus')
  }

  changeStatusport(data: any) {
    return this.http.put(this.apiURL + 'extra/changestatus', data)
  }
 
  assignScreen(data: any) {
    console.log(data)
    return this.http.patch(this.apiURL + 'extra/assignmenu', data)
  }
}
