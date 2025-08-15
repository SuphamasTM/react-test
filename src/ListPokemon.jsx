import { useContext } from "react";
import { ContextPokemon } from "./PokemonContextProvider";
import CardPokemon from "./CardPokemon";

function ListPokemon() {
  const pokemonList = useContext(ContextPokemon);
  console.log("Pokemon", pokemonList);
  return (
    <div>
      {pokemonList.pokemon.map((item) => (
        <CardPokemon
          key={item.name}
          height={item.height}
          weight={item.weight}
          pokemon={item}
        />
      ))}
    </div>
  );
}

export default ListPokemon;
