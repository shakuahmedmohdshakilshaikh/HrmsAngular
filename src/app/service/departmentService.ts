import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DepartmentService {

  private apiUrl = 'https://localhost:44320/api/Department';

  constructor(private http: HttpClient) {}

  // GET Departments
  getDepartments(pageNumber: number, pageSize: number, status: string,searchText: string,
  sortBy: string, sortOrder: string,): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}/FetchDepartment?PageNumber=${pageNumber}&PageSize=${pageSize}&Status=${status}&SearchText=${searchText}&SortBy=${sortBy}&SortOrder=${sortOrder}`
  );
  }

  // GetAllDepartment(): Observable<any>{
  //   return this.http.get<any>(`${this.apiUrl}/GetAllDepartments` )
  // }

  getAllDepartments() {
  return this.http.get<any>(`${this.apiUrl}/GetAllDepartments`);
}

  // ADD Department
  addDepartment(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/AddDepartment`, data);
  }

  // UPDATE Department
  updateDepartment(data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/UpdDepartment`, data);
  }

  // DELETE Department
  deleteDepartment(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}