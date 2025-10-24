import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class UpdateBookDto {
  @Field({ nullable: true })
  title: string;

  @Field({ nullable: true })
  price: number;
}
