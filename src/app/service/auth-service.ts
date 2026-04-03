import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';

// interface LoginPayload {
//   email: string;
//   password: string;
// }

// interface RegisterPayload {
//   email: string;
//   password: string;
//   firstName: string;
//   lastName: string;
//   roleId: number;
//   departmentId: number;
//   designationId: number;
// }

// interface ForgotPasswordPayload {
//   email: string;
// }

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  // private readonly baseUrl = 'https://localhost:44320/api/Auth';

  private readonly baseUrl = environment.apiurl + '/Auth';

  constructor(private http: HttpClient) {}

  login(payload: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/login`, payload);
  }

  register(payload: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/register`, payload);
  }

  forgotPassword(payload: any): Observable<any> {
    // adjust endpoint name if your backend uses a different path, e.g. /forgot or /reset-password
    return this.http.post<any>(`${this.baseUrl}/forgot-password`, payload);
  }
}
