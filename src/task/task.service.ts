import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Task, TaskDocument } from './schema/task.schema';
import { Model, Types } from 'mongoose';

@Injectable()
export class TaskService {
    constructor(@InjectModel(Task.name) private taskModel: Model<TaskDocument>) { }

    async getAll() {
        return this.taskModel.find()
    }

    async getOne(id: string) {
        const task = this.taskModel.findById(id)
        if (!task) {
            return "Task not found"
        }
        return task
    }

    async createOne(body) {
        return await this.taskModel.create(body)
    }

    async updateOne(id, body) {
        return await this.taskModel.findByIdAndUpdate(id, body, { new: true })
    }

    async deleteOne(id) {
        return await this.taskModel.findByIdAndDelete(id)
    }
}
