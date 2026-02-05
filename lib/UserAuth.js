import axios from "axios";
import { toast } from "react-toastify";

const { createSlice, createAsyncThunk } = require("@reduxjs/toolkit");

// const Base_url = process.env.NEXT_PUBLIC_BASE_URL;
const Base_url="https://tinytales.trendline.marketing/api"

// register User
export const RegisterUser = createAsyncThunk(
  "user/RegisterUser",
  async (data, thunkApi) => {
    const { rejectWithValue } = thunkApi;
    try {
      const res = await axios.post(`${Base_url}/auth/register`, data, {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });
      localStorage.setItem("authToken", res.data.data.token);
      return res.data.data.token;
    } catch (error) {
      toast.error(error.response?.data.message);
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

// login user
export const LoginUser = createAsyncThunk(
  "user/LoginUser",
  async (data, thunkApi) => {
    const { rejectWithValue } = thunkApi;
    try {
      const res = await axios.post(`${Base_url}/auth/login`, data, {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });
      console.log(res.data.data);
      
      localStorage.setItem("authToken", res.data.data.token);
      return res.data;
    } catch (error) {
      toast.error(error.response?.data.message);
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

// verify code
export const VerifyCode = createAsyncThunk(
  "user/VerifyCode",
  async (data, thunkApi) => {
    const { rejectWithValue } = thunkApi;
    try {
      const Data = {
        code: data,
      };
      const token = localStorage.getItem("authToken");
      const res = await axios.post(`${Base_url}/auth/verify-email`, Data, {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data;
    } catch (error) {
      toast.error(error.response?.data.message);
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

// get user data
export const GetUser = createAsyncThunk(
  "user/GetUser",
  async (_, thunkApi) => {
    const { rejectWithValue } = thunkApi;
    try {
        const token = localStorage.getItem("authToken");
      const res = await axios.get(`${Base_url}/auth/user-data`, {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data.data;
    } catch (error) {
      toast.error(error.response?.data.message);
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

// logout user
export const logout = createAsyncThunk(
  "user/logout",
  async (_, thunkApi) => {
    const { rejectWithValue } = thunkApi;
    try {
        const token = localStorage.getItem("authToken");
      const res = await axios.post(`${Base_url}/auth/logout`, {} , {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      localStorage.removeItem("authToken")
      return res.data.data;
    } catch (error) {
      toast.error(error.response?.data.message);
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

const UserSlice = createSlice({
  name: "User",
  initialState: {UserData:{} , loading: false , isVerify:false},
  reducers: {},
  extraReducers: (builder) => {
    builder
        // Get user
      .addCase(GetUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(GetUser.fulfilled, (state, action) => {
        state.loading = false;
        state.UserData = action.payload;
      })
      .addCase(GetUser.rejected, (state, action) => {
        state.loading = false;
      })
      
      // Register user
      .addCase(RegisterUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(RegisterUser.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(RegisterUser.rejected, (state, action) => {
        state.loading = false;
      })
      
      // Login user
      .addCase(LoginUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(LoginUser.fulfilled, (state, action) => {
        state.loading = false;
        console.log(action.payload.data.email_verified_at);
        if(action.payload.data.email_verified_at){
            state.isVerify=true
        }
      })
      .addCase(LoginUser.rejected, (state, action) => {
        state.loading = false;
      })

      // verify code
      .addCase(VerifyCode.pending, (state) => {
        state.loading = true;
      })
      .addCase(VerifyCode.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(VerifyCode.rejected, (state, action) => {
        state.loading = false;
      });
  },
});

export default UserSlice.reducer;
