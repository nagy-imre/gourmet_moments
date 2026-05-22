import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ChefsService {

  private url = 'https://chat-4b282-default-rtdb.europe-west1.firebasedatabase.app/chefs.json';

  constructor(private http: HttpClient) {}

  getChefs(): Observable<any> {
    return this.http.get(this.url);
  }
}
