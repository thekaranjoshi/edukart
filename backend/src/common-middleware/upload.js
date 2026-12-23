// Image uploads are kept on the local disk of the machine running the API.
// Files are held in memory first, checked, and only then written with a random name.
const crypto = require("crypto");
const fs = require("fs/promises");
const path = require("path");
const multer = require("multer");
const config = require("../config");
const { badRequest } = require("./validate");

const MAX_BYTES = 2 * 1024 * 1024;

exports.upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_BYTES, files: 8, fields: 100, fieldSize: 20 * 1024 },
});

// the type is read from the file content, not from the name or header sent by the browser
function extensionOf(buffer) {
  if (buffer.length < 12) return null;
  if (buffer.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return "jpg";
  if (buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (["GIF87a", "GIF89a"].includes(buffer.toString("latin1", 0, 6))) return "gif";
  if (buffer.toString("latin1", 0, 4) === "RIFF" && buffer.toString("latin1", 8, 12) === "WEBP") return "webp";
  return null;
}

// returns the public URL of every file, or rejects all of them
exports.storeImages = async (files = []) => {
  const checked = files.map((file) => {
    const extension = extensionOf(file.buffer);
    if (!extension) throw badRequest("Only JPEG, PNG, GIF or WebP images are allowed");
    return { buffer: file.buffer, name: `${crypto.randomBytes(12).toString("hex")}.${extension}` };
  });
  await fs.mkdir(config.uploadDir, { recursive: true });
  return Promise.all(
    checked.map(async ({ buffer, name }) => {
      await fs.writeFile(path.join(config.uploadDir, name), buffer, { flag: "wx" });
      return `${config.publicBaseUrl}/public/${name}`;
    })
  );
};
