import { Model, Types } from "mongoose";
import { GameSession, MemoryStats, SantesTilesStats, GegantsRunnerStats, PlayerGameProgress } from "./schemas/game.schemas";
import { EconomyService } from "../economy/economy.service";
export declare class GamesService {
    private readonly sessions;
    private readonly memory;
    private readonly santesStats;
    private readonly runner;
    private readonly progress;
    private readonly economy;
    constructor(sessions: Model<GameSession>, memory: Model<MemoryStats>, santesStats: Model<SantesTilesStats>, runner: Model<GegantsRunnerStats>, progress: Model<PlayerGameProgress>, economy: EconomyService);
    catalog(): {
        slug: string;
        title: string;
        category: string;
        status: string;
    }[];
    submit(dto: any, userId?: string): Promise<{
        saved: boolean;
        sessionId: Types.ObjectId;
        message: string;
        missionRewards?: undefined;
    } | {
        saved: boolean;
        sessionId: Types.ObjectId;
        missionRewards: any[];
        message?: undefined;
    }>;
    missions(userId: string): Promise<{
        level: number;
        xp: number;
        gamesPlayed: number;
        exPlays: number;
        unlockedTitles: any;
        completedCount: number;
        totalMissions: number;
        missions: any[];
        bestScore: number;
    }>;
    stats(userId: string): Promise<{
        memory: (import("mongoose").FlattenMaps<{
            userId: Types.ObjectId;
            bestScore: number;
            gamesPlayed: number;
            bestTimeMs: number;
            totalPairs: number;
        }> & {
            _id: Types.ObjectId;
        } & {
            __v: number;
        }) | null;
        santesTiles: (import("mongoose").FlattenMaps<{
            userId: Types.ObjectId;
            bestScore: number;
            gamesPlayed: number;
            totalNotes: number;
            perfectHits: number;
            maxCombo: number;
            stars: number;
            songRecords: {
                [x: string]: number;
            };
        }> & {
            _id: Types.ObjectId;
        } & {
            __v: number;
        }) | null;
        gegantsRunner: (import("mongoose").FlattenMaps<{
            userId: Types.ObjectId;
            bestDistance: number;
            bestScore: number;
            gamesPlayed: number;
            candies: number;
            obstaclesDodged: number;
        }> & {
            _id: Types.ObjectId;
        } & {
            __v: number;
        }) | null;
    }>;
    santes(userId: string): Promise<(import("mongoose").FlattenMaps<{
        userId: Types.ObjectId;
        bestScore: number;
        gamesPlayed: number;
        totalNotes: number;
        perfectHits: number;
        maxCombo: number;
        stars: number;
        songRecords: {
            [x: string]: number;
        };
    }> & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }) | {
        bestScore: number;
        gamesPlayed: number;
        totalNotes: number;
        perfectHits: number;
        maxCombo: number;
        stars: number;
    }>;
    leaderboard(): Promise<(import("mongoose").FlattenMaps<{
        userId: Types.ObjectId;
        bestScore: number;
        gamesPlayed: number;
        totalNotes: number;
        perfectHits: number;
        maxCombo: number;
        stars: number;
        songRecords: {
            [x: string]: number;
        };
    }> & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    })[]>;
}
