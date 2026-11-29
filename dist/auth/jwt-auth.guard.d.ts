import { CanActivate, ExecutionContext } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Model } from "mongoose";
import { User } from "./schemas/user.schema";
export declare class JwtAuthGuard implements CanActivate {
    private jwt;
    private users;
    constructor(jwt: JwtService, users: Model<User>);
    canActivate(ctx: ExecutionContext): Promise<boolean>;
}
