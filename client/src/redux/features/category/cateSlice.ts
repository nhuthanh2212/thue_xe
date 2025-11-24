import { toast } from "react-toastify";

import { createSlice, type PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import { cateAPI } from "../../../apis/cateAPI";

export interface Icate {

  id: string | number
  title: string;
  
 
}

 interface IState  {
    cateList: Icate[];
   
    loading: boolean;
    
}


const initialState: IState = {
    cateList: [],
    loading: false,

};



export const fetchAllCate = createAsyncThunk(
    "ry/fetchAllCate", async () => {
        const cateList = await cateAPI.getAllCate();
        return cateList;
    }
);



const cateSlice = createSlice({
  name: "category",
  initialState,
  reducers: {
  },
  extraReducers: (builder) => {
        builder.addCase(
            fetchAllCate.fulfilled,
            (state: IState, action: PayloadAction<Icate[]>) => {
                state.cateList = action.payload;
                state.loading = false;
            }
        );
        builder.addCase(fetchAllCate.rejected, (state: IState) => {
            toast.error("Lỗi Hiển Thi Danh Sách Danh Mục Xe");
            state.loading = false;
            }
        );
        builder.addCase(fetchAllCate.pending, (state: IState) => {
            state.loading = true;
            }
        );
    },
});

export default cateSlice.reducer;
