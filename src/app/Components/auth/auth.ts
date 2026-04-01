import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { NgForm, FormsModule } from '@angular/forms';
import { MaterialModule } from '../../Material.Module';
import { AuthService } from '../../service/auth-service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [FormsModule, MaterialModule],
  templateUrl: './auth.html',
  styleUrl: './auth.scss',
})
export class Auth implements OnInit {
  mode: 'login' | 'register' | 'forgot' = 'login';
  loading = false;
  error = '';
  success = '';

  registerModel = {
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    roleId: 5,
    departmentId: 1,
    designationId: 1,
  };

  loginModel = {
    email: '',
    password: '',
  };

  forgotModel = {
    email: '',
  };

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.url.subscribe((segments) => {
      const path = segments.map((s) => s.path).join('/');
      if (path === 'register') {
        this.mode = 'register';
      } else if (path === 'forgot-password') {
        this.mode = 'forgot';
      } else {
        this.mode = 'login';
      }
      this.error = '';
      this.success = '';
    });
  }

  setMode(mode: 'login' | 'register' | 'forgot') {
    this.mode = mode;
    this.error = '';
    this.success = '';
    if (mode === 'login') {
      this.router.navigate(['/login']);
    } else if (mode === 'register') {
      this.router.navigate(['/register']);
    } else {
      this.router.navigate(['/forgot-password']);
    }
  }

  submitLogin(form: NgForm) {
    if (form.invalid) {
      return;
    }
    this.loading = true;
    this.error = '';
    this.authService.login(this.loginModel).subscribe({
      next: (res) => {
        this.loading = false;
        localStorage.setItem('authToken', res?.token ?? '');
        this.success = 'Login successful';
        setTimeout(() => this.router.navigate(['/departments']), 800);
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'Login failed';
      },
    });
  }

  submitRegister(form: NgForm) {
    if (form.invalid) {
      return;
    }
    this.loading = true;
    this.error = '';
    this.authService.register(this.registerModel).subscribe({
      next: (res) => {
        this.loading = false;
        this.success = 'Registration successful, please login';
        this.registerModel = {
          email: '',
          password: '',
          firstName: '',
          lastName: '',
          roleId: 5,
          departmentId: 1,
          designationId: 1,
        };
        this.setMode('login');
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'Registration failed';
      },
    });
  }

  submitForgot(form: NgForm) {
    if (form.invalid) {
      return;
    }
    this.loading = true;
    this.error = '';
    this.authService.forgotPassword(this.forgotModel).subscribe({
      next: () => {
        this.loading = false;
        this.success = 'Password reset request sent. Check your email.';
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'Request failed';
      },
    });
  }
}
