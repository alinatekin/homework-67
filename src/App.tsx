import './App.css'
import Keypad from "./containers/Keypad/Keypad.tsx";
import { CssBaseline, Typography} from "@mui/material";
import AppToolbar from "./components/AppToolbar.tsx";
import {Route, Routes} from "react-router-dom";

const App = () => {

  return (
    <>
      <CssBaseline />
        <header>
            <AppToolbar/>
        </header>
        <main>
            <Routes>
                <Route path="/" element={<h1>Homework 67</h1>} />
                <Route path="/keypad" element={<Keypad/>}/>
                <Route path="/calculator" element={<h1>Calculator's place</h1>}/>
                <Route path="*" element={<Typography variant="h2">Not found!</Typography>}/>
            </Routes>
        </main>
    </>
  )
};

export default App
