import {
  Component,
  Input,
  Output,
  EventEmitter,
} from '@angular/core';

import { Book }
from '../../../../shared/models/book.model';

@Component({
  selector: 'app-book-card',

  imports: [],

  templateUrl: './book-card.html',

  styleUrl: './book-card.css',
})
export class BookCard {

  @Input() book!: Book;

  @Input() isAdmin = false;

  @Output() deleteBook =
    new EventEmitter<number>();

  @Output() editBook =
    new EventEmitter<Book>();

  onDelete() {

    this.deleteBook.emit(
      this.book.id,
    );
  }

  onEdit() {

    this.editBook.emit(
      this.book,
    );
  }
}