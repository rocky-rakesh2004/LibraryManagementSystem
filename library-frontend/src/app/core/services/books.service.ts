import { Injectable } from '@angular/core';

import { HttpClient }
from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment }
from '../../../environments/environment';

import { Book }
from '../../shared/models/book.model';

@Injectable({
  providedIn: 'root',
})
export class BooksService {

  private apiUrl =
    environment.apiUrl;

  constructor(
    private http: HttpClient,
  ) {}

  getBooks(): Observable<Book[]> {

    return this.http.get<Book[]>(
      `${this.apiUrl}/books`,
    );
  }

  searchBooks(
    search: string,
  ): Observable<Book[]> {

    return this.http.get<Book[]>(
      `${this.apiUrl}/books?search=${search}`,
    );
  }

  createBook(
    data: any,
  ): Observable<Book> {

    return this.http.post<Book>(
      `${this.apiUrl}/admin/books`,
      data,
    );
  }

  updateBook(
    id: number,
    data: any,
  ): Observable<Book> {

    return this.http.patch<Book>(
      `${this.apiUrl}/admin/books/${id}`,
      data,
    );
  }

  deleteBook(
    id: number,
  ): Observable<any> {

    return this.http.delete(
      `${this.apiUrl}/admin/books/${id}`,
    );
  }
}