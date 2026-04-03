import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, Req, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TaskService } from './task.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('task')
export class TaskController {
    constructor(private readonly taskService: TaskService) { }

    @HttpCode(200)
    @Get()
    @UseGuards(AuthGuard('jwt'))
    async getAll(@Req() req) {
        const { userId } = req.user
        return this.taskService.getAll(userId)
    }

    @HttpCode(200)
    @Get(':id')
    @UseGuards(AuthGuard('jwt'))
    async getOne(@Param('id') id: string, @Req() req) {
        const { userId } = req.user
        const data = await this.taskService.getOne(userId, id)
        return data
    }

    @HttpCode(201)
    @Post()
    @UseGuards(AuthGuard('jwt'))
    @UsePipes(ValidationPipe)
    async createOne(@Body() body: CreateTaskDto, @Req() req) {
        const { userId } = req.user
        const data = await this.taskService.createOne(userId, body)
        return data
    }

    @HttpCode(200)
    @Put(':id')
    @UseGuards(AuthGuard('jwt'))
    @UsePipes(ValidationPipe)
    async updateOne(@Param('id') id: string, @Body() body: UpdateTaskDto, @Req() req) {
        const { userId } = req.user
        const data = await this.taskService.updateOne(userId, id, body)
        return data
    }

    @HttpCode(200)
    @Delete(':id')
    @UseGuards(AuthGuard('jwt'))
    async deleteOne(@Param('id') id: string, @Req() req) {
        const { userId } = req.user
        return this.taskService.deleteOne(userId, id)
    }
}
