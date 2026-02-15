import { diskStorage } from 'multer';
import { extname } from 'path';
import { BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as fs from 'fs';

const uploadPath = process.env.UPLOAD_DIR || './uploads';

if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

export const multerConfig = {
  storage: diskStorage({
    destination: uploadPath,
    filename: (req, file, callback) => {
      const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
      callback(null, unique + extname(file.originalname));
    },
  }),
  limits: {
    fileSize:  parseInt(
  process.env.MAX_FILE_SIZE || '5242880'), 
  },
  fileFilter: (req, file, callback) => {
    if (!file.mimetype.includes('jpeg')) {
      callback(new BadRequestException('Only JPEG allowed'), false);
    } else {
      callback(null, true);
    }
  },
};
