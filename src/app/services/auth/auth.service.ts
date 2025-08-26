import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private tokenKey = 'authToken';

  apiURL = environment.apiUrl

  login(data: any) {
    return this.http.post(this.apiURL + 'login', data)
  }
  registration(data: any) {
    console.log(data)
    return this.http.post(this.apiURL + 'registration', data)
  }
}
