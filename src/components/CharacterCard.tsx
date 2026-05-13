import type { Character } from "../types/character"

interface CharacterCardProps {
  character: Character
}

function CharacterCard({ character }: CharacterCardProps) {
  return (
    <div className={`card ${character.status.toLowerCase()}`}>
      <img src={character.image} alt={character.name} />

      <h3>{character.name}</h3>

      <p>
        <span>Especie:</span> {character.species}
      </p>

      <p>
        <span>Ubicación:</span> {character.location.name}
      </p>
    </div>
  )
}

export default CharacterCard