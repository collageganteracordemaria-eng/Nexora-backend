"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GamesModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const auth_module_1 = require("../auth/auth.module");
const economy_module_1 = require("../economy/economy.module");
const games_controller_1 = require("./games.controller");
const games_service_1 = require("./games.service");
const game_schemas_1 = require("./schemas/game.schemas");
let GamesModule = class GamesModule {
};
exports.GamesModule = GamesModule;
exports.GamesModule = GamesModule = __decorate([
    (0, common_1.Module)({
        imports: [auth_module_1.AuthModule, economy_module_1.EconomyModule, mongoose_1.MongooseModule.forFeature([
                { name: game_schemas_1.GameSession.name, schema: game_schemas_1.GameSessionSchema }, { name: game_schemas_1.MemoryStats.name, schema: game_schemas_1.MemoryStatsSchema },
                { name: game_schemas_1.SantesTilesStats.name, schema: game_schemas_1.SantesTilesStatsSchema }, { name: game_schemas_1.GegantsRunnerStats.name, schema: game_schemas_1.GegantsRunnerStatsSchema },
                { name: game_schemas_1.PlayerGameProgress.name, schema: game_schemas_1.PlayerGameProgressSchema },
            ])],
        controllers: [games_controller_1.GamesController], providers: [games_service_1.GamesService],
    })
], GamesModule);
//# sourceMappingURL=games.module.js.map