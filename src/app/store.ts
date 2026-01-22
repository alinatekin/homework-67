import {configureStore} from "@reduxjs/toolkit";
import {keypadReducer} from "../containers/Keypad/keypadSlice.ts";

export const store = configureStore({
    reducer: {
        keypad: keypadReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;