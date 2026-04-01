import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DesignationService {

      private apiUrl = 'https://localhost:44320/api/Designation';

      constructor(private http: HttpClient){}

      // GET 
        getDesignation(pageNumber: number, pageSize: number, status: string,searchText: string,
        sortBy: string, sortOrder: string,): Observable<any> {
          return this.http.get<any>(
            `${this.apiUrl}/FetchDesignation?PageNumber=${pageNumber}&PageSize=${pageSize}&Status=${status}&SearchText=${searchText}&SortBy=${sortBy}&SortOrder=${sortOrder}`
        );
        }

         // ADD 
  addDesignation(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/AddDesignation`, data);
  }

  // UPDATE 
  updateDesignation(data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/UpdateDesignation`, data);
  }

   // DELETE
  deleteDesignation(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }


  

}
