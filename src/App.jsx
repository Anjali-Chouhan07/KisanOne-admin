import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Home from "./components/home";
import Brands from "./components/brands";
import Schemes from "./components/schemes";
import Request from "./components/Request";
import View from "./components/View"; // ⬅️ NEW IMPORT (important)

export default function App() {
  return (
    <Router>
      <Navbar />
      <div className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/brands" element={<Brands />} />
          <Route path="/schemes" element={<Schemes />} />
          <Route path="/request" element={<Request />} />

          {/* NEW ROUTE — View page after clicking View button */}
          <Route path="/view/:id" element={<View />} />
        </Routes>
      </div>
    </Router>
  );
}
