  import { createSlice } from '@reduxjs/toolkit'

export const ControlRouteSlice= createSlice({
  name: 'controleRoute',
  initialState: {
    value: localStorage.getItem("userinfo")?JSON.parse(localStorage.getItem("userinfo")):null
  },
  reducers: {
    activeuser:(state, action) => {
        state.value=action.payload
        
    }
    
  }
})

export const {activeuser } = ControlRouteSlice.actions

export default ControlRouteSlice.reducer