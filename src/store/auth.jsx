


import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,      
  loading: true    
}

const auth = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      state.user = action.payload    
      state.loading = false
    },
    logout: state => {
      state.user = null
      state.loading = false
    },
    finishLoading: state => {
      state.loading = false
    }
  }
})

export const { login, logout, finishLoading } = auth.actions
export default auth.reducer;
