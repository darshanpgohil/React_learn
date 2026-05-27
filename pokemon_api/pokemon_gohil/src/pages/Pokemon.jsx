import { useEffect, useState } from "react"
import { PokemonData } from "./PokemonData"

export const Pokemon = () => {

    const [pokemon, setPokemon] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [search, setSearch] = useState("")
    
    const API = "https://pokeapi.co/api/v2/pokemon?limit=124"
    
    const fetchPokemon = async () => {
        try{
            const res = await fetch(API)
            const data = await res.json()
            //console.log(data)

            const detailedApi = data.results.map(async (curElem) => {
                // console.log(curElem.url)   
                const res = await fetch(curElem.url)
                const data = await res.json()

                // console.log(data)
                return data
            })

            // console.log(detailedApi)

            const detailedResponse = await Promise.all(detailedApi)

            console.log(detailedResponse)

            setPokemon(detailedResponse)
            setLoading(false)
        }
        catch(err)
        {
            console.log(err)
            setLoading(false)
            setError(err)
        }
    }

    useEffect(() => {
        fetchPokemon()
    }, [])

    const searchFiltered = pokemon.filter((curElem) => curElem.name.toLowerCase().includes(search.toLowerCase()))

    if(loading)
    {
        return(
            <>
                <h1 className="text-3xl font-bold text-center">Loading...</h1>
            </>
        )
    }

    if(error)
    {
        return(
            <>
                <h1 className="text-3xl font-bold text-center">{error.message}</h1>
            </>
        )
    }

    return (
        <>
            {/* <h1 className="text-center text-3xl font-bold">Mahadev Mahadev</h1> */}

            <section className="w-full text-center p-4">
                <header>
                    <h1 className="text-3xl font-bold">Lets Catch Pokemon</h1>
                </header>
                <section className="pt-4">
                    <input type="text" className="border border-gray-300 bg-white text-black p-2 border-b-black" placeholder="Search Pokemon..." value={search} onChange={(e) => setSearch(e.target.value)} />
                </section>

                <div>
                    <ul className="grid grid-cols-4 gap-4 mt-8 justify-items-center">
                        {
                            searchFiltered.map((curElem) => {
                                return(
                                    <>
                                        {/* <li key={curElem.id}>{curElem.name}</li> */}
                                        <PokemonData key={curElem.id} pokeData={curElem}></PokemonData>
                                    </>
                                )
                            })
                        }
                    </ul>
                </div>
            </section>
        </>
    )
}