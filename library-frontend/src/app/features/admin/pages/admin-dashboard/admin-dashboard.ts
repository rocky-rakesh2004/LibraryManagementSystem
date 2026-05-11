import {
  Component,
  OnInit,
} from '@angular/core';

import { BooksService }
from '../../../../core/services/books.service';

import { Book }
from '../../../../shared/models/book.model';

import { BookForm }
from '../../../books/components/book-form/book-form';

import { BookCard }
from '../../../books/components/book-card/book-card';

@Component({
  selector: 'app-admin-dashboard',

  imports: [
    BookForm,
    BookCard,
  ],

  templateUrl: './admin-dashboard.html',

  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard
implements OnInit {

  books: Book[] = [];

  selectedBook?: Book;

  constructor(
    private booksService: BooksService,
  ) {}

  ngOnInit() {

    this.loadBooks();
  }

  loadBooks() {

    this.booksService.getBooks()
    .subscribe({

      next: (response) => {

        this.books = response;
      },

      error: (error) => {
        console.log(error);
      },

    });
  }

  onSubmit(data: any) {

    if (this.selectedBook) {

      this.booksService.updateBook(
        this.selectedBook.id,
        data,
      )
      .subscribe({

        next: () => {

          this.selectedBook =
            undefined;

          this.loadBooks();
        },

        error: (error) => {
          console.log(error);
        },

      });

    } else {

      this.booksService.createBook(data)
      .subscribe({

        next: () => {

          this.loadBooks();
        },

        error: (error) => {
          console.log(error);
        },

      });
    }
  }

  onEdit(book: Book) {

    this.selectedBook = book;
  }

  deleteBook(id: number) {

    this.booksService.deleteBook(id)
    .subscribe({

      next: () => {

        this.loadBooks();
      },

      error: (error) => {
        console.log(error);
      },

    });
  }
}
