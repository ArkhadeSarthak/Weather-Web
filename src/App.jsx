import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Page1 from "./pages/Page1";
import Home from "./pages/Home";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Page1 />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );  
}

export default App;
