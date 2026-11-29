export type Lang = "ca" | "es" | "en";
interface SendArgs {
    to: string | string[];
    subject: string;
    html: string;
    text?: string;
    replyTo?: string;
}
export declare function pickLang(language?: string): Lang;
export interface LoginInfo {
    ip: string;
    device: string;
    isNewDevice: boolean;
    securityToken?: string;
}
export declare class MailService {
    private readonly logger;
    get siteUrl(): string;
    get adminEmail(): string;
    private get from();
    send({ to, subject, html, text, replyTo }: SendArgs): Promise<boolean>;
    private layout;
    private stamp;
    sendWelcome(user: {
        name: string;
        email: string;
        language?: string;
    }): Promise<boolean>;
    sendLoginNotice(user: {
        name: string;
        email: string;
        language?: string;
    }, info: LoginInfo): Promise<boolean>;
    sendPasswordReset(user: {
        name: string;
        email: string;
        language?: string;
    }, token: string): Promise<boolean>;
    sendPasswordResetCode(user: {
        name: string;
        email: string;
        language?: string;
    }, code: string): Promise<boolean>;
    sendPasswordChanged(user: {
        name: string;
        email: string;
        language?: string;
    }, info: LoginInfo): Promise<boolean>;
    sendPurchaseAdmin(p: {
        buyerName: string;
        buyerEmail: string;
        item: string;
        total: string;
        method: string;
        reference?: string;
    }): Promise<boolean>;
    sendPurchaseReceipt(user: {
        name: string;
        email: string;
        language?: string;
    }, p: {
        item: string;
        total: string;
        method: string;
    }): Promise<boolean>;
    sendContactAdmin(m: {
        name: string;
        email: string;
        topic: string;
        message: string;
        userId?: string;
    }): Promise<boolean>;
    sendContactConfirmation(m: {
        name: string;
        email: string;
        message: string;
    }, language?: string): Promise<boolean>;
}
export {};
