import { Connection } from "mongoose";
export declare class HealthController {
    private readonly connection;
    constructor(connection: Connection);
    check(): {
        status: string;
        service: string;
        database: string;
        timestamp: string;
    };
}
