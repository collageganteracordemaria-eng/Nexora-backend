import { Types } from "mongoose";
export declare class GameSession {
    gameSlug: string;
    userId?: Types.ObjectId;
    playerType: string;
    score: number;
    durationMs: number;
    metadata: Record<string, any>;
}
export declare const GameSessionSchema: import("mongoose").Schema<GameSession, import("mongoose").Model<GameSession, any, any, any, import("mongoose").Document<unknown, any, GameSession, any, {}> & GameSession & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, GameSession, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<GameSession>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<GameSession> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export declare class MemoryStats {
    userId: Types.ObjectId;
    bestScore: number;
    gamesPlayed: number;
    bestTimeMs: number;
    totalPairs: number;
}
export declare const MemoryStatsSchema: import("mongoose").Schema<MemoryStats, import("mongoose").Model<MemoryStats, any, any, any, import("mongoose").Document<unknown, any, MemoryStats, any, {}> & MemoryStats & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, MemoryStats, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<MemoryStats>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<MemoryStats> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export declare class SantesTilesStats {
    userId: Types.ObjectId;
    bestScore: number;
    gamesPlayed: number;
    totalNotes: number;
    perfectHits: number;
    maxCombo: number;
    stars: number;
    songRecords: Record<string, number>;
}
export declare const SantesTilesStatsSchema: import("mongoose").Schema<SantesTilesStats, import("mongoose").Model<SantesTilesStats, any, any, any, import("mongoose").Document<unknown, any, SantesTilesStats, any, {}> & SantesTilesStats & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, SantesTilesStats, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<SantesTilesStats>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<SantesTilesStats> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export declare class GegantsRunnerStats {
    userId: Types.ObjectId;
    bestDistance: number;
    bestScore: number;
    gamesPlayed: number;
    candies: number;
    obstaclesDodged: number;
}
export declare const GegantsRunnerStatsSchema: import("mongoose").Schema<GegantsRunnerStats, import("mongoose").Model<GegantsRunnerStats, any, any, any, import("mongoose").Document<unknown, any, GegantsRunnerStats, any, {}> & GegantsRunnerStats & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, GegantsRunnerStats, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<GegantsRunnerStats>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<GegantsRunnerStats> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export declare class PlayerGameProgress {
    userId: string;
    xp: number;
    level: number;
    gamesPlayed: number;
    exPlays: number;
    maxCombo: number;
    bestScore: number;
    recordsBroken: number;
    perfectRuns: number;
    completedMissionIds: string[];
    unlockedTitles: string[];
}
export declare const PlayerGameProgressSchema: import("mongoose").Schema<PlayerGameProgress, import("mongoose").Model<PlayerGameProgress, any, any, any, import("mongoose").Document<unknown, any, PlayerGameProgress, any, {}> & PlayerGameProgress & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, PlayerGameProgress, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<PlayerGameProgress>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<PlayerGameProgress> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
