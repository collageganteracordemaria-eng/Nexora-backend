import { EconomyService } from "./economy.service";
import { BuyProductDto, CheckoutDto, ConfirmCheckoutDto, EquipAvatarDto } from "./dto/economy.dto";
declare class UnequipAvatarDto {
    slot: string;
}
declare class EquipProfileAvatarDto {
    sku: string;
}
declare class SaveAvatarDto {
    equipped: Record<string, string>;
}
export declare class EconomyController {
    private readonly economy;
    constructor(economy: EconomyService);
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
    webhook(req: any, signature?: string): Promise<{
        received: boolean;
    }>;
    wallet(req: any): Promise<{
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
    buy(req: any, dto: BuyProductDto): Promise<{
        success: boolean;
        balance: number;
        product: import("mongoose").Document<unknown, {}, import("./economy.schemas").StoreProduct, {}, {}> & import("./economy.schemas").StoreProduct & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        };
    }>;
    equipProfileAvatar(req: any, dto: EquipProfileAvatarDto): Promise<{
        success: boolean;
        profileAvatarSku: string;
        profileAvatarUrl: any;
    }>;
    avatar(req: any): Promise<{
        equipped: Record<string, string>;
        owned: any[];
    }>;
    saveAvatar(req: any, dto: SaveAvatarDto): Promise<{
        success: boolean;
        equipped: any;
    }>;
    unequip(req: any, dto: UnequipAvatarDto): Promise<{
        success: boolean;
        equipped: Record<string, string>;
    }>;
    equip(req: any, dto: EquipAvatarDto): Promise<{
        success: boolean;
        equipped: Record<string, string>;
    }>;
    confirm(req: any, dto: ConfirmCheckoutDto): Promise<{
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
    checkout(req: any, dto: CheckoutDto): Promise<{
        url: any;
    }>;
}
export {};
