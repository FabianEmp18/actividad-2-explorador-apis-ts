import type { Character } from "../types/character"
import CharacterCard from "./CharacterCard"

interface CharacterGridProps {
  characters: Character[]
}

function CharacterGrid({ characters }: CharacterGridProps) {
  return (
    <div className="grid">
      {characters.map((character: Character) => (
        <CharacterCard
          key={character.id}
          character={character}
        />
      ))}
    </div>
  )
}

export default CharacterGrid