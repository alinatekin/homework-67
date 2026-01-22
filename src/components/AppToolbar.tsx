import {AppBar, Box, Button, Toolbar, Typography} from "@mui/material";
import {NavLink} from "react-router-dom";

const AppToolbar = () => {
    return (
        <Box sx={{ flexGrow: 1 , mb: 4 }}>
            <AppBar position="static">
                <Toolbar>
                    <Typography variant="h6" component={NavLink}  to="/" sx={{ flexGrow: 1, textDecoration: 'none', color:'inherit' }}>Home</Typography>

                    <Button color="inherit" component={NavLink} to="/keypad">Door Keypad</Button>

                    <Button color="inherit" component={NavLink} to="/calculator">Calculator</Button>
                </Toolbar>
            </AppBar>
        </Box>
    );
};

export default AppToolbar;