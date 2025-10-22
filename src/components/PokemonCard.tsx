
function PokemonCard({ pokemon }) {
  return (
    <figure>  {pokemon.imgSrc?
      <img src={pokemon.imgSrc} alt={pokemon.name}
      /> : <p>??????????????????????????????</p>}
      <figcaption>{pokemon.name}</figcaption>
    </figure>
  );
}
interface PokemonCard {
name: String;
img?: String;
}

export default PokemonCard;