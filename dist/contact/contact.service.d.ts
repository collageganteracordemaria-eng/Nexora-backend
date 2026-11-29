import { Model } from "mongoose";
import { ContactMessage } from "./contact.schema";
import { User } from "../auth/schemas/user.schema";
import { MailService } from "../mail/mail.service";
export declare class ContactService {
    private readonly messages;
    private readonly users;
    private readonly mail;
    private readonly limiter;
    constructor(messages: Model<ContactMessage>, users: Model<User>, mail: MailService);
    send(dto: any, ip: string, userId?: string): Promise<{
        ok: boolean;
    }>;
}
