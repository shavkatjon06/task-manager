import { IsBoolean, IsNotEmpty, IsString } from 'class-validator'

export class TaskDto {
    @IsString()
    @IsNotEmpty()
    id: string

    @IsString()
    @IsNotEmpty()
    title: string

    @IsBoolean()
    @IsNotEmpty()
    completed: boolean
}