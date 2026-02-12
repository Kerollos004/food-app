import React, { useState } from 'react'
import "./App.css"

import Home from '../pages/Home/Home'
import Recipe from '../pages/Recipe/Recipe'
import Header from './components/Header/Header'
import { Routes, Route } from 'react-router-dom'
import { ThemeContext } from "./theme"



export default function App() {
  const [ theme , setTheme] = useState("bi bi-moon-fill")
  return (
    <>
      <ThemeContext.Provider value={{ theme, setTheme }}>
        <Header/>
        <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/recipe/:id" element={<Recipe/>} />
        </Routes>
        </ThemeContext.Provider>
    </>
  )
}


