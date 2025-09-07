import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TagsService {
  private http = inject(HttpClient);

  apiURL = environment.apiUrl

  AddTags(data:any){
    return this.http.post(this.apiURL + 'tags/addtags',data)
  }

  gettags(){
    return this.http.get(this.apiURL + 'tags/gettags')
  }

  DeleteTag(data:any){
    return this.http.delete(this.apiURL + 'tags/deletetags',{body:data})
  }  

  UpdateTag(data:any){
    console.log(data)
    return this.http.put(this.apiURL + 'tags/updatetags',data)
  }
}
