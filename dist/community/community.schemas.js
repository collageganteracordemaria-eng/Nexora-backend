"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ForumReplySchema = exports.ForumReply = exports.ForumPostSchema = exports.ForumPost = exports.FORUM_CATEGORIES = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
exports.FORUM_CATEGORIES = ["general", "preguntas", "santes-tiles", "gegants-runner", "gegants-bros", "ideas", "presumir"];
let ForumPost = class ForumPost {
};
exports.ForumPost = ForumPost;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, required: true, index: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], ForumPost.prototype, "authorId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], ForumPost.prototype, "authorName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: "🦊" }),
    __metadata("design:type", String)
], ForumPost.prototype, "authorAvatar", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], ForumPost.prototype, "official", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, enum: exports.FORUM_CATEGORIES, index: true }),
    __metadata("design:type", String)
], ForumPost.prototype, "category", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true, maxlength: 140 }),
    __metadata("design:type", String)
], ForumPost.prototype, "title", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true, maxlength: 5000 }),
    __metadata("design:type", String)
], ForumPost.prototype, "body", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [String], default: [] }),
    __metadata("design:type", Array)
], ForumPost.prototype, "likes", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0, index: true }),
    __metadata("design:type", Number)
], ForumPost.prototype, "likeCount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], ForumPost.prototype, "replyCount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false, index: true }),
    __metadata("design:type", Boolean)
], ForumPost.prototype, "pinned", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: () => new Date(), index: true }),
    __metadata("design:type", Date)
], ForumPost.prototype, "lastActivityAt", void 0);
exports.ForumPost = ForumPost = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], ForumPost);
exports.ForumPostSchema = mongoose_1.SchemaFactory.createForClass(ForumPost);
exports.ForumPostSchema.index({ title: "text", body: "text" });
let ForumReply = class ForumReply {
};
exports.ForumReply = ForumReply;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, required: true, index: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], ForumReply.prototype, "postId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, required: true, index: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], ForumReply.prototype, "authorId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], ForumReply.prototype, "authorName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: "🦊" }),
    __metadata("design:type", String)
], ForumReply.prototype, "authorAvatar", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], ForumReply.prototype, "official", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true, maxlength: 3000 }),
    __metadata("design:type", String)
], ForumReply.prototype, "body", void 0);
exports.ForumReply = ForumReply = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], ForumReply);
exports.ForumReplySchema = mongoose_1.SchemaFactory.createForClass(ForumReply);
//# sourceMappingURL=community.schemas.js.map