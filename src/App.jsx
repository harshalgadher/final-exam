import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import AddStudent from "./pages/AddStudent";

const App = () => {
    return (
       <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/students" element={<Students />} />
                    <Route path="/add-student" element={<AddStudent />} />
                    <Route path="/login" element={<Login />} />
                </Routes>
       </BrowserRouter>
    )   
}

export default App;