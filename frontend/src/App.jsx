import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Signup from './pages/signup'
import './App.css'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/Signup" element={<Signup></Signup>}></Route>
      </Routes>
    </Router>
  )
}
export default App
