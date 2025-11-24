import { toast } from "react-toastify";

import { createSlice, type PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import { CarAPI } from "../../../apis/carAPI";
import type { AxiosError } from "axios";

export interface ICar {
  slug: string;
  id: string | number
  carName: string;
  content: string;
  description: string;
  price: number;
  socho: number;
  thumbnail: string;
  loaiXe: number;
  nhienLieu: number;
  cateID: number | string;
  brandID: number | string;
  status: number;
   


  
}

export interface ISearchCarResponse {
    success: boolean;
    data: ICar[];
    total: number;
}

export interface ICarDetail extends ICar {
    CarImages?: { id: string; thumbnail: string }[];
    Category: {
        id: string;
        title: string;
    };
    Brand: {
        id: string;
        title: string;
    };
    relatedCars: ICar[]; 
    Bookings?: {
        id: string;
        start_date: string;
        end_date: string
    }[];
    star: {
        rating: number,
        soluot: number,
    };
    comment?: {
        content: string,
        Information: {
            fullName: string;
        };
    }[];

}



export interface ICarFilter {
  [key: string]: string | number | (string | number)[] | undefined;

  categories?: Array<number | string>;
  brands?: string;
  gear?: Array<number>;
  fuel?: Array<number>;
  sort?: string;
}


 interface IState  {
    topCar: ICar[];
    carList: ICar[];
    detailcar: ICarDetail | null;
    relatedCars: ICar[];
    loading: boolean;
    pagination: {
        curPage: number;
        limit: number;
        hasMore: boolean,
    }
    topCarPagination: { 
        curPage: number; 
        limit: number; 
        hasMore: boolean 
    };
    
    searchpagination: {
        curPage: number;
        limit: number;
        total: number;
    };
    commentpagination: {
        curPage: number;
        limit: number;
        hasMore: boolean 
    };
    pickupDateTime: string | null;   
    returnDateTime: string | null;
}


const initialState: IState = {
    topCar: [],
    carList: [],
    relatedCars: [],
    detailcar: null,
    loading: false,
    pagination: {
        curPage: 1,
        limit: 15,
        hasMore: true ,
    },
    topCarPagination: { 
        curPage: 1, 
        limit: 15, 
        hasMore: true 
    },
    searchpagination: {
        curPage: 1,
        limit: 12,
        total: 0 ,
    },
    commentpagination: {
        curPage: 1,
        limit: 5,
        hasMore: true
    },
    pickupDateTime: null,
    returnDateTime: null,

};

// thunk gọi API
export const fetchTopCars = createAsyncThunk("car/fetchTopCars", async (params?: Record<string, number>) => {
  const topCar = await CarAPI.getTopCar(params);
  return topCar;
});

export const loadMoreTopCar = createAsyncThunk(
  "car/loadMoreTopCar",
   async (params: Record<string, number> | undefined) => {
        const topCar = await CarAPI.getTopCar(params);
        return topCar;
    });


export const loadMoreCar = createAsyncThunk(
  "car/loadMoreCar",
   async (params: Record<string, number> | undefined) => {
        const carlist = await CarAPI.getAllCar(params);
        return carlist;
    });


export const fetchAllCar = createAsyncThunk(
    "car/fetchAllCar", async (params: Record<string, string | number >) => {
        const carList = await CarAPI.getAllCar(params);
        return carList;
    }
);

// search car

export const fetchCarsByFilter = createAsyncThunk<
    ISearchCarResponse,
    ICarFilter & { page?: number }
    >("car/fetchCarsByFilter", async (filters) => {
        const params: Record<string, string | number | (string | number)[]> = {};

        Object.keys(filters).forEach((key) => {
            const value = filters[key];
            if (value !== undefined && (Array.isArray(value) ? value.length > 0 : true)) {
            params[key] = value as string | number | (string | number)[];
            }
        });

        if (filters.page) params._page = filters.page;
        params._limit = 12;

        const res = await CarAPI.getSearchCar(params);
        return res; // trả về {success, data, total}
});

//search pickup and return date
export const fetchCarsByDateTime = createAsyncThunk<
  ISearchCarResponse,
  { page?: number },
  { state: { carReducer: IState } }
>("car/fetchCarsByDateTime", async ({ page }, thunkAPI) => {
  const state = thunkAPI.getState().carReducer;

  if (!state.pickupDateTime || !state.returnDateTime) {
    toast.error("Ngày nhận và ngày trả chưa được chọn!");
    return { success: false, data: [], total: 0 };
  }

  const params = {
    pickup: state.pickupDateTime,
    returnDate: state.returnDateTime,
    page: page || 1,
  };

  try {
    const res = await CarAPI.getSearchCar(params);
    return res;
  } catch {
    toast.error("Lỗi khi tìm xe!");
    return;
  }
});

//by id car
export const getCarBySlug = createAsyncThunk<ICarDetail, string>(
  "car/getCarBySlug",
  async (slug, { rejectWithValue }) => {
    try {
      // tạo object params ngay trong thunk
      const response = await CarAPI.getCarBySlug(  {slug} );
      return response; // CarAPI đã return response.data
    } catch (err){
        const axiosErr = err as AxiosError<{ message: string }>;
        return rejectWithValue(axiosErr.response?.data?.message || "Loi Loading Car");
    }
  }
);


// loadmore comment
export const fetchLoadMoreComment = createAsyncThunk<
  { comments: ICarDetail["comment"]; page: number; hasMore: boolean },
  { slug: string; page?: number; limit?: number },
  { state: { carReducer: IState } }
>(
  "car/fetchLoadMoreComment",
  async ({ slug, page = 1, limit = 5 }, thunkAPI) => {
    try {
      // gọi API backend trả comment với page + limit
      const res = await CarAPI.getCarBySlug({ slug, _page: page, _limit: limit });
      const commentData = res.comment || [];
      const total = res.commentPagination?.total || 0;
      const offset = (page - 1) * limit;

      return {
        comments: commentData,
        page,
        hasMore: offset + commentData.length < total,
      };
    } catch  {
      toast.error("Lỗi load comment");
      return thunkAPI.rejectWithValue("Error loading comments");
    }
  }
);



const carSlice = createSlice({
  name: "car",
  initialState,
  reducers: {
    resetPagination: (state: IState) => {
            state.pagination.curPage = 1;
            state.searchpagination.curPage = 1;
        },
    setPickupReturnDate: (
        state: IState,
        action: PayloadAction<{ pickup: string; returnDate: string }>
    ) => {
        state.pickupDateTime = action.payload.pickup;
        state.returnDateTime = action.payload.returnDate;
    },
  },
  extraReducers: (builder) => {
        builder.addCase(
            fetchAllCar.fulfilled,
            (state: IState, action: PayloadAction<ICar[]>) => {
                state.carList = action.payload;
                state.loading = false;
            }
        );
        builder.addCase(fetchAllCar.rejected, (state: IState) => {
            toast.error("Lỗi Hiển Thi Danh Sách Xe!");
            state.loading = false;
            }
        );
        builder.addCase(fetchAllCar.pending, (state: IState) => {
            state.loading = true;
            }
        );

        builder.addCase(loadMoreCar.rejected, () => {
            toast.error("Has error when load more cars");
        });
        builder.addCase(loadMoreCar.fulfilled, (state: IState, action: PayloadAction<ICar[]>) => {
            state.carList.push(...action.payload);
            state.pagination.curPage += 1;
            if (action.payload.length < state.pagination.limit) {
                    state.pagination.hasMore = false;
  
                }
            }
        );

        builder
            .addCase(fetchTopCars.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchTopCars.fulfilled, (state, action) => {
                state.loading = false;
                state.topCar = action.payload; // lưu danh sách xe vào store
            })
            .addCase(fetchTopCars.rejected, (state: IState) => {
                state.loading = false;
                toast.error("Lỗi Hiển Thị Xe Hot");
            });

        builder.addCase(loadMoreTopCar.rejected, () => {
            toast.error("Has error when load more cars");
            });
        builder.addCase(loadMoreTopCar.fulfilled, (state: IState, action: PayloadAction<ICar[]>) => {
                state.topCar.push(...action.payload);
                state.topCarPagination.curPage += 1;
                if (action.payload.length < state.topCarPagination.limit) {
                    state.topCarPagination.hasMore = false;
                }
                }
            );

        builder
            .addCase(fetchCarsByFilter.pending, (state) => {
                state.loading = true;
            });
        builder.addCase(fetchCarsByFilter.fulfilled, (state, action) => {
            if (action.payload.success && action.payload.data.length > 0 ) {
                state.carList = action.payload.data;
                state.searchpagination.total = action.payload.total;
                 state.searchpagination.curPage = action.meta.arg.page || 1;
            } else {
                state.carList = [];
                state.searchpagination.total = 0;
                toast.error("Không tìm thấy xe");
                }
                state.loading = false;
            });
        builder.addCase(fetchCarsByFilter.rejected, (state) => {
                state.loading = false;
                toast.error("Lỗi khi tìm xe!");
        });

        builder.addCase(fetchCarsByDateTime.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(fetchCarsByDateTime.fulfilled, (state, action) => {
            if (action.payload.success && action.payload.data.length > 0) {
                state.carList = action.payload.data;
                state.searchpagination.total = action.payload.total;
                state.searchpagination.curPage = 1;
            } else {
                state.carList = [];
                state.searchpagination.total = 0;
                toast.error("Không tìm thấy xe");
            }
            state.loading = false;
        });
        builder.addCase(fetchCarsByDateTime.rejected, (state) => {
            state.loading = false;
            toast.error("Lỗi khi tìm xe!");
        });

        builder
            .addCase(getCarBySlug.pending, (state) => {
                state.loading = true;
               
            })
            .addCase(getCarBySlug.fulfilled, (state, action: PayloadAction<ICarDetail>) => {
                state.loading = false;
                state.detailcar = action.payload;
                state.relatedCars = action.payload.relatedCars || [];
            })
            .addCase(getCarBySlug.rejected, (state) => {
                state.loading = false;
                
            });


        builder.addCase(fetchLoadMoreComment.rejected, () => {
            toast.error("Lỗi Xem Thêm");
            });
        builder.addCase(fetchLoadMoreComment.fulfilled,
            (
                state,
                action: PayloadAction<{
                comments: ICarDetail["comment"];
                page: number;
                hasMore: boolean;
                }>
            ) => {
                if (!state.detailcar) return;

                // Nếu comment chưa tồn tại, khởi tạo mảng rỗng
                if (!state.detailcar.comment) state.detailcar.comment = [];

                // Nối comment mới vào (chỉ push khi comments tồn tại)
                if (action.payload.comments?.length) {
                state.detailcar.comment.push(...action.payload.comments);
                }

                // Cập nhật pagination
                state.commentpagination.curPage = action.payload.page;
                state.commentpagination.hasMore = action.payload.hasMore;
            }
        );


    },
});

export const {  resetPagination, setPickupReturnDate } = carSlice.actions;
export default carSlice.reducer;
