import { useEffect, useState } from "react"

export default function Personajes() {

  const [personajes, setPersonajes] = useState([])

  useEffect(() => {

    fetch("https://dattebayo-api.onrender.com/characters")
      .then(res => res.json())
      .then(data => {
        console.log(data)
        setPersonajes(data.characters)
      })
      .catch(error => console.log(error))

  }, [])

    if (personajes.length === 0) {
    return <h1>Cargando...</h1>
    }
    console.log(data)
  return (
    
    <div>

      <h1>Personajes de Naruto</h1>

      {
        personajes.map((personaje, index) => (

          <div key={index}>

            <h2>{personaje.name}</h2>

            {
              personaje.images?.[0] && (
                <img
                  src={personaje.images[0]}
                  width="200"
                />
              )
            }

          </div>

        ))
      }

    </div>
  )
}