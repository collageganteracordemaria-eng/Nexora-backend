import { HydratedDocument } from "mongoose";
export type UserDocument = HydratedDocument<User>;
export declare class User {
    name: string;
    email: string;
    password: string;
    role: string;
    avatar: string;
    profileAvatarUrl: string;
    profileAvatarSku: string;
    xp: number;
    level: number;
    language: string;
    bio: string;
    publicProfile: boolean;
    showActivity: boolean;
    notificationsEnabled: boolean;
    isBanned: boolean;
    resetTokenHash?: string;
    resetCodeHash?: string;
    resetCodeExpires?: Date;
    resetCodeAttempts?: number;
    resetTokenExpires?: Date;
    knownDevices: string[];
    lastLoginAt?: Date;
    failedLogins: number;
    lockUntil?: Date;
    tokenVersion: number;
}
export declare const UserSchema: import("mongoose").Schema<User, import("mongoose").Model<User, any, any, any, import("mongoose").Document<unknown, any, User, any, {}> & User & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, User, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<User>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<User> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
