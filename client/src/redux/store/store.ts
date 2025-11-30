
import { configureStore } from "@reduxjs/toolkit";
import carReducer from "../features/car/carSlice";
import bannerReducer from "../features/banner/bannerSlice"
import { useSelector, type TypedUseSelectorHook } from "react-redux";
import brandReducer from "../features/brand/brandSlice"
import authUserReducer from "../features/user/userSlice" 
import cateReducer from "../features/category/cateSlice" 
import bookingReducer from "../features/booking/bookingSlice";
import paymentReducer from "../features/payment/paymentSilce";
import reportReducer from "../features/report/reportSilce";
import carAdminReducer from "../features/AdminCar/ManageCarSlice";

export const store = configureStore({
  reducer: {
    carReducer,
    bannerReducer,
    brandReducer,
    cateReducer,
    authUserReducer,
    bookingReducer,
    paymentReducer,
    reportReducer,
    carAdminReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;



export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export default store;
