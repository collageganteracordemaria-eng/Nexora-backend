import { HydratedDocument } from "mongoose";
export declare class Wallet {
    userId: string;
    balance: number;
    processedPayments: string[];
}
export type WalletDocument = HydratedDocument<Wallet>;
export declare const WalletSchema: import("mongoose").Schema<Wallet, import("mongoose").Model<Wallet, any, any, any, import("mongoose").Document<unknown, any, Wallet, any, {}> & Wallet & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Wallet, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Wallet>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<Wallet> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export declare class EconomyTransaction {
    userId: string;
    type: string;
    amount: number;
    reason: string;
    status: string;
    reference?: string;
}
export declare const EconomyTransactionSchema: import("mongoose").Schema<EconomyTransaction, import("mongoose").Model<EconomyTransaction, any, any, any, import("mongoose").Document<unknown, any, EconomyTransaction, any, {}> & EconomyTransaction & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, EconomyTransaction, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<EconomyTransaction>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<EconomyTransaction> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export declare class StoreProduct {
    sku: string;
    name: string;
    description: string;
    priceNC: number;
    category: string;
    icon: string;
    slot?: string;
    game?: string;
    unlockId?: string;
    imageUrl: string;
    active: boolean;
}
export declare const StoreProductSchema: import("mongoose").Schema<StoreProduct, import("mongoose").Model<StoreProduct, any, any, any, import("mongoose").Document<unknown, any, StoreProduct, any, {}> & StoreProduct & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, StoreProduct, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<StoreProduct>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<StoreProduct> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export declare class InventoryItem {
    userId: string;
    sku: string;
    name: string;
    quantity: number;
}
export declare const InventoryItemSchema: import("mongoose").Schema<InventoryItem, import("mongoose").Model<InventoryItem, any, any, any, import("mongoose").Document<unknown, any, InventoryItem, any, {}> & InventoryItem & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, InventoryItem, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<InventoryItem>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<InventoryItem> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export declare class PaymentOrder {
    sessionId: string;
    userId: string;
    packageId: string;
    coins: number;
    status: string;
}
export declare const PaymentOrderSchema: import("mongoose").Schema<PaymentOrder, import("mongoose").Model<PaymentOrder, any, any, any, import("mongoose").Document<unknown, any, PaymentOrder, any, {}> & PaymentOrder & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, PaymentOrder, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<PaymentOrder>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<PaymentOrder> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export declare class AvatarLoadout {
    userId: string;
    equipped: Record<string, string>;
}
export declare const AvatarLoadoutSchema: import("mongoose").Schema<AvatarLoadout, import("mongoose").Model<AvatarLoadout, any, any, any, import("mongoose").Document<unknown, any, AvatarLoadout, any, {}> & AvatarLoadout & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, AvatarLoadout, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<AvatarLoadout>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<AvatarLoadout> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
