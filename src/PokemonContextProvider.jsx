import { createContext, useState, useEffect } from "react";

export const ContextPokemon = createContext({});

function ContextProvider({ children }) {
  const [pokemon, setPokemon] = useState([]);
  const getPokemon = async () => {
    const pokemonArray = [];
    const response = await fetch(
      "https://pokeapi.co/api/v2/pokemon?offset=0&limit=50"
    );
    const data = await response.json();
    console.log(data.results);
    const promiseAll = data.results.map((item) => {
      console.log(item.url);
      return fetch(item.url)
        .then((response) => response.json())
        .then((data) => data);
    });
    Promise.all(promiseAll).then((values) => {
      console.log(values);
      values.forEach((item) => {
        pokemonArray.push({
          name: item.name,
          height: item.height,
          weight: item.weight,
          sprites: item.sprites,
        });
      });
    });
    console.log(pokemonArray);
    setPokemon(pokemonArray);
  };

  useEffect(() => {
    getPokemon();
  }, []);

  return (
    <ContextPokemon.Provider value={{ pokemon }}>
      {children}
    </ContextPokemon.Provider>
  );
}

export default ContextProvider;
