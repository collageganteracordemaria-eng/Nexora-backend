export declare class ContactMessage {
    userId?: string;
    name: string;
    email: string;
    topic: string;
    message: string;
    ip?: string;
    emailed: boolean;
    status: string;
}
export declare const ContactMessageSchema: import("mongoose").Schema<ContactMessage, import("mongoose").Model<ContactMessage, any, any, any, import("mongoose").Document<unknown, any, ContactMessage, any, {}> & ContactMessage & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, ContactMessage, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<ContactMessage>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<ContactMessage> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
