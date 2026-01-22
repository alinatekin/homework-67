import './App.css'
import Keypad from "./containers/Keypad/Keypad.tsx";
import { CssBaseline, Typography} from "@mui/material";
import AppToolbar from "./components/AppToolbar.tsx";
import {Route, Routes} from "react-router-dom";
import Calculator from "./containers/Calculator/Calculator.tsx";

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
                <Route path="/calculator" element={<Calculator/>}/>
                <Route path="*" element={<Typography variant="h2">Not found!</Typography>}/>
            </Routes>
        </main>
    </>
  )
};

export default App
