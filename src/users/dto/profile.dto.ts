import { IsBoolean, IsIn, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class ProfileDto {
  @IsOptional() @IsString() @MinLength(2) @MaxLength(32)
  name?: string;

  @IsOptional() @IsString() @MaxLength(180)
  bio?: string;

  @IsOptional() @IsIn(["ca", "es", "en", "fr", "de"])
  language?: string;

  @IsOptional() @IsBoolean()
  publicProfile?: boolean;

  @IsOptional() @IsBoolean()
  showActivity?: boolean;

  @IsOptional() @IsBoolean()
  notificationsEnabled?: boolean;
}
