import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { AuthModule } from "../auth/auth.module";
import { User, UserSchema } from "../auth/schemas/user.schema";
import { CommunityController } from "./community.controller";
import { CommunityService } from "./community.service";
import { ForumPost, ForumPostSchema, ForumReply, ForumReplySchema } from "./community.schemas";

@Module({
  imports: [AuthModule, MongooseModule.forFeature([
    { name: ForumPost.name, schema: ForumPostSchema },
    { name: ForumReply.name, schema: ForumReplySchema },
    { name: User.name, schema: UserSchema },
  ])],
  controllers: [CommunityController],
  providers: [CommunityService],
  exports: [MongooseModule],
})
export class CommunityModule {}
