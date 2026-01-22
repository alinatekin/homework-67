import {useDispatch, useSelector} from "react-redux";
import type {RootState} from "../../app/store.ts";
import {Button, Container, Grid, Paper, Typography} from "@mui/material";
import {addDigit, checkPin, removeDigit} from "./keypadSlice.ts";

const Keypad = () => {
    const dispatch = useDispatch();
    const { value, status } = useSelector((state: RootState) => state.keypad);

    let displayValue = "";
    let screenColor = "white";
    let textColor = "black";

    if (status === "granted") {
        displayValue = "Access Granted";
        screenColor = "green";
        textColor = "white";
    } else if (status === "denied") {
        displayValue = "Access Denied";
        screenColor = "red";
        textColor = "white";
    } else {
        displayValue = "*".repeat(value.length);
    }

    const btnStyle = { fontSize: '12px', py: 2 };

    return (
        <Container maxWidth="xs" sx={{ mt: 8 }}>
            <Paper
                elevation={3}
                sx={{
                    p: 2,
                    mb: 2,
                    height: '60px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    bgColor: screenColor,
                    color: textColor,
                    transition: '0.3s'
                }}
                >
                <Typography variant="h5" fontWeight="bold">
                    {displayValue}
                </Typography>
            </Paper>

            <Grid container spacing={1}>
                <Grid size={4}><Button variant="outlined" fullWidth sx={btnStyle} onClick={() => dispatch(addDigit('7'))}>7</Button></Grid>
                <Grid size={4}><Button variant="outlined" fullWidth sx={btnStyle} onClick={() => dispatch(addDigit('8'))}>8</Button></Grid>
                <Grid size={4}><Button variant="outlined" fullWidth sx={btnStyle} onClick={() => dispatch(addDigit('9'))}>9</Button></Grid>

                <Grid size={4}><Button variant="outlined" fullWidth sx={btnStyle} onClick={() => dispatch(addDigit('4'))}>4</Button></Grid>
                <Grid size={4}><Button variant="outlined" fullWidth sx={btnStyle} onClick={() => dispatch(addDigit('5'))}>5</Button></Grid>
                <Grid size={4}><Button variant="outlined" fullWidth sx={btnStyle} onClick={() => dispatch(addDigit('6'))}>76</Button></Grid>

                <Grid size={4}><Button variant="outlined" fullWidth sx={btnStyle} onClick={() => dispatch(addDigit('1'))}>1</Button></Grid>
                <Grid size={4}><Button variant="outlined" fullWidth sx={btnStyle} onClick={() => dispatch(addDigit('2'))}>2</Button></Grid>
                <Grid size={4}><Button variant="outlined" fullWidth sx={btnStyle} onClick={() => dispatch(addDigit('3'))}>3</Button></Grid>

                <Grid size={4}>
                    <Button variant="outlined" color="warning" fullWidth sx={btnStyle} onClick={() => dispatch(removeDigit())}>&lt;</Button>
                </Grid>
                <Grid size={4}>
                    <Button variant="outlined" fullWidth sx={btnStyle} onClick={() => dispatch(addDigit('0'))}>0</Button>
                </Grid>
                <Grid size={4}>
                    <Button variant="outlined" color="success" fullWidth sx={btnStyle} onClick={() => dispatch(checkPin())}>E</Button>
                </Grid>
            </Grid>
        </Container>
    );
};

export default Keypad;