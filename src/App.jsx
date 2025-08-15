import "./App.css";
import ContextProvider from "./PokemonContextProvider";
import List from "./ListPokemon";

function App() {
  /*const promise1 = Promise.resolve(3);
  const promise2 = 42;
  const promise3 = new Promise((resolve, reject) => {
    setTimeout(resolve, 100, "foo");
  });

  const promise = fetch("https://pokeapi.co/api/v2/pokemon?offset=0&limit=50")
    .then((response) => response.json())
    .then((data) => {
      return data.results;
    });*/

  /*useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?offset=0&limit=50")
      .then((response) => response.json())
      .then((data) => {
        return data.results;
      });
    Promise.all([promise, promise1, promise2, promise3]).then((values) => {
      console.log(values);
    });
  }, []);*/

  return (
    <div>
      <ContextProvider>
        <List />
      </ContextProvider>
    </div>
  );
}

export default App;
