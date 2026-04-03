import { IsNotEmpty, IsString, MinLength } from "class-validator";

export class RegisterDto {
    @IsString()
    @IsNotEmpty()
    username: string

    @IsNotEmpty()
    @MinLength(6)
    password: string
}