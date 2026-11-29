"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlayerGameProgressSchema = exports.PlayerGameProgress = exports.GegantsRunnerStatsSchema = exports.GegantsRunnerStats = exports.SantesTilesStatsSchema = exports.SantesTilesStats = exports.MemoryStatsSchema = exports.MemoryStats = exports.GameSessionSchema = exports.GameSession = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let GameSession = class GameSession {
};
exports.GameSession = GameSession;
__decorate([
    (0, mongoose_1.Prop)({ required: true, index: true }),
    __metadata("design:type", String)
], GameSession.prototype, "gameSlug", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: "User", index: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], GameSession.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: "guest" }),
    __metadata("design:type", String)
], GameSession.prototype, "playerType", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], GameSession.prototype, "score", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], GameSession.prototype, "durationMs", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object, default: {} }),
    __metadata("design:type", Object)
], GameSession.prototype, "metadata", void 0);
exports.GameSession = GameSession = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: "game_sessions" })
], GameSession);
exports.GameSessionSchema = mongoose_1.SchemaFactory.createForClass(GameSession);
let MemoryStats = class MemoryStats {
};
exports.MemoryStats = MemoryStats;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: "User", required: true, index: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], MemoryStats.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], MemoryStats.prototype, "bestScore", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], MemoryStats.prototype, "gamesPlayed", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], MemoryStats.prototype, "bestTimeMs", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], MemoryStats.prototype, "totalPairs", void 0);
exports.MemoryStats = MemoryStats = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: "memory_stats" })
], MemoryStats);
exports.MemoryStatsSchema = mongoose_1.SchemaFactory.createForClass(MemoryStats);
let SantesTilesStats = class SantesTilesStats {
};
exports.SantesTilesStats = SantesTilesStats;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: "User", required: true, index: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], SantesTilesStats.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], SantesTilesStats.prototype, "bestScore", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], SantesTilesStats.prototype, "gamesPlayed", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], SantesTilesStats.prototype, "totalNotes", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], SantesTilesStats.prototype, "perfectHits", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], SantesTilesStats.prototype, "maxCombo", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], SantesTilesStats.prototype, "stars", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object, default: {} }),
    __metadata("design:type", Object)
], SantesTilesStats.prototype, "songRecords", void 0);
exports.SantesTilesStats = SantesTilesStats = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: "santes_tiles_stats" })
], SantesTilesStats);
exports.SantesTilesStatsSchema = mongoose_1.SchemaFactory.createForClass(SantesTilesStats);
let GegantsRunnerStats = class GegantsRunnerStats {
};
exports.GegantsRunnerStats = GegantsRunnerStats;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: "User", required: true, index: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], GegantsRunnerStats.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], GegantsRunnerStats.prototype, "bestDistance", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], GegantsRunnerStats.prototype, "bestScore", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], GegantsRunnerStats.prototype, "gamesPlayed", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], GegantsRunnerStats.prototype, "candies", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], GegantsRunnerStats.prototype, "obstaclesDodged", void 0);
exports.GegantsRunnerStats = GegantsRunnerStats = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: "gegants_runner_stats" })
], GegantsRunnerStats);
exports.GegantsRunnerStatsSchema = mongoose_1.SchemaFactory.createForClass(GegantsRunnerStats);
let PlayerGameProgress = class PlayerGameProgress {
};
exports.PlayerGameProgress = PlayerGameProgress;
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true, index: true }),
    __metadata("design:type", String)
], PlayerGameProgress.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], PlayerGameProgress.prototype, "xp", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 1 }),
    __metadata("design:type", Number)
], PlayerGameProgress.prototype, "level", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], PlayerGameProgress.prototype, "gamesPlayed", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], PlayerGameProgress.prototype, "exPlays", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], PlayerGameProgress.prototype, "maxCombo", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], PlayerGameProgress.prototype, "bestScore", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], PlayerGameProgress.prototype, "recordsBroken", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], PlayerGameProgress.prototype, "perfectRuns", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [String], default: [] }),
    __metadata("design:type", Array)
], PlayerGameProgress.prototype, "completedMissionIds", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [String], default: [] }),
    __metadata("design:type", Array)
], PlayerGameProgress.prototype, "unlockedTitles", void 0);
exports.PlayerGameProgress = PlayerGameProgress = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: "player_game_progress" })
], PlayerGameProgress);
exports.PlayerGameProgressSchema = mongoose_1.SchemaFactory.createForClass(PlayerGameProgress);
//# sourceMappingURL=game.schemas.js.map