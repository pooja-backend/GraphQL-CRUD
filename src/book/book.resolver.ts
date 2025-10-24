// import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
// import { BooksService } from './book.service';
// import { Book } from './book.model';
// import { NotFoundException } from '@nestjs/common';
// import { time } from 'console';

import { Args, Mutation, Resolver, Query, Context } from '@nestjs/graphql';
import { Book } from './book.model';
import { BooksService } from './book.service';
import { inputBookDto } from './dto/inputBook.dto';
import { UpdateBookDto } from './dto/updateBook.dto';
import { BookEntity } from './database/book.entity';
import { MessageDto } from './dto/message.dto';

// @Resolver('Book')
// export class BookResolver {
//     books=[{id:"1",title:"GK",price:250},
//         {id:"2",title:"Sanskrit",price:400},
//     {id:"4",title:"Punjabi",price:480}]
// constructor(private bookService:BooksService){}
// //     @Query("books")
// //   getAllBooks() {
// //     // return books
// //     return [
// //       { id: 1, title: 'English', price: 200 },
// //       { id: 2, title: 'Hindi', price: 400 },
// //       { id: 3, title: 'Gk', price: 200 },
// //     ];
// //   }
// //   @Query("users")
// //   getAllUser(){
// //     return [
// //         {}
// //     ]
// //   }
// @Query('books')
// // async getAllBooks(){
// //     return this.bookService.findAllBooks();
// // }
// getAllBooks(){
//     return this.books
// }
// // CreateBook from graphQl
// @Mutation(()=>Book)
// async createBookInput(@Args('input') input:{title:string;price:number}){
//     const newBook:Book={
//         id:(this.books.length+1).toString(),
//         title:input.title,
//         price:input.price,
//     }
//     this.books.push(newBook);
//     return newBook;

// }
// // updateBook from graphQl

// @Mutation(()=>Book)
// async updateBook(@Args('id') id:string,@Args('input') input:{title:string;price:number}){
//     const book=this.books.find((b)=>b.id===id)
//     if(!book){
//         throw new NotFoundException("Book not found!!")
//     }
//     book.title=input.title;
//     book.price=input.price;
//     return book

// }
// @Mutation(()=>Boolean)
// async deleteBook(@Args('id')id:string){
//     const intiallyBooks=this.books.length;
//     this.books=this.books.filter((book)=>book.id!==id)
//     return this.books.length!=intiallyBooks

// }
// }
@Resolver(() => BookEntity)
export class BookResolver {
  constructor(private readonly bookService: BooksService) {}
  @Mutation(() => Book)
  async createBook(@Args('input') input: inputBookDto) {
    return this.bookService.createBook(input);
  }
  @Mutation(() => BookEntity)
  async updateBook(
    @Args('id') id: number,
    @Args('input') update: UpdateBookDto,
  ) {
    return this.bookService.updateBook(id, update);
  }
  @Mutation(() => MessageDto)
  async deleteBook(@Args('id') id: number) {
    return this.bookService.deletebook(id);
  }
  @Query(() => [BookEntity])
  Allbooks() {
    return this.bookService.findAll();
  }
  @Query(()=>BookEntity)
  getbook(@Args('id') id:number){
    return this.bookService.findById(id)
  }
}
