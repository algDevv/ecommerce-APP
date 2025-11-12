import multer from "multer"
import path from "path";
import fs from 'fs';

const UPLOAD_DIR = 'uploads';

if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`
    cb(null, uniqueName)
  }
});


const upload = multer({storage});

export const uploadFile = (file: Express.Multer.File | null): string | null => {
  if (!file) return null;

  return `/${UPLOAD_DIR}/${file.filename}`;
};

export default upload;
