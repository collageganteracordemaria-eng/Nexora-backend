import { Body, Controller, Delete, Get, Param, Post, Query, Req, UseGuards } from "@nestjs/common";
import { Transform } from "class-transformer";
import { IsIn, IsString, MaxLength, MinLength } from "class-validator";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { CommunityService } from "./community.service";
import { FORUM_CATEGORIES } from "./community.schemas";

const trim = ({ value }: { value: unknown }) => (typeof value === "string" ? value.trim() : value);

export class CreatePostDto {
  @IsIn(FORUM_CATEGORIES as unknown as string[]) category!: string;
  @Transform(trim) @IsString() @MinLength(4, { message: "El título es demasiado corto" }) @MaxLength(140) title!: string;
  @Transform(trim) @IsString() @MinLength(5, { message: "Escribe un poco más" }) @MaxLength(5000) body!: string;
}

export class CreateReplyDto {
  @Transform(trim) @IsString() @MinLength(2, { message: "Escribe un poco más" }) @MaxLength(3000) body!: string;
}

@Controller("community")
export class CommunityController {
  constructor(private readonly community: CommunityService) {}

  @UseGuards(JwtAuthGuard)
  @Get("posts")
  list(@Query() q: any, @Req() req: any) {
    return this.community.list(q, req.user?.sub);
  }

  @UseGuards(JwtAuthGuard)
  @Get("stats")
  stats() { return this.community.stats(); }

  @UseGuards(JwtAuthGuard)
  @Get("posts/:id")
  one(@Param("id") id: string, @Req() req: any) { return this.community.get(id, req.user?.sub); }

  @UseGuards(JwtAuthGuard)
  @Post("posts")
  create(@Body() dto: CreatePostDto, @Req() req: any) { return this.community.create(req.user.sub, dto); }

  @UseGuards(JwtAuthGuard)
  @Post("posts/:id/replies")
  reply(@Param("id") id: string, @Body() dto: CreateReplyDto, @Req() req: any) { return this.community.reply(req.user.sub, id, dto.body); }

  @UseGuards(JwtAuthGuard)
  @Post("posts/:id/like")
  like(@Param("id") id: string, @Req() req: any) { return this.community.toggleLike(req.user.sub, id); }

  @UseGuards(JwtAuthGuard)
  @Delete("posts/:id")
  removePost(@Param("id") id: string, @Req() req: any) { return this.community.removePost(req.user.sub, id); }

  @UseGuards(JwtAuthGuard)
  @Delete("replies/:id")
  removeReply(@Param("id") id: string, @Req() req: any) { return this.community.removeReply(req.user.sub, id); }
}
