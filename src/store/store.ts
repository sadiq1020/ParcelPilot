import { configureStore } from "@reduxjs/toolkit";
import { shipmentsReducer } from "@/features/shipments/logic/shipments.slice";

export function makeStore() {
  return configureStore({
    reducer: {
      shipments: shipmentsReducer,
    },
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
