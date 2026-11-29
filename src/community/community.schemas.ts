import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types } from "mongoose";

export const FORUM_CATEGORIES = ["general", "preguntas", "santes-tiles", "gegants-runner", "gegants-bros", "ideas", "presumir"] as const;

@Schema({ timestamps: true })
export class ForumPost {
  @Prop({ type: Types.ObjectId, required: true, index: true }) authorId!: Types.ObjectId;
  @Prop({ required: true }) authorName!: string;
  @Prop({ default: "🦊" }) authorAvatar!: string;
  @Prop({ default: false }) official!: boolean;
  @Prop({ required: true, enum: FORUM_CATEGORIES, index: true }) category!: string;
  @Prop({ required: true, trim: true, maxlength: 140 }) title!: string;
  @Prop({ required: true, trim: true, maxlength: 5000 }) body!: string;
  @Prop({ type: [String], default: [] }) likes!: string[];
  @Prop({ default: 0, index: true }) likeCount!: number;
  @Prop({ default: 0 }) replyCount!: number;
  @Prop({ default: false, index: true }) pinned!: boolean;
  @Prop({ default: () => new Date(), index: true }) lastActivityAt!: Date;
}
export const ForumPostSchema = SchemaFactory.createForClass(ForumPost);
ForumPostSchema.index({ title: "text", body: "text" });

@Schema({ timestamps: true })
export class ForumReply {
  @Prop({ type: Types.ObjectId, required: true, index: true }) postId!: Types.ObjectId;
  @Prop({ type: Types.ObjectId, required: true, index: true }) authorId!: Types.ObjectId;
  @Prop({ required: true }) authorName!: string;
  @Prop({ default: "🦊" }) authorAvatar!: string;
  @Prop({ default: false }) official!: boolean;
  @Prop({ required: true, trim: true, maxlength: 3000 }) body!: string;
}
export const ForumReplySchema = SchemaFactory.createForClass(ForumReply);
