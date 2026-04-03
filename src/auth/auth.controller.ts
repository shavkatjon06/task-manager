import { Body, Controller, HttpCode, Post, UsePipes, ValidationPipe } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @HttpCode(200)
  @Post('/register')
  @UsePipes(ValidationPipe)
  async register(@Body() body: RegisterDto) {
    const data = await this.authService.register(body)
    return data
  }

  @HttpCode(200)
  @Post('/login')
  @UsePipes(ValidationPipe)
  async login(@Body() body: LoginDto) {
    const data = await this.authService.login(body)
    return data
  }
}
