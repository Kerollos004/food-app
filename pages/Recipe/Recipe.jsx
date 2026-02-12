import { useParams, Link } from "react-router-dom"
import { useEffect, useState } from "react"
import "./rec.css"

export default function Recipe() {
    const { id } = useParams()
    const [rec, setRec] = useState({})
    const [data, setData] = useState([])
    

    useEffect(() => {
    fetch(`https://dummyjson.com/recipes/${id}`)
        .then((res) => res.json())
        .then((res) => setRec(res))
    }, [id])


    useEffect(() => {
        displayFood()
    } , [])
    function displayFood() {
        fetch('https://dummyjson.com/recipes?limit=2&skip=10&select=name,image')
        .then(res => res.json())
            .then(res => setData(res.recipes));
    }

        const recsHtml = data.map((rec) => {
            return (
                <div key={rec.id} className="selected-rec">
                    <Link to={`/recipe/${rec.id}`}>
                    <img className="h-72   w-full"  src={rec.image} alt="..." loading="lazy" />
                    </Link>
                    <h3  className="text-white text-2xl " > {rec.name} </h3>
                </div>
            )
        })
    return (
        <div className=" rec-cont w-full h-screen flex flex-col items-center justify-center">
            <div className="selected-rec">
            <img src={rec.image} alt={rec.name} />
            <h3>{rec.name }</h3>
            </div>
            <div className="recs-wrap flex w-full justify-center items-center gap-5">{ recsHtml}</div>
        </div>
    )
} 

