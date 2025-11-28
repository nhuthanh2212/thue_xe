import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import { account } from "../../../apis/userAPI";
import { toast } from "react-toastify";
import type { AxiosError } from "axios";

export interface IUserProfile {
  id?: string;
  fullname: string;
  phone: string;
  address: string;
  cccd: string;
  cccd_front: string;
  cccd_back: string;
  license_front: string;
  license_back: string;
  avatar?: string;
  status?: number;
  User?: {
    email: string;
    id: string;
  };
}

 export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}




interface LoginResponse {
    accessToken: string;
    user?: IUserProfile;
}

interface RegisterResponse {
    message?: string;
}

const tokenFromLocal = localStorage.getItem("token") || sessionStorage.getItem("token");

interface AuthState {
    user: IUserProfile | null;
    getAllUser: IUserProfile[];
    token: string | null;
    loading: boolean;
    error: string | null;
    step: "email" | "otp";
    email: string;
}



const initialState: AuthState = {
    user: null,
    getAllUser: [],
    token: tokenFromLocal,
    loading: false,
    error: null,
    step: "email",
    email: "",
};

// Async thunk
export const register = createAsyncThunk<RegisterResponse, { email: string; password: string; confirmpassword: string }>(
    "auth/register",
    async (userData, { rejectWithValue }) => {
        try {
            return await account.registerUser(userData);
        } catch (err) {
                const axiosErr = err as AxiosError<{ message: string }>;
            return rejectWithValue(axiosErr.response?.data?.message || "Đăng ký thất bại");

        }
    }
);

export const login = createAsyncThunk<LoginResponse, { email: string; password: string; remember: boolean }>(
    "auth/login",
    async ({ email, password }, { rejectWithValue }) => {
        try {
            return await account.loginUser({ email, password });
        } catch (err) {
                const axiosErr = err as AxiosError<{ message: string }>;
            return rejectWithValue(axiosErr.response?.data?.message || "Đăng nhập thất bại1");
        }
    }
);

//forgot password
// Gửi email để nhận OTP
export const sendOtp = createAsyncThunk(
  "auth/sendEmail-OTP",
  async (email: string, { rejectWithValue }) => {
    try {
      const res = await account.sendEmailOTP( { email });
      return res.data;
    } catch (err) {
            const axiosErr = err as AxiosError<{ message: string }>;
            const message = axiosErr.response?.data?.message || "Gửi OTP thất bại";
        return rejectWithValue(message);
    }
  }
);

// Xác nhận OTP và đổi mật khẩu
export const resetPassword = createAsyncThunk(
  "auth/reset-password",
  async (
    payload: { email: string; otp: string; password: string; confirmpassword: string },
    { rejectWithValue }
  ) => {
    try {
        const res = await account.resetPassword(payload);
        return res.data;
    } catch (err) {
         const axiosErr = err as AxiosError<{ message: string }>;
         return rejectWithValue(axiosErr.response?.data?.message || "Đổi mật khẩu thất bại");
    }
  }
);

export const getProfile = createAsyncThunk<ApiResponse<IUserProfile>, void, { rejectValue: string }>(
  "auth/getProfile",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token") || sessionStorage.getItem("token");
      if (!token) return rejectWithValue("Token không tồn tại");

      const res = await account.getProfile(token);
      return res;
    } catch (err) {
      const axiosErr = err as AxiosError<{ message: string }>;
      return rejectWithValue(axiosErr.response?.data?.message || "Lấy thông tin thất bại");
    }
  }
);

export const createProfile = createAsyncThunk<ApiResponse<IUserProfile>, FormData, { rejectValue: string }>(
  "auth/createProfile",
  async (FormData, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token") || sessionStorage.getItem("token");
      if (!token) return rejectWithValue("Token không tồn tại");

      const res = await account.createProfile(FormData, token);
      return res;
    } catch (err) {
      const axiosErr = err as AxiosError<{ message: string }>;
      return rejectWithValue(axiosErr.response?.data?.message || "Tạo profile thất bại");
    }
  }
);

export const updateProfile = createAsyncThunk<ApiResponse<IUserProfile>, FormData, { rejectValue: string }>(
  "auth/updateProfile",
  async (FormData, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token") || sessionStorage.getItem("token");
      if (!token) return rejectWithValue("Token không tồn tại");

      const res = await account.updateProfile(FormData, token);
      return res;
    } catch (err) {
      const axiosErr = err as AxiosError<{ message: string }>;
      return rejectWithValue(axiosErr.response?.data?.message || "Cập nhật profile thất bại");
    }
  }
);


//admin get all user 
export const fetchAllUserAdmin = createAsyncThunk<ApiResponse<IUserProfile[]>, void, { rejectValue: string }>(
  "auth/fetchAllUserAdmin",
  async (_, { rejectWithValue }) => {
    try {
      
      const res = await account.getAlUserAdmin();
      return res;
    } catch (err) {
      const axiosErr = err as AxiosError<{ message: string }>;
      return rejectWithValue(axiosErr.response?.data?.message || "Danh sách người dùng thất bại");
    }
  }
);

export const activeUser = createAsyncThunk(
  "user/activeUser",
  async (id: string, { rejectWithValue }) => {
    try {
      await account.activeUser(id);
      
      return { id, status: 1 };
    } catch (err) {
      const axiosErr = err as AxiosError<{ message: string }>;
      return rejectWithValue(axiosErr.response?.data?.message || "Chấp Nhận Người Dùng Thất Bại");
    }
  }
);

