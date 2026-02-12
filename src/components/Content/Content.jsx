import "./Content.css"

import React, { useEffect, useRef, useState } from 'react'
import { Link  } from "react-router-dom"

export default function Content() {
    const [data, setData] = useState([])
    const [input, setInput] = useState("")
    const [btn, setBtn] = useState("search")
    const inputRef = useRef(null)
    useEffect(() => {
        displayFood()
    }, [])

    function displayFood() {
        fetch('https://dummyjson.com/recipes?limit=20&skip=10&select=name,image')
        .then(res => res.json())
            .then(res => setData(res.recipes));
    }

    const recsHtml = data.map((rec) => {
        return (
            <div key={rec.id} className="rec">
                <Link to={`/recipe/${rec.id}`}>
                <img className="h-72   w-full"  src={rec.image} alt="..." loading="lazy" />
                </Link>
                <h3  className="text-white text-2xl " > {rec.name} </h3>
            </div>
        )
    })
    function handleSearch() {
        if (input != ""  && btn == "search") {
                fetch(`https://dummyjson.com/recipes/search?q=${input}`)
            .then(res => res.json())
            .then(res => setData(res.recipes));
            setInput("")
            setBtn("back")
        }
        else {
            setBtn("search")
            displayFood()
        }
    }
    function handleFocus() {
        if (input == "" && btn == "search") {
            inputRef.current.focus()
        }
        else {
            handleSearch()
        }
    }
return (
    <div className="content">
        <div className="inputs">
            <input
            ref={inputRef}
            value={input}
            onChange={(e) => {
                setInput(e.target.value)
            }}
            className="   border rounded-3xl" type="text" placeholder="search your food" />
        <a href="#" className=" border-1 rounded-3xl text-center "  onClick={(e) => {
            e.preventDefault()
                handleFocus()
            }}>{ btn}</a>
        </div>
        <div className="recs">
            {recsHtml}
        </div>
    </div>
)
}
