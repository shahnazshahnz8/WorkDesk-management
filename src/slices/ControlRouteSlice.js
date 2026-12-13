  import { createSlice } from '@reduxjs/toolkit'

export const ControlRouteSlice= createSlice({
  name: 'controleRoute',
  initialState: {
    value: null
  },
  reducers: {
    activeuser:(state, action) => {
        state.value=state.payload
        
    }
    
  }
})

export const {activeuser } = ControlRouteSlice.actions

export default ControlRouteSlice.reducer