import { Component } from '@angular/core';
import { Router }
from '@angular/router';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { AuthService }
from '../../../../core/services/auth.service';

@Component({
  selector: 'app-login',

  imports: [ReactiveFormsModule],

  templateUrl: './login.html',

  styleUrl: './login.css',
})
export class Login {

  loginForm: any;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService,
  ) {

    this.loginForm = this.fb.group({

      email: [
        '',
        [
          Validators.required,
          Validators.email,
        ],
      ],

      password: [
        '',
        [
          Validators.required,
          Validators.minLength(6),
        ],
      ],

    });
  }

  onSubmit() {

    if (this.loginForm.invalid) {
      return;
    }

    this.authService.login(
      this.loginForm.value,
    )
    .subscribe({

      next: (response) => {

        this.authService.saveToken(
          response.access_token,
        );
        this.router.navigate(['/books']);
        console.log(response);
      },

      error: (error) => {
        console.log(error);
      },
      

    });
  }
}