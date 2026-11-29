import { Transform } from "class-transformer";
import { IsEmail, IsString, MinLength, MaxLength, Matches, IsOptional } from "class-validator";

// Se aplica ANTES de validar: " Test@Example.com " -> "test@example.com".
// Antes, un espacio al final del correo daba "email must be an email".
const normalizeEmail = ({ value }: { value: unknown }) =>
  typeof value === "string" ? value.trim().toLowerCase() : value;

const trim = ({ value }: { value: unknown }) =>
  typeof value === "string" ? value.trim() : value;

export class RegisterDto {
  @Transform(trim)
  @IsString()
  @MinLength(2)
  @MaxLength(32)
  name!: string;

  @Transform(normalizeEmail)
  @IsEmail()
  @MaxLength(254)
  email!: string;

  @IsString()
  @MinLength(10, { message: "La contraseña debe tener al menos 10 caracteres" })
  @MaxLength(72)
  @Matches(/^(?=.*[A-Za-z])(?=.*\d).+$/, { message: "La contraseña debe incluir letras y números" })
  password!: string;
}

export class LoginDto {
  @Transform(normalizeEmail)
  @IsEmail()
  @MaxLength(254)
  email!: string;

  // En el login NO se exige longitud mínima: una contraseña incorrecta debe dar
  // 401 "Correo o contraseña incorrectos", no un 400 de validación.
  @IsString()
  @MinLength(1)
  @MaxLength(128)
  password!: string;
}

export class ForgotPasswordDto {
  @Transform(normalizeEmail)
  @IsEmail()
  @MaxLength(254)
  email!: string;
}

export class ResetPasswordDto {
  /** Enlace del correo de «acceso a tu cuenta». */
  @IsOptional()
  @IsString()
  @MinLength(20)
  @MaxLength(200)
  token?: string;

  /** Flujo «he olvidado la contraseña»: correo + código de 6 dígitos recibido por email. */
  @IsOptional()
  @Transform(normalizeEmail)
  @IsEmail()
  email?: string;

  @IsOptional()
  @Matches(/^\d{6}$/, { message: "El código tiene 6 dígitos" })
  code?: string;

  @IsString()
  @MinLength(10, { message: "La contraseña debe tener al menos 10 caracteres" })
  @MaxLength(72)
  @Matches(/^(?=.*[A-Za-z])(?=.*\d).+$/, { message: "La contraseña debe incluir letras y números" })
  password!: string;
}
