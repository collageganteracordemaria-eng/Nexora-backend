import { HttpException, HttpStatus } from "@nestjs/common";

/**
 * Limitador en memoria (sin dependencias). Suficiente para una sola instancia del backend:
 * frena el spam en contacto, foro y recuperación de contraseña.
 */
export class RateLimiter {
  private hits = new Map<string, number[]>();
  constructor(private readonly max: number, private readonly windowMs: number) {}

  check(key: string, message = "Demasiados intentos. Espera un momento e inténtalo de nuevo.") {
    const now = Date.now();
    const recent = (this.hits.get(key) ?? []).filter(t => now - t < this.windowMs);
    if (recent.length >= this.max) {
      this.hits.set(key, recent);
      throw new HttpException({ statusCode: 429, message }, HttpStatus.TOO_MANY_REQUESTS);
    }
    recent.push(now);
    this.hits.set(key, recent);
    if (this.hits.size > 5000) {
      for (const [k, v] of this.hits) if (!v.some(t => now - t < this.windowMs)) this.hits.delete(k);
    }
  }
}
