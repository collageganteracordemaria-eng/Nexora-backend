import { Model } from "mongoose";
import { GeneralMetric } from "./general-missions";
import { MissionClaim } from "./missions.schema";
import { User } from "../auth/schemas/user.schema";
import { GameSession, PlayerGameProgress } from "../games/schemas/game.schemas";
import { ForumPost, ForumReply } from "../community/community.schemas";
import { EconomyTransaction, PaymentOrder } from "../economy/economy.schemas";
import { ContactMessage } from "../contact/contact.schema";
import { EconomyService } from "../economy/economy.service";
export declare class MissionsService {
    private readonly claims;
    private readonly users;
    private readonly sessions;
    private readonly progress;
    private readonly posts;
    private readonly replies;
    private readonly txs;
    private readonly orders;
    private readonly contacts;
    private readonly economy;
    constructor(claims: Model<MissionClaim>, users: Model<User>, sessions: Model<GameSession>, progress: Model<PlayerGameProgress>, posts: Model<ForumPost>, replies: Model<ForumReply>, txs: Model<EconomyTransaction>, orders: Model<PaymentOrder>, contacts: Model<ContactMessage>, economy: EconomyService);
    catalog(): {
        missions: import("./general-missions").GeneralMission[];
    };
    private metrics;
    mine(userId: string): Promise<{
        missions: {
            progress: number;
            completed: boolean;
            claimed: boolean;
            id: string;
            title: string;
            description: string;
            category: "inicio" | "jugar" | "comunidad" | "tienda" | "progreso";
            icon: string;
            metric: GeneralMetric;
            target: number;
            rewardCoins: number;
        }[];
        totals: {
            total: number;
            claimed: number;
            claimable: number;
            coinsEarned: number;
            coinsAvailable: number;
        };
    }>;
    claim(userId: string, missionId: string): Promise<{
        claimed: boolean;
        rewardCoins: number;
        title: string;
    }>;
}
