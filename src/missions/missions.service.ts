import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { GENERAL_MISSIONS, GeneralMetric } from "./general-missions";
import { MissionClaim } from "./missions.schema";
import { User } from "../auth/schemas/user.schema";
import { GameSession, PlayerGameProgress } from "../games/schemas/game.schemas";
import { ForumPost, ForumReply } from "../community/community.schemas";
import { EconomyTransaction, PaymentOrder } from "../economy/economy.schemas";
import { ContactMessage } from "../contact/contact.schema";
import { EconomyService } from "../economy/economy.service";

@Injectable()
export class MissionsService {
  constructor(
    @InjectModel(MissionClaim.name) private readonly claims: Model<MissionClaim>,
    @InjectModel(User.name) private readonly users: Model<User>,
    @InjectModel(GameSession.name) private readonly sessions: Model<GameSession>,
    @InjectModel(PlayerGameProgress.name) private readonly progress: Model<PlayerGameProgress>,
    @InjectModel(ForumPost.name) private readonly posts: Model<ForumPost>,
    @InjectModel(ForumReply.name) private readonly replies: Model<ForumReply>,
    @InjectModel(EconomyTransaction.name) private readonly txs: Model<EconomyTransaction>,
    @InjectModel(PaymentOrder.name) private readonly orders: Model<PaymentOrder>,
    @InjectModel(ContactMessage.name) private readonly contacts: Model<ContactMessage>,
    private readonly economy: EconomyService,
  ) {}

  catalog() {
    return { missions: GENERAL_MISSIONS };
  }

  private async metrics(userId: string): Promise<Record<GeneralMetric, number>> {
    const uid = new Types.ObjectId(userId);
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
      bio: String((user as any)?.bio || "").trim().length >= 10 ? 1 : 0,
      games_total: gamesTotal,
      distinct_games: slugs.length,
      forum_posts: postCount,
      forum_replies: replyCount,
      purchases: debits + paid,
      santes_level: Number((progress as any)?.level || 1),
      login_contact: contacts,
    };
  }

  async mine(userId: string) {
    const [metrics, claimed] = await Promise.all([this.metrics(userId), this.claims.find({ userId }).lean()]);
    const claimedIds = new Set(claimed.map(c => c.missionId));
    const missions = GENERAL_MISSIONS.map(m => {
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

  async claim(userId: string, missionId: string) {
    const mission = GENERAL_MISSIONS.find(m => m.id === missionId);
    if (!mission) throw new NotFoundException("Misión no encontrada");
    const metrics = await this.metrics(userId);
    if (Number(metrics[mission.metric] || 0) < mission.target) throw new BadRequestException("Todavía no has completado esta misión");
    try {
      await this.claims.create({ userId, missionId, coins: mission.rewardCoins });
    } catch (error: any) {
      if (error?.code === 11000) throw new BadRequestException("Ya has reclamado esta misión");
      throw error;
    }
    await this.economy.grantMissionReward(userId, `general_${mission.id}`, mission.rewardCoins, `Misión completada: ${mission.title}`);
    return { claimed: true, rewardCoins: mission.rewardCoins, title: mission.title };
  }
}
