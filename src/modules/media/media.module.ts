// src/modules/media/media.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MediaController } from './media.controller';
import { MediaService } from './media.service';
import { Media, MediaSchema } from './schemas/media.schema';
import { JwtModule } from '@nestjs/jwt';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { UsersModule } from '../users/users.module'; // ← ekle

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Media.name, schema: MediaSchema }]),
    JwtModule.register({}), // JWT servis
    UsersModule, // ← UsersService burada sağlanacak
  ],
  controllers: [MediaController],
  providers: [MediaService, JwtAuthGuard], // Guard provider olarak ekle
})
export class MediaModule {}
