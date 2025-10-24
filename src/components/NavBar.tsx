import type { Pokemon } from "../App";

export interface NavBarProps {
  setPokemonName: (name: string) => void;
  pokemonList: Pokemon[];
}

function NavBar({ setPokemonName, pokemonList }: NavBarProps) {
  return (
    <nav>
      {pokemonList.map((pokemon, name) => (
        <button key={name} onClick={() => setPokemonName(pokemon.name)}>
          {pokemon.name}
        </button>
      ))}
    </nav>
  );
}

export default NavBar;
