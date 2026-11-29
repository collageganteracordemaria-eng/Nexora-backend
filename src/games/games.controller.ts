import { Body, Controller, Get, Post, Req, UseGuards } from "@nestjs/common";
import { IsNumber, IsObject, IsOptional, IsString, Max, MaxLength, Min } from "class-validator";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { OptionalJwtAuthGuard } from "../auth/optional-jwt-auth.guard";
import { GamesService } from "./games.service";

class SubmitScoreDto {
  @IsString()
  @MaxLength(60)
  gameSlug!: string;

  // Los juegos mandan puntuaciones con decimales (p. ej. 1234.7). Antes @IsInt() las
  // rechazaba con 400 y la partida se perdía en silencio; el servicio las redondea.
  @IsNumber({ allowNaN: false, allowInfinity: false })
  @Min(0)
  @Max(100000000)
  score!: number;

  @IsOptional()
  @IsNumber({ allowNaN: false, allowInfinity: false })
  @Min(0)
  @Max(86400000)
  durationMs?: number;

  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;
}

@Controller("games")
export class GamesController {
  constructor(private readonly games: GamesService) {}

  @Get("catalog")
  catalog() {
    return this.games.catalog();
  }

  @UseGuards(OptionalJwtAuthGuard)
  @Post("sessions")
  submit(@Body() dto: SubmitScoreDto, @Req() req: any) {
    return this.games.submit(dto, req.user?.sub);
  }

  @UseGuards(JwtAuthGuard)
  @Get("me/missions")
  missions(@Req() req: any) {
    return this.games.missions(req.user.sub);
  }

  @UseGuards(JwtAuthGuard)
  @Get("me/stats")
  stats(@Req() req: any) {
    return this.games.stats(req.user.sub);
  }

  @UseGuards(JwtAuthGuard)
  @Get("leaderboard")
  leaderboard() {
    return this.games.leaderboard();
  }

  @UseGuards(JwtAuthGuard)
  @Get("me/santes-tiles")
  santes(@Req() req: any) {
    return this.games.santes(req.user.sub);
  }
}
