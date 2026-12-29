import { MulterOptions } from '@nestjs/platform-express/multer/interfaces/multer-options.interface';
import { mkdirSync } from 'fs';
import { diskStorage } from 'multer';
import { extname } from 'path';

export function uploadConfig(folder: string): MulterOptions {
  return {
    storage: diskStorage({
      destination: (req, file, callback) => {
        const destination = `uploads/${folder}`;

        mkdirSync(destination, { recursive: true });

        callback(null, destination);
      },
      filename: (req, file, callback) => {
        const filename = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;

        callback(null, `${filename}${extname(file.originalname)}`);
      },
    }),
  };
}
