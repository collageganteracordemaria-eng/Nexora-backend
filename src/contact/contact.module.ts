import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { AuthModule } from "../auth/auth.module";
import { User, UserSchema } from "../auth/schemas/user.schema";
import { ContactController } from "./contact.controller";
import { ContactService } from "./contact.service";
import { ContactMessage, ContactMessageSchema } from "./contact.schema";

@Module({
  imports: [AuthModule, MongooseModule.forFeature([{ name: ContactMessage.name, schema: ContactMessageSchema }, { name: User.name, schema: UserSchema }])],
  controllers: [ContactController],
  providers: [ContactService],
})
export class ContactModule {}
