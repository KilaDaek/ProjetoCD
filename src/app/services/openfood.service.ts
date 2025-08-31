import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OpenFoodService {
  private apiUrl = 'https://world.openfoodfacts.org/api/v0';

  constructor(private http: HttpClient) {}

  // pesquisa (já tens)
  searchFood(query: string): Observable<any> {
    return this.http.get<any>(
      `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${query}&search_simple=1&action=process&json=1`
    );
  }

  // detalhe do produto (novo)
  getProduct(code: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/product/${code}.json`);
  }
}
