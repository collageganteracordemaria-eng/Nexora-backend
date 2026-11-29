import { Body, Controller, Get, Patch, Req, UseGuards, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { User } from "../auth/schemas/user.schema";
import { PreferencesDto } from "./dto/preferences.dto";
import { ProfileDto } from "./dto/profile.dto";

@Controller("users")
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(@InjectModel(User.name) private readonly users: Model<User>) {}

  @Patch("preferences")
  async preferences(@Req() req: any, @Body() dto: PreferencesDto) {
    await this.users.updateOne({ _id: req.user.sub }, { $set: { language: dto.language } });
    return { language: dto.language };
  }

  @Patch("profile")
  async updateProfile(@Req() req: any, @Body() dto: ProfileDto) {
    const update = Object.fromEntries(Object.entries(dto).filter(([, value]) => value !== undefined));
    const user: any = await this.users.findByIdAndUpdate(
      req.user.sub,
      { $set: update },
      { new: true, runValidators: true },
    ).select("name email avatar profileAvatarUrl profileAvatarSku xp level language bio publicProfile showActivity notificationsEnabled createdAt").lean();
    if (!user) throw new NotFoundException("Usuario no encontrado");
    return {
      id: user._id.toString(), name: user.name, email: user.email, avatar: user.avatar, profileAvatarUrl: user.profileAvatarUrl ?? "", profileAvatarSku: user.profileAvatarSku ?? "",
      xp: user.xp, level: user.level, language: user.language, bio: user.bio ?? "",
      publicProfile: user.publicProfile ?? true, showActivity: user.showActivity ?? true,
      notificationsEnabled: user.notificationsEnabled ?? true, createdAt: user.createdAt,
    };
  }

  @Get("me")
  async me(@Req() req: any) {
    const user: any = await this.users
      .findById(req.user.sub)
      .select("name email avatar profileAvatarUrl profileAvatarSku xp level language bio publicProfile showActivity notificationsEnabled createdAt")
      .lean();
    if (!user) throw new NotFoundException("Usuario no encontrado");
    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      avatar: user.avatar, profileAvatarUrl: user.profileAvatarUrl ?? "", profileAvatarSku: user.profileAvatarSku ?? "",
      xp: user.xp,
      level: user.level,
      language: user.language,
      bio: user.bio ?? "",
      publicProfile: user.publicProfile ?? true,
      showActivity: user.showActivity ?? true,
      notificationsEnabled: user.notificationsEnabled ?? true,
      createdAt: user.createdAt,
    };
  }
}
