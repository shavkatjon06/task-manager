import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, UsePipes, ValidationPipe } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TaskService } from './task.service';

@Controller('task')
export class TaskController {
    constructor(private readonly taskService: TaskService) { }

    @HttpCode(200)
    @Get()
    async getAll() {
        return this.taskService.getAll()
    }

    @HttpCode(200)
    @Get(':id')
    async getOne(@Param('id') id: string) {
        const data = await this.taskService.getOne(id)
        return data
    }

    @HttpCode(201)
    @Post()
    @UsePipes(ValidationPipe)
    async createOne(@Body() body: CreateTaskDto) {
        const data = await this.taskService.createOne(body)
        return data
    }

    @HttpCode(200)
    @Put(':id')
    @UsePipes(ValidationPipe)
    async updateOne(@Param('id') id: string, @Body() body: UpdateTaskDto) {
        const data = await this.taskService.updateOne(id, body)
        return data
    }

    @HttpCode(200)
    @Delete(':id')
    async deleteOne(@Param('id') id: string) {
        return this.taskService.deleteOne(id)
    }
}
