export const PokemonData = ({ pokeKey, pokeData }) => {
    return(
        <>
            {/* <li key={pokeKey}>{pokeData.name}</li> */}

            <li className="w-75 bg-gray-200 rounded-[3px] p-4 flex flex-col gap-4 text-center justify-center">
                <figure className="rounded-lg p-12 bg-red-100 rounded-l-[40px] rounded-r-[40px]">
                    <img src={pokeData.sprites.other.dream_world.front_default} alt={pokeData.name} className="w-23" />
                </figure>
                <h1 className="text-xl font-bold">{pokeData.name}</h1>
                <div className="p-4 bg-red-500 rounded-lg text-white">
                    <p>
                        {
                            pokeData.types.map((curElem) => curElem.type.name).join(", ")
                        }
                    </p>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                    <p>
                        <span className="font-bold">Height : </span>{pokeData.height}
                    </p>
                    <p>
                        <span className="font-bold">Weight : </span>{pokeData.weight}
                    </p>
                    <p>
                        <span className="font-bold">Speed : </span>{pokeData.stats[5].base_stat}
                    </p>
                </div>
                <div className="grid grid-cols-1 gap-3 text-center">
                    <div>
                        <p>{pokeData.base_experience}</p>
                        <span className="font-bold">Experience</span>
                    </div>
                    <div>
                        <p>
                        {
                            pokeData.abilities.map((curElem) => curElem.ability.name).slice(0, 2).join(",")
                        }
                        </p>
                        <span className="font-bold">Name</span>
                    </div>
                    <div>
                        <p>{pokeData.stats[0].base_stat}</p>
                        <span className="font-bold">Hp</span>
                    </div>
                </div>
            </li>
        </>
    )
}