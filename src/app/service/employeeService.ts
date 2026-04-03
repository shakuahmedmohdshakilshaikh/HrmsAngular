import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {

  // private apiUrl = 'https://localhost:44320/api/Employee';

  private apiUrl = environment.apiurl + '/Employee';

  constructor(private http: HttpClient){}

  getEmployee(pageNumber: number, pageSize: number, status: string, searchText: string, sortBy: string, sortOrder: string): Observable<any>{
    return this.http.get<any>(
      `${this.apiUrl}/FetchEmployee?PageNumber=${pageNumber}&PageSize=${pageSize}&Status=${status}&SearchText=${searchText}&SortBy=${sortBy}&SortOrder=${sortOrder}`
    );
  }

  addEmployee(data: any): Observable<any>{
    return this.http.post(`${this.apiUrl}/AddEmployee`,data);
  }

  updateEmployee(data: any): Observable<any>{

    return this.http.put(`${this.apiUrl}/UpdateEmployee`,data);
  }

  deleteEmployee(id : number): Observable<any>{
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}