export const unActiveUser = createAsyncThunk(
  "user/unActiveUser",
  async (id: string, { rejectWithValue }) => {
    try {
      await account.unActiveUser(id);
        
      return { id, status: 0 };
    } catch (err) {
      const axiosErr = err as AxiosError<{ message: string }>;
      return rejectWithValue(axiosErr.response?.data?.message || "Chặn Người Dùng Thất Bại");
    }
  }
);

export const deleteUser = createAsyncThunk(
  "user/deleteUser",
  async (id: string, { rejectWithValue }) => {
    try {
      await account.deleteUser(id);
        
      return id;
    } catch (err) {
      const axiosErr = err as AxiosError<{ message: string }>;
      return rejectWithValue(axiosErr.response?.data?.message || "Xóa Người Dùng Thất Bại");
    }
  }
);

export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        logout: (state) => {
            state.user = null;
            state.token = null;
            localStorage.removeItem("token");
            
            sessionStorage.removeItem("token");
         
            toast.info("Đã đăng xuất!");
        },
        resetState: () => initialState,
    },
    extraReducers: (builder) => {
        // Register
        builder.addCase(register.pending, (state) => { state.loading = true; state.error = null; });
        builder.addCase(register.fulfilled, (state, action: PayloadAction<RegisterResponse>) => {
            state.loading = false;
            toast.success(action.payload.message || "Đăng ký thành công!");
        });
        builder.addCase(register.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string || "Đăng ký thất bại!";
            toast.error(state.error);
        });

        // Login
        builder.addCase(login.pending, (state) => {
             state.loading = true; state.error = null; 
        });

        builder.addCase(login.fulfilled, (state, action) => {
            state.loading = false;
            state.token = action.payload.accessToken;
           

            if (action.meta.arg.remember) {
                localStorage.setItem("token", state.token!);
               
                sessionStorage.removeItem("token");
              
            } else {
                sessionStorage.setItem("token", state.token!);
                
                localStorage.removeItem("token");
               
            }

            toast.success("Đăng nhập thành công!");
        });

        builder.addCase(login.rejected,  (state, action) => {
            state.loading = false;
            const errorMessage = action.payload as string || "Đăng nhập thất bại";
            state.error = errorMessage;

            // Hiển thị toast
            toast.error(errorMessage);
        });

        //forgot password
        builder
        // Send OTP
        .addCase(sendOtp.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(sendOtp.fulfilled, ( state, action: PayloadAction<unknown, string, { arg: string }> ) => {
            state.loading = false;
            state.step = "otp";
            state.email = action.meta.arg;
            toast.success("Mã OTP đã được gửi vào email!");
        })
        .addCase(sendOtp.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
            toast.error(state.error);
        })

        // Reset password
        .addCase(resetPassword.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(resetPassword.fulfilled, (state) => {
            state.loading = false;
            state.step = "email";
            toast.success("Đổi mật khẩu thành công!");
        })
        .addCase(resetPassword.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
            toast.error(state.error);
        });

        builder
            .addCase(getProfile.pending, (state) => {
                state.loading = true;
            })
            builder.addCase(getProfile.fulfilled, (state, action) => {
                state.loading = false;

                if (action.payload.success) {
                  state.user = action.payload.data;
                } else {
                  state.user = null;
                }
            });

            builder.addCase(getProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
                toast.error(state.error);
            });

            builder.addCase(createProfile.fulfilled, (state, action) => {
                toast.success("Thêm Thông Tin thành công");
                state.user = action.payload.data;
            });

            builder.addCase(updateProfile.fulfilled, (state, action) => {
                toast.success("Cập nhật Thông Tin thành công");
                state.user = action.payload.data;
            });

            //lay all user den admin
            builder.addCase(fetchAllUserAdmin.fulfilled, (state: AuthState, action) => {
                state.getAllUser = action.payload.data;
                state.loading = false;
              }
            );
            builder.addCase(fetchAllUserAdmin.rejected, (state: AuthState) => {
              toast.error("Lỗi Hiển Thi Danh Sách Người Dùng");
              state.loading = false;
              }
            );
            builder.addCase(fetchAllUserAdmin.pending, (state: AuthState) => {
                state.loading = true;
              }
            );
            builder.addCase(activeUser.fulfilled, (state, action) => {
                const { id, status } = action.payload;
                const user = state.getAllUser.find((u) => u.id === id);
                if (user) user.status = status;

                toast.success("Đã kích hoạt người dùng!");
            });

            builder.addCase(activeUser.rejected, (state, action) => {
                toast.error(action.payload as string);
            });


            builder.addCase(unActiveUser.fulfilled, (state, action) => {
                const { id, status } = action.payload;
                const user = state.getAllUser.find((u) => u.id === id);
                if (user) user.status = status;

                toast.success("Đã Khóa người dùng!");
            });

            builder.addCase(unActiveUser.rejected, (state, action) => {
                toast.error(action.payload as string);
            });
            builder.addCase(deleteUser.fulfilled, (state, action) => {
                const id = action.payload;
                state.getAllUser = state.getAllUser.filter((u) => u.id !== id);
                toast.success("Đã Xóa người dùng!");
            });

            builder.addCase(deleteUser.rejected, (state, action) => {
                toast.error(action.payload as string);
            });

        },
    });

export const { logout, resetState } = authSlice.actions;
export default authSlice.reducer;
