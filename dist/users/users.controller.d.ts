import { Model } from "mongoose";
import { User } from "../auth/schemas/user.schema";
import { PreferencesDto } from "./dto/preferences.dto";
import { ProfileDto } from "./dto/profile.dto";
export declare class UsersController {
    private readonly users;
    constructor(users: Model<User>);
    preferences(req: any, dto: PreferencesDto): Promise<{
        language: string;
    }>;
    updateProfile(req: any, dto: ProfileDto): Promise<{
        id: any;
        name: any;
        email: any;
        avatar: any;
        profileAvatarUrl: any;
        profileAvatarSku: any;
        xp: any;
        level: any;
        language: any;
        bio: any;
        publicProfile: any;
        showActivity: any;
        notificationsEnabled: any;
        createdAt: any;
    }>;
    me(req: any): Promise<{
        id: any;
        name: any;
        email: any;
        avatar: any;
        profileAvatarUrl: any;
        profileAvatarSku: any;
        xp: any;
        level: any;
        language: any;
        bio: any;
        publicProfile: any;
        showActivity: any;
        notificationsEnabled: any;
        createdAt: any;
    }>;
}
