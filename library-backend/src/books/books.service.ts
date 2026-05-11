import { Injectable } from '@nestjs/common';

import { InjectRepository }
from '@nestjs/typeorm';

import {
  ILike,
  Repository,
} from 'typeorm';

import { Book }
from './entities/book.entity';

import { CreateBookDto }
from './dto/create-book.dto';

import { UpdateBookDto }
from './dto/update-book.dto';

@Injectable()
export class BooksService {

  constructor(
    @InjectRepository(Book)
    private bookRepository: Repository<Book>,
  ) {}

  create(createBookDto: CreateBookDto) {

    const book =
      this.bookRepository.create(createBookDto);

    return this.bookRepository.save(book);
  }

  findAll(search?: string) {

    if (search) {

      return this.bookRepository.find({
        where: [
          {
            title: ILike(`%${search}%`),
          },
          {
            author: ILike(`%${search}%`),
          },
        ],
      });
    }

    return this.bookRepository.find({
      order: {
        createdAt: 'DESC',
      },
    });
  }

  findOne(id: number) {

    return this.bookRepository.findOne({
      where: { id },
    });
  }

  async update(
    id: number,
    updateBookDto: UpdateBookDto,
  ) {

    await this.bookRepository.update(
      id,
      updateBookDto,
    );

    return this.findOne(id);
  }

  async remove(id: number) {

    await this.bookRepository.delete(id);

    return {
      message: 'Book deleted successfully',
    };
  }
}