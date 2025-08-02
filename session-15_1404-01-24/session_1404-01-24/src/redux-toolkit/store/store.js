import { configureStore } from '@reduxjs/toolkit'
import cntReducer from '../slices/counterSlice'

export const store = configureStore({
  reducer: {
    counter: cntReducer
  },
})