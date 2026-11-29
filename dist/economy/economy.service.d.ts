import { OnModuleInit } from "@nestjs/common";
import { Model } from "mongoose";
import { Wallet, EconomyTransaction, StoreProduct, InventoryItem, PaymentOrder, AvatarLoadout } from "./economy.schemas";
import { User } from "../auth/schemas/user.schema";
import { MailService } from "../mail/mail.service";
export declare const FREE_FIGURE_PARTS: {
    sku: string;
    name: string;
    slot: string;
    icon: "🤴" | "👸" | "🐉" | "🎭" | "🦅";
    category: string;
    free: boolean;
}[];
export declare class EconomyService implements OnModuleInit {
    private readonly wallets;
    private readonly txs;
    private readonly products;
    private readonly inventory;
    private readonly orders;
    private readonly avatars;
    private readonly users;
    private readonly mail;
    private readonly logger;
    private seeding?;
    constructor(wallets: Model<Wallet>, txs: Model<EconomyTransaction>, products: Model<StoreProduct>, inventory: Model<InventoryItem>, orders: Model<PaymentOrder>, avatars: Model<AvatarLoadout>, users: Model<User>, mail: MailService);
    private notifyPurchase;
    onModuleInit(): Promise<void>;
    private seedProducts;
    private ensureWallet;
    catalog(): Promise<{
        products: (import("mongoose").FlattenMaps<{
            sku: string;
            name: string;
            description: string;
            priceNC: number;
            category: string;
            icon: string;
            slot?: string | undefined;
            game?: string | undefined;
            unlockId?: string | undefined;
            imageUrl: string;
            active: boolean;
        }> & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        })[];
        packages: {
            id: string;
            name: string;
            coins: number;
            priceCents: number;
            currency: string;
        }[];
    }>;
    grantMissionReward(userId: string, missionId: string, coins: number, reason: string): Promise<{
        credited: boolean;
    }>;
    wallet(userId: string): Promise<{
        balance: number;
        transactions: (import("mongoose").FlattenMaps<{
            userId: string;
            type: string;
            amount: number;
            reason: string;
            status: string;
            reference?: string | undefined;
        }> & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        })[];
        inventory: (import("mongoose").FlattenMaps<{
            userId: string;
            sku: string;
            name: string;
            quantity: number;
        }> & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        })[];
    }>;
    buy(userId: string, sku: string): Promise<{
        success: boolean;
        balance: number;
        product: import("mongoose").Document<unknown, {}, StoreProduct, {}, {}> & StoreProduct & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        };
    }>;
    equipProfileAvatar(userId: string, sku: string): Promise<{
        success: boolean;
        profileAvatarSku: string;
        profileAvatarUrl: any;
    }>;
    avatar(userId: string): Promise<{
        equipped: Record<string, string>;
        owned: any[];
    }>;
    saveAvatar(userId: string, requested: Record<string, string>): Promise<{
        success: boolean;
        equipped: any;
    }>;
    equipAvatar(userId: string, slot: string, sku: string): Promise<{
        success: boolean;
        equipped: Record<string, string>;
    }>;
    unequipAvatar(userId: string, slot: string): Promise<{
        success: boolean;
        equipped: Record<string, string>;
    }>;
    createCheckout(userId: string, packageId: string): Promise<{
        url: any;
    }>;
    private creditPaidSession;
    confirmCheckout(userId: string, sessionId: string): Promise<{
        received: boolean;
        success?: undefined;
        credited?: undefined;
        balance?: undefined;
    } | {
        success: boolean;
        credited: boolean;
        balance: number;
        received?: undefined;
    }>;
    stripeWebhook(raw: Buffer, signature?: string): Promise<{
        received: boolean;
    }>;
}
