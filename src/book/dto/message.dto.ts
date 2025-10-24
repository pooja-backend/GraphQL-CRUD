import { Field, InputType, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class MessageDto {
  @Field()
  message: string;


}
