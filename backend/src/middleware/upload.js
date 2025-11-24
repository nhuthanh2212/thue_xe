import multer from "multer"
import fs from "fs"
import path from "path"

function createStorage(folderName) {
    const folderPath = path.join("uploads",folderName);

    if(!fs.existsSync(folderPath)){
        fs.mkdirSync(folderPath, { recursive: true});
    }

    return multer.diskStorage({
        destination: (req, file, cb) => {
            cb(null,folderPath);
        },
        filename: (req, file, cb) => {
            const ext = path.extname(file.originalname);
            const filename = Date.now() + ext;
            cb(null, filename);
        },
    });
}

export function uploadTo(folderName){
    return multer({storage: createStorage(folderName)});
}