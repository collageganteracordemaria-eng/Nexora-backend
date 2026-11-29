import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { ContactMessage } from "./contact.schema";
import { User } from "../auth/schemas/user.schema";
import { MailService } from "../mail/mail.service";
import { RateLimiter } from "../common/rate-limit";

@Injectable()
export class ContactService {
  private readonly limiter = new RateLimiter(5, 60 * 60 * 1000);

  constructor(
    @InjectModel(ContactMessage.name) private readonly messages: Model<ContactMessage>,
    @InjectModel(User.name) private readonly users: Model<User>,
    private readonly mail: MailService,
  ) {}

  async send(dto: any, ip: string, userId?: string) {
    // Honeypot: si un bot rellena el campo oculto, se responde "ok" sin hacer nada.
    if (dto.website) return { ok: true };
    this.limiter.check(`ip:${ip}`, "Has enviado varios mensajes seguidos. Inténtalo de nuevo en un rato.");

    const saved = await this.messages.create({
      userId, name: dto.name, email: dto.email, topic: dto.topic, message: dto.message, ip,
    });

    const user: any = userId ? await this.users.findById(userId).select("language").lean().catch(() => null) : null;
    const [toAdmin] = await Promise.all([
      this.mail.sendContactAdmin({ name: dto.name, email: dto.email, topic: dto.topic, message: dto.message, userId }),
      this.mail.sendContactConfirmation({ name: dto.name, email: dto.email, message: dto.message }, user?.language),
    ]);
    if (toAdmin) await this.messages.updateOne({ _id: saved._id }, { $set: { emailed: true } });
    return { ok: true };
  }
}
