import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  ParseIntPipe,
  Inject,
  UseGuards,
} from '@nestjs/common';
import {
  CreateUserUseCase,
  CreateUserCommand,
} from '../../application/use-cases/user/create-user.use-case';
import { CreateUserDto } from '../dto/create-user.dto';
import { UserRepositoryPort } from '../../domain/ports/user.repository.port';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { ApiResponse } from '../../common/dto/api-response.dto';

@Controller('users')
export class UserController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    @Inject('UserRepositoryPort')
    private readonly userRepository: UserRepositoryPort,
  ) {}

  @Post()
  async createUser(@Body() createUserDto: CreateUserDto): Promise<ApiResponse> {
    const command: CreateUserCommand = {
      name: createUserDto.name,
      email: createUserDto.email,
      password: createUserDto.password,
      phoneNumber: createUserDto.phoneNumber,
      role: createUserDto.role,
    };

    const result = await this.createUserUseCase.execute(command);
    return ApiResponse.success(result, 'User created successfully');
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async getUser(@Param('id', ParseIntPipe) id: number): Promise<ApiResponse> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      return ApiResponse.error('User not found');
    }
    return ApiResponse.success(user, 'User retrieved successfully');
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  async getAllUsers(): Promise<ApiResponse> {
    const users = await this.userRepository.findAll();
    return ApiResponse.success(users, 'Users retrieved successfully');
  }
}
