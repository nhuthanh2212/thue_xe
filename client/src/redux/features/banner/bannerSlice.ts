import { toast } from "react-toastify";

import { createSlice, type PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import { bannerAPI } from "../../../apis/bannerAPI";

export interface IBanner {

  id: string | number
  title: string;
  
  thumbnail: string;
 
}

 interface IState  {
    bannerList: IBanner[];
   
    loading: boolean;
    
}


const initialState: IState = {
    bannerList: [],
    loading: false,

};



export const fetchAllBanner = createAsyncThunk(
    "banner/fetchAllBanner", async () => {
        const carList = await bannerAPI.getAllBanner();
        return carList;
    }
);



const bannerSlice = createSlice({
  name: "banner",
  initialState,
  reducers: {
  },
  extraReducers: (builder) => {
        builder.addCase(
            fetchAllBanner.fulfilled,
            (state: IState, action: PayloadAction<IBanner[]>) => {
                state.bannerList = action.payload;
                state.loading = false;
            }
        );
        builder.addCase(fetchAllBanner.rejected, (state: IState) => {
            toast.error("Lỗi Hiển Thi Danh Sách Banner!");
            state.loading = false;
            }
        );
        builder.addCase(fetchAllBanner.pending, (state: IState) => {
            state.loading = true;
            }
        );
    },
});

export default bannerSlice.reducer;
