// App.js
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import HomePage from './HomePage';
import About from './About';
import Eligibility from './Eligibility';
import Compare from './Compare';
import ResultDashboard from "./ResultDashboard";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/eligibility" element={<Eligibility />} />
        <Route path="/compare" element={<Compare />} />
      </Routes>
      <Footer />
    </>
  );
}