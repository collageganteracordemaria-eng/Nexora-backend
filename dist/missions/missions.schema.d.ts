export declare class MissionClaim {
    userId: string;
    missionId: string;
    coins: number;
}
export declare const MissionClaimSchema: import("mongoose").Schema<MissionClaim, import("mongoose").Model<MissionClaim, any, any, any, import("mongoose").Document<unknown, any, MissionClaim, any, {}> & MissionClaim & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, MissionClaim, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<MissionClaim>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<MissionClaim> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
