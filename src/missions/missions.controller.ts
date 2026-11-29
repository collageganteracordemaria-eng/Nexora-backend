import { Body, Controller, Get, Post, Req, UseGuards } from "@nestjs/common";
import { IsString, MaxLength } from "class-validator";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { MissionsService } from "./missions.service";

class ClaimDto { @IsString() @MaxLength(60) id!: string; }

@Controller("missions")
export class MissionsController {
  constructor(private readonly missions: MissionsService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  catalog() { return this.missions.catalog(); }

  @UseGuards(JwtAuthGuard)
  @Get("me")
  mine(@Req() req: any) { return this.missions.mine(req.user.sub); }

  @UseGuards(JwtAuthGuard)
  @Post("claim")
  claim(@Req() req: any, @Body() dto: ClaimDto) { return this.missions.claim(req.user.sub, dto.id); }
}
