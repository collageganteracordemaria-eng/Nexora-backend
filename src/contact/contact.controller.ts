import { Body, Controller, Post, Req, UseGuards } from "@nestjs/common";
import { Transform } from "class-transformer";
import { IsEmail, IsIn, IsOptional, IsString, MaxLength, MinLength } from "class-validator";
import { OptionalJwtAuthGuard } from "../auth/optional-jwt-auth.guard";
import { ContactService } from "./contact.service";
import { getClientInfo } from "../common/client-info";

const trim = ({ value }: { value: unknown }) => (typeof value === "string" ? value.trim() : value);
const email = ({ value }: { value: unknown }) => (typeof value === "string" ? value.trim().toLowerCase() : value);

export const CONTACT_TOPICS = ["soporte", "compra", "bug", "sugerencia", "colaboracion", "otro"] as const;

export class ContactDto {
  @Transform(trim) @IsString() @MinLength(2) @MaxLength(60) name!: string;
  @Transform(email) @IsEmail() @MaxLength(254) email!: string;
  @IsIn(CONTACT_TOPICS as unknown as string[]) topic!: string;
  @Transform(trim) @IsString() @MinLength(10, { message: "El mensaje es demasiado corto" }) @MaxLength(3000) message!: string;
  /** Campo trampa anti-bots: las personas no lo ven ni lo rellenan. */
  @IsOptional() @IsString() @MaxLength(200) website?: string;
}

@Controller("contact")
export class ContactController {
  constructor(private readonly contact: ContactService) {}

  @UseGuards(OptionalJwtAuthGuard)
  @Post()
  send(@Body() dto: ContactDto, @Req() req: any) {
    return this.contact.send(dto, getClientInfo(req).ip, req.user?.sub);
  }
}
