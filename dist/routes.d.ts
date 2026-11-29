export declare const API_ROUTES: {
    readonly health: "/api/health";
    readonly auth: {
        readonly register: "/api/auth/register";
        readonly login: "/api/auth/login";
    };
    readonly users: {
        readonly me: "/api/users/me";
        readonly preferences: "/api/users/preferences";
    };
    readonly games: {
        readonly catalog: "/api/games/catalog";
        readonly sessions: "/api/games/sessions";
        readonly stats: "/api/games/me/stats";
        readonly leaderboard: "/api/games/leaderboard";
    };
    readonly economy: {
        readonly catalog: "/api/economy/catalog";
        readonly wallet: "/api/economy/wallet";
        readonly buy: "/api/economy/shop/buy";
        readonly checkout: "/api/economy/checkout";
        readonly webhook: "/api/economy/stripe/webhook";
    };
};
