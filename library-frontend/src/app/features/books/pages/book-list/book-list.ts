import {
  Component,
  OnInit,
} from '@angular/core';

import { FormsModule }
from '@angular/forms';

import { BookCard }
from '../../components/book-card/book-card';

import { Book }
from '../../../../shared/models/book.model';

import { BooksService }
from '../../../../core/services/books.service';

import { AuthService }
from '../../../../core/services/auth.service';

@Component({
  selector: 'app-book-list',

  imports: [
    FormsModule,
    BookCard,
  ],

  templateUrl: './book-list.html',

  styleUrl: './book-list.css',
})
export class BookList
implements OnInit {

  books: Book[] = [];

  search = '';

  constructor(
    private booksService: BooksService,

    public authService: AuthService,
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

  onSearch() {

    if (!this.search.trim()) {

      this.loadBooks();

      return;
    }

    this.booksService.searchBooks(
      this.search,
    )
    .subscribe({

      next: (response) => {

        this.books = response;
      },

      error: (error) => {
        console.log(error);
      },

    });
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
