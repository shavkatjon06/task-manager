import { Injectable } from '@nestjs/common';
import { TaskDto } from './dto/task.dto';

@Injectable()
export class TaskService {
    tasks: TaskDto[];
    constructor() {
        this.tasks = []
    }

    async getAll() {
        return this.tasks
    }

    async getOne(id: string) {
        const task = this.tasks.find(i => i.id === id)
        if (!task) {
            return "Task not found"
        }
        return task
    }

    async createOne(body) {
        const newTask = {
            id: new Date().getTime().toString(),
            ...body
        }
        this.tasks.push(newTask)
        return newTask
    }

    async updateOne(id, body) {
        const index = this.tasks.findIndex(i => i.id === id)
        if (index === -1) {
            return "Task not found"
        }
        this.tasks[index] = { ...this.tasks[index], ...body }
        return this.tasks[index]
    }

    async deleteOne(id) {
        this.tasks = this.tasks.filter(i => i.id !== id)
        return this.tasks
    }
}
