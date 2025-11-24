
export const menuHandler = ( error, res) => {

    if (error.name === "SequelizeValidationError") {
        return res.status(400).json({
        success: false,
        message: "Tên Menu Không Được Trống",
        });
    }

    if (error.name === "SequelizeUniqueConstraintError") {
        return res.status(400).json({
        success: false,
        message: "Tên menu đã tồn tại.",
        });
    }

    return res.status(500).json({
        success: false,
        message: "Lỗi máy chủ. Vui lòng thử lại sau.",
    });
}
