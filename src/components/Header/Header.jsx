import "./Header.css"
import React, { useContext, useEffect } from 'react'
import { useNavigate } from "react-router-dom"
import { ThemeContext } from "../../theme";

export default function Header() {
    const { theme, setTheme } = useContext(ThemeContext);
    const navigate = useNavigate()
        useEffect(() => {
        const currentMode = localStorage.getItem("mode")
        if (currentMode === "light") {
            setTheme("bi bi-moon-fill")
            document.body.classList.remove("dark")
        } else {
            setTheme("bi bi-brightness-high-fill")
            document.body.classList.add("dark")
        }
    } , [setTheme])
    function handleDarkMode() {
        if (theme == "bi bi-moon-fill") {
            setTheme("bi bi-brightness-high-fill")
            document.body.classList.add("dark")
            localStorage.setItem("mode" , "dark")
        }
        else {
            setTheme("bi bi-moon-fill")
            document.body.classList.remove("dark")
            localStorage.setItem("mode" , "light")
        }
    }
return (
    <>
    <header className="w-full h-14 flex items-center justify-between text-white text-2xl fixed top-0 left-0 z-10">
        <h3 className="cursor-pointer" onClick={()=>{navigate("/")}}>food app</h3>
        <i onClick={handleDarkMode} className={theme}></i>
    </header>
    </>
)
}

