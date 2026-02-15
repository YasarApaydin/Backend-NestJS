import {
  Controller,
  Post,
  Get,
  Delete,
  Param,
  UploadedFile,
  UseInterceptors,
  UseGuards,
  Req,
  Body,
  Res,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { MediaService } from './media.service';
import { multerConfig } from './multer.config';
import { UpdatePermissionDto } from './dto/update-permission.dto';
import { createReadStream } from 'fs';
import { ApiBody, ApiBearerAuth, ApiConsumes, ApiTags, ApiUnauthorizedResponse, ApiForbiddenResponse, ApiNotFoundResponse } from '@nestjs/swagger';

@ApiTags('Media')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard)
@Controller('media')
export class MediaController {
  constructor(private mediaService: MediaService) {}

  @Post('upload')
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @UseInterceptors(FileInterceptor('file', multerConfig))
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  upload(@UploadedFile() file, @Req() req) {
    return this.mediaService.upload(file, req.user.sub);
  }

  @Get('my')
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  getMy(@Req() req) {
    return this.mediaService.getMyFiles(req.user.sub);
  }

  @Get(':id')
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  @ApiForbiddenResponse({ description: 'Forbidden' })
  @ApiNotFoundResponse({ description: 'Media not found' })
  getOne(@Param('id') id: string, @Req() req) {
    return this.mediaService.getMedia(id, req.user.sub);
  }

  @Get(':id/download')
@ApiUnauthorizedResponse({ description: 'Unauthorized' })
@ApiForbiddenResponse({ description: 'Forbidden' })
@ApiNotFoundResponse({ description: 'Media not found' })
async download(@Param('id') id: string, @Req() req, @Res() res) {
  const media = await this.mediaService.getMedia(id, req.user.sub);

  
  res.set({
    'Content-Type': media.mimeType,
    'Content-Disposition': `attachment; filename="${media.fileName}"`,
  });

  const stream = createReadStream(media.filePath);
  stream.pipe(res);
}


  @Delete(':id')
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  @ApiForbiddenResponse({ description: 'Forbidden' })
  @ApiNotFoundResponse({ description: 'Media not found' })
  delete(@Param('id') id: string, @Req() req) {
    return this.mediaService.delete(id, req.user.sub);
  }

  @Get(':id/permissions')
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  @ApiForbiddenResponse({ description: 'Forbidden' })
  @ApiNotFoundResponse({ description: 'Media not found' })
  permissions(@Param('id') id: string, @Req() req) {
    return this.mediaService.getPermissions(id, req.user.sub);
  }

  @Post(':id/permissions')
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  @ApiForbiddenResponse({ description: 'Forbidden' })
  @ApiNotFoundResponse({ description: 'Media not found' })
  updatePermissions(
    @Param('id') id: string,
    @Body() dto: UpdatePermissionDto,
    @Req() req,
  ) {
    return this.mediaService.updatePermissions(
      id,
      dto.userId,
      dto.action,
      req.user.sub,
    );
  }
}
