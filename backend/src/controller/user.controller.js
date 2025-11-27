import * as userService from "../service/user.service.js"

export const postLogin = async ( req, res ) => {
    try {
        const header = req.headers.authorization;
        console.log(header, "heeeeee");
        
        const token = await userService.postLogin(req.body);
        res.status(201).json({ success: true, ...token});
    } catch (err) {
        if (err.message === "EMAIL_NOT_VERIFIED") {
            return res.status(403).send({
                success: false,
                needVerify: true,
                message: "Bạn cần xác thực email trước khi đăng nhập"
            });
        }
        res.status(400).send({ success: false, message: err.message });

    }
}

export const postRegister = async ( req, res ) => {
    try {
        
        const result = await userService.postRegister(req.body);
        res.status(201).json({ success: true, message: "Tạo Tài Khoản Thành Công", data:result});
    } catch (error) {
        res.status(401).json({ success: false, message: error.message});
    }
}

export const verifyEmail = async (req, res) => {
    try {
        await userService.verifyService(req.query.token);
        res.send({ success: true, message: "Xác thực email thành công" });
    } catch (err) {
        res.status(400).send({ success: false, message: err.message });
    }
};


export const sendEmailOTP = async ( req, res ) => {
    try {
       
     await userService.sendEmailOTP(req.body);
        res.status(201).json({success: true, message: " Đẫ Gửi Mã Vào Email"});
    } catch (error) {
        res.status(400).send({ success: false, message: error.message });
    }
}

export const resetPassword = async ( req, res ) => {
    try {
        
        await userService.resetPassword(req.body);
         res.status(201).json({ success: true, message: "Mật Khẩu Đã Được Thay Đổi"});
    } catch (error) {
        res.status(400).send({ success: false, message: error.message });
    }
}


export const getInformation = async ( req, res) => {
    try {
             
        const userID = req.user.user_id;       
        const infor = await userService.fetchInformation(userID);
        res.status(200).json({ success: true, data: infor, images: {
            avatar: infor.avatar,
            cccd_front: infor.cccd_front,
            cccd_back: infor.cccd_back,
            license_front: infor.license_front,
            license_back: infor.license_back,
        }});
   } catch (error) {
        res.status(404).send({success: false, message: error.message});
   }

}

export const createProfile = async (req , res) => {
  try {
    const user_id = req.user.user_id; // lấy từ middleware authenticate
    const data = req.body;
    const files = req.files;

    if (!files.cccd_front || !files.cccd_back)
      return res.status(400).json({ message: "Thiếu ảnh CCCD" });

    if (!files.license_front || !files.license_back)
      return res.status(400).json({ message: "Thiếu ảnh Bằng Lái Xe" });

    const payload = {
      ...data,
      avatar: files.avatar ? files.avatar[0].filename : null,
      cccd_front: files.cccd_front[0].filename,
      cccd_back: files.cccd_back[0].filename,
      license_front: files.license_front[0].filename,
      license_back: files.license_back[0].filename,
    };
    const profile = await userService.createProfileService(user_id, payload);
    res.status(201).json(profile);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const updateProfile = async (req , res) => {
  try {
    const user_id = req.user.user_id;
    const data = req.body;
     const files = req.files;

    const updateData = { ...data };

    if (files.avatar)        updateData.avatar = files.avatar[0].filename;
    if (files.cccd_front)    updateData.cccd_front = files.cccd_front[0].filename;
    if (files.cccd_back)     updateData.cccd_back = files.cccd_back[0].filename;
    if (files.license_front) updateData.license_front = files.license_front[0].filename;
    if (files.license_back)  updateData.license_back = files.license_back[0].filename;

    const profile = await userService.updateProfileService(user_id, updateData);
    res.status(200).json(profile);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// admin 
export const getAllUserAdmin = async ( req, res) => {
    try {
             
        
        const infor = await userService.fetchAddUser();
        res.status(200).json({ success: true, data: infor, images: {
            avatar: infor.avatar,
            cccd_front: infor.cccd_front,
            cccd_back: infor.cccd_back,
            license_front: infor.license_front,
            license_back: infor.license_back,
        }});
   } catch (error) {
        res.status(404).send({success: false, message: error.message});
   }

}


export const activeUser = async ( req, res) => {
    try {
        const { id } = req.params;
        if(!id ) {
            return res.status(400).json({ success: false, message: "Tài Khoản Không Tồn Tại"});
        }
         await userService.activeUser(id);
        res.status(200).json({ success: true});
    } catch (error) {
        res.status(400).json({ success: false, message: error.message});
    }
}
export const unActiveUser = async ( req, res) => {
    try {
        const { id } = req.params;
        if(!id ) {
            return res.status(400).json({ success: false, message: "Tài Khoản Không Tồn Tại"});
        }
         await userService.unActiveUser(id);
        res.status(200).json({ success: true});
    } catch (error) {
        res.status(400).json({ success: false, message: error.message});
    }
}

export const deleteUser = async ( req, res) => {
    try {
        const { id } = req.params;
        if(!id ) {
            return res.status(400).json({ success: false, message: "Tài Khoản Không Tồn Tại"});
        }
         await userService.deleteUser(id);
        res.status(200).json({ success: true});
    } catch (error) {
         res.status(400).json({ success: false, message: error.message});
    }
}