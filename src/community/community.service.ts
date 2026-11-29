import { BadRequestException, ForbiddenException, Injectable, Logger, NotFoundException, OnModuleInit } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { ForumPost, ForumReply, FORUM_CATEGORIES } from "./community.schemas";
import { User } from "../auth/schemas/user.schema";
import { RateLimiter } from "../common/rate-limit";

const PAGE_SIZE = 12;

@Injectable()
export class CommunityService implements OnModuleInit {
  private readonly logger = new Logger(CommunityService.name);
  private readonly postLimiter = new RateLimiter(6, 10 * 60 * 1000);
  private readonly replyLimiter = new RateLimiter(20, 10 * 60 * 1000);

  constructor(
    @InjectModel(ForumPost.name) private readonly posts: Model<ForumPost>,
    @InjectModel(ForumReply.name) private readonly replies: Model<ForumReply>,
    @InjectModel(User.name) private readonly users: Model<User>,
  ) {}

  /** Si el foro está vacío se crean 3 hilos oficiales para que no parezca un desierto. */
  async onModuleInit() {
    try {
      if ((await this.posts.estimatedDocumentCount()) > 0) return;
      const official = new Types.ObjectId();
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
    } catch (error: any) {
      this.logger.warn(`No se pudo inicializar el foro: ${error?.message}`);
    }
  }

  private oid(id: string) {
    if (!Types.ObjectId.isValid(id)) throw new NotFoundException("No encontrado");
    return new Types.ObjectId(id);
  }

  private view(p: any, viewerId?: string, full = false) {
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

  async list(query: any, viewerId?: string) {
    const page = Math.max(1, Number.parseInt(query.page) || 1);
    const filter: any = {};
    if (FORUM_CATEGORIES.includes(query.category)) filter.category = query.category;
    const q = String(query.q || "").trim().slice(0, 60);
    if (q) filter.$or = [{ title: { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } }, { body: { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } }];
    const limit = Math.min(30, Math.max(1, Number.parseInt(query.limit) || PAGE_SIZE));

    let sort: any = { pinned: -1, lastActivityAt: -1 };
    if (query.sort === "top") sort = { likeCount: -1, lastActivityAt: -1 };
    if (query.sort === "new") sort = { createdAt: -1 };
    if (query.sort === "unanswered") { filter.replyCount = 0; sort = { createdAt: -1 }; }

    const [items, total] = await Promise.all([
      this.posts.find(filter).sort(sort).skip((page - 1) * limit).limit(limit).select("-likes" + (viewerId ? "" : "")).lean(),
      this.posts.countDocuments(filter),
    ]);
    // Para saber si el visitante dio like se consulta aparte (evita enviar la lista completa de likes).
    const likedIds = viewerId
      ? new Set((await this.posts.find({ _id: { $in: items.map((i: any) => i._id) }, likes: viewerId }).select("_id").lean()).map((x: any) => String(x._id)))
      : new Set<string>();
    return {
      items: items.map((p: any) => ({ ...this.view(p, undefined), liked: likedIds.has(String(p._id)), mine: !!viewerId && String(p.authorId) === viewerId })),
      total, page, pages: Math.max(1, Math.ceil(total / limit)),
    };
  }

  async stats() {
    const [posts, replies] = await Promise.all([this.posts.countDocuments(), this.replies.countDocuments()]);
    return { posts, replies };
  }

  async get(id: string, viewerId?: string) {
    const post: any = await this.posts.findById(this.oid(id)).lean();
    if (!post) throw new NotFoundException("Este hilo no existe");
    const replies: any[] = await this.replies.find({ postId: post._id }).sort({ createdAt: 1 }).limit(300).lean();
    return {
      post: this.view(post, viewerId, true),
      replies: replies.map(r => ({
        id: String(r._id), body: r.body, authorName: r.authorName, authorAvatar: r.authorAvatar,
        official: !!r.official, mine: !!viewerId && String(r.authorId) === viewerId, createdAt: r.createdAt,
      })),
    };
  }

  private async author(userId: string) {
    const user: any = await this.users.findById(userId).select("name avatar role isBanned").lean();
    if (!user || user.isBanned) throw new ForbiddenException("Tu cuenta no puede publicar");
    return user;
  }

  async create(userId: string, dto: any) {
    this.postLimiter.check(`u:${userId}`, "Estás publicando muy rápido. Espera unos minutos.");
    const user = await this.author(userId);
    const post = await this.posts.create({
      authorId: new Types.ObjectId(userId), authorName: user.name, authorAvatar: user.avatar || "🦊",
      official: user.role === "admin", category: dto.category, title: dto.title, body: dto.body, lastActivityAt: new Date(),
    });
    return { id: String(post._id) };
  }

  async reply(userId: string, postId: string, body: string) {
    this.replyLimiter.check(`u:${userId}`, "Estás respondiendo muy rápido. Espera unos minutos.");
    const user = await this.author(userId);
    const _id = this.oid(postId);
    if (!(await this.posts.exists({ _id }))) throw new NotFoundException("Este hilo no existe");
    const reply = await this.replies.create({
      postId: _id, authorId: new Types.ObjectId(userId), authorName: user.name, authorAvatar: user.avatar || "🦊",
      official: user.role === "admin", body,
    });
    await this.posts.updateOne({ _id }, { $inc: { replyCount: 1 }, $set: { lastActivityAt: new Date() } });
    return { id: String(reply._id) };
  }

  async toggleLike(userId: string, postId: string) {
    const _id = this.oid(postId);
    const added = await this.posts.updateOne({ _id, likes: { $ne: userId } }, { $addToSet: { likes: userId }, $inc: { likeCount: 1 } });
    if (added.modifiedCount === 0) {
      const removed = await this.posts.updateOne({ _id, likes: userId }, { $pull: { likes: userId }, $inc: { likeCount: -1 } });
      if (removed.modifiedCount === 0) throw new NotFoundException("Este hilo no existe");
    }
    const post: any = await this.posts.findById(_id).select("likeCount likes").lean();
    return { liked: (post?.likes || []).includes(userId), likeCount: post?.likeCount ?? 0 };
  }

  private async canModerate(userId: string, ownerId: Types.ObjectId) {
    if (String(ownerId) === userId) return true;
    const user: any = await this.users.findById(userId).select("role").lean();
    return user?.role === "admin";
  }

  async removePost(userId: string, postId: string) {
    const _id = this.oid(postId);
    const post: any = await this.posts.findById(_id).select("authorId").lean();
    if (!post) throw new NotFoundException("Este hilo no existe");
    if (!(await this.canModerate(userId, post.authorId))) throw new ForbiddenException("No puedes borrar este hilo");
    await Promise.all([this.posts.deleteOne({ _id }), this.replies.deleteMany({ postId: _id })]);
    return { ok: true };
  }

  async removeReply(userId: string, replyId: string) {
    const _id = this.oid(replyId);
    const reply: any = await this.replies.findById(_id).select("authorId postId").lean();
    if (!reply) throw new NotFoundException("Esta respuesta no existe");
    if (!(await this.canModerate(userId, reply.authorId))) throw new ForbiddenException("No puedes borrar esta respuesta");
    await this.replies.deleteOne({ _id });
    await this.posts.updateOne({ _id: reply.postId, replyCount: { $gt: 0 } }, { $inc: { replyCount: -1 } });
    return { ok: true };
  }
}
