import { ContactService } from "./contact.service";
export declare const CONTACT_TOPICS: readonly ["soporte", "compra", "bug", "sugerencia", "colaboracion", "otro"];
export declare class ContactDto {
    name: string;
    email: string;
    topic: string;
    message: string;
    website?: string;
}
export declare class ContactController {
    private readonly contact;
    constructor(contact: ContactService);
    send(dto: ContactDto, req: any): Promise<{
        ok: boolean;
    }>;
}
