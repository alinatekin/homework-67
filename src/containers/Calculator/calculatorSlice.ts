import {createSlice, type PayloadAction} from "@reduxjs/toolkit";

interface CalculatorSlice {
    value: string;
}

const initialState: CalculatorSlice = {
    value: '',
};

export const calculatorSlice = createSlice({
    name: "calculator",
    initialState,
    reducers: {
        addValue: (state, action: PayloadAction<string>) => {
            if (state.value === 'Error') {
                state.value = '';
            }
            state.value += action.payload;
        },

        deleteValue: (state) => {
            if (state.value === 'Error') {
                state.value = '';
            } else {
                state.value = state.value.slice(0, - 1);
            }
        },

        calculateResult: (state) => {
            try {
                const result = eval(state.value);
                state.value = String(result);
            } catch (e) {
                state.value = 'Error';
            }
        },

        clear: (state) => {
            state.value = '';
        }
    },
});

export const { addValue, deleteValue, calculateResult, clear } = calculatorSlice.actions;
export const calculatorReducer = calculatorSlice.reducer;