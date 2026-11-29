/**
 * Misiones GENERALES de la plataforma (las de Santes Tiles siguen en games/data/missions.json).
 * Se reclaman a mano desde /missions; la recompensa en monedas es idempotente (una sola vez).
 */
export type GeneralMetric =
  | "account" | "bio" | "games_total" | "distinct_games" | "forum_posts" | "forum_replies" | "purchases" | "santes_level" | "login_contact";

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

export const GENERAL_MISSIONS: GeneralMission[] = [
  { id: "g_welcome", title: "Bienvenido a NEXORA", description: "Crea tu cuenta y entra en la plataforma.", category: "inicio", icon: "🚀", metric: "account", target: 1, rewardCoins: 50 },
  { id: "g_bio", title: "Cuéntanos quién eres", description: "Escribe una biografía en tu perfil (mínimo 10 caracteres).", category: "inicio", icon: "✍️", metric: "bio", target: 1, rewardCoins: 30 },
  { id: "g_first_game", title: "Primera partida", description: "Juega y guarda tu primera partida en cualquier juego.", category: "jugar", icon: "🎮", metric: "games_total", target: 1, rewardCoins: 40 },
  { id: "g_games_10", title: "Calentando motores", description: "Completa 10 partidas entre todos los juegos.", category: "jugar", icon: "🔥", metric: "games_total", target: 10, rewardCoins: 100 },
  { id: "g_games_50", title: "Jugador de casa", description: "Completa 50 partidas entre todos los juegos.", category: "jugar", icon: "🏅", metric: "games_total", target: 50, rewardCoins: 300 },
  { id: "g_games_150", title: "Leyenda de NEXORA", description: "Completa 150 partidas entre todos los juegos.", category: "jugar", icon: "👑", metric: "games_total", target: 150, rewardCoins: 800 },
  { id: "g_explorer", title: "Explorador", description: "Juega a 3 juegos distintos.", category: "jugar", icon: "🧭", metric: "distinct_games", target: 3, rewardCoins: 120 },
  { id: "g_first_post", title: "Rompe el hielo", description: "Publica tu primer hilo en la comunidad.", category: "comunidad", icon: "💬", metric: "forum_posts", target: 1, rewardCoins: 50 },
  { id: "g_replies_5", title: "Buen vecino", description: "Responde en 5 hilos de la comunidad.", category: "comunidad", icon: "🤝", metric: "forum_replies", target: 5, rewardCoins: 100 },
  { id: "g_contact", title: "Tu opinión cuenta", description: "Escríbenos desde la página de contacto.", category: "comunidad", icon: "✉️", metric: "login_contact", target: 1, rewardCoins: 25 },
  { id: "g_first_buy", title: "Primera compra", description: "Compra cualquier objeto en la botiga.", category: "tienda", icon: "🛍️", metric: "purchases", target: 1, rewardCoins: 60 },
  { id: "g_buy_5", title: "Coleccionista", description: "Haz 5 compras en la botiga.", category: "tienda", icon: "💎", metric: "purchases", target: 5, rewardCoins: 200 },
  { id: "g_level_5", title: "Nivel 5 en Santes Tiles", description: "Alcanza el nivel 5 en Santes Tiles.", category: "progreso", icon: "⭐", metric: "santes_level", target: 5, rewardCoins: 150 },
  { id: "g_level_10", title: "Nivel 10 en Santes Tiles", description: "Alcanza el nivel 10 en Santes Tiles.", category: "progreso", icon: "🌟", metric: "santes_level", target: 10, rewardCoins: 350 },
];
