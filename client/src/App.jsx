import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard.jsx";
import AboutCourses from "./pages/AboutCourses.jsx";
import CareerChatbot from "./pages/CareerChatbot.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/about-courses" element={<AboutCourses />} />
        <Route path="/career-chatbot" element={<CareerChatbot />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
