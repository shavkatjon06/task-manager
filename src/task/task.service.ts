import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Task, TaskDocument } from './schema/task.schema';
import { Model } from 'mongoose';

@Injectable()
export class TaskService {
    constructor(@InjectModel(Task.name) private taskModel: Model<TaskDocument>) { }

    async getAll(userId) {
        return this.taskModel.find({ user: userId })
    }

    async getOne(userId, id: string) {
        const task = await this.taskModel.findOne({ _id: id, user: userId })
        if (!task) {
            return "Task not found"
        }
        return task
    }

    async createOne(userId, body) {
        return await this.taskModel.create({
            ...body,
            user: userId
        })
    }

    async updateOne(userId, id, body) {
        const task = await this.taskModel.findOneAndUpdate({ _id: id, user: userId }, body, { new: true })
        if (!task) {
            throw new NotFoundException("Task not found")
        }
        return task
    }

    async deleteOne(userId, id) {
        const task = await this.taskModel.findOneAndDelete({ _id: id, user: userId })
        if (!task) {
            throw new NotFoundException("Task not found")
        }
        return task
    }
}
