
import multer from "multer";

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
    const allowedMimeTypes = [
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    ];

    if (
        file.mimetype === allowedMimeTypes[0] &&
        file.originalname.toLowerCase().endsWith(".xlsx")
    ) {
        cb(null, true);
    } else {
        cb(new Error("Only .xlsx Excel files are allowed"));
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

export default upload;
