import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Register from "./componenet/Register";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/register" />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<HomePage />} /> {/* Journal + Mood */}
      </Routes>
    </Router>
  );
}

export default App;
