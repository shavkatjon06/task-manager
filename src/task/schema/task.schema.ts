import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";

export type TaskDocument = Task & Document

@Schema({
    collection: "tasks",
    timestamps: true
})
export class Task {
    @Prop({ required: true })
    title: string

    @Prop({ default: false })
    completed: boolean

    @Prop({ type: Types.ObjectId, ref: 'Auth', required: true })
    user: Types.ObjectId
}

export const TaskSchema = SchemaFactory.createForClass(Task)