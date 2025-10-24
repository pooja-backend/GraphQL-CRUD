import { Module } from '@nestjs/common';

import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver } from '@nestjs/apollo';
import { BookResolver } from './book.resolver';
import { BooksService } from './book.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookEntity } from './database/book.entity';

@Module({
  imports: [TypeOrmModule.forFeature([BookEntity])],
  controllers: [],
  providers: [BookResolver,BooksService], 
  exports:[BookResolver,BooksService]
})
export class BookModule {}
