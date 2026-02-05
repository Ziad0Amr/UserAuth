import { configureStore } from '@reduxjs/toolkit'
import UserSlice from "./UserAuth"
export const store = configureStore({
  reducer: {
    UserRTK:UserSlice
  },
})