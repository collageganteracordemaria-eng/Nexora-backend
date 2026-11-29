import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types } from "mongoose";
@Schema({ timestamps: true, collection: "game_sessions" })
export class GameSession {
 @Prop({ required: true, index: true }) gameSlug!: string;
 @Prop({ type: Types.ObjectId, ref: "User", index: true }) userId?: Types.ObjectId;
 @Prop({ default: "guest" }) playerType!: string;
 @Prop({ default: 0 }) score!: number;
 @Prop({ default: 0 }) durationMs!: number;
 @Prop({ type: Object, default: {} }) metadata!: Record<string, any>;
}
export const GameSessionSchema = SchemaFactory.createForClass(GameSession);
@Schema({ timestamps: true, collection: "memory_stats" })
export class MemoryStats {
 @Prop({ type: Types.ObjectId, ref: "User", required: true, index: true }) userId!: Types.ObjectId;
 @Prop({ default: 0 }) bestScore!: number;
 @Prop({ default: 0 }) gamesPlayed!: number;
 @Prop({ default: 0 }) bestTimeMs!: number;
 @Prop({ default: 0 }) totalPairs!: number;
}
export const MemoryStatsSchema = SchemaFactory.createForClass(MemoryStats);
@Schema({ timestamps: true, collection: "santes_tiles_stats" })
export class SantesTilesStats {
 @Prop({ type: Types.ObjectId, ref: "User", required: true, index: true }) userId!: Types.ObjectId;
 @Prop({ default: 0 }) bestScore!: number;
 @Prop({ default: 0 }) gamesPlayed!: number;
 @Prop({ default: 0 }) totalNotes!: number;
 @Prop({ default: 0 }) perfectHits!: number;
 @Prop({ default: 0 }) maxCombo!: number;
 @Prop({ default: 0 }) stars!: number;
 @Prop({ type: Object, default: {} }) songRecords!: Record<string, number>;
}
export const SantesTilesStatsSchema = SchemaFactory.createForClass(SantesTilesStats);
@Schema({ timestamps: true, collection: "gegants_runner_stats" })
export class GegantsRunnerStats {
 @Prop({ type: Types.ObjectId, ref: "User", required: true, index: true }) userId!: Types.ObjectId;
 @Prop({ default: 0 }) bestDistance!: number;
 @Prop({ default: 0 }) bestScore!: number;
 @Prop({ default: 0 }) gamesPlayed!: number;
 @Prop({ default: 0 }) candies!: number;
 @Prop({ default: 0 }) obstaclesDodged!: number;
}
export const GegantsRunnerStatsSchema = SchemaFactory.createForClass(GegantsRunnerStats);

@Schema({ timestamps: true, collection: "player_game_progress" })
export class PlayerGameProgress {
 @Prop({ required: true, unique: true, index: true }) userId!: string;
 @Prop({ default: 0 }) xp!: number;
 @Prop({ default: 1 }) level!: number;
 @Prop({ default: 0 }) gamesPlayed!: number;
 @Prop({ default: 0 }) exPlays!: number;
 @Prop({ default: 0 }) maxCombo!: number;
 @Prop({ default: 0 }) bestScore!: number;
 @Prop({ default: 0 }) recordsBroken!: number;
 @Prop({ default: 0 }) perfectRuns!: number;
 @Prop({ type: [String], default: [] }) completedMissionIds!: string[];
 @Prop({ type: [String], default: [] }) unlockedTitles!: string[];
}
export const PlayerGameProgressSchema = SchemaFactory.createForClass(PlayerGameProgress);
