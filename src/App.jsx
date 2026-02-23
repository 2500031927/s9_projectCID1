import { BrowserRouter, Routes, Route } from "react-router-dom";
import Master from "./components/Master";
import Temperature from "./components/Temperature";
import Population from "./components/population";
import Water from "./components/water";
import Education from "./components/Education";
import Food from "./components/Food";

function App() {
  return (
    <BrowserRouter>
      <Master />
      <Routes>
        <Route path="/" element={<h3>Welcome to API access via Axios - Main Page!</h3>} />
        <Route path="/temperature" element={<Temperature />} />
        <Route path="/population" element={<Population />} />
        <Route path="/water" element={<Water />} />
        <Route path="/education" element={<Education />} />
        <Route path="/food" element={<Food />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
