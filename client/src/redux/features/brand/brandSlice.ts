import { toast } from "react-toastify";

import { createSlice, type PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import { brandAPI } from "../../../apis/brandAPI";

export interface IBrand {

  id: string | number
  title: string;
  
  thumbnail: string;
 
}

 interface IState  {
    brandList: IBrand[];
   
    isloading: boolean;
    
}


const initialState: IState = {
    brandList: [],
    isloading: false,

};



export const fetchAllBrand = createAsyncThunk(
    "brand/fetchAllBrand", async () => {
        const brandList = await brandAPI.getAllBanner();
        return brandList;
    }
);



const brandSlice = createSlice({
  name: "brand",
  initialState,
  reducers: {
  },
  extraReducers: (builder) => {
        builder.addCase(
            fetchAllBrand.fulfilled,
            (state: IState, action: PayloadAction<IBrand[]>) => {
                state.brandList = action.payload;
                state.isloading = false;
            }
        );
        builder.addCase(fetchAllBrand.rejected, (state: IState) => {
            toast.error("Lỗi Hiển Thi Danh Sách Hang Xe");
            state.isloading = false;
            }
        );
        builder.addCase(fetchAllBrand.pending, (state: IState) => {
            state.isloading = true;
            }
        );
    },
});

export default brandSlice.reducer;
