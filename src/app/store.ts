import {configureStore} from "@reduxjs/toolkit";
import {keypadReducer} from "../containers/Keypad/keypadSlice.ts";
import {calculatorReducer} from "../containers/Calculator/calculatorSlice.ts";

export const store = configureStore({
    reducer: {
        keypad: keypadReducer,
        calculator: calculatorReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;