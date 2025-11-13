import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Login from "../features/Auth/Login";
import NotFound from "../pages/NotFound";
import Blog from "../pages/Blog";

export default function AppRouter() {
  return (
    <Routes>
      {/* Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/blog" element={<Blog />} />

      {/* Error Page */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
