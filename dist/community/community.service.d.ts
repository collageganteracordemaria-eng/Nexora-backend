import { OnModuleInit } from "@nestjs/common";
import { Model } from "mongoose";
import { ForumPost, ForumReply } from "./community.schemas";
import { User } from "../auth/schemas/user.schema";
export declare class CommunityService implements OnModuleInit {
    private readonly posts;
    private readonly replies;
    private readonly users;
    private readonly logger;
    private readonly postLimiter;
    private readonly replyLimiter;
    constructor(posts: Model<ForumPost>, replies: Model<ForumReply>, users: Model<User>);
    onModuleInit(): Promise<void>;
    private oid;
    private view;
    list(query: any, viewerId?: string): Promise<{
        items: {
            liked: boolean;
            mine: boolean;
            id: string;
            category: any;
            title: any;
            body: any;
            authorName: any;
            authorAvatar: any;
            official: boolean;
            pinned: boolean;
            likeCount: any;
            replyCount: any;
            createdAt: any;
            lastActivityAt: any;
        }[];
        total: number;
        page: number;
        pages: number;
    }>;
    stats(): Promise<{
        posts: number;
        replies: number;
    }>;
    get(id: string, viewerId?: string): Promise<{
        post: {
            id: string;
            category: any;
            title: any;
            body: any;
            authorName: any;
            authorAvatar: any;
            official: boolean;
            pinned: boolean;
            likeCount: any;
            replyCount: any;
            liked: any;
            mine: boolean;
            createdAt: any;
            lastActivityAt: any;
        };
        replies: {
            id: string;
            body: any;
            authorName: any;
            authorAvatar: any;
            official: boolean;
            mine: boolean;
            createdAt: any;
        }[];
    }>;
    private author;
    create(userId: string, dto: any): Promise<{
        id: string;
    }>;
    reply(userId: string, postId: string, body: string): Promise<{
        id: string;
    }>;
    toggleLike(userId: string, postId: string): Promise<{
        liked: any;
        likeCount: any;
    }>;
    private canModerate;
    removePost(userId: string, postId: string): Promise<{
        ok: boolean;
    }>;
    removeReply(userId: string, replyId: string): Promise<{
        ok: boolean;
    }>;
}
