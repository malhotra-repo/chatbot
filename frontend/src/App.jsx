import React, { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Chatbot from './pages/Chatbot'
import Result from './pages/Result'
import FAQ from './pages/FAQ'
import About from './pages/About'

function App() {
 return (
  <BrowserRouter>
   <div className="min-h-screen flex flex-col">
    <Header />
    <main className="flex-grow">
     <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/chatbot" element={<Chatbot />} />
      <Route path="/result" element={<Result />} />
      <Route path="/faq" element={<FAQ />} />
      <Route path="/about" element={<About />} />
     </Routes>
    </main>
    <Footer />
   </div>
  </BrowserRouter>
 )
}

export default App
