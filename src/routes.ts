/**
 * API route index. The actual routes are registered by their NestJS controllers.
 *
 * POST   /api/auth/register
 * POST   /api/auth/login
 * POST   /api/auth/forgot-password
 * POST   /api/auth/reset-password
 * POST   /api/contact
 * GET    /api/community/posts · GET /api/community/posts/:id · POST /api/community/posts
 * POST   /api/community/posts/:id/replies · POST /api/community/posts/:id/like
 * GET    /api/missions · GET /api/missions/me · POST /api/missions/claim
 * GET    /api/health
 * GET    /api/users/me
 * PATCH  /api/users/preferences
 * GET    /api/games/catalog
 * POST   /api/games/sessions
 * GET    /api/games/me/stats
 * GET    /api/games/leaderboard
 * GET    /api/games/me/santes-tiles
 * GET    /api/economy/catalog
 * GET    /api/economy/wallet
 * POST   /api/economy/shop/buy
 * POST   /api/economy/checkout
 * POST   /api/economy/stripe/webhook
 *
 * All paths above are prefixed with /api in main.ts.
 */
export const API_ROUTES = {
  health: "/api/health",
  auth: { register: "/api/auth/register", login: "/api/auth/login" },
  users: { me: "/api/users/me", preferences: "/api/users/preferences" },
  games: { catalog: "/api/games/catalog", sessions: "/api/games/sessions", stats: "/api/games/me/stats", leaderboard: "/api/games/leaderboard" },
  economy: { catalog: "/api/economy/catalog", wallet: "/api/economy/wallet", buy: "/api/economy/shop/buy", checkout: "/api/economy/checkout", webhook: "/api/economy/stripe/webhook" },
} as const;
