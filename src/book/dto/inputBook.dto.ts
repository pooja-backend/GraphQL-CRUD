import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class inputBookDto {
  @Field()
  title: string;

  @Field()
  price: number;
}
