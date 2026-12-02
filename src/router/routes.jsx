import { HashRouter as Router, Routes, Route } from "react-router-dom";
import MainPage from "../pages/Main";

export default function MyRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainPage />} />
      </Routes>
    </Router>
  );
}
