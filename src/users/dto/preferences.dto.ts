import { IsIn } from "class-validator";

export class PreferencesDto {
  @IsIn(["ca", "es", "en", "fr", "de"])
  language!: string;
}
