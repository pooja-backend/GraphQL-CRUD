import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver } from '@nestjs/apollo';
import { BookModule } from './book/book.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookEntity } from './book/database/book.entity';
import { join } from 'path';

@Module({
  imports: [
    GraphQLModule.forRoot({
      driver:ApolloDriver,
       autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
       sortSchema:true,
      playground:true,
      // context:({req})=>{
      //   const token=req.headers.authorization || " ";
      //   const user=token?{id:1,name:"Pooja"}:null
      //   return {user}
       
      // }
      // typePaths:["./**/*.graphql"]
    }),
    TypeOrmModule.forRoot({
      type:'postgres',
      host:'localhost',
      port:5432,
      username:'postgres',
      password:'12345_admin',
      database:'book_db',
      entities:[BookEntity],
      synchronize:true,
    }),
    BookModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
