import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout.jsx";

import Home from "./pages/Home.jsx";
import Courses from "./pages/Courses.jsx";
import Details from "./pages/Details.jsx";
import Book from "./pages/Book.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Login from "./pages/Login.jsx";
import SignUp from "./pages/SignUp.jsx";
import MyPath from "./pages/MyPath.jsx";

function NotFound() {
  return (
    <div style={{ padding: 30 }}>
      <h2>Page Not Found</h2>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/details" element={<Details />} />
          <Route path="/book" element={<Book />} />
          <Route path="/mypath" element={<MyPath />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
