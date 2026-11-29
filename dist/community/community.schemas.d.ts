import { Types } from "mongoose";
export declare const FORUM_CATEGORIES: readonly ["general", "preguntas", "santes-tiles", "gegants-runner", "gegants-bros", "ideas", "presumir"];
export declare class ForumPost {
    authorId: Types.ObjectId;
    authorName: string;
    authorAvatar: string;
    official: boolean;
    category: string;
    title: string;
    body: string;
    likes: string[];
    likeCount: number;
    replyCount: number;
    pinned: boolean;
    lastActivityAt: Date;
}
export declare const ForumPostSchema: import("mongoose").Schema<ForumPost, import("mongoose").Model<ForumPost, any, any, any, import("mongoose").Document<unknown, any, ForumPost, any, {}> & ForumPost & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, ForumPost, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<ForumPost>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<ForumPost> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export declare class ForumReply {
    postId: Types.ObjectId;
    authorId: Types.ObjectId;
    authorName: string;
    authorAvatar: string;
    official: boolean;
    body: string;
}
export declare const ForumReplySchema: import("mongoose").Schema<ForumReply, import("mongoose").Model<ForumReply, any, any, any, import("mongoose").Document<unknown, any, ForumReply, any, {}> & ForumReply & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, ForumReply, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<ForumReply>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<ForumReply> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
