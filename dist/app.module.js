"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const auth_module_1 = require("./auth/auth.module");
const games_module_1 = require("./games/games.module");
const users_module_1 = require("./users/users.module");
const economy_module_1 = require("./economy/economy.module");
const health_controller_1 = require("./health.controller");
const mail_module_1 = require("./mail/mail.module");
const contact_module_1 = require("./contact/contact.module");
const community_module_1 = require("./community/community.module");
const missions_module_1 = require("./missions/missions.module");
const DEFAULT_MONGODB_URI = "mongodb://127.0.0.1:27017/nexora_arcadia";
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: [".env"],
            }),
            mongoose_1.MongooseModule.forRootAsync({
                inject: [config_1.ConfigService],
                useFactory: (config) => {
                    const logger = new common_1.Logger("MongoDB");
                    return {
                        uri: config.get("MONGODB_URI") || DEFAULT_MONGODB_URI,
                        serverSelectionTimeoutMS: 5000,
                        retryAttempts: 3,
                        retryDelay: 2000,
                        connectionFactory: (connection) => {
                            connection.on("connected", () => logger.log("Conectado"));
                            connection.on("disconnected", () => logger.warn("Desconectado"));
                            connection.on("error", (error) => logger.error(`Error: ${error.message}`));
                            return connection;
                        },
                    };
                },
            }),
            mail_module_1.MailModule,
            auth_module_1.AuthModule,
            games_module_1.GamesModule,
            users_module_1.UsersModule,
            economy_module_1.EconomyModule,
            contact_module_1.ContactModule,
            community_module_1.CommunityModule,
            missions_module_1.MissionsModule,
        ],
        controllers: [health_controller_1.HealthController],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map