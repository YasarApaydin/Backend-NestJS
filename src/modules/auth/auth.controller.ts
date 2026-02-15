import { Body, Controller, Post, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshDto } from './dto/refresh.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {

  constructor(private authService: AuthService) {}

  @Post('register')
  async register(@Body() dto: RegisterDto) {
    return this.authService.register(dto.email, dto.password);
  }

  @Post('refresh')
  refresh(@Body() dto: RefreshDto) {
  return this.authService.refresh(dto.refreshToken);
}

  @Post('login')
  async login(@Body() dto: LoginDto) {

    const user = await this.authService.validateUser(dto.email, dto.password);

    if (!user) throw new UnauthorizedException('Invalid credentials');

    return this.authService.login(user);
  }

}
