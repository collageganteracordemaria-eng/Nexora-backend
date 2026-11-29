import { MissionsService } from "./missions.service";
declare class ClaimDto {
    id: string;
}
export declare class MissionsController {
    private readonly missions;
    constructor(missions: MissionsService);
    catalog(): {
        missions: import("./general-missions").GeneralMission[];
    };
    mine(req: any): Promise<{
        missions: {
            progress: number;
            completed: boolean;
            claimed: boolean;
            id: string;
            title: string;
            description: string;
            category: "inicio" | "jugar" | "comunidad" | "tienda" | "progreso";
            icon: string;
            metric: import("./general-missions").GeneralMetric;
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
    claim(req: any, dto: ClaimDto): Promise<{
        claimed: boolean;
        rewardCoins: number;
        title: string;
    }>;
}
export {};
