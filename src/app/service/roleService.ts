import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RoleService {
  private apiUrl = 'https://localhost:44320/api/Role';

  
  
  

  constructor(private http: HttpClient) {}

  // GET Departments
  getRoles(pageNumber: number, pageSize: number, status: string,searchText: string,
  sortBy: string, sortOrder: string,): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}/FetchRole?PageNumber=${pageNumber}&PageSize=${pageSize}&Status=${status}&SearchText=${searchText}&SortBy=${sortBy}&SortOrder=${sortOrder}`
  );
  }
  
  // GetallDepartments
  getAllROles(): Observable<any>{
    return this.http.get<any>(`${this.apiUrl}/GetAllROles`)
  }

  // ADD Department
  addRole(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/AddRole`, data);
  }

  // UPDATE Department
  updateRole(data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/UpdateRole`, data);
  }

  // DELETE Department
  deleteRole(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}
