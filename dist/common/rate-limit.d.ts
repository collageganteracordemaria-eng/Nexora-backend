export declare class RateLimiter {
    private readonly max;
    private readonly windowMs;
    private hits;
    constructor(max: number, windowMs: number);
    check(key: string, message?: string): void;
}
