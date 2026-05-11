import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { Book }
from '../../../../shared/models/book.model';

@Component({
  selector: 'app-book-form',

  imports: [ReactiveFormsModule],

  templateUrl: './book-form.html',

  styleUrl: './book-form.css',
})
export class BookForm
implements OnChanges {

  @Input() initialData?: Book;

  @Output() submitForm =
    new EventEmitter<any>();

  bookForm: any;

  constructor(
    private fb: FormBuilder,
  ) {

    this.bookForm = this.fb.group({

      title: [
        '',
        Validators.required,
      ],

      author: [
        '',
        Validators.required,
      ],

      category: [
        '',
        Validators.required,
      ],

      available: [true],
    });
  }

  ngOnChanges(
    changes: SimpleChanges,
  ) {

    if (!changes['initialData']) {
      return;
    }

    if (this.initialData) {

      this.bookForm.patchValue(
        this.initialData,
      );

      return;
    }

    this.bookForm.reset({
      title: '',
      author: '',
      category: '',
      available: true,
    });
  }

  onSubmit() {

    if (this.bookForm.invalid) {
      return;
    }

    this.submitForm.emit(
      this.bookForm.value,
    );
  }
}
