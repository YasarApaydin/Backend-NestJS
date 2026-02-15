import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';
export class UserMeDto {
    @IsString()
  @ApiProperty({ description: 'User ID' })
  id: string;

  @ApiProperty({ description: 'Email address' })
  email: string;

  @ApiProperty({ description: 'Role', enum: ['user', 'admin'] })
  role: 'user' | 'admin';
}
