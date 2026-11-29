"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MissionsModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const auth_module_1 = require("../auth/auth.module");
const economy_module_1 = require("../economy/economy.module");
const user_schema_1 = require("../auth/schemas/user.schema");
const game_schemas_1 = require("../games/schemas/game.schemas");
const community_schemas_1 = require("../community/community.schemas");
const economy_schemas_1 = require("../economy/economy.schemas");
const contact_schema_1 = require("../contact/contact.schema");
const missions_schema_1 = require("./missions.schema");
const missions_controller_1 = require("./missions.controller");
const missions_service_1 = require("./missions.service");
let MissionsModule = class MissionsModule {
};
exports.MissionsModule = MissionsModule;
exports.MissionsModule = MissionsModule = __decorate([
    (0, common_1.Module)({
        imports: [auth_module_1.AuthModule, economy_module_1.EconomyModule, mongoose_1.MongooseModule.forFeature([
                { name: missions_schema_1.MissionClaim.name, schema: missions_schema_1.MissionClaimSchema }, { name: user_schema_1.User.name, schema: user_schema_1.UserSchema },
                { name: game_schemas_1.GameSession.name, schema: game_schemas_1.GameSessionSchema }, { name: game_schemas_1.PlayerGameProgress.name, schema: game_schemas_1.PlayerGameProgressSchema },
                { name: community_schemas_1.ForumPost.name, schema: community_schemas_1.ForumPostSchema }, { name: community_schemas_1.ForumReply.name, schema: community_schemas_1.ForumReplySchema },
                { name: economy_schemas_1.EconomyTransaction.name, schema: economy_schemas_1.EconomyTransactionSchema }, { name: economy_schemas_1.PaymentOrder.name, schema: economy_schemas_1.PaymentOrderSchema },
                { name: contact_schema_1.ContactMessage.name, schema: contact_schema_1.ContactMessageSchema },
            ])],
        controllers: [missions_controller_1.MissionsController],
        providers: [missions_service_1.MissionsService],
    })
], MissionsModule);
//# sourceMappingURL=missions.module.js.map