import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
export type UserDocument = HydratedDocument<User>;
@Schema({ timestamps: true })
export class User {
 @Prop({ required: true, trim: true, maxlength: 32 }) name!: string;
 @Prop({ required: true, unique: true, lowercase: true, trim: true }) email!: string;
 @Prop({ required: true, select: false }) password!: string;
 @Prop({ default: "player" }) role!: string;
 @Prop({ default: "🦊" }) avatar!: string;
 @Prop({ default: "" }) profileAvatarUrl!: string;
 @Prop({ default: "" }) profileAvatarSku!: string;
 @Prop({ default: 0 }) xp!: number;
 @Prop({ default: 1 }) level!: number;
 @Prop({ default: "ca", enum: ["ca", "es", "en", "fr", "de"] }) language!: string;
 @Prop({ default: "", maxlength: 180 }) bio!: string;
 @Prop({ default: true }) publicProfile!: boolean;
 @Prop({ default: true }) showActivity!: boolean;
 @Prop({ default: true }) notificationsEnabled!: boolean;
 @Prop({ default: false }) isBanned!: boolean;
 @Prop({ select: false }) resetTokenHash?: string;
 @Prop({ select: false }) resetCodeHash?: string;
 @Prop({ select: false }) resetCodeExpires?: Date;
 @Prop({ select: false, default: 0 }) resetCodeAttempts?: number;
 @Prop({ select: false }) resetTokenExpires?: Date;
 @Prop({ type: [String], default: [], select: false }) knownDevices!: string[];
 @Prop() lastLoginAt?: Date;
 @Prop({ default: 0 }) failedLogins!: number;
 @Prop() lockUntil?: Date;
 @Prop({ default: 0 }) tokenVersion!: number;
}
export const UserSchema = SchemaFactory.createForClass(User);
