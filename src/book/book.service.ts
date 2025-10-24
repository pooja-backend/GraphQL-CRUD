import { Injectable, NotFoundException } from '@nestjs/common';
import { Book } from './book.model';
import { InjectRepository } from '@nestjs/typeorm';
import { BookEntity } from './database/book.entity';
import { Repository } from 'typeorm';
import { inputBookDto } from './dto/inputBook.dto';
import { UpdateBookDto } from './dto/updateBook.dto';
import { NotFoundError } from 'rxjs';
import { Context } from '@nestjs/graphql';
import { MessageDto } from './dto/message.dto';

@Injectable()
export class BooksService {
  @InjectRepository(BookEntity)
  private readonly booksrepo: Repository<BookEntity>;

  // createBook
  async createBook(input: inputBookDto) {
    // const book=new Book;
    // book.title=input.title,
    // book.price=input.price,
    const book = await this.booksrepo.create(input);
    const savedBook = await this.booksrepo.save(book);
    console.log(savedBook);

    return book;
  }
  // updateBook
  async updateBook(id: number, updateBook: UpdateBookDto) {
    const book = await this.booksrepo.findOne({ where: { id } });
    console.log(id);

    if (!book) {
      throw new NotFoundException('User not found!!');
    }
    // const updatedNewBook=new Book;
    // updatedNewBook.price=updateBook.price;
    // updatedNewBook.title=updateBook.title;
    ((book.title = updateBook.title), (book.price = updateBook.price));
    console.log(book);
    await this.booksrepo.save(book);

    return book;
  }
  // Delete Book
  async deletebook(id: number) {
    const book = await this.booksrepo.findOne({ where: { id } });
    if (!book) {
      return {message:"Book not found!!"}
    }
    await this.booksrepo.delete(id);
    return {message:"Book deleted succeessfully"}
  }
  // Find All
  async findAll() {
    const books = await this.booksrepo.find();
    return books;
  }
  // Find by Id
  async findById(id: number) {
    const book = await this.booksrepo.findOne({ where: { id } });
    if (!book) {
      throw new NotFoundException('Book not found!!');
    }
    return book;
  }
}
