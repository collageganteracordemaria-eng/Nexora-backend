"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var CommunityService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommunityService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const community_schemas_1 = require("./community.schemas");
const user_schema_1 = require("../auth/schemas/user.schema");
const rate_limit_1 = require("../common/rate-limit");
const PAGE_SIZE = 12;
let CommunityService = CommunityService_1 = class CommunityService {
    constructor(posts, replies, users) {
        this.posts = posts;
        this.replies = replies;
        this.users = users;
        this.logger = new common_1.Logger(CommunityService_1.name);
        this.postLimiter = new rate_limit_1.RateLimiter(6, 10 * 60 * 1000);
        this.replyLimiter = new rate_limit_1.RateLimiter(20, 10 * 60 * 1000);
    }
    async onModuleInit() {
        try {
            if ((await this.posts.estimatedDocumentCount()) > 0)
                return;
            const official = new mongoose_2.Types.ObjectId();
            const now = Date.now();
            await this.posts.insertMany([
                { authorId: official, authorName: "Equip NEXORA", authorAvatar: "⚡", official: true, category: "general", pinned: true, lastActivityAt: new Date(now),
                    title: "Normes de la comunitat · Bienvenidos a NEXORA",
                    body: "Aquí se viene a compartir partidas, resolver dudas y proponer ideas.\n\n1. Respeto ante todo: nada de insultos ni acoso.\n2. Nada de spam ni enlaces sospechosos.\n3. Si encuentras un fallo, cuéntalo en «Preguntas» con los pasos para repetirlo.\n\n¡A jugar!" },
                { authorId: official, authorName: "Equip NEXORA", authorAvatar: "⚡", official: true, category: "presumir", pinned: false, lastActivityAt: new Date(now - 60_000),
                    title: "Presenta't i enséñanos tu mejor puntuación",
                    body: "¿Cuál es tu canción favorita de Santes Tiles y cuál es tu récord? Cuéntalo aquí y reta al resto." },
                { authorId: official, authorName: "Equip NEXORA", authorAvatar: "⚡", official: true, category: "ideas", pinned: false, lastActivityAt: new Date(now - 120_000),
                    title: "¿Qué canción o juego quieres ver después?",
                    body: "Estamos preparando nuevas canciones y juegos. Dinos qué te gustaría jugar y votaremos las mejores ideas." },
            ]);
            this.logger.log("Foro inicializado con 3 hilos oficiales");
        }
        catch (error) {
            this.logger.warn(`No se pudo inicializar el foro: ${error?.message}`);
        }
    }
    oid(id) {
        if (!mongoose_2.Types.ObjectId.isValid(id))
            throw new common_1.NotFoundException("No encontrado");
        return new mongoose_2.Types.ObjectId(id);
    }
    view(p, viewerId, full = false) {
        return {
            id: String(p._id),
            category: p.category,
            title: p.title,
            body: full ? p.body : String(p.body).slice(0, 240),
            authorName: p.authorName,
            authorAvatar: p.authorAvatar,
            official: !!p.official,
            pinned: !!p.pinned,
            likeCount: p.likeCount ?? 0,
            replyCount: p.replyCount ?? 0,
            liked: !!viewerId && (p.likes || []).includes(viewerId),
            mine: !!viewerId && String(p.authorId) === viewerId,
            createdAt: p.createdAt,
            lastActivityAt: p.lastActivityAt,
        };
    }
    async list(query, viewerId) {
        const page = Math.max(1, Number.parseInt(query.page) || 1);
        const filter = {};
        if (community_schemas_1.FORUM_CATEGORIES.includes(query.category))
            filter.category = query.category;
        const q = String(query.q || "").trim().slice(0, 60);
        if (q)
            filter.$or = [{ title: { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } }, { body: { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } }];
        const limit = Math.min(30, Math.max(1, Number.parseInt(query.limit) || PAGE_SIZE));
        let sort = { pinned: -1, lastActivityAt: -1 };
        if (query.sort === "top")
            sort = { likeCount: -1, lastActivityAt: -1 };
        if (query.sort === "new")
            sort = { createdAt: -1 };
        if (query.sort === "unanswered") {
            filter.replyCount = 0;
            sort = { createdAt: -1 };
        }
        const [items, total] = await Promise.all([
            this.posts.find(filter).sort(sort).skip((page - 1) * limit).limit(limit).select("-likes" + (viewerId ? "" : "")).lean(),
            this.posts.countDocuments(filter),
        ]);
        const likedIds = viewerId
            ? new Set((await this.posts.find({ _id: { $in: items.map((i) => i._id) }, likes: viewerId }).select("_id").lean()).map((x) => String(x._id)))
            : new Set();
        return {
            items: items.map((p) => ({ ...this.view(p, undefined), liked: likedIds.has(String(p._id)), mine: !!viewerId && String(p.authorId) === viewerId })),
            total, page, pages: Math.max(1, Math.ceil(total / limit)),
        };
    }
    async stats() {
        const [posts, replies] = await Promise.all([this.posts.countDocuments(), this.replies.countDocuments()]);
        return { posts, replies };
    }
    async get(id, viewerId) {
        const post = await this.posts.findById(this.oid(id)).lean();
        if (!post)
            throw new common_1.NotFoundException("Este hilo no existe");
        const replies = await this.replies.find({ postId: post._id }).sort({ createdAt: 1 }).limit(300).lean();
        return {
            post: this.view(post, viewerId, true),
            replies: replies.map(r => ({
                id: String(r._id), body: r.body, authorName: r.authorName, authorAvatar: r.authorAvatar,
                official: !!r.official, mine: !!viewerId && String(r.authorId) === viewerId, createdAt: r.createdAt,
            })),
        };
    }
    async author(userId) {
        const user = await this.users.findById(userId).select("name avatar role isBanned").lean();
        if (!user || user.isBanned)
            throw new common_1.ForbiddenException("Tu cuenta no puede publicar");
        return user;
    }
    async create(userId, dto) {
        this.postLimiter.check(`u:${userId}`, "Estás publicando muy rápido. Espera unos minutos.");
        const user = await this.author(userId);
        const post = await this.posts.create({
            authorId: new mongoose_2.Types.ObjectId(userId), authorName: user.name, authorAvatar: user.avatar || "🦊",
            official: user.role === "admin", category: dto.category, title: dto.title, body: dto.body, lastActivityAt: new Date(),
        });
        return { id: String(post._id) };
    }
    async reply(userId, postId, body) {
        this.replyLimiter.check(`u:${userId}`, "Estás respondiendo muy rápido. Espera unos minutos.");
        const user = await this.author(userId);
        const _id = this.oid(postId);
        if (!(await this.posts.exists({ _id })))
            throw new common_1.NotFoundException("Este hilo no existe");
        const reply = await this.replies.create({
            postId: _id, authorId: new mongoose_2.Types.ObjectId(userId), authorName: user.name, authorAvatar: user.avatar || "🦊",
            official: user.role === "admin", body,
        });
        await this.posts.updateOne({ _id }, { $inc: { replyCount: 1 }, $set: { lastActivityAt: new Date() } });
        return { id: String(reply._id) };
    }
    async toggleLike(userId, postId) {
        const _id = this.oid(postId);
        const added = await this.posts.updateOne({ _id, likes: { $ne: userId } }, { $addToSet: { likes: userId }, $inc: { likeCount: 1 } });
        if (added.modifiedCount === 0) {
            const removed = await this.posts.updateOne({ _id, likes: userId }, { $pull: { likes: userId }, $inc: { likeCount: -1 } });
            if (removed.modifiedCount === 0)
                throw new common_1.NotFoundException("Este hilo no existe");
        }
        const post = await this.posts.findById(_id).select("likeCount likes").lean();
        return { liked: (post?.likes || []).includes(userId), likeCount: post?.likeCount ?? 0 };
    }
    async canModerate(userId, ownerId) {
        if (String(ownerId) === userId)
            return true;
        const user = await this.users.findById(userId).select("role").lean();
        return user?.role === "admin";
    }
    async removePost(userId, postId) {
        const _id = this.oid(postId);
        const post = await this.posts.findById(_id).select("authorId").lean();
        if (!post)
            throw new common_1.NotFoundException("Este hilo no existe");
        if (!(await this.canModerate(userId, post.authorId)))
            throw new common_1.ForbiddenException("No puedes borrar este hilo");
        await Promise.all([this.posts.deleteOne({ _id }), this.replies.deleteMany({ postId: _id })]);
        return { ok: true };
    }
    async removeReply(userId, replyId) {
        const _id = this.oid(replyId);
        const reply = await this.replies.findById(_id).select("authorId postId").lean();
        if (!reply)
            throw new common_1.NotFoundException("Esta respuesta no existe");
        if (!(await this.canModerate(userId, reply.authorId)))
            throw new common_1.ForbiddenException("No puedes borrar esta respuesta");
        await this.replies.deleteOne({ _id });
        await this.posts.updateOne({ _id: reply.postId, replyCount: { $gt: 0 } }, { $inc: { replyCount: -1 } });
        return { ok: true };
    }
};
exports.CommunityService = CommunityService;
exports.CommunityService = CommunityService = CommunityService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(community_schemas_1.ForumPost.name)),
    __param(1, (0, mongoose_1.InjectModel)(community_schemas_1.ForumReply.name)),
    __param(2, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model])
], CommunityService);
//# sourceMappingURL=community.service.js.map