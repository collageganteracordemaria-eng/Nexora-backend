"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EconomyModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const auth_module_1 = require("../auth/auth.module");
const user_schema_1 = require("../auth/schemas/user.schema");
const economy_controller_1 = require("./economy.controller");
const economy_service_1 = require("./economy.service");
const economy_schemas_1 = require("./economy.schemas");
let EconomyModule = class EconomyModule {
};
exports.EconomyModule = EconomyModule;
exports.EconomyModule = EconomyModule = __decorate([
    (0, common_1.Module)({
        imports: [auth_module_1.AuthModule, mongoose_1.MongooseModule.forFeature([
                { name: economy_schemas_1.Wallet.name, schema: economy_schemas_1.WalletSchema }, { name: economy_schemas_1.EconomyTransaction.name, schema: economy_schemas_1.EconomyTransactionSchema },
                { name: economy_schemas_1.StoreProduct.name, schema: economy_schemas_1.StoreProductSchema }, { name: economy_schemas_1.InventoryItem.name, schema: economy_schemas_1.InventoryItemSchema },
                { name: economy_schemas_1.PaymentOrder.name, schema: economy_schemas_1.PaymentOrderSchema }, { name: economy_schemas_1.AvatarLoadout.name, schema: economy_schemas_1.AvatarLoadoutSchema },
                { name: user_schema_1.User.name, schema: user_schema_1.UserSchema },
            ])],
        controllers: [economy_controller_1.EconomyController], providers: [economy_service_1.EconomyService], exports: [economy_service_1.EconomyService],
    })
], EconomyModule);
//# sourceMappingURL=economy.module.js.map