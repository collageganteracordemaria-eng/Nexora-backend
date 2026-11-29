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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GamesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const game_schemas_1 = require("./schemas/game.schemas");
const economy_service_1 = require("../economy/economy.service");
const MISSION_CONFIG = require("./data/missions.json");
const MISSIONS = MISSION_CONFIG.missions;
const CATALOG = [
    { slug: "memory", title: "Memory", category: "Puzzle", status: "live" },
    { slug: "santes-tiles", title: "Santes Tiles", category: "Ritmo", status: "live" },
    { slug: "gegants-runner", title: "Gegants Runner", category: "Arcade", status: "live" },
    { slug: "gegants-bros", title: "Gegants Bros", category: "Plataformes", status: "live" },
];
function num(value, max = 1_000_000_000) {
    const n = Number(value);
    return Number.isFinite(n) && n >= 0 ? Math.min(n, max) : 0;
}
let GamesService = class GamesService {
    constructor(sessions, memory, santesStats, runner, progress, economy) {
        this.sessions = sessions;
        this.memory = memory;
        this.santesStats = santesStats;
        this.runner = runner;
        this.progress = progress;
        this.economy = economy;
    }
    catalog() {
        return CATALOG;
    }
    async submit(dto, userId) {
        if (!CATALOG.some(g => g.slug === dto.gameSlug))
            throw new common_1.NotFoundException("Juego no encontrado");
        const score = Math.round(num(dto.score, 100_000_000));
        const durationMs = Math.round(num(dto.durationMs, 86_400_000));
        const rawMeta = dto.metadata && typeof dto.metadata === "object" ? dto.metadata : {};
        const metadata = JSON.stringify(rawMeta).length <= 4000 ? rawMeta : {};
        const uid = userId && mongoose_2.Types.ObjectId.isValid(userId) ? new mongoose_2.Types.ObjectId(userId) : undefined;
        const session = await this.sessions.create({
            gameSlug: dto.gameSlug,
            score,
            durationMs,
            metadata,
            userId: uid,
            playerType: uid ? "member" : "guest",
        });
        if (!uid) {
            return { saved: true, sessionId: session._id, message: "Partida invitada guardada de forma anónima" };
        }
        let missionRewards = [];
        if (dto.gameSlug === "santes-tiles") {
            const songId = String(metadata.songId || "").replace(/[^a-z0-9_-]/gi, "").slice(0, 80);
            const previousSong = songId ? await this.santesStats.findOne({ userId: uid }).lean() : null;
            const previousSongRecord = songId ? Number(previousSong?.songRecords?.[songId] || 0) : 0;
            const isNewSongRecord = !!songId && score > previousSongRecord;
            const statsUpdate = {
                $inc: { gamesPlayed: 1, totalNotes: num(metadata.totalNotes), perfectHits: num(metadata.perfectHits) },
                $max: { bestScore: score, maxCombo: num(metadata.maxCombo) },
            };
            if (isNewSongRecord)
                statsUpdate.$max[`songRecords.${songId}`] = score;
            await this.santesStats.findOneAndUpdate({ userId: uid }, statsUpdate, { upsert: true, new: true });
            const exPlay = metadata.isEx === true;
            const earnedXp = 20 + Math.min(80, Math.floor(score / 500)) + (exPlay ? 15 : 0);
            const currentProgress = await this.progress.findOneAndUpdate({ userId: String(uid) }, { $inc: { xp: earnedXp, gamesPlayed: 1, ...(exPlay ? { exPlays: 1 } : {}), ...(isNewSongRecord ? { recordsBroken: 1 } : {}), ...(num(metadata.totalNotes) > 0 && num(metadata.missCount) === 0 && num(metadata.hitCount) >= num(metadata.totalNotes) ? { perfectRuns: 1 } : {}) }, $max: { maxCombo: num(metadata.maxCombo), bestScore: score }, $setOnInsert: { userId: String(uid) } }, { upsert: true, new: true });
            const totalXp = Number(currentProgress?.xp || 0);
            let level = 1;
            let xpForLevel = 100;
            let xpRemainder = totalXp;
            while (xpRemainder >= xpForLevel && level < 100) {
                xpRemainder -= xpForLevel;
                level += 1;
                xpForLevel = Math.floor(100 * Math.pow(MISSION_CONFIG.leveling.growth, level - 1));
            }
            await this.progress.updateOne({ userId: String(uid) }, { $set: { level } });
            const metrics = {
                games_played: Number(currentProgress?.gamesPlayed || 0),
                score_single: Number(currentProgress?.bestScore || score),
                ex_plays: Number(currentProgress?.exPlays || 0),
                max_combo: Math.max(Number(currentProgress?.maxCombo || 0), num(metadata.maxCombo)),
                new_song_record: Number(currentProgress?.recordsBroken || 0),
                perfect_run: Number(currentProgress?.perfectRuns || 0),
                level,
            };
            const newlyCompleted = [];
            for (const mission of MISSIONS) {
                if ((currentProgress?.completedMissionIds || []).includes(mission.id))
                    continue;
                if (Number(metrics[mission.type] || 0) < Number(mission.target))
                    continue;
                if (mission.rewardCoins > 0)
                    await this.economy.grantMissionReward(String(uid), mission.id, mission.rewardCoins, `Misión completada: ${mission.title}`);
                const claimed = await this.progress.updateOne({ userId: String(uid), completedMissionIds: { $ne: mission.id } }, { $addToSet: { completedMissionIds: mission.id, ...(mission.titleReward ? { unlockedTitles: mission.titleReward } : {}) } });
                if (claimed.modifiedCount === 1) {
                    if (mission.rewardXp > 0)
                        await this.progress.updateOne({ userId: String(uid) }, { $inc: { xp: mission.rewardXp } });
                    newlyCompleted.push({ id: mission.id, title: mission.title, rewardCoins: mission.rewardCoins, trophy: mission.trophy, titleReward: mission.titleReward });
                }
            }
            const afterRewards = await this.progress.findOne({ userId: String(uid) }).lean();
            let finalLevel = 1;
            let remainingXp = Number(afterRewards?.xp || 0);
            let nextXp = 100;
            while (remainingXp >= nextXp && finalLevel < 100) {
                remainingXp -= nextXp;
                finalLevel += 1;
                nextXp = Math.floor(100 * Math.pow(MISSION_CONFIG.leveling.growth, finalLevel - 1));
            }
            await this.progress.updateOne({ userId: String(uid) }, { $set: { level: finalLevel } });
            missionRewards = newlyCompleted;
        }
        if (dto.gameSlug === "memory") {
            await this.memory.findOneAndUpdate({ userId: uid }, {
                $inc: { gamesPlayed: 1, totalPairs: num(metadata.pairs) },
                $max: { bestScore: score },
            }, { upsert: true, new: true });
        }
        if (dto.gameSlug === "gegants-runner") {
            await this.runner.findOneAndUpdate({ userId: uid }, {
                $inc: { gamesPlayed: 1, candies: num(metadata.candies), obstaclesDodged: num(metadata.obstaclesDodged) },
                $max: { bestScore: score, bestDistance: num(metadata.distance) },
            }, { upsert: true, new: true });
        }
        return { saved: true, sessionId: session._id, missionRewards };
    }
    async missions(userId) {
        const progress = await this.progress.findOne({ userId }).lean() || { xp: 0, level: 1, gamesPlayed: 0, exPlays: 0, maxCombo: 0, completedMissionIds: [], unlockedTitles: [] };
        const stats = await this.santesStats.findOne({ userId: new mongoose_2.Types.ObjectId(userId) }).lean() || {};
        const completed = new Set(progress.completedMissionIds || []);
        const metrics = {
            games_played: Number(progress.gamesPlayed || 0),
            ex_plays: Number(progress.exPlays || 0),
            max_combo: Number(progress.maxCombo || 0),
            score_single: Number(progress.bestScore || 0),
            new_song_record: Number(progress.recordsBroken || 0),
            perfect_run: Number(progress.perfectRuns || 0),
            level: Number(progress.level || 1),
        };
        return {
            level: Number(progress.level || 1), xp: Number(progress.xp || 0),
            gamesPlayed: metrics.games_played, exPlays: metrics.ex_plays,
            unlockedTitles: progress.unlockedTitles || [],
            completedCount: completed.size, totalMissions: MISSIONS.length,
            missions: MISSIONS.map(mission => ({
                ...mission,
                completed: completed.has(mission.id),
                progress: Math.min(Number(metrics[mission.type] || 0), Number(mission.target)),
            })),
            bestScore: Number(stats.bestScore || 0),
        };
    }
    async stats(userId) {
        const uid = new mongoose_2.Types.ObjectId(userId);
        const [memory, santesTiles, gegantsRunner] = await Promise.all([
            this.memory.findOne({ userId: uid }).lean(),
            this.santesStats.findOne({ userId: uid }).lean(),
            this.runner.findOne({ userId: uid }).lean(),
        ]);
        return { memory, santesTiles, gegantsRunner };
    }
    async santes(userId) {
        return ((await this.santesStats.findOne({ userId: new mongoose_2.Types.ObjectId(userId) }).lean()) || {
            bestScore: 0,
            gamesPlayed: 0,
            totalNotes: 0,
            perfectHits: 0,
            maxCombo: 0,
            stars: 0,
        });
    }
    async leaderboard() {
        return this.santesStats.find().sort({ bestScore: -1 }).limit(20).populate("userId", "name avatar").lean();
    }
};
exports.GamesService = GamesService;
exports.GamesService = GamesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(game_schemas_1.GameSession.name)),
    __param(1, (0, mongoose_1.InjectModel)(game_schemas_1.MemoryStats.name)),
    __param(2, (0, mongoose_1.InjectModel)(game_schemas_1.SantesTilesStats.name)),
    __param(3, (0, mongoose_1.InjectModel)(game_schemas_1.GegantsRunnerStats.name)),
    __param(4, (0, mongoose_1.InjectModel)(game_schemas_1.PlayerGameProgress.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        economy_service_1.EconomyService])
], GamesService);
//# sourceMappingURL=games.service.js.map