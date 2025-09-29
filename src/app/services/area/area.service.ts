import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AreaService {
  private http = inject(HttpClient);

  apiURL = environment.apiUrl

  GetArea() {
    return this.http.get(this.apiURL + 'area/getarea')
  }

  MultiAddArea(data: any) {
    return this.http.post(this.apiURL + 'area/multiaddarea', data)
  }

  DeleteArea(data: any) {
    return this.http.delete(this.apiURL + 'area/deletearea', { body: data })
  }

  MultiDeleteArea(data: any) {
    return this.http.delete(this.apiURL + 'area/multideletearea', { body: { 'delete_area': data } })
  }

  UpdateStatusArea(data: any) {
    return this.http.put(this.apiURL + 'area/Updatearea', data)
  }
}
