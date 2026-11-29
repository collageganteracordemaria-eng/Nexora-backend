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
Object.defineProperty(exports, "__esModule", { value: true });
exports.MissionsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const general_missions_1 = require("./general-missions");
const missions_schema_1 = require("./missions.schema");
const user_schema_1 = require("../auth/schemas/user.schema");
const game_schemas_1 = require("../games/schemas/game.schemas");
const community_schemas_1 = require("../community/community.schemas");
const economy_schemas_1 = require("../economy/economy.schemas");
const contact_schema_1 = require("../contact/contact.schema");
const economy_service_1 = require("../economy/economy.service");
let MissionsService = class MissionsService {
    constructor(claims, users, sessions, progress, posts, replies, txs, orders, contacts, economy) {
        this.claims = claims;
        this.users = users;
        this.sessions = sessions;
        this.progress = progress;
        this.posts = posts;
        this.replies = replies;
        this.txs = txs;
        this.orders = orders;
        this.contacts = contacts;
        this.economy = economy;
    }
    catalog() {
        return { missions: general_missions_1.GENERAL_MISSIONS };
    }
    async metrics(userId) {
        const uid = new mongoose_2.Types.ObjectId(userId);
        const [user, gamesTotal, slugs, postCount, replyCount, debits, paid, progress, contacts] = await Promise.all([
            this.users.findById(userId).select("bio").lean(),
            this.sessions.countDocuments({ userId: uid }),
            this.sessions.distinct("gameSlug", { userId: uid }),
            this.posts.countDocuments({ authorId: uid }),
            this.replies.countDocuments({ authorId: uid }),
            this.txs.countDocuments({ userId, type: "debit" }),
            this.orders.countDocuments({ userId, status: "paid" }),
            this.progress.findOne({ userId }).select("level").lean(),
            this.contacts.countDocuments({ userId }),
        ]);
        return {
            account: 1,
            bio: String(user?.bio || "").trim().length >= 10 ? 1 : 0,
            games_total: gamesTotal,
            distinct_games: slugs.length,
            forum_posts: postCount,
            forum_replies: replyCount,
            purchases: debits + paid,
            santes_level: Number(progress?.level || 1),
            login_contact: contacts,
        };
    }
    async mine(userId) {
        const [metrics, claimed] = await Promise.all([this.metrics(userId), this.claims.find({ userId }).lean()]);
        const claimedIds = new Set(claimed.map(c => c.missionId));
        const missions = general_missions_1.GENERAL_MISSIONS.map(m => {
            const value = Number(metrics[m.metric] || 0);
            return { ...m, progress: Math.min(value, m.target), completed: value >= m.target, claimed: claimedIds.has(m.id) };
        });
        return {
            missions,
            totals: {
                total: missions.length,
                claimed: missions.filter(m => m.claimed).length,
                claimable: missions.filter(m => m.completed && !m.claimed).length,
                coinsEarned: missions.filter(m => m.claimed).reduce((sum, m) => sum + m.rewardCoins, 0),
                coinsAvailable: missions.filter(m => m.completed && !m.claimed).reduce((sum, m) => sum + m.rewardCoins, 0),
            },
        };
    }
    async claim(userId, missionId) {
        const mission = general_missions_1.GENERAL_MISSIONS.find(m => m.id === missionId);
        if (!mission)
            throw new common_1.NotFoundException("Misión no encontrada");
        const metrics = await this.metrics(userId);
        if (Number(metrics[mission.metric] || 0) < mission.target)
            throw new common_1.BadRequestException("Todavía no has completado esta misión");
        try {
            await this.claims.create({ userId, missionId, coins: mission.rewardCoins });
        }
        catch (error) {
            if (error?.code === 11000)
                throw new common_1.BadRequestException("Ya has reclamado esta misión");
            throw error;
        }
        await this.economy.grantMissionReward(userId, `general_${mission.id}`, mission.rewardCoins, `Misión completada: ${mission.title}`);
        return { claimed: true, rewardCoins: mission.rewardCoins, title: mission.title };
    }
};
exports.MissionsService = MissionsService;
exports.MissionsService = MissionsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(missions_schema_1.MissionClaim.name)),
    __param(1, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __param(2, (0, mongoose_1.InjectModel)(game_schemas_1.GameSession.name)),
    __param(3, (0, mongoose_1.InjectModel)(game_schemas_1.PlayerGameProgress.name)),
    __param(4, (0, mongoose_1.InjectModel)(community_schemas_1.ForumPost.name)),
    __param(5, (0, mongoose_1.InjectModel)(community_schemas_1.ForumReply.name)),
    __param(6, (0, mongoose_1.InjectModel)(economy_schemas_1.EconomyTransaction.name)),
    __param(7, (0, mongoose_1.InjectModel)(economy_schemas_1.PaymentOrder.name)),
    __param(8, (0, mongoose_1.InjectModel)(contact_schema_1.ContactMessage.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        economy_service_1.EconomyService])
], MissionsService);
//# sourceMappingURL=missions.service.js.map