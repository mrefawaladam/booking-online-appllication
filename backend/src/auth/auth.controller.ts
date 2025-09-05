import {
  Controller,
  Post,
  Body,
  UseGuards,
  Get,
  Request,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import {
  LoginDto,
  RegisterDto,
  AuthResponseDto,
} from '../interfaces/dto/auth.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { ApiResponse } from '../common/dto/api-response.dto';
import { User } from '../domain/entities/user.entity';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(
    @Body() loginDto: LoginDto,
  ): Promise<ApiResponse<AuthResponseDto>> {
    const result = await this.authService.login(loginDto);
    return ApiResponse.success(result, 'Login successful');
  }

  @Post('register')
  async register(
    @Body() registerDto: RegisterDto,
  ): Promise<ApiResponse<AuthResponseDto>> {
    const result = await this.authService.register(registerDto);
    return ApiResponse.success(result, 'Registration successful');
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req: { user: User }): ApiResponse<Partial<User>> {
    const user = req.user;
    return ApiResponse.success(
      {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      'Profile retrieved successfully',
    );
  }
}
