  import { configureStore } from '@reduxjs/toolkit'
  import { ControlRouteSlice } from './slices/ControlRouteSlice'

export const store = configureStore({
  reducer: {
    controleRoute : ControlRouteSlice.reducer

  }
})