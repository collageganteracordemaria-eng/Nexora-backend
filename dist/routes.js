"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.API_ROUTES = void 0;
exports.API_ROUTES = {
    health: "/api/health",
    auth: { register: "/api/auth/register", login: "/api/auth/login" },
    users: { me: "/api/users/me", preferences: "/api/users/preferences" },
    games: { catalog: "/api/games/catalog", sessions: "/api/games/sessions", stats: "/api/games/me/stats", leaderboard: "/api/games/leaderboard" },
    economy: { catalog: "/api/economy/catalog", wallet: "/api/economy/wallet", buy: "/api/economy/shop/buy", checkout: "/api/economy/checkout", webhook: "/api/economy/stripe/webhook" },
};
//# sourceMappingURL=routes.js.map