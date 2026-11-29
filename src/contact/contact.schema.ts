import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

@Schema({ timestamps: true })
export class ContactMessage {
  @Prop() userId?: string;
  @Prop({ required: true, trim: true, maxlength: 60 }) name!: string;
  @Prop({ required: true, trim: true, lowercase: true, maxlength: 254 }) email!: string;
  @Prop({ required: true, default: "otro" }) topic!: string;
  @Prop({ required: true, maxlength: 3000 }) message!: string;
  @Prop() ip?: string;
  @Prop({ default: false }) emailed!: boolean;
  @Prop({ default: "new" }) status!: string;
}
export const ContactMessageSchema = SchemaFactory.createForClass(ContactMessage);
