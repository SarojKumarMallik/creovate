import sharp from "sharp";
import path from "path";
import fs from "fs";

const processImage = async (req, res, next) => {
  if (!req.file) {
    return next();
  }

  try {
    const filePath = req.file.path;
    const fileName = req.file.filename;
    const fileDir = path.dirname(filePath);
    const webpFileName = `${path.parse(fileName).name}.webp`;
    const webpFilePath = path.join(fileDir, webpFileName);

    await sharp(filePath)
      .resize(1200, 800, {
        fit: "cover",
        position: "center",
        withoutEnlargement: true,
      })
      .webp({ quality: 80, effort: 6 })
      .toFile(webpFilePath);

    if (fs.existsSync(filePath) && filePath !== webpFilePath) {
      fs.unlinkSync(filePath);
    }

    req.file.path = webpFilePath;
    req.file.filename = webpFileName;
    req.file.mimetype = "image/webp";

    next();
  } catch (error) {
    console.error("Image processing error:", error);
    next();
  }
};

export default processImage;
