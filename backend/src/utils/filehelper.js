// utils/fileHelper.js
import fs from "fs";
import path from "path";

export const deleteUploadedFiles = (files, folder) => {
  const allFiles = [
    ...(files.thumbnail || []),
    ...(files.images || [])
  ];
  for (const file of allFiles) {
    const filePath = path.join("uploads", folder, file.filename);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  }
};
