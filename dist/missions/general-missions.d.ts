export type GeneralMetric = "account" | "bio" | "games_total" | "distinct_games" | "forum_posts" | "forum_replies" | "purchases" | "santes_level" | "login_contact";
export interface GeneralMission {
    id: string;
    title: string;
    description: string;
    category: "inicio" | "jugar" | "comunidad" | "tienda" | "progreso";
    icon: string;
    metric: GeneralMetric;
    target: number;
    rewardCoins: number;
}
export declare const GENERAL_MISSIONS: GeneralMission[];
