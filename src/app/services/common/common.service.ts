import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CommonService {
  private http = inject(HttpClient);

  apiURL = environment.apiUrl

  getsidebardata() {
    return this.http.get(this.apiURL + 'extra/slidebar')
  }
}
