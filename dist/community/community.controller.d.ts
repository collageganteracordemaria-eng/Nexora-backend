import { CommunityService } from "./community.service";
export declare class CreatePostDto {
    category: string;
    title: string;
    body: string;
}
export declare class CreateReplyDto {
    body: string;
}
export declare class CommunityController {
    private readonly community;
    constructor(community: CommunityService);
    list(q: any, req: any): Promise<{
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
    one(id: string, req: any): Promise<{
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
    create(dto: CreatePostDto, req: any): Promise<{
        id: string;
    }>;
    reply(id: string, dto: CreateReplyDto, req: any): Promise<{
        id: string;
    }>;
    like(id: string, req: any): Promise<{
        liked: any;
        likeCount: any;
    }>;
    removePost(id: string, req: any): Promise<{
        ok: boolean;
    }>;
    removeReply(id: string, req: any): Promise<{
        ok: boolean;
    }>;
}
