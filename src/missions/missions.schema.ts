import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

@Schema({ timestamps: true })
export class MissionClaim {
  @Prop({ required: true, index: true }) userId!: string;
  @Prop({ required: true }) missionId!: string;
  @Prop({ required: true }) coins!: number;
}
export const MissionClaimSchema = SchemaFactory.createForClass(MissionClaim);
MissionClaimSchema.index({ userId: 1, missionId: 1 }, { unique: true });
