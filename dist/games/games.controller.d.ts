import { GamesService } from "./games.service";
declare class SubmitScoreDto {
    gameSlug: string;
    score: number;
    durationMs?: number;
    metadata?: Record<string, any>;
}
export declare class GamesController {
    private readonly games;
    constructor(games: GamesService);
    catalog(): {
        slug: string;
        title: string;
        category: string;
        status: string;
    }[];
    submit(dto: SubmitScoreDto, req: any): Promise<{
        saved: boolean;
        sessionId: import("mongoose").Types.ObjectId;
        message: string;
        missionRewards?: undefined;
    } | {
        saved: boolean;
        sessionId: import("mongoose").Types.ObjectId;
        missionRewards: any[];
        message?: undefined;
    }>;
    missions(req: any): Promise<{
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
    stats(req: any): Promise<{
        memory: (import("mongoose").FlattenMaps<{
            userId: import("mongoose").Types.ObjectId;
            bestScore: number;
            gamesPlayed: number;
            bestTimeMs: number;
            totalPairs: number;
        }> & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        }) | null;
        santesTiles: (import("mongoose").FlattenMaps<{
            userId: import("mongoose").Types.ObjectId;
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
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        }) | null;
        gegantsRunner: (import("mongoose").FlattenMaps<{
            userId: import("mongoose").Types.ObjectId;
            bestDistance: number;
            bestScore: number;
            gamesPlayed: number;
            candies: number;
            obstaclesDodged: number;
        }> & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        }) | null;
    }>;
    leaderboard(): Promise<(import("mongoose").FlattenMaps<{
        userId: import("mongoose").Types.ObjectId;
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
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    santes(req: any): Promise<(import("mongoose").FlattenMaps<{
        userId: import("mongoose").Types.ObjectId;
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
        _id: import("mongoose").Types.ObjectId;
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
}
export {};
