import {Button, Container, Grid, Paper, Typography} from "@mui/material";
import {useDispatch, useSelector} from "react-redux";
import {addValue, calculateResult, clear, deleteValue} from "./calculatorSlice.ts";
import type {RootState} from "../../app/store.ts";


const Calculator = () => {
    const dispatch = useDispatch();
    const value = useSelector((state: RootState) => state.calculator.value);

    const btnStyle = { fontSize: '20px', py: 2 };

    return (
        <Container maxWidth="xs" sx={{ mt: 8 }}>
            <Paper
                elevation={3}
                sx={{
                    p: 2,
                    mb: 2,
                    height: '60px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    bgcolor: '#333',
                    color: 'white',
                }}
            >
                <Typography variant="h4" fontWeight="bold">
                    {value || '0'}
                </Typography>
            </Paper>

            <Grid container spacing={1}>
                <Grid size={3}><Button variant="outlined" fullWidth sx={btnStyle} onClick={() => dispatch(addValue('7'))}>7</Button></Grid>
                <Grid size={3}><Button variant="outlined" fullWidth sx={btnStyle} onClick={() => dispatch(addValue('8'))}>8</Button></Grid>
                <Grid size={3}><Button variant="outlined" fullWidth sx={btnStyle} onClick={() => dispatch(addValue('9'))}>9</Button></Grid>
                <Grid size={3}><Button variant="contained" color="primary" fullWidth sx={btnStyle} onClick={() => dispatch(addValue('/'))}>/</Button></Grid>

                <Grid size={3}><Button variant="outlined" fullWidth sx={btnStyle} onClick={() => dispatch(addValue('4'))}>4</Button></Grid>
                <Grid size={3}><Button variant="outlined" fullWidth sx={btnStyle} onClick={() => dispatch(addValue('5'))}>5</Button></Grid>
                <Grid size={3}><Button variant="outlined" fullWidth sx={btnStyle} onClick={() => dispatch(addValue('6'))}>6</Button></Grid>
                <Grid size={3}><Button variant="contained" color="primary" fullWidth sx={btnStyle} onClick={() => dispatch(addValue('*'))}>*</Button></Grid>

                <Grid size={3}><Button variant="outlined" fullWidth sx={btnStyle} onClick={() => dispatch(addValue('1'))}>1</Button></Grid>
                <Grid size={3}><Button variant="outlined" fullWidth sx={btnStyle} onClick={() => dispatch(addValue('2'))}>2</Button></Grid>
                <Grid size={3}><Button variant="outlined" fullWidth sx={btnStyle} onClick={() => dispatch(addValue('3'))}>3</Button></Grid>
                <Grid size={3}><Button variant="contained" color="primary" fullWidth sx={btnStyle} onClick={() => dispatch(addValue('-'))}>-</Button></Grid>

                <Grid size={3}><Button variant="outlined" fullWidth sx={btnStyle} onClick={() => dispatch(addValue('0'))}>0</Button></Grid>
                <Grid size={3}><Button variant="outlined" color="error" fullWidth sx={btnStyle} onClick={() => dispatch(clear())}>C</Button></Grid>
                <Grid size={3}><Button variant="contained" color="success" fullWidth sx={btnStyle} onClick={() => dispatch(calculateResult())}>=</Button></Grid>
                <Grid size={3}><Button variant="contained" color="primary" fullWidth sx={btnStyle} onClick={() => dispatch(addValue('+'))}>+</Button></Grid>

                <Grid size={12}>
                    <Button variant="outlined" color="warning" fullWidth sx={btnStyle} onClick={() => dispatch(deleteValue())}>Backspace</Button>
                </Grid>

            </Grid>
        </Container>
    );
};

export default Calculator;
