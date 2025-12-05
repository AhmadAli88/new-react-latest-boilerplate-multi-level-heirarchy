import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    updateUser: (state, action) => {
      // Handle API response structure for login
      if (action.payload.data && action.payload.data.user) {
        state.user = action.payload.data.user;
        state.token =
          action.payload.data.token || action.payload.data.user.token;
        state.isAuthenticated = true;
      } else {
        // Handle static/mock data structure
        state.user = action.payload.data || action.payload;
        state.token =
          action.payload.data?.token || action.payload.data.user.token;
        state.isAuthenticated = true;
      }
    },

    clearUser: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      // Also clear localStorage
      localStorage.removeItem("persist:root");
      localStorage.removeItem("dummy_user");
    },
  },
});

export const { updateUser, clearUser } = authSlice.actions;
export default authSlice.reducer;
