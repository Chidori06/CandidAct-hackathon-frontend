
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../auth.service';
import { AuthHeaderComponent } from './auth-header';

interface Violation {
  message: string;
}

interface ApiError {
  violations?: Violation[];
  errors?: string[];
}

@Component({
  selector: 'app-register',
  imports: [FormsModule, AuthHeaderComponent],
  templateUrl: './register.html',
})
export class RegisterComponent {
  user = { firstname: '', lastname: '', email: '', password: '' };
  errors: string[] = [];

  constructor(
    private auth: AuthService,
    private router: Router
  ) { }

  submit() {
    this.errors = [];

    this.auth.register(this.user).subscribe({
      next: () => this.router.navigateByUrl('/login'),
      error: (e: HttpErrorResponse) => {
        const apiError = e.error as ApiError;

        this.errors =
          apiError.violations?.map((v) => v.message) ??
          apiError.errors ??
          ['Erreur serveur'];
      },
    });
  }
}
