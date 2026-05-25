import { useEffect, useState } from "react";

export const PokemonCard = () => {
  const [apiData, setApiData] = useState(null);
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // const pokeApi = "https://pokeapi.co/api/v2/pokemon/";
  const pokeApi = "https://pokeapi.co/api/v2/pokemon/pikachu";


  // const fetchApi = () => {
  //   fetch(pokeApi)
  //     .then((res) => res.json())
  //     .then((data) => {
  //       setLoading(true)
  //       console.log(data);
  //       setApiData(data);
  //       setLoading(false)
  //     })
  //     .catch((err) => {
  //       console.log(err)
  //       console.error(err.message)
  //       setError(err)
  //     });
  // };

  const fetchApi = async () => {
    try{
      const res = await fetch(pokeApi)
      const data = await res.json()
      setApiData(data)
      setLoading(false)
    }catch(err)
    {
      console.log(err)
      console.error(err.message)
      setError(err)
      setLoading(false)
    }
  }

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

  if(error)
  {
    console.log(error.message)
  }

  return (
    <>
      <section className="w-full h-screen bg-gray-100 flex flex-col gap-8 items-center">
        {/* <h1>Mahadev Mahadev</h1>
        <ul>{apiData.map((curElem) => {
            return <li id={curElem.name}>{curElem.name}</li>
        })}</ul> */}
        <h1 className="text-7xl font-bold pt-8">Lets Catch Pokemon</h1>
        <div className="min-h-100 w-190 bg-white shadow-amber-50">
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
            <li className="flex flex-col justify-center text-center gap-5 p-6">
              <img src={apiData.sprites.other.dream_world.front_default} alt="pokemon" className="h-56" />
              <span className="text-5xl text-bold">{apiData.name}</span>
              <div className="grid grid-cols-3 gap-2 w-full">
                <p className="text-nowrap">
                  Height : <span>{apiData.height}</span>                 
                </p>
                <p className="text-nowrap">
                  Weight : <span>{apiData.weight}</span>
                </p>
                <p className="text-nowrap">
                  Speed : <span>{apiData.stats[5].base_stat}</span>
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
};
