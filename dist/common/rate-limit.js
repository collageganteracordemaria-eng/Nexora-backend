"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RateLimiter = void 0;
const common_1 = require("@nestjs/common");
class RateLimiter {
    constructor(max, windowMs) {
        this.max = max;
        this.windowMs = windowMs;
        this.hits = new Map();
    }
    check(key, message = "Demasiados intentos. Espera un momento e inténtalo de nuevo.") {
        const now = Date.now();
        const recent = (this.hits.get(key) ?? []).filter(t => now - t < this.windowMs);
        if (recent.length >= this.max) {
            this.hits.set(key, recent);
            throw new common_1.HttpException({ statusCode: 429, message }, common_1.HttpStatus.TOO_MANY_REQUESTS);
        }
        recent.push(now);
        this.hits.set(key, recent);
        if (this.hits.size > 5000) {
            for (const [k, v] of this.hits)
                if (!v.some(t => now - t < this.windowMs))
                    this.hits.delete(k);
        }
    }
}
exports.RateLimiter = RateLimiter;
//# sourceMappingURL=rate-limit.js.map