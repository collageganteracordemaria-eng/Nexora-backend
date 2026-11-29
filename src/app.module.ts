import { Logger, Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";

import { AuthModule } from "./auth/auth.module";
import { GamesModule } from "./games/games.module";
import { UsersModule } from "./users/users.module";
import { EconomyModule } from "./economy/economy.module";
import { HealthController } from "./health.controller";
import { MailModule } from "./mail/mail.module";
import { ContactModule } from "./contact/contact.module";
import { CommunityModule } from "./community/community.module";
import { MissionsModule } from "./missions/missions.module";

const DEFAULT_MONGODB_URI = "mongodb://127.0.0.1:27017/nexora_arcadia";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [".env"],
    }),

    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const logger = new Logger("MongoDB");
        return {
          uri: config.get<string>("MONGODB_URI") || DEFAULT_MONGODB_URI,
          // Si Mongo no responde, falla en unos segundos con un mensaje claro
          // (antes se quedaba minutos reintentando y la API ni abría el puerto).
          serverSelectionTimeoutMS: 5000,
          retryAttempts: 3,
          retryDelay: 2000,
          connectionFactory: (connection: any) => {
            connection.on("connected", () => logger.log("Conectado"));
            connection.on("disconnected", () => logger.warn("Desconectado"));
            connection.on("error", (error: Error) => logger.error(`Error: ${error.message}`));
            return connection;
          },
        };
      },
    }),

    MailModule,
    AuthModule,
    GamesModule,
    UsersModule,
    EconomyModule,
    ContactModule,
    CommunityModule,
    MissionsModule,
  ],
  // Antes HealthController no estaba registrado en ningún módulo -> GET /api/health daba 404.
  controllers: [HealthController],
})
export class AppModule {}
