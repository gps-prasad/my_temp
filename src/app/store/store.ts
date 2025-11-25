import { configureStore } from '@reduxjs/toolkit'
import uiActionsReducer from './reducers/uiActions'

export const store = configureStore({
  reducer: {
    uiActions: uiActionsReducer,
  },
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {uiActions: ReturnType<typeof uiActionsReducer>}
export type AppDispatch = typeof store.dispatch