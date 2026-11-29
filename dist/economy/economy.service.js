"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var EconomyService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.EconomyService = exports.FREE_FIGURE_PARTS = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const crypto_1 = require("crypto");
const economy_schemas_1 = require("./economy.schemas");
const user_schema_1 = require("../auth/schemas/user.schema");
const mail_service_1 = require("../mail/mail.service");
const PACKAGES = [
    { id: "starter", name: "Starter", coins: 500, priceCents: 200 },
    { id: "gamer", name: "Gamer", coins: 1200, priceCents: 999 },
    { id: "pro", name: "Pro", coins: 2800, priceCents: 1999 },
    { id: "ultimate", name: "Ultimate", coins: 6000, priceCents: 3999 },
];
const SEED_PRODUCTS = [
    {
        sku: "profile-avatar-drac",
        name: "Drac de Mataró",
        description: "El Drac de Mataró per lluir-lo al teu perfil.",
        priceNC: 350,
        category: "profile-avatar",
        icon: "",
        imageUrl: "/images/store/profile-avatars/drac-profile.png",
    },
    {
        sku: "profile-avatar-dragalio",
        name: "Dragalio de Mataró",
        description: "El Dragalio de Mataró per lluir-lo al teu perfil.",
        priceNC: 350,
        category: "profile-avatar",
        icon: "",
        imageUrl: "/images/store/profile-avatars/dragalio-profile.png",
    },
    {
        sku: "profile-avatar-momerota",
        name: "Momerota de Mataró",
        description: "La Momerota de Mataró per lluir-la al teu perfil.",
        priceNC: 350,
        category: "profile-avatar",
        icon: "",
        imageUrl: "/images/store/profile-avatars/momerota-profile.png",
    },
    {
        sku: "profile-avatar-momeroteta",
        name: "Momeroteta de Mataró",
        description: "La Momeroteta de Mataró per lluir-la al teu perfil.",
        priceNC: 350,
        category: "profile-avatar",
        icon: "",
        imageUrl: "/images/store/profile-avatars/momeroteta-profile.png",
    },
    {
        sku: "profile-avatar-aliga",
        name: "L'Àliga de Mataró",
        description: "L'Àliga de Mataró per lluir-la al teu perfil.",
        priceNC: 350,
        category: "profile-avatar",
        icon: "",
        imageUrl: "/images/store/profile-avatars/aguila-profile.png",
    },
    {
        sku: "profile-avatar-robafaves",
        name: "Robafaves de Mataró",
        description: "Robafaves de Mataró per lluir-la al teu perfil.",
        priceNC: 350,
        category: "profile-avatar",
        icon: "",
        imageUrl: "/images/store/profile-avatars/rovafabes-profile.png",
    },
    {
        sku: "profile-avatar-geganta",
        name: "La Geganta de Mataró",
        description: "La Geganta de Mataró per lluir-la al teu perfil.",
        priceNC: 350,
        category: "profile-avatar",
        icon: "",
        imageUrl: "/images/store/profile-avatars/geganta-profile.png",
    },
    {
        sku: "profile-avatar-manelo",
        name: "Maneló de Mataró",
        description: "El Maneló de Mataró per lluir-la al teu perfil.",
        priceNC: 350,
        category: "profile-avatar",
        icon: "",
        imageUrl: "/images/store/profile-avatars/manalo-profile.png",
    },
    {
        sku: "profile-avatar-toneta",
        name: "La Toneta de Mataró",
        description: "La Toneta de Mataró per lluir-la al teu perfil.",
        priceNC: 350,
        category: "profile-avatar",
        icon: "",
        imageUrl: "/images/store/profile-avatars/toneta-profile.png",
    },
    {
        sku: "santes-neon",
        name: "Marc Neon",
        description: "Un marc lluminós per destacar el teu perfil.",
        priceNC: 350,
        imageUrl: "/images/store/products/santes-neon.svg",
        category: "profile",
        icon: "💠",
    },
    {
        sku: "santes-gold",
        name: "Marc Daurat",
        description: "Un acabat daurat per donar un toc exclusiu al teu perfil.",
        priceNC: 700,
        imageUrl: "/images/store/products/santes-gold.svg",
        category: "profile",
        icon: "👑",
    },
    {
        sku: "frame-fire",
        name: "Marc de Foc",
        description: "Un marc de flames per a la teva foto de perfil.",
        priceNC: 600,
        imageUrl: "/images/store/products/frame-fire.svg",
        category: "profile",
        icon: "🔥",
    },
    {
        sku: "frame-rainbow",
        name: "Marc Arc de Sant Martí",
        description: "Un marc de colors que canvia sense parar.",
        priceNC: 650,
        imageUrl: "/images/store/products/frame-rainbow.svg",
        category: "profile",
        icon: "🌈",
    },
    {
        sku: "star-trail",
        name: "Estela d'estrelles",
        description: "Un efecte visual estel·lar per al teu perfil.",
        priceNC: 500,
        imageUrl: "/images/store/products/star-trail.svg",
        category: "effect",
        icon: "🌟",
    },
    {
        sku: "fx-sparks",
        name: "Espurnes de festa",
        description: "Espurnes de foc que pugen per la pantalla mentre navegues.",
        priceNC: 550,
        imageUrl: "/images/store/products/fx-sparks.svg",
        category: "effect",
        icon: "🔥",
    },
    {
        sku: "fx-confetti",
        name: "Confeti de festa",
        description: "Cada clic llança una explosió de confeti.",
        priceNC: 550,
        imageUrl: "/images/store/products/fx-confetti.svg",
        category: "effect",
        icon: "🎉",
    },
    {
        sku: "fx-fireflies",
        name: "Lluernes",
        description: "Petites llums que voleien suaument per tota la web.",
        priceNC: 500,
        imageUrl: "/images/store/products/fx-fireflies.svg",
        category: "effect",
        icon: "✨",
    },
    {
        sku: "night-theme",
        name: "Tema Midnight",
        description: "Un tema fosc i exclusiu per personalitzar la teva experiència.",
        priceNC: 450,
        imageUrl: "/images/store/products/night-theme.svg",
        category: "theme",
        icon: "🌙",
    },
    {
        sku: "theme-sunset",
        name: "Tema Capvespre",
        description: "Un tema càlid de postes de sol que pinta tota la web de taronja i rosa.",
        priceNC: 500,
        imageUrl: "/images/store/products/theme-sunset.svg",
        category: "theme",
        icon: "🌅",
    },
    {
        sku: "theme-ocean",
        name: "Tema Oceà",
        description: "Un tema blau marí que refresca tota la web amb tons turquesa.",
        priceNC: 500,
        imageUrl: "/images/store/products/theme-ocean.svg",
        category: "theme",
        icon: "🌊",
    },
    {
        sku: "theme-matcha",
        name: "Tema Matcha",
        description: "Un tema verd suau i relaxant per a tota la web.",
        priceNC: 500,
        imageUrl: "/images/store/products/theme-matcha.svg",
        category: "theme",
        icon: "🍵",
    },
    {
        sku: "theme-sakura",
        name: "Tema Sakura",
        description: "Un tema rosat de flor de cirerer per a tota la web.",
        priceNC: 500,
        imageUrl: "/images/store/products/theme-sakura.svg",
        category: "theme",
        icon: "🌸",
    },
    {
        sku: "santes-theme-gold",
        name: "Skin Golden Tiles",
        description: "Canvia l'acabat visual de les fitxes de Santes Tiles amb un estil daurat.",
        priceNC: 600,
        imageUrl: "/images/store/products/santes-theme-gold.svg",
        category: "game-theme",
        icon: "🟨",
        game: "santes-tiles",
        unlockId: "theme-gold",
    },
    {
        sku: "santes-theme-forest",
        name: "Skin Forest Tiles",
        description: "Dona al tauler de Santes Tiles un estil verd inspirat en la natura.",
        priceNC: 450,
        imageUrl: "/images/store/products/santes-theme-forest.svg",
        category: "game-theme",
        icon: "🌿",
        game: "santes-tiles",
        unlockId: "theme-forest",
    },
    {
        sku: "santes-song-aguila",
        name: "L'Àliga · Cançó",
        description: "Desbloqueja la cançó de L'Àliga a Santes Tiles.",
        priceNC: 250,
        imageUrl: "/images/store/products/santes-song-aguila.svg",
        category: "song",
        icon: "🎵",
        game: "santes-tiles",
        unlockId: "aguila",
    },
    {
        sku: "santes-song-dragalio",
        name: "El Dragalio · Cançó",
        description: "Desbloqueja la cançó del Dragalio a Santes Tiles.",
        priceNC: 250,
        imageUrl: "/images/store/products/santes-song-dragalio.svg",
        category: "song",
        icon: "🎵",
        game: "santes-tiles",
        unlockId: "dragalio",
    },
    {
        sku: "santes-song-momerota",
        name: "La Momerota · Cançó",
        description: "Desbloqueja la cançó de la Momerota a Santes Tiles.",
        priceNC: 250,
        imageUrl: "/images/store/products/santes-song-momerota.svg",
        category: "song",
        icon: "🎵",
        game: "santes-tiles",
        unlockId: "momerota",
    },
    {
        sku: "santes-song-momeroteta",
        name: "La Momeroteta · Cançó",
        description: "Desbloqueja la cançó de la Momeroteta a Santes Tiles.",
        priceNC: 250,
        imageUrl: "/images/store/products/santes-song-momeroteta.svg",
        category: "song",
        icon: "🎵",
        game: "santes-tiles",
        unlockId: "momeroteta",
    },
    {
        sku: "santes-song-no-hi-ha-prou",
        name: "No Hi Ha Prou · Cançó",
        description: "Desbloqueja la cançó No Hi Ha Prou a Santes Tiles.",
        priceNC: 250,
        imageUrl: "/images/store/products/santes-song-no-hi-ha-prou.svg",
        category: "song",
        icon: "🎵",
        game: "santes-tiles",
        unlockId: "no_hi_ha_prou",
    },
    {
        sku: "santes-song-fogonades",
        name: "Fogonades · Cançó",
        description: "Desbloqueja la cançó Fogonades a Santes Tiles.",
        priceNC: 250,
        imageUrl: "/images/store/products/santes-song-fogonades.svg",
        category: "song",
        icon: "🎵",
        game: "santes-tiles",
        unlockId: "fogonades",
    },
    {
        sku: "santes-song-gener",
        name: "Gener · Cançó",
        description: "Desbloqueja la cançó Gener a Santes Tiles.",
        priceNC: 250,
        imageUrl: "/images/store/products/santes-song-gener.svg",
        category: "song",
        icon: "🎵",
        game: "santes-tiles",
        unlockId: "gener",
    },
    {
        sku: "santes-song-amigo",
        name: "L'Amigó · Cançó",
        description: "Desbloqueja la cançó de L'Amigó a Santes Tiles.",
        priceNC: 250,
        imageUrl: "/images/store/products/santes-song-amigo.svg",
        category: "song",
        icon: "🎵",
        game: "santes-tiles",
        unlockId: "amigo",
    },
];
const isDuplicateKey = (error) => error?.code === 11000;
const FIGURES = [
    ["gegant", "Gegant", "🤴"], ["geganta", "Geganta", "👸"], ["drac", "Drac", "🐉"], ["momerota", "Momerota", "🎭"], ["aliga", "Àliga", "🦅"],
];
exports.FREE_FIGURE_PARTS = FIGURES.flatMap(([id, name, icon]) => [
    { sku: `fig-head-${id}`, name: `Cap de ${name}`, slot: "head", icon, category: "avatar", free: true },
    { sku: `fig-body-${id}`, name: `Cos de ${name}`, slot: "body", icon, category: "avatar", free: true },
]);
let EconomyService = EconomyService_1 = class EconomyService {
    constructor(wallets, txs, products, inventory, orders, avatars, users, mail) {
        this.wallets = wallets;
        this.txs = txs;
        this.products = products;
        this.inventory = inventory;
        this.orders = orders;
        this.avatars = avatars;
        this.users = users;
        this.mail = mail;
        this.logger = new common_1.Logger(EconomyService_1.name);
    }
    async notifyPurchase(userId, p) {
        try {
            const user = await this.users.findById(userId).select("name email language").lean();
            if (!user)
                return;
            await Promise.all([
                this.mail.sendPurchaseReceipt({ name: user.name, email: user.email, language: user.language }, p),
            ]);
        }
        catch (error) {
            this.logger.warn(`No se pudo enviar el aviso de compra: ${error?.message}`);
        }
    }
    async onModuleInit() {
        try {
            await this.seedProducts();
        }
        catch (error) {
            this.logger.error(`No se pudieron cargar los productos iniciales: ${error?.message}`);
        }
    }
    seedProducts() {
        if (!this.seeding) {
            this.seeding = (async () => {
                await this.products.updateMany({ category: "song", sku: { $regex: "^santes-song-", $nin: ["santes-song-polka-dours", "santes-song-dolors-de-munt"] } }, { $set: { active: false } });
                const futureSongs = [
                    { sku: "santes-song-polka-dours", name: "Polca D'ours · Canción", description: "Nueva canción premium para Santes Tiles.", priceNC: 300, imageUrl: "/images/store/products/santes-song-polka-dours.svg", category: "song", icon: "🎵", game: "santes-tiles", unlockId: "polca_dours" },
                    { sku: "santes-song-dolors-de-munt", name: "Dolors de Munt · Canción", description: "Nueva canción premium para Santes Tiles.", priceNC: 300, imageUrl: "/images/store/products/santes-song-dolors-de-munt.svg", category: "song", icon: "🎵", game: "santes-tiles", unlockId: "dolors_de_munt" },
                ];
                for (const item of [...SEED_PRODUCTS.filter((product) => product.category !== "song"), ...futureSongs]) {
                    try {
                        if (item.category === "song") {
                            await this.products.updateOne({ sku: item.sku }, { $setOnInsert: item, $set: { active: true } }, { upsert: true });
                        }
                        else {
                            await this.products.updateOne({ sku: item.sku }, { $setOnInsert: item }, { upsert: true });
                        }
                        if (item.imageUrl)
                            await this.products.updateOne({ sku: item.sku }, { $set: { imageUrl: item.imageUrl } });
                    }
                    catch (error) {
                        if (!isDuplicateKey(error))
                            throw error;
                    }
                }
            })().catch(error => {
                this.seeding = undefined;
                throw error;
            });
        }
        return this.seeding;
    }
    async ensureWallet(userId) {
        try {
            return await this.wallets.findOneAndUpdate({ userId }, { $setOnInsert: { userId, balance: 0 } }, { upsert: true, new: true });
        }
        catch (error) {
            if (isDuplicateKey(error))
                return this.wallets.findOne({ userId });
            throw error;
        }
    }
    async catalog() {
        await this.seedProducts();
        return {
            products: await this.products.find({ active: true }).lean(),
            packages: PACKAGES.map(({ id, name, coins, priceCents }) => ({ id, name, coins, priceCents, currency: "eur" })),
        };
    }
    async grantMissionReward(userId, missionId, coins, reason) {
        const reference = `mission:${missionId}`;
        await this.ensureWallet(userId);
        const result = await this.wallets.updateOne({ userId, processedPayments: { $ne: reference } }, { $inc: { balance: coins }, $addToSet: { processedPayments: reference } });
        if (result.modifiedCount === 1) {
            await this.txs.updateOne({ userId, type: "credit", reference }, { $setOnInsert: { userId, type: "credit", amount: coins, reason, reference } }, { upsert: true });
        }
        return { credited: result.modifiedCount === 1 };
    }
    async wallet(userId) {
        const wallet = await this.ensureWallet(userId);
        const [transactions, inventory] = await Promise.all([
            this.txs.find({ userId }).sort({ createdAt: -1 }).limit(30).lean(),
            this.inventory.find({ userId }).sort({ createdAt: -1 }).lean(),
        ]);
        return { balance: wallet?.balance ?? 0, transactions, inventory };
    }
    async buy(userId, sku) {
        await this.seedProducts();
        const product = await this.products.findOne({ sku, active: true });
        if (!product)
            throw new common_1.NotFoundException("Producte no disponible");
        await this.ensureWallet(userId);
        const wallet = await this.wallets.findOneAndUpdate({ userId, balance: { $gte: product.priceNC } }, { $inc: { balance: -product.priceNC } }, { new: true });
        if (!wallet)
            throw new common_1.BadRequestException("No tens prou Nexora Coins");
        let transactionId = null;
        try {
            const transaction = await this.txs.create({
                userId,
                type: "debit",
                amount: product.priceNC,
                reason: `Compra: ${product.name}`,
                reference: sku,
            });
            transactionId = transaction._id;
            await this.inventory.updateOne({ userId, sku }, { $setOnInsert: { userId, sku, name: product.name }, $inc: { quantity: 1 } }, { upsert: true });
        }
        catch (error) {
            await this.wallets.updateOne({ userId }, { $inc: { balance: product.priceNC } });
            if (transactionId)
                await this.txs.deleteOne({ _id: transactionId });
            throw error;
        }
        void this.notifyPurchase(userId, { item: product.name, total: `${product.priceNC} NC`, method: "Nexora Coins", reference: sku });
        return { success: true, balance: wallet.balance, product };
    }
    async equipProfileAvatar(userId, sku) {
        const product = await this.products.findOne({ sku, category: "profile-avatar", active: true }).lean();
        if (!product)
            throw new common_1.NotFoundException("Foto de perfil no disponible");
        const owned = await this.inventory.exists({ userId, sku, quantity: { $gt: 0 } });
        if (!owned)
            throw new common_1.BadRequestException("Primero tienes que comprar esta foto de perfil");
        await this.users.updateOne({ _id: userId }, { $set: { profileAvatarSku: sku, profileAvatarUrl: product.imageUrl } });
        return { success: true, profileAvatarSku: sku, profileAvatarUrl: product.imageUrl };
    }
    async avatar(userId) {
        const [loadout, inventory] = await Promise.all([
            this.avatars.findOneAndUpdate({ userId }, { $setOnInsert: { userId, equipped: {} } }, { upsert: true, new: true }),
            this.inventory.find({ userId }).lean(),
        ]);
        const owned = inventory.map(item => item.sku);
        const products = await this.products.find({ sku: { $in: owned }, category: "avatar" }).lean();
        const all = [...exports.FREE_FIGURE_PARTS, ...products];
        const stored = loadout?.equipped ?? {};
        const equipped = {};
        for (const [slot, sku] of Object.entries(stored)) {
            if (all.some(p => p.sku === sku && p.slot === slot))
                equipped[slot] = sku;
        }
        if (Object.keys(equipped).length !== Object.keys(stored).length) {
            await this.avatars.updateOne({ userId }, { $set: { equipped } });
        }
        return { equipped, owned: all };
    }
    async saveAvatar(userId, requested) {
        const SLOTS = ["head", "body", "face", "hair", "eyes", "accessory"];
        const entries = Object.entries(requested ?? {}).filter(([slot, sku]) => SLOTS.includes(slot) && typeof sku === "string" && sku.length > 0 && sku.length < 80);
        const paid = entries.filter(([slot, sku]) => !exports.FREE_FIGURE_PARTS.some(p => p.sku === sku && p.slot === slot));
        if (paid.length) {
            const skus = paid.map(([, sku]) => sku);
            const [products, owned] = await Promise.all([
                this.products.find({ sku: { $in: skus }, category: "avatar", active: true }).lean(),
                this.inventory.find({ userId, sku: { $in: skus }, quantity: { $gt: 0 } }).lean(),
            ]);
            for (const [slot, sku] of paid) {
                if (!products.some((p) => p.sku === sku && p.slot === slot))
                    throw new common_1.BadRequestException(`La pieza ${sku} no pertenece a la parte ${slot}`);
                if (!owned.some((i) => i.sku === sku))
                    throw new common_1.BadRequestException(`Primero tienes que comprar ${sku}`);
            }
        }
        const equipped = Object.fromEntries(entries);
        const loadout = await this.avatars.findOneAndUpdate({ userId }, { $set: { equipped } }, { upsert: true, new: true });
        return { success: true, equipped: loadout?.equipped ?? {} };
    }
    async equipAvatar(userId, slot, sku) {
        const free = exports.FREE_FIGURE_PARTS.find(part => part.sku === sku && part.slot === slot);
        if (!free) {
            const product = await this.products.findOne({ sku, category: "avatar", slot, active: true });
            if (!product)
                throw new common_1.BadRequestException("Ese objeto no pertenece a esa parte del avatar");
            const owned = await this.inventory.exists({ userId, sku, quantity: { $gt: 0 } });
            if (!owned)
                throw new common_1.BadRequestException("Primero tienes que comprar ese objeto");
        }
        const loadout = await this.avatars.findOneAndUpdate({ userId }, { $set: { [`equipped.${slot}`]: sku } }, { upsert: true, new: true });
        return { success: true, equipped: loadout?.equipped ?? {} };
    }
    async unequipAvatar(userId, slot) {
        const loadout = await this.avatars.findOneAndUpdate({ userId }, { $unset: { [`equipped.${slot}`]: "" } }, { upsert: true, new: true });
        return { success: true, equipped: loadout?.equipped ?? {} };
    }
    async createCheckout(userId, packageId) {
        const pack = PACKAGES.find(p => p.id === packageId);
        if (!pack)
            throw new common_1.BadRequestException("Paquet de monedes no vàlid");
        const key = process.env.STRIPE_SECRET_KEY;
        if (!key)
            throw new common_1.ServiceUnavailableException("Pagaments pendents de configurar: falta STRIPE_SECRET_KEY");
        const origin = process.env.FRONTEND_URL?.split(",")[0]?.trim().replace(/\/+$/, "") || "http://localhost:3000";
        const body = new URLSearchParams({
            mode: "payment",
            "managed_payments[enabled]": "false",
            billing_address_collection: "auto",
            success_url: `${origin}/wallet?payment=success&session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${origin}/wallet?payment=cancelled`,
            "line_items[0][quantity]": "1",
            "line_items[0][price_data][currency]": "eur",
            "line_items[0][price_data][unit_amount]": String(pack.priceCents),
            "line_items[0][price_data][product_data][name]": `${pack.coins} Nexora Coins`,
            "metadata[userId]": userId,
            "metadata[packageId]": pack.id,
            "metadata[coins]": String(pack.coins),
        });
        let response;
        try {
            response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
                method: "POST",
                headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
                body,
            });
        }
        catch {
            throw new common_1.ServiceUnavailableException("No se pudo contactar con Stripe. Inténtalo de nuevo.");
        }
        const data = await response.json().catch(() => ({}));
        if (!response.ok)
            throw new common_1.BadRequestException(data?.error?.message || "No s'ha pogut crear el pagament");
        await this.orders.updateOne({ sessionId: data.id }, { $setOnInsert: { sessionId: data.id, userId, packageId: pack.id, coins: pack.coins, status: "pending" } }, { upsert: true });
        return { url: data.url };
    }
    async creditPaidSession(session, expectedUserId) {
        const pending = await this.orders.findOne({ sessionId: session?.id });
        if (!pending) {
            if (expectedUserId)
                throw new common_1.BadRequestException("No se ha encontrado el pedido de este usuario");
            if (session?.metadata?.userId && session?.metadata?.packageId)
                throw new common_1.ServiceUnavailableException("Pedido en proceso de registro; Stripe debe reintentar el webhook");
            return { received: true };
        }
        if (expectedUserId && pending.userId !== expectedUserId)
            throw new common_1.BadRequestException("No se ha encontrado el pedido de este usuario");
        const expectedPack = PACKAGES.find(pack => pack.id === pending.packageId);
        if (!expectedPack || session.status !== "complete" || session.payment_status !== "paid" || session.currency !== "eur" || Number(session.amount_total) !== expectedPack.priceCents ||
            String(session.metadata?.userId) !== pending.userId || String(session.metadata?.packageId) !== pending.packageId ||
            Number(session.metadata?.coins) !== pending.coins)
            throw new common_1.BadRequestException("Stripe no confirma un pago válido para este pedido");
        if (pending.status === "paid")
            return { success: true, credited: false, balance: (await this.ensureWallet(pending.userId))?.balance ?? 0 };
        await this.ensureWallet(pending.userId);
        const credit = await this.wallets.updateOne({ userId: pending.userId, processedPayments: { $ne: session.id } }, { $inc: { balance: pending.coins }, $addToSet: { processedPayments: session.id } });
        await this.txs.updateOne({ userId: pending.userId, type: "credit", reference: session.id }, { $setOnInsert: { userId: pending.userId, type: "credit", amount: pending.coins, reason: `Compra de ${pending.packageId} NC`, reference: session.id } }, { upsert: true });
        await this.orders.updateOne({ _id: pending._id, status: "pending" }, { $set: { status: "paid" } });
        const wallet = await this.wallets.findOne({ userId: pending.userId });
        if (credit.modifiedCount === 1) {
            void this.notifyPurchase(pending.userId, {
                item: `${pending.coins} Nexora Coins (${expectedPack.name})`,
                total: `${(expectedPack.priceCents / 100).toFixed(2)} €`,
                method: "Stripe",
                reference: session.id,
            });
        }
        return { success: true, credited: credit.modifiedCount === 1, balance: wallet?.balance ?? 0 };
    }
    async confirmCheckout(userId, sessionId) {
        const key = process.env.STRIPE_SECRET_KEY;
        if (!key)
            throw new common_1.ServiceUnavailableException("Pagos no configurados");
        const response = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`, { headers: { Authorization: `Bearer ${key}` } });
        const session = await response.json().catch(() => ({}));
        if (!response.ok)
            throw new common_1.BadRequestException("No se ha podido verificar el pago con Stripe");
        return this.creditPaidSession(session, userId);
    }
    async stripeWebhook(raw, signature) {
        const secret = process.env.STRIPE_WEBHOOK_SECRET;
        if (!secret || !signature || !raw)
            throw new common_1.BadRequestException("Webhook no configurat");
        const parts = signature.split(",").map(x => x.trim());
        const timestamp = parts.find(x => x.startsWith("t="))?.slice(2);
        const candidates = parts.filter(x => x.startsWith("v1=")).map(x => x.slice(3));
        if (!timestamp || candidates.length === 0 || Math.abs(Math.floor(Date.now() / 1000) - Number(timestamp)) > 300) {
            throw new common_1.BadRequestException("Signatura invàlida o caducada");
        }
        const expected = Buffer.from((0, crypto_1.createHmac)("sha256", secret).update(`${timestamp}.${raw.toString("utf8")}`).digest("hex"));
        const valid = candidates.some(candidate => {
            const received = Buffer.from(candidate);
            return received.length === expected.length && (0, crypto_1.timingSafeEqual)(expected, received);
        });
        if (!valid)
            throw new common_1.BadRequestException("Signatura invàlida");
        let event;
        try {
            event = JSON.parse(raw.toString("utf8"));
        }
        catch {
            throw new common_1.BadRequestException("Cos del webhook no vàlid");
        }
        if (event.type === "checkout.session.completed") {
            const session = event.data?.object;
            if (session?.payment_status !== "paid")
                return { received: true };
            await this.creditPaidSession(session);
        }
        return { received: true };
    }
};
exports.EconomyService = EconomyService;
exports.EconomyService = EconomyService = EconomyService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(economy_schemas_1.Wallet.name)),
    __param(1, (0, mongoose_1.InjectModel)(economy_schemas_1.EconomyTransaction.name)),
    __param(2, (0, mongoose_1.InjectModel)(economy_schemas_1.StoreProduct.name)),
    __param(3, (0, mongoose_1.InjectModel)(economy_schemas_1.InventoryItem.name)),
    __param(4, (0, mongoose_1.InjectModel)(economy_schemas_1.PaymentOrder.name)),
    __param(5, (0, mongoose_1.InjectModel)(economy_schemas_1.AvatarLoadout.name)),
    __param(6, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mail_service_1.MailService])
], EconomyService);
//# sourceMappingURL=economy.service.js.map