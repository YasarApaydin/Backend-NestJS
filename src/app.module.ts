import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';

import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { MediaModule } from './modules/media/media.module';

@Module({
  imports: [
  ConfigModule.forRoot({
    isGlobal: true,
  }),
  DatabaseModule,
  AuthModule,
  UsersModule,
  MediaModule,
  ],
  controllers: [AppController],
 
})
export class AppModule {}
