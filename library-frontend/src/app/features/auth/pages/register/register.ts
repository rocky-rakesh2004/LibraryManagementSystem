import { Component } from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { AuthService }
from '../../../../core/services/auth.service';

@Component({
  selector: 'app-register',

  imports: [ReactiveFormsModule],

  templateUrl: './register.html',

  styleUrl: './register.css',
})
export class Register {

  registerForm: any;

  constructor(
    private fb: FormBuilder,

    private authService: AuthService,
  ) {

    this.registerForm = this.fb.group({

      name: [
        '',
        Validators.required,
      ],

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

    if (this.registerForm.invalid) {
      return;
    }

    this.authService.register(
      this.registerForm.value,
    )
    .subscribe({

      next: (response) => {
        console.log(response);
      },

      error: (error) => {
        console.log(error);
      },

    });
  }
}