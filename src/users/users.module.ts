import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { User, UserSchema } from "../auth/schemas/user.schema";
import { AuthModule } from "../auth/auth.module";
import { UsersController } from "./users.controller";
@Module({ imports: [AuthModule, MongooseModule.forFeature([{ name: User.name, schema: UserSchema }])], controllers: [UsersController] })
export class UsersModule {}
