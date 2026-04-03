import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type AuthDocument = Auth & Document

@Schema({
    collection: 'users',
    timestamps: true
})
export class Auth {
    @Prop({ required: true })
    username: string

    @Prop({ required: true })
    password: string
}

export const AuthSchema = SchemaFactory.createForClass(Auth)