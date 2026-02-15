import {
  Injectable,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Media } from '../media/schemas/media.schema';
import { Model, Types } from 'mongoose';
import * as fs from 'fs';
import { createReadStream } from 'fs';

@Injectable()
export class MediaService {
  constructor(
    @InjectModel(Media.name)
    private mediaModel: Model<Media>,
  ) {}

  async upload(file: any, userId: string) {
    const media = await this.mediaModel.create({
      ownerId: new Types.ObjectId(userId),
      fileName: file.filename,
      filePath: file.path,
      mimeType: file.mimetype,
      size: file.size,
      allowedUserIds: [],
    });

    return media;
  }

  async getMyFiles(userId: string) {
  return this.mediaModel.find({
    ownerId: new Types.ObjectId(userId),
  });
}

  async getMedia(id: string, userId: string) {
    const media = await this.mediaModel.findById(id);
    if (!media) throw new NotFoundException();

    if (
      media.ownerId.toString() !== userId &&
      !media.allowedUserIds.some((u) => u.toString() === userId,)) {
      throw new ForbiddenException();
    }

    return media;
  }

  async download(id: string, userId: string) {
    const media = await this.getMedia(id, userId);
    return createReadStream(media.filePath);
  }

  async delete(id: string, userId: string) {
    const media = await this.mediaModel.findById(id);
    if (!media) throw new NotFoundException();

    if (media.ownerId.toString() !== userId)
      throw new ForbiddenException();

    fs.unlinkSync(media.filePath);
    await media.deleteOne();

    return { message: 'Deleted' };
  }

  async getPermissions(id: string, userId: string) {
    const media = await this.mediaModel.findById(id);
    if (!media) throw new NotFoundException();
    if (media.ownerId.toString() !== userId)
      throw new ForbiddenException();

    return media.allowedUserIds;
  }

  async updatePermissions(
  id: string,
  targetUserId: string,
  action: string,
  ownerId: string,
) {
  const media = await this.mediaModel.findById(id);
  if (!media) throw new NotFoundException();
  if (media.ownerId.toString() !== ownerId)
    throw new ForbiddenException();

  if (action === 'add') {
    const exists = media.allowedUserIds.some(
      (u) => u.toString() === targetUserId,
    );

    if (!exists) {
      media.allowedUserIds.push(new Types.ObjectId(targetUserId));
    }
  }

  if (action === 'remove') {
    media.allowedUserIds = media.allowedUserIds.filter(
      (u) => u.toString() !== targetUserId,
    );
  }

  await media.save();
  return media.allowedUserIds;
}


}
