import {createSlice, type PayloadAction} from "@reduxjs/toolkit";

interface KeypadState {
    value: string;
    status: 'idle' | 'granted' | 'denied';
}

const initialState: KeypadState = {
    value: '',
    status: 'idle',
};

const CORRECT_PIN = '1337';

export const keypadSlice = createSlice({
    name: 'keypad',
    initialState,
    reducers: {

        addDigit: (state, action: PayloadAction<string>) => {

            if (state.status !== 'idle') {
                state.value = action.payload;
                state.status = 'idle';
                return;
            }

            if (state.value.length < 4) {
                state.value += action.payload;
            }
        },

        removeDigit: (state) => {

            if (state.status !== 'idle') {
                state.value = '';
                state.status = 'idle';
                return;
            }
            state.value = state.value.slice(0, -1);
        },

        checkPin: (state) => {
            if (state.value === CORRECT_PIN) {
                state.status = 'granted';
            } else {
                state.status = 'denied';
            }
        },
    },
});

export const { addDigit, removeDigit, checkPin } = keypadSlice.actions;
export const keypadReducer = keypadSlice.reducer