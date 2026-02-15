import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { ApiBearerAuth, ApiTags, ApiOkResponse } from '@nestjs/swagger';
import { UserMeDto } from './dto/user-me.dto';

@ApiTags('Users')
@ApiBearerAuth('JWT-auth') // JWT scheme ismi ile eşleştir
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {

  @Get('me')
  @ApiOkResponse({ type: UserMeDto, description: 'Current user info' })
  getMe(@Req() req): UserMeDto {
    // Swagger req.user tipini göremez; bu yüzden DTO ile dönüyoruz
    return {
      id: req.user.sub,
      email: req.user.email,
      role: req.user.role,
    };
  }
}
