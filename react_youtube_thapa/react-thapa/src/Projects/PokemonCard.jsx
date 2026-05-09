import { useEffect, useState } from "react";

export const PokemonCard = () => {
  const [apiData, setApiData] = useState(null);

  // const pokeApi = "https://pokeapi.co/api/v2/pokemon/";
  const pokeApi = "https://pokeapi.co/api/v2/pokemon/pikachu";


  const fetchApi = () => {
    fetch(pokeApi)
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setApiData(data);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchApi();
  }, []);

  if (!apiData)
    return (
      <>
        <h1>Loading....</h1>
      </>
    );

  console.log(apiData);

  return (
    <>
      <section className="w-full h-screen bg-gray-100 flex flex-col gap-8 items-center">
        {/* <h1>Mahadev Mahadev</h1>
        <ul>{apiData.map((curElem) => {
            return <li id={curElem.name}>{curElem.name}</li>
        })}</ul> */}
        <h1 className="text-7xl font-bold pt-8">Lets Catch Pokemon</h1>
        <div className="min-h-95 w-120 bg-white shadow-amber-50">
          <ul className="flex flex-col items-center">
            {/* {apiData.results.map((curElem, index) => {
              return (
                <>
                  <li key={index}>
                    <img src="" alt="pokemon" />
                    <span>{curElem.name}</span>
                  </li>
                </>
              );
            })} */}
            <li className="flex flex-col justify-center text-center gap-4 p-4">
              <img src={apiData.sprites.other.dream_world.front_default} alt="pokemon" className="h-56" />
              <span className="text-5xl text-bold">{apiData.name}</span>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
};
