import { Injectable } from '@nestjs/common';

import { BooksService }
from '../books/books.service';

import { CreateBookDto }
from '../books/dto/create-book.dto';

import { UpdateBookDto }
from '../books/dto/update-book.dto';

@Injectable()
export class AdminService {

  constructor(
    private booksService: BooksService,
  ) {}

  create(createBookDto: CreateBookDto) {
    return this.booksService.create(
      createBookDto,
    );
  }

  update(
    id: number,
    updateBookDto: UpdateBookDto,
  ) {
    return this.booksService.update(
      id,
      updateBookDto,
    );
  }

  remove(id: number) {
    return this.booksService.remove(id);
  }
}