import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { AuthModule } from "../auth/auth.module";
import { EconomyModule } from "../economy/economy.module";
import { User, UserSchema } from "../auth/schemas/user.schema";
import { GameSession, GameSessionSchema, PlayerGameProgress, PlayerGameProgressSchema } from "../games/schemas/game.schemas";
import { ForumPost, ForumPostSchema, ForumReply, ForumReplySchema } from "../community/community.schemas";
import { EconomyTransaction, EconomyTransactionSchema, PaymentOrder, PaymentOrderSchema } from "../economy/economy.schemas";
import { ContactMessage, ContactMessageSchema } from "../contact/contact.schema";
import { MissionClaim, MissionClaimSchema } from "./missions.schema";
import { MissionsController } from "./missions.controller";
import { MissionsService } from "./missions.service";

@Module({
  imports: [AuthModule, EconomyModule, MongooseModule.forFeature([
    { name: MissionClaim.name, schema: MissionClaimSchema }, { name: User.name, schema: UserSchema },
    { name: GameSession.name, schema: GameSessionSchema }, { name: PlayerGameProgress.name, schema: PlayerGameProgressSchema },
    { name: ForumPost.name, schema: ForumPostSchema }, { name: ForumReply.name, schema: ForumReplySchema },
    { name: EconomyTransaction.name, schema: EconomyTransactionSchema }, { name: PaymentOrder.name, schema: PaymentOrderSchema },
    { name: ContactMessage.name, schema: ContactMessageSchema },
  ])],
  controllers: [MissionsController],
  providers: [MissionsService],
})
export class MissionsModule {}
