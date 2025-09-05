import { Injectable, Inject } from '@nestjs/common';
import { UserRepositoryPort } from '../../../domain/ports/user.repository.port';
import { User, UserRole } from '../../../domain/entities/user.entity';
import { Email } from '../../../domain/value-objects/email.vo';
import { PhoneNumber } from '../../../domain/value-objects/phone.vo';

export interface CreateUserCommand {
  name: string;
  email: string;
  password: string;
  phoneNumber?: string;
  role?: UserRole;
}

export interface CreateUserResult {
  id: number;
  name: string;
  email: string;
  role: string;
  created_at: Date;
}

@Injectable()
export class CreateUserUseCase {
  constructor(
    @Inject('UserRepositoryPort')
    private readonly userRepository: UserRepositoryPort,
  ) {}

  async execute(command: CreateUserCommand): Promise<CreateUserResult> {
    // Validate email format
    const email = new Email(command.email);

    // Check if user already exists
    const existingUser = await this.userRepository.findByEmail(
      email.getValue(),
    );
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Create user entity
    const user = new User();
    user.name = command.name;
    user.email = email.getValue();
    user.password_hash = command.password; // In real app, hash this password
    user.phone_number = command.phoneNumber
      ? new PhoneNumber(command.phoneNumber).getValue()
      : '';
    user.role = command.role || UserRole.CUSTOMER;

    // Save user
    const savedUser = await this.userRepository.save(user);

    return {
      id: savedUser.id,
      name: savedUser.name,
      email: savedUser.email,
      role: savedUser.role,
      created_at: savedUser.created_at,
    };
  }
}
