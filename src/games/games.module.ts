import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { AuthModule } from "../auth/auth.module";
import { EconomyModule } from "../economy/economy.module";
import { GamesController } from "./games.controller";
import { GamesService } from "./games.service";
import { GameSession, GameSessionSchema, MemoryStats, MemoryStatsSchema, SantesTilesStats, SantesTilesStatsSchema, GegantsRunnerStats, GegantsRunnerStatsSchema, PlayerGameProgress, PlayerGameProgressSchema } from "./schemas/game.schemas";
@Module({
 imports: [AuthModule, EconomyModule, MongooseModule.forFeature([
  { name: GameSession.name, schema: GameSessionSchema }, { name: MemoryStats.name, schema: MemoryStatsSchema },
  { name: SantesTilesStats.name, schema: SantesTilesStatsSchema }, { name: GegantsRunnerStats.name, schema: GegantsRunnerStatsSchema },
  { name: PlayerGameProgress.name, schema: PlayerGameProgressSchema },
 ])],
 controllers: [GamesController], providers: [GamesService],
})
export class GamesModule {}
